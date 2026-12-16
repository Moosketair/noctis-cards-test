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
function x(s) {
  return s !== null && typeof s == "object" && !Array.isArray(s);
}
function _(s, e) {
  return e && s && Object.hasOwn(s, e) ? s[e] : void 0;
}
function ye(s, e) {
  const t = _(s, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function Rt(s, e) {
  s.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const ce = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône seule",
  hidden: "Masqué"
}, ot = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function rt(s, e) {
  if (!x(s)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: i } = s;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(ce, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (i !== void 0 && typeof i != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
}
const B = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, at = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, ct = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, P = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, Z = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function C(s, e) {
  return typeof e == "string" && e.startsWith(`${s}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function zt(s) {
  const { lighting: e, climate: t } = s;
  for (const [i, n, o, r] of [
    [e, at, P, "Éclairages"],
    [t, ct, Z, "Chauffage / climatisation"]
  ])
    if (i !== void 0) {
      if (!x(i) || ["enabled", ...Object.keys(n)].some(
        (c) => i[c] !== void 0 && typeof i[c] != "boolean"
      )) throw new Error(`Réglages invalides : ${r}.`);
      if (i.readings !== void 0) {
        if (!x(i.readings)) throw new Error(`Réglages d’affichage invalides : ${r}.`);
        for (const [c, a] of Object.entries(i.readings)) {
          if (!Object.hasOwn(o, c)) throw new Error(`Information inconnue : ${c}.`);
          rt(a, c);
        }
      }
    }
  if (x(e) && (e.global_entity !== void 0 && !C("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((i) => !C("light", i))))) throw new Error("Sélection d’éclairages invalide.");
  if (x(t) && (t.entity !== void 0 && !C("climate", t.entity) || t.modes !== void 0 && (!x(t.modes) || Object.entries(t.modes).some(
    ([i, n]) => !Object.hasOwn(B, i) || typeof n != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const Y = "noctis-room-card", He = `custom:${Y}`, we = "noctis-room-card-editor", G = [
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
], lt = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, Ae = "auto", Pt = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function te(s, e) {
  return e.startsWith(`${s.domain}.`) || "coverClasses" in s && e.startsWith("cover.");
}
function dt(s) {
  if (!x(s) || s.type !== He)
    throw new Error(`Type de carte attendu : ${He}.`);
  for (const t of ["name", "area"])
    if (s[t] != null && typeof s[t] != "string")
      throw new Error(`Le champ ${t} doit être un texte.`);
  if (s.presentation !== void 0 && (typeof s.presentation != "string" || !Object.hasOwn(lt, s.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const t of ["show_name", "show_area", ...G.map(({ field: i }) => i)])
    if (s[t] !== void 0 && typeof s[t] != "boolean")
      throw new Error(`Le champ ${t} doit être un booléen.`);
  if (s.metrics !== void 0) {
    if (!x(s.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const t of G) {
      const i = s.metrics[t.key];
      if (i === void 0) continue;
      if (!x(i)) throw new Error(`Réglages invalides : ${t.label}.`);
      if (rt(i, t.label), i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(ot, i.content)))
        throw new Error(`Contenu invalide : ${t.label}.`);
      if (ke(t) && i.precision !== void 0 && (typeof i.precision != "number" || !Number.isInteger(i.precision) || i.precision < 0 || i.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const n = i.entities;
      if (n !== void 0 && (!Array.isArray(n) || t.domain === "sensor" && n.length > 1 || n.some((o) => typeof o != "string" || !Pt.test(o) || !te(t, o))))
        throw new Error(`Sélection d’entités invalide : ${t.label}.`);
    }
  }
  zt(s);
  const e = { ...s };
  return s.name == null && delete e.name, s.area == null && delete e.area, e;
}
function ke(s) {
  return s.key === "temperature";
}
function Nt(s) {
  return G.filter((e) => xe(s, e) && s.metrics?.[e.key]?.mode !== "hidden");
}
function xe(s, { key: e, field: t }) {
  return s[t] ?? (e !== "doors" && e !== "windows");
}
const le = globalThis, Me = le.ShadowRoot && (le.ShadyCSS === void 0 || le.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Oe = /* @__PURE__ */ Symbol(), qe = /* @__PURE__ */ new WeakMap();
let ut = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== Oe) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Me && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = qe.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && qe.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const E = (s) => new ut(typeof s == "string" ? s : s + "", void 0, Oe), ie = (s, ...e) => {
  const t = s.length === 1 ? s[0] : e.reduce((i, n, o) => i + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + s[o + 1], s[0]);
  return new ut(t, s, Oe);
}, It = (s, e) => {
  if (Me) s.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), n = le.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = t.cssText, s.appendChild(i);
  }
}, Ue = Me ? (s) => s : (s) => s instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return E(t);
})(s) : s;
const { is: Lt, defineProperty: Ht, getOwnPropertyDescriptor: qt, getOwnPropertyNames: Ut, getOwnPropertySymbols: jt, getPrototypeOf: Bt } = Object, he = globalThis, je = he.trustedTypes, Dt = je ? je.emptyScript : "", Vt = he.reactiveElementPolyfillSupport, K = (s, e) => s, Ee = { toAttribute(s, e) {
  switch (e) {
    case Boolean:
      s = s ? Dt : null;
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
} }, ht = (s, e) => !Lt(s, e), Be = { attribute: !0, type: String, converter: Ee, reflect: !1, useDefault: !1, hasChanged: ht };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), he.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let U = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Be) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), n = this.getPropertyDescriptor(e, i, t);
      n !== void 0 && Ht(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: n, set: o } = qt(this.prototype, e) ?? { get() {
      return this[t];
    }, set(r) {
      this[t] = r;
    } };
    return { get: n, set(r) {
      const c = n?.call(this);
      o?.call(this, r), this.requestUpdate(e, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Be;
  }
  static _$Ei() {
    if (this.hasOwnProperty(K("elementProperties"))) return;
    const e = Bt(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(K("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(K("properties"))) {
      const t = this.properties, i = [...Ut(t), ...jt(t)];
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
      for (const n of i) t.unshift(Ue(n));
    } else e !== void 0 && t.push(Ue(e));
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
    return It(e, this.constructor.elementStyles), e;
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
      const o = (i.converter?.toAttribute !== void 0 ? i.converter : Ee).toAttribute(t, i.type);
      this._$Em = e, o == null ? this.removeAttribute(n) : this.setAttribute(n, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const o = i.getPropertyOptions(n), r = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : Ee;
      this._$Em = n;
      const c = r.fromAttribute(t, o.type);
      this[n] = c ?? this._$Ej?.get(n) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, n = !1, o) {
    if (e !== void 0) {
      const r = this.constructor;
      if (n === !1 && (o = this[e]), i ??= r.getPropertyOptions(e), !((i.hasChanged ?? ht)(o, t) || i.useDefault && i.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: n, wrapped: o }, r) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, r ?? t ?? this[e]), o !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), n === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [n, o] of i) {
        const { wrapped: r } = o, c = this[n];
        r !== !0 || this._$AL.has(n) || c === void 0 || this.C(n, void 0, o, c);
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
U.elementStyles = [], U.shadowRootOptions = { mode: "open" }, U[K("elementProperties")] = /* @__PURE__ */ new Map(), U[K("finalized")] = /* @__PURE__ */ new Map(), Vt?.({ ReactiveElement: U }), (he.reactiveElementVersions ??= []).push("2.1.2");
const Te = globalThis, De = (s) => s, de = Te.trustedTypes, Ve = de ? de.createPolicy("lit-html", { createHTML: (s) => s }) : void 0, pt = "$lit$", T = `lit$${Math.random().toFixed(9).slice(2)}$`, mt = "?" + T, Ft = `<${mt}>`, L = document, Q = () => L.createComment(""), X = (s) => s === null || typeof s != "object" && typeof s != "function", Re = Array.isArray, Wt = (s) => Re(s) || typeof s?.[Symbol.iterator] == "function", $e = `[ 	
\f\r]`, W = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Fe = /-->/g, We = />/g, R = RegExp(`>|${$e}(?:([^\\s"'>=/]+)(${$e}*=${$e}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Je = /'/g, Ze = /"/g, ft = /^(?:script|style|textarea|title)$/i, Jt = (s) => (e, ...t) => ({ _$litType$: s, strings: e, values: t }), g = Jt(1), w = /* @__PURE__ */ Symbol.for("lit-noChange"), m = /* @__PURE__ */ Symbol.for("lit-nothing"), Ke = /* @__PURE__ */ new WeakMap(), N = L.createTreeWalker(L, 129);
function gt(s, e) {
  if (!Re(s) || !s.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ve !== void 0 ? Ve.createHTML(e) : e;
}
const Zt = (s, e) => {
  const t = s.length - 1, i = [];
  let n, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = W;
  for (let c = 0; c < t; c++) {
    const a = s[c];
    let l, h, u = -1, p = 0;
    for (; p < a.length && (r.lastIndex = p, h = r.exec(a), h !== null); ) p = r.lastIndex, r === W ? h[1] === "!--" ? r = Fe : h[1] !== void 0 ? r = We : h[2] !== void 0 ? (ft.test(h[2]) && (n = RegExp("</" + h[2], "g")), r = R) : h[3] !== void 0 && (r = R) : r === R ? h[0] === ">" ? (r = n ?? W, u = -1) : h[1] === void 0 ? u = -2 : (u = r.lastIndex - h[2].length, l = h[1], r = h[3] === void 0 ? R : h[3] === '"' ? Ze : Je) : r === Ze || r === Je ? r = R : r === Fe || r === We ? r = W : (r = R, n = void 0);
    const d = r === R && s[c + 1].startsWith("/>") ? " " : "";
    o += r === W ? a + Ft : u >= 0 ? (i.push(l), a.slice(0, u) + pt + a.slice(u) + T + d) : a + T + (u === -2 ? c : d);
  }
  return [gt(s, o + (s[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class ee {
  constructor({ strings: e, _$litType$: t }, i) {
    let n;
    this.parts = [];
    let o = 0, r = 0;
    const c = e.length - 1, a = this.parts, [l, h] = Zt(e, t);
    if (this.el = ee.createElement(l, i), N.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (n = N.nextNode()) !== null && a.length < c; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const u of n.getAttributeNames()) if (u.endsWith(pt)) {
          const p = h[r++], d = n.getAttribute(u).split(T), f = /([.?@])?(.*)/.exec(p);
          a.push({ type: 1, index: o, name: f[2], strings: d, ctor: f[1] === "." ? Yt : f[1] === "?" ? Gt : f[1] === "@" ? Qt : pe }), n.removeAttribute(u);
        } else u.startsWith(T) && (a.push({ type: 6, index: o }), n.removeAttribute(u));
        if (ft.test(n.tagName)) {
          const u = n.textContent.split(T), p = u.length - 1;
          if (p > 0) {
            n.textContent = de ? de.emptyScript : "";
            for (let d = 0; d < p; d++) n.append(u[d], Q()), N.nextNode(), a.push({ type: 2, index: ++o });
            n.append(u[p], Q());
          }
        }
      } else if (n.nodeType === 8) if (n.data === mt) a.push({ type: 2, index: o });
      else {
        let u = -1;
        for (; (u = n.data.indexOf(T, u + 1)) !== -1; ) a.push({ type: 7, index: o }), u += T.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const i = L.createElement("template");
    return i.innerHTML = e, i;
  }
}
function D(s, e, t = s, i) {
  if (e === w) return e;
  let n = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const o = X(e) ? void 0 : e._$litDirective$;
  return n?.constructor !== o && (n?._$AO?.(!1), o === void 0 ? n = void 0 : (n = new o(s), n._$AT(s, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = n : t._$Cl = n), n !== void 0 && (e = D(s, n._$AS(s, e.values), n, i)), e;
}
class Kt {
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
    const { el: { content: t }, parts: i } = this._$AD, n = (e?.creationScope ?? L).importNode(t, !0);
    N.currentNode = n;
    let o = N.nextNode(), r = 0, c = 0, a = i[0];
    for (; a !== void 0; ) {
      if (r === a.index) {
        let l;
        a.type === 2 ? l = new V(o, o.nextSibling, this, e) : a.type === 1 ? l = new a.ctor(o, a.name, a.strings, this, e) : a.type === 6 && (l = new Xt(o, this, e)), this._$AV.push(l), a = i[++c];
      }
      r !== a?.index && (o = N.nextNode(), r++);
    }
    return N.currentNode = L, n;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class V {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, i, n) {
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = n, this._$Cv = n?.isConnected ?? !0;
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
    e = D(this, e, t), X(e) ? e === m || e == null || e === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : e !== this._$AH && e !== w && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Wt(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== m && X(this._$AH) ? this._$AA.nextSibling.data = e : this.T(L.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, n = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = ee.createElement(gt(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === n) this._$AH.p(t);
    else {
      const o = new Kt(n, this), r = o.u(this.options);
      o.p(t), this.T(r), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = Ke.get(e.strings);
    return t === void 0 && Ke.set(e.strings, t = new ee(e)), t;
  }
  k(e) {
    Re(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, n = 0;
    for (const o of e) n === t.length ? t.push(i = new V(this.O(Q()), this.O(Q()), this, this.options)) : i = t[n], i._$AI(o), n++;
    n < t.length && (this._$AR(i && i._$AB.nextSibling, n), t.length = n);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const i = De(e).nextSibling;
      De(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class pe {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, n, o) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = e, this.name = t, this._$AM = n, this.options = o, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = m;
  }
  _$AI(e, t = this, i, n) {
    const o = this.strings;
    let r = !1;
    if (o === void 0) e = D(this, e, t, 0), r = !X(e) || e !== this._$AH && e !== w, r && (this._$AH = e);
    else {
      const c = e;
      let a, l;
      for (e = o[0], a = 0; a < o.length - 1; a++) l = D(this, c[i + a], t, a), l === w && (l = this._$AH[a]), r ||= !X(l) || l !== this._$AH[a], l === m ? e = m : e !== m && (e += (l ?? "") + o[a + 1]), this._$AH[a] = l;
    }
    r && !n && this.j(e);
  }
  j(e) {
    e === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Yt extends pe {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === m ? void 0 : e;
  }
}
class Gt extends pe {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== m);
  }
}
class Qt extends pe {
  constructor(e, t, i, n, o) {
    super(e, t, i, n, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = D(this, e, t, 0) ?? m) === w) return;
    const i = this._$AH, n = e === m && i !== m || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, o = e !== m && (i === m || n);
    n && this.element.removeEventListener(this.name, this, i), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Xt {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    D(this, e);
  }
}
const ei = { I: V }, ti = Te.litHtmlPolyfillSupport;
ti?.(ee, V), (Te.litHtmlVersions ??= []).push("3.3.3");
const ii = (s, e, t) => {
  const i = t?.renderBefore ?? e;
  let n = i._$litPart$;
  if (n === void 0) {
    const o = t?.renderBefore ?? null;
    i._$litPart$ = n = new V(e.insertBefore(Q(), o), o, void 0, t ?? {});
  }
  return n._$AI(s), n;
};
const ze = globalThis;
let j = class extends U {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ii(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return w;
  }
};
j._$litElement$ = !0, j.finalized = !0, ze.litElementHydrateSupport?.({ LitElement: j });
const si = ze.litElementPolyfillSupport;
si?.({ LitElement: j });
(ze.litElementVersions ??= []).push("4.2.2");
const O = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Pe = (s) => (...e) => ({ _$litDirective$: s, values: e });
let Ne = class {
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
const bt = "important", ni = " !" + bt, ve = Pe(class extends Ne {
  constructor(s) {
    if (super(s), s.type !== O.ATTRIBUTE || s.name !== "style" || s.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const o = typeof n == "string" && n.endsWith(ni);
        i.includes("-") || o ? t.setProperty(i, o ? n.slice(0, -11) : n, o ? bt : "") : t[i] = n;
      }
    }
    return w;
  }
});
function oi(s, e) {
  return g`
    <ha-card>
      <div class="viewport" role="group" aria-label=${s}>${e}</div>
    </ha-card>
  `;
}
const ri = ie`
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
`, $t = ie`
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
`, y = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function ai({ width: s, height: e }, t, i, n, o) {
  const { padding: r, gap: c, titleHeight: a, areaHeight: l, metricHeight: h } = y, u = s - 2 * r, p = e - 2 * r, d = Math.max(0, Math.floor((p + c) / (h + c))), f = i === "vertical" || i === "manual", b = (v) => {
    const A = (u - (v - 1) * c) / v, k = t.flatMap(({ widths: ge }, be) => {
      const Le = ge.findIndex((Tt) => Tt <= A);
      return Le < 0 ? [] : [{ index: be, variant: Le }];
    }).slice(0, v * d), ne = Math.min(v, Math.max(1, k.length)), F = Math.ceil(k.length / ne);
    let H = p - F * h - Math.max(0, F - 1) * c;
    const me = a + (k.length ? c : 0), fe = n && u >= 28 && H >= me;
    fe && (H -= me);
    const Mt = l + (fe || k.length ? c : 0), Ot = o && u >= 28 && H >= Mt;
    return {
      columns: ne,
      visible: k,
      showTitle: fe,
      showArea: Ot,
      degradation: k.reduce((ge, { variant: be }) => ge + be, 0)
    };
  };
  let $ = b(1);
  for (let v = 2; v <= t.length; v++) {
    const A = b(v), k = A.visible.length - $.visible.length, ne = Number(A.showTitle) - Number($.showTitle), F = (A.columns - $.columns) * (f ? -1 : 1), H = $.degradation - A.degradation;
    (k || ne || (i === "auto" ? H || F : F || H) || Number(A.showArea) - Number($.showArea)) > 0 && ($ = A);
  }
  return $;
}
function ue(s, e = !1, t = "") {
  return g`
    ${s.icon ? g`
      <span class="icon">
        ${e ? m : g`
          <ha-icon .icon=${s.icon}></ha-icon>
          ${s.statusIcon ? g`<ha-icon class="status" .icon=${s.statusIcon}></ha-icon>` : m}
        `}
      </span>
    ` : m}
    ${s.label ? g`<span class="label">${s.label}${s.value ? t : ""}</span>` : m}
    ${s.value ? g`<bdi class="value">${s.value}</bdi>` : m}
  `;
}
function Ce(s, e, t) {
  const i = t?.content ?? "text", n = t?.mode ?? "auto", o = { icon: e.icon, statusIcon: e.statusIcon };
  if (n === "value")
    return oe(e);
  if (n === "icon" || i === "icon")
    return s.domain === "sensor" ? [...oe(e).map((h) => ({ ...h, ...o })), ...oe(e)] : [{ kind: "icon", ...o }];
  const r = [], c = { kind: "full", label: s.label, value: e.value }, a = { kind: "compact", label: s.compactLabel, value: e.compactValue };
  i === "both" && n !== "compact" && r.push({ ...c, ...o }), n === "full" && r.push(c), i === "both" && r.push({ ...a, ...o }), n === "auto" && r.push(c), r.push(a);
  const l = oe(e);
  return i === "both" && s.domain === "sensor" && r.push(...l.map((h) => ({ ...h, ...o }))), r.push(...l), i === "both" && s.domain !== "sensor" && r.push({ kind: "icon", ...o }), r;
}
function oe(s) {
  const e = [{ kind: "value", value: s.value }];
  return s.compactValue !== s.value && e.push({ kind: "value", value: s.compactValue }), e;
}
function se(s) {
  if (!x(s) || typeof s.state != "string")
    return;
  const e = s.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Ye = /* @__PURE__ */ new WeakMap();
function vt(s, e) {
  const t = s?.entities;
  if (!t || !e || !_(s.areas, e)) return [];
  let i = Ye.get(t);
  if (!i || i.devices !== s.devices) {
    const n = /* @__PURE__ */ new Map();
    for (const o of Object.keys(t).sort()) {
      const r = t[o];
      if (!r || r.hidden || r.entity_category || !/^(sensor|binary_sensor|cover|light)\./.test(o)) continue;
      const c = r.area_id || _(s.devices, r.device_id)?.area_id;
      if (!c) continue;
      const a = n.get(c);
      a ? a.push(o) : n.set(c, [o]);
    }
    i = { devices: s.devices, ids: n }, Ye.set(t, i);
  }
  return i.ids.get(e) ?? [];
}
function ci(s, e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of vt(s, e)) {
    if (i.startsWith("light.")) continue;
    const n = _(s?.states, i), o = n?.attributes.device_class;
    typeof o == "string" && o ? t.set(i, o) : se(n) === void 0 && t.set(i, void 0);
  }
  return t;
}
function _t(s, e, t) {
  return te(s, e) ? (e.startsWith("cover.") && "coverClasses" in s ? s.coverClasses : s.classes).some((n) => n === t) : !1;
}
function li(s, e) {
  return Object.entries(s?.states ?? {}).flatMap(([t, i]) => {
    if (!i || !te(e, t)) return [];
    const n = i.attributes.friendly_name;
    return [{
      id: t,
      label: typeof n == "string" && n !== t ? `${n} (${t})` : t,
      matching: _t(e, t, i.attributes.device_class)
    }];
  }).sort((t, i) => Number(i.matching) - Number(t.matching) || t.label.localeCompare(i.label));
}
function yt(s, e, t, i) {
  const n = new Intl.NumberFormat(s?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof i == "string" && i ? `${n} ${i}` : n;
}
function di(s, e, t) {
  const i = se(e);
  if (!e || i === void 0 || !Number.isFinite(Number(i))) return;
  const n = e.attributes.unit_of_measurement;
  return t !== void 0 ? yt(s, Number(i), t, n) : s?.formatEntityState?.(e) || (typeof n == "string" && n ? `${i} ${n}` : i);
}
function ui(s, e) {
  const t = se(e);
  if (s.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function hi(s, e, t, i, n) {
  const o = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  };
  if (s?.connected === !1) return o;
  const r = "preferred" in e ? i?.[e.preferred] : void 0, c = t?.entities ?? (r ? [r] : Array.from(n).filter(([d, f]) => f === void 0 ? e.domain !== "sensor" && te(e, d) : _t(e, d, f)).map(([d]) => d)), a = c.map((d) => _(s?.states, d)), l = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const d of a) {
      const f = di(s, d, ke(e) ? t?.precision ?? 1 : void 0);
      if (f !== void 0)
        return { value: f, compactValue: f, icon: l || e.icon, unavailable: !1 };
    }
    return o;
  }
  const h = c.map((d, f) => ui(d, a[f])), u = h.includes(!0);
  if (!u && (!h.length || h.includes(void 0))) return o;
  const p = u ? e.icon : e.inactiveIcon;
  return {
    value: u ? e.active : e.inactive,
    compactValue: u ? e.compactActive : e.compactInactive,
    icon: l || p,
    statusIcon: l ? p : void 0,
    unavailable: !1
  };
}
const { I: pi } = ei, Ge = (s) => s, mi = (s) => s.strings === void 0, Qe = () => document.createComment(""), J = (s, e, t) => {
  const i = s._$AA.parentNode, n = e === void 0 ? s._$AB : e._$AA;
  if (t === void 0) {
    const o = i.insertBefore(Qe(), n), r = i.insertBefore(Qe(), n);
    t = new pi(o, r, s, s.options);
  } else {
    const o = t._$AB.nextSibling, r = t._$AM, c = r !== s;
    if (c) {
      let a;
      t._$AQ?.(s), t._$AM = s, t._$AP !== void 0 && (a = s._$AU) !== r._$AU && t._$AP(a);
    }
    if (o !== n || c) {
      let a = t._$AA;
      for (; a !== o; ) {
        const l = Ge(a).nextSibling;
        Ge(i).insertBefore(a, n), a = l;
      }
    }
  }
  return t;
}, z = (s, e, t = s) => (s._$AI(e, t), s), fi = {}, wt = (s, e = fi) => s._$AH = e, gi = (s) => s._$AH, _e = (s) => {
  s._$AR(), s._$AA.remove();
};
const Xe = (s, e, t) => {
  const i = /* @__PURE__ */ new Map();
  for (let n = e; n <= t; n++) i.set(s[n], n);
  return i;
}, et = Pe(class extends Ne {
  constructor(s) {
    if (super(s), s.type !== O.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(s, e, t) {
    let i;
    t === void 0 ? t = e : e !== void 0 && (i = e);
    const n = [], o = [];
    let r = 0;
    for (const c of s) n[r] = i ? i(c, r) : r, o[r] = t(c, r), r++;
    return { values: o, keys: n };
  }
  render(s, e, t) {
    return this.dt(s, e, t).values;
  }
  update(s, [e, t, i]) {
    const n = gi(s), { values: o, keys: r } = this.dt(e, t, i);
    if (!Array.isArray(n)) return this.ut = r, o;
    const c = this.ut ??= [], a = [];
    let l, h, u = 0, p = n.length - 1, d = 0, f = o.length - 1;
    for (; u <= p && d <= f; ) if (n[u] === null) u++;
    else if (n[p] === null) p--;
    else if (c[u] === r[d]) a[d] = z(n[u], o[d]), u++, d++;
    else if (c[p] === r[f]) a[f] = z(n[p], o[f]), p--, f--;
    else if (c[u] === r[f]) a[f] = z(n[u], o[f]), J(s, a[f + 1], n[u]), u++, f--;
    else if (c[p] === r[d]) a[d] = z(n[p], o[d]), J(s, n[u], n[p]), p--, d++;
    else if (l === void 0 && (l = Xe(r, d, f), h = Xe(c, u, p)), l.has(c[u])) if (l.has(c[p])) {
      const b = h.get(r[d]), $ = b !== void 0 ? n[b] : null;
      if ($ === null) {
        const v = J(s, n[u]);
        z(v, o[d]), a[d] = v;
      } else a[d] = z($, o[d]), J(s, n[u], $), n[b] = null;
      d++;
    } else _e(n[p]), p--;
    else _e(n[u]), u++;
    for (; d <= f; ) {
      const b = J(s, a[f + 1]);
      z(b, o[d]), a[d++] = b;
    }
    for (; u <= p; ) {
      const b = n[u++];
      b !== null && _e(b);
    }
    return this.ut = r, wt(s, a), w;
  }
});
function I(s, e, t, i, n = i, o) {
  if (t?.mode === "hidden") return;
  const r = t?.icon?.trim(), c = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, a = {
    value: i,
    compactValue: n,
    icon: r || o || e.icon,
    statusIcon: r ? o : void 0,
    unavailable: i === "Indisponible"
  };
  a.unavailable && (a.icon = "mdi:help-circle-outline");
  const l = { ...t, content: r ? "both" : "text" }, [h] = Ce(c, a, l), [u] = !t?.mode || t.mode === "auto" ? Ce(c, a, { ...l, mode: "compact" }) : [h];
  s.readings.push({ description: `${c.label} : ${i}`, normal: h, narrow: u });
}
const bi = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Ie = ["hs", "xy", "rgb", "rgbw", "rgbww"], re = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, $i = { cool: "mdi:snowflake", heat: "mdi:fire", off: "mdi:power-off" };
function S(s) {
  return typeof s == "number" && Number.isFinite(s) ? s : void 0;
}
function At(s) {
  return Array.isArray(s) ? s.filter((e) => typeof e == "string") : [];
}
function xt(s, e, t, i, n, o) {
  const r = S(i), c = S(n);
  if (r === void 0 || c === void 0 || c < r) return;
  const a = S(t);
  return { type: "number", key: s, label: e, value: a !== void 0 && a >= r && a <= c ? a : void 0, min: r, max: c, step: o };
}
function Se(s) {
  return Array.isArray(s) && s.length === 3 && s.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? s : void 0;
}
function tt(s) {
  return `#${s.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function vi(s, e) {
  const t = String(s.attributes.color_mode), i = Se(e), n = Se(s.attributes.rgb_color);
  if (s.state !== "on" || !Ie.includes(t) || !i || !n) return !1;
  const o = t === "hs" || t === "xy", r = (l) => o ? Math.max(...l) / 255 : 1, c = r(n), a = r(i);
  return c > 0 && a > 0 && n.every(
    (l, h) => Math.abs(l / c - i[h] / a) <= 2
  );
}
function _i(s) {
  return s === "off" ? "Arrêt" : Object.hasOwn(B, s) ? B[s] : s;
}
function Et(s, e, t) {
  const i = t.global_entity, n = [...new Set(t.entities ?? vt(s, e))].filter((o) => o !== i && C("light", o)).map((o) => ({ id: o, global: !1 }));
  return C("light", i) && n.unshift({ id: i, global: !0 }), n;
}
function Ct(s) {
  const e = At(s?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => bi.includes(t)),
      show_color: e.some((t) => Ie.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function St(s) {
  const e = Array.isArray(s?.attributes.hvac_modes) ? At(s.attributes.hvac_modes) : void 0, t = S(s?.attributes.supported_features), i = (n) => t === void 0 ? void 0 : !!(t & n);
  return {
    modes: e,
    single: i(re.targetTemperature),
    range: i(re.targetRange),
    on: i(re.turnOn),
    off: i(re.turnOff)
  };
}
function yi(s, e, t) {
  const i = e.attributes, n = Ct(e), o = e.state === "on", r = o ? "Allumé" : "Éteint", c = s.readings?.power;
  if (I(
    t,
    P.power,
    c,
    r,
    r,
    o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), s.show_power !== !1) {
    const a = c?.mode === "hidden" ? ["on", "off"] : [o ? "off" : "on"];
    for (const l of a)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (h) => h.state === l
      });
  }
  if (n?.show_brightness) {
    const a = S(i.brightness), l = a === void 0 ? void 0 : Math.max(1, Math.round(a * 100 / 255));
    e.state === "on" && l !== void 0 && I(t, P.brightness, s.readings?.brightness, `${l} %`), s.show_brightness !== !1 && t.commands.push({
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
        value: s.readings?.brightness?.mode === "hidden" ? void 0 : l
      }],
      confirmed: (h, u) => h.state === "on" && typeof u.brightness_pct == "number" && Math.abs((S(h.attributes.brightness) ?? -255) - u.brightness_pct * 255 / 100) <= 1
    });
  }
  if (n?.show_color) {
    const a = Ie.includes(String(i.color_mode)) ? Se(i.rgb_color) : void 0;
    e.state === "on" && a && I(t, P.color, s.readings?.color, tt(a)), s.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: a && s.readings?.color?.mode !== "hidden" ? tt(a) : void 0
      }],
      confirmed: (l, h) => vi(l, h.rgb_color)
    });
  }
  if (n?.show_color_temperature) {
    const a = i.color_mode === "color_temp" ? S(i.color_temp_kelvin) : void 0, l = xt(
      "color_temp_kelvin",
      "Température de couleur (K)",
      s.readings?.color_temperature?.mode === "hidden" ? void 0 : a,
      i.min_color_temp_kelvin,
      i.max_color_temp_kelvin,
      1
    );
    e.state === "on" && a !== void 0 && I(t, P.color_temperature, s.readings?.color_temperature, `${a} K`), s.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (h, u) => h.state === "on" && h.attributes.color_mode === "color_temp" && h.attributes.color_temp_kelvin === u.color_temp_kelvin
    });
  }
}
function wi(s, e, t, i, n) {
  const o = i.attributes, r = St(i), c = r.modes ?? [], a = r.range && (!r.single || i.state === "heat_cool"), l = typeof o.temperature_unit == "string" ? o.temperature_unit : s?.config?.unit_system?.temperature, h = (d) => {
    const f = S(o[d]);
    return f === void 0 ? "Indisponible" : yt(s, f, t, l);
  }, u = e.show_mode !== !1 && e.readings?.mode?.mode !== "hidden", p = e.show_target_temperature !== !1 && e.readings?.target_temperature?.mode !== "hidden";
  if (u) {
    const d = _i(i.state), f = _($i, i.state);
    I(n, Z.mode, e.readings?.mode, d, d, f);
  }
  if (e.show_current_temperature !== !1 && I(n, Z.current_temperature, e.readings?.current_temperature, h("current_temperature")), p && (a || r.single) && I(n, Z.target_temperature, e.readings?.target_temperature, a ? `${h("target_temp_low")} – ${h("target_temp_high")}` : h("temperature")), e.show_turn_on !== !1 && (!u || i.state === "off") && r.on && n.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (d) => d.state !== "off"
  }), e.show_turn_off !== !1 && (!u || i.state !== "off") && (r.off || c.includes("off"))) {
    const d = r.off;
    n.commands.push({
      key: "off",
      label: "Arrêt",
      service: d ? "turn_off" : "set_hvac_mode",
      data: d ? void 0 : { hvac_mode: "off" },
      confirmed: (f) => f.state === "off"
    });
  }
  for (const [d, f] of Object.entries(B))
    !c.includes(d) || e.modes?.[d] === !1 || n.commands.push({
      key: `mode_${d}`,
      label: f,
      service: "set_hvac_mode",
      data: { hvac_mode: d },
      pressed: u ? i.state === d : void 0,
      confirmed: (b) => b.state === d
    });
  if (e.show_setpoint !== !1 && (a || r.single)) {
    const d = S(o.target_temp_step), b = (a ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: $, label: v }) => xt(
      $,
      l ? `${v} (${l})` : v,
      p ? o[$] : void 0,
      o.min_temp,
      o.max_temp,
      d !== void 0 && d > 0 ? d : "any"
    ));
    b.every(($) => $ !== void 0) && n.commands.push({
      key: a ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: b,
      confirmed: ($, v) => b.every(({ key: A }) => $.attributes[A] === v[A])
    });
  }
}
function kt(s, e) {
  const t = [], i = (r, c, a = !1) => {
    const l = _(s?.states, c), h = s?.connected !== !1 && se(l) !== void 0 && (r !== "light" || l?.state === "on" || l?.state === "off"), u = l?.attributes.friendly_name, p = typeof u == "string" && u.trim() ? u : c, d = {
      id: c,
      domain: r,
      label: a ? `Éclairage global : ${p}` : p,
      available: h,
      readings: [],
      commands: []
    };
    h && l && (r === "light" && e.lighting && yi(e.lighting, l, d), r === "climate" && e.climate && wi(s, e.climate, e.metrics?.temperature?.precision ?? 1, l, d)), (!h || d.readings.length || d.commands.length) && t.push(d);
  }, { lighting: n, climate: o } = e;
  if (n && n.enabled !== !1 && Object.keys(P).some((r) => n[`show_${r}`] !== !1 || n.readings?.[r]?.mode !== "hidden"))
    for (const { id: r, global: c } of Et(s, e.area, n)) i("light", r, c);
  return o && o.enabled !== !1 && C("climate", o.entity) && ([
    o.show_mode,
    o.show_current_temperature,
    o.show_target_temperature,
    o.show_setpoint,
    o.show_turn_on,
    o.show_turn_off
  ].some((c) => c !== !1) || Object.keys(B).some((c) => o.modes?.[c] !== !1)) && i("climate", o.entity), t;
}
function Ai(s, e) {
  const t = { ...s.data };
  for (const i of s.fields ?? []) {
    const n = e.get(i.key);
    if (!n?.trim()) return;
    if (i.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(n) || n === "#000000") return;
      t[i.key] = [1, 3, 5].map((o) => Number.parseInt(n.slice(o, o + 2), 16));
    } else {
      const o = Number(n), r = i.step === "any" ? 0 : (o - i.min) / i.step;
      if (!Number.isFinite(o) || o < i.min || o > i.max || Math.abs(r - Math.round(r)) > 1e-6) return;
      t[i.key] = o;
    }
  }
  if (!(typeof t.target_temp_low == "number" && typeof t.target_temp_high == "number" && t.target_temp_low > t.target_temp_high))
    return t;
}
const xi = 12e3;
function it(s, e, t) {
  return !!(s?.callService && s.connected !== !1 && _(
    _(s.services, e),
    t
  ));
}
class Ei {
  constructor(e) {
    this.host = e, e.addController(this);
  }
  host;
  pending = /* @__PURE__ */ new Map();
  messages = /* @__PURE__ */ new Map();
  hostDisconnected() {
    for (const { timer: e } of this.pending.values()) clearTimeout(e);
    this.pending.clear(), this.messages.clear();
  }
  updateStates(e) {
    for (const [t, i] of this.pending) {
      if (!e || e.connected === !1) {
        this.finish(t, i, "Connexion perdue. Résultat non confirmé.");
        continue;
      }
      const n = _(e.states, t);
      i.acknowledged && n && se(n) !== void 0 && i.command.confirmed(n, i.data) && this.finish(t, i, "État confirmé.");
    }
  }
  finish(e, t, i) {
    this.pending.get(e) === t && (clearTimeout(t.timer), this.pending.delete(e), this.messages.set(e, i), this.host.requestUpdate());
  }
  report(e, t) {
    this.messages.set(e, t), this.host.requestUpdate();
  }
  async activate(e, t, i, n, o, r) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || r || !n || this.pending.has(t)) return;
    const c = o(), a = kt(c, n).find((b) => b.id === t), l = a?.commands.find((b) => b.key === i);
    if (!a || !l || l.pressed || !c?.callService || !it(c, a.domain, l.service)) return;
    const u = e.currentTarget.closest(".command")?.querySelectorAll("input") ?? [], p = Ai(l, new Map(Array.from(u, ({ name: b, value: $ }) => [b, $])));
    if (!p) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const d = _(c.states, t);
    if (d && l.confirmed(d, p)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const f = {
      command: l,
      data: p,
      acknowledged: !1,
      timer: setTimeout(() => this.finish(t, f, "État non confirmé dans le délai prévu."), xi)
    };
    this.pending.set(t, f), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(a.domain, l.service, p, { entity_id: t }, !1), this.pending.get(t) !== f) return;
      f.acknowledged = !0, this.updateStates(o());
    } catch (b) {
      const $ = x(b) && ["unauthorized", "forbidden", "permission_denied"].includes(String(b.code));
      this.finish(t, f, $ ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
    }
  }
  render(e, t, i, n) {
    return g`
      <div class="equipment" role="region" aria-label="Éclairages et chauffage"
          tabindex=${t ? m : "0"}>
        ${et(e, ({ id: o }) => o, (o) => {
      const r = this.pending.has(o.id);
      return g`
            <section class="equipment-item" aria-label=${o.label}>
              <h3 title=${o.label}>${o.label}</h3>
              ${o.available ? o.readings.map(({ description: c, normal: a, narrow: l }) => g`
                <div class="equipment-reading" title=${c}>
                  <span class="equipment-normal" aria-hidden="true">${ue(a, !1, " :")}</span>
                  <span class="equipment-narrow" aria-hidden="true">${ue(l, !1, " :")}</span>
                  <span class="sr-only">${c}</span>
                </div>`) : g`<span>Indisponible</span>`}
              <div class="commands">
                ${et(o.commands, ({ key: c }) => c, (c) => {
        const a = t || !it(i, o.domain, c.service);
        return g`
                    <div class="command">
                      ${c.fields?.map((l) => g`
                        <label>
                          ${l.label}
                          ${l.type === "number" ? g`
                            <input type="number" name=${l.key} .value=${String(l.value ?? "")}
                              min=${l.min} max=${l.max} step=${l.step} ?disabled=${a || r}>
                          ` : g`
                            <input type="color" name=${l.key} .value=${l.value ?? "#000000"}
                              ?disabled=${a || r}>
                          `}
                        </label>
                      `)}
                      <button type="button" aria-label=${`${c.label} — ${o.label}`}
                        aria-pressed=${c.pressed === void 0 ? m : String(c.pressed)}
                        aria-disabled=${r || c.pressed ? "true" : m}
                        ?disabled=${a} @click=${(l) => n(l, o.id, c.key)}>
                        ${c.label}
                      </button>
                    </div>
                  `;
      })}
              </div>
              <span role="status">${t ? "" : this.messages.get(o.id) ?? ""}</span>
            </section>
          `;
    })}
      </div>
    `;
  }
}
const Ci = ie`
  .equipment {
    min-inline-size: 0;
    min-block-size: 0;
    overflow: auto;
    container-type: inline-size;
    overscroll-behavior: contain;
    font-size: 12px;
  }

  .equipment-item {
    display: grid;
    gap: 3px;
    padding: 3px;
    overflow-wrap: anywhere;
    border-block-start: 1px solid var(--noctis-border);
  }

  .equipment h3 {
    font-size: inherit;
    margin: 0;
  }

  .equipment-normal, .equipment-narrow {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 3px;
  }

  .equipment-narrow {
    display: none;
  }

  @container (max-width: 178px) {
    .equipment-normal {
      display: none;
    }

    .equipment-narrow {
      display: flex;
    }
  }

  .commands {
    display: flex;
    align-items: flex-end;
    flex-wrap: wrap;
    gap: 4px;
  }

  .commands:empty {
    display: none;
  }

  .command {
    display: grid;
    gap: 2px;
    min-inline-size: 0;
    max-inline-size: 100%;
  }

  .command label {
    display: grid;
    gap: 2px;
    min-inline-size: 0;
  }

  .command input, .command button {
    box-sizing: border-box;
    min-block-size: 26px;
    min-inline-size: 0;
    max-inline-size: 100%;
    background: var(--noctis-input-surface);
    color: inherit;
    border: 1px solid var(--noctis-border);
    border-radius: 4px;
    font: inherit;
    overflow-wrap: anywhere;
  }

  .command input {
    inline-size: 100%;
  }

  .command button[aria-pressed="true"] {
    border-color: var(--noctis-focus);
  }

  .command button:is(:disabled, [aria-disabled="true"]) {
    opacity: .65;
  }

  .equipment :focus-visible, .equipment:focus-visible {
    outline: 2px solid var(--noctis-focus);
    outline-offset: -2px;
  }
`, st = 184;
class Si extends j {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new Ei(this);
  config;
  homeAssistant;
  signature;
  viewportSize;
  observer;
  static getConfigElement() {
    return document.createElement(we);
  }
  static getStubConfig() {
    return { presentation: Ae, show_doors: !0, show_windows: !0 };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom();
  }
  setConfig(e) {
    this.config = dt(e), this.refreshRoom();
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant, i = e.lighting || e.climate ? kt(t, e) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(i) && (this.controls = i);
    const n = _(t?.areas, e.area), o = ye(t?.areas, e.area), r = e.name?.trim(), c = e.show_name === !1 ? void 0 : r || o || "Pièce", a = ci(t, e.area), l = {
      presentation: e.presentation ?? Ae,
      title: c,
      area: e.show_area !== !1 && o !== c ? o : void 0,
      metrics: Nt(e).map((u) => {
        const p = e.metrics?.[u.key], d = hi(t, u, p, n, a);
        return {
          field: u.field,
          description: `${u.label} : ${d.value}`,
          variants: Ce(u, d, p)
        };
      })
    }, h = JSON.stringify(l);
    h !== this.signature && (this.signature = h, this.measuredLayout = void 0, this.room = l);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return st / 50;
  }
  connectedCallback() {
    super.connectedCallback(), this.observeViewport();
  }
  disconnectedCallback() {
    this.observer?.disconnect(), this.observer = void 0, this.viewportSize = void 0, this.measuredLayout = void 0, this.equipmentHeight = void 0, super.disconnectedCallback();
  }
  firstUpdated() {
    this.observeViewport();
  }
  updated(e) {
    const t = !!e.get("controls")?.length;
    (e.has("room") || e.has("controls") && t !== !!this.controls?.length) && this.measureLayout();
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const i = new ResizeObserver((n) => {
      if (this.observer === i) {
        for (const { target: o, contentRect: { width: r, height: c } } of n)
          o === e && (this.viewportSize = { width: r, height: c });
        this.measureLayout();
      }
    });
    this.observer = i, i.observe(e), i.observe(t);
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: i, area: n } = this.room, o = this.renderRoot.querySelectorAll(".measure-strip .metric-body");
    let r = 0;
    const c = e.map(({ variants: f }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: f.map(() => o[r++].offsetWidth + 1)
    })), { width: a, height: l } = this.viewportSize, h = l - 2 * y.padding, u = this.controls?.length && a >= 80 && h >= 34 ? Math.min(h, Math.max(42, Math.floor(h * 0.55))) : 0, p = l - (u ? u + y.gap : 0);
    this.equipmentHeight !== u && (this.equipmentHeight = u);
    const d = ai({ width: a, height: p }, c, t, !!i, !!n);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(d) && (this.measuredLayout = d);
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
  render() {
    const e = this.room, t = this.measuredLayout, i = this.equipmentHeight && this.controls?.length ? this.equipmentHeight : 0;
    return oi("Noctis Room Card", g`
      <div class="measurements" aria-hidden="true">
        <div class="measure-strip">
          ${e?.metrics.map(({ variants: n }) => n.map((o) => g`
            <div class="metric-body">${ue(o, !0)}</div>
          `))}
        </div>
      </div>
      ${e && t && (t.showTitle || t.showArea || t.visible.length) ? g`
        <div class="content" style=${ve({
      "--equipment-reserve": i ? `${i + y.gap}px` : void 0
    })}>
          ${t.showTitle ? g`<h2 title=${e.title ?? ""}>${e.title}</h2>` : m}
          ${t.showArea ? g`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : m}
          ${t.visible.length ? g`
            <ul class="metrics" role="list" style=${ve({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: n, variant: o }) => {
      const r = e.metrics[n], c = r.variants[o];
      return g`
                  <li class="metric" data-metric=${r.field} data-variant=${c.kind}
                      title=${r.description}>
                    <div class="metric-body" aria-hidden="true">${ue(c)}</div>
                    <span class="sr-only">${r.description}</span>
                  </li>`;
    })}
            </ul>
          ` : m}
        </div>
      ` : m}
      ${i && this.controls ? g`
        <div class="equipment-slot" style=${ve({ "--equipment-height": `${i}px` })}>
          ${this.panel.render(this.controls, this.inEditor(), this.homeAssistant, (n, o, r) => {
      this.panel.activate(n, o, r, this.config, () => this.homeAssistant, this.inEditor());
    })}
        </div>
      ` : m}
    `);
  }
  static styles = [$t, ri, Ci, ie`
    :host {
      --noctis-intrinsic-height: ${E(st)}px;
    }

    .content {
      display: grid;
      align-content: center;
      gap: ${E(y.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${E(y.padding)}px;
    }

    .equipment-slot {
      position: absolute;
      display: grid;
      grid-template: minmax(0, 1fr) / minmax(0, 1fr);
      inset-inline: ${E(y.padding)}px;
      inset-block-end: ${E(y.padding)}px;
      block-size: var(--equipment-height);
    }

    h2, .area {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      margin: 0;
    }

    h2 {
      font-size: 16px;
      line-height: ${E(y.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${E(y.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${E(y.gap)}px;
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
      block-size: ${E(y.metricHeight)}px;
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
const q = Pe(class extends Ne {
  constructor(s) {
    if (super(s), s.type !== O.PROPERTY && s.type !== O.ATTRIBUTE && s.type !== O.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!mi(s)) throw Error("`live` bindings can only contain a single expression");
  }
  render(s) {
    return s;
  }
  update(s, [e]) {
    if (e === w || e === m) return e;
    const t = s.element, i = s.name;
    if (s.type === O.PROPERTY) {
      if (e === t[i]) return w;
    } else if (s.type === O.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(i)) return w;
    } else if (s.type === O.ATTRIBUTE && t.getAttribute(i) === e + "") return w;
    return wt(s), e;
  }
});
function ae(s) {
  return Object.entries(s).map(([e, t]) => g`<option value=${e}>${t}</option>`);
}
function M(s) {
  return s.currentTarget.value;
}
class ki extends j {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  setConfig(e) {
    this.config = dt(e);
  }
  connectedCallback() {
    super.connectedCallback(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  updated() {
    for (const e of this.renderRoot.querySelectorAll("select[data-value]"))
      e.value = e.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, Rt(this, e);
  }
  selector(e, t, i, n, o) {
    return this.hass && customElements.get("ha-selector") ? g`
      <ha-selector .hass=${this.hass} .selector=${t} .value=${i} .label=${e} .required=${!1}
        @value-changed=${(r) => {
      r.stopPropagation(), n(r.detail.value);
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
    const n = { ...this.config.metrics }, o = { ...n[e] };
    i === void 0 ? Reflect.deleteProperty(o, t) : o[t] = i, Object.keys(o).length ? n[e] = o : delete n[e];
    const r = { ...this.config, metrics: n };
    Object.keys(n).length || delete r.metrics, this.changeConfig(r);
  }
  renderEntitySelection(e, t) {
    const i = e.domain === "binary_sensor";
    return this.selector(i ? "Entités" : "Entité", {
      entity: { multiple: i, filter: [{ domain: "coverClasses" in e ? ["binary_sensor", "cover"] : [e.domain] }] }
    }, i ? t : t[0], (n) => {
      const o = Array.isArray(n) ? n : [n];
      this.changeMetric(e.key, "entities", o.filter(
        (r) => typeof r == "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(r) && te(e, r)
      ).slice(0, i ? o.length : 1));
    }, () => this.fallbackMetricEntities(e, t, i));
  }
  fallbackMetricEntities(e, t, i) {
    const n = li(this.hass, e), o = (c) => n.find((a) => a.id === c)?.label ?? `${c} (absente)`, r = n.filter(({ id: c }) => !i || !t.includes(c));
    return g`
      ${i && t.length ? g`
        <ul class="selected">
          ${t.map((c) => g`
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
      ` : m}
      <label class="control">
        <span>${i ? "Ajouter une entité" : "Entité"}</span>
        <select class="entity-select" data-value=${i ? "" : t[0] ?? ""} @change=${(c) => {
      const a = M(c);
      (!i || a) && this.changeMetric(e.key, "entities", i ? [...t, a] : a ? [a] : []);
    }}>
          <option value="" ?disabled=${i}>${i ? "Choisir une entité" : "Aucune entité"}</option>
          ${!i && t[0] && !n.some(({ id: c }) => c === t[0]) ? g`<option value=${t[0]}>${o(t[0])}</option>` : m}
          ${r.map(({ id: c, label: a }) => g`<option value=${c}>${a}</option>`)}
        </select>
      </label>
    `;
  }
  renderMetric(e, t) {
    const { key: i, label: n, field: o } = t, r = e.metrics?.[i], c = r?.mode ?? "auto", a = r?.entities !== void 0, l = xe(e, t), h = t.domain === "sensor", u = { ...ot, icon: h ? "Icône et valeur" : "Icône d’état seule" }, p = { ...ce, icon: h ? "Icône et valeur" : "Icône d’état seule" };
    return g`
      <details>
      <summary>${n}</summary>
      <fieldset>
        <legend class="sr-only">${n}</legend>
        <label><input type="checkbox" .checked=${q(l)}
          @change=${(d) => this.changeConfig({
      ...e,
      [o]: d.currentTarget.checked
    })}> Afficher ${n.toLocaleLowerCase("fr")}</label>
        ${l ? g`
          <label class="control">
            <span>Mode de rendu</span>
            <select data-value=${c} @change=${(d) => this.changeMetric(i, "mode", M(d))}>
              ${ae(p)}
            </select>
          </label>
          ${c !== "hidden" ? g`
            ${this.sourceSelection(a, (d) => this.changeMetric(i, "entities", d ? [] : void 0))}
            ${a ? this.renderEntitySelection(t, r.entities ?? []) : m}
            ${c !== "value" && c !== "icon" ? g`
              <label class="control">
                <span>Libellé et pictogramme</span>
                <select data-value=${r?.content ?? "text"}
                  @change=${(d) => this.changeMetric(i, "content", M(d))}>
                  ${ae(u)}
                </select>
              </label>
            ` : m}
            ${c !== "value" && (c === "icon" || r?.content && r.content !== "text") ? this.selector(
      "Icône personnalisée",
      { icon: {} },
      r?.icon,
      (d) => this.changeMetric(i, "icon", typeof d == "string" && d.trim() || void 0),
      () => g`
                  <label class="control">Icône personnalisée
                    <input .value=${q(r?.icon ?? "")} placeholder=${t.icon}
                      @change=${(d) => this.changeMetric(
        i,
        "icon",
        d.currentTarget.value.trim() || void 0
      )}>
                  </label>
                `
    ) : m}
            ${ke(t) ? this.precisionSelection(r?.precision) : m}
          ` : m}
        ` : m}
      </fieldset>
      </details>
    `;
  }
  precisionSelection(e) {
    return g`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(M(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => g`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  sourceSelection(e, t) {
    return g`
      <label class="control">
        <span>Source des entités</span>
        <select data-value=${e ? "manual" : "auto"}
            @change=${(i) => t(M(i) === "manual")}>
          <option value="auto">Automatique (zone)</option>
          <option value="manual">Sélection manuelle</option>
        </select>
      </label>
    `;
  }
  checkbox(e, t, i) {
    return g`
      <label><input type="checkbox" .checked=${q(t)}
          @change=${(n) => i(n.currentTarget.checked)}> ${e}</label>
    `;
  }
  controlEntity(e, t, i, n) {
    const o = Array.isArray(i);
    return this.selector(e, { entity: { filter: [{ domain: t }], multiple: o } }, i, n, () => {
      const r = this.hass?.states, c = /* @__PURE__ */ new Set([
        ...Array.isArray(i) ? i : i ? [i] : [],
        ...Object.keys(r ?? {}).filter((a) => C(t, a))
      ]);
      return g`
        <label class="control">${e}
          <select ?multiple=${o} data-value=${o ? m : i ?? ""} @change=${(a) => {
        const l = a.currentTarget;
        n(o ? Array.from(l.selectedOptions, (h) => h.value) : l.value);
      }}>
            ${o ? m : g`<option value="">Aucune entité</option>`}
            ${Array.from(c, (a) => g`
              <option value=${a} .selected=${q(o && i.includes(a))}>
                ${_(r, a)?.attributes.friendly_name ?? a}
              </option>
            `)}
          </select>
        </label>
      `;
    });
  }
  renderEquipmentReading(e, t, i, n) {
    const o = i?.mode ?? "auto";
    return g`
      <details>
        <summary>${e}</summary>
        <fieldset>
          <label class="control">
            Mode de rendu
            <select data-value=${o} @change=${(r) => n({
      ...i,
      mode: M(r)
    })}>
              ${ae({ ...ce, icon: t ? "Icône et valeur" : ce.icon })}
            </select>
          </label>
          ${o !== "hidden" && o !== "value" ? this.selector(
      "Icône personnalisée",
      { icon: {} },
      i?.icon,
      (r) => n({ ...i, icon: typeof r == "string" && r.trim() || void 0 }),
      () => g`
              <label class="control">Icône personnalisée
                <input .value=${q(i?.icon ?? "")}
                  @change=${(r) => n({
        ...i,
        icon: r.currentTarget.value.trim() || void 0
      })}>
              </label>
            `
    ) : m}
        </fieldset>
      </details>
    `;
  }
  renderLighting(e) {
    const t = e.lighting ?? {}, i = !!e.lighting && t.enabled !== !1, n = (a) => this.changeConfig({ ...e, lighting: a }), o = t.entities !== void 0, r = i ? Et(this.hass, e.area, t).map(({ id: a }) => Ct(_(this.hass?.states, a))) : [], c = (a) => a === "show_power" || !r.length || r.some((l) => l?.[a] !== !1);
    return g`
      <details>
        <summary>Éclairages</summary>
        <fieldset>
          ${this.checkbox("Activer les éclairages", i, (a) => n({ ...t, enabled: a }))}
          ${i ? g`
            ${this.controlEntity("Éclairage global (facultatif)", "light", t.global_entity, (a) => {
      const l = { ...t };
      C("light", a) ? l.global_entity = a : delete l.global_entity, n(l);
    })}
            ${this.sourceSelection(o, (a) => {
      const l = { ...t };
      a ? l.entities = [] : delete l.entities, n(l);
    })}
            ${o ? this.controlEntity("Éclairages individuels", "light", t.entities ?? [], (a) => {
      n({ ...t, entities: (Array.isArray(a) ? a : []).filter((l) => C("light", l)) });
    }) : m}
            ${Object.entries(at).map(([a, l]) => {
      const h = a;
      return c(h) ? this.checkbox(
        l,
        t[h] !== !1,
        (u) => n({ ...t, [h]: u })
      ) : m;
    })}
            ${Object.entries(P).map(([a, { label: l, numeric: h }]) => {
      const u = a;
      return c(`show_${u}`) ? this.renderEquipmentReading(
        `Affichage : ${l}`,
        h,
        t.readings?.[u],
        (p) => n({ ...t, readings: { ...t.readings, [u]: p } })
      ) : m;
    })}
          ` : m}
        </fieldset>
      </details>
    `;
  }
  renderClimate(e) {
    const t = e.climate ?? {}, i = !!e.climate && t.enabled !== !1, n = (p) => this.changeConfig({ ...e, climate: p }), o = _(this.hass?.states, t.entity), { modes: r, single: c, range: a, on: l, off: h } = St(o), u = c !== !1 || a !== !1;
    return g`
      <details>
        <summary>Chauffage / climatisation</summary>
        <fieldset>
          ${this.checkbox("Activer le chauffage / la climatisation", i, (p) => n({ ...t, enabled: p }))}
          ${i ? this.controlEntity("Entité de chauffage / climatisation", "climate", t.entity, (p) => {
      const d = { ...t };
      C("climate", p) ? d.entity = p : delete d.entity, n(d);
    }) : m}
          ${i && t.entity ? g`
            ${Object.entries(ct).map(([p, d]) => {
      const f = p;
      return (f === "show_target_temperature" || f === "show_setpoint") && !u || f === "show_turn_on" && l === !1 || f === "show_turn_off" && h === !1 && r && !r.includes("off") ? m : this.checkbox(d, t[f] !== !1, (b) => n({ ...t, [f]: b }));
    })}
            ${Object.entries(B).filter(([p]) => !r || r.includes(p)).map(([p, d]) => this.checkbox(
      `Bouton : ${d}`,
      t.modes?.[p] !== !1,
      (f) => n({ ...t, modes: { ...t.modes, [p]: f } })
    ))}
            ${Object.entries(Z).map(([p, { label: d, numeric: f }]) => {
      const b = p;
      return t[`show_${b}`] === !1 || b === "target_temperature" && !u ? m : this.renderEquipmentReading(
        `Affichage : ${d}`,
        f,
        t.readings?.[b],
        ($) => n({ ...t, readings: { ...t.readings, [b]: $ } })
      );
    })}
            ${(!xe(e, G[0]) || e.metrics?.temperature?.mode === "hidden") && (t.show_current_temperature !== !1 && t.readings?.current_temperature?.mode !== "hidden" || u && t.show_target_temperature !== !1 && t.readings?.target_temperature?.mode !== "hidden") ? this.precisionSelection(e.metrics?.temperature?.precision) : m}
          ` : m}
        </fieldset>
      </details>
    `;
  }
  render() {
    const e = this.config;
    if (!e) return m;
    const t = this.hass?.areas, i = Object.keys(t ?? {}).flatMap((c) => {
      const a = ye(t, c);
      return a ? [{ id: c, name: a }] : [];
    }).sort((c, a) => c.name.localeCompare(a.name)), n = e.area && !ye(t, e.area), { manual: o, ...r } = lt;
    return g`
      <div class="fields">
        <details open>
        <summary>Pièce et disposition</summary>
        <fieldset>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (c) => this.changeText("area", typeof c == "string" ? c : ""),
      () => g`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(c) => this.changeText("area", M(c))}>
              <option value="">Aucune zone</option>
              ${n ? g`<option value=${e.area}>Zone indisponible</option>` : m}
              ${i.map(({ id: c, name: a }) => g`<option value=${c}>${a}</option>`)}
            </select>
            ${i.length === 0 ? g`<small>Aucune zone disponible.</small>` : m}
          `
    )}
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([c, a]) => this.checkbox(
      a,
      e[c] !== !1,
      (l) => this.changeConfig({ ...e, [c]: l })
    ))}
        ${e.show_name !== !1 ? g`
          <label for="name">Nom</label>
          <input id="name" .value=${q(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(c) => this.changeText("name", c.currentTarget.value)}>
        ` : m}

        <label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? Ae}
          aria-describedby="presentation-help" @change=${(c) => this.changeConfig({
      ...e,
      presentation: M(c)
    })}>
          ${ae(r)}
          ${e.presentation === "manual" ? g`<option value="manual">${o}</option>` : m}
        </select>
        <small id="presentation-help">
          Lovelace définit les dimensions. Le rendu s’adapte à la place disponible.
        </small>
        </fieldset>
        </details>
        ${G.map((c) => this.renderMetric(e, c))}
        ${this.renderLighting(e)}
        ${this.renderClimate(e)}
      </div>
    `;
  }
  static styles = [$t, ie`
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
customElements.get(we) || customElements.define(we, ki);
customElements.get(Y) || customElements.define(Y, Si);
const nt = window.customCards ??= [];
nt.some(({ type: s }) => s === Y) || nt.push({
  type: Y,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
