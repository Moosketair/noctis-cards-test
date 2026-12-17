function R(n) {
  return n !== null && typeof n == "object" && !Array.isArray(n);
}
function M(n, e) {
  return e && n && Object.hasOwn(n, e) ? n[e] : void 0;
}
function Ze(n, e) {
  const t = M(n, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function gi(n, e) {
  n.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const Me = globalThis, st = Me.ShadowRoot && (Me.ShadyCSS === void 0 || Me.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ot = /* @__PURE__ */ Symbol(), ft = /* @__PURE__ */ new WeakMap();
let Ut = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== ot) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (st && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = ft.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && ft.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Z = (n) => new Ut(typeof n == "string" ? n : n + "", void 0, ot), se = (n, ...e) => {
  const t = n.length === 1 ? n[0] : e.reduce((i, s, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + n[r + 1], n[0]);
  return new Ut(t, n, ot);
}, bi = (n, e) => {
  if (st) n.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), s = Me.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = t.cssText, n.appendChild(i);
  }
}, gt = st ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return Z(t);
})(n) : n;
const { is: $i, defineProperty: vi, getOwnPropertyDescriptor: yi, getOwnPropertyNames: wi, getOwnPropertySymbols: _i, getPrototypeOf: xi } = Object, Pe = globalThis, bt = Pe.trustedTypes, Ai = bt ? bt.emptyScript : "", ki = Pe.reactiveElementPolyfillSupport, fe = (n, e) => n, Ge = { toAttribute(n, e) {
  switch (e) {
    case Boolean:
      n = n ? Ai : null;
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
} }, jt = (n, e) => !$i(n, e), $t = { attribute: !0, type: String, converter: Ge, reflect: !1, useDefault: !1, hasChanged: jt };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Pe.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let re = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = $t) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, i, t);
      s !== void 0 && vi(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: s, set: r } = yi(this.prototype, e) ?? { get() {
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
    return this.elementProperties.get(e) ?? $t;
  }
  static _$Ei() {
    if (this.hasOwnProperty(fe("elementProperties"))) return;
    const e = xi(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(fe("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(fe("properties"))) {
      const t = this.properties, i = [...wi(t), ..._i(t)];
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
      for (const s of i) t.unshift(gt(s));
    } else e !== void 0 && t.push(gt(e));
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
    return bi(e, this.constructor.elementStyles), e;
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
      const r = (i.converter?.toAttribute !== void 0 ? i.converter : Ge).toAttribute(t, i.type);
      this._$Em = e, r == null ? this.removeAttribute(s) : this.setAttribute(s, r), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, s = i._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const r = i.getPropertyOptions(s), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : Ge;
      this._$Em = s;
      const c = o.fromAttribute(t, r.type);
      this[s] = c ?? this._$Ej?.get(s) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, s = !1, r) {
    if (e !== void 0) {
      const o = this.constructor;
      if (s === !1 && (r = this[e]), i ??= o.getPropertyOptions(e), !((i.hasChanged ?? jt)(r, t) || i.useDefault && i.reflect && r === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, i)))) return;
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
re.elementStyles = [], re.shadowRootOptions = { mode: "open" }, re[fe("elementProperties")] = /* @__PURE__ */ new Map(), re[fe("finalized")] = /* @__PURE__ */ new Map(), ki?.({ ReactiveElement: re }), (Pe.reactiveElementVersions ??= []).push("2.1.2");
const rt = globalThis, vt = (n) => n, qe = rt.trustedTypes, yt = qe ? qe.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, Dt = "$lit$", K = `lit$${Math.random().toFixed(9).slice(2)}$`, Bt = "?" + K, Si = `<${Bt}>`, ie = document, ve = () => ie.createComment(""), ye = (n) => n === null || typeof n != "object" && typeof n != "function", at = Array.isArray, Ci = (n) => at(n) || typeof n?.[Symbol.iterator] == "function", De = `[ 	
\f\r]`, ue = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, wt = /-->/g, _t = />/g, X = RegExp(`>|${De}(?:([^\\s"'>=/]+)(${De}*=${De}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), xt = /'/g, At = /"/g, Vt = /^(?:script|style|textarea|title)$/i, Ei = (n) => (e, ...t) => ({ _$litType$: n, strings: e, values: t }), m = Ei(1), L = /* @__PURE__ */ Symbol.for("lit-noChange"), g = /* @__PURE__ */ Symbol.for("lit-nothing"), kt = /* @__PURE__ */ new WeakMap(), ee = ie.createTreeWalker(ie, 129);
function Ft(n, e) {
  if (!at(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return yt !== void 0 ? yt.createHTML(e) : e;
}
const zi = (n, e) => {
  const t = n.length - 1, i = [];
  let s, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = ue;
  for (let c = 0; c < t; c++) {
    const a = n[c];
    let h, u, d = -1, l = 0;
    for (; l < a.length && (o.lastIndex = l, u = o.exec(a), u !== null); ) l = o.lastIndex, o === ue ? u[1] === "!--" ? o = wt : u[1] !== void 0 ? o = _t : u[2] !== void 0 ? (Vt.test(u[2]) && (s = RegExp("</" + u[2], "g")), o = X) : u[3] !== void 0 && (o = X) : o === X ? u[0] === ">" ? (o = s ?? ue, d = -1) : u[1] === void 0 ? d = -2 : (d = o.lastIndex - u[2].length, h = u[1], o = u[3] === void 0 ? X : u[3] === '"' ? At : xt) : o === At || o === xt ? o = X : o === wt || o === _t ? o = ue : (o = X, s = void 0);
    const p = o === X && n[c + 1].startsWith("/>") ? " " : "";
    r += o === ue ? a + Si : d >= 0 ? (i.push(h), a.slice(0, d) + Dt + a.slice(d) + K + p) : a + K + (d === -2 ? c : p);
  }
  return [Ft(n, r + (n[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class we {
  constructor({ strings: e, _$litType$: t }, i) {
    let s;
    this.parts = [];
    let r = 0, o = 0;
    const c = e.length - 1, a = this.parts, [h, u] = zi(e, t);
    if (this.el = we.createElement(h, i), ee.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (s = ee.nextNode()) !== null && a.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const d of s.getAttributeNames()) if (d.endsWith(Dt)) {
          const l = u[o++], p = s.getAttribute(d).split(K), f = /([.?@])?(.*)/.exec(l);
          a.push({ type: 1, index: r, name: f[2], strings: p, ctor: f[1] === "." ? Ti : f[1] === "?" ? qi : f[1] === "@" ? Oi : Le }), s.removeAttribute(d);
        } else d.startsWith(K) && (a.push({ type: 6, index: r }), s.removeAttribute(d));
        if (Vt.test(s.tagName)) {
          const d = s.textContent.split(K), l = d.length - 1;
          if (l > 0) {
            s.textContent = qe ? qe.emptyScript : "";
            for (let p = 0; p < l; p++) s.append(d[p], ve()), ee.nextNode(), a.push({ type: 2, index: ++r });
            s.append(d[l], ve());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Bt) a.push({ type: 2, index: r });
      else {
        let d = -1;
        for (; (d = s.data.indexOf(K, d + 1)) !== -1; ) a.push({ type: 7, index: r }), d += K.length - 1;
      }
      r++;
    }
  }
  static createElement(e, t) {
    const i = ie.createElement("template");
    return i.innerHTML = e, i;
  }
}
function le(n, e, t = n, i) {
  if (e === L) return e;
  let s = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const r = ye(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== r && (s?._$AO?.(!1), r === void 0 ? s = void 0 : (s = new r(n), s._$AT(n, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = s : t._$Cl = s), s !== void 0 && (e = le(n, s._$AS(n, e.values), s, i)), e;
}
class Mi {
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
    const { el: { content: t }, parts: i } = this._$AD, s = (e?.creationScope ?? ie).importNode(t, !0);
    ee.currentNode = s;
    let r = ee.nextNode(), o = 0, c = 0, a = i[0];
    for (; a !== void 0; ) {
      if (o === a.index) {
        let h;
        a.type === 2 ? h = new he(r, r.nextSibling, this, e) : a.type === 1 ? h = new a.ctor(r, a.name, a.strings, this, e) : a.type === 6 && (h = new Ii(r, this, e)), this._$AV.push(h), a = i[++c];
      }
      o !== a?.index && (r = ee.nextNode(), o++);
    }
    return ee.currentNode = ie, s;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class he {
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
    e = le(this, e, t), ye(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== L && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ci(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && ye(this._$AH) ? this._$AA.nextSibling.data = e : this.T(ie.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, s = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = we.createElement(Ft(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const r = new Mi(s, this), o = r.u(this.options);
      r.p(t), this.T(o), this._$AH = r;
    }
  }
  _$AC(e) {
    let t = kt.get(e.strings);
    return t === void 0 && kt.set(e.strings, t = new we(e)), t;
  }
  k(e) {
    at(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, s = 0;
    for (const r of e) s === t.length ? t.push(i = new he(this.O(ve()), this.O(ve()), this, this.options)) : i = t[s], i._$AI(r), s++;
    s < t.length && (this._$AR(i && i._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const i = vt(e).nextSibling;
      vt(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Le {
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
    if (r === void 0) e = le(this, e, t, 0), o = !ye(e) || e !== this._$AH && e !== L, o && (this._$AH = e);
    else {
      const c = e;
      let a, h;
      for (e = r[0], a = 0; a < r.length - 1; a++) h = le(this, c[i + a], t, a), h === L && (h = this._$AH[a]), o ||= !ye(h) || h !== this._$AH[a], h === g ? e = g : e !== g && (e += (h ?? "") + r[a + 1]), this._$AH[a] = h;
    }
    o && !s && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ti extends Le {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class qi extends Le {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class Oi extends Le {
  constructor(e, t, i, s, r) {
    super(e, t, i, s, r), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = le(this, e, t, 0) ?? g) === L) return;
    const i = this._$AH, s = e === g && i !== g || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, r = e !== g && (i === g || s);
    s && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ii {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    le(this, e);
  }
}
const Ri = { I: he }, Ni = rt.litHtmlPolyfillSupport;
Ni?.(we, he), (rt.litHtmlVersions ??= []).push("3.3.3");
const Pi = (n, e, t) => {
  const i = t?.renderBefore ?? e;
  let s = i._$litPart$;
  if (s === void 0) {
    const r = t?.renderBefore ?? null;
    i._$litPart$ = s = new he(e.insertBefore(ve(), r), r, void 0, t ?? {});
  }
  return s._$AI(n), s;
};
const ct = globalThis;
let ce = class extends re {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Pi(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return L;
  }
};
ce._$litElement$ = !0, ce.finalized = !0, ct.litElementHydrateSupport?.({ LitElement: ce });
const Li = ct.litElementPolyfillSupport;
Li?.({ LitElement: ce });
(ct.litElementVersions ??= []).push("4.2.2");
const Y = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, He = (n) => (...e) => ({ _$litDirective$: n, values: e });
let Ue = class {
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
const Wt = "important", Hi = " !" + Wt, F = He(class extends Ue {
  constructor(n) {
    if (super(n), n.type !== Y.ATTRIBUTE || n.name !== "style" || n.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const r = typeof s == "string" && s.endsWith(Hi);
        i.includes("-") || r ? t.setProperty(i, r ? s.slice(0, -11) : s, r ? Wt : "") : t[i] = s;
      }
    }
    return L;
  }
});
const { I: Ui } = Ri, St = (n) => n, ji = (n) => n.strings === void 0, Ct = () => document.createComment(""), pe = (n, e, t) => {
  const i = n._$AA.parentNode, s = e === void 0 ? n._$AB : e._$AA;
  if (t === void 0) {
    const r = i.insertBefore(Ct(), s), o = i.insertBefore(Ct(), s);
    t = new Ui(r, o, n, n.options);
  } else {
    const r = t._$AB.nextSibling, o = t._$AM, c = o !== n;
    if (c) {
      let a;
      t._$AQ?.(n), t._$AM = n, t._$AP !== void 0 && (a = n._$AU) !== o._$AU && t._$AP(a);
    }
    if (r !== s || c) {
      let a = t._$AA;
      for (; a !== r; ) {
        const h = St(a).nextSibling;
        St(i).insertBefore(a, s), a = h;
      }
    }
  }
  return t;
}, Q = (n, e, t = n) => (n._$AI(e, t), n), Di = {}, lt = (n, e = Di) => n._$AH = e, Bi = (n) => n._$AH, Be = (n) => {
  n._$AR(), n._$AA.remove();
};
const _e = He(class extends Ue {
  constructor() {
    super(...arguments), this.key = g;
  }
  render(n, e) {
    return this.key = n, e;
  }
  update(n, [e, t]) {
    return e !== this.key && (lt(n), this.key = e), t;
  }
}), ge = {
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
function Zt(n, e) {
  return n === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function Oe(n, e) {
  const i = `cozy-${n === "salon-rustique" ? "r5" : "r4"}-${n}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const s = document.querySelector("template#noctis-assets")?.content.getElementById(i)?.getAttribute("src");
    if (s?.startsWith("data:image/webp;base64,")) return s;
  }
  return new URL(i, import.meta.url).href;
}
function Vi(n, e = []) {
  return ge[n].flatMap((t, i) => e[i] ? [{
    entity: e[i],
    x: 50,
    y: 50,
    extent: 100,
    ...n === "salon-rustique" && i > 0 ? { layer: Oe(n, i) } : { dynamic: !0, color: n === "salon-rustique" ? "#ffad56" : "#ffac54", mask: Oe(n, i) }
  }] : []);
}
function Ie(n, e = !1) {
  return typeof n == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(n) && !n.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(n));
}
function Fi(n) {
  if (n !== void 0) {
    if (!Array.isArray(n) || n.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of n) {
      if (!R(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !Ie(e.mask, !0) || e.layer !== void 0 && !Ie(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const i = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && i === void 0) && (typeof i != "number" || !Number.isFinite(i) || (t === "extent" ? i < 1 || i > 200 : i < 0 || i > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function Wi(n, e) {
  const t = n.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((o) => Math.round(o * 255 / Math.max(...t))).join(",")})`;
  const i = n.hs_color;
  if (Array.isArray(i) && i.length === 2 && i.every(Number.isFinite) && i[1] >= 0 && i[1] <= 100) return `hsl(${i[0]},100%,${100 - i[1] / 2}%)`;
  const s = n.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [o, c] = s, a = 1 - o - c, h = [3.2406 * o - 1.5372 * c - 0.4986 * a, -0.9689 * o + 1.8758 * c + 0.0415 * a, 0.0557 * o - 0.204 * c + 1.057 * a], u = Math.max(...h);
    if (u > 0) return `rgb(${h.map((d) => Math.round(255 * Math.max(0, d / u) ** (1 / 2.2))).join(",")})`;
  }
  const r = n.color_temp_kelvin;
  if (typeof r == "number" && Number.isFinite(r) && r > 0) {
    const o = Math.max(0, Math.min(1, (r - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + o * 119)},${Math.round(52 + o * 203)})`;
  }
  return e;
}
function Ce(n, e) {
  const t = n.color ?? "#ffad56", i = { power: 0, color: t };
  if (e?.state !== "on") return i;
  const s = (n.intensity ?? 100) / 100;
  if (n.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const r = e.attributes, o = Array.isArray(r.supported_color_modes) ? r.supported_color_modes : [r.color_mode], c = o.some((d) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d)), a = r.brightness, h = c && typeof a == "number" && Number.isFinite(a) ? Math.max(0, Math.min(255, a)) / 255 : 1, u = o.some((d) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d));
  return { power: s * h, color: n.dynamic && u ? Wi(r, t) : t };
}
function Gt(n, e) {
  const t = new Set(n.map((a) => a.entity)), i = e?.connected === !1 ? void 0 : e?.states, s = (a) => {
    const h = M(i, a)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((u) => typeof u == "string") : [];
  }, r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  function c(a) {
    const h = r.get(a);
    if (h) return h;
    const u = [a], d = new Set(u), l = /* @__PURE__ */ new Set();
    for (; u.length; ) {
      const f = u.pop(), b = s(f);
      b.length || l.add(f);
      for (const $ of b)
        d.has($) || (d.add($), u.push($));
    }
    d.delete(a);
    const p = { seen: d, leaves: l };
    return r.set(a, p), p;
  }
  return n.map((a) => {
    const h = M(i, a.entity);
    if (h?.state !== "on" || !s(a.entity).length) return Ce(a, h);
    const { seen: u, leaves: d } = c(a.entity), l = new Set(d);
    for (const f of u)
      if (t.has(f))
        for (const b of c(f).leaves) l.delete(b);
    for (const f of l)
      o.has(f) ? l.delete(f) : o.add(f);
    if (l.size === d.size) return Ce(a, h);
    let p = Ce(a);
    for (const f of l) {
      const b = Ce(a, M(i, f));
      b.power > p.power && (p = b);
    }
    return p;
  });
}
function x(n, e, t, i, s, r = 3) {
  return `<rect x="${n}" y="${e}" width="${t}" height="${i}" fill="${s}" rx="${r}"/>`;
}
const T = "#101426", U = "url(#oak)", V = "url(#cloth)", Je = "url(#sky)", Re = (n) => x(n, 312, 10, 82, T), Et = Re(352) + Re(676) + x(335, 299, 369, 17, U), zt = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', Mt = (n) => x(n, 253, 77, 60, V, 14), oe = (n) => Re(n + 5) + Re(n + 86) + x(n, 259, 100, 79, V, 22), Zi = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + x(128, 306, 74, 87, U, 21), Gi = x(385, 0, 3, 104, T) + x(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${T}"/>`, Ve = Array.from({ length: 5 }, (n, e) => x(300 + e * 58, 130, 56, 160, V)).join(""), Ee = (n, e) => `<circle cx="${n}" cy="${e}" r="43" fill="${T}" stroke="#637189" stroke-width="8"/>`, Ji = [0, 1, 2].map((n) => x(280 + n * 47, 22 + n * 41, 360 - n * 94, 376 - n * 74, U) + x(290 + n * 47, 32 + n * 41, 340 - n * 94, 366 - n * 74, T)).join(""), be = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", x(302, 228, 400, 149, V, 34) + Mt(343) + Mt(580) + x(282, 293, 445, 83, T, 24) + x(329, 309, 351, 35, V, 13) + x(449, 363, 83, 55, T) + x(382, 355, 214, 15, U, 8)],
  cuisine: ["Cuisine", Ve + x(276, 54, 347, 127, U) + x(280, 181, 339, 4, "#ffcb81") + zt + x(245, 274, 482, 112, U) + x(230, 268, 510, 13, "#bdb7b7") + x(325, 293, 126, 87, T) + x(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", oe(305) + oe(588) + Et + oe(394) + x(485, 239, 42, 60, U, 20) + x(496, 224, 19, 25, U)],
  chambre: ["Chambre", x(264, 188, 358, 183, U, 34) + x(280, 235, 152, 74, "#e1c4ab", 24) + x(447, 235, 151, 74, "#bcaeae", 24) + x(245, 286, 479, 109, V, 27) + x(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", Et + x(511, 233, 19, 68, T) + x(411, 147, 222, 130, T, 9) + x(417, 153, 210, 115, Je) + oe(379) + x(368, 227, 122, 98, V, 19)],
  bains: ["Salle de bains", Ve + zt + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${V}"/>` + x(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", Ve + x(349, 203, 117, 139, "#c2cad4", 14) + x(389, 311, 98, 79, V, 10) + x(353, 283, 229, 77, "#a4adbf", 38) + x(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", x(288, 187, 403, 202, V) + x(271, 171, 437, 22, U) + Ee(391, 300) + Ee(586, 300) + x(299, 201, 380, 22, T) + x(479, 111, 77, 60, V, 14)],
  garage: ["Garage", x(232, 56, 493, 335, T) + Array.from({ length: 6 }, (n, e) => x(240, 65 + e * 50, 478, 47, V)).join("") + Ee(357, 345) + Ee(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + x(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", x(311, 48, 203, 342, U) + x(470, 211, 31, 8, "#f4c985") + x(536, 306, 159, 82, T) + x(523, 291, 184, 20, U)],
  couloir: ["Couloir", Ji + x(398, 125, 125, 195, Je) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", x(0, 247, 800, 9, T) + Array.from({ length: 10 }, (n, e) => x(20 + e * 80, 251, 5, 120, T)).join("") + oe(290) + oe(579) + x(470, 304, 10, 95, T) + x(409, 299, 134, 11, U)]
}, Tt = /* @__PURE__ */ new Map();
function Ye(n) {
  if (n === "cozy") return "/local/noctis/cozy.webp";
  const e = Tt.get(n);
  if (e) return e;
  const t = Array.from({ length: 18 }, (r, o) => x(o * 47, 154 + o * 73 % 107, 49, 225, "#303653") + x(o * 47 + 13, 184 + o * 73 % 107, 5, 10, "#f9c68a")).join(""), i = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${x(0, 0, 800, 450, Je)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${n === "terrasse" ? "" : x(-117, -240, 635, 611, "url(#wall)") + x(532, 0, 10, 375, T) + x(738, 0, 14, 375, T)}
    ${x(0, 368, 800, 83, T)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${Zi}${be[n][1]}${Gi}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(i)}`;
  return Tt.set(n, s), s;
}
function Jt(n, e = !1) {
  if (Ie(n, e)) return !0;
  if (typeof n != "string" || !/^\/(?![\\/])|^https:\/\//i.test(n) || /[\s\\]/.test(n)) return !1;
  try {
    const t = new URL(n, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function Yi(n) {
  if (n === void 0) return;
  if (!R(n) || n.scene !== void 0 && (typeof n.scene != "string" || !Object.hasOwn(be, n.scene) || n.url !== void 0) || n.url !== void 0 && !Jt(n.url, !0)) throw new Error("Image Noctis invalide.");
  if (n.cozy !== void 0 && (typeof n.cozy != "string" || !Object.hasOwn(ge, n.cozy) || n.url !== void 0 || n.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = n.cozy;
  if (n.sources !== void 0 && (!Array.isArray(n.sources) || n.sources.length > (e === "salon-rustique" ? 5 : 4) || n.sources.some((t, i) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${Zt(e, i)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (Fi(n.zones), n.interactive !== void 0 && typeof n.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const i = n[t];
    if (i !== void 0 && (typeof i != "number" || !Number.isFinite(i) || (t === "zoom" ? i < 100 || i > 300 : i < 0 || i > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function qt(n, e) {
  const t = n.cozy ? Oe(n.cozy) : n.scene ? Ye(n.scene) : n.url;
  if (!t) return g;
  const i = n.x ?? 50, s = n.y ?? 50;
  return _e(t, m`<div class="scene" aria-hidden="true" style=${F({
    "--veil": String((n.shade ?? (n.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${F({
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
    const c = e[o], a = r.mask ?? r.layer, h = a ? `url("${a}")` : void 0;
    return m`<div class="emitter" data-kind=${r.layer ? "layer" : r.mask ? "mask" : "halo"}
          style=${F({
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
const Ki = se`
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
`, Te = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône seule",
  hidden: "Masqué"
}, Yt = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function Kt(n, e) {
  if (!R(n)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: i } = n;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(Te, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (i !== void 0 && typeof i != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
}
const de = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, Xt = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, Qt = {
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
}, J = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function G(n, e) {
  return typeof e == "string" && e.startsWith(`${n}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function Xi(n) {
  const { lighting: e, climate: t } = n;
  for (const [i, s, r, o] of [
    [e, Xt, W, "Éclairages"],
    [t, Qt, J, "Chauffage / climatisation"]
  ])
    if (i !== void 0) {
      if (!R(i) || ["enabled", ...Object.keys(s)].some(
        (c) => i[c] !== void 0 && typeof i[c] != "boolean"
      )) throw new Error(`Réglages invalides : ${o}.`);
      if (i.readings !== void 0) {
        if (!R(i.readings)) throw new Error(`Réglages d’affichage invalides : ${o}.`);
        for (const [c, a] of Object.entries(i.readings)) {
          if (!Object.hasOwn(r, c)) throw new Error(`Information inconnue : ${c}.`);
          Kt(a, c);
        }
      }
    }
  if (R(e) && (e.global_entity !== void 0 && !G("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((i) => !G("light", i))))) throw new Error("Sélection d’éclairages invalide.");
  if (R(t) && (t.entity !== void 0 && !G("climate", t.entity) || t.modes !== void 0 && (!R(t.modes) || Object.entries(t.modes).some(
    ([i, s]) => !Object.hasOwn(de, i) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const xe = "noctis-room-card", Ot = `custom:${xe}`, Ke = "noctis-room-card-editor", Ae = [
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
], ei = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, ti = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, dt = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
};
function Xe(n) {
  const e = n.background;
  return n.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
const Qe = "auto", Qi = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function ke(n, e) {
  return e.startsWith(`${n.domain}.`) || "coverClasses" in n && e.startsWith("cover.");
}
function ii(n) {
  if (!R(n) || n.type !== Ot)
    throw new Error(`Type de carte attendu : ${Ot}.`);
  for (const i of ["name", "area", "area_icon"])
    if (n[i] != null && typeof n[i] != "string")
      throw new Error(`Le champ ${i} doit être un texte.`);
  if (n.presentation !== void 0 && (typeof n.presentation != "string" || !Object.hasOwn(ei, n.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const i of ["show_name", "show_area", "show_area_icon", "show_temperature_trend", ...Ae.map(({ field: s }) => s)])
    if (n[i] !== void 0 && typeof n[i] != "boolean")
      throw new Error(`Le champ ${i} doit être un booléen.`);
  if (n.metrics !== void 0) {
    if (!R(n.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const i of Ae) {
      const s = n.metrics[i.key];
      if (s === void 0) continue;
      if (!R(s)) throw new Error(`Réglages invalides : ${i.label}.`);
      if (Kt(s, i.label), s.opening_icon !== void 0 && (i.key !== "doors" && i.key !== "windows" || typeof s.opening_icon != "string" || !Object.hasOwn(dt, s.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${i.label}.`);
      if (s.content !== void 0 && (typeof s.content != "string" || !Object.hasOwn(Yt, s.content)))
        throw new Error(`Contenu invalide : ${i.label}.`);
      if (ht(i) && s.precision !== void 0 && (typeof s.precision != "number" || !Number.isInteger(s.precision) || s.precision < 0 || s.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const r = s.entities;
      if (r !== void 0 && (!Array.isArray(r) || i.domain === "sensor" && r.length > 1 || r.some((o) => typeof o != "string" || !Qi.test(o) || !ke(i, o))))
        throw new Error(`Sélection d’entités invalide : ${i.label}.`);
    }
  }
  if (Xi(n), n.mode !== void 0 && n.mode !== "standard" && n.mode !== "immersive") throw new Error("Mode inconnu.");
  if (n.band !== void 0 && (typeof n.band != "string" || !Object.hasOwn(ti, n.band)))
    throw new Error("Bandeau inconnu.");
  if (Yi(n.background), n.title_size !== void 0 && (typeof n.title_size != "number" || !Number.isFinite(n.title_size) || n.title_size < 14 || n.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const e = { ...n }, t = e.background;
  return e.mode === "immersive" && !t?.cozy && !t?.scene && !t?.url && (e.background = { ...t, cozy: "salon" }), n.name == null && delete e.name, n.area == null && delete e.area, n.area_icon == null && delete e.area_icon, e;
}
function ht(n) {
  return n.key === "temperature";
}
function en(n) {
  return Ae.filter((e) => et(n, e) && n.metrics?.[e.key]?.mode !== "hidden");
}
function et(n, { key: e, field: t }) {
  return n[t] ?? (e !== "doors" && e !== "windows");
}
const It = (n, e, t) => {
  const i = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) i.set(n[s], s);
  return i;
}, ae = He(class extends Ue {
  constructor(n) {
    if (super(n), n.type !== Y.CHILD) throw Error("repeat() can only be used in text expressions");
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
    const s = Bi(n), { values: r, keys: o } = this.dt(e, t, i);
    if (!Array.isArray(s)) return this.ut = o, r;
    const c = this.ut ??= [], a = [];
    let h, u, d = 0, l = s.length - 1, p = 0, f = r.length - 1;
    for (; d <= l && p <= f; ) if (s[d] === null) d++;
    else if (s[l] === null) l--;
    else if (c[d] === o[p]) a[p] = Q(s[d], r[p]), d++, p++;
    else if (c[l] === o[f]) a[f] = Q(s[l], r[f]), l--, f--;
    else if (c[d] === o[f]) a[f] = Q(s[d], r[f]), pe(n, a[f + 1], s[d]), d++, f--;
    else if (c[l] === o[p]) a[p] = Q(s[l], r[p]), pe(n, s[d], s[l]), l--, p++;
    else if (h === void 0 && (h = It(o, p, f), u = It(c, d, l)), h.has(c[d])) if (h.has(c[l])) {
      const b = u.get(o[p]), $ = b !== void 0 ? s[b] : null;
      if ($ === null) {
        const y = pe(n, s[d]);
        Q(y, r[p]), a[p] = y;
      } else a[p] = Q($, r[p]), pe(n, s[d], $), s[b] = null;
      p++;
    } else Be(s[l]), l--;
    else Be(s[d]), d++;
    for (; p <= f; ) {
      const b = pe(n, a[f + 1]);
      Q(b, r[p]), a[p++] = b;
    }
    for (; d <= l; ) {
      const b = s[d++];
      b !== null && Be(b);
    }
    return this.ut = o, lt(n, a), L;
  }
});
function tn(n, e) {
  return m`
    <ha-card>
      <div class="viewport" role="group" aria-label=${n}>${e}</div>
    </ha-card>
  `;
}
const nn = se`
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
`, ni = se`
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
function si(n) {
  return n >= 225 && n < 410;
}
function sn(n, e, t, i) {
  const { width: s, height: r } = n, o = s >= 148 && r >= 100 && (e === "side" || e === "auto" && r > s * 1.35), c = i && (e === "overlay" || !o && r < 114), a = o ? Math.min(132, Math.floor(s * 0.36)) : s, h = Math.max(0, Math.min(5, Math.floor((Math.min(a, r) - 44) / 2))), u = Math.max(0, a - 2 * h), d = 47, l = o ? Math.floor((r - 2 * h + 3) / d) : Math.max(1, Math.min(2, Math.floor((r * (i ? 0.4 : 1) - 2 * h + 3) / d))), p = !o && !i && l > 1 && si(s) && t.length >= 4, f = /* @__PURE__ */ new Map(), b = () => {
    const v = [[]];
    let _ = u;
    for (const { key: A } of t) {
      const S = f.get(A);
      if (S === void 0) continue;
      const E = v.at(-1);
      (_ < S || o && E.length || p && E[0] === "title") && (v.push([]), _ = u), v.at(-1).push(A), _ -= S + 3;
    }
    return v;
  }, $ = [...t].sort((v, _) => v.priority - _.priority);
  for (const { key: v, minimum: _ } of $)
    v !== "more" && _ > u || (f.set(v, Math.min(_, u)), b().length > l && f.delete(v));
  const y = b().length;
  for (const { key: v, width: _, alternatives: A } of $) {
    const S = f.get(v);
    if (S !== void 0) {
      for (const E of A ?? [_])
        if (!(E > u)) {
          if (f.set(v, E), b().length <= y) break;
          f.set(v, S);
        }
    }
  }
  const k = b(), z = o ? a : Math.min(r, k.length * d - 3 + h * 2);
  return { rows: k, widths: f, side: o, overlay: c, padding: h, size: z };
}
const on = se`
  .art { position:absolute; inset:0 }
  .band {
    position:absolute; inset:auto 0 0; display:grid; gap:3px; align-content:center;
    box-sizing:border-box; background:var(--noctis-surface); font-size:14px;
    line-height:1.2; font-variant-numeric:tabular-nums;
  }
  .band[data-immersive] { background:#10182a; box-shadow:inset 0 1px #ffffff18 }
  .band[data-overlay] { background:rgb(8 15 31 / 94%) }
  .band[data-side] { inset:0 0 0 auto }
  .band:not([data-immersive]) { inset-block:0; margin-block:auto }
  .band-row { display:flex; align-items:center; justify-content:space-evenly; gap:3px; min-width:0 }
  .band-row > * { box-sizing:border-box; min-width:0; overflow:clip }
  .band button { height:min(44px,100cqh); gap:5px; background:transparent; user-select:none; touch-action:manipulation }
  .band button:not(:disabled):hover { background:color-mix(in srgb,currentColor 9%,transparent) }
  .band .shortcut { border-radius:9px }
  .band .shortcut[data-on] ha-icon {
    color:var(--lamp); filter:drop-shadow(0 0 1px white) drop-shadow(0 0 2px #090b12);
  }
  .band .shortcut[data-light-state=off] ha-icon { color:color-mix(in srgb,#8a98ab 75%,var(--noctis-text)) }
  .shortcut ha-icon { flex:none }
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
  .light-shortcuts > .brightness-shortcut { white-space:nowrap }
  .light-shortcuts[data-room-identity] { position:relative; grid-template-columns:minmax(0,1fr) }
  .light-shortcuts[data-room-identity]:has(.brightness-shortcut) { grid-template-columns:minmax(0,1fr) 60px }
  .light-shortcuts[data-room-identity] > .shortcut { justify-content:flex-start; padding-inline:8px }
  .light-shortcuts[data-room-identity] .identity {
    position:absolute; inset-block:0; inset-inline:11px 6px;
    display:flex; flex-direction:column; justify-content:center; pointer-events:none; min-width:0;
  }
  .light-shortcuts[data-room-identity][data-identity-icon] .identity { inset-inline-start:40px }
  .light-shortcuts[data-room-identity]:has(.brightness-shortcut) .identity { inset-inline-end:62px }
  .light-shortcuts[data-room-identity] ha-icon, .static-identity > ha-icon {
    --mdc-icon-size:24px; --ha-icon-display-size:24px;
  }
  .static-identity { display:flex; align-items:center; min-height:44px; padding-inline:8px; gap:4px }
  .static-identity > ha-icon { flex:none; color:var(--noctis-muted) }
  .static-identity .identity { min-width:0 }
  .band .cell > button { width:100% }
  .band .identity { padding-inline:6px }
  .band[data-side] .identity { max-width:100%; text-align:center }
  .band h2 { font-size:var(--band-title); line-height:1.15; letter-spacing:-.025em }
  .band .area { font-size:11px; line-height:13px }
  .band .metric-body, .measure-strip[data-band] .metric-body {
    padding:0; font-size:14px; gap:3px; font-variant-numeric:tabular-nums;
  }
  .band .metric-body ha-icon { color:inherit }
  .band .metric-body { min-width:0; width:100%; padding-inline:5px }
  .band [data-variant="icon"] .metric-body { justify-content:center }
  .band .metric-body :is(.label,.value) { overflow:hidden; text-overflow:ellipsis }
  .band[data-immersive] .icon { color:#bcd8f7 }
  .band .metric { background:none }
  .band .metric[data-quiet] { visibility:hidden }
  .band .metric[data-metric=show_temperature] .value { font-size:16px }
  .band .metric[data-metric=show_humidity] ha-icon { color:color-mix(in srgb,#5394bb 68%,var(--noctis-text)) }
  .band .metric:is([data-metric=show_doors],[data-metric=show_windows]) ha-icon {
    color:color-mix(in srgb,#e8586e 68%,var(--noctis-text));
  }
  .band .trend { display:grid; place-items:center; flex:0 0 14px; color:var(--noctis-muted) }
  .band .trend[data-trend=up] { color:color-mix(in srgb,#ee8241 72%,var(--noctis-text)) }
  .band .trend[data-trend=down] { color:color-mix(in srgb,#5394df 72%,var(--noctis-text)) }
  .band .trend ha-icon { --mdc-icon-size:14px; --ha-icon-display-size:14px }
  .band .more { font-size:min(21px,75cqmin); padding-bottom:min(6px,10cqmin); font-weight:700 }
  .band .more[data-error] { color:var(--noctis-focus); font-size:16px; padding:0 }
  .room-summary { display:grid; margin-top:10px; gap:4px; overflow-wrap:anywhere }
  .room-summary button { width:100%; height:auto; min-height:44px; padding:6px 10px; justify-content:start; text-align:start }
  .room-summary button:disabled { background:none; opacity:1 }
`, q = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function rn({ width: n, height: e }, t, i, s, r) {
  const { padding: o, gap: c, titleHeight: a, areaHeight: h, metricHeight: u } = q, d = n - 2 * o, l = e - 2 * o, p = Math.max(0, Math.floor((l + c) / (u + c))), f = i === "vertical" || i === "manual", b = (y) => {
    const k = (d - (y - 1) * c) / y, z = t.flatMap(({ widths: B }, H) => {
      const w = B.findIndex((C) => C <= k);
      return w < 0 ? [] : [{ index: H, variant: w }];
    }).slice(0, y * p), v = Math.min(y, Math.max(1, z.length)), _ = Math.ceil(z.length / v);
    let A = l - _ * u - Math.max(0, _ - 1) * c;
    const S = a + (z.length ? c : 0), E = s && d >= 28 && A >= S;
    E && (A -= S);
    const D = h + (E || z.length ? c : 0), O = r && d >= 28 && A >= D;
    return {
      columns: v,
      visible: z,
      showTitle: E,
      showArea: O,
      degradation: z.reduce((B, { variant: H }) => B + H, 0)
    };
  };
  let $ = b(1);
  for (let y = 2; y <= t.length; y++) {
    const k = b(y), z = k.visible.length - $.visible.length, v = Number(k.showTitle) - Number($.showTitle), _ = (k.columns - $.columns) * (f ? -1 : 1), A = $.degradation - k.degradation;
    (z || v || (i === "auto" ? A || _ : _ || A) || Number(k.showArea) - Number($.showArea)) > 0 && ($ = k);
  }
  return $;
}
function $e(n, e = !1, t = "") {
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
function Ne(n, e, t, i = !1) {
  const s = t?.content ?? "text", r = t?.mode ?? "auto", o = { icon: e.icon, statusIcon: e.statusIcon };
  if (r === "value")
    return Fe(e, i);
  if (r === "icon" || s === "icon") {
    if (n.domain === "sensor") {
      const d = Fe(e, i);
      return [...d.map((l) => ({ ...l, ...o })), ...d];
    }
    return [{ kind: "icon", ...o }];
  }
  const c = [], a = { kind: "full", label: n.label, value: e.value }, h = { kind: "compact", label: n.compactLabel, value: e.compactValue };
  s === "both" && r !== "compact" && c.push({ ...a, ...o }), r === "full" && c.push(a), s === "both" && c.push({ ...h, ...o }), r === "auto" && c.push(a), c.push(h);
  const u = Fe(e, i);
  return s === "both" && n.domain === "sensor" && c.push(...u.map((d) => ({ ...d, ...o }))), c.push(...u), s === "both" && n.domain !== "sensor" && c.push({ kind: "icon", ...o }), c;
}
function Fe(n, e) {
  const t = [{ kind: "value", value: n.value }];
  return (e || n.compactValue !== n.value) && t.push({ kind: "value", value: n.compactValue }), t;
}
function ne(n) {
  if (!R(n) || typeof n.state != "string")
    return;
  const e = n.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Rt = /* @__PURE__ */ new WeakMap();
function oi(n, e) {
  const t = n?.entities;
  if (!t || !e || !M(n.areas, e)) return [];
  let i = Rt.get(t);
  if (!i || i.devices !== n.devices) {
    const s = /* @__PURE__ */ new Map();
    for (const r of Object.keys(t).sort()) {
      const o = t[r];
      if (!o || o.hidden || o.entity_category || !/^(sensor|binary_sensor|cover|light)\./.test(r)) continue;
      const c = o.area_id || M(n.devices, o.device_id)?.area_id;
      if (!c) continue;
      const a = s.get(c);
      a ? a.push(r) : s.set(c, [r]);
    }
    i = { devices: n.devices, ids: s }, Rt.set(t, i);
  }
  return i.ids.get(e) ?? [];
}
function an(n, e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of oi(n, e)) {
    if (i.startsWith("light.")) continue;
    const s = M(n?.states, i), r = s?.attributes.device_class;
    typeof r == "string" && r ? t.set(i, r) : ne(s) === void 0 && t.set(i, void 0);
  }
  return t;
}
function ri(n, e, t) {
  return ke(n, e) ? (e.startsWith("cover.") && "coverClasses" in n ? n.coverClasses : n.classes).some((s) => s === t) : !1;
}
function cn(n, e) {
  return Object.entries(n?.states ?? {}).flatMap(([t, i]) => {
    if (!i || !ke(e, t)) return [];
    const s = i.attributes.friendly_name;
    return [{
      id: t,
      label: typeof s == "string" && s !== t ? `${s} (${t})` : t,
      matching: ri(e, t, i.attributes.device_class)
    }];
  }).sort((t, i) => Number(i.matching) - Number(t.matching) || t.label.localeCompare(i.label));
}
function ai(n, e, t, i) {
  const s = new Intl.NumberFormat(n?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof i == "string" && i ? `${s} ${i}` : s;
}
function ln(n, e, t) {
  const i = ne(e);
  if (!e || i === void 0 || !Number.isFinite(Number(i))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? ai(n, Number(i), t, s) : n?.formatEntityState?.(e) || (typeof s == "string" && s ? `${i} ${s}` : i);
}
function dn(n, e) {
  const t = ne(e);
  if (n.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function hn(n, e, t, i, s, r) {
  const o = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, c = n?.connected !== !1, a = "preferred" in e ? i?.[e.preferred] : void 0, h = t?.entities ?? (a ? [a] : Array.from(s).filter(([$, y]) => y === void 0 ? e.domain !== "sensor" && ke(e, $) : ri(e, $, y)).map(([$]) => $)), u = h.map(($) => M(n?.states, $)), d = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [$, y] of u.entries()) {
      const k = ln(n, y, ht(e) ? t?.precision ?? 1 : void 0);
      if (k !== void 0)
        return r?.push(h[$]), c ? { value: k, compactValue: k, icon: d || e.icon, unavailable: !1 } : o;
    }
    return h.length && r?.push(h[0]), o;
  }
  const l = h.map(($, y) => dn($, u[y]));
  r?.push(...h);
  const p = l.includes(!0);
  if (!c || !p && (!l.length || l.includes(void 0))) return o;
  const f = t?.opening_icon ? dt[t.opening_icon] : void 0, b = p ? f?.open ?? e.icon : f?.closed ?? e.inactiveIcon;
  return {
    value: p ? e.active : e.inactive,
    compactValue: p ? e.compactActive : e.compactInactive,
    icon: f ? b : d || b,
    statusIcon: !f && d ? b : void 0,
    unavailable: !1,
    active: p
  };
}
const P = He(class extends Ue {
  constructor(n) {
    if (super(n), n.type !== Y.PROPERTY && n.type !== Y.ATTRIBUTE && n.type !== Y.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!ji(n)) throw Error("`live` bindings can only contain a single expression");
  }
  render(n) {
    return n;
  }
  update(n, [e]) {
    if (e === L || e === g) return e;
    const t = n.element, i = n.name;
    if (n.type === Y.PROPERTY) {
      if (e === t[i]) return L;
    } else if (n.type === Y.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(i)) return L;
    } else if (n.type === Y.ATTRIBUTE && t.getAttribute(i) === e + "") return L;
    return lt(n), e;
  }
});
function te(n, e, t, i, s = i, r) {
  if (t?.mode === "hidden") return;
  const o = t?.icon?.trim(), c = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, a = {
    value: i,
    compactValue: s,
    icon: o || r || e.icon,
    statusIcon: o ? r : void 0,
    unavailable: i === "Indisponible"
  };
  a.unavailable && (a.icon = "mdi:help-circle-outline");
  const h = { ...t, content: o || e === J.mode ? "both" : "text" }, [u] = Ne(c, a, h), [d] = !t?.mode || t.mode === "auto" ? Ne(c, a, { ...h, mode: "compact" }) : [u], l = e === J.mode ? "mode" : e === J.target_temperature ? "setpoint" : e === J.current_temperature ? "equipment-temperature" : e === W.power ? "power" : e === W.brightness ? "brightness" : e === W.color_temperature ? "color-temperature" : void 0;
  n.readings.push({
    kind: l,
    description: `${c.label} : ${i}`,
    normal: u,
    narrow: d,
    powerIcon: e === W.power && !o && (!t?.mode || t.mode === "auto") ? r : void 0
  });
}
const un = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], ut = ["hs", "xy", "rgb", "rgbw", "rgbww"], ze = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, pn = {
  off: ["mdi:power", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#38b98b"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water-percent", "#cc81bb"]
};
function ci(n) {
  return M(pn, n) ?? ["mdi:thermostat", "#94a3b8"];
}
function j(n) {
  return typeof n == "number" && Number.isFinite(n) ? n : void 0;
}
function li(n) {
  return Array.isArray(n) ? n.filter((e) => typeof e == "string") : [];
}
function di(n, e, t, i, s, r) {
  const o = j(i), c = j(s);
  if (o === void 0 || c === void 0 || c < o) return;
  const a = j(t);
  return { type: "number", key: n, label: e, value: a !== void 0 && a >= o && a <= c ? a : void 0, min: o, max: c, step: r };
}
function tt(n) {
  return Array.isArray(n) && n.length === 3 && n.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? n : void 0;
}
function Nt(n) {
  return `#${n.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function mn(n, e) {
  const t = String(n.attributes.color_mode), i = tt(e), s = tt(n.attributes.rgb_color);
  if (n.state !== "on" || !ut.includes(t) || !i || !s) return !1;
  const r = t === "hs" || t === "xy", o = (h) => r ? Math.max(...h) / 255 : 1, c = o(s), a = o(i);
  return c > 0 && a > 0 && s.every(
    (h, u) => Math.abs(h / c - i[u] / a) <= 2
  );
}
function fn(n) {
  return n === "off" ? "Arrêt" : Object.hasOwn(de, n) ? de[n] : n;
}
function hi(n, e, t) {
  const i = t.global_entity, s = [...new Set(t.entities ?? oi(n, e))].filter((r) => r !== i && G("light", r)).map((r) => ({ id: r, global: !1 }));
  return G("light", i) && s.unshift({ id: i, global: !0 }), s;
}
function ui(n) {
  const e = li(n?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => un.includes(t)),
      show_color: e.some((t) => ut.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function pi(n) {
  const e = Array.isArray(n?.attributes.hvac_modes) ? li(n.attributes.hvac_modes) : void 0, t = j(n?.attributes.supported_features), i = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: i(ze.targetTemperature),
    range: i(ze.targetRange),
    on: i(ze.turnOn),
    off: i(ze.turnOff)
  };
}
function gn(n, e, t) {
  const i = e.attributes, s = ui(e), r = e.state === "on", o = r ? "Allumé" : "Éteint", c = n.readings?.power;
  if (c?.mode !== "hidden" && (t.power = r ? "on" : "off", t.compactIcon = c?.icon || (r ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"), r)) {
    const a = i.color_mode === "color_temp" ? n.readings?.color_temperature : n.readings?.color, h = { entity: t.id, dynamic: a?.mode !== "hidden", x: 50, y: 50, extent: 100 };
    t.indicator = Gt([h], { states: { [t.id]: e } })[0].color;
  }
  if (te(
    t,
    W.power,
    c,
    o,
    o,
    r ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), n.show_power !== !1) {
    const a = c?.mode === "hidden" ? ["on", "off"] : [r ? "off" : "on"];
    for (const h of a)
      t.commands.push({
        key: h,
        label: h === "on" ? "Allumer" : "Éteindre",
        service: `turn_${h}`,
        confirmed: (u) => u.state === h
      });
  }
  if (s?.show_brightness) {
    const a = j(i.brightness), h = a === void 0 ? void 0 : Math.max(1, Math.round(a * 100 / 255));
    e.state === "on" && h !== void 0 && (n.readings?.brightness?.mode !== "hidden" && (t.compactValue = `${h}%`), te(t, W.brightness, n.readings?.brightness, `${h} %`)), n.show_brightness !== !1 && t.commands.push({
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
        value: n.readings?.brightness?.mode === "hidden" ? void 0 : h
      }],
      confirmed: (u, d) => u.state === "on" && typeof d.brightness_pct == "number" && Math.abs((j(u.attributes.brightness) ?? -255) - d.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const a = ut.includes(String(i.color_mode)) ? tt(i.rgb_color) : void 0;
    e.state === "on" && a && te(t, W.color, n.readings?.color, Nt(a)), n.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: a && n.readings?.color?.mode !== "hidden" ? Nt(a) : void 0
      }],
      confirmed: (h, u) => mn(h, u.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const a = i.color_mode === "color_temp" ? j(i.color_temp_kelvin) : void 0, h = di(
      "color_temp_kelvin",
      "Température de couleur (K)",
      n.readings?.color_temperature?.mode === "hidden" ? void 0 : a,
      i.min_color_temp_kelvin,
      i.max_color_temp_kelvin,
      1
    );
    e.state === "on" && a !== void 0 && te(t, W.color_temperature, n.readings?.color_temperature, `${a} K`), n.show_color_temperature !== !1 && h && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [h],
      confirmed: (u, d) => u.state === "on" && u.attributes.color_mode === "color_temp" && u.attributes.color_temp_kelvin === d.color_temp_kelvin
    });
  }
}
function bn(n, e, t, i, s) {
  const r = i.attributes, o = pi(i), c = o.modes ?? [], a = o.range && (!o.single || i.state === "heat_cool"), h = o.single && i.state !== "heat_cool" && !a, u = typeof r.temperature_unit == "string" ? r.temperature_unit : n?.config?.unit_system?.temperature, d = (f) => {
    const b = j(r[f]);
    return b === void 0 ? "Indisponible" : ai(n, b, t, u);
  }, l = e.show_mode !== !1 && e.readings?.mode?.mode !== "hidden", p = e.show_target_temperature !== !1 && e.readings?.target_temperature?.mode !== "hidden";
  if (l) {
    const f = fn(i.state), [b, $] = ci(i.state);
    s.mode = { key: i.state, label: f, color: $ }, s.compactIcon = e.readings?.mode?.icon || b, te(s, J.mode, e.readings?.mode, f, f, b);
  }
  if (e.show_current_temperature !== !1 && te(s, J.current_temperature, e.readings?.current_temperature, d("current_temperature")), p && (a || h) && (!a && j(r.temperature) !== void 0 && (s.compactValue = d("temperature").replace(/\s/g, "")), a && j(r.target_temp_low) !== void 0 && j(r.target_temp_high) !== void 0 && (s.compactRange = [d("target_temp_low").replace(/\s/g, ""), d("target_temp_high").replace(/\s/g, "")]), te(s, J.target_temperature, e.readings?.target_temperature, a ? `${d("target_temp_low")} – ${d("target_temp_high")}` : d("temperature"))), e.show_turn_on !== !1 && (!l || i.state === "off") && o.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (f) => f.state !== "off"
  }), e.show_turn_off !== !1 && (o.off || c.includes("off"))) {
    const f = o.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: f ? "turn_off" : "set_hvac_mode",
      data: f ? void 0 : { hvac_mode: "off" },
      pressed: l ? i.state === "off" : void 0,
      confirmed: (b) => b.state === "off"
    });
  }
  for (const [f, b] of Object.entries(de))
    !c.includes(f) || e.modes?.[f] === !1 || s.commands.push({
      key: `mode_${f}`,
      label: b,
      service: "set_hvac_mode",
      data: { hvac_mode: f },
      pressed: l ? i.state === f : void 0,
      confirmed: ($) => $.state === f
    });
  if (e.show_setpoint !== !1 && (a || h)) {
    const f = j(r.target_temp_step), $ = (a ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: y, label: k }) => di(
      y,
      u ? `${k} (${u})` : k,
      p ? r[y] : void 0,
      r.min_temp,
      r.max_temp,
      f !== void 0 && f > 0 ? f : "any"
    ));
    $.every((y) => y !== void 0) && s.commands.push({
      key: a ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: $.map((y) => ({ ...y, unit: u })),
      mode: i.state,
      confirmed: (y, k) => y.state === i.state && $.every(({ key: z }) => Math.abs((j(y.attributes[z]) ?? 1 / 0) - Number(k[z])) < 1e-6)
    });
  }
}
function it(n, e, t = !1) {
  const i = [], s = (c, a, h = !1) => {
    const u = M(n?.states, a), d = n?.connected !== !1 && ne(u) !== void 0 && (c !== "light" || u?.state === "on" || u?.state === "off"), l = u?.attributes.friendly_name, p = typeof l == "string" && l.trim() ? l : a, f = {
      id: a,
      domain: c,
      label: h ? `Éclairage global : ${p}` : p,
      available: d,
      readings: [],
      commands: []
    };
    d && u && (c === "light" && e.lighting && gn(e.lighting, u, f), c === "climate" && e.climate && bn(n, e.climate, e.metrics?.temperature?.precision ?? 1, u, f)), (!d || f.readings.length || f.commands.length || t && (h || c === "climate")) && i.push(f);
  }, { lighting: r, climate: o } = e;
  if (r && r.enabled !== !1 && Object.keys(W).some((c) => r[`show_${c}`] !== !1 || r.readings?.[c]?.mode !== "hidden"))
    for (const { id: c, global: a } of hi(n, e.area, r)) s("light", c, a);
  return o && o.enabled !== !1 && G("climate", o.entity) && ([
    o.show_mode,
    o.show_current_temperature,
    o.show_target_temperature,
    o.show_setpoint,
    o.show_turn_on,
    o.show_turn_off
  ].some((a) => a !== !1) || Object.keys(de).some((a) => o.modes?.[a] !== !1)) && s("climate", o.entity), i;
}
function mi(n, e, t) {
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
function Pt(n, e) {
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
  if (t.has(e.field)) return mi(n, t, i);
}
const $n = 12e3, vn = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function We(n, e, t) {
  return !!(n?.callService && n.connected !== !1 && M(
    M(n.services, e),
    t
  ));
}
class yn {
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
      const s = M(e.states, t);
      !s || ne(s) === void 0 || (i.command.mode !== void 0 && s.state !== i.command.mode ? this.invalidate(t, i, "Mode modifié. Consigne non confirmée.") : i.acknowledged && i.command.confirmed(s, i.data) && this.finish(t, i, "État confirmé."));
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
    const a = r(), h = it(a, s).find(($) => $.id === t), u = h?.commands.find(($) => $.key === i);
    if (!h || !u || u.pressed || !a?.callService || !We(a, h.domain, u.service)) return;
    const l = e.currentTarget.closest(".command")?.querySelectorAll("input") ?? [], p = c ? Pt(u, c) : mi(u, new Map(Array.from(l, ({ name: $, value: y }) => [$, y])));
    if (!p) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const f = M(a.states, t);
    if (f && u.confirmed(f, p)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const b = {
      command: u,
      data: p,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, b, "État non confirmé dans le délai prévu."), $n)
    };
    this.pending.set(t, b), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await a.callService(h.domain, u.service, p, { entity_id: t }, !1), this.pending.get(t) !== b) return;
      b.acknowledged = !0, b.uncertain ? this.finish(t, b, b.uncertain) : this.updateStates(r());
    } catch ($) {
      const y = R($) && ["unauthorized", "forbidden", "permission_denied"].includes(String($.code));
      this.finish(t, b, y ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
    const { id: o, label: c } = e, a = this.pending.has(o), h = (l) => s(l, o, t.key), u = `${t.label} — ${c}`;
    if (!t.fields) {
      const l = e.domain === "climate" && t.key !== "on" ? ci(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return m`
      <button class="command action" type="button" aria-label=${u} title=${u}
        style=${l ? `--mode-accent:${l[1]}` : g}
        aria-pressed=${t.pressed === void 0 ? g : String(t.pressed)}
        aria-disabled=${a || t.pressed ? "true" : g}
        ?disabled=${i} @click=${h}>
        <ha-icon aria-hidden="true" .icon=${l?.[0] ?? `mdi:${vn[t.key] ?? "tune"}`}></ha-icon>
        ${r ? t.label : g}
      </button>`;
    }
    const d = t.fields[0];
    if (d.type === "color") return m`<div class="command swatches">
      ${r ? m`<strong>Couleur</strong>` : g}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${d.key} .value=${P(d.value ?? "#000000")}
          ?disabled=${i || a} @change=${h}>
      </label>
      ${r ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([l, p]) => m`<button type="button" aria-label=${p} title=${p}
          style=${`background:${l}`} ?disabled=${i || a} @click=${(f) => {
      const b = f.currentTarget.closest(".command").querySelector("input");
      b.value = l, h(f);
    }}></button>`) : g}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const l = `${o}:${t.key}:${r}`, p = this.gestures.has(l), f = () => {
        const y = this.gestures.get(l);
        this.gestures.delete(l), y === !1 && this.host.requestUpdate(), y === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, b = t.key === "brightness" ? " %" : " K", $ = d.value === void 0 ? "À régler" : `${d.value}${b}`;
      return m`<label class="command slider">
        ${r ? m`<strong>${d.label}</strong><span class="slider-value"
          .textContent=${p ? L : P($)}></span>` : g}
        <input type="range" aria-label=${d.label} name=${d.key}
          min=${d.value === void 0 ? d.min - 1 : d.min} max=${d.max} step=${d.step}
          .value=${p ? L : P(String(d.value ?? d.min - 1))}
          aria-valuetext=${p ? L : d.value === void 0 ? P("À régler") : g}
          @pointerdown=${(y) => {
        y.isTrusted && y.isPrimary && y.button === 0 && this.gestures.set(l, !1);
      }}
          @pointerup=${f} @lostpointercapture=${f}
          @pointercancel=${() => {
        f(), this.host.requestUpdate();
      }}
          @blur=${f}
          @input=${(y) => {
        this.gestures.has(l) && this.gestures.set(l, !0);
        const k = y.currentTarget;
        k.valueAsNumber < d.min && (k.valueAsNumber = d.min), k.removeAttribute("aria-valuetext");
        const z = k.closest("label")?.querySelector(".slider-value");
        z && (z.textContent = `${k.value}${b}`);
      }}
          @keydown=${(y) => {
        y.repeat && y.preventDefault();
      }}
          ?disabled=${i || a} @change=${(y) => {
        f(), h(y);
      }}>
      </label>`;
    }
    return t.fields.every((l) => l.type === "number" && l.value !== void 0) ? m`<div class="setpoints">${ae(t.fields, (l) => `${t.mode}:${l.key}`, (l) => {
      if (l.type !== "number" || l.value === void 0) return g;
      const p = l.value, f = l.key === "target_temp_low" ? "heat" : l.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", b = ($) => {
        const y = { field: l.key, mode: t.mode, displayed: p, direction: $ }, k = `${$ > 0 ? "Augmenter" : "Diminuer"} la ${l.label.toLowerCase()} — ${c}`, z = a || !Pt(t, y);
        return m`<button type="button" aria-label=${k} title=${k} aria-disabled=${String(i || z)}
            @click=${(v) => {
          !i && !z && s(v, o, t.key, y);
        }}>
            ${$ > 0 ? "+" : "−"}</button>`;
      };
      return m`<div class="setpoint" data-tone=${f}>
          ${r ? m`<strong>${l.label}</strong>` : g}
          <div class="stepper">${b(-1)}<b title=${l.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(p)}${r && l.unit ? ` ${l.unit}` : "°"}
          </b>${b(1)}</div>
        </div>`;
    })}</div>` : m`<div class="command target">
      ${t.fields.map((l) => l.type === "number" ? m`
        <label>${r ? l.label : g}
          <input type="number" aria-label=${l.label} name=${l.key} .value=${String(l.value ?? "")}
            min=${l.min} max=${l.max} step=${l.step} ?disabled=${i || a}
            @keydown=${(p) => {
      p.key === "Enter" && h(p);
    }}>
        </label>` : g)}
      <button type="button" title=${u} aria-label=${u}
        ?disabled=${i || a} @click=${h}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, i, s, r, o, c, a, h) {
    const u = Math.max(1, Math.floor((s + 4) / 328)), d = Math.max(1, Math.floor((r + 1) / 42)), l = u * d, p = e.slice(0, l);
    l > 1 && e.length > l && e.at(-1)?.domain === "climate" && (p[l - 1] = e[e.length - 1]);
    const f = (s + 4) / Math.max(1, Math.min(u, p.length)) - 4, b = e.find(({ id: v }) => v === this.selected) ?? e[0], $ = this.selected === "room" ? void 0 : b, y = (v, _) => {
      const { id: A, label: S, commands: E } = v, D = t ? "" : this.messages.get(A), O = S.startsWith("Éclairage global : ") ? "Éclairage" : S === o ? v.domain === "light" ? "Lumière" : "Climat" : S;
      let B = f - 130;
      const H = _ ? E : [...E].sort((w, C) => +(C.key === "temperature") - +(w.key === "temperature")).filter(({ key: w }) => {
        if (w === "range" || w === "color_temperature") return !1;
        const C = w === "brightness" ? 90 : w === "temperature" ? 128 : 36;
        return B < C ? !1 : (B -= C, !0);
      });
      return m`<section class="equipment-item" aria-label=${S}
        style=${v.mode ? `--hvac:${v.mode.color}` : g}>
        ${_ ? g : m`<div class="caption">
          <strong title=${S}>${O}</strong>
          ${v.available ? v.readings.slice(0, 1).map(({ narrow: w, description: C, powerIcon: N }) => m`
               <span ?data-power=${!!N} ?data-hvac-reading=${!!v.mode}
                 title=${C} aria-label=${C}>${N ? m`
                <ha-icon aria-hidden="true" .icon=${N} ?data-lit=${N === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${C}</span>` : $e(w)}</span>`) : "Indisponible"}
        </div>`}
        ${_ ? this.sheet(v, H, i, t, c, h) : ae(H, ({ key: w }) => w, (w) => this.command(
        v,
        w,
        t || !We(i, v.domain, w.service),
        c,
        !1
      ))}
        <span role="status" class=${_ ? "" : "sr-only"}>${D ?? ""}</span>
        ${_ || !v.available && e.length <= l ? g : k(v)}
      </section>`;
    }, k = (v) => m`
      <button type="button" class="more" aria-label=${`Détails — ${v.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(v.id) ?? "Détails"}
         @click=${(_) => this.details(v.id, _.currentTarget)}>${e.length > l && v === p.at(-1) && f >= 134 && (t || !this.messages.has(v.id)) ? m`<b>+${e.length - l}</b>` : m`<ha-icon .icon=${t || !this.messages.has(v.id) ? "mdi:dots-horizontal" : this.pending.has(v.id) ? "mdi:clock-outline" : this.messages.get(v.id) === "État confirmé." ? "mdi:check" : "mdi:alert-circle-outline"}></ha-icon>`}</button>`, z = f < 134 || r < 38;
    return m`
      ${a ? g : m`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${z ? 1 : Math.min(u, p.length)}`}>
        ${z ? k(b) : ae(p, ({ id: v }) => v, (v) => y(v, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${i?.themes?.darkMode === !1} @close=${(v) => {
      if (v.currentTarget.open) return;
      this.selected = void 0;
      const _ = this.trigger;
      this.trigger = void 0;
      const A = this.host.shadowRoot, S = this.host.ownerDocument.activeElement;
      if (_ && A && (!_.isConnected || !A.activeElement && (S === this.host || S === this.host.ownerDocument.body))) {
        const E = _.dataset.bandFocus, D = E?.endsWith(":brightness") ? E.slice(0, -11) : E;
        (_.isConnected && !_.matches(":disabled") ? _ : (D ? A.querySelector(`[data-band-focus="${CSS.escape(D)}"]:enabled`) : null) ?? A.querySelector(".band .more:enabled, .equipment .more:enabled"))?.focus({ preventScroll: !0 });
      }
      this.host.requestUpdate();
    }}>
        ${this.selected ? m`
          <header>
            <h3 tabindex="-1">${$?.domain === "climate" ? "Chauffage et climatisation" : $?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${(v) => v.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !$ ? m`<select aria-label="Équipement" .value=${P($?.id ?? "room")} @change=${(v) => {
      this.selected = v.target.value, this.host.requestUpdate();
    }}>
              ${a ? m`<option value="room">Informations de la pièce</option>` : g}
              ${e.map(({ id: v, label: _ }) => m`<option value=${v} ?selected=${$?.id === v}>${_}</option>`)}
            </select>` : $ ? m`<p class="sheet-device">${$.label}</p>` : g}
          ${$ ? ae([$], ({ id: v }) => v, (v) => y(v, !0)) : g}
          ${a && $ ? m`<details class="sheet-details"><summary>Informations de la pièce</summary>${a}</details>` : a}
        ` : g}
      </dialog>
    `;
  }
  sheet(e, t, i, s, r, o) {
    const c = e.domain === "climate", a = (l) => ae(l, (p) => p.key, (p) => this.command(e, p, s || !We(i, e.domain, p.service), r, !0)), h = ({ description: l, normal: p, kind: f }) => m`
      <div class="equipment-reading" title=${f === "equipment-temperature" ? `Température interne (PAC) : ${p.value ?? ""}` : l}>
        ${f === "equipment-temperature" ? m`<span>Température interne (PAC) <b>${p.value}</b></span>` : m`<span>${$e(p, !1, " :")}</span>`}
      </div>`, u = e.readings.filter(({ kind: l }) => c ? l === "equipment-temperature" || l === "setpoint" && !t.some((p) => p.key === "temperature" || p.key === "range") : l !== "power" && l !== "brightness" && !(l === "color-temperature" && t.some((p) => p.key === "color_temperature"))), d = !c && !t.some((l) => l.key === "brightness") ? e.readings.find(({ kind: l }) => l === "brightness") : void 0;
    return m`
      ${c && (o?.temperature || o?.humidity) ? m`<div class="sheet-ambient">
        ${o.temperature ? m`<span>Température ambiante</span><strong>${o.temperature}</strong>` : g}
        ${o.humidity ? m`<small>Humidité · ${o.humidity}</small>` : g}
      </div>` : g}
      ${e.available ? g : m`<p>Indisponible</p>`}
      ${e.mode ? m`<p class="sheet-state"><span>Mode confirmé</span> <b>${e.mode.label}</b></p>` : g}
      ${e.power ? m`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : g} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : g}
      ${d ? h(d) : g}
      ${t.some((l) => !l.fields) ? m`<div class=${c ? "mode-grid" : "light-actions"}>
        ${a(t.filter((l) => !l.fields))}
      </div>` : g}
      ${a(t.filter((l) => l.fields))}
      ${u.length ? m`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${u.map(h)}</details>` : g}
      ${e.available && !e.readings.length && !t.length ? m`<p>Aucune lecture ni commande affichée.</p>` : g}
    `;
  }
}
const wn = se`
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
`, pt = 6e4, fi = 30 * pt, _n = 5 * pt, xn = 5 * pt;
function nt(n) {
  if (typeof n != "string" || !n.trim()) return;
  const e = Number(n);
  return Number.isFinite(e) ? e : void 0;
}
function An(n, e, t, i) {
  let s, r = -1 / 0;
  for (const a of n) {
    if (!R(a) || typeof a.lu != "number" || !Number.isFinite(a.lu)) continue;
    const h = a.lu * 1e3;
    if (h < i - fi || h > i || h <= r) continue;
    const u = R(a.a) && a.a.unit_of_measurement === e ? nt(a.s) : void 0;
    (u === void 0 || h <= i - _n) && (r = h, s = u);
  }
  if (s === void 0) return;
  const o = t - s, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(o) + 1e-8 < c ? "steady" : o > 0 ? "up" : "down";
}
class kn {
  source;
  timer;
  redraw;
  direction;
  constructor(e) {
    this.redraw = e;
  }
  sync(e, t) {
    const i = M(e?.states, t), s = i?.attributes.unit_of_measurement;
    if (!t || !e?.callWS || e.connected === !1 || typeof s != "string" || nt(ne(i)) === void 0) {
      this.reset();
      return;
    }
    this.source?.id !== t || this.source.unit !== s ? (this.reset(), this.source = { id: t, unit: s, hass: e, history: [] }, this.refresh(this.source)) : (this.source.hass = e, this.updateDirection(this.source));
  }
  reset() {
    this.source = void 0, clearTimeout(this.timer), this.publish(void 0);
  }
  async refresh(e) {
    const t = Date.now();
    try {
      const i = await e.hass.callWS?.({
        type: "history/history_during_period",
        entity_ids: [e.id],
        start_time: new Date(t - fi).toISOString(),
        end_time: new Date(t).toISOString(),
        include_start_time_state: !1,
        minimal_response: !1
      }), s = R(i) ? M(i, e.id) : void 0;
      e.history = Array.isArray(s) ? s : [];
    } catch {
      e.history = [];
    }
    this.source === e && (this.timer = setTimeout(() => {
      this.refresh(e);
    }, xn), this.updateDirection(e));
  }
  updateDirection(e) {
    const t = M(e.hass.states, e.id), i = nt(ne(t));
    this.publish(i === void 0 ? void 0 : An(e.history, e.unit, i, Date.now()));
  }
  publish(e) {
    e !== this.direction && (this.direction = e, this.redraw());
  }
}
const Lt = 184;
class Sn extends ce {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new yn(this);
  temperatureTrend = new kn(() => this.requestUpdate());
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
    return document.createElement(Ke);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Qe, show_doors: !0, show_windows: !0 };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.compact && this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = ii(e), this.bandWidths = [], this.shortcuts = it(void 0, this.config).filter((r) => r.domain === "climate" || r.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const i = Xe(this.config) === "immersive";
    this.compact = i || !!this.config.mode || !!this.config.band, this.toggleAttribute("noctis-compact", this.compact && !i);
    const s = this.config.background;
    this.image = i ? s?.cozy ? { ...s, zones: Vi(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const d = Gt(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(d) && (this.lights = d, this.requestUpdate());
    }
    const i = e.lighting || e.climate ? it(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(i) && (this.controls = i);
    const s = M(t?.areas, e.area), r = Ze(t?.areas, e.area), o = e.name?.trim(), c = e.show_name === !1 ? void 0 : o || r || "Pièce", a = an(t, e.area), h = {
      presentation: e.presentation ?? Qe,
      title: c,
      area: e.show_area !== !1 && r !== c ? r : void 0,
      areaIcon: e.show_area_icon !== !1 ? e.area_icon?.trim() || s?.icon || "mdi:home-outline" : void 0,
      metrics: en(e).map((d) => {
        const l = e.metrics?.[d.key], p = [], f = hn(t, d, l, s, a, p), b = this.compact && !l?.content && (!l?.mode || l.mode === "auto"), $ = b ? {
          ...l,
          content: "icon",
          mode: d.key === "temperature" ? "value" : "auto"
        } : l;
        b && d.key === "humidity" && !l?.icon && !f.unavailable && (f.icon = "mdi:water-outline"), this.compact && d.key === "temperature" && (f.compactValue = f.value.replace(/\s+°/g, "°"));
        const y = d.key === "humidity", k = this.compact ? Ne(d, {
          ...f,
          icon: d.icon,
          statusIcon: void 0,
          value: d.domain === "sensor" ? y ? "100 %" : "−100,00 °C" : "Indisponible",
          compactValue: d.domain === "sensor" ? y ? "100%" : "99,9°C" : "Indisp."
        }, $, !0) : void 0;
        return {
          ids: p,
          field: d.field,
          description: `${d.label} : ${f.value}`,
          value: f.unavailable ? void 0 : f.value,
          quiet: b && (d.key === "doors" || d.key === "windows") && f.active === !1,
          history: d.domain === "sensor" ? "history" : void 0,
          variants: Ne(d, f, $, this.compact),
          sizing: k
        };
      })
    };
    if (this.compact) {
      const d = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      h.metrics.sort((l, p) => d.indexOf(l.field) - d.indexOf(p.field));
    }
    const u = JSON.stringify(h);
    u !== this.signature && (this.signature = u, this.compact || (this.measuredLayout = void 0), this.room = h);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : Lt / 50;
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
    this.syncTrend(), this.toggleAttribute("noctis-narrow", this.hasAttribute("noctis-compact") && si(this.viewportSize?.width ?? 0) && !!this.room?.metrics.some((t) => t.ids.length) && this.config?.band !== "side"), (e.has("room") || e.has("controls") || e.has("config")) && this.measureLayout(), this.focusedBandItem && !this.shadowRoot?.activeElement && (this.renderRoot.querySelector(`[data-band-focus="${CSS.escape(this.focusedBandItem)}"]`) ?? this.renderRoot.querySelector(".band .more"))?.focus({ preventScroll: !0 });
  }
  syncTrend() {
    const e = this.config, t = this.compact && e?.show_temperature_trend !== !1 && this.isConnected && !this.inEditor() ? this.room?.metrics.find((i) => i.field === "show_temperature")?.ids[0] : void 0;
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
    const c = e.map(({ variants: k }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: k.map(() => r[o++].offsetWidth + 1)
    }));
    if (this.compact) {
      const k = c.map((z) => z.widths.map((v) => Math.max(44, v + 10)));
      JSON.stringify(this.bandWidths) !== JSON.stringify(k) && (this.bandWidths = k, this.requestUpdate());
      return;
    }
    const { width: a, height: h } = this.viewportSize, u = h - 2 * q.padding, d = this.controls?.length ?? 0, l = (i ? q.titleHeight + q.gap : 0) + (e.length ? q.metricHeight + q.gap : 0), p = Math.max(1, Math.floor((u - l + 1) / 42)), f = Math.max(1, Math.floor((a - 4) / 328)), b = d && a > 0 && h > 0 ? Math.min(h, Math.max(1, Math.min(
      u,
      a < 142 ? 40 : Math.min(p, Math.ceil(d / f)) * 42 - 1
    ))) : 0, $ = h - (b ? b + q.gap : 0);
    this.equipmentHeight !== b && (this.equipmentHeight = b);
    const y = rn({ width: a, height: $ }, c, t, !!i, !!s);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(y) && (this.measuredLayout = y);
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
  shortcut(e, t, i) {
    const { id: s, domain: r, commands: o, label: c, compactIcon: a, indicator: h, compactValue: u, compactRange: d, power: l, mode: p } = e, f = o.filter((w) => w.key === "on" || w.key === "off"), b = r === "light" && f.length > 0, $ = (w) => {
      this.inEditor() || this.panel.details(s, w);
    }, { pending: y, message: k } = this.panel.feedback(s), z = b ? f.length === 1 ? f[0].label : "Marche / arrêt" : "Détails", v = b ? M(this.homeAssistant?.states, s)?.state : void 0, _ = `${z}:${v ?? ""}`, A = l === "on" ? "Allumé" : l === "off" ? "Éteint" : void 0, S = u ?? d?.join(" – "), E = [`${z} — ${i?.title ?? c}`, p?.label ?? A, S].filter(Boolean).join(" · "), D = e.available ? a ?? (r === "climate" ? "mdi:thermostat" : "mdi:lightbulb-outline") : "mdi:help-circle-outline", O = !i || !!i.icon || i.lightIcon, B = (w, C) => {
      const N = w.getBoundingClientRect();
      return C.clientX >= N.left && C.clientX < N.right && C.clientY >= N.top && C.clientY < N.bottom;
    }, H = m`<button class="shortcut" type="button" data-domain=${r} data-band-focus=${s}
      style=${F({ "--lamp": h, "--hvac": p?.color })} ?data-on=${!!h}
      data-hvac-mode=${p?.key ?? g} ?data-setpoint-slot=${t && r === "climate"}
      data-light-state=${l ?? g}
      title=${k ?? E}
      aria-label=${E} aria-busy=${String(y)} ?disabled=${this.inEditor()}
      @pointerdown=${(w) => {
      if (this.cancelHold(), this.cancelTap = !w.isPrimary || w.button !== 0, this.pressed = w.isTrusted && !this.cancelTap ? { target: w.currentTarget, action: _ } : void 0, this.cancelTap || !w.isTrusted || !b) return;
      const C = w.currentTarget;
      C.setPointerCapture(w.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), C.isConnected && B(C, w) && $(C);
      }, 500);
    }}
      @pointermove=${(w) => {
      this.hold && !B(w.currentTarget, w) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(w) => {
      B(w.currentTarget, w) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(w) => {
      this.cancelTap && w.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(w) => w.preventDefault()}
      @keydown=${(w) => {
      (w.key === "ArrowDown" || w.key === "ContextMenu") && (w.preventDefault(), $(w.currentTarget)), w.repeat && w.preventDefault();
    }}
      @click=${(w) => {
      w.stopPropagation();
      const C = this.pressed?.target === w.currentTarget && this.pressed?.action === _;
      if (this.pressed = void 0, !w.isTrusted || w.detail && (this.cancelTap || !C) || this.inEditor()) return;
      if (!b) return $(w.currentTarget);
      const N = M(this.homeAssistant?.states, s)?.state;
      N !== "on" && N !== "off" || this.panel.activate(
        w,
        s,
        N === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
       ${t && p?.key !== "off" && d ? m`<span class="band-dual" aria-hidden="true">
         ${d.map((w, C) => m`<span data-tone=${C === 0 ? "heat" : "cool"}>
           ${p?.key === "heat_cool" ? m`<ha-icon .icon=${C === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : g}
           ${w}
         </span>`)}
      </span>` : m`
         ${O ? m`<ha-icon aria-hidden="true"
           .icon=${y ? "mdi:clock-outline" : i?.icon ?? D}></ha-icon>` : g}
        ${t && r === "climate" ? m`<span>${p?.key === "off" ? "Arrêt" : u}</span>` : g}
      `}
    </button>`;
    return _e(s, r === "light" ? m`<div class="light-shortcuts" ?data-room-identity=${!!i}
       ?data-identity-icon=${O}>
       ${H}
       ${i?.contents}
      ${t ? m`<button type="button" class="brightness-shortcut" aria-haspopup="dialog" data-band-focus=${`${s}:brightness`}
        aria-label=${["Réglages de luminosité — " + c, A, u].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
         @click=${(w) => $(w.currentTarget)}>${u ?? A ?? (e.available ? "Réglages" : "Indisp.")}</button>` : g}
    </div>` : H);
  }
  renderBand(e, t, i) {
    const s = this.controls ?? [], r = this.shortcuts.map((_) => s.find((A) => A.id === _.id) ?? _), o = [...s, ...r.filter((_) => !s.includes(_))], c = r.find((_) => _.domain === "light"), a = this.inEditor(), h = [], u = [e.title, e.area].filter(Boolean).join(" · "), d = t.lighting?.readings?.power?.mode !== "hidden", l = t.lighting?.readings?.brightness?.mode !== "hidden" || d;
    u && h.push({
      key: "title",
      minimum: i.width < 225 ? 58 : e.areaIcon || c && d ? 96 : 72,
      width: c && l ? 246 : 184,
      priority: 1,
      render: (_) => {
        const A = m`<div class="identity" title=${u} style=${F({
          "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 19 : _ ? 21 : 18)}px`
        })}>
        ${e.title ? m`<h2>${e.title}</h2>` : g}
        ${e.area ? m`<div class="area">${e.area}</div>` : g}
      </div>`;
        return c ? this.shortcut(
          c,
          _ && l,
          { contents: A, icon: e.areaIcon, lightIcon: d, title: u }
        ) : m`<div class="static-identity">
          ${e.areaIcon ? m`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.areaIcon}></ha-icon>` : g}
          ${A}
        </div>`;
      }
    });
    for (const [_, A] of e.metrics.entries()) {
      const { ids: S, description: E, variants: D, field: O, history: B } = A;
      if (!this.bandWidths[_] || !S.length && !A.value) continue;
      const H = O === "show_temperature" && t.show_temperature_trend !== !1 && i.width >= 225, w = this.bandWidths[_].map((Se) => Se + (H ? 14 : 0)), C = H ? this.temperatureTrend.direction : void 0, N = C === "up" ? "arrow-up" : C === "down" ? "arrow-down" : "arrow-right", mt = C === "up" ? "en hausse" : C === "down" ? "en baisse" : "stable";
      h.push({
        key: O,
        minimum: Math.min(...w),
        width: w[0],
        alternatives: w,
        priority: O === "show_temperature" ? 2 : O === "show_humidity" ? 4 : O === "show_presence" ? 6 : 5,
        render: () => {
          const Se = D[w.findIndex((je) => je <= b.widths.get(O))];
          return m`
         <button type="button" data-metric=${O} data-band-focus=${O} class="metric" ?data-quiet=${A.quiet}
           title=${C ? `${E} · Tendance ${mt}` : E}
          data-variant=${Se.kind}
           aria-label=${C ? `${E} · Tendance ${mt}` : E} ?disabled=${a || !S.length}
           @click=${(je) => S.length === 1 ? this.moreInfo(S[0], B) : this.panel.details("room", je.currentTarget)}>
           <span class="metric-body" aria-hidden="true">${$e(Se)}</span>
           ${H ? m`<span class="trend" data-trend=${C ?? g} aria-hidden="true">
             ${C ? m`<ha-icon .icon=${`mdi:${N}`}></ha-icon>` : g}
           </span>` : g}
        </button>`;
        }
      });
    }
    for (const _ of r) {
      if (_ === c && u) continue;
      const A = _.domain === "light" ? l : t.climate?.show_target_temperature !== !1 && t.climate?.readings?.target_temperature?.mode !== "hidden" || t.climate?.show_mode !== !1 && t.climate?.readings?.mode?.mode !== "hidden";
      h.push({
        key: _.domain,
        minimum: 44,
        width: A ? 106 : 44,
        priority: _ === c ? 1 : 3,
        render: (S) => this.shortcut(_, S && A)
      });
    }
    if (!h.length && !o.length)
      return this.image ? m`<div class="art">${qt(this.image, this.lights)}</div>` : g;
    const p = c && !a ? this.panel.feedback(c.id).message : void 0, f = p && !/^(État confirmé|En attente|État déjà)/.test(p);
    h.push({ key: "more", minimum: 44, width: 44, priority: 0, render: () => m`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
        title=${p ?? "Détails"} ?disabled=${a} ?data-error=${f}
         @click=${(_) => this.panel.details(o[0]?.id ?? "room", _.currentTarget)}>${f ? "!" : "…"}</button>` });
    const b = sn(i, t.band, h, !!this.image), { side: $, overlay: y, padding: k, size: z } = b, v = m`<div class="room-summary">
      ${u ? m`<strong>${u}</strong>` : g}
       ${e.metrics.map(({ description: _, ids: A, history: S }) => m`
        ${A.length === 1 ? g : m`<span>${_}</span>`}
        ${A.map((E) => _e(E, m`
           <button type="button" ?disabled=${a} @click=${() => this.moreInfo(E, S)}>
            ${A.length === 1 ? _ : E}
          </button>`))}`)}
    </div>`;
    return m`
      ${this.image ? m`<div class="art" style=${F({
      bottom: !$ && !y ? `${z}px` : void 0,
      right: $ ? `${z}px` : void 0
    })}>${qt(this.image, this.lights)}</div>` : g}
       <div class="band" ?data-side=${$} ?data-overlay=${y} ?data-immersive=${!!this.image}
        style=${F({
      width: $ ? `${z}px` : void 0,
      height: $ ? void 0 : `${z}px`,
      padding: `${k}px`
    })}>
        ${b.rows.map((_) => m`<div class="band-row">${ae(_, (A) => A, (A) => {
      const S = h.find((D) => D.key === A), E = b.widths.get(A);
      return m`<div class="cell" style=${F({ width: `${E}px`, flexGrow: A === "title" ? "1" : "0" })}>
            ${S.render(E === S.width)}
          </div>`;
    })}</div>`)}
        <span class="sr-only" role="status">${p}</span>
      </div>
      ${this.panel.render(
      o,
      a,
      this.homeAssistant,
      i.width,
      i.height,
      e.title,
      (_, A, S, E) => {
        this.panel.activate(
          _,
          A,
          S,
          this.config,
          () => this.homeAssistant,
          this.inEditor(),
          E
        );
      },
      v,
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
    return tn("Noctis Room Card", m`
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : g}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${e?.metrics.map(({ variants: s, sizing: r }) => (r ?? s).map((o) => m`
            <div class="metric-body">${$e(o, !0)}</div>
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? m`
        <div class="content" style=${F({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": i ? `${i + q.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - i - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? m`<h2 title=${e.title ?? ""}>${e.title}</h2>` : g}
          ${t.showArea ? m`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : g}
          ${t.visible.length ? m`
            <ul class="metrics" role="list" style=${F({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: r }) => {
      const o = e.metrics[s], c = o.variants[r];
      return m`
                  <li class="metric" data-metric=${o.field} data-variant=${c.kind}
                      title=${o.description}>
                    <div class="metric-body" aria-hidden="true">${$e(c)}</div>
                    <span class="sr-only">${o.description}</span>
                  </li>`;
    })}
            </ul>
          ` : g}
        </div>
      ` : g}
      ${!this.compact && i && this.controls ? m`
        <div class="equipment-slot" style=${F({ "--equipment-height": `${i}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * q.padding,
      i,
      e?.title,
      (s, r, o, c) => {
        this.panel.activate(s, r, o, this.config, () => this.homeAssistant, this.inEditor(), c);
      },
      void 0,
      this.ambient()
    )}
        </div>
      ` : g}
    `);
  }
  static styles = [ni, nn, Ki, wn, se`
    :host {
      --noctis-intrinsic-height: ${Z(Lt)}px;
    }
    :host([noctis-compact]) { --noctis-intrinsic-height:64px }
    :host([noctis-narrow]) { --noctis-intrinsic-height:104px }

    .content {
      position: relative;
      display: grid;
      align-content: center;
      gap: ${Z(q.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${Z(q.padding)}px;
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
      inset-inline: min(${Z(q.padding)}px, 10cqw);
      inset-block-end: min(${Z(q.padding)}px, 10cqh);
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
      line-height: ${Z(q.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${Z(q.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${Z(q.gap)}px;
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
      block-size: ${Z(q.metricHeight)}px;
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
  `, on];
}
function me(n) {
  return Object.entries(n).map(([e, t]) => m`<option value=${e}>${t}</option>`);
}
function I(n) {
  return n.currentTarget.value;
}
class Cn extends ce {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  setConfig(e) {
    this.config = ii(e);
  }
  connectedCallback() {
    super.connectedCallback(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  updated() {
    for (const e of this.renderRoot.querySelectorAll("select[data-value]"))
      e.value = e.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, gi(this, e);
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
        (o) => typeof o == "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(o) && ke(e, o)
      ).slice(0, i ? r.length : 1));
    }, () => this.fallbackMetricEntities(e, t, i));
  }
  fallbackMetricEntities(e, t, i) {
    const s = cn(this.hass, e), r = (c) => s.find((a) => a.id === c)?.label ?? `${c} (absente)`, o = s.filter(({ id: c }) => !i || !t.includes(c));
    return m`
      ${i && t.length ? m`
        <ul class="selected">
          ${t.map((c) => m`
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
      ` : g}
      <label class="control">
        <span>${i ? "Ajouter une entité" : "Entité"}</span>
        <select class="entity-select" data-value=${i ? "" : t[0] ?? ""} @change=${(c) => {
      const a = I(c);
      (!i || a) && this.changeMetric(e.key, "entities", i ? [...t, a] : a ? [a] : []);
    }}>
          <option value="" ?disabled=${i}>${i ? "Choisir une entité" : "Aucune entité"}</option>
          ${!i && t[0] && !s.some(({ id: c }) => c === t[0]) ? m`<option value=${t[0]}>${r(t[0])}</option>` : g}
          ${o.map(({ id: c, label: a }) => m`<option value=${c}>${a}</option>`)}
        </select>
      </label>
    `;
  }
  renderMetric(e, t) {
    const { key: i, label: s, field: r } = t, o = e.metrics?.[i], c = o?.mode ?? "auto", a = o?.entities !== void 0, h = et(e, t), u = t.domain === "sensor", d = { ...Yt, icon: u ? "Icône et valeur" : "Icône d’état seule" }, l = { ...Te, icon: u ? "Icône et valeur" : "Icône d’état seule" };
    return m`
      <details>
      <summary>${s}</summary>
      <fieldset>
        <legend class="sr-only">${s}</legend>
        <label><input type="checkbox" .checked=${P(h)}
          @change=${(p) => this.changeConfig({
      ...e,
      [r]: p.currentTarget.checked
    })}> Afficher ${s.toLocaleLowerCase("fr")}</label>
        ${h ? m`
          <label class="control">
            <span>Mode de rendu</span>
            <select data-value=${c} @change=${(p) => this.changeMetric(i, "mode", I(p))}>
              ${me(l)}
            </select>
          </label>
          ${c !== "hidden" ? m`
            ${this.sourceSelection(a, (p) => this.changeMetric(i, "entities", p ? [] : void 0))}
             ${a ? this.renderEntitySelection(t, o.entities ?? []) : g}
             ${(i === "doors" || i === "windows") && c !== "value" ? m`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${o?.opening_icon ?? ""} @change=${(p) => {
      this.changeMetric(i, "opening_icon", I(p) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(dt).map(([p, f]) => m`<option value=${p}>${f.label}</option>`)}
                 </select>
               </label>` : g}
            ${c !== "value" && c !== "icon" ? m`
              <label class="control">
                <span>Libellé et pictogramme</span>
                <select data-value=${o?.content ?? "text"}
                  @change=${(p) => this.changeMetric(i, "content", I(p))}>
                  ${me(d)}
                </select>
              </label>
            ` : g}
             ${!o?.opening_icon && c !== "value" && (c === "icon" || o?.content && o.content !== "text") ? this.selector(
      "Icône personnalisée",
      { icon: {} },
      o?.icon,
      (p) => this.changeMetric(i, "icon", typeof p == "string" && p.trim() || void 0),
      () => m`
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
            ${ht(t) ? this.precisionSelection(o?.precision) : g}
          ` : g}
        ` : g}
      </fieldset>
      </details>
    `;
  }
  precisionSelection(e) {
    return m`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(I(t)));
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
            @change=${(i) => t(I(i) === "manual")}>
          <option value="auto">Automatique (zone)</option>
          <option value="manual">Sélection manuelle</option>
        </select>
      </label>
    `;
  }
  checkbox(e, t, i) {
    return m`
      <label><input type="checkbox" .checked=${P(t)}
          @change=${(s) => i(s.currentTarget.checked)}> ${e}</label>
    `;
  }
  controlEntity(e, t, i, s) {
    const r = Array.isArray(i);
    return this.selector(e, { entity: { filter: [{ domain: t }], multiple: r } }, i, s, () => {
      const o = this.hass?.states, c = /* @__PURE__ */ new Set([
        ...Array.isArray(i) ? i : i ? [i] : [],
        ...Object.keys(o ?? {}).filter((a) => G(t, a))
      ]);
      return m`
        <label class="control">${e}
          <select ?multiple=${r} data-value=${r ? g : i ?? ""} @change=${(a) => {
        const h = a.currentTarget;
        s(r ? Array.from(h.selectedOptions, (u) => u.value) : h.value);
      }}>
            ${r ? g : m`<option value="">Aucune entité</option>`}
            ${Array.from(c, (a) => m`
              <option value=${a} .selected=${P(r && i.includes(a))}>
                ${M(o, a)?.attributes.friendly_name ?? a}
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
      mode: I(o)
    })}>
              ${me({ ...Te, icon: t ? "Icône et valeur" : Te.icon })}
            </select>
          </label>
          ${r !== "hidden" && r !== "value" ? this.selector(
      "Icône personnalisée",
      { icon: {} },
      i?.icon,
      (o) => s({ ...i, icon: typeof o == "string" && o.trim() || void 0 }),
      () => m`
              <label class="control">Icône personnalisée
                <input .value=${P(i?.icon ?? "")}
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
    const t = e.lighting ?? {}, i = !!e.lighting && t.enabled !== !1, s = (a) => this.changeConfig({ ...e, lighting: a }), r = t.entities !== void 0, o = i ? hi(this.hass, e.area, t).map(({ id: a }) => ui(M(this.hass?.states, a))) : [], c = (a) => a === "show_power" || !o.length || o.some((h) => h?.[a] !== !1);
    return m`
      <details>
        <summary>Éclairages</summary>
        <fieldset>
          ${this.checkbox("Activer les éclairages", i, (a) => s({ ...t, enabled: a }))}
          ${i ? m`
            ${this.controlEntity("Éclairage global (facultatif)", "light", t.global_entity, (a) => {
      const h = { ...t };
      G("light", a) ? h.global_entity = a : delete h.global_entity, s(h);
    })}
            ${this.sourceSelection(r, (a) => {
      const h = { ...t };
      a ? h.entities = [] : delete h.entities, s(h);
    })}
            ${r ? this.controlEntity("Éclairages individuels", "light", t.entities ?? [], (a) => {
      s({ ...t, entities: (Array.isArray(a) ? a : []).filter((h) => G("light", h)) });
    }) : g}
            ${Object.entries(Xt).map(([a, h]) => {
      const u = a;
      return c(u) ? this.checkbox(
        h,
        t[u] !== !1,
        (d) => s({ ...t, [u]: d })
      ) : g;
    })}
            ${Object.entries(W).map(([a, { label: h, numeric: u }]) => {
      const d = a;
      return c(`show_${d}`) ? this.renderEquipmentReading(
        `Affichage : ${h}`,
        u,
        t.readings?.[d],
        (l) => s({ ...t, readings: { ...t.readings, [d]: l } })
      ) : g;
    })}
          ` : g}
        </fieldset>
      </details>
    `;
  }
  renderClimate(e) {
    const t = e.climate ?? {}, i = !!e.climate && t.enabled !== !1, s = (l) => this.changeConfig({ ...e, climate: l }), r = M(this.hass?.states, t.entity), { modes: o, single: c, range: a, on: h, off: u } = pi(r), d = c !== !1 || a !== !1;
    return m`
      <details>
        <summary>Chauffage / climatisation</summary>
        <fieldset>
          ${this.checkbox("Activer le chauffage / la climatisation", i, (l) => s({ ...t, enabled: l }))}
          ${i ? this.controlEntity("Entité de chauffage / climatisation", "climate", t.entity, (l) => {
      const p = { ...t };
      G("climate", l) ? p.entity = l : delete p.entity, s(p);
    }) : g}
          ${i && t.entity ? m`
            ${Object.entries(Qt).map(([l, p]) => {
      const f = l;
      return (f === "show_target_temperature" || f === "show_setpoint") && !d || f === "show_turn_on" && h === !1 || f === "show_turn_off" && u === !1 && o && !o.includes("off") ? g : this.checkbox(p, t[f] !== !1, (b) => s({ ...t, [f]: b }));
    })}
            ${Object.entries(de).filter(([l]) => !o || o.includes(l)).map(([l, p]) => this.checkbox(
      `Bouton : ${p}`,
      t.modes?.[l] !== !1,
      (f) => s({ ...t, modes: { ...t.modes, [l]: f } })
    ))}
            ${Object.entries(J).map(([l, { label: p, numeric: f }]) => {
      const b = l;
      return t[`show_${b}`] === !1 || b === "target_temperature" && !d ? g : this.renderEquipmentReading(
        `Affichage : ${p}`,
        f,
        t.readings?.[b],
        ($) => s({ ...t, readings: { ...t.readings, [b]: $ } })
      );
    })}
            ${(!et(e, Ae[0]) || e.metrics?.temperature?.mode === "hidden") && (t.show_current_temperature !== !1 && t.readings?.current_temperature?.mode !== "hidden" || d && t.show_target_temperature !== !1 && t.readings?.target_temperature?.mode !== "hidden") ? this.precisionSelection(e.metrics?.temperature?.precision) : g}
          ` : g}
        </fieldset>
      </details>
    `;
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const i = e.zones ?? [], s = Math.min(this.zoneIndex, i.length - 1), r = i[s], o = e.scene ? Ye(e.scene) : e.url, c = (u) => t({
      ...e,
      zones: i.map((d, l) => l === s ? { ...d, ...u } : d)
    }), a = Object.keys(this.hass?.states ?? {}).filter((u) => /^(light|binary_sensor)\.[a-z0-9_]+$/.test(u)), h = (u, d, l) => this.selector(u, { entity: { filter: [{ domain: ["light", "binary_sensor"] }] } }, d, (p) => {
      typeof p == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(p) && l(p);
    }, () => m`<label>${u}<select data-value=${d ?? ""} @change=${(p) => {
      const f = I(p);
      f && l(f);
    }}><option value="">Choisir…</option>
        ${Array.from(new Set(d ? [d, ...a] : a), (p) => m`<option value=${p}>${p}</option>`)}
      </select></label>`);
    return m`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${i.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${i.length < 16 ? _e(i.length, h("Nouvelle source", void 0, (u) => {
      this.zoneIndex = i.length, t({ ...e, zones: [...i, { entity: u, x: 50, y: 50, extent: 70, dynamic: u.startsWith("light.") }] });
    })) : g}
        ${r ? m`
          <label>Zone active<select data-value=${s} @change=${(u) => {
      this.zoneIndex = Number(I(u)), this.requestUpdate();
    }}>${i.map((u, d) => m`<option value=${d}>${d + 1} · ${u.entity}</option>`)}</select></label>
          ${h("Entité de la zone", r.entity, (u) => c({ entity: u }))}
          ${this.renderRoot.querySelector(".zones")?.open ? m`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(u) => {
      if (!u.detail) return;
      const d = u.currentTarget.getBoundingClientRect(), l = (p) => Math.min(100, Math.max(0, Math.round(p * 1e3) / 10));
      c({ x: l((u.clientX - d.left) / d.width), y: l((u.clientY - d.top) / d.height) });
    }}>
              <img alt="" src=${o ?? ""} referrerpolicy="no-referrer">
              ${i.map((u, d) => m`<b ?data-current=${d === s}
                style=${`left:${u.x}%;top:${u.y}%`}>${d + 1}</b>`)}
            </button>` : g}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([u, d]) => m`<label>${d} · ${r[u] ?? 100} %
              <input type="range" min=${u === "extent" ? 1 : 0} max=${u === "extent" ? 200 : 100} step=".1"
                .value=${String(r[u] ?? 100)}
                @input=${(l) => c({ [u]: l.target.valueAsNumber })}>
            </label>`)}
          ${r.layer ? g : m`
            ${r.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!r.dynamic,
      (u) => c({ dynamic: u })
    ) : g}
            <label>Teinte fixe ou de repli <input type="color" .value=${r.color ?? "#ffad56"}
              @change=${(u) => c({ color: I(u) })}></label>`}
          ${["mask", "layer"].map((u) => m`<label>${u === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${P(r[u] ?? "")}
              @change=${(d) => {
      const l = d.target;
      l.setCustomValidity(!l.value || Ie(l.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), l.reportValidity() && c({ mask: void 0, layer: void 0, [u]: l.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: i.filter((u, d) => d !== s) })}>
            Supprimer cette zone</button>` : g}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, i = (o, c = !1) => {
      const a = { ...e };
      c && (a.mode = o ? "immersive" : "standard");
      const h = { ...t };
      delete h.url, delete h.scene, delete h.cozy, c && t.cozy !== o?.cozy && delete h.sources, o || h.zones?.length ? a.background = { ...h, ...o } : delete a.background, this.changeConfig(a);
    }, s = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, r = t.cozy;
    return m`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !r)}
            @click=${() => i(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(ge).map((o) => m`
            <button type="button" aria-pressed=${String(r === o)}
              @click=${() => i({ cozy: o }, !0)}>
              <img alt="" loading="lazy" src=${Oe(o)}>Cozy · ${o === "salon-rustique" ? "Salon rustique" : be[o][0]}
            </button>`) : g}
        </div>
        ${r ? m`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${ge[r].map((o, c) => {
      const a = t.sources?.[c] || void 0, h = Zt(r, c), u = (l) => typeof l == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(l) && l.startsWith(`${h}.`), d = (l) => {
        const p = ge[r].map((f, b) => t.sources?.[b] ?? "");
        p[c] = u(l) ? l : "", i({ ...t, sources: p });
      };
      return _e(`${r}-${c}`, this.selector(
        o,
        { entity: { filter: [{ domain: h }] } },
        a,
        d,
        () => m`<label>${o}<select data-value=${a ?? ""} @change=${(l) => d(I(l))}>
                <option value="">Aucune</option>
                ${Object.keys(this.hass?.states ?? {}).filter(u).map((l) => m`<option value=${l}>${l}</option>`)}</select></label>`
      ));
    })}` : g}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(be).map((o) => m`
              <button type="button" aria-pressed=${String(t.scene === o)}
                @click=${() => i({ scene: o }, !0)}>
                <img alt="" loading="lazy" src=${Ye(o)}
                  @error=${(c) => {
      c.target.hidden = !0;
    }}>${be[o][0]}
              </button>`) : g}
        </div></details>
        ${t.scene === "cozy" ? m`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : g}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${P(t.url ?? "")}
            @input=${(o) => {
      const c = o.target;
      c.setCustomValidity(!c.value || Jt(c.value) ? "" : "Chemin local ou URL HTTPS attendu.");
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
              @input=${(h) => i({ ...t, [o]: h.target.valueAsNumber })}>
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
      const a = Ze(t, c);
      return a ? [{ id: c, name: a }] : [];
    }).sort((c, a) => c.name.localeCompare(a.name)), s = e.area && !Ze(t, e.area), { manual: r, ...o } = ei;
    return m`
      <div class="fields">
        <details open>
        <summary>Pièce et disposition</summary>
        <fieldset>
        <label>Mode de la carte
          <select data-value=${Xe(e)} @change=${(c) => {
      const a = I(c), h = e.background;
      this.changeConfig(a === "immersive" && !h?.cozy && !h?.url && !h?.scene ? { ...e, mode: a, background: { ...h, cozy: "salon" } } : { ...e, mode: a });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(c) => this.changeConfig({
      ...e,
      band: I(c)
    })}>${me(ti)}</select>
        </label>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (c) => this.changeText("area", typeof c == "string" ? c : ""),
      () => m`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(c) => this.changeText("area", I(c))}>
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
      ["show_area_icon", "Afficher l’icône de la zone"],
      ["show_temperature_trend", "Afficher la tendance thermique"]
    ].map(([c, a]) => this.checkbox(
      a,
      e[c] !== !1,
      (h) => this.changeConfig({ ...e, [c]: h })
    ))}
        ${e.show_area_icon !== !1 ? this.selector(
      "Icône de la zone",
      { icon: {} },
      e.area_icon,
      (c) => this.changeText("area_icon", typeof c == "string" ? c.trim() : ""),
      () => m`<label class="control">Icône de la zone
            <input .value=${P(e.area_icon ?? "")}
              placeholder=${M(t, e.area)?.icon || "Icône Home Assistant"}
              @change=${(c) => this.changeText("area_icon", I(c).trim())}>
          </label>`
    ) : g}
        ${e.show_name !== !1 ? m`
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

        ${!e.mode && !e.band && Xe(e) === "standard" ? m`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? Qe}
          aria-describedby="presentation-help" @change=${(c) => this.changeConfig({
      ...e,
      presentation: I(c)
    })}>
          ${me(o)}
          ${e.presentation === "manual" ? m`<option value="manual">${r}</option>` : g}
        </select>` : g}
        <small id="presentation-help">
          Lovelace définit les dimensions. Le rendu s’adapte à la place disponible.
        </small>
        </fieldset>
        </details>
        ${Ae.map((c) => this.renderMetric(e, c))}
        ${this.renderLighting(e)}
        ${this.renderClimate(e)}
        ${this.gallery(e)}
      </div>
    `;
  }
  static styles = [ni, se`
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
customElements.get(Ke) || customElements.define(Ke, Cn);
customElements.get(xe) || customElements.define(xe, Sn);
const Ht = window.customCards ??= [];
Ht.some(({ type: n }) => n === xe) || Ht.push({
  type: xe,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
