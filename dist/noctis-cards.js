function D(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function I(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function et(i, e) {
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
const tt = globalThis, Pt = tt.ShadowRoot && (tt.ShadyCSS === void 0 || tt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Nt = /* @__PURE__ */ Symbol(), Zt = /* @__PURE__ */ new WeakMap();
let Ai = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== Nt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Pt && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = Zt.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && Zt.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const se = (i) => new Ai(typeof i == "string" ? i : i + "", void 0, Nt), ge = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, o, s) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + i[s + 1], i[0]);
  return new Ai(t, i, Nt);
}, cn = (i, e) => {
  if (Pt) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), o = tt.litNonce;
    o !== void 0 && n.setAttribute("nonce", o), n.textContent = t.cssText, i.appendChild(n);
  }
}, Jt = Pt ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return se(t);
})(i) : i;
const { is: dn, defineProperty: un, getOwnPropertyDescriptor: hn, getOwnPropertyNames: pn, getOwnPropertySymbols: mn, getPrototypeOf: gn } = Object, ht = globalThis, Kt = ht.trustedTypes, fn = Kt ? Kt.emptyScript : "", bn = ht.reactiveElementPolyfillSupport, je = (i, e) => i, kt = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? fn : null;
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
} }, Si = (i, e) => !dn(i, e), Yt = { attribute: !0, type: String, converter: kt, reflect: !1, useDefault: !1, hasChanged: Si };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), ht.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let ke = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Yt) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), o = this.getPropertyDescriptor(e, n, t);
      o !== void 0 && un(this.prototype, e, o);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: o, set: s } = hn(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: o, set(a) {
      const r = o?.call(this);
      s?.call(this, a), this.requestUpdate(e, r, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Yt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(je("elementProperties"))) return;
    const e = gn(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(je("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(je("properties"))) {
      const t = this.properties, n = [...pn(t), ...mn(t)];
      for (const o of n) this.createProperty(o, t[o]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [n, o] of t) this.elementProperties.set(n, o);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, n] of this.elementProperties) {
      const o = this._$Eu(t, n);
      o !== void 0 && this._$Eh.set(o, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const n = new Set(e.flat(1 / 0).reverse());
      for (const o of n) t.unshift(Jt(o));
    } else e !== void 0 && t.push(Jt(e));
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
    return cn(e, this.constructor.elementStyles), e;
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
    const n = this.constructor.elementProperties.get(e), o = this.constructor._$Eu(e, n);
    if (o !== void 0 && n.reflect === !0) {
      const s = (n.converter?.toAttribute !== void 0 ? n.converter : kt).toAttribute(t, n.type);
      this._$Em = e, s == null ? this.removeAttribute(o) : this.setAttribute(o, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, o = n._$Eh.get(e);
    if (o !== void 0 && this._$Em !== o) {
      const s = n.getPropertyOptions(o), a = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : kt;
      this._$Em = o;
      const r = a.fromAttribute(t, s.type);
      this[o] = r ?? this._$Ej?.get(o) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, o = !1, s) {
    if (e !== void 0) {
      const a = this.constructor;
      if (o === !1 && (s = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? Si)(s, t) || n.useDefault && n.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: o, wrapped: s }, a) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), s !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), o === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [o, s] of n) {
        const { wrapped: a } = s, r = this[o];
        a !== !0 || this._$AL.has(o) || r === void 0 || this.C(o, void 0, s, r);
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
ke.elementStyles = [], ke.shadowRootOptions = { mode: "open" }, ke[je("elementProperties")] = /* @__PURE__ */ new Map(), ke[je("finalized")] = /* @__PURE__ */ new Map(), bn?.({ ReactiveElement: ke }), (ht.reactiveElementVersions ??= []).push("2.1.2");
const Lt = globalThis, Xt = (i) => i, ot = Lt.trustedTypes, Qt = ot ? ot.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Ci = "$lit$", he = `lit$${Math.random().toFixed(9).slice(2)}$`, zi = "?" + he, vn = `<${zi}>`, _e = document, De = () => _e.createComment(""), Be = (i) => i === null || typeof i != "object" && typeof i != "function", jt = Array.isArray, yn = (i) => jt(i) || typeof i?.[Symbol.iterator] == "function", yt = `[ 	
\f\r]`, Pe = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ei = /-->/g, ti = />/g, ve = RegExp(`>|${yt}(?:([^\\s"'>=/]+)(${yt}*=${yt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ii = /'/g, ni = /"/g, Mi = /^(?:script|style|textarea|title)$/i, $n = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), p = $n(1), J = /* @__PURE__ */ Symbol.for("lit-noChange"), m = /* @__PURE__ */ Symbol.for("lit-nothing"), oi = /* @__PURE__ */ new WeakMap(), $e = _e.createTreeWalker(_e, 129);
function Ei(i, e) {
  if (!jt(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Qt !== void 0 ? Qt.createHTML(e) : e;
}
const wn = (i, e) => {
  const t = i.length - 1, n = [];
  let o, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = Pe;
  for (let r = 0; r < t; r++) {
    const c = i[r];
    let l, h, u = -1, d = 0;
    for (; d < c.length && (a.lastIndex = d, h = a.exec(c), h !== null); ) d = a.lastIndex, a === Pe ? h[1] === "!--" ? a = ei : h[1] !== void 0 ? a = ti : h[2] !== void 0 ? (Mi.test(h[2]) && (o = RegExp("</" + h[2], "g")), a = ve) : h[3] !== void 0 && (a = ve) : a === ve ? h[0] === ">" ? (a = o ?? Pe, u = -1) : h[1] === void 0 ? u = -2 : (u = a.lastIndex - h[2].length, l = h[1], a = h[3] === void 0 ? ve : h[3] === '"' ? ni : ii) : a === ni || a === ii ? a = ve : a === ei || a === ti ? a = Pe : (a = ve, o = void 0);
    const f = a === ve && i[r + 1].startsWith("/>") ? " " : "";
    s += a === Pe ? c + vn : u >= 0 ? (n.push(l), c.slice(0, u) + Ci + c.slice(u) + he + f) : c + he + (u === -2 ? r : f);
  }
  return [Ei(i, s + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class We {
  constructor({ strings: e, _$litType$: t }, n) {
    let o;
    this.parts = [];
    let s = 0, a = 0;
    const r = e.length - 1, c = this.parts, [l, h] = wn(e, t);
    if (this.el = We.createElement(l, n), $e.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (o = $e.nextNode()) !== null && c.length < r; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const u of o.getAttributeNames()) if (u.endsWith(Ci)) {
          const d = h[a++], f = o.getAttribute(u).split(he), g = /([.?@])?(.*)/.exec(d);
          c.push({ type: 1, index: s, name: g[2], strings: f, ctor: g[1] === "." ? xn : g[1] === "?" ? kn : g[1] === "@" ? An : pt }), o.removeAttribute(u);
        } else u.startsWith(he) && (c.push({ type: 6, index: s }), o.removeAttribute(u));
        if (Mi.test(o.tagName)) {
          const u = o.textContent.split(he), d = u.length - 1;
          if (d > 0) {
            o.textContent = ot ? ot.emptyScript : "";
            for (let f = 0; f < d; f++) o.append(u[f], De()), $e.nextNode(), c.push({ type: 2, index: ++s });
            o.append(u[d], De());
          }
        }
      } else if (o.nodeType === 8) if (o.data === zi) c.push({ type: 2, index: s });
      else {
        let u = -1;
        for (; (u = o.data.indexOf(he, u + 1)) !== -1; ) c.push({ type: 7, index: s }), u += he.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const n = _e.createElement("template");
    return n.innerHTML = e, n;
  }
}
function Te(i, e, t = i, n) {
  if (e === J) return e;
  let o = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const s = Be(e) ? void 0 : e._$litDirective$;
  return o?.constructor !== s && (o?._$AO?.(!1), s === void 0 ? o = void 0 : (o = new s(i), o._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = o : t._$Cl = o), o !== void 0 && (e = Te(i, o._$AS(i, e.values), o, n)), e;
}
class _n {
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
    const { el: { content: t }, parts: n } = this._$AD, o = (e?.creationScope ?? _e).importNode(t, !0);
    $e.currentNode = o;
    let s = $e.nextNode(), a = 0, r = 0, c = n[0];
    for (; c !== void 0; ) {
      if (a === c.index) {
        let l;
        c.type === 2 ? l = new Re(s, s.nextSibling, this, e) : c.type === 1 ? l = new c.ctor(s, c.name, c.strings, this, e) : c.type === 6 && (l = new Sn(s, this, e)), this._$AV.push(l), c = n[++r];
      }
      a !== c?.index && (s = $e.nextNode(), a++);
    }
    return $e.currentNode = _e, o;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class Re {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, n, o) {
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = o, this._$Cv = o?.isConnected ?? !0;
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
    e = Te(this, e, t), Be(e) ? e === m || e == null || e === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : e !== this._$AH && e !== J && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : yn(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== m && Be(this._$AH) ? this._$AA.nextSibling.data = e : this.T(_e.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, o = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = We.createElement(Ei(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === o) this._$AH.p(t);
    else {
      const s = new _n(o, this), a = s.u(this.options);
      s.p(t), this.T(a), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = oi.get(e.strings);
    return t === void 0 && oi.set(e.strings, t = new We(e)), t;
  }
  k(e) {
    jt(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, o = 0;
    for (const s of e) o === t.length ? t.push(n = new Re(this.O(De()), this.O(De()), this, this.options)) : n = t[o], n._$AI(s), o++;
    o < t.length && (this._$AR(n && n._$AB.nextSibling, o), t.length = o);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = Xt(e).nextSibling;
      Xt(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class pt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, o, s) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = e, this.name = t, this._$AM = o, this.options = s, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = m;
  }
  _$AI(e, t = this, n, o) {
    const s = this.strings;
    let a = !1;
    if (s === void 0) e = Te(this, e, t, 0), a = !Be(e) || e !== this._$AH && e !== J, a && (this._$AH = e);
    else {
      const r = e;
      let c, l;
      for (e = s[0], c = 0; c < s.length - 1; c++) l = Te(this, r[n + c], t, c), l === J && (l = this._$AH[c]), a ||= !Be(l) || l !== this._$AH[c], l === m ? e = m : e !== m && (e += (l ?? "") + s[c + 1]), this._$AH[c] = l;
    }
    a && !o && this.j(e);
  }
  j(e) {
    e === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class xn extends pt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === m ? void 0 : e;
  }
}
class kn extends pt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== m);
  }
}
class An extends pt {
  constructor(e, t, n, o, s) {
    super(e, t, n, o, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = Te(this, e, t, 0) ?? m) === J) return;
    const n = this._$AH, o = e === m && n !== m || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, s = e !== m && (n === m || o);
    o && this.element.removeEventListener(this.name, this, n), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Sn {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Te(this, e);
  }
}
const Cn = { I: Re }, zn = Lt.litHtmlPolyfillSupport;
zn?.(We, Re), (Lt.litHtmlVersions ??= []).push("3.3.3");
const Mn = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let o = n._$litPart$;
  if (o === void 0) {
    const s = t?.renderBefore ?? null;
    n._$litPart$ = o = new Re(e.insertBefore(De(), s), s, void 0, t ?? {});
  }
  return o._$AI(i), o;
};
const Ht = globalThis;
let Me = class extends ke {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Mn(t, this.renderRoot, this.renderOptions);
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
Me._$litElement$ = !0, Me.finalized = !0, Ht.litElementHydrateSupport?.({ LitElement: Me });
const En = Ht.litElementPolyfillSupport;
En?.({ LitElement: Me });
(Ht.litElementVersions ??= []).push("4.2.2");
const ue = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, mt = (i) => (...e) => ({ _$litDirective$: i, values: e });
let gt = class {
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
const Ti = "important", Tn = " !" + Ti, ee = mt(class extends gt {
  constructor(i) {
    if (super(i), i.type !== ue.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
      const o = e[n];
      if (o != null) {
        this.ft.add(n);
        const s = typeof o == "string" && o.endsWith(Tn);
        n.includes("-") || s ? t.setProperty(n, s ? o.slice(0, -11) : o, s ? Ti : "") : t[n] = o;
      }
    }
    return J;
  }
});
const { I: On } = Cn, si = (i) => i, In = (i) => i.strings === void 0, ai = () => document.createComment(""), Ne = (i, e, t) => {
  const n = i._$AA.parentNode, o = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const s = n.insertBefore(ai(), o), a = n.insertBefore(ai(), o);
    t = new On(s, a, i, i.options);
  } else {
    const s = t._$AB.nextSibling, a = t._$AM, r = a !== i;
    if (r) {
      let c;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (c = i._$AU) !== a._$AU && t._$AP(c);
    }
    if (s !== o || r) {
      let c = t._$AA;
      for (; c !== s; ) {
        const l = si(c).nextSibling;
        si(n).insertBefore(c, o), c = l;
      }
    }
  }
  return t;
}, ye = (i, e, t = i) => (i._$AI(e, t), i), qn = {}, Ut = (i, e = qn) => i._$AH = e, Rn = (i) => i._$AH, $t = (i) => {
  i._$AR(), i._$AA.remove();
};
const Ve = mt(class extends gt {
  constructor() {
    super(...arguments), this.key = m;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (Ut(i), this.key = e), t;
  }
}), He = {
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
function Oi(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function st(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const o = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (o?.startsWith("data:image/webp;base64,")) return o;
  }
  return new URL(n, import.meta.url).href;
}
function Pn(i, e = []) {
  return He[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: st(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: st(i, n) }
  }] : []);
}
function at(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function Nn(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!D(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !at(e.mask, !0) || e.layer !== void 0 && !at(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function Ln(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((a) => Math.round(a * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const o = i.xy_color;
  if (Array.isArray(o) && o.length === 2 && o.every(Number.isFinite) && o[0] >= 0 && o[1] > 0 && o[0] + o[1] <= 1) {
    const [a, r] = o, c = 1 - a - r, l = [3.2406 * a - 1.5372 * r - 0.4986 * c, -0.9689 * a + 1.8758 * r + 0.0415 * c, 0.0557 * a - 0.204 * r + 1.057 * c], h = Math.max(...l);
    if (h > 0) return `rgb(${l.map((u) => Math.round(255 * Math.max(0, u / h) ** (1 / 2.2))).join(",")})`;
  }
  const s = i.color_temp_kelvin;
  if (typeof s == "number" && Number.isFinite(s) && s > 0) {
    const a = Math.max(0, Math.min(1, (s - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + a * 119)},${Math.round(52 + a * 203)})`;
  }
  return e;
}
function Ye(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const o = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: o, color: t };
  const s = e.attributes, a = Array.isArray(s.supported_color_modes) ? s.supported_color_modes : [s.color_mode], r = a.some((u) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u)), c = s.brightness, l = r && typeof c == "number" && Number.isFinite(c) ? Math.max(0, Math.min(255, c)) / 255 : 1, h = a.some((u) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u));
  return { power: o * l, color: i.dynamic && h ? Ln(s, t) : t };
}
function jn(i, e) {
  const t = new Set(i.map((c) => c.entity)), n = e?.connected === !1 ? void 0 : e?.states, o = (c) => {
    const l = I(n, c)?.attributes.entity_id;
    return Array.isArray(l) ? l.filter((h) => typeof h == "string") : [];
  }, s = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  function r(c) {
    const l = s.get(c);
    if (l) return l;
    const h = [c], u = new Set(h), d = /* @__PURE__ */ new Set();
    for (; h.length; ) {
      const g = h.pop(), b = o(g);
      b.length || d.add(g);
      for (const y of b)
        u.has(y) || (u.add(y), h.push(y));
    }
    u.delete(c);
    const f = { seen: u, leaves: d };
    return s.set(c, f), f;
  }
  return i.map((c) => {
    const l = I(n, c.entity);
    if (l?.state !== "on" || !o(c.entity).length) return Ye(c, l);
    const { seen: h, leaves: u } = r(c.entity), d = new Set(u);
    for (const g of h)
      if (t.has(g))
        for (const b of r(g).leaves) d.delete(b);
    for (const g of d)
      a.has(g) ? d.delete(g) : a.add(g);
    if (d.size === u.size) return Ye(c, l);
    let f = Ye(c);
    for (const g of d) {
      const b = Ye(c, I(n, g));
      b.power > f.power && (f = b);
    }
    return f;
  });
}
function z(i, e, t, n, o, s = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${o}" rx="${s}"/>`;
}
const V = "#101426", X = "url(#oak)", te = "url(#cloth)", At = "url(#sky)", rt = (i) => z(i, 312, 10, 82, V), ri = rt(352) + rt(676) + z(335, 299, 369, 17, X), li = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', ci = (i) => z(i, 253, 77, 60, te, 14), xe = (i) => rt(i + 5) + rt(i + 86) + z(i, 259, 100, 79, te, 22), Hn = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + z(128, 306, 74, 87, X, 21), Un = z(385, 0, 3, 104, V) + z(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${V}"/>`, wt = Array.from({ length: 5 }, (i, e) => z(300 + e * 58, 130, 56, 160, te)).join(""), Xe = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${V}" stroke="#637189" stroke-width="8"/>`, Dn = [0, 1, 2].map((i) => z(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, X) + z(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, V)).join(""), Ue = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", z(302, 228, 400, 149, te, 34) + ci(343) + ci(580) + z(282, 293, 445, 83, V, 24) + z(329, 309, 351, 35, te, 13) + z(449, 363, 83, 55, V) + z(382, 355, 214, 15, X, 8)],
  cuisine: ["Cuisine", wt + z(276, 54, 347, 127, X) + z(280, 181, 339, 4, "#ffcb81") + li + z(245, 274, 482, 112, X) + z(230, 268, 510, 13, "#bdb7b7") + z(325, 293, 126, 87, V) + z(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", xe(305) + xe(588) + ri + xe(394) + z(485, 239, 42, 60, X, 20) + z(496, 224, 19, 25, X)],
  chambre: ["Chambre", z(264, 188, 358, 183, X, 34) + z(280, 235, 152, 74, "#e1c4ab", 24) + z(447, 235, 151, 74, "#bcaeae", 24) + z(245, 286, 479, 109, te, 27) + z(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", ri + z(511, 233, 19, 68, V) + z(411, 147, 222, 130, V, 9) + z(417, 153, 210, 115, At) + xe(379) + z(368, 227, 122, 98, te, 19)],
  bains: ["Salle de bains", wt + li + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${te}"/>` + z(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", wt + z(349, 203, 117, 139, "#c2cad4", 14) + z(389, 311, 98, 79, te, 10) + z(353, 283, 229, 77, "#a4adbf", 38) + z(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", z(288, 187, 403, 202, te) + z(271, 171, 437, 22, X) + Xe(391, 300) + Xe(586, 300) + z(299, 201, 380, 22, V) + z(479, 111, 77, 60, te, 14)],
  garage: ["Garage", z(232, 56, 493, 335, V) + Array.from({ length: 6 }, (i, e) => z(240, 65 + e * 50, 478, 47, te)).join("") + Xe(357, 345) + Xe(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + z(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", z(311, 48, 203, 342, X) + z(470, 211, 31, 8, "#f4c985") + z(536, 306, 159, 82, V) + z(523, 291, 184, 20, X)],
  couloir: ["Couloir", Dn + z(398, 125, 125, 195, At) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", z(0, 247, 800, 9, V) + Array.from({ length: 10 }, (i, e) => z(20 + e * 80, 251, 5, 120, V)).join("") + xe(290) + xe(579) + z(470, 304, 10, 95, V) + z(409, 299, 134, 11, X)]
}, di = /* @__PURE__ */ new Map();
function St(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = di.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (s, a) => z(a * 47, 154 + a * 73 % 107, 49, 225, "#303653") + z(a * 47 + 13, 184 + a * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${z(0, 0, 800, 450, At)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : z(-117, -240, 635, 611, "url(#wall)") + z(532, 0, 10, 375, V) + z(738, 0, 14, 375, V)}
    ${z(0, 368, 800, 83, V)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${Hn}${Ue[i][1]}${Un}</svg>`, o = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return di.set(i, o), o;
}
function Ii(i, e = !1) {
  if (at(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function Bn(i) {
  if (i === void 0) return;
  if (!D(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(Ue, i.scene) || i.url !== void 0) || i.url !== void 0 && !Ii(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(He, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${Oi(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (Nn(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function ui(i, e) {
  const t = i.cozy ? st(i.cozy) : i.scene ? St(i.scene) : i.url;
  if (!t) return m;
  const n = i.x ?? 50, o = i.y ?? 50;
  return Ve(t, p`<div class="scene" aria-hidden="true" style=${ee({
    "--veil": String((i.shade ?? (i.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${ee({
    left: `${n}%`,
    top: `${o}%`,
    transformOrigin: `${n}% ${o}%`,
    transform: `translate(${-n}%,${-o}%) scale(${(i.zoom ?? 100) / 100})`,
    opacity: String((i.opacity ?? 100) / 100)
  })}>
      <img alt="" src=${t} decoding="async" loading="lazy" referrerpolicy="no-referrer"
        @load=${(s) => {
    const a = s.currentTarget, r = a.parentElement;
    a.naturalHeight && r && (r.style.setProperty("--ratio", String(a.naturalWidth / a.naturalHeight)), r.setAttribute("data-ready", ""));
  }}>
      ${i.zones?.map((s, a) => {
    const r = e[a], c = s.mask ?? s.layer, l = c ? `url("${c}")` : void 0;
    return p`<div class="emitter" data-kind=${s.layer ? "layer" : s.mask ? "mask" : "halo"}
          style=${ee({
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
const Wn = ge`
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
`, Vn = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, Fn = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function H(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function ie(i) {
  return H(i) && i?.mode !== "console";
}
function qi(i, e) {
  if (!D(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(Vn, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(Fn, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Oe = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, Ri = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, Pi = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, ne = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, le = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function Ee(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function Gn(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, o, s, a] of [
    [e, Ri, ne, "Éclairages"],
    [t, Pi, le, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!D(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity"], ...Object.keys(o)].some(
        (r) => n[r] !== void 0 && typeof n[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${a}.`);
      if (n.readings !== void 0) {
        if (!D(n.readings)) throw new Error(`Réglages d’affichage invalides : ${a}.`);
        for (const [r, c] of Object.entries(n.readings)) {
          if (!Object.hasOwn(s, r)) throw new Error(`Information inconnue : ${r}.`);
          qi(c, r);
        }
      }
    }
  if (D(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !Ee("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !Ee("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (D(t) && (t.entity !== void 0 && !Ee("climate", t.entity) || t.modes !== void 0 && (!D(t.modes) || Object.entries(t.modes).some(
    ([n, o]) => !Object.hasOwn(Oe, n) || typeof o != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const Fe = "noctis-room-card", hi = `custom:${Fe}`, Ct = "noctis-room-card-editor", me = [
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
], Ni = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, Li = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, ji = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, Hi = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, Ie = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, Zn = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, Ae = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { ...Ie.roof, label: "Fenêtre de toit (Velux)" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: Ie.garage
};
function Dt(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const Se = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, Jn = me.filter((i) => "coverClasses" in i);
function Ui(i) {
  return Jn.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function zt(i) {
  return i === "doors" || i === "windows";
}
const pi = Object.keys(Se);
function Mt(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...pi.slice(0, -2), "lighting", "climate"] : pi;
  return [...t, ...n.filter((o) => !t.includes(o))];
}
function Ce(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function ze(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const Et = "auto", Kn = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function Ge(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function Di(i) {
  if (!D(i) || i.type !== hi)
    throw new Error(`Type de carte attendu : ${hi}.`);
  for (const o of ["name", "area", "area_icon"])
    if (i[o] != null && typeof i[o] != "string")
      throw new Error(`Le champ ${o} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(Ni, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const o of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...me.map(({ field: s }) => s)])
    if (i[o] !== void 0 && typeof i[o] != "boolean")
      throw new Error(`Le champ ${o} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!D(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const o of me) {
      const s = i.metrics[o.key];
      if (s === void 0) continue;
      if (!D(s)) throw new Error(`Réglages invalides : ${o.label}.`);
      if (qi(s, o.label), s.opening_icon !== void 0 && (o.key !== "doors" && o.key !== "windows" || typeof s.opening_icon != "string" || !Object.hasOwn(Ie, s.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${o.label}.`);
      if (s.opening_visibility !== void 0 && (!("coverClasses" in o) || typeof s.opening_visibility != "string" || !Object.hasOwn(Zn, s.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${o.label}.`);
      if (s.active_only !== void 0 && (o.key !== "presence" || typeof s.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (s.show_trend !== void 0 && (o.key !== "temperature" || typeof s.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${o.label}.`);
      if (Bi(o) && s.precision !== void 0 && (typeof s.precision != "number" || !Number.isInteger(s.precision) || s.precision < 0 || s.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = s.entities;
      if (a !== void 0 && (!Array.isArray(a) || o.domain === "sensor" && a.length > 1 || a.some((r) => typeof r != "string" || !Kn.test(r) || !Ge(o, r))))
        throw new Error(`Sélection d’entités invalide : ${o.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!D(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const o = /* @__PURE__ */ new Set();
      for (const s of e.items) {
        if (!D(s) || !Dt(s.entity) || o.has(s.entity) || s.type !== void 0 && (typeof s.type != "string" || s.type !== "auto" && s.type !== "custom" && !Object.hasOwn(Ae, s.type)) || s.visibility !== void 0 && s.visibility !== "always" && s.visibility !== "open" || s.legacy_group !== void 0 && s.legacy_group !== "doors" && s.legacy_group !== "windows" || [s.icon, s.open_icon].some((a) => a !== void 0 && typeof a != "string"))
          throw new Error("Ouverture invalide ou en double.");
        o.add(s.entity);
      }
    }
  }
  if (Gn(i), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((o) => typeof o != "string" || !Object.hasOwn(Se, o)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive") throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(Li, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(ji, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(Hi, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (Bn(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const t = { ...i }, n = t.background;
  return t.mode === "immersive" && !n?.cozy && !n?.scene && !n?.url && (t.background = { ...n, cozy: "salon" }), i.name == null && delete t.name, i.area == null && delete t.area, i.area_icon == null && delete t.area_icon, t;
}
function Bi(i) {
  return i.key === "temperature";
}
function Yn(i) {
  return me.filter((e) => {
    if (i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return it(i, e) && H(t) && t?.opening_visibility !== "hidden";
  });
}
function mi(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function it(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const gi = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let o = e; o <= t; o++) n.set(i[o], o);
  return n;
}, pe = mt(class extends gt {
  constructor(i) {
    if (super(i), i.type !== ue.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(i, e, t) {
    let n;
    t === void 0 ? t = e : e !== void 0 && (n = e);
    const o = [], s = [];
    let a = 0;
    for (const r of i) o[a] = n ? n(r, a) : a, s[a] = t(r, a), a++;
    return { values: s, keys: o };
  }
  render(i, e, t) {
    return this.dt(i, e, t).values;
  }
  update(i, [e, t, n]) {
    const o = Rn(i), { values: s, keys: a } = this.dt(e, t, n);
    if (!Array.isArray(o)) return this.ut = a, s;
    const r = this.ut ??= [], c = [];
    let l, h, u = 0, d = o.length - 1, f = 0, g = s.length - 1;
    for (; u <= d && f <= g; ) if (o[u] === null) u++;
    else if (o[d] === null) d--;
    else if (r[u] === a[f]) c[f] = ye(o[u], s[f]), u++, f++;
    else if (r[d] === a[g]) c[g] = ye(o[d], s[g]), d--, g--;
    else if (r[u] === a[g]) c[g] = ye(o[u], s[g]), Ne(i, c[g + 1], o[u]), u++, g--;
    else if (r[d] === a[f]) c[f] = ye(o[d], s[f]), Ne(i, o[u], o[d]), d--, f++;
    else if (l === void 0 && (l = gi(a, f, g), h = gi(r, u, d)), l.has(r[u])) if (l.has(r[d])) {
      const b = h.get(a[f]), y = b !== void 0 ? o[b] : null;
      if (y === null) {
        const w = Ne(i, o[u]);
        ye(w, s[f]), c[f] = w;
      } else c[f] = ye(y, s[f]), Ne(i, o[u], y), o[b] = null;
      f++;
    } else $t(o[d]), d--;
    else $t(o[u]), u++;
    for (; f <= g; ) {
      const b = Ne(i, c[g + 1]);
      ye(b, s[f]), c[f++] = b;
    }
    for (; u <= d; ) {
      const b = o[u++];
      b !== null && $t(b);
    }
    return this.ut = a, Ut(i, c), J;
  }
});
function Xn(i, e) {
  return p`
    <ha-card>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const Qn = ge`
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
`, Wi = ge`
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
function eo(i) {
  return i >= 225 && i < 410;
}
function fi(i, e, t, n) {
  const { width: o, height: s } = i, a = o >= 148 && s >= 100 && (e === "side" || e === "auto" && s > o * 1.35), r = n && (e === "overlay" || !a && s < 114), c = a ? Math.min(132, Math.floor(o * 0.36)) : o, l = Math.max(0, Math.min(5, Math.floor((Math.min(c, s) - 44) / 2))), h = Math.max(0, c - 2 * l), u = 47, d = !a && !n, f = a ? Math.floor((s - 2 * l + 3) / u) : Math.max(1, Math.min(2, Math.floor((s * (n ? 0.4 : 1) - (d ? 0 : 2 * l) + 3) / u))), g = t.reduce((C, M) => C + (M.preferred ?? M.width) + 3, -3), b = !a && !n && f > 1 && eo(o) && t.length > 1 && g > h, y = /* @__PURE__ */ new Map(), w = () => {
    const C = [[]];
    let M = h;
    for (const { key: j } of t) {
      const P = y.get(j);
      if (P === void 0) continue;
      const B = C.at(-1);
      (M < P || a && B.length || b && B[0] === "title") && (C.push([]), M = h), C.at(-1).push(j), M -= P + 3;
    }
    return C;
  }, _ = [...t].sort((C, M) => C.priority - M.priority);
  for (const { key: C, minimum: M } of _)
    C !== "more" && M > h || (y.set(C, Math.min(M, h)), w().length > f && y.delete(C));
  const S = w().length;
  for (const { key: C, width: M, alternatives: j } of _) {
    const P = y.get(C);
    if (P !== void 0) {
      for (const B of j ?? [M])
        if (!(B > h)) {
          if (y.set(C, B), w().length <= S) break;
          y.set(C, P);
        }
    }
  }
  const T = _.find((C) => C.fallback);
  !y.size && T && h > 0 && y.set(T.key, h);
  const v = y.size ? w() : [], $ = v.length * u - 3, x = d ? Math.max(0, Math.min(l, Math.floor((s - $) / 2))) : l, A = v.length ? a ? c : Math.min(s, $ + x * 2) : 0;
  return { rows: v, widths: y, side: a, overlay: r, padding: l, blockPadding: x, size: A };
}
const to = ge`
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
  .band .console-access { font-size:12px; min-inline-size:0; padding-inline:0; overflow:hidden }
  .room-summary { display:grid; margin-top:10px; gap:4px; overflow-wrap:anywhere }
  .room-summary button { width:100%; height:auto; min-height:44px; padding:6px 10px; justify-content:start; text-align:start }
  .room-summary button:disabled { background:none; opacity:1 }
`, F = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function io({ width: i, height: e }, t, n, o, s) {
  const { padding: a, gap: r, titleHeight: c, areaHeight: l, metricHeight: h } = F, u = i - 2 * a, d = e - 2 * a, f = Math.max(0, Math.floor((d + r) / (h + r))), g = n === "vertical" || n === "manual", b = (w) => {
    const _ = (u - (w - 1) * r) / w, S = t.flatMap(({ widths: j }, P) => {
      const B = j.findIndex((R) => R <= _);
      return B < 0 ? [] : [{ index: P, variant: B }];
    }).slice(0, w * f), T = Math.min(w, Math.max(1, S.length)), v = Math.ceil(S.length / T);
    let $ = d - v * h - Math.max(0, v - 1) * r;
    const x = c + (S.length ? r : 0), A = o && u >= 28 && $ >= x;
    A && ($ -= x);
    const C = l + (A || S.length ? r : 0), M = s && u >= 28 && $ >= C;
    return {
      columns: T,
      visible: S,
      showTitle: A,
      showArea: M,
      degradation: S.reduce((j, { variant: P }) => j + P, 0)
    };
  };
  let y = b(1);
  for (let w = 2; w <= t.length; w++) {
    const _ = b(w), S = _.visible.length - y.visible.length, T = Number(_.showTitle) - Number(y.showTitle), v = (_.columns - y.columns) * (g ? -1 : 1), $ = y.degradation - _.degradation;
    (S || T || (n === "auto" ? $ || v : v || $) || Number(_.showArea) - Number(y.showArea)) > 0 && (y = _);
  }
  return y;
}
function re(i, e = !1, t = "") {
  return p`
    ${i.icon ? p`
      <span class="icon">
        ${e ? m : p`
          <ha-icon .icon=${i.icon}></ha-icon>
          ${i.statusIcon ? p`<ha-icon class="status" .icon=${i.statusIcon}></ha-icon>` : m}
        `}
      </span>
    ` : m}
    ${i.label ? p`<span class="label">${i.label}${i.value ? t : ""}</span>` : m}
    ${i.value ? p`<bdi class="value">${i.value}</bdi>` : m}
  `;
}
function lt(i, e, t, n = !1) {
  const o = t?.content ?? "text", s = t?.mode === "console" ? "full" : t?.mode ?? "auto", a = { icon: e.icon, statusIcon: e.statusIcon };
  if (!H(t)) return [];
  if (s === "symbol") return [{ kind: "icon", ...a }];
  if (s === "value")
    return _t(e, n);
  if (s === "icon" || o === "icon") {
    if (i.domain === "sensor") {
      const u = _t(e, n);
      return [...u.map((d) => ({ ...d, ...a })), ...u];
    }
    return [{ kind: "icon", ...a }];
  }
  const r = [], c = { kind: "full", label: i.label, value: e.value }, l = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  o === "both" && s !== "compact" && r.push({ ...c, ...a }), s === "full" && r.push(c), o === "both" && r.push({ ...l, ...a }), s === "auto" && r.push(c), r.push(l);
  const h = _t(e, n);
  return o === "both" && i.domain === "sensor" && r.push(...h.map((u) => ({ ...u, ...a }))), r.push(...h), o === "both" && i.domain !== "sensor" && r.push({ kind: "icon", ...a }), r;
}
function _t(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
function ce(i) {
  if (!D(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const bi = /* @__PURE__ */ new WeakMap();
function Ze(i, e) {
  const t = i?.entities;
  if (!t || !e || !I(i.areas, e)) return [];
  let n = bi.get(t);
  if (!n || n.devices !== i.devices) {
    const o = /* @__PURE__ */ new Map();
    for (const s of Object.keys(t).sort()) {
      const a = t[s];
      if (!a || a.hidden || a.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(s)) continue;
      const r = a.area_id || I(i.devices, a.device_id)?.area_id;
      if (!r) continue;
      const c = o.get(r);
      c ? c.push(s) : o.set(r, [s]);
    }
    n = { devices: i.devices, ids: o }, bi.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function Tt(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of Ze(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const o = I(i?.states, n), s = o?.attributes.device_class;
    typeof s == "string" && s ? t.set(n, s) : ce(o) === void 0 && t.set(n, void 0);
  }
  return t;
}
function no(i, e, t) {
  return Ge(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((o) => o === t) : !1;
}
function Vi(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && Ge(i, t));
}
function ft(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!no(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const o = n.unit_of_measurement;
    return !o || (i.key === "humidity" ? o === "%" : ["°C", "°F", "K"].includes(String(o)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((o) => o === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function ct(i, e, t) {
  const n = Ze(i, e).filter((s) => s.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const o = I(i?.states, n[0]);
  return o && ft(t, n[0], o) ? n : [];
}
function Fi(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && Ge(i, t) ? t : void 0;
}
function vi(i, e, t) {
  const n = new Set(Ze(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([o, s]) => {
    if (!s || !(typeof e != "string" ? Ge(e, o) : e === "opening" ? Dt(o) : e === "zone" ? /^(light|binary_sensor)\./.test(o) : o.startsWith(`${e}.`))) return [];
    const a = s.attributes.friendly_name;
    return [{
      id: o,
      label: typeof a == "string" && a !== o ? `${a} (${o})` : o,
      local: n.has(o),
      matching: e === "opening" ? Gi(i, o, s) : ft(e, o, s)
    }];
  }).sort((o, s) => Number(s.local) - Number(o.local) || o.label.localeCompare(s.label));
}
const yi = /* @__PURE__ */ new WeakMap();
function Gi(i, e, t) {
  const n = i?.connection ?? i?.entities, o = n && (yi.get(n) ?? /* @__PURE__ */ new Set());
  return t && ft("opening", e, t) ? (o && n && (o.add(e), yi.set(n, o)), !0) : typeof t?.attributes.device_class == "string" || ce(t) !== void 0 ? (o?.delete(e), !1) : o?.has(e) ?? !1;
}
function Zi(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (Ui(e).length) return [];
  const t = Ji(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function Ji(i, e) {
  return Ze(i, e).filter((t) => Dt(t) && Gi(i, t, I(i?.states, t)));
}
function Ki(i, e, t, n) {
  const o = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${o} ${n}` : o;
}
function oo(i, e, t) {
  const n = ce(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const o = e.attributes.unit_of_measurement;
  return t !== void 0 ? Ki(i, Number(n), t, o) : i?.formatEntityState?.(e) || (typeof o == "string" && o ? `${n} ${o}` : n);
}
function Yi(i, e) {
  const t = ce(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function so(i, e) {
  const t = I(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, o = n ? Yi(e.entity, t) : void 0, s = n ? o === !0 ? "open" : o === !1 ? "closed" : "unknown" : "unavailable", a = t?.attributes.device_class, r = a === "window" ? Ae.window : a === "garage" || a === "garage_door" ? Ae.garage : Ae.door, c = e.type && e.type !== "auto" && e.type !== "custom" ? Ae[e.type] : r, l = s === "unknown" ? "mdi:help-circle-outline" : s === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? c[s] : s === "open" && e.open_icon?.trim() || e.icon?.trim() || r[s], h = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, u = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[s];
  return { status: s, icon: l, label: h, description: u };
}
function Xi(i, e, t, n, o, s) {
  const a = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = i?.connected !== !1, c = t?.entities ?? Array.from(o).filter(([S, T]) => {
    if (T === void 0) return !1;
    const v = I(i?.states, S);
    return v && ft(e, S, v);
  }).map(([S]) => S), l = Fi(e, n), h = t?.entities ?? (l ? [l] : c.length === 1 ? c : []), u = h.map((S) => I(i?.states, S)), d = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [S, T] of u.entries()) {
      const v = oo(i, T, Bi(e) ? t?.precision ?? 1 : void 0);
      if (v !== void 0)
        return s?.push(h[S]), r ? { value: v, compactValue: v, icon: d || e.icon, unavailable: !1 } : a;
    }
    return h.length && s?.push(h[0]), a;
  }
  const f = h.map((S, T) => Yi(S, u[T]));
  s?.push(...h);
  const g = f.includes(!0), b = "coverClasses" in e, y = t?.opening_icon ? Ie[t.opening_icon] : void 0, w = !t?.entities && !l && Vi(e, o);
  if (!r || !g && (w || !f.length || f.includes(void 0))) {
    const S = b && !w && r && u.length > 0 && u.every(($) => $ && $.state !== "unavailable"), T = b ? {
      ...a,
      opening: S ? "unknown" : "unavailable",
      ...S ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : a, v = y?.closed ?? d;
    return v ? { ...T, icon: v, statusIcon: T.icon } : T;
  }
  const _ = g ? y?.open ?? e.icon : y?.closed ?? e.inactiveIcon;
  return {
    value: g ? e.active : e.inactive,
    compactValue: g ? e.compactActive : e.compactInactive,
    icon: y ? _ : d || _,
    statusIcon: !y && d ? _ : void 0,
    unavailable: !1,
    active: g,
    opening: b ? g ? "open" : "closed" : void 0
  };
}
const G = mt(class extends gt {
  constructor(i) {
    if (super(i), i.type !== ue.PROPERTY && i.type !== ue.ATTRIBUTE && i.type !== ue.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!In(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === J || e === m) return e;
    const t = i.element, n = i.name;
    if (i.type === ue.PROPERTY) {
      if (e === t[n]) return J;
    } else if (i.type === ue.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return J;
    } else if (i.type === ue.ATTRIBUTE && t.getAttribute(n) === e + "") return J;
    return Ut(i), e;
  }
});
function we(i, e, t, n, o = n, s) {
  if (!H(t)) return;
  const a = t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, c = {
    value: n,
    compactValue: o,
    icon: a || s || e.icon,
    statusIcon: a ? s : void 0,
    unavailable: n === "Indisponible"
  };
  c.unavailable && (c.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (a || e === le.mode ? "both" : "text") }, [h] = lt(r, c, l), [u] = !t?.mode || t.mode === "auto" ? lt(r, c, { ...l, mode: "compact" }) : [h], d = e === le.mode ? "mode" : e === le.target_temperature ? "setpoint" : e === le.current_temperature ? "equipment-temperature" : e === ne.power ? "power" : e === ne.brightness ? "brightness" : e === ne.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: d,
    inline: ie(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${n}`,
    normal: h,
    narrow: u,
    powerIcon: e === ne.power && !a && !t?.content && (!t?.mode || t.mode === "auto") ? s : void 0
  });
}
const ao = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Bt = ["hs", "xy", "rgb", "rgbw", "rgbww"], Qe = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, ro = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function Qi(i) {
  return I(ro, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function Q(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function en(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function tn(i, e, t, n, o, s) {
  const a = Q(n), r = Q(o);
  if (a === void 0 || r === void 0 || r < a) return;
  const c = Q(t);
  return { type: "number", key: i, label: e, value: c !== void 0 && c >= a && c <= r ? c : void 0, min: a, max: r, step: s };
}
function Ot(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function $i(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function lo(i, e) {
  const t = String(i.attributes.color_mode), n = Ot(e), o = Ot(i.attributes.rgb_color);
  if (i.state !== "on" || !Bt.includes(t) || !n || !o) return !1;
  const s = t === "hs" || t === "xy", a = (l) => s ? Math.max(...l) / 255 : 1, r = a(o), c = a(n);
  return r > 0 && c > 0 && o.every(
    (l, h) => Math.abs(l / r - n[h] / c) <= 2
  );
}
function co(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(Oe, i) ? Oe[i] : i;
}
function Wt(i, e, t) {
  const n = t.global_entity, o = ct(i, e, "light").filter((a) => a !== n), s = [...new Set(t.entities ?? (o.length === 1 ? o : []))].filter((a) => a !== n && Ee("light", a)).map((a) => ({ id: a, global: !1 }));
  return Ee("light", n) && s.unshift({ id: n, global: !0 }), s;
}
function nn(i) {
  const e = en(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => ao.includes(t)),
      show_color: e.some((t) => Bt.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function on(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? en(i.attributes.hvac_modes) : void 0, t = Q(i?.attributes.supported_features), n = (o) => t === void 0 ? void 0 : !!(t & o);
  return {
    modes: e,
    single: n(Qe.targetTemperature),
    range: n(Qe.targetRange),
    on: n(Qe.turnOn),
    off: n(Qe.turnOff)
  };
}
function uo(i, e, t) {
  const n = e.attributes, o = nn(e), s = e.state === "on", a = s ? "Allumé" : "Éteint", r = i.readings?.power;
  if (H(r) && (t.power = s ? "on" : "off"), t.compactIcon = r?.icon && ie(r) ? r.icon : s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", s && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), we(
    t,
    ne.power,
    r,
    a,
    a,
    s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const c = H(r) ? [s ? "off" : "on"] : ["on", "off"];
    for (const l of c)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (h) => h.state === l
      });
  }
  if (o?.show_brightness) {
    const c = Q(n.brightness), l = c === void 0 ? void 0 : Math.max(1, Math.round(c * 100 / 255));
    e.state === "on" && l !== void 0 && (ie(i.readings?.brightness) && (t.compactValue = `${l}%`), we(t, ne.brightness, i.readings?.brightness, `${l} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: H(i.readings?.brightness) ? l : void 0
      }],
      confirmed: (h, u) => h.state === "on" && typeof u.brightness_pct == "number" && Math.abs((Q(h.attributes.brightness) ?? -255) - u.brightness_pct * 255 / 100) <= 1
    });
  }
  if (o?.show_color) {
    const c = Bt.includes(String(n.color_mode)) ? Ot(n.rgb_color) : void 0;
    e.state === "on" && c && we(t, ne.color, i.readings?.color, $i(c)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: c && H(i.readings?.color) ? $i(c) : void 0
      }],
      confirmed: (l, h) => lo(l, h.rgb_color)
    });
  }
  if (o?.show_color_temperature) {
    const c = n.color_mode === "color_temp" ? Q(n.color_temp_kelvin) : void 0, l = tn(
      "color_temp_kelvin",
      "Température de couleur (K)",
      H(i.readings?.color_temperature) ? c : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && c !== void 0 && we(t, ne.color_temperature, i.readings?.color_temperature, `${c} K`), i.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (h, u) => h.state === "on" && h.attributes.color_mode === "color_temp" && h.attributes.color_temp_kelvin === u.color_temp_kelvin
    });
  }
}
function ho(i, e, t, n, o) {
  const s = n.attributes, a = on(n), r = a.modes ?? [], c = a.range && (!a.single || n.state === "heat_cool"), l = a.single && n.state !== "heat_cool" && !c, h = typeof s.temperature_unit == "string" ? s.temperature_unit : i?.config?.unit_system?.temperature, u = (g) => {
    const b = Q(s[g]);
    return b === void 0 ? "Indisponible" : Ki(i, b, t, h);
  }, d = e.show_mode !== !1 && H(e.readings?.mode), f = e.show_target_temperature !== !1 && H(e.readings?.target_temperature);
  if (d) {
    const g = co(n.state), [b, y] = Qi(n.state), w = n.state === "off" && r.includes("cool") && !r.some((_) => ["heat", "heat_cool"].includes(_)) ? "mdi:snowflake" : b;
    o.mode = { key: n.state, label: g, color: y }, o.compactIcon = e.readings?.mode?.icon || w, we(o, le.mode, e.readings?.mode, g, g, w);
  }
  if (e.show_current_temperature !== !1 && we(o, le.current_temperature, e.readings?.current_temperature, u("current_temperature")), f && (c || l) && (ie(e.readings?.target_temperature) && n.state !== "off" && !c && Q(s.temperature) !== void 0 && (o.compactValue = u("temperature").replace(/\s/g, "")), ie(e.readings?.target_temperature) && n.state !== "off" && c && Q(s.target_temp_low) !== void 0 && Q(s.target_temp_high) !== void 0 && (o.compactRange = [u("target_temp_low").replace(/\s/g, ""), u("target_temp_high").replace(/\s/g, "")]), we(o, le.target_temperature, e.readings?.target_temperature, c ? `${u("target_temp_low")} – ${u("target_temp_high")}` : u("temperature"))), e.show_turn_on !== !1 && (!d || n.state === "off") && a.on && o.commands.push({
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
      pressed: d ? n.state === "off" : void 0,
      confirmed: (b) => b.state === "off"
    });
  }
  for (const [g, b] of Object.entries(Oe))
    !r.includes(g) || e.modes?.[g] === !1 || o.commands.push({
      key: `mode_${g}`,
      label: b,
      service: "set_hvac_mode",
      data: { hvac_mode: g },
      pressed: d ? n.state === g : void 0,
      confirmed: (y) => y.state === g
    });
  if (e.show_setpoint !== !1 && (c || l)) {
    const g = Q(s.target_temp_step), y = (c ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: w, label: _ }) => tn(
      w,
      h ? `${_} (${h})` : _,
      f ? s[w] : void 0,
      s.min_temp,
      s.max_temp,
      g !== void 0 && g > 0 ? g : "any"
    ));
    y.every((w) => w !== void 0) && o.commands.push({
      key: c ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: y.map((w) => ({ ...w, unit: h })),
      mode: n.state,
      confirmed: (w, _) => w.state === n.state && y.every(({ key: S }) => Math.abs((Q(w.attributes[S]) ?? 1 / 0) - Number(_[S])) < 1e-6)
    });
  }
}
function It(i, e, t = !1) {
  const n = [], o = (l, h, u = !1) => {
    const d = I(i?.states, h), f = i?.connected !== !1 && ce(d) !== void 0 && (l !== "light" || d?.state === "on" || d?.state === "off"), g = d?.attributes.friendly_name, b = typeof g == "string" && g.trim() ? g : h, y = {
      id: h,
      domain: l,
      label: u ? `Éclairage global : ${b}` : b,
      available: f,
      readings: [],
      commands: []
    };
    f && d && (l === "light" && s && uo(s, d, y), l === "climate" && a && ho(i, a, e.metrics?.temperature?.precision ?? 1, d, y), (l === "light" ? s : a)?.enabled === !1 && (y.commands = [])), (!f || y.readings.length || y.commands.length || t && (u || l === "climate")) && n.push(y);
  }, { lighting: s, climate: a } = e;
  if (s && (s.enabled !== !1 || s.information) && Object.keys(ne).some((l) => s[`show_${l}`] !== !1 || H(s.readings?.[l])))
    for (const { id: l, global: h } of Wt(i, e.area, s)) o("light", l, h);
  const r = a?.auto_entity ? ct(i, e.area, "climate") : [], c = a?.entity ?? (r.length === 1 ? r[0] : void 0);
  return a && (a.enabled !== !1 || a.information) && Ee("climate", c) && ([
    a.show_mode !== !1 && H(a.readings?.mode),
    a.show_current_temperature !== !1 && H(a.readings?.current_temperature),
    a.show_target_temperature !== !1 && H(a.readings?.target_temperature),
    a.show_setpoint,
    a.show_turn_on,
    a.show_turn_off
  ].some((h) => h !== !1) || Object.keys(Oe).some((h) => a.modes?.[h] !== !1)) && o("climate", c), n;
}
function sn(i, e, t) {
  const n = { ...i.data };
  for (const o of i.fields ?? []) {
    const s = e.get(o.key);
    if (!s?.trim()) return;
    if (o.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(s) || s === "#000000") return;
      n[o.key] = [1, 3, 5].map((a) => Number.parseInt(s.slice(a, a + 2), 16));
    } else {
      const a = Number(s), r = o.step === "any" ? 0 : (a - o.min) / o.step, c = o.key === t && a === o.value;
      if (!Number.isFinite(a) || a < o.min || a > o.max || !c && Math.abs(r - Math.round(r)) > 1e-6) return;
      n[o.key] = a;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function wi(i, e) {
  if (i.key !== "temperature" && i.key !== "range" || i.mode !== e.mode) return;
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const o of i.fields ?? []) {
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
    } else n = o.key;
    t.set(o.key, String(s));
  }
  if (t.has(e.field)) return sn(i, t, n);
}
const po = 12e3, mo = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function xt(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && I(
    I(i.services, e),
    t
  ));
}
class go {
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
      const o = I(e.states, t);
      !o || ce(o) === void 0 || (n.command.mode !== void 0 && o.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(o, n.data) && this.finish(t, n, "État confirmé."));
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
  async activate(e, t, n, o, s, a, r) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || a || !o || this.pending.has(t)) return;
    const c = s(), l = It(c, o).find((y) => y.id === t), h = l?.commands.find((y) => y.key === n);
    if (!l || !h || h.pressed || !c?.callService || !xt(c, l.domain, h.service)) return;
    const u = e.currentTarget.closest(".command");
    if (h.mode !== void 0 && !r && u?.getAttribute("data-mode") !== h.mode) return;
    const d = u?.querySelectorAll("input") ?? [], f = r ? wi(h, r) : sn(h, new Map(Array.from(d, ({ name: y, value: w }) => [y, w])));
    if (!f) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const g = I(c.states, t);
    if (g && h.confirmed(g, f)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const b = {
      command: h,
      data: f,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, b, "État non confirmé dans le délai prévu."), po)
    };
    this.pending.set(t, b), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(l.domain, h.service, f, { entity_id: t }, !1), this.pending.get(t) !== b) return;
      b.acknowledged = !0, b.uncertain ? this.finish(t, b, b.uncertain) : this.updateStates(s());
    } catch (y) {
      const w = D(y) && ["unauthorized", "forbidden", "permission_denied"].includes(String(y.code));
      this.finish(t, b, w ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
  command(e, t, n, o, s) {
    const { id: a, label: r } = e, c = this.pending.has(a), l = (d) => o(d, a, t.key), h = `${t.label} — ${r}`;
    if (!t.fields) {
      const d = e.domain === "climate" && t.key !== "on" ? Qi(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${h} title=${h}
        style=${d ? `--mode-accent:${d[1]}` : m}
        aria-pressed=${t.pressed === void 0 ? m : String(t.pressed)}
        aria-disabled=${c || t.pressed ? "true" : m}
        ?disabled=${n} @click=${l}>
        <ha-icon aria-hidden="true" .icon=${d?.[0] ?? `mdi:${mo[t.key] ?? "tune"}`}></ha-icon>
        ${s ? t.label : m}
      </button>`;
    }
    const u = t.fields[0];
    if (u.type === "color") return p`<div class="command swatches">
      ${s ? p`<strong>Couleur</strong>` : m}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${u.key} .value=${G(u.value ?? "#000000")}
          ?disabled=${n || c} @change=${l}>
      </label>
      ${s ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([d, f]) => p`<button type="button" aria-label=${f} title=${f}
          style=${`background:${d}`} ?disabled=${n || c} @click=${(g) => {
      const b = g.currentTarget.closest(".command").querySelector("input");
      b.value = d, l(g);
    }}></button>`) : m}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const d = `${a}:${t.key}:${s}`, f = this.gestures.has(d), g = () => {
        const w = this.gestures.get(d);
        this.gestures.delete(d), w === !1 && this.host.requestUpdate(), w === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, b = t.key === "brightness" ? " %" : " K", y = u.value === void 0 ? "À régler" : `${u.value}${b}`;
      return p`<label class="command slider">
        ${s ? p`<strong>${u.label}</strong><span class="slider-value"
          .textContent=${f ? J : G(y)}></span>` : m}
        <input type="range" aria-label=${u.label} name=${u.key}
          min=${u.value === void 0 ? u.min - 1 : u.min} max=${u.max} step=${u.step}
          .value=${f ? J : G(String(u.value ?? u.min - 1))}
          aria-valuetext=${f ? J : u.value === void 0 ? G("À régler") : m}
          @pointerdown=${(w) => {
        w.isTrusted && w.isPrimary && w.button === 0 && this.gestures.set(d, !1);
      }}
          @pointerup=${g} @lostpointercapture=${g}
          @pointercancel=${() => {
        g(), this.host.requestUpdate();
      }}
          @blur=${g}
          @input=${(w) => {
        this.gestures.has(d) && this.gestures.set(d, !0);
        const _ = w.currentTarget;
        _.valueAsNumber < u.min && (_.valueAsNumber = u.min), _.removeAttribute("aria-valuetext");
        const S = _.closest("label")?.querySelector(".slider-value");
        S && (S.textContent = `${_.value}${b}`);
      }}
          @keydown=${(w) => {
        w.repeat && w.preventDefault();
      }}
          ?disabled=${n || c} @change=${(w) => {
        g(), l(w);
      }}>
      </label>`;
    }
    return t.fields.every((d) => d.type === "number" && d.value !== void 0) ? p`<div class="setpoints">${pe(t.fields, (d) => `${t.mode}:${d.key}`, (d) => {
      if (d.type !== "number" || d.value === void 0) return m;
      const f = d.value, g = d.key === "target_temp_low" ? "heat" : d.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", b = (y) => {
        const w = { field: d.key, mode: t.mode, displayed: f, direction: y }, _ = `${y > 0 ? "Augmenter" : "Diminuer"} la ${d.label.toLowerCase()} — ${r}`, S = c || !wi(t, w);
        return p`<button type="button" aria-label=${_} title=${_} aria-disabled=${String(n || S)}
            @click=${(T) => {
          !n && !S && o(T, a, t.key, w);
        }}>
            ${y > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${g}>
          ${s ? p`<strong>${d.label}</strong>` : m}
          <div class="stepper">${b(-1)}<b title=${d.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(f)}${s && d.unit ? ` ${d.unit}` : "°"}
          </b>${b(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? m}>
      ${t.fields.map((d) => d.type === "number" ? p`
        <label>${s ? d.label : m}
          <input type="number" aria-label=${d.label} name=${d.key} .value=${String(d.value ?? "")}
            min=${d.min} max=${d.max} step=${d.step} ?disabled=${n || c}
            @keydown=${(f) => {
      f.key === "Enter" && l(f);
    }}>
        </label>` : m)}
      <button type="button" title=${h} aria-label=${h}
        ?disabled=${n || c} @click=${l}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, o, s, a, r, c, l, h = !0) {
    const u = Math.max(1, Math.floor((o + 4) / 328)), d = Math.max(1, Math.floor((s + 1) / 42)), f = u * d, g = e.slice(0, f);
    f > 1 && e.length > f && e.at(-1)?.domain === "climate" && (g[f - 1] = e[e.length - 1]);
    const b = (o + 4) / Math.max(1, Math.min(u, g.length)) - 4, y = e.find(({ id: v }) => v === this.selected) ?? e[0], w = this.selected === "room" ? void 0 : y, _ = (v, $) => {
      const { id: x, label: A, commands: C } = v, M = t ? "" : this.messages.get(x), j = A.startsWith("Éclairage global : ") ? "Éclairage" : A === a ? v.domain === "light" ? "Lumière" : "Climat" : A;
      let P = b - 130;
      const B = $ ? C : [...C].sort((R, U) => +(U.key === "temperature") - +(R.key === "temperature")).filter(({ key: R }) => {
        if (R === "range" || R === "color_temperature") return !1;
        const U = R === "brightness" ? 90 : R === "temperature" ? 128 : 36;
        return P < U ? !1 : (P -= U, !0);
      });
      return p`<section class="equipment-item" aria-label=${A}
        style=${v.mode ? `--hvac:${v.mode.color}` : m}>
        ${$ ? m : p`<div class="caption">
          ${h ? p`<strong title=${A}>${j}</strong>` : p`<button class="caption-link" type="button" aria-label=${`Détails — ${A}`} ?disabled=${t}
              @click=${(R) => this.details(x, R.currentTarget)}>${j}</button>`}
          ${v.available ? v.readings.filter((R) => R.inline).slice(0, 1).map(({ narrow: R, description: U, powerIcon: K }) => p`
               <span ?data-power=${!!K} ?data-hvac-reading=${!!v.mode}
                 title=${U} aria-label=${U}>${K ? p`
                <ha-icon aria-hidden="true" .icon=${K} ?data-lit=${K === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${U}</span>` : re(R)}</span>`) : "Indisponible"}
        </div>`}
        ${$ ? this.sheet(v, B, n, t, r, l) : pe(B, ({ key: R, mode: U }) => `${R}:${U}`, (R) => this.command(
        v,
        R,
        t || !xt(n, v.domain, R.service),
        r,
        !1
      ))}
        <span role="status" class=${$ ? "" : "sr-only"}>${M ?? ""}</span>
        ${$ || !h || !v.available && e.length <= f ? m : S(v)}
      </section>`;
    }, S = (v) => p`
      <button type="button" class=${h ? "more" : "caption-link"} aria-label=${`Détails — ${v.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(v.id) ?? "Détails"}
         @click=${($) => this.details(v.id, $.currentTarget)}>${h ? e.length > f && v === g.at(-1) && b >= 134 ? p`<b>+${e.length - f}</b>` : p`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails"}</button>`, T = b < 134 || s < 38;
    return p`
      ${c ? m : p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${T ? 1 : Math.min(u, g.length)}`}>
        ${T ? S(y) : pe(g, ({ id: v }) => v, (v) => _(v, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${n?.themes?.darkMode === !1} @close=${(v) => {
      if (v.currentTarget.open) return;
      this.selected = void 0;
      const $ = this.trigger;
      this.trigger = void 0;
      const x = this.host.shadowRoot, A = this.host.ownerDocument.activeElement;
      if ($ && x && (!$.isConnected || !x.activeElement && (A === this.host || A === this.host.ownerDocument.body))) {
        const C = $.dataset.bandFocus, M = C?.endsWith(":brightness") ? C.slice(0, -11) : C;
        ($.isConnected && !$.matches(":disabled") ? $ : (M ? x.querySelector(`[data-band-focus="${CSS.escape(M)}"]:enabled`) : null) ?? x.querySelector(".band :is(.more,.shortcut,.console-access):enabled, .equipment :is(.more,.caption-link):enabled"))?.focus({ preventScroll: !0 });
      }
      this.host.requestUpdate();
    }}>
        ${this.selected ? p`
          <header>
            <h3 tabindex="-1">${w?.domain === "climate" ? "Chauffage et climatisation" : w?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${(v) => v.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !w ? p`<select aria-label="Équipement" .value=${G(w?.id ?? "room")} @change=${(v) => {
      this.selected = v.target.value, this.host.requestUpdate();
    }}>
              ${c ? p`<option value="room">Informations de la pièce</option>` : m}
              ${e.map(({ id: v, label: $ }) => p`<option value=${v} ?selected=${w?.id === v}>${$}</option>`)}
            </select>` : w ? p`<p class="sheet-device">${w.label}</p>` : m}
          ${w ? pe([w], ({ id: v }) => v, (v) => _(v, !0)) : m}
          ${c && w ? p`<details class="sheet-details"><summary>Informations de la pièce</summary>${c}</details>` : c}
        ` : m}
      </dialog>
    `;
  }
  sheet(e, t, n, o, s, a) {
    const r = e.domain === "climate", c = (g) => pe(g, (b) => `${b.key}:${b.mode}`, (b) => this.command(e, b, o || !xt(n, e.domain, b.service), s, !0)), l = ({ description: g, normal: b, kind: y, automatic: w }) => p`
      <div class="equipment-reading" title=${y === "equipment-temperature" ? `Température interne (PAC) : ${b.value ?? ""}` : g}>
        ${y === "equipment-temperature" && w ? p`<span>Température interne (PAC) <b>${b.value}</b></span>` : p`<span>${re(b, !1, " :")}</span>`}
      </div>`, h = e.readings.find(({ kind: g }) => g === "mode"), u = e.readings.find(({ kind: g }) => g === "power"), d = e.readings.filter(({ kind: g, automatic: b, normal: y }) => r ? g === "equipment-temperature" || g === "setpoint" && (!t.some((w) => w.key === "temperature" || w.key === "range") || !b && (y.icon || y.label)) : g !== "power" && g !== "brightness" && !(b && g === "color-temperature" && t.some((w) => w.key === "color_temperature"))), f = e.readings.find(({ kind: g, automatic: b }) => g === "brightness" && (!b || !t.some((y) => y.key === "brightness")));
    return p`
      ${r && (a?.temperature || a?.humidity) ? p`<div class="sheet-ambient">
        ${a.temperature ? p`<span>Température ambiante</span><strong>${a.temperature}</strong>` : m}
        ${a.humidity ? p`<small>Humidité · ${a.humidity}</small>` : m}
      </div>` : m}
      ${e.available ? m : p`<p>Indisponible</p>`}
      ${h && e.mode ? h.automatic ? p`<p class="sheet-state"><span>Mode sélectionné</span> <b>${e.mode.label}</b></p>` : l(h) : m}
      ${u && e.power ? u.automatic ? p`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : m} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : l(u) : m}
      ${f ? l(f) : m}
      ${t.some((g) => !g.fields) ? p`<div class=${r ? "mode-grid" : "light-actions"}>
        ${c(t.filter((g) => !g.fields))}
      </div>` : m}
      ${c(t.filter((g) => g.fields))}
      ${d.length ? p`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${d.map(l)}</details>` : m}
      ${e.available && !e.readings.length && !t.length ? p`<p>Aucune lecture ni commande affichée.</p>` : m}
    `;
  }
}
const fo = ge`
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
`, qe = 6e4, dt = 120 * qe, bo = 5 * qe, ut = 5 * qe, qt = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakMap();
function vo(i) {
  const { session: e, id: t } = i, n = Rt.get(e) ?? /* @__PURE__ */ new Map();
  n.set(t, Date.now()), Rt.set(e, n), qt.get(e)?.delete(t);
}
function yo(i) {
  let e = qt.get(i.session);
  e || (e = /* @__PURE__ */ new Map(), qt.set(i.session, e));
  const t = Date.now(), n = e.get(i.id);
  if (n && n.expires > t) return n.entries;
  const o = Promise.resolve().then(async () => {
    const r = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [i.id],
      start_time: new Date(t - dt).toISOString(),
      end_time: new Date(t).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), c = D(r) ? I(r, i.id) : void 0;
    return Array.isArray(c) ? c.map((l) => D(l) && typeof l.lu == "number" ? { ...l, boundary: Math.abs(l.lu * 1e3 - (t - dt)) < 1e3 } : l) : [];
  }).catch(() => []), s = { expires: t + ut, entries: o };
  e.set(i.id, s);
  const a = e;
  return setTimeout(() => {
    a.get(i.id) === s && a.delete(i.id);
  }, ut), o;
}
function nt(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function $o(i, e, t, n, o) {
  let s, a = -1 / 0;
  for (const l of i) {
    if (!D(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const h = l.lu * 1e3;
    if (h > n || h <= a) return;
    a = h;
    const u = D(l.a) && l.a.unit_of_measurement === e ? nt(l.s) : void 0;
    if (u === void 0 || h <= n - bo) {
      const d = o !== void 0 && o <= h + 1 && u === t;
      s = h >= n - dt || l.boundary && h >= n - dt - ut || d && h >= n - 1440 * qe ? u : void 0;
    }
  }
  if (s === void 0) return;
  const r = t - s, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < c ? "steady" : r > 0 ? "up" : "down";
}
class an {
  source;
  timer;
  redraw;
  direction;
  reason = "";
  constructor(e) {
    this.redraw = e;
  }
  sync(e, t) {
    const n = I(e?.states, t), o = n?.attributes.unit_of_measurement, s = this.source;
    if (s) {
      const r = I(e?.states, s.id);
      (e?.connected === !1 || nt(ce(r)) === void 0 || r?.attributes.unit_of_measurement !== s.unit) && vo(s);
    }
    if (!t || !e?.callWS || e.connected === !1 || typeof o != "string" || !o || nt(ce(n)) === void 0) {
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
    e.history = await yo(e), this.source === e && (this.timer = setTimeout(() => {
      this.refresh(e);
    }, ut), this.updateDirection(e));
  }
  updateDirection(e) {
    const t = I(e.hass.states, e.id), n = nt(ce(t));
    if (!e.history) return;
    const o = Date.parse(t?.last_changed ?? t?.last_updated ?? ""), s = Date.now(), a = Number.isFinite(o) && (o > s || o < s - 1440 * qe && Date.parse(t?.last_updated ?? t?.last_changed ?? "") < s - 1440 * qe), r = Rt.get(e.session)?.get(e.id), c = r === void 0 ? e.history : e.history.filter((h) => D(h) && typeof h.lu == "number" && h.lu * 1e3 > r), l = n === void 0 || a ? void 0 : $o(c, e.unit, n, s, o);
    this.publish(l, l ? "" : a ? "Mesure périmée." : e.history.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const rn = "#ffd8a4";
function wo({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: o } = i;
  if (e === "color_temp" || e === void 0) {
    const s = typeof t == "number" && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (s && Number.isFinite(s)) {
      const a = Math.max(0, Math.min(1, (s - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * a)}, ${Math.round(169 + 61 * a)}, ${Math.round(96 + 159 * a)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(o) && o.length === 3 && o.every((s) => Number.isInteger(s) && s >= 0 && s <= 255) && o.some((s) => s > 0) ? `rgb(${o.join(", ")})` : rn;
}
function _o(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  function a(u) {
    const d = I(n, u)?.attributes.entity_id;
    return Array.isArray(d) ? d.filter((f) => typeof f == "string" && f.startsWith("light.") && f !== u) : [];
  }
  function r(u, d) {
    if (!(u === d || s.has(u))) {
      s.add(u);
      for (const f of a(u)) r(f, d);
    }
  }
  function c(u) {
    if (o.has(u)) return;
    o.add(u);
    const d = I(n, u);
    if (!d) return;
    const f = a(u), g = f.filter((b) => ["on", "off"].includes(I(n, b)?.state ?? ""));
    if (g.length && (g.length === f.length || d.state !== "on")) g.forEach(c);
    else if (d.state === "on") {
      t.set(u, d);
      for (const b of f) r(b, u);
    }
  }
  e.forEach(c);
  let l = 0;
  const h = /* @__PURE__ */ new Set();
  for (const [u, d] of t) {
    if (s.has(u)) continue;
    const { brightness: f, color_mode: g, supported_color_modes: b } = d.attributes, w = !(g === "onoff" || Array.isArray(b) && b.length === 1 && b[0] === "onoff") && typeof f == "number" && Number.isFinite(f) ? Math.max(0, Math.min(255, f)) / 255 : 0.75;
    l = Math.max(l, w), w > 0 && h.add(wo(d));
  }
  return { power: l, color: h.size === 1 ? [...h][0] : rn };
}
const xo = ge`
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
`, _i = 184, xi = { up: "mdi:arrow-top-right", down: "mdi:arrow-bottom-right", steady: "mdi:arrow-right" };
class ko extends Me {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new go(this);
  temperatureTrend = new an(() => this.requestUpdate());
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
    return document.createElement(Ct);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Et, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = Di(e), this.bandWidths = {}, this.shortcuts = It(void 0, this.config).filter((s) => s.domain === "climate" || s.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const n = Ce(this.config) === "immersive";
    this.compact = n || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((s) => s.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !n);
    const o = this.config.background;
    this.image = n ? o?.cozy ? { ...o, zones: Pn(o.cozy, o.sources) } : o?.interactive === !1 ? { ...o, zones: [] } : o : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const v = jn(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(v) && (this.lights = v, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? It(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const o = I(t?.areas, e.area), s = et(t?.areas, e.area), a = e.name?.trim(), r = e.show_name === !1 ? void 0 : a || s || "Pièce", c = Tt(t, e.area), l = ze(e), h = Ce(e) === "standard" && e.illumination && e.illumination !== "none", u = e.color_icon ?? e.lighting?.show_indicator ?? !0, d = e.lighting || l === "light" || h || u ? Wt(t, e.area, e.lighting ?? {}) : [], f = e.lighting?.global_entity && e.lighting.entities === void 0 ? d.filter((v) => v.global) : d, g = d[0]?.id, b = I(t?.states, g), y = b?.attributes.icon, w = l === "area" ? o?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof y == "string" && y.trim() ? y : I(t?.entities, g)?.icon || void 0 : void 0, _ = _o(t, f.map(({ id: v }) => v)), S = {
      presentation: e.presentation ?? Et,
      title: r,
      area: e.show_area !== !1 && s !== r ? s : void 0,
      icon: w,
      iconEntity: l === "light" && !w ? b : void 0,
      hasLightIconSlot: l === "light" && !!g,
      iconOn: u && _.power > 0,
      iconColor: u && _.power > 0 ? _.color : void 0,
      illumination: h ? _ : void 0,
      metrics: Yn(e).flatMap((v) => {
        const $ = e.metrics?.[v.key], x = [], A = Xi(t, v, $, o, c, x);
        if ($?.active_only && !A.active) return [];
        if ($?.opening_visibility === "open" && A.opening !== "open") return [];
        const C = this.compact && !$?.content && (!$?.mode || $.mode === "auto"), M = C ? {
          ...$,
          content: "icon",
          mode: v.key === "temperature" ? "value" : "auto"
        } : $;
        C && v.key === "humidity" && !$?.icon && !A.unavailable && (A.icon = "mdi:water-outline");
        const j = A.value, P = `${v.label} : ${j}`;
        if (this.compact && v.domain === "sensor" && !A.unavailable) {
          A.value = A.compactValue = A.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const fe = v.key === "humidity" && I(t?.states, x[0]);
          fe && fe.attributes.unit_of_measurement === "%" && (A.value = A.compactValue = `${Math.round(Number(fe.state))}%`);
        }
        const B = v.key === "humidity", R = v.key === "temperature" ? $?.precision ?? 1 : 0, U = `−88${R ? `,${"8".repeat(R)}` : ""}`, K = this.compact ? lt(v, {
          ...A,
          icon: v.icon,
          statusIcon: void 0,
          value: v.domain === "sensor" ? B ? "100%" : `${U}°${A.value.endsWith("°F") ? "F" : ""}` : "Indisponible",
          compactValue: v.domain === "sensor" ? B ? "100%" : `${U}°${A.value.endsWith("°F") ? "F" : ""}` : "Indisp."
        }, M, !0) : void 0;
        return [{
          ids: x,
          field: v.field,
          description: P,
          value: A.unavailable ? void 0 : j,
          opening: A.opening,
          console: $?.mode === "console",
          history: v.domain === "sensor" ? "history" : void 0,
          variants: lt(v, A, M, this.compact),
          sizing: K
        }];
      })
    };
    if (this.compact) {
      const v = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      S.metrics.sort(($, x) => v.findIndex((A) => A === $.field) - v.findIndex((A) => A === x.field));
    }
    for (const v of Zi(t, e)) {
      const { status: $, icon: x, label: A, description: C } = so(t, v);
      v.visibility === "open" && $ === "closed" || S.metrics.push({
        field: `opening:${v.entity}`,
        ids: [v.entity],
        description: `${A} : ${C}`,
        opening: $,
        legacyGroup: v.legacy_group,
        variants: [{ kind: "icon", icon: x }]
      });
    }
    if (!this.compact && S.metrics.some((v) => v.legacyGroup)) {
      const v = ($) => {
        const x = me.findIndex((A) => A.field === $.field || A.key === $.legacyGroup);
        return x === -1 ? me.length : x;
      };
      S.metrics.sort(($, x) => v($) - v(x));
    }
    const T = JSON.stringify(S);
    T !== this.signature && (this.signature = T, this.compact || (this.measuredLayout = void 0), this.room = S);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : _i / 50;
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
      const n = `${this.viewportBlockInsets}px`;
      this.style.getPropertyValue("--noctis-band-insets") !== n && this.style.setProperty("--noctis-band-insets", n);
    }
    (e.has("room") || e.has("controls") || e.has("config")) && this.measureLayout(), this.focusedBandItem && !this.shadowRoot?.activeElement && (this.renderRoot.querySelector(`[data-band-focus="${CSS.escape(this.focusedBandItem)}"]`) ?? this.renderRoot.querySelector(".band :is(.more,.console-access,[data-domain], [data-opening-entity])"))?.focus({ preventScroll: !0 });
  }
  syncTrend() {
    const e = this.config, t = mi(e) && ie(e?.metrics?.temperature) && this.isConnected ? this.room?.metrics.find((n) => n.field === "show_temperature")?.ids[0] : void 0;
    this.temperatureTrend.sync(this.homeAssistant, t);
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((o) => {
      if (this.observer === n) {
        for (const { target: s, contentRect: { width: a, height: r }, borderBoxSize: c, contentBoxSize: l } of o)
          if (s === e) {
            const h = Math.max(0, (c[0]?.blockSize ?? r) - (l[0]?.blockSize ?? r));
            (a !== this.viewportSize?.width || r !== this.viewportSize.height || h !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: a, height: r }, this.viewportBlockInsets = h;
          }
        this.measureLayout();
      }
    });
    this.observer = n, n.observe(e), n.observe(t);
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: n, area: o } = this.room, s = this.renderRoot.querySelectorAll(".measure-strip .metric-body");
    let a = 0;
    const r = e.map(({ variants: _ }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: _.map(() => s[a++].offsetWidth + 1)
    }));
    if (this.compact) {
      const _ = Object.fromEntries(e.map(({ field: T }, v) => [T, r[v].widths])), S = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (S !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(_)) && (this.headingWidth = S, this.bandWidths = _, this.requestUpdate());
      return;
    }
    const { width: c, height: l } = this.viewportSize, h = l - 2 * F.padding, u = this.controls?.length ?? 0, d = (n ? F.titleHeight + F.gap : 0) + (e.length ? F.metricHeight + F.gap : 0), f = Math.max(1, Math.floor((h - d + 1) / 42)), g = Math.max(1, Math.floor((c - 4) / 328)), b = u && c > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      h,
      c < 142 ? 40 : Math.min(f, Math.ceil(u / g)) * 42 - 1
    ))) : 0, y = l - (b ? b + F.gap : 0);
    this.equipmentHeight !== b && (this.equipmentHeight = b);
    const w = io({ width: c, height: y }, r, t, !!n, !!o);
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
  shortcut(e, t, n, o = !0, s = !1) {
    const { id: a, domain: r, commands: c, label: l, compactIcon: h, indicator: u, compactValue: d, compactRange: f, power: g } = e, b = c.filter((E) => E.key === "on" || E.key === "off"), y = o && r === "light" && b.length > 0 && !this.config?.lighting?.tap_details, w = (E) => {
      this.inEditor() || this.panel.details(a, E);
    }, { pending: _, message: S } = this.panel.feedback(a), T = y ? b.length === 1 ? b[0].label : "Marche / arrêt" : "Détails", v = y ? I(this.homeAssistant?.states, a)?.state : void 0, $ = `${T}:${v ?? ""}`, x = e.readings.filter((E) => E.inline), A = s ? void 0 : x.find((E) => E.kind === "mode"), C = x.find((E) => E.kind === "setpoint"), M = A ? e.mode : void 0, j = x.some((E) => E.kind === "power") && g ? g === "on" ? "Allumé" : "Éteint" : void 0, P = d ?? f?.join(" – "), B = [`${T} — ${n?.title ?? l}`, M?.label ?? j, P].filter(Boolean).join(" · "), R = e.available ? r === "climate" && !A ? "mdi:thermostat" : h ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", U = t && C?.automatic ? f : void 0, K = A && !A.automatic ? t ? A.normal : A.narrow : void 0, fe = !s && (r === "light" || !K && (!t || !C || !!A)), de = (E, Z) => {
      const k = E.getBoundingClientRect();
      return Z.clientX >= k.left && Z.clientX < k.right && Z.clientY >= k.top && Z.clientY < k.bottom;
    }, Je = p`<button class="shortcut" type="button" data-domain=${r} data-band-focus=${a}
      style=${ee({ "--lamp": n ? this.room?.iconColor : u, "--hvac": M?.color })}
      ?data-on=${n ? n.on : !!u}
      data-hvac-mode=${M?.key ?? m}
      ?data-setpoint-slot=${t && r === "climate" && !K && (A || !e.available) && !(U && A?.automatic)}
      data-light-state=${g ?? m}
      title=${S ?? B}
      aria-label=${B} aria-busy=${String(_)} ?disabled=${this.inEditor()}
      @pointerdown=${(E) => {
      if (this.cancelHold(), this.cancelTap = !E.isPrimary || E.button !== 0, this.pressed = E.isTrusted && !this.cancelTap ? { target: E.currentTarget, action: $ } : void 0, this.cancelTap || !E.isTrusted || !y) return;
      const Z = E.currentTarget;
      Z.setPointerCapture(E.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), Z.isConnected && de(Z, E) && !this.config?.lighting?.disable_hold && w(Z);
      }, 500);
    }}
      @pointermove=${(E) => {
      this.hold && !de(E.currentTarget, E) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(E) => {
      de(E.currentTarget, E) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(E) => {
      this.cancelTap && E.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(E) => E.preventDefault()}
      @keydown=${(E) => {
      (E.key === "ArrowDown" || E.key === "ContextMenu") && (E.preventDefault(), w(E.currentTarget)), E.repeat && E.preventDefault();
    }}
      @click=${(E) => {
      E.stopPropagation();
      const Z = this.pressed?.target === E.currentTarget && this.pressed?.action === $;
      if (this.pressed = void 0, !E.isTrusted || E.detail && (this.cancelTap || !Z) || this.inEditor()) return;
      if (!y) return w(E.currentTarget);
      const k = I(this.homeAssistant?.states, a)?.state;
      k !== "on" && k !== "off" || this.panel.activate(
        E,
        a,
        k === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${n ? n.icon : fe && !(U && A?.automatic) ? p`<ha-icon aria-hidden="true"
          .icon=${_ ? "mdi:clock-outline" : R}></ha-icon>` : m}
        ${K ? re(K, !1, " :") : m}
        ${t && A?.automatic && M?.key === "off" ? p`<span>${M.label}</span>` : m}
        ${U ? p`<span class="band-dual" aria-hidden="true">${U.map((E, Z) => p`
          <span data-tone=${Z === 0 ? "heat" : "cool"}>
            ${A?.automatic && M?.key === "heat_cool" ? p`<ha-icon .icon=${Z === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : m}${E}
          </span>`)}</span>` : t && C && P ? C.automatic ? p`<span>${P}</span>` : re(C.normal, !1, " :") : m}
        ${t && r === "climate" ? x.filter((E) => E.kind === "equipment-temperature" && !E.automatic).map((E) => re(E.normal, !1, " :")) : m}
    </button>`;
    return Ve(a, r === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== m}>
       ${Je}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : m}
    </div>` : Je);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: o, power: s } = e, a = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return m;
    if (a) return p`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${s === "on" ? o ?? "Allumé" : s === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(d) => this.panel.details(t, d.currentTarget)}>
      ${a !== "value" ? p`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : m}
      ${a !== "icon" ? o ?? (s === "on" ? "On" : s === "off" ? "Off" : "—") : m}</button>`;
    const r = e.readings.filter((d) => d.inline), c = r.some((d) => d.kind === "brightness"), l = r.filter((d) => d.kind === "brightness" || !d.automatic || d.kind === "power" && !c), h = !e.available && (ie(this.config?.lighting?.readings?.power) || ie(this.config?.lighting?.readings?.brightness)), u = s === "on" ? "Allumé" : s === "off" ? "Éteint" : void 0;
    return l.length || h ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, u, o].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(d) => {
      this.inEditor() || this.panel.details(t, d.currentTarget);
    }}>${l.map((d) => d.automatic ? d.kind === "brightness" ? o : u : re(d.normal, !1, " :"))}${h ? "Indisp." : m}</button>` : m;
  }
  renderBand(e, t, n) {
    const o = this.controls ?? [], s = o.filter((k) => k.domain === "climate" ? t.climate?.information !== !1 : k.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), a = o.filter((k) => k.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && a.length === 1 && s.push(a[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !s.some((k) => k.domain === "light") ? o.find((k) => k.domain === "light") : void 0;
    r && s.unshift(r);
    const c = o, l = s.find((k) => k.domain === "light"), h = this.inEditor(), u = [], d = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : m, f = !!t.room_icon || ze(t) === "none", g = !e.icon && !e.iconEntity, b = !e.title && !e.area && l && f && g ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, y = [e.title, e.area].filter(Boolean).join(" · ") || b || (t.room_icon && d !== m ? l?.label || "Pièce" : ""), w = l ? this.lightReadingShortcut(l) : m;
    if (!l && t.lighting?.information && a.length > 1 && ie(t.lighting.readings?.power)) {
      const k = a.filter((q) => q.power === "on").length, O = t.lighting.display ?? "both", N = O === "both" ? 68 : 44;
      u.push({ key: "light-reading", minimum: N, width: N, priority: 5, render: () => p`
        <button class="brightness-shortcut" type="button" aria-label="Détails des éclairages" ?disabled=${h}
          @click=${(q) => this.panel.details(a[0].id, q.currentTarget)}>
          ${O !== "value" ? p`<ha-icon .icon=${k ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : m}
          ${O !== "icon" ? a.every((q) => q.available) ? `${k}/${a.length}` : "—" : m}
        </button>` });
    }
    const _ = s.find((k) => k.domain === "climate"), S = t.climate?.hide_icon_when_off === !0 && _?.available === !0 && I(this.homeAssistant?.states, _.id)?.state === "off", T = n.width < 225 ? 58 : d !== m ? 84 : 62, v = d === m ? 16 : 43;
    y && u.push({
      key: "title",
      minimum: T,
      width: T,
      priority: 1,
      preferred: Math.max(T, this.headingWidth + v),
      fallback: !!l,
      render: () => {
        const k = p`<div class="identity" ?data-icon-pending=${b && e.hasLightIconSlot}
        title=${y}>
        ${e.title ? p`<h2>${e.title}</h2>` : m}
        ${e.area ? p`<div class="area">${e.area}</div>` : m}
        ${b ? p`<span>${b}</span>` : m}
      </div>`;
        return l ? this.shortcut(
          l,
          !1,
          { contents: k, icon: d, on: e.iconOn, title: y },
          !r
        ) : p`<div class="static-identity" ?data-on=${e.iconOn}>
          ${d}
          ${k}
        </div>`;
      }
    });
    for (const k of e.metrics) {
      const { ids: O, description: N, variants: q, field: W, history: be } = k, Y = this.bandWidths[W];
      if (k.console || !Y || !O.length && !k.value) continue;
      const Ke = W === "show_temperature" && mi(t) && k.value ? this.temperatureTrend.direction : void 0, Vt = q.map((oe, ae) => ({ variant: oe, width: Math.max(44, Y[ae]), trend: void 0 })), Ft = Ke ? [
        ...Vt.flatMap(({ variant: oe }, ae) => oe.value || oe.kind === "icon" ? [{ variant: oe, width: Math.max(44, Y[ae] + 17), trend: Ke }] : [])
      ] : Vt, bt = Ft.map((oe) => oe.width), Gt = Ke === "up" ? "en hausse" : Ke === "down" ? "en baisse" : "stable";
      u.push({
        key: W,
        minimum: Math.min(...bt),
        width: bt[0],
        alternatives: bt,
        priority: W === "show_temperature" ? 2 : W === "show_humidity" ? 4 : W === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: oe, trend: ae } = Ft.find((vt) => vt.width <= M.widths.get(W));
          return p`
          <button type="button" data-metric=${W} data-band-focus=${W} class="metric" data-opening=${k.opening ?? m}
            data-opening-entity=${W.startsWith("opening:") ? O[0] : m}
           title=${ae ? `${N} · Tendance ${Gt}` : N}
          data-variant=${oe.kind}
           aria-label=${ae ? `${N} · Tendance ${Gt}` : N} ?disabled=${h || !O.length}
           @click=${(vt) => O.length === 1 ? this.moreInfo(O[0], be) : this.panel.details("room", vt.currentTarget)}>
           <span class="metric-body" aria-hidden="true">${re(oe)}
             ${ae ? p`<span class="trend" data-trend=${ae}>
               <ha-icon .icon=${xi[ae]}></ha-icon>
             </span>` : m}
           </span>
        </button>`;
        }
      });
    }
    for (const k of s) {
      if (k === l && y) continue;
      const O = k === _ && S, N = k.readings.some((Y) => Y.inline && (Y.kind === "setpoint" && (k.compactValue || k.compactRange) || Y.kind === "equipment-temperature" && !Y.automatic));
      if (O && !N) continue;
      const q = k.domain === "light" ? w !== m : O ? N : t.climate?.show_target_temperature !== !1 && ie(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && ie(t.climate.readings.current_temperature), W = k.domain === "climate" && k.readings.some((Y) => Y.inline && !Y.automatic), be = W || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      u.push({
        key: k.domain,
        minimum: O ? be : 44,
        width: q ? k.domain === "climate" ? be : 106 : 44,
        priority: k === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !O,
        render: (Y) => this.shortcut(k, Y && q || W, void 0, k !== r, O)
      });
    }
    if (y && w !== m) {
      const k = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((O) => ie(O) && (O.content || O.mode && O.mode !== "auto")) ? 106 : 62;
      u.push({
        key: "light-reading",
        minimum: k,
        width: k,
        priority: 7,
        render: () => w
      });
    }
    const $ = e.metrics.some((k) => k.console), x = c.some((k) => k.commands.length || k.readings.length || !k.available && (k.domain === "light" ? t.lighting?.enabled !== !1 : t.climate?.enabled !== !1));
    if (!u.length && !c.length && !$)
      return this.image ? p`<div class="art">${ui(this.image, this.lights)}</div>` : m;
    const A = l && !h ? this.panel.feedback(l.id).message : void 0;
    t.show_more !== !1 && u.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => p`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
         title="Détails" ?disabled=${h}
         @click=${(k) => this.panel.details(c[0]?.id ?? "room", k.currentTarget)}>…</button>` });
    const C = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((k) => k.field.startsWith("opening:"))) {
        const k = ["title", ...Mt(t, !y), "more", "console"], O = new Map(
          e.metrics.filter((q) => q.legacyGroup).map((q) => [q.field, q.legacyGroup])
        ), N = (q) => {
          if (q === "light" || q === "light-reading") return "lighting";
          const W = q.startsWith("opening:") ? O.get(q) ?? "openings" : q.startsWith("show_") ? q.slice(5) : q, be = t.indicator_order;
          return zt(W) && be?.includes("openings") && !be.includes(W) ? "openings" : W;
        };
        u.sort((q, W) => k.indexOf(N(q.key)) - k.indexOf(N(W.key)));
      }
      return fi(n, t.band, u, !!this.image);
    };
    let M = C();
    if (S && _ && !M.widths.has("climate") && t.show_more === !1 && !(l && M.widths.has(y ? "title" : "light"))) {
      const k = u.findIndex((N) => N.key === "climate"), O = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${_.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${h}
          @click=${(N) => this.panel.details(_.id, N.currentTarget)}>Climat</button>`
      };
      k >= 0 ? u.splice(k, 1, O) : u.push(O), M = C();
    }
    const j = l && l !== r && !t.lighting?.tap_details && l.commands.some((k) => k.key === "on" || k.key === "off"), P = l && M.widths.has(y ? "title" : "light") && (!j || !t.lighting?.disable_hold), B = M.widths.has("climate") || M.widths.has("light-reading") || P;
    t.show_more === !1 && !B && ($ || x) && (u.push({ key: "console", minimum: 44, width: 72, priority: 0, fallback: !0, render: (k) => p`
        <button type="button" class="console-access" data-band-focus="console" aria-label=${$ ? "Ouvrir la console de la pièce" : "Commandes de la pièce"}
          aria-haspopup="dialog" ?disabled=${h}
          @click=${(O) => this.panel.details($ ? "room" : c[0]?.id ?? "room", O.currentTarget)}>
           ${k ? $ ? "Détails" : "Réglages" : $ ? "Infos" : "Régler"}
        </button>` }), M = C());
    const { side: R, overlay: U, padding: K, blockPadding: fe, size: de } = M, Je = !this.image && t.band !== "side" && n.width >= 225 && fi({ width: n.width, height: 104 }, t.band, u, !1).rows.length === 2, E = (k) => {
      const O = u.find((q) => q.key === k), N = M.widths.get(k);
      return p`<div class=${k === "title" ? "band-identity" : "cell"} data-band-group=${k}
        style=${ee({ width: `${N}px` })}>${O.render(N === O.width)}</div>`;
    }, Z = p`<div class="room-summary">
      ${y ? p`<strong>${y}</strong>` : m}
       ${e.metrics.map(({ description: k, ids: O, history: N }) => p`
        ${O.length === 1 ? m : p`<span>${k}</span>`}
        ${O.map((q) => Ve(q, p`
           <button type="button" ?disabled=${h} @click=${() => this.moreInfo(q, N)}>
            ${O.length === 1 ? k : q}
          </button>`))}`)}
    </div>`;
    return p`
      ${this.image ? p`<div class="art" style=${ee({
      bottom: !R && !U ? `${de}px` : void 0,
      right: R ? `${de}px` : void 0
    })}>${ui(this.image, this.lights)}</div>` : m}
       ${M.rows.length ? p`<div class="band" ?data-side=${R} ?data-overlay=${U} ?data-immersive=${!!this.image}
        ?data-two-rows=${Je}
        style=${ee({
      "--lamp": e.iconColor,
      width: R ? `${de}px` : void 0,
      height: R ? void 0 : `${de}px`,
      padding: `${fe}px ${K}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${M.rows.map((k) => {
      const O = k.filter((N) => N !== "title");
      return p`<div class="band-row">
            ${k.includes("title") ? E("title") : m}
            ${O.length ? p`<div class="band-indicators">${pe(O, (N) => N, E)}</div>` : m}
          </div>`;
    })}
        <span class="sr-only" role="status">${A}</span>
       </div>` : m}
      ${this.panel.render(
      c,
      h,
      this.homeAssistant,
      n.width,
      n.height,
      e.title,
      (k, O, N, q) => {
        this.panel.activate(
          k,
          O,
          N,
          this.config,
          () => this.homeAssistant,
          this.inEditor(),
          q
        );
      },
      Z,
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
    return Xn("Noctis Room Card", p`
      ${e?.illumination && this.config ? p`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${ee({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : m}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : m}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? p`<div class="heading-probe" style=${ee({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? p`<b>${e.title}</b>` : m}${e.area ? p`<small>${e.area}</small>` : m}
          </div>` : m}
          ${e?.metrics.map(({ field: o, variants: s, sizing: a }) => (a ?? s).map((r) => p`
            <div class="metric-body" data-probe-metric=${o}>${re(r, !0)}</div>
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" style=${ee({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + F.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : m}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : m}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${ee({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: o, variant: s }) => {
      const a = e.metrics[o], r = a.variants[s];
      return p`
                   <li class="metric" data-metric=${a.field} data-variant=${r.kind} data-opening=${a.opening ?? m}
                      data-opening-entity=${a.field.startsWith("opening:") ? a.ids[0] : m}
                      title=${a.description}>
                     <div class="metric-body" aria-hidden="true">${re(r)}
                       ${a.field === "show_temperature" && this.temperatureTrend.direction ? p`
                           <ha-icon aria-hidden="true" .icon=${xi[this.temperatureTrend.direction]}
                             class="trend" data-trend=${this.temperatureTrend.direction}></ha-icon>` : m}
                     </div>
                    <span class="sr-only">${a.description}</span>
                  </li>`;
    })}
            </ul>
          ` : m}
        </div>
      ` : m}
      ${!this.compact && n && this.controls ? p`
        <div class="equipment-slot" style=${ee({ "--equipment-height": `${n}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * F.padding,
      n,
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
  static styles = [Wi, Qn, Wn, fo, ge`
    :host {
      --noctis-intrinsic-height: ${se(_i)}px;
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
      gap: ${se(F.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${se(F.padding)}px;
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
      inset-inline: min(${se(F.padding)}px, 10cqw);
      inset-block-end: min(${se(F.padding)}px, 10cqh);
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
      line-height: ${se(F.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${se(F.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${se(F.gap)}px;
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
      block-size: ${se(F.metricHeight)}px;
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
  `, to, xo];
}
function Le(i) {
  return Object.entries(i).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function L(i) {
  return i.currentTarget.value;
}
class Ao extends Me {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    this.config = Di(e);
  }
  connectedCallback() {
    super.connectedCallback(), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new an(() => this.requestUpdate());
  disconnectedCallback() {
    super.disconnectedCallback(), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && e.show_temperature !== !1 && H(t) && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      Xi(
        this.hass,
        me[0],
        t,
        I(this.hass?.areas, e.area),
        Tt(this.hass, e.area),
        n
      ), this.trend.sync(this.hass, n[0]);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, ln(this, e);
  }
  selector(e, t, n, o, s) {
    return this.hass && customElements.get("ha-selector") ? p`
      <ha-selector .hass=${this.hass} .selector=${t} .value=${n} .label=${e} .required=${!1}
        @value-changed=${(a) => {
      a.stopPropagation(), o(a.detail.value);
    }}></ha-selector>
    ` : s();
  }
  changeText(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t ? n[e] = t : delete n[e], this.changeConfig(n);
  }
  changeMetric(e, t, n) {
    if (!this.config) return;
    const o = { ...this.config.metrics }, s = { ...o[e] };
    n === void 0 ? Reflect.deleteProperty(s, t) : s[t] = n, Object.keys(s).length ? o[e] = s : delete o[e];
    const a = { ...this.config, metrics: o };
    Object.keys(o).length || delete a.metrics, this.changeConfig(a);
  }
  searches = /* @__PURE__ */ new Map();
  advanced = /* @__PURE__ */ new Set();
  picker(e, t, n, o, s, a = !0, r, c) {
    const l = ($) => typeof r == "string" ? $ === r : r?.has($), h = vi(this.hass, t, this.config?.area).filter(($) => !l($.id)), u = h.filter(($) => $.local && $.matching), d = typeof t != "string" && Vi(t, Tt(this.hass, this.config?.area)), f = typeof t != "string" && Fi(t, I(this.hass?.areas, this.config?.area)), g = t === "light" || t === "climate", b = g ? Ze(this.hass, this.config?.area).filter(($) => $.startsWith(`${t}.`)) : t === "opening" ? Ji(this.hass, this.config?.area) : [], y = t === "opening" ? b : u.map(($) => $.id), w = g ? ct(this.hass, this.config?.area, t).filter(($) => !l($)) : f ? [f] : y.length === 1 ? y : [], _ = n ?? (a ? w : []), S = this.searches.get(e) ?? "", T = this.advanced.has(e), v = h.filter(($) => !_.includes($.id) && (T || $.matching) && $.label.toLowerCase().includes(S.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !f && d ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : m}
      ${n === void 0 && f ? p`<small>Référence définie dans Home Assistant.</small>` : m}
      ${n === void 0 && !f && a && (g ? b.length : y.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : m}
      ${c ? m : _.length ? _.map(($) => p`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${h.find((x) => x.id === $)?.label ?? $}</span>
        <button type="button" aria-label=${`Retirer ${$}`} @click=${() => s(_.filter((x) => x !== $))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      <input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${G(S)} @input=${($) => {
      this.searches.set(e, L($)), this.requestUpdate();
    }}>
      <select aria-label=${e} data-value="" @change=${($) => {
      const x = L($);
      v.some((A) => A.id === x) && (this.searches.delete(e), s(o ? [..._, x] : [x]));
    }}><option value="">${o ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map(($) => p`<optgroup label=${$ ? "Dans la zone" : "Autres entités"}>
          ${v.filter((x) => x.local === $).slice(0, 100).map((x) => p`<option value=${x.id}>${x.label}</option>`)}
        </optgroup>`)}
      </select>
      ${v.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : m}
      ${a && n !== void 0 ? p`<button type="button" @click=${() => s(void 0)}>Suivre la zone</button>` : m}
      ${h.some(($) => !$.matching) ? this.checkbox("Avancé : inclure les entités atypiques", T, ($) => {
      $ ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : m}
      ${c ?? m}
    </div>`;
  }
  category(e, t, n, o) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${G(t)}
          @change=${(s) => n(s.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${o}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = Zi(this.hass, e), n = Ui(e), o = !n.length && !!e.openings, s = e.openings?.enabled ?? (!!e.openings || n.some((d) => it(e, d) && H(e.metrics?.[d.key]) && e.metrics?.[d.key]?.opening_visibility !== "hidden")), a = (d) => this.changeConfig({ ...e, openings: { ...e.openings, items: d } }), r = new Set(n.flatMap(({ key: d }) => e.metrics?.[d]?.entities ?? [])), c = vi(this.hass, "opening", e.area), l = new Map(t.map((d) => [d.entity, d])), h = (d) => a(d?.map((f) => l.get(f) ?? { entity: f })), u = p`<strong>Ouvertures configurées</strong>${pe(t, ({ entity: d }) => d, (d, f) => {
      const { entity: g } = d, b = c.find((_) => _.id === g)?.label ?? g, y = (_) => a(t.map((S) => S === d ? { ...d, ..._ } : S)), w = (_) => {
        const S = [...t], T = f + _;
        T < 0 || T >= S.length || ([S[f], S[T]] = [S[T], S[f]], a(S.map((v) => ({ ...v, legacy_group: void 0 }))));
      };
      return p`<details class="opening-entry" data-entity=${g}>
        <summary>${b}</summary>
        <fieldset>
          <label>Type
            <select data-value=${d.type ?? "auto"}
              @change=${(_) => y({ type: L(_) })}>
              ${Le({ auto: "Automatique", ...Object.fromEntries(Object.entries(Ae).map(([_, S]) => [_, S.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${d.type === "custom" ? p`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([_, S]) => this.selector(
        S,
        { icon: {} },
        d[_],
        (T) => y({ [_]: typeof T == "string" ? T.trim() : void 0 }),
        () => p`<label>${S}<input .value=${G(d[_] ?? "")} placeholder="mdi:door"
                @change=${(T) => y({ [_]: L(T).trim() })}></label>`
      ))}
          ` : m}
          <label>Affichage
            <select data-value=${d.visibility ?? "always"}
              @change=${(_) => y({ visibility: L(_) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${b}`} aria-disabled=${String(f === 0)} @click=${() => w(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${b}`} aria-disabled=${String(f === t.length - 1)} @click=${() => w(1)}>↓</button>
            <button type="button" aria-label=${`Retirer ${b}`} @click=${() => a(t.filter((_) => _ !== d))}>Retirer</button>
          </div>
        </fieldset>
      </details>`;
    })}`;
    return this.category("Ouvertures", s, (d) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: d } }), p`
      ${s ? p`<fieldset aria-label="Ouvertures">
        ${this.picker(
      "Ajouter une ouverture",
      "opening",
      o ? e.openings?.items?.map((d) => d.entity) : t.map((d) => d.entity),
      !0,
      h,
      o,
      r,
      t.length ? u : void 0
    )}
        ${n.length ? p`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((d) => {
      const f = e.metrics?.[d.key], g = [...new Set(f?.entities)], y = it(e, d) && H(f) && f?.opening_visibility !== "hidden" && f?.mode !== "console" && g.length > 0 && g.every((_) => !l.has(_)), w = () => {
        const _ = f?.opening_icon && Ie[f.opening_icon], S = g.map((C) => ({
          entity: C,
          type: "custom",
          icon: _ && _.closed || f?.icon?.trim() || d.inactiveIcon,
          open_icon: _ && _.open || f?.icon?.trim() || d.icon,
          visibility: f?.opening_visibility === "open" ? "open" : "always",
          legacy_group: d.key
        })), T = { ...e.metrics };
        delete T[d.key];
        const v = Mt(e), $ = (C) => v.indexOf(C.legacy_group ?? "openings"), x = [...t, ...S].sort((C, M) => $(C) - $(M)), A = {
          ...e,
          [d.field]: void 0,
          metrics: T,
          openings: { ...e.openings, items: x }
        };
        delete A[d.field], this.changeConfig(A);
      };
      return p`${this.renderMetric(e, d)}
              ${y ? p`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${w}>Séparer : ${d.label}</button>` : m}`;
    })}
        </fieldset></details>` : m}
      </fieldset>` : m}
    `);
  }
  renderMetric(e, t) {
    const { key: n, label: o, field: s } = t, a = e.metrics?.[n], r = it(e, t) && H(a) && a?.opening_visibility !== "hidden", c = t.domain === "sensor", l = a?.mode ?? (n === "temperature" ? "value" : "icon"), h = (a?.show_trend ?? e.show_temperature_trend) !== !1;
    return this.category(o, r, (u) => {
      const d = { ...a };
      u && (delete d.visible, d.mode === "hidden" && delete d.mode, d.opening_visibility === "hidden" && delete d.opening_visibility), this.changeConfig({ ...e, [s]: u, ...u && a ? { metrics: { ...e.metrics, [n]: d } } : {} });
    }, p`${r ? p`<fieldset aria-label=${o}>
      ${this.picker(o, t, a?.entities, !c, (u) => this.changeMetric(n, "entities", u))}
      ${c ? p`<label>Affichage
        <select data-value=${l === "value" ? "value" : "icon"} @change=${(u) => this.changeMetric(n, "mode", L(u))}>
          <option value="value">Valeur</option><option value="icon">Icône + valeur</option>
        </select></label>` : p`<label>Afficher
        <select data-value=${a?.active_only || a?.opening_visibility === "open" ? "open" : "always"}
          @change=${(u) => n === "presence" ? this.changeMetric(n, "active_only", L(u) === "open") : this.changeMetric(n, "opening_visibility", L(u))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>`}
      ${n === "temperature" ? p`${this.checkbox(
      "Afficher la flèche de tendance",
      h,
      (u) => this.changeMetric(n, "show_trend", u)
    )}
        ${h && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : m}` : m}
      ${n === "temperature" || l !== "value" ? p`<details><summary>Avancé</summary><fieldset>
        ${n === "temperature" ? this.precisionSelection(a?.precision) : m}
             ${(n === "doors" || n === "windows") && l !== "value" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${a?.opening_icon ?? ""} @change=${(u) => {
      this.changeMetric(n, "opening_icon", L(u) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(Ie).map(([u, d]) => p`<option value=${u}>${d.label}</option>`)}
                 </select>
               </label>` : m}
        ${!a?.opening_icon && l !== "value" ? this.selector(
      "Icône personnalisée",
      { icon: {} },
      a?.icon,
      (u) => this.changeMetric(n, "icon", typeof u == "string" && u.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${G(a?.icon ?? "")} placeholder=${t.icon}
            @change=${(u) => this.changeMetric(n, "icon", L(u).trim() || void 0)}></label>`
    ) : m}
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
          @change=${(o) => n(o.currentTarget.checked)}> ${e}</label>
    `;
  }
  equipment(e, t, n) {
    const o = t === "lighting", s = e[t], a = !!s && s.enabled !== !1, r = s?.information ?? a, c = e.lighting ?? {}, l = e.climate ?? {}, h = (x) => {
      const A = { enabled: a, information: r, ...s, ...x };
      !o && !s && (A.auto_entity = !0);
      for (const C of Object.keys(A)) A[C] === void 0 && delete A[C];
      this.changeConfig({ ...e, [t]: A });
    }, u = ct(this.hass, e.area, "climate"), d = l.entity ?? (l.auto_entity && u.length === 1 ? u[0] : void 0), f = I(this.hass?.states, d), { modes: g, single: b, range: y, on: w, off: _ } = on(f), S = b || y || f?.attributes.temperature !== void 0, T = Wt(this.hass, e.area, c).map(({ id: x }) => nn(I(this.hass?.states, x))), v = o ? p`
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
    ), $ = n ? a : r;
    return this.category(Se[t], $, (x) => h(n ? { enabled: x } : { information: x, ...o && x && !c.display ? { display: "both" } : {} }), p`
      ${$ ? p`<fieldset>
        ${n && r ? p`<details><summary>Sources partagées avec Informations</summary>${v}</details>` : v}
        ${n ? o ? p`
          ${Object.entries(Ri).map(([x, A]) => {
      const C = x;
      return C === "show_power" || T.some((M) => M?.[C]) ? this.checkbox(
        A,
        c[C] !== !1,
        (M) => h({ [C]: M })
      ) : m;
    })}
          ${c.show_power !== !1 && (c.global_entity || r && T.length === 1) ? p`
            <label>Appui<select data-value=${c.tap_details ? "details" : "toggle"}
              @change=${(x) => h({ tap_details: L(x) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir les réglages</option>
            </select></label>
            ${c.tap_details ? m : this.checkbox(
      "Appui long : ouvrir les réglages",
      !c.disable_hold,
      (x) => h({ disable_hold: !x })
    )}` : m}
        ` : d ? p`
          ${Object.entries(Pi).map(([x, A]) => {
      const C = x;
      return C === "show_setpoint" && S || C === "show_turn_on" && w || C === "show_turn_off" && (_ || g?.includes("off")) ? this.checkbox(A, l[C] !== !1, (M) => h({ [C]: M })) : m;
    })}
          ${Object.entries(Oe).filter(([x]) => g?.includes(x)).map(([x, A]) => this.checkbox(
      A,
      l.modes?.[x] !== !1,
      (C) => h({ modes: { ...l.modes, [x]: C } })
    ))}
        ` : m : p`
          ${o ? p`<label>Affichage<select data-value=${c.display ?? "both"}
            @change=${(x) => h({ display: L(x) })}>
            <option value="icon">Icône</option><option value="value">Valeur</option><option value="both">Icône + valeur</option>
          </select></label>` : d ? p`
            ${S ? p`<label>Affichage<select data-value=${l.show_target_temperature === !1 || !H(l.readings?.target_temperature) ? "mode" : "target"}
              @change=${(x) => h({
      show_mode: !0,
      show_target_temperature: L(x) === "target",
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
            ${Object.entries(o ? ne : le).map(([x, { label: A }]) => {
      if (o && x !== "power" && !T.some((P) => P?.[`show_${x}`]) || !o && (x === "target_temperature" && !S || !d)) return m;
      const C = s?.readings ?? {}, M = I(C, x), j = (P) => h({ readings: { ...C, [x]: { ...M, ...P } } });
      return p`${this.checkbox(A, H(M), (P) => j({ visible: P, mode: M?.mode === "hidden" ? void 0 : M?.mode }))}
                ${H(M) ? p`<label>Icône · ${A}
                  <input .value=${G(M?.icon ?? "")} placeholder="Par défaut"
                    @change=${(P) => j({ icon: L(P).trim() })}></label>` : m}`;
    })}
          </fieldset></details>
        `}
      </fieldset>` : m}`);
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], o = Math.min(this.zoneIndex, n.length - 1), s = n[o], a = e.scene ? St(e.scene) : e.url, r = (l) => t({
      ...e,
      zones: n.map((h, u) => u === o ? { ...h, ...l } : h)
    }), c = (l, h, u) => this.picker(l, "zone", h ? [h] : [], !1, (d) => {
      d?.[0] && u(d[0]);
    }, !1);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? Ve(n.length, c("Nouvelle source", void 0, (l) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: l, x: 50, y: 50, extent: 70, dynamic: l.startsWith("light.") }] });
    })) : m}
        ${s ? p`
          <label>Zone active<select data-value=${o} @change=${(l) => {
      this.zoneIndex = Number(L(l)), this.requestUpdate();
    }}>${n.map((l, h) => p`<option value=${h}>${h + 1} · ${l.entity}</option>`)}</select></label>
          ${c("Entité de la zone", s.entity, (l) => r({ entity: l }))}
          ${this.renderRoot.querySelector(".zones")?.open ? p`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(l) => {
      if (!l.detail) return;
      const h = l.currentTarget.getBoundingClientRect(), u = (d) => Math.min(100, Math.max(0, Math.round(d * 1e3) / 10));
      r({ x: u((l.clientX - h.left) / h.width), y: u((l.clientY - h.top) / h.height) });
    }}>
              <img alt="" src=${a ?? ""} referrerpolicy="no-referrer">
              ${n.map((l, h) => p`<b ?data-current=${h === o}
                style=${`left:${l.x}%;top:${l.y}%`}>${h + 1}</b>`)}
            </button>` : m}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([l, h]) => p`<label>${h} · ${s[l] ?? 100} %
              <input type="range" min=${l === "extent" ? 1 : 0} max=${l === "extent" ? 200 : 100} step=".1"
                .value=${String(s[l] ?? 100)}
                @input=${(u) => r({ [l]: u.target.valueAsNumber })}>
            </label>`)}
          ${s.layer ? m : p`
            ${s.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!s.dynamic,
      (l) => r({ dynamic: l })
    ) : m}
            <label>Teinte fixe ou de repli <input type="color" .value=${s.color ?? "#ffad56"}
              @change=${(l) => r({ color: L(l) })}></label>`}
          ${["mask", "layer"].map((l) => p`<label>${l === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${G(s[l] ?? "")}
              @change=${(h) => {
      const u = h.target;
      u.setCustomValidity(!u.value || at(u.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), u.reportValidity() && r({ mask: void 0, layer: void 0, [l]: u.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((l, h) => h !== o) })}>
            Supprimer cette zone</button>` : m}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = (a, r = !1) => {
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
            @click=${() => n(void 0, !0)}>Aucune</button>
          ${o ? Object.keys(He).map((a) => p`
            <button type="button" aria-pressed=${String(s === a)}
              @click=${() => n({ cozy: a }, !0)}>
              <img alt="" loading="lazy" src=${st(a)}>Cozy · ${a === "salon-rustique" ? "Salon rustique" : Ue[a][0]}
            </button>`) : m}
        </div>
        ${s ? p`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${He[s].map((a, r) => {
      const c = t.sources?.[r] || void 0, l = Oi(s, r), h = (d) => typeof d == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(d) && d.startsWith(`${l}.`), u = (d) => {
        const f = He[s].map((g, b) => t.sources?.[b] ?? "");
        f[r] = h(d) ? d : "", n({ ...t, sources: f });
      };
      return Ve(`${s}-${r}`, this.picker(
        a,
        l,
        c ? [c] : [],
        !1,
        (d) => u(d?.[0]),
        !1
      ));
    })}` : m}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${o ? Object.keys(Ue).map((a) => p`
              <button type="button" aria-pressed=${String(t.scene === a)}
                @click=${() => n({ scene: a }, !0)}>
                <img alt="" loading="lazy" src=${St(a)}
                  @error=${(r) => {
      r.target.hidden = !0;
    }}>${Ue[a][0]}
              </button>`) : m}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : m}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${G(t.url ?? "")}
            @input=${(a) => {
      const r = a.target;
      r.setCustomValidity(!r.value || Ii(r.value) ? "" : "Chemin local ou URL HTTPS attendu.");
    }}
            @change=${(a) => {
      const r = a.target;
      r.reportValidity() && n(r.value ? { url: r.value } : void 0, !0);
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
    const t = !e.room_icon && ze(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !et(this.hass?.areas, e.area)), n = [...new Set(Mt(e, t).map((s) => zt(s) ? "openings" : s))], o = (s, a) => {
      if (a < 0 || a >= n.length || n[a] === s) return;
      const r = n.filter((c) => c !== s);
      r.splice(a, 0, s), this.changeConfig({ ...e, indicator_order: r });
    };
    return p`<ol class="indicator-order">
          ${pe(n, (s) => s, (s, a) => p`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), zt(this.draggedGroup) || o(this.draggedGroup, a), this.draggedGroup = void 0);
    }}>
              ${s === "lighting" || s === "climate" ? this.equipment(e, s, !1) : s === "openings" ? this.renderOpenings(e) : this.renderMetric(e, me.find((r) => r.key === s))}
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = s, r.dataTransfer?.setData("text/plain", Se[s]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${Se[s]}`} aria-disabled=${String(a === 0)}
                @click=${() => o(s, a - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${Se[s]}`} aria-disabled=${String(a === n.length - 1)}
                @click=${() => o(s, a + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return m;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((r) => {
      const c = et(t, r);
      return c ? [{ id: r, name: c }] : [];
    }).sort((r, c) => r.name.localeCompare(c.name)), o = e.area && !et(t, e.area), { manual: s, ...a } = Ni;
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
                @change=${(r) => this.changeText("area", L(r))}>
              <option value="">Aucune zone</option>
              ${o ? p`<option value=${e.area}>Zone indisponible</option>` : m}
              ${n.map(({ id: r, name: c }) => p`<option value=${r}>${c}</option>`)}
            </select>
            ${n.length === 0 ? p`<small>Aucune zone disponible.</small>` : m}
          `
    )}
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([r, c]) => this.checkbox(
      c,
      e[r] !== !1,
      (l) => this.changeConfig({ ...e, [r]: l })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${ze(e)} @change=${(r) => this.changeConfig({
      ...e,
      room_icon: L(r)
    })}>${Le(ji)}</select>
        </label>
        ${ze(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (r) => this.changeText("area_icon", typeof r == "string" ? r.trim() : ""),
      () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${G(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(r) => this.changeText("area_icon", L(r).trim())}>
          </label>`
    ) : m}
        ${e.show_name !== !1 ? p`
          <label for="name">Nom</label>
          <input id="name" .value=${G(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(r) => this.changeText("name", r.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${G(String(e.title_size ?? 24))}
              @change=${(r) => {
      const c = r.target;
      c.value && c.reportValidity() && this.changeConfig({ ...e, title_size: c.valueAsNumber });
    }}>
          </label>
        ` : m}

        ${!e.mode && !e.band && Ce(e) === "standard" ? p`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? Et}
          @change=${(r) => this.changeConfig({
      ...e,
      presentation: L(r)
    })}>
          ${Le(a)}
          ${e.presentation === "manual" ? p`<option value="manual">${s}</option>` : m}
        </select>` : m}
        </fieldset></details>
        <details><summary>Apparence</summary><fieldset>
        <label>Mode de la carte
          <select data-value=${Ce(e)} @change=${(r) => {
      const c = L(r), l = e.background;
      this.changeConfig(c === "immersive" && !l?.cozy && !l?.url && !l?.scene ? { ...e, mode: c, background: { ...l, cozy: "salon" } } : { ...e, mode: c });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(r) => this.changeConfig({
      ...e,
      band: L(r)
    })}>${Le(Li)}</select>
        </label>
        ${Ce(e) === "standard" ? p`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(r) => this.changeConfig({
      ...e,
      illumination: L(r)
    })}>${Le(Hi)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? p`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${G(String(e.illumination_intensity ?? 70))}
              @input=${(r) => this.changeConfig({
      ...e,
      illumination_intensity: r.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : m}
        ` : m}
        ${ze(e) !== "none" ? this.checkbox(
      "Colorer l’icône selon l’éclairage",
      e.color_icon ?? e.lighting?.show_indicator ?? !0,
      (r) => this.changeConfig({ ...e, color_icon: r })
    ) : m}
        ${Ce(e) === "immersive" ? this.gallery(e) : m}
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
  static styles = [Wi, ge`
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
customElements.get(Ct) || customElements.define(Ct, Ao);
customElements.get(Fe) || customElements.define(Fe, ko);
const ki = window.customCards ??= [];
ki.some(({ type: i }) => i === Fe) || ki.push({
  type: Fe,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
