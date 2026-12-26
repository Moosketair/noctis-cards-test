function R(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function O(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function $t(i, e) {
  const t = O(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function xn(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const We = "noctis-laundry-card", ci = "noctis-laundry-card-editor", jt = ["wash", "rinse", "spin", "dry"], Si = [...jt, "running", "paused", "ready", "finished", "unload"], St = {
  wash: "Lavage",
  rinse: "Rinçage",
  spin: "Essorage",
  dry: "Séchage",
  running: "En cours",
  paused: "En pause",
  ready: "Au repos",
  finished: "Cycle terminé",
  unload: "À vider"
}, kn = { washer: "Lave-culotte", dryer: "Sèche-culotte" }, An = {
  show_background: "Fond Cozy",
  show_appliances: "Illustrations des machines",
  animate: "Animer les hublots"
}, li = {
  auto: "Automatique",
  minutes: "Minutes",
  seconds: "Secondes",
  hours: "Heures",
  days: "Jours",
  milliseconds: "Millisecondes",
  microseconds: "Microsecondes",
  clock: "Durée (H:MM:SS)",
  timestamp: "Date de fin (ISO 8601)"
}, Sn = { auto: "Automatique", below: "Sous les machines", beside: "À côté des machines" }, Mn = { dark: "Neutre foncé", light: "Neutre clair" };
function lt(i) {
  if (typeof i != "string") return;
  const e = i.trim().toLowerCase();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const di = {
  wash: ["wash", "washing", "lavage", "prewash", "pre_wash"],
  rinse: ["rinse", "rinsing", "rinçage"],
  spin: ["spin", "spinning", "essorage"],
  dry: ["dry", "drying", "séchage"],
  running: ["run", "running", "active", "in_progress", "en cours"],
  paused: ["pause", "paused", "en pause"],
  ready: ["idle", "ready", "prête"],
  finished: ["finish", "finished", "complete", "completed", "terminé"],
  unload: []
}, Cn = new Map(Si.flatMap(
  (i) => di[i].map((e) => [e, i])
));
function Ss(i) {
  const e = lt(i);
  return e === void 0 ? void 0 : Cn.get(e);
}
function Ye(i, e) {
  if (i === void 0) return;
  const t = typeof i == "string" ? { entity: i } : i;
  if (!R(t) || typeof t.entity != "string" || !/^\w+\.\w+$/.test(t.entity.trim()))
    throw new Error(`${e} : indiquer une entité Home Assistant.`);
  if (t.attribute !== void 0 && (typeof t.attribute != "string" || !t.attribute.trim()))
    throw new Error(`${e}.attribute : indiquer un nom d’attribut.`);
  return { entity: t.entity.trim(), attribute: t.attribute?.trim() };
}
function Ms(i, e) {
  const t = /* @__PURE__ */ new Map();
  if (i === void 0) return Cn;
  if (!R(i)) throw new Error(`${e} : indiquer les correspondances d’états.`);
  for (const [n, s] of Object.entries(i)) {
    const a = Si.find((o) => o === n);
    if (!a || !Array.isArray(s))
      throw new Error(`${e}.${n} : utiliser une liste pour un état reconnu.`);
    for (const o of s) {
      const r = lt(o);
      if (!r || t.has(r))
        throw new Error(`${e}.${n} : chaque valeur doit être disponible et associée une seule fois.`);
      t.set(r, a);
    }
  }
  return t;
}
function ji(i, e) {
  if (!R(i)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = Ye(i.remaining, `${e}.remaining`), n = R(i.remaining) ? i.remaining.format : void 0, s = ui(li, n, "minutes", `${e}.remaining.format`);
  return {
    device: typeof i.device == "string" && i.device.trim() || void 0,
    status: Ye(i.status, `${e}.status`),
    phase: Ye(i.phase, `${e}.phase`),
    unload: Ye(i.unload, `${e}.unload`),
    remaining: t && { ...t, format: s },
    estimatedEnd: Ye(i.estimated_end, `${e}.estimated_end`),
    states: Ms(i.states, `${e}.states`)
  };
}
function ui(i, e, t, n) {
  if (e === void 0) return t;
  if (typeof e != "string" || !Object.hasOwn(i, e))
    throw new Error(`${n} : choisir une des valeurs ${Object.keys(i).join(", ")}.`);
  return e;
}
function Mt(i) {
  if (!R(i)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of Object.keys(An))
    if (i[e] !== void 0 && typeof i[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    washer: ji(i.washer ?? {}, "washer"),
    dryer: ji(i.dryer ?? {}, "dryer"),
    animate: i.animate !== !1,
    showBackground: i.show_background !== !1,
    showAppliances: i.show_appliances !== !1,
    readyLabel: (typeof i.ready_label == "string" ? i.ready_label.trim() : "") || St.ready,
    infoPosition: ui(Sn, i.info_position, "auto", "info_position"),
    finish: ui(Mn, i.finish, "dark", "finish")
  };
}
const wt = globalThis, Mi = wt.ShadowRoot && (wt.ShadyCSS === void 0 || wt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ci = /* @__PURE__ */ Symbol(), Li = /* @__PURE__ */ new WeakMap();
let zn = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== Ci) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Mi && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = Li.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && Li.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const fe = (i) => new zn(typeof i == "string" ? i : i + "", void 0, Ci), ye = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, s, a) => n + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[a + 1], i[0]);
  return new zn(t, i, Ci);
}, Cs = (i, e) => {
  if (Mi) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), s = wt.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = t.cssText, i.appendChild(n);
  }
}, Fi = Mi ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return fe(t);
})(i) : i;
const { is: zs, defineProperty: Es, getOwnPropertyDescriptor: Ts, getOwnPropertyNames: Os, getOwnPropertySymbols: qs, getPrototypeOf: Is } = Object, Lt = globalThis, Hi = Lt.trustedTypes, Ns = Hi ? Hi.emptyScript : "", Rs = Lt.reactiveElementPolyfillSupport, tt = (i, e) => i, hi = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Ns : null;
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
} }, En = (i, e) => !zs(i, e), Ui = { attribute: !0, type: String, converter: hi, reflect: !1, useDefault: !1, hasChanged: En };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Lt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Pe = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Ui) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, n, t);
      s !== void 0 && Es(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: s, set: a } = Ts(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: s, set(o) {
      const r = s?.call(this);
      a?.call(this, o), this.requestUpdate(e, r, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Ui;
  }
  static _$Ei() {
    if (this.hasOwnProperty(tt("elementProperties"))) return;
    const e = Is(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(tt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(tt("properties"))) {
      const t = this.properties, n = [...Os(t), ...qs(t)];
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
      for (const s of n) t.unshift(Fi(s));
    } else e !== void 0 && t.push(Fi(e));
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
    return Cs(e, this.constructor.elementStyles), e;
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
      const a = (n.converter?.toAttribute !== void 0 ? n.converter : hi).toAttribute(t, n.type);
      this._$Em = e, a == null ? this.removeAttribute(s) : this.setAttribute(s, a), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, s = n._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const a = n.getPropertyOptions(s), o = typeof a.converter == "function" ? { fromAttribute: a.converter } : a.converter?.fromAttribute !== void 0 ? a.converter : hi;
      this._$Em = s;
      const r = o.fromAttribute(t, a.type);
      this[s] = r ?? this._$Ej?.get(s) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, s = !1, a) {
    if (e !== void 0) {
      const o = this.constructor;
      if (s === !1 && (a = this[e]), n ??= o.getPropertyOptions(e), !((n.hasChanged ?? En)(a, t) || n.useDefault && n.reflect && a === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: s, wrapped: a }, o) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), a !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [s, a] of this._$Ep) this[s] = a;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [s, a] of n) {
        const { wrapped: o } = a, r = this[s];
        o !== !0 || this._$AL.has(s) || r === void 0 || this.C(s, void 0, a, r);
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
Pe.elementStyles = [], Pe.shadowRootOptions = { mode: "open" }, Pe[tt("elementProperties")] = /* @__PURE__ */ new Map(), Pe[tt("finalized")] = /* @__PURE__ */ new Map(), Rs?.({ ReactiveElement: Pe }), (Lt.reactiveElementVersions ??= []).push("2.1.2");
const zi = globalThis, Bi = (i) => i, Ct = zi.trustedTypes, Wi = Ct ? Ct.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Tn = "$lit$", _e = `lit$${Math.random().toFixed(9).slice(2)}$`, On = "?" + _e, Ps = `<${On}>`, Oe = document, nt = () => Oe.createComment(""), st = (i) => i === null || typeof i != "object" && typeof i != "function", Ei = Array.isArray, Ds = (i) => Ei(i) || typeof i?.[Symbol.iterator] == "function", Vt = `[ 	
\f\r]`, Xe = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Vi = /-->/g, Gi = />/g, Se = RegExp(`>|${Vt}(?:([^\\s"'>=/]+)(${Vt}*=${Vt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Zi = /'/g, Ji = /"/g, qn = /^(?:script|style|textarea|title)$/i, In = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), p = In(1), Gt = In(2), ie = /* @__PURE__ */ Symbol.for("lit-noChange"), m = /* @__PURE__ */ Symbol.for("lit-nothing"), Ki = /* @__PURE__ */ new WeakMap(), Ee = Oe.createTreeWalker(Oe, 129);
function Nn(i, e) {
  if (!Ei(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Wi !== void 0 ? Wi.createHTML(e) : e;
}
const js = (i, e) => {
  const t = i.length - 1, n = [];
  let s, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = Xe;
  for (let r = 0; r < t; r++) {
    const l = i[r];
    let c, d, u = -1, h = 0;
    for (; h < l.length && (o.lastIndex = h, d = o.exec(l), d !== null); ) h = o.lastIndex, o === Xe ? d[1] === "!--" ? o = Vi : d[1] !== void 0 ? o = Gi : d[2] !== void 0 ? (qn.test(d[2]) && (s = RegExp("</" + d[2], "g")), o = Se) : d[3] !== void 0 && (o = Se) : o === Se ? d[0] === ">" ? (o = s ?? Xe, u = -1) : d[1] === void 0 ? u = -2 : (u = o.lastIndex - d[2].length, c = d[1], o = d[3] === void 0 ? Se : d[3] === '"' ? Ji : Zi) : o === Ji || o === Zi ? o = Se : o === Vi || o === Gi ? o = Xe : (o = Se, s = void 0);
    const f = o === Se && i[r + 1].startsWith("/>") ? " " : "";
    a += o === Xe ? l + Ps : u >= 0 ? (n.push(c), l.slice(0, u) + Tn + l.slice(u) + _e + f) : l + _e + (u === -2 ? r : f);
  }
  return [Nn(i, a + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class at {
  constructor({ strings: e, _$litType$: t }, n) {
    let s;
    this.parts = [];
    let a = 0, o = 0;
    const r = e.length - 1, l = this.parts, [c, d] = js(e, t);
    if (this.el = at.createElement(c, n), Ee.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = Ee.nextNode()) !== null && l.length < r; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(Tn)) {
          const h = d[o++], f = s.getAttribute(u).split(_e), y = /([.?@])?(.*)/.exec(h);
          l.push({ type: 1, index: a, name: y[2], strings: f, ctor: y[1] === "." ? Fs : y[1] === "?" ? Hs : y[1] === "@" ? Us : Ft }), s.removeAttribute(u);
        } else u.startsWith(_e) && (l.push({ type: 6, index: a }), s.removeAttribute(u));
        if (qn.test(s.tagName)) {
          const u = s.textContent.split(_e), h = u.length - 1;
          if (h > 0) {
            s.textContent = Ct ? Ct.emptyScript : "";
            for (let f = 0; f < h; f++) s.append(u[f], nt()), Ee.nextNode(), l.push({ type: 2, index: ++a });
            s.append(u[h], nt());
          }
        }
      } else if (s.nodeType === 8) if (s.data === On) l.push({ type: 2, index: a });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(_e, u + 1)) !== -1; ) l.push({ type: 7, index: a }), u += _e.length - 1;
      }
      a++;
    }
  }
  static createElement(e, t) {
    const n = Oe.createElement("template");
    return n.innerHTML = e, n;
  }
}
function Ve(i, e, t = i, n) {
  if (e === ie) return e;
  let s = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const a = st(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== a && (s?._$AO?.(!1), a === void 0 ? s = void 0 : (s = new a(i), s._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = s : t._$Cl = s), s !== void 0 && (e = Ve(i, s._$AS(i, e.values), s, n)), e;
}
class Ls {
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
    const { el: { content: t }, parts: n } = this._$AD, s = (e?.creationScope ?? Oe).importNode(t, !0);
    Ee.currentNode = s;
    let a = Ee.nextNode(), o = 0, r = 0, l = n[0];
    for (; l !== void 0; ) {
      if (o === l.index) {
        let c;
        l.type === 2 ? c = new Ge(a, a.nextSibling, this, e) : l.type === 1 ? c = new l.ctor(a, l.name, l.strings, this, e) : l.type === 6 && (c = new Bs(a, this, e)), this._$AV.push(c), l = n[++r];
      }
      o !== l?.index && (a = Ee.nextNode(), o++);
    }
    return Ee.currentNode = Oe, s;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class Ge {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, n, s) {
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    e = Ve(this, e, t), st(e) ? e === m || e == null || e === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : e !== this._$AH && e !== ie && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ds(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== m && st(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Oe.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = at.createElement(Nn(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const a = new Ls(s, this), o = a.u(this.options);
      a.p(t), this.T(o), this._$AH = a;
    }
  }
  _$AC(e) {
    let t = Ki.get(e.strings);
    return t === void 0 && Ki.set(e.strings, t = new at(e)), t;
  }
  k(e) {
    Ei(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, s = 0;
    for (const a of e) s === t.length ? t.push(n = new Ge(this.O(nt()), this.O(nt()), this, this.options)) : n = t[s], n._$AI(a), s++;
    s < t.length && (this._$AR(n && n._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = Bi(e).nextSibling;
      Bi(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Ft {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, s, a) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = a, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = m;
  }
  _$AI(e, t = this, n, s) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) e = Ve(this, e, t, 0), o = !st(e) || e !== this._$AH && e !== ie, o && (this._$AH = e);
    else {
      const r = e;
      let l, c;
      for (e = a[0], l = 0; l < a.length - 1; l++) c = Ve(this, r[n + l], t, l), c === ie && (c = this._$AH[l]), o ||= !st(c) || c !== this._$AH[l], c === m ? e = m : e !== m && (e += (c ?? "") + a[l + 1]), this._$AH[l] = c;
    }
    o && !s && this.j(e);
  }
  j(e) {
    e === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Fs extends Ft {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === m ? void 0 : e;
  }
}
class Hs extends Ft {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== m);
  }
}
class Us extends Ft {
  constructor(e, t, n, s, a) {
    super(e, t, n, s, a), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = Ve(this, e, t, 0) ?? m) === ie) return;
    const n = this._$AH, s = e === m && n !== m || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, a = e !== m && (n === m || s);
    s && this.element.removeEventListener(this.name, this, n), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Bs {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Ve(this, e);
  }
}
const Ws = { I: Ge }, Vs = zi.litHtmlPolyfillSupport;
Vs?.(at, Ge), (zi.litHtmlVersions ??= []).push("3.3.3");
const Gs = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const a = t?.renderBefore ?? null;
    n._$litPart$ = s = new Ge(e.insertBefore(nt(), a), a, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
const Ti = globalThis;
let ke = class extends Pe {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Gs(t, this.renderRoot, this.renderOptions);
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
ke._$litElement$ = !0, ke.finalized = !0, Ti.litElementHydrateSupport?.({ LitElement: ke });
const Zs = Ti.litElementPolyfillSupport;
Zs?.({ LitElement: ke });
(Ti.litElementVersions ??= []).push("4.2.2");
function Rn(i, e) {
  return p`
    <ha-card>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const Pn = ye`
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
`, Oi = ye`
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
function oe(i) {
  if (!R(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const mt = 6e4, Js = {
  min: "minutes",
  s: "seconds",
  h: "hours",
  d: "days",
  ms: "milliseconds",
  μs: "microseconds",
  µs: "microseconds"
}, Ks = {
  minutes: 1,
  seconds: 1 / 60,
  hours: 60,
  days: 1440,
  milliseconds: 1 / 6e4,
  microseconds: 1 / 6e7
};
function He(i, e) {
  const t = O(i, e?.entity), n = oe(t);
  if (!(!n || /^(unknown|unavailable)$/i.test(n)))
    return e?.attribute ? O(t?.attributes, e.attribute) : n;
}
function zt(i) {
  return typeof i == "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(i) ? Date.parse(i) : NaN;
}
function dt(i, e) {
  const t = O(i?.states, e.entity);
  if (!e.attribute) {
    if ((t?.attributes.device_class ?? O(i?.entities, e.entity)?.device_class) === "timestamp") return "timestamp";
    const a = t?.attributes.unit_of_measurement, o = typeof a == "string" ? O(Js, a.trim()) : void 0;
    if (o) return o;
  }
  const n = He(i?.states, e);
  if (Number.isFinite(zt(n))) return "timestamp";
  if (typeof n == "string" && /^\d+:[0-5]\d:[0-5]\d$/.test(n)) return "clock";
}
function Ys(i, e) {
  if (e === "clock") {
    const s = typeof i == "string" && /^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/.exec(i.trim());
    if (!s || s[1] && Number(s[2]) >= 60) return;
    const a = Number(s[1] ?? 0) * 60 + Number(s[2]) + Number(s[3]) / 60;
    return Number.isSafeInteger(Math.ceil(a)) ? a : void 0;
  }
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d+(?:\.\d+)?$/.test(i.trim()) ? Number(i) : NaN, n = t * Ks[e];
  return t >= 0 && Number.isSafeInteger(Math.ceil(n)) ? n : void 0;
}
function Xs(i, e, t) {
  const n = zt(He(i?.states, e));
  return n > t ? n : void 0;
}
function Qs(i, e, t, n) {
  const s = He(i?.states, e), a = e.format === "auto" ? dt(i, e) : e.format;
  if (!a) return {};
  if (a !== "timestamp") {
    const l = Ys(s, a);
    if (l === void 0) return {};
    const c = O(i?.states, e.entity), d = JSON.stringify([e.entity, e.attribute, a]), u = n?.duration?.key === d ? n.duration : void 0, h = zt(e.attribute ? c?.last_updated : c?.last_changed), f = u?.minutes === l;
    let y = h;
    f && (e.attribute || !Number.isFinite(h)) && Number.isFinite(u.measuredAt) && (y = u.measuredAt), !Number.isFinite(y) && u && !f && (y = t), n && (n.duration = { key: d, minutes: l, measuredAt: y });
    const g = y + l * mt;
    return {
      minutes: Math.ceil(l),
      end: y <= t && g > t && Number.isFinite(new Date(g).getTime()) ? g : void 0
    };
  }
  const o = zt(s);
  if (!Number.isFinite(o)) return { isTimestamp: !0 };
  const r = Math.max(0, o - t);
  return {
    isTimestamp: !0,
    minutes: Math.ceil(r / mt),
    end: r ? o : void 0,
    refreshIn: r ? r % mt || mt : void 0
  };
}
function ea(i, e, t) {
  const n = t?.locale?.language || "fr", s = t?.locale?.time_zone === "local" ? void 0 : t?.config?.time_zone, a = t?.locale?.time_format, o = a === "12" || a !== "24" && new Intl.DateTimeFormat(a === "system" ? void 0 : n, { hour: "numeric" }).resolvedOptions().hour12, r = new Intl.DateTimeFormat(n, { year: "numeric", month: "numeric", day: "numeric", timeZone: s }), l = r.format(e) === r.format(i), c = new Intl.DateTimeFormat(n, {
    hour: o ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: o ? "h12" : "h23",
    timeZone: s
  });
  if (l) return { time: c.format(i), date: void 0 };
  const d = new Intl.DateTimeFormat(n, { month: "numeric", day: "numeric", timeZone: s });
  return { time: c.format(i), date: d.format(i) };
}
const ta = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, ia = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, na = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, sa = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, Zt = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, ft = /\b(?:phase|progress|progression|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, Jt = /\b(?:cycle|programme?|program|laundry job)\b/, Kt = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, aa = /\b(?:estimated end|expected end|estimated finish|estimated completion|finish time|finish at|finishes at|end time|end at|completion time|expected completion|fin estimee|fin prevue|heure de fin|fin de cycle|fin du cycle)\b/, Yi = /\b(?:last|previous|derniere|dernier|debut|start)\b/, Yt = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, Xt = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, oa = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, ra = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function _t(i) {
  return typeof i == "string" ? i.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function Qt(i, e) {
  return e.some((t) => {
    const n = _t(t);
    return ta.test(n) || !sa.test(n) && (i === "washer" ? ia : na).test(n);
  });
}
function Dn(i, e) {
  const t = O(i?.entities, e), s = O(i?.states, e)?.attributes ?? {}, a = e.split(".", 1)[0], o = [e.slice(a.length + 1), t?.name, t?.translation_key, s.friendly_name];
  return { entry: t, attributes: s, domain: a, name: o };
}
function jn(i, e) {
  const { entry: t, attributes: n, domain: s, name: a } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(s)) return !1;
  const o = a.map(_t).join(" "), r = Object.keys(n).map(_t), l = n.device_class ?? t?.device_class, c = Array.isArray(n.options) && n.options.some((d) => oa.test(_t(d)));
  return i === "estimated_end" ? s === "sensor" && aa.test(o) && !Yi.test(o) && !Xt.test(o) : i === "remaining" ? r.some((d) => Kt.test(d)) ? !0 : Xt.test(o) ? !1 : Kt.test(o) || s === "timer" && Jt.test(o) || (l === "duration" || l === "timestamp" || ra.test(String(n.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(o) && !Yi.test(o) : i === "unload" ? r.some((d) => Yt.test(d)) || Yt.test(o) : Xt.test(o) || Kt.test(o) || Yt.test(o) ? !1 : i === "phase" ? c || ft.test(o) || r.some((d) => ft.test(d)) || Jt.test(o) && Zt.test(o) && s === "sensor" : c || Zt.test(o) || ft.test(o) || Jt.test(o) || r.some((d) => ft.test(d) || Zt.test(d));
}
function Ln(i, e, t) {
  const n = [.../* @__PURE__ */ new Set([...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])].map((l) => ({ id: l, ...Dn(i, l) })), s = new Set(n.filter(({ entry: l, name: c }) => l?.device_id && Qt(e, c)).map(({ entry: l }) => l.device_id)), a = Object.entries(i?.devices ?? {}).flatMap(([l, c]) => !c || c.entry_type === "service" ? [] : !s.has(l) && !Qt(e, [c.name_by_user, c.name, c.model, c.model_id]) ? [] : [l]), o = new Set(a), r = n.filter(({ entry: l, name: c }) => t ? l?.device_id === t : l?.device_id ? o.has(l.device_id) : Qt(e, c));
  return {
    devices: a,
    entities: (l) => r.filter((c) => jn(l, c) && (l !== "estimated_end" || dt(i, { entity: c.id }) === "timestamp")).map(({ id: c }) => c)
  };
}
function ca(i, e) {
  const t = new Set([e.status, e.phase, e.remaining].flatMap((a) => {
    const o = O(i?.entities, a?.entity)?.device_id;
    return o ? [o] : [];
  })), n = e.device ?? (t.size === 1 ? t.values().next().value : void 0);
  if (!n) return;
  const s = Object.entries(i?.entities ?? {}).flatMap(([a, o]) => o?.device_id === n && jn("estimated_end", Dn(i, a)) && dt(i, { entity: a }) === "timestamp" ? [{ entity: a }] : []);
  return s.length === 1 ? s[0] : void 0;
}
function Xi(i, e) {
  const t = lt(e);
  return t ? i.states.get(t) : void 0;
}
function Qi(i, e) {
  const t = O(i, e?.entity);
  return Date.parse((e?.attribute ? t?.last_updated : t?.last_changed) ?? "");
}
function la(i, e) {
  const t = Xi(i, He(e, i.status));
  if (!t) return "unavailable";
  const n = Xi(i, He(e, i.phase)), s = t === "running" && n === "finished" && !(Qi(e, i.phase) < Qi(e, i.status));
  if (t === "running" && !s)
    return jt.find((o) => o === n) ?? "running";
  const a = s || t === "ready" && n === "finished" ? "finished" : t;
  if (a !== "ready" && a !== "unload" && a !== "finished") return a;
  if (i.unload) {
    const o = lt(He(e, i.unload))?.normalize("NFD").replace(/\p{M}/gu, "");
    return o === "on" || o === "termine" ? "unload" : o === "off" || o === "vide" ? "ready" : o === "en cours" ? a === "finished" ? "finished" : "running" : a === "finished" ? "finished" : "unavailable";
  }
  return a;
}
function da(i, e, t = Date.now(), n) {
  const s = e?.connected === !1 ? "unavailable" : la(i, e?.states);
  if (s !== "running" && !jt.some((c) => c === s)) return { state: s };
  const a = i.remaining ? Qs(e, i.remaining, t, n) : {}, o = i.estimatedEnd ?? (a.isTimestamp ? void 0 : ca(e, i)), r = Xs(e, o, t) ?? a.end, l = Math.min(a.refreshIn ?? 1 / 0, r === void 0 ? 1 / 0 : r - t);
  return {
    state: s,
    ...a.minutes !== void 0 ? { minutes: a.minutes } : {},
    ...r !== void 0 ? { end: r } : {},
    ...Number.isFinite(l) ? { refreshIn: l } : {}
  };
}
function ua(i) {
  if (i < 60) return `${i} min`;
  const e = Math.floor(i / 60);
  return i % 60 === 0 ? `${e} h` : `${e} h ${String(i % 60).padStart(2, "0")}`;
}
const ha = ye`
  :host {
    --noctis-intrinsic-height: 184px;
    --noctis-laundry-wash: var(--info-color, var(--noctis-focus));
    --noctis-laundry-dry: var(--state-active-color, var(--success-color, var(--noctis-focus)));
    --noctis-laundry-unload: var(--warning-color, var(--noctis-focus));
    font: 14px/1.35 Roboto, system-ui, sans-serif;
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
    position: absolute;
    top: 50%;
    left: 0;
    /* Show at most the left 49% of the plate. The background appliances start at 64%. */
    width: max(205%, calc(100cqh * 1254 / 622));
    transform: translateY(-50%);
  }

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
    display: grid;
    grid-template: "name" max-content "info" 24px "timing" var(--time-height) / minmax(0, 1fr);
    align-content: center;
    justify-items: center;
    min-width: 0;
    min-height: 0;
    gap: 3px;
    padding: 5px 9px;
  }
  .band[data-pictures] section {
    grid-template: "name" max-content "picture" minmax(0, 1fr) "info" 24px "timing" var(--time-height) / minmax(0, 1fr);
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
    font-size: 15px;
    font-weight: 650;
    line-height: 1.25;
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
    font-size: 15px;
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
    font-size: 12px;
    line-height: var(--time-height);
    font-variant-numeric: tabular-nums;
    color: var(--noctis-muted);
    white-space: nowrap;
  }
  .timing[data-visible] { background: var(--noctis-surface); }
  .remaining {
    font-size: 16px;
    font-weight: 700;
    color: var(--noctis-text);
  }
  .band :is([data-state="wash"], [data-state="rinse"], [data-state="spin"], .washer[data-state="running"]) .phase {
    color: var(--noctis-laundry-wash);
  }
  .band :is([data-state="dry"], .dryer[data-state="running"]) .phase { color: var(--noctis-laundry-dry); }
  .band [data-state="unload"] .phase { color: var(--noctis-laundry-unload); }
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
  .band[data-lateral] .details:has(.estimated-end)::before { height: 100%; }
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
  @container (width <= 470px) {
    .band section { --time-height: 20px; padding: 5px; }
    .band[data-lateral] section { --phase-height: 32px; --time-height: 18px; }
    .picture-slot { --picture-limit: 77px; }
    .band[data-lateral] .picture-slot { --picture-limit: 62px; }
    .band[data-lateral] .washer .picture-slot { margin-inline-end: 10px; }
    .band[data-lateral] .dryer .picture-slot { margin-inline-start: 10px; }
    .machine-name { font-size: 14px; }
    .band[data-lateral][data-pictures] .machine-name { padding-inline: 2px; font-size: 13px; }
    .reading { font-size: 14px; }
    .band[data-lateral] .reading { font-size: 13px; line-height: 16px; }
    .band[data-lateral] [data-state="ready"] .reading {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      white-space: normal;
    }
    .timing { font-size: 11px; }
    .remaining { font-size: 14px; }
    .band[data-lateral][data-pictures] .end-date {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }

  .band[data-static] .window .drum { animation: none; }
  @media (prefers-reduced-motion: reduce) {
    .band .window .drum { animation: none; }
  }
`, pa = {
  ...St,
  unavailable: "Indisponible"
}, Ce = (i) => new URL(i, import.meta.url).href, ma = Ce("cozy-laundry-room.webp"), gt = [
  { side: "washer", image: Ce("cozy-laundry-wash.jpg"), plates: {
    dark: Ce("cozy-laundry-washer-dark.webp"),
    light: Ce("cozy-laundry-washer-light.webp")
  } },
  { side: "dryer", image: Ce("cozy-laundry-dry.jpg"), plates: {
    dark: Ce("cozy-laundry-dryer-dark.webp"),
    light: Ce("cozy-laundry-dryer-light.webp")
  } }
];
class fa extends ke {
  static styles = [Oi, Pn, ha];
  static getConfigElement() {
    return document.createElement(ci);
  }
  static getStubConfig() {
    return { type: `custom:${We}` };
  }
  config = Mt({});
  homeAssistant;
  observations = gt.map(() => ({}));
  readings = gt.map(() => ({ state: "unavailable" }));
  refreshTimer;
  isWide = !1;
  widthObserver = new ResizeObserver(([e]) => {
    const t = e.contentRect.width > 470;
    t !== this.isWide && (this.isWide = t, this.config.infoPosition === "auto" && this.requestUpdate());
  });
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.updateReadings(), (t?.locale?.language !== e?.locale?.language || t?.locale?.time_format !== e?.locale?.time_format || t?.locale?.time_zone !== e?.locale?.time_zone || t?.config?.time_zone !== e?.config?.time_zone) && this.requestUpdate();
  }
  setConfig(e) {
    this.config = Mt(e), this.updateReadings(), this.requestUpdate();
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
    this.clearRefresh(), this.widthObserver.disconnect(), super.disconnectedCallback();
  }
  clearRefresh() {
    window.clearTimeout(this.refreshTimer), this.refreshTimer = void 0;
  }
  updateReadings() {
    const e = Date.now(), t = gt.map(({ side: a }, o) => da(this.config[a], this.homeAssistant, e, this.observations[o]));
    t.some(({ state: a, minutes: o, end: r }, l) => a !== this.readings[l].state || o !== this.readings[l].minutes || r !== this.readings[l].end) && (this.readings = t, this.requestUpdate()), this.clearRefresh();
    const s = Math.min(...t.map((a) => a.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(s) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), Math.min(s, 2147483647)));
  }
  render() {
    const e = this.config.infoPosition === "beside" || this.config.infoPosition === "auto" && this.isWide, t = Date.now();
    return Rn("Buanderie", p`
      <div class="band" data-position=${this.config.infoPosition} data-finish=${this.config.finish}
        ?data-lateral=${e} ?data-pictures=${this.config.showAppliances} ?data-static=${!this.config.animate}>
        ${this.config.showBackground ? p`
          <div class="backdrop" aria-hidden="true"><img src=${ma} alt=""></div>
        ` : m}
        ${gt.map(({ side: n, image: s, plates: a }, o) => {
      const { state: r, minutes: l, end: c } = this.readings[o], d = c === void 0 ? void 0 : ea(c, t, this.homeAssistant), u = kn[n];
      return p`
            <section class=${n} data-state=${r} aria-labelledby=${`${n}-name`}>
              <h3 class="machine-name" id=${`${n}-name`}>${u}</h3>
              ${this.config.showAppliances ? p`
                <div class="picture-slot" aria-hidden="true">
                  <div class="picture">
                    <img class="plate" src=${a[this.config.finish]} alt="">
                    <div class="window ${n}" data-state=${r}>
                      <img class="drum" src=${s} alt="">
                    </div>
                  </div>
                </div>
              ` : m}
              <div class="details">
                <div class="info">
                  <p class="reading" title=${r === "ready" ? this.config.readyLabel : m}>
                    <span class="phase" aria-live="polite">${r === "ready" ? this.config.readyLabel : pa[r]}</span>
                  </p>
                </div>
                <p class="timing" ?data-visible=${l !== void 0 || d !== void 0}>
                  <span class="duration-slot" ?hidden=${!e && l === void 0}>${l === void 0 ? m : p`
                    <span class="remaining"><span class="sr-only">Temps restant </span>${ua(l)}</span>
                  `}</span>
                  ${e || l === void 0 || !d ? m : p`<span aria-hidden="true">·</span>`}
                  <span class="end-slot" ?hidden=${!e && !d}>${c === void 0 || !d ? m : p`
                    <time class="estimated-end" datetime=${new Date(c).toISOString()}
                      title=${d.date ? `Fin ${d.date} ${d.time}` : m}>Fin ${d.date ? p`<span class="end-date">${d.date} </span>` : m}${d.time}</time>
                  `}</span>
                </p>
              </div>
            </section>
          `;
    })}
      </div>
    `);
  }
}
const Et = ["status", "phase", "remaining", "unload"];
function en(i, e) {
  const t = O(i?.states, e)?.attributes.options;
  return Array.isArray(t) ? t : [];
}
function ei(i) {
  return jt.some((e) => i.includes(e));
}
function tn(i, e, t) {
  const n = {}, s = [];
  if (!t || !O(i?.devices, t)) return { preset: n, ambiguous: s };
  const a = Ln(i, e, t), o = (g) => en(i, g).map(Ss), r = a.entities("status").filter((g) => {
    const $ = o(g);
    return $.includes("ready") && $.includes("running") && !ei($);
  }), l = a.entities("status").filter((g) => {
    const $ = o(g);
    return $.includes("ready") && ei($);
  }), c = r.length ? r : l, d = a.entities("phase").filter((g) => !c.includes(g) && ei(o(g))), u = a.entities("remaining").flatMap((g) => {
    const $ = dt(i, { entity: g });
    return $ ? [{ id: g, format: $ }] : [];
  }), h = u.filter(({ format: g }) => g !== "timestamp"), f = (h.length ? h : u).map(({ id: g }) => g), y = Object.entries(i?.entities ?? {}).flatMap(([g, $]) => {
    if ($?.device_id !== t) return [];
    const _ = en(i, g).map(lt);
    return ["en cours", "terminé", "vidé"].every((x) => _.includes(x)) ? [g] : [];
  });
  for (const [g, $] of Object.entries({ status: c, phase: d, remaining: f, unload: y }))
    $.length > 1 && s.push(g), $.length === 1 && (n[g] = g === "remaining" ? { entity: $[0], format: "auto" } : $[0]);
  return { preset: n, ambiguous: s };
}
function ga(i, e, t) {
  const n = { ...i };
  e ? n.device = e : delete n.device;
  const s = new Set(Et.filter((a) => Array.isArray(i.detected_sources) && i.detected_sources.includes(a)));
  if (e !== i.device) {
    for (const a of s) delete n[a];
    s.clear();
  }
  for (const a of Et)
    n[a] !== void 0 || t[a] === void 0 || (n[a] = t[a], s.add(a));
  return s.size ? n.detected_sources = [...s] : delete n.detected_sources, n;
}
const ti = {
  status: "État du cycle",
  phase: "Phase du cycle",
  remaining: "Temps restant",
  estimated_end: "Fin estimée (facultative)",
  unload: "Signal de vidage"
}, ba = ["phase", "remaining", "estimated_end", "unload"], ii = (i) => ({
  select: { options: Object.entries(i).map(([e, t]) => ({ value: e, label: t })), mode: "dropdown" }
});
function Qe(i) {
  return typeof i == "string" ? i : R(i) && typeof i.entity == "string" ? i.entity : void 0;
}
class ya extends ke {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${We}` };
  }
  setConfig(e) {
    Mt(e), this.config = e;
  }
  machine(e) {
    const t = this.config[e];
    return R(t) ? t : {};
  }
  updateConfig(e) {
    try {
      Mt(e);
    } catch (t) {
      return this.error = t instanceof Error ? t.message : String(t), !1;
    }
    return this.error = void 0, this.config = e, xn(this, e), !0;
  }
  updateMachine(e, t, n) {
    const s = { ...this.machine(e) };
    if (n === void 0 ? delete s[t] : s[t] = n, Et.some((a) => a === t) && Array.isArray(s.detected_sources)) {
      const a = s.detected_sources.filter((o) => o !== t);
      a.length ? s.detected_sources = a : delete s.detected_sources;
    }
    return this.updateConfig({ ...this.config, [e]: s });
  }
  updateDevice(e, t) {
    const { preset: n } = tn(this.hass, e, t);
    this.updateConfig({ ...this.config, [e]: ga(this.machine(e), t, n) });
  }
  updateSource(e, t, n, s) {
    const a = this.machine(e)[t], o = typeof s == "string" && s.trim() ? n === "attribute" ? s : s.trim() : void 0;
    if (n === "entity" && (!o || !R(a))) {
      const l = o && t === "remaining" && a === void 0 ? { entity: o, format: "auto" } : o;
      this.updateMachine(e, t, l);
      return;
    }
    const r = R(a) ? { ...a } : { entity: Qe(a) };
    o === void 0 ? delete r[n] : Object.assign(r, { [n]: o }), this.updateMachine(e, t, r);
  }
  selector(e, t, n, s, a) {
    return p`
      <ha-selector data-field=${e} .hass=${this.hass} .label=${t} .selector=${n}
        .value=${s} .required=${!1}
        @value-changed=${(o) => {
      o.stopPropagation(), a(o.detail.value);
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
    const a = (n ? [.../* @__PURE__ */ new Set([...t, n])] : t).map((r) => {
      const l = O(this.hass?.devices, r);
      return { value: r, label: l?.name_by_user || l?.name || l?.model || r };
    }), o = this.allDevices.has(e) ? { device: {} } : { select: { options: a, mode: "dropdown" } };
    return this.selector(
      "device",
      "Appareil (facultatif)",
      o,
      n,
      (r) => this.updateDevice(e, typeof r == "string" && r ? r : void 0)
    );
  }
  sourcePicker(e, t, n, s) {
    const a = n[t], o = Qe(a), r = this.allEntities.has(e) ? {} : { include_entities: o ? [.../* @__PURE__ */ new Set([...s, o])] : s };
    return this.selector(
      t,
      ti[t],
      { entity: r },
      o,
      (l) => this.updateSource(e, t, "entity", l)
    );
  }
  stateField(e, t, n) {
    const s = n[t], a = Array.isArray(s) ? s.join(`
`) : "";
    return p`
      <label class="mapping">
        <span>${St[t]}</span>
        <textarea rows="1" data-state=${t} .value=${a} @change=${(o) => {
      const r = o.currentTarget, l = r.value.split(`
`).map((u) => u.trim()).filter(Boolean), c = this.machine(e).states, d = { ...R(c) ? c : di };
      l.length ? d[t] = l : delete d[t], this.updateMachine(e, "states", d) || (r.value = a);
    }}></textarea>
      </label>
    `;
  }
  machineFields(e) {
    const t = this.machine(e), n = typeof t.device == "string" ? t.device : void 0, s = Ln(this.hass, e, n), { preset: a, ambiguous: o } = tn(this.hass, e, n), r = o.filter((_) => !t[_]), l = (_) => this.sourcePicker(e, _, t, s.entities(_)), c = t.remaining, d = Qe(c), u = R(c) ? c.format ?? "minutes" : "minutes", h = u === "auto" && d ? dt(this.hass, {
      entity: d,
      attribute: R(c) && typeof c.attribute == "string" ? c.attribute.trim() : void 0
    }) : u, f = Qe(t.phase), y = O(this.hass?.states, f)?.attributes.friendly_name, g = R(t.states) ? t.states : di, $ = ["status", ...ba].filter((_) => Qe(t[_]));
    return p`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${kn[e]}</summary>
        <div class="fields">
          ${n || Object.keys(this.hass?.devices ?? {}).length ? p`
            ${this.devicePicker(e, s.devices, n)}
            ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils")}
          ` : m}
          ${n && Et.some((_) => a[_] && !t[_]) ? p`
            <button type="button" class="complete" @click=${() => this.updateDevice(e, n)}>Compléter les sources</button>
          ` : m}
          ${l("status")}
          ${l("remaining")}
          ${f || d ? p`
            <div class="summary">
              ${f ? p`<p>Phase du cycle · ${typeof y == "string" ? y : f}</p>` : m}
              ${d ? p`<p>${h ? `Format du temps restant · ${li[h]}` : "Choisir le format du temps restant dans Sources avancées."}</p>` : m}
            </div>
          ` : m}
          ${r.length ? p`<p>Plusieurs sources possibles pour ${r.map((_) => ti[_].toLowerCase()).join(", ")}.</p>` : m}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          <details>
            <summary>Sources avancées</summary>
            <div class="fields">
              ${l("phase")}
              ${l("unload")}
              ${l("estimated_end")}
              ${d ? this.selector(
      "format",
      "Format du temps restant",
      ii(li),
      u,
      (_) => this.updateSource(e, "remaining", "format", _)
    ) : m}
              ${$.map((_) => {
      const x = t[_];
      return p`
                  <label class="attribute">
                    <span>Attribut · ${ti[_]}</span>
                    <input type="text" data-field=${`attribute-${_}`}
                      .value=${R(x) ? x.attribute ?? "" : ""}
                      @input=${(b) => this.updateSource(e, _, "attribute", b.currentTarget.value)}>
                  </label>
                `;
    })}
            </div>
          </details>
          <details class="states">
            <summary>Correspondances des états</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${Si.map((_) => this.stateField(e, _, g))}
            </div>
          </details>
        </div>
      </details>
    `;
  }
  render() {
    return p`
      <div class="editor">
        ${this.error ? p`<p class="error" role="alert">${this.error}</p>` : m}
        ${this.machineFields("washer")}
        ${this.machineFields("dryer")}
        <details class="appearance">
          <summary>Apparence</summary>
          <div class="fields">
            ${this.selector(
      "info_position",
      "Position des informations",
      ii(Sn),
      this.config.info_position ?? "auto",
      (e) => this.updateConfig({ ...this.config, info_position: e ?? "auto" })
    )}
            ${this.selector(
      "finish",
      "Finition des machines",
      ii(Mn),
      this.config.finish ?? "dark",
      (e) => this.updateConfig({ ...this.config, finish: e ?? "dark" })
    )}
            ${this.selector(
      "ready_label",
      "Libellé au repos",
      { text: { placeholder: St.ready } },
      typeof this.config.ready_label == "string" ? this.config.ready_label : void 0,
      (e) => {
        const t = { ...this.config };
        typeof e == "string" && e.trim() ? t.ready_label = e : delete t.ready_label, this.updateConfig(t);
      }
    )}
            ${Object.entries(An).map(([e, t]) => p`
              <label class="scope">
                <input type="checkbox" .checked=${this.config[e] !== !1}
                  @change=${(n) => this.updateConfig({ ...this.config, [e]: n.currentTarget.checked })}>
                ${t}
              </label>
            `)}
          </div>
        </details>
      </div>
    `;
  }
  static styles = ye`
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
const Tt = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function xt(i, e) {
  const t = i.profile ?? "custom", [, n, s] = Tt[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? s] : [n, s];
}
function Fn(i, e) {
  return i === "temperature" ? e ? ["#1854ba", "#096934", "#bc2727"] : ["#599aff", "#68df81", "#ff6860"] : e ? ["#994c00", "#007268", "#8133ac"] : ["#ffc053", "#39dfc9", "#ce91ff"];
}
function Hn(i, e, t) {
  const n = xt(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((s) => Number((s * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((s) => Number((s + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function va(i, e, t, n, s) {
  const a = Number(t), o = Hn(i, e, n);
  if (!(!t.trim() || !Number.isFinite(a) || !o))
    return Fn(e, s)[a < o[0] - 1e-9 ? 0 : a > o[1] + 1e-9 ? 2 : 1];
}
function $a(i, e, t, n) {
  const s = Hn(i, e, t.unit);
  if (!s) return;
  const [a, o] = s.map((d, u) => d < t.lo - 1e-9 || !u && d <= t.lo + 1e-9 ? 1 : d > t.hi + 1e-9 || u && d >= t.hi - 1e-9 ? 0 : 0.5 - (d - t.middle) / t.range * 0.68), [r, l, c] = Fn(e, n);
  return [{ offset: o, color: c }, { offset: o, color: l }, { offset: a, color: l }, { offset: a, color: r }];
}
const Un = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, Bn = { temperature: "#ffb54d", humidity: "#54baff" }, Wn = { card: "Toute la carte", indicators: "Derrière les informations" }, Vn = { overlay: "Superposées", split: "Haut et bas" };
function wa(i) {
  if (i !== void 0) {
    if (!R(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(Un, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(Tt, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(Wn, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(Vn, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function Gn(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function Zn(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function _a(i, e, t, n, s) {
  const a = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (d, u, h) => `${(Number(u) * e / 1e3).toFixed(2)} ${(Number(h) * t / 100).toFixed(2)}`), [o, r] = a.slice(a.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: a, x: o, y: r };
  const l = s.createElementNS("http://www.w3.org/2000/svg", "path"), c = [];
  for (const d of a.match(/M[^M]+/g) ?? []) {
    l.setAttribute("d", d);
    const u = l.getTotalLength(), h = Math.min(120, Math.floor(u / 8));
    if (!h) {
      c.push(d);
      continue;
    }
    for (let f = 0; f < h; f++) {
      const y = l.getPointAtLength((f + 0.5) * u / h);
      c.push(Zn(y.x, y.y, 1.35));
    }
  }
  return { trace: c.join(""), x: o, y: r };
}
function xa(i, e, t, n, s, a) {
  const o = n * 36e5, r = t - o, l = [];
  let c = [], d = -1 / 0;
  for (const $ of i) {
    if (!R($) || typeof $.lu != "number" || !Number.isFinite($.lu)) return "";
    const _ = $.lu * 1e3;
    if (_ <= d || _ > t + 1) return "";
    d = _;
    const x = typeof $.s == "string" && $.s.trim() ? Number($.s) : NaN;
    if (!Number.isFinite(x) || !R($.a) || $.a.unit_of_measurement !== e) {
      c = [];
      continue;
    }
    c.length || l.push(c), _ <= r && (c.length = 0), c.push([Math.max(r, _), x]);
  }
  c.length && c.at(-1)[1] === s && d < t && c.push([t, s]);
  const u = l.filter(($) => $.length > 1).slice(-48);
  if (!u.length) return "";
  let h = 1 / 0, f = -1 / 0;
  for (const $ of u) for (const [, _] of $)
    h = Math.min(h, _), f = Math.max(f, _);
  const y = Math.max(f - h, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  a?.({ middle: (h + f) / 2, range: y, unit: e, lo: h, hi: f });
  const g = Math.floor(144 / u.length);
  return u.map(($) => {
    const _ = Math.min($.length, g), x = Array.from({ length: _ }, (v, w) => {
      const [S, M] = $[Math.round(w * ($.length - 1) / (_ - 1))], k = Math.round((S - r) / o * 1e4) / 10, C = Math.round(500 - (M - (h + f) / 2) / y * 680) / 10;
      return { x: k, y: C };
    }), b = (v) => {
      const w = x[v], S = x[v + 1];
      return w && S && w.x < S.x ? (S.y - w.y) / (S.x - w.x) : 0;
    }, A = (v) => {
      const w = b(v - 1), S = b(v);
      return w * S > 0 ? Math.sign(w) * Math.min(Math.abs(w), Math.abs(S)) : 0;
    };
    return x.map(({ x: v, y: w }, S) => {
      if (!S) return `M${v} ${w}`;
      const M = x[S - 1], k = (v - M.x) / 3;
      return `C${(M.x + k).toFixed(2)} ${(M.y + k * A(S - 1)).toFixed(2)} ${(v - k).toFixed(2)} ${(w - k * A(S)).toFixed(2)} ${v} ${w}`;
    }).join("");
  }).join("");
}
const we = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Ht = (i) => (...e) => ({ _$litDirective$: i, values: e });
let Ut = class {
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
const Jn = "important", ka = " !" + Jn, te = Ht(class extends Ut {
  constructor(i) {
    if (super(i), i.type !== we.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const a = typeof s == "string" && s.endsWith(ka);
        n.includes("-") || a ? t.setProperty(n, a ? s.slice(0, -11) : s, a ? Jn : "") : t[n] = s;
      }
    }
    return ie;
  }
});
const { I: Aa } = Ws, nn = (i) => i, Sa = (i) => i.strings === void 0, sn = () => document.createComment(""), et = (i, e, t) => {
  const n = i._$AA.parentNode, s = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const a = n.insertBefore(sn(), s), o = n.insertBefore(sn(), s);
    t = new Aa(a, o, i, i.options);
  } else {
    const a = t._$AB.nextSibling, o = t._$AM, r = o !== i;
    if (r) {
      let l;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (l = i._$AU) !== o._$AU && t._$AP(l);
    }
    if (a !== s || r) {
      let l = t._$AA;
      for (; l !== a; ) {
        const c = nn(l).nextSibling;
        nn(n).insertBefore(l, s), l = c;
      }
    }
  }
  return t;
}, Me = (i, e, t = i) => (i._$AI(e, t), i), Ma = {}, qi = (i, e = Ma) => i._$AH = e, Ca = (i) => i._$AH, ni = (i) => {
  i._$AR(), i._$AA.remove();
};
const ot = Ht(class extends Ut {
  constructor() {
    super(...arguments), this.key = m;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (qi(i), this.key = e), t;
  }
}), De = {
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
function pi(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function Ot(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const s = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (s?.startsWith("data:image/webp;base64,")) return s;
  }
  return new URL(n, import.meta.url).href;
}
function za(i, e = []) {
  return De[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: Ot(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: Ot(i, n) }
  }] : []);
}
function qt(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function Ea(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!R(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !qt(e.mask, !0) || e.layer !== void 0 && !qt(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function Ta(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((o) => Math.round(o * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const s = i.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [o, r] = s, l = 1 - o - r, c = [3.2406 * o - 1.5372 * r - 0.4986 * l, -0.9689 * o + 1.8758 * r + 0.0415 * l, 0.0557 * o - 0.204 * r + 1.057 * l], d = Math.max(...c);
    if (d > 0) return `rgb(${c.map((u) => Math.round(255 * Math.max(0, u / d) ** (1 / 2.2))).join(",")})`;
  }
  const a = i.color_temp_kelvin;
  if (typeof a == "number" && Number.isFinite(a) && a > 0) {
    const o = Math.max(0, Math.min(1, (a - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + o * 119)},${Math.round(52 + o * 203)})`;
  }
  return e;
}
function bt(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const s = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const a = e.attributes, o = Array.isArray(a.supported_color_modes) ? a.supported_color_modes : [a.color_mode], r = o.some((u) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u)), l = a.brightness, c = r && typeof l == "number" && Number.isFinite(l) ? Math.max(0, Math.min(255, l)) / 255 : 1, d = o.some((u) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u));
  return { power: s * c, color: i.dynamic && d ? Ta(a, t) : t };
}
function Oa(i, e) {
  const t = new Set(i.map((l) => l.entity)), n = e?.connected === !1 ? void 0 : e?.states, s = (l) => {
    const c = O(n, l)?.attributes.entity_id;
    return Array.isArray(c) ? c.filter((d) => typeof d == "string") : [];
  }, a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  function r(l) {
    const c = a.get(l);
    if (c) return c;
    const d = [l], u = new Set(d), h = /* @__PURE__ */ new Set();
    for (; d.length; ) {
      const y = d.pop(), g = s(y);
      g.length || h.add(y);
      for (const $ of g)
        u.has($) || (u.add($), d.push($));
    }
    u.delete(l);
    const f = { seen: u, leaves: h };
    return a.set(l, f), f;
  }
  return i.map((l) => {
    const c = O(n, l.entity);
    if (c?.state !== "on" || !s(l.entity).length) return bt(l, c);
    const { seen: d, leaves: u } = r(l.entity), h = new Set(u);
    for (const y of d)
      if (t.has(y))
        for (const g of r(y).leaves) h.delete(g);
    for (const y of h)
      o.has(y) ? h.delete(y) : o.add(y);
    if (h.size === u.size) return bt(l, c);
    let f = bt(l);
    for (const y of h) {
      const g = bt(l, O(n, y));
      g.power > f.power && (f = g);
    }
    return f;
  });
}
function T(i, e, t, n, s, a = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${s}" rx="${a}"/>`;
}
const Z = "#101426", ae = "url(#oak)", re = "url(#cloth)", mi = "url(#sky)", It = (i) => T(i, 312, 10, 82, Z), an = It(352) + It(676) + T(335, 299, 369, 17, ae), on = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', rn = (i) => T(i, 253, 77, 60, re, 14), Re = (i) => It(i + 5) + It(i + 86) + T(i, 259, 100, 79, re, 22), qa = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + T(128, 306, 74, 87, ae, 21), Ia = T(385, 0, 3, 104, Z) + T(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${Z}"/>`, si = Array.from({ length: 5 }, (i, e) => T(300 + e * 58, 130, 56, 160, re)).join(""), yt = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${Z}" stroke="#637189" stroke-width="8"/>`, Na = [0, 1, 2].map((i) => T(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, ae) + T(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, Z)).join(""), it = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", T(302, 228, 400, 149, re, 34) + rn(343) + rn(580) + T(282, 293, 445, 83, Z, 24) + T(329, 309, 351, 35, re, 13) + T(449, 363, 83, 55, Z) + T(382, 355, 214, 15, ae, 8)],
  cuisine: ["Cuisine", si + T(276, 54, 347, 127, ae) + T(280, 181, 339, 4, "#ffcb81") + on + T(245, 274, 482, 112, ae) + T(230, 268, 510, 13, "#bdb7b7") + T(325, 293, 126, 87, Z) + T(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", Re(305) + Re(588) + an + Re(394) + T(485, 239, 42, 60, ae, 20) + T(496, 224, 19, 25, ae)],
  chambre: ["Chambre", T(264, 188, 358, 183, ae, 34) + T(280, 235, 152, 74, "#e1c4ab", 24) + T(447, 235, 151, 74, "#bcaeae", 24) + T(245, 286, 479, 109, re, 27) + T(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", an + T(511, 233, 19, 68, Z) + T(411, 147, 222, 130, Z, 9) + T(417, 153, 210, 115, mi) + Re(379) + T(368, 227, 122, 98, re, 19)],
  bains: ["Salle de bains", si + on + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${re}"/>` + T(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", si + T(349, 203, 117, 139, "#c2cad4", 14) + T(389, 311, 98, 79, re, 10) + T(353, 283, 229, 77, "#a4adbf", 38) + T(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", T(288, 187, 403, 202, re) + T(271, 171, 437, 22, ae) + yt(391, 300) + yt(586, 300) + T(299, 201, 380, 22, Z) + T(479, 111, 77, 60, re, 14)],
  garage: ["Garage", T(232, 56, 493, 335, Z) + Array.from({ length: 6 }, (i, e) => T(240, 65 + e * 50, 478, 47, re)).join("") + yt(357, 345) + yt(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + T(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", T(311, 48, 203, 342, ae) + T(470, 211, 31, 8, "#f4c985") + T(536, 306, 159, 82, Z) + T(523, 291, 184, 20, ae)],
  couloir: ["Couloir", Na + T(398, 125, 125, 195, mi) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", T(0, 247, 800, 9, Z) + Array.from({ length: 10 }, (i, e) => T(20 + e * 80, 251, 5, 120, Z)).join("") + Re(290) + Re(579) + T(470, 304, 10, 95, Z) + T(409, 299, 134, 11, ae)]
}, cn = /* @__PURE__ */ new Map();
function fi(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = cn.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (a, o) => T(o * 47, 154 + o * 73 % 107, 49, 225, "#303653") + T(o * 47 + 13, 184 + o * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${T(0, 0, 800, 450, mi)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : T(-117, -240, 635, 611, "url(#wall)") + T(532, 0, 10, 375, Z) + T(738, 0, 14, 375, Z)}
    ${T(0, 368, 800, 83, Z)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${qa}${it[i][1]}${Ia}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return cn.set(i, s), s;
}
function Kn(i, e = !1) {
  if (qt(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function Ra(i) {
  if (i === void 0) return;
  if (!R(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(it, i.scene) || i.url !== void 0) || i.url !== void 0 && !Kn(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(De, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${pi(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (Ea(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function Pa(i, e) {
  const t = i.cozy ? Ot(i.cozy) : i.scene ? fi(i.scene) : i.url;
  if (!t) return m;
  const n = i.x ?? 50, s = i.y ?? 50;
  return ot(t, p`<div class="scene" aria-hidden="true" style=${te({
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
        @load=${(a) => {
    const o = a.currentTarget, r = o.parentElement;
    o.naturalHeight && r && (r.style.setProperty("--ratio", String(o.naturalWidth / o.naturalHeight)), r.setAttribute("data-ready", ""));
  }}>
      ${i.zones?.map((a, o) => {
    const r = e[o], l = a.mask ?? a.layer, c = l ? `url("${l}")` : void 0;
    return p`<div class="emitter" data-kind=${a.layer ? "layer" : a.mask ? "mask" : "halo"}
          style=${te({
      left: `${a.x}%`,
      top: `${a.y}%`,
      width: `${a.extent}%`,
      height: `${a.extent}%`,
      transform: l ? `translate(-${a.anchor_x ?? 50}%,-${a.anchor_y ?? 50}%)` : void 0,
      color: r.color,
      opacity: String(r.power),
      maskImage: a.mask ? c : void 0,
      backgroundImage: a.layer ? c : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const Da = ye`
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
`, ja = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, La = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function B(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function de(i) {
  return B(i) && i?.mode !== "console";
}
function Yn(i, e) {
  if (!R(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(ja, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(La, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const qe = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, Xn = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, Qn = {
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
}, ve = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function Ue(i) {
  return {
    explicit: [i.band_icon, i.band_name, i.band_targets].some((t) => t !== void 0),
    band_icon: i.band_icon ?? !0,
    band_name: i.band_name ?? i.display === "mode",
    band_targets: i.band_targets ?? (i.display ? i.display === "target" : i.show_target_temperature !== !1 && i.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(i.readings?.target_temperature?.mode ?? ""))
  };
}
function Be(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function Fa(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, s, a, o] of [
    [e, Xn, ue, "Éclairages"],
    [t, Qn, ve, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!R(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(s)].some(
        (r) => n[r] !== void 0 && typeof n[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${o}.`);
      if (n.readings !== void 0) {
        if (!R(n.readings)) throw new Error(`Réglages d’affichage invalides : ${o}.`);
        for (const [r, l] of Object.entries(n.readings)) {
          if (!Object.hasOwn(a, r)) throw new Error(`Information inconnue : ${r}.`);
          Yn(l, r);
        }
      }
    }
  if (R(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !Be("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !Be("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (R(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !Be("climate", t.entity) || t.modes !== void 0 && (!R(t.modes) || Object.entries(t.modes).some(
    ([n, s]) => !Object.hasOwn(qe, n) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const rt = "noctis-room-card", ln = `custom:${rt}`, gi = "noctis-room-card-editor", ce = [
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
], es = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, ts = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, is = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, ns = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, ct = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, Ha = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, je = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: ct.garage
};
function Ii(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const Le = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, Ua = ce.filter((i) => "coverClasses" in i);
function ss(i) {
  return Ua.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function bi(i) {
  return i === "doors" || i === "windows";
}
const dn = Object.keys(Le);
function yi(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...dn.slice(0, -2), "lighting", "climate"] : dn;
  return [...t, ...n.filter((s) => !t.includes(s))];
}
function ze(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function Fe(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const vi = "auto", Ba = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function ut(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function as(i) {
  if (!R(i) || i.type !== ln)
    throw new Error(`Type de carte attendu : ${ln}.`);
  if (wa(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const s of ["name", "area", "area_icon", "ambient_device"])
    if (i[s] != null && typeof i[s] != "string")
      throw new Error(`Le champ ${s} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(es, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const s of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...ce.map(({ field: a }) => a)])
    if (i[s] !== void 0 && typeof i[s] != "boolean")
      throw new Error(`Le champ ${s} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!R(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const s of ce) {
      const a = i.metrics[s.key];
      if (a === void 0) continue;
      if (!R(a)) throw new Error(`Réglages invalides : ${s.label}.`);
      if (Yn(a, s.label), a.opening_icon !== void 0 && (s.key !== "doors" && s.key !== "windows" || typeof a.opening_icon != "string" || !Object.hasOwn(ct, a.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${s.label}.`);
      if (a.opening_visibility !== void 0 && (!("coverClasses" in s) || typeof a.opening_visibility != "string" || !Object.hasOwn(Ha, a.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${s.label}.`);
      if (a.active_only !== void 0 && (s.key !== "presence" || typeof a.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (a.show_trend !== void 0 && (s.key !== "temperature" || typeof a.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${s.label}.`);
      if (os(s) && a.precision !== void 0 && (typeof a.precision != "number" || !Number.isInteger(a.precision) || a.precision < 0 || a.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const o = a.entities;
      if (o !== void 0 && (!Array.isArray(o) || s.domain === "sensor" && o.length > 1 || o.some((r) => typeof r != "string" || !Ba.test(r) || !ut(s, r))))
        throw new Error(`Sélection d’entités invalide : ${s.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!R(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const s = /* @__PURE__ */ new Set();
      for (const a of e.items) {
        if (!R(a) || !Ii(a.entity) || s.has(a.entity) || a.type !== void 0 && (typeof a.type != "string" || a.type !== "auto" && a.type !== "custom" && !Object.hasOwn(je, a.type)) || a.visibility !== void 0 && a.visibility !== "always" && a.visibility !== "open" || a.legacy_group !== void 0 && a.legacy_group !== "doors" && a.legacy_group !== "windows" || [a.icon, a.open_icon].some((o) => o !== void 0 && typeof o != "string"))
          throw new Error("Ouverture invalide ou en double.");
        s.add(a.entity);
      }
    }
  }
  if (Fa(i), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((s) => typeof s != "string" || !Object.hasOwn(Le, s)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive") throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(ts, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(is, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(ns, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (Ra(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const t = { ...i };
  t.history?.style === "wave" && (t.history = { ...t.history, style: "fine" });
  const n = t.background;
  return t.mode === "immersive" && !n?.cozy && !n?.scene && !n?.url && (t.background = { ...n, cozy: "salon" }), i.name == null && delete t.name, i.area == null && delete t.area, i.area_icon == null && delete t.area_icon, t;
}
function os(i) {
  return i.key === "temperature";
}
function Wa(i) {
  return ce.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return kt(i, e) && B(t) && t?.opening_visibility !== "hidden";
  });
}
function un(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function kt(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const hn = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) n.set(i[s], s);
  return n;
}, xe = Ht(class extends Ut {
  constructor(i) {
    if (super(i), i.type !== we.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(i, e, t) {
    let n;
    t === void 0 ? t = e : e !== void 0 && (n = e);
    const s = [], a = [];
    let o = 0;
    for (const r of i) s[o] = n ? n(r, o) : o, a[o] = t(r, o), o++;
    return { values: a, keys: s };
  }
  render(i, e, t) {
    return this.dt(i, e, t).values;
  }
  update(i, [e, t, n]) {
    const s = Ca(i), { values: a, keys: o } = this.dt(e, t, n);
    if (!Array.isArray(s)) return this.ut = o, a;
    const r = this.ut ??= [], l = [];
    let c, d, u = 0, h = s.length - 1, f = 0, y = a.length - 1;
    for (; u <= h && f <= y; ) if (s[u] === null) u++;
    else if (s[h] === null) h--;
    else if (r[u] === o[f]) l[f] = Me(s[u], a[f]), u++, f++;
    else if (r[h] === o[y]) l[y] = Me(s[h], a[y]), h--, y--;
    else if (r[u] === o[y]) l[y] = Me(s[u], a[y]), et(i, l[y + 1], s[u]), u++, y--;
    else if (r[h] === o[f]) l[f] = Me(s[h], a[f]), et(i, s[u], s[h]), h--, f++;
    else if (c === void 0 && (c = hn(o, f, y), d = hn(r, u, h)), c.has(r[u])) if (c.has(r[h])) {
      const g = d.get(o[f]), $ = g !== void 0 ? s[g] : null;
      if ($ === null) {
        const _ = et(i, s[u]);
        Me(_, a[f]), l[f] = _;
      } else l[f] = Me($, a[f]), et(i, s[u], $), s[g] = null;
      f++;
    } else ni(s[h]), h--;
    else ni(s[u]), u++;
    for (; f <= y; ) {
      const g = et(i, l[y + 1]);
      Me(g, a[f]), l[f++] = g;
    }
    for (; u <= h; ) {
      const g = s[u++];
      g !== null && ni(g);
    }
    return this.ut = o, qi(i, l), ie;
  }
});
function Va(i) {
  return i >= 225 && i < 410;
}
function Ni(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const rs = 54;
function Ga(i, e, t, n = 56, s = 8) {
  const a = (l) => Math.max(2, Math.round((l + s) / (n + s))) * (n + s) - s, o = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: a(o ? (i - Ni(i)) / e : i / e + (t === "overlay" ? 0 : rs)), side: o };
}
function pn(i, e, t, n) {
  const { width: s, height: a } = i, o = s >= 148 && a >= 100 && (e === "side" || e === "auto" && a > s * 1.35), r = n && (e === "overlay" || !o && a < 114), l = o ? Ni(s) : s, c = Math.max(0, Math.min(5, Math.floor((Math.min(l, a) - 44) / 2))), d = Math.max(0, l - 2 * c), u = 47, h = !o && !n, f = o ? Math.floor((a - 2 * c + 3) / u) : Math.max(1, Math.min(2, Math.floor((a * (n ? 0.4 : 1) - (h ? 0 : 2 * c) + 3) / u))), y = t.reduce((k, C) => k + (C.preferred ?? C.width) + 3, -3), g = !o && !n && f > 1 && Va(s) && t.length > 1 && y > d, $ = /* @__PURE__ */ new Map(), _ = () => {
    const k = [[]];
    let C = d;
    for (const { key: E } of t) {
      const I = $.get(E);
      if (I === void 0) continue;
      const N = k.at(-1);
      (C < I || o && N.length || g && N[0] === "title") && (k.push([]), C = d), k.at(-1).push(E), C -= I + 3;
    }
    return k;
  }, x = [...t].sort((k, C) => k.priority - C.priority);
  for (const { key: k, minimum: C } of x)
    k !== "more" && C > d || ($.set(k, Math.min(C, d)), _().length > f && $.delete(k));
  const b = _().length;
  for (const { key: k, width: C, alternatives: E } of x) {
    const I = $.get(k);
    if (I !== void 0) {
      for (const N of E ?? [C])
        if (!(N > d)) {
          if ($.set(k, N), _().length <= b) break;
          $.set(k, I);
        }
    }
  }
  const A = x.find((k) => k.fallback);
  !$.size && A && d > 0 && $.set(A.key, d);
  const v = $.size ? _() : [], w = v.length * u - 3, S = h ? Math.max(0, Math.min(c, Math.floor((a - w) / 2))) : c, M = v.length ? o ? l : Math.min(a, w + S * 2) : 0;
  return { rows: v, widths: $, side: o, overlay: r, padding: c, blockPadding: S, size: M };
}
const Za = ye`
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
function Ja({ width: i, height: e }, t, n, s, a) {
  const { padding: o, gap: r, titleHeight: l, areaHeight: c, metricHeight: d } = Y, u = i - 2 * o, h = e - 2 * o, f = Math.max(0, Math.floor((h + r) / (d + r))), y = n === "vertical" || n === "manual", g = (_) => {
    const x = (u - (_ - 1) * r) / _, b = t.flatMap(({ widths: E }, I) => {
      const N = E.findIndex((D) => D <= x);
      return N < 0 ? [] : [{ index: I, variant: N }];
    }).slice(0, _ * f), A = Math.min(_, Math.max(1, b.length)), v = Math.ceil(b.length / A);
    let w = h - v * d - Math.max(0, v - 1) * r;
    const S = l + (b.length ? r : 0), M = s && u >= 28 && w >= S;
    M && (w -= S);
    const k = c + (M || b.length ? r : 0), C = a && u >= 28 && w >= k;
    return {
      columns: A,
      visible: b,
      showTitle: M,
      showArea: C,
      degradation: b.reduce((E, { variant: I }) => E + I, 0)
    };
  };
  let $ = g(1);
  for (let _ = 2; _ <= t.length; _++) {
    const x = g(_), b = x.visible.length - $.visible.length, A = Number(x.showTitle) - Number($.showTitle), v = (x.columns - $.columns) * (y ? -1 : 1), w = $.degradation - x.degradation;
    (b || A || (n === "auto" ? w || v : v || w) || Number(x.showArea) - Number($.showArea)) > 0 && ($ = x);
  }
  return $;
}
function ge(i, e = !1, t = "", n = !1) {
  const s = n && i.value?.match(/^(.+?)(\s?(?:°[CF]?|%|K))$/);
  return p`
    ${i.icon ? p`
      <span class="icon">
        ${e ? m : p`
          ${i.icon === "noctis:roof-open" || i.icon === "noctis:roof-closed" ? p`
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" data-roof=${i.icon}>
              <path d="M2 21 9 3h13l-7 18H2Z"/>
              <path d=${i.icon === "noctis:roof-open" ? "M9 3 1 9h13l8-6M14 9l2 9M1 9l2 9" : "M10.8 6h7L13 18H6Zm.2 7 3-3"}/>
            </svg>` : p`<ha-icon .icon=${i.icon}></ha-icon>`}
          ${i.statusIcon ? p`<ha-icon class="status" .icon=${i.statusIcon}></ha-icon>` : m}
        `}
      </span>
    ` : m}
    ${i.label ? p`<span class="label">${i.label}${i.value ? t : ""}</span>` : m}
    ${i.value ? p`<bdi class="value">${s ? p`${s[1]}<span class="measure-unit">${s[2]}</span>` : i.value}</bdi>` : m}
  `;
}
function Nt(i, e, t, n = !1) {
  const s = t?.content ?? "text", a = t?.mode === "console" ? "full" : t?.mode ?? "auto", o = { icon: e.icon, statusIcon: e.statusIcon };
  if (!B(t)) return [];
  if (a === "symbol") return [{ kind: "icon", ...o }];
  if (a === "value")
    return ai(e, n);
  if (a === "icon" || s === "icon") {
    if (i.domain === "sensor") {
      const u = ai(e, n);
      return [...u.map((h) => ({ ...h, ...o })), ...u];
    }
    return [{ kind: "icon", ...o }];
  }
  const r = [], l = { kind: "full", label: i.label, value: e.value }, c = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  s === "both" && a !== "compact" && r.push({ ...l, ...o }), a === "full" && r.push(l), s === "both" && r.push({ ...c, ...o }), a === "auto" && r.push(l), r.push(c);
  const d = ai(e, n);
  return s === "both" && i.domain === "sensor" && r.push(...d.map((u) => ({ ...u, ...o }))), r.push(...d), s === "both" && i.domain !== "sensor" && r.push({ kind: "icon", ...o }), r;
}
function ai(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
const mn = /* @__PURE__ */ new WeakMap();
function ht(i, e) {
  const t = i?.entities;
  if (!t || !e || !O(i.areas, e)) return [];
  let n = mn.get(t);
  if (!n || n.devices !== i.devices) {
    const s = /* @__PURE__ */ new Map();
    for (const a of Object.keys(t).sort()) {
      const o = t[a];
      if (!o || o.hidden || o.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(a)) continue;
      const r = o.area_id || O(i.devices, o.device_id)?.area_id;
      if (!r) continue;
      const l = s.get(r);
      l ? l.push(a) : s.set(r, [a]);
    }
    n = { devices: i.devices, ids: s }, mn.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function $i(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of ht(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const s = O(i?.states, n), a = s?.attributes.device_class;
    typeof a == "string" && a ? t.set(n, a) : oe(s) === void 0 && t.set(n, void 0);
  }
  return t;
}
function Ka(i, e, t) {
  return ut(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((s) => s === t) : !1;
}
function cs(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && ut(i, t));
}
function Bt(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!Ka(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const s = n.unit_of_measurement;
    return !s || (i.key === "humidity" ? s === "%" : ["°C", "°F", "K"].includes(String(s)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((s) => s === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function Rt(i, e, t) {
  const n = ht(i, e).filter((a) => a.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const s = O(i?.states, n[0]);
  return s && Bt(t, n[0], s) ? n : [];
}
function wi(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && ut(i, t) ? t : void 0;
}
function oi(i, e, t) {
  const n = new Set(ht(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([s, a]) => {
    if (!a || !(typeof e != "string" ? ut(e, s) : e === "opening" ? Ii(s) : e === "zone" ? /^(light|binary_sensor)\./.test(s) : s.startsWith(`${e}.`))) return [];
    const o = a.attributes.friendly_name;
    return [{
      id: s,
      label: typeof o == "string" && o !== s ? `${o} (${s})` : s,
      local: n.has(s),
      matching: e === "opening" ? ls(i, s, a) : Bt(e, s, a)
    }];
  }).sort((s, a) => Number(a.local) - Number(s.local) || s.label.localeCompare(a.label));
}
const fn = /* @__PURE__ */ new WeakMap();
function ls(i, e, t) {
  const n = i?.connection ?? i?.entities, s = n && (fn.get(n) ?? /* @__PURE__ */ new Set());
  return t && Bt("opening", e, t) ? (s && n && (s.add(e), fn.set(n, s)), !0) : typeof t?.attributes.device_class == "string" || oe(t) !== void 0 ? (s?.delete(e), !1) : s?.has(e) ?? !1;
}
function ds(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (ss(e).length) return [];
  const t = us(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function us(i, e) {
  return ht(i, e).filter((t) => Ii(t) && ls(i, t, O(i?.states, t)));
}
function hs(i, e, t, n) {
  const s = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${s} ${n}` : s;
}
function Ya(i, e, t) {
  const n = oe(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? hs(i, Number(n), t, s) : i?.formatEntityState?.(e) || (typeof s == "string" && s ? `${n} ${s}` : n);
}
function ps(i, e) {
  const t = oe(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function Xa(i, e) {
  const t = O(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, s = n ? ps(e.entity, t) : void 0, a = n ? s === !0 ? "open" : s === !1 ? "closed" : "unknown" : "unavailable", o = t?.attributes.device_class, r = o === "window" ? je.window : o === "garage" || o === "garage_door" ? je.garage : je.door, l = e.type && e.type !== "auto" && e.type !== "custom" ? je[e.type] : r, c = a === "unknown" ? "mdi:help-circle-outline" : a === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? l[a] : a === "open" && e.open_icon?.trim() || e.icon?.trim() || r[a], d = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, u = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[a];
  return { status: a, icon: c, label: d, description: u };
}
function ms(i, e, t, n, s, a) {
  const o = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = i?.connected !== !1, l = t?.entities ?? Array.from(s).filter(([b, A]) => {
    if (A === void 0) return !1;
    const v = O(i?.states, b);
    return v && Bt(e, b, v);
  }).map(([b]) => b), c = wi(e, n), d = t?.entities ?? (c ? [c] : l.length === 1 ? l : []), u = d.map((b) => O(i?.states, b)), h = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [b, A] of u.entries()) {
      const v = Ya(i, A, os(e) ? t?.precision ?? 1 : void 0);
      if (v !== void 0)
        return a?.push(d[b]), r ? { value: v, compactValue: v, icon: h || e.icon, unavailable: !1 } : o;
    }
    return d.length && a?.push(d[0]), o;
  }
  const f = d.map((b, A) => ps(b, u[A]));
  a?.push(...d);
  const y = f.includes(!0), g = "coverClasses" in e, $ = t?.opening_icon ? ct[t.opening_icon] : void 0, _ = !t?.entities && !c && cs(e, s);
  if (!r || !y && (_ || !f.length || f.includes(void 0))) {
    const b = g && !_ && r && u.length > 0 && u.every((w) => w && w.state !== "unavailable"), A = g ? {
      ...o,
      opening: b ? "unknown" : "unavailable",
      ...b ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : o, v = $?.closed ?? h;
    return v ? { ...A, icon: v, statusIcon: A.icon } : A;
  }
  const x = y ? $?.open ?? e.icon : $?.closed ?? e.inactiveIcon;
  return {
    value: y ? e.active : e.inactive,
    compactValue: y ? e.compactActive : e.compactInactive,
    icon: $ ? x : h || x,
    statusIcon: !$ && h ? x : void 0,
    unavailable: !1,
    active: y,
    opening: g ? y ? "open" : "closed" : void 0
  };
}
const G = Ht(class extends Ut {
  constructor(i) {
    if (super(i), i.type !== we.PROPERTY && i.type !== we.ATTRIBUTE && i.type !== we.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Sa(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === ie || e === m) return e;
    const t = i.element, n = i.name;
    if (i.type === we.PROPERTY) {
      if (e === t[n]) return ie;
    } else if (i.type === we.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return ie;
    } else if (i.type === we.ATTRIBUTE && t.getAttribute(n) === e + "") return ie;
    return qi(i), e;
  }
});
function Te(i, e, t, n, s = n, a) {
  if (!B(t)) return;
  const o = t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, l = {
    value: n,
    compactValue: s,
    icon: o || a || e.icon,
    statusIcon: o ? a : void 0,
    unavailable: n === "Indisponible"
  };
  l.unavailable && (l.icon = "mdi:help-circle-outline");
  const c = { ...t, content: t?.content ?? (o || e === ve.mode ? "both" : "text") }, [d] = Nt(r, l, c), [u] = !t?.mode || t.mode === "auto" ? Nt(r, l, { ...c, mode: "compact" }) : [d], h = e === ve.mode ? "mode" : e === ve.target_temperature ? "setpoint" : e === ve.current_temperature ? "equipment-temperature" : e === ue.power ? "power" : e === ue.brightness ? "brightness" : e === ue.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: h,
    inline: de(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${n}`,
    normal: d,
    narrow: u,
    powerIcon: e === ue.power && !o && !t?.content && (!t?.mode || t.mode === "auto") ? a : void 0
  });
}
const Qa = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Ri = ["hs", "xy", "rgb", "rgbw", "rgbww"], vt = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, eo = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function fs(i) {
  return O(eo, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function X(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function gs(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function bs(i, e, t, n, s, a) {
  const o = X(n), r = X(s);
  if (o === void 0 || r === void 0 || r < o) return;
  const l = X(t);
  return { type: "number", key: i, label: e, value: l !== void 0 && l >= o && l <= r ? l : void 0, min: o, max: r, step: a };
}
function _i(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function gn(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function to(i, e) {
  const t = String(i.attributes.color_mode), n = _i(e), s = _i(i.attributes.rgb_color);
  if (i.state !== "on" || !Ri.includes(t) || !n || !s) return !1;
  const a = t === "hs" || t === "xy", o = (c) => a ? Math.max(...c) / 255 : 1, r = o(s), l = o(n);
  return r > 0 && l > 0 && s.every(
    (c, d) => Math.abs(c / r - n[d] / l) <= 2
  );
}
function io(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(qe, i) ? qe[i] : i;
}
function Pi(i, e, t) {
  const n = t.global_entity, s = Rt(i, e, "light").filter((o) => o !== n), a = [...new Set(t.entities ?? (s.length === 1 ? s : []))].filter((o) => o !== n && Be("light", o)).map((o) => ({ id: o, global: !1 }));
  return Be("light", n) && a.unshift({ id: n, global: !0 }), a;
}
function ys(i) {
  const e = gs(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => Qa.includes(t)),
      show_color: e.some((t) => Ri.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function vs(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? gs(i.attributes.hvac_modes) : void 0, t = X(i?.attributes.supported_features), n = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: n(vt.targetTemperature),
    range: n(vt.targetRange),
    on: n(vt.turnOn),
    off: n(vt.turnOff)
  };
}
function no(i, e, t) {
  const n = e.attributes, s = ys(e), a = e.state === "on", o = a ? "Allumé" : "Éteint", r = i.readings?.power;
  if (B(r) && (t.power = a ? "on" : "off"), t.compactIcon = r?.icon && de(r) ? r.icon : a ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", a && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), Te(
    t,
    ue.power,
    r,
    o,
    o,
    a ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const l = B(r) ? [a ? "off" : "on"] : ["on", "off"];
    for (const c of l)
      t.commands.push({
        key: c,
        label: c === "on" ? "Allumer" : "Éteindre",
        service: `turn_${c}`,
        confirmed: (d) => d.state === c
      });
  }
  if (s?.show_brightness) {
    const l = X(n.brightness), c = l === void 0 ? void 0 : Math.max(1, Math.round(l * 100 / 255));
    e.state === "on" && c !== void 0 && (de(i.readings?.brightness) && (t.compactValue = `${c}%`), Te(t, ue.brightness, i.readings?.brightness, `${c} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: B(i.readings?.brightness) ? c : void 0
      }],
      confirmed: (d, u) => d.state === "on" && typeof u.brightness_pct == "number" && Math.abs((X(d.attributes.brightness) ?? -255) - u.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const l = Ri.includes(String(n.color_mode)) ? _i(n.rgb_color) : void 0;
    e.state === "on" && l && Te(t, ue.color, i.readings?.color, gn(l)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: l && B(i.readings?.color) ? gn(l) : void 0
      }],
      confirmed: (c, d) => to(c, d.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const l = n.color_mode === "color_temp" ? X(n.color_temp_kelvin) : void 0, c = bs(
      "color_temp_kelvin",
      "Température de couleur (K)",
      B(i.readings?.color_temperature) ? l : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && l !== void 0 && Te(t, ue.color_temperature, i.readings?.color_temperature, `${l} K`), i.show_color_temperature !== !1 && c && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [c],
      confirmed: (d, u) => d.state === "on" && d.attributes.color_mode === "color_temp" && d.attributes.color_temp_kelvin === u.color_temp_kelvin
    });
  }
}
function so(i, e, t, n, s) {
  const a = n.attributes, o = Ue(e), r = vs(n), l = r.modes ?? [], c = r.range && (!r.single || n.state === "heat_cool" || X(a.temperature) === void 0 && X(a.target_temp_low) !== void 0 && X(a.target_temp_high) !== void 0), d = r.single && n.state !== "heat_cool" && !c, u = typeof a.temperature_unit == "string" ? a.temperature_unit : i?.config?.unit_system?.temperature, h = (g) => {
    const $ = X(a[g]);
    return $ === void 0 ? "Indisponible" : hs(i, $, t, u);
  }, f = e.show_mode !== !1 && B(e.readings?.mode), y = e.show_target_temperature !== !1 && B(e.readings?.target_temperature);
  if (f || e.display || o.explicit) {
    const g = io(n.state), [$, _] = fs(n.state), x = n.state !== "off" ? $ : l.includes("heat_cool") || l.includes("cool") && l.includes("heat") ? "mdi:sun-snowflake" : l.includes("cool") ? "mdi:snowflake" : l.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    s.bandMode = { key: n.state, label: g, color: _ }, s.compactIcon = e.readings?.mode?.icon || x, f && (s.mode = s.bandMode, Te(s, ve.mode, e.readings?.mode, g, g, x));
  }
  if (e.show_current_temperature !== !1 && Te(s, ve.current_temperature, e.readings?.current_temperature, h("current_temperature")), (y || o.band_targets) && (c || d)) {
    const g = o.explicit || e.display ? o.band_targets : de(e.readings?.target_temperature);
    g && n.state !== "off" && !c && X(a.temperature) !== void 0 && (s.compactValue = h("temperature").replace(/\s/g, "")), g && n.state !== "off" && c && X(a.target_temp_low) !== void 0 && X(a.target_temp_high) !== void 0 && (s.compactRange = [h("target_temp_low").replace(/\s/g, ""), h("target_temp_high").replace(/\s/g, "")]), y && Te(s, ve.target_temperature, e.readings?.target_temperature, c ? `${h("target_temp_low")} – ${h("target_temp_high")}` : h("temperature"));
  }
  if (e.show_turn_on !== !1 && (!f || n.state === "off") && r.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (g) => g.state !== "off"
  }), e.show_turn_off !== !1 && (r.off || l.includes("off"))) {
    const g = r.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: g ? "turn_off" : "set_hvac_mode",
      data: g ? void 0 : { hvac_mode: "off" },
      pressed: f ? n.state === "off" : void 0,
      confirmed: ($) => $.state === "off"
    });
  }
  for (const [g, $] of Object.entries(qe))
    !l.includes(g) || e.modes?.[g] === !1 || s.commands.push({
      key: `mode_${g}`,
      label: $,
      service: "set_hvac_mode",
      data: { hvac_mode: g },
      pressed: f ? n.state === g : void 0,
      confirmed: (_) => _.state === g
    });
  if (e.show_setpoint !== !1 && (c || d)) {
    const g = X(a.target_temp_step), _ = (c ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: x, label: b }) => bs(
      x,
      u ? `${b} (${u})` : b,
      y ? a[x] : void 0,
      a.min_temp,
      a.max_temp,
      g !== void 0 && g > 0 ? g : "any"
    ));
    _.every((x) => x !== void 0) && s.commands.push({
      key: c ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: _.map((x) => ({ ...x, unit: u })),
      mode: n.state,
      confirmed: (x, b) => x.state === n.state && _.every(({ key: A }) => Math.abs((X(x.attributes[A]) ?? 1 / 0) - Number(b[A])) < 1e-6)
    });
  }
}
function xi(i, e, t = !1) {
  const n = [], s = (c, d, u = !1) => {
    const h = O(i?.states, d), f = i?.connected !== !1 && oe(h) !== void 0 && (c !== "light" || h?.state === "on" || h?.state === "off"), y = h?.attributes.friendly_name, g = typeof y == "string" && y.trim() ? y : d, $ = {
      id: d,
      domain: c,
      label: u ? `Éclairage global : ${g}` : g,
      available: f,
      readings: [],
      commands: []
    };
    f && h && (c === "light" && a && no(a, h, $), c === "climate" && o && so(i, o, e.metrics?.temperature?.precision ?? 1, h, $), (c === "light" ? a : o)?.enabled === !1 && ($.commands = [])), (!f || $.readings.length || $.commands.length || t && (u || c === "climate")) && n.push($);
  }, { lighting: a, climate: o } = e;
  if (a && (a.enabled !== !1 || a.information) && Object.keys(ue).some((c) => a[`show_${c}`] !== !1 || B(a.readings?.[c])))
    for (const { id: c, global: d } of Pi(i, e.area, a)) s("light", c, d);
  const r = o?.auto_entity ? Rt(i, e.area, "climate") : [], l = o?.entity ?? (r.length === 1 ? r[0] : void 0);
  if (o && (o.enabled !== !1 || o.information) && Be("climate", l)) {
    const c = [
      o.show_mode !== !1 && B(o.readings?.mode),
      o.show_current_temperature !== !1 && B(o.readings?.current_temperature),
      o.show_target_temperature !== !1 && B(o.readings?.target_temperature),
      o.show_setpoint,
      o.show_turn_on,
      o.show_turn_off
    ];
    (Ue(o).explicit || c.some((d) => d !== !1) || Object.keys(qe).some((d) => o.modes?.[d] !== !1)) && s("climate", l);
  }
  return n;
}
function $s(i, e, t) {
  const n = { ...i.data };
  for (const s of i.fields ?? []) {
    const a = e.get(s.key);
    if (!a?.trim()) return;
    if (s.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(a) || a === "#000000") return;
      n[s.key] = [1, 3, 5].map((o) => Number.parseInt(a.slice(o, o + 2), 16));
    } else {
      const o = Number(a), r = s.step === "any" ? 0 : (o - s.min) / s.step, l = s.key === t && o === s.value;
      if (!Number.isFinite(o) || o < s.min || o > s.max || !l && Math.abs(r - Math.round(r)) > 1e-6) return;
      n[s.key] = o;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function bn(i, e) {
  if (i.key !== "temperature" && i.key !== "range" || i.mode !== e.mode) return;
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const s of i.fields ?? []) {
    if (s.type !== "number" || s.value === void 0) return;
    let a = s.value;
    if (s.key === e.field) {
      if (a !== e.displayed) return;
      if (s.step === "any") a += e.direction * 0.5;
      else {
        const o = (a - s.min) / s.step, r = Math.round(o), l = Math.abs(o - r) <= 1e-6 ? r + e.direction : e.direction === 1 ? Math.ceil(o) : Math.floor(o);
        a = s.min + l * s.step;
      }
      a = Number(a.toFixed(8));
    } else n = s.key;
    t.set(s.key, String(a));
  }
  if (t.has(e.field)) return $s(i, t, n);
}
const ao = 12e3, oo = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function ri(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && O(
    O(i.services, e),
    t
  ));
}
class ro {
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
      const s = O(e.states, t);
      !s || oe(s) === void 0 || (n.command.mode !== void 0 && s.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(s, n.data) && this.finish(t, n, "État confirmé."));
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
  async activate(e, t, n, s, a, o, r) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || o || !s || this.pending.has(t)) return;
    const l = a(), c = xi(l, s).find(($) => $.id === t), d = c?.commands.find(($) => $.key === n);
    if (!c || !d || d.pressed || !l?.callService || !ri(l, c.domain, d.service)) return;
    const u = e.currentTarget.closest(".command");
    if (d.mode !== void 0 && !r && u?.getAttribute("data-mode") !== d.mode) return;
    const h = u?.querySelectorAll("input") ?? [], f = r ? bn(d, r) : $s(d, new Map(Array.from(h, ({ name: $, value: _ }) => [$, _])));
    if (!f) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const y = O(l.states, t);
    if (y && d.confirmed(y, f)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const g = {
      command: d,
      data: f,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, g, "État non confirmé dans le délai prévu."), ao)
    };
    this.pending.set(t, g), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await l.callService(c.domain, d.service, f, { entity_id: t }, !1), this.pending.get(t) !== g) return;
      g.acknowledged = !0, g.uncertain ? this.finish(t, g, g.uncertain) : this.updateStates(a());
    } catch ($) {
      const _ = R($) && ["unauthorized", "forbidden", "permission_denied"].includes(String($.code));
      this.finish(t, g, _ ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
  command(e, t, n, s, a) {
    const { id: o, label: r } = e, l = this.pending.has(o), c = (h) => s(h, o, t.key), d = `${t.label} — ${r}`;
    if (!t.fields) {
      const h = e.domain === "climate" && t.key !== "on" ? fs(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${d} title=${d}
        style=${h ? `--mode-accent:${h[1]}` : m}
        aria-pressed=${t.pressed === void 0 ? m : String(t.pressed)}
        aria-disabled=${l || t.pressed ? "true" : m}
        ?disabled=${n} @click=${c}>
        <ha-icon aria-hidden="true" .icon=${h?.[0] ?? `mdi:${oo[t.key] ?? "tune"}`}></ha-icon>
        ${a ? t.label : m}
      </button>`;
    }
    const u = t.fields[0];
    if (u.type === "color") return p`<div class="command swatches">
      ${a ? p`<strong>Couleur</strong>` : m}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${u.key} .value=${G(u.value ?? "#000000")}
          ?disabled=${n || l} @change=${c}>
      </label>
      ${a ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([h, f]) => p`<button type="button" aria-label=${f} title=${f}
          style=${`background:${h}`} ?disabled=${n || l} @click=${(y) => {
      const g = y.currentTarget.closest(".command").querySelector("input");
      g.value = h, c(y);
    }}></button>`) : m}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const h = `${o}:${t.key}:${a}`, f = this.gestures.has(h), y = () => {
        const _ = this.gestures.get(h);
        this.gestures.delete(h), _ === !1 && this.host.requestUpdate(), _ === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, g = t.key === "brightness" ? " %" : " K", $ = u.value === void 0 ? "À régler" : `${u.value}${g}`;
      return p`<label class="command slider">
        ${a ? p`<strong>${u.label}</strong><span class="slider-value"
          .textContent=${f ? ie : G($)}></span>` : m}
        <input type="range" aria-label=${u.label} name=${u.key}
          min=${u.value === void 0 ? u.min - 1 : u.min} max=${u.max} step=${u.step}
          .value=${f ? ie : G(String(u.value ?? u.min - 1))}
          aria-valuetext=${f ? ie : u.value === void 0 ? G("À régler") : m}
          @pointerdown=${(_) => {
        _.isTrusted && _.isPrimary && _.button === 0 && this.gestures.set(h, !1);
      }}
          @pointerup=${y} @lostpointercapture=${y}
          @pointercancel=${() => {
        y(), this.host.requestUpdate();
      }}
          @blur=${y}
          @input=${(_) => {
        this.gestures.has(h) && this.gestures.set(h, !0);
        const x = _.currentTarget;
        x.valueAsNumber < u.min && (x.valueAsNumber = u.min), x.removeAttribute("aria-valuetext");
        const b = x.closest("label")?.querySelector(".slider-value");
        b && (b.textContent = `${x.value}${g}`);
      }}
          @keydown=${(_) => {
        _.repeat && _.preventDefault();
      }}
          ?disabled=${n || l} @change=${(_) => {
        y(), c(_);
      }}>
      </label>`;
    }
    return t.fields.every((h) => h.type === "number" && h.value !== void 0) ? p`<div class="setpoints">${xe(t.fields, (h) => `${t.mode}:${h.key}`, (h) => {
      if (h.type !== "number" || h.value === void 0) return m;
      const f = h.value, y = h.key === "target_temp_low" ? "heat" : h.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", g = ($) => {
        const _ = { field: h.key, mode: t.mode, displayed: f, direction: $ }, x = `${$ > 0 ? "Augmenter" : "Diminuer"} la ${h.label.toLowerCase()} — ${r}`, b = l || !bn(t, _);
        return p`<button type="button" aria-label=${x} title=${x} aria-disabled=${String(n || b)}
            @click=${(A) => {
          !n && !b && s(A, o, t.key, _);
        }}>
            ${$ > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${y}>
          ${a ? p`<strong>${h.label}</strong>` : m}
          <div class="stepper">${g(-1)}<b title=${h.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(f)}${a && h.unit ? ` ${h.unit}` : "°"}
          </b>${g(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? m}>
      ${t.fields.map((h) => h.type === "number" ? p`
        <label>${a ? h.label : m}
          <input type="number" aria-label=${h.label} name=${h.key} .value=${String(h.value ?? "")}
            min=${h.min} max=${h.max} step=${h.step} ?disabled=${n || l}
            @keydown=${(f) => {
      f.key === "Enter" && c(f);
    }}>
        </label>` : m)}
      <button type="button" title=${d} aria-label=${d}
        ?disabled=${n || l} @click=${c}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, s, a, o, r, l, c, d = !0) {
    const u = Math.max(1, Math.floor((s + 4) / 328)), h = Math.max(1, Math.floor((a + 1) / 42)), f = u * h, y = e.slice(0, f);
    f > 1 && e.length > f && e.at(-1)?.domain === "climate" && (y[f - 1] = e[e.length - 1]);
    const g = (s + 4) / Math.max(1, Math.min(u, y.length)) - 4, $ = e.find(({ id: v }) => v === this.selected) ?? e[0], _ = this.selected === "room" ? void 0 : $, x = (v, w) => {
      const { id: S, label: M, commands: k } = v, C = t ? "" : this.messages.get(S), E = M.startsWith("Éclairage global : ") ? "Éclairage" : M === o ? v.domain === "light" ? "Lumière" : "Climat" : M;
      let I = g - 130;
      const N = w ? k : [...k].sort((D, W) => +(W.key === "temperature") - +(D.key === "temperature")).filter(({ key: D }) => {
        if (D === "range" || D === "color_temperature") return !1;
        const W = D === "brightness" ? 90 : D === "temperature" ? 128 : 36;
        return I < W ? !1 : (I -= W, !0);
      });
      return p`<section class="equipment-item" aria-label=${M}
        style=${v.mode ? `--hvac:${v.mode.color}` : m}>
        ${w ? m : p`<div class="caption">
          ${d ? p`<strong title=${M}>${E}</strong>` : p`<button class="caption-link" type="button" aria-label=${`Détails — ${M}`} ?disabled=${t}
              @click=${(D) => this.details(S, D.currentTarget)}>${E}</button>`}
          ${v.available ? v.readings.filter((D) => D.inline).slice(0, 1).map(({ narrow: D, description: W, powerIcon: Q }) => p`
               <span ?data-power=${!!Q} ?data-hvac-reading=${!!v.mode}
                 title=${W} aria-label=${W}>${Q ? p`
                <ha-icon aria-hidden="true" .icon=${Q} ?data-lit=${Q === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${W}</span>` : ge(D)}</span>`) : "Indisponible"}
        </div>`}
        ${w ? this.sheet(v, N, n, t, r, c) : xe(N, ({ key: D, mode: W }) => `${D}:${W}`, (D) => this.command(
        v,
        D,
        t || !ri(n, v.domain, D.service),
        r,
        !1
      ))}
        <span role="status" class=${w ? "" : "sr-only"}>${C ?? ""}</span>
        ${w || !d || !v.available && e.length <= f ? m : b(v)}
      </section>`;
    }, b = (v) => p`
      <button type="button" class=${d ? "more" : "caption-link"} aria-label=${`Détails — ${v.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(v.id) ?? "Détails"}
         @click=${(w) => this.details(v.id, w.currentTarget)}>${d ? e.length > f && v === y.at(-1) && g >= 134 ? p`<b>+${e.length - f}</b>` : p`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails"}</button>`, A = g < 134 || a < 38;
    return p`
      ${l ? m : p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${A ? 1 : Math.min(u, y.length)}`}>
        ${A ? b($) : xe(y, ({ id: v }) => v, (v) => x(v, !1))}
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
            <h3 tabindex="-1">${_?.domain === "climate" ? "Chauffage et climatisation" : _?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${(v) => v.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !_ ? p`<select aria-label="Équipement" .value=${G(_?.id ?? "room")} @change=${(v) => {
      this.selected = v.target.value, this.host.requestUpdate();
    }}>
              ${l ? p`<option value="room">Informations de la pièce</option>` : m}
              ${e.map(({ id: v, label: w }) => p`<option value=${v} ?selected=${_?.id === v}>${w}</option>`)}
            </select>` : _ ? p`<p class="sheet-device">${_.label}</p>` : m}
          ${_ ? xe([_], ({ id: v }) => v, (v) => x(v, !0)) : m}
          ${l && _ ? p`<details class="sheet-details"><summary>Informations de la pièce</summary>${l}</details>` : l}
        ` : m}
      </dialog>
    `;
  }
  sheet(e, t, n, s, a, o) {
    const r = e.domain === "climate", l = (y) => xe(y, (g) => `${g.key}:${g.mode}`, (g) => this.command(e, g, s || !ri(n, e.domain, g.service), a, !0)), c = ({ description: y, normal: g, kind: $, automatic: _ }) => p`
      <div class="equipment-reading" title=${$ === "equipment-temperature" ? `Température interne (PAC) : ${g.value ?? ""}` : y}>
        ${$ === "equipment-temperature" && _ ? p`<span>Température interne (PAC) <b>${g.value}</b></span>` : p`<span>${ge(g, !1, " :")}</span>`}
      </div>`, d = e.readings.find(({ kind: y }) => y === "mode"), u = e.readings.find(({ kind: y }) => y === "power"), h = e.readings.filter(({ kind: y, automatic: g, normal: $ }) => r ? y === "equipment-temperature" || y === "setpoint" && (!t.some((_) => _.key === "temperature" || _.key === "range") || !g && ($.icon || $.label)) : y !== "power" && y !== "brightness" && !(g && y === "color-temperature" && t.some((_) => _.key === "color_temperature"))), f = e.readings.find(({ kind: y, automatic: g }) => y === "brightness" && (!g || !t.some(($) => $.key === "brightness")));
    return p`
      ${r && (o?.temperature || o?.humidity) ? p`<div class="sheet-ambient">
        ${o.temperature ? p`<span>Température ambiante</span><strong>${o.temperature}</strong>` : m}
        ${o.humidity ? p`<small>Humidité · ${o.humidity}</small>` : m}
      </div>` : m}
      ${e.available ? m : p`<p>Indisponible</p>`}
      ${d && e.mode ? d.automatic ? p`<p class="sheet-state"><span>Mode sélectionné</span> <b>${e.mode.label}</b></p>` : c(d) : m}
      ${u && e.power ? u.automatic ? p`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : m} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : c(u) : m}
      ${f ? c(f) : m}
      ${t.some((y) => !y.fields) ? p`<div class=${r ? "mode-grid" : "light-actions"}>
        ${l(t.filter((y) => !y.fields))}
      </div>` : m}
      ${l(t.filter((y) => y.fields))}
      ${h.length ? p`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${h.map(c)}</details>` : m}
      ${e.available && !e.readings.length && !t.length ? p`<p>Aucune lecture ni commande affichée.</p>` : m}
    `;
  }
}
const co = ye`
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
`, Wt = 6e4, lo = 120 * Wt, Pt = 5 * Wt, ws = 5 * Wt, ki = 1440 * Wt, yn = /* @__PURE__ */ new WeakMap();
function vn(i, e) {
  let t = yn.get(i);
  t || yn.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function At(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return R(e) && e.readyState === 1 ? e : void 0;
}
function $n(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), s = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(s <= i.gap)) {
    i.gap = s, i.reads.clear();
    for (const a of i.listeners) a();
  }
}
function uo(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const s = [];
  let a = [];
  const o = Math.ceil(i.length / 2048);
  let r = !1, l = -1 / 0;
  for (let c = 0; c < i.length; c++) {
    const d = i[c];
    if (!R(d) || typeof d.lu != "number" || !Number.isFinite(d.lu)) return { points: [], baseline: [] };
    const u = d.lu * 1e3;
    if (u <= l || u > t + 1) return { points: [], baseline: [] };
    if (l = u, u <= n) continue;
    R(d.a) && d.a.unit_of_measurement === e && be(d.s) !== void 0 ? u <= t - Pt ? a[0] = d : a.push(d) : (a = [], r = !0), (!c || c % o === 0 || c === i.length - 1) && (s.push(r ? { lu: d.lu } : d), r = !1);
  }
  return { points: s, baseline: a };
}
function ho(i, e) {
  const { id: t, unit: n, sensor: { reads: s, gap: a } } = i, o = s.get(n), r = o && o.transport === e && o.gap === a && o.expires > Date.now() ? o : void 0, l = r?.end ?? Date.now(), c = i.hours || 2;
  if (r && (!r.started || r.hours >= c))
    return r.hours = Math.max(c, r.hours), r;
  let d = 1 / 0;
  const u = new Promise((f) => setTimeout(f, 0)).then(async () => {
    if (!h.readers || i.sensor.gap !== a || At(i.session) !== e)
      return s.get(n) === h && (r && r.expires > Date.now() ? s.set(n, r) : s.delete(n)), { points: [], baseline: [] };
    h.started = !0;
    const f = h.hours * 36e5, y = l - (r?.hours ?? 0) * 36e5, g = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(l - f).toISOString(),
      end_time: new Date(y).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), $ = R(g) ? O(g, t) : void 0, _ = uo(Array.isArray($) ? $ : [], n, y, a);
    if (!r) return _;
    const x = await r.entries;
    if (!x.points.length) {
      const w = _.points.filter((S) => R(S) && typeof S.lu == "number" && S.lu < y / 1e3);
      return w.length && w.push({ lu: y / 1e3 }), { points: w, baseline: [] };
    }
    const b = x.points[0], A = R(b) && typeof b.lu == "number" ? b.lu : y / 1e3, v = _.points.filter((w) => R(w) && typeof w.lu == "number" && w.lu < Math.min(A, y / 1e3));
    return A * 1e3 > y + 1 && v.push({ lu: y / 1e3 }), { points: v.concat(x.points), baseline: x.baseline };
  }).catch(async () => r ? r.entries : { points: [], baseline: [], failed: !0 }).then((f) => (d = Date.now() + ws, h.started && setTimeout(() => {
    s.get(n) === h && s.delete(n);
  }, Math.max(0, h.expires - Date.now())), f)), h = {
    transport: e,
    gap: a,
    end: l,
    hours: c,
    started: !1,
    readers: 0,
    // Completing older history doesn't refresh the already read recent interval.
    get expires() {
      return r?.expires ?? d;
    },
    entries: u,
    deadline: r?.deadline ?? u.then(() => d),
    paths: /* @__PURE__ */ new Map()
  };
  return s.set(n, h), h;
}
function be(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function po(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function _s(i, e, t, n = NaN) {
  const s = Number.isFinite(n) && n <= i && e === t;
  return i + (s ? ki : lo);
}
function mo(i, e, t, n, s) {
  let a, o = -1 / 0;
  for (const c of i) {
    if (!R(c) || typeof c.lu != "number" || !Number.isFinite(c.lu)) return;
    const d = c.lu * 1e3;
    if (d > n || d <= o) return;
    o = d;
    const u = R(c.a) && c.a.unit_of_measurement === e ? be(c.s) : void 0;
    (u === void 0 || d <= n - Pt) && (a = n <= _s(d, u, t, s) ? u : void 0);
  }
  if (a === void 0) return;
  const r = t - a, l = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < l ? "steady" : r > 0 ? "up" : "down";
}
class Ai {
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
    const a = O(e?.states, t), o = a?.attributes.unit_of_measurement, r = this.source, l = e?.callWS, c = e?.connection ?? l, d = c && At(c), u = !!l && e?.connected !== !1 && !!d;
    if (r) {
      const h = O(e?.states, r.id), f = h?.attributes.unit_of_measurement, y = (u || h) && be(oe(h)) === void 0, g = (u || typeof f == "string") && f !== r.unit;
      (y || g) && $n(r.sensor, y ? h?.last_changed ?? h?.last_updated : h?.last_updated);
    } else c && t && a && be(oe(a)) === void 0 && $n(vn(c, t), a.last_changed ?? a.last_updated);
    if (!t || !e || !c || !d || !u || typeof o != "string" || !o || be(oe(a)) === void 0) {
      this.reset(), this.publish(void 0, t ? u ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (r?.id !== t || r.unit !== o || r.session !== c || r.transport !== d || r.hours !== n || r.trend !== s) {
      this.reset();
      const h = vn(c, t), f = { id: t, unit: o, session: c, transport: d, sensor: h, hass: e, hours: n, trend: s, onBreak: () => {
        f.batch = void 0, f.read = void 0, f.extended = !1, f.missed = !1, this.clearResult(!0);
      } };
      this.source = f, h.listeners.add(f.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(f);
    } else {
      const h = r.hass.states?.[t] !== a;
      if (r.hass = e, r.request?.gap !== r.sensor.gap) {
        const f = Date.parse(a?.last_updated ?? a?.last_changed ?? "");
        if (f > r.sensor.gap || !Number.isFinite(f) && h) {
          clearTimeout(this.timer), this.refresh(r);
          return;
        }
      }
      if (r.extended && r.read) {
        const f = Date.parse(a?.last_changed ?? a?.last_updated ?? "");
        (!Number.isFinite(f) || f <= r.read.end) && this.updatePath(r);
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
    const t = At(e.session);
    if (!t) return;
    const n = ho(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((a) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, a - Date.now())));
    });
    const s = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== At(e.session))) {
      if (s.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * ws) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = s, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const s = e.sensor.gap, a = e.hass.states?.[e.id], o = t.points.at(-1), r = Date.parse(a?.last_changed ?? a?.last_updated ?? ""), l = R(o) && typeof o.lu == "number" && r <= o.lu * 1e3 + 1 && be(o.s) === be(oe(a));
    e.extended = l;
    const c = `${e.hours}:${l}:${s}:${e.unit}`;
    if (!n.paths.has(c)) {
      const h = s === -1 / 0 ? t.points : t.points.filter((g) => R(g) && typeof g.lu == "number" && g.lu * 1e3 > s);
      let f;
      const y = xa(
        h,
        e.unit,
        n.end,
        e.hours,
        l ? be(oe(a)) : void 0,
        (g) => {
          f = g;
        }
      );
      n.paths.set(c, { path: y, scale: f });
    }
    const { path: d, scale: u } = n.paths.get(c);
    (d !== this.path || u !== this.scale) && (this.path = d, this.scale = u, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = O(e.hass.states, e.id), n = be(oe(t));
    if (!e.batch) return;
    const s = t?.last_changed ?? t?.last_updated, a = t?.last_updated ?? t?.last_changed, o = Date.parse(s ?? ""), r = po(s, o), l = Date.parse(a ?? ""), c = Date.now(), d = l < c - ki, u = o > c || l > c || o > l || s !== void 0 && !Number.isFinite(o) || a !== void 0 && !Number.isFinite(l), h = e.sensor.gap, f = e.batch.baseline;
    let y = 0, g = f.length;
    for (; y < g; ) {
      const M = Math.floor((y + g) / 2), k = f[M];
      R(k) && typeof k.lu == "number" && k.lu * 1e3 <= c - Pt ? y = M + 1 : g = M;
    }
    const $ = f[y - 1], _ = R($) && typeof $.lu == "number" ? $.lu * 1e3 : -1 / 0, x = n !== void 0 && !d && !u && !(l <= h), b = !x || _ <= h ? void 0 : mo([$], e.unit, n, c, r);
    this.publish(b, b ? "" : d ? "Mesure périmée." : u ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const A = f[y], v = R(A) && typeof A.lu == "number" ? A.lu * 1e3 + Pt : 1 / 0, w = b && n !== void 0 && R($) ? Math.floor(_s(_, be($.s), n, r)) + 1 : 1 / 0, S = Math.min(v, w, Number.isFinite(l) ? l + ki + 1 : 1 / 0);
    x && S > c && Number.isFinite(S) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(S - c)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const xs = "#ffd8a4";
function fo({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: s } = i;
  if (e === "color_temp" || e === void 0) {
    const a = typeof t == "number" && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (a && Number.isFinite(a)) {
      const o = Math.max(0, Math.min(1, (a - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * o)}, ${Math.round(169 + 61 * o)}, ${Math.round(96 + 159 * o)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && s.some((a) => a > 0) ? `rgb(${s.join(", ")})` : xs;
}
function go(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  function o(u) {
    const h = O(n, u)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((f) => typeof f == "string" && f.startsWith("light.") && f !== u) : [];
  }
  function r(u, h) {
    if (!(u === h || a.has(u))) {
      a.add(u);
      for (const f of o(u)) r(f, h);
    }
  }
  function l(u) {
    if (s.has(u)) return;
    s.add(u);
    const h = O(n, u);
    if (!h) return;
    const f = o(u), y = f.filter((g) => ["on", "off"].includes(O(n, g)?.state ?? ""));
    if (y.length && (y.length === f.length || h.state !== "on")) y.forEach(l);
    else if (h.state === "on") {
      t.set(u, h);
      for (const g of f) r(g, u);
    }
  }
  e.forEach(l);
  let c = 0;
  const d = /* @__PURE__ */ new Set();
  for (const [u, h] of t) {
    if (a.has(u)) continue;
    const { brightness: f, color_mode: y, supported_color_modes: g } = h.attributes, _ = !(y === "onoff" || Array.isArray(g) && g.length === 1 && g[0] === "onoff") && typeof f == "number" && Number.isFinite(f) ? Math.max(0, Math.min(255, f)) / 255 : 0.75;
    c = Math.max(c, _), _ > 0 && d.add(fo(h));
  }
  return { power: c, color: d.size === 1 ? [...d][0] : xs };
}
const bo = ye`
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
`, wn = 184, yo = { up: -45, down: 45, steady: 0 };
function _n(i) {
  return p`<span class="trend" data-trend=${i} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${yo[i]} 12 12)`}/>
    </svg>
  </span>`;
}
class vo extends ke {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new ro(this);
  temperatureTrend = new Ai(() => this.requestUpdate());
  humidityHistory = new Ai(() => this.requestUpdate());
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
    return document.createElement(gi);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: vi, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = as(e), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = xi(void 0, this.config).filter((a) => a.domain === "climate" || a.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const n = ze(this.config) === "immersive";
    this.compact = n || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || Ue(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((a) => a.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !n), this.toggleAttribute("noctis-immersive", n), n || this.style.removeProperty("--noctis-intrinsic-height");
    const s = this.config.background;
    this.image = n ? s?.cozy ? { ...s, zones: za(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const v = Oa(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(v) && (this.lights = v, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? xi(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const s = O(t?.areas, e.area), a = $t(t?.areas, e.area), o = e.name?.trim(), r = e.show_name === !1 ? void 0 : o || a || "Pièce", l = $i(t, e.area), c = Fe(e), d = ze(e) === "standard" && e.illumination && e.illumination !== "none", u = e.color_icon ?? e.lighting?.show_indicator ?? !0, h = e.lighting || c === "light" || d || u ? Pi(t, e.area, e.lighting ?? {}) : [], f = e.lighting?.global_entity && e.lighting.entities === void 0 ? h.filter((v) => v.global) : h, y = h[0]?.id, g = O(t?.states, y), $ = g?.attributes.icon, _ = c === "area" ? s?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : c === "custom" ? e.area_icon?.trim() : c === "light" ? typeof $ == "string" && $.trim() ? $ : O(t?.entities, y)?.icon || void 0 : void 0, x = go(t, f.map(({ id: v }) => v)), b = {
      presentation: e.presentation ?? vi,
      title: r,
      area: e.show_area !== !1 && a !== r ? a : void 0,
      icon: _,
      iconEntity: c === "light" && !_ ? g : void 0,
      hasLightIconSlot: c === "light" && !!y,
      iconOn: u && x.power > 0,
      iconColor: u && x.power > 0 ? x.color : void 0,
      illumination: d ? x : void 0,
      metrics: Wa(e).flatMap((v) => {
        const w = e.metrics?.[v.key], S = [], M = ms(t, v, w, s, l, S);
        if (w?.active_only && !M.active) return [];
        if (w?.opening_visibility === "open" && M.opening !== "open") return [];
        const k = this.compact && !w?.content && (!w?.mode || w.mode === "auto"), C = k ? {
          ...w,
          content: "icon",
          mode: v.key === "temperature" ? "value" : "auto"
        } : w;
        k && v.key === "humidity" && !w?.icon && !M.unavailable && (M.icon = "mdi:water-outline");
        const E = M.value, I = O(t?.states, S[0]), N = e.history?.color_values && v.domain === "sensor" && I && !M.unavailable ? va(
          e.history,
          v.key,
          I.state,
          I.attributes.unit_of_measurement,
          !this.image && t?.themes?.darkMode === !1
        ) : void 0, D = `${v.label} : ${E}`;
        if (this.compact && v.domain === "sensor" && !M.unavailable) {
          M.value = M.compactValue = M.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const le = v.key === "humidity" && O(t?.states, S[0]);
          le && le.attributes.unit_of_measurement === "%" && (M.value = M.compactValue = `${Math.round(Number(le.state))}%`);
        }
        const W = v.key === "humidity", Q = v.key === "temperature" ? w?.precision ?? 1 : 0, ne = `−88${Q ? `,${"8".repeat(Q)}` : ""}`;
        let se = I?.attributes.unit_of_measurement;
        v.key === "temperature" && S[0] && (typeof se == "string" ? this.lastTemperatureUnit = { id: S[0], unit: se } : M.unavailable && this.lastTemperatureUnit?.id === S[0] ? se = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const he = W ? "100%" : `${ne}${se === "K" ? " K" : se === "°F" ? "°F" : "°"}`, Ze = this.compact ? Nt(v, {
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
          comfort: N,
          opening: M.opening,
          console: w?.mode === "console",
          history: v.domain === "sensor" ? "history" : void 0,
          variants: Nt(v, M, C, this.compact),
          sizing: Ze
        }];
      })
    };
    if (this.compact) {
      const v = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      b.metrics.sort((w, S) => v.findIndex((M) => M === w.field) - v.findIndex((M) => M === S.field));
    }
    for (const v of ds(t, e)) {
      const { status: w, icon: S, label: M, description: k } = Xa(t, v);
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
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || wn) / 50;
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
      const c = parseFloat(n.getPropertyValue(r));
      return Number.isFinite(c) && c >= 0 ? c : l;
    }, a = Ga(
      this.viewportSize.width,
      t,
      this.config?.band,
      s("--row-height", s("--ha-section-grid-row-height", 56)) || 56,
      s("--row-gap", s("--ha-section-grid-row-gap", 8))
    );
    (this.recommendation?.side !== a.side || this.recommendation.height !== a.height) && (this.recommendation = a, this.requestUpdate());
    const { height: o } = a;
    this.style.getPropertyValue("--noctis-intrinsic-height") !== `${o}px` && this.style.setProperty("--noctis-intrinsic-height", `${o}px`);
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
      const s = n === "temperature" && un(e), a = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, o = n === "temperature" ? this.temperatureTrend : this.humidityHistory, r = (s || a) && de(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((l) => l.field === `show_${n}`)?.ids[0] : void 0;
      o.sync(this.homeAssistant, r, a, s);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: s, scale: a } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!s || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return m;
    const o = n.coloring === "comfort" && a ? $a(n, e, a, !this.image && this.homeAssistant?.themes?.darkMode === !1) : void 0, r = `comfort-${e}`, l = t?.trace !== void 0, c = o ? `url(#${r})` : "currentColor";
    return p`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${l} data-half=${t?.half ?? m}
      style=${te({
      color: n[`${e}_color`] ?? Bn[e],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${l ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${o ? Gt`<defs><linearGradient id=${r} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${l ? t.height : 100}>
        ${o.map((d) => Gt`<stop offset=${d.offset} stop-color=${d.color}/>`)}
      </linearGradient></defs>` : m}
      <path d=${t?.trace ?? s} vector-effect="non-scaling-stroke" stroke=${c} stroke-linecap="round"
        stroke-width=${l ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!l && o && t && e === "humidity" && n.temperature !== !1 ? "7 3" : m}/>
      ${t?.terminal ? Gt`<path class="history-terminal" d=${t.terminal.path} stroke=${c} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : m}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!Gn(n?.style)) return m;
    const { padding: s, rows: a, side: o, size: r, widths: l } = e, c = a.map((x) => {
      const b = x.filter((A) => A !== "title");
      return b.reduce((A, v) => A + l.get(v), 0) + Math.max(0, b.length - 1) * 3;
    }), d = n?.width === "indicators", u = o ? r : t.width, h = d ? Math.max(...c) : n?.width === "card" ? t.width : u, f = o ? t.height : r;
    if (h <= 0 || f <= 0) return m;
    const y = d ? s : void 0, g = n?.layout === "split", $ = (f - (a.length * 47 - 3)) / 2;
    let _;
    return ["temperature", "humidity"].map((x) => {
      const b = { width: h, height: g ? f / 2 : f, inset: y };
      g && (b.half = x === "temperature" ? "top" : "bottom");
      const { path: A } = x === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[x] !== !1 && A) {
        let v = this.historySignatures.get(x);
        (v?.path !== A || v.width !== h || v.height !== b.height) && (v = { path: A, width: h, height: b.height, drawing: _a(A, h, b.height, x, this.ownerDocument) }, this.historySignatures.set(x, v)), b.trace = v.drawing.trace;
        const w = Math.min(v.drawing.x, h - 4), S = v.drawing.y, M = S + (b.half === "bottom" ? b.height : 0), k = h - w + (y ?? 0), C = d ? s + w : u - k, E = (N) => a.some((D, W) => {
          const Q = $ + W * 47, ne = D.includes("title") ? u - s : s + c[W];
          return M + 5 > Q && M - 5 < Q + 44 && N + 5 > s && N - 5 < ne;
        }), I = _ && Math.abs(w - _.x) < 10 && Math.abs(M - _.y) < 10;
        if (w >= 4 && S >= 4 && S <= b.height - 4) {
          const N = !(I && _?.ltr) && !E(k), D = !(I && _?.rtl) && !E(C);
          if (N || D) {
            const W = x === "humidity" ? Zn(w, S, 3) : `M${w - 1} ${S + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            b.terminal = { path: W, ltr: N, rtl: D }, _ = { x: w, y: M, ltr: N, rtl: D };
          }
        }
      }
      return this.graph(x, b);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((s) => {
      if (this.observer === n) {
        for (const { target: a, contentRect: { width: o, height: r }, borderBoxSize: l, contentBoxSize: c } of s)
          if (a === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), a === e) {
            const d = Math.max(0, (l[0]?.blockSize ?? r) - (c[0]?.blockSize ?? r));
            (o !== this.viewportSize?.width || r !== this.viewportSize.height || d !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: o, height: r }, this.viewportBlockInsets = d, this.sizeImage();
          }
        this.measureLayout();
      }
    });
    this.observer = n, n.observe(e), n.observe(t, { box: "border-box" });
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: n, area: s } = this.room, a = this.renderRoot.querySelectorAll(".measure-strip .metric-body:not([data-emphasis])");
    let o = 0;
    const r = e.map(({ variants: x }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: x.map(() => a[o++].offsetWidth + 1)
    }));
    if (this.compact) {
      const x = Object.fromEntries(e.map(({ field: v }, w) => [v, r[w].widths])), b = Object.fromEntries(["show_temperature", "show_humidity"].map((v) => [
        v,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${v}]`)].map((w) => w.offsetWidth + 1)
      ])), A = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (A !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(x) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(b)) && (this.headingWidth = A, this.bandWidths = x, this.emphasisWidths = b, this.requestUpdate());
      return;
    }
    const { width: l, height: c } = this.viewportSize, d = c - 2 * Y.padding, u = this.controls?.length ?? 0, h = (n ? Y.titleHeight + Y.gap : 0) + (e.length ? Y.metricHeight + Y.gap : 0), f = Math.max(1, Math.floor((d - h + 1) / 42)), y = Math.max(1, Math.floor((l - 4) / 328)), g = u && l > 0 && c > 0 ? Math.min(c, Math.max(1, Math.min(
      d,
      l < 142 ? 40 : Math.min(f, Math.ceil(u / y)) * 42 - 1
    ))) : 0, $ = c - (g ? g + Y.gap : 0);
    this.equipmentHeight !== g && (this.equipmentHeight = g);
    const _ = Ja({ width: l, height: $ }, r, t, !!n, !!s);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(_) && (this.measuredLayout = _);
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
    const t = this.config?.climate ?? {}, n = Ue(t), s = e.mode?.key === "auto" && e.compactRange && e.readings.some((g) => g.kind === "mode" && g.inline && g.automatic) && e.readings.some((g) => g.kind === "setpoint" && g.inline && g.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || s)) return;
    const a = e.bandMode, o = n.band_icon, r = n.band_name ? a?.key === "heat_cool" ? "Chaud / froid" : a?.label ?? "Indisponible" : "", l = n.band_targets ? e.compactRange : void 0, c = n.band_targets ? e.compactValue : void 0, d = Math.max(c?.length ?? 0, ...l?.map((g) => g.length) ?? []), u = d ? 8 * d + (l ? 31 : 9) : 0, h = r ? r.length * 8 + 8 : 0, f = Math.max(44, (o ? 25 : 0) + h + u + 6), y = l ? p`<span class="band-dual" aria-hidden="true">${l.map((g, $) => p`
      <span data-tone=${$ ? "cool" : "heat"}><ha-icon .icon=${$ ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${g}</span>`)}</span>` : c ? p`<span>${c}</span>` : m;
    return { icon: o, name: r, targets: y, width: f, targetWidth: u, nameWidth: h, mode: a };
  }
  shortcut(e, t, n, s = !0, a = !1, o = !1) {
    const { id: r, domain: l, commands: c, label: d, compactIcon: u, indicator: h, compactValue: f, compactRange: y, power: g } = e, $ = c.filter((q) => q.key === "on" || q.key === "off"), _ = s && l === "light" && $.length > 0 && !this.config?.lighting?.tap_details, x = (q) => {
      this.inEditor() || this.panel.details(r, q);
    }, { pending: b, message: A } = this.panel.feedback(r), v = _ ? $.length === 1 ? $[0].label : "Marche / arrêt" : "Détails", w = _ ? O(this.homeAssistant?.states, r)?.state : void 0, S = `${v}:${w ?? ""}`, M = e.readings.filter((q) => q.inline), k = a ? void 0 : M.find((q) => q.kind === "mode"), C = M.find((q) => q.kind === "setpoint"), E = this.climateContents(e), I = E ? E.mode : k ? e.mode : void 0, N = k?.automatic, D = M.some((q) => q.kind === "power") && g ? g === "on" ? "Allumé" : "Éteint" : void 0, W = f ?? y?.join(" – "), Q = [`${v} — ${n?.title ?? d}`, I?.label ?? D, W].filter(Boolean).join(" · "), ne = e.available ? l === "climate" && !k && !E ? "mdi:thermostat" : u ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", se = t && C?.automatic ? y : void 0, he = k && !N ? t ? k.normal : k.narrow : void 0, Ze = !a && (l === "light" || !he && (!t || !C || !!k)), le = (q, K) => {
      const pe = q.getBoundingClientRect();
      return K.clientX >= pe.left && K.clientX < pe.right && K.clientY >= pe.top && K.clientY < pe.bottom;
    }, pt = p`<button class="shortcut" type="button" data-domain=${l} data-band-focus=${r}
      style=${te({ "--lamp": n ? this.room?.iconColor : h, "--hvac": I?.color })}
      ?data-on=${n ? n.on : !!h}
      data-hvac-mode=${I?.key ?? m}
      ?data-selected=${!!E}
      ?data-setpoint-slot=${!E && t && l === "climate" && !he && (k || !e.available) && !(se && N)}
      data-light-state=${g ?? m}
      title=${A ?? Q}
      aria-label=${Q} aria-busy=${String(b)} ?disabled=${this.inEditor()}
      @pointerdown=${(q) => {
      if (this.cancelHold(), this.cancelTap = !q.isPrimary || q.button !== 0, this.pressed = q.isTrusted && !this.cancelTap ? { target: q.currentTarget, action: S } : void 0, this.cancelTap || !q.isTrusted || !_) return;
      const K = q.currentTarget;
      K.setPointerCapture(q.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), K.isConnected && le(K, q) && !this.config?.lighting?.disable_hold && x(K);
      }, 500);
    }}
      @pointermove=${(q) => {
      this.hold && !le(q.currentTarget, q) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(q) => {
      le(q.currentTarget, q) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(q) => {
      this.cancelTap && q.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(q) => q.preventDefault()}
      @keydown=${(q) => {
      (q.key === "ArrowDown" || q.key === "ContextMenu") && (q.preventDefault(), x(q.currentTarget)), q.repeat && q.preventDefault();
    }}
      @click=${(q) => {
      q.stopPropagation();
      const K = this.pressed?.target === q.currentTarget && this.pressed?.action === S;
      if (this.pressed = void 0, !q.isTrusted || q.detail && (this.cancelTap || !K) || this.inEditor()) return;
      if (!_) return x(q.currentTarget);
      const pe = O(this.homeAssistant?.states, r)?.state;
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
          ${E.icon ? p`<ha-icon aria-hidden="true" .icon=${ne}></ha-icon>` : m}
          ${E.name && (t || !E.icon && !E.targetWidth) ? p`<span>${E.name}</span>` : m}
          ${t || o || !E.icon ? E.targets : m}` : p`
        ${n ? n.icon : Ze && !(se && N) ? p`<ha-icon aria-hidden="true"
          .icon=${b ? "mdi:clock-outline" : ne}></ha-icon>` : m}
        ${he ? ge(he, !1, " :") : m}
        ${t && N && I?.key === "off" ? p`<span>${I.label}</span>` : m}
        ${se ? p`<span class="band-dual" aria-hidden="true">${se.map((q, K) => p`
          <span data-tone=${K === 0 ? "heat" : "cool"}>
            ${N && I?.key === "heat_cool" ? p`<ha-icon .icon=${K === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : m}${q}
          </span>`)}</span>` : t && C && W ? C.automatic ? p`<span>${W}</span>` : ge(C.normal, !1, " :") : m}
        ${t && l === "climate" ? M.filter((q) => q.kind === "equipment-temperature" && !q.automatic).map((q) => ge(q.normal, !1, " :")) : m}`}
    </button>`;
    return ot(r, l === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== m}>
       ${pt}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : m}
    </div>` : pt);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: s, power: a } = e, o = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return m;
    if (o) return p`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${a === "on" ? s ?? "Allumé" : a === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(h) => this.panel.details(t, h.currentTarget)}>
      ${o !== "value" ? p`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : m}
      ${o !== "icon" ? s ?? (a === "on" ? "On" : a === "off" ? "Off" : "—") : m}</button>`;
    const r = e.readings.filter((h) => h.inline), l = r.some((h) => h.kind === "brightness"), c = r.filter((h) => h.kind === "brightness" || !h.automatic || h.kind === "power" && !l), d = !e.available && (de(this.config?.lighting?.readings?.power) || de(this.config?.lighting?.readings?.brightness)), u = a === "on" ? "Allumé" : a === "off" ? "Éteint" : void 0;
    return c.length || d ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, u, s].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(h) => {
      this.inEditor() || this.panel.details(t, h.currentTarget);
    }}>${c.map((h) => h.automatic ? h.kind === "brightness" ? s : u : ge(h.normal, !1, " :"))}${d ? "Indisp." : m}</button>` : m;
  }
  renderBand(e, t, n) {
    const s = this.controls ?? [], a = s.filter((z) => z.domain === "climate" ? t.climate?.information !== !1 : z.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), o = s.filter((z) => z.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && o.length === 1 && a.push(o[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !a.some((z) => z.domain === "light") ? s.find((z) => z.domain === "light") : void 0;
    r && a.unshift(r);
    const l = s, c = a.find((z) => z.domain === "light"), d = this.inEditor(), u = [], h = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), y = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : m, g = !!t.room_icon || Fe(t) === "none", $ = !e.icon && !e.iconEntity, _ = !e.title && !e.area && c && g && $ ? e.hasLightIconSlot ? "Éclairage" : c.label : void 0, x = [e.title, e.area].filter(Boolean).join(" · ") || _ || (t.room_icon && y !== m ? c?.label || "Pièce" : ""), b = c ? this.lightReadingShortcut(c) : m;
    if (!c && t.lighting?.information && o.length > 1 && de(t.lighting.readings?.power)) {
      const z = o.filter((H) => H.power === "on").length, P = t.lighting.display ?? "both", j = P === "both" ? 68 : 44;
      u.push({ key: "light-reading", minimum: j, width: j, priority: 5, render: () => p`
        <button class="brightness-shortcut" type="button" aria-label="Détails des éclairages" ?disabled=${d}
          @click=${(H) => this.panel.details(o[0].id, H.currentTarget)}>
          ${P !== "value" ? p`<ha-icon .icon=${z ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : m}
          ${P !== "icon" ? o.every((H) => H.available) ? `${z}/${o.length}` : "—" : m}
        </button>` });
    }
    const A = a.find((z) => z.domain === "climate"), v = t.climate?.hide_icon_when_off === !0 && A?.available === !0 && O(this.homeAssistant?.states, A.id)?.state === "off", w = n.width < 225 ? 58 : y !== m ? 84 : 62, S = y === m ? 16 : 43;
    x && u.push({
      key: "title",
      minimum: w,
      width: w,
      priority: 1,
      preferred: Math.max(w, this.headingWidth + S),
      fallback: !!c,
      render: () => {
        const z = p`<div class="identity" ?data-icon-pending=${_ && e.hasLightIconSlot}
        title=${x}>
        ${e.title ? p`<h2>${e.title}</h2>` : m}
        ${e.area ? p`<div class="area">${e.area}</div>` : m}
        ${_ ? p`<span>${_}</span>` : m}
      </div>`;
        return c ? this.shortcut(
          c,
          !1,
          { contents: z, icon: y, on: e.iconOn, title: x },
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
      const U = F === "show_temperature" && un(t) && z.value ? this.temperatureTrend.direction : void 0, Je = H.map((J, me) => ({ variant: J, index: me, width: Math.max(44, ee[me]), trend: void 0 })), Ae = U ? [
        ...Je.flatMap(({ variant: J, index: me }) => J.value || J.kind === "icon" ? [{ variant: J, index: me, width: Math.max(44, ee[me] + 17), trend: U }] : [])
      ] : Je, Ie = () => Ae.find((J) => J.width <= q.get(F)), Ne = F === "show_temperature" || F === "show_humidity";
      Ne && h.set(F, () => {
        const J = Ie();
        return (this.emphasisWidths[F]?.[J.index] ?? 1 / 0) + (J.trend ? 18 : 0);
      });
      const Ke = Ae.map((J) => J.width), Di = U === "up" ? "en hausse" : U === "down" ? "en baisse" : "stable";
      u.push({
        key: F,
        minimum: Math.min(...Ke),
        width: Ke[0],
        alternatives: Ke,
        priority: F === "show_temperature" ? 2 : F === "show_humidity" ? 4 : F === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: J, trend: me } = Ie(), ks = Ne && !z.value && !!J.value;
          return p`
          <button type="button" data-metric=${F} data-band-focus=${F} class="metric" data-opening=${z.opening ?? m}
            style=${te({ "--measure-color": z.comfort })}
            data-opening-entity=${F.startsWith("opening:") ? P[0] : m}
           title=${me ? `${j} · Tendance ${Di}` : j}
          data-variant=${J.kind}
           aria-label=${me ? `${j} · Tendance ${Di}` : j} ?disabled=${d || !P.length}
           @click=${(As) => P.length === 1 ? this.moreInfo(P[0], V) : this.panel.details("room", As.currentTarget)}>
           <span class="metric-body" ?data-emphasis=${f.has(F)} aria-hidden="true">
             ${ks ? p`<span class="value ambient-unavailable">Indisp.</span>` : ge(J, !1, "", Ne)}
             ${me ? _n(me) : m}
           </span>
           ${J.value && F === "show_temperature" ? this.graph("temperature") : J.value && F === "show_humidity" ? this.graph("humidity") : m}
        </button>`;
        }
      });
    }
    for (const z of a) {
      if (z === c && x) continue;
      const P = z === A && v, j = this.climateContents(z);
      if (j) {
        const { icon: U, name: Je, width: Ae, targetWidth: Ie } = j;
        if (P || !U && !Je && !Ie) continue;
        const Ne = Ae - j.nameWidth;
        u.push({
          key: "climate",
          width: Ae,
          minimum: U ? 44 : Math.max(44, Ie || Ae),
          alternatives: U && Je && Ie ? [Ae, Ne] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (Ke) => this.shortcut(z, Ke, void 0, !1, !1, N.widths.get("climate") === Ne)
        });
        continue;
      }
      const H = z.readings.some((U) => U.inline && (U.kind === "setpoint" && (z.compactValue || z.compactRange) || U.kind === "equipment-temperature" && !U.automatic));
      if (P && !H) continue;
      const F = z.domain === "light" ? b !== m : P ? H : t.climate?.show_target_temperature !== !1 && de(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && de(t.climate.readings.current_temperature), V = z.domain === "climate" && z.readings.some((U) => U.inline && !U.automatic), ee = V || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      u.push({
        key: z.domain,
        minimum: P ? ee : 44,
        width: F ? z.domain === "climate" ? ee : 106 : 44,
        priority: z === c ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !P,
        render: (U) => this.shortcut(z, U && F || V, void 0, z !== r, P)
      });
    }
    if (x && b !== m) {
      const z = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((P) => de(P) && (P.content || P.mode && P.mode !== "auto")) ? 106 : 62;
      u.push({
        key: "light-reading",
        minimum: z,
        width: z,
        priority: 7,
        render: () => b
      });
    }
    const M = e.metrics.some((z) => z.console), k = l.some((z) => z.commands.length || z.readings.length || !z.available && (z.domain === "light" ? t.lighting?.enabled !== !1 : t.climate?.enabled !== !1)), C = !u.length && !l.length && !M;
    if (C && !this.image) return m;
    const E = c && !d ? this.panel.feedback(c.id).message : void 0;
    !C && t.show_more !== !1 && u.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => p`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
         title="Détails" ?disabled=${d}
         @click=${(z) => this.panel.details(l[0]?.id ?? "room", z.currentTarget)}>…</button>` });
    const I = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((P) => P.field.startsWith("opening:"))) {
        const P = ["title", ...yi(t, !x), "more", "console"], j = new Map(
          e.metrics.filter((V) => V.legacyGroup).map((V) => [V.field, V.legacyGroup])
        ), H = (V) => {
          if (V === "light" || V === "light-reading") return "lighting";
          const ee = V.startsWith("opening:") ? j.get(V) ?? "openings" : V.startsWith("show_") ? V.slice(5) : V, U = t.indicator_order;
          return bi(ee) && U?.includes("openings") && !U.includes(ee) ? "openings" : ee;
        }, F = (V) => {
          const ee = H(V), U = j.get(V) ?? V.slice(5);
          return P.indexOf(ee) * 3 + (ee !== "openings" || U === "doors" ? 0 : U === "windows" ? 1 : 2);
        };
        u.sort((V, ee) => F(V.key) - F(ee.key));
      }
      const z = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return pn(n, z, u, !!this.image);
    };
    let N = I();
    if (v && A && !Ue(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !N.widths.has("climate") && t.show_more === !1 && !(c && N.widths.has(x ? "title" : "light"))) {
      const z = u.findIndex((j) => j.key === "climate"), P = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${A.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${d}
          @click=${(j) => this.panel.details(A.id, j.currentTarget)}>Climat</button>`
      };
      z >= 0 ? u.splice(z, 1, P) : u.push(P), N = I();
    }
    const D = c && c !== r && !t.lighting?.tap_details && c.commands.some((z) => z.key === "on" || z.key === "off"), W = c && N.widths.has(x ? "title" : "light") && (!D || !t.lighting?.disable_hold), Q = N.widths.has("climate") || N.widths.has("light-reading") || W;
    t.show_more === !1 && !Q && (M || k) && (u.push({ key: "console", minimum: 44, width: 72, priority: 0, fallback: !0, render: (z) => p`
        <button type="button" class="console-access" data-band-focus="console" aria-label=${M ? "Ouvrir la console de la pièce" : "Commandes de la pièce"}
          aria-haspopup="dialog" ?disabled=${d}
          @click=${(P) => this.panel.details(M ? "room" : l[0]?.id ?? "room", P.currentTarget)}>
           ${z ? M ? "Détails" : "Réglages" : M ? "Infos" : "Régler"}
        </button>` }), N = I());
    const { side: ne, overlay: se, padding: he, blockPadding: Ze, size: le } = N, pt = !this.image && t.band !== "side" && n.width >= 225 && pn({ width: n.width, height: 104 }, t.band, u, !1).rows.length === 2, q = new Map(N.widths);
    for (const z of N.rows) {
      let P = (ne ? le : n.width) - 2 * he - 3 * (z.length - 1) - z.reduce((j, H) => j + (H === "title" ? u.find((F) => F.key === H).preferred : N.widths.get(H)), 0);
      for (const j of ["show_temperature", "show_humidity"]) {
        if (!z.includes(j)) continue;
        const H = N.widths.get(j), F = Math.max(0, (h.get(j)?.() ?? 1 / 0) - H);
        F <= Math.max(0, P) && (f.add(j), N.widths.set(j, H + F), P -= F);
      }
    }
    const K = (z) => {
      const P = u.find((H) => H.key === z), j = N.widths.get(z);
      return p`<div class=${z === "title" ? "band-identity" : "cell"} data-band-group=${z}
        style=${te({ width: `${j}px` })}>${P.render(j === P.width)}</div>`;
    }, pe = p`<div class="room-summary">
      ${x ? p`<strong>${x}</strong>` : m}
       ${e.metrics.map(({ description: z, ids: P, history: j }) => p`
        ${P.length === 1 ? m : p`<span>${z}</span>`}
        ${P.map((H) => ot(H, p`
           <button type="button" ?disabled=${d} @click=${() => this.moreInfo(H, j)}>
            ${P.length === 1 ? z : H}
          </button>`))}`)}
    </div>`;
    return p`
      ${this.image ? p`<div class="art" style=${te({
      bottom: !ne && !se ? `${rs}px` : void 0,
      right: ne ? `${Ni(n.width)}px` : void 0
    })}>${Pa(this.image, this.lights)}</div>` : m}
       ${N.rows.length ? p`<div class="band" ?data-side=${ne} ?data-overlay=${se} ?data-immersive=${!!this.image}
        ?data-two-rows=${pt}
        style=${te({
      "--lamp": e.iconColor,
      width: ne ? `${le}px` : void 0,
      height: ne ? void 0 : `${le}px`,
      padding: `${Ze}px ${he}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(N, n)}
        ${N.rows.map((z) => {
      const P = z.filter((j) => j !== "title");
      return p`<div class="band-row">
            ${z.includes("title") ? K("title") : m}
            ${P.length ? p`<div class="band-indicators">${xe(P, (j) => j, K)}</div>` : m}
          </div>`;
    })}
        <span class="sr-only" role="status">${E}</span>
       </div>` : m}
      ${this.panel.render(
      l,
      d,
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
    return Rn("Noctis Room Card", p`
      ${e?.illumination && this.config ? p`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${te({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : m}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : m}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? p`<div class="heading-probe" style=${te({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? p`<b>${e.title}</b>` : m}${e.area ? p`<small>${e.area}</small>` : m}
          </div>` : m}
          ${e?.metrics.map(({ field: s, variants: a, sizing: o }) => (o ?? a).map((r) => p`
            <div class="metric-body" data-probe-metric=${s}>${ge(r, !0)}</div>
            ${this.compact && (s === "show_temperature" || s === "show_humidity") ? p`<div class="metric-body" data-emphasis data-probe-metric=${s}>${ge(r, !0, "", !0)}</div>` : m}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" style=${te({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + Y.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : m}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : m}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${te({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: a }) => {
      const o = e.metrics[s], r = o.variants[a];
      return p`
                   <li class="metric" data-metric=${o.field} data-variant=${r.kind} data-opening=${o.opening ?? m}
                      style=${te({ "--measure-color": o.comfort })}
                      data-opening-entity=${o.field.startsWith("opening:") ? o.ids[0] : m}
                      title=${o.description}>
                     <div class="metric-body" aria-hidden="true">${ge(r, !1, "", o.field === "show_temperature" || o.field === "show_humidity")}
                       ${o.field === "show_temperature" && this.temperatureTrend.direction ? p`
                           ${_n(this.temperatureTrend.direction)}` : m}
                     </div>
                    <span class="sr-only">${o.description}</span>
                  </li>`;
    })}
            </ul>
          ` : m}
        </div>
      ` : m}
      ${!this.compact && n && this.controls ? p`
        <div class="equipment-slot" style=${te({ "--equipment-height": `${n}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * Y.padding,
      n,
      e?.title,
      (s, a, o, r) => {
        this.panel.activate(s, a, o, this.config, () => this.homeAssistant, this.inEditor(), r);
      },
      void 0,
      this.ambient(),
      this.config?.show_more
    )}
        </div>
      ` : m}
    `);
  }
  static styles = [Oi, Pn, Da, co, ye`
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
      --noctis-intrinsic-height: ${fe(wn)}px;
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
  `, Za, bo];
}
function $e(i) {
  return Object.entries(i).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function L(i) {
  return i.currentTarget.value;
}
class $o extends ke {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    this.config = as(e);
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new Ai(() => this.requestUpdate());
  resumeTrend = () => {
    this.ownerDocument.visibilityState !== "hidden" && this.trend.resume();
  };
  disconnectedCallback() {
    super.disconnectedCallback(), this.ownerDocument.removeEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeTrend), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && e.ambient_enabled !== !1 && e.show_temperature !== !1 && B(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      ms(
        this.hass,
        ce[0],
        t,
        O(this.hass?.areas, e.area),
        $i(this.hass, e.area),
        n
      );
      const s = e.history;
      this.trend.sync(this.hass, n[0], s?.style && s.style !== "off" && s.temperature !== !1 && s.opacity !== 0 ? s.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, xn(this, e);
  }
  selector(e, t, n, s, a) {
    return this.hass && customElements.get("ha-selector") ? p`
      <ha-selector .hass=${this.hass} .selector=${t} .value=${n} .label=${e} .required=${!1}
        @value-changed=${(o) => {
      o.stopPropagation(), s(o.detail.value);
    }}></ha-selector>
    ` : a();
  }
  changeText(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t ? n[e] = t : delete n[e], this.changeConfig(n);
  }
  changeMetric(e, t, n) {
    if (!this.config) return;
    const s = { ...this.config.metrics }, a = { ...s[e] };
    n === void 0 ? Reflect.deleteProperty(a, t) : a[t] = n, Object.keys(a).length ? s[e] = a : delete s[e];
    const o = { ...this.config, metrics: s };
    Object.keys(s).length || delete o.metrics, this.changeConfig(o);
  }
  searches = /* @__PURE__ */ new Map();
  advanced = /* @__PURE__ */ new Set();
  picker(e, t, n, s, a, o = !0, r, l) {
    const c = (w) => typeof r == "string" ? w === r : r?.has(w), d = oi(this.hass, t, this.config?.area).filter((w) => !c(w.id)), u = d.filter((w) => w.local && w.matching), h = typeof t != "string" && cs(t, $i(this.hass, this.config?.area)), f = typeof t != "string" && wi(t, O(this.hass?.areas, this.config?.area)), y = t === "light" || t === "climate", g = y ? ht(this.hass, this.config?.area).filter((w) => w.startsWith(`${t}.`)) : t === "opening" ? us(this.hass, this.config?.area) : [], $ = t === "opening" ? g : u.map((w) => w.id), _ = y ? Rt(this.hass, this.config?.area, t).filter((w) => !c(w)) : f ? [f] : $.length === 1 ? $ : [], x = n ?? (o ? _ : []), b = this.searches.get(e) ?? "", A = this.advanced.has(e), v = d.filter((w) => !x.includes(w.id) && (A || w.matching) && w.label.toLowerCase().includes(b.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !f && h ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : m}
      ${n === void 0 && f ? p`<small>Référence définie dans Home Assistant.</small>` : m}
      ${n === void 0 && !f && o && (y ? g.length : $.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : m}
      ${l ? m : x.length ? x.map((w) => p`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${d.find((S) => S.id === w)?.label ?? w}</span>
        <button type="button" aria-label=${`Retirer ${w}`} @click=${() => a(x.filter((S) => S !== w))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      ${d.length > 10 || b ? p`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${G(b)} @input=${(w) => {
      this.searches.set(e, L(w)), this.requestUpdate();
    }}>` : m}
      <select aria-label=${e} data-value="" @change=${(w) => {
      const S = L(w);
      v.some((M) => M.id === S) && (this.searches.delete(e), a(s ? [...x, S] : [S]));
    }}><option value="">${s ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((w) => p`<optgroup label=${w ? "Dans la zone" : "Autres entités"}>
          ${v.filter((S) => S.local === w).slice(0, 100).map((S) => p`<option value=${S.id}>${S.label}</option>`)}
        </optgroup>`)}
      </select>
      ${v.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : m}
      ${o && n !== void 0 ? p`<button type="button" @click=${() => a(void 0)}>Suivre la zone</button>` : m}
      ${d.some((w) => !w.matching) ? this.checkbox("Avancé : inclure les entités atypiques", A, (w) => {
      w ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : m}
      ${l ?? m}
    </div>`;
  }
  category(e, t, n, s) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${G(t)}
          @change=${(a) => n(a.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? s : m}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = ds(this.hass, e), n = ss(e), s = !n.length && !!e.openings, a = e.openings?.enabled ?? (!!e.openings || n.some((h) => kt(e, h) && B(e.metrics?.[h.key]) && e.metrics?.[h.key]?.opening_visibility !== "hidden")), o = (h) => this.changeConfig({ ...e, openings: { ...e.openings, items: h } }), r = new Set(n.flatMap(({ key: h }) => e.metrics?.[h]?.entities ?? [])), l = oi(this.hass, "opening", e.area), c = new Map(t.map((h) => [h.entity, h])), d = (h) => o(h?.map((f) => c.get(f) ?? { entity: f })), u = p`<strong>Ouvertures configurées</strong>${xe(t, ({ entity: h }) => h, (h, f) => {
      const { entity: y } = h, g = l.find((x) => x.id === y)?.label ?? y, $ = (x) => o(t.map((b) => b === h ? { ...h, ...x } : b)), _ = (x) => {
        const b = [...t], A = f + x;
        A < 0 || A >= b.length || ([b[f], b[A]] = [b[A], b[f]], o(b.map((v) => ({ ...v, legacy_group: void 0 }))));
      };
      return p`<details class="opening-entry" data-entity=${y}>
        <summary>${g}</summary>
        <fieldset>
          <label>Type
            <select data-value=${h.type ?? "auto"}
              @change=${(x) => $({ type: L(x) })}>
              ${$e({ auto: "Automatique", ...Object.fromEntries(Object.entries(je).map(([x, b]) => [x, b.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${h.type === "custom" ? p`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([x, b]) => this.selector(
        b,
        { icon: {} },
        h[x],
        (A) => $({ [x]: typeof A == "string" ? A.trim() : void 0 }),
        () => p`<label>${b}<input .value=${G(h[x] ?? "")} placeholder="mdi:door"
                @change=${(A) => $({ [x]: L(A).trim() })}></label>`
      ))}
          ` : m}
          <label>Affichage
            <select data-value=${h.visibility ?? "always"}
              @change=${(x) => $({ visibility: L(x) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${g}`} aria-disabled=${String(f === 0)} @click=${() => _(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${g}`} aria-disabled=${String(f === t.length - 1)} @click=${() => _(1)}>↓</button>
            <button type="button" aria-label=${`Retirer ${g}`} @click=${() => o(t.filter((x) => x !== h))}>Retirer</button>
          </div>
        </fieldset>
      </details>`;
    })}`;
    return this.category("Ouvertures", a, (h) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: h } }), p`
      ${a ? p`<fieldset aria-label="Ouvertures">
        ${this.picker(
      "Ajouter une ouverture",
      "opening",
      s ? e.openings?.items?.map((h) => h.entity) : t.map((h) => h.entity),
      !0,
      d,
      s,
      r,
      t.length ? u : void 0
    )}
        ${n.length ? p`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((h) => {
      const f = e.metrics?.[h.key], y = [...new Set(f?.entities)], $ = kt(e, h) && B(f) && f?.opening_visibility !== "hidden" && f?.mode !== "console" && y.length > 0 && y.every((x) => !c.has(x)), _ = () => {
        const x = f?.opening_icon && ct[f.opening_icon], b = y.map((k) => ({
          entity: k,
          type: "custom",
          icon: x && x.closed || f?.icon?.trim() || h.inactiveIcon,
          open_icon: x && x.open || f?.icon?.trim() || h.icon,
          visibility: f?.opening_visibility === "open" ? "open" : "always",
          legacy_group: h.key
        })), A = { ...e.metrics };
        delete A[h.key];
        const v = yi(e), w = (k) => {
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
      return p`${this.renderMetric(e, h)}
              ${$ ? p`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${_}>Séparer : ${h.label}</button>` : m}`;
    })}
        </fieldset></details>` : m}
      </fieldset>` : m}
    `);
  }
  renderMetric(e, t) {
    const { key: n, label: s, field: a } = t, o = e.metrics?.[n], r = kt(e, t) && B(o) && o?.opening_visibility !== "hidden", l = o?.mode ?? "icon";
    return this.category(s, r, (c) => {
      const d = { ...o };
      c && (delete d.visible, d.mode === "hidden" && delete d.mode, d.opening_visibility === "hidden" && delete d.opening_visibility), this.changeConfig({ ...e, [a]: c, ...c && o ? { metrics: { ...e.metrics, [n]: d } } : {} });
    }, p`${r ? p`<fieldset aria-label=${s}>
      ${this.picker(s, t, o?.entities, !0, (c) => this.changeMetric(n, "entities", c))}
      <label>Afficher
        <select data-value=${o?.active_only || o?.opening_visibility === "open" ? "open" : "always"}
          @change=${(c) => n === "presence" ? this.changeMetric(n, "active_only", L(c) === "open") : this.changeMetric(n, "opening_visibility", L(c))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${l !== "value" ? p`<details><summary>Avancé</summary><fieldset>
             ${n === "doors" || n === "windows" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${o?.opening_icon ?? ""} @change=${(c) => {
      this.changeMetric(n, "opening_icon", L(c) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(ct).map(([c, d]) => p`<option value=${c}>${d.label}</option>`)}
                 </select>
               </label>` : m}
        ${o?.opening_icon ? m : this.selector(
      "Icône personnalisée",
      { icon: {} },
      o?.icon,
      (c) => this.changeMetric(n, "icon", typeof c == "string" && c.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${G(o?.icon ?? "")} placeholder=${t.icon}
            @change=${(c) => this.changeMetric(n, "icon", L(c).trim() || void 0)}></label>`
    )}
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
          @change=${(s) => n(s.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [ce[0], ce[1]], n = e.ambient_enabled !== !1, s = e.ambient_device, a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
    for (const [b, A] of Object.entries(this.hass?.entities ?? {})) {
      if (!b.startsWith("sensor.") || !A?.device_id || A.hidden || A.entity_category) continue;
      const v = O(this.hass?.states, b);
      (!v || !v.attributes.device_class && ["unknown", "unavailable"].includes(v.state)) && o.add(A.device_id);
    }
    const r = t.map((b) => oi(this.hass, b, e.area).filter((A) => {
      const v = O(this.hass?.entities, A.id);
      if (!A.matching || v?.hidden || v?.entity_category) return !1;
      const w = v?.device_id, S = O(this.hass?.devices, w);
      return w && S && a.set(w, S.name_by_user || S.name || w), !0;
    })), l = r.map((b) => b.filter((A) => !s || O(this.hass?.entities, A.id)?.device_id === s)), c = (b) => {
      const A = { ...e.metrics }, v = { ...e, metrics: A, ambient_device: b || void 0 };
      if (b) for (const [w, S] of t.entries()) {
        const M = r[w].filter((C) => O(this.hass?.entities, C.id)?.device_id === b).map((C) => C.id), k = A[S.key];
        A[S.key] = { ...k, entities: M.length === 1 && !o.has(b) ? M : [] }, v[S.field] = M.length > 0, M.length && !B(k) && (A[S.key] = { ...A[S.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(v);
    }, d = (b) => e[`show_${b}`] !== !1 && B(e.metrics?.[b]), u = e.history ?? {}, h = (b) => this.changeConfig({ ...e, history: { ...u, ...b } }), f = t.filter(({ key: b }) => d(b) && e.metrics?.[b]?.mode !== "console"), y = u.style && u.style !== "off" && f.some(({ key: b }) => u[b] !== !1), g = u.profile ?? "custom", $ = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, _ = e.background?.cozy && $[e.background.cozy], x = (b, A) => {
      const [v, w] = xt(u, b);
      return p`${["min", "max"].map((S, M) => p`<label>${A} · ${M ? "maximum" : "minimum"} (${b === "temperature" ? "°C" : "%"})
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
    return this.category("Ambiance intérieure", n, (b) => this.changeConfig({ ...e, ambient_enabled: b }), p`
      <fieldset>
        <label>Appareil de mesure<select data-value=${s ?? ""} @change=${(b) => c(L(b))}>
          <option value="">Zone ou sélection manuelle</option>
          ${s && !a.has(s) ? p`<option value=${s}>Appareil indisponible</option>` : m}
          ${Array.from(a, ([b, A]) => p`<option value=${b}>${A}</option>`)}
        </select></label>
        ${t.map(({ key: b, field: A, label: v }, w) => {
      const S = e.metrics?.[b], M = S?.entities, k = l[w], C = M?.[0];
      return s && !k.length && !C ? m : p`${this.checkbox(`Afficher ${w ? "l’humidité" : "la température"}`, d(b), (E) => {
        const I = { ...S };
        E && (delete I.visible, I.mode === "hidden" && delete I.mode), this.changeConfig({ ...e, [A]: E, ...S ? { metrics: { ...e.metrics, [b]: I } } : {} });
      })}
          ${d(b) && !(s && k.length === 1 && C === k[0].id) ? p`<label>${v}<select aria-label=${v} data-value=${C ?? (M || s ? "-" : "")}
            @change=${(E) => {
        const I = L(E);
        this.changeMetric(b, "entities", I === "-" ? [] : I ? [I] : void 0);
      }}>
            ${s ? m : p`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${C && !k.some((E) => E.id === C) ? p`<option value=${C}>${C} · à vérifier</option>` : m}
            ${k.map((E) => p`<option value=${E.id}>${E.local ? "Zone · " : ""}${E.label}</option>`)}
          </select></label>
          ${!C && s && o.has(s) ? p`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !C && (s ? k.length > 1 : !M && k.filter((E) => E.local).length > 1 && !wi(t[w], O(this.hass?.areas, e.area))) ? p`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : m}` : m}`;
    })}
        ${f.some((b) => b.key === "temperature") ? p`
          ${this.checkbox(
      "Afficher la tendance thermique",
      (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
      (b) => this.changeMetric("temperature", "show_trend", b)
    )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : m}` : m}
        ${f.length ? p`<label>Historique graphique<select data-value=${u.style ?? "off"}
          @change=${(b) => h({ style: L(b) })}>${$e(Un)}</select></label>
          ${u.style && u.style !== "off" ? p`
            ${f.map(({ key: b, label: A }) => p`<div class="history-option">
              ${this.checkbox(`Historique · ${A}`, u[b] !== !1, (v) => h({ [b]: v }))}
              ${u[b] !== !1 && u.coloring !== "comfort" ? p`<input type="color" aria-label=${`Couleur · ${A}`} .value=${u[`${b}_color`] ?? Bn[b]}
                @input=${(v) => h({ [`${b}_color`]: L(v) })}>` : m}</div>`)}
          ` : m}
          ${y && Gn(u.style) ? p`
            <label>Largeur<select aria-label="Largeur" data-value=${u.width ?? "card"}
              @change=${(b) => h({ width: L(b) })}>${$e(Wn)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${u.layout ?? "overlay"}
              @change=${(b) => h({ layout: L(b) })}>${$e(Vn)}</select></label>
            ${this.checkbox("Différencier les courbes", !!u.differentiate, (b) => h({ differentiate: b }))}
          ` : m}
          ${y ? p`<label>Coloration<select data-value=${u.coloring ?? "fixed"}
            @change=${(b) => h({ coloring: L(b) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>` : m}
          ${this.checkbox("Colorer également les valeurs actuelles", !!u.color_values, (b) => h({ color_values: b }))}
          ${u.color_values || y && u.coloring === "comfort" ? p`
            <label>Profil de confort<select data-value=${g} @change=${(b) => h({ profile: L(b) })}>
              ${Object.entries(Tt).map(([b, [A]]) => p`<option value=${b}>${A}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${xt(u, "temperature").join(" à ")} °C · ${xt(u, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!u.profile && _ ? p`<small>Suggestion d’après l’illustration : ${Tt[_][0]}.</small>` : m}
            ${g === "custom" ? p`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${f.filter(({ key: b }) => u.color_values || u[b] !== !1).map(({ key: b, label: A }) => x(b, A))}
            </fieldset></details>` : m}` : m}
          ${y ? p`
            <label>Période<select data-value=${u.period ?? 6} @change=${(b) => h({ period: Number(L(b)) })}>
              ${[3, 6, 12, 24].map((b) => p`<option value=${b}>${b} h</option>`)}</select></label>
            <label>Opacité · ${u.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(u.opacity ?? 42)}
              @input=${(b) => h({ opacity: Number(L(b)) })}></label>` : m}` : m}
      </fieldset>`);
  }
  equipment(e, t) {
    const n = t === "lighting", s = e[t], a = !!s && s.enabled !== !1, o = s?.information ?? a, r = e.lighting ?? {}, l = e.climate ?? {}, c = Ue(l), d = (k) => {
      const C = { enabled: a, information: o, ...s, ...k };
      !n && !s && (C.auto_entity = !0);
      for (const E of Object.keys(C)) C[E] === void 0 && delete C[E];
      this.changeConfig({ ...e, [t]: C });
    }, u = Rt(this.hass, e.area, "climate"), h = l.entity ?? (l.auto_entity && u.length === 1 ? u[0] : void 0), f = O(this.hass?.states, h), { modes: y, single: g, range: $, on: _, off: x } = vs(f), b = g || $, A = {
      band_icon: o && c.band_icon,
      band_name: o && c.band_name,
      band_targets: o && c.band_targets
    }, v = (k) => {
      const C = { ...A, ...k };
      d({ ...C, display: void 0, information: !0 });
    }, w = Pi(this.hass, e.area, r).map(({ id: k }) => ys(O(this.hass?.states, k))), S = n ? p`
      ${this.picker(
      "Éclairage global",
      "light",
      r.global_entity ? [r.global_entity] : [],
      !1,
      (k) => d({ global_entity: k?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      r.entities,
      !0,
      (k) => d({ entities: k }),
      !0,
      r.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      l.entity ? [l.entity] : l.auto_entity ? void 0 : [],
      !1,
      (k) => d({ entity: k?.[0], auto_entity: k === void 0 })
    ), M = a || o;
    return this.category(
      n ? "Éclairage" : "Chauffage et climatisation",
      M,
      (k) => d({ information: k, enabled: !1, ...!n && k && c.explicit && !c.band_icon && !c.band_name && !c.band_targets ? { band_icon: !0 } : {} }),
      p`
      <fieldset>
        ${S}
        ${n ? p`<label>Affichage<select data-value=${o ? r.display ?? "both" : "hidden"}
          @change=${(k) => d({
        information: L(k) !== "hidden",
        display: L(k) === "hidden" ? r.display : L(k)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : p`
          ${this.checkbox("Afficher l’icône du mode", A.band_icon, (k) => v({ band_icon: k }))}
          ${this.checkbox("Afficher le nom du mode", A.band_name, (k) => v({ band_name: k }))}
          ${b || A.band_targets || !f ? this.checkbox(
        "Afficher les consignes",
        A.band_targets,
        (k) => v({ band_targets: k })
      ) : m}
          ${A.band_icon || A.band_name || A.band_targets ? this.checkbox(
        "Masquer lorsque l’équipement est arrêté",
        !!l.hide_icon_when_off,
        (k) => v({ hide_icon_when_off: k })
      ) : m}`}
        ${this.checkbox("Commandes", a, (k) => d({ enabled: k }))}
        ${a ? n ? p`
          ${Object.entries(Xn).map(([k, C]) => {
        const E = k;
        return E === "show_power" || w.some((I) => I?.[E]) ? this.checkbox(
          C,
          r[E] !== !1,
          (I) => d({ [E]: I })
        ) : m;
      })}
          ${r.show_power !== !1 && (r.global_entity || o && w.length === 1) ? p`
            <label>Appui<select data-value=${r.tap_details ? "details" : "toggle"}
              @change=${(k) => d({ tap_details: L(k) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir les réglages</option>
            </select></label>
            ${r.tap_details ? m : this.checkbox(
        "Appui long : ouvrir les réglages",
        !r.disable_hold,
        (k) => d({ disable_hold: !k })
      )}` : m}
        ` : h ? p`
          ${Object.entries(Qn).map(([k, C]) => {
        const E = k;
        return E === "show_setpoint" && b || E === "show_turn_on" && _ || E === "show_turn_off" && (x || y?.includes("off")) ? this.checkbox(C, l[E] !== !1, (I) => d({ [E]: I })) : m;
      })}
          ${y?.some((k) => Object.hasOwn(qe, k)) ? p`<strong>Modes proposés</strong>` : m}
          ${Object.entries(qe).filter(([k]) => y?.includes(k)).map(([k, C]) => this.checkbox(
        C,
        l.modes?.[k] !== !1,
        (E) => d({ modes: { ...l.modes, [k]: E } })
      ))}
        ` : m : m}
        ${o ? p`
          <details><summary>Avancé · détails</summary><fieldset>
            ${Object.entries(n ? ue : ve).map(([k, { label: C }]) => {
        if (n && k !== "power" && !w.some((D) => D?.[`show_${k}`]) || !n && (k === "target_temperature" && !b || !h || k === "current_temperature" && f?.attributes.current_temperature === void 0)) return m;
        const E = s?.readings ?? {}, I = O(E, k), N = (D) => d({ readings: { ...E, [k]: { ...I, ...D } } });
        return !n && (l.display || c.explicit) && k !== "current_temperature" ? m : p`${this.checkbox(C, B(I), (D) => N({ visible: D, mode: I?.mode === "hidden" ? void 0 : I?.mode }))}
                ${B(I) ? p`<label>Icône · ${C}
                  <input .value=${G(I?.icon ?? "")} placeholder="Par défaut"
                    @change=${(D) => N({ icon: L(D).trim() })}></label>` : m}`;
      })}
          </fieldset></details>
        ` : m}
      </fieldset>`
    );
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], s = Math.min(this.zoneIndex, n.length - 1), a = n[s], o = e.scene ? fi(e.scene) : e.url, r = (c) => t({
      ...e,
      zones: n.map((d, u) => u === s ? { ...d, ...c } : d)
    }), l = (c, d, u) => this.picker(c, "zone", d ? [d] : [], !1, (h) => {
      h?.[0] && u(h[0]);
    }, !1);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? ot(n.length, l("Nouvelle source", void 0, (c) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: c, x: 50, y: 50, extent: 70, dynamic: c.startsWith("light.") }] });
    })) : m}
        ${a ? p`
          <label>Zone active<select data-value=${s} @change=${(c) => {
      this.zoneIndex = Number(L(c)), this.requestUpdate();
    }}>${n.map((c, d) => p`<option value=${d}>${d + 1} · ${c.entity}</option>`)}</select></label>
          ${l("Entité de la zone", a.entity, (c) => r({ entity: c }))}
          ${this.renderRoot.querySelector(".zones")?.open ? p`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(c) => {
      if (!c.detail) return;
      const d = c.currentTarget.getBoundingClientRect(), u = (h) => Math.min(100, Math.max(0, Math.round(h * 1e3) / 10));
      r({ x: u((c.clientX - d.left) / d.width), y: u((c.clientY - d.top) / d.height) });
    }}>
              <img alt="" src=${o ?? ""} referrerpolicy="no-referrer">
              ${n.map((c, d) => p`<b ?data-current=${d === s}
                style=${`left:${c.x}%;top:${c.y}%`}>${d + 1}</b>`)}
            </button>` : m}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([c, d]) => p`<label>${d} · ${a[c] ?? 100} %
              <input type="range" min=${c === "extent" ? 1 : 0} max=${c === "extent" ? 200 : 100} step=".1"
                .value=${String(a[c] ?? 100)}
                @input=${(u) => r({ [c]: u.target.valueAsNumber })}>
            </label>`)}
          ${a.layer ? m : p`
            ${a.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!a.dynamic,
      (c) => r({ dynamic: c })
    ) : m}
            <label>Teinte fixe ou de repli <input type="color" .value=${a.color ?? "#ffad56"}
              @change=${(c) => r({ color: L(c) })}></label>`}
          ${["mask", "layer"].map((c) => p`<label>${c === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${G(a[c] ?? "")}
              @change=${(d) => {
      const u = d.target;
      u.setCustomValidity(!u.value || qt(u.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), u.reportValidity() && r({ mask: void 0, layer: void 0, [c]: u.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((c, d) => d !== s) })}>
            Supprimer cette zone</button>` : m}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = (o, r = !1) => {
      const l = { ...e };
      r && (l.mode = o ? "immersive" : "standard");
      const c = { ...t };
      delete c.url, delete c.scene, delete c.cozy, r && t.cozy !== o?.cozy && delete c.sources, o || c.zones?.length ? l.background = { ...c, ...o } : delete l.background, this.changeConfig(l);
    }, s = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, a = t.cozy;
    return p`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !a)}
            @click=${() => n(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(De).map((o) => p`
            <button type="button" aria-pressed=${String(a === o)}
              @click=${() => n({ cozy: o }, !0)}>
              <img alt="" loading="lazy" src=${Ot(o)}>Cozy · ${o === "salon-rustique" ? "Salon rustique" : it[o][0]}
            </button>`) : m}
        </div>
        ${a ? p`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${De[a].map((o, r) => {
      if (pi(a, r) === "binary_sensor") return m;
      const l = t.sources?.[r] || void 0, c = pi(a, r), d = (h) => typeof h == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(h) && h.startsWith(`${c}.`), u = (h) => {
        const f = De[a].map((y, g) => t.sources?.[g] ?? "");
        f[r] = d(h) ? h : "", n({ ...t, sources: f });
      };
      return ot(`${a}-${r}`, this.picker(
        o,
        c,
        l ? [l] : [],
        !1,
        (h) => u(h?.[0]),
        !1
      ));
    })}` : m}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(it).map((o) => p`
              <button type="button" aria-pressed=${String(t.scene === o)}
                @click=${() => n({ scene: o }, !0)}>
                <img alt="" loading="lazy" src=${fi(o)}
                  @error=${(r) => {
      r.target.hidden = !0;
    }}>${it[o][0]}
              </button>`) : m}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : m}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${G(t.url ?? "")}
            @input=${(o) => {
      const r = o.target;
      r.setCustomValidity(!r.value || Kn(r.value) ? "" : "Chemin local ou URL HTTPS attendu.");
    }}
            @change=${(o) => {
      const r = o.target;
      r.reportValidity() && n(r.value ? { url: r.value } : void 0, !0);
    }}>
        </label>
        ${a || t.scene || t.url ? [
      ["x", "Position horizontale", 50],
      ["y", "Position verticale", 50],
      ["zoom", "Zoom", 100],
      ["shade", "Voile de contraste", a === "salon-rustique" ? 0 : 8],
      ["opacity", "Opacité de l’image", 100]
    ].map(([o, r, l]) => p`
          <label>${r} · ${t[o] ?? l} %
            <input type="range" min=${o === "zoom" ? 100 : 0} max=${o === "zoom" ? 300 : 100}
              .value=${String(t[o] ?? l)}
              @input=${(c) => n({ ...t, [o]: c.target.valueAsNumber })}>
          </label>`) : m}
        ${t.scene || t.url ? p`
          ${this.checkbox(
      "Activer les zones sur cette image",
      t.interactive !== !1,
      (o) => n({ ...t, interactive: o })
    )}
          ${t.interactive === !1 ? m : this.zoneEditor(t, n)}
        ` : m}
      </fieldset>
    </details>`;
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && Fe(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !$t(this.hass?.areas, e.area)), n = [...new Set(yi(e, t).map((a) => bi(a) ? "openings" : a))], s = (a, o) => {
      if (o < 0 || o >= n.length || n[o] === a) return;
      const r = n.filter((l) => l !== a);
      r.splice(o, 0, a), this.changeConfig({ ...e, indicator_order: r });
    };
    return p`<ol class="indicator-order">
          ${xe(n, (a) => a, (a, o) => p`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), bi(this.draggedGroup) || s(this.draggedGroup, o), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${Le[a]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = a, r.dataTransfer?.setData("text/plain", Le[a]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${Le[a]}`} aria-disabled=${String(o === 0)}
                @click=${() => s(a, o - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${Le[a]}`} aria-disabled=${String(o === n.length - 1)}
                @click=${() => s(a, o + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return m;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((d) => {
      const u = $t(t, d);
      return u ? [{ id: d, name: u }] : [];
    }).sort((d, u) => d.name.localeCompare(u.name)), s = e.area && !$t(t, e.area), { manual: a, ...o } = es, r = e.background, l = r?.sources?.[4], c = (d) => {
      const u = De["salon-rustique"].map((h, f) => f === 4 ? d : r?.sources?.[f] ?? "");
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
      (d) => this.changeText("area", typeof d == "string" ? d : ""),
      () => p`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(d) => this.changeText("area", L(d))}>
              <option value="">Aucune zone</option>
              ${s ? p`<option value=${e.area}>Zone indisponible</option>` : m}
              ${n.map(({ id: d, name: u }) => p`<option value=${d}>${u}</option>`)}
            </select>
            ${n.length === 0 ? p`<small>Aucune zone disponible.</small>` : m}
          `
    )}
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([d, u]) => this.checkbox(
      u,
      e[d] !== !1,
      (h) => this.changeConfig({ ...e, [d]: h })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${Fe(e)} @change=${(d) => this.changeConfig({
      ...e,
      room_icon: L(d)
    })}>${$e(is)}</select>
        </label>
        ${Fe(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (d) => this.changeText("area_icon", typeof d == "string" ? d.trim() : ""),
      () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${G(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(d) => this.changeText("area_icon", L(d).trim())}>
          </label>`
    ) : m}
        ${e.show_name !== !1 ? p`
          <label for="name">Nom</label>
          <input id="name" .value=${G(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(d) => this.changeText("name", d.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${G(String(e.title_size ?? 24))}
              @change=${(d) => {
      const u = d.target;
      u.value && u.reportValidity() && this.changeConfig({ ...e, title_size: u.valueAsNumber });
    }}>
          </label>
        ` : m}

        ${!e.mode && !e.band && ze(e) === "standard" ? p`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? vi}
          @change=${(d) => this.changeConfig({
      ...e,
      presentation: L(d)
    })}>
          ${$e(o)}
          ${e.presentation === "manual" ? p`<option value="manual">${a}</option>` : m}
        </select>` : m}
        </fieldset></details>
        <details><summary>Apparence</summary><fieldset>
        <label>Mode de la carte
          <select data-value=${ze(e)} @change=${(d) => {
      const u = L(d), h = e.background;
      this.changeConfig(u === "immersive" && !h?.cozy && !h?.url && !h?.scene ? { ...e, mode: u, background: { ...h, cozy: "salon" } } : { ...e, mode: u });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(d) => this.changeConfig({
      ...e,
      band: L(d)
    })}>${$e(ts)}</select>
        </label>
        ${ze(e) === "standard" ? p`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(d) => this.changeConfig({
      ...e,
      illumination: L(d)
    })}>${$e(ns)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? p`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${G(String(e.illumination_intensity ?? 70))}
              @input=${(d) => this.changeConfig({
      ...e,
      illumination_intensity: d.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : m}
        ` : m}
        ${Fe(e) !== "none" ? this.checkbox(
      "Colorer l’icône selon l’éclairage",
      e.color_icon ?? e.lighting?.show_indicator ?? !0,
      (d) => this.changeConfig({ ...e, color_icon: d })
    ) : m}
        ${ze(e) === "immersive" ? this.gallery(e) : m}
        </fieldset></details>
        <details><summary>Équipements et informations</summary><fieldset>
          ${this.equipment(e, "lighting")}
          ${this.ambient(e)}
          ${this.renderOpenings(e)}
          ${this.equipment(e, "climate")}
          ${this.renderMetric(e, ce[2])}
          ${ze(e) === "immersive" && r?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!l || this.advanced.has("fire"), (d) => {
      d ? this.advanced.add("fire") : (this.advanced.delete("fire"), c("")), this.requestUpdate();
    }, p`<fieldset>${this.picker(
      "Foyer (capteur passif)",
      "binary_sensor",
      l ? [l] : [],
      !1,
      (d) => c(d?.[0] ?? ""),
      !1
    )}</fieldset>`) : m}
        </fieldset></details>
        <details><summary>Réglages avancés</summary><fieldset>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (d) => this.changeConfig({ ...e, show_more: d }))}
          <strong>Ordre des indicateurs</strong>${this.renderIndicatorOrder(e)}
          ${e.ambient_enabled !== !1 ? [ce[0], ce[1]].map(({ field: d, key: u, label: h }) => {
      const f = e.metrics?.[u];
      if (e[d] === !1 || !B(f)) return m;
      const y = f?.mode === "icon" || !f?.mode && u === "humidity";
      return p`<strong>${h}</strong>
              ${u === "temperature" ? this.precisionSelection(f?.precision) : m}
              ${this.checkbox(`Icône · ${h}`, y, (g) => this.changeMetric(u, "mode", g ? "icon" : "value"))}
              ${y ? this.selector(
        `Icône personnalisée · ${h}`,
        { icon: {} },
        f?.icon,
        (g) => this.changeMetric(u, "icon", typeof g == "string" ? g : void 0),
        () => p`<label>Icône personnalisée · ${h}<input .value=${G(f?.icon ?? "")}
                  @change=${(g) => this.changeMetric(u, "icon", L(g))}></label>`
      ) : m}`;
    }) : m}
        </fieldset></details>
      </div>
    `;
  }
  static styles = [Oi, ye`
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
customElements.get(gi) || customElements.define(gi, $o);
customElements.get(rt) || customElements.define(rt, vo);
customElements.get(ci) || customElements.define(ci, ya);
customElements.get(We) || customElements.define(We, fa);
const Dt = window.customCards ??= [];
Dt.some(({ type: i }) => i === rt) || Dt.push({
  type: rt,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
Dt.some(({ type: i }) => i === We) || Dt.push({
  type: We,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
