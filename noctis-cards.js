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
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.*/
function q(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function P(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function oe(i, e) {
  const t = P(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function Xe(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const I = "noctis-room-card", ve = `custom:${I}`, re = "noctis-room-card-editor", Z = [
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
], ze = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, Ne = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône seule",
  hidden: "Masqué"
}, He = { text: "Texte seul", icon: "Icône seule", both: "Texte et icône" }, ae = "auto", et = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function G(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function Ue(i) {
  if (!q(i) || i.type !== ve)
    throw new Error(`Type de carte attendu : ${ve}.`);
  for (const t of ["name", "area"])
    if (i[t] != null && typeof i[t] != "string")
      throw new Error(`Le champ ${t} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(ze, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const t of ["show_name", "show_area", ...Z.map(({ field: s }) => s)])
    if (i[t] !== void 0 && typeof i[t] != "boolean")
      throw new Error(`Le champ ${t} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!q(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const t of Z) {
      const s = i.metrics[t.key];
      if (s === void 0) continue;
      if (!q(s)) throw new Error(`Réglages invalides : ${t.label}.`);
      for (const [o, r] of [["mode", Ne], ["content", He]]) {
        const a = s[o];
        if (a !== void 0 && (typeof a != "string" || !Object.hasOwn(r, a)))
          throw new Error(`Option ${o} invalide : ${t.label}.`);
      }
      if (s.icon !== void 0 && typeof s.icon != "string")
        throw new Error(`Le champ icon doit être un texte : ${t.label}.`);
      const n = s.entities;
      if (n !== void 0 && (!Array.isArray(n) || t.domain === "sensor" && n.length > 1 || n.some((o) => typeof o != "string" || !et.test(o) || !G(t, o))))
        throw new Error(`Sélection d’entités invalide : ${t.label}.`);
    }
  }
  const e = { ...i };
  return i.name == null && delete e.name, i.area == null && delete e.area, e;
}
function tt(i) {
  return Z.filter((e) => Ie(i, e) && i.metrics?.[e.key]?.mode !== "hidden");
}
function Ie(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const F = globalThis, le = F.ShadowRoot && (F.ShadyCSS === void 0 || F.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, he = /* @__PURE__ */ Symbol(), ge = /* @__PURE__ */ new WeakMap();
let Le = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== he) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (le && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = ge.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && ge.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const _ = (i) => new Le(typeof i == "string" ? i : i + "", void 0, he), J = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((s, n, o) => s + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + i[o + 1], i[0]);
  return new Le(t, i, he);
}, st = (i, e) => {
  if (le) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), n = F.litNonce;
    n !== void 0 && s.setAttribute("nonce", n), s.textContent = t.cssText, i.appendChild(s);
  }
}, be = le ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return _(t);
})(i) : i;
const { is: it, defineProperty: nt, getOwnPropertyDescriptor: ot, getOwnPropertyNames: rt, getOwnPropertySymbols: at, getPrototypeOf: ct } = Object, K = globalThis, ye = K.trustedTypes, lt = ye ? ye.emptyScript : "", ht = K.reactiveElementPolyfillSupport, U = (i, e) => i, ce = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? lt : null;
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
} }, je = (i, e) => !it(i, e), _e = { attribute: !0, type: String, converter: ce, reflect: !1, useDefault: !1, hasChanged: je };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), K.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let R = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = _e) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = /* @__PURE__ */ Symbol(), n = this.getPropertyDescriptor(e, s, t);
      n !== void 0 && nt(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: n, set: o } = ot(this.prototype, e) ?? { get() {
      return this[t];
    }, set(r) {
      this[t] = r;
    } };
    return { get: n, set(r) {
      const a = n?.call(this);
      o?.call(this, r), this.requestUpdate(e, a, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? _e;
  }
  static _$Ei() {
    if (this.hasOwnProperty(U("elementProperties"))) return;
    const e = ct(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(U("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(U("properties"))) {
      const t = this.properties, s = [...rt(t), ...at(t)];
      for (const n of s) this.createProperty(n, t[n]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [s, n] of t) this.elementProperties.set(s, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, s] of this.elementProperties) {
      const n = this._$Eu(t, s);
      n !== void 0 && this._$Eh.set(n, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const n of s) t.unshift(be(n));
    } else e !== void 0 && t.push(be(e));
    return t;
  }
  static _$Eu(e, t) {
    const s = t.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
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
    for (const s of t.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return st(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, s) {
    this._$AK(e, s);
  }
  _$ET(e, t) {
    const s = this.constructor.elementProperties.get(e), n = this.constructor._$Eu(e, s);
    if (n !== void 0 && s.reflect === !0) {
      const o = (s.converter?.toAttribute !== void 0 ? s.converter : ce).toAttribute(t, s.type);
      this._$Em = e, o == null ? this.removeAttribute(n) : this.setAttribute(n, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const s = this.constructor, n = s._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const o = s.getPropertyOptions(n), r = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : ce;
      this._$Em = n;
      const a = r.fromAttribute(t, o.type);
      this[n] = a ?? this._$Ej?.get(n) ?? a, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, n = !1, o) {
    if (e !== void 0) {
      const r = this.constructor;
      if (n === !1 && (o = this[e]), s ??= r.getPropertyOptions(e), !((s.hasChanged ?? je)(o, t) || s.useDefault && s.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, s)))) return;
      this.C(e, t, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: s, reflect: n, wrapped: o }, r) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, r ?? t ?? this[e]), o !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (t = void 0), this._$AL.set(e, t)), n === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [n, o] of this._$Ep) this[n] = o;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [n, o] of s) {
        const { wrapped: r } = o, a = this[n];
        r !== !0 || this._$AL.has(n) || a === void 0 || this.C(n, void 0, o, a);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (s) {
      throw e = !1, this._$EM(), s;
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
R.elementStyles = [], R.shadowRootOptions = { mode: "open" }, R[U("elementProperties")] = /* @__PURE__ */ new Map(), R[U("finalized")] = /* @__PURE__ */ new Map(), ht?.({ ReactiveElement: R }), (K.reactiveElementVersions ??= []).push("2.1.2");
const de = globalThis, Ae = (i) => i, Y = de.trustedTypes, we = Y ? Y.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Ve = "$lit$", A = `lit$${Math.random().toFixed(9).slice(2)}$`, Be = "?" + A, dt = `<${Be}>`, T = document, L = () => T.createComment(""), j = (i) => i === null || typeof i != "object" && typeof i != "function", ue = Array.isArray, ut = (i) => ue(i) || typeof i?.[Symbol.iterator] == "function", ie = `[ 	
\f\r]`, H = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, xe = /-->/g, Ee = />/g, x = RegExp(`>|${ie}(?:([^\\s"'>=/]+)(${ie}*=${ie}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Se = /'/g, Ce = /"/g, De = /^(?:script|style|textarea|title)$/i, pt = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), p = pt(1), v = /* @__PURE__ */ Symbol.for("lit-noChange"), d = /* @__PURE__ */ Symbol.for("lit-nothing"), Te = /* @__PURE__ */ new WeakMap(), C = T.createTreeWalker(T, 129);
function We(i, e) {
  if (!ue(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return we !== void 0 ? we.createHTML(e) : e;
}
const ft = (i, e) => {
  const t = i.length - 1, s = [];
  let n, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = H;
  for (let a = 0; a < t; a++) {
    const c = i[a];
    let l, u, h = -1, m = 0;
    for (; m < c.length && (r.lastIndex = m, u = r.exec(c), u !== null); ) m = r.lastIndex, r === H ? u[1] === "!--" ? r = xe : u[1] !== void 0 ? r = Ee : u[2] !== void 0 ? (De.test(u[2]) && (n = RegExp("</" + u[2], "g")), r = x) : u[3] !== void 0 && (r = x) : r === x ? u[0] === ">" ? (r = n ?? H, h = -1) : u[1] === void 0 ? h = -2 : (h = r.lastIndex - u[2].length, l = u[1], r = u[3] === void 0 ? x : u[3] === '"' ? Ce : Se) : r === Ce || r === Se ? r = x : r === xe || r === Ee ? r = H : (r = x, n = void 0);
    const f = r === x && i[a + 1].startsWith("/>") ? " " : "";
    o += r === H ? c + dt : h >= 0 ? (s.push(l), c.slice(0, h) + Ve + c.slice(h) + A + f) : c + A + (h === -2 ? a : f);
  }
  return [We(i, o + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class V {
  constructor({ strings: e, _$litType$: t }, s) {
    let n;
    this.parts = [];
    let o = 0, r = 0;
    const a = e.length - 1, c = this.parts, [l, u] = ft(e, t);
    if (this.el = V.createElement(l, s), C.currentNode = this.el.content, t === 2 || t === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (n = C.nextNode()) !== null && c.length < a; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const h of n.getAttributeNames()) if (h.endsWith(Ve)) {
          const m = u[r++], f = n.getAttribute(h).split(A), $ = /([.?@])?(.*)/.exec(m);
          c.push({ type: 1, index: o, name: $[2], strings: f, ctor: $[1] === "." ? $t : $[1] === "?" ? vt : $[1] === "@" ? gt : Q }), n.removeAttribute(h);
        } else h.startsWith(A) && (c.push({ type: 6, index: o }), n.removeAttribute(h));
        if (De.test(n.tagName)) {
          const h = n.textContent.split(A), m = h.length - 1;
          if (m > 0) {
            n.textContent = Y ? Y.emptyScript : "";
            for (let f = 0; f < m; f++) n.append(h[f], L()), C.nextNode(), c.push({ type: 2, index: ++o });
            n.append(h[m], L());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Be) c.push({ type: 2, index: o });
      else {
        let h = -1;
        for (; (h = n.data.indexOf(A, h + 1)) !== -1; ) c.push({ type: 7, index: o }), h += A.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const s = T.createElement("template");
    return s.innerHTML = e, s;
  }
}
function z(i, e, t = i, s) {
  if (e === v) return e;
  let n = s !== void 0 ? t._$Co?.[s] : t._$Cl;
  const o = j(e) ? void 0 : e._$litDirective$;
  return n?.constructor !== o && (n?._$AO?.(!1), o === void 0 ? n = void 0 : (n = new o(i), n._$AT(i, t, s)), s !== void 0 ? (t._$Co ??= [])[s] = n : t._$Cl = n), n !== void 0 && (e = z(i, n._$AS(i, e.values), n, s)), e;
}
class mt {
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
    const { el: { content: t }, parts: s } = this._$AD, n = (e?.creationScope ?? T).importNode(t, !0);
    C.currentNode = n;
    let o = C.nextNode(), r = 0, a = 0, c = s[0];
    for (; c !== void 0; ) {
      if (r === c.index) {
        let l;
        c.type === 2 ? l = new B(o, o.nextSibling, this, e) : c.type === 1 ? l = new c.ctor(o, c.name, c.strings, this, e) : c.type === 6 && (l = new bt(o, this, e)), this._$AV.push(l), c = s[++a];
      }
      r !== c?.index && (o = C.nextNode(), r++);
    }
    return C.currentNode = T, n;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class B {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, s, n) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = n, this._$Cv = n?.isConnected ?? !0;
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
    e = z(this, e, t), j(e) ? e === d || e == null || e === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : e !== this._$AH && e !== v && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ut(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== d && j(this._$AH) ? this._$AA.nextSibling.data = e : this.T(T.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: s } = e, n = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = V.createElement(We(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === n) this._$AH.p(t);
    else {
      const o = new mt(n, this), r = o.u(this.options);
      o.p(t), this.T(r), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = Te.get(e.strings);
    return t === void 0 && Te.set(e.strings, t = new V(e)), t;
  }
  k(e) {
    ue(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, n = 0;
    for (const o of e) n === t.length ? t.push(s = new B(this.O(L()), this.O(L()), this, this.options)) : s = t[n], s._$AI(o), n++;
    n < t.length && (this._$AR(s && s._$AB.nextSibling, n), t.length = n);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const s = Ae(e).nextSibling;
      Ae(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Q {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, n, o) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = e, this.name = t, this._$AM = n, this.options = o, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = d;
  }
  _$AI(e, t = this, s, n) {
    const o = this.strings;
    let r = !1;
    if (o === void 0) e = z(this, e, t, 0), r = !j(e) || e !== this._$AH && e !== v, r && (this._$AH = e);
    else {
      const a = e;
      let c, l;
      for (e = o[0], c = 0; c < o.length - 1; c++) l = z(this, a[s + c], t, c), l === v && (l = this._$AH[c]), r ||= !j(l) || l !== this._$AH[c], l === d ? e = d : e !== d && (e += (l ?? "") + o[c + 1]), this._$AH[c] = l;
    }
    r && !n && this.j(e);
  }
  j(e) {
    e === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class $t extends Q {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === d ? void 0 : e;
  }
}
class vt extends Q {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== d);
  }
}
class gt extends Q {
  constructor(e, t, s, n, o) {
    super(e, t, s, n, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = z(this, e, t, 0) ?? d) === v) return;
    const s = this._$AH, n = e === d && s !== d || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, o = e !== d && (s === d || n);
    n && this.element.removeEventListener(this.name, this, s), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class bt {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    z(this, e);
  }
}
const yt = de.litHtmlPolyfillSupport;
yt?.(V, B), (de.litHtmlVersions ??= []).push("3.3.3");
const _t = (i, e, t) => {
  const s = t?.renderBefore ?? e;
  let n = s._$litPart$;
  if (n === void 0) {
    const o = t?.renderBefore ?? null;
    s._$litPart$ = n = new B(e.insertBefore(L(), o), o, void 0, t ?? {});
  }
  return n._$AI(i), n;
};
const pe = globalThis;
let M = class extends R {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = _t(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return v;
  }
};
M._$litElement$ = !0, M.finalized = !0, pe.litElementHydrateSupport?.({ LitElement: M });
const At = pe.litElementPolyfillSupport;
At?.({ LitElement: M });
(pe.litElementVersions ??= []).push("4.2.2");
const E = { ATTRIBUTE: 1, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, qe = (i) => (...e) => ({ _$litDirective$: i, values: e });
let Fe = class {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, t, s) {
    this._$Ct = e, this._$AM = t, this._$Ci = s;
  }
  _$AS(e, t) {
    return this.update(e, t);
  }
  update(e, t) {
    return this.render(...t);
  }
};
const Ze = "important", wt = " !" + Ze, xt = qe(class extends Fe {
  constructor(i) {
    if (super(i), i.type !== E.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(i) {
    return Object.keys(i).reduce((e, t) => {
      const s = i[t];
      return s == null ? e : e + `${t = t.includes("-") ? t : t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${s};`;
    }, "");
  }
  update(i, [e]) {
    const { style: t } = i.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(e)), this.render(e);
    for (const s of this.ft) e[s] == null && (this.ft.delete(s), s.includes("-") ? t.removeProperty(s) : t[s] = null);
    for (const s in e) {
      const n = e[s];
      if (n != null) {
        this.ft.add(s);
        const o = typeof n == "string" && n.endsWith(wt);
        s.includes("-") || o ? t.setProperty(s, o ? n.slice(0, -11) : n, o ? Ze : "") : t[s] = n;
      }
    }
    return v;
  }
});
function Et(i, e) {
  return p`
    <ha-card>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const St = J`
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
`, Ye = J`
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
`, S = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function Ct({ width: i, height: e }, t, s, n, o) {
  const { padding: r, gap: a, titleHeight: c, areaHeight: l, metricHeight: u } = S, h = i - 2 * r, m = e - 2 * r, f = Math.max(0, Math.floor((m + a) / (u + a))), $ = s === "vertical" || s === "manual", me = (g) => {
    const b = (h - (g - 1) * a) / g, y = t.flatMap(({ widths: te }, se) => {
      const $e = te.findIndex((Qe) => Qe <= b);
      return $e < 0 ? [] : [{ index: se, variant: $e }];
    }).slice(0, g * f), D = Math.min(g, Math.max(1, y.length)), N = Math.ceil(y.length / D);
    let k = m - N * u - Math.max(0, N - 1) * a;
    const X = c + (y.length ? a : 0), ee = n && h >= 28 && k >= X;
    ee && (k -= X);
    const Je = l + (ee || y.length ? a : 0), Ke = o && h >= 28 && k >= Je;
    return {
      columns: D,
      visible: y,
      showTitle: ee,
      showArea: Ke,
      degradation: y.reduce((te, { variant: se }) => te + se, 0)
    };
  };
  let w = me(1);
  for (let g = 2; g <= t.length; g++) {
    const b = me(g), y = b.visible.length - w.visible.length, D = Number(b.showTitle) - Number(w.showTitle), N = (b.columns - w.columns) * ($ ? -1 : 1), k = w.degradation - b.degradation;
    (y || D || (s === "auto" ? k || N : N || k) || Number(b.showArea) - Number(w.showArea)) > 0 && (w = b);
  }
  return w;
}
function Tt(i, e, t) {
  const s = t?.content ?? "text", n = t?.mode ?? "auto", o = { icon: e.icon, statusIcon: e.statusIcon };
  if (n === "value")
    return ke(e);
  if (n === "icon" || s === "icon")
    return [{ kind: "icon", ...o }];
  const r = [], a = { kind: "full", label: i.label, value: e.value }, c = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  return s === "both" && n !== "compact" && r.push({ ...a, ...o }), n === "full" && r.push(a), s === "both" && r.push({ ...c, ...o }), n === "auto" && r.push(a), r.push(c, ...ke(e)), s === "both" && r.push({ kind: "icon", ...o }), r;
}
function ke(i) {
  const e = [{ kind: "value", value: i.value }];
  return i.compactValue !== i.value && e.push({ kind: "value", value: i.compactValue }), e;
}
function fe(i) {
  if (!q(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Oe = /* @__PURE__ */ new WeakMap();
function kt(i, e) {
  const t = i?.entities;
  if (!t || !e || !P(i.areas, e)) return [];
  let s = Oe.get(t);
  if (!s || s.devices !== i.devices) {
    const n = /* @__PURE__ */ new Map();
    for (const o of Object.keys(t).sort()) {
      const r = t[o];
      if (!r || r.hidden || r.entity_category || !/^(sensor|binary_sensor|cover)\./.test(o)) continue;
      const a = r.area_id || P(i.devices, r.device_id)?.area_id;
      if (!a) continue;
      const c = n.get(a);
      c ? c.push(o) : n.set(a, [o]);
    }
    s = { devices: i.devices, ids: n }, Oe.set(t, s);
  }
  return s.ids.get(e) ?? [];
}
function Ot(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const s of kt(i, e)) {
    const n = P(i?.states, s), o = n?.attributes.device_class;
    typeof o == "string" && o ? t.set(s, o) : fe(n) === void 0 && t.set(s, void 0);
  }
  return t;
}
function Ge(i, e, t) {
  return G(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((n) => n === t) : !1;
}
function Rt(i, e) {
  return Object.entries(i?.states ?? {}).flatMap(([t, s]) => {
    if (!s || !G(e, t)) return [];
    const n = s.attributes.friendly_name;
    return [{
      id: t,
      label: typeof n == "string" && n !== t ? `${n} (${t})` : t,
      matching: Ge(e, t, s.attributes.device_class)
    }];
  }).sort((t, s) => Number(s.matching) - Number(t.matching) || t.label.localeCompare(s.label));
}
function Mt(i, e) {
  const t = fe(e);
  if (!e || t === void 0 || !Number.isFinite(Number(t))) return;
  const s = e.attributes.unit_of_measurement;
  return i?.formatEntityState?.(e) || (typeof s == "string" && s ? `${t} ${s}` : t);
}
function Pt(i, e) {
  const t = fe(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function zt(i, e, t, s, n) {
  const o = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  };
  if (i?.connected === !1) return o;
  const r = "preferred" in e ? s?.[e.preferred] : void 0, a = t?.entities ?? (r ? [r] : Array.from(n).filter(([f, $]) => $ === void 0 ? e.domain !== "sensor" && G(e, f) : Ge(e, f, $)).map(([f]) => f)), c = a.map((f) => P(i?.states, f)), l = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const f of c) {
      const $ = Mt(i, f);
      if ($ !== void 0)
        return { value: $, compactValue: $, icon: l || e.icon, unavailable: !1 };
    }
    return o;
  }
  const u = a.map((f, $) => Pt(f, c[$])), h = u.includes(!0);
  if (!h && (!u.length || u.includes(void 0))) return o;
  const m = h ? e.icon : e.inactiveIcon;
  return {
    value: h ? e.active : e.inactive,
    compactValue: h ? e.compactActive : e.compactInactive,
    icon: l || m,
    statusIcon: l ? m : void 0,
    unavailable: !1
  };
}
const Re = 184;
function Me(i, e = !1) {
  return p`
    ${i.icon ? p`
      <span class="icon">
        ${e ? d : p`
          <ha-icon .icon=${i.icon}></ha-icon>
          ${i.statusIcon ? p`<ha-icon class="status" .icon=${i.statusIcon}></ha-icon>` : d}
        `}
      </span>
    ` : d}
    ${i.label ? p`<span class="label">${i.label}</span>` : d}
    ${i.value ? p`<bdi class="value">${i.value}</bdi>` : d}
  `;
}
class Nt extends M {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 }
  };
  config;
  homeAssistant;
  signature;
  viewportSize;
  observer;
  static getConfigElement() {
    return document.createElement(re);
  }
  static getStubConfig() {
    return { presentation: ae, show_doors: !0, show_windows: !0 };
  }
  set hass(e) {
    this.homeAssistant = e, this.refreshRoom();
  }
  setConfig(e) {
    this.config = Ue(e), this.refreshRoom();
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant, s = P(t?.areas, e.area), n = oe(t?.areas, e.area), o = e.name?.trim(), r = e.show_name === !1 ? void 0 : o || n || "Pièce", a = Ot(t, e.area), c = {
      presentation: e.presentation ?? ae,
      title: r,
      area: e.show_area !== !1 && n !== r ? n : void 0,
      metrics: tt(e).map((u) => {
        const h = e.metrics?.[u.key], m = zt(t, u, h, s, a);
        return {
          field: u.field,
          description: `${u.label} : ${m.value}`,
          variants: Tt(u, m, h)
        };
      })
    }, l = JSON.stringify(c);
    l !== this.signature && (this.signature = l, this.measuredLayout = void 0, this.room = c);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return Re / 50;
  }
  connectedCallback() {
    super.connectedCallback(), this.observeViewport();
  }
  disconnectedCallback() {
    this.observer?.disconnect(), this.observer = void 0, this.viewportSize = void 0, this.measuredLayout = void 0, super.disconnectedCallback();
  }
  firstUpdated() {
    this.observeViewport();
  }
  updated(e) {
    e.has("room") && this.measureLayout();
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const s = new ResizeObserver((n) => {
      if (this.observer === s) {
        for (const { target: o, contentRect: { width: r, height: a } } of n)
          o === e && (this.viewportSize = { width: r, height: a });
        this.measureLayout();
      }
    });
    this.observer = s, s.observe(e), s.observe(t);
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: s, area: n } = this.room, o = this.renderRoot.querySelectorAll(".measure-strip .metric-body");
    let r = 0;
    const a = e.map(({ variants: c }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: c.map(() => o[r++].offsetWidth + 1)
    }));
    this.measuredLayout = Ct(this.viewportSize, a, t, !!s, !!n);
  }
  render() {
    const e = this.room, t = this.measuredLayout;
    return Et("Noctis Room Card", p`
      <div class="measurements" aria-hidden="true">
        <div class="measure-strip">
          ${e?.metrics.map(({ variants: s }) => s.map((n) => p`
            <div class="metric-body">${Me(n, !0)}</div>
          `))}
        </div>
      </div>
      ${e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content">
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : d}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : d}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${xt({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: n }) => {
      const o = e.metrics[s], r = o.variants[n];
      return p`
                  <li class="metric" data-metric=${o.field} data-variant=${r.kind}
                      title=${o.description}>
                    <div class="metric-body" aria-hidden="true">${Me(r)}</div>
                    <span class="sr-only">${o.description}</span>
                  </li>`;
    })}
            </ul>
          ` : d}
        </div>
      ` : d}
    `);
  }
  static styles = [Ye, St, J`
    :host {
      --noctis-intrinsic-height: ${_(Re)}px;
    }

    .content {
      display: grid;
      align-content: center;
      gap: ${_(S.gap)}px;
      box-sizing: border-box;
      block-size: 100%;
      padding: ${_(S.padding)}px;
    }

    h2, .area {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      margin: 0;
    }

    h2 {
      font-size: 16px;
      line-height: ${_(S.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${_(S.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${_(S.gap)}px;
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
      block-size: ${_(S.metricHeight)}px;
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
  `];
}
const Ht = (i) => i.strings === void 0, Ut = {}, It = (i, e = Ut) => i._$AH = e;
const W = qe(class extends Fe {
  constructor(i) {
    if (super(i), i.type !== E.PROPERTY && i.type !== E.ATTRIBUTE && i.type !== E.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Ht(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === v || e === d) return e;
    const t = i.element, s = i.name;
    if (i.type === E.PROPERTY) {
      if (e === t[s]) return v;
    } else if (i.type === E.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(s)) return v;
    } else if (i.type === E.ATTRIBUTE && t.getAttribute(s) === e + "") return v;
    return It(i), e;
  }
});
function ne(i) {
  return Object.entries(i).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function O(i) {
  return i.currentTarget.value;
}
class Lt extends M {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  setConfig(e) {
    this.config = Ue(e);
  }
  updated() {
    for (const e of this.renderRoot.querySelectorAll("select[data-value]"))
      e.value = e.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, Xe(this, e);
  }
  changeText(e, t) {
    if (!this.config) return;
    const s = { ...this.config };
    t ? s[e] = t : delete s[e], this.changeConfig(s);
  }
  changeMetric(e, t, s) {
    if (!this.config) return;
    const n = { ...this.config.metrics }, o = { ...n[e] };
    s === void 0 ? Reflect.deleteProperty(o, t) : o[t] = s, Object.keys(o).length ? n[e] = o : delete n[e];
    const r = { ...this.config, metrics: n };
    Object.keys(n).length || delete r.metrics, this.changeConfig(r);
  }
  renderEntitySelection(e, t) {
    const s = Rt(this.hass, e), n = (a) => s.find((c) => c.id === a)?.label ?? `${a} (absente)`, o = e.domain === "binary_sensor", r = s.filter(({ id: a }) => !o || !t.includes(a));
    return p`
      ${o && t.length ? p`
        <ul class="selected">
          ${t.map((a) => p`
            <li>
              <span>${n(a)}</span>
              <button type="button" aria-label=${`Retirer ${a}`}
                @click=${(c) => {
      c.currentTarget.closest("fieldset")?.querySelector(".entity-select")?.focus(), this.changeMetric(e.key, "entities", t.filter((l) => l !== a));
    }}>
                Retirer
              </button>
            </li>
          `)}
        </ul>
      ` : d}
      <label class="control">
        <span>${o ? "Ajouter une entité" : "Entité"}</span>
        <select class="entity-select" data-value=${o ? "" : t[0] ?? ""} @change=${(a) => {
      const c = O(a);
      (!o || c) && this.changeMetric(e.key, "entities", o ? [...t, c] : c ? [c] : []);
    }}>
          <option value="" ?disabled=${o}>${o ? "Choisir une entité" : "Aucune entité"}</option>
          ${!o && t[0] && !s.some(({ id: a }) => a === t[0]) ? p`<option value=${t[0]}>${n(t[0])}</option>` : d}
          ${r.map(({ id: a, label: c }) => p`<option value=${a}>${c}</option>`)}
        </select>
      </label>
    `;
  }
  renderMetric(e, t) {
    const { key: s, label: n, field: o } = t, r = e.metrics?.[s], a = r?.mode ?? "auto", c = r?.entities !== void 0;
    return p`
      <fieldset>
        <legend>${n}</legend>
        <label><input type="checkbox" .checked=${W(Ie(e, t))}
          @change=${(l) => this.changeConfig({
      ...e,
      [o]: l.currentTarget.checked
    })}> Afficher ${n.toLocaleLowerCase("fr")}</label>
        <label class="control">
          <span>Source des entités</span>
          <select data-value=${c ? "manual" : "auto"} @change=${(l) => {
      this.changeMetric(s, "entities", O(l) === "manual" ? [] : void 0);
    }}>
            <option value="auto">Automatique (zone)</option>
            <option value="manual">Sélection manuelle</option>
          </select>
        </label>
        ${c ? this.renderEntitySelection(t, r.entities ?? []) : d}
        <label class="control">
          <span>Mode de rendu</span>
          <select data-value=${a} @change=${(l) => this.changeMetric(s, "mode", O(l))}>
            ${ne(Ne)}
          </select>
        </label>
        <label class="control">
          <span>Contenu</span>
          <select data-value=${r?.content ?? "text"} ?disabled=${a === "value" || a === "icon" || a === "hidden"}
            @change=${(l) => this.changeMetric(s, "content", O(l))}>
            ${ne(He)}
          </select>
        </label>
        <label class="control">
          <span>Icône personnalisée</span>
          <input .value=${W(r?.icon ?? "")} placeholder=${t.icon}
            @change=${(l) => {
      const u = l.currentTarget.value.trim();
      this.changeMetric(s, "icon", u || void 0);
    }}>
        </label>
      </fieldset>
    `;
  }
  render() {
    const e = this.config;
    if (!e) return d;
    const t = this.hass?.areas, s = Object.keys(t ?? {}).flatMap((a) => {
      const c = oe(t, a);
      return c ? [{ id: a, name: c }] : [];
    }).sort((a, c) => a.name.localeCompare(c.name)), n = e.area && !oe(t, e.area), { manual: o, ...r } = ze;
    return p`
      <div class="fields">
        <label for="area">Zone</label>
        <select id="area" data-value=${e.area ?? ""} @change=${(a) => this.changeText("area", O(a))}>
          <option value="">Aucune zone</option>
          ${n ? p`<option value=${e.area}>Zone indisponible</option>` : d}
          ${s.map(({ id: a, name: c }) => p`<option value=${a}>${c}</option>`)}
        </select>
        ${s.length === 0 ? p`<small>Aucune zone disponible.</small>` : d}

        <label for="name">Nom</label>
        <input id="name" .value=${W(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
          @input=${(a) => this.changeText("name", a.currentTarget.value)}>
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([a, c]) => p`
            <label><input type="checkbox" .checked=${W(e[a] !== !1)}
              @change=${(l) => this.changeConfig({
      ...e,
      [a]: l.currentTarget.checked
    })}> ${c}</label>
          `)}

        <label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? ae}
          aria-describedby="presentation-help" @change=${(a) => this.changeConfig({
      ...e,
      presentation: O(a)
    })}>
          ${ne(r)}
          ${e.presentation === "manual" ? p`<option value="manual">${o}</option>` : d}
        </select>
        <small id="presentation-help">
          Lovelace définit les dimensions. Le rendu s’adapte à la place disponible.
          Les modes Valeur seule et Icône seule fixent le contenu affiché.
        </small>
        ${Z.map((a) => this.renderMetric(e, a))}
      </div>
    `;
  }
  static styles = [Ye, J`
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
      border: 1px solid var(--noctis-border);
      border-radius: 6px;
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
customElements.get(re) || customElements.define(re, Lt);
customElements.get(I) || customElements.define(I, Nt);
const Pe = window.customCards ??= [];
Pe.some(({ type: i }) => i === I) || Pe.push({
  type: I,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant, en lecture seule et en présentation adaptative.",
  preview: !0
});
