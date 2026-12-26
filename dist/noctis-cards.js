function N(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function T(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function Mt(i, e) {
  const t = T(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function zn(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const Ze = "noctis-laundry-card", pi = "noctis-laundry-card-editor", gt = ["wash", "rinse", "spin", "dry"], Ti = [...gt, "running", "paused", "ready", "finished", "unload"], qt = {
  wash: "Lavage",
  rinse: "Rinçage",
  spin: "Essorage",
  dry: "Séchage",
  running: "En cours",
  paused: "En pause",
  ready: "Au repos",
  finished: "Cycle terminé",
  unload: "À vider"
}, En = { washer: "Lave-culotte", dryer: "Sèche-culotte" }, Tn = {
  show_appliances: "Illustrations des machines",
  animate: "Animer les hublots"
}, On = {
  night: "Cozy de nuit",
  original: "Cozy d’origine",
  slate: "Ardoise et bois",
  nocturne: "Buanderie nocturne",
  none: "Aucun fond"
}, mi = {
  auto: "Automatique",
  minutes: "Minutes",
  seconds: "Secondes",
  hours: "Heures",
  days: "Jours",
  milliseconds: "Millisecondes",
  microseconds: "Microsecondes",
  clock: "Durée (H:MM:SS)",
  timestamp: "Date de fin (ISO 8601)"
}, qn = { auto: "Automatique", below: "Sous les machines", beside: "À côté des machines" }, In = { dark: "Neutre foncé", light: "Neutre clair" }, Nn = { none: "Aucun suivi", signal: "Signal de vidage", door: "Capteur de porte" };
function we(i) {
  if (typeof i != "string") return;
  const e = i.trim().toLowerCase();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const fi = {
  wash: ["wash", "washing", "lavage", "prewash", "pre_wash"],
  rinse: ["rinse", "rinsing", "rinçage"],
  spin: ["spin", "spinning", "essorage"],
  dry: ["dry", "drying", "séchage"],
  running: ["run", "running", "active", "in_progress", "en cours"],
  paused: ["pause", "paused", "en pause"],
  ready: ["idle", "ready", "prête"],
  finished: ["finish", "finished", "complete", "completed", "terminé"],
  unload: []
}, Rn = new Map(Ti.flatMap(
  (i) => fi[i].map((e) => [e, i])
));
function Rs(i) {
  const e = we(i);
  return e === void 0 ? void 0 : Rn.get(e);
}
function De(i, e) {
  if (i === void 0) return;
  const t = typeof i == "string" ? { entity: i } : i;
  if (!N(t) || typeof t.entity != "string" || !/^\w+\.\w+$/.test(t.entity.trim()))
    throw new Error(`${e} : indiquer une entité Home Assistant.`);
  if (t.attribute !== void 0 && (typeof t.attribute != "string" || !t.attribute.trim()))
    throw new Error(`${e}.attribute : indiquer un nom d’attribut.`);
  return { entity: t.entity.trim(), attribute: t.attribute?.trim() };
}
function Ps(i, e) {
  const t = /* @__PURE__ */ new Map();
  if (i === void 0) return Rn;
  if (!N(i)) throw new Error(`${e} : indiquer les correspondances d’états.`);
  for (const [n, s] of Object.entries(i)) {
    const o = Ti.find((a) => a === n);
    if (!o || !Array.isArray(s))
      throw new Error(`${e}.${n} : utiliser une liste pour un état reconnu.`);
    for (const a of s) {
      const r = we(a);
      if (!r || t.has(r))
        throw new Error(`${e}.${n} : chaque valeur doit être disponible et associée une seule fois.`);
      t.set(r, o);
    }
  }
  return t;
}
function Wi(i, e) {
  if (!N(i)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = De(i.remaining, `${e}.remaining`), n = De(i.unload, `${e}.unload`), s = De(i.door, `${e}.door`);
  if (s && (!s.entity.startsWith("binary_sensor.") || s.attribute))
    throw new Error(`${e}.door : choisir un capteur binaire de porte sans attribut.`);
  const o = N(i.remaining) ? i.remaining.format : void 0, a = ot(mi, o, "minutes", `${e}.remaining.format`);
  return {
    device: typeof i.device == "string" && i.device.trim() || void 0,
    status: De(i.status, `${e}.status`),
    phase: De(i.phase, `${e}.phase`),
    unload: n,
    door: s,
    unloadMode: ot(Nn, i.unload_mode, n ? "signal" : s ? "door" : "none", `${e}.unload_mode`),
    remaining: t && { ...t, format: a },
    estimatedEnd: De(i.estimated_end, `${e}.estimated_end`),
    states: Ps(i.states, `${e}.states`)
  };
}
function ot(i, e, t, n) {
  if (e === void 0) return t;
  if (typeof e != "string" || !Object.hasOwn(i, e))
    throw new Error(`${n} : choisir une des valeurs ${Object.keys(i).join(", ")}.`);
  return e;
}
function at(i) {
  if (!N(i)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of [...Object.keys(Tn), "show_background"])
    if (i[e] !== void 0 && typeof i[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    washer: Wi(i.washer ?? {}, "washer"),
    dryer: Wi(i.dryer ?? {}, "dryer"),
    animate: i.animate !== !1,
    background: ot(On, i.background, i.show_background === !1 ? "none" : "slate", "background"),
    showAppliances: i.show_appliances !== !1,
    readyLabel: (typeof i.ready_label == "string" ? i.ready_label.trim() : "") || qt.ready,
    infoPosition: ot(qn, i.info_position, "auto", "info_position"),
    finish: ot(In, i.finish, "dark", "finish")
  };
}
const Ct = globalThis, Oi = Ct.ShadowRoot && (Ct.ShadyCSS === void 0 || Ct.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, qi = /* @__PURE__ */ Symbol(), Bi = /* @__PURE__ */ new WeakMap();
let Pn = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== qi) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Oi && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = Bi.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && Bi.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const fe = (i) => new Pn(typeof i == "string" ? i : i + "", void 0, qi), ve = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, s, o) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[o + 1], i[0]);
  return new Pn(t, i, qi);
}, Ds = (i, e) => {
  if (Oi) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), s = Ct.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = t.cssText, i.appendChild(n);
  }
}, Vi = Oi ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return fe(t);
})(i) : i;
const { is: js, defineProperty: Ls, getOwnPropertyDescriptor: Fs, getOwnPropertyNames: Hs, getOwnPropertySymbols: Us, getPrototypeOf: Ws } = Object, Vt = globalThis, Gi = Vt.trustedTypes, Bs = Gi ? Gi.emptyScript : "", Vs = Vt.reactiveElementPolyfillSupport, rt = (i, e) => i, gi = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Bs : null;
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
} }, Dn = (i, e) => !js(i, e), Zi = { attribute: !0, type: String, converter: gi, reflect: !1, useDefault: !1, hasChanged: Dn };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Vt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Le = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Zi) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, n, t);
      s !== void 0 && Ls(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: s, set: o } = Fs(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: s, set(a) {
      const r = s?.call(this);
      o?.call(this, a), this.requestUpdate(e, r, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Zi;
  }
  static _$Ei() {
    if (this.hasOwnProperty(rt("elementProperties"))) return;
    const e = Ws(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(rt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(rt("properties"))) {
      const t = this.properties, n = [...Hs(t), ...Us(t)];
      for (const s of n) this.createProperty(s, t[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [n, s] of t) this.elementProperties.set(n, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, n] of this.elementProperties) {
      const s = this._$Eu(t, n);
      s !== void 0 && this._$Eh.set(s, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const n = new Set(e.flat(1 / 0).reverse());
      for (const s of n) t.unshift(Vi(s));
    } else e !== void 0 && t.push(Vi(e));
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
    return Ds(e, this.constructor.elementStyles), e;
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
    const n = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, n);
    if (s !== void 0 && n.reflect === !0) {
      const o = (n.converter?.toAttribute !== void 0 ? n.converter : gi).toAttribute(t, n.type);
      this._$Em = e, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, s = n._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const o = n.getPropertyOptions(s), a = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : gi;
      this._$Em = s;
      const r = a.fromAttribute(t, o.type);
      this[s] = r ?? this._$Ej?.get(s) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, s = !1, o) {
    if (e !== void 0) {
      const a = this.constructor;
      if (s === !1 && (o = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? Dn)(o, t) || n.useDefault && n.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: s, wrapped: o }, a) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), o !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [s, o] of this._$Ep) this[s] = o;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [s, o] of n) {
        const { wrapped: a } = o, r = this[s];
        a !== !0 || this._$AL.has(s) || r === void 0 || this.C(s, void 0, o, r);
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
Le.elementStyles = [], Le.shadowRootOptions = { mode: "open" }, Le[rt("elementProperties")] = /* @__PURE__ */ new Map(), Le[rt("finalized")] = /* @__PURE__ */ new Map(), Vs?.({ ReactiveElement: Le }), (Vt.reactiveElementVersions ??= []).push("2.1.2");
const Ii = globalThis, Ji = (i) => i, It = Ii.trustedTypes, Ki = It ? It.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, jn = "$lit$", Ae = `lit$${Math.random().toFixed(9).slice(2)}$`, Ln = "?" + Ae, Gs = `<${Ln}>`, Ie = document, dt = () => Ie.createComment(""), ut = (i) => i === null || typeof i != "object" && typeof i != "function", Ni = Array.isArray, Zs = (i) => Ni(i) || typeof i?.[Symbol.iterator] == "function", Xt = `[ 	
\f\r]`, et = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Yi = /-->/g, Xi = />/g, ze = RegExp(`>|${Xt}(?:([^\\s"'>=/]+)(${Xt}*=${Xt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Qi = /'/g, en = /"/g, Fn = /^(?:script|style|textarea|title)$/i, Hn = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), p = Hn(1), Qt = Hn(2), ie = /* @__PURE__ */ Symbol.for("lit-noChange"), g = /* @__PURE__ */ Symbol.for("lit-nothing"), tn = /* @__PURE__ */ new WeakMap(), Oe = Ie.createTreeWalker(Ie, 129);
function Un(i, e) {
  if (!Ni(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ki !== void 0 ? Ki.createHTML(e) : e;
}
const Js = (i, e) => {
  const t = i.length - 1, n = [];
  let s, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = et;
  for (let r = 0; r < t; r++) {
    const d = i[r];
    let c, l, u = -1, h = 0;
    for (; h < d.length && (a.lastIndex = h, l = a.exec(d), l !== null); ) h = a.lastIndex, a === et ? l[1] === "!--" ? a = Yi : l[1] !== void 0 ? a = Xi : l[2] !== void 0 ? (Fn.test(l[2]) && (s = RegExp("</" + l[2], "g")), a = ze) : l[3] !== void 0 && (a = ze) : a === ze ? l[0] === ">" ? (a = s ?? et, u = -1) : l[1] === void 0 ? u = -2 : (u = a.lastIndex - l[2].length, c = l[1], a = l[3] === void 0 ? ze : l[3] === '"' ? en : Qi) : a === en || a === Qi ? a = ze : a === Yi || a === Xi ? a = et : (a = ze, s = void 0);
    const m = a === ze && i[r + 1].startsWith("/>") ? " " : "";
    o += a === et ? d + Gs : u >= 0 ? (n.push(c), d.slice(0, u) + jn + d.slice(u) + Ae + m) : d + Ae + (u === -2 ? r : m);
  }
  return [Un(i, o + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class ht {
  constructor({ strings: e, _$litType$: t }, n) {
    let s;
    this.parts = [];
    let o = 0, a = 0;
    const r = e.length - 1, d = this.parts, [c, l] = Js(e, t);
    if (this.el = ht.createElement(c, n), Oe.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = Oe.nextNode()) !== null && d.length < r; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(jn)) {
          const h = l[a++], m = s.getAttribute(u).split(Ae), y = /([.?@])?(.*)/.exec(h);
          d.push({ type: 1, index: o, name: y[2], strings: m, ctor: y[1] === "." ? Ys : y[1] === "?" ? Xs : y[1] === "@" ? Qs : Gt }), s.removeAttribute(u);
        } else u.startsWith(Ae) && (d.push({ type: 6, index: o }), s.removeAttribute(u));
        if (Fn.test(s.tagName)) {
          const u = s.textContent.split(Ae), h = u.length - 1;
          if (h > 0) {
            s.textContent = It ? It.emptyScript : "";
            for (let m = 0; m < h; m++) s.append(u[m], dt()), Oe.nextNode(), d.push({ type: 2, index: ++o });
            s.append(u[h], dt());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Ln) d.push({ type: 2, index: o });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(Ae, u + 1)) !== -1; ) d.push({ type: 7, index: o }), u += Ae.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const n = Ie.createElement("template");
    return n.innerHTML = e, n;
  }
}
function Je(i, e, t = i, n) {
  if (e === ie) return e;
  let s = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const o = ut(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(i), s._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = s : t._$Cl = s), s !== void 0 && (e = Je(i, s._$AS(i, e.values), s, n)), e;
}
class Ks {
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
    const { el: { content: t }, parts: n } = this._$AD, s = (e?.creationScope ?? Ie).importNode(t, !0);
    Oe.currentNode = s;
    let o = Oe.nextNode(), a = 0, r = 0, d = n[0];
    for (; d !== void 0; ) {
      if (a === d.index) {
        let c;
        d.type === 2 ? c = new Ke(o, o.nextSibling, this, e) : d.type === 1 ? c = new d.ctor(o, d.name, d.strings, this, e) : d.type === 6 && (c = new eo(o, this, e)), this._$AV.push(c), d = n[++r];
      }
      a !== d?.index && (o = Oe.nextNode(), a++);
    }
    return Oe.currentNode = Ie, s;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class Ke {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, n, s) {
    this.type = 2, this._$AH = g, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    e = Je(this, e, t), ut(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== ie && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Zs(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && ut(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Ie.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = ht.createElement(Un(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const o = new Ks(s, this), a = o.u(this.options);
      o.p(t), this.T(a), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = tn.get(e.strings);
    return t === void 0 && tn.set(e.strings, t = new ht(e)), t;
  }
  k(e) {
    Ni(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, s = 0;
    for (const o of e) s === t.length ? t.push(n = new Ke(this.O(dt()), this.O(dt()), this, this.options)) : n = t[s], n._$AI(o), s++;
    s < t.length && (this._$AR(n && n._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = Ji(e).nextSibling;
      Ji(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Gt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, s, o) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = o, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = g;
  }
  _$AI(e, t = this, n, s) {
    const o = this.strings;
    let a = !1;
    if (o === void 0) e = Je(this, e, t, 0), a = !ut(e) || e !== this._$AH && e !== ie, a && (this._$AH = e);
    else {
      const r = e;
      let d, c;
      for (e = o[0], d = 0; d < o.length - 1; d++) c = Je(this, r[n + d], t, d), c === ie && (c = this._$AH[d]), a ||= !ut(c) || c !== this._$AH[d], c === g ? e = g : e !== g && (e += (c ?? "") + o[d + 1]), this._$AH[d] = c;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ys extends Gt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class Xs extends Gt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class Qs extends Gt {
  constructor(e, t, n, s, o) {
    super(e, t, n, s, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = Je(this, e, t, 0) ?? g) === ie) return;
    const n = this._$AH, s = e === g && n !== g || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, o = e !== g && (n === g || s);
    s && this.element.removeEventListener(this.name, this, n), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class eo {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Je(this, e);
  }
}
const to = { I: Ke }, io = Ii.litHtmlPolyfillSupport;
io?.(ht, Ke), (Ii.litHtmlVersions ??= []).push("3.3.3");
const no = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const o = t?.renderBefore ?? null;
    n._$litPart$ = s = new Ke(e.insertBefore(dt(), o), o, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
const Ri = globalThis;
let Me = class extends Le {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = no(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return ie;
  }
};
Me._$litElement$ = !0, Me.finalized = !0, Ri.litElementHydrateSupport?.({ LitElement: Me });
const so = Ri.litElementPolyfillSupport;
so?.({ LitElement: Me });
(Ri.litElementVersions ??= []).push("4.2.2");
function Wn(i, e) {
  return p`
    <ha-card>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const Bn = ve`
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
    box-shadow: none;
    transition: none;
  }

  .viewport {
    position: absolute;
    inset: 0;
    /* A thick theme border belongs inside the clipped surface, outside the measured content. */
    border: var(--ha-card-border-width, 1px) solid var(--noctis-border);
    border-radius: var(--noctis-radius);
    overflow: clip;
  }
`, Pi = ve`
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
function ae(i) {
  if (!N(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const wt = 6e4, oo = {
  min: "minutes",
  s: "seconds",
  h: "hours",
  d: "days",
  ms: "milliseconds",
  μs: "microseconds",
  µs: "microseconds"
}, ao = {
  minutes: 1,
  seconds: 1 / 60,
  hours: 60,
  days: 1440,
  milliseconds: 1 / 6e4,
  microseconds: 1 / 6e7
};
function _e(i, e) {
  const t = T(i, e?.entity), n = ae(t);
  if (!(!n || /^(unknown|unavailable)$/i.test(n)))
    return e?.attribute ? T(t?.attributes, e.attribute) : n;
}
function Nt(i) {
  return typeof i == "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(i) ? Date.parse(i) : NaN;
}
function bt(i, e) {
  const t = T(i?.states, e.entity);
  if (!e.attribute) {
    if ((t?.attributes.device_class ?? T(i?.entities, e.entity)?.device_class) === "timestamp") return "timestamp";
    const o = t?.attributes.unit_of_measurement, a = typeof o == "string" ? T(oo, o.trim()) : void 0;
    if (a) return a;
  }
  const n = _e(i?.states, e);
  if (Number.isFinite(Nt(n))) return "timestamp";
  if (typeof n == "string" && /^\d+:[0-5]\d:[0-5]\d$/.test(n)) return "clock";
}
function ro(i, e) {
  if (e === "clock") {
    const s = typeof i == "string" && /^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/.exec(i.trim());
    if (!s || s[1] && Number(s[2]) >= 60) return;
    const o = Number(s[1] ?? 0) * 60 + Number(s[2]) + Number(s[3]) / 60;
    return Number.isSafeInteger(Math.ceil(o)) ? o : void 0;
  }
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d+(?:\.\d+)?$/.test(i.trim()) ? Number(i) : NaN, n = t * ao[e];
  return t >= 0 && Number.isSafeInteger(Math.ceil(n)) ? n : void 0;
}
function lo(i, e, t) {
  const n = Nt(_e(i?.states, e));
  return n > t ? n : void 0;
}
function co(i, e, t, n) {
  const s = _e(i?.states, e), o = e.format === "auto" ? bt(i, e) : e.format;
  if (!o) return {};
  if (o !== "timestamp") {
    const d = ro(s, o);
    if (d === void 0) return {};
    const c = T(i?.states, e.entity), l = JSON.stringify([e.entity, e.attribute, o]), u = n?.duration?.key === l ? n.duration : void 0, h = Nt(e.attribute ? c?.last_updated : c?.last_changed), m = u?.minutes === d;
    let y = h;
    m && (e.attribute || !Number.isFinite(h)) && Number.isFinite(u.measuredAt) && (y = u.measuredAt), !Number.isFinite(y) && u && !m && (y = t), n && (n.duration = { key: l, minutes: d, measuredAt: y });
    const b = y + d * wt;
    return {
      minutes: Math.ceil(d),
      end: y <= t && b > t && Number.isFinite(new Date(b).getTime()) ? b : void 0
    };
  }
  const a = Nt(s);
  if (!Number.isFinite(a)) return { isTimestamp: !0 };
  const r = Math.max(0, a - t);
  return {
    isTimestamp: !0,
    minutes: Math.ceil(r / wt),
    end: r ? a : void 0,
    refreshIn: r ? r % wt || wt : void 0
  };
}
function nn(i, e) {
  const t = e?.locale?.language || "fr", n = e?.locale?.time_zone === "local" ? void 0 : e?.config?.time_zone, s = e?.locale?.time_format, o = s === "12" || s !== "24" && new Intl.DateTimeFormat(s === "system" ? void 0 : t, { hour: "numeric" }).resolvedOptions().hour12, a = new Intl.DateTimeFormat(t, {
    hour: o ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: o ? "h12" : "h23",
    timeZone: n
  }), r = new Intl.DateTimeFormat(t, { dateStyle: "full", timeZone: n });
  return { time: a.format(i), date: r.format(i) };
}
const uo = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, ho = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, po = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, mo = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, ei = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, _t = /\b(?:phase|progress|progression|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, ti = /\b(?:cycle|programme?|program|laundry job)\b/, ii = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, fo = /\b(?:estimated end|expected end|estimated finish|estimated completion|finish time|finish at|finishes at|end time|end at|completion time|expected completion|fin estimee|fin prevue|heure de fin|fin de cycle|fin du cycle)\b/, sn = /\b(?:last|previous|derniere|dernier|debut|start)\b/, ni = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, go = /\b(?:door|porte|contact)\b/, si = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, bo = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, yo = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function lt(i) {
  return typeof i == "string" ? i.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function xt(i, e) {
  return e.some((t) => {
    const n = lt(t);
    return uo.test(n) || !mo.test(n) && (i === "washer" ? ho : po).test(n);
  });
}
function Vn(i, e) {
  const t = T(i?.entities, e), s = T(i?.states, e)?.attributes ?? {}, o = e.split(".", 1)[0], a = [e.slice(o.length + 1), t?.name, t?.translation_key, s.friendly_name];
  return { entry: t, attributes: s, domain: o, name: a };
}
function bi(i, e) {
  const { entry: t, attributes: n, domain: s, name: o } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(s)) return !1;
  const a = o.map(lt).join(" "), r = Object.keys(n).map(lt), d = n.device_class ?? t?.device_class;
  if (i === "door")
    return s === "binary_sensor" && (d === "door" || d === "opening" || d === "window");
  const c = Array.isArray(n.options) && n.options.some((l) => bo.test(lt(l)));
  return i === "estimated_end" ? s === "sensor" && fo.test(a) && !sn.test(a) && !si.test(a) : i === "remaining" ? r.some((l) => ii.test(l)) ? !0 : si.test(a) ? !1 : ii.test(a) || s === "timer" && ti.test(a) || (d === "duration" || d === "timestamp" || yo.test(String(n.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(a) && !sn.test(a) : i === "unload" ? r.some((l) => ni.test(l)) || ni.test(a) : si.test(a) || ii.test(a) || ni.test(a) ? !1 : i === "phase" ? c || _t.test(a) || r.some((l) => _t.test(l)) || ti.test(a) && ei.test(a) && s === "sensor" : c || ei.test(a) || _t.test(a) || ti.test(a) || r.some((l) => _t.test(l) || ei.test(l));
}
function Gn(i, e, t) {
  const n = [.../* @__PURE__ */ new Set([...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])].map((l) => ({ id: l, ...Vn(i, l) })), s = new Set(n.filter(({ entry: l, name: u }) => l?.device_id && xt(e, u)).map(({ entry: l }) => l.device_id)), o = Object.entries(i?.devices ?? {}).flatMap(([l, u]) => !u || u.entry_type === "service" ? [] : !s.has(l) && !xt(e, [u.name_by_user, u.name, u.model, u.model_id]) ? [] : [l]), a = new Set(o), r = ({ entry: l, name: u }) => t ? l?.device_id === t : l?.device_id ? a.has(l.device_id) : xt(e, u), d = n.filter(r), c = () => {
    const l = T(i?.devices, t)?.area_id;
    return n.filter((u) => {
      if (!bi("door", u)) return !1;
      if (r(u)) return !0;
      const h = T(i?.devices, u.entry?.device_id), m = u.entry?.area_id || h?.area_id;
      return m ? m === l : [...u.name, h?.name_by_user, h?.name].some((y) => go.test(lt(y)) && xt(e, [y]));
    }).map(({ id: u }) => u);
  };
  return {
    devices: o,
    entities: (l) => l === "door" ? c() : d.filter((u) => bi(l, u) && (l !== "estimated_end" || bt(i, { entity: u.id }) === "timestamp")).map(({ id: u }) => u)
  };
}
function vo(i, e) {
  const t = new Set([e.status, e.phase, e.remaining].flatMap((o) => {
    const a = T(i?.entities, o?.entity)?.device_id;
    return a ? [a] : [];
  })), n = e.device ?? (t.size === 1 ? t.values().next().value : void 0);
  if (!n) return;
  const s = Object.entries(i?.entities ?? {}).flatMap(([o, a]) => a?.device_id === n && bi("estimated_end", Vn(i, o)) && bt(i, { entity: o }) === "timestamp" ? [{ entity: o }] : []);
  return s.length === 1 ? s[0] : void 0;
}
function Rt(i, e) {
  const t = we(e);
  return t ? i.states.get(t) : void 0;
}
function Fe(i, e) {
  const t = T(i, e?.entity);
  return Date.parse((e?.attribute ? t?.last_updated : t?.last_changed) ?? "");
}
function Zn(i, e) {
  return we(_e(i, e))?.normalize("NFD").replace(/\p{M}/gu, "");
}
function $o(i, e, t) {
  const n = Rt(i, _e(e, i.status)), s = Rt(i, _e(e, i.phase)), o = Fe(e, i.status), a = [
    n === "finished" || n === "unload" ? i.status : void 0,
    s === "finished" && (n !== "running" || Fe(e, i.phase) >= o) ? i.phase : void 0
  ].flatMap((d) => d && !d.attribute ? [Fe(e, d)] : []);
  if (i.unloadMode === "signal" && i.unload && !i.unload.attribute && Zn(e, i.unload) === "termine") {
    const d = Fe(e, i.unload);
    if (Number.isFinite(d) && d <= t) return d;
  }
  const r = a.filter((d) => Number.isFinite(d) && d <= t);
  return r.length ? Math.min(...r) : void 0;
}
function Jn(i, e) {
  if (i === void 0 || !Number.isFinite(i) || i > e) return { state: "unload" };
  const t = e - i;
  return { state: "unload", completedAt: i, elapsed: Math.floor(t / 6e4), refreshIn: 6e4 - t % 6e4 };
}
function wo(i, e) {
  const t = Rt(i, _e(e, i.status));
  if (!t) return "unavailable";
  const n = Rt(i, _e(e, i.phase)), s = t === "running" && n === "finished" && !(Fe(e, i.phase) < Fe(e, i.status));
  if (t === "running" && !s)
    return gt.find((a) => a === n) ?? "running";
  const o = s || t === "ready" && n === "finished" ? "finished" : t;
  if (o !== "ready" && o !== "unload" && o !== "finished") return o;
  if (i.unloadMode === "signal" && i.unload) {
    const a = Zn(e, i.unload);
    return a === "on" || a === "termine" ? "unload" : a === "off" || a === "vide" ? "ready" : a === "en cours" ? o === "finished" ? "finished" : "running" : o === "finished" ? "finished" : "unavailable";
  }
  return o;
}
function _o(i, e, t = Date.now(), n) {
  const s = e?.connected === !1 ? "unavailable" : wo(i, e?.states);
  if (s === "unload" || s === "finished" && i.unloadMode === "door") {
    const c = $o(i, e?.states, t);
    if (s === "unload") return Jn(c, t);
    if (c !== void 0) return { state: s, completedAt: c };
  }
  if (s !== "running" && !gt.some((c) => c === s)) return { state: s };
  const o = i.remaining ? co(e, i.remaining, t, n) : {}, a = i.estimatedEnd ?? (o.isTimestamp ? void 0 : vo(e, i)), r = lo(e, a, t) ?? o.end, d = Math.min(o.refreshIn ?? 1 / 0, r === void 0 ? 1 / 0 : r - t);
  return {
    state: s,
    ...o.minutes !== void 0 ? { minutes: o.minutes } : {},
    ...r !== void 0 ? { end: r } : {},
    ...Number.isFinite(d) ? { refreshIn: d } : {}
  };
}
function on(i) {
  if (i < 60) return `${i} min`;
  const e = Math.floor(i / 60);
  return i % 60 === 0 ? `${e} h` : `${e} h ${String(i % 60).padStart(2, "0")}`;
}
const xo = ve`
  :host {
    --noctis-intrinsic-height: 184px;
    --noctis-laundry-wash: #93c9ff;
    --noctis-laundry-rinse: #83deeb;
    --noctis-laundry-spin: #d5bdff;
    --noctis-laundry-dry: #ffc079;
    --noctis-laundry-ready: #bbc4d0;
    font: 14px/1.35 Roboto, system-ui, sans-serif;
  }

  :host([noctis-light-theme]) {
    --noctis-laundry-wash: #1d548c;
    --noctis-laundry-rinse: #00636d;
    --noctis-laundry-spin: #5b3e93;
    --noctis-laundry-dry: #874308;
    --noctis-laundry-ready: #515e6b;
  }

  .viewport {
    container-type: size;
  }

  .backdrop {
    position: absolute;
    inset: 0;
    z-index: -1;
    overflow: hidden;
  }

  .backdrop img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 58%;
  }

  .backdrop:is([data-background="night"], [data-background="nocturne"]) img { object-position: center; }

  .backdrop::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(0deg, #0d1e2b60, #0d1e2b14);
  }

  .picture-slot {
    grid-area: picture;
    --sprite-ratio: calc(384 / 507);
    position: relative;
    container-type: size;
    place-self: stretch;
    min-width: 0;
    min-height: 0;
  }

  .dryer .picture-slot { --sprite-ratio: calc(384 / 506); }
  [data-finish="light"] .washer .picture-slot { --sprite-ratio: calc(384 / 511); }
  [data-finish="light"] .dryer .picture-slot { --sprite-ratio: calc(384 / 513); }

  .picture {
    position: absolute;
    top: 50%;
    left: 50%;
    width: min(100%, var(--picture-limit, 122px), calc(100cqh * var(--sprite-ratio)));
    aspect-ratio: var(--sprite-ratio);
    transform: translate(-50%, -50%);
    filter: drop-shadow(0 3px 4px #130d0950);
  }

  .plate { display: block; width: 100%; height: 100%; }

  /* Match the centre and the usable circular glass aperture of each cutout. */
  .window {
    position: absolute;
    left: 49.76%;
    top: 47.78%;
    width: 70.05%;
    aspect-ratio: 1;
    transform: translate(-50%, -50%);
    overflow: hidden;
    isolation: isolate;
    border-radius: 50%;
    background: #151718;
  }

  .window.dryer { left: 50%; top: 46.22%; width: 47.78%; }
  [data-finish="light"] .window.washer { left: 49.84%; top: 47.64%; width: 70%; }
  [data-finish="light"] .window.dryer { left: 49.43%; top: 45.58%; width: 46.03%; }

  .window::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow: inset 0 0 10px 3px #100c0ad6;
    background: linear-gradient(145deg, #fce4c42c, transparent 38%, transparent 72%, #2b1a1240);
  }

  .drum {
    position: absolute;
    inset: -2%;
    width: 104%;
    height: 104%;
    object-fit: cover;
    border-radius: 50%;
  }

  .window:is([data-state="ready"], [data-state="unavailable"]) { visibility: hidden; }
  .window[data-state="wash"] .drum { animation: laundry-wash 2.8s ease-in-out infinite alternate; }
  .window[data-state="rinse"] .drum { animation: laundry-rinse 1.65s ease-in-out infinite alternate; filter: brightness(1.13) saturate(.62); }
  .window[data-state="rinse"]::after { background: linear-gradient(168deg, #d6f1fc50, transparent 45%, #68b7d44f 90%); }
  .window[data-state="spin"] .drum { animation: laundry-spin .72s linear infinite; }
  .window[data-state="dry"] .drum { animation: laundry-tumble 2.8s ease-in-out infinite; }
  .window:where(.dryer)[data-state="dry"] .drum { animation: laundry-dry 10s linear infinite; }
  .window[data-state="running"] .drum { animation: laundry-spin 7s linear infinite; }
  .window:is([data-state="unload"], [data-state="finished"]) .drum { transform: rotate(12deg); filter: brightness(.84) saturate(.52); }
  .window[data-state="paused"] .drum { filter: brightness(.85); }

  @keyframes laundry-wash { from { transform: rotate(-37deg); } to { transform: rotate(43deg); } }
  @keyframes laundry-rinse {
    0%, 18% { transform: rotate(14deg) scale(1.05); }
    34% { transform: rotate(-14deg) scale(1.08); }
    50%, 70% { transform: rotate(5deg) scale(1.09); }
    100% { transform: rotate(-23deg) scale(1.11); }
  }
  @keyframes laundry-spin { from { transform: scale(1.14) rotate(0); } to { transform: scale(1.14) rotate(360deg); } }
  @keyframes laundry-dry { from { transform: rotate(0); } to { transform: rotate(360deg); } }
  @keyframes laundry-tumble {
    0% { transform: rotate(0); }
    44% { transform: rotate(145deg); }
    62%, 75% { transform: rotate(216deg); }
    100% { transform: rotate(360deg); }
  }

  .band {
    position: relative;
    isolation: isolate;
    height: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    direction: ltr;
    background: var(--noctis-surface);
    color: var(--noctis-text);
  }

  .band section {
    --time-height: 22px;
    --completion-line: 15px;
    --below-height: calc(2 * var(--completion-line) - 3px);
    display: grid;
    grid-template: "name" max-content "info" 24px "timing" var(--below-height) / minmax(0, 1fr);
    align-content: center;
    justify-items: center;
    min-width: 0;
    min-height: 0;
    gap: 3px;
    padding: 5px 9px;
  }
  .band[data-pictures] section {
    grid-template: "name" max-content "picture" minmax(0, 1fr) "info" 24px "timing" var(--below-height) / minmax(0, 1fr);
  }
  .details { display: contents; }
  .machine-name {
    grid-area: name;
    margin: 0;
    max-width: 100%;
    padding: 1px 6px;
    box-sizing: border-box;
    border-radius: 6px;
    background: var(--noctis-surface);
    font-size: 16px;
    font-weight: 650;
    line-height: 18.75px;
    text-align: center;
    overflow-wrap: anywhere;
  }
  .info {
    grid-area: info;
    align-self: center;
    width: min(100%, 160px);
    min-width: 0;
    text-align: center;
  }
  .reading {
    margin: 0;
    padding: 2px 6px;
    border-radius: 9px;
    background: var(--noctis-surface);
    font-size: 16px;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  .band [data-state="ready"] .reading {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .timing {
    grid-area: timing;
    align-self: start;
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 4px;
    width: min(100%, 180px);
    height: var(--time-height);
    margin: 0;
    padding-inline: 3px;
    box-sizing: border-box;
    border-radius: 6px;
    font-size: 13px;
    line-height: var(--time-height);
    font-variant-numeric: tabular-nums;
    color: var(--noctis-muted);
    white-space: nowrap;
  }
  .timing[data-visible] { background: var(--noctis-surface); }
  .timing.completion {
    display: grid;
    grid-template-rows: repeat(2, var(--completion-line));
    gap: 0;
    height: calc(2 * var(--completion-line));
    line-height: var(--completion-line);
    text-align: center;
  }
  .remaining {
    font-size: 17px;
    font-weight: 700;
    color: var(--noctis-text);
  }
  .band :is([data-state="wash"], .washer[data-state="running"]) .phase { color: var(--noctis-laundry-wash); }
  .band [data-state="rinse"] .phase { color: var(--noctis-laundry-rinse); }
  .band [data-state="spin"] .phase { color: var(--noctis-laundry-spin); }
  .band :is([data-state="dry"], .dryer[data-state="running"]) .phase { color: var(--noctis-laundry-dry); }
  .band [data-state="ready"] .phase { color: var(--noctis-laundry-ready); }
  .band [data-state="unload"] .phase {
    padding: 0 4px;
    border-radius: 4px;
    background: #fff0f2;
    color: #9d2538;
    font-weight: 700;
    white-space: nowrap;
  }
  .band :is([data-state="unavailable"], [data-state="paused"]) .phase { color: var(--noctis-muted); }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .band[data-lateral] section {
    --phase-height: 22px;
    grid-template: "name" max-content "details" max-content / minmax(0, 1fr);
  }
  .band[data-lateral][data-pictures] section {
    grid-template-areas: var(--side-areas);
    grid-template-rows: max-content minmax(0, 1fr);
    grid-template-columns: var(--side-columns);
    column-gap: 5px;
  }
  .band[data-lateral][data-pictures] .washer {
    --side-areas: "name name" "details picture";
    --side-columns: minmax(0, 1.08fr) minmax(0, .92fr);
  }
  .band[data-lateral][data-pictures] .dryer {
    --side-areas: "name name" "picture details";
    --side-columns: minmax(0, .92fr) minmax(0, 1.08fr);
  }
  .band[data-lateral] .details {
    grid-area: details;
    position: relative;
    isolation: isolate;
    display: grid;
    grid-template-rows: var(--phase-height) calc(2 * var(--time-height));
    align-self: center;
    width: min(100%, 112px);
    min-width: 0;
  }
  /* The painted panel follows the last filled row. The three layout rows stay reserved. */
  .band[data-lateral] .details::before {
    content: "";
    position: absolute;
    inset: 0 0 auto;
    z-index: -1;
    height: var(--phase-height);
    border-radius: 9px;
    background: var(--noctis-surface);
  }
  .band[data-lateral] .details:has(.remaining)::before { height: calc(var(--phase-height) + var(--time-height)); }
  .band[data-lateral] .details:has(.timing time)::before { height: 100%; }
  .band[data-lateral][data-pictures] .washer .details { justify-self: end; }
  .band[data-lateral][data-pictures] .dryer .details { justify-self: start; }
  .band[data-lateral] .info {
    grid-area: auto;
    align-self: stretch;
    display: grid;
    align-items: center;
    width: 100%;
  }
  .band[data-lateral] .reading { padding: 0 2px; line-height: 17px; background: none; }
  .band[data-lateral] .timing {
    grid-area: auto;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: repeat(2, var(--time-height));
    place-items: stretch;
    text-align: center;
    gap: 0;
    width: 100%;
    height: auto;
    padding: 0;
    background: none;
  }
  .band[data-lateral] .timing.completion { line-height: var(--time-height); }
  @container (width <= 470px) {
    .band section { --time-height: 20px; --completion-line: 14px; padding: 5px; }
    .band[data-lateral] section { --phase-height: 32px; --time-height: 18px; }
    .picture-slot { --picture-limit: 77px; }
    .band[data-lateral] .picture-slot { --picture-limit: 62px; }
    .band[data-lateral] .washer .picture-slot { margin-inline-end: 10px; }
    .band[data-lateral] .dryer .picture-slot { margin-inline-start: 10px; }
    .machine-name { font-size: 15px; line-height: 17.5px; }
    .band[data-lateral][data-pictures] .machine-name { padding-inline: 2px; font-size: 14px; line-height: 16.25px; }
    .reading { font-size: 15px; }
    .band[data-lateral] .reading { font-size: 13.5px; line-height: 16px; }
    .band[data-lateral] [data-state="ready"] .reading {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      white-space: normal;
    }
    .timing { font-size: 12px; }
    .remaining { font-size: 15px; }
    .band[data-lateral] .timing.completion { font-size: 11px; letter-spacing: -.08px; }
  }

  .band[data-static] .window .drum { animation: none; }
  @media (prefers-reduced-motion: reduce) {
    .band .window .drum { animation: none; }
  }
`, ko = 2880 * 60;
function Ao(i) {
  return ["status", "phase", "door"].flatMap((e) => {
    const t = i[e];
    return t ? [{ signal: e, source: t }] : [];
  });
}
function So(i) {
  if (typeof i != "string") return;
  const e = Date.parse(i);
  if (!Number.isFinite(e)) return;
  const t = i.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1];
  return t ? Math.floor(e / 1e3) + +`0.${t}` : e / 1e3;
}
function Mo(i, e, t, n, s) {
  if (!Array.isArray(i) || i.length === 0 || i.length > 2e4) return;
  const o = [];
  for (const a of i) {
    if (!N(a) || typeof a.s != "string" || typeof a.lu != "number" || !Number.isFinite(a.lu) || a.lu < n || a.lu > s) return;
    const r = N(a.a) ? a.a : void 0;
    if (t.attribute && !r && we(a.s)) return;
    const d = !t.attribute && typeof a.lc == "number" ? a.lc : a.lu;
    if (!Number.isFinite(d) || d > a.lu) return;
    const c = we(t.attribute && we(a.s) ? T(r, t.attribute) : a.s);
    o.push({ signal: e, state: c, at: Math.max(d, n), recorded: !0, boundary: d <= n });
  }
  return o;
}
function Co(i, e, t, n) {
  const s = N(i) ? i : void 0, o = e.map(({ signal: a, source: r }) => Mo(T(s, r.entity), a, r, t, n));
  return { events: o.flatMap((a) => a ?? []), complete: o.every((a) => !!a) };
}
function zt(i) {
  return i === "running" || gt.some((e) => e === i);
}
function oi(i) {
  return zt(i) || i === "paused";
}
function zo(i) {
  const e = (t) => (t.boundary ? 0 : 2) + Number(t.recorded);
  return [...i].sort((t, n) => t.at - n.at || e(n) - e(t));
}
function Eo(i, e, t) {
  const n = zo(e), s = {}, o = (d) => d?.state ? i.states.get(d.state) : void 0;
  let a, r = 0;
  for (; r < n.length; ) {
    const d = n[r].at, c = { ...s }, l = {};
    for (; r < n.length && n[r].at === d; r++) {
      const _ = n[r], f = l[_.signal];
      f ? f.recorded === _.recorded && f.boundary === _.boundary && f.state !== _.state && (l[_.signal] = { ...f, state: void 0 }) : l[_.signal] = _;
    }
    Object.assign(s, l);
    const u = o(s.status), h = o(s.phase), m = o(c.status) !== u, y = o(c.phase) !== h;
    (m && oi(u) && !oi(o(c.status)) || a && zt(u) && y && zt(h)) && (a = void 0);
    const b = l.status && m && (u === "finished" || u === "unload") ? l.status : l.phase && y && h === "finished" ? l.phase : void 0, $ = b && !b.boundary && (l.status === b ? !oi(o(c.status)) : o(c.status) === "ready");
    b && (!a || $) && (a = { at: d, recorded: b.recorded && !b.boundary && !!u, opened: !1 }), a && (l.status && !u || l.phase && !l.phase.state && zt(u)) && (a.recorded = !1, a.opened = !1);
    const x = l.door;
    a && t && a.recorded && x?.recorded && !x.boundary && d > a.at && x.state === "on" && c.door?.state === "off" && c.door.recorded && (a.opened = !0);
  }
  return a;
}
const an = [0, 1500, 6e3];
class To {
  config;
  sources = [];
  key;
  session;
  hass;
  state;
  changed;
  live = [];
  last = /* @__PURE__ */ new Map();
  signature;
  history;
  end;
  recordedCycleMatches = !1;
  untimedEnd = !1;
  timer;
  generation = 0;
  busy = !1;
  attempts = 0;
  lastRequest = -1 / 0;
  get completedAt() {
    return this.end?.recorded && this.recordedCycleMatches ? this.end.at * 1e3 : void 0;
  }
  get currentCycleMatches() {
    return this.history?.complete === !0 && this.recordedCycleMatches;
  }
  suspend() {
    this.invalidate(), this.hass = void 0, this.history = void 0, this.end = void 0, this.recordedCycleMatches = !1, this.signature = void 0;
  }
  update(e, t, n, s) {
    if (e !== this.config) {
      this.config = e;
      const d = e.unloadMode === "door" && e.door && e.status ? JSON.stringify([e.status, e.phase, e.door, [...e.states]]) : void 0;
      d !== this.key && (this.suspend(), this.live = [], this.last.clear(), this.untimedEnd = !1, this.key = d, this.sources = d ? Ao(e) : []);
    }
    if (e.unloadMode !== "door") return n;
    if (!this.key) return n === "ready" ? "unavailable" : n === "finished" ? "unload" : n;
    if (!t || t.connected === !1)
      return this.hass && this.suspend(), n;
    t.connection !== this.session && (this.suspend(), this.live = [], this.last.clear(), this.untimedEnd = !1, this.session = t.connection), this.hass = t, this.state = n, this.changed = s;
    const o = Date.now() / 1e3, a = this.sources.map(({ signal: d, source: c }) => {
      const l = T(t.states, c.entity), u = So(c.attribute ? l?.last_updated : l?.last_changed);
      return {
        signal: d,
        state: we(_e(t.states, c)),
        stamp: u !== void 0 && u <= o ? u : void 0
      };
    }), r = JSON.stringify(a);
    if (r !== this.signature) {
      this.signature = r, this.invalidate();
      for (const { signal: c, state: l, stamp: u } of a) {
        const h = this.last.get(c), m = u ?? o;
        if (h?.state === l && (h?.at === m || u === void 0)) continue;
        const y = { signal: c, state: l, at: m, recorded: !1, boundary: !1 };
        this.live.push(y), this.last.set(c, y);
      }
      this.live = this.live.slice(-256);
      const d = a.some(({ signal: c, state: l, stamp: u }) => c !== "door" && u !== void 0 && !!l && ["finished", "unload"].includes(e.states.get(l) ?? ""));
      n === "unload" || n === "finished" ? this.untimedEnd ||= !d : n !== "ready" && n !== "unavailable" && (this.untimedEnd = !1), this.replay();
    }
    return this.schedule(), n === "unavailable" ? this.end || this.untimedEnd ? "unload" : n : this.end ? this.end.opened ? "ready" : "unload" : this.untimedEnd || n === "finished" || n === "unload" ? "unload" : n === "ready" && !this.currentCycleMatches ? "unavailable" : n;
  }
  replay() {
    this.config && (this.end = Eo(this.config, [...this.history?.events ?? [], ...this.live], this.history?.complete ?? !1), this.recordedCycleMatches = this.matchesCurrentCycle(), this.end?.opened && !this.currentCycleMatches && (this.end.opened = !1));
  }
  matchesCurrentCycle() {
    const e = /* @__PURE__ */ new Map();
    for (const t of this.history?.events ?? []) {
      const n = e.get(t.signal);
      (!n || n.at <= t.at) && e.set(t.signal, t);
    }
    return this.sources.every(({ signal: t }) => {
      if (t === "door") return !0;
      const n = this.last.get(t), s = e.get(t);
      return !!n && !!s && s.state === n.state && s.at >= n.at;
    });
  }
  invalidate() {
    this.generation++, this.attempts = 0, window.clearTimeout(this.timer), this.timer = void 0;
  }
  schedule() {
    if (this.busy || this.timer !== void 0 || !this.hass?.callWS || this.attempts >= an.length || this.state === "unavailable" || this.end?.opened || !this.end && !this.untimedEnd && this.state !== "ready" && this.state !== "finished" && this.state !== "unload" || this.attempts && this.currentCycleMatches && !this.end && !this.untimedEnd && this.state !== "finished" && this.state !== "unload") return;
    const e = Math.max(an[this.attempts], this.lastRequest + 1e3 - performance.now());
    this.timer = window.setTimeout(() => {
      this.timer = void 0, this.load();
    }, e);
  }
  async load() {
    const e = this.hass;
    if (!e?.callWS) return;
    this.busy = !0, this.attempts++, this.lastRequest = performance.now();
    const t = this.generation, n = this.sources, s = Date.now(), o = s - ko * 1e3;
    let a;
    try {
      const r = await Promise.race([
        e.callWS({
          type: "history/history_during_period",
          entity_ids: [...new Set(n.map(({ source: d }) => d.entity))],
          start_time: new Date(o).toISOString(),
          end_time: new Date(s).toISOString(),
          include_start_time_state: !0,
          significant_changes_only: !1,
          minimal_response: !1,
          no_attributes: n.every(({ source: d }) => !d.attribute)
        }),
        new Promise((d, c) => {
          a = window.setTimeout(() => c(new Error("Recorder timeout")), 8e3);
        })
      ]);
      if (t === this.generation) {
        const d = Co(r, n, o / 1e3, s / 1e3);
        (d.complete || !this.history?.complete) && (this.history = d), this.replay();
      }
    } catch {
    } finally {
      window.clearTimeout(a), this.busy = !1, t === this.generation && this.changed?.(), this.schedule();
    }
  }
}
const Oo = {
  ...qt,
  unavailable: "Indisponible"
}, ye = (i) => new URL(i, import.meta.url).href, qo = {
  night: ye("cozy-laundry-night.webp"),
  original: ye("cozy-laundry-original.webp"),
  slate: ye("cozy-laundry-nook.webp"),
  nocturne: ye("cozy-laundry-nocturne.webp")
}, tt = [
  { side: "washer", image: ye("cozy-laundry-wash.jpg"), plates: {
    dark: ye("cozy-laundry-washer-dark.webp"),
    light: ye("cozy-laundry-washer-light.webp")
  } },
  { side: "dryer", image: ye("cozy-laundry-dry.jpg"), plates: {
    dark: ye("cozy-laundry-dryer-dark.webp"),
    light: ye("cozy-laundry-dryer-light.webp")
  } }
];
class Io extends Me {
  static styles = [Pi, Bn, xo];
  static getConfigElement() {
    return document.createElement(pi);
  }
  static getStubConfig() {
    return { type: `custom:${Ze}`, background: "night" };
  }
  config = at({});
  homeAssistant;
  observations = tt.map(() => ({}));
  doors = tt.map(() => new To());
  readings = tt.map(() => ({ state: "unavailable" }));
  refreshTimer;
  isWide = !1;
  widthObserver = new ResizeObserver(([e]) => {
    const t = e.contentRect.width > 470;
    t !== this.isWide && (this.isWide = t, this.config.infoPosition === "auto" && this.requestUpdate());
  });
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.updateReadings(), (t?.locale?.language !== e?.locale?.language || t?.locale?.time_format !== e?.locale?.time_format || t?.locale?.time_zone !== e?.locale?.time_zone || t?.config?.time_zone !== e?.config?.time_zone) && this.requestUpdate();
  }
  setConfig(e) {
    this.config = at(e), this.updateReadings(), this.requestUpdate();
  }
  getGridOptions() {
    return { columns: 12, min_columns: 12, max_columns: 12, rows: this.config.infoPosition === "beside" ? 2 : 3, min_rows: 2 };
  }
  getCardSize() {
    return 4;
  }
  connectedCallback() {
    super.connectedCallback(), this.updateReadings(), this.updateComplete.then(() => {
      const e = this.renderRoot.querySelector(".viewport");
      this.isConnected && e && this.widthObserver.observe(e);
    });
  }
  disconnectedCallback() {
    this.clearRefresh();
    for (const e of this.doors) e.suspend();
    this.widthObserver.disconnect(), super.disconnectedCallback();
  }
  clearRefresh() {
    window.clearTimeout(this.refreshTimer), this.refreshTimer = void 0;
  }
  updateReadings() {
    const e = Date.now(), t = tt.map(({ side: o }, a) => {
      const r = this.config[o], d = _o(r, this.homeAssistant, e, this.observations[a]), c = this.doors[a], l = this.isConnected ? c.update(r, this.homeAssistant, d.state, () => this.updateReadings()) : d.state;
      return r.unloadMode === "door" && l === "unload" ? Jn(c.completedAt ?? d.completedAt, e) : l === d.state ? d : { state: l };
    });
    t.some(({ state: o, minutes: a, end: r, completedAt: d, elapsed: c }, l) => {
      const u = this.readings[l];
      return o !== u.state || a !== u.minutes || r !== u.end || d !== u.completedAt || c !== u.elapsed;
    }) && (this.readings = t, this.requestUpdate()), this.clearRefresh();
    const s = Math.min(...t.map((o) => o.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(s) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), Math.min(s, 2147483647)));
  }
  render() {
    const e = this.config.infoPosition === "beside" || this.config.infoPosition === "auto" && this.isWide, { background: t } = this.config;
    return Wn("Buanderie", p`
      <div class="band" data-position=${this.config.infoPosition} data-finish=${this.config.finish}
        ?data-lateral=${e} ?data-pictures=${this.config.showAppliances} ?data-static=${!this.config.animate}>
        ${t !== "none" ? p`
          <div class="backdrop" data-background=${t} aria-hidden="true"><img src=${qo[t]} alt=""></div>
        ` : g}
        ${tt.map(({ side: n, image: s, plates: o }, a) => {
      const { state: r, minutes: d, end: c, completedAt: l, elapsed: u } = this.readings[a], h = c === void 0 ? void 0 : nn(c, this.homeAssistant), m = l === void 0 ? void 0 : nn(l, this.homeAssistant), y = En[n];
      return p`
            <section class=${n} data-state=${r} aria-labelledby=${`${n}-name`}>
              <h3 class="machine-name" id=${`${n}-name`}>${y}</h3>
              ${this.config.showAppliances ? p`
                <div class="picture-slot" aria-hidden="true">
                  <div class="picture">
                    <img class="plate" src=${o[this.config.finish]} alt="">
                    <div class="window ${n}" data-state=${r}>
                      <img class="drum" src=${s} alt="">
                    </div>
                  </div>
                </div>
              ` : g}
              <div class="details">
                <div class="info">
                  <p class="reading" title=${r === "ready" ? this.config.readyLabel : g}>
                    <span class="phase" aria-live="polite">${r === "ready" ? this.config.readyLabel : Oo[r]}</span>
                  </p>
                </div>
                ${l !== void 0 && u !== void 0 && m ? p`
                  <p class="timing completion" data-visible>
                    <span class="elapsed">Depuis ${on(u)}</span>
                    <time datetime=${new Date(l).toISOString()}
                      title=${`Terminé le ${m.date} à ${m.time}`}>Terminé à ${m.time}</time>
                  </p>
                ` : p`
                <p class="timing" ?data-visible=${d !== void 0 || h !== void 0}>
                  <span class="duration-slot" ?hidden=${!e && d === void 0}>${d === void 0 ? g : p`
                    <span class="remaining"><span class="sr-only">Temps restant </span>${on(d)}</span>
                  `}</span>
                  ${e || d === void 0 || !h ? g : p`<span aria-hidden="true">·</span>`}
                  <span class="end-slot" ?hidden=${!e && !h}>${c === void 0 || !h ? g : p`
                    <time class="estimated-end" datetime=${new Date(c).toISOString()}
                      title=${`Fin le ${h.date} à ${h.time}`}>Fin ${h.time}</time>
                  `}</span>
                </p>
                `}
              </div>
            </section>
          `;
    })}
      </div>
    `);
  }
}
const Pt = ["status", "phase", "remaining", "unload"];
function Kn(i) {
  return i.unload_mode === "signal" || i.unload_mode === void 0 && (i.unload !== void 0 || i.door === void 0);
}
function rn(i, e) {
  const t = T(i?.states, e)?.attributes.options;
  return Array.isArray(t) ? t : [];
}
function ai(i) {
  return gt.some((e) => i.includes(e));
}
function ln(i, e, t) {
  const n = {}, s = [];
  if (!t || !T(i?.devices, t)) return { preset: n, ambiguous: s };
  const o = Gn(i, e, t), a = (b) => rn(i, b).map(Rs), r = o.entities("status").filter((b) => {
    const $ = a(b);
    return $.includes("ready") && $.includes("running") && !ai($);
  }), d = o.entities("status").filter((b) => {
    const $ = a(b);
    return $.includes("ready") && ai($);
  }), c = r.length ? r : d, l = o.entities("phase").filter((b) => !c.includes(b) && ai(a(b))), u = o.entities("remaining").flatMap((b) => {
    const $ = bt(i, { entity: b });
    return $ ? [{ id: b, format: $ }] : [];
  }), h = u.filter(({ format: b }) => b !== "timestamp"), m = (h.length ? h : u).map(({ id: b }) => b), y = Object.entries(i?.entities ?? {}).flatMap(([b, $]) => {
    if ($?.device_id !== t) return [];
    const x = rn(i, b).map(we);
    return ["en cours", "terminé", "vidé"].every((_) => x.includes(_)) ? [b] : [];
  });
  for (const [b, $] of Object.entries({ status: c, phase: l, remaining: m, unload: y }))
    $.length > 1 && s.push(b), $.length === 1 && (n[b] = b === "remaining" ? { entity: $[0], format: "auto" } : $[0]);
  return { preset: n, ambiguous: s };
}
function No(i, e, t) {
  const n = { ...i };
  e ? n.device = e : delete n.device;
  const s = new Set(Pt.filter((o) => Array.isArray(i.detected_sources) && i.detected_sources.includes(o)));
  if (e !== i.device) {
    for (const o of s) delete n[o];
    s.clear();
  }
  for (const o of Pt)
    n[o] !== void 0 || t[o] === void 0 || o === "unload" && !Kn(i) || (n[o] = t[o], s.add(o));
  return s.size ? n.detected_sources = [...s] : delete n.detected_sources, n;
}
const ri = {
  status: "État du cycle",
  phase: "Phase du cycle",
  remaining: "Temps restant",
  estimated_end: "Fin estimée (facultative)",
  unload: "Signal de vidage",
  door: "Capteur de porte"
}, Ro = ["phase", "remaining", "estimated_end", "unload"], it = (i) => ({
  select: { options: Object.entries(i).map(([e, t]) => ({ value: e, label: t })), mode: "dropdown" }
});
function nt(i) {
  return typeof i == "string" ? i : N(i) && typeof i.entity == "string" ? i.entity : void 0;
}
class Po extends Me {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${Ze}` };
  }
  setConfig(e) {
    at(e), this.config = e;
  }
  machine(e) {
    const t = this.config[e];
    return N(t) ? t : {};
  }
  updateConfig(e) {
    try {
      at(e);
    } catch (t) {
      return this.error = t instanceof Error ? t.message : String(t), !1;
    }
    return this.error = void 0, this.config = e, zn(this, e), !0;
  }
  updateMachine(e, t, n) {
    const s = { ...this.machine(e) };
    if (n === void 0 ? delete s[t] : s[t] = n, Pt.some((o) => o === t) && Array.isArray(s.detected_sources)) {
      const o = s.detected_sources.filter((a) => a !== t);
      o.length ? s.detected_sources = o : delete s.detected_sources;
    }
    return this.updateConfig({ ...this.config, [e]: s });
  }
  updateDevice(e, t) {
    const { preset: n } = ln(this.hass, e, t);
    this.updateConfig({ ...this.config, [e]: No(this.machine(e), t, n) });
  }
  updateSource(e, t, n, s) {
    const o = this.machine(e)[t], a = typeof s == "string" && s.trim() ? n === "attribute" ? s : s.trim() : void 0;
    if (n === "entity" && (!a || !N(o))) {
      const d = a && t === "remaining" && o === void 0 ? { entity: a, format: "auto" } : a;
      this.updateMachine(e, t, d);
      return;
    }
    const r = N(o) ? { ...o } : { entity: nt(o) };
    a === void 0 ? delete r[n] : Object.assign(r, { [n]: a }), this.updateMachine(e, t, r);
  }
  selector(e, t, n, s, o) {
    return p`
      <ha-selector data-field=${e} .hass=${this.hass} .label=${t} .selector=${n}
        .value=${s} .required=${!1}
        @value-changed=${(a) => {
      a.stopPropagation(), o(a.detail.value);
    }}></ha-selector>
    `;
  }
  scopeToggle(e, t, n) {
    return p`
      <label class="scope">
        <input type="checkbox" .checked=${t.has(e)} @change=${(s) => {
      s.currentTarget.checked ? t.add(e) : t.delete(e), this.requestUpdate();
    }}>
        ${n}
      </label>
    `;
  }
  devicePicker(e, t, n) {
    const o = (n ? [.../* @__PURE__ */ new Set([...t, n])] : t).map((r) => {
      const d = T(this.hass?.devices, r);
      return { value: r, label: d?.name_by_user || d?.name || d?.model || r };
    }), a = this.allDevices.has(e) ? { device: {} } : { select: { options: o, mode: "dropdown" } };
    return this.selector(
      "device",
      "Appareil (facultatif)",
      a,
      n,
      (r) => this.updateDevice(e, typeof r == "string" && r ? r : void 0)
    );
  }
  sourcePicker(e, t, n, s) {
    const o = n[t], a = nt(o), r = t === "door" ? { filter: { domain: "binary_sensor" } } : {}, d = this.allEntities.has(e) ? r : { include_entities: a ? [.../* @__PURE__ */ new Set([...s, a])] : s };
    return this.selector(
      t,
      ri[t],
      { entity: d },
      a,
      (c) => this.updateSource(e, t, "entity", c)
    );
  }
  stateField(e, t, n) {
    const s = n[t], o = Array.isArray(s) ? s.join(`
`) : "";
    return p`
      <label class="mapping">
        <span>${qt[t]}</span>
        <textarea rows="1" data-state=${t} .value=${o} @change=${(a) => {
      const r = a.currentTarget, d = r.value.split(`
`).map((u) => u.trim()).filter(Boolean), c = this.machine(e).states, l = { ...N(c) ? c : fi };
      d.length ? l[t] = d : delete l[t], this.updateMachine(e, "states", l) || (r.value = o);
    }}></textarea>
      </label>
    `;
  }
  machineFields(e, t) {
    const n = this.machine(e), s = typeof n.device == "string" ? n.device : void 0, o = Gn(this.hass, e, s), { preset: a, ambiguous: r } = ln(this.hass, e, s), d = (f) => f !== "unload" || Kn(n), c = r.filter((f) => !n[f] && d(f)), l = (f) => this.sourcePicker(e, f, n, o.entities(f)), u = n.remaining, h = nt(u), m = N(u) ? u.format ?? "minutes" : "minutes", y = m === "auto" && h ? bt(this.hass, {
      entity: h,
      attribute: N(u) && typeof u.attribute == "string" ? u.attribute.trim() : void 0
    }) : m, b = nt(n.phase), $ = T(this.hass?.states, b)?.attributes.friendly_name, x = N(n.states) ? n.states : fi, _ = ["status", ...Ro].filter((f) => (f !== "unload" || t === "signal") && nt(n[f]));
    return p`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${En[e]}</summary>
        <div class="fields">
          ${s || Object.keys(this.hass?.devices ?? {}).length ? p`
            ${this.devicePicker(e, o.devices, s)}
            ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils")}
          ` : g}
          ${s && Pt.some((f) => a[f] && !n[f] && d(f)) ? p`
            <button type="button" class="complete" @click=${() => this.updateDevice(e, s)}>Compléter les sources</button>
          ` : g}
          ${l("status")}
          ${l("remaining")}
          ${b || h ? p`
            <div class="summary">
              ${b ? p`<p>Phase du cycle · ${typeof $ == "string" ? $ : b}</p>` : g}
              ${h ? p`<p>${y ? `Format du temps restant · ${mi[y]}` : "Choisir le format du temps restant dans Sources avancées."}</p>` : g}
            </div>
          ` : g}
          ${c.length ? p`<p>Plusieurs sources possibles pour ${c.map((f) => ri[f].toLowerCase()).join(", ")}.</p>` : g}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          <details>
            <summary>Sources avancées</summary>
            <div class="fields">
              ${l("phase")}
              ${this.selector(
      "unload_mode",
      "Mode de suivi du vidage",
      it(Nn),
      t,
      (f) => this.updateMachine(e, "unload_mode", f ?? "none")
    )}
              ${t === "signal" ? l("unload") : g}
              ${t === "door" ? p`
                ${l("door")}
                <p>Le passage de porte fermée à ouverte après la fin du cycle sert de signal de vidage.</p>
              ` : g}
              ${l("estimated_end")}
              ${h ? this.selector(
      "format",
      "Format du temps restant",
      it(mi),
      m,
      (f) => this.updateSource(e, "remaining", "format", f)
    ) : g}
              ${_.map((f) => {
      const A = n[f];
      return p`
                  <label class="attribute">
                    <span>Attribut · ${ri[f]}</span>
                    <input type="text" data-field=${`attribute-${f}`}
                      .value=${N(A) ? A.attribute ?? "" : ""}
                      @input=${(v) => this.updateSource(e, f, "attribute", v.currentTarget.value)}>
                  </label>
                `;
    })}
            </div>
          </details>
          <details class="states">
            <summary>Correspondances des états</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${Ti.map((f) => this.stateField(e, f, x))}
            </div>
          </details>
        </div>
      </details>
    `;
  }
  render() {
    const { washer: e, dryer: t, background: n } = at(this.config);
    return p`
      <div class="editor">
        ${this.error ? p`<p class="error" role="alert">${this.error}</p>` : g}
        ${this.machineFields("washer", e.unloadMode)}
        ${this.machineFields("dryer", t.unloadMode)}
        <details class="appearance">
          <summary>Apparence</summary>
          <div class="fields">
            ${this.selector("background", "Fond", it(On), n, (s) => {
      const o = { ...this.config, background: s ?? "none" };
      delete o.show_background, this.updateConfig(o);
    })}
            ${this.selector(
      "info_position",
      "Position des informations",
      it(qn),
      this.config.info_position ?? "auto",
      (s) => this.updateConfig({ ...this.config, info_position: s ?? "auto" })
    )}
            ${this.selector(
      "finish",
      "Finition des machines",
      it(In),
      this.config.finish ?? "dark",
      (s) => this.updateConfig({ ...this.config, finish: s ?? "dark" })
    )}
            ${this.selector(
      "ready_label",
      "Libellé au repos",
      { text: { placeholder: qt.ready } },
      typeof this.config.ready_label == "string" ? this.config.ready_label : void 0,
      (s) => {
        const o = { ...this.config };
        typeof s == "string" && s.trim() ? o.ready_label = s : delete o.ready_label, this.updateConfig(o);
      }
    )}
            ${Object.entries(Tn).map(([s, o]) => p`
              <label class="scope">
                <input type="checkbox" .checked=${this.config[s] !== !1}
                  @change=${(a) => this.updateConfig({ ...this.config, [s]: a.currentTarget.checked })}>
                ${o}
              </label>
            `)}
          </div>
        </details>
      </div>
    `;
  }
  static styles = ve`
    .editor, .fields { display: grid; gap: 12px; }
    details { border: 1px solid var(--divider-color, #6b7280); border-radius: 8px; min-width: 0; }
    summary { cursor: pointer; padding: 10px 12px; font-weight: 600; }
    .fields { padding: 0 12px 12px; }
    ha-selector { display: block; min-width: 0; }
    p { margin: 0; color: var(--secondary-text-color); }
    .mapping, .scope { display: flex; gap: 8px; align-items: center; }
    .mapping > span { flex: 0 0 6em; }
    .attribute { display: grid; gap: 4px; }
    textarea, input[type="text"] {
      width: 100%; min-width: 0; box-sizing: border-box; padding: 6px;
      font: inherit; color: var(--primary-text-color); background: var(--secondary-background-color);
      border: 1px solid var(--divider-color, #6b7280); border-radius: 4px;
    }
    textarea { resize: vertical; }
    .error { color: var(--error-color, #b91c1c); }
    .complete {
      justify-self: start;
      padding: 6px 12px;
      border: 1px solid var(--divider-color, #6b7280);
      border-radius: 6px;
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      font: inherit;
      cursor: pointer;
    }
  `;
}
const Dt = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function Et(i, e) {
  const t = i.profile ?? "custom", [, n, s] = Dt[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? s] : [n, s];
}
function Yn(i, e) {
  return i === "temperature" ? e ? ["#1854ba", "#096934", "#bc2727"] : ["#599aff", "#68df81", "#ff6860"] : e ? ["#994c00", "#007268", "#8133ac"] : ["#ffc053", "#39dfc9", "#ce91ff"];
}
function Xn(i, e, t) {
  const n = Et(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((s) => Number((s * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((s) => Number((s + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function Do(i, e, t, n, s) {
  const o = Number(t), a = Xn(i, e, n);
  if (!(!t.trim() || !Number.isFinite(o) || !a))
    return Yn(e, s)[o < a[0] - 1e-9 ? 0 : o > a[1] + 1e-9 ? 2 : 1];
}
function jo(i, e, t, n) {
  const s = Xn(i, e, t.unit);
  if (!s) return;
  const [o, a] = s.map((l, u) => l < t.lo - 1e-9 || !u && l <= t.lo + 1e-9 ? 1 : l > t.hi + 1e-9 || u && l >= t.hi - 1e-9 ? 0 : 0.5 - (l - t.middle) / t.range * 0.68), [r, d, c] = Yn(e, n);
  return [{ offset: a, color: c }, { offset: a, color: d }, { offset: o, color: d }, { offset: o, color: r }];
}
const Qn = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, es = { temperature: "#ffb54d", humidity: "#54baff" }, ts = { card: "Toute la carte", indicators: "Derrière les informations" }, is = { overlay: "Superposées", split: "Haut et bas" };
function Lo(i) {
  if (i !== void 0) {
    if (!N(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(Qn, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(Dt, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(ts, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(is, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function ns(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function ss(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function Fo(i, e, t, n, s) {
  const o = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (l, u, h) => `${(Number(u) * e / 1e3).toFixed(2)} ${(Number(h) * t / 100).toFixed(2)}`), [a, r] = o.slice(o.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: o, x: a, y: r };
  const d = s.createElementNS("http://www.w3.org/2000/svg", "path"), c = [];
  for (const l of o.match(/M[^M]+/g) ?? []) {
    d.setAttribute("d", l);
    const u = d.getTotalLength(), h = Math.min(120, Math.floor(u / 8));
    if (!h) {
      c.push(l);
      continue;
    }
    for (let m = 0; m < h; m++) {
      const y = d.getPointAtLength((m + 0.5) * u / h);
      c.push(ss(y.x, y.y, 1.35));
    }
  }
  return { trace: c.join(""), x: a, y: r };
}
function Ho(i, e, t, n, s, o) {
  const a = n * 36e5, r = t - a, d = [];
  let c = [], l = -1 / 0;
  for (const $ of i) {
    if (!N($) || typeof $.lu != "number" || !Number.isFinite($.lu)) return "";
    const x = $.lu * 1e3;
    if (x <= l || x > t + 1) return "";
    l = x;
    const _ = typeof $.s == "string" && $.s.trim() ? Number($.s) : NaN;
    if (!Number.isFinite(_) || !N($.a) || $.a.unit_of_measurement !== e) {
      c = [];
      continue;
    }
    c.length || d.push(c), x <= r && (c.length = 0), c.push([Math.max(r, x), _]);
  }
  c.length && c.at(-1)[1] === s && l < t && c.push([t, s]);
  const u = d.filter(($) => $.length > 1).slice(-48);
  if (!u.length) return "";
  let h = 1 / 0, m = -1 / 0;
  for (const $ of u) for (const [, x] of $)
    h = Math.min(h, x), m = Math.max(m, x);
  const y = Math.max(m - h, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  o?.({ middle: (h + m) / 2, range: y, unit: e, lo: h, hi: m });
  const b = Math.floor(144 / u.length);
  return u.map(($) => {
    const x = Math.min($.length, b), _ = Array.from({ length: x }, (v, w) => {
      const [S, M] = $[Math.round(w * ($.length - 1) / (x - 1))], k = Math.round((S - r) / a * 1e4) / 10, C = Math.round(500 - (M - (h + m) / 2) / y * 680) / 10;
      return { x: k, y: C };
    }), f = (v) => {
      const w = _[v], S = _[v + 1];
      return w && S && w.x < S.x ? (S.y - w.y) / (S.x - w.x) : 0;
    }, A = (v) => {
      const w = f(v - 1), S = f(v);
      return w * S > 0 ? Math.sign(w) * Math.min(Math.abs(w), Math.abs(S)) : 0;
    };
    return _.map(({ x: v, y: w }, S) => {
      if (!S) return `M${v} ${w}`;
      const M = _[S - 1], k = (v - M.x) / 3;
      return `C${(M.x + k).toFixed(2)} ${(M.y + k * A(S - 1)).toFixed(2)} ${(v - k).toFixed(2)} ${(w - k * A(S)).toFixed(2)} ${v} ${w}`;
    }).join("");
  }).join("");
}
const ke = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Zt = (i) => (...e) => ({ _$litDirective$: i, values: e });
let Jt = class {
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
const os = "important", Uo = " !" + os, te = Zt(class extends Jt {
  constructor(i) {
    if (super(i), i.type !== ke.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
      const s = e[n];
      if (s != null) {
        this.ft.add(n);
        const o = typeof s == "string" && s.endsWith(Uo);
        n.includes("-") || o ? t.setProperty(n, o ? s.slice(0, -11) : s, o ? os : "") : t[n] = s;
      }
    }
    return ie;
  }
});
const { I: Wo } = to, cn = (i) => i, Bo = (i) => i.strings === void 0, dn = () => document.createComment(""), st = (i, e, t) => {
  const n = i._$AA.parentNode, s = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const o = n.insertBefore(dn(), s), a = n.insertBefore(dn(), s);
    t = new Wo(o, a, i, i.options);
  } else {
    const o = t._$AB.nextSibling, a = t._$AM, r = a !== i;
    if (r) {
      let d;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (d = i._$AU) !== a._$AU && t._$AP(d);
    }
    if (o !== s || r) {
      let d = t._$AA;
      for (; d !== o; ) {
        const c = cn(d).nextSibling;
        cn(n).insertBefore(d, s), d = c;
      }
    }
  }
  return t;
}, Ee = (i, e, t = i) => (i._$AI(e, t), i), Vo = {}, Di = (i, e = Vo) => i._$AH = e, Go = (i) => i._$AH, li = (i) => {
  i._$AR(), i._$AA.remove();
};
const pt = Zt(class extends Jt {
  constructor() {
    super(...arguments), this.key = g;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (Di(i), this.key = e), t;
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
function yi(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function jt(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const s = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (s?.startsWith("data:image/webp;base64,")) return s;
  }
  return new URL(n, import.meta.url).href;
}
function Zo(i, e = []) {
  return He[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: jt(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: jt(i, n) }
  }] : []);
}
function Lt(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function Jo(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!N(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !Lt(e.mask, !0) || e.layer !== void 0 && !Lt(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function Ko(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((a) => Math.round(a * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const s = i.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [a, r] = s, d = 1 - a - r, c = [3.2406 * a - 1.5372 * r - 0.4986 * d, -0.9689 * a + 1.8758 * r + 0.0415 * d, 0.0557 * a - 0.204 * r + 1.057 * d], l = Math.max(...c);
    if (l > 0) return `rgb(${c.map((u) => Math.round(255 * Math.max(0, u / l) ** (1 / 2.2))).join(",")})`;
  }
  const o = i.color_temp_kelvin;
  if (typeof o == "number" && Number.isFinite(o) && o > 0) {
    const a = Math.max(0, Math.min(1, (o - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + a * 119)},${Math.round(52 + a * 203)})`;
  }
  return e;
}
function kt(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const s = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const o = e.attributes, a = Array.isArray(o.supported_color_modes) ? o.supported_color_modes : [o.color_mode], r = a.some((u) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u)), d = o.brightness, c = r && typeof d == "number" && Number.isFinite(d) ? Math.max(0, Math.min(255, d)) / 255 : 1, l = a.some((u) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u));
  return { power: s * c, color: i.dynamic && l ? Ko(o, t) : t };
}
function Yo(i, e) {
  const t = new Set(i.map((d) => d.entity)), n = e?.connected === !1 ? void 0 : e?.states, s = (d) => {
    const c = T(n, d)?.attributes.entity_id;
    return Array.isArray(c) ? c.filter((l) => typeof l == "string") : [];
  }, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  function r(d) {
    const c = o.get(d);
    if (c) return c;
    const l = [d], u = new Set(l), h = /* @__PURE__ */ new Set();
    for (; l.length; ) {
      const y = l.pop(), b = s(y);
      b.length || h.add(y);
      for (const $ of b)
        u.has($) || (u.add($), l.push($));
    }
    u.delete(d);
    const m = { seen: u, leaves: h };
    return o.set(d, m), m;
  }
  return i.map((d) => {
    const c = T(n, d.entity);
    if (c?.state !== "on" || !s(d.entity).length) return kt(d, c);
    const { seen: l, leaves: u } = r(d.entity), h = new Set(u);
    for (const y of l)
      if (t.has(y))
        for (const b of r(y).leaves) h.delete(b);
    for (const y of h)
      a.has(y) ? h.delete(y) : a.add(y);
    if (h.size === u.size) return kt(d, c);
    let m = kt(d);
    for (const y of h) {
      const b = kt(d, T(n, y));
      b.power > m.power && (m = b);
    }
    return m;
  });
}
function O(i, e, t, n, s, o = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${s}" rx="${o}"/>`;
}
const Z = "#101426", oe = "url(#oak)", re = "url(#cloth)", vi = "url(#sky)", Ft = (i) => O(i, 312, 10, 82, Z), un = Ft(352) + Ft(676) + O(335, 299, 369, 17, oe), hn = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', pn = (i) => O(i, 253, 77, 60, re, 14), je = (i) => Ft(i + 5) + Ft(i + 86) + O(i, 259, 100, 79, re, 22), Xo = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + O(128, 306, 74, 87, oe, 21), Qo = O(385, 0, 3, 104, Z) + O(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${Z}"/>`, ci = Array.from({ length: 5 }, (i, e) => O(300 + e * 58, 130, 56, 160, re)).join(""), At = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${Z}" stroke="#637189" stroke-width="8"/>`, ea = [0, 1, 2].map((i) => O(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, oe) + O(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, Z)).join(""), ct = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", O(302, 228, 400, 149, re, 34) + pn(343) + pn(580) + O(282, 293, 445, 83, Z, 24) + O(329, 309, 351, 35, re, 13) + O(449, 363, 83, 55, Z) + O(382, 355, 214, 15, oe, 8)],
  cuisine: ["Cuisine", ci + O(276, 54, 347, 127, oe) + O(280, 181, 339, 4, "#ffcb81") + hn + O(245, 274, 482, 112, oe) + O(230, 268, 510, 13, "#bdb7b7") + O(325, 293, 126, 87, Z) + O(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", je(305) + je(588) + un + je(394) + O(485, 239, 42, 60, oe, 20) + O(496, 224, 19, 25, oe)],
  chambre: ["Chambre", O(264, 188, 358, 183, oe, 34) + O(280, 235, 152, 74, "#e1c4ab", 24) + O(447, 235, 151, 74, "#bcaeae", 24) + O(245, 286, 479, 109, re, 27) + O(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", un + O(511, 233, 19, 68, Z) + O(411, 147, 222, 130, Z, 9) + O(417, 153, 210, 115, vi) + je(379) + O(368, 227, 122, 98, re, 19)],
  bains: ["Salle de bains", ci + hn + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${re}"/>` + O(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", ci + O(349, 203, 117, 139, "#c2cad4", 14) + O(389, 311, 98, 79, re, 10) + O(353, 283, 229, 77, "#a4adbf", 38) + O(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", O(288, 187, 403, 202, re) + O(271, 171, 437, 22, oe) + At(391, 300) + At(586, 300) + O(299, 201, 380, 22, Z) + O(479, 111, 77, 60, re, 14)],
  garage: ["Garage", O(232, 56, 493, 335, Z) + Array.from({ length: 6 }, (i, e) => O(240, 65 + e * 50, 478, 47, re)).join("") + At(357, 345) + At(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + O(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", O(311, 48, 203, 342, oe) + O(470, 211, 31, 8, "#f4c985") + O(536, 306, 159, 82, Z) + O(523, 291, 184, 20, oe)],
  couloir: ["Couloir", ea + O(398, 125, 125, 195, vi) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", O(0, 247, 800, 9, Z) + Array.from({ length: 10 }, (i, e) => O(20 + e * 80, 251, 5, 120, Z)).join("") + je(290) + je(579) + O(470, 304, 10, 95, Z) + O(409, 299, 134, 11, oe)]
}, mn = /* @__PURE__ */ new Map();
function $i(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = mn.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (o, a) => O(a * 47, 154 + a * 73 % 107, 49, 225, "#303653") + O(a * 47 + 13, 184 + a * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${O(0, 0, 800, 450, vi)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : O(-117, -240, 635, 611, "url(#wall)") + O(532, 0, 10, 375, Z) + O(738, 0, 14, 375, Z)}
    ${O(0, 368, 800, 83, Z)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${Xo}${ct[i][1]}${Qo}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return mn.set(i, s), s;
}
function as(i, e = !1) {
  if (Lt(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function ta(i) {
  if (i === void 0) return;
  if (!N(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(ct, i.scene) || i.url !== void 0) || i.url !== void 0 && !as(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(He, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${yi(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (Jo(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function ia(i, e) {
  const t = i.cozy ? jt(i.cozy) : i.scene ? $i(i.scene) : i.url;
  if (!t) return g;
  const n = i.x ?? 50, s = i.y ?? 50;
  return pt(t, p`<div class="scene" aria-hidden="true" style=${te({
    "--veil": String((i.shade ?? (i.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${te({
    left: `${n}%`,
    top: `${s}%`,
    transformOrigin: `${n}% ${s}%`,
    transform: `translate(${-n}%,${-s}%) scale(${(i.zoom ?? 100) / 100})`,
    opacity: String((i.opacity ?? 100) / 100)
  })}>
      <img alt="" src=${t} decoding="async" loading="lazy" referrerpolicy="no-referrer"
        @load=${(o) => {
    const a = o.currentTarget, r = a.parentElement;
    a.naturalHeight && r && (r.style.setProperty("--ratio", String(a.naturalWidth / a.naturalHeight)), r.setAttribute("data-ready", ""));
  }}>
      ${i.zones?.map((o, a) => {
    const r = e[a], d = o.mask ?? o.layer, c = d ? `url("${d}")` : void 0;
    return p`<div class="emitter" data-kind=${o.layer ? "layer" : o.mask ? "mask" : "halo"}
          style=${te({
      left: `${o.x}%`,
      top: `${o.y}%`,
      width: `${o.extent}%`,
      height: `${o.extent}%`,
      transform: d ? `translate(-${o.anchor_x ?? 50}%,-${o.anchor_y ?? 50}%)` : void 0,
      color: r.color,
      opacity: String(r.power),
      maskImage: o.mask ? c : void 0,
      backgroundImage: o.layer ? c : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const na = ve`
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
`, sa = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, oa = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function W(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function de(i) {
  return W(i) && i?.mode !== "console";
}
function rs(i, e) {
  if (!N(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(sa, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(oa, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Ne = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, ls = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, cs = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, ue = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, $e = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function Ve(i) {
  return {
    explicit: [i.band_icon, i.band_name, i.band_targets].some((t) => t !== void 0),
    band_icon: i.band_icon ?? !0,
    band_name: i.band_name ?? i.display === "mode",
    band_targets: i.band_targets ?? (i.display ? i.display === "target" : i.show_target_temperature !== !1 && i.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(i.readings?.target_temperature?.mode ?? ""))
  };
}
function Ge(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function aa(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, s, o, a] of [
    [e, ls, ue, "Éclairages"],
    [t, cs, $e, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!N(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(s)].some(
        (r) => n[r] !== void 0 && typeof n[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${a}.`);
      if (n.readings !== void 0) {
        if (!N(n.readings)) throw new Error(`Réglages d’affichage invalides : ${a}.`);
        for (const [r, d] of Object.entries(n.readings)) {
          if (!Object.hasOwn(o, r)) throw new Error(`Information inconnue : ${r}.`);
          rs(d, r);
        }
      }
    }
  if (N(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !Ge("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !Ge("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (N(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !Ge("climate", t.entity) || t.modes !== void 0 && (!N(t.modes) || Object.entries(t.modes).some(
    ([n, s]) => !Object.hasOwn(Ne, n) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const mt = "noctis-room-card", fn = `custom:${mt}`, wi = "noctis-room-card-editor", le = [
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
], ds = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, us = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, hs = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, ps = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, ft = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, ra = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, Ue = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: ft.garage
};
function ji(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const We = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, la = le.filter((i) => "coverClasses" in i);
function ms(i) {
  return la.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function _i(i) {
  return i === "doors" || i === "windows";
}
const gn = Object.keys(We);
function xi(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...gn.slice(0, -2), "lighting", "climate"] : gn;
  return [...t, ...n.filter((s) => !t.includes(s))];
}
function Te(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function Be(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const ki = "auto", ca = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function yt(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function fs(i) {
  if (!N(i) || i.type !== fn)
    throw new Error(`Type de carte attendu : ${fn}.`);
  if (Lo(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const s of ["name", "area", "area_icon", "ambient_device"])
    if (i[s] != null && typeof i[s] != "string")
      throw new Error(`Le champ ${s} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(ds, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const s of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...le.map(({ field: o }) => o)])
    if (i[s] !== void 0 && typeof i[s] != "boolean")
      throw new Error(`Le champ ${s} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!N(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const s of le) {
      const o = i.metrics[s.key];
      if (o === void 0) continue;
      if (!N(o)) throw new Error(`Réglages invalides : ${s.label}.`);
      if (rs(o, s.label), o.opening_icon !== void 0 && (s.key !== "doors" && s.key !== "windows" || typeof o.opening_icon != "string" || !Object.hasOwn(ft, o.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${s.label}.`);
      if (o.opening_visibility !== void 0 && (!("coverClasses" in s) || typeof o.opening_visibility != "string" || !Object.hasOwn(ra, o.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${s.label}.`);
      if (o.active_only !== void 0 && (s.key !== "presence" || typeof o.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (o.show_trend !== void 0 && (s.key !== "temperature" || typeof o.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${s.label}.`);
      if (gs(s) && o.precision !== void 0 && (typeof o.precision != "number" || !Number.isInteger(o.precision) || o.precision < 0 || o.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = o.entities;
      if (a !== void 0 && (!Array.isArray(a) || s.domain === "sensor" && a.length > 1 || a.some((r) => typeof r != "string" || !ca.test(r) || !yt(s, r))))
        throw new Error(`Sélection d’entités invalide : ${s.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!N(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const s = /* @__PURE__ */ new Set();
      for (const o of e.items) {
        if (!N(o) || !ji(o.entity) || s.has(o.entity) || o.type !== void 0 && (typeof o.type != "string" || o.type !== "auto" && o.type !== "custom" && !Object.hasOwn(Ue, o.type)) || o.visibility !== void 0 && o.visibility !== "always" && o.visibility !== "open" || o.legacy_group !== void 0 && o.legacy_group !== "doors" && o.legacy_group !== "windows" || [o.icon, o.open_icon].some((a) => a !== void 0 && typeof a != "string"))
          throw new Error("Ouverture invalide ou en double.");
        s.add(o.entity);
      }
    }
  }
  if (aa(i), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((s) => typeof s != "string" || !Object.hasOwn(We, s)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive") throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(us, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(hs, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(ps, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (ta(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const t = { ...i };
  t.history?.style === "wave" && (t.history = { ...t.history, style: "fine" });
  const n = t.background;
  return t.mode === "immersive" && !n?.cozy && !n?.scene && !n?.url && (t.background = { ...n, cozy: "salon" }), i.name == null && delete t.name, i.area == null && delete t.area, i.area_icon == null && delete t.area_icon, t;
}
function gs(i) {
  return i.key === "temperature";
}
function da(i) {
  return le.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return Tt(i, e) && W(t) && t?.opening_visibility !== "hidden";
  });
}
function bn(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function Tt(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const yn = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) n.set(i[s], s);
  return n;
}, Se = Zt(class extends Jt {
  constructor(i) {
    if (super(i), i.type !== ke.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(i, e, t) {
    let n;
    t === void 0 ? t = e : e !== void 0 && (n = e);
    const s = [], o = [];
    let a = 0;
    for (const r of i) s[a] = n ? n(r, a) : a, o[a] = t(r, a), a++;
    return { values: o, keys: s };
  }
  render(i, e, t) {
    return this.dt(i, e, t).values;
  }
  update(i, [e, t, n]) {
    const s = Go(i), { values: o, keys: a } = this.dt(e, t, n);
    if (!Array.isArray(s)) return this.ut = a, o;
    const r = this.ut ??= [], d = [];
    let c, l, u = 0, h = s.length - 1, m = 0, y = o.length - 1;
    for (; u <= h && m <= y; ) if (s[u] === null) u++;
    else if (s[h] === null) h--;
    else if (r[u] === a[m]) d[m] = Ee(s[u], o[m]), u++, m++;
    else if (r[h] === a[y]) d[y] = Ee(s[h], o[y]), h--, y--;
    else if (r[u] === a[y]) d[y] = Ee(s[u], o[y]), st(i, d[y + 1], s[u]), u++, y--;
    else if (r[h] === a[m]) d[m] = Ee(s[h], o[m]), st(i, s[u], s[h]), h--, m++;
    else if (c === void 0 && (c = yn(a, m, y), l = yn(r, u, h)), c.has(r[u])) if (c.has(r[h])) {
      const b = l.get(a[m]), $ = b !== void 0 ? s[b] : null;
      if ($ === null) {
        const x = st(i, s[u]);
        Ee(x, o[m]), d[m] = x;
      } else d[m] = Ee($, o[m]), st(i, s[u], $), s[b] = null;
      m++;
    } else li(s[h]), h--;
    else li(s[u]), u++;
    for (; m <= y; ) {
      const b = st(i, d[y + 1]);
      Ee(b, o[m]), d[m++] = b;
    }
    for (; u <= h; ) {
      const b = s[u++];
      b !== null && li(b);
    }
    return this.ut = a, Di(i, d), ie;
  }
});
function ua(i) {
  return i >= 225 && i < 410;
}
function Li(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const bs = 54;
function ha(i, e, t, n = 56, s = 8) {
  const o = (d) => Math.max(2, Math.round((d + s) / (n + s))) * (n + s) - s, a = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: o(a ? (i - Li(i)) / e : i / e + (t === "overlay" ? 0 : bs)), side: a };
}
function vn(i, e, t, n) {
  const { width: s, height: o } = i, a = s >= 148 && o >= 100 && (e === "side" || e === "auto" && o > s * 1.35), r = n && (e === "overlay" || !a && o < 114), d = a ? Li(s) : s, c = Math.max(0, Math.min(5, Math.floor((Math.min(d, o) - 44) / 2))), l = Math.max(0, d - 2 * c), u = 47, h = !a && !n, m = a ? Math.floor((o - 2 * c + 3) / u) : Math.max(1, Math.min(2, Math.floor((o * (n ? 0.4 : 1) - (h ? 0 : 2 * c) + 3) / u))), y = t.reduce((k, C) => k + (C.preferred ?? C.width) + 3, -3), b = !a && !n && m > 1 && ua(s) && t.length > 1 && y > l, $ = /* @__PURE__ */ new Map(), x = () => {
    const k = [[]];
    let C = l;
    for (const { key: E } of t) {
      const I = $.get(E);
      if (I === void 0) continue;
      const R = k.at(-1);
      (C < I || a && R.length || b && R[0] === "title") && (k.push([]), C = l), k.at(-1).push(E), C -= I + 3;
    }
    return k;
  }, _ = [...t].sort((k, C) => k.priority - C.priority);
  for (const { key: k, minimum: C } of _)
    k !== "more" && C > l || ($.set(k, Math.min(C, l)), x().length > m && $.delete(k));
  const f = x().length;
  for (const { key: k, width: C, alternatives: E } of _) {
    const I = $.get(k);
    if (I !== void 0) {
      for (const R of E ?? [C])
        if (!(R > l)) {
          if ($.set(k, R), x().length <= f) break;
          $.set(k, I);
        }
    }
  }
  const A = _.find((k) => k.fallback);
  !$.size && A && l > 0 && $.set(A.key, l);
  const v = $.size ? x() : [], w = v.length * u - 3, S = h ? Math.max(0, Math.min(c, Math.floor((o - w) / 2))) : c, M = v.length ? a ? d : Math.min(o, w + S * 2) : 0;
  return { rows: v, widths: $, side: a, overlay: r, padding: c, blockPadding: S, size: M };
}
const pa = ve`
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
  .band .shortcut[data-selected] { padding-inline:2px; gap:4px; font-size:13px }
  .band .shortcut[data-selected] > ha-icon { --mdc-icon-size:19px; --ha-icon-display-size:19px }
  .band .shortcut[data-selected] .band-dual { flex:none }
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
  .band [data-metric=show_temperature] [data-emphasis] .value:has(.measure-unit),
  .measure-strip[data-band] [data-probe-metric=show_temperature][data-emphasis] .value { font-size:18.4px; font-weight:650 }
  .band [data-metric=show_humidity] [data-emphasis] .value:has(.measure-unit),
  .measure-strip[data-band] [data-probe-metric=show_humidity][data-emphasis] .value { font-size:15.12px }
  .band .metric-body .value.ambient-unavailable { font-size:12px }
  .metric[data-metric=show_humidity] :is(.icon,.value) { color:var(--noctis-humidity,#9abecd) }
  :host([noctis-light-theme]) .metric { --noctis-humidity:#365d6d }
  .band[data-immersive] .metric { --noctis-humidity:#9abecd }
  .metric[data-opening=closed] :is(ha-icon,[data-roof]) { color:var(--noctis-muted) }
  .metric[data-opening=open] :is(ha-icon,[data-roof]) {
    color:color-mix(in srgb,#e8586e 68%,var(--noctis-text));
  }
  .metric[data-opening=unknown] ha-icon { color:color-mix(in srgb,#d9a966 68%,var(--noctis-text)) }
  .metric[data-opening=unavailable] ha-icon { color:color-mix(in srgb,#9a8fd4 70%,var(--noctis-text)) }
  .trend { display:grid; place-items:center; flex:none; margin-inline-start:-1px; color:var(--noctis-muted) }
  .trend svg { display:block; inline-size:14px; block-size:14px }
  [data-emphasis] .trend svg { inline-size:16.8px; block-size:16.8px }
  .trend[data-trend=up] { color:color-mix(in srgb,#ee8241 72%,var(--noctis-text)) }
  .trend[data-trend=down] { color:color-mix(in srgb,#5394df 72%,var(--noctis-text)) }
  .band .more { font-size:min(21px,75cqmin); padding-bottom:min(6px,10cqmin); font-weight:700 }
  .band .console-access { font-size:12px; min-inline-size:0; padding-inline:0; overflow:hidden }
  .room-summary { display:grid; margin-top:10px; gap:4px; overflow-wrap:anywhere }
  .room-summary button { width:100%; height:auto; min-height:44px; padding:6px 10px; justify-content:start; text-align:start }
  .room-summary button:disabled { background:none; opacity:1 }
`, Y = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function ma({ width: i, height: e }, t, n, s, o) {
  const { padding: a, gap: r, titleHeight: d, areaHeight: c, metricHeight: l } = Y, u = i - 2 * a, h = e - 2 * a, m = Math.max(0, Math.floor((h + r) / (l + r))), y = n === "vertical" || n === "manual", b = (x) => {
    const _ = (u - (x - 1) * r) / x, f = t.flatMap(({ widths: E }, I) => {
      const R = E.findIndex((D) => D <= _);
      return R < 0 ? [] : [{ index: I, variant: R }];
    }).slice(0, x * m), A = Math.min(x, Math.max(1, f.length)), v = Math.ceil(f.length / A);
    let w = h - v * l - Math.max(0, v - 1) * r;
    const S = d + (f.length ? r : 0), M = s && u >= 28 && w >= S;
    M && (w -= S);
    const k = c + (M || f.length ? r : 0), C = o && u >= 28 && w >= k;
    return {
      columns: A,
      visible: f,
      showTitle: M,
      showArea: C,
      degradation: f.reduce((E, { variant: I }) => E + I, 0)
    };
  };
  let $ = b(1);
  for (let x = 2; x <= t.length; x++) {
    const _ = b(x), f = _.visible.length - $.visible.length, A = Number(_.showTitle) - Number($.showTitle), v = (_.columns - $.columns) * (y ? -1 : 1), w = $.degradation - _.degradation;
    (f || A || (n === "auto" ? w || v : v || w) || Number(_.showArea) - Number($.showArea)) > 0 && ($ = _);
  }
  return $;
}
function ge(i, e = !1, t = "", n = !1) {
  const s = n && i.value?.match(/^(.+?)(\s?(?:°[CF]?|%|K))$/);
  return p`
    ${i.icon ? p`
      <span class="icon">
        ${e ? g : p`
          ${i.icon === "noctis:roof-open" || i.icon === "noctis:roof-closed" ? p`
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" data-roof=${i.icon}>
              <path d="M2 21 9 3h13l-7 18H2Z"/>
              <path d=${i.icon === "noctis:roof-open" ? "M9 3 1 9h13l8-6M14 9l2 9M1 9l2 9" : "M10.8 6h7L13 18H6Zm.2 7 3-3"}/>
            </svg>` : p`<ha-icon .icon=${i.icon}></ha-icon>`}
          ${i.statusIcon ? p`<ha-icon class="status" .icon=${i.statusIcon}></ha-icon>` : g}
        `}
      </span>
    ` : g}
    ${i.label ? p`<span class="label">${i.label}${i.value ? t : ""}</span>` : g}
    ${i.value ? p`<bdi class="value">${s ? p`${s[1]}<span class="measure-unit">${s[2]}</span>` : i.value}</bdi>` : g}
  `;
}
function Ht(i, e, t, n = !1) {
  const s = t?.content ?? "text", o = t?.mode === "console" ? "full" : t?.mode ?? "auto", a = { icon: e.icon, statusIcon: e.statusIcon };
  if (!W(t)) return [];
  if (o === "symbol") return [{ kind: "icon", ...a }];
  if (o === "value")
    return di(e, n);
  if (o === "icon" || s === "icon") {
    if (i.domain === "sensor") {
      const u = di(e, n);
      return [...u.map((h) => ({ ...h, ...a })), ...u];
    }
    return [{ kind: "icon", ...a }];
  }
  const r = [], d = { kind: "full", label: i.label, value: e.value }, c = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  s === "both" && o !== "compact" && r.push({ ...d, ...a }), o === "full" && r.push(d), s === "both" && r.push({ ...c, ...a }), o === "auto" && r.push(d), r.push(c);
  const l = di(e, n);
  return s === "both" && i.domain === "sensor" && r.push(...l.map((u) => ({ ...u, ...a }))), r.push(...l), s === "both" && i.domain !== "sensor" && r.push({ kind: "icon", ...a }), r;
}
function di(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
const $n = /* @__PURE__ */ new WeakMap();
function vt(i, e) {
  const t = i?.entities;
  if (!t || !e || !T(i.areas, e)) return [];
  let n = $n.get(t);
  if (!n || n.devices !== i.devices) {
    const s = /* @__PURE__ */ new Map();
    for (const o of Object.keys(t).sort()) {
      const a = t[o];
      if (!a || a.hidden || a.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(o)) continue;
      const r = a.area_id || T(i.devices, a.device_id)?.area_id;
      if (!r) continue;
      const d = s.get(r);
      d ? d.push(o) : s.set(r, [o]);
    }
    n = { devices: i.devices, ids: s }, $n.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function Ai(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of vt(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const s = T(i?.states, n), o = s?.attributes.device_class;
    typeof o == "string" && o ? t.set(n, o) : ae(s) === void 0 && t.set(n, void 0);
  }
  return t;
}
function fa(i, e, t) {
  return yt(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((s) => s === t) : !1;
}
function ys(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && yt(i, t));
}
function Kt(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!fa(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const s = n.unit_of_measurement;
    return !s || (i.key === "humidity" ? s === "%" : ["°C", "°F", "K"].includes(String(s)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((s) => s === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function Ut(i, e, t) {
  const n = vt(i, e).filter((o) => o.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const s = T(i?.states, n[0]);
  return s && Kt(t, n[0], s) ? n : [];
}
function Si(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && yt(i, t) ? t : void 0;
}
function ui(i, e, t) {
  const n = new Set(vt(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([s, o]) => {
    if (!o || !(typeof e != "string" ? yt(e, s) : e === "opening" ? ji(s) : e === "zone" ? /^(light|binary_sensor)\./.test(s) : s.startsWith(`${e}.`))) return [];
    const a = o.attributes.friendly_name;
    return [{
      id: s,
      label: typeof a == "string" && a !== s ? `${a} (${s})` : s,
      local: n.has(s),
      matching: e === "opening" ? vs(i, s, o) : Kt(e, s, o)
    }];
  }).sort((s, o) => Number(o.local) - Number(s.local) || s.label.localeCompare(o.label));
}
const wn = /* @__PURE__ */ new WeakMap();
function vs(i, e, t) {
  const n = i?.connection ?? i?.entities, s = n && (wn.get(n) ?? /* @__PURE__ */ new Set());
  return t && Kt("opening", e, t) ? (s && n && (s.add(e), wn.set(n, s)), !0) : typeof t?.attributes.device_class == "string" || ae(t) !== void 0 ? (s?.delete(e), !1) : s?.has(e) ?? !1;
}
function $s(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (ms(e).length) return [];
  const t = ws(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function ws(i, e) {
  return vt(i, e).filter((t) => ji(t) && vs(i, t, T(i?.states, t)));
}
function _s(i, e, t, n) {
  const s = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${s} ${n}` : s;
}
function ga(i, e, t) {
  const n = ae(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? _s(i, Number(n), t, s) : i?.formatEntityState?.(e) || (typeof s == "string" && s ? `${n} ${s}` : n);
}
function xs(i, e) {
  const t = ae(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function ba(i, e) {
  const t = T(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, s = n ? xs(e.entity, t) : void 0, o = n ? s === !0 ? "open" : s === !1 ? "closed" : "unknown" : "unavailable", a = t?.attributes.device_class, r = a === "window" ? Ue.window : a === "garage" || a === "garage_door" ? Ue.garage : Ue.door, d = e.type && e.type !== "auto" && e.type !== "custom" ? Ue[e.type] : r, c = o === "unknown" ? "mdi:help-circle-outline" : o === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? d[o] : o === "open" && e.open_icon?.trim() || e.icon?.trim() || r[o], l = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, u = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[o];
  return { status: o, icon: c, label: l, description: u };
}
function ks(i, e, t, n, s, o) {
  const a = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = i?.connected !== !1, d = t?.entities ?? Array.from(s).filter(([f, A]) => {
    if (A === void 0) return !1;
    const v = T(i?.states, f);
    return v && Kt(e, f, v);
  }).map(([f]) => f), c = Si(e, n), l = t?.entities ?? (c ? [c] : d.length === 1 ? d : []), u = l.map((f) => T(i?.states, f)), h = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [f, A] of u.entries()) {
      const v = ga(i, A, gs(e) ? t?.precision ?? 1 : void 0);
      if (v !== void 0)
        return o?.push(l[f]), r ? { value: v, compactValue: v, icon: h || e.icon, unavailable: !1 } : a;
    }
    return l.length && o?.push(l[0]), a;
  }
  const m = l.map((f, A) => xs(f, u[A]));
  o?.push(...l);
  const y = m.includes(!0), b = "coverClasses" in e, $ = t?.opening_icon ? ft[t.opening_icon] : void 0, x = !t?.entities && !c && ys(e, s);
  if (!r || !y && (x || !m.length || m.includes(void 0))) {
    const f = b && !x && r && u.length > 0 && u.every((w) => w && w.state !== "unavailable"), A = b ? {
      ...a,
      opening: f ? "unknown" : "unavailable",
      ...f ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : a, v = $?.closed ?? h;
    return v ? { ...A, icon: v, statusIcon: A.icon } : A;
  }
  const _ = y ? $?.open ?? e.icon : $?.closed ?? e.inactiveIcon;
  return {
    value: y ? e.active : e.inactive,
    compactValue: y ? e.compactActive : e.compactInactive,
    icon: $ ? _ : h || _,
    statusIcon: !$ && h ? _ : void 0,
    unavailable: !1,
    active: y,
    opening: b ? y ? "open" : "closed" : void 0
  };
}
const G = Zt(class extends Jt {
  constructor(i) {
    if (super(i), i.type !== ke.PROPERTY && i.type !== ke.ATTRIBUTE && i.type !== ke.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Bo(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === ie || e === g) return e;
    const t = i.element, n = i.name;
    if (i.type === ke.PROPERTY) {
      if (e === t[n]) return ie;
    } else if (i.type === ke.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return ie;
    } else if (i.type === ke.ATTRIBUTE && t.getAttribute(n) === e + "") return ie;
    return Di(i), e;
  }
});
function qe(i, e, t, n, s = n, o) {
  if (!W(t)) return;
  const a = t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, d = {
    value: n,
    compactValue: s,
    icon: a || o || e.icon,
    statusIcon: a ? o : void 0,
    unavailable: n === "Indisponible"
  };
  d.unavailable && (d.icon = "mdi:help-circle-outline");
  const c = { ...t, content: t?.content ?? (a || e === $e.mode ? "both" : "text") }, [l] = Ht(r, d, c), [u] = !t?.mode || t.mode === "auto" ? Ht(r, d, { ...c, mode: "compact" }) : [l], h = e === $e.mode ? "mode" : e === $e.target_temperature ? "setpoint" : e === $e.current_temperature ? "equipment-temperature" : e === ue.power ? "power" : e === ue.brightness ? "brightness" : e === ue.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: h,
    inline: de(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${n}`,
    normal: l,
    narrow: u,
    powerIcon: e === ue.power && !a && !t?.content && (!t?.mode || t.mode === "auto") ? o : void 0
  });
}
const ya = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Fi = ["hs", "xy", "rgb", "rgbw", "rgbww"], St = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, va = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function As(i) {
  return T(va, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function X(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function Ss(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function Ms(i, e, t, n, s, o) {
  const a = X(n), r = X(s);
  if (a === void 0 || r === void 0 || r < a) return;
  const d = X(t);
  return { type: "number", key: i, label: e, value: d !== void 0 && d >= a && d <= r ? d : void 0, min: a, max: r, step: o };
}
function Mi(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function _n(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function $a(i, e) {
  const t = String(i.attributes.color_mode), n = Mi(e), s = Mi(i.attributes.rgb_color);
  if (i.state !== "on" || !Fi.includes(t) || !n || !s) return !1;
  const o = t === "hs" || t === "xy", a = (c) => o ? Math.max(...c) / 255 : 1, r = a(s), d = a(n);
  return r > 0 && d > 0 && s.every(
    (c, l) => Math.abs(c / r - n[l] / d) <= 2
  );
}
function wa(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(Ne, i) ? Ne[i] : i;
}
function Hi(i, e, t) {
  const n = t.global_entity, s = Ut(i, e, "light").filter((a) => a !== n), o = [...new Set(t.entities ?? (s.length === 1 ? s : []))].filter((a) => a !== n && Ge("light", a)).map((a) => ({ id: a, global: !1 }));
  return Ge("light", n) && o.unshift({ id: n, global: !0 }), o;
}
function Cs(i) {
  const e = Ss(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => ya.includes(t)),
      show_color: e.some((t) => Fi.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function zs(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? Ss(i.attributes.hvac_modes) : void 0, t = X(i?.attributes.supported_features), n = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: n(St.targetTemperature),
    range: n(St.targetRange),
    on: n(St.turnOn),
    off: n(St.turnOff)
  };
}
function _a(i, e, t) {
  const n = e.attributes, s = Cs(e), o = e.state === "on", a = o ? "Allumé" : "Éteint", r = i.readings?.power;
  if (W(r) && (t.power = o ? "on" : "off"), t.compactIcon = r?.icon && de(r) ? r.icon : o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", o && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), qe(
    t,
    ue.power,
    r,
    a,
    a,
    o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const d = W(r) ? [o ? "off" : "on"] : ["on", "off"];
    for (const c of d)
      t.commands.push({
        key: c,
        label: c === "on" ? "Allumer" : "Éteindre",
        service: `turn_${c}`,
        confirmed: (l) => l.state === c
      });
  }
  if (s?.show_brightness) {
    const d = X(n.brightness), c = d === void 0 ? void 0 : Math.max(1, Math.round(d * 100 / 255));
    e.state === "on" && c !== void 0 && (de(i.readings?.brightness) && (t.compactValue = `${c}%`), qe(t, ue.brightness, i.readings?.brightness, `${c} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: W(i.readings?.brightness) ? c : void 0
      }],
      confirmed: (l, u) => l.state === "on" && typeof u.brightness_pct == "number" && Math.abs((X(l.attributes.brightness) ?? -255) - u.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const d = Fi.includes(String(n.color_mode)) ? Mi(n.rgb_color) : void 0;
    e.state === "on" && d && qe(t, ue.color, i.readings?.color, _n(d)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: d && W(i.readings?.color) ? _n(d) : void 0
      }],
      confirmed: (c, l) => $a(c, l.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const d = n.color_mode === "color_temp" ? X(n.color_temp_kelvin) : void 0, c = Ms(
      "color_temp_kelvin",
      "Température de couleur (K)",
      W(i.readings?.color_temperature) ? d : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && d !== void 0 && qe(t, ue.color_temperature, i.readings?.color_temperature, `${d} K`), i.show_color_temperature !== !1 && c && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [c],
      confirmed: (l, u) => l.state === "on" && l.attributes.color_mode === "color_temp" && l.attributes.color_temp_kelvin === u.color_temp_kelvin
    });
  }
}
function xa(i, e, t, n, s) {
  const o = n.attributes, a = Ve(e), r = zs(n), d = r.modes ?? [], c = r.range && (!r.single || n.state === "heat_cool" || X(o.temperature) === void 0 && X(o.target_temp_low) !== void 0 && X(o.target_temp_high) !== void 0), l = r.single && n.state !== "heat_cool" && !c, u = typeof o.temperature_unit == "string" ? o.temperature_unit : i?.config?.unit_system?.temperature, h = (b) => {
    const $ = X(o[b]);
    return $ === void 0 ? "Indisponible" : _s(i, $, t, u);
  }, m = e.show_mode !== !1 && W(e.readings?.mode), y = e.show_target_temperature !== !1 && W(e.readings?.target_temperature);
  if (m || e.display || a.explicit) {
    const b = wa(n.state), [$, x] = As(n.state), _ = n.state !== "off" ? $ : d.includes("heat_cool") || d.includes("cool") && d.includes("heat") ? "mdi:sun-snowflake" : d.includes("cool") ? "mdi:snowflake" : d.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    s.bandMode = { key: n.state, label: b, color: x }, s.compactIcon = e.readings?.mode?.icon || _, m && (s.mode = s.bandMode, qe(s, $e.mode, e.readings?.mode, b, b, _));
  }
  if (e.show_current_temperature !== !1 && qe(s, $e.current_temperature, e.readings?.current_temperature, h("current_temperature")), (y || a.band_targets) && (c || l)) {
    const b = a.explicit || e.display ? a.band_targets : de(e.readings?.target_temperature);
    b && n.state !== "off" && !c && X(o.temperature) !== void 0 && (s.compactValue = h("temperature").replace(/\s/g, "")), b && n.state !== "off" && c && X(o.target_temp_low) !== void 0 && X(o.target_temp_high) !== void 0 && (s.compactRange = [h("target_temp_low").replace(/\s/g, ""), h("target_temp_high").replace(/\s/g, "")]), y && qe(s, $e.target_temperature, e.readings?.target_temperature, c ? `${h("target_temp_low")} – ${h("target_temp_high")}` : h("temperature"));
  }
  if (e.show_turn_on !== !1 && (!m || n.state === "off") && r.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (b) => b.state !== "off"
  }), e.show_turn_off !== !1 && (r.off || d.includes("off"))) {
    const b = r.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: b ? "turn_off" : "set_hvac_mode",
      data: b ? void 0 : { hvac_mode: "off" },
      pressed: m ? n.state === "off" : void 0,
      confirmed: ($) => $.state === "off"
    });
  }
  for (const [b, $] of Object.entries(Ne))
    !d.includes(b) || e.modes?.[b] === !1 || s.commands.push({
      key: `mode_${b}`,
      label: $,
      service: "set_hvac_mode",
      data: { hvac_mode: b },
      pressed: m ? n.state === b : void 0,
      confirmed: (x) => x.state === b
    });
  if (e.show_setpoint !== !1 && (c || l)) {
    const b = X(o.target_temp_step), x = (c ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: _, label: f }) => Ms(
      _,
      u ? `${f} (${u})` : f,
      y ? o[_] : void 0,
      o.min_temp,
      o.max_temp,
      b !== void 0 && b > 0 ? b : "any"
    ));
    x.every((_) => _ !== void 0) && s.commands.push({
      key: c ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: x.map((_) => ({ ..._, unit: u })),
      mode: n.state,
      confirmed: (_, f) => _.state === n.state && x.every(({ key: A }) => Math.abs((X(_.attributes[A]) ?? 1 / 0) - Number(f[A])) < 1e-6)
    });
  }
}
function Ci(i, e, t = !1) {
  const n = [], s = (c, l, u = !1) => {
    const h = T(i?.states, l), m = i?.connected !== !1 && ae(h) !== void 0 && (c !== "light" || h?.state === "on" || h?.state === "off"), y = h?.attributes.friendly_name, b = typeof y == "string" && y.trim() ? y : l, $ = {
      id: l,
      domain: c,
      label: u ? `Éclairage global : ${b}` : b,
      available: m,
      readings: [],
      commands: []
    };
    m && h && (c === "light" && o && _a(o, h, $), c === "climate" && a && xa(i, a, e.metrics?.temperature?.precision ?? 1, h, $), (c === "light" ? o : a)?.enabled === !1 && ($.commands = [])), (!m || $.readings.length || $.commands.length || t && (u || c === "climate")) && n.push($);
  }, { lighting: o, climate: a } = e;
  if (o && (o.enabled !== !1 || o.information) && Object.keys(ue).some((c) => o[`show_${c}`] !== !1 || W(o.readings?.[c])))
    for (const { id: c, global: l } of Hi(i, e.area, o)) s("light", c, l);
  const r = a?.auto_entity ? Ut(i, e.area, "climate") : [], d = a?.entity ?? (r.length === 1 ? r[0] : void 0);
  if (a && (a.enabled !== !1 || a.information) && Ge("climate", d)) {
    const c = [
      a.show_mode !== !1 && W(a.readings?.mode),
      a.show_current_temperature !== !1 && W(a.readings?.current_temperature),
      a.show_target_temperature !== !1 && W(a.readings?.target_temperature),
      a.show_setpoint,
      a.show_turn_on,
      a.show_turn_off
    ];
    (Ve(a).explicit || c.some((l) => l !== !1) || Object.keys(Ne).some((l) => a.modes?.[l] !== !1)) && s("climate", d);
  }
  return n;
}
function Es(i, e, t) {
  const n = { ...i.data };
  for (const s of i.fields ?? []) {
    const o = e.get(s.key);
    if (!o?.trim()) return;
    if (s.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(o) || o === "#000000") return;
      n[s.key] = [1, 3, 5].map((a) => Number.parseInt(o.slice(a, a + 2), 16));
    } else {
      const a = Number(o), r = s.step === "any" ? 0 : (a - s.min) / s.step, d = s.key === t && a === s.value;
      if (!Number.isFinite(a) || a < s.min || a > s.max || !d && Math.abs(r - Math.round(r)) > 1e-6) return;
      n[s.key] = a;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function xn(i, e) {
  if (i.key !== "temperature" && i.key !== "range" || i.mode !== e.mode) return;
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const s of i.fields ?? []) {
    if (s.type !== "number" || s.value === void 0) return;
    let o = s.value;
    if (s.key === e.field) {
      if (o !== e.displayed) return;
      if (s.step === "any") o += e.direction * 0.5;
      else {
        const a = (o - s.min) / s.step, r = Math.round(a), d = Math.abs(a - r) <= 1e-6 ? r + e.direction : e.direction === 1 ? Math.ceil(a) : Math.floor(a);
        o = s.min + d * s.step;
      }
      o = Number(o.toFixed(8));
    } else n = s.key;
    t.set(s.key, String(o));
  }
  if (t.has(e.field)) return Es(i, t, n);
}
const ka = 12e3, Aa = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function hi(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && T(
    T(i.services, e),
    t
  ));
}
class Sa {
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
      const s = T(e.states, t);
      !s || ae(s) === void 0 || (n.command.mode !== void 0 && s.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(s, n.data) && this.finish(t, n, "État confirmé."));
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
  async activate(e, t, n, s, o, a, r) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || a || !s || this.pending.has(t)) return;
    const d = o(), c = Ci(d, s).find(($) => $.id === t), l = c?.commands.find(($) => $.key === n);
    if (!c || !l || l.pressed || !d?.callService || !hi(d, c.domain, l.service)) return;
    const u = e.currentTarget.closest(".command");
    if (l.mode !== void 0 && !r && u?.getAttribute("data-mode") !== l.mode) return;
    const h = u?.querySelectorAll("input") ?? [], m = r ? xn(l, r) : Es(l, new Map(Array.from(h, ({ name: $, value: x }) => [$, x])));
    if (!m) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const y = T(d.states, t);
    if (y && l.confirmed(y, m)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const b = {
      command: l,
      data: m,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, b, "État non confirmé dans le délai prévu."), ka)
    };
    this.pending.set(t, b), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await d.callService(c.domain, l.service, m, { entity_id: t }, !1), this.pending.get(t) !== b) return;
      b.acknowledged = !0, b.uncertain ? this.finish(t, b, b.uncertain) : this.updateStates(o());
    } catch ($) {
      const x = N($) && ["unauthorized", "forbidden", "permission_denied"].includes(String($.code));
      this.finish(t, b, x ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
  command(e, t, n, s, o) {
    const { id: a, label: r } = e, d = this.pending.has(a), c = (h) => s(h, a, t.key), l = `${t.label} — ${r}`;
    if (!t.fields) {
      const h = e.domain === "climate" && t.key !== "on" ? As(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${l} title=${l}
        style=${h ? `--mode-accent:${h[1]}` : g}
        aria-pressed=${t.pressed === void 0 ? g : String(t.pressed)}
        aria-disabled=${d || t.pressed ? "true" : g}
        ?disabled=${n} @click=${c}>
        <ha-icon aria-hidden="true" .icon=${h?.[0] ?? `mdi:${Aa[t.key] ?? "tune"}`}></ha-icon>
        ${o ? t.label : g}
      </button>`;
    }
    const u = t.fields[0];
    if (u.type === "color") return p`<div class="command swatches">
      ${o ? p`<strong>Couleur</strong>` : g}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${u.key} .value=${G(u.value ?? "#000000")}
          ?disabled=${n || d} @change=${c}>
      </label>
      ${o ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([h, m]) => p`<button type="button" aria-label=${m} title=${m}
          style=${`background:${h}`} ?disabled=${n || d} @click=${(y) => {
      const b = y.currentTarget.closest(".command").querySelector("input");
      b.value = h, c(y);
    }}></button>`) : g}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const h = `${a}:${t.key}:${o}`, m = this.gestures.has(h), y = () => {
        const x = this.gestures.get(h);
        this.gestures.delete(h), x === !1 && this.host.requestUpdate(), x === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, b = t.key === "brightness" ? " %" : " K", $ = u.value === void 0 ? "À régler" : `${u.value}${b}`;
      return p`<label class="command slider">
        ${o ? p`<strong>${u.label}</strong><span class="slider-value"
          .textContent=${m ? ie : G($)}></span>` : g}
        <input type="range" aria-label=${u.label} name=${u.key}
          min=${u.value === void 0 ? u.min - 1 : u.min} max=${u.max} step=${u.step}
          .value=${m ? ie : G(String(u.value ?? u.min - 1))}
          aria-valuetext=${m ? ie : u.value === void 0 ? G("À régler") : g}
          @pointerdown=${(x) => {
        x.isTrusted && x.isPrimary && x.button === 0 && this.gestures.set(h, !1);
      }}
          @pointerup=${y} @lostpointercapture=${y}
          @pointercancel=${() => {
        y(), this.host.requestUpdate();
      }}
          @blur=${y}
          @input=${(x) => {
        this.gestures.has(h) && this.gestures.set(h, !0);
        const _ = x.currentTarget;
        _.valueAsNumber < u.min && (_.valueAsNumber = u.min), _.removeAttribute("aria-valuetext");
        const f = _.closest("label")?.querySelector(".slider-value");
        f && (f.textContent = `${_.value}${b}`);
      }}
          @keydown=${(x) => {
        x.repeat && x.preventDefault();
      }}
          ?disabled=${n || d} @change=${(x) => {
        y(), c(x);
      }}>
      </label>`;
    }
    return t.fields.every((h) => h.type === "number" && h.value !== void 0) ? p`<div class="setpoints">${Se(t.fields, (h) => `${t.mode}:${h.key}`, (h) => {
      if (h.type !== "number" || h.value === void 0) return g;
      const m = h.value, y = h.key === "target_temp_low" ? "heat" : h.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", b = ($) => {
        const x = { field: h.key, mode: t.mode, displayed: m, direction: $ }, _ = `${$ > 0 ? "Augmenter" : "Diminuer"} la ${h.label.toLowerCase()} — ${r}`, f = d || !xn(t, x);
        return p`<button type="button" aria-label=${_} title=${_} aria-disabled=${String(n || f)}
            @click=${(A) => {
          !n && !f && s(A, a, t.key, x);
        }}>
            ${$ > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${y}>
          ${o ? p`<strong>${h.label}</strong>` : g}
          <div class="stepper">${b(-1)}<b title=${h.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(m)}${o && h.unit ? ` ${h.unit}` : "°"}
          </b>${b(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? g}>
      ${t.fields.map((h) => h.type === "number" ? p`
        <label>${o ? h.label : g}
          <input type="number" aria-label=${h.label} name=${h.key} .value=${String(h.value ?? "")}
            min=${h.min} max=${h.max} step=${h.step} ?disabled=${n || d}
            @keydown=${(m) => {
      m.key === "Enter" && c(m);
    }}>
        </label>` : g)}
      <button type="button" title=${l} aria-label=${l}
        ?disabled=${n || d} @click=${c}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, s, o, a, r, d, c, l = !0) {
    const u = Math.max(1, Math.floor((s + 4) / 328)), h = Math.max(1, Math.floor((o + 1) / 42)), m = u * h, y = e.slice(0, m);
    m > 1 && e.length > m && e.at(-1)?.domain === "climate" && (y[m - 1] = e[e.length - 1]);
    const b = (s + 4) / Math.max(1, Math.min(u, y.length)) - 4, $ = e.find(({ id: v }) => v === this.selected) ?? e[0], x = this.selected === "room" ? void 0 : $, _ = (v, w) => {
      const { id: S, label: M, commands: k } = v, C = t ? "" : this.messages.get(S), E = M.startsWith("Éclairage global : ") ? "Éclairage" : M === a ? v.domain === "light" ? "Lumière" : "Climat" : M;
      let I = b - 130;
      const R = w ? k : [...k].sort((D, B) => +(B.key === "temperature") - +(D.key === "temperature")).filter(({ key: D }) => {
        if (D === "range" || D === "color_temperature") return !1;
        const B = D === "brightness" ? 90 : D === "temperature" ? 128 : 36;
        return I < B ? !1 : (I -= B, !0);
      });
      return p`<section class="equipment-item" aria-label=${M}
        style=${v.mode ? `--hvac:${v.mode.color}` : g}>
        ${w ? g : p`<div class="caption">
          ${l ? p`<strong title=${M}>${E}</strong>` : p`<button class="caption-link" type="button" aria-label=${`Détails — ${M}`} ?disabled=${t}
              @click=${(D) => this.details(S, D.currentTarget)}>${E}</button>`}
          ${v.available ? v.readings.filter((D) => D.inline).slice(0, 1).map(({ narrow: D, description: B, powerIcon: Q }) => p`
               <span ?data-power=${!!Q} ?data-hvac-reading=${!!v.mode}
                 title=${B} aria-label=${B}>${Q ? p`
                <ha-icon aria-hidden="true" .icon=${Q} ?data-lit=${Q === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${B}</span>` : ge(D)}</span>`) : "Indisponible"}
        </div>`}
        ${w ? this.sheet(v, R, n, t, r, c) : Se(R, ({ key: D, mode: B }) => `${D}:${B}`, (D) => this.command(
        v,
        D,
        t || !hi(n, v.domain, D.service),
        r,
        !1
      ))}
        <span role="status" class=${w ? "" : "sr-only"}>${C ?? ""}</span>
        ${w || !l || !v.available && e.length <= m ? g : f(v)}
      </section>`;
    }, f = (v) => p`
      <button type="button" class=${l ? "more" : "caption-link"} aria-label=${`Détails — ${v.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(v.id) ?? "Détails"}
         @click=${(w) => this.details(v.id, w.currentTarget)}>${l ? e.length > m && v === y.at(-1) && b >= 134 ? p`<b>+${e.length - m}</b>` : p`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails"}</button>`, A = b < 134 || o < 38;
    return p`
      ${d ? g : p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${A ? 1 : Math.min(u, y.length)}`}>
        ${A ? f($) : Se(y, ({ id: v }) => v, (v) => _(v, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${n?.themes?.darkMode === !1} @close=${(v) => {
      if (v.currentTarget.open) return;
      this.selected = void 0;
      const w = this.trigger;
      this.trigger = void 0;
      const S = this.host.shadowRoot, M = this.host.ownerDocument.activeElement;
      if (w && S && (!w.isConnected || !S.activeElement && (M === this.host || M === this.host.ownerDocument.body))) {
        const k = w.dataset.bandFocus, C = k?.endsWith(":brightness") ? k.slice(0, -11) : k;
        (w.isConnected && !w.matches(":disabled") ? w : (C ? S.querySelector(`[data-band-focus="${CSS.escape(C)}"]:enabled`) : null) ?? S.querySelector(".band :is(.more,.shortcut,.console-access):enabled, .equipment :is(.more,.caption-link):enabled"))?.focus({ preventScroll: !0 });
      }
      this.host.requestUpdate();
    }}>
        ${this.selected ? p`
          <header>
            <h3 tabindex="-1">${x?.domain === "climate" ? "Chauffage et climatisation" : x?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${(v) => v.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !x ? p`<select aria-label="Équipement" .value=${G(x?.id ?? "room")} @change=${(v) => {
      this.selected = v.target.value, this.host.requestUpdate();
    }}>
              ${d ? p`<option value="room">Informations de la pièce</option>` : g}
              ${e.map(({ id: v, label: w }) => p`<option value=${v} ?selected=${x?.id === v}>${w}</option>`)}
            </select>` : x ? p`<p class="sheet-device">${x.label}</p>` : g}
          ${x ? Se([x], ({ id: v }) => v, (v) => _(v, !0)) : g}
          ${d && x ? p`<details class="sheet-details"><summary>Informations de la pièce</summary>${d}</details>` : d}
        ` : g}
      </dialog>
    `;
  }
  sheet(e, t, n, s, o, a) {
    const r = e.domain === "climate", d = (y) => Se(y, (b) => `${b.key}:${b.mode}`, (b) => this.command(e, b, s || !hi(n, e.domain, b.service), o, !0)), c = ({ description: y, normal: b, kind: $, automatic: x }) => p`
      <div class="equipment-reading" title=${$ === "equipment-temperature" ? `Température interne (PAC) : ${b.value ?? ""}` : y}>
        ${$ === "equipment-temperature" && x ? p`<span>Température interne (PAC) <b>${b.value}</b></span>` : p`<span>${ge(b, !1, " :")}</span>`}
      </div>`, l = e.readings.find(({ kind: y }) => y === "mode"), u = e.readings.find(({ kind: y }) => y === "power"), h = e.readings.filter(({ kind: y, automatic: b, normal: $ }) => r ? y === "equipment-temperature" || y === "setpoint" && (!t.some((x) => x.key === "temperature" || x.key === "range") || !b && ($.icon || $.label)) : y !== "power" && y !== "brightness" && !(b && y === "color-temperature" && t.some((x) => x.key === "color_temperature"))), m = e.readings.find(({ kind: y, automatic: b }) => y === "brightness" && (!b || !t.some(($) => $.key === "brightness")));
    return p`
      ${r && (a?.temperature || a?.humidity) ? p`<div class="sheet-ambient">
        ${a.temperature ? p`<span>Température ambiante</span><strong>${a.temperature}</strong>` : g}
        ${a.humidity ? p`<small>Humidité · ${a.humidity}</small>` : g}
      </div>` : g}
      ${e.available ? g : p`<p>Indisponible</p>`}
      ${l && e.mode ? l.automatic ? p`<p class="sheet-state"><span>Mode sélectionné</span> <b>${e.mode.label}</b></p>` : c(l) : g}
      ${u && e.power ? u.automatic ? p`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : g} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : c(u) : g}
      ${m ? c(m) : g}
      ${t.some((y) => !y.fields) ? p`<div class=${r ? "mode-grid" : "light-actions"}>
        ${d(t.filter((y) => !y.fields))}
      </div>` : g}
      ${d(t.filter((y) => y.fields))}
      ${h.length ? p`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${h.map(c)}</details>` : g}
      ${e.available && !e.readings.length && !t.length ? p`<p>Aucune lecture ni commande affichée.</p>` : g}
    `;
  }
}
const Ma = ve`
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
`, Yt = 6e4, Ca = 120 * Yt, Wt = 5 * Yt, Ts = 5 * Yt, zi = 1440 * Yt, kn = /* @__PURE__ */ new WeakMap();
function An(i, e) {
  let t = kn.get(i);
  t || kn.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function Ot(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return N(e) && e.readyState === 1 ? e : void 0;
}
function Sn(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), s = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(s <= i.gap)) {
    i.gap = s, i.reads.clear();
    for (const o of i.listeners) o();
  }
}
function za(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const s = [];
  let o = [];
  const a = Math.ceil(i.length / 2048);
  let r = !1, d = -1 / 0;
  for (let c = 0; c < i.length; c++) {
    const l = i[c];
    if (!N(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return { points: [], baseline: [] };
    const u = l.lu * 1e3;
    if (u <= d || u > t + 1) return { points: [], baseline: [] };
    if (d = u, u <= n) continue;
    N(l.a) && l.a.unit_of_measurement === e && be(l.s) !== void 0 ? u <= t - Wt ? o[0] = l : o.push(l) : (o = [], r = !0), (!c || c % a === 0 || c === i.length - 1) && (s.push(r ? { lu: l.lu } : l), r = !1);
  }
  return { points: s, baseline: o };
}
function Ea(i, e) {
  const { id: t, unit: n, sensor: { reads: s, gap: o } } = i, a = s.get(n), r = a && a.transport === e && a.gap === o && a.expires > Date.now() ? a : void 0, d = r?.end ?? Date.now(), c = i.hours || 2;
  if (r && (!r.started || r.hours >= c))
    return r.hours = Math.max(c, r.hours), r;
  let l = 1 / 0;
  const u = new Promise((m) => setTimeout(m, 0)).then(async () => {
    if (!h.readers || i.sensor.gap !== o || Ot(i.session) !== e)
      return s.get(n) === h && (r && r.expires > Date.now() ? s.set(n, r) : s.delete(n)), { points: [], baseline: [] };
    h.started = !0;
    const m = h.hours * 36e5, y = d - (r?.hours ?? 0) * 36e5, b = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(d - m).toISOString(),
      end_time: new Date(y).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), $ = N(b) ? T(b, t) : void 0, x = za(Array.isArray($) ? $ : [], n, y, o);
    if (!r) return x;
    const _ = await r.entries;
    if (!_.points.length) {
      const w = x.points.filter((S) => N(S) && typeof S.lu == "number" && S.lu < y / 1e3);
      return w.length && w.push({ lu: y / 1e3 }), { points: w, baseline: [] };
    }
    const f = _.points[0], A = N(f) && typeof f.lu == "number" ? f.lu : y / 1e3, v = x.points.filter((w) => N(w) && typeof w.lu == "number" && w.lu < Math.min(A, y / 1e3));
    return A * 1e3 > y + 1 && v.push({ lu: y / 1e3 }), { points: v.concat(_.points), baseline: _.baseline };
  }).catch(async () => r ? r.entries : { points: [], baseline: [], failed: !0 }).then((m) => (l = Date.now() + Ts, h.started && setTimeout(() => {
    s.get(n) === h && s.delete(n);
  }, Math.max(0, h.expires - Date.now())), m)), h = {
    transport: e,
    gap: o,
    end: d,
    hours: c,
    started: !1,
    readers: 0,
    // Completing older history doesn't refresh the already read recent interval.
    get expires() {
      return r?.expires ?? l;
    },
    entries: u,
    deadline: r?.deadline ?? u.then(() => l),
    paths: /* @__PURE__ */ new Map()
  };
  return s.set(n, h), h;
}
function be(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Ta(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function Os(i, e, t, n = NaN) {
  const s = Number.isFinite(n) && n <= i && e === t;
  return i + (s ? zi : Ca);
}
function Oa(i, e, t, n, s) {
  let o, a = -1 / 0;
  for (const c of i) {
    if (!N(c) || typeof c.lu != "number" || !Number.isFinite(c.lu)) return;
    const l = c.lu * 1e3;
    if (l > n || l <= a) return;
    a = l;
    const u = N(c.a) && c.a.unit_of_measurement === e ? be(c.s) : void 0;
    (u === void 0 || l <= n - Wt) && (o = n <= Os(l, u, t, s) ? u : void 0);
  }
  if (o === void 0) return;
  const r = t - o, d = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < d ? "steady" : r > 0 ? "up" : "down";
}
class Ei {
  source;
  timer;
  trendTimer;
  redraw;
  direction;
  path = "";
  scale;
  reason = "";
  constructor(e) {
    this.redraw = e;
  }
  sync(e, t, n = 0, s = !0) {
    const o = T(e?.states, t), a = o?.attributes.unit_of_measurement, r = this.source, d = e?.callWS, c = e?.connection ?? d, l = c && Ot(c), u = !!d && e?.connected !== !1 && !!l;
    if (r) {
      const h = T(e?.states, r.id), m = h?.attributes.unit_of_measurement, y = (u || h) && be(ae(h)) === void 0, b = (u || typeof m == "string") && m !== r.unit;
      (y || b) && Sn(r.sensor, y ? h?.last_changed ?? h?.last_updated : h?.last_updated);
    } else c && t && o && be(ae(o)) === void 0 && Sn(An(c, t), o.last_changed ?? o.last_updated);
    if (!t || !e || !c || !l || !u || typeof a != "string" || !a || be(ae(o)) === void 0) {
      this.reset(), this.publish(void 0, t ? u ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (r?.id !== t || r.unit !== a || r.session !== c || r.transport !== l || r.hours !== n || r.trend !== s) {
      this.reset();
      const h = An(c, t), m = { id: t, unit: a, session: c, transport: l, sensor: h, hass: e, hours: n, trend: s, onBreak: () => {
        m.batch = void 0, m.read = void 0, m.extended = !1, m.missed = !1, this.clearResult(!0);
      } };
      this.source = m, h.listeners.add(m.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(m);
    } else {
      const h = r.hass.states?.[t] !== o;
      if (r.hass = e, r.request?.gap !== r.sensor.gap) {
        const m = Date.parse(o?.last_updated ?? o?.last_changed ?? "");
        if (m > r.sensor.gap || !Number.isFinite(m) && h) {
          clearTimeout(this.timer), this.refresh(r);
          return;
        }
      }
      if (r.extended && r.read) {
        const m = Date.parse(o?.last_changed ?? o?.last_updated ?? "");
        (!Number.isFinite(m) || m <= r.read.end) && this.updatePath(r);
      }
      h && s && this.updateDirection(r);
    }
  }
  resume() {
    const e = this.source;
    e && (this.sync(e.hass, e.id, e.hours, e.trend), this.source === e && (e.request && e.request.gap === e.sensor.gap && e.request.expires <= Date.now() && (clearTimeout(this.timer), this.refresh(e)), e.trend && this.updateDirection(e)));
  }
  reset() {
    this.clearResult(), this.source && (this.source.sensor.listeners.delete(this.source.onBreak), this.source.request && this.source.request.readers--), this.source = void 0, clearTimeout(this.timer);
  }
  clearResult(e = !1) {
    clearTimeout(this.trendTimer), (e || this.path || this.direction) && this.redraw(), this.path = "", this.scale = void 0, this.direction = void 0;
  }
  async refresh(e) {
    const t = Ot(e.session);
    if (!t) return;
    const n = Ea(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((o) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, o - Date.now())));
    });
    const s = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== Ot(e.session))) {
      if (s.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * Ts) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = s, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const s = e.sensor.gap, o = e.hass.states?.[e.id], a = t.points.at(-1), r = Date.parse(o?.last_changed ?? o?.last_updated ?? ""), d = N(a) && typeof a.lu == "number" && r <= a.lu * 1e3 + 1 && be(a.s) === be(ae(o));
    e.extended = d;
    const c = `${e.hours}:${d}:${s}:${e.unit}`;
    if (!n.paths.has(c)) {
      const h = s === -1 / 0 ? t.points : t.points.filter((b) => N(b) && typeof b.lu == "number" && b.lu * 1e3 > s);
      let m;
      const y = Ho(
        h,
        e.unit,
        n.end,
        e.hours,
        d ? be(ae(o)) : void 0,
        (b) => {
          m = b;
        }
      );
      n.paths.set(c, { path: y, scale: m });
    }
    const { path: l, scale: u } = n.paths.get(c);
    (l !== this.path || u !== this.scale) && (this.path = l, this.scale = u, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = T(e.hass.states, e.id), n = be(ae(t));
    if (!e.batch) return;
    const s = t?.last_changed ?? t?.last_updated, o = t?.last_updated ?? t?.last_changed, a = Date.parse(s ?? ""), r = Ta(s, a), d = Date.parse(o ?? ""), c = Date.now(), l = d < c - zi, u = a > c || d > c || a > d || s !== void 0 && !Number.isFinite(a) || o !== void 0 && !Number.isFinite(d), h = e.sensor.gap, m = e.batch.baseline;
    let y = 0, b = m.length;
    for (; y < b; ) {
      const M = Math.floor((y + b) / 2), k = m[M];
      N(k) && typeof k.lu == "number" && k.lu * 1e3 <= c - Wt ? y = M + 1 : b = M;
    }
    const $ = m[y - 1], x = N($) && typeof $.lu == "number" ? $.lu * 1e3 : -1 / 0, _ = n !== void 0 && !l && !u && !(d <= h), f = !_ || x <= h ? void 0 : Oa([$], e.unit, n, c, r);
    this.publish(f, f ? "" : l ? "Mesure périmée." : u ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const A = m[y], v = N(A) && typeof A.lu == "number" ? A.lu * 1e3 + Wt : 1 / 0, w = f && n !== void 0 && N($) ? Math.floor(Os(x, be($.s), n, r)) + 1 : 1 / 0, S = Math.min(v, w, Number.isFinite(d) ? d + zi + 1 : 1 / 0);
    _ && S > c && Number.isFinite(S) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(S - c)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const qs = "#ffd8a4";
function qa({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: s } = i;
  if (e === "color_temp" || e === void 0) {
    const o = typeof t == "number" && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (o && Number.isFinite(o)) {
      const a = Math.max(0, Math.min(1, (o - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * a)}, ${Math.round(169 + 61 * a)}, ${Math.round(96 + 159 * a)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && s.some((o) => o > 0) ? `rgb(${s.join(", ")})` : qs;
}
function Ia(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function a(u) {
    const h = T(n, u)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((m) => typeof m == "string" && m.startsWith("light.") && m !== u) : [];
  }
  function r(u, h) {
    if (!(u === h || o.has(u))) {
      o.add(u);
      for (const m of a(u)) r(m, h);
    }
  }
  function d(u) {
    if (s.has(u)) return;
    s.add(u);
    const h = T(n, u);
    if (!h) return;
    const m = a(u), y = m.filter((b) => ["on", "off"].includes(T(n, b)?.state ?? ""));
    if (y.length && (y.length === m.length || h.state !== "on")) y.forEach(d);
    else if (h.state === "on") {
      t.set(u, h);
      for (const b of m) r(b, u);
    }
  }
  e.forEach(d);
  let c = 0;
  const l = /* @__PURE__ */ new Set();
  for (const [u, h] of t) {
    if (o.has(u)) continue;
    const { brightness: m, color_mode: y, supported_color_modes: b } = h.attributes, x = !(y === "onoff" || Array.isArray(b) && b.length === 1 && b[0] === "onoff") && typeof m == "number" && Number.isFinite(m) ? Math.max(0, Math.min(255, m)) / 255 : 0.75;
    c = Math.max(c, x), x > 0 && l.add(qa(h));
  }
  return { power: c, color: l.size === 1 ? [...l][0] : qs };
}
const Na = ve`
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
`, Mn = 184, Ra = { up: -45, down: 45, steady: 0 };
function Cn(i) {
  return p`<span class="trend" data-trend=${i} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${Ra[i]} 12 12)`}/>
    </svg>
  </span>`;
}
class Pa extends Me {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new Sa(this);
  temperatureTrend = new Ei(() => this.requestUpdate());
  humidityHistory = new Ei(() => this.requestUpdate());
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
  recommendation;
  viewportBlockInsets = 0;
  observer;
  static getConfigElement() {
    return document.createElement(wi);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: ki, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = fs(e), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = Ci(void 0, this.config).filter((o) => o.domain === "climate" || o.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const n = Te(this.config) === "immersive";
    this.compact = n || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || Ve(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((o) => o.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !n), this.toggleAttribute("noctis-immersive", n), n || this.style.removeProperty("--noctis-intrinsic-height");
    const s = this.config.background;
    this.image = n ? s?.cozy ? { ...s, zones: Zo(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const v = Yo(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(v) && (this.lights = v, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? Ci(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const s = T(t?.areas, e.area), o = Mt(t?.areas, e.area), a = e.name?.trim(), r = e.show_name === !1 ? void 0 : a || o || "Pièce", d = Ai(t, e.area), c = Be(e), l = Te(e) === "standard" && e.illumination && e.illumination !== "none", u = e.color_icon ?? e.lighting?.show_indicator ?? !0, h = e.lighting || c === "light" || l || u ? Hi(t, e.area, e.lighting ?? {}) : [], m = e.lighting?.global_entity && e.lighting.entities === void 0 ? h.filter((v) => v.global) : h, y = h[0]?.id, b = T(t?.states, y), $ = b?.attributes.icon, x = c === "area" ? s?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : c === "custom" ? e.area_icon?.trim() : c === "light" ? typeof $ == "string" && $.trim() ? $ : T(t?.entities, y)?.icon || void 0 : void 0, _ = Ia(t, m.map(({ id: v }) => v)), f = {
      presentation: e.presentation ?? ki,
      title: r,
      area: e.show_area !== !1 && o !== r ? o : void 0,
      icon: x,
      iconEntity: c === "light" && !x ? b : void 0,
      hasLightIconSlot: c === "light" && !!y,
      iconOn: u && _.power > 0,
      iconColor: u && _.power > 0 ? _.color : void 0,
      illumination: l ? _ : void 0,
      metrics: da(e).flatMap((v) => {
        const w = e.metrics?.[v.key], S = [], M = ks(t, v, w, s, d, S);
        if (w?.active_only && !M.active) return [];
        if (w?.opening_visibility === "open" && M.opening !== "open") return [];
        const k = this.compact && !w?.content && (!w?.mode || w.mode === "auto"), C = k ? {
          ...w,
          content: "icon",
          mode: v.key === "temperature" ? "value" : "auto"
        } : w;
        k && v.key === "humidity" && !w?.icon && !M.unavailable && (M.icon = "mdi:water-outline");
        const E = M.value, I = T(t?.states, S[0]), R = e.history?.color_values && v.domain === "sensor" && I && !M.unavailable ? Do(
          e.history,
          v.key,
          I.state,
          I.attributes.unit_of_measurement,
          !this.image && t?.themes?.darkMode === !1
        ) : void 0, D = `${v.label} : ${E}`;
        if (this.compact && v.domain === "sensor" && !M.unavailable) {
          M.value = M.compactValue = M.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const ce = v.key === "humidity" && T(t?.states, S[0]);
          ce && ce.attributes.unit_of_measurement === "%" && (M.value = M.compactValue = `${Math.round(Number(ce.state))}%`);
        }
        const B = v.key === "humidity", Q = v.key === "temperature" ? w?.precision ?? 1 : 0, ne = `−88${Q ? `,${"8".repeat(Q)}` : ""}`;
        let se = I?.attributes.unit_of_measurement;
        v.key === "temperature" && S[0] && (typeof se == "string" ? this.lastTemperatureUnit = { id: S[0], unit: se } : M.unavailable && this.lastTemperatureUnit?.id === S[0] ? se = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const he = B ? "100%" : `${ne}${se === "K" ? " K" : se === "°F" ? "°F" : "°"}`, Ye = this.compact ? Ht(v, {
          ...M,
          icon: v.icon,
          statusIcon: void 0,
          value: v.domain === "sensor" ? he : "Indisponible",
          compactValue: v.domain === "sensor" ? he : "Indisp."
        }, C, !0) : void 0;
        return [{
          ids: S,
          field: v.field,
          description: D,
          value: M.unavailable ? void 0 : E,
          comfort: R,
          opening: M.opening,
          console: w?.mode === "console",
          history: v.domain === "sensor" ? "history" : void 0,
          variants: Ht(v, M, C, this.compact),
          sizing: Ye
        }];
      })
    };
    if (this.compact) {
      const v = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      f.metrics.sort((w, S) => v.findIndex((M) => M === w.field) - v.findIndex((M) => M === S.field));
    }
    for (const v of $s(t, e)) {
      const { status: w, icon: S, label: M, description: k } = ba(t, v);
      v.visibility === "open" && w === "closed" || f.metrics.push({
        field: `opening:${v.entity}`,
        ids: [v.entity],
        description: `${M} : ${k}`,
        opening: w,
        legacyGroup: v.legacy_group,
        variants: [{ kind: "icon", icon: S }]
      });
    }
    if (!this.compact && f.metrics.some((v) => v.legacyGroup)) {
      const v = (w) => {
        const S = le.findIndex((M) => M.field === w.field || M.key === w.legacyGroup);
        return S === -1 ? le.length : S;
      };
      f.metrics.sort((w, S) => v(w) - v(S));
    }
    const A = JSON.stringify(f);
    A !== this.signature && (this.signature = A, this.compact || (this.measuredLayout = void 0), this.room = f);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || Mn) / 50;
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
  resumeHistory = () => {
    this.ownerDocument.visibilityState !== "hidden" && (this.temperatureTrend.resume(), this.humidityHistory.resume());
  };
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("pointerdown", this.trackPointer, { capture: !0, passive: !0 }), this.ownerDocument.addEventListener("visibilitychange", this.resumeHistory), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeHistory), this.observeViewport(), this.updateComplete.then(() => this.syncTrend());
  }
  disconnectedCallback() {
    this.removeEventListener("pointerdown", this.trackPointer, !0), this.ownerDocument.removeEventListener("visibilitychange", this.resumeHistory), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeHistory), this.clearTouchFeedback(), this.pressed = void 0, this.cancelHold(), this.observer?.disconnect(), this.observer = void 0, this.viewportSize = void 0, this.measuredLayout = void 0, this.equipmentHeight = void 0, this.temperatureTrend.reset(), this.humidityHistory.reset(), super.disconnectedCallback();
  }
  firstUpdated() {
    this.renderRoot.addEventListener("load", (e) => {
      e.target instanceof HTMLImageElement && e.target.closest(".plane") && this.sizeImage();
    }, !0), this.observeViewport();
  }
  sizeImage() {
    if (!this.image || !this.viewportSize?.width) return;
    const e = this.renderRoot.querySelector(".plane img"), t = e?.naturalHeight ? e.naturalWidth / e.naturalHeight : 16 / 9, n = getComputedStyle(this), s = (r, d) => {
      const c = parseFloat(n.getPropertyValue(r));
      return Number.isFinite(c) && c >= 0 ? c : d;
    }, o = ha(
      this.viewportSize.width,
      t,
      this.config?.band,
      s("--row-height", s("--ha-section-grid-row-height", 56)) || 56,
      s("--row-gap", s("--ha-section-grid-row-gap", 8))
    );
    (this.recommendation?.side !== o.side || this.recommendation.height !== o.height) && (this.recommendation = o, this.requestUpdate());
    const { height: a } = o;
    this.style.getPropertyValue("--noctis-intrinsic-height") !== `${a}px` && this.style.setProperty("--noctis-intrinsic-height", `${a}px`);
  }
  willUpdate() {
    this.focusedBandItem = this.shadowRoot?.activeElement?.dataset.bandFocus;
  }
  updated(e) {
    e.has("config") && this.sizeImage(), this.syncTrend();
    const t = this.hasAttribute("noctis-compact") && !!this.renderRoot.querySelector(".band[data-two-rows]");
    if (this.toggleAttribute("noctis-narrow", t), t) {
      const n = `${this.viewportBlockInsets}px`;
      this.style.getPropertyValue("--noctis-band-insets") !== n && this.style.setProperty("--noctis-band-insets", n);
    }
    (e.has("room") || e.has("controls") || e.has("config")) && this.measureLayout(), this.focusedBandItem && !this.shadowRoot?.activeElement && (this.renderRoot.querySelector(`[data-band-focus="${CSS.escape(this.focusedBandItem)}"]`) ?? this.renderRoot.querySelector(".band :is(.more,.console-access,[data-domain], [data-opening-entity])"))?.focus({ preventScroll: !0 });
  }
  syncTrend() {
    const e = this.config, t = e?.history;
    for (const n of ["temperature", "humidity"]) {
      const s = n === "temperature" && bn(e), o = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, a = n === "temperature" ? this.temperatureTrend : this.humidityHistory, r = (s || o) && de(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((d) => d.field === `show_${n}`)?.ids[0] : void 0;
      a.sync(this.homeAssistant, r, o, s);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: s, scale: o } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!s || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return g;
    const a = n.coloring === "comfort" && o ? jo(n, e, o, !this.image && this.homeAssistant?.themes?.darkMode === !1) : void 0, r = `comfort-${e}`, d = t?.trace !== void 0, c = a ? `url(#${r})` : "currentColor";
    return p`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${d} data-half=${t?.half ?? g}
      style=${te({
      color: n[`${e}_color`] ?? es[e],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${d ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${a ? Qt`<defs><linearGradient id=${r} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${d ? t.height : 100}>
        ${a.map((l) => Qt`<stop offset=${l.offset} stop-color=${l.color}/>`)}
      </linearGradient></defs>` : g}
      <path d=${t?.trace ?? s} vector-effect="non-scaling-stroke" stroke=${c} stroke-linecap="round"
        stroke-width=${d ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!d && a && t && e === "humidity" && n.temperature !== !1 ? "7 3" : g}/>
      ${t?.terminal ? Qt`<path class="history-terminal" d=${t.terminal.path} stroke=${c} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : g}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!ns(n?.style)) return g;
    const { padding: s, rows: o, side: a, size: r, widths: d } = e, c = o.map((_) => {
      const f = _.filter((A) => A !== "title");
      return f.reduce((A, v) => A + d.get(v), 0) + Math.max(0, f.length - 1) * 3;
    }), l = n?.width === "indicators", u = a ? r : t.width, h = l ? Math.max(...c) : n?.width === "card" ? t.width : u, m = a ? t.height : r;
    if (h <= 0 || m <= 0) return g;
    const y = l ? s : void 0, b = n?.layout === "split", $ = (m - (o.length * 47 - 3)) / 2;
    let x;
    return ["temperature", "humidity"].map((_) => {
      const f = { width: h, height: b ? m / 2 : m, inset: y };
      b && (f.half = _ === "temperature" ? "top" : "bottom");
      const { path: A } = _ === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[_] !== !1 && A) {
        let v = this.historySignatures.get(_);
        (v?.path !== A || v.width !== h || v.height !== f.height) && (v = { path: A, width: h, height: f.height, drawing: Fo(A, h, f.height, _, this.ownerDocument) }, this.historySignatures.set(_, v)), f.trace = v.drawing.trace;
        const w = Math.min(v.drawing.x, h - 4), S = v.drawing.y, M = S + (f.half === "bottom" ? f.height : 0), k = h - w + (y ?? 0), C = l ? s + w : u - k, E = (R) => o.some((D, B) => {
          const Q = $ + B * 47, ne = D.includes("title") ? u - s : s + c[B];
          return M + 5 > Q && M - 5 < Q + 44 && R + 5 > s && R - 5 < ne;
        }), I = x && Math.abs(w - x.x) < 10 && Math.abs(M - x.y) < 10;
        if (w >= 4 && S >= 4 && S <= f.height - 4) {
          const R = !(I && x?.ltr) && !E(k), D = !(I && x?.rtl) && !E(C);
          if (R || D) {
            const B = _ === "humidity" ? ss(w, S, 3) : `M${w - 1} ${S + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            f.terminal = { path: B, ltr: R, rtl: D }, x = { x: w, y: M, ltr: R, rtl: D };
          }
        }
      }
      return this.graph(_, f);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((s) => {
      if (this.observer === n) {
        for (const { target: o, contentRect: { width: a, height: r }, borderBoxSize: d, contentBoxSize: c } of s)
          if (o === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), o === e) {
            const l = Math.max(0, (d[0]?.blockSize ?? r) - (c[0]?.blockSize ?? r));
            (a !== this.viewportSize?.width || r !== this.viewportSize.height || l !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: a, height: r }, this.viewportBlockInsets = l, this.sizeImage();
          }
        this.measureLayout();
      }
    });
    this.observer = n, n.observe(e), n.observe(t, { box: "border-box" });
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: n, area: s } = this.room, o = this.renderRoot.querySelectorAll(".measure-strip .metric-body:not([data-emphasis])");
    let a = 0;
    const r = e.map(({ variants: _ }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: _.map(() => o[a++].offsetWidth + 1)
    }));
    if (this.compact) {
      const _ = Object.fromEntries(e.map(({ field: v }, w) => [v, r[w].widths])), f = Object.fromEntries(["show_temperature", "show_humidity"].map((v) => [
        v,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${v}]`)].map((w) => w.offsetWidth + 1)
      ])), A = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (A !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(_) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(f)) && (this.headingWidth = A, this.bandWidths = _, this.emphasisWidths = f, this.requestUpdate());
      return;
    }
    const { width: d, height: c } = this.viewportSize, l = c - 2 * Y.padding, u = this.controls?.length ?? 0, h = (n ? Y.titleHeight + Y.gap : 0) + (e.length ? Y.metricHeight + Y.gap : 0), m = Math.max(1, Math.floor((l - h + 1) / 42)), y = Math.max(1, Math.floor((d - 4) / 328)), b = u && d > 0 && c > 0 ? Math.min(c, Math.max(1, Math.min(
      l,
      d < 142 ? 40 : Math.min(m, Math.ceil(u / y)) * 42 - 1
    ))) : 0, $ = c - (b ? b + Y.gap : 0);
    this.equipmentHeight !== b && (this.equipmentHeight = b);
    const x = ma({ width: d, height: $ }, r, t, !!n, !!s);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(x) && (this.measuredLayout = x);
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
  climateContents(e) {
    const t = this.config?.climate ?? {}, n = Ve(t), s = e.mode?.key === "auto" && e.compactRange && e.readings.some((b) => b.kind === "mode" && b.inline && b.automatic) && e.readings.some((b) => b.kind === "setpoint" && b.inline && b.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || s)) return;
    const o = e.bandMode, a = n.band_icon, r = n.band_name ? o?.key === "heat_cool" ? "Chaud / froid" : o?.label ?? "Indisponible" : "", d = n.band_targets ? e.compactRange : void 0, c = n.band_targets ? e.compactValue : void 0, l = Math.max(c?.length ?? 0, ...d?.map((b) => b.length) ?? []), u = l ? 8 * l + (d ? 31 : 9) : 0, h = r ? r.length * 8 + 8 : 0, m = Math.max(44, (a ? 25 : 0) + h + u + 6), y = d ? p`<span class="band-dual" aria-hidden="true">${d.map((b, $) => p`
      <span data-tone=${$ ? "cool" : "heat"}><ha-icon .icon=${$ ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${b}</span>`)}</span>` : c ? p`<span>${c}</span>` : g;
    return { icon: a, name: r, targets: y, width: m, targetWidth: u, nameWidth: h, mode: o };
  }
  shortcut(e, t, n, s = !0, o = !1, a = !1) {
    const { id: r, domain: d, commands: c, label: l, compactIcon: u, indicator: h, compactValue: m, compactRange: y, power: b } = e, $ = c.filter((q) => q.key === "on" || q.key === "off"), x = s && d === "light" && $.length > 0 && !this.config?.lighting?.tap_details, _ = (q) => {
      this.inEditor() || this.panel.details(r, q);
    }, { pending: f, message: A } = this.panel.feedback(r), v = x ? $.length === 1 ? $[0].label : "Marche / arrêt" : "Détails", w = x ? T(this.homeAssistant?.states, r)?.state : void 0, S = `${v}:${w ?? ""}`, M = e.readings.filter((q) => q.inline), k = o ? void 0 : M.find((q) => q.kind === "mode"), C = M.find((q) => q.kind === "setpoint"), E = this.climateContents(e), I = E ? E.mode : k ? e.mode : void 0, R = k?.automatic, D = M.some((q) => q.kind === "power") && b ? b === "on" ? "Allumé" : "Éteint" : void 0, B = m ?? y?.join(" – "), Q = [`${v} — ${n?.title ?? l}`, I?.label ?? D, B].filter(Boolean).join(" · "), ne = e.available ? d === "climate" && !k && !E ? "mdi:thermostat" : u ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", se = t && C?.automatic ? y : void 0, he = k && !R ? t ? k.normal : k.narrow : void 0, Ye = !o && (d === "light" || !he && (!t || !C || !!k)), ce = (q, K) => {
      const pe = q.getBoundingClientRect();
      return K.clientX >= pe.left && K.clientX < pe.right && K.clientY >= pe.top && K.clientY < pe.bottom;
    }, $t = p`<button class="shortcut" type="button" data-domain=${d} data-band-focus=${r}
      style=${te({ "--lamp": n ? this.room?.iconColor : h, "--hvac": I?.color })}
      ?data-on=${n ? n.on : !!h}
      data-hvac-mode=${I?.key ?? g}
      ?data-selected=${!!E}
      ?data-setpoint-slot=${!E && t && d === "climate" && !he && (k || !e.available) && !(se && R)}
      data-light-state=${b ?? g}
      title=${A ?? Q}
      aria-label=${Q} aria-busy=${String(f)} ?disabled=${this.inEditor()}
      @pointerdown=${(q) => {
      if (this.cancelHold(), this.cancelTap = !q.isPrimary || q.button !== 0, this.pressed = q.isTrusted && !this.cancelTap ? { target: q.currentTarget, action: S } : void 0, this.cancelTap || !q.isTrusted || !x) return;
      const K = q.currentTarget;
      K.setPointerCapture(q.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), K.isConnected && ce(K, q) && !this.config?.lighting?.disable_hold && _(K);
      }, 500);
    }}
      @pointermove=${(q) => {
      this.hold && !ce(q.currentTarget, q) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(q) => {
      ce(q.currentTarget, q) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(q) => {
      this.cancelTap && q.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(q) => q.preventDefault()}
      @keydown=${(q) => {
      (q.key === "ArrowDown" || q.key === "ContextMenu") && (q.preventDefault(), _(q.currentTarget)), q.repeat && q.preventDefault();
    }}
      @click=${(q) => {
      q.stopPropagation();
      const K = this.pressed?.target === q.currentTarget && this.pressed?.action === S;
      if (this.pressed = void 0, !q.isTrusted || q.detail && (this.cancelTap || !K) || this.inEditor()) return;
      if (!x) return _(q.currentTarget);
      const pe = T(this.homeAssistant?.states, r)?.state;
      pe !== "on" && pe !== "off" || this.panel.activate(
        q,
        r,
        pe === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${E ? p`
          ${E.icon ? p`<ha-icon aria-hidden="true" .icon=${ne}></ha-icon>` : g}
          ${E.name && (t || !E.icon && !E.targetWidth) ? p`<span>${E.name}</span>` : g}
          ${t || a || !E.icon ? E.targets : g}` : p`
        ${n ? n.icon : Ye && !(se && R) ? p`<ha-icon aria-hidden="true"
          .icon=${f ? "mdi:clock-outline" : ne}></ha-icon>` : g}
        ${he ? ge(he, !1, " :") : g}
        ${t && R && I?.key === "off" ? p`<span>${I.label}</span>` : g}
        ${se ? p`<span class="band-dual" aria-hidden="true">${se.map((q, K) => p`
          <span data-tone=${K === 0 ? "heat" : "cool"}>
            ${R && I?.key === "heat_cool" ? p`<ha-icon .icon=${K === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : g}${q}
          </span>`)}</span>` : t && C && B ? C.automatic ? p`<span>${B}</span>` : ge(C.normal, !1, " :") : g}
        ${t && d === "climate" ? M.filter((q) => q.kind === "equipment-temperature" && !q.automatic).map((q) => ge(q.normal, !1, " :")) : g}`}
    </button>`;
    return pt(r, d === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== g}>
       ${$t}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : g}
    </div>` : $t);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: s, power: o } = e, a = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return g;
    if (a) return p`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${o === "on" ? s ?? "Allumé" : o === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(h) => this.panel.details(t, h.currentTarget)}>
      ${a !== "value" ? p`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : g}
      ${a !== "icon" ? s ?? (o === "on" ? "On" : o === "off" ? "Off" : "—") : g}</button>`;
    const r = e.readings.filter((h) => h.inline), d = r.some((h) => h.kind === "brightness"), c = r.filter((h) => h.kind === "brightness" || !h.automatic || h.kind === "power" && !d), l = !e.available && (de(this.config?.lighting?.readings?.power) || de(this.config?.lighting?.readings?.brightness)), u = o === "on" ? "Allumé" : o === "off" ? "Éteint" : void 0;
    return c.length || l ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, u, s].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(h) => {
      this.inEditor() || this.panel.details(t, h.currentTarget);
    }}>${c.map((h) => h.automatic ? h.kind === "brightness" ? s : u : ge(h.normal, !1, " :"))}${l ? "Indisp." : g}</button>` : g;
  }
  renderBand(e, t, n) {
    const s = this.controls ?? [], o = s.filter((z) => z.domain === "climate" ? t.climate?.information !== !1 : z.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), a = s.filter((z) => z.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && a.length === 1 && o.push(a[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !o.some((z) => z.domain === "light") ? s.find((z) => z.domain === "light") : void 0;
    r && o.unshift(r);
    const d = s, c = o.find((z) => z.domain === "light"), l = this.inEditor(), u = [], h = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), y = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : g, b = !!t.room_icon || Be(t) === "none", $ = !e.icon && !e.iconEntity, x = !e.title && !e.area && c && b && $ ? e.hasLightIconSlot ? "Éclairage" : c.label : void 0, _ = [e.title, e.area].filter(Boolean).join(" · ") || x || (t.room_icon && y !== g ? c?.label || "Pièce" : ""), f = c ? this.lightReadingShortcut(c) : g;
    if (!c && t.lighting?.information && a.length > 1 && de(t.lighting.readings?.power)) {
      const z = a.filter((H) => H.power === "on").length, P = t.lighting.display ?? "both", j = P === "both" ? 68 : 44;
      u.push({ key: "light-reading", minimum: j, width: j, priority: 5, render: () => p`
        <button class="brightness-shortcut" type="button" aria-label="Détails des éclairages" ?disabled=${l}
          @click=${(H) => this.panel.details(a[0].id, H.currentTarget)}>
          ${P !== "value" ? p`<ha-icon .icon=${z ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : g}
          ${P !== "icon" ? a.every((H) => H.available) ? `${z}/${a.length}` : "—" : g}
        </button>` });
    }
    const A = o.find((z) => z.domain === "climate"), v = t.climate?.hide_icon_when_off === !0 && A?.available === !0 && T(this.homeAssistant?.states, A.id)?.state === "off", w = n.width < 225 ? 58 : y !== g ? 84 : 62, S = y === g ? 16 : 43;
    _ && u.push({
      key: "title",
      minimum: w,
      width: w,
      priority: 1,
      preferred: Math.max(w, this.headingWidth + S),
      fallback: !!c,
      render: () => {
        const z = p`<div class="identity" ?data-icon-pending=${x && e.hasLightIconSlot}
        title=${_}>
        ${e.title ? p`<h2>${e.title}</h2>` : g}
        ${e.area ? p`<div class="area">${e.area}</div>` : g}
        ${x ? p`<span>${x}</span>` : g}
      </div>`;
        return c ? this.shortcut(
          c,
          !1,
          { contents: z, icon: y, on: e.iconOn, title: _ },
          !r
        ) : p`<div class="static-identity" ?data-on=${e.iconOn}>
          ${y}
          ${z}
        </div>`;
      }
    });
    for (const z of e.metrics) {
      const { ids: P, description: j, variants: H, field: F, history: V } = z, ee = this.bandWidths[F];
      if (z.console || !ee || !P.length && !z.value) continue;
      const U = F === "show_temperature" && bn(t) && z.value ? this.temperatureTrend.direction : void 0, Xe = H.map((J, me) => ({ variant: J, index: me, width: Math.max(44, ee[me]), trend: void 0 })), Ce = U ? [
        ...Xe.flatMap(({ variant: J, index: me }) => J.value || J.kind === "icon" ? [{ variant: J, index: me, width: Math.max(44, ee[me] + 17), trend: U }] : [])
      ] : Xe, Re = () => Ce.find((J) => J.width <= q.get(F)), Pe = F === "show_temperature" || F === "show_humidity";
      Pe && h.set(F, () => {
        const J = Re();
        return (this.emphasisWidths[F]?.[J.index] ?? 1 / 0) + (J.trend ? 18 : 0);
      });
      const Qe = Ce.map((J) => J.width), Ui = U === "up" ? "en hausse" : U === "down" ? "en baisse" : "stable";
      u.push({
        key: F,
        minimum: Math.min(...Qe),
        width: Qe[0],
        alternatives: Qe,
        priority: F === "show_temperature" ? 2 : F === "show_humidity" ? 4 : F === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: J, trend: me } = Re(), Is = Pe && !z.value && !!J.value;
          return p`
          <button type="button" data-metric=${F} data-band-focus=${F} class="metric" data-opening=${z.opening ?? g}
            style=${te({ "--measure-color": z.comfort })}
            data-opening-entity=${F.startsWith("opening:") ? P[0] : g}
           title=${me ? `${j} · Tendance ${Ui}` : j}
          data-variant=${J.kind}
           aria-label=${me ? `${j} · Tendance ${Ui}` : j} ?disabled=${l || !P.length}
           @click=${(Ns) => P.length === 1 ? this.moreInfo(P[0], V) : this.panel.details("room", Ns.currentTarget)}>
           <span class="metric-body" ?data-emphasis=${m.has(F)} aria-hidden="true">
             ${Is ? p`<span class="value ambient-unavailable">Indisp.</span>` : ge(J, !1, "", Pe)}
             ${me ? Cn(me) : g}
           </span>
           ${J.value && F === "show_temperature" ? this.graph("temperature") : J.value && F === "show_humidity" ? this.graph("humidity") : g}
        </button>`;
        }
      });
    }
    for (const z of o) {
      if (z === c && _) continue;
      const P = z === A && v, j = this.climateContents(z);
      if (j) {
        const { icon: U, name: Xe, width: Ce, targetWidth: Re } = j;
        if (P || !U && !Xe && !Re) continue;
        const Pe = Ce - j.nameWidth;
        u.push({
          key: "climate",
          width: Ce,
          minimum: U ? 44 : Math.max(44, Re || Ce),
          alternatives: U && Xe && Re ? [Ce, Pe] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (Qe) => this.shortcut(z, Qe, void 0, !1, !1, R.widths.get("climate") === Pe)
        });
        continue;
      }
      const H = z.readings.some((U) => U.inline && (U.kind === "setpoint" && (z.compactValue || z.compactRange) || U.kind === "equipment-temperature" && !U.automatic));
      if (P && !H) continue;
      const F = z.domain === "light" ? f !== g : P ? H : t.climate?.show_target_temperature !== !1 && de(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && de(t.climate.readings.current_temperature), V = z.domain === "climate" && z.readings.some((U) => U.inline && !U.automatic), ee = V || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      u.push({
        key: z.domain,
        minimum: P ? ee : 44,
        width: F ? z.domain === "climate" ? ee : 106 : 44,
        priority: z === c ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !P,
        render: (U) => this.shortcut(z, U && F || V, void 0, z !== r, P)
      });
    }
    if (_ && f !== g) {
      const z = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((P) => de(P) && (P.content || P.mode && P.mode !== "auto")) ? 106 : 62;
      u.push({
        key: "light-reading",
        minimum: z,
        width: z,
        priority: 7,
        render: () => f
      });
    }
    const M = e.metrics.some((z) => z.console), k = d.some((z) => z.commands.length || z.readings.length || !z.available && (z.domain === "light" ? t.lighting?.enabled !== !1 : t.climate?.enabled !== !1)), C = !u.length && !d.length && !M;
    if (C && !this.image) return g;
    const E = c && !l ? this.panel.feedback(c.id).message : void 0;
    !C && t.show_more !== !1 && u.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => p`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
         title="Détails" ?disabled=${l}
         @click=${(z) => this.panel.details(d[0]?.id ?? "room", z.currentTarget)}>…</button>` });
    const I = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((P) => P.field.startsWith("opening:"))) {
        const P = ["title", ...xi(t, !_), "more", "console"], j = new Map(
          e.metrics.filter((V) => V.legacyGroup).map((V) => [V.field, V.legacyGroup])
        ), H = (V) => {
          if (V === "light" || V === "light-reading") return "lighting";
          const ee = V.startsWith("opening:") ? j.get(V) ?? "openings" : V.startsWith("show_") ? V.slice(5) : V, U = t.indicator_order;
          return _i(ee) && U?.includes("openings") && !U.includes(ee) ? "openings" : ee;
        }, F = (V) => {
          const ee = H(V), U = j.get(V) ?? V.slice(5);
          return P.indexOf(ee) * 3 + (ee !== "openings" || U === "doors" ? 0 : U === "windows" ? 1 : 2);
        };
        u.sort((V, ee) => F(V.key) - F(ee.key));
      }
      const z = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return vn(n, z, u, !!this.image);
    };
    let R = I();
    if (v && A && !Ve(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !R.widths.has("climate") && t.show_more === !1 && !(c && R.widths.has(_ ? "title" : "light"))) {
      const z = u.findIndex((j) => j.key === "climate"), P = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${A.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${l}
          @click=${(j) => this.panel.details(A.id, j.currentTarget)}>Climat</button>`
      };
      z >= 0 ? u.splice(z, 1, P) : u.push(P), R = I();
    }
    const D = c && c !== r && !t.lighting?.tap_details && c.commands.some((z) => z.key === "on" || z.key === "off"), B = c && R.widths.has(_ ? "title" : "light") && (!D || !t.lighting?.disable_hold), Q = R.widths.has("climate") || R.widths.has("light-reading") || B;
    t.show_more === !1 && !Q && (M || k) && (u.push({ key: "console", minimum: 44, width: 72, priority: 0, fallback: !0, render: (z) => p`
        <button type="button" class="console-access" data-band-focus="console" aria-label=${M ? "Ouvrir la console de la pièce" : "Commandes de la pièce"}
          aria-haspopup="dialog" ?disabled=${l}
          @click=${(P) => this.panel.details(M ? "room" : d[0]?.id ?? "room", P.currentTarget)}>
           ${z ? M ? "Détails" : "Réglages" : M ? "Infos" : "Régler"}
        </button>` }), R = I());
    const { side: ne, overlay: se, padding: he, blockPadding: Ye, size: ce } = R, $t = !this.image && t.band !== "side" && n.width >= 225 && vn({ width: n.width, height: 104 }, t.band, u, !1).rows.length === 2, q = new Map(R.widths);
    for (const z of R.rows) {
      let P = (ne ? ce : n.width) - 2 * he - 3 * (z.length - 1) - z.reduce((j, H) => j + (H === "title" ? u.find((F) => F.key === H).preferred : R.widths.get(H)), 0);
      for (const j of ["show_temperature", "show_humidity"]) {
        if (!z.includes(j)) continue;
        const H = R.widths.get(j), F = Math.max(0, (h.get(j)?.() ?? 1 / 0) - H);
        F <= Math.max(0, P) && (m.add(j), R.widths.set(j, H + F), P -= F);
      }
    }
    const K = (z) => {
      const P = u.find((H) => H.key === z), j = R.widths.get(z);
      return p`<div class=${z === "title" ? "band-identity" : "cell"} data-band-group=${z}
        style=${te({ width: `${j}px` })}>${P.render(j === P.width)}</div>`;
    }, pe = p`<div class="room-summary">
      ${_ ? p`<strong>${_}</strong>` : g}
       ${e.metrics.map(({ description: z, ids: P, history: j }) => p`
        ${P.length === 1 ? g : p`<span>${z}</span>`}
        ${P.map((H) => pt(H, p`
           <button type="button" ?disabled=${l} @click=${() => this.moreInfo(H, j)}>
            ${P.length === 1 ? z : H}
          </button>`))}`)}
    </div>`;
    return p`
      ${this.image ? p`<div class="art" style=${te({
      bottom: !ne && !se ? `${bs}px` : void 0,
      right: ne ? `${Li(n.width)}px` : void 0
    })}>${ia(this.image, this.lights)}</div>` : g}
       ${R.rows.length ? p`<div class="band" ?data-side=${ne} ?data-overlay=${se} ?data-immersive=${!!this.image}
        ?data-two-rows=${$t}
        style=${te({
      "--lamp": e.iconColor,
      width: ne ? `${ce}px` : void 0,
      height: ne ? void 0 : `${ce}px`,
      padding: `${Ye}px ${he}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(R, n)}
        ${R.rows.map((z) => {
      const P = z.filter((j) => j !== "title");
      return p`<div class="band-row">
            ${z.includes("title") ? K("title") : g}
            ${P.length ? p`<div class="band-indicators">${Se(P, (j) => j, K)}</div>` : g}
          </div>`;
    })}
        <span class="sr-only" role="status">${E}</span>
       </div>` : g}
      ${this.panel.render(
      d,
      l,
      this.homeAssistant,
      n.width,
      n.height,
      e.title,
      (z, P, j, H) => {
        this.panel.activate(
          z,
          P,
          j,
          this.config,
          () => this.homeAssistant,
          this.inEditor(),
          H
        );
      },
      pe,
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
    return Wn("Noctis Room Card", p`
      ${e?.illumination && this.config ? p`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${te({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : g}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : g}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? p`<div class="heading-probe" style=${te({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? p`<b>${e.title}</b>` : g}${e.area ? p`<small>${e.area}</small>` : g}
          </div>` : g}
          ${e?.metrics.map(({ field: s, variants: o, sizing: a }) => (a ?? o).map((r) => p`
            <div class="metric-body" data-probe-metric=${s}>${ge(r, !0)}</div>
            ${this.compact && (s === "show_temperature" || s === "show_humidity") ? p`<div class="metric-body" data-emphasis data-probe-metric=${s}>${ge(r, !0, "", !0)}</div>` : g}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" style=${te({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + Y.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : g}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : g}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${te({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: o }) => {
      const a = e.metrics[s], r = a.variants[o];
      return p`
                   <li class="metric" data-metric=${a.field} data-variant=${r.kind} data-opening=${a.opening ?? g}
                      style=${te({ "--measure-color": a.comfort })}
                      data-opening-entity=${a.field.startsWith("opening:") ? a.ids[0] : g}
                      title=${a.description}>
                     <div class="metric-body" aria-hidden="true">${ge(r, !1, "", a.field === "show_temperature" || a.field === "show_humidity")}
                       ${a.field === "show_temperature" && this.temperatureTrend.direction ? p`
                           ${Cn(this.temperatureTrend.direction)}` : g}
                     </div>
                    <span class="sr-only">${a.description}</span>
                  </li>`;
    })}
            </ul>
          ` : g}
        </div>
      ` : g}
      ${!this.compact && n && this.controls ? p`
        <div class="equipment-slot" style=${te({ "--equipment-height": `${n}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * Y.padding,
      n,
      e?.title,
      (s, o, a, r) => {
        this.panel.activate(s, o, a, this.config, () => this.homeAssistant, this.inEditor(), r);
      },
      void 0,
      this.ambient(),
      this.config?.show_more
    )}
        </div>
      ` : g}
    `);
  }
  static styles = [Pi, Bn, na, Ma, ve`
    .history { pointer-events:none; position:absolute; inset:0; width:100%; height:100% }
    .history[data-band] { left:auto; bottom:auto; overflow:hidden }
    .history[data-behind] { inset-inline-start:auto; inset-inline-end:var(--history-inset) }
    :host(:dir(ltr)) .history-terminal[data-hide-ltr], :host(:dir(rtl)) .history-terminal[data-hide-rtl] { display:none }
    .history[data-half] { height:50% }
    .history[data-half=bottom] { top:50% }
    .history[data-style=relief]:not([data-signature]) { filter:drop-shadow(0 0 2px currentColor) }
    .history[data-style=relief]:not([data-signature]):has(defs) { filter:drop-shadow(0 0 2px #c5e1ff80) }
    .metric[data-metric=show_temperature] .metric-body .value { color:var(--measure-color,inherit) }
    .metric[data-metric=show_humidity] .metric-body .value { color:var(--measure-color,var(--noctis-humidity,#9abecd)) }
    .measure-unit { font-size:.86em }
    /* A thick theme border may extend under a row; keep its controls visible. */
    .band-row { position:relative; z-index:2 }
    .band:has(> .history) :is(.band-row,button) { text-shadow:0 1px 3px var(--noctis-surface),0 0 5px var(--noctis-surface) }
    .band button.metric:has(.history) { flex-direction:column; align-items:flex-end; justify-content:center; gap:1px }
    .history[data-style=mini] { position:static; width:min(100%,52px); height:13px; flex:none }
    :host {
      --noctis-intrinsic-height: ${fe(Mn)}px;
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
      gap: ${fe(Y.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${fe(Y.padding)}px;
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
      --noctis-panel:#091224cc;
    }
    ha-card, .viewport { container-type:size }
    .viewport:has([data-controls]) {
      border-width:min(var(--noctis-theme-border-width,1px),30cqmin);
    }
    :host(:is([noctis-immersive],[noctis-compact])) ha-card {
      overflow:hidden; background:transparent;
    }
    :host(:is([noctis-immersive],[noctis-compact])) .viewport {
      border:0; border-radius:var(--noctis-radius); overflow:hidden; background:var(--noctis-surface);
      /* Leave the fallback button visible even in a very narrow grid slot. */
      --noctis-frame-width:min(var(--noctis-theme-border-width,1px),max(0px,(100cqmin - 16px) / 2));
    }
    /* Paint the theme border without shrinking the measured band or image. */
    :host(:is([noctis-immersive],[noctis-compact])) .viewport::after {
      content:""; position:absolute; inset:0; box-sizing:border-box;
      border:var(--noctis-frame-width) solid var(--noctis-border);
      border-radius:inherit; pointer-events:none; z-index:1;
    }
    :host([noctis-compact]) .standard-light[data-style=outline] {
      inset:var(--noctis-frame-width);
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
      inset-inline: min(${fe(Y.padding)}px, 10cqw);
      inset-block-end: min(${fe(Y.padding)}px, 10cqh);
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
      line-height: ${fe(Y.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${fe(Y.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${fe(Y.gap)}px;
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
      block-size: ${fe(Y.metricHeight)}px;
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
      /* Resolve native border keywords using the existing hidden measurement strip. */
      border-block-start: var(--ha-card-border-width,1px) solid transparent;
    }

    .measure-strip .metric-body {
      flex: none;
    }

    .sr-only {
      inline-size: 1px;
      block-size: 1px;
      clip-path: inset(50%);
    }
  `, pa, Na];
}
function xe(i) {
  return Object.entries(i).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function L(i) {
  return i.currentTarget.value;
}
class Da extends Me {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    this.config = fs(e);
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new Ei(() => this.requestUpdate());
  resumeTrend = () => {
    this.ownerDocument.visibilityState !== "hidden" && this.trend.resume();
  };
  disconnectedCallback() {
    super.disconnectedCallback(), this.ownerDocument.removeEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeTrend), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && e.ambient_enabled !== !1 && e.show_temperature !== !1 && W(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      ks(
        this.hass,
        le[0],
        t,
        T(this.hass?.areas, e.area),
        Ai(this.hass, e.area),
        n
      );
      const s = e.history;
      this.trend.sync(this.hass, n[0], s?.style && s.style !== "off" && s.temperature !== !1 && s.opacity !== 0 ? s.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, zn(this, e);
  }
  selector(e, t, n, s, o) {
    return this.hass && customElements.get("ha-selector") ? p`
      <ha-selector .hass=${this.hass} .selector=${t} .value=${n} .label=${e} .required=${!1}
        @value-changed=${(a) => {
      a.stopPropagation(), s(a.detail.value);
    }}></ha-selector>
    ` : o();
  }
  changeText(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t ? n[e] = t : delete n[e], this.changeConfig(n);
  }
  changeMetric(e, t, n) {
    if (!this.config) return;
    const s = { ...this.config.metrics }, o = { ...s[e] };
    n === void 0 ? Reflect.deleteProperty(o, t) : o[t] = n, Object.keys(o).length ? s[e] = o : delete s[e];
    const a = { ...this.config, metrics: s };
    Object.keys(s).length || delete a.metrics, this.changeConfig(a);
  }
  searches = /* @__PURE__ */ new Map();
  advanced = /* @__PURE__ */ new Set();
  picker(e, t, n, s, o, a = !0, r, d) {
    const c = (w) => typeof r == "string" ? w === r : r?.has(w), l = ui(this.hass, t, this.config?.area).filter((w) => !c(w.id)), u = l.filter((w) => w.local && w.matching), h = typeof t != "string" && ys(t, Ai(this.hass, this.config?.area)), m = typeof t != "string" && Si(t, T(this.hass?.areas, this.config?.area)), y = t === "light" || t === "climate", b = y ? vt(this.hass, this.config?.area).filter((w) => w.startsWith(`${t}.`)) : t === "opening" ? ws(this.hass, this.config?.area) : [], $ = t === "opening" ? b : u.map((w) => w.id), x = y ? Ut(this.hass, this.config?.area, t).filter((w) => !c(w)) : m ? [m] : $.length === 1 ? $ : [], _ = n ?? (a ? x : []), f = this.searches.get(e) ?? "", A = this.advanced.has(e), v = l.filter((w) => !_.includes(w.id) && (A || w.matching) && w.label.toLowerCase().includes(f.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !m && h ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : g}
      ${n === void 0 && m ? p`<small>Référence définie dans Home Assistant.</small>` : g}
      ${n === void 0 && !m && a && (y ? b.length : $.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : g}
      ${d ? g : _.length ? _.map((w) => p`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${l.find((S) => S.id === w)?.label ?? w}</span>
        <button type="button" aria-label=${`Retirer ${w}`} @click=${() => o(_.filter((S) => S !== w))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      ${l.length > 10 || f ? p`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${G(f)} @input=${(w) => {
      this.searches.set(e, L(w)), this.requestUpdate();
    }}>` : g}
      <select aria-label=${e} data-value="" @change=${(w) => {
      const S = L(w);
      v.some((M) => M.id === S) && (this.searches.delete(e), o(s ? [..._, S] : [S]));
    }}><option value="">${s ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((w) => p`<optgroup label=${w ? "Dans la zone" : "Autres entités"}>
          ${v.filter((S) => S.local === w).slice(0, 100).map((S) => p`<option value=${S.id}>${S.label}</option>`)}
        </optgroup>`)}
      </select>
      ${v.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : g}
      ${a && n !== void 0 ? p`<button type="button" @click=${() => o(void 0)}>Suivre la zone</button>` : g}
      ${l.some((w) => !w.matching) ? this.checkbox("Avancé : inclure les entités atypiques", A, (w) => {
      w ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : g}
      ${d ?? g}
    </div>`;
  }
  category(e, t, n, s) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${G(t)}
          @change=${(o) => n(o.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? s : g}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = $s(this.hass, e), n = ms(e), s = !n.length && !!e.openings, o = e.openings?.enabled ?? (!!e.openings || n.some((h) => Tt(e, h) && W(e.metrics?.[h.key]) && e.metrics?.[h.key]?.opening_visibility !== "hidden")), a = (h) => this.changeConfig({ ...e, openings: { ...e.openings, items: h } }), r = new Set(n.flatMap(({ key: h }) => e.metrics?.[h]?.entities ?? [])), d = ui(this.hass, "opening", e.area), c = new Map(t.map((h) => [h.entity, h])), l = (h) => a(h?.map((m) => c.get(m) ?? { entity: m })), u = p`<strong>Ouvertures configurées</strong>${Se(t, ({ entity: h }) => h, (h, m) => {
      const { entity: y } = h, b = d.find((_) => _.id === y)?.label ?? y, $ = (_) => a(t.map((f) => f === h ? { ...h, ..._ } : f)), x = (_) => {
        const f = [...t], A = m + _;
        A < 0 || A >= f.length || ([f[m], f[A]] = [f[A], f[m]], a(f.map((v) => ({ ...v, legacy_group: void 0 }))));
      };
      return p`<details class="opening-entry" data-entity=${y}>
        <summary>${b}</summary>
        <fieldset>
          <label>Type
            <select data-value=${h.type ?? "auto"}
              @change=${(_) => $({ type: L(_) })}>
              ${xe({ auto: "Automatique", ...Object.fromEntries(Object.entries(Ue).map(([_, f]) => [_, f.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${h.type === "custom" ? p`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([_, f]) => this.selector(
        f,
        { icon: {} },
        h[_],
        (A) => $({ [_]: typeof A == "string" ? A.trim() : void 0 }),
        () => p`<label>${f}<input .value=${G(h[_] ?? "")} placeholder="mdi:door"
                @change=${(A) => $({ [_]: L(A).trim() })}></label>`
      ))}
          ` : g}
          <label>Affichage
            <select data-value=${h.visibility ?? "always"}
              @change=${(_) => $({ visibility: L(_) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${b}`} aria-disabled=${String(m === 0)} @click=${() => x(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${b}`} aria-disabled=${String(m === t.length - 1)} @click=${() => x(1)}>↓</button>
            <button type="button" aria-label=${`Retirer ${b}`} @click=${() => a(t.filter((_) => _ !== h))}>Retirer</button>
          </div>
        </fieldset>
      </details>`;
    })}`;
    return this.category("Ouvertures", o, (h) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: h } }), p`
      ${o ? p`<fieldset aria-label="Ouvertures">
        ${this.picker(
      "Ajouter une ouverture",
      "opening",
      s ? e.openings?.items?.map((h) => h.entity) : t.map((h) => h.entity),
      !0,
      l,
      s,
      r,
      t.length ? u : void 0
    )}
        ${n.length ? p`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((h) => {
      const m = e.metrics?.[h.key], y = [...new Set(m?.entities)], $ = Tt(e, h) && W(m) && m?.opening_visibility !== "hidden" && m?.mode !== "console" && y.length > 0 && y.every((_) => !c.has(_)), x = () => {
        const _ = m?.opening_icon && ft[m.opening_icon], f = y.map((k) => ({
          entity: k,
          type: "custom",
          icon: _ && _.closed || m?.icon?.trim() || h.inactiveIcon,
          open_icon: _ && _.open || m?.icon?.trim() || h.icon,
          visibility: m?.opening_visibility === "open" ? "open" : "always",
          legacy_group: h.key
        })), A = { ...e.metrics };
        delete A[h.key];
        const v = xi(e), w = (k) => {
          const C = k.legacy_group, E = !C || e.indicator_order?.includes("openings") && !e.indicator_order.includes(C);
          return v.indexOf(E ? "openings" : C) * 3 + (C === "doors" ? 0 : C === "windows" ? 1 : 2);
        }, S = [...t, ...f].sort((k, C) => w(k) - w(C)), M = {
          ...e,
          [h.field]: void 0,
          metrics: A,
          openings: { ...e.openings, items: S }
        };
        delete M[h.field], this.changeConfig(M);
      };
      return p`${this.renderMetric(e, h)}
              ${$ ? p`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${x}>Séparer : ${h.label}</button>` : g}`;
    })}
        </fieldset></details>` : g}
      </fieldset>` : g}
    `);
  }
  renderMetric(e, t) {
    const { key: n, label: s, field: o } = t, a = e.metrics?.[n], r = Tt(e, t) && W(a) && a?.opening_visibility !== "hidden", d = a?.mode ?? "icon";
    return this.category(s, r, (c) => {
      const l = { ...a };
      c && (delete l.visible, l.mode === "hidden" && delete l.mode, l.opening_visibility === "hidden" && delete l.opening_visibility), this.changeConfig({ ...e, [o]: c, ...c && a ? { metrics: { ...e.metrics, [n]: l } } : {} });
    }, p`${r ? p`<fieldset aria-label=${s}>
      ${this.picker(s, t, a?.entities, !0, (c) => this.changeMetric(n, "entities", c))}
      <label>Afficher
        <select data-value=${a?.active_only || a?.opening_visibility === "open" ? "open" : "always"}
          @change=${(c) => n === "presence" ? this.changeMetric(n, "active_only", L(c) === "open") : this.changeMetric(n, "opening_visibility", L(c))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${d !== "value" ? p`<details><summary>Avancé</summary><fieldset>
             ${n === "doors" || n === "windows" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${a?.opening_icon ?? ""} @change=${(c) => {
      this.changeMetric(n, "opening_icon", L(c) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(ft).map(([c, l]) => p`<option value=${c}>${l.label}</option>`)}
                 </select>
               </label>` : g}
        ${a?.opening_icon ? g : this.selector(
      "Icône personnalisée",
      { icon: {} },
      a?.icon,
      (c) => this.changeMetric(n, "icon", typeof c == "string" && c.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${G(a?.icon ?? "")} placeholder=${t.icon}
            @change=${(c) => this.changeMetric(n, "icon", L(c).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : g}
    </fieldset>` : g}`);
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
          @change=${(s) => n(s.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [le[0], le[1]], n = e.ambient_enabled !== !1, s = e.ambient_device, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
    for (const [f, A] of Object.entries(this.hass?.entities ?? {})) {
      if (!f.startsWith("sensor.") || !A?.device_id || A.hidden || A.entity_category) continue;
      const v = T(this.hass?.states, f);
      (!v || !v.attributes.device_class && ["unknown", "unavailable"].includes(v.state)) && a.add(A.device_id);
    }
    const r = t.map((f) => ui(this.hass, f, e.area).filter((A) => {
      const v = T(this.hass?.entities, A.id);
      if (!A.matching || v?.hidden || v?.entity_category) return !1;
      const w = v?.device_id, S = T(this.hass?.devices, w);
      return w && S && o.set(w, S.name_by_user || S.name || w), !0;
    })), d = r.map((f) => f.filter((A) => !s || T(this.hass?.entities, A.id)?.device_id === s)), c = (f) => {
      const A = { ...e.metrics }, v = { ...e, metrics: A, ambient_device: f || void 0 };
      if (f) for (const [w, S] of t.entries()) {
        const M = r[w].filter((C) => T(this.hass?.entities, C.id)?.device_id === f).map((C) => C.id), k = A[S.key];
        A[S.key] = { ...k, entities: M.length === 1 && !a.has(f) ? M : [] }, v[S.field] = M.length > 0, M.length && !W(k) && (A[S.key] = { ...A[S.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(v);
    }, l = (f) => e[`show_${f}`] !== !1 && W(e.metrics?.[f]), u = e.history ?? {}, h = (f) => this.changeConfig({ ...e, history: { ...u, ...f } }), m = t.filter(({ key: f }) => l(f) && e.metrics?.[f]?.mode !== "console"), y = u.style && u.style !== "off" && m.some(({ key: f }) => u[f] !== !1), b = u.profile ?? "custom", $ = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, x = e.background?.cozy && $[e.background.cozy], _ = (f, A) => {
      const [v, w] = Et(u, f);
      return p`${["min", "max"].map((S, M) => p`<label>${A} · ${M ? "maximum" : "minimum"} (${f === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${G(String(M ? w : v))}
          @change=${(k) => {
        const C = k.target, E = C.valueAsNumber;
        if (!Number.isFinite(E) || (M ? E <= v : E >= w) || f === "humidity" && (E < 0 || E > 100)) {
          C.value = String(M ? w : v), C.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), C.reportValidity(), C.setCustomValidity("");
          return;
        }
        h({ [`${f}_${S}`]: E });
      }}></label>`)}`;
    };
    return this.category("Ambiance intérieure", n, (f) => this.changeConfig({ ...e, ambient_enabled: f }), p`
      <fieldset>
        <label>Appareil de mesure<select data-value=${s ?? ""} @change=${(f) => c(L(f))}>
          <option value="">Zone ou sélection manuelle</option>
          ${s && !o.has(s) ? p`<option value=${s}>Appareil indisponible</option>` : g}
          ${Array.from(o, ([f, A]) => p`<option value=${f}>${A}</option>`)}
        </select></label>
        ${t.map(({ key: f, field: A, label: v }, w) => {
      const S = e.metrics?.[f], M = S?.entities, k = d[w], C = M?.[0];
      return s && !k.length && !C ? g : p`${this.checkbox(`Afficher ${w ? "l’humidité" : "la température"}`, l(f), (E) => {
        const I = { ...S };
        E && (delete I.visible, I.mode === "hidden" && delete I.mode), this.changeConfig({ ...e, [A]: E, ...S ? { metrics: { ...e.metrics, [f]: I } } : {} });
      })}
          ${l(f) && !(s && k.length === 1 && C === k[0].id) ? p`<label>${v}<select aria-label=${v} data-value=${C ?? (M || s ? "-" : "")}
            @change=${(E) => {
        const I = L(E);
        this.changeMetric(f, "entities", I === "-" ? [] : I ? [I] : void 0);
      }}>
            ${s ? g : p`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${C && !k.some((E) => E.id === C) ? p`<option value=${C}>${C} · à vérifier</option>` : g}
            ${k.map((E) => p`<option value=${E.id}>${E.local ? "Zone · " : ""}${E.label}</option>`)}
          </select></label>
          ${!C && s && a.has(s) ? p`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !C && (s ? k.length > 1 : !M && k.filter((E) => E.local).length > 1 && !Si(t[w], T(this.hass?.areas, e.area))) ? p`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : g}` : g}`;
    })}
        ${m.some((f) => f.key === "temperature") ? p`
          ${this.checkbox(
      "Afficher la tendance thermique",
      (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
      (f) => this.changeMetric("temperature", "show_trend", f)
    )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : g}` : g}
        ${m.length ? p`<label>Historique graphique<select data-value=${u.style ?? "off"}
          @change=${(f) => h({ style: L(f) })}>${xe(Qn)}</select></label>
          ${u.style && u.style !== "off" ? p`
            ${m.map(({ key: f, label: A }) => p`<div class="history-option">
              ${this.checkbox(`Historique · ${A}`, u[f] !== !1, (v) => h({ [f]: v }))}
              ${u[f] !== !1 && u.coloring !== "comfort" ? p`<input type="color" aria-label=${`Couleur · ${A}`} .value=${u[`${f}_color`] ?? es[f]}
                @input=${(v) => h({ [`${f}_color`]: L(v) })}>` : g}</div>`)}
          ` : g}
          ${y && ns(u.style) ? p`
            <label>Largeur<select aria-label="Largeur" data-value=${u.width ?? "card"}
              @change=${(f) => h({ width: L(f) })}>${xe(ts)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${u.layout ?? "overlay"}
              @change=${(f) => h({ layout: L(f) })}>${xe(is)}</select></label>
            ${this.checkbox("Différencier les courbes", !!u.differentiate, (f) => h({ differentiate: f }))}
          ` : g}
          ${y ? p`<label>Coloration<select data-value=${u.coloring ?? "fixed"}
            @change=${(f) => h({ coloring: L(f) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>` : g}
          ${this.checkbox("Colorer également les valeurs actuelles", !!u.color_values, (f) => h({ color_values: f }))}
          ${u.color_values || y && u.coloring === "comfort" ? p`
            <label>Profil de confort<select data-value=${b} @change=${(f) => h({ profile: L(f) })}>
              ${Object.entries(Dt).map(([f, [A]]) => p`<option value=${f}>${A}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${Et(u, "temperature").join(" à ")} °C · ${Et(u, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!u.profile && x ? p`<small>Suggestion d’après l’illustration : ${Dt[x][0]}.</small>` : g}
            ${b === "custom" ? p`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${m.filter(({ key: f }) => u.color_values || u[f] !== !1).map(({ key: f, label: A }) => _(f, A))}
            </fieldset></details>` : g}` : g}
          ${y ? p`
            <label>Période<select data-value=${u.period ?? 6} @change=${(f) => h({ period: Number(L(f)) })}>
              ${[3, 6, 12, 24].map((f) => p`<option value=${f}>${f} h</option>`)}</select></label>
            <label>Opacité · ${u.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(u.opacity ?? 42)}
              @input=${(f) => h({ opacity: Number(L(f)) })}></label>` : g}` : g}
      </fieldset>`);
  }
  equipment(e, t) {
    const n = t === "lighting", s = e[t], o = !!s && s.enabled !== !1, a = s?.information ?? o, r = e.lighting ?? {}, d = e.climate ?? {}, c = Ve(d), l = (k) => {
      const C = { enabled: o, information: a, ...s, ...k };
      !n && !s && (C.auto_entity = !0);
      for (const E of Object.keys(C)) C[E] === void 0 && delete C[E];
      this.changeConfig({ ...e, [t]: C });
    }, u = Ut(this.hass, e.area, "climate"), h = d.entity ?? (d.auto_entity && u.length === 1 ? u[0] : void 0), m = T(this.hass?.states, h), { modes: y, single: b, range: $, on: x, off: _ } = zs(m), f = b || $, A = {
      band_icon: a && c.band_icon,
      band_name: a && c.band_name,
      band_targets: a && c.band_targets
    }, v = (k) => {
      const C = { ...A, ...k };
      l({ ...C, display: void 0, information: !0 });
    }, w = Hi(this.hass, e.area, r).map(({ id: k }) => Cs(T(this.hass?.states, k))), S = n ? p`
      ${this.picker(
      "Éclairage global",
      "light",
      r.global_entity ? [r.global_entity] : [],
      !1,
      (k) => l({ global_entity: k?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      r.entities,
      !0,
      (k) => l({ entities: k }),
      !0,
      r.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      d.entity ? [d.entity] : d.auto_entity ? void 0 : [],
      !1,
      (k) => l({ entity: k?.[0], auto_entity: k === void 0 })
    ), M = o || a;
    return this.category(
      n ? "Éclairage" : "Chauffage et climatisation",
      M,
      (k) => l({ information: k, enabled: !1, ...!n && k && c.explicit && !c.band_icon && !c.band_name && !c.band_targets ? { band_icon: !0 } : {} }),
      p`
      <fieldset>
        ${S}
        ${n ? p`<label>Affichage<select data-value=${a ? r.display ?? "both" : "hidden"}
          @change=${(k) => l({
        information: L(k) !== "hidden",
        display: L(k) === "hidden" ? r.display : L(k)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : p`
          ${this.checkbox("Afficher l’icône du mode", A.band_icon, (k) => v({ band_icon: k }))}
          ${this.checkbox("Afficher le nom du mode", A.band_name, (k) => v({ band_name: k }))}
          ${f || A.band_targets || !m ? this.checkbox(
        "Afficher les consignes",
        A.band_targets,
        (k) => v({ band_targets: k })
      ) : g}
          ${A.band_icon || A.band_name || A.band_targets ? this.checkbox(
        "Masquer lorsque l’équipement est arrêté",
        !!d.hide_icon_when_off,
        (k) => v({ hide_icon_when_off: k })
      ) : g}`}
        ${this.checkbox("Commandes", o, (k) => l({ enabled: k }))}
        ${o ? n ? p`
          ${Object.entries(ls).map(([k, C]) => {
        const E = k;
        return E === "show_power" || w.some((I) => I?.[E]) ? this.checkbox(
          C,
          r[E] !== !1,
          (I) => l({ [E]: I })
        ) : g;
      })}
          ${r.show_power !== !1 && (r.global_entity || a && w.length === 1) ? p`
            <label>Appui<select data-value=${r.tap_details ? "details" : "toggle"}
              @change=${(k) => l({ tap_details: L(k) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir les réglages</option>
            </select></label>
            ${r.tap_details ? g : this.checkbox(
        "Appui long : ouvrir les réglages",
        !r.disable_hold,
        (k) => l({ disable_hold: !k })
      )}` : g}
        ` : h ? p`
          ${Object.entries(cs).map(([k, C]) => {
        const E = k;
        return E === "show_setpoint" && f || E === "show_turn_on" && x || E === "show_turn_off" && (_ || y?.includes("off")) ? this.checkbox(C, d[E] !== !1, (I) => l({ [E]: I })) : g;
      })}
          ${y?.some((k) => Object.hasOwn(Ne, k)) ? p`<strong>Modes proposés</strong>` : g}
          ${Object.entries(Ne).filter(([k]) => y?.includes(k)).map(([k, C]) => this.checkbox(
        C,
        d.modes?.[k] !== !1,
        (E) => l({ modes: { ...d.modes, [k]: E } })
      ))}
        ` : g : g}
        ${a ? p`
          <details><summary>Avancé · détails</summary><fieldset>
            ${Object.entries(n ? ue : $e).map(([k, { label: C }]) => {
        if (n && k !== "power" && !w.some((D) => D?.[`show_${k}`]) || !n && (k === "target_temperature" && !f || !h || k === "current_temperature" && m?.attributes.current_temperature === void 0)) return g;
        const E = s?.readings ?? {}, I = T(E, k), R = (D) => l({ readings: { ...E, [k]: { ...I, ...D } } });
        return !n && (d.display || c.explicit) && k !== "current_temperature" ? g : p`${this.checkbox(C, W(I), (D) => R({ visible: D, mode: I?.mode === "hidden" ? void 0 : I?.mode }))}
                ${W(I) ? p`<label>Icône · ${C}
                  <input .value=${G(I?.icon ?? "")} placeholder="Par défaut"
                    @change=${(D) => R({ icon: L(D).trim() })}></label>` : g}`;
      })}
          </fieldset></details>
        ` : g}
      </fieldset>`
    );
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], s = Math.min(this.zoneIndex, n.length - 1), o = n[s], a = e.scene ? $i(e.scene) : e.url, r = (c) => t({
      ...e,
      zones: n.map((l, u) => u === s ? { ...l, ...c } : l)
    }), d = (c, l, u) => this.picker(c, "zone", l ? [l] : [], !1, (h) => {
      h?.[0] && u(h[0]);
    }, !1);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? pt(n.length, d("Nouvelle source", void 0, (c) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: c, x: 50, y: 50, extent: 70, dynamic: c.startsWith("light.") }] });
    })) : g}
        ${o ? p`
          <label>Zone active<select data-value=${s} @change=${(c) => {
      this.zoneIndex = Number(L(c)), this.requestUpdate();
    }}>${n.map((c, l) => p`<option value=${l}>${l + 1} · ${c.entity}</option>`)}</select></label>
          ${d("Entité de la zone", o.entity, (c) => r({ entity: c }))}
          ${this.renderRoot.querySelector(".zones")?.open ? p`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(c) => {
      if (!c.detail) return;
      const l = c.currentTarget.getBoundingClientRect(), u = (h) => Math.min(100, Math.max(0, Math.round(h * 1e3) / 10));
      r({ x: u((c.clientX - l.left) / l.width), y: u((c.clientY - l.top) / l.height) });
    }}>
              <img alt="" src=${a ?? ""} referrerpolicy="no-referrer">
              ${n.map((c, l) => p`<b ?data-current=${l === s}
                style=${`left:${c.x}%;top:${c.y}%`}>${l + 1}</b>`)}
            </button>` : g}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([c, l]) => p`<label>${l} · ${o[c] ?? 100} %
              <input type="range" min=${c === "extent" ? 1 : 0} max=${c === "extent" ? 200 : 100} step=".1"
                .value=${String(o[c] ?? 100)}
                @input=${(u) => r({ [c]: u.target.valueAsNumber })}>
            </label>`)}
          ${o.layer ? g : p`
            ${o.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!o.dynamic,
      (c) => r({ dynamic: c })
    ) : g}
            <label>Teinte fixe ou de repli <input type="color" .value=${o.color ?? "#ffad56"}
              @change=${(c) => r({ color: L(c) })}></label>`}
          ${["mask", "layer"].map((c) => p`<label>${c === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${G(o[c] ?? "")}
              @change=${(l) => {
      const u = l.target;
      u.setCustomValidity(!u.value || Lt(u.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), u.reportValidity() && r({ mask: void 0, layer: void 0, [c]: u.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((c, l) => l !== s) })}>
            Supprimer cette zone</button>` : g}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = (a, r = !1) => {
      const d = { ...e };
      r && (d.mode = a ? "immersive" : "standard");
      const c = { ...t };
      delete c.url, delete c.scene, delete c.cozy, r && t.cozy !== a?.cozy && delete c.sources, a || c.zones?.length ? d.background = { ...c, ...a } : delete d.background, this.changeConfig(d);
    }, s = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, o = t.cozy;
    return p`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !o)}
            @click=${() => n(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(He).map((a) => p`
            <button type="button" aria-pressed=${String(o === a)}
              @click=${() => n({ cozy: a }, !0)}>
              <img alt="" loading="lazy" src=${jt(a)}>Cozy · ${a === "salon-rustique" ? "Salon rustique" : ct[a][0]}
            </button>`) : g}
        </div>
        ${o ? p`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${He[o].map((a, r) => {
      if (yi(o, r) === "binary_sensor") return g;
      const d = t.sources?.[r] || void 0, c = yi(o, r), l = (h) => typeof h == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(h) && h.startsWith(`${c}.`), u = (h) => {
        const m = He[o].map((y, b) => t.sources?.[b] ?? "");
        m[r] = l(h) ? h : "", n({ ...t, sources: m });
      };
      return pt(`${o}-${r}`, this.picker(
        a,
        c,
        d ? [d] : [],
        !1,
        (h) => u(h?.[0]),
        !1
      ));
    })}` : g}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(ct).map((a) => p`
              <button type="button" aria-pressed=${String(t.scene === a)}
                @click=${() => n({ scene: a }, !0)}>
                <img alt="" loading="lazy" src=${$i(a)}
                  @error=${(r) => {
      r.target.hidden = !0;
    }}>${ct[a][0]}
              </button>`) : g}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : g}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${G(t.url ?? "")}
            @input=${(a) => {
      const r = a.target;
      r.setCustomValidity(!r.value || as(r.value) ? "" : "Chemin local ou URL HTTPS attendu.");
    }}
            @change=${(a) => {
      const r = a.target;
      r.reportValidity() && n(r.value ? { url: r.value } : void 0, !0);
    }}>
        </label>
        ${o || t.scene || t.url ? [
      ["x", "Position horizontale", 50],
      ["y", "Position verticale", 50],
      ["zoom", "Zoom", 100],
      ["shade", "Voile de contraste", o === "salon-rustique" ? 0 : 8],
      ["opacity", "Opacité de l’image", 100]
    ].map(([a, r, d]) => p`
          <label>${r} · ${t[a] ?? d} %
            <input type="range" min=${a === "zoom" ? 100 : 0} max=${a === "zoom" ? 300 : 100}
              .value=${String(t[a] ?? d)}
              @input=${(c) => n({ ...t, [a]: c.target.valueAsNumber })}>
          </label>`) : g}
        ${t.scene || t.url ? p`
          ${this.checkbox(
      "Activer les zones sur cette image",
      t.interactive !== !1,
      (a) => n({ ...t, interactive: a })
    )}
          ${t.interactive === !1 ? g : this.zoneEditor(t, n)}
        ` : g}
      </fieldset>
    </details>`;
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && Be(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !Mt(this.hass?.areas, e.area)), n = [...new Set(xi(e, t).map((o) => _i(o) ? "openings" : o))], s = (o, a) => {
      if (a < 0 || a >= n.length || n[a] === o) return;
      const r = n.filter((d) => d !== o);
      r.splice(a, 0, o), this.changeConfig({ ...e, indicator_order: r });
    };
    return p`<ol class="indicator-order">
          ${Se(n, (o) => o, (o, a) => p`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), _i(this.draggedGroup) || s(this.draggedGroup, a), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${We[o]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = o, r.dataTransfer?.setData("text/plain", We[o]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${We[o]}`} aria-disabled=${String(a === 0)}
                @click=${() => s(o, a - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${We[o]}`} aria-disabled=${String(a === n.length - 1)}
                @click=${() => s(o, a + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((l) => {
      const u = Mt(t, l);
      return u ? [{ id: l, name: u }] : [];
    }).sort((l, u) => l.name.localeCompare(u.name)), s = e.area && !Mt(t, e.area), { manual: o, ...a } = ds, r = e.background, d = r?.sources?.[4], c = (l) => {
      const u = He["salon-rustique"].map((h, m) => m === 4 ? l : r?.sources?.[m] ?? "");
      this.changeConfig({ ...e, background: { ...r, sources: u } });
    };
    return p`
      <div class="fields">
        <details open>
        <summary>Général</summary><fieldset>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (l) => this.changeText("area", typeof l == "string" ? l : ""),
      () => p`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(l) => this.changeText("area", L(l))}>
              <option value="">Aucune zone</option>
              ${s ? p`<option value=${e.area}>Zone indisponible</option>` : g}
              ${n.map(({ id: l, name: u }) => p`<option value=${l}>${u}</option>`)}
            </select>
            ${n.length === 0 ? p`<small>Aucune zone disponible.</small>` : g}
          `
    )}
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([l, u]) => this.checkbox(
      u,
      e[l] !== !1,
      (h) => this.changeConfig({ ...e, [l]: h })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${Be(e)} @change=${(l) => this.changeConfig({
      ...e,
      room_icon: L(l)
    })}>${xe(hs)}</select>
        </label>
        ${Be(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (l) => this.changeText("area_icon", typeof l == "string" ? l.trim() : ""),
      () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${G(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(l) => this.changeText("area_icon", L(l).trim())}>
          </label>`
    ) : g}
        ${e.show_name !== !1 ? p`
          <label for="name">Nom</label>
          <input id="name" .value=${G(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(l) => this.changeText("name", l.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${G(String(e.title_size ?? 24))}
              @change=${(l) => {
      const u = l.target;
      u.value && u.reportValidity() && this.changeConfig({ ...e, title_size: u.valueAsNumber });
    }}>
          </label>
        ` : g}

        ${!e.mode && !e.band && Te(e) === "standard" ? p`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? ki}
          @change=${(l) => this.changeConfig({
      ...e,
      presentation: L(l)
    })}>
          ${xe(a)}
          ${e.presentation === "manual" ? p`<option value="manual">${o}</option>` : g}
        </select>` : g}
        </fieldset></details>
        <details><summary>Apparence</summary><fieldset>
        <label>Mode de la carte
          <select data-value=${Te(e)} @change=${(l) => {
      const u = L(l), h = e.background;
      this.changeConfig(u === "immersive" && !h?.cozy && !h?.url && !h?.scene ? { ...e, mode: u, background: { ...h, cozy: "salon" } } : { ...e, mode: u });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(l) => this.changeConfig({
      ...e,
      band: L(l)
    })}>${xe(us)}</select>
        </label>
        ${Te(e) === "standard" ? p`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(l) => this.changeConfig({
      ...e,
      illumination: L(l)
    })}>${xe(ps)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? p`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${G(String(e.illumination_intensity ?? 70))}
              @input=${(l) => this.changeConfig({
      ...e,
      illumination_intensity: l.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : g}
        ` : g}
        ${Be(e) !== "none" ? this.checkbox(
      "Colorer l’icône selon l’éclairage",
      e.color_icon ?? e.lighting?.show_indicator ?? !0,
      (l) => this.changeConfig({ ...e, color_icon: l })
    ) : g}
        ${Te(e) === "immersive" ? this.gallery(e) : g}
        </fieldset></details>
        <details><summary>Équipements et informations</summary><fieldset>
          ${this.equipment(e, "lighting")}
          ${this.ambient(e)}
          ${this.renderOpenings(e)}
          ${this.equipment(e, "climate")}
          ${this.renderMetric(e, le[2])}
          ${Te(e) === "immersive" && r?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!d || this.advanced.has("fire"), (l) => {
      l ? this.advanced.add("fire") : (this.advanced.delete("fire"), c("")), this.requestUpdate();
    }, p`<fieldset>${this.picker(
      "Foyer (capteur passif)",
      "binary_sensor",
      d ? [d] : [],
      !1,
      (l) => c(l?.[0] ?? ""),
      !1
    )}</fieldset>`) : g}
        </fieldset></details>
        <details><summary>Réglages avancés</summary><fieldset>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (l) => this.changeConfig({ ...e, show_more: l }))}
          <strong>Ordre des indicateurs</strong>${this.renderIndicatorOrder(e)}
          ${e.ambient_enabled !== !1 ? [le[0], le[1]].map(({ field: l, key: u, label: h }) => {
      const m = e.metrics?.[u];
      if (e[l] === !1 || !W(m)) return g;
      const y = m?.mode === "icon" || !m?.mode && u === "humidity";
      return p`<strong>${h}</strong>
              ${u === "temperature" ? this.precisionSelection(m?.precision) : g}
              ${this.checkbox(`Icône · ${h}`, y, (b) => this.changeMetric(u, "mode", b ? "icon" : "value"))}
              ${y ? this.selector(
        `Icône personnalisée · ${h}`,
        { icon: {} },
        m?.icon,
        (b) => this.changeMetric(u, "icon", typeof b == "string" ? b : void 0),
        () => p`<label>Icône personnalisée · ${h}<input .value=${G(m?.icon ?? "")}
                  @change=${(b) => this.changeMetric(u, "icon", L(b))}></label>`
      ) : g}`;
    }) : g}
        </fieldset></details>
      </div>
    `;
  }
  static styles = [Pi, ve`
    .order-name { line-height:44px; padding-right:120px; overflow-wrap:anywhere }
    .history-option { display:grid; grid-template-columns:1fr 52px; align-items:center }
    .history-option input[type=color] { padding:2px; height:36px }
    .category > details { border:none; border-radius:10px; background:color-mix(in srgb,currentColor 4%,transparent) }
    .category summary { font-weight:550 }
    .category-toggle input[type=checkbox] { appearance:none; width:32px; height:18px; border-radius:12px;
      background:var(--noctis-muted); padding:3px; cursor:pointer }
    .category-toggle input:checked { background:var(--noctis-focus) }
    .category-toggle input::before { display:block; content:""; width:12px; height:12px; background:white; border-radius:50% }
    .category-toggle input:checked::before { transform:translateX(14px) }
    .fields > details[open] > summary { color:var(--noctis-focus) }
    .fields > details { border-radius:12px }
    label:has(input[type=checkbox]) { min-height:36px; display:flex; align-items:center; gap:6px }
    .fields fieldset { gap:10px }
    .fields details, .fields fieldset, .fields label, .fields select { max-width:100%; box-sizing:border-box }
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
customElements.get(wi) || customElements.define(wi, Da);
customElements.get(mt) || customElements.define(mt, Pa);
customElements.get(pi) || customElements.define(pi, Po);
customElements.get(Ze) || customElements.define(Ze, Io);
const Bt = window.customCards ??= [];
Bt.some(({ type: i }) => i === mt) || Bt.push({
  type: mt,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
Bt.some(({ type: i }) => i === Ze) || Bt.push({
  type: Ze,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
