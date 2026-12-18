function B(n) {
  return n !== null && typeof n == "object" && !Array.isArray(n);
}
function O(n, e) {
  return e && n && Object.hasOwn(n, e) ? n[e] : void 0;
}
function Je(n, e) {
  const t = O(n, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function Ji(n, e) {
  n.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const Ke = globalThis, zt = Ke.ShadowRoot && (Ke.ShadyCSS === void 0 || Ke.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Mt = /* @__PURE__ */ Symbol(), Ut = /* @__PURE__ */ new WeakMap();
let fi = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== Mt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (zt && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = Ut.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && Ut.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ne = (n) => new fi(typeof n == "string" ? n : n + "", void 0, Mt), de = (n, ...e) => {
  const t = n.length === 1 ? n[0] : e.reduce((i, o, s) => i + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + n[s + 1], n[0]);
  return new fi(t, n, Mt);
}, Ki = (n, e) => {
  if (zt) n.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), o = Ke.litNonce;
    o !== void 0 && i.setAttribute("nonce", o), i.textContent = t.cssText, n.appendChild(i);
  }
}, Dt = zt ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return ne(t);
})(n) : n;
const { is: Yi, defineProperty: Xi, getOwnPropertyDescriptor: Qi, getOwnPropertyNames: en, getOwnPropertySymbols: tn, getPrototypeOf: nn } = Object, at = globalThis, Bt = at.trustedTypes, on = Bt ? Bt.emptyScript : "", sn = at.reactiveElementPolyfillSupport, qe = (n, e) => n, vt = { toAttribute(n, e) {
  switch (e) {
    case Boolean:
      n = n ? on : null;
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
} }, bi = (n, e) => !Yi(n, e), Vt = { attribute: !0, type: String, converter: vt, reflect: !1, useDefault: !1, hasChanged: bi };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), at.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let ye = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Vt) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), o = this.getPropertyDescriptor(e, i, t);
      o !== void 0 && Xi(this.prototype, e, o);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: o, set: s } = Qi(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: o, set(a) {
      const r = o?.call(this);
      s?.call(this, a), this.requestUpdate(e, r, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Vt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(qe("elementProperties"))) return;
    const e = nn(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(qe("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(qe("properties"))) {
      const t = this.properties, i = [...en(t), ...tn(t)];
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
      for (const o of i) t.unshift(Dt(o));
    } else e !== void 0 && t.push(Dt(e));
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
    return Ki(e, this.constructor.elementStyles), e;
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
      const s = (i.converter?.toAttribute !== void 0 ? i.converter : vt).toAttribute(t, i.type);
      this._$Em = e, s == null ? this.removeAttribute(o) : this.setAttribute(o, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, o = i._$Eh.get(e);
    if (o !== void 0 && this._$Em !== o) {
      const s = i.getPropertyOptions(o), a = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : vt;
      this._$Em = o;
      const r = a.fromAttribute(t, s.type);
      this[o] = r ?? this._$Ej?.get(o) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, o = !1, s) {
    if (e !== void 0) {
      const a = this.constructor;
      if (o === !1 && (s = this[e]), i ??= a.getPropertyOptions(e), !((i.hasChanged ?? bi)(s, t) || i.useDefault && i.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: o, wrapped: s }, a) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), s !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), o === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [o, s] of this._$Ep) this[o] = s;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [o, s] of i) {
        const { wrapped: a } = s, r = this[o];
        a !== !0 || this._$AL.has(o) || r === void 0 || this.C(o, void 0, s, r);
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
ye.elementStyles = [], ye.shadowRootOptions = { mode: "open" }, ye[qe("elementProperties")] = /* @__PURE__ */ new Map(), ye[qe("finalized")] = /* @__PURE__ */ new Map(), sn?.({ ReactiveElement: ye }), (at.reactiveElementVersions ??= []).push("2.1.2");
const Et = globalThis, Ft = (n) => n, Xe = Et.trustedTypes, Wt = Xe ? Xe.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, vi = "$lit$", le = `lit$${Math.random().toFixed(9).slice(2)}$`, $i = "?" + le, an = `<${$i}>`, be = document, Re = () => be.createComment(""), Pe = (n) => n === null || typeof n != "object" && typeof n != "function", Tt = Array.isArray, rn = (n) => Tt(n) || typeof n?.[Symbol.iterator] == "function", pt = `[ 	
\f\r]`, Ee = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Gt = /-->/g, Zt = />/g, ue = RegExp(`>|${pt}(?:([^\\s"'>=/]+)(${pt}*=${pt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Jt = /'/g, Kt = /"/g, yi = /^(?:script|style|textarea|title)$/i, ln = (n) => (e, ...t) => ({ _$litType$: n, strings: e, values: t }), p = ln(1), G = /* @__PURE__ */ Symbol.for("lit-noChange"), m = /* @__PURE__ */ Symbol.for("lit-nothing"), Yt = /* @__PURE__ */ new WeakMap(), ge = be.createTreeWalker(be, 129);
function wi(n, e) {
  if (!Tt(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Wt !== void 0 ? Wt.createHTML(e) : e;
}
const cn = (n, e) => {
  const t = n.length - 1, i = [];
  let o, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = Ee;
  for (let r = 0; r < t; r++) {
    const c = n[r];
    let l, h, d = -1, u = 0;
    for (; u < c.length && (a.lastIndex = u, h = a.exec(c), h !== null); ) u = a.lastIndex, a === Ee ? h[1] === "!--" ? a = Gt : h[1] !== void 0 ? a = Zt : h[2] !== void 0 ? (yi.test(h[2]) && (o = RegExp("</" + h[2], "g")), a = ue) : h[3] !== void 0 && (a = ue) : a === ue ? h[0] === ">" ? (a = o ?? Ee, d = -1) : h[1] === void 0 ? d = -2 : (d = a.lastIndex - h[2].length, l = h[1], a = h[3] === void 0 ? ue : h[3] === '"' ? Kt : Jt) : a === Kt || a === Jt ? a = ue : a === Gt || a === Zt ? a = Ee : (a = ue, o = void 0);
    const b = a === ue && n[r + 1].startsWith("/>") ? " " : "";
    s += a === Ee ? c + an : d >= 0 ? (i.push(l), c.slice(0, d) + vi + c.slice(d) + le + b) : c + le + (d === -2 ? r : b);
  }
  return [wi(n, s + (n[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class Ne {
  constructor({ strings: e, _$litType$: t }, i) {
    let o;
    this.parts = [];
    let s = 0, a = 0;
    const r = e.length - 1, c = this.parts, [l, h] = cn(e, t);
    if (this.el = Ne.createElement(l, i), ge.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (o = ge.nextNode()) !== null && c.length < r; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const d of o.getAttributeNames()) if (d.endsWith(vi)) {
          const u = h[a++], b = o.getAttribute(d).split(le), g = /([.?@])?(.*)/.exec(u);
          c.push({ type: 1, index: s, name: g[2], strings: b, ctor: g[1] === "." ? hn : g[1] === "?" ? un : g[1] === "@" ? pn : rt }), o.removeAttribute(d);
        } else d.startsWith(le) && (c.push({ type: 6, index: s }), o.removeAttribute(d));
        if (yi.test(o.tagName)) {
          const d = o.textContent.split(le), u = d.length - 1;
          if (u > 0) {
            o.textContent = Xe ? Xe.emptyScript : "";
            for (let b = 0; b < u; b++) o.append(d[b], Re()), ge.nextNode(), c.push({ type: 2, index: ++s });
            o.append(d[u], Re());
          }
        }
      } else if (o.nodeType === 8) if (o.data === $i) c.push({ type: 2, index: s });
      else {
        let d = -1;
        for (; (d = o.data.indexOf(le, d + 1)) !== -1; ) c.push({ type: 7, index: s }), d += le.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const i = be.createElement("template");
    return i.innerHTML = e, i;
  }
}
function Se(n, e, t = n, i) {
  if (e === G) return e;
  let o = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const s = Pe(e) ? void 0 : e._$litDirective$;
  return o?.constructor !== s && (o?._$AO?.(!1), s === void 0 ? o = void 0 : (o = new s(n), o._$AT(n, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = o : t._$Cl = o), o !== void 0 && (e = Se(n, o._$AS(n, e.values), o, i)), e;
}
class dn {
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
    let s = ge.nextNode(), a = 0, r = 0, c = i[0];
    for (; c !== void 0; ) {
      if (a === c.index) {
        let l;
        c.type === 2 ? l = new Me(s, s.nextSibling, this, e) : c.type === 1 ? l = new c.ctor(s, c.name, c.strings, this, e) : c.type === 6 && (l = new mn(s, this, e)), this._$AV.push(l), c = i[++r];
      }
      a !== c?.index && (s = ge.nextNode(), a++);
    }
    return ge.currentNode = be, o;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class Me {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, i, o) {
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = o, this._$Cv = o?.isConnected ?? !0;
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
    e = Se(this, e, t), Pe(e) ? e === m || e == null || e === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : e !== this._$AH && e !== G && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : rn(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== m && Pe(this._$AH) ? this._$AA.nextSibling.data = e : this.T(be.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, o = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = Ne.createElement(wi(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === o) this._$AH.p(t);
    else {
      const s = new dn(o, this), a = s.u(this.options);
      s.p(t), this.T(a), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = Yt.get(e.strings);
    return t === void 0 && Yt.set(e.strings, t = new Ne(e)), t;
  }
  k(e) {
    Tt(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, o = 0;
    for (const s of e) o === t.length ? t.push(i = new Me(this.O(Re()), this.O(Re()), this, this.options)) : i = t[o], i._$AI(s), o++;
    o < t.length && (this._$AR(i && i._$AB.nextSibling, o), t.length = o);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const i = Ft(e).nextSibling;
      Ft(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class rt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, o, s) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = e, this.name = t, this._$AM = o, this.options = s, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = m;
  }
  _$AI(e, t = this, i, o) {
    const s = this.strings;
    let a = !1;
    if (s === void 0) e = Se(this, e, t, 0), a = !Pe(e) || e !== this._$AH && e !== G, a && (this._$AH = e);
    else {
      const r = e;
      let c, l;
      for (e = s[0], c = 0; c < s.length - 1; c++) l = Se(this, r[i + c], t, c), l === G && (l = this._$AH[c]), a ||= !Pe(l) || l !== this._$AH[c], l === m ? e = m : e !== m && (e += (l ?? "") + s[c + 1]), this._$AH[c] = l;
    }
    a && !o && this.j(e);
  }
  j(e) {
    e === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class hn extends rt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === m ? void 0 : e;
  }
}
class un extends rt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== m);
  }
}
class pn extends rt {
  constructor(e, t, i, o, s) {
    super(e, t, i, o, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = Se(this, e, t, 0) ?? m) === G) return;
    const i = this._$AH, o = e === m && i !== m || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, s = e !== m && (i === m || o);
    o && this.element.removeEventListener(this.name, this, i), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class mn {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Se(this, e);
  }
}
const gn = { I: Me }, fn = Et.litHtmlPolyfillSupport;
fn?.(Ne, Me), (Et.litHtmlVersions ??= []).push("3.3.3");
const bn = (n, e, t) => {
  const i = t?.renderBefore ?? e;
  let o = i._$litPart$;
  if (o === void 0) {
    const s = t?.renderBefore ?? null;
    i._$litPart$ = o = new Me(e.insertBefore(Re(), s), s, void 0, t ?? {});
  }
  return o._$AI(n), o;
};
const qt = globalThis;
let ke = class extends ye {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = bn(t, this.renderRoot, this.renderOptions);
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
ke._$litElement$ = !0, ke.finalized = !0, qt.litElementHydrateSupport?.({ LitElement: ke });
const vn = qt.litElementPolyfillSupport;
vn?.({ LitElement: ke });
(qt.litElementVersions ??= []).push("4.2.2");
const re = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, lt = (n) => (...e) => ({ _$litDirective$: n, values: e });
let ct = class {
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
const _i = "important", $n = " !" + _i, X = lt(class extends ct {
  constructor(n) {
    if (super(n), n.type !== re.ATTRIBUTE || n.name !== "style" || n.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const s = typeof o == "string" && o.endsWith($n);
        i.includes("-") || s ? t.setProperty(i, s ? o.slice(0, -11) : o, s ? _i : "") : t[i] = o;
      }
    }
    return G;
  }
});
const { I: yn } = gn, Xt = (n) => n, wn = (n) => n.strings === void 0, Qt = () => document.createComment(""), Te = (n, e, t) => {
  const i = n._$AA.parentNode, o = e === void 0 ? n._$AB : e._$AA;
  if (t === void 0) {
    const s = i.insertBefore(Qt(), o), a = i.insertBefore(Qt(), o);
    t = new yn(s, a, n, n.options);
  } else {
    const s = t._$AB.nextSibling, a = t._$AM, r = a !== n;
    if (r) {
      let c;
      t._$AQ?.(n), t._$AM = n, t._$AP !== void 0 && (c = n._$AU) !== a._$AU && t._$AP(c);
    }
    if (s !== o || r) {
      let c = t._$AA;
      for (; c !== s; ) {
        const l = Xt(c).nextSibling;
        Xt(i).insertBefore(c, o), c = l;
      }
    }
  }
  return t;
}, pe = (n, e, t = n) => (n._$AI(e, t), n), _n = {}, Ot = (n, e = _n) => n._$AH = e, xn = (n) => n._$AH, mt = (n) => {
  n._$AR(), n._$AA.remove();
};
const Le = lt(class extends ct {
  constructor() {
    super(...arguments), this.key = m;
  }
  render(n, e) {
    return this.key = n, e;
  }
  update(n, [e, t]) {
    return e !== this.key && (Ot(n), this.key = e), t;
  }
}), Oe = {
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
function xi(n, e) {
  return n === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function Qe(n, e) {
  const i = `cozy-${n === "salon-rustique" ? "r5" : "r4"}-${n}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const o = document.querySelector("template#noctis-assets")?.content.getElementById(i)?.getAttribute("src");
    if (o?.startsWith("data:image/webp;base64,")) return o;
  }
  return new URL(i, import.meta.url).href;
}
function kn(n, e = []) {
  return Oe[n].flatMap((t, i) => e[i] ? [{
    entity: e[i],
    x: 50,
    y: 50,
    extent: 100,
    ...n === "salon-rustique" && i > 0 ? { layer: Qe(n, i) } : { dynamic: !0, color: n === "salon-rustique" ? "#ffad56" : "#ffac54", mask: Qe(n, i) }
  }] : []);
}
function et(n, e = !1) {
  return typeof n == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(n) && !n.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(n));
}
function An(n) {
  if (n !== void 0) {
    if (!Array.isArray(n) || n.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of n) {
      if (!B(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !et(e.mask, !0) || e.layer !== void 0 && !et(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const i = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && i === void 0) && (typeof i != "number" || !Number.isFinite(i) || (t === "extent" ? i < 1 || i > 200 : i < 0 || i > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function Sn(n, e) {
  const t = n.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((a) => Math.round(a * 255 / Math.max(...t))).join(",")})`;
  const i = n.hs_color;
  if (Array.isArray(i) && i.length === 2 && i.every(Number.isFinite) && i[1] >= 0 && i[1] <= 100) return `hsl(${i[0]},100%,${100 - i[1] / 2}%)`;
  const o = n.xy_color;
  if (Array.isArray(o) && o.length === 2 && o.every(Number.isFinite) && o[0] >= 0 && o[1] > 0 && o[0] + o[1] <= 1) {
    const [a, r] = o, c = 1 - a - r, l = [3.2406 * a - 1.5372 * r - 0.4986 * c, -0.9689 * a + 1.8758 * r + 0.0415 * c, 0.0557 * a - 0.204 * r + 1.057 * c], h = Math.max(...l);
    if (h > 0) return `rgb(${l.map((d) => Math.round(255 * Math.max(0, d / h) ** (1 / 2.2))).join(",")})`;
  }
  const s = n.color_temp_kelvin;
  if (typeof s == "number" && Number.isFinite(s) && s > 0) {
    const a = Math.max(0, Math.min(1, (s - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + a * 119)},${Math.round(52 + a * 203)})`;
  }
  return e;
}
function Fe(n, e) {
  const t = n.color ?? "#ffad56", i = { power: 0, color: t };
  if (e?.state !== "on") return i;
  const o = (n.intensity ?? 100) / 100;
  if (n.entity.startsWith("binary_sensor.")) return { power: o, color: t };
  const s = e.attributes, a = Array.isArray(s.supported_color_modes) ? s.supported_color_modes : [s.color_mode], r = a.some((d) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d)), c = s.brightness, l = r && typeof c == "number" && Number.isFinite(c) ? Math.max(0, Math.min(255, c)) / 255 : 1, h = a.some((d) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d));
  return { power: o * l, color: n.dynamic && h ? Sn(s, t) : t };
}
function Cn(n, e) {
  const t = new Set(n.map((c) => c.entity)), i = e?.connected === !1 ? void 0 : e?.states, o = (c) => {
    const l = O(i, c)?.attributes.entity_id;
    return Array.isArray(l) ? l.filter((h) => typeof h == "string") : [];
  }, s = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  function r(c) {
    const l = s.get(c);
    if (l) return l;
    const h = [c], d = new Set(h), u = /* @__PURE__ */ new Set();
    for (; h.length; ) {
      const g = h.pop(), v = o(g);
      v.length || u.add(g);
      for (const $ of v)
        d.has($) || (d.add($), h.push($));
    }
    d.delete(c);
    const b = { seen: d, leaves: u };
    return s.set(c, b), b;
  }
  return n.map((c) => {
    const l = O(i, c.entity);
    if (l?.state !== "on" || !o(c.entity).length) return Fe(c, l);
    const { seen: h, leaves: d } = r(c.entity), u = new Set(d);
    for (const g of h)
      if (t.has(g))
        for (const v of r(g).leaves) u.delete(v);
    for (const g of u)
      a.has(g) ? u.delete(g) : a.add(g);
    if (u.size === d.size) return Fe(c, l);
    let b = Fe(c);
    for (const g of u) {
      const v = Fe(c, O(i, g));
      v.power > b.power && (b = v);
    }
    return b;
  });
}
function S(n, e, t, i, o, s = 3) {
  return `<rect x="${n}" y="${e}" width="${t}" height="${i}" fill="${o}" rx="${s}"/>`;
}
const D = "#101426", J = "url(#oak)", Q = "url(#cloth)", $t = "url(#sky)", tt = (n) => S(n, 312, 10, 82, D), ei = tt(352) + tt(676) + S(335, 299, 369, 17, J), ti = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', ii = (n) => S(n, 253, 77, 60, Q, 14), $e = (n) => tt(n + 5) + tt(n + 86) + S(n, 259, 100, 79, Q, 22), zn = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + S(128, 306, 74, 87, J, 21), Mn = S(385, 0, 3, 104, D) + S(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${D}"/>`, gt = Array.from({ length: 5 }, (n, e) => S(300 + e * 58, 130, 56, 160, Q)).join(""), We = (n, e) => `<circle cx="${n}" cy="${e}" r="43" fill="${D}" stroke="#637189" stroke-width="8"/>`, En = [0, 1, 2].map((n) => S(280 + n * 47, 22 + n * 41, 360 - n * 94, 376 - n * 74, J) + S(290 + n * 47, 32 + n * 41, 340 - n * 94, 366 - n * 74, D)).join(""), Ie = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", S(302, 228, 400, 149, Q, 34) + ii(343) + ii(580) + S(282, 293, 445, 83, D, 24) + S(329, 309, 351, 35, Q, 13) + S(449, 363, 83, 55, D) + S(382, 355, 214, 15, J, 8)],
  cuisine: ["Cuisine", gt + S(276, 54, 347, 127, J) + S(280, 181, 339, 4, "#ffcb81") + ti + S(245, 274, 482, 112, J) + S(230, 268, 510, 13, "#bdb7b7") + S(325, 293, 126, 87, D) + S(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", $e(305) + $e(588) + ei + $e(394) + S(485, 239, 42, 60, J, 20) + S(496, 224, 19, 25, J)],
  chambre: ["Chambre", S(264, 188, 358, 183, J, 34) + S(280, 235, 152, 74, "#e1c4ab", 24) + S(447, 235, 151, 74, "#bcaeae", 24) + S(245, 286, 479, 109, Q, 27) + S(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", ei + S(511, 233, 19, 68, D) + S(411, 147, 222, 130, D, 9) + S(417, 153, 210, 115, $t) + $e(379) + S(368, 227, 122, 98, Q, 19)],
  bains: ["Salle de bains", gt + ti + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${Q}"/>` + S(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", gt + S(349, 203, 117, 139, "#c2cad4", 14) + S(389, 311, 98, 79, Q, 10) + S(353, 283, 229, 77, "#a4adbf", 38) + S(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", S(288, 187, 403, 202, Q) + S(271, 171, 437, 22, J) + We(391, 300) + We(586, 300) + S(299, 201, 380, 22, D) + S(479, 111, 77, 60, Q, 14)],
  garage: ["Garage", S(232, 56, 493, 335, D) + Array.from({ length: 6 }, (n, e) => S(240, 65 + e * 50, 478, 47, Q)).join("") + We(357, 345) + We(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + S(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", S(311, 48, 203, 342, J) + S(470, 211, 31, 8, "#f4c985") + S(536, 306, 159, 82, D) + S(523, 291, 184, 20, J)],
  couloir: ["Couloir", En + S(398, 125, 125, 195, $t) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", S(0, 247, 800, 9, D) + Array.from({ length: 10 }, (n, e) => S(20 + e * 80, 251, 5, 120, D)).join("") + $e(290) + $e(579) + S(470, 304, 10, 95, D) + S(409, 299, 134, 11, J)]
}, ni = /* @__PURE__ */ new Map();
function yt(n) {
  if (n === "cozy") return "/local/noctis/cozy.webp";
  const e = ni.get(n);
  if (e) return e;
  const t = Array.from({ length: 18 }, (s, a) => S(a * 47, 154 + a * 73 % 107, 49, 225, "#303653") + S(a * 47 + 13, 184 + a * 73 % 107, 5, 10, "#f9c68a")).join(""), i = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${S(0, 0, 800, 450, $t)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${n === "terrasse" ? "" : S(-117, -240, 635, 611, "url(#wall)") + S(532, 0, 10, 375, D) + S(738, 0, 14, 375, D)}
    ${S(0, 368, 800, 83, D)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${zn}${Ie[n][1]}${Mn}</svg>`, o = `data:image/svg+xml,${encodeURIComponent(i)}`;
  return ni.set(n, o), o;
}
function ki(n, e = !1) {
  if (et(n, e)) return !0;
  if (typeof n != "string" || !/^\/(?![\\/])|^https:\/\//i.test(n) || /[\s\\]/.test(n)) return !1;
  try {
    const t = new URL(n, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function Tn(n) {
  if (n === void 0) return;
  if (!B(n) || n.scene !== void 0 && (typeof n.scene != "string" || !Object.hasOwn(Ie, n.scene) || n.url !== void 0) || n.url !== void 0 && !ki(n.url, !0)) throw new Error("Image Noctis invalide.");
  if (n.cozy !== void 0 && (typeof n.cozy != "string" || !Object.hasOwn(Oe, n.cozy) || n.url !== void 0 || n.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = n.cozy;
  if (n.sources !== void 0 && (!Array.isArray(n.sources) || n.sources.length > (e === "salon-rustique" ? 5 : 4) || n.sources.some((t, i) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${xi(e, i)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (An(n.zones), n.interactive !== void 0 && typeof n.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const i = n[t];
    if (i !== void 0 && (typeof i != "number" || !Number.isFinite(i) || (t === "zoom" ? i < 100 || i > 300 : i < 0 || i > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function oi(n, e) {
  const t = n.cozy ? Qe(n.cozy) : n.scene ? yt(n.scene) : n.url;
  if (!t) return m;
  const i = n.x ?? 50, o = n.y ?? 50;
  return Le(t, p`<div class="scene" aria-hidden="true" style=${X({
    "--veil": String((n.shade ?? (n.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${X({
    left: `${i}%`,
    top: `${o}%`,
    transformOrigin: `${i}% ${o}%`,
    transform: `translate(${-i}%,${-o}%) scale(${(n.zoom ?? 100) / 100})`,
    opacity: String((n.opacity ?? 100) / 100)
  })}>
      <img alt="" src=${t} decoding="async" loading="lazy" referrerpolicy="no-referrer"
        @load=${(s) => {
    const a = s.currentTarget, r = a.parentElement;
    a.naturalHeight && r && (r.style.setProperty("--ratio", String(a.naturalWidth / a.naturalHeight)), r.setAttribute("data-ready", ""));
  }}>
      ${n.zones?.map((s, a) => {
    const r = e[a], c = s.mask ?? s.layer, l = c ? `url("${c}")` : void 0;
    return p`<div class="emitter" data-kind=${s.layer ? "layer" : s.mask ? "mask" : "halo"}
          style=${X({
      left: `${s.x}%`,
      top: `${s.y}%`,
      width: `${s.extent}%`,
      height: `${s.extent}%`,
      transform: c ? `translate(-${s.anchor_x ?? 50}%,-${s.anchor_y ?? 50}%)` : void 0,
      color: r.color,
      opacity: String(r.power),
      maskImage: s.mask ? l : void 0,
      backgroundImage: s.layer ? l : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const qn = de`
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
`, On = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, In = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function U(n) {
  return n?.visible !== !1 && n?.mode !== "hidden";
}
function ee(n) {
  return U(n) && n?.mode !== "console";
}
function Ai(n, e) {
  if (!B(n)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: i } = n;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(On, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (i !== void 0 && typeof i != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (n.visible !== void 0 && typeof n.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (n.content !== void 0 && (typeof n.content != "string" || !Object.hasOwn(In, n.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Ce = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, Si = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, Ci = {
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
}, ae = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function Ae(n, e) {
  return typeof e == "string" && e.startsWith(`${n}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function Rn(n) {
  const { lighting: e, climate: t } = n;
  for (const [i, o, s, a] of [
    [e, Si, te, "Éclairages"],
    [t, Ci, ae, "Chauffage / climatisation"]
  ])
    if (i !== void 0) {
      if (!B(i) || ["enabled", "information", ...i === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity"], ...Object.keys(o)].some(
        (r) => i[r] !== void 0 && typeof i[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${a}.`);
      if (i.readings !== void 0) {
        if (!B(i.readings)) throw new Error(`Réglages d’affichage invalides : ${a}.`);
        for (const [r, c] of Object.entries(i.readings)) {
          if (!Object.hasOwn(s, r)) throw new Error(`Information inconnue : ${r}.`);
          Ai(c, r);
        }
      }
    }
  if (B(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !Ae("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((i) => !Ae("light", i))))) throw new Error("Sélection d’éclairages invalide.");
  if (B(t) && (t.entity !== void 0 && !Ae("climate", t.entity) || t.modes !== void 0 && (!B(t.modes) || Object.entries(t.modes).some(
    ([i, o]) => !Object.hasOwn(Ce, i) || typeof o != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const He = "noctis-room-card", si = `custom:${He}`, wt = "noctis-room-card-editor", je = [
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
], zi = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, Mi = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, Ei = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, Ti = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, It = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, Pn = {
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
}, ai = Object.keys(we);
function qi(n, e = !1) {
  const t = n.indicator_order ?? [], i = e ? [...ai.slice(0, -2), "lighting", "climate"] : ai;
  return [...t, ...i.filter((o) => !t.includes(o))];
}
function _e(n) {
  const e = n.background;
  return n.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function xe(n) {
  return n.room_icon ?? (n.show_area_icon === !1 ? "none" : n.area_icon?.trim() ? "custom" : "area");
}
const _t = "auto", Nn = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function Ue(n, e) {
  return e.startsWith(`${n.domain}.`) || "coverClasses" in n && e.startsWith("cover.");
}
function Oi(n) {
  if (!B(n) || n.type !== si)
    throw new Error(`Type de carte attendu : ${si}.`);
  for (const i of ["name", "area", "area_icon"])
    if (n[i] != null && typeof n[i] != "string")
      throw new Error(`Le champ ${i} doit être un texte.`);
  if (n.presentation !== void 0 && (typeof n.presentation != "string" || !Object.hasOwn(zi, n.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const i of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...je.map(({ field: o }) => o)])
    if (n[i] !== void 0 && typeof n[i] != "boolean")
      throw new Error(`Le champ ${i} doit être un booléen.`);
  if (n.metrics !== void 0) {
    if (!B(n.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const i of je) {
      const o = n.metrics[i.key];
      if (o === void 0) continue;
      if (!B(o)) throw new Error(`Réglages invalides : ${i.label}.`);
      if (Ai(o, i.label), o.opening_icon !== void 0 && (i.key !== "doors" && i.key !== "windows" || typeof o.opening_icon != "string" || !Object.hasOwn(It, o.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${i.label}.`);
      if (o.opening_visibility !== void 0 && (!("coverClasses" in i) || typeof o.opening_visibility != "string" || !Object.hasOwn(Pn, o.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${i.label}.`);
      if (o.active_only !== void 0 && (i.key !== "presence" || typeof o.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (o.show_trend !== void 0 && (i.key !== "temperature" || typeof o.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${i.label}.`);
      if (Ii(i) && o.precision !== void 0 && (typeof o.precision != "number" || !Number.isInteger(o.precision) || o.precision < 0 || o.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const s = o.entities;
      if (s !== void 0 && (!Array.isArray(s) || i.domain === "sensor" && s.length > 1 || s.some((a) => typeof a != "string" || !Nn.test(a) || !Ue(i, a))))
        throw new Error(`Sélection d’entités invalide : ${i.label}.`);
    }
  }
  if (Rn(n), n.indicator_order !== void 0 && (!Array.isArray(n.indicator_order) || n.indicator_order.some((i) => typeof i != "string" || !Object.hasOwn(we, i)) || new Set(n.indicator_order).size !== n.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (n.mode !== void 0 && n.mode !== "standard" && n.mode !== "immersive") throw new Error("Mode inconnu.");
  if (n.band !== void 0 && (typeof n.band != "string" || !Object.hasOwn(Mi, n.band)))
    throw new Error("Bandeau inconnu.");
  if (n.room_icon !== void 0 && (typeof n.room_icon != "string" || !Object.hasOwn(Ei, n.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (n.illumination !== void 0 && (typeof n.illumination != "string" || !Object.hasOwn(Ti, n.illumination))) throw new Error("Style d’illumination inconnu.");
  if (n.illumination_intensity !== void 0 && (typeof n.illumination_intensity != "number" || !Number.isFinite(n.illumination_intensity) || n.illumination_intensity < 0 || n.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (Tn(n.background), n.title_size !== void 0 && (typeof n.title_size != "number" || !Number.isFinite(n.title_size) || n.title_size < 14 || n.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const e = { ...n }, t = e.background;
  return e.mode === "immersive" && !t?.cozy && !t?.scene && !t?.url && (e.background = { ...t, cozy: "salon" }), n.name == null && delete e.name, n.area == null && delete e.area, n.area_icon == null && delete e.area_icon, e;
}
function Ii(n) {
  return n.key === "temperature";
}
function Ln(n) {
  return je.filter((e) => {
    const t = n.metrics?.[e.key];
    return Ri(n, e) && U(t) && t?.opening_visibility !== "hidden";
  });
}
function ri(n) {
  return (n?.metrics?.temperature?.show_trend ?? n?.show_temperature_trend) !== !1;
}
function Ri(n, { key: e, field: t }) {
  return n[t] ?? (e !== "doors" && e !== "windows");
}
const li = (n, e, t) => {
  const i = /* @__PURE__ */ new Map();
  for (let o = e; o <= t; o++) i.set(n[o], o);
  return i;
}, me = lt(class extends ct {
  constructor(n) {
    if (super(n), n.type !== re.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(n, e, t) {
    let i;
    t === void 0 ? t = e : e !== void 0 && (i = e);
    const o = [], s = [];
    let a = 0;
    for (const r of n) o[a] = i ? i(r, a) : a, s[a] = t(r, a), a++;
    return { values: s, keys: o };
  }
  render(n, e, t) {
    return this.dt(n, e, t).values;
  }
  update(n, [e, t, i]) {
    const o = xn(n), { values: s, keys: a } = this.dt(e, t, i);
    if (!Array.isArray(o)) return this.ut = a, s;
    const r = this.ut ??= [], c = [];
    let l, h, d = 0, u = o.length - 1, b = 0, g = s.length - 1;
    for (; d <= u && b <= g; ) if (o[d] === null) d++;
    else if (o[u] === null) u--;
    else if (r[d] === a[b]) c[b] = pe(o[d], s[b]), d++, b++;
    else if (r[u] === a[g]) c[g] = pe(o[u], s[g]), u--, g--;
    else if (r[d] === a[g]) c[g] = pe(o[d], s[g]), Te(n, c[g + 1], o[d]), d++, g--;
    else if (r[u] === a[b]) c[b] = pe(o[u], s[b]), Te(n, o[d], o[u]), u--, b++;
    else if (l === void 0 && (l = li(a, b, g), h = li(r, d, u)), l.has(r[d])) if (l.has(r[u])) {
      const v = h.get(a[b]), $ = v !== void 0 ? o[v] : null;
      if ($ === null) {
        const w = Te(n, o[d]);
        pe(w, s[b]), c[b] = w;
      } else c[b] = pe($, s[b]), Te(n, o[d], $), o[v] = null;
      b++;
    } else mt(o[u]), u--;
    else mt(o[d]), d++;
    for (; b <= g; ) {
      const v = Te(n, c[g + 1]);
      pe(v, s[b]), c[b++] = v;
    }
    for (; d <= u; ) {
      const v = o[d++];
      v !== null && mt(v);
    }
    return this.ut = a, Ot(n, c), G;
  }
});
function Hn(n, e) {
  return p`
    <ha-card>
      <div class="viewport" role="group" aria-label=${n}>${e}</div>
    </ha-card>
  `;
}
const jn = de`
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
`, Pi = de`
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
function Un(n) {
  return n >= 225 && n < 410;
}
function ci(n, e, t, i) {
  const { width: o, height: s } = n, a = o >= 148 && s >= 100 && (e === "side" || e === "auto" && s > o * 1.35), r = i && (e === "overlay" || !a && s < 114), c = a ? Math.min(132, Math.floor(o * 0.36)) : o, l = Math.max(0, Math.min(5, Math.floor((Math.min(c, s) - 44) / 2))), h = Math.max(0, c - 2 * l), d = 47, u = !a && !i, b = a ? Math.floor((s - 2 * l + 3) / d) : Math.max(1, Math.min(2, Math.floor((s * (i ? 0.4 : 1) - (u ? 0 : 2 * l) + 3) / d))), g = t.reduce((C, T) => C + (T.preferred ?? T.width) + 3, -3), v = !a && !i && b > 1 && Un(o) && t.length > 1 && g > h, $ = /* @__PURE__ */ new Map(), w = () => {
    const C = [[]];
    let T = h;
    for (const { key: R } of t) {
      const I = $.get(R);
      if (I === void 0) continue;
      const L = C.at(-1);
      (T < I || a && L.length || v && L[0] === "title") && (C.push([]), T = h), C.at(-1).push(R), T -= I + 3;
    }
    return C;
  }, A = [...t].sort((C, T) => C.priority - T.priority);
  for (const { key: C, minimum: T } of A)
    C !== "more" && T > h || ($.set(C, Math.min(T, h)), w().length > b && $.delete(C));
  const _ = w().length;
  for (const { key: C, width: T, alternatives: R } of A) {
    const I = $.get(C);
    if (I !== void 0) {
      for (const L of R ?? [T])
        if (!(L > h)) {
          if ($.set(C, L), w().length <= _) break;
          $.set(C, I);
        }
    }
  }
  const E = A.find((C) => C.fallback);
  !$.size && E && h > 0 && $.set(E.key, h);
  const y = $.size ? w() : [], z = y.length * d - 3, x = u ? Math.max(0, Math.min(l, Math.floor((s - z) / 2))) : l, k = y.length ? a ? c : Math.min(s, z + x * 2) : 0;
  return { rows: y, widths: $, side: a, overlay: r, padding: l, blockPadding: x, size: k };
}
const Dn = de`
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
`, V = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function Bn({ width: n, height: e }, t, i, o, s) {
  const { padding: a, gap: r, titleHeight: c, areaHeight: l, metricHeight: h } = V, d = n - 2 * a, u = e - 2 * a, b = Math.max(0, Math.floor((u + r) / (h + r))), g = i === "vertical" || i === "manual", v = (w) => {
    const A = (d - (w - 1) * r) / w, _ = t.flatMap(({ widths: R }, I) => {
      const L = R.findIndex((P) => P <= A);
      return L < 0 ? [] : [{ index: I, variant: L }];
    }).slice(0, w * b), E = Math.min(w, Math.max(1, _.length)), y = Math.ceil(_.length / E);
    let z = u - y * h - Math.max(0, y - 1) * r;
    const x = c + (_.length ? r : 0), k = o && d >= 28 && z >= x;
    k && (z -= x);
    const C = l + (k || _.length ? r : 0), T = s && d >= 28 && z >= C;
    return {
      columns: E,
      visible: _,
      showTitle: k,
      showArea: T,
      degradation: _.reduce((R, { variant: I }) => R + I, 0)
    };
  };
  let $ = v(1);
  for (let w = 2; w <= t.length; w++) {
    const A = v(w), _ = A.visible.length - $.visible.length, E = Number(A.showTitle) - Number($.showTitle), y = (A.columns - $.columns) * (g ? -1 : 1), z = $.degradation - A.degradation;
    (_ || E || (i === "auto" ? z || y : y || z) || Number(A.showArea) - Number($.showArea)) > 0 && ($ = A);
  }
  return $;
}
function se(n, e = !1, t = "") {
  return p`
    ${n.icon ? p`
      <span class="icon">
        ${e ? m : p`
          <ha-icon .icon=${n.icon}></ha-icon>
          ${n.statusIcon ? p`<ha-icon class="status" .icon=${n.statusIcon}></ha-icon>` : m}
        `}
      </span>
    ` : m}
    ${n.label ? p`<span class="label">${n.label}${n.value ? t : ""}</span>` : m}
    ${n.value ? p`<bdi class="value">${n.value}</bdi>` : m}
  `;
}
function it(n, e, t, i = !1) {
  const o = t?.content ?? "text", s = t?.mode === "console" ? "full" : t?.mode ?? "auto", a = { icon: e.icon, statusIcon: e.statusIcon };
  if (!U(t)) return [];
  if (s === "symbol") return [{ kind: "icon", ...a }];
  if (s === "value")
    return ft(e, i);
  if (s === "icon" || o === "icon") {
    if (n.domain === "sensor") {
      const d = ft(e, i);
      return [...d.map((u) => ({ ...u, ...a })), ...d];
    }
    return [{ kind: "icon", ...a }];
  }
  const r = [], c = { kind: "full", label: n.label, value: e.value }, l = { kind: "compact", label: n.compactLabel, value: e.compactValue };
  o === "both" && s !== "compact" && r.push({ ...c, ...a }), s === "full" && r.push(c), o === "both" && r.push({ ...l, ...a }), s === "auto" && r.push(c), r.push(l);
  const h = ft(e, i);
  return o === "both" && n.domain === "sensor" && r.push(...h.map((d) => ({ ...d, ...a }))), r.push(...h), o === "both" && n.domain !== "sensor" && r.push({ kind: "icon", ...a }), r;
}
function ft(n, e) {
  const t = [{ kind: "value", value: n.value }];
  return (e || n.compactValue !== n.value) && t.push({ kind: "value", value: n.compactValue }), t;
}
function ce(n) {
  if (!B(n) || typeof n.state != "string")
    return;
  const e = n.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const di = /* @__PURE__ */ new WeakMap();
function dt(n, e) {
  const t = n?.entities;
  if (!t || !e || !O(n.areas, e)) return [];
  let i = di.get(t);
  if (!i || i.devices !== n.devices) {
    const o = /* @__PURE__ */ new Map();
    for (const s of Object.keys(t).sort()) {
      const a = t[s];
      if (!a || a.hidden || a.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(s)) continue;
      const r = a.area_id || O(n.devices, a.device_id)?.area_id;
      if (!r) continue;
      const c = o.get(r);
      c ? c.push(s) : o.set(r, [s]);
    }
    i = { devices: n.devices, ids: o }, di.set(t, i);
  }
  return i.ids.get(e) ?? [];
}
function xt(n, e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of dt(n, e)) {
    if (/^(light|climate)\./.test(i)) continue;
    const o = O(n?.states, i), s = o?.attributes.device_class;
    typeof s == "string" && s ? t.set(i, s) : ce(o) === void 0 && t.set(i, void 0);
  }
  return t;
}
function Vn(n, e, t) {
  return Ue(n, e) ? (e.startsWith("cover.") && "coverClasses" in n ? n.coverClasses : n.classes).some((o) => o === t) : !1;
}
function Ni(n, e) {
  return n.domain !== "sensor" && Array.from(e).some(([t, i]) => i === void 0 && Ue(n, t));
}
function Rt(n, e, t) {
  const i = t.attributes;
  if (typeof n != "string") {
    if (!Vn(n, e, i.device_class)) return !1;
    if (n.domain !== "sensor") return !0;
    const o = i.unit_of_measurement;
    return !o || (n.key === "humidity" ? o === "%" : ["°C", "°F", "K"].includes(String(o)));
  }
  return n === "climate" ? Array.isArray(i.hvac_modes) && i.hvac_modes.length > 0 || Number(i.supported_features) > 0 : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function nt(n, e, t) {
  const i = dt(n, e).filter((s) => s.startsWith(`${t}.`));
  if (i.length !== 1) return [];
  const o = O(n?.states, i[0]);
  return o && Rt(t, i[0], o) ? i : [];
}
function Li(n, e) {
  const t = "preferred" in n ? e?.[n.preferred] : void 0;
  return t && Ue(n, t) ? t : void 0;
}
function Fn(n, e, t) {
  const i = new Set(dt(n, t));
  return Object.entries(n?.states ?? {}).flatMap(([o, s]) => {
    if (!s || !(typeof e != "string" ? Ue(e, o) : e === "zone" ? /^(light|binary_sensor)\./.test(o) : o.startsWith(`${e}.`))) return [];
    const a = s.attributes.friendly_name;
    return [{
      id: o,
      label: typeof a == "string" && a !== o ? `${a} (${o})` : o,
      local: i.has(o),
      matching: Rt(e, o, s)
    }];
  }).sort((o, s) => Number(s.local) - Number(o.local) || o.label.localeCompare(s.label));
}
function Hi(n, e, t, i) {
  const o = new Intl.NumberFormat(n?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof i == "string" && i ? `${o} ${i}` : o;
}
function Wn(n, e, t) {
  const i = ce(e);
  if (!e || i === void 0 || !Number.isFinite(Number(i))) return;
  const o = e.attributes.unit_of_measurement;
  return t !== void 0 ? Hi(n, Number(i), t, o) : n?.formatEntityState?.(e) || (typeof o == "string" && o ? `${i} ${o}` : i);
}
function Gn(n, e) {
  const t = ce(e);
  if (n.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function ji(n, e, t, i, o, s) {
  const a = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = n?.connected !== !1, c = t?.entities ?? Array.from(o).filter(([_, E]) => {
    if (E === void 0) return !1;
    const y = O(n?.states, _);
    return y && Rt(e, _, y);
  }).map(([_]) => _), l = Li(e, i), h = t?.entities ?? (l ? [l] : c.length === 1 ? c : []), d = h.map((_) => O(n?.states, _)), u = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [_, E] of d.entries()) {
      const y = Wn(n, E, Ii(e) ? t?.precision ?? 1 : void 0);
      if (y !== void 0)
        return s?.push(h[_]), r ? { value: y, compactValue: y, icon: u || e.icon, unavailable: !1 } : a;
    }
    return h.length && s?.push(h[0]), a;
  }
  const b = h.map((_, E) => Gn(_, d[E]));
  s?.push(...h);
  const g = b.includes(!0), v = "coverClasses" in e, $ = t?.opening_icon ? It[t.opening_icon] : void 0, w = !t?.entities && !l && Ni(e, o);
  if (!r || !g && (w || !b.length || b.includes(void 0))) {
    const _ = v && !w && r && d.length > 0 && d.every((z) => z && z.state !== "unavailable"), E = v ? {
      ...a,
      opening: _ ? "unknown" : "unavailable",
      ..._ ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : a, y = $?.closed ?? u;
    return y ? { ...E, icon: y, statusIcon: E.icon } : E;
  }
  const A = g ? $?.open ?? e.icon : $?.closed ?? e.inactiveIcon;
  return {
    value: g ? e.active : e.inactive,
    compactValue: g ? e.compactActive : e.compactInactive,
    icon: $ ? A : u || A,
    statusIcon: !$ && u ? A : void 0,
    unavailable: !1,
    active: g,
    opening: v ? g ? "open" : "closed" : void 0
  };
}
const W = lt(class extends ct {
  constructor(n) {
    if (super(n), n.type !== re.PROPERTY && n.type !== re.ATTRIBUTE && n.type !== re.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!wn(n)) throw Error("`live` bindings can only contain a single expression");
  }
  render(n) {
    return n;
  }
  update(n, [e]) {
    if (e === G || e === m) return e;
    const t = n.element, i = n.name;
    if (n.type === re.PROPERTY) {
      if (e === t[i]) return G;
    } else if (n.type === re.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(i)) return G;
    } else if (n.type === re.ATTRIBUTE && t.getAttribute(i) === e + "") return G;
    return Ot(n), e;
  }
});
function fe(n, e, t, i, o = i, s) {
  if (!U(t)) return;
  const a = t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, c = {
    value: i,
    compactValue: o,
    icon: a || s || e.icon,
    statusIcon: a ? s : void 0,
    unavailable: i === "Indisponible"
  };
  c.unavailable && (c.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (a || e === ae.mode ? "both" : "text") }, [h] = it(r, c, l), [d] = !t?.mode || t.mode === "auto" ? it(r, c, { ...l, mode: "compact" }) : [h], u = e === ae.mode ? "mode" : e === ae.target_temperature ? "setpoint" : e === ae.current_temperature ? "equipment-temperature" : e === te.power ? "power" : e === te.brightness ? "brightness" : e === te.color_temperature ? "color-temperature" : void 0;
  n.readings.push({
    kind: u,
    inline: ee(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${i}`,
    normal: h,
    narrow: d,
    powerIcon: e === te.power && !a && !t?.content && (!t?.mode || t.mode === "auto") ? s : void 0
  });
}
const Zn = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Pt = ["hs", "xy", "rgb", "rgbw", "rgbww"], Ge = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, Jn = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function Ui(n) {
  return O(Jn, n) ?? ["mdi:thermostat", "#94a3b8"];
}
function K(n) {
  return typeof n == "number" && Number.isFinite(n) ? n : void 0;
}
function Di(n) {
  return Array.isArray(n) ? n.filter((e) => typeof e == "string") : [];
}
function Bi(n, e, t, i, o, s) {
  const a = K(i), r = K(o);
  if (a === void 0 || r === void 0 || r < a) return;
  const c = K(t);
  return { type: "number", key: n, label: e, value: c !== void 0 && c >= a && c <= r ? c : void 0, min: a, max: r, step: s };
}
function kt(n) {
  return Array.isArray(n) && n.length === 3 && n.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? n : void 0;
}
function hi(n) {
  return `#${n.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function Kn(n, e) {
  const t = String(n.attributes.color_mode), i = kt(e), o = kt(n.attributes.rgb_color);
  if (n.state !== "on" || !Pt.includes(t) || !i || !o) return !1;
  const s = t === "hs" || t === "xy", a = (l) => s ? Math.max(...l) / 255 : 1, r = a(o), c = a(i);
  return r > 0 && c > 0 && o.every(
    (l, h) => Math.abs(l / r - i[h] / c) <= 2
  );
}
function Yn(n) {
  return n === "off" ? "Arrêt" : Object.hasOwn(Ce, n) ? Ce[n] : n;
}
function Nt(n, e, t) {
  const i = t.global_entity, o = nt(n, e, "light").filter((a) => a !== i), s = [...new Set(t.entities ?? (o.length === 1 ? o : []))].filter((a) => a !== i && Ae("light", a)).map((a) => ({ id: a, global: !1 }));
  return Ae("light", i) && s.unshift({ id: i, global: !0 }), s;
}
function Vi(n) {
  const e = Di(n?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => Zn.includes(t)),
      show_color: e.some((t) => Pt.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function Fi(n) {
  const e = Array.isArray(n?.attributes.hvac_modes) ? Di(n.attributes.hvac_modes) : void 0, t = K(n?.attributes.supported_features), i = (o) => t === void 0 ? void 0 : !!(t & o);
  return {
    modes: e,
    single: i(Ge.targetTemperature),
    range: i(Ge.targetRange),
    on: i(Ge.turnOn),
    off: i(Ge.turnOff)
  };
}
function Xn(n, e, t) {
  const i = e.attributes, o = Vi(e), s = e.state === "on", a = s ? "Allumé" : "Éteint", r = n.readings?.power;
  if (U(r) && (t.power = s ? "on" : "off"), t.compactIcon = r?.icon && ee(r) ? r.icon : s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", s && n.show_indicator !== !1 && (t.indicator = "#ffc26e"), fe(
    t,
    te.power,
    r,
    a,
    a,
    s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), n.show_power !== !1) {
    const c = U(r) ? [s ? "off" : "on"] : ["on", "off"];
    for (const l of c)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (h) => h.state === l
      });
  }
  if (o?.show_brightness) {
    const c = K(i.brightness), l = c === void 0 ? void 0 : Math.max(1, Math.round(c * 100 / 255));
    e.state === "on" && l !== void 0 && (ee(n.readings?.brightness) && (t.compactValue = `${l}%`), fe(t, te.brightness, n.readings?.brightness, `${l} %`)), n.show_brightness !== !1 && t.commands.push({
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
        value: U(n.readings?.brightness) ? l : void 0
      }],
      confirmed: (h, d) => h.state === "on" && typeof d.brightness_pct == "number" && Math.abs((K(h.attributes.brightness) ?? -255) - d.brightness_pct * 255 / 100) <= 1
    });
  }
  if (o?.show_color) {
    const c = Pt.includes(String(i.color_mode)) ? kt(i.rgb_color) : void 0;
    e.state === "on" && c && fe(t, te.color, n.readings?.color, hi(c)), n.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: c && U(n.readings?.color) ? hi(c) : void 0
      }],
      confirmed: (l, h) => Kn(l, h.rgb_color)
    });
  }
  if (o?.show_color_temperature) {
    const c = i.color_mode === "color_temp" ? K(i.color_temp_kelvin) : void 0, l = Bi(
      "color_temp_kelvin",
      "Température de couleur (K)",
      U(n.readings?.color_temperature) ? c : void 0,
      i.min_color_temp_kelvin,
      i.max_color_temp_kelvin,
      1
    );
    e.state === "on" && c !== void 0 && fe(t, te.color_temperature, n.readings?.color_temperature, `${c} K`), n.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (h, d) => h.state === "on" && h.attributes.color_mode === "color_temp" && h.attributes.color_temp_kelvin === d.color_temp_kelvin
    });
  }
}
function Qn(n, e, t, i, o) {
  const s = i.attributes, a = Fi(i), r = a.modes ?? [], c = a.range && (!a.single || i.state === "heat_cool"), l = a.single && i.state !== "heat_cool" && !c, h = typeof s.temperature_unit == "string" ? s.temperature_unit : n?.config?.unit_system?.temperature, d = (g) => {
    const v = K(s[g]);
    return v === void 0 ? "Indisponible" : Hi(n, v, t, h);
  }, u = e.show_mode !== !1 && U(e.readings?.mode), b = e.show_target_temperature !== !1 && U(e.readings?.target_temperature);
  if (u) {
    const g = Yn(i.state), [v, $] = Ui(i.state), w = i.state === "off" && r.includes("cool") && !r.some((A) => ["heat", "heat_cool"].includes(A)) ? "mdi:snowflake" : v;
    o.mode = { key: i.state, label: g, color: $ }, o.compactIcon = e.readings?.mode?.icon || w, fe(o, ae.mode, e.readings?.mode, g, g, w);
  }
  if (e.show_current_temperature !== !1 && fe(o, ae.current_temperature, e.readings?.current_temperature, d("current_temperature")), b && (c || l) && (ee(e.readings?.target_temperature) && i.state !== "off" && !c && K(s.temperature) !== void 0 && (o.compactValue = d("temperature").replace(/\s/g, "")), ee(e.readings?.target_temperature) && i.state !== "off" && c && K(s.target_temp_low) !== void 0 && K(s.target_temp_high) !== void 0 && (o.compactRange = [d("target_temp_low").replace(/\s/g, ""), d("target_temp_high").replace(/\s/g, "")]), fe(o, ae.target_temperature, e.readings?.target_temperature, c ? `${d("target_temp_low")} – ${d("target_temp_high")}` : d("temperature"))), e.show_turn_on !== !1 && (!u || i.state === "off") && a.on && o.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (g) => g.state !== "off"
  }), e.show_turn_off !== !1 && (a.off || r.includes("off"))) {
    const g = a.off;
    o.commands.push({
      key: "off",
      label: "Arrêt",
      service: g ? "turn_off" : "set_hvac_mode",
      data: g ? void 0 : { hvac_mode: "off" },
      pressed: u ? i.state === "off" : void 0,
      confirmed: (v) => v.state === "off"
    });
  }
  for (const [g, v] of Object.entries(Ce))
    !r.includes(g) || e.modes?.[g] === !1 || o.commands.push({
      key: `mode_${g}`,
      label: v,
      service: "set_hvac_mode",
      data: { hvac_mode: g },
      pressed: u ? i.state === g : void 0,
      confirmed: ($) => $.state === g
    });
  if (e.show_setpoint !== !1 && (c || l)) {
    const g = K(s.target_temp_step), $ = (c ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: w, label: A }) => Bi(
      w,
      h ? `${A} (${h})` : A,
      b ? s[w] : void 0,
      s.min_temp,
      s.max_temp,
      g !== void 0 && g > 0 ? g : "any"
    ));
    $.every((w) => w !== void 0) && o.commands.push({
      key: c ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: $.map((w) => ({ ...w, unit: h })),
      mode: i.state,
      confirmed: (w, A) => w.state === i.state && $.every(({ key: _ }) => Math.abs((K(w.attributes[_]) ?? 1 / 0) - Number(A[_])) < 1e-6)
    });
  }
}
function At(n, e, t = !1) {
  const i = [], o = (l, h, d = !1) => {
    const u = O(n?.states, h), b = n?.connected !== !1 && ce(u) !== void 0 && (l !== "light" || u?.state === "on" || u?.state === "off"), g = u?.attributes.friendly_name, v = typeof g == "string" && g.trim() ? g : h, $ = {
      id: h,
      domain: l,
      label: d ? `Éclairage global : ${v}` : v,
      available: b,
      readings: [],
      commands: []
    };
    b && u && (l === "light" && s && Xn(s, u, $), l === "climate" && a && Qn(n, a, e.metrics?.temperature?.precision ?? 1, u, $), (l === "light" ? s : a)?.enabled === !1 && ($.commands = [])), (!b || $.readings.length || $.commands.length || t && (d || l === "climate")) && i.push($);
  }, { lighting: s, climate: a } = e;
  if (s && (s.enabled !== !1 || s.information) && Object.keys(te).some((l) => s[`show_${l}`] !== !1 || U(s.readings?.[l])))
    for (const { id: l, global: h } of Nt(n, e.area, s)) o("light", l, h);
  const r = a?.auto_entity ? nt(n, e.area, "climate") : [], c = a?.entity ?? (r.length === 1 ? r[0] : void 0);
  return a && (a.enabled !== !1 || a.information) && Ae("climate", c) && ([
    a.show_mode !== !1 && U(a.readings?.mode),
    a.show_current_temperature !== !1 && U(a.readings?.current_temperature),
    a.show_target_temperature !== !1 && U(a.readings?.target_temperature),
    a.show_setpoint,
    a.show_turn_on,
    a.show_turn_off
  ].some((h) => h !== !1) || Object.keys(Ce).some((h) => a.modes?.[h] !== !1)) && o("climate", c), i;
}
function Wi(n, e, t) {
  const i = { ...n.data };
  for (const o of n.fields ?? []) {
    const s = e.get(o.key);
    if (!s?.trim()) return;
    if (o.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(s) || s === "#000000") return;
      i[o.key] = [1, 3, 5].map((a) => Number.parseInt(s.slice(a, a + 2), 16));
    } else {
      const a = Number(s), r = o.step === "any" ? 0 : (a - o.min) / o.step, c = o.key === t && a === o.value;
      if (!Number.isFinite(a) || a < o.min || a > o.max || !c && Math.abs(r - Math.round(r)) > 1e-6) return;
      i[o.key] = a;
    }
  }
  if (!(typeof i.target_temp_low == "number" && typeof i.target_temp_high == "number" && i.target_temp_low > i.target_temp_high))
    return i;
}
function ui(n, e) {
  if (n.key !== "temperature" && n.key !== "range" || n.mode !== e.mode) return;
  const t = /* @__PURE__ */ new Map();
  let i;
  for (const o of n.fields ?? []) {
    if (o.type !== "number" || o.value === void 0) return;
    let s = o.value;
    if (o.key === e.field) {
      if (s !== e.displayed) return;
      if (o.step === "any") s += e.direction * 0.5;
      else {
        const a = (s - o.min) / o.step, r = Math.round(a), c = Math.abs(a - r) <= 1e-6 ? r + e.direction : e.direction === 1 ? Math.ceil(a) : Math.floor(a);
        s = o.min + c * o.step;
      }
      s = Number(s.toFixed(8));
    } else i = o.key;
    t.set(o.key, String(s));
  }
  if (t.has(e.field)) return Wi(n, t, i);
}
const eo = 12e3, to = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function bt(n, e, t) {
  return !!(n?.callService && n.connected !== !1 && O(
    O(n.services, e),
    t
  ));
}
class io {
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
      !o || ce(o) === void 0 || (i.command.mode !== void 0 && o.state !== i.command.mode ? this.invalidate(t, i, "Mode modifié. Consigne non confirmée.") : i.acknowledged && i.command.confirmed(o, i.data) && this.finish(t, i, "État confirmé."));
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
  async activate(e, t, i, o, s, a, r) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || a || !o || this.pending.has(t)) return;
    const c = s(), l = At(c, o).find(($) => $.id === t), h = l?.commands.find(($) => $.key === i);
    if (!l || !h || h.pressed || !c?.callService || !bt(c, l.domain, h.service)) return;
    const d = e.currentTarget.closest(".command");
    if (h.mode !== void 0 && !r && d?.getAttribute("data-mode") !== h.mode) return;
    const u = d?.querySelectorAll("input") ?? [], b = r ? ui(h, r) : Wi(h, new Map(Array.from(u, ({ name: $, value: w }) => [$, w])));
    if (!b) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const g = O(c.states, t);
    if (g && h.confirmed(g, b)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const v = {
      command: h,
      data: b,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, v, "État non confirmé dans le délai prévu."), eo)
    };
    this.pending.set(t, v), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(l.domain, h.service, b, { entity_id: t }, !1), this.pending.get(t) !== v) return;
      v.acknowledged = !0, v.uncertain ? this.finish(t, v, v.uncertain) : this.updateStates(s());
    } catch ($) {
      const w = B($) && ["unauthorized", "forbidden", "permission_denied"].includes(String($.code));
      this.finish(t, v, w ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
  command(e, t, i, o, s) {
    const { id: a, label: r } = e, c = this.pending.has(a), l = (u) => o(u, a, t.key), h = `${t.label} — ${r}`;
    if (!t.fields) {
      const u = e.domain === "climate" && t.key !== "on" ? Ui(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${h} title=${h}
        style=${u ? `--mode-accent:${u[1]}` : m}
        aria-pressed=${t.pressed === void 0 ? m : String(t.pressed)}
        aria-disabled=${c || t.pressed ? "true" : m}
        ?disabled=${i} @click=${l}>
        <ha-icon aria-hidden="true" .icon=${u?.[0] ?? `mdi:${to[t.key] ?? "tune"}`}></ha-icon>
        ${s ? t.label : m}
      </button>`;
    }
    const d = t.fields[0];
    if (d.type === "color") return p`<div class="command swatches">
      ${s ? p`<strong>Couleur</strong>` : m}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${d.key} .value=${W(d.value ?? "#000000")}
          ?disabled=${i || c} @change=${l}>
      </label>
      ${s ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([u, b]) => p`<button type="button" aria-label=${b} title=${b}
          style=${`background:${u}`} ?disabled=${i || c} @click=${(g) => {
      const v = g.currentTarget.closest(".command").querySelector("input");
      v.value = u, l(g);
    }}></button>`) : m}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const u = `${a}:${t.key}:${s}`, b = this.gestures.has(u), g = () => {
        const w = this.gestures.get(u);
        this.gestures.delete(u), w === !1 && this.host.requestUpdate(), w === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, v = t.key === "brightness" ? " %" : " K", $ = d.value === void 0 ? "À régler" : `${d.value}${v}`;
      return p`<label class="command slider">
        ${s ? p`<strong>${d.label}</strong><span class="slider-value"
          .textContent=${b ? G : W($)}></span>` : m}
        <input type="range" aria-label=${d.label} name=${d.key}
          min=${d.value === void 0 ? d.min - 1 : d.min} max=${d.max} step=${d.step}
          .value=${b ? G : W(String(d.value ?? d.min - 1))}
          aria-valuetext=${b ? G : d.value === void 0 ? W("À régler") : m}
          @pointerdown=${(w) => {
        w.isTrusted && w.isPrimary && w.button === 0 && this.gestures.set(u, !1);
      }}
          @pointerup=${g} @lostpointercapture=${g}
          @pointercancel=${() => {
        g(), this.host.requestUpdate();
      }}
          @blur=${g}
          @input=${(w) => {
        this.gestures.has(u) && this.gestures.set(u, !0);
        const A = w.currentTarget;
        A.valueAsNumber < d.min && (A.valueAsNumber = d.min), A.removeAttribute("aria-valuetext");
        const _ = A.closest("label")?.querySelector(".slider-value");
        _ && (_.textContent = `${A.value}${v}`);
      }}
          @keydown=${(w) => {
        w.repeat && w.preventDefault();
      }}
          ?disabled=${i || c} @change=${(w) => {
        g(), l(w);
      }}>
      </label>`;
    }
    return t.fields.every((u) => u.type === "number" && u.value !== void 0) ? p`<div class="setpoints">${me(t.fields, (u) => `${t.mode}:${u.key}`, (u) => {
      if (u.type !== "number" || u.value === void 0) return m;
      const b = u.value, g = u.key === "target_temp_low" ? "heat" : u.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", v = ($) => {
        const w = { field: u.key, mode: t.mode, displayed: b, direction: $ }, A = `${$ > 0 ? "Augmenter" : "Diminuer"} la ${u.label.toLowerCase()} — ${r}`, _ = c || !ui(t, w);
        return p`<button type="button" aria-label=${A} title=${A} aria-disabled=${String(i || _)}
            @click=${(E) => {
          !i && !_ && o(E, a, t.key, w);
        }}>
            ${$ > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${g}>
          ${s ? p`<strong>${u.label}</strong>` : m}
          <div class="stepper">${v(-1)}<b title=${u.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(b)}${s && u.unit ? ` ${u.unit}` : "°"}
          </b>${v(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? m}>
      ${t.fields.map((u) => u.type === "number" ? p`
        <label>${s ? u.label : m}
          <input type="number" aria-label=${u.label} name=${u.key} .value=${String(u.value ?? "")}
            min=${u.min} max=${u.max} step=${u.step} ?disabled=${i || c}
            @keydown=${(b) => {
      b.key === "Enter" && l(b);
    }}>
        </label>` : m)}
      <button type="button" title=${h} aria-label=${h}
        ?disabled=${i || c} @click=${l}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, i, o, s, a, r, c, l, h = !0) {
    const d = Math.max(1, Math.floor((o + 4) / 328)), u = Math.max(1, Math.floor((s + 1) / 42)), b = d * u, g = e.slice(0, b);
    b > 1 && e.length > b && e.at(-1)?.domain === "climate" && (g[b - 1] = e[e.length - 1]);
    const v = (o + 4) / Math.max(1, Math.min(d, g.length)) - 4, $ = e.find(({ id: y }) => y === this.selected) ?? e[0], w = this.selected === "room" ? void 0 : $, A = (y, z) => {
      const { id: x, label: k, commands: C } = y, T = t ? "" : this.messages.get(x), R = k.startsWith("Éclairage global : ") ? "Éclairage" : k === a ? y.domain === "light" ? "Lumière" : "Climat" : k;
      let I = v - 130;
      const L = z ? C : [...C].sort((P, H) => +(H.key === "temperature") - +(P.key === "temperature")).filter(({ key: P }) => {
        if (P === "range" || P === "color_temperature") return !1;
        const H = P === "brightness" ? 90 : P === "temperature" ? 128 : 36;
        return I < H ? !1 : (I -= H, !0);
      });
      return p`<section class="equipment-item" aria-label=${k}
        style=${y.mode ? `--hvac:${y.mode.color}` : m}>
        ${z ? m : p`<div class="caption">
          ${h ? p`<strong title=${k}>${R}</strong>` : p`<button class="caption-link" type="button" aria-label=${`Détails — ${k}`} ?disabled=${t}
              @click=${(P) => this.details(x, P.currentTarget)}>${R}</button>`}
          ${y.available ? y.readings.filter((P) => P.inline).slice(0, 1).map(({ narrow: P, description: H, powerIcon: F }) => p`
               <span ?data-power=${!!F} ?data-hvac-reading=${!!y.mode}
                 title=${H} aria-label=${H}>${F ? p`
                <ha-icon aria-hidden="true" .icon=${F} ?data-lit=${F === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${H}</span>` : se(P)}</span>`) : "Indisponible"}
        </div>`}
        ${z ? this.sheet(y, L, i, t, r, l) : me(L, ({ key: P, mode: H }) => `${P}:${H}`, (P) => this.command(
        y,
        P,
        t || !bt(i, y.domain, P.service),
        r,
        !1
      ))}
        <span role="status" class=${z ? "" : "sr-only"}>${T ?? ""}</span>
        ${z || !h || !y.available && e.length <= b ? m : _(y)}
      </section>`;
    }, _ = (y) => p`
      <button type="button" class=${h ? "more" : "caption-link"} aria-label=${`Détails — ${y.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(y.id) ?? "Détails"}
         @click=${(z) => this.details(y.id, z.currentTarget)}>${e.length > b && y === g.at(-1) && v >= 134 && (t || !this.messages.has(y.id)) ? p`<b>+${e.length - b}</b>` : p`<ha-icon .icon=${t || !this.messages.has(y.id) ? h ? "mdi:dots-horizontal" : "mdi:tune" : this.pending.has(y.id) ? "mdi:clock-outline" : this.messages.get(y.id) === "État confirmé." ? "mdi:check" : "mdi:alert-circle-outline"}></ha-icon>`}</button>`, E = v < 134 || s < 38;
    return p`
      ${c ? m : p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${E ? 1 : Math.min(d, g.length)}`}>
        ${E ? _($) : me(g, ({ id: y }) => y, (y) => A(y, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${i?.themes?.darkMode === !1} @close=${(y) => {
      if (y.currentTarget.open) return;
      this.selected = void 0;
      const z = this.trigger;
      this.trigger = void 0;
      const x = this.host.shadowRoot, k = this.host.ownerDocument.activeElement;
      if (z && x && (!z.isConnected || !x.activeElement && (k === this.host || k === this.host.ownerDocument.body))) {
        const C = z.dataset.bandFocus, T = C?.endsWith(":brightness") ? C.slice(0, -11) : C;
        (z.isConnected && !z.matches(":disabled") ? z : (T ? x.querySelector(`[data-band-focus="${CSS.escape(T)}"]:enabled`) : null) ?? x.querySelector(".band .more:enabled, .band .shortcut:enabled, .equipment :is(.more,.caption-link):enabled"))?.focus({ preventScroll: !0 });
      }
      this.host.requestUpdate();
    }}>
        ${this.selected ? p`
          <header>
            <h3 tabindex="-1">${w?.domain === "climate" ? "Chauffage et climatisation" : w?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${(y) => y.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !w ? p`<select aria-label="Équipement" .value=${W(w?.id ?? "room")} @change=${(y) => {
      this.selected = y.target.value, this.host.requestUpdate();
    }}>
              ${c ? p`<option value="room">Informations de la pièce</option>` : m}
              ${e.map(({ id: y, label: z }) => p`<option value=${y} ?selected=${w?.id === y}>${z}</option>`)}
            </select>` : w ? p`<p class="sheet-device">${w.label}</p>` : m}
          ${w ? me([w], ({ id: y }) => y, (y) => A(y, !0)) : m}
          ${c && w ? p`<details class="sheet-details"><summary>Informations de la pièce</summary>${c}</details>` : c}
        ` : m}
      </dialog>
    `;
  }
  sheet(e, t, i, o, s, a) {
    const r = e.domain === "climate", c = (g) => me(g, (v) => `${v.key}:${v.mode}`, (v) => this.command(e, v, o || !bt(i, e.domain, v.service), s, !0)), l = ({ description: g, normal: v, kind: $, automatic: w }) => p`
      <div class="equipment-reading" title=${$ === "equipment-temperature" ? `Température interne (PAC) : ${v.value ?? ""}` : g}>
        ${$ === "equipment-temperature" && w ? p`<span>Température interne (PAC) <b>${v.value}</b></span>` : p`<span>${se(v, !1, " :")}</span>`}
      </div>`, h = e.readings.find(({ kind: g }) => g === "mode"), d = e.readings.find(({ kind: g }) => g === "power"), u = e.readings.filter(({ kind: g, automatic: v, normal: $ }) => r ? g === "equipment-temperature" || g === "setpoint" && (!t.some((w) => w.key === "temperature" || w.key === "range") || !v && ($.icon || $.label)) : g !== "power" && g !== "brightness" && !(v && g === "color-temperature" && t.some((w) => w.key === "color_temperature"))), b = e.readings.find(({ kind: g, automatic: v }) => g === "brightness" && (!v || !t.some(($) => $.key === "brightness")));
    return p`
      ${r && (a?.temperature || a?.humidity) ? p`<div class="sheet-ambient">
        ${a.temperature ? p`<span>Température ambiante</span><strong>${a.temperature}</strong>` : m}
        ${a.humidity ? p`<small>Humidité · ${a.humidity}</small>` : m}
      </div>` : m}
      ${e.available ? m : p`<p>Indisponible</p>`}
      ${h && e.mode ? h.automatic ? p`<p class="sheet-state"><span>Mode sélectionné</span> <b>${e.mode.label}</b></p>` : l(h) : m}
      ${d && e.power ? d.automatic ? p`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : m} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : l(d) : m}
      ${b ? l(b) : m}
      ${t.some((g) => !g.fields) ? p`<div class=${r ? "mode-grid" : "light-actions"}>
        ${c(t.filter((g) => !g.fields))}
      </div>` : m}
      ${c(t.filter((g) => g.fields))}
      ${u.length ? p`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${u.map(l)}</details>` : m}
      ${e.available && !e.readings.length && !t.length ? p`<p>Aucune lecture ni commande affichée.</p>` : m}
    `;
  }
}
const no = de`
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
`, ze = 6e4, ot = 120 * ze, oo = 5 * ze, st = 5 * ze, St = /* @__PURE__ */ new WeakMap(), Ct = /* @__PURE__ */ new WeakMap();
function so(n) {
  const { session: e, id: t } = n, i = Ct.get(e) ?? /* @__PURE__ */ new Map();
  i.set(t, Date.now()), Ct.set(e, i), St.get(e)?.delete(t);
}
function ao(n) {
  let e = St.get(n.session);
  e || (e = /* @__PURE__ */ new Map(), St.set(n.session, e));
  const t = Date.now(), i = e.get(n.id);
  if (i && i.expires > t) return i.entries;
  const o = Promise.resolve().then(async () => {
    const r = await n.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [n.id],
      start_time: new Date(t - ot).toISOString(),
      end_time: new Date(t).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), c = B(r) ? O(r, n.id) : void 0;
    return Array.isArray(c) ? c.map((l) => B(l) && typeof l.lu == "number" ? { ...l, boundary: Math.abs(l.lu * 1e3 - (t - ot)) < 1e3 } : l) : [];
  }).catch(() => []), s = { expires: t + st, entries: o };
  e.set(n.id, s);
  const a = e;
  return setTimeout(() => {
    a.get(n.id) === s && a.delete(n.id);
  }, st), o;
}
function Ye(n) {
  if (typeof n != "string" || !n.trim()) return;
  const e = Number(n);
  return Number.isFinite(e) ? e : void 0;
}
function ro(n, e, t, i, o) {
  let s, a = -1 / 0;
  for (const l of n) {
    if (!B(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const h = l.lu * 1e3;
    if (h > i || h <= a) return;
    a = h;
    const d = B(l.a) && l.a.unit_of_measurement === e ? Ye(l.s) : void 0;
    if (d === void 0 || h <= i - oo) {
      const u = o !== void 0 && o <= h + 1 && d === t;
      s = h >= i - ot || l.boundary && h >= i - ot - st || u && h >= i - 1440 * ze ? d : void 0;
    }
  }
  if (s === void 0) return;
  const r = t - s, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < c ? "steady" : r > 0 ? "up" : "down";
}
class Gi {
  source;
  timer;
  redraw;
  direction;
  reason = "";
  constructor(e) {
    this.redraw = e;
  }
  sync(e, t) {
    const i = O(e?.states, t), o = i?.attributes.unit_of_measurement, s = this.source;
    if (s) {
      const r = O(e?.states, s.id);
      (e?.connected === !1 || Ye(ce(r)) === void 0 || r?.attributes.unit_of_measurement !== s.unit) && so(s);
    }
    if (!t || !e?.callWS || e.connected === !1 || typeof o != "string" || !o || Ye(ce(i)) === void 0) {
      this.reset(), this.publish(void 0, t ? !e?.callWS || e.connected === !1 ? "Historique indisponible." : "Mesure ou unité indisponible." : "Choisissez un capteur.");
      return;
    }
    const a = e.connection ?? e.callWS;
    this.source?.id !== t || this.source.unit !== o || this.source.session !== a ? (this.reset(), this.source = { id: t, unit: o, session: a, hass: e }, this.publish(void 0, "Lecture de l’historique…"), this.refresh(this.source)) : (this.source.hass = e, this.updateDirection(this.source));
  }
  reset() {
    this.source = void 0, clearTimeout(this.timer), this.direction = void 0;
  }
  async refresh(e) {
    e.history = await ao(e), this.source === e && (this.timer = setTimeout(() => {
      this.refresh(e);
    }, st), this.updateDirection(e));
  }
  updateDirection(e) {
    const t = O(e.hass.states, e.id), i = Ye(ce(t));
    if (!e.history) return;
    const o = Date.parse(t?.last_changed ?? t?.last_updated ?? ""), s = Date.now(), a = Number.isFinite(o) && (o > s || o < s - 1440 * ze && Date.parse(t?.last_updated ?? t?.last_changed ?? "") < s - 1440 * ze), r = Ct.get(e.session)?.get(e.id), c = r === void 0 ? e.history : e.history.filter((h) => B(h) && typeof h.lu == "number" && h.lu * 1e3 > r), l = i === void 0 || a ? void 0 : ro(c, e.unit, i, s, o);
    this.publish(l, l ? "" : a ? "Mesure périmée." : e.history.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const Zi = "#ffd8a4";
function lo({ attributes: n }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: i, rgb_color: o } = n;
  if (e === "color_temp" || e === void 0) {
    const s = typeof t == "number" && t > 0 ? t : typeof i == "number" && i > 0 ? 1e6 / i : void 0;
    if (s && Number.isFinite(s)) {
      const a = Math.max(0, Math.min(1, (s - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * a)}, ${Math.round(169 + 61 * a)}, ${Math.round(96 + 159 * a)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(o) && o.length === 3 && o.every((s) => Number.isInteger(s) && s >= 0 && s <= 255) && o.some((s) => s > 0) ? `rgb(${o.join(", ")})` : Zi;
}
function co(n, e) {
  const t = /* @__PURE__ */ new Map(), i = n?.connected === !1 ? void 0 : n?.states, o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  function a(d) {
    const u = O(i, d)?.attributes.entity_id;
    return Array.isArray(u) ? u.filter((b) => typeof b == "string" && b.startsWith("light.") && b !== d) : [];
  }
  function r(d, u) {
    if (!(d === u || s.has(d))) {
      s.add(d);
      for (const b of a(d)) r(b, u);
    }
  }
  function c(d) {
    if (o.has(d)) return;
    o.add(d);
    const u = O(i, d);
    if (!u) return;
    const b = a(d), g = b.filter((v) => ["on", "off"].includes(O(i, v)?.state ?? ""));
    if (g.length && (g.length === b.length || u.state !== "on")) g.forEach(c);
    else if (u.state === "on") {
      t.set(d, u);
      for (const v of b) r(v, d);
    }
  }
  e.forEach(c);
  let l = 0;
  const h = /* @__PURE__ */ new Set();
  for (const [d, u] of t) {
    if (s.has(d)) continue;
    const { brightness: b, color_mode: g, supported_color_modes: v } = u.attributes, w = !(g === "onoff" || Array.isArray(v) && v.length === 1 && v[0] === "onoff") && typeof b == "number" && Number.isFinite(b) ? Math.max(0, Math.min(255, b)) / 255 : 0.75;
    l = Math.max(l, w), w > 0 && h.add(lo(u));
  }
  return { power: l, color: h.size === 1 ? [...h][0] : Zi };
}
const ho = de`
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
`, pi = 184, mi = { up: "mdi:arrow-top-right", down: "mdi:arrow-bottom-right", steady: "mdi:arrow-right" };
class uo extends ke {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new io(this);
  temperatureTrend = new Gi(() => this.requestUpdate());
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
    return document.createElement(wt);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: _t, show_doors: !0, show_windows: !0 };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = Oi(e), this.bandWidths = {}, this.shortcuts = At(void 0, this.config).filter((s) => s.domain === "climate" || s.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const i = _e(this.config) === "immersive";
    this.compact = i || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((s) => s.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !i);
    const o = this.config.background;
    this.image = i ? o?.cozy ? { ...o, zones: kn(o.cozy, o.sources) } : o?.interactive === !1 ? { ...o, zones: [] } : o : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const y = Cn(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(y) && (this.lights = y, this.requestUpdate());
    }
    const i = e.lighting || e.climate ? At(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(i) && (this.controls = i);
    const o = O(t?.areas, e.area), s = Je(t?.areas, e.area), a = e.name?.trim(), r = e.show_name === !1 ? void 0 : a || s || "Pièce", c = xt(t, e.area), l = xe(e), h = _e(e) === "standard" && e.illumination && e.illumination !== "none", d = e.color_icon ?? e.lighting?.show_indicator ?? !0, u = e.lighting || l === "light" || h || d ? Nt(t, e.area, e.lighting ?? {}) : [], b = e.lighting?.global_entity && e.lighting.entities === void 0 ? u.filter((y) => y.global) : u, g = u[0]?.id, v = O(t?.states, g), $ = v?.attributes.icon, w = l === "area" ? o?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof $ == "string" && $.trim() ? $ : O(t?.entities, g)?.icon || void 0 : void 0, A = co(t, b.map(({ id: y }) => y)), _ = {
      presentation: e.presentation ?? _t,
      title: r,
      area: e.show_area !== !1 && s !== r ? s : void 0,
      icon: w,
      iconEntity: l === "light" && !w ? v : void 0,
      hasLightIconSlot: l === "light" && !!g,
      iconOn: d && A.power > 0,
      iconColor: d && A.power > 0 ? A.color : void 0,
      illumination: h ? A : void 0,
      metrics: Ln(e).flatMap((y) => {
        const z = e.metrics?.[y.key], x = [], k = ji(t, y, z, o, c, x);
        if (z?.active_only && !k.active) return [];
        if (z?.opening_visibility === "open" && k.opening !== "open") return [];
        const C = this.compact && !z?.content && (!z?.mode || z.mode === "auto"), T = C ? {
          ...z,
          content: "icon",
          mode: y.key === "temperature" ? "value" : "auto"
        } : z;
        C && y.key === "humidity" && !z?.icon && !k.unavailable && (k.icon = "mdi:water-outline");
        const R = k.value, I = `${y.label} : ${R}`;
        if (this.compact && y.domain === "sensor" && !k.unavailable) {
          k.value = k.compactValue = k.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const he = y.key === "humidity" && O(t?.states, x[0]);
          he && he.attributes.unit_of_measurement === "%" && (k.value = k.compactValue = `${Math.round(Number(he.state))}%`);
        }
        const L = y.key === "humidity", P = y.key === "temperature" ? z?.precision ?? 1 : 0, H = `−88${P ? `,${"8".repeat(P)}` : ""}`, F = this.compact ? it(y, {
          ...k,
          icon: y.icon,
          statusIcon: void 0,
          value: y.domain === "sensor" ? L ? "100%" : `${H}°${k.value.endsWith("°F") ? "F" : ""}` : "Indisponible",
          compactValue: y.domain === "sensor" ? L ? "100%" : `${H}°${k.value.endsWith("°F") ? "F" : ""}` : "Indisp."
        }, T, !0) : void 0;
        return [{
          ids: x,
          field: y.field,
          description: I,
          value: k.unavailable ? void 0 : R,
          opening: k.opening,
          console: z?.mode === "console",
          history: y.domain === "sensor" ? "history" : void 0,
          variants: it(y, k, T, this.compact),
          sizing: F
        }];
      })
    };
    if (this.compact) {
      const y = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      _.metrics.sort((z, x) => y.indexOf(z.field) - y.indexOf(x.field));
    }
    const E = JSON.stringify(_);
    E !== this.signature && (this.signature = E, this.compact || (this.measuredLayout = void 0), this.room = _);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : pi / 50;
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
    const e = this.config, t = ri(e) && ee(e?.metrics?.temperature) && this.isConnected ? this.room?.metrics.find((i) => i.field === "show_temperature")?.ids[0] : void 0;
    this.temperatureTrend.sync(this.homeAssistant, t);
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const i = new ResizeObserver((o) => {
      if (this.observer === i) {
        for (const { target: s, contentRect: { width: a, height: r }, borderBoxSize: c, contentBoxSize: l } of o)
          if (s === e) {
            const h = Math.max(0, (c[0]?.blockSize ?? r) - (l[0]?.blockSize ?? r));
            (a !== this.viewportSize?.width || r !== this.viewportSize.height || h !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: a, height: r }, this.viewportBlockInsets = h;
          }
        this.measureLayout();
      }
    });
    this.observer = i, i.observe(e), i.observe(t);
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: i, area: o } = this.room, s = this.renderRoot.querySelectorAll(".measure-strip .metric-body");
    let a = 0;
    const r = e.map(({ variants: A }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: A.map(() => s[a++].offsetWidth + 1)
    }));
    if (this.compact) {
      const A = Object.fromEntries(e.map(({ field: E }, y) => [E, r[y].widths])), _ = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (_ !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(A)) && (this.headingWidth = _, this.bandWidths = A, this.requestUpdate());
      return;
    }
    const { width: c, height: l } = this.viewportSize, h = l - 2 * V.padding, d = this.controls?.length ?? 0, u = (i ? V.titleHeight + V.gap : 0) + (e.length ? V.metricHeight + V.gap : 0), b = Math.max(1, Math.floor((h - u + 1) / 42)), g = Math.max(1, Math.floor((c - 4) / 328)), v = d && c > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      h,
      c < 142 ? 40 : Math.min(b, Math.ceil(d / g)) * 42 - 1
    ))) : 0, $ = l - (v ? v + V.gap : 0);
    this.equipmentHeight !== v && (this.equipmentHeight = v);
    const w = Bn({ width: c, height: $ }, r, t, !!i, !!o);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(w) && (this.measuredLayout = w);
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
  shortcut(e, t, i, o = !0, s = !1) {
    const { id: a, domain: r, commands: c, label: l, compactIcon: h, indicator: d, compactValue: u, compactRange: b, power: g } = e, v = c.filter((f) => f.key === "on" || f.key === "off"), $ = o && r === "light" && v.length > 0 && !this.config?.lighting?.tap_details, w = (f) => {
      this.inEditor() || this.panel.details(a, f);
    }, { pending: A, message: _ } = this.panel.feedback(a), E = $ ? v.length === 1 ? v[0].label : "Marche / arrêt" : "Détails", y = $ ? O(this.homeAssistant?.states, a)?.state : void 0, z = `${E}:${y ?? ""}`, x = e.readings.filter((f) => f.inline), k = s ? void 0 : x.find((f) => f.kind === "mode"), C = x.find((f) => f.kind === "setpoint"), T = k ? e.mode : void 0, R = x.some((f) => f.kind === "power") && g ? g === "on" ? "Allumé" : "Éteint" : void 0, I = u ?? b?.join(" – "), L = [`${E} — ${i?.title ?? l}`, T?.label ?? R, I].filter(Boolean).join(" · "), P = e.available ? r === "climate" && !k ? "mdi:thermostat" : h ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", H = t && C?.automatic ? b : void 0, F = k && !k.automatic ? t ? k.normal : k.narrow : void 0, he = !s && (r === "light" || !F && (!t || !C || !!k)), ve = (f, M) => {
      const q = f.getBoundingClientRect();
      return M.clientX >= q.left && M.clientX < q.right && M.clientY >= q.top && M.clientY < q.bottom;
    }, De = p`<button class="shortcut" type="button" data-domain=${r} data-band-focus=${a}
      style=${X({ "--lamp": i ? this.room?.iconColor : d, "--hvac": T?.color })}
      ?data-on=${i ? i.on : !!d}
      data-hvac-mode=${T?.key ?? m}
      ?data-setpoint-slot=${t && r === "climate" && !F && (k || !e.available) && !(H && k?.automatic)}
      data-light-state=${g ?? m}
      title=${_ ?? L}
      aria-label=${L} aria-busy=${String(A)} ?disabled=${this.inEditor()}
      @pointerdown=${(f) => {
      if (this.cancelHold(), this.cancelTap = !f.isPrimary || f.button !== 0, this.pressed = f.isTrusted && !this.cancelTap ? { target: f.currentTarget, action: z } : void 0, this.cancelTap || !f.isTrusted || !$) return;
      const M = f.currentTarget;
      M.setPointerCapture(f.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), M.isConnected && ve(M, f) && !this.config?.lighting?.disable_hold && w(M);
      }, 500);
    }}
      @pointermove=${(f) => {
      this.hold && !ve(f.currentTarget, f) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(f) => {
      ve(f.currentTarget, f) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(f) => {
      this.cancelTap && f.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(f) => f.preventDefault()}
      @keydown=${(f) => {
      (f.key === "ArrowDown" || f.key === "ContextMenu") && (f.preventDefault(), w(f.currentTarget)), f.repeat && f.preventDefault();
    }}
      @click=${(f) => {
      f.stopPropagation();
      const M = this.pressed?.target === f.currentTarget && this.pressed?.action === z;
      if (this.pressed = void 0, !f.isTrusted || f.detail && (this.cancelTap || !M) || this.inEditor()) return;
      if (!$) return w(f.currentTarget);
      const q = O(this.homeAssistant?.states, a)?.state;
      q !== "on" && q !== "off" || this.panel.activate(
        f,
        a,
        q === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${i ? i.icon : he && !(H && k?.automatic) ? p`<ha-icon aria-hidden="true"
          .icon=${A ? "mdi:clock-outline" : P}></ha-icon>` : m}
        ${F ? se(F, !1, " :") : m}
        ${t && k?.automatic && T?.key === "off" ? p`<span>${T.label}</span>` : m}
        ${H ? p`<span class="band-dual" aria-hidden="true">${H.map((f, M) => p`
          <span data-tone=${M === 0 ? "heat" : "cool"}>
            ${k?.automatic && T?.key === "heat_cool" ? p`<ha-icon .icon=${M === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : m}${f}
          </span>`)}</span>` : t && C && I ? C.automatic ? p`<span>${I}</span>` : se(C.normal, !1, " :") : m}
        ${t && r === "climate" ? x.filter((f) => f.kind === "equipment-temperature" && !f.automatic).map((f) => se(f.normal, !1, " :")) : m}
    </button>`;
    return Le(a, r === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!i}
       ?data-identity-icon=${i && i.icon !== m}>
       ${De}
       ${i?.contents}
       ${t && !i ? this.lightReadingShortcut(e) : m}
    </div>` : De);
  }
  lightReadingShortcut(e) {
    const { id: t, label: i, compactValue: o, power: s } = e, a = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return m;
    if (a) return p`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${i} · ${s === "on" ? o ?? "Allumé" : s === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(u) => this.panel.details(t, u.currentTarget)}>
      ${a !== "value" ? p`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : m}
      ${a !== "icon" ? o ?? (s === "on" ? "On" : s === "off" ? "Off" : "—") : m}</button>`;
    const r = e.readings.filter((u) => u.inline), c = r.some((u) => u.kind === "brightness"), l = r.filter((u) => u.kind === "brightness" || !u.automatic || u.kind === "power" && !c), h = !e.available && (ee(this.config?.lighting?.readings?.power) || ee(this.config?.lighting?.readings?.brightness)), d = s === "on" ? "Allumé" : s === "off" ? "Éteint" : void 0;
    return l.length || h ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + i, d, o].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(u) => {
      this.inEditor() || this.panel.details(t, u.currentTarget);
    }}>${l.map((u) => u.automatic ? u.kind === "brightness" ? o : d : se(u.normal, !1, " :"))}${h ? "Indisp." : m}</button>` : m;
  }
  renderBand(e, t, i) {
    const o = this.controls ?? [], s = o.filter((f) => f.domain === "climate" ? t.climate?.information !== !1 : f.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), a = o.filter((f) => f.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && a.length === 1 && s.push(a[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !s.some((f) => f.domain === "light") ? o.find((f) => f.domain === "light") : void 0;
    r && s.unshift(r);
    const c = o, l = s.find((f) => f.domain === "light"), h = this.inEditor(), d = [], u = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : m, b = !!t.room_icon || xe(t) === "none", g = !e.icon && !e.iconEntity, v = !e.title && !e.area && l && b && g ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, $ = [e.title, e.area].filter(Boolean).join(" · ") || v || (t.room_icon && u !== m ? l?.label || "Pièce" : ""), w = l ? this.lightReadingShortcut(l) : m;
    if (!l && t.lighting?.information && a.length > 1 && ee(t.lighting.readings?.power)) {
      const f = a.filter((j) => j.power === "on").length, M = t.lighting.display ?? "both", q = M === "both" ? 68 : 44;
      d.push({ key: "light-reading", minimum: q, width: q, priority: 5, render: () => p`
        <button class="brightness-shortcut" type="button" aria-label="Détails des éclairages" ?disabled=${h}
          @click=${(j) => this.panel.details(a[0].id, j.currentTarget)}>
          ${M !== "value" ? p`<ha-icon .icon=${f ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : m}
          ${M !== "icon" ? a.every((j) => j.available) ? `${f}/${a.length}` : "—" : m}
        </button>` });
    }
    const A = s.find((f) => f.domain === "climate"), _ = t.climate?.hide_icon_when_off === !0 && A?.available === !0 && O(this.homeAssistant?.states, A.id)?.state === "off", E = i.width < 225 ? 58 : u !== m ? 84 : 62, y = u === m ? 16 : 43;
    $ && d.push({
      key: "title",
      minimum: E,
      width: E,
      priority: 1,
      preferred: Math.max(E, this.headingWidth + y),
      fallback: !!l,
      render: () => {
        const f = p`<div class="identity" ?data-icon-pending=${v && e.hasLightIconSlot}
        title=${$}>
        ${e.title ? p`<h2>${e.title}</h2>` : m}
        ${e.area ? p`<div class="area">${e.area}</div>` : m}
        ${v ? p`<span>${v}</span>` : m}
      </div>`;
        return l ? this.shortcut(
          l,
          !1,
          { contents: f, icon: u, on: e.iconOn, title: $ },
          !r
        ) : p`<div class="static-identity" ?data-on=${e.iconOn}>
          ${u}
          ${f}
        </div>`;
      }
    });
    for (const f of e.metrics) {
      const { ids: M, description: q, variants: j, field: Y, history: Be } = f, Z = this.bandWidths[Y];
      if (f.console || !Z || !M.length && !f.value) continue;
      const Ve = Y === "show_temperature" && ri(t) && f.value ? this.temperatureTrend.direction : void 0, Lt = j.map((ie, oe) => ({ variant: ie, width: Math.max(44, Z[oe]), trend: void 0 })), Ht = Ve ? [
        ...Lt.flatMap(({ variant: ie }, oe) => ie.value || ie.kind === "icon" ? [{ variant: ie, width: Math.max(44, Z[oe] + 17), trend: Ve }] : [])
      ] : Lt, ht = Ht.map((ie) => ie.width), jt = Ve === "up" ? "en hausse" : Ve === "down" ? "en baisse" : "stable";
      d.push({
        key: Y,
        minimum: Math.min(...ht),
        width: ht[0],
        alternatives: ht,
        priority: Y === "show_temperature" ? 2 : Y === "show_humidity" ? 4 : Y === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: ie, trend: oe } = Ht.find((ut) => ut.width <= R.widths.get(Y));
          return p`
         <button type="button" data-metric=${Y} data-band-focus=${Y} class="metric" data-opening=${f.opening ?? m}
           title=${oe ? `${q} · Tendance ${jt}` : q}
          data-variant=${ie.kind}
           aria-label=${oe ? `${q} · Tendance ${jt}` : q} ?disabled=${h || !M.length}
           @click=${(ut) => M.length === 1 ? this.moreInfo(M[0], Be) : this.panel.details("room", ut.currentTarget)}>
           <span class="metric-body" aria-hidden="true">${se(ie)}
             ${oe ? p`<span class="trend" data-trend=${oe}>
               <ha-icon .icon=${mi[oe]}></ha-icon>
             </span>` : m}
           </span>
        </button>`;
        }
      });
    }
    for (const f of s) {
      if (f === l && $) continue;
      const M = f === A && _, q = f.readings.some((Z) => Z.inline && (Z.kind === "setpoint" && (f.compactValue || f.compactRange) || Z.kind === "equipment-temperature" && !Z.automatic));
      if (M && !q) continue;
      const j = f.domain === "light" ? w !== m : M ? q : t.climate?.show_target_temperature !== !1 && ee(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && ee(t.climate.readings.current_temperature), Y = f.domain === "climate" && f.readings.some((Z) => Z.inline && !Z.automatic), Be = Y || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      d.push({
        key: f.domain,
        minimum: M ? Be : 44,
        width: j ? f.domain === "climate" ? Be : 106 : 44,
        priority: f === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !M,
        render: (Z) => this.shortcut(f, Z && j || Y, void 0, f !== r, M)
      });
    }
    if ($ && w !== m) {
      const f = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((M) => ee(M) && (M.content || M.mode && M.mode !== "auto")) ? 106 : 62;
      d.push({
        key: "light-reading",
        minimum: f,
        width: f,
        priority: 7,
        render: () => w
      });
    }
    const z = e.metrics.some((f) => f.console), x = z || !!c.length;
    if (!d.length && !c.length && !x)
      return this.image ? p`<div class="art">${oi(this.image, this.lights)}</div>` : m;
    const k = l && !h ? this.panel.feedback(l.id).message : void 0, C = k && !/^(État confirmé|En attente|État déjà)/.test(k);
    t.show_more !== !1 && d.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => p`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
        title=${k ?? "Détails"} ?disabled=${h} ?data-error=${C}
         @click=${(f) => this.panel.details(c[0]?.id ?? "room", f.currentTarget)}>${C ? "!" : "…"}</button>` });
    const T = () => {
      if (t.indicator_order?.length) {
        const f = ["title", ...qi(t, !$), "more", "console"], M = (q) => q.startsWith("show_") ? q.slice(5) : q === "light" || q === "light-reading" ? "lighting" : q;
        d.sort((q, j) => f.indexOf(M(q.key)) - f.indexOf(M(j.key)));
      }
      return ci(i, t.band, d, !!this.image);
    };
    let R = T();
    if (_ && A && !R.widths.has("climate") && t.show_more === !1 && !(l && R.widths.has($ ? "title" : "light"))) {
      const f = d.findIndex((q) => q.key === "climate"), M = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${A.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${h}
          @click=${(q) => this.panel.details(A.id, q.currentTarget)}>Climat</button>`
      };
      f >= 0 ? d.splice(f, 1, M) : d.push(M), R = T();
    }
    t.show_more === !1 && !R.widths.has("climate") && x && (t.climate?.information === !1 || t.lighting?.information === !1 || !s.some((f) => R.widths.has(f === l && $ ? "title" : f.domain))) && (d.push({ key: "console", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => p`
        <button type="button" class="console-access" data-band-focus="console" aria-label=${z ? "Ouvrir la console de la pièce" : "Commandes de la pièce"}
          aria-haspopup="dialog" ?disabled=${h}
          @click=${(f) => this.panel.details(z ? "room" : c[0]?.id ?? "room", f.currentTarget)}>
          <ha-icon aria-hidden="true" .icon=${"mdi:information-outline"}></ha-icon>
        </button>` }), R = T());
    const { side: I, overlay: L, padding: P, blockPadding: H, size: F } = R, he = !this.image && t.band !== "side" && i.width >= 225 && ci({ width: i.width, height: 104 }, t.band, d, !1).rows.length === 2, ve = (f) => {
      const M = d.find((j) => j.key === f), q = R.widths.get(f);
      return p`<div class=${f === "title" ? "band-identity" : "cell"} data-band-group=${f}
        style=${X({ width: `${q}px` })}>${M.render(q === M.width)}</div>`;
    }, De = p`<div class="room-summary">
      ${$ ? p`<strong>${$}</strong>` : m}
       ${e.metrics.map(({ description: f, ids: M, history: q }) => p`
        ${M.length === 1 ? m : p`<span>${f}</span>`}
        ${M.map((j) => Le(j, p`
           <button type="button" ?disabled=${h} @click=${() => this.moreInfo(j, q)}>
            ${M.length === 1 ? f : j}
          </button>`))}`)}
    </div>`;
    return p`
      ${this.image ? p`<div class="art" style=${X({
      bottom: !I && !L ? `${F}px` : void 0,
      right: I ? `${F}px` : void 0
    })}>${oi(this.image, this.lights)}</div>` : m}
       ${R.rows.length ? p`<div class="band" ?data-side=${I} ?data-overlay=${L} ?data-immersive=${!!this.image}
        ?data-two-rows=${he}
        style=${X({
      "--lamp": e.iconColor,
      width: I ? `${F}px` : void 0,
      height: I ? void 0 : `${F}px`,
      padding: `${H}px ${P}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${R.rows.map((f) => {
      const M = f.filter((q) => q !== "title");
      return p`<div class="band-row">
            ${f.includes("title") ? ve("title") : m}
            ${M.length ? p`<div class="band-indicators">${me(M, (q) => q, ve)}</div>` : m}
          </div>`;
    })}
        <span class="sr-only" role="status">${k}</span>
       </div>` : m}
      ${this.panel.render(
      c,
      h,
      this.homeAssistant,
      i.width,
      i.height,
      e.title,
      (f, M, q, j) => {
        this.panel.activate(
          f,
          M,
          q,
          this.config,
          () => this.homeAssistant,
          this.inEditor(),
          j
        );
      },
      De,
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
    return Hn("Noctis Room Card", p`
      ${e?.illumination && this.config ? p`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${X({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : m}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : m}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? p`<div class="heading-probe" style=${X({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? p`<b>${e.title}</b>` : m}${e.area ? p`<small>${e.area}</small>` : m}
          </div>` : m}
          ${e?.metrics.map(({ field: o, variants: s, sizing: a }) => (a ?? s).map((r) => p`
            <div class="metric-body" data-probe-metric=${o}>${se(r, !0)}</div>
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" style=${X({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": i ? `${i + V.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - i - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : m}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : m}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${X({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: o, variant: s }) => {
      const a = e.metrics[o], r = a.variants[s];
      return p`
                   <li class="metric" data-metric=${a.field} data-variant=${r.kind} data-opening=${a.opening ?? m}
                      title=${a.description}>
                     <div class="metric-body" aria-hidden="true">${se(r)}
                       ${a.field === "show_temperature" && this.temperatureTrend.direction ? p`
                           <ha-icon aria-hidden="true" .icon=${mi[this.temperatureTrend.direction]}
                             class="trend" data-trend=${this.temperatureTrend.direction}></ha-icon>` : m}
                     </div>
                    <span class="sr-only">${a.description}</span>
                  </li>`;
    })}
            </ul>
          ` : m}
        </div>
      ` : m}
      ${!this.compact && i && this.controls ? p`
        <div class="equipment-slot" style=${X({ "--equipment-height": `${i}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * V.padding,
      i,
      e?.title,
      (o, s, a, r) => {
        this.panel.activate(o, s, a, this.config, () => this.homeAssistant, this.inEditor(), r);
      },
      void 0,
      this.ambient(),
      this.config?.show_more
    )}
        </div>
      ` : m}
    `);
  }
  static styles = [Pi, jn, qn, no, de`
    :host {
      --noctis-intrinsic-height: ${ne(pi)}px;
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
      gap: ${ne(V.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${ne(V.padding)}px;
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
      inset-inline: min(${ne(V.padding)}px, 10cqw);
      inset-block-end: min(${ne(V.padding)}px, 10cqh);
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
      line-height: ${ne(V.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${ne(V.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${ne(V.gap)}px;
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
      block-size: ${ne(V.metricHeight)}px;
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
  `, Dn, ho];
}
function Ze(n) {
  return Object.entries(n).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function N(n) {
  return n.currentTarget.value;
}
class po extends ke {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    this.config = Oi(e);
  }
  connectedCallback() {
    super.connectedCallback(), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new Gi(() => this.requestUpdate());
  disconnectedCallback() {
    super.disconnectedCallback(), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && e.show_temperature !== !1 && U(t) && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const i = [];
      ji(
        this.hass,
        je[0],
        t,
        O(this.hass?.areas, e.area),
        xt(this.hass, e.area),
        i
      ), this.trend.sync(this.hass, i[0]);
    } else this.trend.reset();
    for (const i of this.renderRoot.querySelectorAll("select[data-value]"))
      i.value = i.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, Ji(this, e);
  }
  selector(e, t, i, o, s) {
    return this.hass && customElements.get("ha-selector") ? p`
      <ha-selector .hass=${this.hass} .selector=${t} .value=${i} .label=${e} .required=${!1}
        @value-changed=${(a) => {
      a.stopPropagation(), o(a.detail.value);
    }}></ha-selector>
    ` : s();
  }
  changeText(e, t) {
    if (!this.config) return;
    const i = { ...this.config };
    t ? i[e] = t : delete i[e], this.changeConfig(i);
  }
  changeMetric(e, t, i) {
    if (!this.config) return;
    const o = { ...this.config.metrics }, s = { ...o[e] };
    i === void 0 ? Reflect.deleteProperty(s, t) : s[t] = i, Object.keys(s).length ? o[e] = s : delete o[e];
    const a = { ...this.config, metrics: o };
    Object.keys(o).length || delete a.metrics, this.changeConfig(a);
  }
  searches = /* @__PURE__ */ new Map();
  advanced = /* @__PURE__ */ new Set();
  picker(e, t, i, o, s, a = !0, r) {
    const c = Fn(this.hass, t, this.config?.area).filter((_) => _.id !== r), l = c.filter((_) => _.local && _.matching), h = typeof t != "string" && Ni(t, xt(this.hass, this.config?.area)), d = typeof t != "string" && Li(t, O(this.hass?.areas, this.config?.area)), u = t === "light" || t === "climate", b = u ? dt(this.hass, this.config?.area).filter((_) => _.startsWith(`${t}.`)) : [], g = u ? nt(this.hass, this.config?.area, t).filter((_) => _ !== r) : d ? [d] : l.length === 1 ? [l[0].id] : [], v = i ?? (a ? g : []), $ = this.searches.get(e) ?? "", w = this.advanced.has(e), A = c.filter((_) => !v.includes(_.id) && (w || _.matching) && _.label.toLowerCase().includes($.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${i === void 0 && !d && h ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : m}
      ${i === void 0 && d ? p`<small>Référence définie dans Home Assistant.</small>` : m}
      ${i === void 0 && !d && a && (u ? b.length : l.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : m}
      ${v.length ? v.map((_) => p`<div class="chosen">
        <span>${i === void 0 ? "Zone · " : ""}${c.find((E) => E.id === _)?.label ?? _}</span>
        <button type="button" aria-label=${`Retirer ${_}`} @click=${() => s(v.filter((E) => E !== _))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      <input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${W($)} @input=${(_) => {
      this.searches.set(e, N(_)), this.requestUpdate();
    }}>
      <select aria-label=${e} data-value="" @change=${(_) => {
      const E = N(_);
      A.some((y) => y.id === E) && (this.searches.delete(e), s(o ? [...v, E] : [E]));
    }}><option value="">${o ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((_) => p`<optgroup label=${_ ? "Dans la zone" : "Autres entités"}>
          ${A.filter((E) => E.local === _).slice(0, 100).map((E) => p`<option value=${E.id}>${E.label}</option>`)}
        </optgroup>`)}
      </select>
      ${A.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : m}
      ${a && i !== void 0 ? p`<button type="button" @click=${() => s(void 0)}>Suivre la zone</button>` : m}
      ${c.some((_) => !_.matching) ? this.checkbox("Avancé : inclure les entités atypiques", w, (_) => {
      _ ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : m}
    </div>`;
  }
  category(e, t, i, o) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${W(t)}
          @change=${(s) => i(s.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${o}</details>
      </div>`;
  }
  renderMetric(e, t) {
    const { key: i, label: o, field: s } = t, a = e.metrics?.[i], r = Ri(e, t) && U(a) && a?.opening_visibility !== "hidden", c = t.domain === "sensor", l = a?.mode ?? (i === "temperature" ? "value" : "icon"), h = (a?.show_trend ?? e.show_temperature_trend) !== !1;
    return this.category(o, r, (d) => {
      const u = { ...a };
      d && (delete u.visible, u.mode === "hidden" && delete u.mode, u.opening_visibility === "hidden" && delete u.opening_visibility), this.changeConfig({ ...e, [s]: d, ...d && a ? { metrics: { ...e.metrics, [i]: u } } : {} });
    }, p`${r ? p`<fieldset aria-label=${o}>
      ${this.picker(o, t, a?.entities, !c, (d) => this.changeMetric(i, "entities", d))}
      ${c ? p`<label>Affichage
        <select data-value=${l === "value" ? "value" : "icon"} @change=${(d) => this.changeMetric(i, "mode", N(d))}>
          <option value="value">Valeur</option><option value="icon">Icône + valeur</option>
        </select></label>` : p`<label>Afficher
        <select data-value=${a?.active_only || a?.opening_visibility === "open" ? "open" : "always"}
          @change=${(d) => i === "presence" ? this.changeMetric(i, "active_only", N(d) === "open") : this.changeMetric(i, "opening_visibility", N(d))}>
          <option value="always">Toujours</option><option value="open">${i === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>`}
      ${i === "temperature" ? p`${this.checkbox(
      "Afficher la flèche de tendance",
      h,
      (d) => this.changeMetric(i, "show_trend", d)
    )}
        ${h && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : m}` : m}
      ${i === "temperature" || l !== "value" ? p`<details><summary>Avancé</summary><fieldset>
        ${i === "temperature" ? this.precisionSelection(a?.precision) : m}
             ${(i === "doors" || i === "windows") && l !== "value" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${a?.opening_icon ?? ""} @change=${(d) => {
      this.changeMetric(i, "opening_icon", N(d) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(It).map(([d, u]) => p`<option value=${d}>${u.label}</option>`)}
                 </select>
               </label>` : m}
        ${!a?.opening_icon && l !== "value" ? this.selector(
      "Icône personnalisée",
      { icon: {} },
      a?.icon,
      (d) => this.changeMetric(i, "icon", typeof d == "string" && d.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${W(a?.icon ?? "")} placeholder=${t.icon}
            @change=${(d) => this.changeMetric(i, "icon", N(d).trim() || void 0)}></label>`
    ) : m}
      </fieldset></details>` : m}
    </fieldset>` : m}`);
  }
  precisionSelection(e) {
    return p`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(N(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => p`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  checkbox(e, t, i) {
    return p`
      <label><input type="checkbox" .checked=${W(t)}
          @change=${(o) => i(o.currentTarget.checked)}> ${e}</label>
    `;
  }
  equipment(e, t, i) {
    const o = t === "lighting", s = e[t], a = !!s && s.enabled !== !1, r = s?.information ?? a, c = e.lighting ?? {}, l = e.climate ?? {}, h = (x) => {
      const k = { enabled: a, information: r, ...s, ...x };
      !o && !s && (k.auto_entity = !0);
      for (const C of Object.keys(k)) k[C] === void 0 && delete k[C];
      this.changeConfig({ ...e, [t]: k });
    }, d = nt(this.hass, e.area, "climate"), u = l.entity ?? (l.auto_entity && d.length === 1 ? d[0] : void 0), b = O(this.hass?.states, u), { modes: g, single: v, range: $, on: w, off: A } = Fi(b), _ = v || $ || b?.attributes.temperature !== void 0, E = Nt(this.hass, e.area, c).map(({ id: x }) => Vi(O(this.hass?.states, x))), y = o ? p`
      ${this.picker(
      "Éclairage global",
      "light",
      c.global_entity ? [c.global_entity] : [],
      !1,
      (x) => h({ global_entity: x?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      c.entities,
      !0,
      (x) => h({ entities: x }),
      !0,
      c.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      l.entity ? [l.entity] : l.auto_entity ? void 0 : [],
      !1,
      (x) => h({ entity: x?.[0], auto_entity: x === void 0 })
    ), z = i ? a : r;
    return this.category(we[t], z, (x) => h(i ? { enabled: x } : { information: x, ...o && x && !c.display ? { display: "both" } : {} }), p`
      ${z ? p`<fieldset>
        ${i && r ? p`<details><summary>Sources partagées avec Informations</summary>${y}</details>` : y}
        ${i ? o ? p`
          ${Object.entries(Si).map(([x, k]) => {
      const C = x;
      return C === "show_power" || E.some((T) => T?.[C]) ? this.checkbox(
        k,
        c[C] !== !1,
        (T) => h({ [C]: T })
      ) : m;
    })}
          ${c.show_power !== !1 && (c.global_entity || r && E.length === 1) ? p`
            <label>Appui<select data-value=${c.tap_details ? "details" : "toggle"}
              @change=${(x) => h({ tap_details: N(x) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir les réglages</option>
            </select></label>
            ${c.tap_details ? m : this.checkbox(
      "Appui long : ouvrir les réglages",
      !c.disable_hold,
      (x) => h({ disable_hold: !x })
    )}` : m}
        ` : u ? p`
          ${Object.entries(Ci).map(([x, k]) => {
      const C = x;
      return C === "show_setpoint" && _ || C === "show_turn_on" && w || C === "show_turn_off" && (A || g?.includes("off")) ? this.checkbox(k, l[C] !== !1, (T) => h({ [C]: T })) : m;
    })}
          ${Object.entries(Ce).filter(([x]) => g?.includes(x)).map(([x, k]) => this.checkbox(
      k,
      l.modes?.[x] !== !1,
      (C) => h({ modes: { ...l.modes, [x]: C } })
    ))}
        ` : m : p`
          ${o ? p`<label>Affichage<select data-value=${c.display ?? "both"}
            @change=${(x) => h({ display: N(x) })}>
            <option value="icon">Icône</option><option value="value">Valeur</option><option value="both">Icône + valeur</option>
          </select></label>` : u ? p`
            ${_ ? p`<label>Affichage<select data-value=${l.show_target_temperature === !1 || !U(l.readings?.target_temperature) ? "mode" : "target"}
              @change=${(x) => h({
      show_mode: !0,
      show_target_temperature: N(x) === "target",
      readings: {
        ...l.readings,
        mode: { ...l.readings?.mode, visible: !0, mode: "auto" },
        target_temperature: { ...l.readings?.target_temperature, visible: !0, mode: "auto" }
      }
    })}>
              <option value="mode">Mode</option><option value="target">Mode + consigne</option>
            </select></label>` : m}
            ${this.checkbox(
      "Masquer le pictogramme à l’arrêt",
      !!l.hide_icon_when_off,
      (x) => h({ hide_icon_when_off: x })
    )}
          ` : m}
          <details><summary>Avancé · détails</summary><fieldset>
            ${Object.entries(o ? te : ae).map(([x, { label: k }]) => {
      if (o && x !== "power" && !E.some((I) => I?.[`show_${x}`]) || !o && (x === "target_temperature" && !_ || !u)) return m;
      const C = s?.readings ?? {}, T = O(C, x), R = (I) => h({ readings: { ...C, [x]: { ...T, ...I } } });
      return p`${this.checkbox(k, U(T), (I) => R({ visible: I, mode: T?.mode === "hidden" ? void 0 : T?.mode }))}
                ${U(T) ? p`<label>Icône · ${k}
                  <input .value=${W(T?.icon ?? "")} placeholder="Par défaut"
                    @change=${(I) => R({ icon: N(I).trim() })}></label>` : m}`;
    })}
          </fieldset></details>
        `}
      </fieldset>` : m}`);
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const i = e.zones ?? [], o = Math.min(this.zoneIndex, i.length - 1), s = i[o], a = e.scene ? yt(e.scene) : e.url, r = (l) => t({
      ...e,
      zones: i.map((h, d) => d === o ? { ...h, ...l } : h)
    }), c = (l, h, d) => this.picker(l, "zone", h ? [h] : [], !1, (u) => {
      u?.[0] && d(u[0]);
    }, !1);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${i.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${i.length < 16 ? Le(i.length, c("Nouvelle source", void 0, (l) => {
      this.zoneIndex = i.length, t({ ...e, zones: [...i, { entity: l, x: 50, y: 50, extent: 70, dynamic: l.startsWith("light.") }] });
    })) : m}
        ${s ? p`
          <label>Zone active<select data-value=${o} @change=${(l) => {
      this.zoneIndex = Number(N(l)), this.requestUpdate();
    }}>${i.map((l, h) => p`<option value=${h}>${h + 1} · ${l.entity}</option>`)}</select></label>
          ${c("Entité de la zone", s.entity, (l) => r({ entity: l }))}
          ${this.renderRoot.querySelector(".zones")?.open ? p`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(l) => {
      if (!l.detail) return;
      const h = l.currentTarget.getBoundingClientRect(), d = (u) => Math.min(100, Math.max(0, Math.round(u * 1e3) / 10));
      r({ x: d((l.clientX - h.left) / h.width), y: d((l.clientY - h.top) / h.height) });
    }}>
              <img alt="" src=${a ?? ""} referrerpolicy="no-referrer">
              ${i.map((l, h) => p`<b ?data-current=${h === o}
                style=${`left:${l.x}%;top:${l.y}%`}>${h + 1}</b>`)}
            </button>` : m}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([l, h]) => p`<label>${h} · ${s[l] ?? 100} %
              <input type="range" min=${l === "extent" ? 1 : 0} max=${l === "extent" ? 200 : 100} step=".1"
                .value=${String(s[l] ?? 100)}
                @input=${(d) => r({ [l]: d.target.valueAsNumber })}>
            </label>`)}
          ${s.layer ? m : p`
            ${s.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!s.dynamic,
      (l) => r({ dynamic: l })
    ) : m}
            <label>Teinte fixe ou de repli <input type="color" .value=${s.color ?? "#ffad56"}
              @change=${(l) => r({ color: N(l) })}></label>`}
          ${["mask", "layer"].map((l) => p`<label>${l === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${W(s[l] ?? "")}
              @change=${(h) => {
      const d = h.target;
      d.setCustomValidity(!d.value || et(d.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), d.reportValidity() && r({ mask: void 0, layer: void 0, [l]: d.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: i.filter((l, h) => h !== o) })}>
            Supprimer cette zone</button>` : m}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, i = (a, r = !1) => {
      const c = { ...e };
      r && (c.mode = a ? "immersive" : "standard");
      const l = { ...t };
      delete l.url, delete l.scene, delete l.cozy, r && t.cozy !== a?.cozy && delete l.sources, a || l.zones?.length ? c.background = { ...l, ...a } : delete c.background, this.changeConfig(c);
    }, o = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, s = t.cozy;
    return p`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !s)}
            @click=${() => i(void 0, !0)}>Aucune</button>
          ${o ? Object.keys(Oe).map((a) => p`
            <button type="button" aria-pressed=${String(s === a)}
              @click=${() => i({ cozy: a }, !0)}>
              <img alt="" loading="lazy" src=${Qe(a)}>Cozy · ${a === "salon-rustique" ? "Salon rustique" : Ie[a][0]}
            </button>`) : m}
        </div>
        ${s ? p`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${Oe[s].map((a, r) => {
      const c = t.sources?.[r] || void 0, l = xi(s, r), h = (u) => typeof u == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(u) && u.startsWith(`${l}.`), d = (u) => {
        const b = Oe[s].map((g, v) => t.sources?.[v] ?? "");
        b[r] = h(u) ? u : "", i({ ...t, sources: b });
      };
      return Le(`${s}-${r}`, this.picker(
        a,
        l,
        c ? [c] : [],
        !1,
        (u) => d(u?.[0]),
        !1
      ));
    })}` : m}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${o ? Object.keys(Ie).map((a) => p`
              <button type="button" aria-pressed=${String(t.scene === a)}
                @click=${() => i({ scene: a }, !0)}>
                <img alt="" loading="lazy" src=${yt(a)}
                  @error=${(r) => {
      r.target.hidden = !0;
    }}>${Ie[a][0]}
              </button>`) : m}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : m}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${W(t.url ?? "")}
            @input=${(a) => {
      const r = a.target;
      r.setCustomValidity(!r.value || ki(r.value) ? "" : "Chemin local ou URL HTTPS attendu.");
    }}
            @change=${(a) => {
      const r = a.target;
      r.reportValidity() && i(r.value ? { url: r.value } : void 0, !0);
    }}>
        </label>
        ${s || t.scene || t.url ? [
      ["x", "Position horizontale", 50],
      ["y", "Position verticale", 50],
      ["zoom", "Zoom", 100],
      ["shade", "Voile de contraste", s === "salon-rustique" ? 0 : 8],
      ["opacity", "Opacité de l’image", 100]
    ].map(([a, r, c]) => p`
          <label>${r} · ${t[a] ?? c} %
            <input type="range" min=${a === "zoom" ? 100 : 0} max=${a === "zoom" ? 300 : 100}
              .value=${String(t[a] ?? c)}
              @input=${(l) => i({ ...t, [a]: l.target.valueAsNumber })}>
          </label>`) : m}
        ${t.scene || t.url ? p`
          ${this.checkbox(
      "Activer les zones sur cette image",
      t.interactive !== !1,
      (a) => i({ ...t, interactive: a })
    )}
          ${t.interactive === !1 ? m : this.zoneEditor(t, i)}
        ` : m}
      </fieldset>
    </details>`;
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && xe(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !Je(this.hass?.areas, e.area)), i = qi(e, t), o = (s, a) => {
      if (a < 0 || a >= i.length || i[a] === s) return;
      const r = i.filter((c) => c !== s);
      r.splice(a, 0, s), this.changeConfig({ ...e, indicator_order: r });
    };
    return p`<ol class="indicator-order">
          ${me(i, (s) => s, (s, a) => p`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), o(this.draggedGroup, a), this.draggedGroup = void 0);
    }}>
              ${s === "lighting" || s === "climate" ? this.equipment(e, s, !1) : this.renderMetric(e, je.find((r) => r.key === s))}
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = s, r.dataTransfer?.setData("text/plain", we[s]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${we[s]}`} aria-disabled=${String(a === 0)}
                @click=${() => o(s, a - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${we[s]}`} aria-disabled=${String(a === i.length - 1)}
                @click=${() => o(s, a + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return m;
    const t = this.hass?.areas, i = Object.keys(t ?? {}).flatMap((r) => {
      const c = Je(t, r);
      return c ? [{ id: r, name: c }] : [];
    }).sort((r, c) => r.name.localeCompare(c.name)), o = e.area && !Je(t, e.area), { manual: s, ...a } = zi;
    return p`
      <div class="fields">
        <details open>
        <summary>Général</summary><fieldset>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (r) => this.changeText("area", typeof r == "string" ? r : ""),
      () => p`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(r) => this.changeText("area", N(r))}>
              <option value="">Aucune zone</option>
              ${o ? p`<option value=${e.area}>Zone indisponible</option>` : m}
              ${i.map(({ id: r, name: c }) => p`<option value=${r}>${c}</option>`)}
            </select>
            ${i.length === 0 ? p`<small>Aucune zone disponible.</small>` : m}
          `
    )}
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([r, c]) => this.checkbox(
      c,
      e[r] !== !1,
      (l) => this.changeConfig({ ...e, [r]: l })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${xe(e)} @change=${(r) => this.changeConfig({
      ...e,
      room_icon: N(r)
    })}>${Ze(Ei)}</select>
        </label>
        ${xe(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (r) => this.changeText("area_icon", typeof r == "string" ? r.trim() : ""),
      () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${W(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(r) => this.changeText("area_icon", N(r).trim())}>
          </label>`
    ) : m}
        ${e.show_name !== !1 ? p`
          <label for="name">Nom</label>
          <input id="name" .value=${W(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(r) => this.changeText("name", r.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${W(String(e.title_size ?? 24))}
              @change=${(r) => {
      const c = r.target;
      c.value && c.reportValidity() && this.changeConfig({ ...e, title_size: c.valueAsNumber });
    }}>
          </label>
        ` : m}

        ${!e.mode && !e.band && _e(e) === "standard" ? p`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? _t}
          @change=${(r) => this.changeConfig({
      ...e,
      presentation: N(r)
    })}>
          ${Ze(a)}
          ${e.presentation === "manual" ? p`<option value="manual">${s}</option>` : m}
        </select>` : m}
        </fieldset></details>
        <details><summary>Apparence</summary><fieldset>
        <label>Mode de la carte
          <select data-value=${_e(e)} @change=${(r) => {
      const c = N(r), l = e.background;
      this.changeConfig(c === "immersive" && !l?.cozy && !l?.url && !l?.scene ? { ...e, mode: c, background: { ...l, cozy: "salon" } } : { ...e, mode: c });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(r) => this.changeConfig({
      ...e,
      band: N(r)
    })}>${Ze(Mi)}</select>
        </label>
        ${_e(e) === "standard" ? p`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(r) => this.changeConfig({
      ...e,
      illumination: N(r)
    })}>${Ze(Ti)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? p`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${W(String(e.illumination_intensity ?? 70))}
              @input=${(r) => this.changeConfig({
      ...e,
      illumination_intensity: r.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : m}
        ` : m}
        ${xe(e) !== "none" ? this.checkbox(
      "Colorer l’icône selon l’éclairage",
      e.color_icon ?? e.lighting?.show_indicator ?? !0,
      (r) => this.changeConfig({ ...e, color_icon: r })
    ) : m}
        ${_e(e) === "immersive" ? this.gallery(e) : m}
        </fieldset></details>
        <details><summary>Informations</summary>${this.renderIndicatorOrder(e)}</details>
        <details><summary>Commandes</summary><fieldset>
          ${this.equipment(e, "lighting", !0)}
          ${this.equipment(e, "climate", !0)}
          ${this.checkbox("Menu trois points", e.show_more !== !1, (r) => this.changeConfig({ ...e, show_more: r }))}
        </fieldset></details>
      </div>
    `;
  }
  static styles = [Pi, de`
    .fields > details > summary { font-weight:600; padding:14px }
    .picker { display:grid; gap:6px; min-width:0 }
    .chosen { display:flex; align-items:center; justify-content:space-between; overflow-wrap:anywhere }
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
customElements.get(wt) || customElements.define(wt, po);
customElements.get(He) || customElements.define(He, uo);
const gi = window.customCards ??= [];
gi.some(({ type: n }) => n === He) || gi.push({
  type: He,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
