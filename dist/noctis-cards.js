function N(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function T(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function Ct(i, e) {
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
const Ke = "noctis-laundry-card", pi = "noctis-laundry-card-editor", Re = ["wash", "rinse", "spin", "dry"], Oi = [...Re, "running", "paused", "ready", "finished", "unload"], It = {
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
}, In = { auto: "Automatique", below: "Sous les machines", beside: "À côté des machines" }, qn = { dark: "Neutre foncé", light: "Neutre clair" }, Nn = { none: "Aucun suivi", signal: "Signal de vidage", door: "Capteur de porte" };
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
}, Rn = new Map(Oi.flatMap(
  (i) => fi[i].map((e) => [e, i])
));
function Rs(i) {
  const e = we(i);
  return e === void 0 ? void 0 : Rn.get(e);
}
function je(i, e) {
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
    const o = Oi.find((a) => a === n);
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
function Bi(i, e) {
  if (!N(i)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = je(i.remaining, `${e}.remaining`), n = je(i.unload, `${e}.unload`), s = je(i.door, `${e}.door`);
  if (s && (!s.entity.startsWith("binary_sensor.") || s.attribute))
    throw new Error(`${e}.door : choisir un capteur binaire de porte sans attribut.`);
  const o = N(i.remaining) ? i.remaining.format : void 0, a = rt(mi, o, "minutes", `${e}.remaining.format`);
  return {
    device: typeof i.device == "string" && i.device.trim() || void 0,
    status: je(i.status, `${e}.status`),
    phase: je(i.phase, `${e}.phase`),
    unload: n,
    door: s,
    unloadMode: rt(Nn, i.unload_mode, n ? "signal" : s ? "door" : "none", `${e}.unload_mode`),
    remaining: t && { ...t, format: a },
    estimatedEnd: je(i.estimated_end, `${e}.estimated_end`),
    states: Ps(i.states, `${e}.states`)
  };
}
function rt(i, e, t, n) {
  if (e === void 0) return t;
  if (typeof e != "string" || !Object.hasOwn(i, e))
    throw new Error(`${n} : choisir une des valeurs ${Object.keys(i).join(", ")}.`);
  return e;
}
function ct(i) {
  if (!N(i)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of [...Object.keys(Tn), "show_background"])
    if (i[e] !== void 0 && typeof i[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    washer: Bi(i.washer ?? {}, "washer"),
    dryer: Bi(i.dryer ?? {}, "dryer"),
    animate: i.animate !== !1,
    background: rt(On, i.background, i.show_background === !1 ? "none" : "slate", "background"),
    showAppliances: i.show_appliances !== !1,
    readyLabel: (typeof i.ready_label == "string" ? i.ready_label.trim() : "") || It.ready,
    infoPosition: rt(In, i.info_position, "auto", "info_position"),
    finish: rt(qn, i.finish, "dark", "finish")
  };
}
const zt = globalThis, Ii = zt.ShadowRoot && (zt.ShadyCSS === void 0 || zt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, qi = /* @__PURE__ */ Symbol(), Vi = /* @__PURE__ */ new WeakMap();
let Pn = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== qi) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Ii && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = Vi.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && Vi.set(t, e));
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
  if (Ii) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), s = zt.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = t.cssText, i.appendChild(n);
  }
}, Gi = Ii ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return fe(t);
})(i) : i;
const { is: js, defineProperty: Ls, getOwnPropertyDescriptor: Fs, getOwnPropertyNames: Hs, getOwnPropertySymbols: Us, getPrototypeOf: Ws } = Object, Vt = globalThis, Zi = Vt.trustedTypes, Bs = Zi ? Zi.emptyScript : "", Vs = Vt.reactiveElementPolyfillSupport, lt = (i, e) => i, gi = { toAttribute(i, e) {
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
} }, Dn = (i, e) => !js(i, e), Ji = { attribute: !0, type: String, converter: gi, reflect: !1, useDefault: !1, hasChanged: Dn };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Vt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let He = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Ji) {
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
    return this.elementProperties.get(e) ?? Ji;
  }
  static _$Ei() {
    if (this.hasOwnProperty(lt("elementProperties"))) return;
    const e = Ws(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(lt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(lt("properties"))) {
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
      for (const s of n) t.unshift(Gi(s));
    } else e !== void 0 && t.push(Gi(e));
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
He.elementStyles = [], He.shadowRootOptions = { mode: "open" }, He[lt("elementProperties")] = /* @__PURE__ */ new Map(), He[lt("finalized")] = /* @__PURE__ */ new Map(), Vs?.({ ReactiveElement: He }), (Vt.reactiveElementVersions ??= []).push("2.1.2");
const Ni = globalThis, Ki = (i) => i, qt = Ni.trustedTypes, Yi = qt ? qt.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, jn = "$lit$", Ae = `lit$${Math.random().toFixed(9).slice(2)}$`, Ln = "?" + Ae, Gs = `<${Ln}>`, qe = document, ht = () => qe.createComment(""), pt = (i) => i === null || typeof i != "object" && typeof i != "function", Ri = Array.isArray, Zs = (i) => Ri(i) || typeof i?.[Symbol.iterator] == "function", Xt = `[ 	
\f\r]`, it = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Xi = /-->/g, Qi = />/g, ze = RegExp(`>|${Xt}(?:([^\\s"'>=/]+)(${Xt}*=${Xt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), en = /'/g, tn = /"/g, Fn = /^(?:script|style|textarea|title)$/i, Hn = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), m = Hn(1), Qt = Hn(2), ie = /* @__PURE__ */ Symbol.for("lit-noChange"), f = /* @__PURE__ */ Symbol.for("lit-nothing"), nn = /* @__PURE__ */ new WeakMap(), Oe = qe.createTreeWalker(qe, 129);
function Un(i, e) {
  if (!Ri(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Yi !== void 0 ? Yi.createHTML(e) : e;
}
const Js = (i, e) => {
  const t = i.length - 1, n = [];
  let s, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = it;
  for (let r = 0; r < t; r++) {
    const l = i[r];
    let u, c, d = -1, h = 0;
    for (; h < l.length && (a.lastIndex = h, c = a.exec(l), c !== null); ) h = a.lastIndex, a === it ? c[1] === "!--" ? a = Xi : c[1] !== void 0 ? a = Qi : c[2] !== void 0 ? (Fn.test(c[2]) && (s = RegExp("</" + c[2], "g")), a = ze) : c[3] !== void 0 && (a = ze) : a === ze ? c[0] === ">" ? (a = s ?? it, d = -1) : c[1] === void 0 ? d = -2 : (d = a.lastIndex - c[2].length, u = c[1], a = c[3] === void 0 ? ze : c[3] === '"' ? tn : en) : a === tn || a === en ? a = ze : a === Xi || a === Qi ? a = it : (a = ze, s = void 0);
    const p = a === ze && i[r + 1].startsWith("/>") ? " " : "";
    o += a === it ? l + Gs : d >= 0 ? (n.push(u), l.slice(0, d) + jn + l.slice(d) + Ae + p) : l + Ae + (d === -2 ? r : p);
  }
  return [Un(i, o + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class mt {
  constructor({ strings: e, _$litType$: t }, n) {
    let s;
    this.parts = [];
    let o = 0, a = 0;
    const r = e.length - 1, l = this.parts, [u, c] = Js(e, t);
    if (this.el = mt.createElement(u, n), Oe.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (s = Oe.nextNode()) !== null && l.length < r; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const d of s.getAttributeNames()) if (d.endsWith(jn)) {
          const h = c[a++], p = s.getAttribute(d).split(Ae), g = /([.?@])?(.*)/.exec(h);
          l.push({ type: 1, index: o, name: g[2], strings: p, ctor: g[1] === "." ? Ys : g[1] === "?" ? Xs : g[1] === "@" ? Qs : Gt }), s.removeAttribute(d);
        } else d.startsWith(Ae) && (l.push({ type: 6, index: o }), s.removeAttribute(d));
        if (Fn.test(s.tagName)) {
          const d = s.textContent.split(Ae), h = d.length - 1;
          if (h > 0) {
            s.textContent = qt ? qt.emptyScript : "";
            for (let p = 0; p < h; p++) s.append(d[p], ht()), Oe.nextNode(), l.push({ type: 2, index: ++o });
            s.append(d[h], ht());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Ln) l.push({ type: 2, index: o });
      else {
        let d = -1;
        for (; (d = s.data.indexOf(Ae, d + 1)) !== -1; ) l.push({ type: 7, index: o }), d += Ae.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const n = qe.createElement("template");
    return n.innerHTML = e, n;
  }
}
function Ye(i, e, t = i, n) {
  if (e === ie) return e;
  let s = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const o = pt(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(i), s._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = s : t._$Cl = s), s !== void 0 && (e = Ye(i, s._$AS(i, e.values), s, n)), e;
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
    const { el: { content: t }, parts: n } = this._$AD, s = (e?.creationScope ?? qe).importNode(t, !0);
    Oe.currentNode = s;
    let o = Oe.nextNode(), a = 0, r = 0, l = n[0];
    for (; l !== void 0; ) {
      if (a === l.index) {
        let u;
        l.type === 2 ? u = new Xe(o, o.nextSibling, this, e) : l.type === 1 ? u = new l.ctor(o, l.name, l.strings, this, e) : l.type === 6 && (u = new eo(o, this, e)), this._$AV.push(u), l = n[++r];
      }
      a !== l?.index && (o = Oe.nextNode(), a++);
    }
    return Oe.currentNode = qe, s;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class Xe {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, n, s) {
    this.type = 2, this._$AH = f, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    e = Ye(this, e, t), pt(e) ? e === f || e == null || e === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : e !== this._$AH && e !== ie && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Zs(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== f && pt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(qe.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = mt.createElement(Un(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const o = new Ks(s, this), a = o.u(this.options);
      o.p(t), this.T(a), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = nn.get(e.strings);
    return t === void 0 && nn.set(e.strings, t = new mt(e)), t;
  }
  k(e) {
    Ri(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, s = 0;
    for (const o of e) s === t.length ? t.push(n = new Xe(this.O(ht()), this.O(ht()), this, this.options)) : n = t[s], n._$AI(o), s++;
    s < t.length && (this._$AR(n && n._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = Ki(e).nextSibling;
      Ki(e).remove(), e = n;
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
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = o, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = f;
  }
  _$AI(e, t = this, n, s) {
    const o = this.strings;
    let a = !1;
    if (o === void 0) e = Ye(this, e, t, 0), a = !pt(e) || e !== this._$AH && e !== ie, a && (this._$AH = e);
    else {
      const r = e;
      let l, u;
      for (e = o[0], l = 0; l < o.length - 1; l++) u = Ye(this, r[n + l], t, l), u === ie && (u = this._$AH[l]), a ||= !pt(u) || u !== this._$AH[l], u === f ? e = f : e !== f && (e += (u ?? "") + o[l + 1]), this._$AH[l] = u;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ys extends Gt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === f ? void 0 : e;
  }
}
class Xs extends Gt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== f);
  }
}
class Qs extends Gt {
  constructor(e, t, n, s, o) {
    super(e, t, n, s, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = Ye(this, e, t, 0) ?? f) === ie) return;
    const n = this._$AH, s = e === f && n !== f || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, o = e !== f && (n === f || s);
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
    Ye(this, e);
  }
}
const to = { I: Xe }, io = Ni.litHtmlPolyfillSupport;
io?.(mt, Xe), (Ni.litHtmlVersions ??= []).push("3.3.3");
const no = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const o = t?.renderBefore ?? null;
    n._$litPart$ = s = new Xe(e.insertBefore(ht(), o), o, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
const Pi = globalThis;
let Me = class extends He {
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
Me._$litElement$ = !0, Me.finalized = !0, Pi.litElementHydrateSupport?.({ LitElement: Me });
const so = Pi.litElementPolyfillSupport;
so?.({ LitElement: Me });
(Pi.litElementVersions ??= []).push("4.2.2");
function Wn(i, e) {
  return m`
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
`, Di = ve`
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
const _t = 6e4, oo = {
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
function yt(i, e) {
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
function co(i, e, t) {
  const n = Nt(_e(i?.states, e));
  return n > t ? n : void 0;
}
function lo(i, e, t, n) {
  const s = _e(i?.states, e), o = e.format === "auto" ? yt(i, e) : e.format;
  if (!o) return {};
  if (o !== "timestamp") {
    const l = ro(s, o);
    if (l === void 0) return {};
    const u = T(i?.states, e.entity), c = JSON.stringify([e.entity, e.attribute, o]), d = n?.duration?.key === c ? n.duration : void 0, h = Nt(e.attribute ? u?.last_updated : u?.last_changed), p = d?.minutes === l;
    let g = h;
    p && (e.attribute || !Number.isFinite(h)) && Number.isFinite(d.measuredAt) && (g = d.measuredAt), !Number.isFinite(g) && d && !p && (g = t), n && (n.duration = { key: c, minutes: l, measuredAt: g });
    const y = g + l * _t;
    return {
      minutes: Math.ceil(l),
      end: g <= t && y > t && Number.isFinite(new Date(y).getTime()) ? y : void 0
    };
  }
  const a = Nt(s);
  if (!Number.isFinite(a)) return { isTimestamp: !0 };
  const r = Math.max(0, a - t);
  return {
    isTimestamp: !0,
    minutes: Math.ceil(r / _t),
    end: r ? a : void 0,
    refreshIn: r ? r % _t || _t : void 0
  };
}
function uo(i, e) {
  const t = e?.locale?.language || "fr", n = e?.locale?.time_zone === "local" ? void 0 : e?.config?.time_zone, s = e?.locale?.time_format, o = s === "12" || s !== "24" && new Intl.DateTimeFormat(s === "system" ? void 0 : t, { hour: "numeric" }).resolvedOptions().hour12, a = new Intl.DateTimeFormat(t, {
    hour: o ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: o ? "h12" : "h23",
    timeZone: n
  }), r = new Intl.DateTimeFormat(t, { dateStyle: "full", timeZone: n }), l = a.format(i);
  return { time: t.split("-")[0].toLowerCase() === "fr" ? l.replace(/^0?(\d{1,2})\s*[:h]\s*(\d{2})/, "$1h$2") : l, date: r.format(i) };
}
const ho = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, po = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, mo = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, fo = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, ei = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, xt = /\b(?:phase|progress|progression|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, ti = /\b(?:cycle|programme?|program|laundry job)\b/, ii = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, go = /\b(?:estimated end|expected end|estimated finish|estimated completion|finish time|finish at|finishes at|end time|end at|completion time|expected completion|fin estimee|fin prevue|heure de fin|fin de cycle|fin du cycle)\b/, sn = /\b(?:last|previous|derniere|dernier|debut|start)\b/, ni = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, bo = /\b(?:door|porte|contact)\b/, si = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, yo = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, vo = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function dt(i) {
  return typeof i == "string" ? i.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function kt(i, e) {
  return e.some((t) => {
    const n = dt(t);
    return ho.test(n) || !fo.test(n) && (i === "washer" ? po : mo).test(n);
  });
}
function Vn(i, e) {
  const t = T(i?.entities, e), s = T(i?.states, e)?.attributes ?? {}, o = e.split(".", 1)[0], a = [e.slice(o.length + 1), t?.name, t?.translation_key, s.friendly_name];
  return { entry: t, attributes: s, domain: o, name: a };
}
function bi(i, e) {
  const { entry: t, attributes: n, domain: s, name: o } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(s)) return !1;
  const a = o.map(dt).join(" "), r = Object.keys(n).map(dt), l = n.device_class ?? t?.device_class;
  if (i === "door")
    return s === "binary_sensor" && (l === "door" || l === "opening" || l === "window");
  const u = Array.isArray(n.options) && n.options.some((c) => yo.test(dt(c)));
  return i === "estimated_end" ? s === "sensor" && go.test(a) && !sn.test(a) && !si.test(a) : i === "remaining" ? r.some((c) => ii.test(c)) ? !0 : si.test(a) ? !1 : ii.test(a) || s === "timer" && ti.test(a) || (l === "duration" || l === "timestamp" || vo.test(String(n.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(a) && !sn.test(a) : i === "unload" ? r.some((c) => ni.test(c)) || ni.test(a) : si.test(a) || ii.test(a) || ni.test(a) ? !1 : i === "phase" ? u || xt.test(a) || r.some((c) => xt.test(c)) || ti.test(a) && ei.test(a) && s === "sensor" : u || ei.test(a) || xt.test(a) || ti.test(a) || r.some((c) => xt.test(c) || ei.test(c));
}
function Gn(i, e, t) {
  const n = [.../* @__PURE__ */ new Set([...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])].map((c) => ({ id: c, ...Vn(i, c) })), s = new Set(n.filter(({ entry: c, name: d }) => c?.device_id && kt(e, d)).map(({ entry: c }) => c.device_id)), o = Object.entries(i?.devices ?? {}).flatMap(([c, d]) => !d || d.entry_type === "service" ? [] : !s.has(c) && !kt(e, [d.name_by_user, d.name, d.model, d.model_id]) ? [] : [c]), a = new Set(o), r = ({ entry: c, name: d }) => t ? c?.device_id === t : c?.device_id ? a.has(c.device_id) : kt(e, d), l = n.filter(r), u = () => {
    const c = T(i?.devices, t)?.area_id;
    return n.filter((d) => {
      if (!bi("door", d)) return !1;
      if (r(d)) return !0;
      const h = T(i?.devices, d.entry?.device_id), p = d.entry?.area_id || h?.area_id;
      return p ? p === c : [...d.name, h?.name_by_user, h?.name].some((g) => bo.test(dt(g)) && kt(e, [g]));
    }).map(({ id: d }) => d);
  };
  return {
    devices: o,
    entities: (c) => c === "door" ? u() : l.filter((d) => bi(c, d) && (c !== "estimated_end" || yt(i, { entity: d.id }) === "timestamp")).map(({ id: d }) => d)
  };
}
function $o(i, e) {
  const t = new Set([e.status, e.phase, e.remaining].flatMap((o) => {
    const a = T(i?.entities, o?.entity)?.device_id;
    return a ? [a] : [];
  })), n = e.device ?? (t.size === 1 ? t.values().next().value : void 0);
  if (!n) return;
  const s = Object.entries(i?.entities ?? {}).flatMap(([o, a]) => a?.device_id === n && bi("estimated_end", Vn(i, o)) && yt(i, { entity: o }) === "timestamp" ? [{ entity: o }] : []);
  return s.length === 1 ? s[0] : void 0;
}
function Rt(i, e) {
  const t = we(e);
  return t ? i.states.get(t) : void 0;
}
function Ue(i, e) {
  const t = T(i, e?.entity);
  return Date.parse((e?.attribute ? t?.last_updated : t?.last_changed) ?? "");
}
function Zn(i, e) {
  return we(_e(i, e))?.normalize("NFD").replace(/\p{M}/gu, "");
}
function wo(i, e, t) {
  const n = Rt(i, _e(e, i.status)), s = Rt(i, _e(e, i.phase)), o = Ue(e, i.status), a = [
    n === "finished" || n === "unload" ? i.status : void 0,
    s === "finished" && (n !== "running" || Ue(e, i.phase) >= o) ? i.phase : void 0
  ].flatMap((l) => l && !l.attribute ? [Ue(e, l)] : []);
  if (i.unloadMode === "signal" && i.unload && !i.unload.attribute && Zn(e, i.unload) === "termine") {
    const l = Ue(e, i.unload);
    if (Number.isFinite(l) && l <= t) return l;
  }
  const r = a.filter((l) => Number.isFinite(l) && l <= t);
  return r.length ? Math.min(...r) : void 0;
}
function Jn(i, e) {
  if (i === void 0 || !Number.isFinite(i) || i > e) return { state: "unload" };
  const t = e - i;
  return { state: "unload", completedAt: i, elapsed: Math.floor(t / 6e4), refreshIn: 6e4 - t % 6e4 };
}
function _o(i, e) {
  const t = Rt(i, _e(e, i.status));
  if (!t) return "unavailable";
  const n = Rt(i, _e(e, i.phase)), s = t === "running" && n === "finished" && Ue(e, i.phase) >= Ue(e, i.status);
  if (t === "running" && !s)
    return Re.find((a) => a === n) ?? "running";
  const o = s || t === "ready" && n === "finished" ? "finished" : t;
  if (o !== "ready" && o !== "unload" && o !== "finished") return o;
  if (i.unloadMode === "signal" && i.unload) {
    const a = Zn(e, i.unload);
    return a === "on" || a === "termine" ? "unload" : a === "off" || a === "vide" ? "ready" : a === "en cours" ? o === "finished" ? "finished" : "running" : o === "finished" ? "finished" : "unavailable";
  }
  return o;
}
function xo(i, e, t = Date.now(), n) {
  const s = e?.connected === !1 ? "unavailable" : _o(i, e?.states);
  if (s === "unload" || s === "finished" && i.unloadMode === "door") {
    const c = wo(i, e?.states, t);
    if (s === "unload") return Jn(c, t);
    if (c !== void 0) return { state: s, completedAt: c };
  }
  if (s !== "running" && !Re.some((c) => c === s)) return { state: s };
  const o = i.remaining ? lo(e, i.remaining, t, n) : {}, a = i.estimatedEnd ?? (o.isTimestamp ? void 0 : $o(e, i)), r = co(e, a, t) ?? o.end, l = o.isTimestamp && o.minutes === 0 ? void 0 : o.minutes, u = Math.min(o.refreshIn ?? 1 / 0, r === void 0 ? 1 / 0 : r - t);
  return {
    state: s,
    ...l !== void 0 ? { minutes: l } : {},
    ...r !== void 0 ? { end: r } : {},
    ...Number.isFinite(u) ? { refreshIn: u } : {}
  };
}
function on(i) {
  return i < 60 ? `${i} min` : `${Math.floor(i / 60)}h${String(i % 60).padStart(2, "0")}`;
}
const ko = ve`
  :host {
    --noctis-intrinsic-height: 184px;
    --noctis-laundry-wash: #93c9ff;
    --noctis-laundry-rinse: #83deeb;
    --noctis-laundry-spin: #d5bdff;
    --noctis-laundry-dry: #ffc079;
    --noctis-laundry-ready: #bbc4d0;
    --noctis-laundry-unload: #ff9aa6;
    font: 14px/1.35 Roboto, system-ui, sans-serif;
  }

  :host([noctis-light-theme]) {
    --noctis-laundry-wash: #1d548c;
    --noctis-laundry-rinse: #00636d;
    --noctis-laundry-spin: #5b3e93;
    --noctis-laundry-dry: #874308;
    --noctis-laundry-ready: #515e6b;
    --noctis-laundry-unload: #9d394d;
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
  .window[data-state="wash"] .drum { animation: laundry-wash 1.7s ease-in-out infinite alternate; }
  .window[data-state="rinse"] .drum { animation: laundry-rinse 1.2s ease-in-out infinite alternate; filter: brightness(1.13) saturate(.62); }
  .window[data-state="rinse"]::after { background: linear-gradient(168deg, #d6f1fc50, transparent 45%, #68b7d44f 90%); }
  .window[data-state="spin"] .drum { animation: laundry-spin 1.7s linear infinite; }
  .window[data-state="dry"] .drum,
  .window:where(.dryer)[data-state="running"] .drum { animation: laundry-dry 5s linear infinite; }
  .window:where(.washer)[data-state="running"] .drum { animation: laundry-rock 2.4s ease-in-out infinite alternate; }
  .window:is([data-state="unload"], [data-state="finished"]) .drum { transform: rotate(12deg); filter: brightness(.84) saturate(.52); }
  .window[data-state="paused"] .drum { filter: brightness(.85); }

  @keyframes laundry-wash { from { transform: rotate(-37deg); } to { transform: rotate(43deg); } }
  @keyframes laundry-rinse { from { transform: rotate(-14deg); } to { transform: rotate(14deg); } }
  @keyframes laundry-rock { from { transform: rotate(-12deg); } to { transform: rotate(12deg); } }
  @keyframes laundry-spin { from { transform: scale(1.14) rotate(0); } to { transform: scale(1.14) rotate(360deg); } }
  @keyframes laundry-dry { from { transform: rotate(0); } to { transform: rotate(360deg); } }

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
    --time-height: 20px;
    --below-height: calc(2 * var(--time-height) - 3px);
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
    font-size: 16px;
    font-weight: 650;
    line-height: 18.75px;
    text-align: center;
    overflow-wrap: anywhere;
  }
  .band:has(.backdrop) .machine-name {
    color: #f7fbff;
    text-shadow: 0 0 2px #0b111c, 0 1px 2px #0b111c9c;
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
    display: grid;
    grid-template: repeat(2, var(--time-height)) / minmax(0, 1fr);
    width: min(100%, 180px);
    margin: 0;
    text-align: center;
    font-size: 13px;
    line-height: var(--time-height);
    font-variant-numeric: tabular-nums;
    color: var(--noctis-muted);
    white-space: nowrap;
  }
  .timing > * {
    grid-area: 1 / 1;
    border-radius: 6px;
    background: var(--noctis-surface);
  }
  .timing .duration-slot { grid-row: 2; }
  .timing:has(.duration-slot) .end-slot { border-end-start-radius: 0; border-end-end-radius: 0; }
  .timing:has(.end-slot) .duration-slot { border-start-start-radius: 0; border-start-end-radius: 0; }
  .remaining {
    font-size: 17px;
    font-weight: 700;
    color: var(--noctis-text);
  }
  .time-value {
    font-weight: 600;
    color: var(--noctis-text);
  }
  .band :is([data-state="wash"], .washer[data-state="running"]) .phase { color: var(--noctis-laundry-wash); }
  .band [data-state="rinse"] .phase { color: var(--noctis-laundry-rinse); }
  .band [data-state="spin"] .phase { color: var(--noctis-laundry-spin); }
  .band :is([data-state="dry"], .dryer[data-state="running"]) .phase { color: var(--noctis-laundry-dry); }
  .band [data-state="ready"] .phase { color: var(--noctis-laundry-ready); }
  .band [data-state="unload"] .phase {
    color: var(--noctis-laundry-unload);
    font-weight: 700;
    white-space: nowrap;
  }
  .band section[data-state="unload"] { touch-action: manipulation; }
  .phase[role="button"] { cursor: pointer; }
  .band :is([data-state="unavailable"], [data-state="paused"]) .phase { color: var(--noctis-muted); }

  .band[data-lateral] section {
    --phase-height: 22px;
    --time-height: 22px;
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
  .band[data-lateral] .details:has(.end-slot, .elapsed)::before {
    height: calc(var(--phase-height) + var(--time-height));
  }
  .band[data-lateral] .details:has(.end-slot):has(.duration-slot)::before { height: 100%; }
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
    width: 100%;
  }
  .band[data-lateral] .timing > :is(.end-slot, .elapsed),
  .band[data-lateral] .timing:has(.end-slot) .duration-slot { background: none; }
  @container (width <= 470px) {
    .band section { --time-height: 18px; padding: 5px; }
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
  }

  .band[data-static] .window .drum { animation: none; }
  @media (prefers-reduced-motion: reduce) {
    .band .window .drum { animation: none; }
  }
`, Ao = 2880 * 60, at = 1e-6;
function So(i) {
  return ["status", "phase", "door"].flatMap((e) => {
    const t = i[e];
    return t ? [{ signal: e, source: t }] : [];
  });
}
function Mo(i) {
  if (typeof i != "string") return;
  const e = Date.parse(i);
  if (!Number.isFinite(e)) return;
  const t = i.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1];
  return t ? Math.floor(e / 1e3) + +`0.${t}` : e / 1e3;
}
function Co(i, e, t, n, s) {
  if (!Array.isArray(i) || i.length === 0 || i.length > 2e4) return;
  const o = [];
  for (const a of i) {
    if (!N(a) || typeof a.s != "string" || typeof a.lu != "number" || !Number.isFinite(a.lu) || a.lu < n - at || a.lu > s + at) return;
    const r = N(a.a) ? a.a : void 0;
    if (t.attribute && !r && we(a.s)) return;
    const l = !t.attribute && typeof a.lc == "number" ? a.lc : a.lu;
    if (!Number.isFinite(l) || l > a.lu + at) return;
    const u = we(t.attribute && we(a.s) ? T(r, t.attribute) : a.s);
    o.push({
      signal: e,
      state: u,
      at: Math.max(l, n),
      recorded: !0,
      boundary: l <= n + at,
      updatedAt: a.lu
    });
  }
  return o;
}
function zo(i, e, t, n) {
  const s = N(i) ? i : void 0, o = e.map(({ signal: a, source: r }) => Co(T(s, r.entity), a, r, t, n));
  return {
    events: o.flatMap((a) => a ?? []),
    complete: o.every((a, r) => !!a || e[r].signal === "phase")
  };
}
function yi(i) {
  return i === "running" || Re.some((e) => e === i);
}
function oi(i) {
  return yi(i) || i === "paused";
}
function Eo(i) {
  const e = (t) => (t.boundary ? 0 : 2) + Number(t.recorded);
  return [...i].sort((t, n) => t.at - n.at || e(n) - e(t));
}
function To(i, e, t) {
  const n = Eo(e), s = {}, o = (d) => d?.state ? i.states.get(d.state) : void 0;
  let a, r, l = -1 / 0, u = !1, c = 0;
  for (; c < n.length; ) {
    const d = n[c].at, h = { ...s }, p = {};
    for (; c < n.length && n[c].at === d; c++) {
      const S = n[c], M = p[S.signal];
      M ? M.recorded === S.recorded && M.boundary === S.boundary && M.state !== S.state && (p[S.signal] = { ...M, state: void 0 }) : p[S.signal] = S;
    }
    Object.assign(s, p);
    const g = o(s.status), y = o(s.phase), $ = o(h.status) !== g, x = o(h.phase) !== y;
    ($ && oi(g) && !oi(o(h.status)) || a && yi(g) && x && yi(y)) && (a = void 0), (p.status && !p.status.state || p.phase && h.phase?.state && !p.phase.state) && (l = d, u = !1), u ||= [p.status, p.phase].some((S) => S?.recorded && oi(o(S)));
    const _ = p.status && $ && (g === "finished" || g === "unload") ? p.status : p.phase && x && y === "finished" ? p.phase : void 0, b = !!(_?.recorded && !_.boundary && g && u);
    _ && (!a || !a.recorded && b) && (a = { at: d, recorded: b, opened: !1 }, b && (u = !1));
    const A = p.door, v = r && (r.updatedAt ?? r.at), w = A?.recorded && r?.state === "off" && v !== void 0 && v >= l && v <= d;
    a && t && a.recorded && g && A && !A.boundary && d > a.at && A.state === "on" && h.door?.state === "off" && w && (a.opened = !0), A?.recorded && (r = A);
  }
  return a;
}
const an = [0, 1500, 6e3, 3e4];
class Oo {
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
  pendingSince;
  openedAt;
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
    this.invalidate(), this.hass = void 0, this.history = void 0, this.end = void 0, this.recordedCycleMatches = !1, this.signature = void 0, this.live = [], this.last.clear(), this.untimedEnd = !1, this.pendingSince = void 0, this.openedAt = void 0;
  }
  update(e, t, n, s) {
    if (e !== this.config) {
      this.config = e;
      const d = e.unloadMode === "door" && e.door && e.status ? JSON.stringify([e.status, e.phase, e.door, [...e.states]]) : void 0;
      d !== this.key && (this.suspend(), this.key = d, this.sources = d ? So(e) : []);
    }
    if (e.unloadMode !== "door") return n;
    if (!this.key) return n === "ready" ? "unavailable" : n === "finished" ? "unload" : n;
    if (!t || t.connected === !1)
      return this.hass && this.suspend(), n;
    t.connection !== this.session && (this.suspend(), this.session = t.connection), this.hass = t, this.state = n, this.changed = s;
    const o = Date.now() / 1e3, a = n === "running" || n === "paused" || Re.some((d) => d === n);
    a && (this.pendingSince = void 0, this.openedAt = void 0);
    let r;
    const l = this.sources.map(({ signal: d, source: h }) => {
      const p = T(t.states, h.entity), g = Mo(h.attribute ? p?.last_updated : p?.last_changed);
      return {
        signal: d,
        state: we(_e(t.states, h)),
        stamp: g !== void 0 && g <= o + 5 ? g : void 0
      };
    }), u = JSON.stringify(l);
    if (u !== this.signature) {
      this.signature = u, this.invalidate();
      for (const { signal: h, state: p, stamp: g } of l) {
        const y = this.last.get(h), $ = g ?? o;
        if (y && y.state === p && (y.at === $ || g === void 0)) continue;
        h === "door" && p === "on" && g !== void 0 && y && y.state !== "on" && (!y.stamped || y.at < g) && (r = g);
        const x = { signal: h, state: p, at: $, recorded: !1, boundary: !1, stamped: g !== void 0 };
        this.live.push(x), this.last.set(h, x);
      }
      this.live = this.live.slice(-256);
      const d = l.some(({ signal: h, state: p, stamp: g }) => h !== "door" && g !== void 0 && !!p && ["finished", "unload"].includes(e.states.get(p) ?? ""));
      n === "unload" || n === "finished" ? this.untimedEnd ||= !d : n !== "ready" && n !== "unavailable" && (this.untimedEnd = !1), this.replay();
    }
    if (a) return n;
    const c = l.reduce((d, { signal: h, state: p, stamp: g }) => h !== "door" && g !== void 0 && p && ["finished", "unload"].includes(e.states.get(p) ?? "") ? Math.max(d, g) : d, this.end?.at ?? -1 / 0);
    return this.openedAt !== void 0 && c > this.openedAt && (this.openedAt = void 0, this.pendingSince = void 0), r !== void 0 && this.pendingSince !== void 0 && r > Math.max(this.pendingSince, c) && (this.openedAt = r), this.schedule(), this.openedAt !== void 0 ? "ready" : this.end?.opened && n !== "unavailable" ? (this.pendingSince = void 0, "ready") : this.end || this.untimedEnd || n === "finished" || n === "unload" ? (this.pendingSince ??= o, "unload") : (this.pendingSince = void 0, n === "ready" && !this.currentCycleMatches ? "unavailable" : n);
  }
  replay() {
    this.config && (this.end = To(this.config, [...this.history?.events ?? [], ...this.live], this.history?.complete ?? !1), this.recordedCycleMatches = this.matchesCurrentCycle(), this.end?.opened && !this.recordedCycleMatches && (this.end.opened = !1));
  }
  matchesCurrentCycle() {
    const e = /* @__PURE__ */ new Map();
    for (const t of this.history?.events ?? []) {
      const n = e.get(t.signal);
      (!n || (n.updatedAt ?? n.at) <= (t.updatedAt ?? t.at)) && e.set(t.signal, t);
    }
    return this.sources.every(({ signal: t }) => {
      if (t === "door") return !0;
      const n = this.last.get(t), s = e.get(t);
      return t === "phase" && (!n?.state || !s) ? !0 : !!n && !!s && s.state === n.state && (s.updatedAt ?? s.at) + at >= n.at;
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
    const t = this.generation, n = this.sources, s = Date.now(), o = s - Ao * 1e3;
    let a;
    try {
      const r = await Promise.race([
        e.callWS({
          type: "history/history_during_period",
          entity_ids: [...new Set(n.map(({ source: l }) => l.entity))],
          start_time: new Date(o).toISOString(),
          end_time: new Date(s).toISOString(),
          include_start_time_state: !0,
          significant_changes_only: !1,
          minimal_response: !1,
          no_attributes: n.every(({ source: l }) => !l.attribute)
        }),
        new Promise((l, u) => {
          a = window.setTimeout(() => u(new Error("Recorder timeout")), 8e3);
        })
      ]);
      if (t === this.generation) {
        const l = zo(r, n, o / 1e3, s / 1e3);
        (l.complete || !this.history?.complete) && (this.history = l), this.replay();
      }
    } catch {
    } finally {
      window.clearTimeout(a), this.busy = !1, t === this.generation && this.changed?.(), this.schedule();
    }
  }
}
function Io(i, e, t) {
  const n = new URL(i.hassUrl?.("") || window.location.origin, window.location.origin);
  return "noctis-laundry-unload:" + JSON.stringify([
    n.origin + n.pathname.replace(/\/+$/, ""),
    e,
    t.device,
    t.status,
    t.phase,
    t.unloadMode,
    t.unload,
    t.door,
    [...t.states]
  ]);
}
function qo(i, e, t) {
  if (e.unloadMode === "door" && t !== void 0) return `recorder:${t}`;
  const n = [e.status, e.phase, e.unloadMode === "signal" ? e.unload : void 0].map((s) => {
    const o = T(i.states, s?.entity);
    if (!o || o.state === "unknown" || o.state === "unavailable") return;
    const a = s?.attribute ? o.last_updated : o.last_changed;
    return a && Number.isFinite(Date.parse(a)) ? a : void 0;
  });
  return n.some(Boolean) ? JSON.stringify(n) : t === void 0 ? void 0 : String(t);
}
class No {
  key;
  cycle;
  confirmed = !1;
  confirmedAt;
  wasActive = !1;
  update(e, t, n, s, o) {
    const a = Io(e, t, n), r = s === "unload" ? qo(e, n, o) : void 0, l = s === "running" || s === "paused" || Re.some((c) => c === s), u = this.key === a && r !== void 0 && r !== this.cycle && !this.cycle?.startsWith("recorder:") && r.startsWith("recorder:") && o !== void 0 && this.confirmedAt !== void 0 && o <= this.confirmedAt;
    if ((this.key !== a || this.cycle !== r && !u || s !== "unload") && (this.confirmed = !1, this.confirmedAt = void 0), l && (!this.wasActive || this.key !== a))
      try {
        window.localStorage.removeItem(a);
      } catch {
      }
    if (this.key = a, this.cycle = r, this.wasActive = l, this.confirmed && u && this.confirm(), s !== "unload") return !1;
    if (this.confirmed) return !0;
    try {
      return r !== void 0 && window.localStorage.getItem(a) === r;
    } catch {
      return !1;
    }
  }
  confirm() {
    if (this.confirmed = !0, this.confirmedAt ??= Date.now(), this.key && this.cycle !== void 0)
      try {
        window.localStorage.setItem(this.key, this.cycle);
      } catch {
      }
  }
}
const Ro = {
  ...It,
  unavailable: "Indisponible"
}, ye = (i) => new URL(i, import.meta.url).href, Po = {
  night: ye("cozy-laundry-night.webp"),
  original: ye("cozy-laundry-original.webp"),
  slate: ye("cozy-laundry-nook.webp"),
  nocturne: ye("cozy-laundry-nocturne.webp")
}, Le = [
  { side: "washer", image: ye("cozy-laundry-wash.jpg"), plates: {
    dark: ye("cozy-laundry-washer-dark.webp"),
    light: ye("cozy-laundry-washer-light.webp")
  } },
  { side: "dryer", image: ye("cozy-laundry-dry.jpg"), plates: {
    dark: ye("cozy-laundry-dryer-dark.webp"),
    light: ye("cozy-laundry-dryer-light.webp")
  } }
];
class Do extends Me {
  static styles = [Di, Bn, ko];
  static properties = { preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(pi);
  }
  static getStubConfig() {
    return { type: `custom:${Ke}`, background: "night" };
  }
  config = ct({});
  homeAssistant;
  observations = Le.map(() => ({}));
  doors = Le.map(() => new Oo());
  confirmations = Le.map(() => new No());
  lastTap;
  readings = Le.map(() => ({ state: "unavailable" }));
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
    this.config = ct(e), this.updateReadings(), this.requestUpdate();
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
  inEditor() {
    if (this.preview) return !0;
    let e = this.parentNode;
    for (; e; ) {
      if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
      e = e instanceof ShadowRoot ? e.host : e.parentNode;
    }
    return !1;
  }
  confirmUnload(e, t) {
    !this.isConnected || this.inEditor() || !this.homeAssistant || this.readings[e].state !== "unload" || (t.preventDefault(), t.stopPropagation(), this.confirmations[e].confirm(), this.lastTap = void 0, this.updateReadings());
  }
  tapUnload(e, t) {
    if (t.pointerType !== "touch" || !t.isPrimary || this.inEditor() || this.readings[e].state !== "unload") return;
    const n = this.lastTap, { clientX: s, clientY: o, timeStamp: a } = t;
    this.lastTap = { index: e, time: a, x: s, y: o }, n?.index === e && a - n.time < 400 && Math.hypot(n.x - s, n.y - o) < 24 && this.confirmUnload(e, t);
  }
  updateReadings() {
    const e = Date.now(), t = Le.map(({ side: o }, a) => {
      const r = this.config[o], l = xo(r, this.homeAssistant, e, this.observations[a]), u = this.doors[a], c = this.isConnected ? u.update(r, this.homeAssistant, l.state, () => this.updateReadings()) : l.state, d = r.unloadMode === "door" ? u.completedAt : l.completedAt;
      return this.homeAssistant && !this.inEditor() && this.confirmations[a].update(this.homeAssistant, o, r, c, d) ? { state: "ready" } : r.unloadMode === "door" && c === "unload" ? Jn(d, e) : c === l.state ? l : { state: c };
    });
    t.some(({ state: o, minutes: a, end: r, completedAt: l, elapsed: u }, c) => {
      const d = this.readings[c];
      return o !== d.state || a !== d.minutes || r !== d.end || l !== d.completedAt || u !== d.elapsed;
    }) && (this.lastTap && t[this.lastTap.index].state !== "unload" && (this.lastTap = void 0), this.readings = t, this.requestUpdate()), this.clearRefresh();
    const s = Math.min(...t.map((o) => o.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(s) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), Math.min(s, 2147483647)));
  }
  render() {
    const e = this.config.infoPosition === "beside" || this.config.infoPosition === "auto" && this.isWide, { background: t } = this.config;
    return Wn("Buanderie", m`
      <div class="band" data-position=${this.config.infoPosition} data-finish=${this.config.finish}
        ?data-lateral=${e} ?data-pictures=${this.config.showAppliances} ?data-static=${!this.config.animate}>
        ${t !== "none" ? m`
          <div class="backdrop" data-background=${t} aria-hidden="true"><img src=${Po[t]} alt=""></div>
        ` : f}
        ${Le.map(({ side: n, image: s, plates: o }, a) => {
      const { state: r, minutes: l, end: u, elapsed: c } = this.readings[a], d = u === void 0 ? void 0 : uo(u, this.homeAssistant), h = En[n], p = r === "unload" && !this.inEditor();
      return m`
            <section class=${n} data-state=${r} aria-labelledby=${`${n}-name`}
              @dblclick=${(g) => this.confirmUnload(a, g)}
              @pointerup=${(g) => this.tapUnload(a, g)}>
              <h3 class="machine-name" id=${`${n}-name`}>${h}</h3>
              ${this.config.showAppliances ? m`
                <div class="picture-slot" aria-hidden="true">
                  <div class="picture">
                    <img class="plate" src=${o[this.config.finish]} alt="">
                    <div class="window ${n}" data-state=${r}>
                      <img class="drum" src=${s} alt="">
                    </div>
                  </div>
                </div>
              ` : f}
              <div class="details">
                <div class="info">
                  <p class="reading" title=${r === "ready" ? this.config.readyLabel : f}>
                    <span class="phase" aria-live="polite" role=${p ? "button" : f}
                      tabindex=${p ? "0" : f}
                      aria-label=${p ? `${h} à vider. Confirmer le vidage` : f}
                      @keydown=${(g) => {
        !g.repeat && (g.key === "Enter" || g.key === " ") && this.confirmUnload(a, g);
      }}>${r === "ready" ? this.config.readyLabel : Ro[r]}</span>
                  </p>
                </div>
                <p class="timing" ?data-visible=${d !== void 0 || l !== void 0 || c !== void 0}>
                  ${u === void 0 || !d ? f : m`
                    <time class="end-slot estimated-end" datetime=${new Date(u).toISOString()}
                      title=${`Fin prévue le ${d.date} à ${d.time}`}>à <span class="time-value">${d.time}</span></time>
                  `}
                  ${l === void 0 ? f : m`
                    <span class="duration-slot">dans <span class="remaining">${on(l)}</span></span>
                  `}
                  ${c === void 0 ? f : m`
                    <span class="elapsed">depuis <span class="time-value">${on(c)}</span></span>
                  `}
                </p>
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
  return Re.some((e) => i.includes(e));
}
function cn(i, e, t) {
  const n = {}, s = [];
  if (!t || !T(i?.devices, t)) return { preset: n, ambiguous: s };
  const o = Gn(i, e, t), a = (y) => rn(i, y).map(Rs), r = o.entities("status").filter((y) => {
    const $ = a(y);
    return $.includes("ready") && $.includes("running") && !ai($);
  }), l = o.entities("status").filter((y) => {
    const $ = a(y);
    return $.includes("ready") && ai($);
  }), u = r.length ? r : l, c = o.entities("phase").filter((y) => !u.includes(y) && ai(a(y))), d = o.entities("remaining").flatMap((y) => {
    const $ = yt(i, { entity: y });
    return $ ? [{ id: y, format: $ }] : [];
  }), h = d.filter(({ format: y }) => y !== "timestamp"), p = (h.length ? h : d).map(({ id: y }) => y), g = Object.entries(i?.entities ?? {}).flatMap(([y, $]) => {
    if ($?.device_id !== t) return [];
    const x = rn(i, y).map(we);
    return ["en cours", "terminé", "vidé"].every((_) => x.includes(_)) ? [y] : [];
  });
  for (const [y, $] of Object.entries({ status: u, phase: c, remaining: p, unload: g }))
    $.length > 1 && s.push(y), $.length === 1 && (n[y] = y === "remaining" ? { entity: $[0], format: "auto" } : $[0]);
  return { preset: n, ambiguous: s };
}
function jo(i, e, t) {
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
}, Lo = ["phase", "remaining", "estimated_end", "unload"], nt = (i) => ({
  select: { options: Object.entries(i).map(([e, t]) => ({ value: e, label: t })), mode: "dropdown" }
});
function st(i) {
  return typeof i == "string" ? i : N(i) && typeof i.entity == "string" ? i.entity : void 0;
}
class Fo extends Me {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${Ke}` };
  }
  setConfig(e) {
    ct(e), this.config = e;
  }
  machine(e) {
    const t = this.config[e];
    return N(t) ? t : {};
  }
  updateConfig(e) {
    try {
      ct(e);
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
    const { preset: n } = cn(this.hass, e, t);
    this.updateConfig({ ...this.config, [e]: jo(this.machine(e), t, n) });
  }
  updateSource(e, t, n, s) {
    const o = this.machine(e)[t], a = typeof s == "string" && s.trim() ? n === "attribute" ? s : s.trim() : void 0;
    if (n === "entity" && (!a || !N(o))) {
      const l = a && t === "remaining" && o === void 0 ? { entity: a, format: "auto" } : a;
      this.updateMachine(e, t, l);
      return;
    }
    const r = N(o) ? { ...o } : { entity: st(o) };
    a === void 0 ? delete r[n] : Object.assign(r, { [n]: a }), this.updateMachine(e, t, r);
  }
  selector(e, t, n, s, o) {
    return m`
      <ha-selector data-field=${e} .hass=${this.hass} .label=${t} .selector=${n}
        .value=${s} .required=${!1}
        @value-changed=${(a) => {
      a.stopPropagation(), o(a.detail.value);
    }}></ha-selector>
    `;
  }
  scopeToggle(e, t, n) {
    return m`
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
      const l = T(this.hass?.devices, r);
      return { value: r, label: l?.name_by_user || l?.name || l?.model || r };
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
    const o = n[t], a = st(o), r = t === "door" ? { filter: { domain: "binary_sensor" } } : {}, l = this.allEntities.has(e) ? r : { include_entities: a ? [.../* @__PURE__ */ new Set([...s, a])] : s };
    return this.selector(
      t,
      ri[t],
      { entity: l },
      a,
      (u) => this.updateSource(e, t, "entity", u)
    );
  }
  stateField(e, t, n) {
    const s = n[t], o = Array.isArray(s) ? s.join(`
`) : "";
    return m`
      <label class="mapping">
        <span>${It[t]}</span>
        <textarea rows="1" data-state=${t} .value=${o} @change=${(a) => {
      const r = a.currentTarget, l = r.value.split(`
`).map((d) => d.trim()).filter(Boolean), u = this.machine(e).states, c = { ...N(u) ? u : fi };
      l.length ? c[t] = l : delete c[t], this.updateMachine(e, "states", c) || (r.value = o);
    }}></textarea>
      </label>
    `;
  }
  machineFields(e, t) {
    const n = this.machine(e), s = typeof n.device == "string" ? n.device : void 0, o = Gn(this.hass, e, s), { preset: a, ambiguous: r } = cn(this.hass, e, s), l = (b) => b !== "unload" || Kn(n), u = r.filter((b) => !n[b] && l(b)), c = (b) => this.sourcePicker(e, b, n, o.entities(b)), d = n.remaining, h = st(d), p = N(d) ? d.format ?? "minutes" : "minutes", g = p === "auto" && h ? yt(this.hass, {
      entity: h,
      attribute: N(d) && typeof d.attribute == "string" ? d.attribute.trim() : void 0
    }) : p, y = st(n.phase), $ = T(this.hass?.states, y)?.attributes.friendly_name, x = N(n.states) ? n.states : fi, _ = ["status", ...Lo].filter((b) => (b !== "unload" || t === "signal") && st(n[b]));
    return m`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${En[e]}</summary>
        <div class="fields">
          ${s || Object.keys(this.hass?.devices ?? {}).length ? m`
            ${this.devicePicker(e, o.devices, s)}
            ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils")}
          ` : f}
          ${s && Pt.some((b) => a[b] && !n[b] && l(b)) ? m`
            <button type="button" class="complete" @click=${() => this.updateDevice(e, s)}>Compléter les sources</button>
          ` : f}
          ${c("status")}
          ${c("remaining")}
          ${y || h ? m`
            <div class="summary">
              ${y ? m`<p>Phase du cycle · ${typeof $ == "string" ? $ : y}</p>` : f}
              ${h ? m`<p>${g ? `Format du temps restant · ${mi[g]}` : "Choisir le format du temps restant dans Sources avancées."}</p>` : f}
            </div>
          ` : f}
          ${u.length ? m`<p>Plusieurs sources possibles pour ${u.map((b) => ri[b].toLowerCase()).join(", ")}.</p>` : f}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          <details>
            <summary>Sources avancées</summary>
            <div class="fields">
              ${c("phase")}
              ${this.selector(
      "unload_mode",
      "Mode de suivi du vidage",
      nt(Nn),
      t,
      (b) => this.updateMachine(e, "unload_mode", b ?? "none")
    )}
              ${t === "signal" ? c("unload") : f}
              ${t === "door" ? m`
                ${c("door")}
                <p>Le passage de porte fermée à ouverte après la fin du cycle sert de signal de vidage.</p>
              ` : f}
              ${c("estimated_end")}
              ${h ? this.selector(
      "format",
      "Format du temps restant",
      nt(mi),
      p,
      (b) => this.updateSource(e, "remaining", "format", b)
    ) : f}
              ${_.map((b) => {
      const A = n[b];
      return m`
                  <label class="attribute">
                    <span>Attribut · ${ri[b]}</span>
                    <input type="text" data-field=${`attribute-${b}`}
                      .value=${N(A) ? A.attribute ?? "" : ""}
                      @input=${(v) => this.updateSource(e, b, "attribute", v.currentTarget.value)}>
                  </label>
                `;
    })}
            </div>
          </details>
          <details class="states">
            <summary>Correspondances des états</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${Oi.map((b) => this.stateField(e, b, x))}
            </div>
          </details>
        </div>
      </details>
    `;
  }
  render() {
    const { washer: e, dryer: t, background: n } = ct(this.config);
    return m`
      <div class="editor">
        ${this.error ? m`<p class="error" role="alert">${this.error}</p>` : f}
        ${this.machineFields("washer", e.unloadMode)}
        ${this.machineFields("dryer", t.unloadMode)}
        <details class="appearance">
          <summary>Apparence</summary>
          <div class="fields">
            ${this.selector("background", "Fond", nt(On), n, (s) => {
      const o = { ...this.config, background: s ?? "none" };
      delete o.show_background, this.updateConfig(o);
    })}
            ${this.selector(
      "info_position",
      "Position des informations",
      nt(In),
      this.config.info_position ?? "auto",
      (s) => this.updateConfig({ ...this.config, info_position: s ?? "auto" })
    )}
            ${this.selector(
      "finish",
      "Finition des machines",
      nt(qn),
      this.config.finish ?? "dark",
      (s) => this.updateConfig({ ...this.config, finish: s ?? "dark" })
    )}
            ${this.selector(
      "ready_label",
      "Libellé au repos",
      { text: { placeholder: It.ready } },
      typeof this.config.ready_label == "string" ? this.config.ready_label : void 0,
      (s) => {
        const o = { ...this.config };
        typeof s == "string" && s.trim() ? o.ready_label = s : delete o.ready_label, this.updateConfig(o);
      }
    )}
            ${Object.entries(Tn).map(([s, o]) => m`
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
function Ho(i, e, t, n, s) {
  const o = Number(t), a = Xn(i, e, n);
  if (!(!t.trim() || !Number.isFinite(o) || !a))
    return Yn(e, s)[o < a[0] - 1e-9 ? 0 : o > a[1] + 1e-9 ? 2 : 1];
}
function Uo(i, e, t, n) {
  const s = Xn(i, e, t.unit);
  if (!s) return;
  const [o, a] = s.map((c, d) => c < t.lo - 1e-9 || !d && c <= t.lo + 1e-9 ? 1 : c > t.hi + 1e-9 || d && c >= t.hi - 1e-9 ? 0 : 0.5 - (c - t.middle) / t.range * 0.68), [r, l, u] = Yn(e, n);
  return [{ offset: a, color: u }, { offset: a, color: l }, { offset: o, color: l }, { offset: o, color: r }];
}
const Qn = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, es = { temperature: "#ffb54d", humidity: "#54baff" }, ts = { card: "Toute la carte", indicators: "Derrière les informations" }, is = { overlay: "Superposées", split: "Haut et bas" };
function Wo(i) {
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
function Bo(i, e, t, n, s) {
  const o = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (c, d, h) => `${(Number(d) * e / 1e3).toFixed(2)} ${(Number(h) * t / 100).toFixed(2)}`), [a, r] = o.slice(o.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: o, x: a, y: r };
  const l = s.createElementNS("http://www.w3.org/2000/svg", "path"), u = [];
  for (const c of o.match(/M[^M]+/g) ?? []) {
    l.setAttribute("d", c);
    const d = l.getTotalLength(), h = Math.min(120, Math.floor(d / 8));
    if (!h) {
      u.push(c);
      continue;
    }
    for (let p = 0; p < h; p++) {
      const g = l.getPointAtLength((p + 0.5) * d / h);
      u.push(ss(g.x, g.y, 1.35));
    }
  }
  return { trace: u.join(""), x: a, y: r };
}
function Vo(i, e, t, n, s, o) {
  const a = n * 36e5, r = t - a, l = [];
  let u = [], c = -1 / 0;
  for (const $ of i) {
    if (!N($) || typeof $.lu != "number" || !Number.isFinite($.lu)) return "";
    const x = $.lu * 1e3;
    if (x <= c || x > t + 1) return "";
    c = x;
    const _ = typeof $.s == "string" && $.s.trim() ? Number($.s) : NaN;
    if (!Number.isFinite(_) || !N($.a) || $.a.unit_of_measurement !== e) {
      u = [];
      continue;
    }
    u.length || l.push(u), x <= r && (u.length = 0), u.push([Math.max(r, x), _]);
  }
  u.length && u.at(-1)[1] === s && c < t && u.push([t, s]);
  const d = l.filter(($) => $.length > 1).slice(-48);
  if (!d.length) return "";
  let h = 1 / 0, p = -1 / 0;
  for (const $ of d) for (const [, x] of $)
    h = Math.min(h, x), p = Math.max(p, x);
  const g = Math.max(p - h, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  o?.({ middle: (h + p) / 2, range: g, unit: e, lo: h, hi: p });
  const y = Math.floor(144 / d.length);
  return d.map(($) => {
    const x = Math.min($.length, y), _ = Array.from({ length: x }, (v, w) => {
      const [S, M] = $[Math.round(w * ($.length - 1) / (x - 1))], k = Math.round((S - r) / a * 1e4) / 10, C = Math.round(500 - (M - (h + p) / 2) / g * 680) / 10;
      return { x: k, y: C };
    }), b = (v) => {
      const w = _[v], S = _[v + 1];
      return w && S && w.x < S.x ? (S.y - w.y) / (S.x - w.x) : 0;
    }, A = (v) => {
      const w = b(v - 1), S = b(v);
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
const os = "important", Go = " !" + os, te = Zt(class extends Jt {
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
        const o = typeof s == "string" && s.endsWith(Go);
        n.includes("-") || o ? t.setProperty(n, o ? s.slice(0, -11) : s, o ? os : "") : t[n] = s;
      }
    }
    return ie;
  }
});
const { I: Zo } = to, ln = (i) => i, Jo = (i) => i.strings === void 0, dn = () => document.createComment(""), ot = (i, e, t) => {
  const n = i._$AA.parentNode, s = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const o = n.insertBefore(dn(), s), a = n.insertBefore(dn(), s);
    t = new Zo(o, a, i, i.options);
  } else {
    const o = t._$AB.nextSibling, a = t._$AM, r = a !== i;
    if (r) {
      let l;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (l = i._$AU) !== a._$AU && t._$AP(l);
    }
    if (o !== s || r) {
      let l = t._$AA;
      for (; l !== o; ) {
        const u = ln(l).nextSibling;
        ln(n).insertBefore(l, s), l = u;
      }
    }
  }
  return t;
}, Ee = (i, e, t = i) => (i._$AI(e, t), i), Ko = {}, ji = (i, e = Ko) => i._$AH = e, Yo = (i) => i._$AH, ci = (i) => {
  i._$AR(), i._$AA.remove();
};
const ft = Zt(class extends Jt {
  constructor() {
    super(...arguments), this.key = f;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (ji(i), this.key = e), t;
  }
}), We = {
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
function vi(i, e) {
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
function Xo(i, e = []) {
  return We[i].flatMap((t, n) => e[n] ? [{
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
function Qo(i) {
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
function ea(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((a) => Math.round(a * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const s = i.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [a, r] = s, l = 1 - a - r, u = [3.2406 * a - 1.5372 * r - 0.4986 * l, -0.9689 * a + 1.8758 * r + 0.0415 * l, 0.0557 * a - 0.204 * r + 1.057 * l], c = Math.max(...u);
    if (c > 0) return `rgb(${u.map((d) => Math.round(255 * Math.max(0, d / c) ** (1 / 2.2))).join(",")})`;
  }
  const o = i.color_temp_kelvin;
  if (typeof o == "number" && Number.isFinite(o) && o > 0) {
    const a = Math.max(0, Math.min(1, (o - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + a * 119)},${Math.round(52 + a * 203)})`;
  }
  return e;
}
function At(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const s = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const o = e.attributes, a = Array.isArray(o.supported_color_modes) ? o.supported_color_modes : [o.color_mode], r = a.some((d) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d)), l = o.brightness, u = r && typeof l == "number" && Number.isFinite(l) ? Math.max(0, Math.min(255, l)) / 255 : 1, c = a.some((d) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d));
  return { power: s * u, color: i.dynamic && c ? ea(o, t) : t };
}
function ta(i, e) {
  const t = new Set(i.map((l) => l.entity)), n = e?.connected === !1 ? void 0 : e?.states, s = (l) => {
    const u = T(n, l)?.attributes.entity_id;
    return Array.isArray(u) ? u.filter((c) => typeof c == "string") : [];
  }, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  function r(l) {
    const u = o.get(l);
    if (u) return u;
    const c = [l], d = new Set(c), h = /* @__PURE__ */ new Set();
    for (; c.length; ) {
      const g = c.pop(), y = s(g);
      y.length || h.add(g);
      for (const $ of y)
        d.has($) || (d.add($), c.push($));
    }
    d.delete(l);
    const p = { seen: d, leaves: h };
    return o.set(l, p), p;
  }
  return i.map((l) => {
    const u = T(n, l.entity);
    if (u?.state !== "on" || !s(l.entity).length) return At(l, u);
    const { seen: c, leaves: d } = r(l.entity), h = new Set(d);
    for (const g of c)
      if (t.has(g))
        for (const y of r(g).leaves) h.delete(y);
    for (const g of h)
      a.has(g) ? h.delete(g) : a.add(g);
    if (h.size === d.size) return At(l, u);
    let p = At(l);
    for (const g of h) {
      const y = At(l, T(n, g));
      y.power > p.power && (p = y);
    }
    return p;
  });
}
function O(i, e, t, n, s, o = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${s}" rx="${o}"/>`;
}
const Z = "#101426", oe = "url(#oak)", re = "url(#cloth)", $i = "url(#sky)", Ft = (i) => O(i, 312, 10, 82, Z), un = Ft(352) + Ft(676) + O(335, 299, 369, 17, oe), hn = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', pn = (i) => O(i, 253, 77, 60, re, 14), Fe = (i) => Ft(i + 5) + Ft(i + 86) + O(i, 259, 100, 79, re, 22), ia = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + O(128, 306, 74, 87, oe, 21), na = O(385, 0, 3, 104, Z) + O(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${Z}"/>`, li = Array.from({ length: 5 }, (i, e) => O(300 + e * 58, 130, 56, 160, re)).join(""), St = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${Z}" stroke="#637189" stroke-width="8"/>`, sa = [0, 1, 2].map((i) => O(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, oe) + O(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, Z)).join(""), ut = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", O(302, 228, 400, 149, re, 34) + pn(343) + pn(580) + O(282, 293, 445, 83, Z, 24) + O(329, 309, 351, 35, re, 13) + O(449, 363, 83, 55, Z) + O(382, 355, 214, 15, oe, 8)],
  cuisine: ["Cuisine", li + O(276, 54, 347, 127, oe) + O(280, 181, 339, 4, "#ffcb81") + hn + O(245, 274, 482, 112, oe) + O(230, 268, 510, 13, "#bdb7b7") + O(325, 293, 126, 87, Z) + O(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", Fe(305) + Fe(588) + un + Fe(394) + O(485, 239, 42, 60, oe, 20) + O(496, 224, 19, 25, oe)],
  chambre: ["Chambre", O(264, 188, 358, 183, oe, 34) + O(280, 235, 152, 74, "#e1c4ab", 24) + O(447, 235, 151, 74, "#bcaeae", 24) + O(245, 286, 479, 109, re, 27) + O(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", un + O(511, 233, 19, 68, Z) + O(411, 147, 222, 130, Z, 9) + O(417, 153, 210, 115, $i) + Fe(379) + O(368, 227, 122, 98, re, 19)],
  bains: ["Salle de bains", li + hn + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${re}"/>` + O(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", li + O(349, 203, 117, 139, "#c2cad4", 14) + O(389, 311, 98, 79, re, 10) + O(353, 283, 229, 77, "#a4adbf", 38) + O(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", O(288, 187, 403, 202, re) + O(271, 171, 437, 22, oe) + St(391, 300) + St(586, 300) + O(299, 201, 380, 22, Z) + O(479, 111, 77, 60, re, 14)],
  garage: ["Garage", O(232, 56, 493, 335, Z) + Array.from({ length: 6 }, (i, e) => O(240, 65 + e * 50, 478, 47, re)).join("") + St(357, 345) + St(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + O(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", O(311, 48, 203, 342, oe) + O(470, 211, 31, 8, "#f4c985") + O(536, 306, 159, 82, Z) + O(523, 291, 184, 20, oe)],
  couloir: ["Couloir", sa + O(398, 125, 125, 195, $i) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", O(0, 247, 800, 9, Z) + Array.from({ length: 10 }, (i, e) => O(20 + e * 80, 251, 5, 120, Z)).join("") + Fe(290) + Fe(579) + O(470, 304, 10, 95, Z) + O(409, 299, 134, 11, oe)]
}, mn = /* @__PURE__ */ new Map();
function wi(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = mn.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (o, a) => O(a * 47, 154 + a * 73 % 107, 49, 225, "#303653") + O(a * 47 + 13, 184 + a * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${O(0, 0, 800, 450, $i)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : O(-117, -240, 635, 611, "url(#wall)") + O(532, 0, 10, 375, Z) + O(738, 0, 14, 375, Z)}
    ${O(0, 368, 800, 83, Z)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${ia}${ut[i][1]}${na}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(n)}`;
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
function oa(i) {
  if (i === void 0) return;
  if (!N(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(ut, i.scene) || i.url !== void 0) || i.url !== void 0 && !as(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(We, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${vi(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (Qo(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function aa(i, e) {
  const t = i.cozy ? jt(i.cozy) : i.scene ? wi(i.scene) : i.url;
  if (!t) return f;
  const n = i.x ?? 50, s = i.y ?? 50;
  return ft(t, m`<div class="scene" aria-hidden="true" style=${te({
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
    const r = e[a], l = o.mask ?? o.layer, u = l ? `url("${l}")` : void 0;
    return m`<div class="emitter" data-kind=${o.layer ? "layer" : o.mask ? "mask" : "halo"}
          style=${te({
      left: `${o.x}%`,
      top: `${o.y}%`,
      width: `${o.extent}%`,
      height: `${o.extent}%`,
      transform: l ? `translate(-${o.anchor_x ?? 50}%,-${o.anchor_y ?? 50}%)` : void 0,
      color: r.color,
      opacity: String(r.power),
      maskImage: o.mask ? u : void 0,
      backgroundImage: o.layer ? u : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const ra = ve`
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
`, ca = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, la = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function W(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function de(i) {
  return W(i) && i?.mode !== "console";
}
function rs(i, e) {
  if (!N(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(ca, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(la, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Ne = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, cs = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, ls = {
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
function Ze(i) {
  return {
    explicit: [i.band_icon, i.band_name, i.band_targets].some((t) => t !== void 0),
    band_icon: i.band_icon ?? !0,
    band_name: i.band_name ?? i.display === "mode",
    band_targets: i.band_targets ?? (i.display ? i.display === "target" : i.show_target_temperature !== !1 && i.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(i.readings?.target_temperature?.mode ?? ""))
  };
}
function Je(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function da(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, s, o, a] of [
    [e, cs, ue, "Éclairages"],
    [t, ls, $e, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!N(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(s)].some(
        (r) => n[r] !== void 0 && typeof n[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${a}.`);
      if (n.readings !== void 0) {
        if (!N(n.readings)) throw new Error(`Réglages d’affichage invalides : ${a}.`);
        for (const [r, l] of Object.entries(n.readings)) {
          if (!Object.hasOwn(o, r)) throw new Error(`Information inconnue : ${r}.`);
          rs(l, r);
        }
      }
    }
  if (N(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !Je("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !Je("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (N(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !Je("climate", t.entity) || t.modes !== void 0 && (!N(t.modes) || Object.entries(t.modes).some(
    ([n, s]) => !Object.hasOwn(Ne, n) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const gt = "noctis-room-card", fn = `custom:${gt}`, _i = "noctis-room-card-editor", ce = [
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
}, bt = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, ua = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, Be = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: bt.garage
};
function Li(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const Ve = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, ha = ce.filter((i) => "coverClasses" in i);
function ms(i) {
  return ha.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function xi(i) {
  return i === "doors" || i === "windows";
}
const gn = Object.keys(Ve);
function ki(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...gn.slice(0, -2), "lighting", "climate"] : gn;
  return [...t, ...n.filter((s) => !t.includes(s))];
}
function Te(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function Ge(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const Ai = "auto", pa = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function vt(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function fs(i) {
  if (!N(i) || i.type !== fn)
    throw new Error(`Type de carte attendu : ${fn}.`);
  if (Wo(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const s of ["name", "area", "area_icon", "ambient_device"])
    if (i[s] != null && typeof i[s] != "string")
      throw new Error(`Le champ ${s} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(ds, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const s of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...ce.map(({ field: o }) => o)])
    if (i[s] !== void 0 && typeof i[s] != "boolean")
      throw new Error(`Le champ ${s} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!N(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const s of ce) {
      const o = i.metrics[s.key];
      if (o === void 0) continue;
      if (!N(o)) throw new Error(`Réglages invalides : ${s.label}.`);
      if (rs(o, s.label), o.opening_icon !== void 0 && (s.key !== "doors" && s.key !== "windows" || typeof o.opening_icon != "string" || !Object.hasOwn(bt, o.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${s.label}.`);
      if (o.opening_visibility !== void 0 && (!("coverClasses" in s) || typeof o.opening_visibility != "string" || !Object.hasOwn(ua, o.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${s.label}.`);
      if (o.active_only !== void 0 && (s.key !== "presence" || typeof o.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (o.show_trend !== void 0 && (s.key !== "temperature" || typeof o.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${s.label}.`);
      if (gs(s) && o.precision !== void 0 && (typeof o.precision != "number" || !Number.isInteger(o.precision) || o.precision < 0 || o.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = o.entities;
      if (a !== void 0 && (!Array.isArray(a) || s.domain === "sensor" && a.length > 1 || a.some((r) => typeof r != "string" || !pa.test(r) || !vt(s, r))))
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
        if (!N(o) || !Li(o.entity) || s.has(o.entity) || o.type !== void 0 && (typeof o.type != "string" || o.type !== "auto" && o.type !== "custom" && !Object.hasOwn(Be, o.type)) || o.visibility !== void 0 && o.visibility !== "always" && o.visibility !== "open" || o.legacy_group !== void 0 && o.legacy_group !== "doors" && o.legacy_group !== "windows" || [o.icon, o.open_icon].some((a) => a !== void 0 && typeof a != "string"))
          throw new Error("Ouverture invalide ou en double.");
        s.add(o.entity);
      }
    }
  }
  if (da(i), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((s) => typeof s != "string" || !Object.hasOwn(Ve, s)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive") throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(us, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(hs, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(ps, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (oa(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const t = { ...i };
  t.history?.style === "wave" && (t.history = { ...t.history, style: "fine" });
  const n = t.background;
  return t.mode === "immersive" && !n?.cozy && !n?.scene && !n?.url && (t.background = { ...n, cozy: "salon" }), i.name == null && delete t.name, i.area == null && delete t.area, i.area_icon == null && delete t.area_icon, t;
}
function gs(i) {
  return i.key === "temperature";
}
function ma(i) {
  return ce.filter((e) => {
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
    const s = Yo(i), { values: o, keys: a } = this.dt(e, t, n);
    if (!Array.isArray(s)) return this.ut = a, o;
    const r = this.ut ??= [], l = [];
    let u, c, d = 0, h = s.length - 1, p = 0, g = o.length - 1;
    for (; d <= h && p <= g; ) if (s[d] === null) d++;
    else if (s[h] === null) h--;
    else if (r[d] === a[p]) l[p] = Ee(s[d], o[p]), d++, p++;
    else if (r[h] === a[g]) l[g] = Ee(s[h], o[g]), h--, g--;
    else if (r[d] === a[g]) l[g] = Ee(s[d], o[g]), ot(i, l[g + 1], s[d]), d++, g--;
    else if (r[h] === a[p]) l[p] = Ee(s[h], o[p]), ot(i, s[d], s[h]), h--, p++;
    else if (u === void 0 && (u = yn(a, p, g), c = yn(r, d, h)), u.has(r[d])) if (u.has(r[h])) {
      const y = c.get(a[p]), $ = y !== void 0 ? s[y] : null;
      if ($ === null) {
        const x = ot(i, s[d]);
        Ee(x, o[p]), l[p] = x;
      } else l[p] = Ee($, o[p]), ot(i, s[d], $), s[y] = null;
      p++;
    } else ci(s[h]), h--;
    else ci(s[d]), d++;
    for (; p <= g; ) {
      const y = ot(i, l[g + 1]);
      Ee(y, o[p]), l[p++] = y;
    }
    for (; d <= h; ) {
      const y = s[d++];
      y !== null && ci(y);
    }
    return this.ut = a, ji(i, l), ie;
  }
});
function fa(i) {
  return i >= 225 && i < 410;
}
function Fi(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const bs = 54;
function ga(i, e, t, n = 56, s = 8) {
  const o = (l) => Math.max(2, Math.round((l + s) / (n + s))) * (n + s) - s, a = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: o(a ? (i - Fi(i)) / e : i / e + (t === "overlay" ? 0 : bs)), side: a };
}
function vn(i, e, t, n) {
  const { width: s, height: o } = i, a = s >= 148 && o >= 100 && (e === "side" || e === "auto" && o > s * 1.35), r = n && (e === "overlay" || !a && o < 114), l = a ? Fi(s) : s, u = Math.max(0, Math.min(5, Math.floor((Math.min(l, o) - 44) / 2))), c = Math.max(0, l - 2 * u), d = 47, h = !a && !n, p = a ? Math.floor((o - 2 * u + 3) / d) : Math.max(1, Math.min(2, Math.floor((o * (n ? 0.4 : 1) - (h ? 0 : 2 * u) + 3) / d))), g = t.reduce((k, C) => k + (C.preferred ?? C.width) + 3, -3), y = !a && !n && p > 1 && fa(s) && t.length > 1 && g > c, $ = /* @__PURE__ */ new Map(), x = () => {
    const k = [[]];
    let C = c;
    for (const { key: E } of t) {
      const q = $.get(E);
      if (q === void 0) continue;
      const R = k.at(-1);
      (C < q || a && R.length || y && R[0] === "title") && (k.push([]), C = c), k.at(-1).push(E), C -= q + 3;
    }
    return k;
  }, _ = [...t].sort((k, C) => k.priority - C.priority);
  for (const { key: k, minimum: C } of _)
    k !== "more" && C > c || ($.set(k, Math.min(C, c)), x().length > p && $.delete(k));
  const b = x().length;
  for (const { key: k, width: C, alternatives: E } of _) {
    const q = $.get(k);
    if (q !== void 0) {
      for (const R of E ?? [C])
        if (!(R > c)) {
          if ($.set(k, R), x().length <= b) break;
          $.set(k, q);
        }
    }
  }
  const A = _.find((k) => k.fallback);
  !$.size && A && c > 0 && $.set(A.key, c);
  const v = $.size ? x() : [], w = v.length * d - 3, S = h ? Math.max(0, Math.min(u, Math.floor((o - w) / 2))) : u, M = v.length ? a ? l : Math.min(o, w + S * 2) : 0;
  return { rows: v, widths: $, side: a, overlay: r, padding: u, blockPadding: S, size: M };
}
const ba = ve`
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
function ya({ width: i, height: e }, t, n, s, o) {
  const { padding: a, gap: r, titleHeight: l, areaHeight: u, metricHeight: c } = Y, d = i - 2 * a, h = e - 2 * a, p = Math.max(0, Math.floor((h + r) / (c + r))), g = n === "vertical" || n === "manual", y = (x) => {
    const _ = (d - (x - 1) * r) / x, b = t.flatMap(({ widths: E }, q) => {
      const R = E.findIndex((D) => D <= _);
      return R < 0 ? [] : [{ index: q, variant: R }];
    }).slice(0, x * p), A = Math.min(x, Math.max(1, b.length)), v = Math.ceil(b.length / A);
    let w = h - v * c - Math.max(0, v - 1) * r;
    const S = l + (b.length ? r : 0), M = s && d >= 28 && w >= S;
    M && (w -= S);
    const k = u + (M || b.length ? r : 0), C = o && d >= 28 && w >= k;
    return {
      columns: A,
      visible: b,
      showTitle: M,
      showArea: C,
      degradation: b.reduce((E, { variant: q }) => E + q, 0)
    };
  };
  let $ = y(1);
  for (let x = 2; x <= t.length; x++) {
    const _ = y(x), b = _.visible.length - $.visible.length, A = Number(_.showTitle) - Number($.showTitle), v = (_.columns - $.columns) * (g ? -1 : 1), w = $.degradation - _.degradation;
    (b || A || (n === "auto" ? w || v : v || w) || Number(_.showArea) - Number($.showArea)) > 0 && ($ = _);
  }
  return $;
}
function ge(i, e = !1, t = "", n = !1) {
  const s = n && i.value?.match(/^(.+?)(\s?(?:°[CF]?|%|K))$/);
  return m`
    ${i.icon ? m`
      <span class="icon">
        ${e ? f : m`
          ${i.icon === "noctis:roof-open" || i.icon === "noctis:roof-closed" ? m`
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" data-roof=${i.icon}>
              <path d="M2 21 9 3h13l-7 18H2Z"/>
              <path d=${i.icon === "noctis:roof-open" ? "M9 3 1 9h13l8-6M14 9l2 9M1 9l2 9" : "M10.8 6h7L13 18H6Zm.2 7 3-3"}/>
            </svg>` : m`<ha-icon .icon=${i.icon}></ha-icon>`}
          ${i.statusIcon ? m`<ha-icon class="status" .icon=${i.statusIcon}></ha-icon>` : f}
        `}
      </span>
    ` : f}
    ${i.label ? m`<span class="label">${i.label}${i.value ? t : ""}</span>` : f}
    ${i.value ? m`<bdi class="value">${s ? m`${s[1]}<span class="measure-unit">${s[2]}</span>` : i.value}</bdi>` : f}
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
      const d = di(e, n);
      return [...d.map((h) => ({ ...h, ...a })), ...d];
    }
    return [{ kind: "icon", ...a }];
  }
  const r = [], l = { kind: "full", label: i.label, value: e.value }, u = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  s === "both" && o !== "compact" && r.push({ ...l, ...a }), o === "full" && r.push(l), s === "both" && r.push({ ...u, ...a }), o === "auto" && r.push(l), r.push(u);
  const c = di(e, n);
  return s === "both" && i.domain === "sensor" && r.push(...c.map((d) => ({ ...d, ...a }))), r.push(...c), s === "both" && i.domain !== "sensor" && r.push({ kind: "icon", ...a }), r;
}
function di(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
const $n = /* @__PURE__ */ new WeakMap();
function $t(i, e) {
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
      const l = s.get(r);
      l ? l.push(o) : s.set(r, [o]);
    }
    n = { devices: i.devices, ids: s }, $n.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function Si(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of $t(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const s = T(i?.states, n), o = s?.attributes.device_class;
    typeof o == "string" && o ? t.set(n, o) : ae(s) === void 0 && t.set(n, void 0);
  }
  return t;
}
function va(i, e, t) {
  return vt(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((s) => s === t) : !1;
}
function ys(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && vt(i, t));
}
function Kt(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!va(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const s = n.unit_of_measurement;
    return !s || (i.key === "humidity" ? s === "%" : ["°C", "°F", "K"].includes(String(s)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((s) => s === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function Ut(i, e, t) {
  const n = $t(i, e).filter((o) => o.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const s = T(i?.states, n[0]);
  return s && Kt(t, n[0], s) ? n : [];
}
function Mi(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && vt(i, t) ? t : void 0;
}
function ui(i, e, t) {
  const n = new Set($t(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([s, o]) => {
    if (!o || !(typeof e != "string" ? vt(e, s) : e === "opening" ? Li(s) : e === "zone" ? /^(light|binary_sensor)\./.test(s) : s.startsWith(`${e}.`))) return [];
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
  return $t(i, e).filter((t) => Li(t) && vs(i, t, T(i?.states, t)));
}
function _s(i, e, t, n) {
  const s = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${s} ${n}` : s;
}
function $a(i, e, t) {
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
function wa(i, e) {
  const t = T(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, s = n ? xs(e.entity, t) : void 0, o = n ? s === !0 ? "open" : s === !1 ? "closed" : "unknown" : "unavailable", a = t?.attributes.device_class, r = a === "window" ? Be.window : a === "garage" || a === "garage_door" ? Be.garage : Be.door, l = e.type && e.type !== "auto" && e.type !== "custom" ? Be[e.type] : r, u = o === "unknown" ? "mdi:help-circle-outline" : o === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? l[o] : o === "open" && e.open_icon?.trim() || e.icon?.trim() || r[o], c = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, d = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[o];
  return { status: o, icon: u, label: c, description: d };
}
function ks(i, e, t, n, s, o) {
  const a = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = i?.connected !== !1, l = t?.entities ?? Array.from(s).filter(([b, A]) => {
    if (A === void 0) return !1;
    const v = T(i?.states, b);
    return v && Kt(e, b, v);
  }).map(([b]) => b), u = Mi(e, n), c = t?.entities ?? (u ? [u] : l.length === 1 ? l : []), d = c.map((b) => T(i?.states, b)), h = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [b, A] of d.entries()) {
      const v = $a(i, A, gs(e) ? t?.precision ?? 1 : void 0);
      if (v !== void 0)
        return o?.push(c[b]), r ? { value: v, compactValue: v, icon: h || e.icon, unavailable: !1 } : a;
    }
    return c.length && o?.push(c[0]), a;
  }
  const p = c.map((b, A) => xs(b, d[A]));
  o?.push(...c);
  const g = p.includes(!0), y = "coverClasses" in e, $ = t?.opening_icon ? bt[t.opening_icon] : void 0, x = !t?.entities && !u && ys(e, s);
  if (!r || !g && (x || !p.length || p.includes(void 0))) {
    const b = y && !x && r && d.length > 0 && d.every((w) => w && w.state !== "unavailable"), A = y ? {
      ...a,
      opening: b ? "unknown" : "unavailable",
      ...b ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : a, v = $?.closed ?? h;
    return v ? { ...A, icon: v, statusIcon: A.icon } : A;
  }
  const _ = g ? $?.open ?? e.icon : $?.closed ?? e.inactiveIcon;
  return {
    value: g ? e.active : e.inactive,
    compactValue: g ? e.compactActive : e.compactInactive,
    icon: $ ? _ : h || _,
    statusIcon: !$ && h ? _ : void 0,
    unavailable: !1,
    active: g,
    opening: y ? g ? "open" : "closed" : void 0
  };
}
const G = Zt(class extends Jt {
  constructor(i) {
    if (super(i), i.type !== ke.PROPERTY && i.type !== ke.ATTRIBUTE && i.type !== ke.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Jo(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === ie || e === f) return e;
    const t = i.element, n = i.name;
    if (i.type === ke.PROPERTY) {
      if (e === t[n]) return ie;
    } else if (i.type === ke.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return ie;
    } else if (i.type === ke.ATTRIBUTE && t.getAttribute(n) === e + "") return ie;
    return ji(i), e;
  }
});
function Ie(i, e, t, n, s = n, o) {
  if (!W(t)) return;
  const a = t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, l = {
    value: n,
    compactValue: s,
    icon: a || o || e.icon,
    statusIcon: a ? o : void 0,
    unavailable: n === "Indisponible"
  };
  l.unavailable && (l.icon = "mdi:help-circle-outline");
  const u = { ...t, content: t?.content ?? (a || e === $e.mode ? "both" : "text") }, [c] = Ht(r, l, u), [d] = !t?.mode || t.mode === "auto" ? Ht(r, l, { ...u, mode: "compact" }) : [c], h = e === $e.mode ? "mode" : e === $e.target_temperature ? "setpoint" : e === $e.current_temperature ? "equipment-temperature" : e === ue.power ? "power" : e === ue.brightness ? "brightness" : e === ue.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: h,
    inline: de(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${n}`,
    normal: c,
    narrow: d,
    powerIcon: e === ue.power && !a && !t?.content && (!t?.mode || t.mode === "auto") ? o : void 0
  });
}
const _a = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Hi = ["hs", "xy", "rgb", "rgbw", "rgbww"], Mt = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, xa = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function As(i) {
  return T(xa, i) ?? ["mdi:thermostat", "#94a3b8"];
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
  const l = X(t);
  return { type: "number", key: i, label: e, value: l !== void 0 && l >= a && l <= r ? l : void 0, min: a, max: r, step: o };
}
function Ci(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function _n(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function ka(i, e) {
  const t = String(i.attributes.color_mode), n = Ci(e), s = Ci(i.attributes.rgb_color);
  if (i.state !== "on" || !Hi.includes(t) || !n || !s) return !1;
  const o = t === "hs" || t === "xy", a = (u) => o ? Math.max(...u) / 255 : 1, r = a(s), l = a(n);
  return r > 0 && l > 0 && s.every(
    (u, c) => Math.abs(u / r - n[c] / l) <= 2
  );
}
function Aa(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(Ne, i) ? Ne[i] : i;
}
function Ui(i, e, t) {
  const n = t.global_entity, s = Ut(i, e, "light").filter((a) => a !== n), o = [...new Set(t.entities ?? (s.length === 1 ? s : []))].filter((a) => a !== n && Je("light", a)).map((a) => ({ id: a, global: !1 }));
  return Je("light", n) && o.unshift({ id: n, global: !0 }), o;
}
function Cs(i) {
  const e = Ss(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => _a.includes(t)),
      show_color: e.some((t) => Hi.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function zs(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? Ss(i.attributes.hvac_modes) : void 0, t = X(i?.attributes.supported_features), n = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: n(Mt.targetTemperature),
    range: n(Mt.targetRange),
    on: n(Mt.turnOn),
    off: n(Mt.turnOff)
  };
}
function Sa(i, e, t) {
  const n = e.attributes, s = Cs(e), o = e.state === "on", a = o ? "Allumé" : "Éteint", r = i.readings?.power;
  if (W(r) && (t.power = o ? "on" : "off"), t.compactIcon = r?.icon && de(r) ? r.icon : o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", o && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), Ie(
    t,
    ue.power,
    r,
    a,
    a,
    o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const l = W(r) ? [o ? "off" : "on"] : ["on", "off"];
    for (const u of l)
      t.commands.push({
        key: u,
        label: u === "on" ? "Allumer" : "Éteindre",
        service: `turn_${u}`,
        confirmed: (c) => c.state === u
      });
  }
  if (s?.show_brightness) {
    const l = X(n.brightness), u = l === void 0 ? void 0 : Math.max(1, Math.round(l * 100 / 255));
    e.state === "on" && u !== void 0 && (de(i.readings?.brightness) && (t.compactValue = `${u}%`), Ie(t, ue.brightness, i.readings?.brightness, `${u} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: W(i.readings?.brightness) ? u : void 0
      }],
      confirmed: (c, d) => c.state === "on" && typeof d.brightness_pct == "number" && Math.abs((X(c.attributes.brightness) ?? -255) - d.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const l = Hi.includes(String(n.color_mode)) ? Ci(n.rgb_color) : void 0;
    e.state === "on" && l && Ie(t, ue.color, i.readings?.color, _n(l)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: l && W(i.readings?.color) ? _n(l) : void 0
      }],
      confirmed: (u, c) => ka(u, c.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const l = n.color_mode === "color_temp" ? X(n.color_temp_kelvin) : void 0, u = Ms(
      "color_temp_kelvin",
      "Température de couleur (K)",
      W(i.readings?.color_temperature) ? l : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && l !== void 0 && Ie(t, ue.color_temperature, i.readings?.color_temperature, `${l} K`), i.show_color_temperature !== !1 && u && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [u],
      confirmed: (c, d) => c.state === "on" && c.attributes.color_mode === "color_temp" && c.attributes.color_temp_kelvin === d.color_temp_kelvin
    });
  }
}
function Ma(i, e, t, n, s) {
  const o = n.attributes, a = Ze(e), r = zs(n), l = r.modes ?? [], u = r.range && (!r.single || n.state === "heat_cool" || X(o.temperature) === void 0 && X(o.target_temp_low) !== void 0 && X(o.target_temp_high) !== void 0), c = r.single && n.state !== "heat_cool" && !u, d = typeof o.temperature_unit == "string" ? o.temperature_unit : i?.config?.unit_system?.temperature, h = (y) => {
    const $ = X(o[y]);
    return $ === void 0 ? "Indisponible" : _s(i, $, t, d);
  }, p = e.show_mode !== !1 && W(e.readings?.mode), g = e.show_target_temperature !== !1 && W(e.readings?.target_temperature);
  if (p || e.display || a.explicit) {
    const y = Aa(n.state), [$, x] = As(n.state), _ = n.state !== "off" ? $ : l.includes("heat_cool") || l.includes("cool") && l.includes("heat") ? "mdi:sun-snowflake" : l.includes("cool") ? "mdi:snowflake" : l.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    s.bandMode = { key: n.state, label: y, color: x }, s.compactIcon = e.readings?.mode?.icon || _, p && (s.mode = s.bandMode, Ie(s, $e.mode, e.readings?.mode, y, y, _));
  }
  if (e.show_current_temperature !== !1 && Ie(s, $e.current_temperature, e.readings?.current_temperature, h("current_temperature")), (g || a.band_targets) && (u || c)) {
    const y = a.explicit || e.display ? a.band_targets : de(e.readings?.target_temperature);
    y && n.state !== "off" && !u && X(o.temperature) !== void 0 && (s.compactValue = h("temperature").replace(/\s/g, "")), y && n.state !== "off" && u && X(o.target_temp_low) !== void 0 && X(o.target_temp_high) !== void 0 && (s.compactRange = [h("target_temp_low").replace(/\s/g, ""), h("target_temp_high").replace(/\s/g, "")]), g && Ie(s, $e.target_temperature, e.readings?.target_temperature, u ? `${h("target_temp_low")} – ${h("target_temp_high")}` : h("temperature"));
  }
  if (e.show_turn_on !== !1 && (!p || n.state === "off") && r.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (y) => y.state !== "off"
  }), e.show_turn_off !== !1 && (r.off || l.includes("off"))) {
    const y = r.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: y ? "turn_off" : "set_hvac_mode",
      data: y ? void 0 : { hvac_mode: "off" },
      pressed: p ? n.state === "off" : void 0,
      confirmed: ($) => $.state === "off"
    });
  }
  for (const [y, $] of Object.entries(Ne))
    !l.includes(y) || e.modes?.[y] === !1 || s.commands.push({
      key: `mode_${y}`,
      label: $,
      service: "set_hvac_mode",
      data: { hvac_mode: y },
      pressed: p ? n.state === y : void 0,
      confirmed: (x) => x.state === y
    });
  if (e.show_setpoint !== !1 && (u || c)) {
    const y = X(o.target_temp_step), x = (u ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: _, label: b }) => Ms(
      _,
      d ? `${b} (${d})` : b,
      g ? o[_] : void 0,
      o.min_temp,
      o.max_temp,
      y !== void 0 && y > 0 ? y : "any"
    ));
    x.every((_) => _ !== void 0) && s.commands.push({
      key: u ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: x.map((_) => ({ ..._, unit: d })),
      mode: n.state,
      confirmed: (_, b) => _.state === n.state && x.every(({ key: A }) => Math.abs((X(_.attributes[A]) ?? 1 / 0) - Number(b[A])) < 1e-6)
    });
  }
}
function zi(i, e, t = !1) {
  const n = [], s = (u, c, d = !1) => {
    const h = T(i?.states, c), p = i?.connected !== !1 && ae(h) !== void 0 && (u !== "light" || h?.state === "on" || h?.state === "off"), g = h?.attributes.friendly_name, y = typeof g == "string" && g.trim() ? g : c, $ = {
      id: c,
      domain: u,
      label: d ? `Éclairage global : ${y}` : y,
      available: p,
      readings: [],
      commands: []
    };
    p && h && (u === "light" && o && Sa(o, h, $), u === "climate" && a && Ma(i, a, e.metrics?.temperature?.precision ?? 1, h, $), (u === "light" ? o : a)?.enabled === !1 && ($.commands = [])), (!p || $.readings.length || $.commands.length || t && (d || u === "climate")) && n.push($);
  }, { lighting: o, climate: a } = e;
  if (o && (o.enabled !== !1 || o.information) && Object.keys(ue).some((u) => o[`show_${u}`] !== !1 || W(o.readings?.[u])))
    for (const { id: u, global: c } of Ui(i, e.area, o)) s("light", u, c);
  const r = a?.auto_entity ? Ut(i, e.area, "climate") : [], l = a?.entity ?? (r.length === 1 ? r[0] : void 0);
  if (a && (a.enabled !== !1 || a.information) && Je("climate", l)) {
    const u = [
      a.show_mode !== !1 && W(a.readings?.mode),
      a.show_current_temperature !== !1 && W(a.readings?.current_temperature),
      a.show_target_temperature !== !1 && W(a.readings?.target_temperature),
      a.show_setpoint,
      a.show_turn_on,
      a.show_turn_off
    ];
    (Ze(a).explicit || u.some((c) => c !== !1) || Object.keys(Ne).some((c) => a.modes?.[c] !== !1)) && s("climate", l);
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
      const a = Number(o), r = s.step === "any" ? 0 : (a - s.min) / s.step, l = s.key === t && a === s.value;
      if (!Number.isFinite(a) || a < s.min || a > s.max || !l && Math.abs(r - Math.round(r)) > 1e-6) return;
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
        const a = (o - s.min) / s.step, r = Math.round(a), l = Math.abs(a - r) <= 1e-6 ? r + e.direction : e.direction === 1 ? Math.ceil(a) : Math.floor(a);
        o = s.min + l * s.step;
      }
      o = Number(o.toFixed(8));
    } else n = s.key;
    t.set(s.key, String(o));
  }
  if (t.has(e.field)) return Es(i, t, n);
}
const Ca = 12e3, za = {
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
class Ea {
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
    const l = o(), u = zi(l, s).find(($) => $.id === t), c = u?.commands.find(($) => $.key === n);
    if (!u || !c || c.pressed || !l?.callService || !hi(l, u.domain, c.service)) return;
    const d = e.currentTarget.closest(".command");
    if (c.mode !== void 0 && !r && d?.getAttribute("data-mode") !== c.mode) return;
    const h = d?.querySelectorAll("input") ?? [], p = r ? xn(c, r) : Es(c, new Map(Array.from(h, ({ name: $, value: x }) => [$, x])));
    if (!p) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const g = T(l.states, t);
    if (g && c.confirmed(g, p)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const y = {
      command: c,
      data: p,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, y, "État non confirmé dans le délai prévu."), Ca)
    };
    this.pending.set(t, y), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await l.callService(u.domain, c.service, p, { entity_id: t }, !1), this.pending.get(t) !== y) return;
      y.acknowledged = !0, y.uncertain ? this.finish(t, y, y.uncertain) : this.updateStates(o());
    } catch ($) {
      const x = N($) && ["unauthorized", "forbidden", "permission_denied"].includes(String($.code));
      this.finish(t, y, x ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
    const { id: a, label: r } = e, l = this.pending.has(a), u = (h) => s(h, a, t.key), c = `${t.label} — ${r}`;
    if (!t.fields) {
      const h = e.domain === "climate" && t.key !== "on" ? As(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return m`
      <button class="command action" type="button" aria-label=${c} title=${c}
        style=${h ? `--mode-accent:${h[1]}` : f}
        aria-pressed=${t.pressed === void 0 ? f : String(t.pressed)}
        aria-disabled=${l || t.pressed ? "true" : f}
        ?disabled=${n} @click=${u}>
        <ha-icon aria-hidden="true" .icon=${h?.[0] ?? `mdi:${za[t.key] ?? "tune"}`}></ha-icon>
        ${o ? t.label : f}
      </button>`;
    }
    const d = t.fields[0];
    if (d.type === "color") return m`<div class="command swatches">
      ${o ? m`<strong>Couleur</strong>` : f}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${d.key} .value=${G(d.value ?? "#000000")}
          ?disabled=${n || l} @change=${u}>
      </label>
      ${o ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([h, p]) => m`<button type="button" aria-label=${p} title=${p}
          style=${`background:${h}`} ?disabled=${n || l} @click=${(g) => {
      const y = g.currentTarget.closest(".command").querySelector("input");
      y.value = h, u(g);
    }}></button>`) : f}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const h = `${a}:${t.key}:${o}`, p = this.gestures.has(h), g = () => {
        const x = this.gestures.get(h);
        this.gestures.delete(h), x === !1 && this.host.requestUpdate(), x === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, y = t.key === "brightness" ? " %" : " K", $ = d.value === void 0 ? "À régler" : `${d.value}${y}`;
      return m`<label class="command slider">
        ${o ? m`<strong>${d.label}</strong><span class="slider-value"
          .textContent=${p ? ie : G($)}></span>` : f}
        <input type="range" aria-label=${d.label} name=${d.key}
          min=${d.value === void 0 ? d.min - 1 : d.min} max=${d.max} step=${d.step}
          .value=${p ? ie : G(String(d.value ?? d.min - 1))}
          aria-valuetext=${p ? ie : d.value === void 0 ? G("À régler") : f}
          @pointerdown=${(x) => {
        x.isTrusted && x.isPrimary && x.button === 0 && this.gestures.set(h, !1);
      }}
          @pointerup=${g} @lostpointercapture=${g}
          @pointercancel=${() => {
        g(), this.host.requestUpdate();
      }}
          @blur=${g}
          @input=${(x) => {
        this.gestures.has(h) && this.gestures.set(h, !0);
        const _ = x.currentTarget;
        _.valueAsNumber < d.min && (_.valueAsNumber = d.min), _.removeAttribute("aria-valuetext");
        const b = _.closest("label")?.querySelector(".slider-value");
        b && (b.textContent = `${_.value}${y}`);
      }}
          @keydown=${(x) => {
        x.repeat && x.preventDefault();
      }}
          ?disabled=${n || l} @change=${(x) => {
        g(), u(x);
      }}>
      </label>`;
    }
    return t.fields.every((h) => h.type === "number" && h.value !== void 0) ? m`<div class="setpoints">${Se(t.fields, (h) => `${t.mode}:${h.key}`, (h) => {
      if (h.type !== "number" || h.value === void 0) return f;
      const p = h.value, g = h.key === "target_temp_low" ? "heat" : h.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", y = ($) => {
        const x = { field: h.key, mode: t.mode, displayed: p, direction: $ }, _ = `${$ > 0 ? "Augmenter" : "Diminuer"} la ${h.label.toLowerCase()} — ${r}`, b = l || !xn(t, x);
        return m`<button type="button" aria-label=${_} title=${_} aria-disabled=${String(n || b)}
            @click=${(A) => {
          !n && !b && s(A, a, t.key, x);
        }}>
            ${$ > 0 ? "+" : "−"}</button>`;
      };
      return m`<div class="setpoint" data-tone=${g}>
          ${o ? m`<strong>${h.label}</strong>` : f}
          <div class="stepper">${y(-1)}<b title=${h.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(p)}${o && h.unit ? ` ${h.unit}` : "°"}
          </b>${y(1)}</div>
        </div>`;
    })}</div>` : m`<div class="command target" data-mode=${t.mode ?? f}>
      ${t.fields.map((h) => h.type === "number" ? m`
        <label>${o ? h.label : f}
          <input type="number" aria-label=${h.label} name=${h.key} .value=${String(h.value ?? "")}
            min=${h.min} max=${h.max} step=${h.step} ?disabled=${n || l}
            @keydown=${(p) => {
      p.key === "Enter" && u(p);
    }}>
        </label>` : f)}
      <button type="button" title=${c} aria-label=${c}
        ?disabled=${n || l} @click=${u}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, s, o, a, r, l, u, c = !0) {
    const d = Math.max(1, Math.floor((s + 4) / 328)), h = Math.max(1, Math.floor((o + 1) / 42)), p = d * h, g = e.slice(0, p);
    p > 1 && e.length > p && e.at(-1)?.domain === "climate" && (g[p - 1] = e[e.length - 1]);
    const y = (s + 4) / Math.max(1, Math.min(d, g.length)) - 4, $ = e.find(({ id: v }) => v === this.selected) ?? e[0], x = this.selected === "room" ? void 0 : $, _ = (v, w) => {
      const { id: S, label: M, commands: k } = v, C = t ? "" : this.messages.get(S), E = M.startsWith("Éclairage global : ") ? "Éclairage" : M === a ? v.domain === "light" ? "Lumière" : "Climat" : M;
      let q = y - 130;
      const R = w ? k : [...k].sort((D, B) => +(B.key === "temperature") - +(D.key === "temperature")).filter(({ key: D }) => {
        if (D === "range" || D === "color_temperature") return !1;
        const B = D === "brightness" ? 90 : D === "temperature" ? 128 : 36;
        return q < B ? !1 : (q -= B, !0);
      });
      return m`<section class="equipment-item" aria-label=${M}
        style=${v.mode ? `--hvac:${v.mode.color}` : f}>
        ${w ? f : m`<div class="caption">
          ${c ? m`<strong title=${M}>${E}</strong>` : m`<button class="caption-link" type="button" aria-label=${`Détails — ${M}`} ?disabled=${t}
              @click=${(D) => this.details(S, D.currentTarget)}>${E}</button>`}
          ${v.available ? v.readings.filter((D) => D.inline).slice(0, 1).map(({ narrow: D, description: B, powerIcon: Q }) => m`
               <span ?data-power=${!!Q} ?data-hvac-reading=${!!v.mode}
                 title=${B} aria-label=${B}>${Q ? m`
                <ha-icon aria-hidden="true" .icon=${Q} ?data-lit=${Q === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${B}</span>` : ge(D)}</span>`) : "Indisponible"}
        </div>`}
        ${w ? this.sheet(v, R, n, t, r, u) : Se(R, ({ key: D, mode: B }) => `${D}:${B}`, (D) => this.command(
        v,
        D,
        t || !hi(n, v.domain, D.service),
        r,
        !1
      ))}
        <span role="status" class=${w ? "" : "sr-only"}>${C ?? ""}</span>
        ${w || !c || !v.available && e.length <= p ? f : b(v)}
      </section>`;
    }, b = (v) => m`
      <button type="button" class=${c ? "more" : "caption-link"} aria-label=${`Détails — ${v.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(v.id) ?? "Détails"}
         @click=${(w) => this.details(v.id, w.currentTarget)}>${c ? e.length > p && v === g.at(-1) && y >= 134 ? m`<b>+${e.length - p}</b>` : m`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails"}</button>`, A = y < 134 || o < 38;
    return m`
      ${l ? f : m`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${A ? 1 : Math.min(d, g.length)}`}>
        ${A ? b($) : Se(g, ({ id: v }) => v, (v) => _(v, !1))}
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
        ${this.selected ? m`
          <header>
            <h3 tabindex="-1">${x?.domain === "climate" ? "Chauffage et climatisation" : x?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${(v) => v.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !x ? m`<select aria-label="Équipement" .value=${G(x?.id ?? "room")} @change=${(v) => {
      this.selected = v.target.value, this.host.requestUpdate();
    }}>
              ${l ? m`<option value="room">Informations de la pièce</option>` : f}
              ${e.map(({ id: v, label: w }) => m`<option value=${v} ?selected=${x?.id === v}>${w}</option>`)}
            </select>` : x ? m`<p class="sheet-device">${x.label}</p>` : f}
          ${x ? Se([x], ({ id: v }) => v, (v) => _(v, !0)) : f}
          ${l && x ? m`<details class="sheet-details"><summary>Informations de la pièce</summary>${l}</details>` : l}
        ` : f}
      </dialog>
    `;
  }
  sheet(e, t, n, s, o, a) {
    const r = e.domain === "climate", l = (g) => Se(g, (y) => `${y.key}:${y.mode}`, (y) => this.command(e, y, s || !hi(n, e.domain, y.service), o, !0)), u = ({ description: g, normal: y, kind: $, automatic: x }) => m`
      <div class="equipment-reading" title=${$ === "equipment-temperature" ? `Température interne (PAC) : ${y.value ?? ""}` : g}>
        ${$ === "equipment-temperature" && x ? m`<span>Température interne (PAC) <b>${y.value}</b></span>` : m`<span>${ge(y, !1, " :")}</span>`}
      </div>`, c = e.readings.find(({ kind: g }) => g === "mode"), d = e.readings.find(({ kind: g }) => g === "power"), h = e.readings.filter(({ kind: g, automatic: y, normal: $ }) => r ? g === "equipment-temperature" || g === "setpoint" && (!t.some((x) => x.key === "temperature" || x.key === "range") || !y && ($.icon || $.label)) : g !== "power" && g !== "brightness" && !(y && g === "color-temperature" && t.some((x) => x.key === "color_temperature"))), p = e.readings.find(({ kind: g, automatic: y }) => g === "brightness" && (!y || !t.some(($) => $.key === "brightness")));
    return m`
      ${r && (a?.temperature || a?.humidity) ? m`<div class="sheet-ambient">
        ${a.temperature ? m`<span>Température ambiante</span><strong>${a.temperature}</strong>` : f}
        ${a.humidity ? m`<small>Humidité · ${a.humidity}</small>` : f}
      </div>` : f}
      ${e.available ? f : m`<p>Indisponible</p>`}
      ${c && e.mode ? c.automatic ? m`<p class="sheet-state"><span>Mode sélectionné</span> <b>${e.mode.label}</b></p>` : u(c) : f}
      ${d && e.power ? d.automatic ? m`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : f} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : u(d) : f}
      ${p ? u(p) : f}
      ${t.some((g) => !g.fields) ? m`<div class=${r ? "mode-grid" : "light-actions"}>
        ${l(t.filter((g) => !g.fields))}
      </div>` : f}
      ${l(t.filter((g) => g.fields))}
      ${h.length ? m`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${h.map(u)}</details>` : f}
      ${e.available && !e.readings.length && !t.length ? m`<p>Aucune lecture ni commande affichée.</p>` : f}
    `;
  }
}
const Ta = ve`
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
`, Yt = 6e4, Oa = 120 * Yt, Wt = 5 * Yt, Ts = 5 * Yt, Ei = 1440 * Yt, kn = /* @__PURE__ */ new WeakMap();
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
function Ia(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const s = [];
  let o = [];
  const a = Math.ceil(i.length / 2048);
  let r = !1, l = -1 / 0;
  for (let u = 0; u < i.length; u++) {
    const c = i[u];
    if (!N(c) || typeof c.lu != "number" || !Number.isFinite(c.lu)) return { points: [], baseline: [] };
    const d = c.lu * 1e3;
    if (d <= l || d > t + 1) return { points: [], baseline: [] };
    if (l = d, d <= n) continue;
    N(c.a) && c.a.unit_of_measurement === e && be(c.s) !== void 0 ? d <= t - Wt ? o[0] = c : o.push(c) : (o = [], r = !0), (!u || u % a === 0 || u === i.length - 1) && (s.push(r ? { lu: c.lu } : c), r = !1);
  }
  return { points: s, baseline: o };
}
function qa(i, e) {
  const { id: t, unit: n, sensor: { reads: s, gap: o } } = i, a = s.get(n), r = a && a.transport === e && a.gap === o && a.expires > Date.now() ? a : void 0, l = r?.end ?? Date.now(), u = i.hours || 2;
  if (r && (!r.started || r.hours >= u))
    return r.hours = Math.max(u, r.hours), r;
  let c = 1 / 0;
  const d = new Promise((p) => setTimeout(p, 0)).then(async () => {
    if (!h.readers || i.sensor.gap !== o || Ot(i.session) !== e)
      return s.get(n) === h && (r && r.expires > Date.now() ? s.set(n, r) : s.delete(n)), { points: [], baseline: [] };
    h.started = !0;
    const p = h.hours * 36e5, g = l - (r?.hours ?? 0) * 36e5, y = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(l - p).toISOString(),
      end_time: new Date(g).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), $ = N(y) ? T(y, t) : void 0, x = Ia(Array.isArray($) ? $ : [], n, g, o);
    if (!r) return x;
    const _ = await r.entries;
    if (!_.points.length) {
      const w = x.points.filter((S) => N(S) && typeof S.lu == "number" && S.lu < g / 1e3);
      return w.length && w.push({ lu: g / 1e3 }), { points: w, baseline: [] };
    }
    const b = _.points[0], A = N(b) && typeof b.lu == "number" ? b.lu : g / 1e3, v = x.points.filter((w) => N(w) && typeof w.lu == "number" && w.lu < Math.min(A, g / 1e3));
    return A * 1e3 > g + 1 && v.push({ lu: g / 1e3 }), { points: v.concat(_.points), baseline: _.baseline };
  }).catch(async () => r ? r.entries : { points: [], baseline: [], failed: !0 }).then((p) => (c = Date.now() + Ts, h.started && setTimeout(() => {
    s.get(n) === h && s.delete(n);
  }, Math.max(0, h.expires - Date.now())), p)), h = {
    transport: e,
    gap: o,
    end: l,
    hours: u,
    started: !1,
    readers: 0,
    // Completing older history doesn't refresh the already read recent interval.
    get expires() {
      return r?.expires ?? c;
    },
    entries: d,
    deadline: r?.deadline ?? d.then(() => c),
    paths: /* @__PURE__ */ new Map()
  };
  return s.set(n, h), h;
}
function be(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Na(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function Os(i, e, t, n = NaN) {
  const s = Number.isFinite(n) && n <= i && e === t;
  return i + (s ? Ei : Oa);
}
function Ra(i, e, t, n, s) {
  let o, a = -1 / 0;
  for (const u of i) {
    if (!N(u) || typeof u.lu != "number" || !Number.isFinite(u.lu)) return;
    const c = u.lu * 1e3;
    if (c > n || c <= a) return;
    a = c;
    const d = N(u.a) && u.a.unit_of_measurement === e ? be(u.s) : void 0;
    (d === void 0 || c <= n - Wt) && (o = n <= Os(c, d, t, s) ? d : void 0);
  }
  if (o === void 0) return;
  const r = t - o, l = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < l ? "steady" : r > 0 ? "up" : "down";
}
class Ti {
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
    const o = T(e?.states, t), a = o?.attributes.unit_of_measurement, r = this.source, l = e?.callWS, u = e?.connection ?? l, c = u && Ot(u), d = !!l && e?.connected !== !1 && !!c;
    if (r) {
      const h = T(e?.states, r.id), p = h?.attributes.unit_of_measurement, g = (d || h) && be(ae(h)) === void 0, y = (d || typeof p == "string") && p !== r.unit;
      (g || y) && Sn(r.sensor, g ? h?.last_changed ?? h?.last_updated : h?.last_updated);
    } else u && t && o && be(ae(o)) === void 0 && Sn(An(u, t), o.last_changed ?? o.last_updated);
    if (!t || !e || !u || !c || !d || typeof a != "string" || !a || be(ae(o)) === void 0) {
      this.reset(), this.publish(void 0, t ? d ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (r?.id !== t || r.unit !== a || r.session !== u || r.transport !== c || r.hours !== n || r.trend !== s) {
      this.reset();
      const h = An(u, t), p = { id: t, unit: a, session: u, transport: c, sensor: h, hass: e, hours: n, trend: s, onBreak: () => {
        p.batch = void 0, p.read = void 0, p.extended = !1, p.missed = !1, this.clearResult(!0);
      } };
      this.source = p, h.listeners.add(p.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(p);
    } else {
      const h = r.hass.states?.[t] !== o;
      if (r.hass = e, r.request?.gap !== r.sensor.gap) {
        const p = Date.parse(o?.last_updated ?? o?.last_changed ?? "");
        if (p > r.sensor.gap || !Number.isFinite(p) && h) {
          clearTimeout(this.timer), this.refresh(r);
          return;
        }
      }
      if (r.extended && r.read) {
        const p = Date.parse(o?.last_changed ?? o?.last_updated ?? "");
        (!Number.isFinite(p) || p <= r.read.end) && this.updatePath(r);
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
    const n = qa(e, t);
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
    const s = e.sensor.gap, o = e.hass.states?.[e.id], a = t.points.at(-1), r = Date.parse(o?.last_changed ?? o?.last_updated ?? ""), l = N(a) && typeof a.lu == "number" && r <= a.lu * 1e3 + 1 && be(a.s) === be(ae(o));
    e.extended = l;
    const u = `${e.hours}:${l}:${s}:${e.unit}`;
    if (!n.paths.has(u)) {
      const h = s === -1 / 0 ? t.points : t.points.filter((y) => N(y) && typeof y.lu == "number" && y.lu * 1e3 > s);
      let p;
      const g = Vo(
        h,
        e.unit,
        n.end,
        e.hours,
        l ? be(ae(o)) : void 0,
        (y) => {
          p = y;
        }
      );
      n.paths.set(u, { path: g, scale: p });
    }
    const { path: c, scale: d } = n.paths.get(u);
    (c !== this.path || d !== this.scale) && (this.path = c, this.scale = d, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = T(e.hass.states, e.id), n = be(ae(t));
    if (!e.batch) return;
    const s = t?.last_changed ?? t?.last_updated, o = t?.last_updated ?? t?.last_changed, a = Date.parse(s ?? ""), r = Na(s, a), l = Date.parse(o ?? ""), u = Date.now(), c = l < u - Ei, d = a > u || l > u || a > l || s !== void 0 && !Number.isFinite(a) || o !== void 0 && !Number.isFinite(l), h = e.sensor.gap, p = e.batch.baseline;
    let g = 0, y = p.length;
    for (; g < y; ) {
      const M = Math.floor((g + y) / 2), k = p[M];
      N(k) && typeof k.lu == "number" && k.lu * 1e3 <= u - Wt ? g = M + 1 : y = M;
    }
    const $ = p[g - 1], x = N($) && typeof $.lu == "number" ? $.lu * 1e3 : -1 / 0, _ = n !== void 0 && !c && !d && !(l <= h), b = !_ || x <= h ? void 0 : Ra([$], e.unit, n, u, r);
    this.publish(b, b ? "" : c ? "Mesure périmée." : d ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const A = p[g], v = N(A) && typeof A.lu == "number" ? A.lu * 1e3 + Wt : 1 / 0, w = b && n !== void 0 && N($) ? Math.floor(Os(x, be($.s), n, r)) + 1 : 1 / 0, S = Math.min(v, w, Number.isFinite(l) ? l + Ei + 1 : 1 / 0);
    _ && S > u && Number.isFinite(S) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(S - u)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const Is = "#ffd8a4";
function Pa({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: s } = i;
  if (e === "color_temp" || e === void 0) {
    const o = typeof t == "number" && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (o && Number.isFinite(o)) {
      const a = Math.max(0, Math.min(1, (o - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * a)}, ${Math.round(169 + 61 * a)}, ${Math.round(96 + 159 * a)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && s.some((o) => o > 0) ? `rgb(${s.join(", ")})` : Is;
}
function Da(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function a(d) {
    const h = T(n, d)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((p) => typeof p == "string" && p.startsWith("light.") && p !== d) : [];
  }
  function r(d, h) {
    if (!(d === h || o.has(d))) {
      o.add(d);
      for (const p of a(d)) r(p, h);
    }
  }
  function l(d) {
    if (s.has(d)) return;
    s.add(d);
    const h = T(n, d);
    if (!h) return;
    const p = a(d), g = p.filter((y) => ["on", "off"].includes(T(n, y)?.state ?? ""));
    if (g.length && (g.length === p.length || h.state !== "on")) g.forEach(l);
    else if (h.state === "on") {
      t.set(d, h);
      for (const y of p) r(y, d);
    }
  }
  e.forEach(l);
  let u = 0;
  const c = /* @__PURE__ */ new Set();
  for (const [d, h] of t) {
    if (o.has(d)) continue;
    const { brightness: p, color_mode: g, supported_color_modes: y } = h.attributes, x = !(g === "onoff" || Array.isArray(y) && y.length === 1 && y[0] === "onoff") && typeof p == "number" && Number.isFinite(p) ? Math.max(0, Math.min(255, p)) / 255 : 0.75;
    u = Math.max(u, x), x > 0 && c.add(Pa(h));
  }
  return { power: u, color: c.size === 1 ? [...c][0] : Is };
}
const ja = ve`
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
`, Mn = 184, La = { up: -45, down: 45, steady: 0 };
function Cn(i) {
  return m`<span class="trend" data-trend=${i} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${La[i]} 12 12)`}/>
    </svg>
  </span>`;
}
class Fa extends Me {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new Ea(this);
  temperatureTrend = new Ti(() => this.requestUpdate());
  humidityHistory = new Ti(() => this.requestUpdate());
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
    return document.createElement(_i);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Ai, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = fs(e), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = zi(void 0, this.config).filter((o) => o.domain === "climate" || o.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const n = Te(this.config) === "immersive";
    this.compact = n || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || Ze(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((o) => o.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !n), this.toggleAttribute("noctis-immersive", n), n || this.style.removeProperty("--noctis-intrinsic-height");
    const s = this.config.background;
    this.image = n ? s?.cozy ? { ...s, zones: Xo(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const v = ta(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(v) && (this.lights = v, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? zi(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const s = T(t?.areas, e.area), o = Ct(t?.areas, e.area), a = e.name?.trim(), r = e.show_name === !1 ? void 0 : a || o || "Pièce", l = Si(t, e.area), u = Ge(e), c = Te(e) === "standard" && e.illumination && e.illumination !== "none", d = e.color_icon ?? e.lighting?.show_indicator ?? !0, h = e.lighting || u === "light" || c || d ? Ui(t, e.area, e.lighting ?? {}) : [], p = e.lighting?.global_entity && e.lighting.entities === void 0 ? h.filter((v) => v.global) : h, g = h[0]?.id, y = T(t?.states, g), $ = y?.attributes.icon, x = u === "area" ? s?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : u === "custom" ? e.area_icon?.trim() : u === "light" ? typeof $ == "string" && $.trim() ? $ : T(t?.entities, g)?.icon || void 0 : void 0, _ = Da(t, p.map(({ id: v }) => v)), b = {
      presentation: e.presentation ?? Ai,
      title: r,
      area: e.show_area !== !1 && o !== r ? o : void 0,
      icon: x,
      iconEntity: u === "light" && !x ? y : void 0,
      hasLightIconSlot: u === "light" && !!g,
      iconOn: d && _.power > 0,
      iconColor: d && _.power > 0 ? _.color : void 0,
      illumination: c ? _ : void 0,
      metrics: ma(e).flatMap((v) => {
        const w = e.metrics?.[v.key], S = [], M = ks(t, v, w, s, l, S);
        if (w?.active_only && !M.active) return [];
        if (w?.opening_visibility === "open" && M.opening !== "open") return [];
        const k = this.compact && !w?.content && (!w?.mode || w.mode === "auto"), C = k ? {
          ...w,
          content: "icon",
          mode: v.key === "temperature" ? "value" : "auto"
        } : w;
        k && v.key === "humidity" && !w?.icon && !M.unavailable && (M.icon = "mdi:water-outline");
        const E = M.value, q = T(t?.states, S[0]), R = e.history?.color_values && v.domain === "sensor" && q && !M.unavailable ? Ho(
          e.history,
          v.key,
          q.state,
          q.attributes.unit_of_measurement,
          !this.image && t?.themes?.darkMode === !1
        ) : void 0, D = `${v.label} : ${E}`;
        if (this.compact && v.domain === "sensor" && !M.unavailable) {
          M.value = M.compactValue = M.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const le = v.key === "humidity" && T(t?.states, S[0]);
          le && le.attributes.unit_of_measurement === "%" && (M.value = M.compactValue = `${Math.round(Number(le.state))}%`);
        }
        const B = v.key === "humidity", Q = v.key === "temperature" ? w?.precision ?? 1 : 0, ne = `−88${Q ? `,${"8".repeat(Q)}` : ""}`;
        let se = q?.attributes.unit_of_measurement;
        v.key === "temperature" && S[0] && (typeof se == "string" ? this.lastTemperatureUnit = { id: S[0], unit: se } : M.unavailable && this.lastTemperatureUnit?.id === S[0] ? se = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const he = B ? "100%" : `${ne}${se === "K" ? " K" : se === "°F" ? "°F" : "°"}`, Qe = this.compact ? Ht(v, {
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
          sizing: Qe
        }];
      })
    };
    if (this.compact) {
      const v = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      b.metrics.sort((w, S) => v.findIndex((M) => M === w.field) - v.findIndex((M) => M === S.field));
    }
    for (const v of $s(t, e)) {
      const { status: w, icon: S, label: M, description: k } = wa(t, v);
      v.visibility === "open" && w === "closed" || b.metrics.push({
        field: `opening:${v.entity}`,
        ids: [v.entity],
        description: `${M} : ${k}`,
        opening: w,
        legacyGroup: v.legacy_group,
        variants: [{ kind: "icon", icon: S }]
      });
    }
    if (!this.compact && b.metrics.some((v) => v.legacyGroup)) {
      const v = (w) => {
        const S = ce.findIndex((M) => M.field === w.field || M.key === w.legacyGroup);
        return S === -1 ? ce.length : S;
      };
      b.metrics.sort((w, S) => v(w) - v(S));
    }
    const A = JSON.stringify(b);
    A !== this.signature && (this.signature = A, this.compact || (this.measuredLayout = void 0), this.room = b);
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
    const e = this.renderRoot.querySelector(".plane img"), t = e?.naturalHeight ? e.naturalWidth / e.naturalHeight : 16 / 9, n = getComputedStyle(this), s = (r, l) => {
      const u = parseFloat(n.getPropertyValue(r));
      return Number.isFinite(u) && u >= 0 ? u : l;
    }, o = ga(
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
      const s = n === "temperature" && bn(e), o = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, a = n === "temperature" ? this.temperatureTrend : this.humidityHistory, r = (s || o) && de(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((l) => l.field === `show_${n}`)?.ids[0] : void 0;
      a.sync(this.homeAssistant, r, o, s);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: s, scale: o } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!s || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return f;
    const a = n.coloring === "comfort" && o ? Uo(n, e, o, !this.image && this.homeAssistant?.themes?.darkMode === !1) : void 0, r = `comfort-${e}`, l = t?.trace !== void 0, u = a ? `url(#${r})` : "currentColor";
    return m`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${l} data-half=${t?.half ?? f}
      style=${te({
      color: n[`${e}_color`] ?? es[e],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${l ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${a ? Qt`<defs><linearGradient id=${r} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${l ? t.height : 100}>
        ${a.map((c) => Qt`<stop offset=${c.offset} stop-color=${c.color}/>`)}
      </linearGradient></defs>` : f}
      <path d=${t?.trace ?? s} vector-effect="non-scaling-stroke" stroke=${u} stroke-linecap="round"
        stroke-width=${l ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!l && a && t && e === "humidity" && n.temperature !== !1 ? "7 3" : f}/>
      ${t?.terminal ? Qt`<path class="history-terminal" d=${t.terminal.path} stroke=${u} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : f}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!ns(n?.style)) return f;
    const { padding: s, rows: o, side: a, size: r, widths: l } = e, u = o.map((_) => {
      const b = _.filter((A) => A !== "title");
      return b.reduce((A, v) => A + l.get(v), 0) + Math.max(0, b.length - 1) * 3;
    }), c = n?.width === "indicators", d = a ? r : t.width, h = c ? Math.max(...u) : n?.width === "card" ? t.width : d, p = a ? t.height : r;
    if (h <= 0 || p <= 0) return f;
    const g = c ? s : void 0, y = n?.layout === "split", $ = (p - (o.length * 47 - 3)) / 2;
    let x;
    return ["temperature", "humidity"].map((_) => {
      const b = { width: h, height: y ? p / 2 : p, inset: g };
      y && (b.half = _ === "temperature" ? "top" : "bottom");
      const { path: A } = _ === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[_] !== !1 && A) {
        let v = this.historySignatures.get(_);
        (v?.path !== A || v.width !== h || v.height !== b.height) && (v = { path: A, width: h, height: b.height, drawing: Bo(A, h, b.height, _, this.ownerDocument) }, this.historySignatures.set(_, v)), b.trace = v.drawing.trace;
        const w = Math.min(v.drawing.x, h - 4), S = v.drawing.y, M = S + (b.half === "bottom" ? b.height : 0), k = h - w + (g ?? 0), C = c ? s + w : d - k, E = (R) => o.some((D, B) => {
          const Q = $ + B * 47, ne = D.includes("title") ? d - s : s + u[B];
          return M + 5 > Q && M - 5 < Q + 44 && R + 5 > s && R - 5 < ne;
        }), q = x && Math.abs(w - x.x) < 10 && Math.abs(M - x.y) < 10;
        if (w >= 4 && S >= 4 && S <= b.height - 4) {
          const R = !(q && x?.ltr) && !E(k), D = !(q && x?.rtl) && !E(C);
          if (R || D) {
            const B = _ === "humidity" ? ss(w, S, 3) : `M${w - 1} ${S + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            b.terminal = { path: B, ltr: R, rtl: D }, x = { x: w, y: M, ltr: R, rtl: D };
          }
        }
      }
      return this.graph(_, b);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((s) => {
      if (this.observer === n) {
        for (const { target: o, contentRect: { width: a, height: r }, borderBoxSize: l, contentBoxSize: u } of s)
          if (o === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), o === e) {
            const c = Math.max(0, (l[0]?.blockSize ?? r) - (u[0]?.blockSize ?? r));
            (a !== this.viewportSize?.width || r !== this.viewportSize.height || c !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: a, height: r }, this.viewportBlockInsets = c, this.sizeImage();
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
      const _ = Object.fromEntries(e.map(({ field: v }, w) => [v, r[w].widths])), b = Object.fromEntries(["show_temperature", "show_humidity"].map((v) => [
        v,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${v}]`)].map((w) => w.offsetWidth + 1)
      ])), A = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (A !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(_) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(b)) && (this.headingWidth = A, this.bandWidths = _, this.emphasisWidths = b, this.requestUpdate());
      return;
    }
    const { width: l, height: u } = this.viewportSize, c = u - 2 * Y.padding, d = this.controls?.length ?? 0, h = (n ? Y.titleHeight + Y.gap : 0) + (e.length ? Y.metricHeight + Y.gap : 0), p = Math.max(1, Math.floor((c - h + 1) / 42)), g = Math.max(1, Math.floor((l - 4) / 328)), y = d && l > 0 && u > 0 ? Math.min(u, Math.max(1, Math.min(
      c,
      l < 142 ? 40 : Math.min(p, Math.ceil(d / g)) * 42 - 1
    ))) : 0, $ = u - (y ? y + Y.gap : 0);
    this.equipmentHeight !== y && (this.equipmentHeight = y);
    const x = ya({ width: l, height: $ }, r, t, !!n, !!s);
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
    const t = this.config?.climate ?? {}, n = Ze(t), s = e.mode?.key === "auto" && e.compactRange && e.readings.some((y) => y.kind === "mode" && y.inline && y.automatic) && e.readings.some((y) => y.kind === "setpoint" && y.inline && y.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || s)) return;
    const o = e.bandMode, a = n.band_icon, r = n.band_name ? o?.key === "heat_cool" ? "Chaud / froid" : o?.label ?? "Indisponible" : "", l = n.band_targets ? e.compactRange : void 0, u = n.band_targets ? e.compactValue : void 0, c = Math.max(u?.length ?? 0, ...l?.map((y) => y.length) ?? []), d = c ? 8 * c + (l ? 31 : 9) : 0, h = r ? r.length * 8 + 8 : 0, p = Math.max(44, (a ? 25 : 0) + h + d + 6), g = l ? m`<span class="band-dual" aria-hidden="true">${l.map((y, $) => m`
      <span data-tone=${$ ? "cool" : "heat"}><ha-icon .icon=${$ ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${y}</span>`)}</span>` : u ? m`<span>${u}</span>` : f;
    return { icon: a, name: r, targets: g, width: p, targetWidth: d, nameWidth: h, mode: o };
  }
  shortcut(e, t, n, s = !0, o = !1, a = !1) {
    const { id: r, domain: l, commands: u, label: c, compactIcon: d, indicator: h, compactValue: p, compactRange: g, power: y } = e, $ = u.filter((I) => I.key === "on" || I.key === "off"), x = s && l === "light" && $.length > 0 && !this.config?.lighting?.tap_details, _ = (I) => {
      this.inEditor() || this.panel.details(r, I);
    }, { pending: b, message: A } = this.panel.feedback(r), v = x ? $.length === 1 ? $[0].label : "Marche / arrêt" : "Détails", w = x ? T(this.homeAssistant?.states, r)?.state : void 0, S = `${v}:${w ?? ""}`, M = e.readings.filter((I) => I.inline), k = o ? void 0 : M.find((I) => I.kind === "mode"), C = M.find((I) => I.kind === "setpoint"), E = this.climateContents(e), q = E ? E.mode : k ? e.mode : void 0, R = k?.automatic, D = M.some((I) => I.kind === "power") && y ? y === "on" ? "Allumé" : "Éteint" : void 0, B = p ?? g?.join(" – "), Q = [`${v} — ${n?.title ?? c}`, q?.label ?? D, B].filter(Boolean).join(" · "), ne = e.available ? l === "climate" && !k && !E ? "mdi:thermostat" : d ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", se = t && C?.automatic ? g : void 0, he = k && !R ? t ? k.normal : k.narrow : void 0, Qe = !o && (l === "light" || !he && (!t || !C || !!k)), le = (I, K) => {
      const pe = I.getBoundingClientRect();
      return K.clientX >= pe.left && K.clientX < pe.right && K.clientY >= pe.top && K.clientY < pe.bottom;
    }, wt = m`<button class="shortcut" type="button" data-domain=${l} data-band-focus=${r}
      style=${te({ "--lamp": n ? this.room?.iconColor : h, "--hvac": q?.color })}
      ?data-on=${n ? n.on : !!h}
      data-hvac-mode=${q?.key ?? f}
      ?data-selected=${!!E}
      ?data-setpoint-slot=${!E && t && l === "climate" && !he && (k || !e.available) && !(se && R)}
      data-light-state=${y ?? f}
      title=${A ?? Q}
      aria-label=${Q} aria-busy=${String(b)} ?disabled=${this.inEditor()}
      @pointerdown=${(I) => {
      if (this.cancelHold(), this.cancelTap = !I.isPrimary || I.button !== 0, this.pressed = I.isTrusted && !this.cancelTap ? { target: I.currentTarget, action: S } : void 0, this.cancelTap || !I.isTrusted || !x) return;
      const K = I.currentTarget;
      K.setPointerCapture(I.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), K.isConnected && le(K, I) && !this.config?.lighting?.disable_hold && _(K);
      }, 500);
    }}
      @pointermove=${(I) => {
      this.hold && !le(I.currentTarget, I) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(I) => {
      le(I.currentTarget, I) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(I) => {
      this.cancelTap && I.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(I) => I.preventDefault()}
      @keydown=${(I) => {
      (I.key === "ArrowDown" || I.key === "ContextMenu") && (I.preventDefault(), _(I.currentTarget)), I.repeat && I.preventDefault();
    }}
      @click=${(I) => {
      I.stopPropagation();
      const K = this.pressed?.target === I.currentTarget && this.pressed?.action === S;
      if (this.pressed = void 0, !I.isTrusted || I.detail && (this.cancelTap || !K) || this.inEditor()) return;
      if (!x) return _(I.currentTarget);
      const pe = T(this.homeAssistant?.states, r)?.state;
      pe !== "on" && pe !== "off" || this.panel.activate(
        I,
        r,
        pe === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${E ? m`
          ${E.icon ? m`<ha-icon aria-hidden="true" .icon=${ne}></ha-icon>` : f}
          ${E.name && (t || !E.icon && !E.targetWidth) ? m`<span>${E.name}</span>` : f}
          ${t || a || !E.icon ? E.targets : f}` : m`
        ${n ? n.icon : Qe && !(se && R) ? m`<ha-icon aria-hidden="true"
          .icon=${b ? "mdi:clock-outline" : ne}></ha-icon>` : f}
        ${he ? ge(he, !1, " :") : f}
        ${t && R && q?.key === "off" ? m`<span>${q.label}</span>` : f}
        ${se ? m`<span class="band-dual" aria-hidden="true">${se.map((I, K) => m`
          <span data-tone=${K === 0 ? "heat" : "cool"}>
            ${R && q?.key === "heat_cool" ? m`<ha-icon .icon=${K === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : f}${I}
          </span>`)}</span>` : t && C && B ? C.automatic ? m`<span>${B}</span>` : ge(C.normal, !1, " :") : f}
        ${t && l === "climate" ? M.filter((I) => I.kind === "equipment-temperature" && !I.automatic).map((I) => ge(I.normal, !1, " :")) : f}`}
    </button>`;
    return ft(r, l === "light" ? m`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== f}>
       ${wt}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : f}
    </div>` : wt);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: s, power: o } = e, a = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return f;
    if (a) return m`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${o === "on" ? s ?? "Allumé" : o === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(h) => this.panel.details(t, h.currentTarget)}>
      ${a !== "value" ? m`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : f}
      ${a !== "icon" ? s ?? (o === "on" ? "On" : o === "off" ? "Off" : "—") : f}</button>`;
    const r = e.readings.filter((h) => h.inline), l = r.some((h) => h.kind === "brightness"), u = r.filter((h) => h.kind === "brightness" || !h.automatic || h.kind === "power" && !l), c = !e.available && (de(this.config?.lighting?.readings?.power) || de(this.config?.lighting?.readings?.brightness)), d = o === "on" ? "Allumé" : o === "off" ? "Éteint" : void 0;
    return u.length || c ? m`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, d, s].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(h) => {
      this.inEditor() || this.panel.details(t, h.currentTarget);
    }}>${u.map((h) => h.automatic ? h.kind === "brightness" ? s : d : ge(h.normal, !1, " :"))}${c ? "Indisp." : f}</button>` : f;
  }
  renderBand(e, t, n) {
    const s = this.controls ?? [], o = s.filter((z) => z.domain === "climate" ? t.climate?.information !== !1 : z.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), a = s.filter((z) => z.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && a.length === 1 && o.push(a[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !o.some((z) => z.domain === "light") ? s.find((z) => z.domain === "light") : void 0;
    r && o.unshift(r);
    const l = s, u = o.find((z) => z.domain === "light"), c = this.inEditor(), d = [], h = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Set(), g = e.icon ? m`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? m`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? m`<span class="area-icon" aria-hidden="true"></span>` : f, y = !!t.room_icon || Ge(t) === "none", $ = !e.icon && !e.iconEntity, x = !e.title && !e.area && u && y && $ ? e.hasLightIconSlot ? "Éclairage" : u.label : void 0, _ = [e.title, e.area].filter(Boolean).join(" · ") || x || (t.room_icon && g !== f ? u?.label || "Pièce" : ""), b = u ? this.lightReadingShortcut(u) : f;
    if (!u && t.lighting?.information && a.length > 1 && de(t.lighting.readings?.power)) {
      const z = a.filter((H) => H.power === "on").length, P = t.lighting.display ?? "both", j = P === "both" ? 68 : 44;
      d.push({ key: "light-reading", minimum: j, width: j, priority: 5, render: () => m`
        <button class="brightness-shortcut" type="button" aria-label="Détails des éclairages" ?disabled=${c}
          @click=${(H) => this.panel.details(a[0].id, H.currentTarget)}>
          ${P !== "value" ? m`<ha-icon .icon=${z ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : f}
          ${P !== "icon" ? a.every((H) => H.available) ? `${z}/${a.length}` : "—" : f}
        </button>` });
    }
    const A = o.find((z) => z.domain === "climate"), v = t.climate?.hide_icon_when_off === !0 && A?.available === !0 && T(this.homeAssistant?.states, A.id)?.state === "off", w = n.width < 225 ? 58 : g !== f ? 84 : 62, S = g === f ? 16 : 43;
    _ && d.push({
      key: "title",
      minimum: w,
      width: w,
      priority: 1,
      preferred: Math.max(w, this.headingWidth + S),
      fallback: !!u,
      render: () => {
        const z = m`<div class="identity" ?data-icon-pending=${x && e.hasLightIconSlot}
        title=${_}>
        ${e.title ? m`<h2>${e.title}</h2>` : f}
        ${e.area ? m`<div class="area">${e.area}</div>` : f}
        ${x ? m`<span>${x}</span>` : f}
      </div>`;
        return u ? this.shortcut(
          u,
          !1,
          { contents: z, icon: g, on: e.iconOn, title: _ },
          !r
        ) : m`<div class="static-identity" ?data-on=${e.iconOn}>
          ${g}
          ${z}
        </div>`;
      }
    });
    for (const z of e.metrics) {
      const { ids: P, description: j, variants: H, field: F, history: V } = z, ee = this.bandWidths[F];
      if (z.console || !ee || !P.length && !z.value) continue;
      const U = F === "show_temperature" && bn(t) && z.value ? this.temperatureTrend.direction : void 0, et = H.map((J, me) => ({ variant: J, index: me, width: Math.max(44, ee[me]), trend: void 0 })), Ce = U ? [
        ...et.flatMap(({ variant: J, index: me }) => J.value || J.kind === "icon" ? [{ variant: J, index: me, width: Math.max(44, ee[me] + 17), trend: U }] : [])
      ] : et, Pe = () => Ce.find((J) => J.width <= I.get(F)), De = F === "show_temperature" || F === "show_humidity";
      De && h.set(F, () => {
        const J = Pe();
        return (this.emphasisWidths[F]?.[J.index] ?? 1 / 0) + (J.trend ? 18 : 0);
      });
      const tt = Ce.map((J) => J.width), Wi = U === "up" ? "en hausse" : U === "down" ? "en baisse" : "stable";
      d.push({
        key: F,
        minimum: Math.min(...tt),
        width: tt[0],
        alternatives: tt,
        priority: F === "show_temperature" ? 2 : F === "show_humidity" ? 4 : F === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: J, trend: me } = Pe(), qs = De && !z.value && !!J.value;
          return m`
          <button type="button" data-metric=${F} data-band-focus=${F} class="metric" data-opening=${z.opening ?? f}
            style=${te({ "--measure-color": z.comfort })}
            data-opening-entity=${F.startsWith("opening:") ? P[0] : f}
           title=${me ? `${j} · Tendance ${Wi}` : j}
          data-variant=${J.kind}
           aria-label=${me ? `${j} · Tendance ${Wi}` : j} ?disabled=${c || !P.length}
           @click=${(Ns) => P.length === 1 ? this.moreInfo(P[0], V) : this.panel.details("room", Ns.currentTarget)}>
           <span class="metric-body" ?data-emphasis=${p.has(F)} aria-hidden="true">
             ${qs ? m`<span class="value ambient-unavailable">Indisp.</span>` : ge(J, !1, "", De)}
             ${me ? Cn(me) : f}
           </span>
           ${J.value && F === "show_temperature" ? this.graph("temperature") : J.value && F === "show_humidity" ? this.graph("humidity") : f}
        </button>`;
        }
      });
    }
    for (const z of o) {
      if (z === u && _) continue;
      const P = z === A && v, j = this.climateContents(z);
      if (j) {
        const { icon: U, name: et, width: Ce, targetWidth: Pe } = j;
        if (P || !U && !et && !Pe) continue;
        const De = Ce - j.nameWidth;
        d.push({
          key: "climate",
          width: Ce,
          minimum: U ? 44 : Math.max(44, Pe || Ce),
          alternatives: U && et && Pe ? [Ce, De] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (tt) => this.shortcut(z, tt, void 0, !1, !1, R.widths.get("climate") === De)
        });
        continue;
      }
      const H = z.readings.some((U) => U.inline && (U.kind === "setpoint" && (z.compactValue || z.compactRange) || U.kind === "equipment-temperature" && !U.automatic));
      if (P && !H) continue;
      const F = z.domain === "light" ? b !== f : P ? H : t.climate?.show_target_temperature !== !1 && de(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && de(t.climate.readings.current_temperature), V = z.domain === "climate" && z.readings.some((U) => U.inline && !U.automatic), ee = V || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      d.push({
        key: z.domain,
        minimum: P ? ee : 44,
        width: F ? z.domain === "climate" ? ee : 106 : 44,
        priority: z === u ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !P,
        render: (U) => this.shortcut(z, U && F || V, void 0, z !== r, P)
      });
    }
    if (_ && b !== f) {
      const z = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((P) => de(P) && (P.content || P.mode && P.mode !== "auto")) ? 106 : 62;
      d.push({
        key: "light-reading",
        minimum: z,
        width: z,
        priority: 7,
        render: () => b
      });
    }
    const M = e.metrics.some((z) => z.console), k = l.some((z) => z.commands.length || z.readings.length || !z.available && (z.domain === "light" ? t.lighting?.enabled !== !1 : t.climate?.enabled !== !1)), C = !d.length && !l.length && !M;
    if (C && !this.image) return f;
    const E = u && !c ? this.panel.feedback(u.id).message : void 0;
    !C && t.show_more !== !1 && d.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => m`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
         title="Détails" ?disabled=${c}
         @click=${(z) => this.panel.details(l[0]?.id ?? "room", z.currentTarget)}>…</button>` });
    const q = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((P) => P.field.startsWith("opening:"))) {
        const P = ["title", ...ki(t, !_), "more", "console"], j = new Map(
          e.metrics.filter((V) => V.legacyGroup).map((V) => [V.field, V.legacyGroup])
        ), H = (V) => {
          if (V === "light" || V === "light-reading") return "lighting";
          const ee = V.startsWith("opening:") ? j.get(V) ?? "openings" : V.startsWith("show_") ? V.slice(5) : V, U = t.indicator_order;
          return xi(ee) && U?.includes("openings") && !U.includes(ee) ? "openings" : ee;
        }, F = (V) => {
          const ee = H(V), U = j.get(V) ?? V.slice(5);
          return P.indexOf(ee) * 3 + (ee !== "openings" || U === "doors" ? 0 : U === "windows" ? 1 : 2);
        };
        d.sort((V, ee) => F(V.key) - F(ee.key));
      }
      const z = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return vn(n, z, d, !!this.image);
    };
    let R = q();
    if (v && A && !Ze(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !R.widths.has("climate") && t.show_more === !1 && !(u && R.widths.has(_ ? "title" : "light"))) {
      const z = d.findIndex((j) => j.key === "climate"), P = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => m`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${A.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${c}
          @click=${(j) => this.panel.details(A.id, j.currentTarget)}>Climat</button>`
      };
      z >= 0 ? d.splice(z, 1, P) : d.push(P), R = q();
    }
    const D = u && u !== r && !t.lighting?.tap_details && u.commands.some((z) => z.key === "on" || z.key === "off"), B = u && R.widths.has(_ ? "title" : "light") && (!D || !t.lighting?.disable_hold), Q = R.widths.has("climate") || R.widths.has("light-reading") || B;
    t.show_more === !1 && !Q && (M || k) && (d.push({ key: "console", minimum: 44, width: 72, priority: 0, fallback: !0, render: (z) => m`
        <button type="button" class="console-access" data-band-focus="console" aria-label=${M ? "Ouvrir la console de la pièce" : "Commandes de la pièce"}
          aria-haspopup="dialog" ?disabled=${c}
          @click=${(P) => this.panel.details(M ? "room" : l[0]?.id ?? "room", P.currentTarget)}>
           ${z ? M ? "Détails" : "Réglages" : M ? "Infos" : "Régler"}
        </button>` }), R = q());
    const { side: ne, overlay: se, padding: he, blockPadding: Qe, size: le } = R, wt = !this.image && t.band !== "side" && n.width >= 225 && vn({ width: n.width, height: 104 }, t.band, d, !1).rows.length === 2, I = new Map(R.widths);
    for (const z of R.rows) {
      let P = (ne ? le : n.width) - 2 * he - 3 * (z.length - 1) - z.reduce((j, H) => j + (H === "title" ? d.find((F) => F.key === H).preferred : R.widths.get(H)), 0);
      for (const j of ["show_temperature", "show_humidity"]) {
        if (!z.includes(j)) continue;
        const H = R.widths.get(j), F = Math.max(0, (h.get(j)?.() ?? 1 / 0) - H);
        F <= Math.max(0, P) && (p.add(j), R.widths.set(j, H + F), P -= F);
      }
    }
    const K = (z) => {
      const P = d.find((H) => H.key === z), j = R.widths.get(z);
      return m`<div class=${z === "title" ? "band-identity" : "cell"} data-band-group=${z}
        style=${te({ width: `${j}px` })}>${P.render(j === P.width)}</div>`;
    }, pe = m`<div class="room-summary">
      ${_ ? m`<strong>${_}</strong>` : f}
       ${e.metrics.map(({ description: z, ids: P, history: j }) => m`
        ${P.length === 1 ? f : m`<span>${z}</span>`}
        ${P.map((H) => ft(H, m`
           <button type="button" ?disabled=${c} @click=${() => this.moreInfo(H, j)}>
            ${P.length === 1 ? z : H}
          </button>`))}`)}
    </div>`;
    return m`
      ${this.image ? m`<div class="art" style=${te({
      bottom: !ne && !se ? `${bs}px` : void 0,
      right: ne ? `${Fi(n.width)}px` : void 0
    })}>${aa(this.image, this.lights)}</div>` : f}
       ${R.rows.length ? m`<div class="band" ?data-side=${ne} ?data-overlay=${se} ?data-immersive=${!!this.image}
        ?data-two-rows=${wt}
        style=${te({
      "--lamp": e.iconColor,
      width: ne ? `${le}px` : void 0,
      height: ne ? void 0 : `${le}px`,
      padding: `${Qe}px ${he}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(R, n)}
        ${R.rows.map((z) => {
      const P = z.filter((j) => j !== "title");
      return m`<div class="band-row">
            ${z.includes("title") ? K("title") : f}
            ${P.length ? m`<div class="band-indicators">${Se(P, (j) => j, K)}</div>` : f}
          </div>`;
    })}
        <span class="sr-only" role="status">${E}</span>
       </div>` : f}
      ${this.panel.render(
      l,
      c,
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
    return Wn("Noctis Room Card", m`
      ${e?.illumination && this.config ? m`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${te({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : f}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : f}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? m`<div class="heading-probe" style=${te({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? m`<b>${e.title}</b>` : f}${e.area ? m`<small>${e.area}</small>` : f}
          </div>` : f}
          ${e?.metrics.map(({ field: s, variants: o, sizing: a }) => (a ?? o).map((r) => m`
            <div class="metric-body" data-probe-metric=${s}>${ge(r, !0)}</div>
            ${this.compact && (s === "show_temperature" || s === "show_humidity") ? m`<div class="metric-body" data-emphasis data-probe-metric=${s}>${ge(r, !0, "", !0)}</div>` : f}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? m`
        <div class="content" style=${te({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + Y.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? m`<h2 title=${e.title ?? ""}>${e.title}</h2>` : f}
          ${t.showArea ? m`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : f}
          ${t.visible.length ? m`
            <ul class="metrics" role="list" style=${te({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: o }) => {
      const a = e.metrics[s], r = a.variants[o];
      return m`
                   <li class="metric" data-metric=${a.field} data-variant=${r.kind} data-opening=${a.opening ?? f}
                      style=${te({ "--measure-color": a.comfort })}
                      data-opening-entity=${a.field.startsWith("opening:") ? a.ids[0] : f}
                      title=${a.description}>
                     <div class="metric-body" aria-hidden="true">${ge(r, !1, "", a.field === "show_temperature" || a.field === "show_humidity")}
                       ${a.field === "show_temperature" && this.temperatureTrend.direction ? m`
                           ${Cn(this.temperatureTrend.direction)}` : f}
                     </div>
                    <span class="sr-only">${a.description}</span>
                  </li>`;
    })}
            </ul>
          ` : f}
        </div>
      ` : f}
      ${!this.compact && n && this.controls ? m`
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
      ` : f}
    `);
  }
  static styles = [Di, Bn, ra, Ta, ve`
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
  `, ba, ja];
}
function xe(i) {
  return Object.entries(i).map(([e, t]) => m`<option value=${e}>${t}</option>`);
}
function L(i) {
  return i.currentTarget.value;
}
class Ha extends Me {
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
  trend = new Ti(() => this.requestUpdate());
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
        ce[0],
        t,
        T(this.hass?.areas, e.area),
        Si(this.hass, e.area),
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
    return this.hass && customElements.get("ha-selector") ? m`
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
  picker(e, t, n, s, o, a = !0, r, l) {
    const u = (w) => typeof r == "string" ? w === r : r?.has(w), c = ui(this.hass, t, this.config?.area).filter((w) => !u(w.id)), d = c.filter((w) => w.local && w.matching), h = typeof t != "string" && ys(t, Si(this.hass, this.config?.area)), p = typeof t != "string" && Mi(t, T(this.hass?.areas, this.config?.area)), g = t === "light" || t === "climate", y = g ? $t(this.hass, this.config?.area).filter((w) => w.startsWith(`${t}.`)) : t === "opening" ? ws(this.hass, this.config?.area) : [], $ = t === "opening" ? y : d.map((w) => w.id), x = g ? Ut(this.hass, this.config?.area, t).filter((w) => !u(w)) : p ? [p] : $.length === 1 ? $ : [], _ = n ?? (a ? x : []), b = this.searches.get(e) ?? "", A = this.advanced.has(e), v = c.filter((w) => !_.includes(w.id) && (A || w.matching) && w.label.toLowerCase().includes(b.toLowerCase()));
    return m`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !p && h ? m`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : f}
      ${n === void 0 && p ? m`<small>Référence définie dans Home Assistant.</small>` : f}
      ${n === void 0 && !p && a && (g ? y.length : $.length) > 1 ? m`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : f}
      ${l ? f : _.length ? _.map((w) => m`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${c.find((S) => S.id === w)?.label ?? w}</span>
        <button type="button" aria-label=${`Retirer ${w}`} @click=${() => o(_.filter((S) => S !== w))}>×</button>
      </div>`) : m`<small>Aucune sélection</small>`}
      ${c.length > 10 || b ? m`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${G(b)} @input=${(w) => {
      this.searches.set(e, L(w)), this.requestUpdate();
    }}>` : f}
      <select aria-label=${e} data-value="" @change=${(w) => {
      const S = L(w);
      v.some((M) => M.id === S) && (this.searches.delete(e), o(s ? [..._, S] : [S]));
    }}><option value="">${s ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((w) => m`<optgroup label=${w ? "Dans la zone" : "Autres entités"}>
          ${v.filter((S) => S.local === w).slice(0, 100).map((S) => m`<option value=${S.id}>${S.label}</option>`)}
        </optgroup>`)}
      </select>
      ${v.length > 100 ? m`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : f}
      ${a && n !== void 0 ? m`<button type="button" @click=${() => o(void 0)}>Suivre la zone</button>` : f}
      ${c.some((w) => !w.matching) ? this.checkbox("Avancé : inclure les entités atypiques", A, (w) => {
      w ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : f}
      ${l ?? f}
    </div>`;
  }
  category(e, t, n, s) {
    return m`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${G(t)}
          @change=${(o) => n(o.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? s : f}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = $s(this.hass, e), n = ms(e), s = !n.length && !!e.openings, o = e.openings?.enabled ?? (!!e.openings || n.some((h) => Tt(e, h) && W(e.metrics?.[h.key]) && e.metrics?.[h.key]?.opening_visibility !== "hidden")), a = (h) => this.changeConfig({ ...e, openings: { ...e.openings, items: h } }), r = new Set(n.flatMap(({ key: h }) => e.metrics?.[h]?.entities ?? [])), l = ui(this.hass, "opening", e.area), u = new Map(t.map((h) => [h.entity, h])), c = (h) => a(h?.map((p) => u.get(p) ?? { entity: p })), d = m`<strong>Ouvertures configurées</strong>${Se(t, ({ entity: h }) => h, (h, p) => {
      const { entity: g } = h, y = l.find((_) => _.id === g)?.label ?? g, $ = (_) => a(t.map((b) => b === h ? { ...h, ..._ } : b)), x = (_) => {
        const b = [...t], A = p + _;
        A < 0 || A >= b.length || ([b[p], b[A]] = [b[A], b[p]], a(b.map((v) => ({ ...v, legacy_group: void 0 }))));
      };
      return m`<details class="opening-entry" data-entity=${g}>
        <summary>${y}</summary>
        <fieldset>
          <label>Type
            <select data-value=${h.type ?? "auto"}
              @change=${(_) => $({ type: L(_) })}>
              ${xe({ auto: "Automatique", ...Object.fromEntries(Object.entries(Be).map(([_, b]) => [_, b.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${h.type === "custom" ? m`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([_, b]) => this.selector(
        b,
        { icon: {} },
        h[_],
        (A) => $({ [_]: typeof A == "string" ? A.trim() : void 0 }),
        () => m`<label>${b}<input .value=${G(h[_] ?? "")} placeholder="mdi:door"
                @change=${(A) => $({ [_]: L(A).trim() })}></label>`
      ))}
          ` : f}
          <label>Affichage
            <select data-value=${h.visibility ?? "always"}
              @change=${(_) => $({ visibility: L(_) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${y}`} aria-disabled=${String(p === 0)} @click=${() => x(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${y}`} aria-disabled=${String(p === t.length - 1)} @click=${() => x(1)}>↓</button>
            <button type="button" aria-label=${`Retirer ${y}`} @click=${() => a(t.filter((_) => _ !== h))}>Retirer</button>
          </div>
        </fieldset>
      </details>`;
    })}`;
    return this.category("Ouvertures", o, (h) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: h } }), m`
      ${o ? m`<fieldset aria-label="Ouvertures">
        ${this.picker(
      "Ajouter une ouverture",
      "opening",
      s ? e.openings?.items?.map((h) => h.entity) : t.map((h) => h.entity),
      !0,
      c,
      s,
      r,
      t.length ? d : void 0
    )}
        ${n.length ? m`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((h) => {
      const p = e.metrics?.[h.key], g = [...new Set(p?.entities)], $ = Tt(e, h) && W(p) && p?.opening_visibility !== "hidden" && p?.mode !== "console" && g.length > 0 && g.every((_) => !u.has(_)), x = () => {
        const _ = p?.opening_icon && bt[p.opening_icon], b = g.map((k) => ({
          entity: k,
          type: "custom",
          icon: _ && _.closed || p?.icon?.trim() || h.inactiveIcon,
          open_icon: _ && _.open || p?.icon?.trim() || h.icon,
          visibility: p?.opening_visibility === "open" ? "open" : "always",
          legacy_group: h.key
        })), A = { ...e.metrics };
        delete A[h.key];
        const v = ki(e), w = (k) => {
          const C = k.legacy_group, E = !C || e.indicator_order?.includes("openings") && !e.indicator_order.includes(C);
          return v.indexOf(E ? "openings" : C) * 3 + (C === "doors" ? 0 : C === "windows" ? 1 : 2);
        }, S = [...t, ...b].sort((k, C) => w(k) - w(C)), M = {
          ...e,
          [h.field]: void 0,
          metrics: A,
          openings: { ...e.openings, items: S }
        };
        delete M[h.field], this.changeConfig(M);
      };
      return m`${this.renderMetric(e, h)}
              ${$ ? m`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${x}>Séparer : ${h.label}</button>` : f}`;
    })}
        </fieldset></details>` : f}
      </fieldset>` : f}
    `);
  }
  renderMetric(e, t) {
    const { key: n, label: s, field: o } = t, a = e.metrics?.[n], r = Tt(e, t) && W(a) && a?.opening_visibility !== "hidden", l = a?.mode ?? "icon";
    return this.category(s, r, (u) => {
      const c = { ...a };
      u && (delete c.visible, c.mode === "hidden" && delete c.mode, c.opening_visibility === "hidden" && delete c.opening_visibility), this.changeConfig({ ...e, [o]: u, ...u && a ? { metrics: { ...e.metrics, [n]: c } } : {} });
    }, m`${r ? m`<fieldset aria-label=${s}>
      ${this.picker(s, t, a?.entities, !0, (u) => this.changeMetric(n, "entities", u))}
      <label>Afficher
        <select data-value=${a?.active_only || a?.opening_visibility === "open" ? "open" : "always"}
          @change=${(u) => n === "presence" ? this.changeMetric(n, "active_only", L(u) === "open") : this.changeMetric(n, "opening_visibility", L(u))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${l !== "value" ? m`<details><summary>Avancé</summary><fieldset>
             ${n === "doors" || n === "windows" ? m`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${a?.opening_icon ?? ""} @change=${(u) => {
      this.changeMetric(n, "opening_icon", L(u) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(bt).map(([u, c]) => m`<option value=${u}>${c.label}</option>`)}
                 </select>
               </label>` : f}
        ${a?.opening_icon ? f : this.selector(
      "Icône personnalisée",
      { icon: {} },
      a?.icon,
      (u) => this.changeMetric(n, "icon", typeof u == "string" && u.trim() || void 0),
      () => m`<label>Icône personnalisée<input .value=${G(a?.icon ?? "")} placeholder=${t.icon}
            @change=${(u) => this.changeMetric(n, "icon", L(u).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : f}
    </fieldset>` : f}`);
  }
  precisionSelection(e) {
    return m`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(L(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => m`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  checkbox(e, t, n) {
    return m`
      <label><input type="checkbox" .checked=${G(t)}
          @change=${(s) => n(s.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [ce[0], ce[1]], n = e.ambient_enabled !== !1, s = e.ambient_device, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
    for (const [b, A] of Object.entries(this.hass?.entities ?? {})) {
      if (!b.startsWith("sensor.") || !A?.device_id || A.hidden || A.entity_category) continue;
      const v = T(this.hass?.states, b);
      (!v || !v.attributes.device_class && ["unknown", "unavailable"].includes(v.state)) && a.add(A.device_id);
    }
    const r = t.map((b) => ui(this.hass, b, e.area).filter((A) => {
      const v = T(this.hass?.entities, A.id);
      if (!A.matching || v?.hidden || v?.entity_category) return !1;
      const w = v?.device_id, S = T(this.hass?.devices, w);
      return w && S && o.set(w, S.name_by_user || S.name || w), !0;
    })), l = r.map((b) => b.filter((A) => !s || T(this.hass?.entities, A.id)?.device_id === s)), u = (b) => {
      const A = { ...e.metrics }, v = { ...e, metrics: A, ambient_device: b || void 0 };
      if (b) for (const [w, S] of t.entries()) {
        const M = r[w].filter((C) => T(this.hass?.entities, C.id)?.device_id === b).map((C) => C.id), k = A[S.key];
        A[S.key] = { ...k, entities: M.length === 1 && !a.has(b) ? M : [] }, v[S.field] = M.length > 0, M.length && !W(k) && (A[S.key] = { ...A[S.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(v);
    }, c = (b) => e[`show_${b}`] !== !1 && W(e.metrics?.[b]), d = e.history ?? {}, h = (b) => this.changeConfig({ ...e, history: { ...d, ...b } }), p = t.filter(({ key: b }) => c(b) && e.metrics?.[b]?.mode !== "console"), g = d.style && d.style !== "off" && p.some(({ key: b }) => d[b] !== !1), y = d.profile ?? "custom", $ = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, x = e.background?.cozy && $[e.background.cozy], _ = (b, A) => {
      const [v, w] = Et(d, b);
      return m`${["min", "max"].map((S, M) => m`<label>${A} · ${M ? "maximum" : "minimum"} (${b === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${G(String(M ? w : v))}
          @change=${(k) => {
        const C = k.target, E = C.valueAsNumber;
        if (!Number.isFinite(E) || (M ? E <= v : E >= w) || b === "humidity" && (E < 0 || E > 100)) {
          C.value = String(M ? w : v), C.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), C.reportValidity(), C.setCustomValidity("");
          return;
        }
        h({ [`${b}_${S}`]: E });
      }}></label>`)}`;
    };
    return this.category("Ambiance intérieure", n, (b) => this.changeConfig({ ...e, ambient_enabled: b }), m`
      <fieldset>
        <label>Appareil de mesure<select data-value=${s ?? ""} @change=${(b) => u(L(b))}>
          <option value="">Zone ou sélection manuelle</option>
          ${s && !o.has(s) ? m`<option value=${s}>Appareil indisponible</option>` : f}
          ${Array.from(o, ([b, A]) => m`<option value=${b}>${A}</option>`)}
        </select></label>
        ${t.map(({ key: b, field: A, label: v }, w) => {
      const S = e.metrics?.[b], M = S?.entities, k = l[w], C = M?.[0];
      return s && !k.length && !C ? f : m`${this.checkbox(`Afficher ${w ? "l’humidité" : "la température"}`, c(b), (E) => {
        const q = { ...S };
        E && (delete q.visible, q.mode === "hidden" && delete q.mode), this.changeConfig({ ...e, [A]: E, ...S ? { metrics: { ...e.metrics, [b]: q } } : {} });
      })}
          ${c(b) && !(s && k.length === 1 && C === k[0].id) ? m`<label>${v}<select aria-label=${v} data-value=${C ?? (M || s ? "-" : "")}
            @change=${(E) => {
        const q = L(E);
        this.changeMetric(b, "entities", q === "-" ? [] : q ? [q] : void 0);
      }}>
            ${s ? f : m`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${C && !k.some((E) => E.id === C) ? m`<option value=${C}>${C} · à vérifier</option>` : f}
            ${k.map((E) => m`<option value=${E.id}>${E.local ? "Zone · " : ""}${E.label}</option>`)}
          </select></label>
          ${!C && s && a.has(s) ? m`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !C && (s ? k.length > 1 : !M && k.filter((E) => E.local).length > 1 && !Mi(t[w], T(this.hass?.areas, e.area))) ? m`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : f}` : f}`;
    })}
        ${p.some((b) => b.key === "temperature") ? m`
          ${this.checkbox(
      "Afficher la tendance thermique",
      (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
      (b) => this.changeMetric("temperature", "show_trend", b)
    )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? m`<small role="status">${this.trend.reason}</small>` : f}` : f}
        ${p.length ? m`<label>Historique graphique<select data-value=${d.style ?? "off"}
          @change=${(b) => h({ style: L(b) })}>${xe(Qn)}</select></label>
          ${d.style && d.style !== "off" ? m`
            ${p.map(({ key: b, label: A }) => m`<div class="history-option">
              ${this.checkbox(`Historique · ${A}`, d[b] !== !1, (v) => h({ [b]: v }))}
              ${d[b] !== !1 && d.coloring !== "comfort" ? m`<input type="color" aria-label=${`Couleur · ${A}`} .value=${d[`${b}_color`] ?? es[b]}
                @input=${(v) => h({ [`${b}_color`]: L(v) })}>` : f}</div>`)}
          ` : f}
          ${g && ns(d.style) ? m`
            <label>Largeur<select aria-label="Largeur" data-value=${d.width ?? "card"}
              @change=${(b) => h({ width: L(b) })}>${xe(ts)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${d.layout ?? "overlay"}
              @change=${(b) => h({ layout: L(b) })}>${xe(is)}</select></label>
            ${this.checkbox("Différencier les courbes", !!d.differentiate, (b) => h({ differentiate: b }))}
          ` : f}
          ${g ? m`<label>Coloration<select data-value=${d.coloring ?? "fixed"}
            @change=${(b) => h({ coloring: L(b) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>` : f}
          ${this.checkbox("Colorer également les valeurs actuelles", !!d.color_values, (b) => h({ color_values: b }))}
          ${d.color_values || g && d.coloring === "comfort" ? m`
            <label>Profil de confort<select data-value=${y} @change=${(b) => h({ profile: L(b) })}>
              ${Object.entries(Dt).map(([b, [A]]) => m`<option value=${b}>${A}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${Et(d, "temperature").join(" à ")} °C · ${Et(d, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!d.profile && x ? m`<small>Suggestion d’après l’illustration : ${Dt[x][0]}.</small>` : f}
            ${y === "custom" ? m`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${p.filter(({ key: b }) => d.color_values || d[b] !== !1).map(({ key: b, label: A }) => _(b, A))}
            </fieldset></details>` : f}` : f}
          ${g ? m`
            <label>Période<select data-value=${d.period ?? 6} @change=${(b) => h({ period: Number(L(b)) })}>
              ${[3, 6, 12, 24].map((b) => m`<option value=${b}>${b} h</option>`)}</select></label>
            <label>Opacité · ${d.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(d.opacity ?? 42)}
              @input=${(b) => h({ opacity: Number(L(b)) })}></label>` : f}` : f}
      </fieldset>`);
  }
  equipment(e, t) {
    const n = t === "lighting", s = e[t], o = !!s && s.enabled !== !1, a = s?.information ?? o, r = e.lighting ?? {}, l = e.climate ?? {}, u = Ze(l), c = (k) => {
      const C = { enabled: o, information: a, ...s, ...k };
      !n && !s && (C.auto_entity = !0);
      for (const E of Object.keys(C)) C[E] === void 0 && delete C[E];
      this.changeConfig({ ...e, [t]: C });
    }, d = Ut(this.hass, e.area, "climate"), h = l.entity ?? (l.auto_entity && d.length === 1 ? d[0] : void 0), p = T(this.hass?.states, h), { modes: g, single: y, range: $, on: x, off: _ } = zs(p), b = y || $, A = {
      band_icon: a && u.band_icon,
      band_name: a && u.band_name,
      band_targets: a && u.band_targets
    }, v = (k) => {
      const C = { ...A, ...k };
      c({ ...C, display: void 0, information: !0 });
    }, w = Ui(this.hass, e.area, r).map(({ id: k }) => Cs(T(this.hass?.states, k))), S = n ? m`
      ${this.picker(
      "Éclairage global",
      "light",
      r.global_entity ? [r.global_entity] : [],
      !1,
      (k) => c({ global_entity: k?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      r.entities,
      !0,
      (k) => c({ entities: k }),
      !0,
      r.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      l.entity ? [l.entity] : l.auto_entity ? void 0 : [],
      !1,
      (k) => c({ entity: k?.[0], auto_entity: k === void 0 })
    ), M = o || a;
    return this.category(
      n ? "Éclairage" : "Chauffage et climatisation",
      M,
      (k) => c({ information: k, enabled: !1, ...!n && k && u.explicit && !u.band_icon && !u.band_name && !u.band_targets ? { band_icon: !0 } : {} }),
      m`
      <fieldset>
        ${S}
        ${n ? m`<label>Affichage<select data-value=${a ? r.display ?? "both" : "hidden"}
          @change=${(k) => c({
        information: L(k) !== "hidden",
        display: L(k) === "hidden" ? r.display : L(k)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : m`
          ${this.checkbox("Afficher l’icône du mode", A.band_icon, (k) => v({ band_icon: k }))}
          ${this.checkbox("Afficher le nom du mode", A.band_name, (k) => v({ band_name: k }))}
          ${b || A.band_targets || !p ? this.checkbox(
        "Afficher les consignes",
        A.band_targets,
        (k) => v({ band_targets: k })
      ) : f}
          ${A.band_icon || A.band_name || A.band_targets ? this.checkbox(
        "Masquer lorsque l’équipement est arrêté",
        !!l.hide_icon_when_off,
        (k) => v({ hide_icon_when_off: k })
      ) : f}`}
        ${this.checkbox("Commandes", o, (k) => c({ enabled: k }))}
        ${o ? n ? m`
          ${Object.entries(cs).map(([k, C]) => {
        const E = k;
        return E === "show_power" || w.some((q) => q?.[E]) ? this.checkbox(
          C,
          r[E] !== !1,
          (q) => c({ [E]: q })
        ) : f;
      })}
          ${r.show_power !== !1 && (r.global_entity || a && w.length === 1) ? m`
            <label>Appui<select data-value=${r.tap_details ? "details" : "toggle"}
              @change=${(k) => c({ tap_details: L(k) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir les réglages</option>
            </select></label>
            ${r.tap_details ? f : this.checkbox(
        "Appui long : ouvrir les réglages",
        !r.disable_hold,
        (k) => c({ disable_hold: !k })
      )}` : f}
        ` : h ? m`
          ${Object.entries(ls).map(([k, C]) => {
        const E = k;
        return E === "show_setpoint" && b || E === "show_turn_on" && x || E === "show_turn_off" && (_ || g?.includes("off")) ? this.checkbox(C, l[E] !== !1, (q) => c({ [E]: q })) : f;
      })}
          ${g?.some((k) => Object.hasOwn(Ne, k)) ? m`<strong>Modes proposés</strong>` : f}
          ${Object.entries(Ne).filter(([k]) => g?.includes(k)).map(([k, C]) => this.checkbox(
        C,
        l.modes?.[k] !== !1,
        (E) => c({ modes: { ...l.modes, [k]: E } })
      ))}
        ` : f : f}
        ${a ? m`
          <details><summary>Avancé · détails</summary><fieldset>
            ${Object.entries(n ? ue : $e).map(([k, { label: C }]) => {
        if (n && k !== "power" && !w.some((D) => D?.[`show_${k}`]) || !n && (k === "target_temperature" && !b || !h || k === "current_temperature" && p?.attributes.current_temperature === void 0)) return f;
        const E = s?.readings ?? {}, q = T(E, k), R = (D) => c({ readings: { ...E, [k]: { ...q, ...D } } });
        return !n && (l.display || u.explicit) && k !== "current_temperature" ? f : m`${this.checkbox(C, W(q), (D) => R({ visible: D, mode: q?.mode === "hidden" ? void 0 : q?.mode }))}
                ${W(q) ? m`<label>Icône · ${C}
                  <input .value=${G(q?.icon ?? "")} placeholder="Par défaut"
                    @change=${(D) => R({ icon: L(D).trim() })}></label>` : f}`;
      })}
          </fieldset></details>
        ` : f}
      </fieldset>`
    );
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], s = Math.min(this.zoneIndex, n.length - 1), o = n[s], a = e.scene ? wi(e.scene) : e.url, r = (u) => t({
      ...e,
      zones: n.map((c, d) => d === s ? { ...c, ...u } : c)
    }), l = (u, c, d) => this.picker(u, "zone", c ? [c] : [], !1, (h) => {
      h?.[0] && d(h[0]);
    }, !1);
    return m`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? ft(n.length, l("Nouvelle source", void 0, (u) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: u, x: 50, y: 50, extent: 70, dynamic: u.startsWith("light.") }] });
    })) : f}
        ${o ? m`
          <label>Zone active<select data-value=${s} @change=${(u) => {
      this.zoneIndex = Number(L(u)), this.requestUpdate();
    }}>${n.map((u, c) => m`<option value=${c}>${c + 1} · ${u.entity}</option>`)}</select></label>
          ${l("Entité de la zone", o.entity, (u) => r({ entity: u }))}
          ${this.renderRoot.querySelector(".zones")?.open ? m`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(u) => {
      if (!u.detail) return;
      const c = u.currentTarget.getBoundingClientRect(), d = (h) => Math.min(100, Math.max(0, Math.round(h * 1e3) / 10));
      r({ x: d((u.clientX - c.left) / c.width), y: d((u.clientY - c.top) / c.height) });
    }}>
              <img alt="" src=${a ?? ""} referrerpolicy="no-referrer">
              ${n.map((u, c) => m`<b ?data-current=${c === s}
                style=${`left:${u.x}%;top:${u.y}%`}>${c + 1}</b>`)}
            </button>` : f}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([u, c]) => m`<label>${c} · ${o[u] ?? 100} %
              <input type="range" min=${u === "extent" ? 1 : 0} max=${u === "extent" ? 200 : 100} step=".1"
                .value=${String(o[u] ?? 100)}
                @input=${(d) => r({ [u]: d.target.valueAsNumber })}>
            </label>`)}
          ${o.layer ? f : m`
            ${o.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!o.dynamic,
      (u) => r({ dynamic: u })
    ) : f}
            <label>Teinte fixe ou de repli <input type="color" .value=${o.color ?? "#ffad56"}
              @change=${(u) => r({ color: L(u) })}></label>`}
          ${["mask", "layer"].map((u) => m`<label>${u === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${G(o[u] ?? "")}
              @change=${(c) => {
      const d = c.target;
      d.setCustomValidity(!d.value || Lt(d.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), d.reportValidity() && r({ mask: void 0, layer: void 0, [u]: d.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((u, c) => c !== s) })}>
            Supprimer cette zone</button>` : f}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = (a, r = !1) => {
      const l = { ...e };
      r && (l.mode = a ? "immersive" : "standard");
      const u = { ...t };
      delete u.url, delete u.scene, delete u.cozy, r && t.cozy !== a?.cozy && delete u.sources, a || u.zones?.length ? l.background = { ...u, ...a } : delete l.background, this.changeConfig(l);
    }, s = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, o = t.cozy;
    return m`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !o)}
            @click=${() => n(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(We).map((a) => m`
            <button type="button" aria-pressed=${String(o === a)}
              @click=${() => n({ cozy: a }, !0)}>
              <img alt="" loading="lazy" src=${jt(a)}>Cozy · ${a === "salon-rustique" ? "Salon rustique" : ut[a][0]}
            </button>`) : f}
        </div>
        ${o ? m`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${We[o].map((a, r) => {
      if (vi(o, r) === "binary_sensor") return f;
      const l = t.sources?.[r] || void 0, u = vi(o, r), c = (h) => typeof h == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(h) && h.startsWith(`${u}.`), d = (h) => {
        const p = We[o].map((g, y) => t.sources?.[y] ?? "");
        p[r] = c(h) ? h : "", n({ ...t, sources: p });
      };
      return ft(`${o}-${r}`, this.picker(
        a,
        u,
        l ? [l] : [],
        !1,
        (h) => d(h?.[0]),
        !1
      ));
    })}` : f}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(ut).map((a) => m`
              <button type="button" aria-pressed=${String(t.scene === a)}
                @click=${() => n({ scene: a }, !0)}>
                <img alt="" loading="lazy" src=${wi(a)}
                  @error=${(r) => {
      r.target.hidden = !0;
    }}>${ut[a][0]}
              </button>`) : f}
        </div></details>
        ${t.scene === "cozy" ? m`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : f}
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
    ].map(([a, r, l]) => m`
          <label>${r} · ${t[a] ?? l} %
            <input type="range" min=${a === "zoom" ? 100 : 0} max=${a === "zoom" ? 300 : 100}
              .value=${String(t[a] ?? l)}
              @input=${(u) => n({ ...t, [a]: u.target.valueAsNumber })}>
          </label>`) : f}
        ${t.scene || t.url ? m`
          ${this.checkbox(
      "Activer les zones sur cette image",
      t.interactive !== !1,
      (a) => n({ ...t, interactive: a })
    )}
          ${t.interactive === !1 ? f : this.zoneEditor(t, n)}
        ` : f}
      </fieldset>
    </details>`;
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && Ge(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !Ct(this.hass?.areas, e.area)), n = [...new Set(ki(e, t).map((o) => xi(o) ? "openings" : o))], s = (o, a) => {
      if (a < 0 || a >= n.length || n[a] === o) return;
      const r = n.filter((l) => l !== o);
      r.splice(a, 0, o), this.changeConfig({ ...e, indicator_order: r });
    };
    return m`<ol class="indicator-order">
          ${Se(n, (o) => o, (o, a) => m`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), xi(this.draggedGroup) || s(this.draggedGroup, a), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${Ve[o]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = o, r.dataTransfer?.setData("text/plain", Ve[o]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${Ve[o]}`} aria-disabled=${String(a === 0)}
                @click=${() => s(o, a - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${Ve[o]}`} aria-disabled=${String(a === n.length - 1)}
                @click=${() => s(o, a + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return f;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((c) => {
      const d = Ct(t, c);
      return d ? [{ id: c, name: d }] : [];
    }).sort((c, d) => c.name.localeCompare(d.name)), s = e.area && !Ct(t, e.area), { manual: o, ...a } = ds, r = e.background, l = r?.sources?.[4], u = (c) => {
      const d = We["salon-rustique"].map((h, p) => p === 4 ? c : r?.sources?.[p] ?? "");
      this.changeConfig({ ...e, background: { ...r, sources: d } });
    };
    return m`
      <div class="fields">
        <details open>
        <summary>Général</summary><fieldset>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (c) => this.changeText("area", typeof c == "string" ? c : ""),
      () => m`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(c) => this.changeText("area", L(c))}>
              <option value="">Aucune zone</option>
              ${s ? m`<option value=${e.area}>Zone indisponible</option>` : f}
              ${n.map(({ id: c, name: d }) => m`<option value=${c}>${d}</option>`)}
            </select>
            ${n.length === 0 ? m`<small>Aucune zone disponible.</small>` : f}
          `
    )}
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([c, d]) => this.checkbox(
      d,
      e[c] !== !1,
      (h) => this.changeConfig({ ...e, [c]: h })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${Ge(e)} @change=${(c) => this.changeConfig({
      ...e,
      room_icon: L(c)
    })}>${xe(hs)}</select>
        </label>
        ${Ge(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (c) => this.changeText("area_icon", typeof c == "string" ? c.trim() : ""),
      () => m`<label class="control">Icône personnalisée de la pièce
            <input .value=${G(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(c) => this.changeText("area_icon", L(c).trim())}>
          </label>`
    ) : f}
        ${e.show_name !== !1 ? m`
          <label for="name">Nom</label>
          <input id="name" .value=${G(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(c) => this.changeText("name", c.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${G(String(e.title_size ?? 24))}
              @change=${(c) => {
      const d = c.target;
      d.value && d.reportValidity() && this.changeConfig({ ...e, title_size: d.valueAsNumber });
    }}>
          </label>
        ` : f}

        ${!e.mode && !e.band && Te(e) === "standard" ? m`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? Ai}
          @change=${(c) => this.changeConfig({
      ...e,
      presentation: L(c)
    })}>
          ${xe(a)}
          ${e.presentation === "manual" ? m`<option value="manual">${o}</option>` : f}
        </select>` : f}
        </fieldset></details>
        <details><summary>Apparence</summary><fieldset>
        <label>Mode de la carte
          <select data-value=${Te(e)} @change=${(c) => {
      const d = L(c), h = e.background;
      this.changeConfig(d === "immersive" && !h?.cozy && !h?.url && !h?.scene ? { ...e, mode: d, background: { ...h, cozy: "salon" } } : { ...e, mode: d });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(c) => this.changeConfig({
      ...e,
      band: L(c)
    })}>${xe(us)}</select>
        </label>
        ${Te(e) === "standard" ? m`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(c) => this.changeConfig({
      ...e,
      illumination: L(c)
    })}>${xe(ps)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? m`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${G(String(e.illumination_intensity ?? 70))}
              @input=${(c) => this.changeConfig({
      ...e,
      illumination_intensity: c.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : f}
        ` : f}
        ${Ge(e) !== "none" ? this.checkbox(
      "Colorer l’icône selon l’éclairage",
      e.color_icon ?? e.lighting?.show_indicator ?? !0,
      (c) => this.changeConfig({ ...e, color_icon: c })
    ) : f}
        ${Te(e) === "immersive" ? this.gallery(e) : f}
        </fieldset></details>
        <details><summary>Équipements et informations</summary><fieldset>
          ${this.equipment(e, "lighting")}
          ${this.ambient(e)}
          ${this.renderOpenings(e)}
          ${this.equipment(e, "climate")}
          ${this.renderMetric(e, ce[2])}
          ${Te(e) === "immersive" && r?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!l || this.advanced.has("fire"), (c) => {
      c ? this.advanced.add("fire") : (this.advanced.delete("fire"), u("")), this.requestUpdate();
    }, m`<fieldset>${this.picker(
      "Foyer (capteur passif)",
      "binary_sensor",
      l ? [l] : [],
      !1,
      (c) => u(c?.[0] ?? ""),
      !1
    )}</fieldset>`) : f}
        </fieldset></details>
        <details><summary>Réglages avancés</summary><fieldset>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (c) => this.changeConfig({ ...e, show_more: c }))}
          <strong>Ordre des indicateurs</strong>${this.renderIndicatorOrder(e)}
          ${e.ambient_enabled !== !1 ? [ce[0], ce[1]].map(({ field: c, key: d, label: h }) => {
      const p = e.metrics?.[d];
      if (e[c] === !1 || !W(p)) return f;
      const g = p?.mode === "icon" || !p?.mode && d === "humidity";
      return m`<strong>${h}</strong>
              ${d === "temperature" ? this.precisionSelection(p?.precision) : f}
              ${this.checkbox(`Icône · ${h}`, g, (y) => this.changeMetric(d, "mode", y ? "icon" : "value"))}
              ${g ? this.selector(
        `Icône personnalisée · ${h}`,
        { icon: {} },
        p?.icon,
        (y) => this.changeMetric(d, "icon", typeof y == "string" ? y : void 0),
        () => m`<label>Icône personnalisée · ${h}<input .value=${G(p?.icon ?? "")}
                  @change=${(y) => this.changeMetric(d, "icon", L(y))}></label>`
      ) : f}`;
    }) : f}
        </fieldset></details>
      </div>
    `;
  }
  static styles = [Di, ve`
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
customElements.get(_i) || customElements.define(_i, Ha);
customElements.get(gt) || customElements.define(gt, Fa);
customElements.get(pi) || customElements.define(pi, Fo);
customElements.get(Ke) || customElements.define(Ke, Do);
const Bt = window.customCards ??= [];
Bt.some(({ type: i }) => i === gt) || Bt.push({
  type: gt,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
Bt.some(({ type: i }) => i === Ke) || Bt.push({
  type: Ke,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
