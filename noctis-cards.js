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
function _e(s) {
  return s !== null && typeof s == "object" && !Array.isArray(s);
}
function Z(s, e) {
  if (!e || !s || !Object.hasOwn(s, e))
    return;
  const t = s[e]?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function ze(s, e) {
  s.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const O = "noctis-room-card", ne = `custom:${O}`, Y = "noctis-room-card-editor", D = [
  { field: "show_temperature", label: "Température", compactLabel: "Temp." },
  { field: "show_humidity", label: "Humidité", compactLabel: "Hum." },
  { field: "show_presence", label: "Présence", compactLabel: "Prés." }
], F = "auto";
function Ue(s) {
  return s === "auto" || s === "manual";
}
function be(s) {
  if (!_e(s) || s.type !== ne)
    throw new Error(`Type de carte attendu : ${ne}.`);
  for (const t of ["name", "area"])
    if (s[t] != null && typeof s[t] != "string")
      throw new Error(`Le champ ${t} doit être un texte.`);
  if (s.presentation !== void 0 && !Ue(s.presentation))
    throw new Error("La présentation doit être auto ou manual.");
  for (const { field: t } of D)
    if (s[t] !== void 0 && typeof s[t] != "boolean")
      throw new Error(`Le champ ${t} doit être un booléen.`);
  const e = { ...s };
  return s.name == null && delete e.name, s.area == null && delete e.area, e;
}
function ke(s) {
  return D.filter(({ field: e }) => s[e] !== !1);
}
const L = globalThis, J = L.ShadowRoot && (L.ShadyCSS === void 0 || L.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, K = /* @__PURE__ */ Symbol(), re = /* @__PURE__ */ new WeakMap();
let ye = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== K) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (J && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = re.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && re.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const v = (s) => new ye(typeof s == "string" ? s : s + "", void 0, K), I = (s, ...e) => {
  const t = s.length === 1 ? s[0] : e.reduce((i, n, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + s[r + 1], s[0]);
  return new ye(t, s, K);
}, Ne = (s, e) => {
  if (J) s.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), n = L.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = t.cssText, s.appendChild(i);
  }
}, oe = J ? (s) => s : (s) => s instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return v(t);
})(s) : s;
const { is: Le, defineProperty: De, getOwnPropertyDescriptor: Be, getOwnPropertyNames: Ie, getOwnPropertySymbols: je, getPrototypeOf: We } = Object, j = globalThis, ae = j.trustedTypes, qe = ae ? ae.emptyScript : "", Ve = j.reactiveElementPolyfillSupport, R = (s, e) => s, G = { toAttribute(s, e) {
  switch (e) {
    case Boolean:
      s = s ? qe : null;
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
} }, Ae = (s, e) => !Le(s, e), le = { attribute: !0, type: String, converter: G, reflect: !1, useDefault: !1, hasChanged: Ae };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), j.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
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
      n !== void 0 && De(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: n, set: r } = Be(this.prototype, e) ?? { get() {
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
    return this.elementProperties.get(e) ?? le;
  }
  static _$Ei() {
    if (this.hasOwnProperty(R("elementProperties"))) return;
    const e = We(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(R("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(R("properties"))) {
      const t = this.properties, i = [...Ie(t), ...je(t)];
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
    return Ne(e, this.constructor.elementStyles), e;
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
      const r = (i.converter?.toAttribute !== void 0 ? i.converter : G).toAttribute(t, i.type);
      this._$Em = e, r == null ? this.removeAttribute(n) : this.setAttribute(n, r), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const r = i.getPropertyOptions(n), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : G;
      this._$Em = n;
      const c = o.fromAttribute(t, r.type);
      this[n] = c ?? this._$Ej?.get(n) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, n = !1, r) {
    if (e !== void 0) {
      const o = this.constructor;
      if (n === !1 && (r = this[e]), i ??= o.getPropertyOptions(e), !((i.hasChanged ?? Ae)(r, t) || i.useDefault && i.reflect && r === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, i)))) return;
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
x.elementStyles = [], x.shadowRootOptions = { mode: "open" }, x[R("elementProperties")] = /* @__PURE__ */ new Map(), x[R("finalized")] = /* @__PURE__ */ new Map(), Ve?.({ ReactiveElement: x }), (j.reactiveElementVersions ??= []).push("2.1.2");
const Q = globalThis, ce = (s) => s, B = Q.trustedTypes, he = B ? B.createPolicy("lit-html", { createHTML: (s) => s }) : void 0, Ee = "$lit$", b = `lit$${Math.random().toFixed(9).slice(2)}$`, we = "?" + b, Ze = `<${we}>`, w = document, H = () => w.createComment(""), M = (s) => s === null || typeof s != "object" && typeof s != "function", X = Array.isArray, Ye = (s) => X(s) || typeof s?.[Symbol.iterator] == "function", q = `[ 	
\f\r]`, P = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, de = /-->/g, pe = />/g, y = RegExp(`>|${q}(?:([^\\s"'>=/]+)(${q}*=${q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ue = /'/g, me = /"/g, xe = /^(?:script|style|textarea|title)$/i, Fe = (s) => (e, ...t) => ({ _$litType$: s, strings: e, values: t }), f = Fe(1), $ = /* @__PURE__ */ Symbol.for("lit-noChange"), h = /* @__PURE__ */ Symbol.for("lit-nothing"), fe = /* @__PURE__ */ new WeakMap(), E = w.createTreeWalker(w, 129);
function Se(s, e) {
  if (!X(s) || !s.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return he !== void 0 ? he.createHTML(e) : e;
}
const Ge = (s, e) => {
  const t = s.length - 1, i = [];
  let n, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = P;
  for (let c = 0; c < t; c++) {
    const a = s[c];
    let d, p, l = -1, u = 0;
    for (; u < a.length && (o.lastIndex = u, p = o.exec(a), p !== null); ) u = o.lastIndex, o === P ? p[1] === "!--" ? o = de : p[1] !== void 0 ? o = pe : p[2] !== void 0 ? (xe.test(p[2]) && (n = RegExp("</" + p[2], "g")), o = y) : p[3] !== void 0 && (o = y) : o === y ? p[0] === ">" ? (o = n ?? P, l = -1) : p[1] === void 0 ? l = -2 : (l = o.lastIndex - p[2].length, d = p[1], o = p[3] === void 0 ? y : p[3] === '"' ? me : ue) : o === me || o === ue ? o = y : o === de || o === pe ? o = P : (o = y, n = void 0);
    const m = o === y && s[c + 1].startsWith("/>") ? " " : "";
    r += o === P ? a + Ze : l >= 0 ? (i.push(d), a.slice(0, l) + Ee + a.slice(l) + b + m) : a + b + (l === -2 ? c : m);
  }
  return [Se(s, r + (s[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class z {
  constructor({ strings: e, _$litType$: t }, i) {
    let n;
    this.parts = [];
    let r = 0, o = 0;
    const c = e.length - 1, a = this.parts, [d, p] = Ge(e, t);
    if (this.el = z.createElement(d, i), E.currentNode = this.el.content, t === 2 || t === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (n = E.nextNode()) !== null && a.length < c; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const l of n.getAttributeNames()) if (l.endsWith(Ee)) {
          const u = p[o++], m = n.getAttribute(l).split(b), g = /([.?@])?(.*)/.exec(u);
          a.push({ type: 1, index: r, name: g[2], strings: m, ctor: g[1] === "." ? Ke : g[1] === "?" ? Qe : g[1] === "@" ? Xe : W }), n.removeAttribute(l);
        } else l.startsWith(b) && (a.push({ type: 6, index: r }), n.removeAttribute(l));
        if (xe.test(n.tagName)) {
          const l = n.textContent.split(b), u = l.length - 1;
          if (u > 0) {
            n.textContent = B ? B.emptyScript : "";
            for (let m = 0; m < u; m++) n.append(l[m], H()), E.nextNode(), a.push({ type: 2, index: ++r });
            n.append(l[u], H());
          }
        }
      } else if (n.nodeType === 8) if (n.data === we) a.push({ type: 2, index: r });
      else {
        let l = -1;
        for (; (l = n.data.indexOf(b, l + 1)) !== -1; ) a.push({ type: 7, index: r }), l += b.length - 1;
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
  const r = M(e) ? void 0 : e._$litDirective$;
  return n?.constructor !== r && (n?._$AO?.(!1), r === void 0 ? n = void 0 : (n = new r(s), n._$AT(s, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = n : t._$Cl = n), n !== void 0 && (e = C(s, n._$AS(s, e.values), n, i)), e;
}
class Je {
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
    let r = E.nextNode(), o = 0, c = 0, a = i[0];
    for (; a !== void 0; ) {
      if (o === a.index) {
        let d;
        a.type === 2 ? d = new U(r, r.nextSibling, this, e) : a.type === 1 ? d = new a.ctor(r, a.name, a.strings, this, e) : a.type === 6 && (d = new et(r, this, e)), this._$AV.push(d), a = i[++c];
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
class U {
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
    e = C(this, e, t), M(e) ? e === h || e == null || e === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : e !== this._$AH && e !== $ && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ye(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== h && M(this._$AH) ? this._$AA.nextSibling.data = e : this.T(w.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, n = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = z.createElement(Se(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === n) this._$AH.p(t);
    else {
      const r = new Je(n, this), o = r.u(this.options);
      r.p(t), this.T(o), this._$AH = r;
    }
  }
  _$AC(e) {
    let t = fe.get(e.strings);
    return t === void 0 && fe.set(e.strings, t = new z(e)), t;
  }
  k(e) {
    X(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, n = 0;
    for (const r of e) n === t.length ? t.push(i = new U(this.O(H()), this.O(H()), this, this.options)) : i = t[n], i._$AI(r), n++;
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
class W {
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
    if (r === void 0) e = C(this, e, t, 0), o = !M(e) || e !== this._$AH && e !== $, o && (this._$AH = e);
    else {
      const c = e;
      let a, d;
      for (e = r[0], a = 0; a < r.length - 1; a++) d = C(this, c[i + a], t, a), d === $ && (d = this._$AH[a]), o ||= !M(d) || d !== this._$AH[a], d === h ? e = h : e !== h && (e += (d ?? "") + r[a + 1]), this._$AH[a] = d;
    }
    o && !n && this.j(e);
  }
  j(e) {
    e === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ke extends W {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === h ? void 0 : e;
  }
}
class Qe extends W {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== h);
  }
}
class Xe extends W {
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
class et {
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
const tt = Q.litHtmlPolyfillSupport;
tt?.(z, U), (Q.litHtmlVersions ??= []).push("3.3.3");
const it = (s, e, t) => {
  const i = t?.renderBefore ?? e;
  let n = i._$litPart$;
  if (n === void 0) {
    const r = t?.renderBefore ?? null;
    i._$litPart$ = n = new U(e.insertBefore(H(), r), r, void 0, t ?? {});
  }
  return n._$AI(s), n;
};
const ee = globalThis;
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = it(t, this.renderRoot, this.renderOptions);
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
S._$litElement$ = !0, S.finalized = !0, ee.litElementHydrateSupport?.({ LitElement: S });
const st = ee.litElementPolyfillSupport;
st?.({ LitElement: S });
(ee.litElementVersions ??= []).push("4.2.2");
const A = { ATTRIBUTE: 1, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Ce = (s) => (...e) => ({ _$litDirective$: s, values: e });
let Te = class {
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
const Pe = "important", nt = " !" + Pe, rt = Ce(class extends Te {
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
        const r = typeof n == "string" && n.endsWith(nt);
        i.includes("-") || r ? t.setProperty(i, r ? n.slice(0, -11) : n, r ? Pe : "") : t[i] = n;
      }
    }
    return $;
  }
});
function ot(s, e) {
  return f`
    <ha-card>
      <div class="viewport" role="group" aria-label=${s}>${e}</div>
    </ha-card>
  `;
}
const at = I`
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
function lt(s) {
  if (!_e(s) || typeof s.state != "string")
    return;
  const e = s.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Re = I`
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
`, ct = {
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
function ht({ width: s, height: e }, t, i, n) {
  const { padding: r, gap: o, demoHeight: c, titleHeight: a, areaHeight: d, metricHeight: p, metricWidth: l } = _, u = s - 2 * r, m = e - 2 * r;
  if (u < 30 || m < c)
    return;
  const g = u >= 180 && m >= a, k = g || u >= 60 && m >= c + o + a, Oe = (g ? 0 : c) + (k ? a : 0) + (k && !g ? o : 0), te = m - Oe, ie = Math.floor(te / (o + p)), se = Math.floor((u + o) / (l + o)), T = Math.min(t, se * ie), N = T === 0 ? 1 : i === "manual" ? Math.ceil(T / ie) : Math.min(T, se), He = Math.ceil(T / N) * (p + o), Me = (u - (N - 1) * o) / N;
  return {
    inlineHeader: g,
    showTitle: k,
    showArea: n && k && te - He >= d + o,
    longDemoLabel: u >= (g ? 280 : 130),
    metricCount: T,
    metricColumns: N,
    compactMetrics: Me < 152
  };
}
const $e = 184;
function ge(s, e) {
  return e ? f`<span aria-hidden="true">${e}</span><span class="metric-full">${s}</span>` : s;
}
class dt extends S {
  static properties = {
    config: { state: !0 },
    areas: { state: !0 },
    viewportSize: { state: !0 }
  };
  observer;
  static getConfigElement() {
    return document.createElement(Y);
  }
  static getStubConfig() {
    return { presentation: F };
  }
  set hass(e) {
    this.areas = e?.areas;
  }
  setConfig(e) {
    this.config = be(e);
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
    const e = this.config, t = e ? ke(e) : [], i = Z(this.areas, e?.area), n = e?.name?.trim(), r = n || i || "Pièce de démonstration", o = e && this.viewportSize ? ht(
      this.viewportSize,
      t.length,
      e.presentation ?? F,
      !!(n && i)
    ) : void 0;
    return ot("Noctis Room Card — données fictives", o ? f`
      <div class="content">
        <header class=${o.inlineHeader ? "inline" : ""}>
          <span class="demo" title="Données fictives">
            ${o.longDemoLabel ? "Données fictives" : "Démo"}
          </span>
          ${o.showTitle ? f`<h2 title=${r}>${r}</h2>` : h}
        </header>
        ${o.showArea && i ? f`
          <div class="area" title=${i}>${i}</div>
        ` : h}
        ${o.metricCount ? f`
          <dl class="metrics" style=${rt({ "--columns": String(o.metricColumns) })}>
            ${t.slice(0, o.metricCount).map(({ field: c, label: a, compactLabel: d }) => {
      const p = lt(ct[c]), l = p ?? "Indisponible";
      return f`
                <div class="metric" data-metric=${c}>
                  <dt title=${a}>${ge(a, o.compactMetrics ? d : void 0)}</dt>
                  <dd title=${l}>${ge(l, o.compactMetrics && p === void 0 ? "Indisp." : void 0)}</dd>
                </div>
              `;
    })}
          </dl>
        ` : h}
      </div>
    ` : h);
  }
  static styles = [Re, at, I`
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

    .metric-full {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      clip-path: inset(50%);
      overflow: hidden;
    }
  `];
}
const pt = (s) => s.strings === void 0, ut = {}, mt = (s, e = ut) => s._$AH = e;
const V = Ce(class extends Te {
  constructor(s) {
    if (super(s), s.type !== A.PROPERTY && s.type !== A.ATTRIBUTE && s.type !== A.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!pt(s)) throw Error("`live` bindings can only contain a single expression");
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
    return mt(s), e;
  }
});
class ft extends S {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  setConfig(e) {
    this.config = be(e);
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
      const n = D.find(({ field: r }) => r === t.name);
      if (!n) return;
      i[n.field] = t.checked;
    } else if (t.name === "name" || t.name === "area")
      t.value ? i[t.name] = t.value : delete i[t.name];
    else if (t.name === "presentation" && (t.value === "auto" || t.value === "manual"))
      i.presentation = t.value;
    else
      return;
    this.config = i, ze(this, i);
  }
  render() {
    const e = this.config;
    if (!e) return h;
    const t = this.hass?.areas, i = Object.keys(t ?? {}).flatMap((r) => {
      const o = Z(t, r);
      return o ? [{ id: r, name: o }] : [];
    }).sort((r, o) => r.name.localeCompare(o.name)), n = e.area && !Z(t, e.area);
    return f`
      <div class="fields">
        <label for="area">Zone</label>
        <select id="area" name="area" @change=${this.changeConfig}>
          <option value="">Aucune zone</option>
          ${n ? f`<option value=${e.area}>Zone indisponible</option>` : h}
          ${i.map(({ id: r, name: o }) => f`<option value=${r}>${o}</option>`)}
        </select>
        ${i.length === 0 ? f`<small>Aucune zone disponible.</small>` : h}

        <label for="name">Nom</label>
        <input id="name" name="name" .value=${V(e.name ?? "")}
          placeholder="Nom de la zone ou nom par défaut" @input=${this.changeConfig}>

        <label for="presentation">Présentation</label>
        <select id="presentation" name="presentation"
          .value=${V(e.presentation ?? F)}
          aria-describedby="presentation-help" @change=${this.changeConfig}>
          <option value="auto">Automatique</option>
          <option value="manual">Manuelle</option>
        </select>
        <small id="presentation-help">
          Automatique privilégie les colonnes ; manuelle empile les éléments quand il y a assez de hauteur.
        </small>

        <fieldset>
          <legend>Éléments visibles</legend>
          ${D.map(({ field: r, label: o }) => f`
            <label>
              <input type="checkbox" name=${r} .checked=${V(e[r] !== !1)}
                @change=${this.changeConfig}>
              ${o}
            </label>
          `)}
        </fieldset>
        <small>Les mesures présentées sont fictives.</small>
      </div>
    `;
  }
  static styles = [Re, I`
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
customElements.get(Y) || customElements.define(Y, ft);
customElements.get(O) || customElements.define(O, dt);
const ve = window.customCards ??= [];
ve.some(({ type: s }) => s === O) || ve.push({
  type: O,
  name: "Noctis Room Card",
  description: "Aperçu de pièce avec données fictives et présentation adaptative.",
  preview: !0
});
