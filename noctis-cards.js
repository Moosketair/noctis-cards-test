/*!
BSD 3-Clause License

Copyright (c) 2017 Google LLC. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/
function ve(s) {
  return s !== null && typeof s == "object" && !Array.isArray(s);
}
function V(s, e) {
  if (!e || !s || !Object.hasOwn(s, e))
    return;
  const t = s[e]?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function He(s, e) {
  s.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const O = "noctis-room-card", ne = `custom:${O}`, Z = "noctis-room-card-editor", L = [
  { field: "show_temperature", label: "Température" },
  { field: "show_humidity", label: "Humidité" },
  { field: "show_presence", label: "Présence" }
], Y = "auto";
function Ue(s) {
  return s === "auto" || s === "manual";
}
function _e(s) {
  if (!ve(s) || s.type !== ne)
    throw new Error(`Type de carte attendu : ${ne}.`);
  for (const t of ["name", "area"])
    if (s[t] != null && typeof s[t] != "string")
      throw new Error(`Le champ ${t} doit être un texte.`);
  if (s.presentation !== void 0 && !Ue(s.presentation))
    throw new Error("La présentation doit être auto ou manual.");
  for (const { field: t } of L)
    if (s[t] !== void 0 && typeof s[t] != "boolean")
      throw new Error(`Le champ ${t} doit être un booléen.`);
  const e = { ...s };
  return s.name == null && delete e.name, s.area == null && delete e.area, e;
}
function ze(s) {
  return L.filter(({ field: e }) => s[e] !== !1);
}
const N = globalThis, G = N.ShadowRoot && (N.ShadyCSS === void 0 || N.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, J = /* @__PURE__ */ Symbol(), re = /* @__PURE__ */ new WeakMap();
let be = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== J) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (G && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = re.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && re.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const v = (s) => new be(typeof s == "string" ? s : s + "", void 0, J), B = (s, ...e) => {
  const t = s.length === 1 ? s[0] : e.reduce((i, n, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + s[r + 1], s[0]);
  return new be(t, s, J);
}, Me = (s, e) => {
  if (G) s.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), n = N.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = t.cssText, s.appendChild(i);
  }
}, oe = G ? (s) => s : (s) => s instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return v(t);
})(s) : s;
const { is: ke, defineProperty: Ne, getOwnPropertyDescriptor: Le, getOwnPropertyNames: De, getOwnPropertySymbols: Be, getPrototypeOf: Ie } = Object, I = globalThis, ae = I.trustedTypes, je = ae ? ae.emptyScript : "", We = I.reactiveElementPolyfillSupport, R = (s, e) => s, F = { toAttribute(s, e) {
  switch (e) {
    case Boolean:
      s = s ? je : null;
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
} }, ye = (s, e) => !ke(s, e), le = { attribute: !0, type: String, converter: F, reflect: !1, useDefault: !1, hasChanged: ye };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), I.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let x = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = le) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), n = this.getPropertyDescriptor(e, i, t);
      n !== void 0 && Ne(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: n, set: r } = Le(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: n, set(o) {
      const l = n?.call(this);
      r?.call(this, o), this.requestUpdate(e, l, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? le;
  }
  static _$Ei() {
    if (this.hasOwnProperty(R("elementProperties"))) return;
    const e = Ie(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(R("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(R("properties"))) {
      const t = this.properties, i = [...De(t), ...Be(t)];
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
      for (const n of i) t.unshift(oe(n));
    } else e !== void 0 && t.push(oe(e));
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
    return Me(e, this.constructor.elementStyles), e;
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
      const r = (i.converter?.toAttribute !== void 0 ? i.converter : F).toAttribute(t, i.type);
      this._$Em = e, r == null ? this.removeAttribute(n) : this.setAttribute(n, r), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const r = i.getPropertyOptions(n), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : F;
      this._$Em = n;
      const l = o.fromAttribute(t, r.type);
      this[n] = l ?? this._$Ej?.get(n) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, n = !1, r) {
    if (e !== void 0) {
      const o = this.constructor;
      if (n === !1 && (r = this[e]), i ??= o.getPropertyOptions(e), !((i.hasChanged ?? ye)(r, t) || i.useDefault && i.reflect && r === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, i)))) return;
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
        const { wrapped: o } = r, l = this[n];
        o !== !0 || this._$AL.has(n) || l === void 0 || this.C(n, void 0, r, l);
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
x.elementStyles = [], x.shadowRootOptions = { mode: "open" }, x[R("elementProperties")] = /* @__PURE__ */ new Map(), x[R("finalized")] = /* @__PURE__ */ new Map(), We?.({ ReactiveElement: x }), (I.reactiveElementVersions ??= []).push("2.1.2");
const K = globalThis, ce = (s) => s, D = K.trustedTypes, he = D ? D.createPolicy("lit-html", { createHTML: (s) => s }) : void 0, Ae = "$lit$", b = `lit$${Math.random().toFixed(9).slice(2)}$`, Ee = "?" + b, qe = `<${Ee}>`, w = document, H = () => w.createComment(""), U = (s) => s === null || typeof s != "object" && typeof s != "function", Q = Array.isArray, Ve = (s) => Q(s) || typeof s?.[Symbol.iterator] == "function", W = `[ 	
\f\r]`, P = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, de = /-->/g, ue = />/g, y = RegExp(`>|${W}(?:([^\\s"'>=/]+)(${W}*=${W}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), pe = /'/g, fe = /"/g, we = /^(?:script|style|textarea|title)$/i, Ze = (s) => (e, ...t) => ({ _$litType$: s, strings: e, values: t }), m = Ze(1), $ = /* @__PURE__ */ Symbol.for("lit-noChange"), h = /* @__PURE__ */ Symbol.for("lit-nothing"), me = /* @__PURE__ */ new WeakMap(), E = w.createTreeWalker(w, 129);
function xe(s, e) {
  if (!Q(s) || !s.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return he !== void 0 ? he.createHTML(e) : e;
}
const Ye = (s, e) => {
  const t = s.length - 1, i = [];
  let n, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = P;
  for (let l = 0; l < t; l++) {
    const a = s[l];
    let d, u, c = -1, p = 0;
    for (; p < a.length && (o.lastIndex = p, u = o.exec(a), u !== null); ) p = o.lastIndex, o === P ? u[1] === "!--" ? o = de : u[1] !== void 0 ? o = ue : u[2] !== void 0 ? (we.test(u[2]) && (n = RegExp("</" + u[2], "g")), o = y) : u[3] !== void 0 && (o = y) : o === y ? u[0] === ">" ? (o = n ?? P, c = -1) : u[1] === void 0 ? c = -2 : (c = o.lastIndex - u[2].length, d = u[1], o = u[3] === void 0 ? y : u[3] === '"' ? fe : pe) : o === fe || o === pe ? o = y : o === de || o === ue ? o = P : (o = y, n = void 0);
    const f = o === y && s[l + 1].startsWith("/>") ? " " : "";
    r += o === P ? a + qe : c >= 0 ? (i.push(d), a.slice(0, c) + Ae + a.slice(c) + b + f) : a + b + (c === -2 ? l : f);
  }
  return [xe(s, r + (s[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class z {
  constructor({ strings: e, _$litType$: t }, i) {
    let n;
    this.parts = [];
    let r = 0, o = 0;
    const l = e.length - 1, a = this.parts, [d, u] = Ye(e, t);
    if (this.el = z.createElement(d, i), E.currentNode = this.el.content, t === 2 || t === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (n = E.nextNode()) !== null && a.length < l; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const c of n.getAttributeNames()) if (c.endsWith(Ae)) {
          const p = u[o++], f = n.getAttribute(c).split(b), g = /([.?@])?(.*)/.exec(p);
          a.push({ type: 1, index: r, name: g[2], strings: f, ctor: g[1] === "." ? Ge : g[1] === "?" ? Je : g[1] === "@" ? Ke : j }), n.removeAttribute(c);
        } else c.startsWith(b) && (a.push({ type: 6, index: r }), n.removeAttribute(c));
        if (we.test(n.tagName)) {
          const c = n.textContent.split(b), p = c.length - 1;
          if (p > 0) {
            n.textContent = D ? D.emptyScript : "";
            for (let f = 0; f < p; f++) n.append(c[f], H()), E.nextNode(), a.push({ type: 2, index: ++r });
            n.append(c[p], H());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Ee) a.push({ type: 2, index: r });
      else {
        let c = -1;
        for (; (c = n.data.indexOf(b, c + 1)) !== -1; ) a.push({ type: 7, index: r }), c += b.length - 1;
      }
      r++;
    }
  }
  static createElement(e, t) {
    const i = w.createElement("template");
    return i.innerHTML = e, i;
  }
}
function C(s, e, t = s, i) {
  if (e === $) return e;
  let n = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const r = U(e) ? void 0 : e._$litDirective$;
  return n?.constructor !== r && (n?._$AO?.(!1), r === void 0 ? n = void 0 : (n = new r(s), n._$AT(s, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = n : t._$Cl = n), n !== void 0 && (e = C(s, n._$AS(s, e.values), n, i)), e;
}
class Fe {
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
    const { el: { content: t }, parts: i } = this._$AD, n = (e?.creationScope ?? w).importNode(t, !0);
    E.currentNode = n;
    let r = E.nextNode(), o = 0, l = 0, a = i[0];
    for (; a !== void 0; ) {
      if (o === a.index) {
        let d;
        a.type === 2 ? d = new M(r, r.nextSibling, this, e) : a.type === 1 ? d = new a.ctor(r, a.name, a.strings, this, e) : a.type === 6 && (d = new Qe(r, this, e)), this._$AV.push(d), a = i[++l];
      }
      o !== a?.index && (r = E.nextNode(), o++);
    }
    return E.currentNode = w, n;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class M {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, i, n) {
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = n, this._$Cv = n?.isConnected ?? !0;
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
    e = C(this, e, t), U(e) ? e === h || e == null || e === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : e !== this._$AH && e !== $ && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ve(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== h && U(this._$AH) ? this._$AA.nextSibling.data = e : this.T(w.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, n = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = z.createElement(xe(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === n) this._$AH.p(t);
    else {
      const r = new Fe(n, this), o = r.u(this.options);
      r.p(t), this.T(o), this._$AH = r;
    }
  }
  _$AC(e) {
    let t = me.get(e.strings);
    return t === void 0 && me.set(e.strings, t = new z(e)), t;
  }
  k(e) {
    Q(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, n = 0;
    for (const r of e) n === t.length ? t.push(i = new M(this.O(H()), this.O(H()), this, this.options)) : i = t[n], i._$AI(r), n++;
    n < t.length && (this._$AR(i && i._$AB.nextSibling, n), t.length = n);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const i = ce(e).nextSibling;
      ce(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class j {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, n, r) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = e, this.name = t, this._$AM = n, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = h;
  }
  _$AI(e, t = this, i, n) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) e = C(this, e, t, 0), o = !U(e) || e !== this._$AH && e !== $, o && (this._$AH = e);
    else {
      const l = e;
      let a, d;
      for (e = r[0], a = 0; a < r.length - 1; a++) d = C(this, l[i + a], t, a), d === $ && (d = this._$AH[a]), o ||= !U(d) || d !== this._$AH[a], d === h ? e = h : e !== h && (e += (d ?? "") + r[a + 1]), this._$AH[a] = d;
    }
    o && !n && this.j(e);
  }
  j(e) {
    e === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ge extends j {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === h ? void 0 : e;
  }
}
class Je extends j {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== h);
  }
}
class Ke extends j {
  constructor(e, t, i, n, r) {
    super(e, t, i, n, r), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = C(this, e, t, 0) ?? h) === $) return;
    const i = this._$AH, n = e === h && i !== h || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, r = e !== h && (i === h || n);
    n && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Qe {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    C(this, e);
  }
}
const Xe = K.litHtmlPolyfillSupport;
Xe?.(z, M), (K.litHtmlVersions ??= []).push("3.3.3");
const et = (s, e, t) => {
  const i = t?.renderBefore ?? e;
  let n = i._$litPart$;
  if (n === void 0) {
    const r = t?.renderBefore ?? null;
    i._$litPart$ = n = new M(e.insertBefore(H(), r), r, void 0, t ?? {});
  }
  return n._$AI(s), n;
};
const X = globalThis;
let S = class extends x {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = et(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return $;
  }
};
S._$litElement$ = !0, S.finalized = !0, X.litElementHydrateSupport?.({ LitElement: S });
const tt = X.litElementPolyfillSupport;
tt?.({ LitElement: S });
(X.litElementVersions ??= []).push("4.2.2");
const A = { ATTRIBUTE: 1, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Se = (s) => (...e) => ({ _$litDirective$: s, values: e });
let Ce = class {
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
const Te = "important", it = " !" + Te, st = Se(class extends Ce {
  constructor(s) {
    if (super(s), s.type !== A.ATTRIBUTE || s.name !== "style" || s.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const r = typeof n == "string" && n.endsWith(it);
        i.includes("-") || r ? t.setProperty(i, r ? n.slice(0, -11) : n, r ? Te : "") : t[i] = n;
      }
    }
    return $;
  }
});
function nt(s, e) {
  return m`
    <ha-card>
      <div class="viewport" role="group" aria-label=${s}>${e}</div>
    </ha-card>
  `;
}
const rt = B`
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
`;
function ot(s) {
  if (!ve(s) || typeof s.state != "string")
    return;
  const e = s.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Pe = B`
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
`, at = {
  show_temperature: { state: "21,5 °C" },
  show_humidity: { state: "46 %" },
  show_presence: { state: "unavailable" }
}, _ = {
  padding: 4,
  gap: 3,
  demoHeight: 16,
  titleHeight: 19,
  areaHeight: 16,
  metricHeight: 24,
  metricWidth: 104
};
function lt({ width: s, height: e }, t, i, n) {
  const { padding: r, gap: o, demoHeight: l, titleHeight: a, areaHeight: d, metricHeight: u, metricWidth: c } = _, p = s - 2 * r, f = e - 2 * r;
  if (p < 30 || f < l)
    return;
  const g = p >= 180 && f >= a, k = g || p >= 60 && f >= l + o + a, Re = (g ? 0 : l) + (k ? a : 0) + (k && !g ? o : 0), ee = f - Re, te = Math.floor(ee / (o + u)), ie = Math.floor((p + o) / (c + o)), T = Math.min(t, ie * te), se = T === 0 ? 1 : i === "manual" ? Math.ceil(T / te) : Math.min(T, ie), Oe = Math.ceil(T / se) * (u + o);
  return {
    inlineHeader: g,
    showTitle: k,
    showArea: n && k && ee - Oe >= d + o,
    longDemoLabel: p >= (g ? 280 : 130),
    metricCount: T,
    metricColumns: se
  };
}
const $e = 184;
class ct extends S {
  static properties = {
    config: { state: !0 },
    areas: { state: !0 },
    viewportSize: { state: !0 }
  };
  observer;
  static getConfigElement() {
    return document.createElement(Z);
  }
  static getStubConfig() {
    return { presentation: Y };
  }
  set hass(e) {
    this.areas = e?.areas;
  }
  setConfig(e) {
    this.config = _e(e);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return $e / 50;
  }
  connectedCallback() {
    super.connectedCallback(), this.observeViewport();
  }
  disconnectedCallback() {
    this.observer?.disconnect(), this.observer = void 0, this.viewportSize = void 0, super.disconnectedCallback();
  }
  firstUpdated() {
    this.observeViewport();
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport");
    if (!e || !this.isConnected || this.observer) return;
    const t = new ResizeObserver(([i]) => {
      if (this.observer !== t) return;
      const { width: n, height: r } = i.contentRect;
      (n !== this.viewportSize?.width || r !== this.viewportSize?.height) && (this.viewportSize = { width: n, height: r });
    });
    this.observer = t, t.observe(e);
  }
  render() {
    const e = this.config, t = e ? ze(e) : [], i = V(this.areas, e?.area), n = e?.name?.trim(), r = n || i || "Pièce de démonstration", o = e && this.viewportSize ? lt(
      this.viewportSize,
      t.length,
      e.presentation ?? Y,
      !!(n && i)
    ) : void 0;
    return nt("Noctis Room Card — données fictives", o ? m`
      <div class="content">
        <header class=${o.inlineHeader ? "inline" : ""}>
          <span class="demo" title="Données fictives">
            ${o.longDemoLabel ? "Données fictives" : "Démo"}
          </span>
          ${o.showTitle ? m`<h2 title=${r}>${r}</h2>` : h}
        </header>
        ${o.showArea && i ? m`
          <div class="area" title=${i}>${i}</div>
        ` : h}
        ${o.metricCount ? m`
          <dl class="metrics" style=${st({ "--columns": String(o.metricColumns) })}>
            ${t.slice(0, o.metricCount).map(({ field: l, label: a }) => {
      const d = ot(at[l]) ?? "Indisponible";
      return m`
                <div class="metric" data-metric=${l}>
                  <dt title=${a}>${a}</dt>
                  <dd title=${d}>${d}</dd>
                </div>
              `;
    })}
          </dl>
        ` : h}
      </div>
    ` : h);
  }
  static styles = [Pe, rt, B`
    :host {
      --noctis-intrinsic-height: ${v($e)}px;
    }

    .content {
      display: grid;
      align-content: center;
      gap: ${v(_.gap)}px;
      box-sizing: border-box;
      block-size: 100%;
      padding: ${v(_.padding)}px;
    }

    header {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      align-items: center;
      gap: ${v(_.gap)}px;
    }

    header.inline {
      grid-template-columns: max-content minmax(0, 1fr);
      column-gap: 8px;
    }

    .demo, h2, .area, dt, dd {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      margin: 0;
    }

    .demo {
      justify-self: start;
      max-inline-size: 100%;
      font: 600 11px/${v(_.demoHeight)}px system-ui, sans-serif;
      color: var(--noctis-muted);
    }

    h2 {
      font-size: 16px;
      line-height: ${v(_.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${v(_.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${v(_.gap)}px;
      margin: 0;
    }

    .metric {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, max-content);
      align-items: center;
      gap: 4px;
      box-sizing: border-box;
      block-size: ${v(_.metricHeight)}px;
      padding-inline: 5px;
      border-radius: 5px;
      background: color-mix(in srgb, currentColor 8%, transparent);
      font-size: 12px;
      line-height: 16px;
    }

    dt {
      color: var(--noctis-muted);
    }

    dd {
      font-weight: 600;
    }
  `];
}
const ht = (s) => s.strings === void 0, dt = {}, ut = (s, e = dt) => s._$AH = e;
const q = Se(class extends Ce {
  constructor(s) {
    if (super(s), s.type !== A.PROPERTY && s.type !== A.ATTRIBUTE && s.type !== A.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!ht(s)) throw Error("`live` bindings can only contain a single expression");
  }
  render(s) {
    return s;
  }
  update(s, [e]) {
    if (e === $ || e === h) return e;
    const t = s.element, i = s.name;
    if (s.type === A.PROPERTY) {
      if (e === t[i]) return $;
    } else if (s.type === A.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(i)) return $;
    } else if (s.type === A.ATTRIBUTE && t.getAttribute(i) === e + "") return $;
    return ut(s), e;
  }
});
class pt extends S {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  setConfig(e) {
    this.config = _e(e);
  }
  updated() {
    const e = this.renderRoot.querySelector("#area");
    e && (e.value = this.config?.area ?? "");
  }
  changeConfig(e) {
    const t = e.currentTarget;
    if (!this.config) return;
    const i = { ...this.config };
    if (t instanceof HTMLInputElement && t.type === "checkbox") {
      const n = L.find(({ field: r }) => r === t.name);
      if (!n) return;
      i[n.field] = t.checked;
    } else if (t.name === "name" || t.name === "area")
      t.value ? i[t.name] = t.value : delete i[t.name];
    else if (t.name === "presentation" && (t.value === "auto" || t.value === "manual"))
      i.presentation = t.value;
    else
      return;
    this.config = i, He(this, i);
  }
  render() {
    const e = this.config;
    if (!e) return h;
    const t = this.hass?.areas, i = Object.keys(t ?? {}).flatMap((r) => {
      const o = V(t, r);
      return o ? [{ id: r, name: o }] : [];
    }).sort((r, o) => r.name.localeCompare(o.name)), n = e.area && !V(t, e.area);
    return m`
      <div class="fields">
        <label for="area">Zone</label>
        <select id="area" name="area" @change=${this.changeConfig}>
          <option value="">Aucune zone</option>
          ${n ? m`<option value=${e.area}>Zone indisponible</option>` : h}
          ${i.map(({ id: r, name: o }) => m`<option value=${r}>${o}</option>`)}
        </select>
        ${i.length === 0 ? m`<small>Aucune zone disponible.</small>` : h}

        <label for="name">Nom</label>
        <input id="name" name="name" .value=${q(e.name ?? "")}
          placeholder="Nom de la zone ou nom par défaut" @input=${this.changeConfig}>

        <label for="presentation">Présentation</label>
        <select id="presentation" name="presentation"
          .value=${q(e.presentation ?? Y)}
          aria-describedby="presentation-help" @change=${this.changeConfig}>
          <option value="auto">Automatique</option>
          <option value="manual">Manuelle</option>
        </select>
        <small id="presentation-help">
          Automatique privilégie les colonnes ; manuelle empile les éléments quand il y a assez de hauteur.
        </small>

        <fieldset>
          <legend>Éléments visibles</legend>
          ${L.map(({ field: r, label: o }) => m`
            <label>
              <input type="checkbox" name=${r} .checked=${q(e[r] !== !1)}
                @change=${this.changeConfig}>
              ${o}
            </label>
          `)}
        </fieldset>
        <small>Les mesures présentées sont fictives.</small>
      </div>
    `;
  }
  static styles = [Pe, B`
    :host {
      display: block;
    }
    .fields {
      display: grid;
      gap: 8px;
    }
    select, input:not([type="checkbox"]) {
      box-sizing: border-box;
      inline-size: 100%;
      min-inline-size: 0;
      border: 1px solid var(--noctis-border);
      border-radius: 6px;
      padding: 8px;
      background: var(--noctis-input-surface);
      color: inherit;
      font: inherit;
    }
    :focus-visible {
      outline: 2px solid var(--noctis-focus);
      outline-offset: 2px;
    }
    fieldset {
      display: grid;
      gap: 4px;
      margin: 0;
      border: 1px solid var(--noctis-border);
      border-radius: 6px;
    }
    small {
      color: var(--noctis-muted);
    }
  `];
}
customElements.get(Z) || customElements.define(Z, pt);
customElements.get(O) || customElements.define(O, ct);
const ge = window.customCards ??= [];
ge.some(({ type: s }) => s === O) || ge.push({
  type: O,
  name: "Noctis Room Card",
  description: "Aperçu de pièce avec données fictives et présentation adaptative.",
  preview: !0
});
