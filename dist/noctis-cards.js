function T(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function C(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function Dt(i, e) {
  const t = C(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function He(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
function Ue(i, e) {
  i.dispatchEvent(new CustomEvent("hass-more-info", {
    detail: { entityId: e },
    bubbles: !0,
    composed: !0
  }));
}
function ye(i) {
  if (i.preview || i.editMode) return !0;
  for (let e = i.parentNode; e; e = e instanceof ShadowRoot ? e.host : e.parentNode)
    if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
  return !1;
}
const Le = {
  current: { label: "Conditions actuelles", rows: 2 },
  hourly: { label: "Prévisions horaires", rows: 2 },
  vigilance: { label: "Vigilance", rows: 1 },
  rain: { label: "Pluie dans l’heure", rows: 1 },
  week: { label: "Prévisions de la semaine", rows: 2 }
}, mr = Object.keys(Le), vn = ["current", "hourly", "vigilance"];
function zi(i, e = "weather") {
  const t = Array.isArray(i) ? i.filter((n) => typeof n == "string" && Object.hasOwn(Le, n)) : [];
  return t.length ? [...new Set(t)] : e === "rain" || e === "week" ? [e] : vn;
}
function Ai(i) {
  return i.reduce((e, t) => e + Le[t].rows, 0);
}
const xe = {
  weather: {
    tag: "noctis-weather-card",
    name: "Noctis Météo",
    title: "Météo",
    rows: Ai(vn),
    columns: 12,
    description: "Conditions, prévisions horaires, vigilance, pluie et semaine à composer."
  },
  today: {
    tag: "noctis-weather-today-card",
    name: "Noctis Météo du jour",
    title: "Météo du jour",
    rows: Ai(vn),
    columns: 12,
    description: "Conditions, horaires, vigilance, pluie et semaine à composer."
  },
  rain: {
    tag: "noctis-weather-rain-card",
    name: "Noctis Pluie dans l’heure",
    title: "Pluie dans l’heure",
    rows: 2,
    columns: 12,
    description: "Prévision de pluie Météo-France sur une frise de 60 minutes."
  },
  week: {
    tag: "noctis-weather-week-card",
    name: "Noctis Prévisions de la semaine",
    title: "Prévisions de la semaine",
    rows: 2,
    columns: 12,
    description: "Jusqu’à sept jours de prévisions de l’entité météo Home Assistant."
  }
}, yn = "noctis-weather-card-editor";
function Ci(i, e) {
  return (i === "rain" || i === "week") && e.length === 1 && e[0] === i ? i : void 0;
}
function Ts(i, e) {
  const t = T(i.block_titles) ? i.block_titles[e] : void 0, n = T(i.block_names) ? i.block_names[e] : void 0;
  return t === !0 ? typeof n == "string" && n.trim() || Le[e].label : "";
}
const wa = { field: "weather_entity", label: "Entité météo", domain: "weather", role: "weather" }, pt = {
  today: [
    wa,
    { field: "outdoor_temperature_entity", label: "Capteur extérieur", domain: "sensor", device_class: "temperature", role: "outdoor" },
    { field: "sun_entity", label: "Source solaire", domain: "sun", role: "sun" },
    { field: "vigilance_entity", label: "Vigilance météo", domain: "sensor", role: "vigilance" }
  ],
  rain: [{ field: "rain_entity", label: "Pluie dans l’heure (Météo-France)", domain: "sensor", device_class: "timestamp", role: "rain" }],
  week: [wa]
};
function qs(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.max(1, Math.min(7, Math.trunc(i))) : 7;
}
function Es(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.max(1, Math.min(24, Math.trunc(i))) : 5;
}
const bi = globalThis, Xn = bi.ShadowRoot && (bi.ShadyCSS === void 0 || bi.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Qn = /* @__PURE__ */ Symbol(), $a = /* @__PURE__ */ new WeakMap();
let Os = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== Qn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Xn && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = $a.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && $a.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ce = (i) => new Os(typeof i == "string" ? i : i + "", void 0, Qn), F = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, a, s) => n + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(a) + i[s + 1], i[0]);
  return new Os(t, i, Qn);
}, gr = (i, e) => {
  if (Xn) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), a = bi.litNonce;
    a !== void 0 && n.setAttribute("nonce", a), n.textContent = t.cssText, i.appendChild(n);
  }
}, _a = Xn ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return ce(t);
})(i) : i;
const { is: fr, defineProperty: br, getOwnPropertyDescriptor: vr, getOwnPropertyNames: yr, getOwnPropertySymbols: xr, getPrototypeOf: wr } = Object, Hi = globalThis, ka = Hi.trustedTypes, $r = ka ? ka.emptyScript : "", _r = Hi.reactiveElementPolyfillSupport, Pt = (i, e) => i, xn = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? $r : null;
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
} }, Ns = (i, e) => !fr(i, e), za = { attribute: !0, type: String, converter: xn, reflect: !1, useDefault: !1, hasChanged: Ns };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Hi.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let ht = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = za) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), a = this.getPropertyDescriptor(e, n, t);
      a !== void 0 && br(this.prototype, e, a);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: a, set: s } = vr(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: a, set(o) {
      const r = a?.call(this);
      s?.call(this, o), this.requestUpdate(e, r, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? za;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Pt("elementProperties"))) return;
    const e = wr(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Pt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Pt("properties"))) {
      const t = this.properties, n = [...yr(t), ...xr(t)];
      for (const a of n) this.createProperty(a, t[a]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [n, a] of t) this.elementProperties.set(n, a);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, n] of this.elementProperties) {
      const a = this._$Eu(t, n);
      a !== void 0 && this._$Eh.set(a, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const n = new Set(e.flat(1 / 0).reverse());
      for (const a of n) t.unshift(_a(a));
    } else e !== void 0 && t.push(_a(e));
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
    return gr(e, this.constructor.elementStyles), e;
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
    const n = this.constructor.elementProperties.get(e), a = this.constructor._$Eu(e, n);
    if (a !== void 0 && n.reflect === !0) {
      const s = (n.converter?.toAttribute !== void 0 ? n.converter : xn).toAttribute(t, n.type);
      this._$Em = e, s == null ? this.removeAttribute(a) : this.setAttribute(a, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, a = n._$Eh.get(e);
    if (a !== void 0 && this._$Em !== a) {
      const s = n.getPropertyOptions(a), o = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : xn;
      this._$Em = a;
      const r = o.fromAttribute(t, s.type);
      this[a] = r ?? this._$Ej?.get(a) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, a = !1, s) {
    if (e !== void 0) {
      const o = this.constructor;
      if (a === !1 && (s = this[e]), n ??= o.getPropertyOptions(e), !((n.hasChanged ?? Ns)(s, t) || n.useDefault && n.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: a, wrapped: s }, o) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), s !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), a === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [a, s] of this._$Ep) this[a] = s;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [a, s] of n) {
        const { wrapped: o } = s, r = this[a];
        o !== !0 || this._$AL.has(a) || r === void 0 || this.C(a, void 0, s, r);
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
ht.elementStyles = [], ht.shadowRootOptions = { mode: "open" }, ht[Pt("elementProperties")] = /* @__PURE__ */ new Map(), ht[Pt("finalized")] = /* @__PURE__ */ new Map(), _r?.({ ReactiveElement: ht }), (Hi.reactiveElementVersions ??= []).push("2.1.2");
const ea = globalThis, Aa = (i) => i, Si = ea.trustedTypes, Ca = Si ? Si.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Ds = "$lit$", Fe = `lit$${Math.random().toFixed(9).slice(2)}$`, Is = "?" + Fe, kr = `<${Is}>`, tt = document, Bt = () => tt.createComment(""), Wt = (i) => i === null || typeof i != "object" && typeof i != "function", ta = Array.isArray, zr = (i) => ta(i) || typeof i?.[Symbol.iterator] == "function", Xi = `[ 	
\f\r]`, Mt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Sa = /-->/g, Ma = />/g, Ze = RegExp(`>|${Xi}(?:([^\\s"'>=/]+)(${Xi}*=${Xi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ta = /'/g, qa = /"/g, Ps = /^(?:script|style|textarea|title)$/i, js = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), p = js(1), vt = js(2), le = /* @__PURE__ */ Symbol.for("lit-noChange"), g = /* @__PURE__ */ Symbol.for("lit-nothing"), Ea = /* @__PURE__ */ new WeakMap(), Je = tt.createTreeWalker(tt, 129);
function Rs(i, e) {
  if (!ta(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ca !== void 0 ? Ca.createHTML(e) : e;
}
const Ar = (i, e) => {
  const t = i.length - 1, n = [];
  let a, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = Mt;
  for (let r = 0; r < t; r++) {
    const c = i[r];
    let l, u, d = -1, h = 0;
    for (; h < c.length && (o.lastIndex = h, u = o.exec(c), u !== null); ) h = o.lastIndex, o === Mt ? u[1] === "!--" ? o = Sa : u[1] !== void 0 ? o = Ma : u[2] !== void 0 ? (Ps.test(u[2]) && (a = RegExp("</" + u[2], "g")), o = Ze) : u[3] !== void 0 && (o = Ze) : o === Ze ? u[0] === ">" ? (o = a ?? Mt, d = -1) : u[1] === void 0 ? d = -2 : (d = o.lastIndex - u[2].length, l = u[1], o = u[3] === void 0 ? Ze : u[3] === '"' ? qa : Ta) : o === qa || o === Ta ? o = Ze : o === Sa || o === Ma ? o = Mt : (o = Ze, a = void 0);
    const m = o === Ze && i[r + 1].startsWith("/>") ? " " : "";
    s += o === Mt ? c + kr : d >= 0 ? (n.push(l), c.slice(0, d) + Ds + c.slice(d) + Fe + m) : c + Fe + (d === -2 ? r : m);
  }
  return [Rs(i, s + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class Vt {
  constructor({ strings: e, _$litType$: t }, n) {
    let a;
    this.parts = [];
    let s = 0, o = 0;
    const r = e.length - 1, c = this.parts, [l, u] = Ar(e, t);
    if (this.el = Vt.createElement(l, n), Je.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (a = Je.nextNode()) !== null && c.length < r; ) {
      if (a.nodeType === 1) {
        if (a.hasAttributes()) for (const d of a.getAttributeNames()) if (d.endsWith(Ds)) {
          const h = u[o++], m = a.getAttribute(d).split(Fe), f = /([.?@])?(.*)/.exec(h);
          c.push({ type: 1, index: s, name: f[2], strings: m, ctor: f[1] === "." ? Sr : f[1] === "?" ? Mr : f[1] === "@" ? Tr : Ui }), a.removeAttribute(d);
        } else d.startsWith(Fe) && (c.push({ type: 6, index: s }), a.removeAttribute(d));
        if (Ps.test(a.tagName)) {
          const d = a.textContent.split(Fe), h = d.length - 1;
          if (h > 0) {
            a.textContent = Si ? Si.emptyScript : "";
            for (let m = 0; m < h; m++) a.append(d[m], Bt()), Je.nextNode(), c.push({ type: 2, index: ++s });
            a.append(d[h], Bt());
          }
        }
      } else if (a.nodeType === 8) if (a.data === Is) c.push({ type: 2, index: s });
      else {
        let d = -1;
        for (; (d = a.data.indexOf(Fe, d + 1)) !== -1; ) c.push({ type: 7, index: s }), d += Fe.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const n = tt.createElement("template");
    return n.innerHTML = e, n;
  }
}
function wt(i, e, t = i, n) {
  if (e === le) return e;
  let a = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const s = Wt(e) ? void 0 : e._$litDirective$;
  return a?.constructor !== s && (a?._$AO?.(!1), s === void 0 ? a = void 0 : (a = new s(i), a._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = a : t._$Cl = a), a !== void 0 && (e = wt(i, a._$AS(i, e.values), a, n)), e;
}
class Cr {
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
    const { el: { content: t }, parts: n } = this._$AD, a = (e?.creationScope ?? tt).importNode(t, !0);
    Je.currentNode = a;
    let s = Je.nextNode(), o = 0, r = 0, c = n[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let l;
        c.type === 2 ? l = new zt(s, s.nextSibling, this, e) : c.type === 1 ? l = new c.ctor(s, c.name, c.strings, this, e) : c.type === 6 && (l = new qr(s, this, e)), this._$AV.push(l), c = n[++r];
      }
      o !== c?.index && (s = Je.nextNode(), o++);
    }
    return Je.currentNode = tt, a;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class zt {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, n, a) {
    this.type = 2, this._$AH = g, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = a, this._$Cv = a?.isConnected ?? !0;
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
    e = wt(this, e, t), Wt(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== le && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : zr(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && Wt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(tt.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, a = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Vt.createElement(Rs(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === a) this._$AH.p(t);
    else {
      const s = new Cr(a, this), o = s.u(this.options);
      s.p(t), this.T(o), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = Ea.get(e.strings);
    return t === void 0 && Ea.set(e.strings, t = new Vt(e)), t;
  }
  k(e) {
    ta(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, a = 0;
    for (const s of e) a === t.length ? t.push(n = new zt(this.O(Bt()), this.O(Bt()), this, this.options)) : n = t[a], n._$AI(s), a++;
    a < t.length && (this._$AR(n && n._$AB.nextSibling, a), t.length = a);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = Aa(e).nextSibling;
      Aa(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Ui {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, a, s) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = e, this.name = t, this._$AM = a, this.options = s, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = g;
  }
  _$AI(e, t = this, n, a) {
    const s = this.strings;
    let o = !1;
    if (s === void 0) e = wt(this, e, t, 0), o = !Wt(e) || e !== this._$AH && e !== le, o && (this._$AH = e);
    else {
      const r = e;
      let c, l;
      for (e = s[0], c = 0; c < s.length - 1; c++) l = wt(this, r[n + c], t, c), l === le && (l = this._$AH[c]), o ||= !Wt(l) || l !== this._$AH[c], l === g ? e = g : e !== g && (e += (l ?? "") + s[c + 1]), this._$AH[c] = l;
    }
    o && !a && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Sr extends Ui {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class Mr extends Ui {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class Tr extends Ui {
  constructor(e, t, n, a, s) {
    super(e, t, n, a, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = wt(this, e, t, 0) ?? g) === le) return;
    const n = this._$AH, a = e === g && n !== g || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, s = e !== g && (n === g || a);
    a && this.element.removeEventListener(this.name, this, n), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class qr {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    wt(this, e);
  }
}
const Er = { I: zt }, Or = ea.litHtmlPolyfillSupport;
Or?.(Vt, zt), (ea.litHtmlVersions ??= []).push("3.3.3");
const Nr = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let a = n._$litPart$;
  if (a === void 0) {
    const s = t?.renderBefore ?? null;
    n._$litPart$ = a = new zt(e.insertBefore(Bt(), s), s, void 0, t ?? {});
  }
  return a._$AI(i), a;
};
const ia = globalThis;
let X = class extends ht {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Nr(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return le;
  }
};
X._$litElement$ = !0, X.finalized = !0, ia.litElementHydrateSupport?.({ LitElement: X });
const Dr = ia.litElementPolyfillSupport;
Dr?.({ LitElement: X });
(ia.litElementVersions ??= []).push("4.2.2");
function J(i) {
  return typeof i == "string" && i.trim() || void 0;
}
function Gt(i) {
  return i ? p`<h2 class="noctis-title" title=${i} dir="auto">${i}</h2>` : g;
}
function Ee(i, e, t = "name") {
  return p`<label class="control">${t === "name" ? "Nom de la carte" : "Nom affiché"}
    <input id=${t} data-field=${t} type="text" dir="auto"
      placeholder=${t === "name" ? "Facultatif" : "Nom de la lampe dans Home Assistant"}
      .value=${typeof i == "string" ? i : ""}
      @input=${(n) => {
    const a = n.currentTarget.value;
    e(a.trim() ? a : void 0);
  }}>
  </label>`;
}
const Ie = (i) => i ?? g;
const Re = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Bi = (i) => (...e) => ({ _$litDirective$: i, values: e });
let Wi = class {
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
const Fs = "important", Ir = " !" + Fs, Z = Bi(class extends Wi {
  constructor(i) {
    if (super(i), i.type !== Re.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
      const a = e[n];
      if (a != null) {
        this.ft.add(n);
        const s = typeof a == "string" && a.endsWith(Ir);
        n.includes("-") || s ? t.setProperty(n, s ? a.slice(0, -11) : a, s ? Fs : "") : t[n] = a;
      }
    }
    return le;
  }
});
const { I: Pr } = Er, Oa = (i) => i, jr = (i) => i.strings === void 0, Na = () => document.createComment(""), Tt = (i, e, t) => {
  const n = i._$AA.parentNode, a = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const s = n.insertBefore(Na(), a), o = n.insertBefore(Na(), a);
    t = new Pr(s, o, i, i.options);
  } else {
    const s = t._$AB.nextSibling, o = t._$AM, r = o !== i;
    if (r) {
      let c;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (c = i._$AU) !== o._$AU && t._$AP(c);
    }
    if (s !== a || r) {
      let c = t._$AA;
      for (; c !== s; ) {
        const l = Oa(c).nextSibling;
        Oa(n).insertBefore(c, a), c = l;
      }
    }
  }
  return t;
}, Ke = (i, e, t = i) => (i._$AI(e, t), i), Rr = {}, na = (i, e = Rr) => i._$AH = e, Fr = (i) => i._$AH, Qi = (i) => {
  i._$AR(), i._$AA.remove();
};
const ee = Bi(class extends Wi {
  constructor(i) {
    if (super(i), i.type !== Re.PROPERTY && i.type !== Re.ATTRIBUTE && i.type !== Re.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!jr(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === le || e === g) return e;
    const t = i.element, n = i.name;
    if (i.type === Re.PROPERTY) {
      if (e === t[n]) return le;
    } else if (i.type === Re.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return le;
    } else if (i.type === Re.ATTRIBUTE && t.getAttribute(n) === e + "") return le;
    return na(i), e;
  }
});
function aa(i) {
  if (!(typeof i != "number" || !Number.isFinite(i)))
    return Math.min(100, Math.max(0, i));
}
function Lr(i, e, t = 100) {
  const n = aa(i), a = n ?? t;
  return p`
    <label>Opacité du fond
      <input type="range" min="0" max="100" step="1" aria-label="Opacité du fond"
        aria-valuetext=${`${a} %`} .value=${ee(String(a))}
        @input=${(s) => e(s.currentTarget.valueAsNumber)}>
      <output>${a} %</output>
    </label>
    ${n === void 0 ? g : p`
      <button type="button" @click=${() => e(void 0)}>Reprendre l’opacité d’origine</button>
    `}
  `;
}
const Ls = 20;
function Hs(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.min(Ls, Math.max(0, i)) : 0;
}
function sa(i) {
  return typeof i == "number" && Number.isFinite(i) && i >= 8 && i <= 32 ? i : void 0;
}
function Vi(i) {
  return typeof i == "number" && Number.isFinite(i) && i >= 8 && i <= 64 ? i : void 0;
}
function it(i, e, t = !0) {
  const n = (s, o, r) => p`<label>${o}
      <input type="number" min="8" max=${s === "text_size" ? 32 : 64} step="any" placeholder="Par défaut" data-field=${s}
        .value=${String(r(i[s]) ?? "")}
        @input=${(c) => {
    const l = c.currentTarget;
    l.validity.valid && e(s, r(l.valueAsNumber));
  }}
        @change=${(c) => {
    const l = c.currentTarget;
    l.reportValidity() || (l.value = String(r(i[s]) ?? ""));
  }}>
    </label>`, a = Hs(i.background_blur);
  return p`<div class="noctis-appearance">
    ${Lr(i.background_opacity, (s) => e("background_opacity", s))}
    <label>Flou d’arrière-plan
      <input type="range" min="0" max=${Ls} step="1" aria-label="Flou d’arrière-plan"
        aria-valuetext=${a === 0 ? "Désactivé" : `${a} px`} .value=${ee(String(a))}
        @input=${(s) => e("background_blur", s.currentTarget.valueAsNumber)}>
      <output>${a === 0 ? "Désactivé" : `${a} px`}</output>
    </label>
    ${n("text_size", "Taille du texte (px)", sa)}
    ${t ? n("icon_size", "Taille des icônes (px)", Vi) : g}
  </div>`;
}
function nt(i, e, t, n, a, s) {
  const o = Vi(s), r = sa(a), c = aa(t), l = Hs(n);
  return p`
    <ha-card ?data-icon-size=${o !== void 0} ?data-text-size=${r !== void 0} ?data-background-opacity=${c !== void 0} ?data-background-blur=${l > 0} style=${Z({
    "--noctis-icon-size": o === void 0 ? void 0 : `${o}px`,
    "--noctis-text-size": r === void 0 ? void 0 : `${r}px`,
    "--noctis-background-opacity": c === void 0 ? void 0 : `${c}%`,
    "--noctis-background-blur": l > 0 ? `${l}px` : void 0
  })}>
      <div class="viewport" part="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const Us = F`
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
`, Bs = (i = F`var(--noctis-panel-surface, var(--noctis-surface))`) => F`
  ${Us}
  z-index: -2;
  background: ${i};
  opacity: var(--noctis-background-opacity, 100%);
`, Ws = F`backdrop-filter: var(--noctis-panel-filter, none);`;
function Vs(i, e) {
  return F`
    ${i} { position: relative; isolation: isolate; }
    ${i}::after { ${Us} z-index: -3; ${Ws} }
    ${i}::before { ${Bs(e)} }
  `;
}
function Gi(i, e = F`::before`) {
  return F`
    ${i} { position: relative; isolation: isolate; background: none; ${Ws} }
    ${i}${e} { ${Bs()} }
  `;
}
const Gs = F`
  :host {
    display: grid;
    grid-template: minmax(0, 1fr) / minmax(0, 1fr);
    box-sizing: border-box;
    inline-size: 100%;
    block-size: 100%;
    min-block-size: 0;
    min-inline-size: 0;
  }

  :host([hidden]) {
    display: none;
  }

  ha-card {
    position: relative;
    place-self: stretch;
    inline-size: 100%;
    block-size: 100%;
    /* With no assigned height, reserve the intrinsic size independently of rendered content. */
    contain: size;
    contain-intrinsic-block-size: var(--noctis-intrinsic-height);
    box-sizing: border-box;
    min-block-size: 0;
    min-inline-size: 0;
    overflow: clip;
    background: transparent;
    color: var(--noctis-text);
    border: 0;
    border-radius: var(--noctis-radius);
    box-shadow: none;
    transition: none;
  }

  ha-card[data-background-blur] {
    --noctis-panel-filter: blur(var(--noctis-background-blur));
  }

  ${Gi(F`.noctis-panel`)}

  .viewport {
    position: absolute;
    inset: 0;
    /* A thick theme border belongs inside the clipped surface, outside the measured content. */
    border: var(--noctis-border-width, var(--ha-card-border-width, 1px)) solid var(--noctis-border);
    border-radius: var(--noctis-radius);
    overflow: clip;
  }

  ha-card[data-background-opacity] .viewport {
    border-color: color-mix(in srgb, var(--noctis-border) var(--noctis-background-opacity), transparent);
  }

  .viewport:has(> .noctis-title) {
    display: grid;
    grid-template: auto minmax(0, 1fr) / minmax(0, 1fr);
  }
  h2.noctis-title {
    min-inline-size: 0;
    padding: 4px 12px 0;
    margin: 0;
    font: 650 clamp(12px, var(--noctis-text-size, 14px), 18px)/1.2 var(--primary-font-family, system-ui, sans-serif);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`, At = F`
  ${Gs}
  ${Vs(F`ha-card`, F`var(--noctis-surface)`)}
`;
function W(i) {
  if (!T(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
function be(i, e, t, n, a, s) {
  return p`<ha-selector data-field=${e} .hass=${i} .label=${t} .selector=${n} .value=${a}
    .required=${!1} @value-changed=${(o) => {
    o.stopPropagation(), s(o.detail.value);
  }}></ha-selector>`;
}
const Zs = {
  weather: { domain: "weather" },
  sun: { domain: "sun" },
  outdoor: { domain: "sensor", device_class: "temperature" },
  temperature: { domain: "sensor", device_class: "temperature" },
  humidity: { domain: "sensor", device_class: "humidity" },
  power: { domain: "sensor", device_class: "power" },
  rain: { domain: "sensor", device_class: "timestamp" },
  vigilance: { domain: "sensor" },
  battery: { domain: "sensor", device_class: "battery" },
  alarm: { domain: "alarm_control_panel" }
};
function Ks(i) {
  return !i || i.state === "unavailable" || i.state === "unknown";
}
function Ys(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}
function Da(i, e) {
  const t = C(i?.entities, e.entity_id), n = t?.area_id ?? C(i?.devices, t?.device_id)?.area_id, a = C(i?.areas, n)?.name;
  return /(?:^|[^a-z])(?:exterieur|outdoor|dehors|outside|jardin|terrasse)(?:$|[^a-z])/.test(
    Ys(`${a ?? ""} ${e.entity_id} ${e.attributes.friendly_name ?? ""}`)
  );
}
function Hr(i) {
  const e = i.attributes.options;
  return Array.isArray(e) && ["green", "yellow", "orange", "red"].every((t) => e.includes(t)) || Object.keys(i.attributes).some((t) => /^(?:vent violent|pluie.inondation|vagues.submersion|neige.verglas)$/.test(Ys(t)));
}
function Ur(i, e, t) {
  const n = Zs[i];
  if (!e.entity_id.startsWith(`${n.domain}.`)) return !1;
  const a = C(t?.entities, e.entity_id);
  return a?.hidden ? !1 : i === "battery" ? (e.attributes.device_class ?? a?.device_class) === "battery" && e.attributes.unit_of_measurement === "%" : i === "rain" ? Object.hasOwn(e.attributes, "forecast_time_ref") || Object.hasOwn(e.attributes, "1_hour_forecast") || e.entity_id.endsWith("_next_rain") || a?.translation_key === "next_rain" : i === "vigilance" ? Hr(e) || a?.translation_key === "weather_alert" : "device_class" in n && n.device_class !== (e.attributes.device_class ?? a?.device_class) || "device_class" in n && (a?.entity_category || !a && !e.attributes.friendly_name) ? !1 : i === "outdoor" ? Da(t, e) : i === "temperature" || i === "humidity" ? !Da(t, e) : !0;
}
function Js(i, e) {
  return Object.values(i?.states ?? {}).flatMap((t) => t && Ur(e, t, i) ? [t.entity_id] : []);
}
function Be(i) {
  return typeof i == "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(i.trim()) ? i.trim() : void 0;
}
function oa(i, e, t, n) {
  const a = Be(e[t]);
  if (a || e.automatic_sources === !1) return a;
  const s = Js(i, n);
  return s.length === 1 ? s[0] : void 0;
}
function Xs(i, e, t, n = Ks) {
  const a = t.flatMap(({ field: s, role: o, label: r }) => {
    if (Be(e[s])) return [];
    const c = oa(i, e, s, o);
    if (!c) return [];
    const l = C(i?.states, c);
    return [{ label: r, name: l?.attributes.friendly_name ?? c, unavailable: n(l) }];
  });
  return a.length ? p`<div class="noctis-source">
    <strong>Détections de la configuration essentielle</strong>
    ${a.map(({ label: s, name: o, unavailable: r }) => p`<small>${s} · ${o}${r ? " · indisponible" : ""}</small>`)}
  </div>` : g;
}
function It(i, e, t, n, a, s, o, r = Ks) {
  const c = Zs[n], l = Be(e[t]), u = Js(i, n), d = l ?? (e.automatic_sources !== !1 && u.length === 1 ? u[0] : void 0), h = [c.domain], m = ["outdoor", "temperature", "humidity", "power", "battery"].includes(n) ? [...h, "number", "input_number"] : [...h];
  l && m.push(l.split(".")[0]);
  const f = s ? { filter: [{ domain: [...new Set(m)] }] } : i?.states ? { include_entities: [.../* @__PURE__ */ new Set([...u, ...l ? [l] : []])] } : { filter: [c] }, b = C(i?.states, d), y = d && i?.states && r(b);
  return p`<div class="noctis-source">
    ${be(i, t, a, { entity: f }, l, (w) => o(Be(w)))}
    ${!l && d ? p`<small data-auto-source=${t}>Détecté automatiquement ·
      ${b?.attributes.friendly_name ?? d}</small>` : g}
    ${y ? p`<small>Source indisponible · ${d}</small>` : g}
    ${!l && e.automatic_sources !== !1 && u.length > 1 ? p`<small>Plusieurs sources possibles. Choisissez une entité.</small>` : g}
  </div>`;
}
function Qs(i, e, t, n) {
  return p`<label class="source-option"><input type="checkbox" .checked=${i.automatic_sources !== !1}
      @change=${(a) => t(a.currentTarget.checked)}> Détecter automatiquement les sources</label>
    <label class="source-option"><input type="checkbox" .checked=${e}
      @change=${(a) => n(a.currentTarget.checked)}> Afficher les sources atypiques</label>`;
}
const Zi = {
  sunny: "Ensoleillé",
  partlycloudy: "Éclaircies",
  cloudy: "Couvert",
  rainy: "Pluie de jour",
  lightning: "Orage de jour",
  snowy: "Neige de jour",
  fog: "Brume de jour",
  "clear-night": "Nuit claire",
  "cloudy-night": "Nuit nuageuse",
  "rainy-night": "Pluie de nuit",
  "lightning-night": "Orage de nuit",
  "snowy-night": "Neige de nuit",
  "fog-night": "Brume de nuit"
};
function eo(i) {
  return typeof i == "string" && Object.hasOwn(Zi, i);
}
function Br(i) {
  return i === "clear-night" ? "sunny" : i.replace(/-night$/, "");
}
const Ia = {
  sunny: { scene: "sunny", name: "Ensoleillé" },
  partlycloudy: { scene: "partlycloudy", name: "Éclaircies" },
  cloudy: { scene: "cloudy", name: "Couvert" },
  rainy: { scene: "rainy", name: "Pluvieux" },
  pouring: { scene: "rainy", name: "Pluie forte" },
  lightning: { scene: "lightning", name: "Orage" },
  "lightning-rainy": { scene: "lightning", name: "Orage et pluie" },
  snowy: { scene: "snowy", name: "Neige" },
  "snowy-rainy": { scene: "snowy", name: "Neige et pluie" },
  fog: { scene: "fog", name: "Brume" },
  hail: { scene: "snowy", name: "Grêle" },
  windy: { scene: "partlycloudy", name: "Venteux" },
  "windy-variant": { scene: "cloudy", name: "Couvert et venteux" },
  exceptional: { scene: "cloudy", name: "Conditions exceptionnelles" },
  "clear-night": { scene: "clear-night", name: "Nuit claire" }
}, Wr = {
  sunny: "clear-night",
  partlycloudy: "cloudy-night",
  cloudy: "cloudy-night",
  rainy: "rainy-night",
  lightning: "lightning-night",
  snowy: "snowy-night",
  fog: "fog-night"
};
function Pa(i, e = !1) {
  if (typeof i != "string" || !Object.hasOwn(Ia, i)) return;
  const { scene: t, name: n } = Ia[i];
  return {
    scene: e && Wr[t] || t,
    family: Br(t),
    name: e && i === "sunny" ? Zi["clear-night"] : n
  };
}
function Mi(i) {
  if (typeof i != "string") return;
  const e = /^(\d{4})-(\d{2})-(\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/i.exec(i);
  if (!e) return;
  const t = Date.parse(i), [, n, a, s] = e, o = Date.parse(`${n}-${a}-${s}T00:00:00Z`);
  if (!(!Number.isFinite(t) || !Number.isFinite(o) || new Date(o).getUTCDate() !== Number(s)))
    return t;
}
function Ae(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function ja(i) {
  const e = i?.locale?.language || "fr", t = i?.locale?.time_zone === "local" ? void 0 : i?.config?.time_zone, n = i?.locale?.time_format;
  return {
    number: new Intl.NumberFormat(e, { maximumFractionDigits: 1 }),
    measure: new Intl.NumberFormat(e, { maximumFractionDigits: 4, useGrouping: !1 }),
    hour: new Intl.DateTimeFormat(n === "system" ? void 0 : e, {
      timeZone: t,
      hour: "2-digit",
      minute: "2-digit",
      hour12: n === "12" ? !0 : n === "24" ? !1 : void 0
    }),
    weekday: new Intl.DateTimeFormat(e, { timeZone: t, weekday: "short" }),
    date: new Intl.DateTimeFormat(e, { timeZone: t, dateStyle: "long" }),
    dateKey: new Intl.DateTimeFormat("sv-SE", { timeZone: t, year: "numeric", month: "2-digit", day: "2-digit" })
  };
}
function Vr(i, e, t, n) {
  const a = n.format(t), s = /* @__PURE__ */ new Set();
  return (i ?? []).flatMap((r) => {
    if (!T(r)) return [];
    const c = Mi(r.datetime);
    return c === void 0 ? [] : [{ timestamp: c, item: r }];
  }).sort((r, c) => r.timestamp - c.timestamp).filter(({ timestamp: r }) => {
    const c = e === "daily" ? n.format(r) : r;
    return (e === "daily" ? String(c) < a : r < t) || s.has(c) ? !1 : (s.add(c), !0);
  }).slice(0, e === "daily" ? 7 : 24);
}
const yt = {
  pressure: ["Pression", "mdi:gauge"],
  wind: ["Vent", "mdi:weather-windy"],
  direction: ["Direction du vent", "mdi:compass-outline"],
  gust: ["Rafales", "mdi:weather-windy-variant"],
  sunrise: ["Lever du soleil", "mdi:weather-sunset-up"],
  sunset: ["Coucher du soleil", "mdi:weather-sunset-down"],
  humidity: ["Humidité", "mdi:water-percent"],
  uv: ["Indice UV", "mdi:weather-sunny-alert"],
  sensor: ["Capteur", "mdi:chart-line"]
};
function to(i) {
  return Array.isArray(i) ? i.filter((e) => T(e) && typeof e.type == "string" && Object.hasOwn(yt, e.type)).slice(0, 4) : [{ type: "pressure", show_icon: !1 }];
}
const Pe = (i) => typeof i == "string" ? i.trim() : "";
function Gr(i, e, t, n, a, s = !1) {
  const o = a?.connected !== !1, r = W(t) && o ? t?.attributes : void 0, c = Pe(r?.wind_speed_unit), l = (u, d) => {
    const h = Ae(u);
    return h === void 0 || !d ? "" : e.measure.format(h) + " " + d;
  };
  return to(i).flatMap((u) => {
    const { type: d } = u;
    let h = t, m = yt[d][0], f = yt[d][1], b = "";
    switch (d) {
      case "pressure":
        b = s ? l(1027.4, "hPa") : l(r?.pressure, Pe(r?.pressure_unit));
        break;
      case "wind":
        b = l(r?.wind_speed, c);
        break;
      case "gust":
        b = l(r?.wind_gust_speed, c);
        break;
      case "direction": {
        const y = r?.wind_bearing, w = Ae(y), x = Pe(y);
        w !== void 0 && w >= 0 && w <= 360 ? b = e.measure.format(w) + "°" : /^[NSOEW]{1,3}$/i.test(x) && (b = x);
        break;
      }
      case "humidity":
        b = l(r?.humidity, "%");
        break;
      case "uv": {
        const y = Ae(r?.uv_index);
        y !== void 0 && (b = e.measure.format(y));
        break;
      }
      case "sunrise":
      case "sunset": {
        h = n;
        const y = d === "sunrise", w = o && W(n) ? Mi(n?.attributes[y ? "next_rising" : "next_setting"]) : void 0;
        w !== void 0 && (b = e.hour.format(w));
        break;
      }
      case "sensor": {
        h = typeof u.entity == "string" && u.entity.startsWith("sensor.") ? C(a?.states, u.entity) : void 0;
        const y = o && W(h);
        if (!h || !y) break;
        m = Pe(u.label) || Pe(a?.formatEntityName?.(h)) || Pe(h.attributes.friendly_name) || m, f = Pe(h.attributes.icon) || f, b = a?.formatEntityState?.(h) || [y, Pe(h.attributes.unit_of_measurement)].filter(Boolean).join(" ");
        break;
      }
    }
    return b ? [{ type: d, label: m, reading: b, entity: h, icon: u.show_icon === !1 ? void 0 : f }] : [];
  });
}
const Ra = /* @__PURE__ */ new WeakMap();
function Zr(i) {
  return i !== void 0 && typeof i.subscribeMessage == "function";
}
function Kr(i, e, t, n) {
  let a = Ra.get(i);
  a || (a = /* @__PURE__ */ new Map(), Ra.set(i, a));
  const s = `${t}:${e}`;
  let o = a.get(s);
  if (!o) {
    let r = function(x) {
      u && (y.forecast = x, c.forEach((_) => _(x)));
    };
    const c = /* @__PURE__ */ new Set();
    let l, u = !0, d = !1;
    async function h(x) {
      try {
        await x?.();
      } catch {
      }
    }
    const m = () => r(void 0), f = () => {
      d && w();
    }, y = { listeners: c, close: () => {
      u = !1, c.clear(), i.removeEventListener?.("ready", f), i.removeEventListener?.("disconnected", m), h(l);
    } };
    async function w() {
      d = !1;
      try {
        const x = await i.subscribeMessage((_) => {
          T(_) && _.type === t && r(Array.isArray(_.forecast) ? _.forecast : void 0);
        }, { type: "weather/subscribe_forecast", entity_id: e, forecast_type: t });
        u ? l = x : await h(x);
      } catch {
        d = !0, r(void 0);
      }
    }
    i.addEventListener?.("ready", f), i.addEventListener?.("disconnected", m), a.set(s, y), o = y, w();
  }
  return o.listeners.add(n), n(o.forecast), () => {
    o.listeners.delete(n), !o.listeners.size && a.get(s) === o && (a.delete(s), o.close());
  };
}
const Yr = "M6 17a4 4 0 0 1-.7-8A5.2 5.2 0 0 1 15 8a4.5 4.5 0 1 1 2.5 9Z", Fa = "M7 17a3 3 0 0 1 0-6 4.5 4.5 0 0 1 8-1 3.6 3.6 0 1 1 1.5 7Z", qt = "M5 14a4 4 0 0 1 .5-8A5 5 0 0 1 15 5a4.5 4.5 0 0 1 3 9", Jr = "M20 15.5A8.6 8.6 0 0 1 8.5 4 8.8 8.8 0 1 0 20 15.5Z", Xr = "M12 13l-4 5h4l-1 4 5-6h-4Z", Qr = "M2 8c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 12c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 16c3-4 5 4 8 0s5 4 8 0 4 0 4 0", La = {
  sunny: "M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8Zm0-6v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5",
  partlycloudy: Fa + "M4 10a3.5 3.5 0 0 1 5.5-4M7 1.5v2M2 4l1.5 1.5M1 8h1.5M11 4l1.5-1.5",
  cloudy: Yr,
  rainy: qt + "M7 16l-2 4M12 16l-2 4M17 16l-2 4",
  lightning: qt + Xr,
  snowy: qt + "M7 17v4m-2-2h4m8-3v4m-2-2h4m-7 2v3m-1.5-1.5h3",
  fog: qt + "M3 16h18M4 19h16M8 22h8",
  "clear-night": Jr,
  "cloudy-night": Fa + "M8 4C8 6 9 7 11 8M8 4C5 4 3 7 4 10",
  wind: "M2 8h13a2.5 2.5 0 1 0-2.5-2.5M2 12h18a2 2 0 1 1-2 2M2 16h9a2 2 0 1 1-2 2",
  "rain-wind": qt + "M7 16l-2 3M12 16l-2 3M17 16l-2 3M21 19l-2 2",
  flood: "m5 10 7-6 7 6m-2-1v6m-10 0V9m3 6v-4h4v4M3 17q2-2 4 0t4 0 4 0 4 0 3 0m-19 3q2-2 4 0t4 0 4 0 4 0 3 0",
  cold: "M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 4l3 3 3-3m-6 16 3-3 3 3m-11-8 4-1-1-4m13 5-4 1 1 4m-13-5 4 1-1 4m13-5-4-1 1-4",
  waves: Qr,
  "vigilance-clear": "M12 2c3 2 6 3 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5c2 0 5-1 8-3Zm-4 10 3 3 5-6",
  vigilance: "M10.7 4.1a1.5 1.5 0 0 1 2.6 0l8 14a1.5 1.5 0 0 1-1.3 2.2H4a1.5 1.5 0 0 1-1.3-2.2ZM12 9v4m0 3h.01"
};
function Et(i, e) {
  const t = i ? La[i] ?? La[i.replace(/-night$/, "")] : void 0;
  return t ? e ? vt`<svg viewBox="0 0 24 24" role="img" aria-label=${e}><path d=${t} /></svg>` : vt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${t} /></svg>` : vt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12h8" /></svg>`;
}
const wn = {
  green: "Vigilance verte",
  yellow: "Vigilance jaune",
  orange: "Vigilance orange",
  red: "Vigilance rouge"
}, Ha = { green: 1, yellow: 2, orange: 3, red: 4 };
function Ti(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, " ").trim();
}
function ra(i) {
  if (typeof i != "string" && typeof i != "number") return;
  switch (Ti(String(i)).replace(/^(?:niveau(?: de)? )?(?:vigilance |alerte )?/, "")) {
    case "1":
    case "green":
    case "vert":
    case "verte":
      return "green";
    case "2":
    case "yellow":
    case "jaune":
      return "yellow";
    case "3":
    case "orange":
      return "orange";
    case "4":
    case "red":
    case "rouge":
      return "red";
  }
}
const io = [
  { icon: "wind", label: "Vent violent", names: ["vent violent", "vent"] },
  { icon: "rain-wind", label: "Pluie-inondation", names: ["pluie inondation", "pluie"] },
  { icon: "lightning", label: "Orages", names: ["orages", "orage"] },
  { icon: "flood", label: "Inondation", names: ["inondation", "inondations", "crues"] },
  { icon: "snowy", label: "Neige-verglas", names: ["neige verglas", "neige"] },
  { icon: "cold", label: "Grand-froid", names: ["grand froid"] },
  { icon: "waves", label: "Vagues-submersion", names: ["vagues submersion", "vague submersion", "vagues-submersion marine"] }
];
function ec(i) {
  const e = new Map(Object.entries(i ?? {}).map(([t, n]) => [Ti(t), n]));
  return io.map(({ names: t }) => t.map((n) => ra(e.get(Ti(n)))).find((n) => n !== void 0));
}
const Ua = 6e4, Ot = 60, Ba = [0, 5, 10, 15, 20, 25, 35, 45, 55], en = { 0: "Temps sec", 1: "Pluie faible", 2: "Pluie modérée", 3: "Pluie forte" };
function tc(i) {
  if (typeof i == "string")
    switch (Ti(i)) {
      case "temps sec":
        return 0;
      case "pluie faible":
        return 1;
      case "pluie moderee":
        return 2;
      case "pluie forte":
        return 3;
    }
}
function no(i, e, t) {
  const n = (k) => ({ status: k, intervals: [{ start: 0, end: Ot }] });
  if (i === void 0 || i === "unavailable") return n("unavailable");
  const a = Mi(i), s = a === void 0 ? -1 : (a - t) / Ua, o = s >= 0 && s < Ot ? { minutes: Math.ceil(s) } : void 0, r = () => o ? { ...n("partial"), next: o } : n("unavailable");
  if (!T(e)) return r();
  const c = Mi(e.forecast_time_ref);
  if (c === void 0) return r();
  const l = (t - c) / Ua;
  if (l < -10) return r();
  if (l >= Ot) return n("expired");
  const u = e["1_hour_forecast"];
  if (!T(u)) return r();
  const d = /* @__PURE__ */ new Map();
  for (const [k, v] of Object.entries(u)) {
    const $ = /^(\d{1,2})\s+min$/.exec(k.trim());
    $ && Number($[1]) < Ot && d.set(Number($[1]), tc(v));
  }
  const h = [...d.keys()].sort((k, v) => k - v), m = h.every((k) => Ba.includes(k)) ? Ba : [.../* @__PURE__ */ new Set([0, ...h])], f = m.flatMap((k, v) => {
    const $ = m[v + 1] ?? Ot, z = d.get(k);
    return z === void 0 || $ - k <= 10 ? [{ start: k, end: $, level: z }] : [{ start: k, end: k + 10, level: z }, { start: k + 10, end: $ }];
  }), b = f.filter((k) => k.end > l), y = b.some((k) => k.level !== void 0), w = b.some((k) => k.level === void 0), x = b.find((k) => k.level !== void 0 && k.level > 0), _ = x?.level ? { level: x.level, minutes: Math.max(0, Math.ceil(x.start - l)) } : w ? o : void 0;
  return {
    status: w ? y || _ ? "partial" : "unavailable" : _ ? "rain" : "dry",
    intervals: f,
    reference: c,
    elapsed: l,
    next: _
  };
}
const ic = {
  temperature: ["#365a70", "#40624c", "#8b493b"],
  humidity: ["#79552f", "#39695f", "#704986"],
  humidityAccent: "#684977"
}, nc = {
  temperature: ["#a6c1d5", "#a9c5a7", "#e2a594"],
  humidity: ["#d4b68a", "#91c7bc", "#c5a5db"],
  humidityAccent: "#c9acd7"
};
function ca(i) {
  return i ? ic : nc;
}
function ao(i) {
  const { temperature: [e, t, n], humidityAccent: a } = ca(i);
  return F`
    --noctis-temperature-cold: ${ce(e)};
    --noctis-temperature: ${ce(t)};
    --noctis-temperature-warm: ${ce(n)};
    --noctis-humidity: ${ce(a)};
  `;
}
const so = ao(!1), oo = ao(!0), ac = F`
  :host {
    --noctis-surface: var(--ha-card-background, var(--card-background-color, #161b23));
    --noctis-border: var(--ha-card-border-color, var(--divider-color, #394554));
    --noctis-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));
  }
`, Ve = F`
  ${ac}
  :host {
    --noctis-text: var(--primary-text-color, #f1f5f9);
    --noctis-muted: var(--secondary-text-color, #b9c5d3);
    --noctis-input-surface: var(--secondary-background-color, #222b38);
    --noctis-focus: var(--primary-color, #9ecbff);
    color: var(--noctis-text);
  }
`, sc = F`
  ${Ve}
  ${At}
  :host {
    --weather-rows: 2;
    --noctis-intrinsic-height: calc(var(--weather-rows) * var(--row-height, var(--ha-section-grid-row-height, 56px))
      + (var(--weather-rows) - 1) * var(--row-gap, 8px));
    --ink: var(--noctis-text);
    --muted: var(--noctis-muted);
    --rule: var(--divider-color, #797979);
  }
  :host(noctis-weather-today-card) { --weather-rows: 5; }
  .viewport { container-type: inline-size; }

  .content {
    position: relative;
    display: grid;
    container-type: size;
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
    box-sizing: border-box;
    block-size: 100%;
    padding: 6px 11px;
    overflow: auto;
  }
  .content:has(> h2) { grid-template-rows: auto minmax(max-content, 1fr); }
  .heading, .vigilance-status { display: flex; align-items: center; gap: 6px; min-inline-size: 0; }
  .heading { text-align: start; flex: 1; max-inline-size: 100%; }
  h2, p, ol, ul { margin: 0; }
  h2 { min-inline-size: 0; font-size: 14px; font-weight: 680; line-height: 1.2; }
  .content .status { place-self: center; font-size: 12px; line-height: 1.2; color: var(--muted); text-align: center; }
  button {
    border: 0; padding: 0; background: none; color: inherit; font: inherit; text-align: inherit;
  }
  button:not(:disabled) { cursor: pointer; touch-action: manipulation; }
  button:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; border-radius: 4px; }
  svg {
    display: block;
    inline-size: 18px;
    block-size: 18px;
    flex: none;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.65;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .heading > svg { color: var(--ink); }
  .heading > span { min-inline-size: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .hours, .days, .phenomena { display: grid; padding: 0; list-style: none; }
  .hours, .days {
    grid-template-columns: repeat(var(--forecast-count), minmax(max-content, 1fr));
    align-items: center;
    overflow-x: auto;
    min-inline-size: 0;
  }
  .phenomena { grid-template-columns: repeat(7, minmax(0, 1fr)); }
  .hours li, .days li {
    min-inline-size: 0;
    padding: 1px 0;
  }
  .forecast-cell { display: grid; justify-items: center; align-content: start; gap: 2px; text-align: center; inline-size: 100%; }
  .days { align-items: stretch; }
  .days .forecast-cell { block-size: 100%; align-content: center; gap: var(--daily-gap, 2px); }
  .days li + li { border-inline-start: 1px solid var(--rule); }
  .hours time, .days time, .days small { color: var(--muted); white-space: nowrap; line-height: 1.15; }
  .days time { text-overflow: ellipsis; overflow: hidden; max-width: 100%; }
  .hours strong, .days strong { line-height: 1.1; }
  .hours svg, .days svg { color: var(--ink); }
  .days strong { font-size: var(--daily-font, 12px); }
  .days time, .days small { font-size: max(9px, calc(var(--daily-font, 12px) * .84)); }
  .days svg { inline-size: min(95%, var(--daily-icon, 27px)); block-size: var(--daily-icon, 27px); }
  .vigilance { display: grid; }
  .vigilance-status { inline-size: fit-content; font-size: 11px; font-weight: 650; color: var(--level, var(--muted)); }
  .phenomena { gap: 3px; }
  [data-level="green"] { --level: #81d1a2; }
  [data-level="yellow"] { --level: #f0d477; }
  [data-level="orange"] { --level: #f2b37b; }
  [data-level="red"] { --level: #ff8994; }
  .phenomena li { display: grid; justify-items: center; min-inline-size: 0; }
  .phenomenon {
    display: grid;
    place-items: center;
    inline-size: min(100%, 34px);
    min-block-size: 26px;
    color: var(--level, #b2b1ad);
  }
  .phenomenon svg { inline-size: 16px; block-size: 16px; }
  .rain .heading { inline-size: fit-content; }
  .rain .heading svg { inline-size: 26px; block-size: 26px; }
  .rain-data {
    display: grid;
    align-content: center;
    gap: 6px;
    inline-size: 100%;
    min-inline-size: 0;
    grid-template-columns: minmax(0, 1fr);
  }
  .rain:not(:has(h2)) .rain-data { gap: clamp(5px, 9cqh, 15px); }
  .rain:not(:has(h2)) .rain-track { block-size: clamp(17px, 22cqh, 32px); }
  .rain:not(:has(h2)) :is(.rain-start, .rain-end, .rain-note) { font-size: clamp(11px, 4.7cqi, min(17px, 16cqh)); }
  .rain:not(:has(h2)) .rain-ticks { font-size: clamp(10px, 3.5cqi, 13px); min-block-size: 1.2em; }
  .rain-window {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr) max-content;
    align-items: center;
    gap: 2px;
  }
  .rain-start, .rain-end { font-size: 13px; font-variant-numeric: tabular-nums; line-height: 1.1; }
  .rain-end { text-align: end; }
  .rain-note { font-size: 13px; font-weight: 650; line-height: 1.1; text-align: center; }
  .rain-note small { color: var(--muted); font-size: 10px; }
  .rain-track {
    position: relative;
    block-size: 17px;
    border-radius: 4px;
  }
  .rain-track::before { box-shadow: inset 0 0 0 1px var(--rule); }
  .rain-segment {
    position: absolute;
    inset-inline-start: var(--start);
    inline-size: calc(var(--end) - var(--start));
    inset-block-end: 0;
    block-size: var(--bar, 100%);
    background: var(--fill);
  }
  .rain-segment[data-level="1"] { --fill: color-mix(in srgb, var(--ink) 56%, transparent); --bar: 42%; }
  .rain-segment[data-level="2"] { --fill: color-mix(in srgb, var(--ink) 76%, transparent); --bar: 70%; }
  .rain-segment[data-level="3"] { --fill: var(--ink); }
  .rain-segment[data-level="missing"] { --fill: repeating-linear-gradient(135deg, var(--rule) 0 2px, transparent 2px 6px); }
  /* The ten-minute scale is independent of the provider's variable intervals. */
  .rain-division {
    position: absolute; inset-inline-start: var(--start); inset-block: 0;
    border-inline-start: 1px solid color-mix(in srgb, var(--ink) 35%, var(--card-background-color, #222));
    pointer-events: none;
  }
  .rain-now {
    position: absolute; inset-inline-start: var(--now); inset-block: -2px;
    border-inline-start: 1px solid var(--ink);
    box-shadow: 0 0 0 1px var(--card-background-color, #222);
  }
  .rain-ticks { position: relative; min-block-size: 13px; font-size: 10px; color: var(--muted); }
  .rain-ticks time { position: absolute; inset-inline-start: var(--start); transform: translateX(-50%); white-space: nowrap; }
  .rain-ticks time::before {
    position: absolute; inset-inline-start: 50%; inset-block-start: -3px;
    block-size: 2px; border-inline-start: 1px solid currentColor; content: "";
  }
  @container (max-width: 245px) {
    .content { padding-inline: 7px; }
    .days { --daily-font: 11px; --daily-icon: 21px; }
  }
  @container (max-width: 195px) {
    .days { --daily-font: 9px; --daily-icon: 17px; }
    .rain-note { font-size: 10px; }
    .rain-note small { font-size: 9px; }
    .rain-start, .rain-end { font-size: 10px; overflow-wrap: anywhere; }
    .rain-window { grid-template-columns: minmax(0, 1fr) minmax(0, 2.6fr) minmax(0, 1fr); }
  }

  .content.today {
    display: flex;
    flex-direction: column;
    gap: 0;
    padding: 0 clamp(7px, 3cqi, 15px);
  }
  .today [data-block] {
    --line: calc(100cqh / var(--weather-rows));
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: center;
    flex-basis: 0;
    min-block-size: max-content;
    box-sizing: border-box;
    padding-block: 3px;
  }
  .today [data-block] + [data-block] { border-block-start: 1px solid var(--rule); }
  .today [data-block="rain"] { padding-block: 2px; }
  .today .rain-data { gap: clamp(2px, var(--line) * .06, 6px); }
  .today .rain-track { block-size: clamp(10px, var(--line) * .25, 22px); }
  .today .rain-ticks { font-size: 10px; min-block-size: 1.1em; line-height: 1.1; }
  .today :is(.rain-start, .rain-end, .rain-note) { font-size: clamp(11px, 4.2cqi, min(15px, var(--line) * .24)); }
  .today .hours .forecast-cell { gap: clamp(2px, var(--line) * .09, 9px); }
  .today .hours time { font-size: clamp(9px, 3.8cqi, min(15px, var(--line) * .24)); }
  .today .hours strong { font-size: clamp(10px, 4.3cqi, min(17px, var(--line) * .28)); }
  .today .hours svg {
    --hour-icon: min(17cqi, clamp(29px, var(--line) * .62, 48px));
    inline-size: min(100%, var(--hour-icon));
    block-size: var(--hour-icon);
  }
  .week:not(:has(h2)) .days, .today .days {
    --space: var(--line, 50cqh);
    --cell: calc(100cqi / var(--forecast-count));
    --daily-icon: clamp(17px, min(var(--cell) * .74, var(--space) * .69), 49px);
    --daily-font: clamp(9px, min(var(--cell) * .34, var(--space) * .28), 18px);
    --daily-gap: clamp(1px, var(--space) * .06, 5px);
  }
  @container (max-width: 290px) {
    .today :is(.rain-start, .rain-end) { display: none; }
    .content.today .rain-window { grid-template-columns: minmax(0, 1fr); }
    .today .rain-note { font-size: 11px; }
  }
  /* A name above a single row leaves room for the status and the track. */
  @container (max-height: 48px) {
    .today .rain-ticks { display: none; }
    .content.today .vigilance { grid-template-columns: auto minmax(0, 1fr); }
    .content.today :is(.vigilance-status, .phenomenon) { min-block-size: 24px; }
    .content.today .vigilance-status { font-size: 11px; }
  }
  @container (max-height: 48px) and (max-width: 420px) {
    .content.today .rain-data:has(.rain-warning) { gap: 1px; }
    .content.today .rain-note:has(.rain-warning) { font-size: 10px; line-height: 1; }
    .content.today .rain-warning { font-size: 9px; }
    .content.today .rain-data:has(.rain-warning) .rain-track { block-size: 7px; }
  }
  @container (max-width: 420px) {
    .today .rain-data:has(.rain-warning) .rain-ticks { display: none; }
    .rain-warning { white-space: nowrap; }
  }
  @container (max-width: 195px) {
    .today .hours time { font-size: 8px; }
    .today .hours strong { font-size: 9px; }
    .today .hours .forecast-cell { gap: 4px; }
  }
  .today [data-block] > h2.noctis-title {
    font-size: min(14px, var(--noctis-text-size, 13px));
    padding: 0 0 2px;
    color: var(--noctis-block-title-color, var(--muted));
  }
  .today [data-block]:has(> h2) .rain-data { gap: 1px; }
  .today [data-block]:has(> h2) .rain-track { block-size: 9px; }
  .today [data-block]:has(> h2) .rain-note { font-size: 11px; }
  @container (max-height: 60px) {
    .today [data-block="rain"]:has(> h2) { padding-block: 1px; }
    .today [data-block="rain"] > h2.noctis-title { font-size: 11px; padding: 0; }
    .today [data-block="rain"]:has(> h2) :is(.rain-start, .rain-end) { font-size: 11px; }
  }
  .today [data-block]:has(> h2) .vigilance { grid-template-columns: auto minmax(0,1fr); }
  .today [data-block]:has(> h2) .vigilance-status { font-size: 11px; gap: 3px; }
  .today [data-block]:has(> h2) .phenomenon { min-block-size: 22px; }
  .today [data-block]:has(> h2) .hours .forecast-cell,
  .today :is(.hours,.days):has(.forecast-rain) .forecast-cell { gap: 1px; }
  .week:has(> h2) .days:has(.forecast-rain) { --daily-gap: 1px; }
  .week:not(:has(> h2)) .days:has(.forecast-rain),
  .today [data-block]:has(> h2) .days,
  .today .days:has(.forecast-rain) { --daily-icon: min(28px, var(--space) * .5); --daily-gap: 1px; }
  .today [data-block]:has(> h2) .days:has(.forecast-rain) {
    --daily-font: clamp(9px, var(--cell) * .34, 14px);
  }
  .forecast-rain {
    display: flex; align-items: center; gap: 1px;
    font-size: 11px; line-height: 1.1; color: var(--muted); white-space: nowrap;
  }
  .forecast-rain ha-icon { --mdc-icon-size: 1em; --ha-icon-display-size: 1em; }
  .today-current {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0;
    align-items: stretch;
  }
  .today-group {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: center;
    min-inline-size: 0;
    padding-inline: clamp(2px, 1.4cqi, 7px);
    text-align: center;
  }
  .today-group + .today-group::before {
    position: absolute;
    inset-inline-start: 0;
    inset-block-start: 50%;
    transform: translateY(-50%);
    block-size: 41px;
    border-inline-start: 1px solid var(--rule);
    content: "";
  }
  .today-current :is(.condition, .outdoor-reading) {
    display: grid;
    justify-items: center;
    align-content: center;
    min-inline-size: 0;
  }
  .today-current .condition { min-block-size: 44px; }
  .today-current .condition { gap: 2px; }
  .today-current .condition svg {
    --condition-size: min(52px, 19cqi, var(--line) * .86);
    inline-size: min(100%, var(--condition-size));
    block-size: var(--condition-size);
    stroke-width: 1.55;
  }
  .today-current .condition strong {
    font-size: clamp(10px, 5.2cqi, 24px);
    line-height: 1.15;
    overflow-wrap: anywhere;
  }
  .today-current [data-long-condition] .condition svg { --condition-size: min(36px, 18cqi); }
  .today-current [data-long-condition] .condition strong { font-size: clamp(9px, 3.3cqi, 16px); }
  .today-current small {
    color: var(--muted);
    font-size: clamp(9px, 3.2cqi, 12px);
    line-height: 1.15;
    overflow-wrap: anywhere;
  }
  .reading-value {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: baseline;
    gap: 0 .18em;
    max-inline-size: 100%;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  .reading-value > span { min-inline-size: 0; }
  .outdoor-reading .reading-value {
    column-gap: .08em;
    font-size: clamp(17px, 10.3cqi, 47px);
    line-height: 1;
    font-weight: 680;
    letter-spacing: -.05em;
  }
  .outdoor-reading .reading-unit { font-size: .47em; font-weight: 560; letter-spacing: -.03em; }
  .provider-reading {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: baseline;
    align-content: center;
    gap: 1px 4px;
    min-block-size: 26px;
  }
  .provider-reading .reading-value { font-size: clamp(9px, 3.3cqi, 13px); font-weight: 580; gap: 0; }
  .today-infos {
    justify-items: center;
    padding-inline: clamp(1px, .6cqi, 5px);
  }
  .info-list {
    display: grid;
    max-inline-size: 100%;
    grid-template-columns: minmax(0, 1fr);
    font-size: min(var(--noctis-text-size, 15px), 4.2cqi);
    line-height: 1.15;
    font-variant-numeric: tabular-nums;
    color: var(--noctis-info-color, var(--ink));
  }
  .info-row {
    display: flex;
    gap: clamp(2px, 1cqi, 5px);
    align-items: center;
    justify-content: center;
    min-width: 0;
    min-height: clamp(19px, var(--line) * .39, 24px);
    white-space: nowrap;
  }
  .info-list[data-count="1"] .info-row { min-height: 44px; }
  .info-list[data-count="2"] .info-row { min-height: 32px; }
  .info-row ha-icon {
    --mdc-icon-size: min(var(--noctis-icon-size, 18px), 1.2em);
    --ha-icon-display-size: var(--mdc-icon-size);
    flex: none;
    line-height: 1;
  }
  .info-value { min-inline-size: 0; overflow: hidden; text-overflow: ellipsis; font-weight: 620; }
  @container (max-width: 265px) {
    .content.today { padding-inline: 4px; }
    .today-group { padding-inline: 1px; }
    .info-row { gap: 1px; }
    .info-row:has(ha-icon) { font-size: min(1em, 5cqi); }
    .info-list { font-size: min(var(--noctis-text-size, 13px), clamp(8px, 5.45cqi, 12px)); }
    .info-row ha-icon { --mdc-icon-size: min(var(--noctis-icon-size, 14px), 1em); }
    .outdoor-reading .reading-value { font-size: 9.5cqi; }
  }
  @container (max-width: 180px) {
    .info-row:has(ha-icon) { font-size: min(1em, 5.8cqi); }
    .info-row ha-icon { --mdc-icon-size: min(var(--noctis-icon-size, 14px), .9em); }
    .info-value { letter-spacing: -.05em; font-weight: 550; }
    .today-infos { padding-inline: 0; }
  }
  .today .test { position: absolute; inset-block-start: 3px; inset-inline-end: 8px; color: var(--muted); font-size: 9px; }
  .today .vigilance {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    align-content: center;
    gap: 0 clamp(7px, 2.8cqi, 14px);
    padding: 0;
  }
  .content.today [data-block] .vigilance:not(:has(.vigilance-status)) { grid-template-columns: minmax(0, 1fr); }
  .today .vigilance-status { min-block-size: 28px; font-size: clamp(12px, 3.3cqi, 15px); font-weight: 680; }
  .today .vigilance-status svg { inline-size: 17px; block-size: 17px; }
  .today [data-level="green"] { --level: var(--ink); }
  .today[data-light-theme] [data-level="yellow"] { --level: #735700; }
  .today[data-light-theme] [data-level="orange"] { --level: #9a3e06; }
  .today[data-light-theme] [data-level="red"] { --level: #a41631; }
  .today .phenomena { gap: 0; }
  .today .phenomenon {
    min-block-size: 32px;
    color: var(--level, var(--muted));
    background: transparent;
    border: 0;
  }
  .today .phenomenon svg { inline-size: min(clamp(16px, 6cqi, 23px), 96%); block-size: clamp(16px, 6cqi, 23px); }
  @container (max-width: 365px) {
    .today .vigilance { grid-template-columns: minmax(0, 1fr); }
    .today .vigilance-status { min-block-size: 22px; justify-self: center; }
    .today .phenomenon { min-block-size: 24px; }
  }
  @container (max-width: 280px) {
    .today [data-block]:has(> h2) .vigilance-status :is(svg,.level-prefix) { display: none; }
  }
  @container (max-height: 48px) and (max-width: 280px) {
    .today .vigilance-status :is(svg,.level-prefix) { display: none; }
  }
  @container (max-height: 48px) {
    .content.today [data-block="vigilance"]:has(> h2) { padding-block: 0; }
    .content.today [data-block="vigilance"] > h2 { font-size: 11px; padding: 0; }
    .content.today [data-block]:has(> h2) :is(.vigilance-status,.phenomenon) { min-block-size: 16px; }
    .content.today [data-block]:has(> h2) .vigilance svg { block-size: 15px; }
  }
  @container (max-width: 195px) {
    .today-current .condition strong { font-size: clamp(9px, 6.5cqi, 11px); }
    .today-current [data-missing-condition] .condition strong {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
    .today-current small { font-size: 9px; }
    .today-current .provider-reading small { font-size: clamp(7px, 5cqi, 9px); }
    .outdoor-reading .reading-unit { font-size: 9px; }
    .provider-reading { column-gap: 2px; }
  }

  /* Let larger labels enlarge a row inside the scrollable content, while
     preserving the historical grid and responsive sizes when unset. */
  [data-text-size] .content {
    font-size: var(--noctis-text-size);
    overflow-wrap: anywhere;
  }
  [data-text-size] .content:not(.today) { padding-block: 4px; }
  [data-text-size] h2 { font-size: min(1.15em, max(14px, 7cqi)); }
  [data-text-size] .content :is(.status, .vigilance-status) { font-size: 1em; }
  [data-text-size] .content :is(.rain-start, .rain-end, .rain-note) { font-size: min(1em, 7cqi, max(11px, var(--line, 100cqh) * .29)); }
  [data-text-size] .rain-note { text-wrap: balance; }
  [data-text-size] .rain-note small { font-size: min(.83em, 6cqi); }
  [data-text-size] .content.rain { gap: 3px; }
  [data-text-size] .rain:has(h2) .rain-track { block-size: 15px; }
  [data-text-size] .content .rain-ticks { font-size: min(.8em, 4.5cqi); min-block-size: 1.15em; line-height: 1.15; }
  [data-text-size] :is(.days, .hours) {
    min-block-size: max-content;
    font-size: min(1em, max(11px, calc(35cqi / var(--forecast-count))));
  }
  [data-text-size] .content.week { gap: 2px; }
  [data-text-size] .days li { padding: 0 1px; }
  [data-text-size] .week:has(h2) .days { --daily-icon: clamp(17px, 60px - 2.2em, 27px); }
  [data-text-size] :is(.days, .hours) .forecast-cell { gap: 1px; white-space: nowrap; }
  [data-text-size] :is(.days, .hours) .forecast-cell strong { font-size: 1em; }
  [data-text-size] :is(.days, .hours) .forecast-cell :is(time, small) {
    overflow: visible;
    font-size: .83em;
  }
  [data-text-size] .today-current { min-block-size: 80px; }
  [data-text-size] .hours .forecast-cell { min-block-size: 66px; align-content: center; }
  [data-text-size] .condition strong { font-size: min(1.45em, 5cqi); }
  [data-text-size] .today-current small { font-size: min(.87em, 3.8cqi); white-space: normal; }
  [data-text-size] .outdoor-reading .reading-value { font-size: min(2.8em, 9.5cqi); }
  [data-text-size] .provider-reading .reading-value { font-size: min(1em, 4.2cqi); }
  .content.today:has(.test) { padding-block-start: 14px; }
  @container (min-width: 366px) {
    [data-text-size] .vigilance { grid-template-columns: fit-content(56%) minmax(0, 1fr); }
  }
  @container (max-width: 245px) {
    [data-text-size] .rain-window { grid-template-columns: minmax(0, 1fr) minmax(0, 2.6fr) minmax(0, 1fr); }
    [data-text-size] :is(.rain-start, .rain-end) { font-size: min(1em, 6cqi); }
    [data-text-size] .vigilance-status { font-size: min(1em, 9cqi); }
    [data-text-size] .condition strong { font-size: min(1.45em, 10px); }
    [data-text-size] .today-current small { font-size: min(.87em, 9px); }
    [data-text-size] .outdoor-reading .reading-value { font-size: min(2.8em, 17px); }
    [data-text-size] .provider-reading .reading-value { font-size: min(1em, 10px); }
  }

  /* Keep the relative sizes of main conditions, forecasts and secondary pictograms. */
  [data-icon-size] .content :is(.condition, .hours, .days, .heading, .vigilance-status, .phenomenon) svg {
    inline-size: min(var(--weather-icon-size), 95%);
    block-size: var(--weather-icon-size);
  }
  [data-icon-size] .today-current .condition svg {
    --weather-icon-size: min(calc(var(--noctis-icon-size) * 52 / 24), 13cqi, 57px);
  }
  [data-icon-size] .today .hours svg {
    --weather-icon-size: min(calc(var(--noctis-icon-size) * 35 / 24), 12cqi, 44px);
  }
  [data-icon-size] .days svg {
    --weather-icon-size: min(calc(var(--noctis-icon-size) * 27 / 24), 12cqi, 31px);
  }
  [data-icon-size] .rain .heading svg {
    --weather-icon-size: min(calc(var(--noctis-icon-size) * 26 / 24), 15cqi, 35px);
  }
  [data-icon-size] .today .vigilance-status svg {
    --weather-icon-size: min(calc(var(--noctis-icon-size) * 17 / 24), 10cqi, 24px);
  }
  [data-icon-size] .today .phenomenon svg {
    --weather-icon-size: min(calc(var(--noctis-icon-size) * 23 / 24), 10cqi, 28px);
  }
`, ct = 6e4, Wa = [10, 20, 30, 40, 50], oc = { daily: 1, hourly: 2 }, Nt = (i) => `${100 * i / 60}%`, rc = [...pt.today, ...pt.rain];
function Va(i, e) {
  const t = i?.attributes[e];
  return typeof t == "string" && t.trim() ? t.trim() : void 0;
}
class Ki extends X {
  static styles = sc;
  static getConfigElement() {
    return document.createElement(yn);
  }
  kind = "weather";
  static getStubConfig() {
    return { type: `custom:${xe.weather.tag}` };
  }
  config = {};
  homeAssistant;
  formats = ja();
  localeKey = "";
  blocks = zi(void 0);
  forecasts = {};
  subscriptions = /* @__PURE__ */ new Map();
  rainSource;
  timer;
  setConfig(e) {
    this.config = T(e) ? e : {}, this.blocks = zi(this.config.blocks, this.kind), this.style.setProperty("--weather-rows", String(this.getCardSize())), this.syncForecast(), this.requestUpdate();
  }
  set hass(e) {
    this.homeAssistant = e;
    const t = [e?.locale?.language, e?.locale?.time_format, e?.locale?.time_zone, e?.config?.time_zone].join("|");
    t !== this.localeKey && (this.formats = ja(e), this.localeKey = t), this.syncForecast(), this.requestUpdate();
  }
  getGridOptions() {
    return {
      columns: xe[this.kind].columns,
      rows: this.getCardSize(),
      min_columns: 6,
      min_rows: 1
    };
  }
  getCardSize() {
    return Ci(this.kind, this.blocks) ? xe[this.kind].rows : Ai(this.blocks);
  }
  connectedCallback() {
    super.connectedCallback(), this.syncForecast(), this.refresh(), this.ownerDocument.addEventListener("visibilitychange", this.refresh);
  }
  disconnectedCallback() {
    for (const e of this.subscriptions.keys()) this.clearForecast(e);
    this.ownerDocument.removeEventListener("visibilitychange", this.refresh), window.clearTimeout(this.timer?.id), this.timer = void 0, super.disconnectedCallback();
  }
  refresh = () => this.requestUpdate();
  willUpdate() {
    if (!this.isConnected) return;
    const e = this.blocks.includes("rain");
    this.rainSource = e ? this.source("rain_entity") : void 0;
    const t = this.blocks.includes("hourly") || this.blocks.includes("week"), n = this.rainSource?.attributes.forecast_time_ref, a = typeof n == "string" ? Date.parse(n) : 0, s = Date.now(), o = (c) => s + ct - (s - c) % ct, r = Math.min(
      t ? o(0) : 1 / 0,
      e ? o(Number.isFinite(a) ? a % ct : 0) : 1 / 0
    );
    this.timer?.at !== r && (window.clearTimeout(this.timer?.id), this.timer = Number.isFinite(r) ? { at: r, id: window.setTimeout(() => {
      this.timer = void 0, this.refresh();
    }, r - s) } : void 0);
  }
  get testMode() {
    return this.config.weather_test === !0;
  }
  source(e) {
    const t = rc.find((n) => n.field === e)?.role;
    return t ? C(this.homeAssistant?.states, oa(this.homeAssistant, this.config, e, t)) : void 0;
  }
  clearForecast(e) {
    this.subscriptions.get(e)?.release(), this.subscriptions.delete(e), delete this.forecasts[e];
  }
  syncForecast() {
    if (!this.isConnected) return;
    const e = this.source("weather_entity"), t = this.homeAssistant?.connection, n = Ae(e?.attributes.supported_features) ?? 0;
    for (const a of ["hourly", "daily"]) {
      if (!(a === "daily" ? this.blocks.includes("week") : this.blocks.includes("hourly") && !this.testMode) || !e || !(n & oc[a]) || !Zr(t)) {
        this.clearForecast(a);
        continue;
      }
      const o = this.subscriptions.get(a);
      if (o?.connection === t && o.entity === e.entity_id || (this.clearForecast(a), this.homeAssistant?.connected === !1)) continue;
      const r = Kr(t, e.entity_id, a, (c) => {
        this.forecasts[a] = c, this.requestUpdate();
      });
      this.subscriptions.set(a, { entity: e.entity_id, connection: t, release: r });
    }
  }
  action(e, t, n, a, s) {
    return n ? p`<button type="button" class=${t} aria-label=${Ie(a)}
      title=${Ie(a)} data-level=${Ie(s)} @click=${() => Ue(this, n.entity_id)}>${e}</button>` : p`<span class=${t} title=${Ie(a)} data-level=${Ie(s)}
        role=${Ie(a ? "group" : void 0)} aria-label=${Ie(a)}>${e}</span>`;
  }
  heading(e, t, n) {
    return p`<h2 title=${e}>${this.action(
      p`${t ? Et(t) : g}
      <span>${e}</span>`,
      "heading",
      n
    )}</h2>`;
  }
  reading(e, t, n, a, s) {
    const o = t === void 0 ? "—" : this.formats.number.format(t), r = t === void 0 ? "Indisponible" : `${o} ${n ?? ""}`.trim(), c = p`<strong class="reading-value"><span>${o}</span>
      ${t !== void 0 && n ? p`<span class="reading-unit">${n}</span>` : g}</strong>`, l = a === "provider-reading" ? p`<small>${e}</small>${c}` : c, u = `${e} · ${r}`;
    return s ? this.action(l, a, s, u) : p`<span class=${a} role="group" aria-label=${u} title=${u}>${l}</span>`;
  }
  compactTemperature(e, t) {
    const n = Ae(e);
    if (n === void 0) return "—";
    const a = !t || t.startsWith("°") ? "°" : t;
    return `${this.formats.number.format(n)}${a}`;
  }
  forecastStrip(e, t, n, a) {
    const s = e === "daily", o = s ? this.formats.weekday : this.formats.hour, r = s ? "Prévisions journalières" : "Prévisions horaires", c = (s ? this.config.show_condition : this.config.show_hourly_condition) !== !1, l = (s ? this.config.show_high : this.config.show_hourly_temperature) !== !1, u = s && this.config.show_low !== !1, d = (s ? this.config.show_daily_precipitation : this.config.show_hourly_precipitation) === !0, h = this.testMode && !s, m = W(t) && this.homeAssistant?.connected !== !1 ? this.forecasts[e] : void 0, f = h ? [
      { condition: "rainy", temperature: 12.7 },
      { condition: "rainy", temperature: 12.8 },
      { condition: "cloudy", temperature: 12.5 },
      { condition: "rainy", temperature: 12.1 },
      { condition: "partlycloudy", temperature: 11.6 }
    ].map((y, w) => ({ ...y, datetime: new Date((Math.floor(a / (60 * ct)) + w + 1) * 60 * ct).toISOString() })) : m, b = Vr(f, e, a, this.formats.dateKey).slice(0, s ? qs(this.config.forecast_days) : Es(this.config.forecast_hours));
    return b.length ? p`<ol class=${s ? "days" : "hours"} aria-label=${r} style=${Z({
      "--forecast-count": String(b.length)
    })}>
      ${b.map(({ timestamp: y, item: w }) => {
      const x = Pa(w.condition, w.is_daytime === !1), _ = o.format(y), k = this.compactTemperature(w.temperature, n), v = this.compactTemperature(w.templow, n), $ = s ? this.formats.date.format(y) : _, z = Ae(w.temperature), A = Ae(w.templow), S = d ? Ae(w.precipitation_probability) : void 0, q = S !== void 0 && S >= 0 && S <= 100 ? `${this.formats.number.format(S)} %` : void 0, O = [
        $,
        c ? x?.name : void 0,
        l && z !== void 0 ? `${s ? "Maximum " : ""}${this.formats.number.format(z)} ${n ?? ""}`.trim() : void 0,
        u && A !== void 0 ? `Minimum ${this.formats.number.format(A)} ${n ?? ""}`.trim() : void 0,
        q ? `Précipitations ${q}` : void 0
      ].filter(Boolean).join(" · ");
      return p`<li>${this.action(
        p`<time datetime=${String(w.datetime)}>${_}</time>
          ${c ? Et(x?.scene, x?.name) : g}
          ${l ? p`<strong class="forecast-high">${k}</strong>` : g}
          ${u ? p`<small class="forecast-low">${v}</small>` : g}
          ${q ? p`<small class="forecast-rain"><ha-icon aria-hidden="true" icon="mdi:water-outline"></ha-icon>${q}</small>` : g}`,
        "forecast-cell",
        h ? void 0 : t,
        O
      )}</li>`;
    })}
    </ol>` : this.action(p`${r} indisponibles`, "status", t);
  }
  vigilance(e) {
    const t = this.homeAssistant?.connected === !1 ? void 0 : W(e), n = ra(t), a = ec(t ? e?.attributes : void 0), s = n ? wn[n] : "Vigilance indisponible", o = (r) => r ? wn[r].split(" ")[1] : "niveau indisponible";
    return p`<div class="vigilance">
      ${n === "green" && this.config.show_green === !1 ? g : this.action(
      p`${Et(n === "green" ? "vigilance-clear" : "vigilance")}
        <span><span class="level-prefix">Vigilance </span><span class="level-name">${s.slice(10)}</span></span>`,
      "vigilance-status",
      e,
      s,
      n
    )}
      <ul class="phenomena" aria-label="Phénomènes de vigilance">
        ${io.map(({ icon: r, label: c }, l) => {
      const u = a[l];
      return p`<li>${this.action(
        p`${Et(r, e ? void 0 : c)}`,
        "phenomenon",
        e,
        `${c} · ${o(u)}`,
        u ?? "missing"
      )}</li>`;
    })}
      </ul>
    </div>`;
  }
  renderCurrent(e, t, n) {
    const a = this.testMode ? void 0 : this.source("outdoor_temperature_entity"), s = W(e) ? e?.attributes : void 0, o = Gr(
      this.config.current_info,
      this.formats,
      e,
      this.source("sun_entity"),
      this.homeAssistant,
      this.testMode
    ), r = t?.scene, c = t?.name ?? "Conditions indisponibles";
    return p`
      <header class="today-current">
        <div class="today-group" ?data-missing-condition=${r === void 0} ?data-long-condition=${c.length > 11}>
          ${this.action(p`${Et(r)}<strong>${c}</strong>`, "condition", e)}
        </div>
        <div class="today-group today-temperatures">
          ${this.reading(
      "Capteur extérieur",
      this.testMode ? 12.4 : Ae(W(a)),
      this.testMode ? "°C" : Va(a, "unit_of_measurement"),
      "outdoor-reading",
      a
    )}
          ${this.reading(
      "Météo-France",
      this.testMode ? 12.2 : Ae(s?.temperature),
      this.testMode || n === "°C" ? "°" : n,
      "provider-reading",
      e
    )}
        </div>
        <div class="today-group today-infos">
          ${o.length ? p`<div class="info-list" data-count=${o.length}>
            ${o.map(({ type: l, icon: u, entity: d, label: h, reading: m }) => this.action(
      p`
              ${u ? p`<ha-icon aria-hidden="true" .icon=${u}></ha-icon>` : g}
              <strong class="info-value">${m}</strong>`,
      `info-row ${l}`,
      d,
      `${h} · ${m}`
    ))}
          </div>` : g}
        </div>
      </header>
    `;
  }
  renderRain(e) {
    const t = this.rainSource, n = no(t?.state, t?.attributes, e), a = n.next, s = {
      dry: "Temps sec",
      rain: "",
      expired: "Prévision périmée",
      partial: "Prévision incomplète",
      unavailable: "Prévision indisponible"
    }[n.status], o = a && `${a.level ? en[a.level] : "Pluie prévue"}${a.minutes ? ` dans ${a.minutes} min` : " maintenant"}`, r = n.intervals.map(({ start: d, end: h, level: m }) => `${d}–${h} min : ${m === void 0 ? "données manquantes" : en[m]}`).join(", "), c = n.elapsed !== void 0 && n.elapsed >= 0 ? Nt(n.elapsed) : void 0, l = n.reference, u = (d, h, m) => {
      if (m === void 0) return p`<span class=${h} aria-label=${`${d} indisponible`}>—</span>`;
      const f = this.formats.hour.format(m);
      return p`<time class=${h} datetime=${new Date(m).toISOString()} aria-label=${`${d} ${f}`}>${f}</time>`;
    };
    return this.action(p`
      <span class="rain-window">
        ${u("Début de la prévision", "rain-start", l)}
        <span class="rain-note" aria-live="polite">${o || s}
          ${o && s ? p`<small class="rain-warning"> · ${s}</small>` : g}
        </span>
        ${u("Fin de la prévision", "rain-end", l === void 0 ? void 0 : l + 60 * ct)}
      </span>
      <span class="rain-track noctis-panel" role="img" aria-label=${r}>
        ${n.intervals.map(({ start: d, end: h, level: m }) => p`<span class="rain-segment"
          data-start=${d} data-end=${h} data-level=${m ?? "missing"}
          title=${`${d}–${h} min · ${m === void 0 ? "Données manquantes" : en[m]}`}
          style=${Z({ "--start": Nt(d), "--end": Nt(h) })}></span>`)}
        ${Wa.map((d) => p`<span aria-hidden="true" class="rain-division"
          style=${Z({ "--start": Nt(d) })}></span>`)}
        ${c ? p`<span class="rain-now" title="Maintenant" style=${Z({ "--now": c })}></span>` : g}
      </span>
      ${this.config.show_rain_ticks === !1 ? g : p`
        <span class="rain-ticks" aria-hidden="true">${Wa.map((d) => p`<time datetime=${`PT${d}M`}
          style=${Z({ "--start": Nt(d) })}>${d}</time>`)}</span>`}
    `, "rain-data", t);
  }
  renderBlock(e, t, n, a, s) {
    switch (e) {
      case "current":
        return this.renderCurrent(this.testMode ? void 0 : t, n, a);
      case "hourly":
        return this.forecastStrip("hourly", t, this.testMode ? "°C" : a, s);
      case "vigilance":
        return this.vigilance(this.source("vigilance_entity"));
      case "rain":
        return this.renderRain(s);
      case "week":
        return this.forecastStrip("daily", t, a, s);
    }
  }
  render() {
    const e = J(this.config.name), t = e ?? xe[this.kind].title, n = this.kind === "rain" || this.kind === "week", a = Date.now(), s = Ci(this.kind, this.blocks), o = s === "rain" ? void 0 : this.source("weather_entity"), r = Va(o, "temperature_unit") ?? this.homeAssistant?.config?.unit_system?.temperature, c = eo(this.config.test_scene) ? this.config.test_scene : "rainy", l = this.testMode ? { scene: c, name: Zi[c] } : Pa(W(o), W(this.source("sun_entity")) === "below_horizon"), u = s === "rain", d = s ? p`
      ${this.config.show_title === !1 ? g : this.heading(t, u ? "rainy" : void 0, u ? this.rainSource : o)}
      ${u ? this.renderRain(a) : this.forecastStrip("daily", o, r, a)}
    ` : p`
      ${this.testMode && (this.blocks.includes("current") || this.blocks.includes("hourly")) ? p`<span class="test">Mode test</span>` : g}
      ${this.blocks.map((y) => p`<div data-block=${y} style=${Z({ flexGrow: Le[y].rows })}>
        ${Gt(y === this.kind ? this.config.show_title === !1 ? void 0 : t : Ts(this.config, y))}
        ${this.renderBlock(y, o, l, r, a)}
      </div>`)}
    `, { background_opacity: h, background_blur: m, text_size: f, icon_size: b } = this.config;
    return nt(
      t,
      p`
      ${!n && this.config.show_title !== !1 ? Gt(e) : g}
      <div class=${`content ${s ?? "today"}`} data-scene=${Ie(l?.scene)}
        ?data-light-theme=${this.homeAssistant?.themes?.darkMode === !1}>${d}</div>`,
      h,
      m,
      f,
      b
    );
  }
}
class cc extends Ki {
  kind = "today";
  static getStubConfig() {
    return { type: `custom:${xe.today.tag}` };
  }
}
class lc extends Ki {
  kind = "rain";
  static getStubConfig() {
    return { type: `custom:${xe.rain.tag}` };
  }
}
class dc extends Ki {
  kind = "week";
  static getStubConfig() {
    return { type: `custom:${xe.week.tag}` };
  }
}
const Ga = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let a = e; a <= t; a++) n.set(i[a], a);
  return n;
}, Se = Bi(class extends Wi {
  constructor(i) {
    if (super(i), i.type !== Re.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(i, e, t) {
    let n;
    t === void 0 ? t = e : e !== void 0 && (n = e);
    const a = [], s = [];
    let o = 0;
    for (const r of i) a[o] = n ? n(r, o) : o, s[o] = t(r, o), o++;
    return { values: s, keys: a };
  }
  render(i, e, t) {
    return this.dt(i, e, t).values;
  }
  update(i, [e, t, n]) {
    const a = Fr(i), { values: s, keys: o } = this.dt(e, t, n);
    if (!Array.isArray(a)) return this.ut = o, s;
    const r = this.ut ??= [], c = [];
    let l, u, d = 0, h = a.length - 1, m = 0, f = s.length - 1;
    for (; d <= h && m <= f; ) if (a[d] === null) d++;
    else if (a[h] === null) h--;
    else if (r[d] === o[m]) c[m] = Ke(a[d], s[m]), d++, m++;
    else if (r[h] === o[f]) c[f] = Ke(a[h], s[f]), h--, f--;
    else if (r[d] === o[f]) c[f] = Ke(a[d], s[f]), Tt(i, c[f + 1], a[d]), d++, f--;
    else if (r[h] === o[m]) c[m] = Ke(a[h], s[m]), Tt(i, a[d], a[h]), h--, m++;
    else if (l === void 0 && (l = Ga(o, m, f), u = Ga(r, d, h)), l.has(r[d])) if (l.has(r[h])) {
      const b = u.get(o[m]), y = b !== void 0 ? a[b] : null;
      if (y === null) {
        const w = Tt(i, a[d]);
        Ke(w, s[m]), c[m] = w;
      } else c[m] = Ke(y, s[m]), Tt(i, a[d], y), a[b] = null;
      m++;
    } else Qi(a[h]), h--;
    else Qi(a[d]), d++;
    for (; m <= f; ) {
      const b = Tt(i, c[f + 1]);
      Ke(b, s[m]), c[m++] = b;
    }
    for (; d <= h; ) {
      const b = a[d++];
      b !== null && Qi(b);
    }
    return this.ut = o, na(i, c), le;
  }
});
const ro = Bi(class extends Wi {
  constructor() {
    super(...arguments), this.key = g;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (na(i), this.key = e), t;
  }
}), tn = {
  sources: ["Appareils et capteurs", "Détection, choix manuels et sources alternatives"],
  display: ["À afficher", "Informations, libellés et ordre d’affichage"],
  appearance: ["Apparence", "Fond, flou et taille du texte"],
  actions: ["Actions", "Commandes et gestes"],
  advanced: ["Avancé", "Réglages fins et options de test"],
  openings: ["Ouvertures", "Capteurs, ordre et pictogrammes"],
  equipment: ["Éclairage et chauffage", "Appareils, affichage et commandes"]
};
class at {
  constructor(e) {
    this.host = e;
  }
  host;
  page = "home";
  async go(e) {
    const t = this.page;
    if (this.page = e, this.host.requestUpdate(), await this.host.updateComplete, this.page !== e || !this.host.isConnected) return;
    const n = e === "home" ? `[data-editor-target="${t}"]` : ".noctis-editor-back";
    this.host.renderRoot.querySelector(n)?.focus();
  }
  render({ essentials: e, ...t }, n = Object.keys(tn)) {
    this.page !== "home" && !t[this.page] && (this.page = "home");
    const a = this.page, s = a === "home" ? void 0 : t[a];
    return p`<div class="noctis-editor">
      ${a !== "home" && s ? ro(a, p`
        <section class="noctis-editor-page" data-editor-page=${a} aria-labelledby="noctis-page-title">
          <button type="button" class="noctis-editor-back" @click=${() => this.go("home")}>← Accueil</button>
          <h3 id="noctis-page-title">${"fields" in s && s.title ? s.title : tn[a][0]}</h3>
          <div class="noctis-editor-fields">${"fields" in s ? s.fields : s}</div>
        </section>`) : p`
        <section class="noctis-editor-page" data-editor-page="home" aria-labelledby="noctis-page-title">
          <h3 id="noctis-page-title">Configuration essentielle</h3>
          <div class="noctis-editor-fields">${e}</div>
          <h3 id="noctis-editor-detail-title">Réglages détaillés</h3>
          <nav aria-labelledby="noctis-editor-detail-title">
            ${n.map((o) => {
      const r = t[o];
      if (!r) return g;
      const [c, l] = tn[o];
      return p`<button type="button" data-editor-target=${o} aria-labelledby=${`noctis-link-${o}`}
                aria-describedby=${`noctis-summary-${o}`} @click=${() => this.go(o)}>
                <span><strong id=${`noctis-link-${o}`}>${"fields" in r && r.title ? r.title : c}</strong>
                  <small id=${`noctis-summary-${o}`}>${"summary" in r ? r.summary : l}</small></span>
                <span aria-hidden="true">›</span>
              </button>`;
    })}
          </nav>
          <small class="noctis-layout-note">Dimensions dans l’onglet Mise en page de Home Assistant.</small>
        </section>`}
    </div>`;
  }
}
const st = F`
  :host { display: block; min-inline-size: 0; }
  .noctis-editor { container-type: inline-size; color: var(--primary-text-color, inherit); --editor-border: var(--divider-color, #64748b); --editor-focus: var(--primary-color, #9ecbff); min-inline-size: 0; }
  .noctis-editor-page, .noctis-editor-fields, .noctis-editor nav { display: grid; gap: 8px; min-inline-size: 0; }
  .noctis-editor-page, .noctis-editor-fields { grid-template-columns: minmax(0, 1fr); overflow-wrap: anywhere; }
  .noctis-editor-page { padding: 6px 2px 10px; }
  .noctis-editor nav { grid-template-columns: repeat(auto-fit, minmax(min(100%, 174px), 1fr)); }
  .noctis-editor nav button:only-child { grid-column: 1 / -1; }
  .noctis-layout-note { margin-block-start: 4px; }
  .noctis-editor :is(summary, button, select, input:not([type=checkbox]), textarea, label:has(input[type=checkbox])) {
    min-block-size: 44px; box-sizing: border-box;
  }
  .noctis-editor :is(summary, button, label:has(input[type=checkbox]), input:is([type=range],[type=checkbox])) {
    cursor: pointer; touch-action: manipulation;
  }
  .noctis-editor summary { align-content: center; }
  .noctis-editor label:has(input[type=checkbox]):not(.category-toggle) {
    display: flex; align-items: center; gap: 8px;
  }
  .noctis-editor label:not(.category-toggle) > input[type=checkbox] {
    width: 18px; height: 18px; flex: none; accent-color: var(--editor-focus); margin: 0;
  }
  .noctis-editor label:has(select) { display: grid; gap: 4px; }
  .noctis-editor :is(select, textarea, input:not([type=checkbox],[type=range],[type=color])) {
    inline-size: 100%; max-inline-size: 100%; padding: 8px; border: 1px solid var(--editor-border);
    border-radius: 6px; background: var(--card-background-color); color: var(--primary-text-color); font: inherit;
  }
  .noctis-editor input[type=range] { margin: 0; padding: 0; accent-color: var(--editor-focus); }
  .noctis-editor :is(fieldset, .noctis-source, .noctis-appearance) { min-inline-size: 0; }
  .noctis-editor :is(button, select, textarea) { max-inline-size: 100%; }
  .noctis-editor h3 { margin: 0; font-size: 1rem; line-height: 1.4; }
  #noctis-editor-detail-title { margin-block-start: 10px; }
  .noctis-editor nav button, .noctis-editor-back {
    box-sizing: border-box; border: 1px solid var(--editor-border); border-radius: 8px;
    color: var(--primary-text-color, inherit); background: var(--secondary-background-color, transparent);
    font: inherit; min-block-size: 44px; cursor: pointer; padding: 8px 10px;
  }
  .noctis-editor nav button {
    display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center;
    gap: 8px; inline-size: 100%; text-align: start; overflow-wrap: anywhere;
  }
  .noctis-editor nav button:hover, .noctis-editor-back:hover {
    background: color-mix(in srgb, var(--editor-focus) 12%, var(--secondary-background-color, transparent));
  }
  .noctis-editor nav button small { display: block; margin-block-start: 2px; }
  .noctis-editor small { color: var(--secondary-text-color, inherit); overflow-wrap: anywhere; }
  .noctis-editor-back { justify-self: start; }
  .noctis-editor :is(button, input, select, summary, textarea):focus-visible {
    outline: 2px solid var(--editor-focus); outline-offset: 2px;
  }
  .noctis-editor :is(ha-selector, details, fieldset, label, input, select) { min-inline-size: 0; }
  .noctis-source { display: grid; gap: 4px; min-inline-size: 0; }
  .noctis-appearance { display: grid; gap: 6px; }
  .noctis-appearance label { display: grid; grid-template-columns: minmax(0, 1fr) max-content; column-gap: 8px; }
  .noctis-appearance input { grid-column: 1; grid-row: 2; min-inline-size: 0; width: 100%; }
  .noctis-appearance output { grid-column: 2; grid-row: 2; align-self: center; font-variant-numeric: tabular-nums; }
  .noctis-appearance button { justify-self: start; }
`, uc = { show_condition: "Pictogrammes", show_high: "Températures maximales", show_low: "Températures minimales" };
function Za(i) {
  return no(i?.state, i?.attributes, Date.now()).status === "unavailable";
}
class hc extends X {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [st, F`
    .blocks { display: grid; }
    .block { display: grid; grid-template-columns: minmax(0, 1fr) 44px 44px; align-items: center;
      border-block-end: 1px solid var(--editor-border); padding-block: 3px; }
    .block small { display: block; }
    .block button { background: transparent; color: inherit; border: 0; font-size: 20px; }
    .block button:hover:enabled { background: var(--secondary-background-color); border-radius: 6px; }
    .block button:disabled { opacity: .3; cursor: default; }
    .block > label:only-child, details { grid-column: 1 / -1; }
    summary { color: var(--primary-color); padding-inline: 6px; font-weight: 550; }
    .settings, .info { display: grid; grid-template-columns: minmax(0, 1fr); gap: 5px;
      border-inline-start: 2px solid var(--editor-border); padding: 2px 6px 6px 10px; }
    .info { padding: 6px; background: var(--secondary-background-color); border: none; border-radius: 8px; }
    .tools { display: grid; grid-template-columns: minmax(0, 1fr) repeat(3, 44px); align-items: center; }
    .info .tools button { font-size: 19px; }
    .settings small { margin-block: 4px; }
  `];
  navigation = new at(this);
  atypical = !1;
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, He(this, n);
  }
  checkbox(e, t, n) {
    return p`<label class="check"><input type="checkbox" data-field=${e} .checked=${n}
      @change=${(a) => this.updateConfig(e, a.currentTarget.checked)}>${t}</label>`;
  }
  forecastOptions(e, t) {
    const n = t ? qs(e.forecast_days) : Es(e.forecast_hours), a = t ? "forecast_days" : "forecast_hours", s = t ? "show_daily_precipitation" : "show_hourly_precipitation", o = t ? uc : { show_hourly_condition: "Pictogrammes", show_hourly_temperature: "Températures" };
    return p`<label>${t ? "Nombre de jours" : "Nombre de créneaux"} <select data-field=${a} @change=${(r) => this.updateConfig(a, Number(r.currentTarget.value))}>
      ${Array.from({ length: t ? 7 : 24 }, (r, c) => p`<option value=${c + 1} ?selected=${c + 1 === n}>${c + 1}</option>`)}
    </select></label>
    ${Object.entries(o).map(([r, c]) => this.checkbox(r, c, e[r] !== !1))}
    ${this.checkbox(s, "Probabilité de précipitations", e[s] === !0)}`;
  }
  infoOptions(e) {
    const t = to(e.current_info), n = (s) => this.updateConfig("current_info", s), a = Object.keys(yt).filter((s) => s === "sensor" || !t.some((o) => o.type === s));
    return p`<strong>Informations à droite · ${t.length}/4</strong>
      <small>Les mesures indisponibles sont masquées.</small>
      ${t.map((s, o) => {
      const r = yt[s.type][0], c = (u) => n(t.map((d, h) => h === o ? { ...d, ...u } : d)), l = (u) => {
        const d = [...t];
        d.splice(o, 1), d.splice(o + u, 0, s), n(d);
      };
      return p`<div class="info" data-info=${s.type}>
          <div class="tools"><strong>${o + 1}. ${r}</strong>
            <button type="button" aria-label=${"Monter " + r} ?disabled=${!o} @click=${() => l(-1)}>↑</button>
            <button type="button" aria-label=${"Descendre " + r} ?disabled=${o === t.length - 1} @click=${() => l(1)}>↓</button>
            <button type="button" aria-label=${"Retirer " + r} @click=${() => n(t.filter((u, d) => d !== o))}>×</button>
          </div>
          ${s.type === "sensor" ? p`
            ${be(
        this.hass,
        "info_sensor",
        "Capteur",
        { entity: { domain: "sensor" } },
        s.entity,
        (u) => c({ entity: typeof u == "string" ? u : void 0 })
      )}
            <label>Nom pour l’infobulle et l’accessibilité <input data-field="info_label" type="text" placeholder="Nom du capteur"
              .value=${s.label ?? ""} @input=${(u) => c({ label: u.currentTarget.value })}></label>` : g}
          <label><input type="checkbox" role="switch" data-field="show_icon" .checked=${s.show_icon !== !1}
            @change=${(u) => c({ show_icon: u.currentTarget.checked })}>Afficher l’icône</label>
        </div>`;
    })}
      ${t.length < 4 ? p`<label>Ajouter une information <select data-field="add_info" @change=${(s) => {
      const o = s.currentTarget, r = o.value;
      o.value = "", a.includes(r) && n([...t, { type: r }]);
    }}><option value="">Choisir…</option>
        ${a.map((s) => p`<option value=${s}>${yt[s][0]}</option>`)}
      </select></label>` : g}`;
  }
  settings(e, t, n) {
    const a = T(e.block_titles) ? e.block_titles : {}, s = T(e.block_names) ? e.block_names : {};
    return p`<details data-settings=${t}>
      <summary aria-label=${"Réglages · " + Le[t].label}>Réglages du bloc</summary>
      <div class="settings">
      ${n ? p`
        ${this.checkbox("show_title", "Afficher le titre", e.show_title !== !1)}
        ${e.show_title !== !1 ? Ee(e.name, (o) => this.updateConfig("name", o)) : g}
        <small>Ce bloc reprend le nom de la carte d’origine.</small>` : p`
        <label><input type="checkbox" data-field="block_title" .checked=${!!Ts(e, t)}
          @change=${(o) => this.updateConfig("block_titles", { ...a, [t]: o.currentTarget.checked })}>
          Afficher le titre</label>
        ${a[t] === !0 ? p`<label>Titre du bloc <input type="text" data-field="block_name"
          placeholder=${Le[t].label} .value=${s[t] ?? ""}
          @input=${(o) => this.updateConfig("block_names", { ...s, [t]: o.currentTarget.value })}></label>` : g}`}
      ${t === "current" ? this.infoOptions(e) : t === "rain" ? this.checkbox("show_rain_ticks", "Afficher les repères en minutes", e.show_rain_ticks !== !1) : t === "vigilance" ? this.checkbox("show_green", "Afficher la mention « Vigilance verte »", e.show_green !== !1) : this.forecastOptions(e, t === "week")}
      </div>
    </details>`;
  }
  blockOptions(e, t) {
    const n = zi(e.blocks, t), a = Ci(t, n), s = [...n, ...mr.filter((c) => !n.includes(c))], o = a ? xe[a].rows : Ai(n), r = T(e.grid_options) ? e.grid_options.rows : void 0;
    return p`
      <strong aria-live="polite">${o} ${o === 1 ? "ligne recommandée" : "lignes recommandées"}</strong>
      ${typeof r == "number" && r !== o ? p`<small>Hauteur fixée à ${r}
        ${r === 1 ? "ligne" : "lignes"} dans Mise en page.${r < o ? " Le contenu peut défiler." : ""}</small>` : g}
      <div class="blocks">
        ${Se(s, (c) => c, (c, l) => {
      const { label: u, rows: d } = Le[c], h = n.includes(c), m = async (f) => {
        const b = [...n];
        b.splice(l, 1), b.splice(l + f, 0, c), this.updateConfig("blocks", b), await this.updateComplete;
        const y = this.renderRoot.querySelector(`[data-block="${c}"]`);
        (y?.querySelector(`[data-step="${f}"]:enabled`) ?? y?.querySelector("button:enabled"))?.focus();
      };
      return p`<div class="block" data-block=${c}>
            <label><input type="checkbox" .checked=${h} ?disabled=${h && n.length === 1}
              @change=${() => this.updateConfig("blocks", h ? n.filter((f) => f !== c) : [...n, c])}>
              <span>${u}<small>${d === 1 && a !== c ? "1 ligne" : "2 lignes"}</small></span>
            </label>
            ${h ? [-1, 1].map((f) => p`
              <button type="button" data-step=${f} aria-label=${`${f < 0 ? "Monter" : "Descendre"} ${u}`}
                ?disabled=${l + f < 0 || l + f >= n.length}
                @click=${() => m(f)}>${f < 0 ? "↑" : "↓"}</button>`) : g}
            ${h ? this.settings(e, c, c === t) : g}
          </div>`;
    })}
      </div>
      ${n.length === 1 ? p`<small>Gardez au moins un bloc visible.</small>` : g}
    `;
  }
  render() {
    const e = this.config, t = e && Object.keys(xe).find((l) => e.type === `custom:${xe[l].tag}`);
    if (!e || !t) return g;
    const n = eo(e.test_scene) ? e.test_scene : "rainy", a = Ci(t, zi(e.blocks, t)), [s, o] = a ? [pt[a], []] : [pt.today.slice(0, 2), [...pt.today.slice(2), ...pt.rain]], r = a === "rain" ? Za : void 0, c = ({ field: l, label: u, role: d }) => It(
      this.hass,
      e,
      l,
      d,
      u,
      this.atypical,
      (h) => this.updateConfig(l, h),
      d === "rain" ? Za : void 0
    );
    return this.navigation.render({
      essentials: p`
        ${Ee(e.name, (l) => this.updateConfig("name", l))}
        ${s.map(c)}
        ${e.show_title === !1 || t === "rain" || t === "week" ? p`<label><input type="checkbox" role="switch" data-field="show_title"
          .checked=${e.show_title !== !1} @change=${(l) => this.updateConfig("show_title", l.currentTarget.checked)}>Afficher le titre</label>` : g}
        ${a === "week" ? this.forecastOptions(e, !0) : a === "rain" ? this.checkbox("show_rain_ticks", "Afficher les repères en minutes", e.show_rain_ticks !== !1) : e.weather_test === !0 ? p`<small role="status">Simulation active. Ouvrez Simulation météo pour revenir aux données réelles.</small>` : g}`,
      display: {
        title: "Blocs à afficher",
        summary: "Ordre, titres et réglages par bloc",
        fields: this.blockOptions(e, t)
      },
      sources: {
        title: a ? "Détection et filtres" : "Soleil, vigilance et pluie",
        summary: a ? "Sources automatiques ou atypiques" : "Capteurs, détection et filtres",
        fields: p`
        ${o.map(c)}
        ${Qs(
          e,
          this.atypical,
          (l) => this.updateConfig("automatic_sources", l),
          (l) => {
            this.atypical = l, this.requestUpdate();
          }
        )}
        ${Xs(this.hass, e, s, r)}
      `
      },
      appearance: { summary: "Opacité, flou, texte et icônes", fields: it(e, (l, u) => this.updateConfig(l, u), !0) },
      advanced: a ? void 0 : { title: "Simulation météo", summary: "Essayer une condition fictive", fields: p`
        ${this.checkbox("weather_test", "Simuler les conditions météo", e.weather_test === !0)}
        ${e.weather_test === !0 ? p`
          <label>Condition météo de test <select data-field="test_scene" @change=${(l) => this.updateConfig("test_scene", l.currentTarget.value)}>
            ${Object.entries(Zi).map(([l, u]) => p`<option value=${l} ?selected=${l === n}>${u}</option>`)}
          </select></label>
          <small>La simulation reste active après enregistrement. Seules les conditions et les prévisions horaires sont simulées.</small>
        ` : g}
      ` }
    }, ["display", "sources", "appearance", "advanced"]);
  }
}
const $t = "noctis-header-card", $n = "noctis-header-card-editor";
function _n(i) {
  return i === "yellow" ? "yellow" : "orange";
}
function pc(i, e) {
  const t = Zt(e, i, "weather_alert_entity", "vigilance"), n = W(C(e?.states, t)), a = ra(n), s = _n(i.weather_alert_threshold);
  if (!(!t || !a || Ha[a] < Ha[s]))
    return { entity: t, level: a, message: wn[a], icon: "mdi:alert-outline" };
}
const Ka = [
  { key: "temperature_entity", label: "Température intérieure", role: "temperature" },
  { key: "humidity_entity", label: "Humidité intérieure", role: "humidity" },
  { key: "power_entity", label: "Puissance électrique", role: "power" },
  { key: "alarm_entity", label: "Alarme", role: "alarm" }
];
function Zt(i, e, t, n) {
  return oa(i, { ...e, automatic_sources: e.automatic_sources === !0 }, t, n);
}
const mc = {
  state: "État égal à",
  state_not: "État différent de",
  above: "Valeur supérieure à",
  below: "Valeur inférieure à"
};
function qi(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function kn(i) {
  return typeof i == "string" && /^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(i) ? i : void 0;
}
function gc(i, e) {
  const t = `${e ?? ""} ${i}`;
  return /courrier|mailbox|(?:^|_)mail(?:_|\s)|lettre/i.test(t) ? "mdi:mailbox-outline" : /lave.linge|s.che.linge|buanderie|washer|dryer|lessive/i.test(t) ? "mdi:washing-machine" : /portail|gate/i.test(t) ? "mdi:gate" : /imprimante|printer/i.test(t) ? "mdi:printer-outline" : "mdi:bell-outline";
}
function la(i) {
  const e = T(i) ? i : {}, t = e.entity_id ?? e.entity, n = Array.isArray(t) && t.length === 1 ? t[0] : t, a = typeof n == "string" && n.trim() || void 0;
  if (e.condition === "numeric_state") {
    const r = Object.hasOwn(e, "above") ? "above" : "below", c = e[r];
    return { entity: a, operator: r, value: typeof c == "number" || typeof c == "string" ? String(c) : "" };
  }
  const s = Object.hasOwn(e, "state_not") ? "state_not" : "state", o = e[s];
  return { entity: a, operator: s, value: typeof o == "string" ? o : "" };
}
function fc(i, e) {
  const t = i.condition;
  if (t !== "state" && t !== "numeric_state" || Object.hasOwn(i, "attribute") || (t === "state" ? ["state", "state_not"] : ["above", "below"]).filter((d) => Object.hasOwn(i, d)).length !== 1) return !1;
  const { entity: a, operator: s, value: o } = la(i);
  if (!o.trim()) return !1;
  const r = C(e?.states, a);
  if (s === "state") return r?.state === o;
  const c = W(r);
  if (c === void 0) return !1;
  if (s === "state_not") return c !== o;
  const l = qi(c), u = qi(o);
  return l === void 0 || u === void 0 ? !1 : s === "above" ? l > u : l < u;
}
function bc(i, e) {
  return Array.isArray(i) ? i.flatMap((t) => {
    if (!T(t) || typeof t.message != "string" || !T(t.condition)) return [];
    const n = t.message.trim();
    return n && fc(t.condition, e) ? [{
      message: n,
      icon: kn(t.icon) ?? gc(n, la(t.condition).entity)
    }] : [];
  }) : [];
}
const da = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function vi(i, e) {
  const t = i.profile ?? "custom", [, n, a] = da[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? a] : [n, a];
}
function co(i, e) {
  return ca(e)[i];
}
function lo(i, e, t) {
  const n = vi(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((a) => Number((a * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((a) => Number((a + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function vc(i, e, t, n, a) {
  const s = Number(t), o = lo(i, e, n);
  if (!(!t.trim() || !Number.isFinite(s) || !o))
    return co(e, a)[s < o[0] - 1e-9 ? 0 : s > o[1] + 1e-9 ? 2 : 1];
}
function yc(i, e, t, n) {
  const a = lo(i, e, t.unit);
  if (!a) return;
  const [s, o] = a.map((u, d) => u < t.lo - 1e-9 || !d && u <= t.lo + 1e-9 ? 1 : u > t.hi + 1e-9 || d && u >= t.hi - 1e-9 ? 0 : 0.5 - (u - t.middle) / t.range * 0.68), [r, c, l] = co(e, n);
  return [{ offset: o, color: l }, { offset: o, color: c }, { offset: s, color: c }, { offset: s, color: r }];
}
const uo = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, ho = { card: "Toute la carte", indicators: "Derrière les informations" }, po = { overlay: "Superposées", split: "Haut et bas" };
function mo(i, e, t) {
  return i === !1 && !0;
}
function xc(i) {
  const { temperature: e, humidityAccent: t } = ca(i);
  return { temperature: e[1], humidity: t };
}
function wc(i) {
  if (i !== void 0) {
    if (!T(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(uo, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(da, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(ho, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(po, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function go(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function fo(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function $c(i, e, t, n, a) {
  const s = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (u, d, h) => `${(Number(d) * e / 1e3).toFixed(2)} ${(Number(h) * t / 100).toFixed(2)}`), [o, r] = s.slice(s.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: s, x: o, y: r };
  const c = a.createElementNS("http://www.w3.org/2000/svg", "path"), l = [];
  for (const u of s.match(/M[^M]+/g) ?? []) {
    c.setAttribute("d", u);
    const d = c.getTotalLength(), h = Math.min(120, Math.floor(d / 8));
    if (!h) {
      l.push(u);
      continue;
    }
    for (let m = 0; m < h; m++) {
      const f = c.getPointAtLength((m + 0.5) * d / h);
      l.push(fo(f.x, f.y, 1.35));
    }
  }
  return { trace: l.join(""), x: o, y: r };
}
function _c(i, e, t, n, a, s) {
  const o = n * 36e5, r = t - o, c = [];
  let l = [], u = -1 / 0;
  for (const y of i) {
    if (!T(y) || typeof y.lu != "number" || !Number.isFinite(y.lu)) return "";
    const w = y.lu * 1e3;
    if (w <= u || w > t + 1) return "";
    u = w;
    const x = typeof y.s == "string" && y.s.trim() ? Number(y.s) : NaN;
    if (!Number.isFinite(x) || !T(y.a) || y.a.unit_of_measurement !== e) {
      l = [];
      continue;
    }
    l.length || c.push(l), w <= r && (l.length = 0), l.push([Math.max(r, w), x]);
  }
  l.length && l.at(-1)[1] === a && u < t && l.push([t, a]);
  const d = c.filter((y) => y.length > 1).slice(-48);
  if (!d.length) return "";
  let h = 1 / 0, m = -1 / 0;
  for (const y of d) for (const [, w] of y)
    h = Math.min(h, w), m = Math.max(m, w);
  const f = Math.max(m - h, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  s?.({ middle: (h + m) / 2, range: f, unit: e, lo: h, hi: m });
  const b = Math.floor(144 / d.length);
  return d.map((y) => {
    const w = Math.min(y.length, b), x = Array.from({ length: w }, (v, $) => {
      const [z, A] = y[Math.round($ * (y.length - 1) / (w - 1))], S = Math.round((z - r) / o * 1e4) / 10, q = Math.round(500 - (A - (h + m) / 2) / f * 680) / 10;
      return { x: S, y: q };
    }), _ = (v) => {
      const $ = x[v], z = x[v + 1];
      return $ && z && $.x < z.x ? (z.y - $.y) / (z.x - $.x) : 0;
    }, k = (v) => {
      const $ = _(v - 1), z = _(v);
      return $ * z > 0 ? Math.sign($) * Math.min(Math.abs($), Math.abs(z)) : 0;
    };
    return x.map(({ x: v, y: $ }, z) => {
      if (!z) return `M${v} ${$}`;
      const A = x[z - 1], S = (v - A.x) / 3;
      return `C${(A.x + S).toFixed(2)} ${(A.y + S * k(z - 1)).toFixed(2)} ${(v - S).toFixed(2)} ${($ - S * k(z)).toFixed(2)} ${v} ${$}`;
    }).join("");
  }).join("");
}
const Yi = 6e4, kc = 120 * Yi, Ei = 5 * Yi, bo = 5 * Yi, zn = 1440 * Yi, Ya = /* @__PURE__ */ new WeakMap();
function Ja(i, e) {
  let t = Ya.get(i);
  t || Ya.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function yi(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return T(e) && e.readyState === 1 ? e : void 0;
}
function Xa(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), a = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(a <= i.gap)) {
    i.gap = a, i.reads.clear();
    for (const s of i.listeners) s();
  }
}
function zc(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const a = [];
  let s = [];
  const o = Math.ceil(i.length / 2048);
  let r = !1, c = -1 / 0;
  for (let l = 0; l < i.length; l++) {
    const u = i[l];
    if (!T(u) || typeof u.lu != "number" || !Number.isFinite(u.lu)) return { points: [], baseline: [] };
    const d = u.lu * 1e3;
    if (d <= c || d > t + 1) return { points: [], baseline: [] };
    if (c = d, d <= n) continue;
    T(u.a) && u.a.unit_of_measurement === e && ze(u.s) !== void 0 ? d <= t - Ei ? s[0] = u : s.push(u) : (s = [], r = !0), (!l || l % o === 0 || l === i.length - 1) && (a.push(r ? { lu: u.lu } : u), r = !1);
  }
  return { points: a, baseline: s };
}
function Ac(i, e) {
  const { id: t, unit: n, sensor: { reads: a, gap: s } } = i, o = a.get(n), r = o && o.transport === e && o.gap === s && o.expires > Date.now() ? o : void 0, c = r?.end ?? Date.now(), l = i.hours || 2;
  if (r && (!r.started || r.hours >= l))
    return r.hours = Math.max(l, r.hours), r;
  let u = 1 / 0;
  const d = new Promise((m) => setTimeout(m, 0)).then(async () => {
    if (!h.readers || i.sensor.gap !== s || yi(i.session) !== e)
      return a.get(n) === h && (r && r.expires > Date.now() ? a.set(n, r) : a.delete(n)), { points: [], baseline: [] };
    h.started = !0;
    const m = h.hours * 36e5, f = c - (r?.hours ?? 0) * 36e5, b = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(c - m).toISOString(),
      end_time: new Date(f).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), y = T(b) ? C(b, t) : void 0, w = zc(Array.isArray(y) ? y : [], n, f, s);
    if (!r) return w;
    const x = await r.entries;
    if (!x.points.length) {
      const $ = w.points.filter((z) => T(z) && typeof z.lu == "number" && z.lu < f / 1e3);
      return $.length && $.push({ lu: f / 1e3 }), { points: $, baseline: [] };
    }
    const _ = x.points[0], k = T(_) && typeof _.lu == "number" ? _.lu : f / 1e3, v = w.points.filter(($) => T($) && typeof $.lu == "number" && $.lu < Math.min(k, f / 1e3));
    return k * 1e3 > f + 1 && v.push({ lu: f / 1e3 }), { points: v.concat(x.points), baseline: x.baseline };
  }).catch(async () => r ? r.entries : { points: [], baseline: [], failed: !0 }).then((m) => (u = Date.now() + bo, h.started && setTimeout(() => {
    a.get(n) === h && a.delete(n);
  }, Math.max(0, h.expires - Date.now())), m)), h = {
    transport: e,
    gap: s,
    end: c,
    hours: l,
    started: !1,
    readers: 0,
    // Completing older history doesn't refresh the already read recent interval.
    get expires() {
      return r?.expires ?? u;
    },
    entries: d,
    deadline: r?.deadline ?? d.then(() => u),
    paths: /* @__PURE__ */ new Map()
  };
  return a.set(n, h), h;
}
function ze(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Cc(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function vo(i, e, t, n = NaN) {
  const a = Number.isFinite(n) && n <= i && e === t;
  return i + (a ? zn : kc);
}
function Sc(i, e, t, n, a) {
  let s, o = -1 / 0;
  for (const l of i) {
    if (!T(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const u = l.lu * 1e3;
    if (u > n || u <= o) return;
    o = u;
    const d = T(l.a) && l.a.unit_of_measurement === e ? ze(l.s) : void 0;
    (d === void 0 || u <= n - Ei) && (s = n <= vo(u, d, t, a) ? d : void 0);
  }
  if (s === void 0) return;
  const r = t - s, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < c ? "steady" : r > 0 ? "up" : "down";
}
class Oi {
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
  sync(e, t, n = 0, a = !0) {
    const s = C(e?.states, t), o = s?.attributes.unit_of_measurement, r = this.source, c = e?.callWS, l = e?.connection ?? c, u = l && yi(l), d = !!c && e?.connected !== !1 && !!u;
    if (r) {
      const h = C(e?.states, r.id), m = h?.attributes.unit_of_measurement, f = (d || h) && ze(W(h)) === void 0, b = (d || typeof m == "string") && m !== r.unit;
      (f || b) && Xa(r.sensor, f ? h?.last_changed ?? h?.last_updated : h?.last_updated);
    } else l && t && s && ze(W(s)) === void 0 && Xa(Ja(l, t), s.last_changed ?? s.last_updated);
    if (!t || !e || !l || !u || !d || typeof o != "string" || !o || ze(W(s)) === void 0) {
      this.reset(), this.publish(void 0, t ? d ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (r?.id !== t || r.unit !== o || r.session !== l || r.transport !== u || r.hours !== n || r.trend !== a) {
      this.reset();
      const h = Ja(l, t), m = { id: t, unit: o, session: l, transport: u, sensor: h, hass: e, hours: n, trend: a, onBreak: () => {
        m.batch = void 0, m.read = void 0, m.extended = !1, m.missed = !1, this.clearResult(!0);
      } };
      this.source = m, h.listeners.add(m.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(m);
    } else {
      const h = r.hass.states?.[t] !== s;
      if (r.hass = e, r.request?.gap !== r.sensor.gap) {
        const m = Date.parse(s?.last_updated ?? s?.last_changed ?? "");
        if (m > r.sensor.gap || !Number.isFinite(m) && h) {
          clearTimeout(this.timer), this.refresh(r);
          return;
        }
      }
      if (r.extended && r.read) {
        const m = Date.parse(s?.last_changed ?? s?.last_updated ?? "");
        (!Number.isFinite(m) || m <= r.read.end) && this.updatePath(r);
      }
      h && a && this.updateDirection(r);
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
    const t = yi(e.session);
    if (!t) return;
    const n = Ac(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((s) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, s - Date.now())));
    });
    const a = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== yi(e.session))) {
      if (a.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * bo) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = a, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const a = e.sensor.gap, s = e.hass.states?.[e.id], o = t.points.at(-1), r = Date.parse(s?.last_changed ?? s?.last_updated ?? ""), c = T(o) && typeof o.lu == "number" && r <= o.lu * 1e3 + 1 && ze(o.s) === ze(W(s));
    e.extended = c;
    const l = `${e.hours}:${c}:${a}:${e.unit}`;
    if (!n.paths.has(l)) {
      const h = a === -1 / 0 ? t.points : t.points.filter((b) => T(b) && typeof b.lu == "number" && b.lu * 1e3 > a);
      let m;
      const f = _c(
        h,
        e.unit,
        n.end,
        e.hours,
        c ? ze(W(s)) : void 0,
        (b) => {
          m = b;
        }
      );
      n.paths.set(l, { path: f, scale: m });
    }
    const { path: u, scale: d } = n.paths.get(l);
    (u !== this.path || d !== this.scale) && (this.path = u, this.scale = d, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = C(e.hass.states, e.id), n = ze(W(t));
    if (!e.batch) return;
    const a = t?.last_changed ?? t?.last_updated, s = t?.last_updated ?? t?.last_changed, o = Date.parse(a ?? ""), r = Cc(a, o), c = Date.parse(s ?? ""), l = Date.now(), u = c < l - zn, d = o > l || c > l || o > c || a !== void 0 && !Number.isFinite(o) || s !== void 0 && !Number.isFinite(c), h = e.sensor.gap, m = e.batch.baseline;
    let f = 0, b = m.length;
    for (; f < b; ) {
      const A = Math.floor((f + b) / 2), S = m[A];
      T(S) && typeof S.lu == "number" && S.lu * 1e3 <= l - Ei ? f = A + 1 : b = A;
    }
    const y = m[f - 1], w = T(y) && typeof y.lu == "number" ? y.lu * 1e3 : -1 / 0, x = n !== void 0 && !u && !d && !(c <= h), _ = !x || w <= h ? void 0 : Sc([y], e.unit, n, l, r);
    this.publish(_, _ ? "" : u ? "Mesure périmée." : d ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const k = m[f], v = T(k) && typeof k.lu == "number" ? k.lu * 1e3 + Ei : 1 / 0, $ = _ && n !== void 0 && T(y) ? Math.floor(vo(w, ze(y.s), n, r)) + 1 : 1 / 0, z = Math.min(v, $, Number.isFinite(c) ? c + zn + 1 : 1 / 0);
    x && z > l && Number.isFinite(z) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(z - l)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const Mc = /* @__PURE__ */ new Map([
  ["nW", -9],
  ["µW", -6],
  ["μW", -6],
  ["uW", -6],
  ["mW", -3],
  ["W", 0],
  ["kW", 3],
  ["MW", 6],
  ["GW", 9],
  ["TW", 12]
]);
function Tc(i, e) {
  const [t, n = "0"] = String(i).split("e");
  return +`${t}e${Number(n) + e}`;
}
function Qa(i) {
  const e = i?.locale?.language || "fr", t = i?.locale?.time_format, n = i?.locale?.time_zone === "server" ? i.config?.time_zone : void 0, a = t === "12" || t !== "24" && new Intl.DateTimeFormat(t === "system" ? void 0 : e, { hour: "numeric" }).resolvedOptions().hour12;
  return {
    clock: new Intl.DateTimeFormat(e, {
      hour: a ? "numeric" : "2-digit",
      minute: "2-digit",
      hourCycle: a ? "h12" : "h23",
      timeZone: n
    }),
    date: new Intl.DateTimeFormat(e, { weekday: "short", day: "numeric", month: "short", timeZone: n }),
    temperature: new Intl.NumberFormat(e, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    measure: new Intl.NumberFormat(e, { maximumFractionDigits: 1 }),
    watts: new Intl.NumberFormat(e, { maximumFractionDigits: 0 })
  };
}
function qc(i, e) {
  if (typeof e != "string" || i?.connected === !1) return;
  const t = C(i?.states, e), n = W(t);
  if (t?.attributes.unit_of_measurement !== "%" || !n || !/^\d+(?:\.\d+)?$/.test(n.trim())) return;
  const a = Number(n);
  return a <= 100 ? a : void 0;
}
function nn(i) {
  if (typeof i == "string")
    switch (i.trim().toLowerCase().replace(/\s+/g, "_")) {
      case "charging":
        return !0;
      case "discharging":
      case "not_charging":
      case "unplugged":
      case "full":
        return !1;
    }
}
function Ec(i, e, t) {
  if (i?.connected === !1) return;
  const n = Be(t);
  if (n) {
    const r = C(i?.states, n), c = W(r);
    if (n.startsWith("input_boolean.") || n.startsWith("binary_sensor.")) {
      const l = r?.attributes.device_class ?? C(i?.entities, n)?.device_class;
      if (l && l !== "battery_charging") return;
      if (c === "on") return !0;
      if (c === "off") return !1;
    }
    return nn(c);
  }
  const a = C(i?.states, Be(e));
  if (!W(a)) return;
  const s = a?.attributes;
  return nn(s?.battery_state) ?? nn(s?.battery_status) ?? [s?.battery_charging, s?.is_charging, s?.charging].find((r) => typeof r == "boolean");
}
function Oc(i, e, t, n, a) {
  const s = C(i?.states, typeof e == "string" ? e : void 0), o = qi(W(s));
  if (o === void 0) return;
  const r = s?.attributes.unit_of_measurement, c = typeof r == "string" && r.trim() ? r.trim() : n, l = a ? Mc.get(c) : void 0, u = l ? Tc(o, l) : o;
  return Number.isFinite(u) ? {
    value: (a ?? t).format(u),
    unit: l === void 0 ? c : "W"
  } : void 0;
}
const Nc = {
  night: { label: "Nuit", icon: "mdi:shield-moon-outline" },
  armed: { label: "Normale", icon: "mdi:shield-check-outline" },
  disarmed: { label: "Désactivée", icon: "mdi:shield-off-outline" },
  triggered: { label: "Déclenchée", icon: "mdi:shield-alert-outline" },
  pending: { label: "Transition", icon: "mdi:shield-sync-outline" },
  unavailable: { label: "Indisponible", icon: "mdi:shield-question-outline" }
};
function Dc(i, e) {
  const t = W(C(i?.states, typeof e == "string" ? e : void 0));
  let n = "unavailable";
  switch (t) {
    case "armed_night":
      n = "night";
      break;
    case "armed_home":
    case "armed_away":
    case "armed_vacation":
    case "armed_custom_bypass":
      n = "armed";
      break;
    case "disarmed":
      n = "disarmed";
      break;
    case "triggered":
      n = "triggered";
      break;
    case "arming":
    case "disarming":
    case "pending":
      n = "pending";
      break;
  }
  return { status: n, ...Nc[n] };
}
const An = "alarm_control_panel", Ic = 350, Pc = 550, jc = 10, Kt = {
  none: { label: "Aucune action" },
  arm_night: { label: "Armer en mode nuit", state: "armed_night", feature: 4 },
  disarm: { label: "Désarmer", state: "disarmed", feature: 0 },
  arm_away: { label: "Armer en mode normal", state: "armed_away", feature: 2 },
  arm_home: { label: "Armer en mode présence", state: "armed_home", feature: 1 },
  arm_vacation: { label: "Armer en mode vacances", state: "armed_vacation", feature: 32 },
  arm_custom_bypass: { label: "Armer en mode personnalisé", state: "armed_custom_bypass", feature: 16 }
}, Yt = {
  tap: { label: "Appui simple", defaultAction: "arm_night" },
  double_tap: { label: "Double appui", defaultAction: "disarm" },
  hold: { label: "Maintien", defaultAction: "arm_away" }
};
function Cn(i, e) {
  if (i === void 0 || T(i) && !Object.hasOwn(i, e))
    return Yt[e].defaultAction;
  const t = T(i) ? i[e] : void 0;
  return typeof t == "string" && Object.hasOwn(Kt, t) ? t : "none";
}
function yo(i) {
  for (let e = i; e; e = e instanceof ShadowRoot ? e.host : e.parentNode)
    if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
  return !1;
}
function an(i, e) {
  const t = e.alarm_entity;
  if (typeof t != "string" || !/^alarm_control_panel\.[a-z0-9_]+$/.test(t)) return;
  const n = C(i?.states, t);
  return n?.entity_id === t ? n : void 0;
}
function es(i, e, t) {
  if (!e || !i?.callService || i.connected === !1) return !1;
  const n = W(e), { feature: a, state: s } = Kt[t], o = e.attributes.supported_features, r = i.services?.[An];
  return !n || n === s || C(r, `alarm_${t}`) == null ? !1 : n === "triggered" || n === "pending" ? t === "disarm" : n !== "disarmed" && !Object.values(Kt).some((c) => "state" in c && c.state === n) ? !1 : a === 0 || typeof o == "number" && Number.isInteger(o) && o >= 0 && (o & a) !== 0;
}
function Rc(i, e) {
  const { code_format: t, code_arm_required: n } = i.attributes;
  return e === "disarm" ? t != null : n === !0 || t != null && n !== !1;
}
function sn(i, e) {
  return i.id === e.id && i.state === e.state && i.changed === e.changed && i.connection === e.connection && i.config === e.config && i.services === e.services && i.features === e.features && i.codeFormat === e.codeFormat && i.codeArmRequired === e.codeArmRequired;
}
class Fc {
  constructor(e, t) {
    this.host = e, this.context = t;
  }
  host;
  context;
  press;
  pending;
  sending = !1;
  cancel() {
    this.press = void 0, this.cancelPending();
  }
  update() {
    const e = this.press?.ticket ?? this.pending?.ticket;
    if (!e) return;
    const t = this.ticket(this.context());
    (!t || !sn(e, t)) && this.cancel();
  }
  cancelPending() {
    clearTimeout(this.pending?.timer), this.pending = void 0;
  }
  blocked(e) {
    return e || !this.host.isConnected || this.host.ownerDocument.hidden || yo(this.host);
  }
  ticket(e, t = an(e.hass, e.config)) {
    const { hass: n, config: a, readOnly: s } = e, o = n?.services?.[An];
    if (!(this.blocked(s) || this.sending || !t || !W(t) || !n?.callService || n.connected === !1 || !o))
      return {
        id: t.entity_id,
        state: t.state,
        changed: t.last_changed,
        connection: n.connection,
        config: a,
        services: Object.keys(o).filter((r) => o[r] != null).sort().join(" "),
        features: t.attributes.supported_features,
        codeFormat: t.attributes.code_format,
        codeArmRequired: t.attributes.code_arm_required
      };
  }
  begin(e, t) {
    if (this.press) {
      this.cancel();
      return;
    }
    const n = this.ticket(this.context()), a = this.pending;
    this.cancelPending(), !(!n || a && (a.input !== e || !sn(a.ticket, n))) && (this.press = { ticket: n, input: e, started: performance.now(), double: a !== void 0, origin: t });
  }
  finish(e) {
    const t = this.press;
    if (this.press = void 0, !(!t || t.input !== e))
      if (performance.now() - t.started >= Pc)
        this.run("hold", t.ticket);
      else if (t.double)
        this.run("double_tap", t.ticket);
      else {
        const { ticket: n } = t;
        this.pending = { ticket: n, input: e, timer: setTimeout(() => {
          this.pending = void 0, this.run("tap", n);
        }, Ic) };
      }
  }
  async run(e, t) {
    const n = this.context(), a = an(n.hass, n.config), s = this.ticket(n, a), { hass: o, config: r } = n, c = Cn(r.alarm_actions, e);
    if (!(!s || !a || !o?.callService || !sn(s, t) || c === "none" || !es(o, a, c))) {
      if (Rc(a, c)) {
        Ue(this.host, s.id);
        return;
      }
      this.sending = !0;
      try {
        await o.callService(An, `alarm_${c}`, {}, { entity_id: s.id }, !0);
      } catch {
      } finally {
        this.sending = !1;
      }
    }
  }
  pointerDown = (e) => {
    if (e.isTrusted) {
      if (!e.isPrimary || e.button !== 0) {
        this.cancel();
        return;
      }
      this.begin(`pointer:${e.pointerType}`, { x: e.clientX, y: e.clientY }), this.press && e.currentTarget.setPointerCapture(e.pointerId);
    }
  };
  pointerMove = (e) => {
    const t = this.press?.origin;
    t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > jc && this.cancel();
  };
  pointerUp = (e) => {
    !e.isTrusted || !e.isPrimary || e.button !== 0 || (this.pointerMove(e), this.finish(`pointer:${e.pointerType}`));
  };
  keyboardDown = (e) => {
    if (e.isTrusted) {
      if (e.key === "Escape" || e.ctrlKey || e.metaKey || e.altKey) {
        this.cancel();
        return;
      }
      e.key !== "Enter" && e.key !== " " || (e.preventDefault(), e.repeat || this.begin(e.key));
    }
  };
  keyboardUp = (e) => {
    !e.isTrusted || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), this.finish(e.key));
  };
  click = (e) => {
    e.stopPropagation(), e.isTrusted && e.detail === 0 && (!(e instanceof PointerEvent) || !e.pointerType) && (this.begin("assistive"), this.finish("assistive"));
  };
  render() {
    const e = this.context(), { hass: t, config: n } = e, a = an(t, n), s = Dc(t, a?.entity_id ?? Zt(t, n, "alarm_entity", "alarm")), o = Object.keys(Yt).flatMap((l) => {
      const u = Cn(n.alarm_actions, l);
      return u !== "none" && es(t, a, u) ? [`${Yt[l].label} : ${Kt[u].label}`] : [];
    }), r = !this.blocked(e.readOnly) && o.length > 0, c = `Somfy · ${s.label}`;
    return p`
      <div class="alarm" data-status=${s.status}>
        <button type="button" class="alarm-button" aria-label=${r ? [c, ...o].join(". ") : c}
          aria-disabled=${!r} tabindex=${r ? 0 : -1}
          @pointerdown=${this.pointerDown} @pointermove=${this.pointerMove} @pointerup=${this.pointerUp}
          @pointercancel=${() => this.cancel()} @lostpointercapture=${() => {
      this.press = void 0;
    }}
          @keydown=${this.keyboardDown} @keyup=${this.keyboardUp} @blur=${() => this.cancel()}
          @click=${this.click} @contextmenu=${(l) => l.preventDefault()}>
          <ha-icon .icon=${s.icon} aria-hidden="true"></ha-icon>
        </button>
      </div>`;
  }
}
const Lc = F`
  :host {
    --header-row: var(--row-height, var(--ha-section-grid-row-height, 56px));
    --header-gap: var(--row-gap, var(--ha-section-grid-row-gap, 8px));
    --noctis-intrinsic-height: calc(3 * var(--header-row) + 2 * var(--header-gap));
    --header-text: var(--noctis-text);
    --header-label: var(--noctis-muted);
    --header-divider: var(--divider-color, var(--noctis-border));
    color: var(--header-text);
    font-family: var(--primary-font-family, system-ui, sans-serif);
  }

  /* The Lovelace slot also reserves the space beside and above the banner.
     Only the banner and the individual active notices have surfaces. */
  ha-card, .viewport {
    border: 0;
    border-radius: 0;
  }
  /* card-mod can target ha-card directly. Preserve the empty part of the slot. */
  ha-card {
    background: transparent !important;
    border: 0 !important;
    border-radius: 0 !important;
    backdrop-filter: none !important;
    box-shadow: none !important;
  }

  .viewport {
    --header-view-gap: var(--ha-view-sections-column-gap, 32px);
  }

  @media (max-width: 600px) {
    .viewport { --header-view-gap: var(--ha-view-sections-narrow-column-gap, 8px); }
  }

  .header-layout {
    --header-banner-size: min(100%, calc(2 * var(--header-row) + var(--header-gap)));
    /* A full-width card in a section spanning at least three native columns
       can use the native track width. Explicitly smaller cards keep their slot. */
    --header-span: var(--column-span, 1);
    --header-grid-size: calc(var(--header-span) * var(--base-column-count, 12));
    --header-requested: var(--header-card-columns, var(--header-grid-size));
    --header-full: clamp(0, calc(var(--header-requested) - var(--header-grid-size) + 1), 1);
    --header-align: calc(var(--header-full) * clamp(0, calc(var(--header-span) - 2), 1));
    --header-track: calc((100% - (var(--header-span) - 1) * var(--header-view-gap)) / var(--header-span));
    --header-two-tracks: calc(2 * var(--header-track) + var(--header-view-gap));
    --header-side-gap: calc(var(--header-align) * var(--header-view-gap) + (1 - var(--header-align)) * 4px);
    --header-local-side: clamp(29px, 16%, 70px);
    --header-local-main: calc(100% - var(--header-local-side) - var(--header-side-gap));
    display: grid;
    grid-template-columns:
      minmax(0, calc(var(--header-align) * var(--header-two-tracks) + (1 - var(--header-align)) * var(--header-local-main)))
      minmax(0, 1fr);
    column-gap: var(--header-side-gap);
    align-items: center;
    block-size: 100%;
  }

  .header-layout[data-tall] {
    --header-banner-size: min(100%, calc(3 * var(--header-row) + 2 * var(--header-gap)));
  }

  .banner, .notice-region, .clock, .metrics, .metric, .alarm {
    min-inline-size: 0;
    min-block-size: 0;
  }

  .banner {
    --noctis-panel-surface: var(--noctis-banner-surface, var(--noctis-surface));
    box-sizing: border-box;
    container: banner / size;
    block-size: var(--header-banner-size);
    border: var(--noctis-border-width, var(--ha-card-border-width, 1px)) solid var(--noctis-border);
    border-radius: var(--noctis-radius);
  }

  ha-card[data-background-opacity] .banner {
    border-color: color-mix(in srgb, var(--noctis-border) var(--noctis-background-opacity), transparent);
  }

  .header-layout { ${so} }
  .header-layout[data-light-ink] { ${oo} }

  .band-content {
    box-sizing: border-box;
    block-size: 100%;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2.55fr) minmax(54px, .56fr);
    align-items: center;
    gap: clamp(2px, .65cqi, 8px);
    padding: 5px clamp(4px, .9cqi, 12px);
  }

  .clock {
    position: relative;
    display: grid;
    align-content: center;
    justify-items: center;
    text-align: center;
    gap: 4px;
  }

  .battery {
    position: absolute;
    inset-block-start: calc(100% + 1px);
    justify-self: center;
    font-size: clamp(10px, calc(var(--noctis-text-size, 16px) * .8125), 14px);
    line-height: 1;
    color: var(--header-label);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .battery[data-low] { color: #ffc568; }
  .header-layout[data-light-ink] .battery[data-low] { color: #915100; }

  .battery-charging {
    --mdc-icon-size: 1em;
    position: absolute;
    inset-inline-start: calc(100% + 2px);
    inset-block-start: 50%;
    transform: translateY(-50%);
    inline-size: var(--mdc-icon-size);
    block-size: var(--mdc-icon-size);
    line-height: 0;
  }
  ha-card[data-icon-size] .battery-charging {
    --mdc-icon-size: min(calc(var(--noctis-icon-size) * .3), 1.25em);
  }

  time, dd {
    font-variant-numeric: tabular-nums;
    letter-spacing: -.045em;
    font-weight: 650;
  }

  time {
    font-size: clamp(25px, 6.1cqi, 62px);
    line-height: 1;
    white-space: nowrap;
  }

  .period {
    font-size: .38em;
    letter-spacing: 0;
  }

  .date {
    color: var(--header-label);
    line-height: 1.2;
    max-inline-size: 100%;
    font-size: clamp(13px, 2.23cqi, 18px);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .metrics {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin: 0;
    align-items: stretch;
  }

  .metric {
    container-type: inline-size;
    position: relative;
    display: grid;
    align-content: center;
    justify-items: center;
    min-block-size: 44px;
    text-align: center;
    border-inline-start: 1px solid var(--header-divider);
    padding-inline: 2px;
  }

  .metric-hit, .alarm-button {
    margin: 0;
    border: 0;
    border-radius: 6px;
    padding: 0;
    background: transparent;
    cursor: pointer;
    touch-action: manipulation;
  }

  .metric-hit { position: absolute; inset: 0; }
  .metric-hit:hover, .alarm-button[aria-disabled="false"]:hover { background: rgb(145 163 186 / 12%); }
  .metric-hit:focus-visible, .alarm-button:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; }
  .metric-hit { color: var(--header-text); }

  .temperature-trend {
    --mdc-icon-size: .68em;
    display: block;
    inline-size: var(--mdc-icon-size);
    block-size: var(--mdc-icon-size);
    line-height: 0;
    color: var(--header-label);
  }

  .temperature-trend[data-trend="up"] { color: var(--noctis-temperature-warm); }
  .temperature-trend[data-trend="down"] { color: var(--noctis-temperature-cold); }
  ha-card[data-icon-size] .temperature-trend {
    --mdc-icon-size: min(calc(var(--noctis-icon-size) * .52), .68em);
  }

  dd {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: .12em;
    max-inline-size: 100%;
    margin: 0;
    font-size: clamp(9px, 26cqi, min(52px, calc(100cqi / var(--reading-width))));
    line-height: 1.08;
    white-space: nowrap;
  }

  .value {
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--value-color, var(--header-text));
  }

  small, .temperature-trend { flex: none; }

  .metric small {
    color: var(--header-label);
    font-size: .52em;
    letter-spacing: 0;
  }

  [data-tone="temperature"] { --value-color: var(--noctis-temperature); }
  [data-tone="humidity"] { --value-color: var(--noctis-humidity); }

  .alarm {
    --status-color: #becbd6;
    position: relative;
    align-self: stretch;
    display: grid;
    place-items: center;
    padding-inline-start: 2px;
  }

  .alarm::before {
    content: "";
    position: absolute;
    inset-block: 18%;
    inset-inline-start: 0;
    border-inline-start: 1px solid var(--header-divider);
    pointer-events: none;
  }

  .alarm[data-status="night"] { --status-color: #bd956c; }
  .alarm[data-status="armed"] { --status-color: #d6a36b; }
  .alarm[data-status="pending"] { --status-color: #ffd18f; }
  .alarm[data-status="triggered"] { --status-color: #ff9a9d; }
  .alarm[data-status="unavailable"] { --status-color: #899aab; }

  .header-layout[data-light-ink] .alarm { --status-color: #445664; }
  .header-layout[data-light-ink] .alarm[data-status="night"] { --status-color: #725334; }
  .header-layout[data-light-ink] .alarm[data-status="armed"] { --status-color: #914909; }
  .header-layout[data-light-ink] .alarm[data-status="pending"] { --status-color: #854d14; }
  .header-layout[data-light-ink] .alarm[data-status="triggered"] { --status-color: #982c39; }
  .header-layout[data-light-ink] .alarm[data-status="unavailable"] { --status-color: #627186; }

  .alarm ha-icon {
    --header-alarm-icon: clamp(42px, 8.1cqi, 64px);
    --header-alarm-icon-max: 64px;
    --mdc-icon-size: var(--header-alarm-icon);
  }
  ha-card[data-icon-size] .alarm ha-icon {
    --mdc-icon-size: min(var(--noctis-icon-size), var(--header-alarm-icon-max));
  }

  .alarm-button {
    display: grid;
    place-items: center;
    min-inline-size: 44px;
    min-block-size: 44px;
    color: var(--status-color);
    user-select: none;
  }

  .alarm-button[aria-disabled="true"] { cursor: default; }

  .visually-hidden {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    clip-path: inset(50%);
    overflow: hidden;
    white-space: nowrap;
  }

  .notice-region {
    container-type: inline-size;
    block-size: var(--header-banner-size);
  }

  .notices {
    display: grid;
    grid-auto-flow: column;
    grid-template-rows: repeat(3, minmax(0, 1fr));
    grid-auto-columns: min(44px, 50cqi);
    box-sizing: border-box;
    inline-size: max-content;
    max-inline-size: 100%;
    block-size: 100%;
    margin: 0;
    padding: 0;
    list-style: none;
    border-radius: 8px;
    overflow: auto hidden;
    scrollbar-width: none;
    outline-offset: -2px;
  }

  .notice {
    --noctis-panel-surface: var(--noctis-notice-surface, var(--noctis-surface));
    display: grid;
    place-items: center;
    min-block-size: 0;
    --mdc-icon-size: clamp(11px, 44cqi, 29px);
    border-radius: var(--noctis-notice-radius, 6px);
    border: var(--noctis-notice-border, 0);
    color: var(--header-text);
  }

  ha-card[data-icon-size] .notice {
    --mdc-icon-size: min(calc(var(--noctis-icon-size) * .56), 44cqi);
  }
  .header-layout[data-light-ink] .notice[data-weather-level="yellow"] { color: #795c00; }
  .header-layout[data-light-ink] .notice[data-weather-level="orange"] { color: #984400; }
  .header-layout[data-light-ink] .notice[data-weather-level="red"] { color: #a42831; }

  .notice ha-icon { display: block; block-size: var(--mdc-icon-size); line-height: 1; }

  .notice[data-weather-level="yellow"] { color: #ecd277; }
  .notice[data-weather-level="orange"] { color: #efb379; }
  .notice[data-weather-level="red"] { color: #ff9a9e; }

  .weather-notice {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
    padding: 0;
    border: 0;
    border-radius: 2px;
    color: inherit;
    background: transparent;
    cursor: pointer;
    touch-action: manipulation;
  }

  .weather-notice:hover { background: rgb(145 163 186 / 12%); }
  .weather-notice:focus-visible { outline: 1px solid currentColor; outline-offset: -1px; }

  @container banner (min-height: 160px) and (min-width: 560px) {
    time { font-size: clamp(34px, 7.4cqi, 82px); }
    dd { font-size: clamp(9px, 31cqi, min(58px, calc(100cqi / var(--reading-width)))); }
  }

  @container banner (max-width: 559px) {
    .band-content {
      grid-template: minmax(0, 1fr) minmax(0, 1fr) / minmax(0, 1fr) 46px;
      gap: 2px 3px;
      padding-block: 4px;
    }

    .clock { grid-area: 1 / 1 / 2 / -1; }

    .metrics {
      grid-area: 2 / 1 / 3 / 2;
      align-self: stretch;
    }

    .metric:first-child { border-inline-start: 0; }
    .clock:has(.battery) + .metrics .metric {
      border-image: linear-gradient(transparent 8px, var(--header-divider) 8px) 1;
    }
    .alarm { grid-area: 2 / 2; }
    .alarm ha-icon { --header-alarm-icon: 42px; --header-alarm-icon-max: 42px; }
  }

  @container banner (max-width: 255px) {
    .band-content { padding-inline: 5px; }
  }

  @container banner (max-width: 210px) {
    .band-content { grid-template-columns: minmax(0, 1fr) 32px; }
    .clock { gap: 2px; }
    .date { font-size: 12px; }
    .battery { font-size: min(12px, var(--noctis-text-size, 12px)); }
    time { font-size: 22px; }
    .alarm-button { min-inline-size: 32px; }
    .alarm ha-icon { --header-alarm-icon: 31px; --header-alarm-icon-max: 31px; }
  }

  ha-card[data-text-size] .date { font-size: min(var(--noctis-text-size), 20px, 5.8cqi); }
  ha-card[data-text-size] time { font-size: min(calc(var(--noctis-text-size) * 3), 7.4cqi, 50cqh); }
  ha-card[data-text-size] time:has(.period) { font-size: min(calc(var(--noctis-text-size) * 3), 6.1cqi, 50cqh); }
  ha-card[data-text-size] dd {
    font-size: min(calc(var(--noctis-text-size) * 2.25), 31cqi, calc(100cqi / var(--reading-width)));
  }
  @container banner (max-width: 559px) {
    ha-card[data-text-size] .clock time { font-size: min(calc(var(--noctis-text-size) * 1.8), 23cqh); }
    ha-card[data-text-size] .date { font-size: min(var(--noctis-text-size), 13cqh); }
    ha-card[data-text-size] dd { font-size: min(calc(var(--noctis-text-size) * 1.5), 27cqi, calc(100cqi / var(--reading-width))); }
  }

  @container banner (max-width: 154px) {
    .clock { grid-area: 1 / 1; }
    .alarm { grid-area: 1 / 2; }
    .metrics { grid-area: 2 / 1 / 3 / -1; }
    .metric { padding-inline: 1px; }
  }
`, ts = 6e4, Hc = {
  up: { icon: "mdi:arrow-top-right", label: "Tendance en hausse" },
  down: { icon: "mdi:arrow-bottom-right", label: "Tendance en baisse" },
  steady: { icon: "mdi:arrow-right", label: "Tendance stable" }
}, Uc = [
  { key: "temperature_entity", label: "Intérieur", tone: "temperature", unit: "°C" },
  { key: "humidity_entity", label: "Humidité", tone: "humidity", unit: "%" },
  { key: "power_entity", label: "Puissance électrique", tone: "power", unit: "" }
];
function Bc(i, e, t) {
  const n = i.replace(/\p{Decimal_Number}/gu, "").length;
  return (i.length - n) * 0.59 + n * 0.34 + e.length * 0.4 + (e ? 0.14 : 0) + (t ? 0.8 : 0);
}
class Wc extends X {
  static styles = [Ve, Gs, Lc];
  static properties = { editMode: { attribute: !1 }, preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement($n);
  }
  static getStubConfig() {
    return { type: `custom:${$t}`, automatic_sources: !0 };
  }
  config = {};
  homeAssistant;
  formats = Qa(void 0);
  localeKey = "";
  clockTimer;
  temperatureTrend = new Oi(() => this.requestUpdate());
  headerAlarm = new Fc(this, () => ({
    hass: this.homeAssistant,
    config: this.config,
    readOnly: this.inEditor()
  }));
  setConfig(e) {
    this.headerAlarm.cancel(), this.config = T(e) ? e : {}, this.syncTemperatureTrend(), this.requestUpdate();
  }
  set hass(e) {
    this.homeAssistant = e, this.headerAlarm.update();
    const t = e?.locale, n = [t?.language, t?.time_format, t?.time_zone, e?.config?.time_zone].join("|");
    this.localeKey !== n && (this.formats = Qa(e), this.localeKey = n), this.syncTemperatureTrend(), this.requestUpdate();
  }
  getGridOptions() {
    return { columns: "full", min_columns: 6, rows: 3, min_rows: 3, max_rows: 4 };
  }
  getCardSize() {
    return 4;
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resume), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resume), this.syncTemperatureTrend(), this.refreshClock();
  }
  disconnectedCallback() {
    this.ownerDocument.removeEventListener("visibilitychange", this.resume), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resume), window.clearTimeout(this.clockTimer), this.headerAlarm.cancel(), this.temperatureTrend.reset(), super.disconnectedCallback();
  }
  updated(e) {
    (e.has("editMode") || e.has("preview")) && this.inEditor() && this.headerAlarm.cancel();
  }
  inEditor() {
    return this.editMode === !0 || this.preview === !0 || yo(this);
  }
  openMetric(e) {
    !this.inEditor() && C(this.homeAssistant?.states, e) && Ue(this, e);
  }
  syncTemperatureTrend() {
    if (!this.isConnected) return;
    const e = Zt(this.homeAssistant, this.config, "temperature_entity", "temperature");
    this.temperatureTrend.sync(this.homeAssistant, e);
  }
  resume = () => {
    if (this.ownerDocument.visibilityState === "hidden") {
      this.headerAlarm.cancel();
      return;
    }
    this.refreshClock(), this.temperatureTrend.resume();
  };
  refreshClock = () => {
    window.clearTimeout(this.clockTimer), this.requestUpdate(), this.clockTimer = window.setTimeout(this.refreshClock, ts - Date.now() % ts);
  };
  render() {
    const e = /* @__PURE__ */ new Date(), t = this.formats.date.format(e), n = this.homeAssistant, a = this.inEditor(), s = qc(n, this.config.battery_entity), o = s === void 0 ? void 0 : Ec(n, this.config.battery_entity, this.config.battery_charging_entity), r = o === void 0 ? void 0 : o ? "En charge" : "Pas en charge", c = bc(this.config.notifications, n), l = pc(this.config, n), u = c.length + +!!l, d = this.config.grid_options, h = T(d) && typeof d.columns == "number" && Number.isFinite(d.columns) ? d.columns : void 0, m = T(d) && d.rows === 4, f = J(this.config.name);
    return nt(f ?? "Noctis En-tête", p`
      ${Gt(f)}
      <div class="header-layout" ?data-tall=${m} ?data-light-ink=${n?.themes?.darkMode === !1}
        style=${Z({ "--header-card-columns": h })}>
      <header class="banner noctis-panel">
        <div class="band-content">
          <div class="clock">
            <time datetime=${e.toISOString()}>${this.formats.clock.formatToParts(e).map(
      ({ type: b, value: y }) => b === "dayPeriod" ? p`<span class="period">${y}</span>` : y
    )}</time>
            <span class="date" title=${t}>${t}</span>
            ${s === void 0 ? g : p`
              <span class="battery" ?data-low=${s < 20} title=${r ?? g}>
                <span class="visually-hidden">Batterie </span><span class="battery-value">${this.formats.measure.format(s)} %</span>
                ${r ? p`<span class="visually-hidden"> · ${r}</span>` : g}
                ${o ? p`<ha-icon class="battery-charging" .icon=${"mdi:lightning-bolt"} aria-hidden="true"></ha-icon>` : g}
              </span>`}
          </div>
          <dl class="metrics">
            ${Uc.map(({ key: b, label: y, tone: w, unit: x }) => {
      const _ = w === "temperature" ? this.formats.temperature : this.formats.measure, k = Zt(n, this.config, b, w), v = !a && k && C(n?.states, k), $ = Oc(
        n,
        k,
        _,
        w === "temperature" ? n?.config?.unit_system?.temperature ?? x : x,
        w === "power" ? this.formats.watts : void 0
      ), z = w === "temperature" && $ ? this.temperatureTrend.direction : void 0, A = z ? Hc[z] : void 0, S = $ ? Bc($.value, $.unit, !!A) : 1;
      return p`
                <div class="metric" data-tone=${w}>
                  <dt class="visually-hidden">${y}</dt>
                  <dd style=${Z({ "--reading-width": S })}
                    title=${$ ? `${$.value} ${$.unit}`.trim() : "Indisponible"}>
                    ${$ ? p`<span class="value">${$.value}</span>${$.unit ? p`<small>${$.unit}</small>` : g}` : p`<span aria-hidden="true">—</span><span class="visually-hidden">Indisponible</span>`}
                    ${A ? p`<ha-icon class="temperature-trend" data-trend=${z}
                      .icon=${A.icon} title=${A.label} aria-hidden="true"></ha-icon>` : g}
                    ${A ? p`<span class="visually-hidden">${A.label}</span>` : g}
                    ${v && k ? p`<button type="button" class="metric-hit" aria-label=${`Détails : ${y}`}
                      @click=${() => this.openMetric(k)}></button>` : g}
                  </dd>
                </div>`;
    })}
          </dl>
          ${this.headerAlarm.render()}
        </div>
      </header>
      <div class="notice-region" aria-live="polite">
        ${u ? p`
          <ul class="notices" aria-label="Notifications" tabindex="0">
            ${c.map(({ icon: b, message: y }) => p`<li class="notice noctis-panel" title=${y}>
              <ha-icon .icon=${b} aria-hidden="true"></ha-icon><span class="visually-hidden">${y}</span></li>`)}
            ${l ? p`<li class="notice noctis-panel" data-weather-level=${l.level} title=${l.message}>
              ${a ? p`
                <ha-icon .icon=${l.icon} aria-hidden="true"></ha-icon>
                <span class="visually-hidden">${l.message}</span>
              ` : p`<button type="button" class="weather-notice" aria-label=${l.message}
                @click=${() => {
      this.inEditor() || Ue(this, l.entity);
    }}>
                <ha-icon .icon=${l.icon} aria-hidden="true"></ha-icon>
              </button>`}
            </li>` : g}
          </ul>` : g}
      </div>
      </div>
    `, this.config.background_opacity, this.config.background_blur, this.config.text_size, this.config.icon_size);
  }
}
function Vc(i, e) {
  return p`
    <section class="alarm-settings" aria-label="Commandes de l’alarme">
      <div class="fields">
        ${Object.keys(Yt).map((t) => p`
          <label>${Yt[t].label}
            <select data-field=${`alarm-${t}`} @change=${(n) => {
    const a = n.currentTarget.value;
    e({ ...T(i) ? i : {}, [t]: a });
  }}>
              ${Object.entries(Kt).map(([n, { label: a }]) => p`
                <option value=${n} ?selected=${n === Cn(i, t)}>${a}</option>`)}
            </select>
          </label>`)}
      </div>
      <small>Au clavier, utilisez Entrée ou Espace. Si un code est demandé, la fiche Home Assistant s’ouvre.</small>
    </section>`;
}
class Gc extends X {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [st, F`
    :host { display: grid; gap: 16px; }
    .fields, .notice-config, .weather-notice-config { display: grid; gap: 8px; }
    .notice-config, .weather-notice-config {
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 12px;
      margin-block: 8px;
    }
    label { display: grid; gap: 4px; }
    button {
      justify-self: start;
      width: fit-content;
      color: var(--primary-text-color);
      background: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      padding: 6px 9px;
      font: inherit;
      cursor: pointer;
    }
  `];
  navigation = new at(this);
  atypical = !1;
  constructor() {
    super(), this.config = { type: `custom:${$t}` };
  }
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, He(this, n);
  }
  get notifications() {
    const e = this.config.notifications;
    return Array.isArray(e) ? e.filter(T) : [];
  }
  updateNotification(e, t) {
    const n = this.notifications;
    if (t) {
      const a = { ...n[e], ...t };
      a.icon === void 0 && delete a.icon, n[e] = a;
    } else n.splice(e, 1);
    this.updateConfig("notifications", n.length ? n : void 0);
  }
  setCondition(e, t, n, a) {
    const s = n === "above" || n === "below";
    this.updateNotification(e, {
      condition: {
        condition: s ? "numeric_state" : "state",
        ...t ? { entity: t } : {},
        [n]: s ? qi(a) ?? "" : a
      }
    });
  }
  entityPicker(e, t, n, a, s) {
    return be(
      this.hass,
      e,
      t,
      { entity: s ? { filter: [{ domain: s }] } : {} },
      n,
      (o) => a(typeof o == "string" && o || void 0)
    );
  }
  renderNotification(e, t) {
    const { entity: n, operator: a, value: s } = la(e.condition);
    return p`
      <div class="notice-config">
        <label>Message
          <input type="text" data-field="message" .value=${typeof e.message == "string" ? e.message : ""}
            @change=${(o) => this.updateNotification(t, { message: o.currentTarget.value })}>
        </label>
        <ha-selector data-field="icon" .hass=${this.hass} .label=${"Icône de notification"}
          .selector=${{ icon: {} }} .value=${kn(e.icon)}
          @value-changed=${(o) => {
      o.stopPropagation(), this.updateNotification(t, { icon: kn(o.detail.value) });
    }}></ha-selector>
        ${this.entityPicker("entity", "Entité de la condition", n, (o) => this.setCondition(t, o, a, s))}
        <label>Condition
          <select data-field="operator" .value=${a} @change=${(o) => {
      this.setCondition(t, n, o.currentTarget.value, "");
    }}>
            ${Object.entries(mc).map(([o, r]) => p`<option value=${o} ?selected=${o === a}>${r}</option>`)}
          </select>
        </label>
        <label>${a === "above" || a === "below" ? "Seuil" : "État (p. ex. on, off)"}
          <input data-field="state" type=${a === "above" || a === "below" ? "number" : "text"} step="any"
            .value=${s} @change=${(o) => {
      this.setCondition(t, n, a, o.currentTarget.value);
    }}>
        </label>
        <button type="button" @click=${() => this.updateNotification(t, void 0)}>Supprimer cette notification</button>
      </div>
    `;
  }
  render() {
    const e = { ...this.config, automatic_sources: this.config.automatic_sources === !0 };
    return this.navigation.render({
      essentials: p`
        ${Ee(e.name, (t) => this.updateConfig("name", t))}
        ${Ka.filter(({ role: t }) => t !== "alarm").map(({ key: t, label: n, role: a }) => It(this.hass, e, t, a, n, this.atypical, (s) => this.updateConfig(t, s)))}
        ${It(
        this.hass,
        { ...e, automatic_sources: !1 },
        "battery_entity",
        "battery",
        "Batterie de la tablette (%)",
        this.atypical,
        (t) => this.updateConfig("battery_entity", t)
      )}
        <div class="noctis-source">
          ${be(
        this.hass,
        "battery_charging_entity",
        "Charge de la batterie",
        { entity: { filter: [{ domain: ["sensor", "binary_sensor", "input_boolean"] }] } },
        Be(e.battery_charging_entity),
        (t) => this.updateConfig("battery_charging_entity", Be(t))
      )}
          <small>Choisissez une entité qui détecte la charge. Champ vide : lecture des attributs de la batterie.</small>
        </div>`,
      sources: { title: "Vigilance et détection", summary: "Capteur météo, seuil et filtres", fields: p`
        ${It(
        this.hass,
        e,
        "weather_alert_entity",
        "vigilance",
        "Vigilance météo",
        this.atypical,
        (t) => this.updateConfig("weather_alert_entity", t)
      )}
        ${Zt(this.hass, e, "weather_alert_entity", "vigilance") ? p`
          <label>Afficher la vigilance à partir du niveau
            <select data-field="weather_alert_threshold" .value=${ee(_n(e.weather_alert_threshold))}
              @change=${(t) => this.updateConfig(
        "weather_alert_threshold",
        _n(t.currentTarget.value)
      )}>
              <option value="orange">Orange</option>
              <option value="yellow">Jaune</option>
            </select>
          </label>` : g}
        ${Qs(
        e,
        this.atypical,
        (t) => this.updateConfig("automatic_sources", t),
        (t) => {
          this.atypical = t, this.requestUpdate();
        }
      )}
        ${Xs(this.hass, e, Ka.filter(({ role: t }) => t !== "alarm").map(({ key: t, label: n, role: a }) => ({ field: t, label: n, role: a })))}
      ` },
      display: { title: "Notifications", summary: "Messages, icônes et conditions", fields: p`
        ${this.notifications.map((t, n) => this.renderNotification(t, n))}
        <div class="notice-config">
          <button type="button" @click=${() => this.updateNotification(this.notifications.length, {
        message: "",
        condition: { condition: "state", state: "on" }
      })}>Ajouter une notification</button>
        </div>
      ` },
      appearance: it(e, (t, n) => this.updateConfig(t, n)),
      actions: { title: "Alarme", summary: "Entité et gestes de commande", fields: p`
        ${It(
        this.hass,
        e,
        "alarm_entity",
        "alarm",
        "Alarme",
        this.atypical,
        (t) => this.updateConfig("alarm_entity", t)
      )}
        ${typeof e.alarm_entity == "string" && /^alarm_control_panel\.[a-z0-9_]+$/.test(e.alarm_entity) ? Vc(e.alarm_actions, (t) => this.updateConfig("alarm_actions", t)) : p`<small>Choisissez une alarme pour configurer ses commandes. La détection automatique permet seulement de lire son état.</small>`}
      ` }
    }, ["actions", "display", "sources", "appearance"]);
  }
}
const _t = "noctis-laundry-card", Sn = "noctis-laundry-card-editor", ot = ["wash", "rinse", "spin", "dry"], ua = [...ot, "running", "paused", "ready", "finished", "unload"], Ni = {
  wash: "Lavage",
  rinse: "Rinçage",
  spin: "Essorage",
  dry: "Séchage",
  running: "En cours",
  paused: "En pause",
  ready: "Au repos",
  finished: "Cycle terminé",
  unload: "À vider"
}, Mn = { washer: "Lave-culotte", dryer: "Sèche-culotte" }, xo = {
  show_appliances: "Illustrations des machines",
  animate: "Animer les hublots"
}, Zc = {
  night: "Cozy de nuit",
  original: "Cozy d’origine",
  slate: "Ardoise et bois",
  nocturne: "Buanderie nocturne",
  none: "Aucun fond"
}, Tn = {
  auto: "Automatique",
  minutes: "Minutes",
  seconds: "Secondes",
  hours: "Heures",
  days: "Jours",
  milliseconds: "Millisecondes",
  microseconds: "Microsecondes",
  clock: "Durée (H:MM:SS)",
  timestamp: "Date de fin (ISO 8601)"
}, wo = { auto: "Automatique", below: "Sous les machines", beside: "À côté des machines" }, $o = { dark: "Neutre foncé", light: "Neutre clair" }, _o = { none: "Aucun suivi", signal: "Signal de vidage", door: "Capteur de porte" };
function qe(i) {
  if (typeof i != "string") return;
  const e = i.trim().toLowerCase();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const qn = {
  wash: ["wash", "washing", "lavage", "prewash", "pre_wash"],
  rinse: ["rinse", "rinsing", "rinçage"],
  spin: ["spin", "spinning", "essorage"],
  dry: ["dry", "drying", "séchage"],
  running: ["run", "running", "active", "in_progress", "en cours"],
  paused: ["pause", "paused", "en pause"],
  ready: ["idle", "ready", "prête"],
  finished: ["finish", "finished", "complete", "completed", "terminé"],
  unload: []
}, ko = new Map(ua.flatMap(
  (i) => qn[i].map((e) => [e, i])
));
function Kc(i) {
  const e = qe(i);
  return e === void 0 ? void 0 : ko.get(e);
}
function lt(i, e) {
  if (i === void 0) return;
  const t = typeof i == "string" ? { entity: i } : i;
  if (!T(t) || typeof t.entity != "string" || !/^\w+\.\w+$/.test(t.entity.trim()))
    throw new Error(`${e} : indiquer une entité Home Assistant.`);
  if (t.attribute !== void 0 && (typeof t.attribute != "string" || !t.attribute.trim()))
    throw new Error(`${e}.attribute : indiquer un nom d’attribut.`);
  return { entity: t.entity.trim(), attribute: t.attribute?.trim() };
}
function Yc(i, e) {
  const t = /* @__PURE__ */ new Map();
  if (i === void 0) return ko;
  if (!T(i)) throw new Error(`${e} : indiquer les correspondances d’états.`);
  for (const [n, a] of Object.entries(i)) {
    const s = ua.find((o) => o === n);
    if (!s || !Array.isArray(a))
      throw new Error(`${e}.${n} : utiliser une liste pour un état reconnu.`);
    for (const o of a) {
      const r = qe(o);
      if (!r || t.has(r))
        throw new Error(`${e}.${n} : chaque valeur doit être disponible et associée une seule fois.`);
      t.set(r, s);
    }
  }
  return t;
}
function is(i, e) {
  if (!T(i)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = lt(i.remaining, `${e}.remaining`), n = lt(i.unload, `${e}.unload`), a = lt(i.door, `${e}.door`);
  if (a && (!a.entity.startsWith("binary_sensor.") || a.attribute))
    throw new Error(`${e}.door : choisir un capteur binaire de porte sans attribut.`);
  const s = T(i.remaining) ? i.remaining.format : void 0, o = jt(Tn, s, "minutes", `${e}.remaining.format`);
  return {
    device: typeof i.device == "string" && i.device.trim() || void 0,
    status: lt(i.status, `${e}.status`),
    phase: lt(i.phase, `${e}.phase`),
    unload: n,
    door: a,
    unloadMode: jt(_o, i.unload_mode, n ? "signal" : a ? "door" : "none", `${e}.unload_mode`),
    remaining: t && { ...t, format: o },
    estimatedEnd: lt(i.estimated_end, `${e}.estimated_end`),
    states: Yc(i.states, `${e}.states`)
  };
}
function jt(i, e, t, n) {
  if (e === void 0) return t;
  if (typeof e != "string" || !Object.hasOwn(i, e))
    throw new Error(`${n} : choisir une des valeurs ${Object.keys(i).join(", ")}.`);
  return e;
}
function xt(i) {
  if (!T(i)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of [...Object.keys(xo), "show_background"])
    if (i[e] !== void 0 && typeof i[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    name: i.name,
    washer: is(i.washer ?? {}, "washer"),
    dryer: is(i.dryer ?? {}, "dryer"),
    animate: i.animate !== !1,
    background: jt(Zc, i.background, i.show_background === !1 ? "none" : "slate", "background"),
    backgroundOpacity: aa(i.background_opacity),
    backgroundBlur: i.background_blur,
    textSize: i.text_size,
    showAppliances: i.show_appliances !== !1,
    readyLabel: (typeof i.ready_label == "string" ? i.ready_label.trim() : "") || Ni.ready,
    infoPosition: jt(wo, i.info_position, "auto", "info_position"),
    finish: jt($o, i.finish, "dark", "finish")
  };
}
const ci = 6e4, Jc = {
  min: "minutes",
  s: "seconds",
  h: "hours",
  d: "days",
  ms: "milliseconds",
  μs: "microseconds",
  µs: "microseconds"
}, Xc = {
  minutes: 1,
  seconds: 1 / 60,
  hours: 60,
  days: 1440,
  milliseconds: 1 / 6e4,
  microseconds: 1 / 6e7
};
function Oe(i, e) {
  const t = C(i, e?.entity), n = W(t);
  if (!(!n || /^(unknown|unavailable)$/i.test(n)))
    return e?.attribute ? C(t?.attributes, e.attribute) : n;
}
function Di(i) {
  return typeof i == "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(i) ? Date.parse(i) : NaN;
}
function ni(i, e) {
  const t = C(i?.states, e.entity);
  if (!e.attribute) {
    if ((t?.attributes.device_class ?? C(i?.entities, e.entity)?.device_class) === "timestamp") return "timestamp";
    const s = t?.attributes.unit_of_measurement, o = typeof s == "string" ? C(Jc, s.trim()) : void 0;
    if (o) return o;
  }
  const n = Oe(i?.states, e);
  if (Number.isFinite(Di(n))) return "timestamp";
  if (typeof n == "string" && /^\d+:[0-5]\d:[0-5]\d$/.test(n)) return "clock";
}
function Qc(i, e) {
  if (e === "clock") {
    const a = typeof i == "string" && /^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/.exec(i.trim());
    if (!a || a[1] && Number(a[2]) >= 60) return;
    const s = Number(a[1] ?? 0) * 60 + Number(a[2]) + Number(a[3]) / 60;
    return Number.isSafeInteger(Math.ceil(s)) ? s : void 0;
  }
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d+(?:\.\d+)?$/.test(i.trim()) ? Number(i) : NaN, n = t * Xc[e];
  return t >= 0 && Number.isSafeInteger(Math.ceil(n)) ? n : void 0;
}
function el(i, e, t) {
  const n = Di(Oe(i?.states, e));
  return n > t ? n : void 0;
}
function tl(i, e, t, n) {
  const a = Oe(i?.states, e), s = e.format === "auto" ? ni(i, e) : e.format;
  if (!s) return {};
  if (s !== "timestamp") {
    const c = Qc(a, s);
    if (c === void 0) return {};
    const l = C(i?.states, e.entity), u = JSON.stringify([e.entity, e.attribute, s]), d = n?.duration?.key === u ? n.duration : void 0, h = Di(e.attribute ? l?.last_updated : l?.last_changed), m = d?.minutes === c;
    let f = h;
    m && (e.attribute || !Number.isFinite(h)) && Number.isFinite(d.measuredAt) && (f = d.measuredAt), !Number.isFinite(f) && d && !m && (f = t), n && (n.duration = { key: u, minutes: c, measuredAt: f });
    const b = f + c * ci;
    return {
      minutes: Math.ceil(c),
      end: f <= t && b > t && Number.isFinite(new Date(b).getTime()) ? b : void 0
    };
  }
  const o = Di(a);
  if (!Number.isFinite(o)) return { isTimestamp: !0 };
  const r = Math.max(0, o - t);
  return {
    isTimestamp: !0,
    minutes: Math.ceil(r / ci),
    end: r ? o : void 0,
    refreshIn: r ? r % ci || ci : void 0
  };
}
function il(i, e) {
  const t = e?.locale?.language || "fr", n = e?.locale?.time_zone === "local" ? void 0 : e?.config?.time_zone, a = e?.locale?.time_format, s = a === "12" || a !== "24" && new Intl.DateTimeFormat(a === "system" ? void 0 : t, { hour: "numeric" }).resolvedOptions().hour12, o = new Intl.DateTimeFormat(t, {
    hour: s ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: s ? "h12" : "h23",
    timeZone: n
  }), r = new Intl.DateTimeFormat(t, { dateStyle: "full", timeZone: n }), c = o.format(i);
  return { time: t.split("-")[0].toLowerCase() === "fr" ? c.replace(/^0?(\d{1,2})\s*[:h]\s*(\d{2})/, "$1h$2") : c, date: r.format(i) };
}
const nl = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, al = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, sl = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, ol = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, on = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, li = /\b(?:phase|progress|progression|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, rn = /\b(?:cycle|programme?|program|laundry job)\b/, cn = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, rl = /\b(?:estimated end|expected end|estimated finish|estimated completion|finish time|finish at|finishes at|end time|end at|completion time|expected completion|fin estimee|fin prevue|heure de fin|fin de cycle|fin du cycle)\b/, ns = /\b(?:last|previous|derniere|dernier|debut|start)\b/, ln = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, cl = /\b(?:door|porte|contact)\b/, dn = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, ll = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, dl = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function Rt(i) {
  return typeof i == "string" ? i.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function di(i, e) {
  return e.some((t) => {
    const n = Rt(t);
    return nl.test(n) || !ol.test(n) && (i === "washer" ? al : sl).test(n);
  });
}
function zo(i, e) {
  const t = C(i?.entities, e), a = C(i?.states, e)?.attributes ?? {}, s = e.split(".", 1)[0], o = [e.slice(s.length + 1), t?.name, t?.translation_key, a.friendly_name];
  return { entry: t, attributes: a, domain: s, name: o };
}
function En(i, e) {
  const { entry: t, attributes: n, domain: a, name: s } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(a)) return !1;
  const o = s.map(Rt).join(" "), r = Object.keys(n).map(Rt), c = n.device_class ?? t?.device_class;
  if (i === "door")
    return a === "binary_sensor" && (c === "door" || c === "opening" || c === "window");
  const l = Array.isArray(n.options) && n.options.some((u) => ll.test(Rt(u)));
  return i === "estimated_end" ? a === "sensor" && rl.test(o) && !ns.test(o) && !dn.test(o) : i === "remaining" ? r.some((u) => cn.test(u)) ? !0 : dn.test(o) ? !1 : cn.test(o) || a === "timer" && rn.test(o) || (c === "duration" || c === "timestamp" || dl.test(String(n.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(o) && !ns.test(o) : i === "unload" ? r.some((u) => ln.test(u)) || ln.test(o) : dn.test(o) || cn.test(o) || ln.test(o) ? !1 : i === "phase" ? l || li.test(o) || r.some((u) => li.test(u)) || rn.test(o) && on.test(o) && a === "sensor" : l || on.test(o) || li.test(o) || rn.test(o) || r.some((u) => li.test(u) || on.test(u));
}
function Ft(i, e, t) {
  const n = [.../* @__PURE__ */ new Set([...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])].map((u) => ({ id: u, ...zo(i, u) })), a = new Set(n.filter(({ entry: u, name: d }) => u?.device_id && di(e, d)).map(({ entry: u }) => u.device_id)), s = Object.entries(i?.devices ?? {}).flatMap(([u, d]) => !d || d.entry_type === "service" ? [] : !a.has(u) && !di(e, [d.name_by_user, d.name, d.model, d.model_id]) ? [] : [u]), o = new Set(s), r = ({ entry: u, name: d }) => t ? u?.device_id === t : u?.device_id ? o.has(u.device_id) : di(e, d), c = n.filter(r), l = () => {
    const u = C(i?.devices, t)?.area_id;
    return n.filter((d) => {
      if (!En("door", d)) return !1;
      if (r(d)) return !0;
      const h = C(i?.devices, d.entry?.device_id), m = d.entry?.area_id || h?.area_id;
      return m ? m === u : [...d.name, h?.name_by_user, h?.name].some((f) => cl.test(Rt(f)) && di(e, [f]));
    }).map(({ id: d }) => d);
  };
  return {
    devices: s,
    entities: (u) => u === "door" ? l() : c.filter((d) => En(u, d) && (u !== "estimated_end" || ni(i, { entity: d.id }) === "timestamp")).map(({ id: d }) => d)
  };
}
function ul(i, e) {
  const t = new Set([e.status, e.phase, e.remaining].flatMap((s) => {
    const o = C(i?.entities, s?.entity)?.device_id;
    return o ? [o] : [];
  })), n = e.device ?? (t.size === 1 ? t.values().next().value : void 0);
  if (!n) return;
  const a = Object.entries(i?.entities ?? {}).flatMap(([s, o]) => o?.device_id === n && En("estimated_end", zo(i, s)) && ni(i, { entity: s }) === "timestamp" ? [{ entity: s }] : []);
  return a.length === 1 ? a[0] : void 0;
}
function Lt(i) {
  return i === "running" || i === "paused" || ot.some((e) => e === i);
}
function Ii(i, e) {
  const t = qe(e);
  return t ? i.states.get(t) : void 0;
}
function Xe(i, e) {
  const t = C(i, e?.entity);
  return Date.parse((e?.attribute ? t?.last_updated : t?.last_changed) ?? "");
}
class hl {
  scope;
  connection;
  activeSince;
  localEnd;
  previous;
  reset() {
    this.previous = void 0, this.activeSince = void 0, this.localEnd = void 0;
  }
  update(e, t, n, a, s, o, r) {
    const c = JSON.stringify([
      e.device,
      e.status,
      e.phase,
      e.unloadMode,
      e.unload,
      e.door,
      [...e.states]
    ]);
    if ((this.scope !== c || this.connection !== t?.connection || !t || t.connected === !1) && this.reset(), this.scope = c, this.connection = t?.connection, Lt(n)) {
      if (!Lt(this.previous)) {
        const l = e.status?.attribute ? NaN : Xe(t?.states, e.status);
        this.activeSince = Number.isFinite(l) && l <= s ? l : s;
      }
      this.localEnd = void 0;
    } else n === "ready" && this.localEnd !== void 0 ? this.reset() : a === "unavailable" || n === "unavailable" ? this.activeSince = void 0 : n === "unload" && this.previous !== "unload" && this.activeSince !== void 0 && (this.localEnd = o !== void 0 && o >= this.activeSince && o <= s ? o : s, this.activeSince = void 0);
    if (this.previous = n, n === "unload")
      return this.localEnd ??= r, this.localEnd;
  }
}
function Ao(i, e) {
  return qe(Oe(i, e))?.normalize("NFD").replace(/\p{M}/gu, "");
}
function pl(i, e, t) {
  const n = Ii(i, Oe(e, i.status)), a = Ii(i, Oe(e, i.phase)), s = Xe(e, i.status), o = [
    n === "finished" || n === "unload" ? i.status : void 0,
    a === "finished" && (n !== "running" || Xe(e, i.phase) >= s) ? i.phase : void 0
  ].flatMap((c) => c && !c.attribute ? [Xe(e, c)] : []);
  if (i.unloadMode === "signal" && i.unload && !i.unload.attribute && Ao(e, i.unload) === "termine") {
    const c = Xe(e, i.unload);
    if (Number.isFinite(c) && c <= t) return c;
  }
  const r = o.filter((c) => Number.isFinite(c) && c <= t);
  return r.length ? Math.min(...r) : void 0;
}
function Co(i, e) {
  if (i === void 0 || !Number.isFinite(i) || i > e) return { state: "unload" };
  const t = e - i;
  return { state: "unload", completedAt: i, elapsed: Math.floor(t / 6e4), refreshIn: 6e4 - t % 6e4 };
}
function ml(i, e) {
  const t = Ii(i, Oe(e, i.status));
  if (!t) return "unavailable";
  const n = Ii(i, Oe(e, i.phase)), a = t === "running" && n === "finished" && Xe(e, i.phase) >= Xe(e, i.status);
  if (t === "running" && !a)
    return ot.find((o) => o === n) ?? "running";
  const s = a || t === "ready" && n === "finished" ? "finished" : t;
  if (s !== "ready" && s !== "unload" && s !== "finished") return s;
  if (i.unloadMode === "signal" && i.unload) {
    const o = Ao(e, i.unload);
    return o === "on" || o === "termine" ? "unload" : o === "off" || o === "vide" ? "ready" : o === "en cours" ? s === "finished" ? "finished" : "running" : s === "finished" ? "finished" : "unavailable";
  }
  return s;
}
function gl(i, e, t = Date.now(), n) {
  const a = e?.connected === !1 ? "unavailable" : ml(i, e?.states);
  if (a === "unload" || a === "finished" && i.unloadMode === "door") {
    const u = pl(i, e?.states, t);
    if (a === "unload") return Co(u, t);
    if (u !== void 0) return { state: a, completedAt: u };
  }
  if (a !== "running" && !ot.some((u) => u === a)) return { state: a };
  const s = i.remaining ? tl(e, i.remaining, t, n) : {}, o = i.estimatedEnd ?? (s.isTimestamp ? void 0 : ul(e, i)), r = el(e, o, t) ?? s.end, c = s.isTimestamp && s.minutes === 0 ? void 0 : s.minutes, l = Math.min(s.refreshIn ?? 1 / 0, r === void 0 ? 1 / 0 : r - t);
  return {
    state: a,
    ...c !== void 0 ? { minutes: c } : {},
    ...r !== void 0 ? { end: r } : {},
    ...Number.isFinite(l) ? { refreshIn: l } : {}
  };
}
function as(i) {
  return i < 60 ? `${i} min` : `${Math.floor(i / 60)}h${String(i % 60).padStart(2, "0")}`;
}
const fl = F`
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
  .info {
    grid-area: info;
    align-self: center;
    width: min(100%, 160px);
    min-width: 0;
    text-align: center;
  }
  /* The lateral panel is as tall as the filled rows. In stacked mode
     the phase and the timing rows have separate painted boxes. */
  ${Gi(F`:is(.band:not([data-lateral]) :is(.reading, .timing > *),
    .band[data-lateral] .timing:not(:has(.duration-slot)) .end-slot)`)}
  .reading {
    margin: 0;
    padding: 2px 6px;
    border-radius: 9px;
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
  .band section:is([data-state="unload"], [data-inspect]) { touch-action: manipulation; }
  .band section[data-inspect] { position: relative; cursor: pointer; }
  .machine-info {
    position: absolute;
    inset: 2px;
    pointer-events: none;
    padding: 0;
    border: 0;
    border-radius: 2px;
    background: none;
    color: inherit;
  }
  .machine-info:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; }
  .phase[role="button"] { cursor: pointer; }
  .band :is([data-state="unavailable"], [data-state="paused"]) .phase { color: var(--noctis-muted); }

  .band[data-lateral] section {
    --phase-height: 22px;
    --time-height: 22px;
    --remaining-height: 28px;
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
  ${Vs(F`.band[data-lateral] .details`)}
  .band[data-lateral] .details {
    grid-area: details;
    display: grid;
    grid-template-rows: var(--phase-height) calc(2 * var(--time-height));
    align-self: center;
    width: min(100%, 112px);
    min-width: 0;
  }
  /* The painted panel follows the last filled row. The three layout rows stay reserved. */
  .band[data-lateral] .details::before, .band[data-lateral] .details::after {
    inset: 0 0 auto;
    height: var(--filled-height, var(--phase-height));
    border-radius: 9px;
  }
  .band[data-lateral] .details:has(.elapsed) {
    --filled-height: calc(var(--phase-height) + var(--time-height));
  }
  .band[data-lateral] .details:has(.duration-slot) {
    --filled-height: calc(var(--phase-height) + var(--remaining-height));
  }
  .band[data-lateral] .details:has(.end-slot):has(.duration-slot) { --filled-height: 100%; }
  .band[data-lateral][data-pictures] .washer .details { justify-self: end; }
  .band[data-lateral][data-pictures] .dryer .details { justify-self: start; }
  .band[data-lateral] .info {
    grid-area: auto;
    align-self: stretch;
    display: grid;
    align-items: center;
    width: 100%;
  }
  .band[data-lateral] .machine-name { font-size: 17px; }
  .band[data-lateral] .reading { padding: 0 2px; font-size: 17px; line-height: 17px; background: none; }
  .band[data-lateral] .timing {
    grid-area: auto;
    grid-template-rows: var(--remaining-height) calc(2 * var(--time-height) - var(--remaining-height));
    width: 100%;
  }
  .band[data-lateral] .timing:has(.elapsed) { grid-template-rows: repeat(2, var(--time-height)); }
  .band[data-lateral] .timing .duration-slot {
    grid-row: 1;
    background: none;
    line-height: var(--remaining-height);
  }
  .band[data-lateral] .timing .remaining { font-size: 22px; letter-spacing: -.025em; }
  .band[data-lateral] .timing .end-slot {
    grid-row: 2;
    line-height: calc(2 * var(--time-height) - var(--remaining-height));
  }
  .band[data-lateral] .estimated-end .time-value { color: inherit; font-weight: inherit; }
  .band[data-lateral] .timing > .elapsed,
  .band[data-lateral] .timing:has(.duration-slot) .end-slot { background: none; }
  @container (width <= 470px) {
    .band section { --time-height: 18px; padding: 5px; }
    .band[data-lateral] section { --phase-height: 32px; --time-height: 18px; --remaining-height: 23px; }
    .picture-slot { --picture-limit: 77px; }
    .band[data-lateral] .picture-slot { --picture-limit: 62px; }
    .band[data-lateral] .washer .picture-slot { margin-inline-end: 10px; }
    .band[data-lateral] .dryer .picture-slot { margin-inline-start: 10px; }
    .machine-name { font-size: 15px; line-height: 17.5px; }
    .band[data-lateral] .machine-name { font-size: 16px; }
    .band[data-lateral][data-pictures] .machine-name { padding-inline: 2px; font-size: 15px; line-height: 16.25px; }
    .reading { font-size: 15px; }
    .band[data-lateral] .reading { font-size: 15px; line-height: 18px; }
    .band[data-lateral] .details[data-long-phase] .reading { font-size: 13.5px; line-height: 16px; }
    .band[data-lateral] [data-state="ready"] .reading {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      white-space: normal;
    }
    .timing { font-size: 12px; }
    .remaining { font-size: 15px; }
    .band[data-lateral] .timing .remaining { font-size: 19px; }
    .band[data-lateral] .timing .end-slot { font-size: 11px; }
  }

  /* Use the phase as the base. Keep the three reserved timing rows in compact layouts. */
  ha-card[data-text-size] .band {
    --phase-size: min(var(--noctis-text-size), 19px);
    --title-size: min(calc(var(--noctis-text-size) * 1.1), 21px);
    --duration-size: min(calc(var(--noctis-text-size) * 1.22), 18px);
  }
  ha-card[data-text-size] .band[data-lateral] {
    --duration-size: min(calc(var(--noctis-text-size) * 1.3), 23px);
  }
  ha-card[data-text-size] .band section .machine-name { font-size: var(--title-size); line-height: 1.12; }
  ha-card[data-text-size] .band section .details .reading { font-size: var(--phase-size); line-height: 1.08; }
  ha-card[data-text-size] .band .timing { font-size: min(calc(var(--phase-size) * .8), 14px); }
  ha-card[data-text-size] .band .timing .remaining { font-size: var(--duration-size); }
  ha-card[data-text-size] .band[data-lateral] .timing .end-slot { font-size: min(.95em, 13px); }
  @container (width <= 470px) {
    ha-card[data-text-size] .band[data-lateral][data-pictures] {
      --phase-size: min(var(--noctis-text-size), 18px, 5cqw);
      --duration-size: min(calc(var(--noctis-text-size) * 1.3), 19px);
      --title-size: min(calc(var(--noctis-text-size) * 1.1), 17px);
    }
    ha-card[data-text-size] .band[data-lateral][data-pictures] .details[data-long-phase] {
      --phase-size: min(var(--noctis-text-size), 14.5px);
    }
  }

  /* Half-width Sections slots leave less than 75 px per machine on a phone. */
  @container (width < 300px) {
    .band section { padding:3px 2px; gap:1px; --time-height:16px; --below-height:32px; }
    .band .machine-name, ha-card[data-text-size] .band section .machine-name {
      padding-inline:1px; line-height:1.05; font-size:min(var(--title-size,15px),max(11px,5.5cqw));
    }
    .band .details .reading, ha-card[data-text-size] .band section .details .reading {
      padding:1px; font-size:min(var(--phase-size,15px),max(11px,5.6cqw)); line-height:1.05;
    }
    .band .details[data-long-phase] .reading { text-wrap:balance }
    .band .timing, ha-card[data-text-size] .band .timing { font-size:clamp(10px,4.7cqw,12px); }
    .band .timing .remaining, ha-card[data-text-size] .band .timing .remaining {
      font-size:min(var(--duration-size,15px),max(11px,5.9cqw));
    }
    .band .timing:not([data-visible]) { display:none }
    .band:not([data-lateral]) section:not(:has(.timing[data-visible])) { --below-height:0px; }
  }

  /* Fit the stacked layout below a card title in a two-row Sections slot. */
  @container (height <= 128px) {
    .noctis-title + .band[data-pictures]:not([data-lateral]) {
      --compact-time-line: 13px;
      --compact-time-rows: 0px;
      grid-auto-rows: minmax(min-content, 1fr);
      overflow: auto;
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]):has(.timing[data-visible]) {
      --compact-time-rows: var(--compact-time-line);
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]):has(.timing .end-slot + .duration-slot) {
      --compact-time-rows: calc(2 * var(--compact-time-line));
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) section {
      grid-template: "name" max-content "picture" minmax(30px, 1fr) "info" max-content
        "timing" var(--compact-time-rows) / minmax(0, 1fr);
      min-block-size: min-content;
      row-gap: 1px;
      padding-block: 1px;
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .machine-name {
      padding-block: 0;
      font-size: min(var(--title-size, 14px), 14px, max(11px, 5cqw));
      line-height: 1.05;
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .reading {
      padding: 1px 3px;
      font-size: min(var(--phase-size, 14px), 14px, max(11px, 5cqw));
      line-height: 1.05;
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .timing {
      grid-template-rows: var(--compact-time-line);
      grid-auto-rows: var(--compact-time-line);
      font-size: min(calc(var(--noctis-text-size, 15px) * .8), 12px, max(10px, 4.6cqw));
      line-height: var(--compact-time-line);
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .timing:not([data-visible]) { display: none; }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .timing:not(:has(.end-slot)) .duration-slot { grid-row: 1; }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .timing .remaining {
      font-size: min(var(--duration-size, 13px), 13px, max(11px, 5cqw));
    }
  }

  @container (height <= 128px) and (width >= 420px) {
    .noctis-title + .band[data-pictures]:not([data-lateral]):has(.timing[data-visible]) {
      --compact-time-rows: var(--compact-time-line);
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .timing:has(.end-slot):has(.duration-slot) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 1px;
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .timing:has(.end-slot) .duration-slot {
      grid-area: 1 / 2;
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .timing:has(.end-slot):has(.duration-slot) > * {
      border-radius: 6px;
    }
  }

  .band[data-static] .window .drum { animation: none; }
  @media (prefers-reduced-motion: reduce) {
    .band .window .drum { animation: none; }
  }
`, bl = 2880 * 60, mt = 1e-6;
function vl(i) {
  return ["status", "phase", i.unloadMode === "signal" ? "unload" : "door"].flatMap((t) => {
    const n = i[t];
    return n ? [{ signal: t, source: n }] : [];
  });
}
function yl(i) {
  if (typeof i != "string") return;
  const e = Date.parse(i);
  if (!Number.isFinite(e)) return;
  const t = i.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1];
  return t ? Math.floor(e / 1e3) + +`0.${t}` : e / 1e3;
}
function xl(i, e, t, n, a) {
  if (!Array.isArray(i) || i.length === 0 || i.length > 2e4) return;
  const s = [];
  for (const o of i) {
    if (!T(o) || typeof o.s != "string" || typeof o.lu != "number" || !Number.isFinite(o.lu) || o.lu < n - mt || o.lu > a + mt) return;
    const r = T(o.a) ? o.a : void 0;
    if (t.attribute && !r && qe(o.s)) return;
    const c = !t.attribute && typeof o.lc == "number" ? o.lc : o.lu;
    if (!Number.isFinite(c) || c > o.lu + mt) return;
    const l = qe(t.attribute && qe(o.s) ? C(r, t.attribute) : o.s);
    s.push({
      signal: e,
      state: l,
      at: Math.max(c, n),
      recorded: !0,
      boundary: c <= n + mt,
      updatedAt: o.lu
    });
  }
  return s;
}
function wl(i, e, t, n) {
  const a = T(i) ? i : void 0, s = e.map(({ signal: o, source: r }) => xl(C(a, r.entity), o, r, t, n));
  return {
    events: s.flatMap((o) => o ?? []),
    complete: s.every((o, r) => !!o || e[r].signal === "phase")
  };
}
function On(i) {
  return i === "running" || ot.some((e) => e === i);
}
function ui(i) {
  return On(i) || i === "paused";
}
function $l(i) {
  const e = (a) => (a.boundary ? 0 : 2) + Number(a.recorded), t = (a, s) => JSON.stringify([a.signal, a.state, s]), n = new Set(i.filter((a) => a.recorded && !a.boundary).map((a) => t(a, Math.floor(a.at * 1e3))));
  return i.filter((a) => {
    const s = a.at * 1e3, o = Math.round(s);
    return a.recorded || a.at !== o / 1e3 || !n.has(t(a, o));
  }).sort((a, s) => a.at - s.at || e(s) - e(a));
}
function _l(i, e, t) {
  const n = $l(e), a = {}, s = (d) => d?.state ? i.states.get(d.state) : void 0;
  let o, r, c = -1 / 0, l = !1, u = 0;
  for (; u < n.length; ) {
    const d = n[u].at, h = { ...a }, m = {};
    for (; u < n.length && n[u].at === d; u++) {
      const A = n[u], S = m[A.signal];
      S ? S.recorded === A.recorded && S.boundary === A.boundary && S.state !== A.state && (m[A.signal] = { ...S, state: void 0 }) : m[A.signal] = A;
    }
    Object.assign(a, m);
    const f = s(a.status), b = s(a.phase), y = s(h.status) !== f, w = s(h.phase) !== b;
    (y && ui(f) && !ui(s(h.status)) || o && On(f) && w && On(b)) && (o = void 0), (m.status && !m.status.state || m.phase && h.phase?.state && !m.phase.state) && (c = d, l = !1), l ||= [m.status, m.phase].some((A) => A?.recorded && ui(s(A)));
    const x = (A) => A?.state?.normalize("NFD").replace(/\p{M}/gu, "") === "termine", _ = m.status && y && (f === "finished" || f === "unload") ? m.status : m.phase && w && b === "finished" ? m.phase : f && !ui(f) && x(m.unload) && !x(h.unload) ? m.unload : void 0, k = !!(_?.recorded && !_.boundary && f && l);
    _ && (!o || !o.recorded && k) && (o = { at: d, recorded: k, opened: !1 }, k && (l = !1));
    const v = m.door, $ = r && (r.updatedAt ?? r.at), z = v?.recorded && r?.state === "off" && $ !== void 0 && $ >= c && $ <= d;
    o && t && o.recorded && f && v && !v.boundary && d > o.at && v.state === "on" && h.door?.state === "off" && z && (o.opened = !0), v?.recorded && (r = v);
  }
  return o;
}
const un = [0, 5e3, 3e4];
class kl {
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
  lookupStartedAt;
  signalNeedsHistory = !1;
  get completedAt() {
    return this.end?.recorded && this.recordedCycleMatches ? this.end.at * 1e3 : void 0;
  }
  get currentCycleMatches() {
    return this.history?.complete === !0 && this.recordedCycleMatches;
  }
  suspend() {
    this.invalidate(), this.hass = void 0, this.history = void 0, this.end = void 0, this.recordedCycleMatches = !1, this.signature = void 0, this.live = [], this.last.clear(), this.untimedEnd = !1, this.pendingSince = void 0, this.openedAt = void 0;
  }
  update(e, t, n, a, s = !1) {
    if (e !== this.config) {
      this.config = e;
      const m = e.unloadMode === "door" ? e.door : e.unloadMode === "signal" ? e.unload : void 0, f = m && e.status ? JSON.stringify([e.unloadMode, e.device, e.status, e.phase, m, [...e.states]]) : void 0;
      f !== this.key && (this.suspend(), this.key = f, this.sources = f ? vl(e) : []);
    }
    const o = e.unloadMode === "door";
    if (!this.key) return o ? n === "ready" ? "unavailable" : n === "finished" ? "unload" : n : n;
    if (!t || t.connected === !1)
      return this.hass && this.suspend(), n;
    t.connection !== this.session && (this.suspend(), this.session = t.connection), this.hass = t;
    const r = Lt(n);
    r && !Lt(this.state) && this.invalidate(), this.state = n, this.signalNeedsHistory = s, this.changed = a;
    const c = Date.now() / 1e3;
    r && (this.pendingSince = void 0, this.openedAt = void 0);
    let l;
    const u = this.sources.map(({ signal: m, source: f }) => {
      const b = C(t.states, f.entity), y = yl(f.attribute ? b?.last_updated : b?.last_changed);
      return {
        signal: m,
        state: qe(Oe(t.states, f)),
        stamp: y !== void 0 && y <= c + 5 ? y : void 0
      };
    }), d = JSON.stringify(u);
    if (d !== this.signature) {
      this.signature = d;
      for (const [f, { signal: b, state: y, stamp: w }] of u.entries()) {
        const x = this.last.get(b), _ = w ?? c;
        if (x && x.state === y && (x.at === _ || w === void 0 || this.sources[f].source.attribute)) continue;
        b === "door" && y === "on" && w !== void 0 && x && x.state !== "on" && (!x.stamped || x.at < w) && (l = w);
        const k = { signal: b, state: y, at: _, recorded: !1, boundary: !1, stamped: w !== void 0 };
        this.live.push(k), this.last.set(b, k);
      }
      this.live = this.live.slice(-256);
      const m = u.some(({ signal: f, state: b, stamp: y }) => f !== "door" && y !== void 0 && !!b && ["finished", "unload"].includes(e.states.get(b) ?? ""));
      n === "unload" || n === "finished" ? this.untimedEnd ||= !m : n !== "ready" && n !== "unavailable" && (this.untimedEnd = !1), this.replay();
    }
    if (!o)
      return (n !== "unload" || !s) && this.clearTimer(), this.schedule(), n;
    if (r) return n;
    const h = u.reduce((m, { signal: f, state: b, stamp: y }) => f !== "door" && y !== void 0 && b && ["finished", "unload"].includes(e.states.get(b) ?? "") ? Math.max(m, y) : m, this.end?.at ?? -1 / 0);
    return this.openedAt !== void 0 && h > this.openedAt && (this.openedAt = void 0, this.pendingSince = void 0), l !== void 0 && this.pendingSince !== void 0 && l > Math.max(this.pendingSince, h) && (this.openedAt = l), (this.openedAt !== void 0 || this.end?.opened || n === "unavailable") && this.clearTimer(), this.schedule(), this.openedAt !== void 0 ? "ready" : this.end?.opened && n !== "unavailable" ? (this.pendingSince = void 0, "ready") : this.end || this.untimedEnd || n === "finished" || n === "unload" ? (this.pendingSince ??= c, "unload") : (this.pendingSince = void 0, n === "ready" && !this.currentCycleMatches ? "unavailable" : n);
  }
  replay() {
    this.config && (this.end = _l(this.config, [...this.history?.events ?? [], ...this.live], this.history?.complete ?? !1), this.recordedCycleMatches = this.matchesCurrentCycle(), this.end?.opened && !this.recordedCycleMatches && (this.end.opened = !1));
  }
  matchesCurrentCycle() {
    const e = /* @__PURE__ */ new Map();
    for (const t of this.history?.events ?? []) {
      const n = e.get(t.signal);
      (!n || (n.updatedAt ?? n.at) <= (t.updatedAt ?? t.at)) && e.set(t.signal, t);
    }
    return this.sources.every(({ signal: t }) => {
      if (t === "door") return !0;
      const n = this.last.get(t), a = e.get(t);
      return t === "phase" && (!n?.state || !a) ? !0 : !!n && !!a && a.state === n.state && (a.updatedAt ?? a.at) + mt >= n.at;
    });
  }
  contactMatches() {
    const e = this.last.get("door"), t = this.history?.events.filter((n) => n.signal === "door").at(-1);
    return !!e && !!t && t.state === e.state && (t.updatedAt ?? t.at) + mt >= e.at;
  }
  invalidate() {
    this.generation++, this.attempts = 0, this.lookupStartedAt = void 0, this.clearTimer();
  }
  stopLookup() {
    this.attempts = un.length, this.clearTimer();
  }
  clearTimer() {
    window.clearTimeout(this.timer), this.timer = void 0;
  }
  schedule() {
    if (this.busy || this.timer !== void 0 || !this.hass?.callWS || this.attempts >= un.length || this.state === "unavailable" || Lt(this.state)) return;
    if (this.config?.unloadMode === "door") {
      if (this.end?.opened || this.openedAt !== void 0 || !this.end && !this.untimedEnd && this.state !== "ready" && this.state !== "finished" && this.state !== "unload" || this.currentCycleMatches && (this.completedAt !== void 0 && this.contactMatches() || !this.end && !this.untimedEnd && this.state === "ready")) return;
    } else if (this.state !== "unload" || !this.signalNeedsHistory || this.completedAt !== void 0) return;
    this.lookupStartedAt ??= performance.now();
    const e = Math.max(0, this.lookupStartedAt + un[this.attempts] - performance.now());
    this.timer = window.setTimeout(() => {
      this.timer = void 0, this.load();
    }, e);
  }
  async load() {
    const e = this.hass;
    if (!e?.callWS) return;
    this.busy = !0, this.attempts++;
    const t = this.generation, n = this.sources, a = Date.now(), s = a - bl * 1e3;
    let o;
    try {
      const r = await Promise.race([
        e.callWS({
          type: "history/history_during_period",
          entity_ids: [...new Set(n.map(({ source: c }) => c.entity))],
          start_time: new Date(s).toISOString(),
          end_time: new Date(a).toISOString(),
          include_start_time_state: !0,
          significant_changes_only: !1,
          minimal_response: !1,
          no_attributes: n.every(({ source: c }) => !c.attribute)
        }),
        new Promise((c, l) => {
          o = window.setTimeout(() => l(new Error("Recorder timeout")), 8e3);
        })
      ]);
      if (t === this.generation) {
        const c = wl(r, n, s / 1e3, a / 1e3);
        (c.complete || !this.history?.complete) && (this.history = c), this.replay();
      }
    } catch {
    } finally {
      window.clearTimeout(o), this.busy = !1, t === this.generation && this.changed?.(), this.schedule();
    }
  }
}
const Jt = ["status", "phase", "remaining", "unload"];
function So(i) {
  return i.unload_mode === "signal" || i.unload_mode === void 0 && (i.unload !== void 0 || i.door === void 0);
}
function ss(i, e) {
  const t = C(i?.states, e)?.attributes.options;
  return Array.isArray(t) ? t : [];
}
function hn(i) {
  return ot.some((e) => i.includes(e));
}
function Nn(i, e, t) {
  const n = {}, a = [];
  if (!t || !C(i?.devices, t)) return { preset: n, ambiguous: a };
  const s = Ft(i, e, t), o = (b) => ss(i, b).map(Kc), r = s.entities("status").filter((b) => {
    const y = o(b);
    return y.includes("ready") && y.includes("running") && !hn(y);
  }), c = s.entities("status").filter((b) => {
    const y = o(b);
    return y.includes("ready") && hn(y);
  }), l = r.length ? r : c, u = s.entities("phase").filter((b) => !l.includes(b) && hn(o(b))), d = s.entities("remaining").flatMap((b) => {
    const y = ni(i, { entity: b });
    return y ? [{ id: b, format: y }] : [];
  }), h = d.filter(({ format: b }) => b !== "timestamp"), m = (h.length ? h : d).map(({ id: b }) => b), f = Object.entries(i?.entities ?? {}).flatMap(([b, y]) => {
    if (y?.device_id !== t) return [];
    const w = ss(i, b).map(qe);
    return ["en cours", "terminé", "vidé"].every((x) => w.includes(x)) ? [b] : [];
  });
  for (const [b, y] of Object.entries({ status: l, phase: u, remaining: m, unload: f }))
    y.length > 1 && a.push(b), y.length === 1 && (n[b] = b === "remaining" ? { entity: y[0], format: "auto" } : y[0]);
  return { preset: n, ambiguous: a };
}
function Mo(i, e, t) {
  const n = { ...i };
  e ? n.device = e : delete n.device;
  const a = new Set(Jt.filter((s) => Array.isArray(i.detected_sources) && i.detected_sources.includes(s)));
  if (e !== i.device) {
    for (const s of a) delete n[s];
    a.clear();
  }
  for (const s of Jt)
    n[s] !== void 0 || t[s] === void 0 || s === "unload" && !So(i) || (n[s] = t[s], a.add(s));
  return a.size ? n.detected_sources = [...a] : delete n.detected_sources, n;
}
function os(i, e, t) {
  if (typeof t.device == "string" && t.device.trim()) return t.device.trim();
  const n = new Set(Jt.flatMap((s) => {
    const o = t[s], r = typeof o == "string" ? o : T(o) && typeof o.entity == "string" ? o.entity : void 0, c = C(i?.entities, r)?.device_id;
    return c ? [c] : [];
  }));
  if (n.size > 1) return;
  const a = Ft(i, e).devices.filter((s) => !n.size || n.has(s));
  return a.length === 1 ? a[0] : void 0;
}
function To(i, e) {
  const t = T(e.washer) ? e.washer : {}, n = T(e.dryer) ? e.dryer : {}, a = os(i, "washer", t), s = os(i, "dryer", n);
  return !a || a !== s ? { washer: a, dryer: s } : { washer: t.device ? a : void 0, dryer: n.device ? s : void 0 };
}
function Dn(i, e) {
  if (e.automatic_sources !== !0 || !i) return e;
  const t = { ...e }, n = To(i, e);
  for (const a of ["washer", "dryer"]) {
    const s = t[a];
    if (s !== void 0 && !T(s)) continue;
    const o = s ?? {}, r = n[a];
    r && (t[a] = Mo(o, r, Nn(i, a, r).preset));
  }
  return t;
}
function zl(i, e, t) {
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
function Al(i, e, t) {
  if (e.unloadMode === "door" && t !== void 0) return `recorder:${t}`;
  const n = [e.status, e.phase, e.unloadMode === "signal" ? e.unload : void 0].map((a) => {
    const s = C(i.states, a?.entity);
    if (!s || s.state === "unknown" || s.state === "unavailable") return;
    const o = a?.attribute ? s.last_updated : s.last_changed;
    return o && Number.isFinite(Date.parse(o)) ? o : void 0;
  });
  return n.some(Boolean) ? JSON.stringify(n) : t === void 0 ? void 0 : String(t);
}
class Cl {
  key;
  cycle;
  confirmed = !1;
  confirmedAt;
  wasActive = !1;
  update(e, t, n, a, s) {
    const o = zl(e, t, n), r = a === "unload" ? Al(e, n, s) : void 0, c = a === "running" || a === "paused" || ot.some((u) => u === a), l = this.key === o && r !== void 0 && r !== this.cycle && !this.cycle?.startsWith("recorder:") && r.startsWith("recorder:") && s !== void 0 && this.confirmedAt !== void 0 && s <= this.confirmedAt;
    if ((this.key !== o || this.cycle !== r && !l || a !== "unload") && (this.confirmed = !1, this.confirmedAt = void 0), c && (!this.wasActive || this.key !== o))
      try {
        window.localStorage.removeItem(o);
      } catch {
      }
    if (this.key = o, this.cycle = r, this.wasActive = c, this.confirmed && l && this.confirm(), a !== "unload") return !1;
    if (this.confirmed) return !0;
    try {
      return r !== void 0 && window.localStorage.getItem(o) === r;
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
const Sl = {
  ...Ni,
  unavailable: "Indisponible"
}, rs = 400;
function cs(i) {
  const { device: e, status: t, phase: n, remaining: a, estimatedEnd: s, door: o, unload: r, unloadMode: c } = i;
  return JSON.stringify([e, t, n, a, s, o, r, c]);
}
const dt = (i) => new URL(i, import.meta.url).href, ke = [
  { side: "washer", image: dt("cozy-laundry-wash.jpg"), plates: {
    dark: dt("cozy-laundry-washer-dark.webp"),
    light: dt("cozy-laundry-washer-light.webp")
  } },
  { side: "dryer", image: dt("cozy-laundry-dry.jpg"), plates: {
    dark: dt("cozy-laundry-dryer-dark.webp"),
    light: dt("cozy-laundry-dryer-light.webp")
  } }
];
class Ml extends X {
  static styles = [Ve, At, fl];
  static properties = { preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(Sn);
  }
  static getStubConfig() {
    return { type: `custom:${_t}`, automatic_sources: !0 };
  }
  displayConfig = xt({});
  // card-mod reads element.config first. Keep the Lovelace input intact here.
  config = {};
  homeAssistant;
  observations = ke.map(() => ({}));
  doors = ke.map(() => new kl());
  completions = ke.map(() => new hl());
  confirmations = ke.map(() => new Cl());
  machinePresses = /* @__PURE__ */ new Map();
  readings = ke.map(() => ({ state: "unavailable" }));
  refreshTimer;
  isWide = !1;
  isNarrow = !1;
  widthObserver = new ResizeObserver(([e]) => {
    const t = e.contentRect.width > 470, n = e.contentRect.width < 300;
    (t !== this.isWide || n !== this.isNarrow) && (this.isWide = t, this.isNarrow = n, this.requestUpdate());
  });
  set hass(e) {
    const t = this.homeAssistant, n = ke.map((a, s) => this.machineEntity(s));
    if (this.homeAssistant = e, this.config.automatic_sources === !0) {
      const a = xt(Dn(e, this.config));
      ke.some(({ side: s }) => cs(a[s]) !== cs(this.displayConfig[s])) && this.clearMachinePresses(), this.displayConfig = a;
    }
    this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.updateReadings(), (t?.locale?.language !== e?.locale?.language || t?.locale?.time_format !== e?.locale?.time_format || t?.locale?.time_zone !== e?.locale?.time_zone || t?.config?.time_zone !== e?.config?.time_zone || n.some((a, s) => a !== this.machineEntity(s))) && this.requestUpdate();
  }
  setConfig(e) {
    this.config = T(e) ? e : {}, this.displayConfig = xt(T(e) ? Dn(this.homeAssistant, e) : e), this.clearMachinePresses(), this.updateReadings(), this.requestUpdate();
  }
  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: this.displayConfig.infoPosition === "beside" ? 2 : 3, min_rows: 2 };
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
    this.clearRefresh(), this.clearMachinePresses();
    for (const e of this.doors) e.suspend();
    for (const e of this.completions) e.reset();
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
    !this.isConnected || this.inEditor() || !this.homeAssistant || this.readings[e].state !== "unload" || (t.preventDefault(), t.stopPropagation(), this.confirmations[e].confirm(), this.cancelMachinePress(e), this.updateReadings());
  }
  machineEntity(e) {
    const t = this.displayConfig[ke[e].side];
    return [t.status, t.phase, t.remaining, t.estimatedEnd].find((a) => C(this.homeAssistant?.states, a?.entity))?.entity;
  }
  cancelMachinePress(e) {
    window.clearTimeout(this.machinePresses.get(e)?.timer), this.machinePresses.delete(e);
  }
  clearMachinePresses() {
    for (const e of this.machinePresses.keys()) this.cancelMachinePress(e);
  }
  pressMachine(e, t) {
    if (t.button !== 0 || !this.isConnected || this.inEditor() || !this.homeAssistant) return;
    const n = this.machineEntity(e), a = this.readings[e].state === "unload";
    if (t.detail === 0) {
      this.cancelMachinePress(e), n && Ue(this, n);
      return;
    }
    if (!n && !a) return;
    const s = this.machinePresses.get(e), { clientX: o, clientY: r, timeStamp: c } = t;
    if (this.cancelMachinePress(e), s && c - s.time < rs && Math.hypot(s.x - o, s.y - r) < 24) {
      s.unload && this.confirmUnload(e, t);
      return;
    }
    if (t.detail > 1) return;
    const l = window.setTimeout(() => {
      this.machinePresses.delete(e), n && this.isConnected && !this.inEditor() && n === this.machineEntity(e) && Ue(this, n);
    }, rs);
    this.machinePresses.set(e, { time: c, x: o, y: r, unload: a, timer: l });
  }
  updateReadings() {
    const e = Date.now(), t = ke.map(({ side: s }, o) => {
      const r = this.displayConfig[s], c = gl(r, this.homeAssistant, e, this.observations[o]), l = this.doors[o], u = this.completions[o], d = r.unloadMode === "door", h = d ? void 0 : u.update(
        r,
        this.homeAssistant,
        c.state,
        c.state,
        e,
        c.completedAt,
        c.completedAt
      ), m = this.isConnected ? l.update(r, this.homeAssistant, c.state, () => this.updateReadings(), h === void 0) : c.state, f = d ? l.completedAt : c.completedAt;
      if (this.homeAssistant && !this.inEditor() && this.confirmations[o].update(this.homeAssistant, s, r, m, f))
        return l.stopLookup(), { state: "ready" };
      const b = d ? u.update(
        r,
        this.homeAssistant,
        m,
        c.state,
        e,
        f ?? c.completedAt,
        f
      ) : h ?? (l.completedAt === void 0 ? void 0 : u.update(
        r,
        this.homeAssistant,
        m,
        c.state,
        e,
        void 0,
        l.completedAt
      ));
      return m === "unload" ? Co(b, e) : m === c.state ? c : { state: m };
    });
    t.some(({ state: s, minutes: o, end: r, completedAt: c, elapsed: l }, u) => {
      const d = this.readings[u];
      return s !== d.state || o !== d.minutes || r !== d.end || c !== d.completedAt || l !== d.elapsed;
    }) && (this.readings = t, this.requestUpdate()), this.clearRefresh();
    const a = Math.min(...t.map((s) => s.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(a) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), Math.min(a, 2147483647)));
  }
  render() {
    const e = this.displayConfig.infoPosition === "beside" ? !this.isNarrow : this.displayConfig.infoPosition === "auto" && this.isWide, t = J(this.displayConfig.name);
    return nt(t ?? "Buanderie", p`
      ${Gt(t)}
      <div class="band" data-position=${this.displayConfig.infoPosition} data-finish=${this.displayConfig.finish}
        ?data-lateral=${e} ?data-pictures=${this.displayConfig.showAppliances} ?data-static=${!this.displayConfig.animate}>
        ${ke.map(({ side: n, image: a, plates: s }, o) => {
      const { state: r, minutes: c, end: l, elapsed: u } = this.readings[o], d = r === "ready" ? this.displayConfig.readyLabel : Sl[r], h = l === void 0 ? void 0 : il(l, this.homeAssistant), m = l === void 0 || !h ? g : p`
            <time class="end-slot estimated-end" datetime=${new Date(l).toISOString()}
              title=${`Fin prévue le ${h.date} à ${h.time}`}>${e ? "(à " : "à "}<span class="time-value">${h.time}</span>${e ? ")" : g}</time>
          `, f = c === void 0 ? g : p`
            <span class="duration-slot">${e || this.isNarrow ? g : "dans "}<span class="remaining">${as(c)}</span></span>
          `, b = Mn[n], y = r === "unload" && !this.inEditor(), w = !this.inEditor() && !!this.machineEntity(o);
      return p`
            <section class=${n} data-state=${r} ?data-inspect=${w} aria-labelledby=${`${n}-name`}
              @click=${(x) => this.pressMachine(o, x)}>
              <h3 class="machine-name" id=${`${n}-name`}>${b}</h3>
              ${w ? p`
                <button class="machine-info" type="button" aria-label=${`Fiche Home Assistant · ${b}`}></button>
              ` : g}
              ${this.displayConfig.showAppliances ? p`
                <div class="picture-slot" aria-hidden="true">
                  <div class="picture">
                    <img class="plate" src=${s[this.displayConfig.finish]} alt="">
                    <div class="window ${n}" data-state=${r}>
                      <img class="drum" src=${a} alt="">
                    </div>
                  </div>
                </div>
              ` : g}
              <div class="details" ?data-long-phase=${d.length >= 10}>
                <div class="info">
                  <p class="reading" title=${r === "ready" ? this.displayConfig.readyLabel : g}>
                    <span class="phase" aria-live="polite" role=${y ? "button" : g}
                      tabindex=${y ? "0" : g}
                      aria-label=${y ? `${b} à vider. Confirmer le vidage` : g}
                      @keydown=${(x) => {
        !x.repeat && (x.key === "Enter" || x.key === " ") && this.confirmUnload(o, x);
      }}>${d}</span>
                  </p>
                </div>
                <p class="timing" ?data-visible=${h !== void 0 || c !== void 0 || u !== void 0}>
                  ${e ? [f, m] : [m, f]}
                  ${u === void 0 ? g : p`
                    <span class="elapsed">depuis <span class="time-value">${as(u)}</span></span>
                  `}
                </p>
              </div>
            </section>
          `;
    })}
      </div>
    `, this.displayConfig.backgroundOpacity, this.displayConfig.backgroundBlur, this.displayConfig.textSize);
  }
}
const ls = { washer: "Lave-linge", dryer: "Sèche-linge" }, pn = {
  status: "État du cycle",
  phase: "Phase du cycle",
  remaining: "Temps restant",
  estimated_end: "Fin estimée (facultative)",
  unload: "Signal de vidage",
  door: "Capteur de porte"
}, Tl = ["phase", "remaining", "estimated_end"], hi = (i) => ({
  select: { options: Object.entries(i).map(([e, t]) => ({ value: e, label: t })), mode: "dropdown" }
});
function je(i) {
  return typeof i == "string" ? i : T(i) && typeof i.entity == "string" ? i.entity : void 0;
}
class ql extends X {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  navigation = new at(this);
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${_t}` };
  }
  setConfig(e) {
    xt(e), this.config = e;
  }
  machine(e) {
    const t = this.config[e];
    return T(t) ? t : {};
  }
  updateConfig(e) {
    try {
      xt(e);
    } catch (t) {
      return this.error = t instanceof Error ? t.message : String(t), !1;
    }
    return this.error = void 0, this.config = e, He(this, e), !0;
  }
  updateMachine(e, t, n) {
    const a = { ...this.machine(e) };
    if (n === void 0 ? delete a[t] : a[t] = n, Jt.some((s) => s === t) && Array.isArray(a.detected_sources)) {
      const s = a.detected_sources.filter((o) => o !== t);
      s.length ? a.detected_sources = s : delete a.detected_sources;
    }
    return this.updateConfig({ ...this.config, [e]: a });
  }
  updateDevice(e, t) {
    const { preset: n } = Nn(this.hass, e, t);
    this.updateConfig({ ...this.config, [e]: Mo(this.machine(e), t, n) });
  }
  updateSource(e, t, n, a) {
    const s = this.machine(e)[t], o = typeof a == "string" && a.trim() ? n === "attribute" ? a : a.trim() : void 0;
    if (n === "entity" && (!o || !T(s))) {
      const c = o && t === "remaining" && s === void 0 ? { entity: o, format: "auto" } : o;
      this.updateMachine(e, t, c);
      return;
    }
    const r = T(s) ? { ...s } : { entity: je(s) };
    o === void 0 ? delete r[n] : Object.assign(r, { [n]: o }), this.updateMachine(e, t, r);
  }
  selector(e, t, n, a, s) {
    return be(this.hass, e, t, n, a, s);
  }
  scopeToggle(e, t, n) {
    return p`
      <label class="scope">
        <input type="checkbox" .checked=${t.has(e)} @change=${(a) => {
      a.currentTarget.checked ? t.add(e) : t.delete(e), this.requestUpdate();
    }}>
        ${n}
      </label>
    `;
  }
  devicePicker(e, t, n) {
    const s = (n ? [.../* @__PURE__ */ new Set([...t, n])] : t).map((r) => {
      const c = C(this.hass?.devices, r);
      return { value: r, label: c?.name_by_user || c?.name || c?.model || r };
    }), o = this.allDevices.has(e) ? { device: {} } : { select: { options: s, mode: "dropdown" } };
    return this.selector(
      "device",
      ls[e],
      o,
      n,
      (r) => this.updateDevice(e, typeof r == "string" && r ? r : void 0)
    );
  }
  sourcePicker(e, t, n, a) {
    const s = n[t], o = je(s), r = t === "door" ? { filter: [{ domain: [.../* @__PURE__ */ new Set(["binary_sensor", ...o ? [o.split(".")[0]] : []])] }] } : {}, c = this.allEntities.has(e) ? r : { include_entities: o ? [.../* @__PURE__ */ new Set([...a, o])] : a }, l = C(this.hass?.states, o);
    return p`${this.selector(
      t,
      pn[t],
      { entity: c },
      o,
      (u) => this.updateSource(e, t, "entity", u)
    )}
      ${o && this.hass?.states && (!l || ["unavailable", "unknown"].includes(l.state)) ? p`<small>Source indisponible · ${o}</small>` : g}`;
  }
  machineDevice(e, t) {
    const n = this.machine(e), a = typeof n.device == "string" ? n.device : void 0, s = Ft(this.hass, e, a);
    return p`<div class="noctis-source" data-machine-device=${e}>
      ${this.devicePicker(e, s.devices, a)}
      ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils")}
      ${!a && t ? p`<small data-auto-device=${e}>Détecté automatiquement ·
        ${C(this.hass?.devices, t)?.name_by_user || C(this.hass?.devices, t)?.name || t}
      </small>` : g}
      ${a && this.hass?.devices && !C(this.hass.devices, a) ? p`<small>Appareil indisponible · ${a}</small>` : g}
    </div>`;
  }
  stateField(e, t, n) {
    const a = n[t], s = Array.isArray(a) ? a.join(`
`) : "";
    return p`
      <label class="mapping">
        <span>${Ni[t]}</span>
        <textarea rows="1" data-state=${t} .value=${s} @change=${(o) => {
      const r = o.currentTarget, c = r.value.split(`
`).map((d) => d.trim()).filter(Boolean), l = this.machine(e).states, u = { ...T(l) ? l : qn };
      c.length ? u[t] = c : delete u[t], this.updateMachine(e, "states", u) || (r.value = s);
    }}></textarea>
      </label>
    `;
  }
  attribute(e, t) {
    const n = this.machine(e)[t];
    return p`<label class="attribute">
      <span>Attribut · ${pn[t]}</span>
      <input type="text" data-field=${`attribute-${t}`}
        .value=${T(n) ? n.attribute ?? "" : ""}
        @input=${(a) => this.updateSource(e, t, "attribute", a.currentTarget.value)}>
    </label>`;
  }
  unloadFields(e, t, n) {
    const a = t.unloadMode, s = this.machine(e), o = typeof s.device == "string" ? s.device : n, r = a === "door" ? "door" : "unload", c = Ft(this.hass, e, o);
    return p`<fieldset class="fields" data-machine-action=${e}>
      <legend>${ls[e]}</legend>
      ${this.selector(
      "unload_mode",
      "Suivi du vidage",
      hi(_o),
      a,
      (l) => this.updateMachine(e, "unload_mode", l ?? "none")
    )}
      ${a === "none" ? g : p`
        ${this.sourcePicker(e, r, s, c.entities(r))}
        ${a === "signal" && t.unload && (!s.unload || Array.isArray(s.detected_sources) && s.detected_sources.includes("unload")) ? p`<small data-auto-source="unload">Détecté automatiquement ·
          ${C(this.hass?.states, t.unload.entity)?.attributes.friendly_name ?? t.unload.entity}</small>` : g}
        ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
        ${a === "door" ? p`<small>La première ouverture après la fin du cycle confirme le vidage.</small>` : je(s.unload) ? this.attribute(e, "unload") : g}`}
    </fieldset>`;
  }
  machineFields(e, t) {
    const n = this.machine(e), a = typeof n.device == "string" ? n.device : void 0, s = Ft(this.hass, e, a ?? t), { preset: o, ambiguous: r } = Nn(this.hass, e, a ?? t), c = (x) => x !== "unload" || So(n), l = r.filter((x) => x !== "door" && x !== "unload" && !n[x]), u = (x) => {
      const _ = t && !n[x] && c(x) || Array.isArray(n.detected_sources) && n.detected_sources.includes(x) ? je(n[x]) ?? je(o[x]) : void 0;
      return p`<div class="noctis-source">
        ${this.sourcePicker(e, x, n, s.entities(x))}
        ${_ ? p`<small data-auto-source=${x}>Détecté automatiquement ·
          ${C(this.hass?.states, _)?.attributes.friendly_name ?? _}</small>` : g}
      </div>`;
    }, d = n.remaining, h = je(d), m = T(d) ? d.format ?? "minutes" : "minutes", f = m === "auto" && h ? ni(this.hass, {
      entity: h,
      attribute: T(d) && typeof d.attribute == "string" ? d.attribute.trim() : void 0
    }) : m, b = je(n.phase), y = C(this.hass?.states, b)?.attributes.friendly_name, w = ["status", ...Tl].filter((x) => je(n[x]));
    return p`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${Mn[e]}</summary>
        <div class="fields">
          ${!a && t ? p`<button type="button" class="complete" @click=${() => this.updateDevice(e, t)}>
            Conserver l’appareil détecté</button>` : g}
          ${!a && !t && this.config.automatic_sources === !0 && s.devices.length ? p`<small>Aucun appareil affecté automatiquement. Choisissez l’appareil dans l’accueil.</small>` : g}
          ${a && Jt.some((x) => o[x] && !n[x] && c(x)) ? p`
            <button type="button" class="complete" @click=${() => this.updateDevice(e, a)}>Compléter les sources</button>
          ` : g}
          ${u("status")}
          ${u("remaining")}
          ${b || h ? p`
            <div class="summary">
              ${b ? p`<p>Phase du cycle · ${typeof y == "string" ? y : b}</p>` : g}
              ${h ? p`<p>${f ? `Format du temps restant · ${Tn[f]}` : "Choisir le format du temps restant dans Sources avancées."}</p>` : g}
            </div>
          ` : g}
          ${l.length ? p`<p>Plusieurs sources possibles pour ${l.map((x) => pn[x].toLowerCase()).join(", ")}.</p>` : g}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          <details>
            <summary>Sources avancées</summary>
            <div class="fields">
              ${u("phase")}
              ${u("estimated_end")}
              ${h ? this.selector(
      "format",
      "Format du temps restant",
      hi(Tn),
      m,
      (x) => this.updateSource(e, "remaining", "format", x)
    ) : g}
              ${w.map((x) => this.attribute(e, x))}
            </div>
          </details>
        </div>
      </details>
    `;
  }
  render() {
    const { washer: e, dryer: t } = xt(Dn(this.hass, this.config)), n = this.config.automatic_sources === !0 ? To(this.hass, this.config) : { washer: void 0, dryer: void 0 }, a = ["washer", "dryer"];
    return p`${this.error ? p`<p class="error" role="alert">${this.error}</p>` : g}
    ${this.navigation.render({
      essentials: p`
        ${Ee(this.config.name, (s) => {
        const o = { ...this.config };
        s === void 0 ? delete o.name : o.name = s, this.updateConfig(o);
      })}
        ${a.map((s) => this.machineDevice(s, n[s]))}`,
      sources: { title: "Cycles et capteurs", summary: "Détection, phases et durées", fields: p`
        <label class="source-option"><input type="checkbox" .checked=${this.config.automatic_sources === !0}
          @change=${(s) => this.updateConfig({
        ...this.config,
        automatic_sources: s.currentTarget.checked
      })}> Détecter automatiquement les sources</label>
        ${a.map((s) => this.machineFields(s, n[s]))}` },
      appearance: p`
            ${it(this.config, (s, o) => {
        const r = { ...this.config };
        o === void 0 ? delete r[s] : r[s] = o, this.updateConfig(r);
      }, !1)}
            ${this.config.show_appliances === !1 ? g : this.selector(
        "finish",
        "Finition des machines",
        hi($o),
        this.config.finish ?? "dark",
        (s) => this.updateConfig({ ...this.config, finish: s ?? "dark" })
      )}`,
      display: { title: "Affichage", summary: "Position, libellé et illustrations", fields: p`
            ${this.selector(
        "info_position",
        "Position des informations",
        hi(wo),
        this.config.info_position ?? "auto",
        (s) => this.updateConfig({ ...this.config, info_position: s ?? "auto" })
      )}
            ${this.selector(
        "ready_label",
        "Libellé au repos",
        { text: { placeholder: Ni.ready } },
        typeof this.config.ready_label == "string" ? this.config.ready_label : void 0,
        (s) => {
          const o = { ...this.config };
          typeof s == "string" && s.trim() ? o.ready_label = s : delete o.ready_label, this.updateConfig(o);
        }
      )}
            ${Object.entries(xo).map(([s, o]) => s === "animate" && this.config.show_appliances === !1 ? g : p`
              <label class="scope">
                <input type="checkbox" .checked=${this.config[s] !== !1}
                  @change=${(r) => this.updateConfig({ ...this.config, [s]: r.currentTarget.checked })}>
                ${o}
              </label>
            `)}` },
      actions: { title: "Vidage", summary: "Portes et signaux de fin de cycle", fields: p`
        ${a.map((s) => this.unloadFields(s, s === "washer" ? e : t, n[s]))}` },
      advanced: { title: "États des machines", summary: "Traduction des valeurs brutes", fields: p`
        ${a.map((s) => {
        const o = this.machine(s).states;
        return p`<details class="states" data-machine-states=${s}>
            <summary>${`Correspondances des états · ${Mn[s]}`}</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${ua.map((r) => this.stateField(s, r, T(o) ? o : qn))}
            </div>
          </details>`;
      })}
      ` }
    }, ["sources", "actions", "display", "appearance", "advanced"])}`;
  }
  static styles = [st, F`
    .editor, .fields { display: grid; gap: 12px; }
    details { border: 1px solid var(--divider-color, #6b7280); border-radius: 8px; min-width: 0; }
    summary { cursor: pointer; padding: 10px 12px; font-weight: 600; }
    .fields { padding: 0 12px 12px; }
    fieldset.fields { border: 0; margin: 0; padding: 0; }
    .fields legend { font-weight: 600; padding-block: 8px; }
    .noctis-source:has([data-field="device"]) .scope { font-size: .9em; }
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
  `];
}
const ha = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé",
  halo: "Halo",
  outline: "Contour"
}, qo = {
  auto: "Automatique",
  horizontal: "Horizontal",
  vertical: "Vertical",
  center: "Depuis le centre"
};
function Eo(i, e = !1) {
  const t = i.illumination, n = i.illumination_direction, a = i.illumination_intensity, s = typeof t == "string" && Object.hasOwn(ha, t) ? t : e ? "none" : "horizontal", o = typeof n == "string" && Object.hasOwn(qo, n) && n !== "auto" ? n : e ? "horizontal" : "auto", r = typeof a == "number" && Number.isFinite(a) ? Math.min(100, Math.max(0, a)) : 70;
  return { effect: s, axis: o, percent: r, strength: s === "none" ? 0 : r / 100 };
}
const El = {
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
function Ol(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function In(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function Nl(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!T(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !In(e.mask, !0) || e.layer !== void 0 && !In(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function P(i, e, t, n, a, s = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${a}" rx="${s}"/>`;
}
const re = "#101426", me = "url(#oak)", ge = "url(#cloth)", ds = "url(#sky)", Pi = (i) => P(i, 312, 10, 82, re), us = Pi(352) + Pi(676) + P(335, 299, 369, 17, me), hs = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', ps = (i) => P(i, 253, 77, 60, ge, 14), ut = (i) => Pi(i + 5) + Pi(i + 86) + P(i, 259, 100, 79, ge, 22), mn = Array.from({ length: 5 }, (i, e) => P(300 + e * 58, 130, 56, 160, ge)).join(""), pi = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${re}" stroke="#637189" stroke-width="8"/>`, Dl = [0, 1, 2].map((i) => P(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, me) + P(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, re)).join(""), Il = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", P(302, 228, 400, 149, ge, 34) + ps(343) + ps(580) + P(282, 293, 445, 83, re, 24) + P(329, 309, 351, 35, ge, 13) + P(449, 363, 83, 55, re) + P(382, 355, 214, 15, me, 8)],
  cuisine: ["Cuisine", mn + P(276, 54, 347, 127, me) + P(280, 181, 339, 4, "#ffcb81") + hs + P(245, 274, 482, 112, me) + P(230, 268, 510, 13, "#bdb7b7") + P(325, 293, 126, 87, re) + P(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", ut(305) + ut(588) + us + ut(394) + P(485, 239, 42, 60, me, 20) + P(496, 224, 19, 25, me)],
  chambre: ["Chambre", P(264, 188, 358, 183, me, 34) + P(280, 235, 152, 74, "#e1c4ab", 24) + P(447, 235, 151, 74, "#bcaeae", 24) + P(245, 286, 479, 109, ge, 27) + P(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", us + P(511, 233, 19, 68, re) + P(411, 147, 222, 130, re, 9) + P(417, 153, 210, 115, ds) + ut(379) + P(368, 227, 122, 98, ge, 19)],
  bains: ["Salle de bains", mn + hs + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${ge}"/>` + P(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", mn + P(349, 203, 117, 139, "#c2cad4", 14) + P(389, 311, 98, 79, ge, 10) + P(353, 283, 229, 77, "#a4adbf", 38) + P(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", P(288, 187, 403, 202, ge) + P(271, 171, 437, 22, me) + pi(391, 300) + pi(586, 300) + P(299, 201, 380, 22, re) + P(479, 111, 77, 60, ge, 14)],
  garage: ["Garage", P(232, 56, 493, 335, re) + Array.from({ length: 6 }, (i, e) => P(240, 65 + e * 50, 478, 47, ge)).join("") + pi(357, 345) + pi(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + P(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", P(311, 48, 203, 342, me) + P(470, 211, 31, 8, "#f4c985") + P(536, 306, 159, 82, re) + P(523, 291, 184, 20, me)],
  couloir: ["Couloir", Dl + P(398, 125, 125, 195, ds) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", P(0, 247, 800, 9, re) + Array.from({ length: 10 }, (i, e) => P(20 + e * 80, 251, 5, 120, re)).join("") + ut(290) + ut(579) + P(470, 304, 10, 95, re) + P(409, 299, 134, 11, me)]
};
function Pl(i, e = !1) {
  if (In(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function jl(i) {
  if (i === void 0) return;
  if (!T(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(Il, i.scene) || i.url !== void 0) || i.url !== void 0 && !Pl(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(El, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${Ol(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (Nl(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
F`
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
`;
const We = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, Rl = {
  heat: "mdi:fire",
  off: "mdi:power",
  cool: "mdi:snowflake",
  dry: "mdi:water-percent",
  fan_only: "mdi:fan",
  auto: "mdi:thermostat-auto",
  heat_cool: "mdi:sun-snowflake-variant"
};
function pa(i) {
  return C(Rl, i) ?? "mdi:thermostat";
}
const Fl = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, Ll = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function V(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function ve(i) {
  return V(i) && i?.mode !== "console";
}
function Oo(i, e) {
  if (!T(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(Fl, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(Ll, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const No = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, Do = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, we = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, Ce = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function kt(i) {
  return {
    explicit: [i.band_icon, i.band_name, i.band_targets].some((t) => t !== void 0),
    band_icon: i.band_icon ?? !0,
    band_name: i.band_name ?? i.display === "mode",
    band_targets: i.band_targets ?? (i.display ? i.display === "target" : i.show_target_temperature !== !1 && i.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(i.readings?.target_temperature?.mode ?? ""))
  };
}
function Me(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function Hl(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, a, s, o] of [
    [e, No, we, "Éclairages"],
    [t, Do, Ce, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!T(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(a)].some(
        (r) => n[r] !== void 0 && typeof n[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${o}.`);
      if (n.readings !== void 0) {
        if (!T(n.readings)) throw new Error(`Réglages d’affichage invalides : ${o}.`);
        for (const [r, c] of Object.entries(n.readings)) {
          if (!Object.hasOwn(s, r)) throw new Error(`Information inconnue : ${r}.`);
          Oo(c, r);
        }
      }
    }
  if (T(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !Me("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !Me("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (T(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !Me("climate", t.entity) || t.modes !== void 0 && (!T(t.modes) || Object.entries(t.modes).some(
    ([n, a]) => !Object.hasOwn(We, n) || typeof a != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
function et(i) {
  return typeof i == "string" && /^light\.[a-z0-9_]+$/.test(i);
}
function Ul(i, e) {
  return !i?.callService || i.connected === !1 || e !== "on" && e !== "off" ? !1 : !i.services || !!C(i.services.light, e === "on" ? "turn_off" : "turn_on");
}
function Bl(i, e) {
  const t = C(i?.entities, e), n = C(i?.states, e)?.attributes.entity_id;
  return t?.platform === "group" || Array.isArray(n) && n.some((a) => et(a) && a !== e);
}
function Wl(i, e, t) {
  const n = t?.trim();
  if (n) return n;
  const a = C(i?.states, e)?.attributes.friendly_name;
  return C(i?.entities, e)?.name?.trim() || typeof a == "string" && a.trim() || e;
}
function Vl(i) {
  if (i !== void 0 && (!T(i) || i.primary !== void 0 && !et(i.primary) || i.collective !== void 0 && typeof i.collective != "boolean" || i.secondary !== void 0 && (!Array.isArray(i.secondary) || !i.secondary.every(et)) || i.aliases !== void 0 && (!T(i.aliases) || !Object.entries(i.aliases).every(([e, t]) => et(e) && typeof t == "string")) || i.layout !== void 0 && i.layout !== "horizontal" && i.layout !== "vertical" || i.arrangement !== void 0 && i.arrangement !== "line" && i.arrangement !== "stack" || i.global_glow !== void 0 && typeof i.global_glow != "boolean" || i.legacy_standard !== void 0 && typeof i.legacy_standard != "boolean"))
    throw new Error("Réglages invalides : mode Éclairage.");
}
const Xt = "noctis-room-card", ms = `custom:${Xt}`, Pn = "noctis-room-card-editor", fe = [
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
], Io = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, xi = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, Po = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, Qt = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, Gl = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, gt = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: Qt.garage
};
function ma(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const ft = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, Zl = fe.filter((i) => "coverClasses" in i);
function jo(i) {
  return Zl.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function jn(i) {
  return i === "doors" || i === "windows";
}
const gs = Object.keys(ft);
function Rn(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...gs.slice(0, -2), "lighting", "climate"] : gs;
  return [...t, ...n.filter((a) => !t.includes(a))];
}
function Kl(i) {
  const e = i.background;
  return i.mode === "immersive" || !i.mode && !!(e?.cozy || e?.scene || e?.url);
}
function wi(i) {
  return Kl(i) || (i.mode === "standard" || i.mode === "lighting") && !i.lighting_mode?.legacy_standard || !!i.band || !!i.room_icon || !!i.climate?.display || kt(i.climate ?? {}).explicit || !!i.history?.style && i.history.style !== "off" || !!i.indicator_order?.length || i.climate?.hide_icon_when_off === !0 || Object.values(i.metrics ?? {}).some((e) => e.mode === "console");
}
function bt(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const Fn = "auto", Yl = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function ai(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function Ro(i) {
  if (!T(i) || i.type !== ms)
    throw new Error(`Type de carte attendu : ${ms}.`);
  if (wc(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const t of ["name", "area", "area_icon", "ambient_device"])
    if (i[t] != null && typeof i[t] != "string")
      throw new Error(`Le champ ${t} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(Io, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const t of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...fe.map(({ field: n }) => n)])
    if (i[t] !== void 0 && typeof i[t] != "boolean")
      throw new Error(`Le champ ${t} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!T(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const t of fe) {
      const n = i.metrics[t.key];
      if (n === void 0) continue;
      if (!T(n)) throw new Error(`Réglages invalides : ${t.label}.`);
      if (Oo(n, t.label), n.opening_icon !== void 0 && (t.key !== "doors" && t.key !== "windows" || typeof n.opening_icon != "string" || !Object.hasOwn(Qt, n.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${t.label}.`);
      if (n.opening_visibility !== void 0 && (!("coverClasses" in t) || typeof n.opening_visibility != "string" || !Object.hasOwn(Gl, n.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${t.label}.`);
      if (n.active_only !== void 0 && (t.key !== "presence" || typeof n.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (n.show_trend !== void 0 && (t.key !== "temperature" || typeof n.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${t.label}.`);
      if (Fo(t) && n.precision !== void 0 && (typeof n.precision != "number" || !Number.isInteger(n.precision) || n.precision < 0 || n.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = n.entities;
      if (a !== void 0 && (!Array.isArray(a) || t.domain === "sensor" && a.length > 1 || a.some((s) => typeof s != "string" || !Yl.test(s) || !ai(t, s))))
        throw new Error(`Sélection d’entités invalide : ${t.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!T(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const t = /* @__PURE__ */ new Set();
      for (const n of e.items) {
        if (!T(n) || !ma(n.entity) || t.has(n.entity) || n.type !== void 0 && (typeof n.type != "string" || n.type !== "auto" && n.type !== "custom" && !Object.hasOwn(gt, n.type)) || n.visibility !== void 0 && n.visibility !== "always" && n.visibility !== "open" || n.legacy_group !== void 0 && n.legacy_group !== "doors" && n.legacy_group !== "windows" || [n.icon, n.open_icon].some((a) => a !== void 0 && typeof a != "string"))
          throw new Error("Ouverture invalide ou en double.");
        t.add(n.entity);
      }
    }
  }
  if (Hl(i), Vl(i.lighting_mode), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((t) => typeof t != "string" || !Object.hasOwn(ft, t)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive" && i.mode !== "lighting")
    throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(xi, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(Po, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(ha, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (jl(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
}
function Jl(i) {
  Ro(i);
  const e = { ...i };
  return e.history?.style === "wave" && (e.history = { ...e.history, style: "fine" }), i.name == null && delete e.name, i.area == null && delete e.area, i.area_icon == null && delete e.area_icon, e;
}
function Fo(i) {
  return i.key === "temperature";
}
function Xl(i) {
  return fe.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return $i(i, e) && V(t) && t?.opening_visibility !== "hidden";
  });
}
function fs(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function $i(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const Lo = /* @__PURE__ */ Symbol.for(""), Ql = (i) => {
  if (i?.r === Lo) return i?._$litStatic$;
}, bs = (i, ...e) => ({ _$litStatic$: e.reduce((t, n, a) => t + ((s) => {
  if (s._$litStatic$ !== void 0) return s._$litStatic$;
  throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`);
})(n) + i[a + 1], i[0]), r: Lo }), vs = /* @__PURE__ */ new Map(), ed = (i) => (e, ...t) => {
  const n = t.length;
  let a, s;
  const o = [], r = [];
  let c, l = 0, u = !1;
  for (; l < n; ) {
    for (c = e[l]; l < n && (s = t[l], (a = Ql(s)) !== void 0); ) c += a + e[++l], u = !0;
    l !== n && r.push(s), o.push(c), l++;
  }
  if (l === n && o.push(e[n]), u) {
    const d = o.join("$$lit$$");
    (e = vs.get(d)) === void 0 && (o.raw = o, vs.set(d, e = o)), t = r;
  }
  return i(e, ...t);
}, td = ed(p);
function id(i) {
  return i >= 225 && i < 410;
}
function nd(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
function ys(i, e, t, n) {
  const { width: a, height: s } = i, o = a >= 148 && s >= 100 && (e === "side" || e === "auto" && s > a * 1.35), r = n && (e === "overlay" || !o && s < 114), c = o ? nd(a) : a, l = Math.max(0, Math.min(5, Math.floor((Math.min(c, s) - 44) / 2))), u = Math.max(0, c - 2 * l), d = 47, h = !o && !n, m = o ? Math.floor((s - 2 * l + 3) / d) : Math.max(1, Math.min(2, Math.floor((s * 1 - (h ? 0 : 2 * l) + 3) / d))), f = t.reduce((S, q) => S + (q.preferred ?? q.width) + 3, -3), b = !o && !n && m > 1 && id(a) && t.length > 1 && f > u, y = /* @__PURE__ */ new Map(), w = () => {
    const S = [[]];
    let q = u;
    for (const { key: O } of t) {
      const N = y.get(O);
      if (N === void 0) continue;
      const D = S.at(-1);
      (q < N || o && D.length || b && D[0] === "title") && (S.push([]), q = u), S.at(-1).push(O), q -= N + 3;
    }
    return S;
  }, x = [...t].sort((S, q) => S.priority - q.priority);
  for (const { key: S, minimum: q } of x)
    S !== "more" && q > u || (y.set(S, Math.min(q, u)), w().length > m && y.delete(S));
  const _ = w().length;
  for (const { key: S, width: q, alternatives: O } of x) {
    const N = y.get(S);
    if (N !== void 0) {
      for (const D of O ?? [q])
        if (!(D > u)) {
          if (y.set(S, D), w().length <= _) break;
          y.set(S, N);
        }
    }
  }
  const k = x.find((S) => S.fallback);
  !y.size && k && u > 0 && y.set(k.key, u);
  const v = y.size ? w() : [], $ = v.length * d - 3, z = h ? Math.max(0, Math.min(l, Math.floor((s - $) / 2))) : l, A = v.length ? o ? c : Math.min(s, $ + z * 2) : 0;
  return { rows: v, widths: y, side: o, overlay: r, padding: l, blockPadding: z, size: A };
}
const ad = F`
  :is(.content,.band) { ${so} }
  :host([noctis-light-theme]) :is(.content,.band) {
    ${oo}
  }
  .band {
    position:absolute; inset:auto 0 0; display:grid; gap:3px; align-content:center;
    box-sizing:border-box; font-size:var(--noctis-text-size,14px);
    line-height:1.2; font-variant-numeric:tabular-nums;
  }
  :host([noctis-light-theme]) .band {
    --noctis-room-lit:#895018;
    --noctis-room-idle:#566173;
  }
  .band[data-side] { inset:0 0 0 auto }
  .band { inset-block:0; margin-block:auto }
  .band-row { display:flex; align-items:center; justify-content:flex-end; gap:3px; min-width:0 }
  .band-identity, .band-indicators, .band .cell { box-sizing:border-box; min-width:0; overflow:clip }
  .band-identity { flex:1 0 auto }
  .band-indicators { display:flex; flex:none; gap:3px; align-items:center }
  .band .cell { flex:none }
  .band :is(button,.room-detail-choice) { height:min(44px,100cqh); gap:5px; background:transparent; user-select:none; touch-action:manipulation }
  @media (any-hover: hover) {
    :host(:not([noctis-touch])) .band button:not(:disabled):hover {
      background:color-mix(in srgb,currentColor 9%,transparent);
    }
  }
  .band .shortcut { border-radius:9px }
  .band .shortcut[data-selected] { padding-inline:2px; gap:4px; font-size:13px }
  .band .shortcut[data-selected] > ha-icon { --mdc-icon-size:min(21px,calc(var(--noctis-icon-size,24px) * 19 / 24)); --ha-icon-display-size:var(--mdc-icon-size) }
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
  .band-dual > span[data-tone=heat] ha-icon { color:var(--noctis-temperature-warm) }
  .band-dual > span[data-tone=cool] ha-icon { color:var(--noctis-temperature-cold) }
  .band-dual ha-icon { --mdc-icon-size:min(16px,calc(var(--noctis-icon-size,24px) * .625)); --ha-icon-display-size:var(--mdc-icon-size) }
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
  .light-shortcuts[data-room-identity][data-identity-icon] .identity { margin-inline-start:calc(var(--room-main-icon) + 13px) }
  .light-shortcuts[data-room-identity][data-identity-icon] .identity[data-icon-pending] { margin-inline-start:8px }
  .light-shortcuts .identity > span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap }
  .band .brightness-shortcut { white-space:nowrap; padding-inline:4px; gap:4px }
  .band .climate-access { font-size:12px }
  .band .area-icon {
    --mdc-icon-size:var(--room-main-icon); --ha-icon-display-size:var(--room-main-icon);
    display:block; inline-size:var(--room-main-icon); flex:none;
  }
  .static-identity { display:flex; align-items:center; min-height:min(44px,100cqh); padding-inline:8px; gap:4px }
  .static-identity > .area-icon { color:var(--noctis-muted) }
  .static-identity .identity { min-width:0 }
  .band .cell > :is(button,.room-detail-choice) { display:flex; width:100% }
  .band .room-detail-choice { align-items:center; justify-content:center; box-sizing:border-box; border-radius:11px }
  .band[data-side] .identity { max-width:100%; text-align:center }
  ha-card[data-text-size] :is(.band,.heading-probe) {
    --scaled-title:min(24px,calc(var(--noctis-text-size) * 1.35));
  }
  ha-card[data-text-size] :is(.band .area,.heading-probe small) { font-size:min(14px,calc(var(--noctis-text-size) * .82)) }
  ha-card[data-text-size] .band :is(.shortcut[data-selected],.climate-access,.console-access) {
    font-size:min(16px,var(--noctis-text-size));
  }
  .band h2 { font-size:var(--scaled-title,var(--band-title)); line-height:1.15; letter-spacing:-.025em }
  .heading-probe { display:grid; white-space:nowrap; position:relative }
  .heading-probe b { font-size:var(--scaled-title,var(--band-title)); font-weight:650; letter-spacing:-.025em }
  .heading-probe small { font-size:11px }
  .band .area { font-size:11px; line-height:13px }
  .band .metric-body, .measure-strip[data-band] .metric-body {
    padding:0; font-size:var(--noctis-text-size,14px); gap:2px; font-variant-numeric:tabular-nums;
  }
  .band .metric-body ha-icon { color:inherit }
  .band .metric-body { min-width:0; justify-content:center }
  .band .metric { gap:0; padding-inline:0; min-inline-size:44px }
  .band [data-metric=show_temperature] { justify-content:flex-end; padding-inline-end:1px }
  .band [data-metric=show_humidity] { justify-content:flex-start; padding-inline-start:1px }
  .band .shortcut[data-on] .area-icon, .band .static-identity[data-on] .area-icon {
    color:var(--lamp); filter:drop-shadow(0 0 1px #fff9) drop-shadow(0 1px 1px #000b);
  }
  .band [data-variant="icon"] .metric-body { justify-content:center }
  .band .metric-body :is(.label,.value) { overflow:hidden; text-overflow:ellipsis }
  .band .metric { background:none }
  .band [data-metric=show_temperature] .value,
  .measure-strip[data-band] [data-probe-metric=show_temperature] .value { font-size:calc(var(--noctis-text-size,14px) * 8 / 7) }
  .band [data-metric=show_temperature] [data-emphasis] .value:has(.measure-unit),
  .measure-strip[data-band] [data-probe-metric=show_temperature][data-emphasis] .value { font-size:calc(var(--noctis-text-size,14px) * 18.4 / 14); font-weight:650 }
  .band [data-metric=show_humidity] [data-emphasis] .value:has(.measure-unit),
  .measure-strip[data-band] [data-probe-metric=show_humidity][data-emphasis] .value { font-size:calc(var(--noctis-text-size,14px) * 1.08) }
  .band .metric-body .value.ambient-unavailable { font-size:12px }
  .metric[data-opening=closed] :is(ha-icon,[data-roof]) { color:var(--noctis-muted) }
  .metric[data-opening=open] :is(ha-icon,[data-roof]) {
    color:color-mix(in srgb,#e8586e 68%,var(--noctis-text));
  }
  .metric[data-opening=unknown] ha-icon { color:color-mix(in srgb,#d9a966 68%,var(--noctis-text)) }
  .metric[data-opening=unavailable] ha-icon { color:color-mix(in srgb,#9a8fd4 70%,var(--noctis-text)) }
  .value-with-trend { display:inline-flex; align-items:center; gap:2px; min-inline-size:0 }
  .trend { display:grid; place-items:center; flex:none; color:var(--noctis-muted) }
  .trend svg { display:block; inline-size:min(18px,calc(var(--noctis-icon-size,24px) * 14 / 24)); block-size:auto; aspect-ratio:1 }
  [data-emphasis] .trend svg { inline-size:min(21px,calc(var(--noctis-icon-size,24px) * .7)) }
  .trend[data-trend=up] { color:var(--noctis-temperature-warm) }
  .trend[data-trend=down] { color:var(--noctis-temperature-cold) }
  .band .more { font-size:min(21px,75cqmin); padding-bottom:min(6px,10cqmin); font-weight:700 }
  .band .console-access { font-size:12px; min-inline-size:0; padding-inline:0; overflow:hidden }
`, Q = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function sd({ width: i, height: e }, t, n, a, s) {
  const { padding: o, gap: r, titleHeight: c, areaHeight: l, metricHeight: u } = Q, d = i - 2 * o, h = e - 2 * o, m = Math.max(0, Math.floor((h + r) / (u + r))), f = n === "vertical" || n === "manual", b = (w) => {
    const x = (d - (w - 1) * r) / w, _ = t.flatMap(({ widths: O }, N) => {
      const D = O.findIndex((M) => M <= x);
      return D < 0 ? [] : [{ index: N, variant: D }];
    }).slice(0, w * m), k = Math.min(w, Math.max(1, _.length)), v = Math.ceil(_.length / k);
    let $ = h - v * u - Math.max(0, v - 1) * r;
    const z = c + (_.length ? r : 0), A = a && d >= 28 && $ >= z;
    A && ($ -= z);
    const S = l + (A || _.length ? r : 0), q = s && d >= 28 && $ >= S;
    return {
      columns: k,
      visible: _,
      showTitle: A,
      showArea: q,
      degradation: _.reduce((O, { variant: N }) => O + N, 0)
    };
  };
  let y = b(1);
  for (let w = 2; w <= t.length; w++) {
    const x = b(w), _ = x.visible.length - y.visible.length, k = Number(x.showTitle) - Number(y.showTitle), v = (x.columns - y.columns) * (f ? -1 : 1), $ = y.degradation - x.degradation;
    (_ || k || (n === "auto" ? $ || v : v || $) || Number(x.showArea) - Number(y.showArea)) > 0 && (y = x);
  }
  return y;
}
function Te(i, e = !1, t = "", n = !1, a) {
  const s = n && i.value?.match(/^(.+?)(\s?(?:°[CF]?|%|K))$/), o = i.value ? p`<bdi class="value">${s ? p`${s[1]}<span class="measure-unit">${s[2]}</span>` : i.value}</bdi>` : g;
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
    ${a && i.value ? p`<span class="value-with-trend">${o}${a}</span>` : o}
    ${i.kind === "icon" && !i.value ? a : g}
  `;
}
function ji(i, e, t, n = !1) {
  const a = t?.content ?? "text", s = t?.mode === "console" ? "full" : t?.mode ?? "auto", o = { icon: e.icon, statusIcon: e.statusIcon };
  if (!V(t)) return [];
  if (s === "symbol") return [{ kind: "icon", ...o }];
  if (s === "value")
    return gn(e, n);
  if (s === "icon" || a === "icon") {
    if (i.domain === "sensor") {
      const d = gn(e, n);
      return [...d.map((h) => ({ ...h, ...o })), ...d];
    }
    return [{ kind: "icon", ...o }];
  }
  const r = [], c = { kind: "full", label: i.label, value: e.value }, l = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  a === "both" && s !== "compact" && r.push({ ...c, ...o }), s === "full" && r.push(c), a === "both" && r.push({ ...l, ...o }), s === "auto" && r.push(c), r.push(l);
  const u = gn(e, n);
  return a === "both" && i.domain === "sensor" && r.push(...u.map((d) => ({ ...d, ...o }))), r.push(...u), a === "both" && i.domain !== "sensor" && r.push({ kind: "icon", ...o }), r;
}
function gn(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
const xs = /* @__PURE__ */ new WeakMap();
function si(i, e) {
  const t = i?.entities;
  if (!t || !e || !C(i.areas, e)) return [];
  let n = xs.get(t);
  if (!n || n.devices !== i.devices) {
    const a = /* @__PURE__ */ new Map();
    for (const s of Object.keys(t).sort()) {
      const o = t[s];
      if (!o || o.hidden || o.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(s)) continue;
      const r = o.area_id || C(i.devices, o.device_id)?.area_id;
      if (!r) continue;
      const c = a.get(r);
      c ? c.push(s) : a.set(r, [s]);
    }
    n = { devices: i.devices, ids: a }, xs.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function _i(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of si(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const a = C(i?.states, n), s = a?.attributes.device_class;
    typeof s == "string" && s ? t.set(n, s) : W(a) === void 0 && t.set(n, void 0);
  }
  return t;
}
function od(i, e, t) {
  return ai(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((a) => a === t) : !1;
}
function Ho(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && ai(i, t));
}
function Ji(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!od(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const a = n.unit_of_measurement;
    return !a || (i.key === "humidity" ? a === "%" : ["°C", "°F", "K"].includes(String(a)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((a) => a === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function Ri(i, e, t) {
  const n = si(i, e).filter((s) => s.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const a = C(i?.states, n[0]);
  return a && Ji(t, n[0], a) ? n : [];
}
function Ln(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && ai(i, t) ? t : void 0;
}
function mi(i, e, t) {
  const n = new Set(si(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([a, s]) => {
    if (!s || !(typeof e != "string" ? ai(e, a) : e === "opening" ? ma(a) : e === "zone" ? /^(light|binary_sensor)\./.test(a) : a.startsWith(`${e}.`))) return [];
    const o = s.attributes.friendly_name;
    return [{
      id: a,
      label: typeof o == "string" && o !== a ? `${o} (${a})` : a,
      local: n.has(a),
      matching: e === "opening" ? Uo(i, a, s) : Ji(e, a, s)
    }];
  }).sort((a, s) => Number(s.local) - Number(a.local) || a.label.localeCompare(s.label));
}
const ws = /* @__PURE__ */ new WeakMap();
function Uo(i, e, t) {
  const n = i?.connection ?? i?.entities, a = n && (ws.get(n) ?? /* @__PURE__ */ new Set());
  return t && Ji("opening", e, t) ? (a && n && (a.add(e), ws.set(n, a)), !0) : typeof t?.attributes.device_class == "string" || W(t) !== void 0 ? (a?.delete(e), !1) : a?.has(e) ?? !1;
}
function Bo(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (jo(e).length) return [];
  const t = Wo(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function Wo(i, e) {
  return si(i, e).filter((t) => ma(t) && Uo(i, t, C(i?.states, t)));
}
function Vo(i, e, t, n) {
  const a = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${a} ${n}` : a;
}
function rd(i, e, t) {
  const n = W(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const a = e.attributes.unit_of_measurement;
  return t !== void 0 ? Vo(i, Number(n), t, a) : i?.formatEntityState?.(e) || (typeof a == "string" && a ? `${n} ${a}` : n);
}
function Go(i, e) {
  const t = W(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function cd(i, e) {
  const t = C(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, a = n ? Go(e.entity, t) : void 0, s = n ? a === !0 ? "open" : a === !1 ? "closed" : "unknown" : "unavailable", o = t?.attributes.device_class, r = o === "window" ? gt.window : o === "garage" || o === "garage_door" ? gt.garage : gt.door, c = e.type && e.type !== "auto" && e.type !== "custom" ? gt[e.type] : r, l = s === "unknown" ? "mdi:help-circle-outline" : s === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? c[s] : s === "open" && e.open_icon?.trim() || e.icon?.trim() || r[s], u = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, d = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[s];
  return { status: s, icon: l, label: u, description: d };
}
function Hn(i, e, t, n, a, s) {
  const o = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = i?.connected !== !1, c = t?.entities ?? Array.from(a).filter(([_, k]) => {
    if (k === void 0) return !1;
    const v = C(i?.states, _);
    return v && Ji(e, _, v);
  }).map(([_]) => _), l = Ln(e, n), u = t?.entities ?? (l ? [l] : c.length === 1 ? c : []), d = u.map((_) => C(i?.states, _)), h = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [_, k] of d.entries()) {
      const v = rd(i, k, Fo(e) ? t?.precision ?? 1 : void 0);
      if (v !== void 0)
        return s?.push(u[_]), r ? { value: v, compactValue: v, icon: h || e.icon, unavailable: !1 } : o;
    }
    return u.length && s?.push(u[0]), o;
  }
  const m = u.map((_, k) => Go(_, d[k]));
  s?.push(...u);
  const f = m.includes(!0), b = "coverClasses" in e, y = t?.opening_icon ? Qt[t.opening_icon] : void 0, w = !t?.entities && !l && Ho(e, a);
  if (!r || !f && (w || !m.length || m.includes(void 0))) {
    const _ = b && !w && r && d.length > 0 && d.every(($) => $ && $.state !== "unavailable"), k = b ? {
      ...o,
      opening: _ ? "unknown" : "unavailable",
      ..._ ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : o, v = y?.closed ?? h;
    return v ? { ...k, icon: v, statusIcon: k.icon } : k;
  }
  const x = f ? y?.open ?? e.icon : y?.closed ?? e.inactiveIcon;
  return {
    value: f ? e.active : e.inactive,
    compactValue: f ? e.compactActive : e.compactInactive,
    icon: y ? x : h || x,
    statusIcon: !y && h ? x : void 0,
    unavailable: !1,
    active: f,
    opening: b ? f ? "open" : "closed" : void 0
  };
}
const Zo = "var(--state-light-on-color, var(--state-light-active-color, #ffd8a4))";
function ga({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: a } = i;
  if (e === "color_temp" || e == null) {
    const s = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (s && Number.isFinite(s)) {
      const o = Math.max(0, Math.min(1, (s - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * o)}, ${Math.round(169 + 61 * o)}, ${Math.round(96 + 159 * o)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(a) && a.length === 3 && a.every((s) => Number.isInteger(s) && s >= 0 && s <= 255) && a.some((s) => s > 0) ? `rgb(${a.join(", ")})` : Zo;
}
function ld(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  function o(d) {
    const h = C(n, d)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((m) => typeof m == "string" && m.startsWith("light.") && m !== d) : [];
  }
  function r(d, h) {
    if (!(d === h || s.has(d))) {
      s.add(d);
      for (const m of o(d)) r(m, h);
    }
  }
  function c(d) {
    if (a.has(d)) return;
    a.add(d);
    const h = C(n, d);
    if (!h) return;
    const m = o(d), f = m.filter((b) => ["on", "off"].includes(C(n, b)?.state ?? ""));
    if (f.length && (f.length === m.length || h.state !== "on")) f.forEach(c);
    else if (h.state === "on") {
      t.set(d, h);
      for (const b of m) r(b, d);
    }
  }
  e.forEach(c);
  let l = 0;
  const u = /* @__PURE__ */ new Set();
  for (const [d, h] of t) {
    if (s.has(d)) continue;
    const { brightness: m, color_mode: f, supported_color_modes: b } = h.attributes, w = !(f === "onoff" || Array.isArray(b) && b.length === 1 && b[0] === "onoff") && typeof m == "number" && Number.isFinite(m) ? Math.max(0, Math.min(255, m)) / 255 : 0.75;
    l = Math.max(l, w), w > 0 && u.add(ga(h));
  }
  return { power: l, color: u.size === 1 ? [...u][0] : Zo };
}
const dd = F`
  .standard-light {
    position:absolute;
    inset:0;
    border-radius:inherit;
    pointer-events:none;
    color:var(--room-light-color);
    opacity:calc(var(--room-light-power) * var(--noctis-background-opacity,100%));
    transition:opacity 260ms ease, color 260ms ease;
  }
  .standard-light[data-style=uniform] {
    background:color-mix(in srgb,currentColor 19%,transparent);
  }
  .standard-light[data-style=horizontal] {
    background:linear-gradient(90deg,color-mix(in srgb,currentColor 27%,transparent),transparent 90%);
  }
  .standard-light[data-style=horizontal][data-direction=vertical] {
    background:linear-gradient(180deg,color-mix(in srgb,currentColor 27%,transparent),transparent 90%);
  }
  .standard-light[data-style=horizontal][data-direction=center] {
    background:radial-gradient(ellipse closest-side at center,
      color-mix(in srgb,currentColor 36%,transparent) 0% 40%,color-mix(in srgb,currentColor 9%,transparent) 84%,transparent 100%);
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
`;
function Qe(i, e, t, n, a = n, s) {
  if (!V(t)) return;
  const o = e === Ce.mode ? void 0 : t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, c = {
    value: n,
    compactValue: a,
    icon: o || s || e.icon,
    statusIcon: o ? s : void 0,
    unavailable: n === "Indisponible"
  };
  c.unavailable && (c.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (o || e === Ce.mode ? "both" : "text") }, [u] = ji(r, c, l), [d] = !t?.mode || t.mode === "auto" ? ji(r, c, { ...l, mode: "compact" }) : [u], h = e === Ce.mode ? "mode" : e === Ce.target_temperature ? "setpoint" : e === Ce.current_temperature ? "equipment-temperature" : e === we.power ? "power" : e === we.brightness ? "brightness" : e === we.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: h,
    inline: ve(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${n}`,
    normal: u,
    narrow: d,
    powerIcon: e === we.power && !o && !t?.content && (!t?.mode || t.mode === "auto") ? s : void 0
  });
}
const ud = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], fa = ["hs", "xy", "rgb", "rgbw", "rgbww"], gi = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, hd = {
  off: "#8a98ab",
  heat: "#ec783a",
  cool: "#459ded",
  auto: "#a68aef",
  heat_cool: "#a68aef",
  fan_only: "#30adbc",
  dry: "#459ded"
};
function Ko(i) {
  return [pa(i), C(hd, i) ?? "#94a3b8"];
}
function ie(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function Yo(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function Jo(i, e, t, n, a, s) {
  const o = ie(n), r = ie(a);
  if (o === void 0 || r === void 0 || r < o) return;
  const c = ie(t);
  return { type: "number", key: i, label: e, value: c !== void 0 && c >= o && c <= r ? c : void 0, min: o, max: r, step: s };
}
function Un(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function $s(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function pd(i, e) {
  const t = String(i.attributes.color_mode), n = Un(e), a = Un(i.attributes.rgb_color);
  if (i.state !== "on" || !fa.includes(t) || !n || !a) return !1;
  const s = t === "hs" || t === "xy", o = (l) => s ? Math.max(...l) / 255 : 1, r = o(a), c = o(n);
  return r > 0 && c > 0 && a.every(
    (l, u) => Math.abs(l / r - n[u] / c) <= 2
  );
}
function md(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(We, i) ? We[i] : i;
}
function ba(i, e, t) {
  const n = t.global_entity, a = Ri(i, e, "light").filter((o) => o !== n), s = [...new Set(t.entities ?? (a.length === 1 ? a : []))].filter((o) => o !== n && Me("light", o)).map((o) => ({ id: o, global: !1 }));
  return Me("light", n) && s.unshift({ id: n, global: !0 }), s;
}
function Xo(i) {
  const e = Yo(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => ud.includes(t)),
      show_color: e.some((t) => fa.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function Qo(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? Yo(i.attributes.hvac_modes) : void 0, t = ie(i?.attributes.supported_features), n = (a) => t === void 0 ? void 0 : !!(t & a);
  return {
    modes: e,
    single: n(gi.targetTemperature),
    range: n(gi.targetRange),
    on: n(gi.turnOn),
    off: n(gi.turnOff)
  };
}
function gd(i, e, t) {
  const n = e.attributes, a = Xo(e), s = e.state === "on", o = s ? "Allumé" : "Éteint", r = i.readings?.power;
  if (V(r) && (t.power = s ? "on" : "off"), t.compactIcon = r?.icon && ve(r) ? r.icon : s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", s && i.show_indicator !== !1 && (t.indicator = ga(e)), Qe(
    t,
    we.power,
    r,
    o,
    o,
    s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const c = V(r) ? [s ? "off" : "on"] : ["on", "off"];
    for (const l of c)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (u) => u.state === l
      });
  }
  if (a?.show_brightness) {
    const c = ie(n.brightness), l = c === void 0 ? void 0 : Math.max(1, Math.round(c * 100 / 255));
    e.state === "on" && l !== void 0 && (ve(i.readings?.brightness) && (t.compactValue = `${l}%`), Qe(t, we.brightness, i.readings?.brightness, `${l} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: V(i.readings?.brightness) ? l : void 0
      }],
      confirmed: (u, d) => u.state === "on" && typeof d.brightness_pct == "number" && Math.abs((ie(u.attributes.brightness) ?? -255) - d.brightness_pct * 255 / 100) <= 1
    });
  }
  if (a?.show_color) {
    const c = fa.includes(String(n.color_mode)) ? Un(n.rgb_color) : void 0;
    e.state === "on" && c && Qe(t, we.color, i.readings?.color, $s(c)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: c && V(i.readings?.color) ? $s(c) : void 0
      }],
      confirmed: (l, u) => pd(l, u.rgb_color)
    });
  }
  if (a?.show_color_temperature) {
    const c = n.color_mode === "color_temp" ? ie(n.color_temp_kelvin) : void 0, l = Jo(
      "color_temp_kelvin",
      "Température de couleur (K)",
      V(i.readings?.color_temperature) ? c : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && c !== void 0 && Qe(t, we.color_temperature, i.readings?.color_temperature, `${c} K`), i.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (u, d) => u.state === "on" && u.attributes.color_mode === "color_temp" && u.attributes.color_temp_kelvin === d.color_temp_kelvin
    });
  }
}
function fd(i, e, t, n, a) {
  const s = n.attributes, o = kt(e), r = Qo(n), c = r.modes ?? [], l = r.range && (!r.single || n.state === "heat_cool" || ie(s.temperature) === void 0 && ie(s.target_temp_low) !== void 0 && ie(s.target_temp_high) !== void 0), u = r.single && n.state !== "heat_cool" && !l, d = typeof s.temperature_unit == "string" ? s.temperature_unit : i?.config?.unit_system?.temperature, h = (b) => {
    const y = ie(s[b]);
    return y === void 0 ? "Indisponible" : Vo(i, y, t, d);
  }, m = e.show_mode !== !1 && V(e.readings?.mode), f = e.show_target_temperature !== !1 && V(e.readings?.target_temperature);
  if (m || e.display || o.explicit) {
    const b = md(n.state), [y, w] = Ko(n.state);
    a.bandMode = { key: n.state, label: b, color: w }, a.compactIcon = y, m && (a.mode = a.bandMode, Qe(a, Ce.mode, e.readings?.mode, b, b, y));
  }
  if (e.show_current_temperature !== !1 && Qe(a, Ce.current_temperature, e.readings?.current_temperature, h("current_temperature")), (f || o.band_targets) && (l || u)) {
    const b = o.explicit || e.display ? o.band_targets : ve(e.readings?.target_temperature);
    b && n.state !== "off" && !l && ie(s.temperature) !== void 0 && (a.compactValue = h("temperature").replace(/\s/g, "")), b && n.state !== "off" && l && ie(s.target_temp_low) !== void 0 && ie(s.target_temp_high) !== void 0 && (a.compactRange = [h("target_temp_low").replace(/\s/g, ""), h("target_temp_high").replace(/\s/g, "")]), f && Qe(a, Ce.target_temperature, e.readings?.target_temperature, l ? `${h("target_temp_low")} – ${h("target_temp_high")}` : h("temperature"));
  }
  if (e.show_turn_on !== !1 && (!m || n.state === "off") && r.on && a.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (b) => b.state !== "off"
  }), e.show_turn_off !== !1 && (r.off || c.includes("off"))) {
    const b = r.off;
    a.commands.push({
      key: "off",
      label: "Arrêt",
      service: b ? "turn_off" : "set_hvac_mode",
      data: b ? void 0 : { hvac_mode: "off" },
      pressed: m ? n.state === "off" : void 0,
      confirmed: (y) => y.state === "off"
    });
  }
  for (const [b, y] of Object.entries(We))
    !c.includes(b) || e.modes?.[b] === !1 || a.commands.push({
      key: `mode_${b}`,
      label: y,
      service: "set_hvac_mode",
      data: { hvac_mode: b },
      pressed: m ? n.state === b : void 0,
      confirmed: (w) => w.state === b
    });
  if (e.show_setpoint !== !1 && (l || u)) {
    const b = ie(s.target_temp_step), w = (l ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: x, label: _ }) => Jo(
      x,
      d ? `${_} (${d})` : _,
      f ? s[x] : void 0,
      s.min_temp,
      s.max_temp,
      b !== void 0 && b > 0 ? b : "any"
    ));
    w.every((x) => x !== void 0) && a.commands.push({
      key: l ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: w.map((x) => ({ ...x, unit: d })),
      mode: n.state,
      confirmed: (x, _) => x.state === n.state && w.every(({ key: k }) => Math.abs((ie(x.attributes[k]) ?? 1 / 0) - Number(_[k])) < 1e-6)
    });
  }
}
function Bn(i, e, t = !1) {
  const n = [], a = (l, u, d = !1) => {
    const h = C(i?.states, u), m = i?.connected !== !1 && W(h) !== void 0 && (l !== "light" || h?.state === "on" || h?.state === "off"), f = h?.attributes.friendly_name, b = typeof f == "string" && f.trim() ? f : u, y = {
      id: u,
      domain: l,
      label: d ? `Éclairage global : ${b}` : b,
      available: m,
      readings: [],
      commands: []
    };
    m && h && (l === "light" && s && gd(s, h, y), l === "climate" && o && fd(i, o, e.metrics?.temperature?.precision ?? 1, h, y), (l === "light" ? s : o)?.enabled === !1 && (y.commands = [])), (!m || y.readings.length || y.commands.length || t && (d || l === "climate")) && n.push(y);
  }, { lighting: s, climate: o } = e;
  if (s && (s.enabled !== !1 || s.information) && Object.keys(we).some((l) => s[`show_${l}`] !== !1 || V(s.readings?.[l])))
    for (const { id: l, global: u } of ba(i, e.area, s)) a("light", l, u);
  const r = o?.auto_entity ? Ri(i, e.area, "climate") : [], c = o?.entity ?? (r.length === 1 ? r[0] : void 0);
  if (o && (o.enabled !== !1 || o.information) && Me("climate", c)) {
    const l = [
      o.show_mode !== !1 && V(o.readings?.mode),
      o.show_current_temperature !== !1 && V(o.readings?.current_temperature),
      o.show_target_temperature !== !1 && V(o.readings?.target_temperature),
      o.show_setpoint,
      o.show_turn_on,
      o.show_turn_off
    ];
    (kt(o).explicit || l.some((u) => u !== !1) || Object.keys(We).some((u) => o.modes?.[u] !== !1)) && a("climate", c);
  }
  return n;
}
function er(i, e, t) {
  const n = { ...i.data };
  for (const a of i.fields ?? []) {
    const s = e.get(a.key);
    if (!s?.trim()) return;
    if (a.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(s) || s === "#000000") return;
      n[a.key] = [1, 3, 5].map((o) => Number.parseInt(s.slice(o, o + 2), 16));
    } else {
      const o = Number(s), r = a.step === "any" ? 0 : (o - a.min) / a.step, c = a.key === t && o === a.value;
      if (!Number.isFinite(o) || o < a.min || o > a.max || !c && Math.abs(r - Math.round(r)) > 1e-6) return;
      n[a.key] = o;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function _s(i, e) {
  if (i.key !== "temperature" && i.key !== "range" || i.mode !== e.mode) return;
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const a of i.fields ?? []) {
    if (a.type !== "number" || a.value === void 0) return;
    let s = a.value;
    if (a.key === e.field) {
      if (s !== e.displayed) return;
      if (a.step === "any") s += e.direction * 0.5;
      else {
        const o = (s - a.min) / a.step, r = Math.round(o), c = Math.abs(o - r) <= 1e-6 ? r + e.direction : e.direction === 1 ? Math.ceil(o) : Math.floor(o);
        s = a.min + c * a.step;
      }
      s = Number(s.toFixed(8));
    } else n = a.key;
    t.set(a.key, String(s));
  }
  if (t.has(e.field)) return er(i, t, n);
}
function Wn(i, e, t, n, a) {
  return p`<select class="room-detail-picker" aria-label=${e} title=${e} ?disabled=${n}
    data-band-focus=${a ?? g}
    @change=${(s) => {
    s.stopPropagation();
    const o = s.currentTarget, r = o.value;
    o.value = "", i.some((c) => c.id === r) && t(r);
  }}>
    <option value="" selected disabled>Choisir une entité</option>
    ${i.map(({ id: s, label: o }) => p`<option value=${s}>${o === s ? o : `${o} · ${s}`}</option>`)}
  </select>`;
}
function Ht(i, e, t, n, a, s, o = e, r) {
  return i.length > 1 ? p`<span class=${`${a} room-detail-choice`} title=${o}>
    <span aria-hidden="true">${s}</span>${Wn(i, e, t, n, r)}
  </span>` : p`<button type="button" class=${a} aria-label=${e} title=${o}
    data-band-focus=${r ?? g}
    ?disabled=${n || !i.length} @click=${(c) => {
    c.stopPropagation(), c.detail <= 1 && i[0] && t(i[0].id);
  }}>${s}</button>`;
}
const bd = F`
  .room-detail-choice { position:relative; cursor:pointer }
  .room-detail-choice > [aria-hidden=true] { min-width:0; display:contents }
  select.room-detail-picker {
    opacity:0; cursor:pointer; position:absolute; inset:0; width:100%; height:100%; z-index:2;
  }
  .room-detail-choice:has(.room-detail-picker:focus-visible) {
    outline:2px solid var(--noctis-focus); outline-offset:-2px;
  }
`, vd = 12e3, yd = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function ks(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && C(
    C(i.services, e),
    t
  ));
}
class xd {
  constructor(e, t) {
    this.host = e, this.openDetails = t, e.addController(this);
  }
  host;
  openDetails;
  pending = /* @__PURE__ */ new Map();
  messages = /* @__PURE__ */ new Map();
  // Value is true only after a pointer gesture has actually edited the range.
  gestures = /* @__PURE__ */ new Map();
  hostDisconnected() {
    this.gestures.clear(), this.messages.clear();
    for (const [e, t] of this.pending)
      t.uncertain ? this.report(e, `${t.uncertain} Réponse du service en attente.`) : this.invalidate(e, t, "Carte déconnectée. Résultat non confirmé.");
  }
  updateStates(e) {
    for (const [t, n] of this.pending) {
      if (n.uncertain) continue;
      if (!e || e.connected === !1) {
        this.invalidate(t, n, "Connexion perdue. Résultat non confirmé.");
        continue;
      }
      const a = C(e.states, t);
      !a || W(a) === void 0 || (n.command.mode !== void 0 && a.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(a, n.data) && this.finish(t, n, "État confirmé."));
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
  async activate(e, t, n, a, s, o, r) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || o || !a || this.pending.has(t)) return;
    const c = s(), l = Bn(c, a).find((y) => y.id === t), u = l?.commands.find((y) => y.key === n);
    if (!l || !u || u.pressed || !c?.callService || !ks(c, l.domain, u.service)) return;
    const d = e.currentTarget.closest(".command");
    if (u.mode !== void 0 && !r && d?.getAttribute("data-mode") !== u.mode) return;
    const h = d?.querySelectorAll("input") ?? [], m = r ? _s(u, r) : er(u, new Map(Array.from(h, ({ name: y, value: w }) => [y, w])));
    if (!m) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const f = C(c.states, t);
    if (f && u.confirmed(f, m)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const b = {
      command: u,
      data: m,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, b, "État non confirmé dans le délai prévu."), vd)
    };
    this.pending.set(t, b), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(l.domain, u.service, m, { entity_id: t }, !1), this.pending.get(t) !== b) return;
      b.acknowledged = !0, b.uncertain ? this.finish(t, b, b.uncertain) : this.updateStates(s());
    } catch (y) {
      const w = T(y) && ["unauthorized", "forbidden", "permission_denied"].includes(String(y.code));
      this.finish(t, b, w ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
    }
  }
  feedback(e) {
    return { pending: this.pending.has(e), message: this.messages.get(e) };
  }
  command(e, t, n, a) {
    const { id: s, label: o } = e, r = this.pending.has(s), c = (d) => a(d, s, t.key), l = `${t.label} — ${o}`;
    if (!t.fields) {
      const d = e.domain === "climate" && t.key !== "on" ? Ko(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${l} title=${l}
        style=${d ? `--mode-accent:${d[1]}` : g}
        aria-pressed=${t.pressed === void 0 ? g : String(t.pressed)}
        aria-disabled=${r || t.pressed ? "true" : g}
        ?disabled=${n} @click=${c}>
        <ha-icon aria-hidden="true" .icon=${d?.[0] ?? `mdi:${yd[t.key] ?? "tune"}`}></ha-icon>
      </button>`;
    }
    const u = t.fields[0];
    if (u.type === "color") return p`<div class="command swatches">
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${u.key} .value=${ee(u.value ?? "#000000")}
          ?disabled=${n || r} @change=${c}>
      </label>
    </div>`;
    if (t.key === "brightness") {
      const d = `${s}:${t.key}`, h = this.gestures.has(d), m = () => {
        const f = this.gestures.get(d);
        this.gestures.delete(d), f === !1 && this.host.requestUpdate(), f === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      };
      return p`<label class="command slider">
        <input type="range" aria-label=${u.label} name=${u.key}
          min=${u.value === void 0 ? u.min - 1 : u.min} max=${u.max} step=${u.step}
          .value=${h ? le : ee(String(u.value ?? u.min - 1))}
          aria-valuetext=${h ? le : u.value === void 0 ? ee("À régler") : g}
          @pointerdown=${(f) => {
        f.isTrusted && f.isPrimary && f.button === 0 && this.gestures.set(d, !1);
      }}
          @pointerup=${m} @lostpointercapture=${m}
          @pointercancel=${() => {
        m(), this.host.requestUpdate();
      }}
          @blur=${m}
          @input=${(f) => {
        this.gestures.has(d) && this.gestures.set(d, !0);
        const b = f.currentTarget;
        b.valueAsNumber < u.min && (b.valueAsNumber = u.min), b.removeAttribute("aria-valuetext");
      }}
          @keydown=${(f) => {
        f.repeat && f.preventDefault();
      }}
          ?disabled=${n || r} @change=${(f) => {
        m(), c(f);
      }}>
      </label>`;
    }
    return t.fields.every((d) => d.type === "number" && d.value !== void 0) ? p`<div class="setpoints">${Se(t.fields, (d) => `${t.mode}:${d.key}`, (d) => {
      if (d.type !== "number" || d.value === void 0) return g;
      const h = d.value, m = d.key === "target_temp_low" ? "heat" : d.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", f = (b) => {
        const y = { field: d.key, mode: t.mode, displayed: h, direction: b }, w = `${b > 0 ? "Augmenter" : "Diminuer"} la ${d.label.toLowerCase()} — ${o}`, x = r || !_s(t, y);
        return p`<button type="button" aria-label=${w} title=${w} aria-disabled=${String(n || x)}
            @click=${(_) => {
          !n && !x && a(_, s, t.key, y);
        }}>
            ${b > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${m}>
          <div class="stepper">${f(-1)}<b title=${d.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(h)}°
          </b>${f(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? g}>
      ${t.fields.map((d) => d.type === "number" ? p`
        <label>
          <input type="number" aria-label=${d.label} name=${d.key} .value=${String(d.value ?? "")}
            min=${d.min} max=${d.max} step=${d.step} ?disabled=${n || r}
            @keydown=${(h) => {
      h.key === "Enter" && c(h);
    }}>
        </label>` : g)}
      <button type="button" title=${l} aria-label=${l}
        ?disabled=${n || r} @click=${c}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, a, s, o, r, c = !0) {
    const l = Math.max(1, Math.floor((a + 4) / 328)), u = Math.max(1, Math.floor((s + 1) / 42)), d = l * u, h = e.slice(0, d);
    d > 1 && e.length > d && e.at(-1)?.domain === "climate" && (h[d - 1] = e[e.length - 1]);
    const m = (a + 4) / Math.max(1, Math.min(l, h.length)) - 4, f = (w) => {
      const { id: x, label: _, commands: k } = w, v = t ? "" : this.messages.get(x), $ = _.startsWith("Éclairage global : ") ? "Éclairage" : _ === o ? w.domain === "light" ? "Lumière" : "Climat" : _, z = w === h.at(-1) && e.length > d ? e : [w];
      let A = m - 130;
      const S = [...k].sort((q, O) => +(O.key === "temperature") - +(q.key === "temperature")).filter(({ key: q }) => {
        if (q === "range" || q === "color_temperature") return !1;
        const O = q === "brightness" ? 90 : q === "temperature" ? 128 : 36;
        return A < O ? !1 : (A -= O, !0);
      });
      return p`<section class="equipment-item noctis-panel" aria-label=${_}
        style=${w.mode ? `--hvac:${w.mode.color}` : g}>
        <div class="caption">
          ${c ? p`<strong title=${_}>${$}</strong>` : Ht(
        z,
        z.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${_}`,
        this.openDetails,
        t,
        "caption-link",
        $
      )}
          ${w.available ? w.readings.filter((q) => q.inline).slice(0, 1).map(({ narrow: q, description: O, powerIcon: N }) => p`
               <span ?data-power=${!!N} ?data-hvac-reading=${!!w.mode}
                 title=${O} aria-label=${O}>${N ? p`
                <ha-icon aria-hidden="true" .icon=${N} ?data-lit=${N === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${O}</span>` : Te(q)}</span>`) : "Indisponible"}
        </div>
        ${Se(S, ({ key: q, mode: O }) => `${q}:${O}`, (q) => this.command(
        w,
        q,
        t || !ks(n, w.domain, q.service),
        r
      ))}
        <span role="status" class="sr-only">${v ?? ""}</span>
        ${c ? b(w, z) : g}
      </section>`;
    }, b = (w, x) => Ht(
      x,
      x.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${w.label}`,
      this.openDetails,
      t,
      c ? "more" : "caption-link",
      c ? x.length > 1 && e.length > d ? p`<b>+${e.length - d}</b>` : p`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails",
      t ? "Détails" : this.messages.get(w.id) ?? "Détails"
    ), y = m < 134 || s < 38;
    return p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
        style=${`--tracks:${y ? 1 : Math.min(l, h.length)}`}>
      ${y ? b(h[0], e) : Se(h, ({ id: w }) => w, f)}
    </div>`;
  }
}
const wd = F`
  .equipment {
    display:grid;
    grid-template-columns:repeat(var(--tracks),minmax(0,1fr));
    grid-auto-rows:minmax(0,1fr);
    gap:2px 4px;
    font-size:min(var(--noctis-text-size,12px),16px);
    min-width:0;
  }
  .equipment-item {
    position:relative; display:flex; align-items:center; gap:4px;
    min-width:0; border-radius:14px; padding-inline:9px 4px;
  }
  .caption { flex:1 1 80px; min-width:0; line-height:16px }
  .caption > * {
    display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
  }
  .caption-link { width:auto; min-width:32px; max-width:100%; padding-inline:4px; background:transparent }
  .caption > span { display:flex; gap:3px; align-items:center; font-size:min(14px,calc(var(--noctis-text-size,12px) * 11 / 12)) }
  .caption > span > * { overflow:hidden; text-overflow:ellipsis }
  button:where(:not(.lighting-lamp)), .palette, select, input {
    box-sizing:border-box; min-width:0; color:inherit; font:inherit; margin:0;
    background:var(--noctis-input-surface); border:0; border-radius:11px; accent-color:var(--noctis-focus);
  }
  button:where(:not(.lighting-lamp)), .palette {
    display:inline-flex; align-items:center; justify-content:center;
    cursor:pointer; padding:0; width:32px; height:32px; flex:none;
  }
  .more { background:transparent }
  ${Gi(F`.equipment > .more`)}
  .equipment > .more { width:100%; height:100%; overflow:clip }
  .equipment > .more ha-icon { --mdc-icon-size:min(var(--room-icon),75cqmin); --ha-icon-display-size:min(var(--room-icon),75cqmin) }
  button[aria-pressed=true]:where(:not(.lighting-lamp)) { box-shadow:inset 0 0 0 1px var(--noctis-focus) }
  @media (any-hover: hover) {
    :host(:not([noctis-touch])) button:hover:where(:not(.lighting-lamp)) { box-shadow:inset 0 0 0 1px var(--noctis-focus) }
  }
  button[aria-pressed=true]:where(:not(.lighting-lamp)) {
    background:color-mix(in srgb,var(--noctis-focus) 24%,var(--noctis-input-surface));
  }
  ha-card[data-background-opacity] .equipment :is(button:not(.caption-link,.more),select) {
    background:color-mix(in srgb,var(--noctis-input-surface) var(--noctis-background-opacity),transparent);
  }
  ha-card[data-background-opacity] .equipment button[aria-pressed=true]:not(.caption-link,.more) {
    background:color-mix(in srgb,color-mix(in srgb,var(--noctis-focus) 24%,var(--noctis-input-surface))
      var(--noctis-background-opacity),transparent);
  }
  .caption ha-icon { --mdc-icon-size:min(18px,calc(var(--noctis-icon-size,24px) * .625)); --ha-icon-display-size:var(--mdc-icon-size) }
  .caption:has([data-power]) { display:flex; align-items:center; gap:5px }
  .caption > [data-power] { flex:none; order:-1 }
  .caption [data-lit] { color:var(--noctis-focus) }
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
  :disabled:where(:not(.lighting-lamp)) { opacity:.62; cursor:default }
  :focus-visible, .palette:focus-within { outline:2px solid var(--noctis-focus); outline-offset:-2px }
  :host([noctis-touch]) :is(:focus,.palette:focus-within) { outline:none }
  :host([noctis-touch]) button[aria-pressed] { box-shadow:none }
  .equipment .room-detail-choice {
    width:32px; height:32px; flex:none; display:grid; place-items:center;
  }
  .equipment > .room-detail-choice { width:100%; height:100% }
`, zs = 184, $d = { up: -45, down: 45, steady: 0 };
function fn(i, e = !1) {
  const t = Vi(i) ?? 24;
  return Math.ceil(e ? Math.min(21, t * 0.7) : Math.min(18, t * 14 / 24)) + 2;
}
function As(i) {
  return p`<span class="trend" data-trend=${i} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${$d[i]} 12 12)`}/>
    </svg>
  </span>`;
}
class _d extends X {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  moreInfo = (e) => {
    e && this.isConnected && !this.inEditor() && Ue(this, e);
  };
  panel = new xd(this, this.moreInfo);
  temperatureTrend = new Oi(() => this.requestUpdate());
  humidityHistory = new Oi(() => this.requestUpdate());
  config;
  compact = !1;
  measuredWithLegacyTrend = !1;
  hold;
  cancelTap = !1;
  pressed;
  shortcuts = [];
  bandWidths = {};
  headingWidth = 0;
  focusedBandItem;
  homeAssistant;
  signature;
  viewportSize;
  viewportBlockInsets = 0;
  observer;
  static getConfigElement() {
    return document.createElement(Pn);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Fn, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = Jl(e), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = Bn(void 0, this.config).filter((n) => n.domain === "climate" || n.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold(), this.compact = wi(this.config), this.toggleAttribute("noctis-compact", this.compact), this.requestUpdate("config", t), this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  get lightMeasureColors() {
    return mo(this.homeAssistant?.themes?.darkMode, !1, this.config?.background_opacity);
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant, n = e.lighting || e.climate ? Bn(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const a = C(t?.areas, e.area), s = Dt(t?.areas, e.area), o = e.name?.trim(), r = e.show_name === !1 ? void 0 : o || s || "Pièce", c = _i(t, e.area), l = bt(e), u = e.illumination && e.illumination !== "none", d = e.color_icon ?? e.lighting?.show_indicator ?? !0, h = e.lighting || l === "light" || u || d ? ba(t, e.area, e.lighting ?? {}) : [], m = e.lighting?.global_entity && e.lighting.entities === void 0 ? h.filter((v) => v.global) : h, f = h[0]?.id, b = C(t?.states, f), y = b?.attributes.icon, w = l === "area" ? a?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof y == "string" && y.trim() ? y : C(t?.entities, f)?.icon || void 0 : void 0, x = ld(t, m.map(({ id: v }) => v)), _ = {
      presentation: e.presentation ?? Fn,
      title: r,
      area: e.show_area !== !1 && s !== r ? s : void 0,
      icon: w,
      iconEntity: l === "light" && !w ? b : void 0,
      hasLightIconSlot: l === "light" && !!f,
      iconOn: d && x.power > 0,
      iconColor: d && x.power > 0 ? x.color : void 0,
      illumination: u ? x : void 0,
      metrics: Xl(e).flatMap((v) => {
        const $ = e.metrics?.[v.key], z = [], A = Hn(t, v, $, a, c, z);
        if ($?.active_only && !A.active) return [];
        if ($?.opening_visibility === "open" && A.opening !== "open") return [];
        const S = this.compact && !$?.content && (!$?.mode || $.mode === "auto"), q = S ? {
          ...$,
          content: "icon",
          mode: v.key === "temperature" ? "value" : "auto"
        } : $;
        S && v.key === "humidity" && !$?.icon && !A.unavailable && (A.icon = "mdi:water-outline");
        const O = A.value, N = C(t?.states, z[0]), D = e.history?.color_values && v.domain === "sensor" && N && !A.unavailable ? vc(
          e.history,
          v.key,
          N.state,
          N.attributes.unit_of_measurement,
          this.lightMeasureColors
        ) : void 0, M = `${v.label} : ${O}`;
        if (this.compact && v.domain === "sensor" && !A.unavailable) {
          A.value = A.compactValue = A.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const $e = v.key === "humidity" && C(t?.states, z[0]);
          $e && $e.attributes.unit_of_measurement === "%" && (A.value = A.compactValue = `${Math.round(Number($e.state))}%`);
        }
        const L = v.key === "humidity", U = v.key === "temperature" ? $?.precision ?? 1 : 0, G = `−88${U ? `,${"8".repeat(U)}` : ""}`;
        let se = N?.attributes.unit_of_measurement;
        v.key === "temperature" && z[0] && (typeof se == "string" ? this.lastTemperatureUnit = { id: z[0], unit: se } : A.unavailable && this.lastTemperatureUnit?.id === z[0] ? se = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const ne = L ? "100%" : `${G}${se === "K" ? " K" : se === "°F" ? "°F" : "°"}`, ue = this.compact ? ji(v, {
          ...A,
          icon: v.icon,
          statusIcon: void 0,
          value: v.domain === "sensor" ? ne : "Indisponible",
          compactValue: v.domain === "sensor" ? ne : "Indisp."
        }, q, !0) : void 0;
        return [{
          ids: z,
          field: v.field,
          description: M,
          value: A.unavailable ? void 0 : O,
          comfort: D,
          opening: A.opening,
          console: $?.mode === "console",
          variants: ji(v, A, q, this.compact),
          sizing: ue
        }];
      })
    };
    if (this.compact) {
      const v = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      _.metrics.sort(($, z) => v.findIndex((A) => A === $.field) - v.findIndex((A) => A === z.field));
    }
    for (const v of Bo(t, e)) {
      const { status: $, icon: z, label: A, description: S } = cd(t, v);
      v.visibility === "open" && $ === "closed" || _.metrics.push({
        field: `opening:${v.entity}`,
        ids: [v.entity],
        description: `${A} : ${S}`,
        opening: $,
        legacyGroup: v.legacy_group,
        variants: [{ kind: "icon", icon: z }]
      });
    }
    if (!this.compact && _.metrics.some((v) => v.legacyGroup)) {
      const v = ($) => {
        const z = fe.findIndex((A) => A.field === $.field || A.key === $.legacyGroup);
        return z === -1 ? fe.length : z;
      };
      _.metrics.sort(($, z) => v($) - v(z));
    }
    const k = JSON.stringify(_);
    k !== this.signature && (this.signature = k, this.compact || (this.measuredLayout = void 0), this.room = _);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || zs) / 50;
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
    this.observeViewport();
  }
  willUpdate() {
    this.focusedBandItem = this.shadowRoot?.activeElement?.dataset.bandFocus;
  }
  updated(e) {
    e.has("config") && this.observeViewport(), this.syncTrend();
    const t = this.hasAttribute("noctis-compact") && !!this.renderRoot.querySelector(".band[data-two-rows]");
    if (this.toggleAttribute("noctis-narrow", t), t) {
      const n = `${this.viewportBlockInsets}px`;
      this.style.getPropertyValue("--noctis-band-insets") !== n && this.style.setProperty("--noctis-band-insets", n);
    }
    (e.has("room") || e.has("controls") || e.has("config") || this.measuredWithLegacyTrend !== (!this.compact && !!this.temperatureTrend.direction)) && this.measureLayout(), this.focusedBandItem && !this.shadowRoot?.activeElement && (this.renderRoot.querySelector(`[data-band-focus="${CSS.escape(this.focusedBandItem)}"]`) ?? this.renderRoot.querySelector(".band :is(.more,.console-access,[data-domain], [data-opening-entity])"))?.focus({ preventScroll: !0 });
  }
  syncTrend() {
    const e = this.config, t = e?.history;
    for (const n of ["temperature", "humidity"]) {
      const a = n === "temperature" && fs(e), s = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, o = n === "temperature" ? this.temperatureTrend : this.humidityHistory, r = (a || s) && ve(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((c) => c.field === `show_${n}`)?.ids[0] : void 0;
      o.sync(this.homeAssistant, r, s, a);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: a, scale: s } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!a || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return g;
    const o = n.coloring === "comfort" && s ? yc(n, e, s, this.lightMeasureColors) : void 0, r = `comfort-${e}`, c = t?.trace !== void 0, l = o ? `url(#${r})` : "currentColor";
    return p`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${c} data-half=${t?.half ?? g}
      style=${Z({
      color: n[`${e}_color`],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${c ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${o ? vt`<defs><linearGradient id=${r} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${c ? t.height : 100}>
        ${o.map((u) => vt`<stop offset=${u.offset} stop-color=${u.color}/>`)}
      </linearGradient></defs>` : g}
      <path d=${t?.trace ?? a} vector-effect="non-scaling-stroke" stroke=${l} stroke-linecap="round"
        stroke-width=${c ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!c && o && t && e === "humidity" && n.temperature !== !1 ? "7 3" : g}/>
      ${t?.terminal ? vt`<path class="history-terminal" d=${t.terminal.path} stroke=${l} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : g}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!go(n?.style)) return g;
    const { padding: a, rows: s, side: o, size: r, widths: c } = e, l = s.map((x) => {
      const _ = x.filter((k) => k !== "title");
      return _.reduce((k, v) => k + c.get(v), 0) + Math.max(0, _.length - 1) * 3;
    }), u = n?.width === "indicators", d = o ? r : t.width, h = u ? Math.max(...l) : n?.width === "card" ? t.width : d, m = o ? t.height : r;
    if (h <= 0 || m <= 0) return g;
    const f = u ? a : void 0, b = n?.layout === "split", y = (m - (s.length * 47 - 3)) / 2;
    let w;
    return ["temperature", "humidity"].map((x) => {
      const _ = { width: h, height: b ? m / 2 : m, inset: f };
      b && (_.half = x === "temperature" ? "top" : "bottom");
      const { path: k } = x === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[x] !== !1 && k) {
        let v = this.historySignatures.get(x);
        (v?.path !== k || v.width !== h || v.height !== _.height) && (v = { path: k, width: h, height: _.height, drawing: $c(k, h, _.height, x, this.ownerDocument) }, this.historySignatures.set(x, v)), _.trace = v.drawing.trace;
        const $ = Math.min(v.drawing.x, h - 4), z = v.drawing.y, A = z + (_.half === "bottom" ? _.height : 0), S = h - $ + (f ?? 0), q = u ? a + $ : d - S, O = (D) => s.some((M, L) => {
          const U = y + L * 47, G = M.includes("title") ? d - a : a + l[L];
          return A + 5 > U && A - 5 < U + 44 && D + 5 > a && D - 5 < G;
        }), N = w && Math.abs($ - w.x) < 10 && Math.abs(A - w.y) < 10;
        if ($ >= 4 && z >= 4 && z <= _.height - 4) {
          const D = !(N && w?.ltr) && !O(S), M = !(N && w?.rtl) && !O(q);
          if (D || M) {
            const L = x === "humidity" ? fo($, z, 3) : `M${$ - 1} ${z + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            _.terminal = { path: L, ltr: D, rtl: M }, w = { x: $, y: A, ltr: D, rtl: M };
          }
        }
      }
      return this.graph(x, _);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((a) => {
      if (this.observer === n) {
        for (const { target: s, contentRect: { width: o, height: r }, borderBoxSize: c, contentBoxSize: l } of a)
          if (s === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), s === e) {
            const u = Math.max(0, (c[0]?.blockSize ?? r) - (l[0]?.blockSize ?? r));
            (o !== this.viewportSize?.width || r !== this.viewportSize.height || u !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: o, height: r }, this.viewportBlockInsets = u;
          }
        this.measureLayout();
      }
    });
    this.observer = n, n.observe(e), n.observe(t, { box: "border-box" });
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: n, area: a } = this.room;
    this.measuredWithLegacyTrend = !this.compact && !!this.temperatureTrend.direction;
    const s = this.renderRoot.querySelectorAll(".measure-strip .metric-body:not([data-emphasis])");
    let o = 0;
    const r = e.map((x) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: x.variants.map((_) => s[o++].offsetWidth + 1 + (this.measuredWithLegacyTrend && this.trendFor(x) && (_.value || _.kind === "icon") ? fn(this.config?.icon_size) + (_.value ? 0 : 2) : 0))
    }));
    if (this.compact) {
      const x = Object.fromEntries(e.map(({ field: v }, $) => [v, r[$].widths])), _ = Object.fromEntries(["show_temperature", "show_humidity"].map((v) => [
        v,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${v}]`)].map(($) => $.offsetWidth + 1)
      ])), k = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (k !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(x) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(_)) && (this.headingWidth = k, this.bandWidths = x, this.emphasisWidths = _, this.requestUpdate());
      return;
    }
    const { width: c, height: l } = this.viewportSize, u = l - 2 * Q.padding, d = this.controls?.length ?? 0, h = (n ? Q.titleHeight + Q.gap : 0) + (e.length ? Q.metricHeight + Q.gap : 0), m = Math.max(1, Math.floor((u - h + 1) / 42)), f = Math.max(1, Math.floor((c - 4) / 328)), b = d && c > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      u,
      c < 142 ? 40 : Math.min(m, Math.ceil(d / f)) * 42 - 1
    ))) : 0, y = l - (b ? b + Q.gap : 0);
    this.equipmentHeight !== b && (this.equipmentHeight = b);
    const w = sd({ width: c, height: y }, r, t, !!n, !!a);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(w) && (this.measuredLayout = w);
  }
  inEditor() {
    return ye(this);
  }
  trendFor(e) {
    if (e.field === "show_temperature" && e.value && fs(this.config))
      return this.temperatureTrend.direction;
  }
  cancelHold() {
    this.hold !== void 0 && clearTimeout(this.hold), this.hold = void 0;
  }
  detailTargets(e) {
    return [...new Set(e)].map((t) => {
      const n = C(this.homeAssistant?.states, t), a = C(this.homeAssistant?.entities, t), s = n?.attributes.friendly_name;
      return { id: t, label: a?.name ?? (typeof s == "string" && s.trim() ? s : t) };
    });
  }
  climateContents(e) {
    const t = this.config?.climate ?? {}, n = kt(t), a = (e.mode?.key === "auto" || e.mode?.key === "heat_cool") && e.compactRange && e.readings.some((b) => b.kind === "mode" && b.inline && b.automatic) && e.readings.some((b) => b.kind === "setpoint" && b.inline && b.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || a)) return;
    const s = e.bandMode, o = n.band_icon, r = n.band_name ? s?.key === "heat_cool" ? "Chaud / froid" : s?.label ?? "Indisponible" : "", c = n.band_targets ? e.compactRange : void 0, l = n.band_targets ? e.compactValue : void 0, u = Math.max(l?.length ?? 0, ...c?.map((b) => b.length) ?? []), d = u ? 8 * u + (c ? 31 : 9) : 0, h = r ? r.length * 8 + 8 : 0, m = Math.max(44, (o ? 25 : 0) + h + d + 6), f = c ? p`<span class="band-dual" aria-hidden="true">${c.map((b, y) => p`
      <span data-tone=${y ? "cool" : "heat"}><ha-icon .icon=${pa(y ? "cool" : "heat")}></ha-icon>${b}</span>`)}</span>` : l ? p`<span>${l}</span>` : g;
    return { icon: o, name: r, targets: f, width: m, targetWidth: d, nameWidth: h, mode: s };
  }
  shortcut(e, t, n, a = !0, s = !1, o = !1) {
    const { id: r, domain: c, commands: l, label: u, compactIcon: d, indicator: h, compactValue: m, compactRange: f, power: b } = e, y = l.filter((I) => I.key === "on" || I.key === "off"), w = a && c === "light" && y.length > 0 && !this.config?.lighting?.tap_details, x = () => this.moreInfo(r), { pending: _, message: k } = this.panel.feedback(r), v = w ? y.length === 1 ? y[0].label : "Marche / arrêt" : "Détails", $ = w ? C(this.homeAssistant?.states, r)?.state : void 0, z = `${v}:${$ ?? ""}`, A = e.readings.filter((I) => I.inline), S = s ? void 0 : A.find((I) => I.kind === "mode"), q = A.find((I) => I.kind === "setpoint"), O = this.climateContents(e), N = O ? O.mode : S ? e.mode : void 0, D = S?.automatic, M = A.some((I) => I.kind === "power") && b ? b === "on" ? "Allumé" : "Éteint" : void 0, L = m ?? f?.join(" – "), U = [`${v} — ${n?.title ?? u}`, N?.label ?? M, L].filter(Boolean).join(" · "), G = e.available ? c === "climate" && !S && !O ? "mdi:thermostat" : d ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", se = t && q?.automatic ? f : void 0, ne = S && !D ? t ? S.normal : S.narrow : void 0, ue = !s && (c === "light" || !ne && (!t || !q || !!S)), $e = (I, oe) => {
      const pe = I.getBoundingClientRect();
      return oe.clientX >= pe.left && oe.clientX < pe.right && oe.clientY >= pe.top && oe.clientY < pe.bottom;
    }, oi = p`<button class="shortcut" type="button" data-domain=${c} data-band-focus=${r}
      style=${Z({ "--lamp": n ? this.room?.iconColor : h, "--hvac": N?.color })}
      ?data-on=${n ? n.on : !!h}
      data-hvac-mode=${N?.key ?? g}
      ?data-selected=${!!O}
      ?data-setpoint-slot=${!O && t && c === "climate" && !ne && (S || !e.available) && !(se && D)}
      data-light-state=${b ?? g}
      title=${k ?? U}
      aria-label=${U} aria-busy=${String(_)} ?disabled=${this.inEditor()}
      @pointerdown=${(I) => {
      if (this.cancelHold(), this.cancelTap = !I.isPrimary || I.button !== 0, this.pressed = I.isTrusted && !this.cancelTap ? { target: I.currentTarget, action: z } : void 0, this.cancelTap || !I.isTrusted) return;
      const oe = I.currentTarget;
      oe.setPointerCapture(I.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold();
        const pe = c !== "light" || !this.config?.lighting?.disable_hold;
        oe.isConnected && $e(oe, I) && pe && x();
      }, 500);
    }}
      @pointermove=${(I) => {
      this.hold && !$e(I.currentTarget, I) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(I) => {
      $e(I.currentTarget, I) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(I) => {
      this.cancelTap && I.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(I) => I.preventDefault()}
      @keydown=${(I) => {
      (I.key === "ArrowDown" || I.key === "ContextMenu") && (I.preventDefault(), x()), I.repeat && I.preventDefault();
    }}
      @click=${(I) => {
      I.stopPropagation();
      const oe = this.pressed?.target === I.currentTarget && this.pressed?.action === z;
      if (this.pressed = void 0, !I.isTrusted || I.detail && (this.cancelTap || !oe) || this.inEditor()) return;
      if (!w) {
        I.detail <= 1 && x();
        return;
      }
      const pe = C(this.homeAssistant?.states, r)?.state;
      pe !== "on" && pe !== "off" || this.panel.activate(
        I,
        r,
        pe === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${O ? p`
          ${O.icon ? p`<ha-icon aria-hidden="true" .icon=${G}></ha-icon>` : g}
          ${O.name && (t || !O.icon && !O.targetWidth) ? p`<span>${O.name}</span>` : g}
          ${t || o || !O.icon ? O.targets : g}` : p`
        ${n ? n.icon : ue && !(se && D) ? p`<ha-icon aria-hidden="true"
          .icon=${_ ? "mdi:clock-outline" : G}></ha-icon>` : g}
        ${ne ? Te(ne, !1, " :") : g}
        ${t && D && N?.key === "off" ? p`<span>${N.label}</span>` : g}
        ${se ? p`<span class="band-dual" aria-hidden="true">${se.map((I, oe) => p`
          <span data-tone=${oe === 0 ? "heat" : "cool"}>${I}</span>`)}</span>` : t && q && L ? q.automatic ? p`<span>${L}</span>` : Te(q.normal, !1, " :") : g}
        ${t && c === "climate" ? A.filter((I) => I.kind === "equipment-temperature" && !I.automatic).map((I) => Te(I.normal, !1, " :")) : g}`}
    </button>`;
    return ro(r, c === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== g}>
       ${oi}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : g}
    </div>` : oi);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: a, power: s } = e, o = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return g;
    if (o) return p`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${s === "on" ? a ?? "Allumé" : s === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(h) => {
      h.detail <= 1 && this.moreInfo(t);
    }}>
      ${o !== "value" ? p`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : g}
      ${o !== "icon" ? a ?? (s === "on" ? "On" : s === "off" ? "Off" : "—") : g}</button>`;
    const r = e.readings.filter((h) => h.inline), c = r.some((h) => h.kind === "brightness"), l = r.filter((h) => h.kind === "brightness" || !h.automatic || h.kind === "power" && !c), u = !e.available && (ve(this.config?.lighting?.readings?.power) || ve(this.config?.lighting?.readings?.brightness)), d = s === "on" ? "Allumé" : s === "off" ? "Éteint" : void 0;
    return l.length || u ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, d, a].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(h) => {
      h.detail <= 1 && this.moreInfo(t);
    }}>${l.map((h) => h.automatic ? h.kind === "brightness" ? a : d : Te(h.normal, !1, " :"))}${u ? "Indisp." : g}</button>` : g;
  }
  renderBand(e, t, n) {
    const a = this.controls ?? [], s = a.filter((E) => E.domain === "climate" ? t.climate?.information !== !1 : E.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), o = a.filter((E) => E.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && o.length === 1 && s.push(o[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !s.some((E) => E.domain === "light") ? a.find((E) => E.domain === "light") : void 0;
    r && s.unshift(r);
    const c = a, l = s.find((E) => E.domain === "light"), u = this.inEditor(), d = [], h = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), f = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : g, b = !!t.room_icon || bt(t) === "none", y = !e.icon && !e.iconEntity, w = !e.title && !e.area && l && b && y ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, x = [e.title, e.area].filter(Boolean).join(" · ") || w || (t.room_icon && f !== g ? l?.label || "Pièce" : ""), _ = l ? this.lightReadingShortcut(l) : g;
    if (!l && t.lighting?.information && o.length > 1 && ve(t.lighting.readings?.power)) {
      const E = o.filter((K) => K.power === "on").length, R = t.lighting.display ?? "both", H = R === "both" ? 68 : 44;
      d.push({ key: "light-reading", minimum: H, width: H, priority: 5, render: () => Ht(o, "Détails des éclairages", this.moreInfo, u, "brightness-shortcut", p`
          ${R !== "value" ? p`<ha-icon .icon=${E ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : g}
          ${R !== "icon" ? o.every((K) => K.available) ? `${E}/${o.length}` : "—" : g}`) });
    }
    const k = s.find((E) => E.domain === "climate"), v = t.climate?.hide_icon_when_off === !0 && k?.available === !0 && C(this.homeAssistant?.states, k.id)?.state === "off", $ = n.width < 225 ? 58 : f !== g ? 84 : 62, z = f === g ? 16 : 19 + Math.min(36, Vi(t.icon_size) ?? 24);
    x && d.push({
      key: "title",
      minimum: $,
      width: $,
      priority: 1,
      preferred: Math.max($, this.headingWidth + z),
      fallback: !!l,
      render: () => {
        const E = p`<div class="identity" ?data-icon-pending=${w && e.hasLightIconSlot}
        title=${x}>
        ${e.title ? p`<h2>${e.title}</h2>` : g}
        ${e.area ? p`<div class="area">${e.area}</div>` : g}
        ${w ? p`<span>${w}</span>` : g}
      </div>`;
        return l ? this.shortcut(
          l,
          !1,
          { contents: E, icon: f, on: e.iconOn, title: x },
          !r
        ) : p`<div class="static-identity" ?data-on=${e.iconOn}>
          ${f}
          ${E}
        </div>`;
      }
    });
    for (const E of e.metrics) {
      const { ids: R, description: H, variants: K, field: j } = E, ae = this.bandWidths[j];
      if (E.console || !ae || !R.length && !E.value) continue;
      const he = this.trendFor(E), te = K.map((Y, _e) => ({ variant: Y, index: _e, width: Math.max(44, ae[_e]), trend: void 0 })), Ct = he ? [
        ...te.flatMap(({ variant: Y, index: _e }) => Y.value || Y.kind === "icon" ? [{ variant: Y, index: _e, width: Math.max(44, ae[_e] + fn(t.icon_size) + 1), trend: he }] : [])
      ] : te, Ge = () => Ct.find((Y) => Y.width <= pe.get(j)), Ne = j === "show_temperature" || j === "show_humidity";
      Ne && h.set(j, () => {
        const Y = Ge();
        return (this.emphasisWidths[j]?.[Y.index] ?? 1 / 0) + (Y.trend ? fn(t.icon_size, !0) : 0);
      });
      const rt = Ct.map((Y) => Y.width), ri = he === "up" ? "en hausse" : he === "down" ? "en baisse" : "stable";
      d.push({
        key: j,
        minimum: Math.min(...rt),
        width: rt[0],
        alternatives: rt,
        priority: j === "show_temperature" ? 2 : j === "show_humidity" ? 4 : j === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: Y, trend: _e } = Ge(), hr = Ne && !E.value && !!Y.value, St = this.detailTargets(R), De = St.length > 1, xa = De ? bs`span` : bs`button`;
          return td`
          <${xa} type=${De ? g : "button"} data-metric=${j} data-band-focus=${De ? g : j}
            class=${De ? "metric room-detail-choice" : "metric"} data-opening=${E.opening ?? g}
            ?data-ambient-unavailable=${Ne && !E.value}
            style=${Z({ "--measure-color": E.comfort })}
            data-opening-entity=${j.startsWith("opening:") ? R[0] : g}
           title=${_e ? `${H} · Tendance ${ri}` : H}
          data-variant=${Y.kind}
           aria-label=${De ? g : _e ? `${H} · Tendance ${ri}` : H}
           ?disabled=${!De && (u || !St.length)}
           @click=${(pr) => {
            !De && pr.detail <= 1 && St[0] && this.moreInfo(St[0].id);
          }}>
           <span class="metric-body" ?data-emphasis=${m.has(j)} aria-hidden="true">
             ${hr ? p`<span class="value ambient-unavailable">Indisp.</span>` : Te(Y, !1, "", Ne, _e ? As(_e) : void 0)}
           </span>
           ${Y.value && j === "show_temperature" ? this.graph("temperature") : Y.value && j === "show_humidity" ? this.graph("humidity") : g}
           ${De ? Wn(St, H, this.moreInfo, u, j) : g}
        </${xa}>`;
        }
      });
    }
    for (const E of s) {
      if (E === l && x) continue;
      const R = E === k && v, H = this.climateContents(E);
      if (H) {
        const { icon: te, name: Ct, width: Ge, targetWidth: Ne } = H;
        if (R || !te && !Ct && !Ne) continue;
        const rt = Ge - H.nameWidth;
        d.push({
          key: "climate",
          width: Ge,
          minimum: te ? 44 : Math.max(44, Ne || Ge),
          alternatives: te && Ct && Ne ? [Ge, rt] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (ri) => this.shortcut(E, ri, void 0, !1, !1, D.widths.get("climate") === rt)
        });
        continue;
      }
      const K = E.readings.some((te) => te.inline && (te.kind === "setpoint" && (E.compactValue || E.compactRange) || te.kind === "equipment-temperature" && !te.automatic));
      if (R && !K) continue;
      const j = E.domain === "light" ? _ !== g : R ? K : t.climate?.show_target_temperature !== !1 && ve(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && ve(t.climate.readings.current_temperature), ae = E.domain === "climate" && E.readings.some((te) => te.inline && !te.automatic), he = ae || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      d.push({
        key: E.domain,
        minimum: R ? he : 44,
        width: j ? E.domain === "climate" ? he : 106 : 44,
        priority: E === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !R,
        render: (te) => this.shortcut(E, te && j || ae, void 0, E !== r, R)
      });
    }
    if (x && _ !== g) {
      const E = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((R) => ve(R) && (R.content || R.mode && R.mode !== "auto")) ? 106 : 62;
      d.push({
        key: "light-reading",
        minimum: E,
        width: E,
        priority: 7,
        render: () => _
      });
    }
    const A = e.metrics.some((E) => E.console);
    if (!d.length && !c.length && !A) return g;
    const q = l && !u ? this.panel.feedback(l.id).message : void 0, O = this.detailTargets([...c.map((E) => E.id), ...e.metrics.flatMap((E) => E.ids)]);
    O.length && t.show_more !== !1 && d.push({
      key: "more",
      minimum: 44,
      width: 44,
      priority: 0,
      fallback: !0,
      render: () => Ht(O, "Détails de la pièce et des équipements", this.moreInfo, u, "more", "…", void 0, "more")
    });
    const N = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((E) => E.field.startsWith("opening:"))) {
        const E = ["title", ...Rn(t, !x), "more", "console"], R = new Map(
          e.metrics.filter((j) => j.legacyGroup).map((j) => [j.field, j.legacyGroup])
        ), H = (j) => {
          if (j === "light" || j === "light-reading") return "lighting";
          const ae = j.startsWith("opening:") ? R.get(j) ?? "openings" : j.startsWith("show_") ? j.slice(5) : j, he = t.indicator_order;
          return jn(ae) && he?.includes("openings") && !he.includes(ae) ? "openings" : ae;
        }, K = (j) => {
          const ae = H(j), he = R.get(j) ?? j.slice(5);
          return E.indexOf(ae) * 3 + (ae !== "openings" || he === "doors" ? 0 : he === "windows" ? 1 : 2);
        };
        d.sort((j, ae) => K(j.key) - K(ae.key));
      }
      return ys(n, t.band, d, !1);
    };
    let D = N();
    if (v && k && !kt(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !D.widths.has("climate") && t.show_more === !1 && !(l && D.widths.has(x ? "title" : "light"))) {
      const E = d.findIndex((H) => H.key === "climate"), R = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${k.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${u}
          @click=${(H) => {
          H.detail <= 1 && this.moreInfo(k.id);
        }}>Climat</button>`
      };
      E >= 0 ? d.splice(E, 1, R) : d.push(R), D = N();
    }
    const M = l && l !== r && !t.lighting?.tap_details && l.commands.some((E) => E.key === "on" || E.key === "off"), L = l && D.widths.has(x ? "title" : "light") && (!M || !t.lighting?.disable_hold), U = D.widths.has("light-reading"), G = o.some((E) => l ? E !== l || !(L || U) : !U), se = !D.widths.has("climate") && c.some((E) => E.domain === "climate");
    if (t.show_more === !1 && (A || G || se)) {
      const E = this.detailTargets([
        ...e.metrics.filter((R) => R.console).flatMap((R) => R.ids),
        ...c.map((R) => R.id)
      ]);
      E.length && d.push({
        key: "console",
        minimum: 44,
        width: 72,
        priority: A ? -1 : 0,
        fallback: !0,
        render: (R) => Ht(
          E,
          A ? "Ouvrir la console de la pièce" : "Fiches des équipements",
          this.moreInfo,
          u,
          "console-access",
          R ? "Détails" : "Infos",
          void 0,
          "console"
        )
      }), D = N();
    }
    const { side: ne, overlay: ue, padding: $e, blockPadding: oi, size: I } = D, oe = t.band !== "side" && n.width >= 225 && ys({ width: n.width, height: 104 }, t.band, d, !1).rows.length === 2, pe = new Map(D.widths);
    for (const E of D.rows) {
      let R = (ne ? I : n.width) - 2 * $e - 3 * (E.length - 1) - E.reduce((H, K) => H + (K === "title" ? d.find((j) => j.key === K).preferred : D.widths.get(K)), 0);
      for (const H of ["show_temperature", "show_humidity"]) {
        if (!E.includes(H)) continue;
        const K = D.widths.get(H), j = Math.max(0, (h.get(H)?.() ?? 1 / 0) - K);
        j <= Math.max(0, R) && (m.add(H), D.widths.set(H, K + j), R -= j);
      }
    }
    const ya = (E) => {
      const R = d.find((K) => K.key === E), H = D.widths.get(E);
      return p`<div class=${E === "title" ? "band-identity" : "cell"} data-band-group=${E}
        style=${Z({ width: `${H}px` })}>${R.render(H === R.width)}</div>`;
    };
    return p`
       ${D.rows.length ? p`<div class="band" ?data-side=${ne} ?data-overlay=${ue}
        ?data-two-rows=${oe}
        style=${Z({
      "--lamp": e.iconColor,
      width: ne ? `${I}px` : void 0,
      height: ne ? void 0 : `${I}px`,
      padding: `${oi}px ${$e}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(D, n)}
        ${D.rows.map((E) => {
      const R = E.filter((H) => H !== "title");
      return p`<div class="band-row">
            ${E.includes("title") ? ya("title") : g}
            ${R.length ? p`<div class="band-indicators">${Se(R, (H) => H, ya)}</div>` : g}
          </div>`;
    })}
        <span class="sr-only" role="status">${q}</span>
       </div>` : g}
    `;
  }
  render() {
    const e = this.room, t = this.measuredLayout, n = this.equipmentHeight && this.controls?.length ? this.equipmentHeight : 0;
    return nt("Noctis Room Card", p`
      ${e?.illumination && this.config ? p`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} data-direction=${this.config.illumination_direction ?? "horizontal"} style=${Z({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : g}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : g}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? p`<div class="heading-probe" style=${Z({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? p`<b>${e.title}</b>` : g}${e.area ? p`<small>${e.area}</small>` : g}
          </div>` : g}
          ${e?.metrics.map(({ field: a, variants: s, sizing: o }) => (o ?? s).map((r) => p`
            <div class="metric-body" data-probe-metric=${a}>${Te(r, !0)}</div>
            ${this.compact && (a === "show_temperature" || a === "show_humidity") ? p`<div class="metric-body" data-emphasis data-probe-metric=${a}>${Te(r, !0, "", !0)}</div>` : g}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" ?data-readonly=${this.inEditor()} style=${Z({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + Q.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : g}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : g}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${Z({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: a, variant: s }) => {
      const o = e.metrics[a], r = o.variants[s], c = this.trendFor(o), l = o.field === "show_temperature" || o.field === "show_humidity";
      return p`
                   <li class="metric noctis-panel" data-metric=${o.field} data-variant=${r.kind} data-opening=${o.opening ?? g}
                      ?data-ambient-unavailable=${l && !o.value}
                      style=${Z({ "--measure-color": o.comfort })}
                      data-opening-entity=${o.field.startsWith("opening:") ? o.ids[0] : g}
                      title=${o.description}>
                     <div class="metric-body" aria-hidden="true">
                       ${Te(r, !1, "", l, c ? As(c) : void 0)}
                     </div>
                    <span class="sr-only">${o.description}</span>
                    ${o.ids.length > 1 ? Wn(this.detailTargets(o.ids), o.description, this.moreInfo, this.inEditor()) : o.ids.length === 1 ? p`<button class="metric-info" type="button" aria-label=${o.description}
                        ?disabled=${this.inEditor()} @click=${(u) => {
        u.detail <= 1 && this.moreInfo(o.ids[0]);
      }}></button>` : g}
                  </li>`;
    })}
            </ul>
          ` : g}
        </div>
      ` : g}
      ${!this.compact && n && this.controls ? p`
        <div class="equipment-slot" style=${Z({ "--equipment-height": `${n}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * Q.padding,
      n,
      e?.title,
      (a, s, o, r) => {
        this.panel.activate(a, s, o, this.config, () => this.homeAssistant, this.inEditor(), r);
      },
      this.config?.show_more
    )}
        </div>
      ` : g}
    `, this.config?.background_opacity, this.config?.background_blur, this.config?.text_size, this.config?.icon_size);
  }
  static styles = [Ve, At, wd, bd, F`
    .history { pointer-events:none; position:absolute; inset:0; width:100%; height:100% }
    .history[data-band] { left:auto; bottom:auto; overflow:hidden }
    .history[data-behind] { inset-inline-start:auto; inset-inline-end:var(--history-inset) }
    :host(:dir(ltr)) .history-terminal[data-hide-ltr], :host(:dir(rtl)) .history-terminal[data-hide-rtl] { display:none }
    .history[data-half] { height:50% }
    .history[data-half=bottom] { top:50% }
    .history[data-style=relief]:not([data-signature]) { filter:drop-shadow(0 0 2px currentColor) }
    .history[data-style=relief]:not([data-signature]):has(defs) {
      filter:drop-shadow(0 0 2px color-mix(in srgb,var(--measure-accent) 50%,transparent));
    }
    .history[data-measure=temperature], .metric[data-metric=show_temperature] { --measure-accent:var(--noctis-temperature) }
    .history[data-measure=humidity], .metric[data-metric=show_humidity] { --measure-accent:var(--noctis-humidity) }
    .history { color:var(--measure-accent) }
    .metric:is([data-metric=show_temperature],[data-metric=show_humidity]):not([data-ambient-unavailable]) .metric-body :is(.value,.icon) {
      color:var(--measure-color,var(--measure-accent));
    }
    .measure-unit { font-size:.86em }
    /* A thick theme border may extend under a row; keep its controls visible. */
    .band-row { position:relative; z-index:2 }
    .band:has(> .history) :is(.band-row,button) { text-shadow:0 1px 3px var(--card-background-color,#161b23),0 0 5px var(--card-background-color,#161b23) }
    .band button.metric:has(.history) { flex-direction:column; align-items:flex-end; justify-content:center; gap:1px }
    .history[data-style=mini] { position:static; width:min(100%,52px); height:13px; flex:none }
    :host {
      --noctis-intrinsic-height: ${ce(zs)}px;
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
      gap: ${ce(Q.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${ce(Q.padding)}px;
    }

    ha-card, .viewport { container-type:size }
    .viewport:has([data-controls]) {
      border-width:min(var(--noctis-theme-border-width,1px),30cqmin);
    }
    :host([noctis-compact]) ha-card {
      overflow:hidden; background:transparent;
    }
    :host([noctis-compact]) .viewport {
      border:0; border-radius:var(--noctis-radius); overflow:hidden;
      /* Leave the fallback button visible even in a very narrow grid slot. */
      --noctis-frame-width:min(var(--noctis-theme-border-width,1px),max(0px,(100cqmin - 16px) / 2));
    }
    /* Paint the theme border without shrinking the measured band. */
    :host([noctis-compact]) .viewport::after {
      content:""; position:absolute; inset:0; box-sizing:border-box;
      border:var(--noctis-frame-width) solid var(--noctis-border);
      border-radius:inherit; pointer-events:none; z-index:1;
    }
    :host([noctis-compact]) ha-card[data-background-opacity] .viewport::after {
      border-color:color-mix(in srgb,var(--noctis-border) var(--noctis-background-opacity),transparent);
    }
    :host([noctis-compact]) .standard-light[data-style=outline] {
      inset:var(--noctis-frame-width);
    }
    .content h2 {
      font-size:min(var(--title-limit),calc(17px + var(--breathing) * .3),max(15px,9cqw));
      line-height:min(calc(var(--title-limit) + 4px),calc(20px + var(--breathing) * .35));
    }
    ha-card[data-text-size] .content h2 { font-size:min(calc(var(--noctis-text-size) * 1.35),var(--title-limit)) }
    ha-card[data-text-size] .content .area { font-size:min(var(--noctis-text-size),16px) }
    .content { grid-template-columns:minmax(0,1fr) }
    .content h2 { letter-spacing:-.025em }
    .metrics .metric { border-radius:12px }
    .metrics .metric-body { justify-content:center; font-variant-numeric:tabular-nums }

    .equipment-slot {
      position: absolute;
      display: grid;
      grid-template: minmax(0, 1fr) / minmax(0, 1fr);
      inset-inline: min(${ce(Q.padding)}px, 10cqw);
      inset-block-end: min(${ce(Q.padding)}px, 10cqh);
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
      line-height: ${ce(Q.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${ce(Q.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${ce(Q.gap)}px;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .metric {
      position: relative;
      border-radius: 5px;
    }

    .metric-body {
      display: flex;
      align-items: center;
      gap: 4px;
      box-sizing: border-box;
      block-size: ${ce(Q.metricHeight)}px;
      padding-inline: 5px;
      font-size: min(var(--noctis-text-size, 12px), 20px);
      line-height: 16px;
      white-space: nowrap;
    }

    .metric-info {
      position: absolute;
      inset: 0;
      inline-size: 100%;
      block-size: 100%;
      padding: 0;
      border: 0;
      border-radius: inherit;
      background: none;
      color: inherit;
      cursor: pointer;
    }

    .content[data-readonly] :is(.metric-info,.room-detail-picker),
    .content:not([data-readonly]) .metric:has(.metric-info,.room-detail-picker) > .sr-only { display: none; }
    .metric-info:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; }

    .label {
      color: var(--noctis-muted);
    }

    .value {
      font-weight: 600;
    }

    ha-card {
      --room-icon: min(24px, calc(var(--noctis-icon-size, 24px) * .75));
      --room-main-icon: min(36px, var(--noctis-icon-size, 24px));
    }
    .icon {
      flex: 0 0 var(--room-icon);
      inline-size: var(--room-icon);
      block-size: var(--room-icon);
      position: relative;
      color: var(--state-icon-color, var(--noctis-text));
    }

    ha-icon {
      display: block;
      --mdc-icon-size: var(--room-icon);
      --ha-icon-display-size: var(--room-icon);
    }

    ha-card[data-icon-size] [data-roof] {
      width: var(--room-icon);
      height: var(--room-icon);
    }

    ${Gi(F`.status`)}
    .status {
      position: absolute;
      inset-inline-end: -2px;
      inset-block-end: -2px;
      border-radius: 50%;
      --mdc-icon-size: calc(var(--room-icon) * 11 / 18);
      --ha-icon-display-size: var(--mdc-icon-size);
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
      border-block-start: var(--noctis-border-width,var(--ha-card-border-width,1px)) solid transparent;
    }

    .measure-strip .metric-body {
      flex: none;
    }

    .sr-only {
      inline-size: 1px;
      block-size: 1px;
      clip-path: inset(50%);
    }
  `, ad, dd];
}
function tr(i, e, t = !1) {
  const { effect: n, axis: a, percent: s } = Eo(i, t);
  return p`
    <label>Style d’illumination
      <select aria-label="Style d’illumination" data-field="illumination" @change=${(o) => e({ illumination: o.currentTarget.value })}>
        ${Object.entries(ha).map(([o, r]) => p`<option value=${o} ?selected=${o === n}>${r}</option>`)}
      </select>
    </label>
    ${n === "horizontal" ? p`<label>Sens du dégradé
      <select aria-label="Sens du dégradé" data-field="illumination_direction" @change=${(o) => e({ illumination_direction: o.currentTarget.value })}>
        ${Object.entries(qo).map(([o, r]) => t && o === "auto" ? g : p`<option value=${o} ?selected=${o === a}>${r}</option>`)}
      </select>
    </label>` : g}
    ${n === "none" ? g : p`<div class="noctis-appearance">
      <label>Intensité de l’effet lumineux
        <input aria-label="Intensité de l’effet lumineux" data-field="illumination_intensity" type="range"
          min="0" max="100" step="1" aria-valuetext=${`${s} %`} .value=${ee(String(s))}
          @input=${(o) => e({ illumination_intensity: o.currentTarget.valueAsNumber })}>
        <output>${s} %</output>
      </label>
    </div>`}`;
}
function Ye(i) {
  return Object.entries(i).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function B(i) {
  return i.currentTarget.value;
}
class kd extends X {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  navigation = new at(this);
  setConfig(e) {
    Ro(e), this.config = e;
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new Oi(() => this.requestUpdate());
  resumeTrend = () => {
    this.ownerDocument.visibilityState !== "hidden" && this.trend.resume();
  };
  disconnectedCallback() {
    super.disconnectedCallback(), this.ownerDocument.removeEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeTrend), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && e.ambient_enabled !== !1 && e.show_temperature !== !1 && V(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      Hn(
        this.hass,
        fe[0],
        t,
        C(this.hass?.areas, e.area),
        _i(this.hass, e.area),
        n
      );
      const a = e.history;
      this.trend.sync(this.hass, n[0], a?.style && a.style !== "off" && a.temperature !== !1 && a.opacity !== 0 ? a.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, He(this, e);
  }
  selector(e, t, n, a, s) {
    return this.hass && customElements.get("ha-selector") ? be(this.hass, Object.keys(t)[0], e, t, n, a) : s();
  }
  changeText(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t ? n[e] = t : delete n[e], this.changeConfig(n);
  }
  changeMetric(e, t, n) {
    if (!this.config) return;
    const a = { ...this.config.metrics }, s = { ...a[e] };
    n === void 0 ? Reflect.deleteProperty(s, t) : s[t] = n, Object.keys(s).length ? a[e] = s : delete a[e];
    const o = { ...this.config, metrics: a };
    Object.keys(a).length || delete o.metrics, this.changeConfig(o);
  }
  searches = /* @__PURE__ */ new Map();
  advanced = /* @__PURE__ */ new Set();
  picker(e, t, n, a, s, o = !0, r) {
    const c = (v) => typeof r == "string" ? v === r : r?.has(v), l = mi(this.hass, t, this.config?.area).filter((v) => !c(v.id)), u = l.filter((v) => v.local && v.matching), d = typeof t != "string" && Ho(t, _i(this.hass, this.config?.area)), h = typeof t != "string" && Ln(t, C(this.hass?.areas, this.config?.area)), m = t === "light" || t === "climate", f = m ? si(this.hass, this.config?.area).filter((v) => v.startsWith(`${t}.`)) : t === "opening" ? Wo(this.hass, this.config?.area) : [], b = t === "opening" ? f : u.map((v) => v.id), y = m ? Ri(this.hass, this.config?.area, t).filter((v) => !c(v)) : h ? [h] : b.length === 1 ? b : [], w = n ?? (o ? y : []), x = this.searches.get(e) ?? "", _ = this.advanced.has(e), k = l.filter((v) => !w.includes(v.id) && (_ || v.matching) && v.label.toLowerCase().includes(x.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !h && d ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : g}
      ${n === void 0 && h ? p`<small>Référence définie dans Home Assistant.</small>` : g}
      ${n === void 0 && !h && o && (m ? f.length : b.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : g}
      ${w.length ? w.map((v) => p`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${l.find(($) => $.id === v)?.label ?? v}
          ${this.sourceUnavailable(v) ? " · indisponible" : ""}</span>
        <button type="button" aria-label=${`Retirer ${v}`} @click=${() => s(w.filter(($) => $ !== v))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      ${l.length > 10 || x ? p`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${ee(x)} @input=${(v) => {
      this.searches.set(e, B(v)), this.requestUpdate();
    }}>` : g}
      <select aria-label=${e} data-value="" @change=${(v) => {
      const $ = B(v);
      k.some((z) => z.id === $) && (this.searches.delete(e), s(a ? [...w, $] : [$]));
    }}><option value="">${a ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((v) => p`<optgroup label=${v ? "Dans la zone" : "Autres entités"}>
          ${k.filter(($) => $.local === v).slice(0, 100).map(($) => p`<option value=${$.id}>${$.label}</option>`)}
        </optgroup>`)}
      </select>
      ${k.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : g}
      ${o && n !== void 0 ? p`<button type="button" @click=${() => s(void 0)}>Suivre la zone</button>` : g}
      ${l.some((v) => !v.matching) ? this.checkbox("Afficher les sources atypiques", _, (v) => {
      v ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : g}
    </div>`;
  }
  sourceUnavailable(e) {
    const t = C(this.hass?.states, e);
    return this.hass?.states && (!t || ["unavailable", "unknown"].includes(t.state));
  }
  category(e, t, n, a, s = t) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${ee(t)}
          @change=${(o) => n(o.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${s ? a : p`<small>Activez ce réglage pour choisir ses sources.</small>`}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = e.openings?.items ?? Bo(this.hass, e), n = jo(e), a = !n.length, s = e.openings?.enabled ?? (!!e.openings || n.some((h) => $i(e, h) && V(e.metrics?.[h.key]) && e.metrics?.[h.key]?.opening_visibility !== "hidden")), o = (h) => this.changeConfig({ ...e, openings: { ...e.openings ?? { enabled: s }, items: h } }), r = new Set(n.flatMap(({ key: h }) => e.metrics?.[h]?.entities ?? [])), c = mi(this.hass, "opening", e.area), l = new Map(t.map((h) => [h.entity, h])), u = (h) => o(h?.map((m) => l.get(m) ?? { entity: m })), d = Se(t, ({ entity: h }) => h, (h, m) => {
      const { entity: f } = h, b = c.find((x) => x.id === f)?.label ?? f, y = (x) => o(t.map((_) => _ === h ? { ...h, ...x } : _)), w = (x) => {
        const _ = [...t], k = m + x;
        k < 0 || k >= _.length || ([_[m], _[k]] = [_[k], _[m]], o(_.map((v) => ({ ...v, legacy_group: void 0 }))));
      };
      return p`<details class="opening-entry" data-entity=${f}>
        <summary>${b}</summary>
        <fieldset>
          <label>Type
            <select data-value=${h.type ?? "auto"}
              @change=${(x) => y({ type: B(x) })}>
              ${Ye({ auto: "Automatique", ...Object.fromEntries(Object.entries(gt).map(([x, _]) => [x, _.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${h.type === "custom" ? p`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([x, _]) => this.selector(
        _,
        { icon: {} },
        h[x],
        (k) => y({ [x]: typeof k == "string" ? k.trim() : void 0 }),
        () => p`<label>${_}<input .value=${ee(h[x] ?? "")} placeholder="mdi:door"
                @change=${(k) => y({ [x]: B(k).trim() })}></label>`
      ))}
          ` : g}
          <label>Affichage
            <select data-value=${h.visibility ?? "always"}
              @change=${(x) => y({ visibility: B(x) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${b}`} aria-disabled=${String(m === 0)} @click=${() => w(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${b}`} aria-disabled=${String(m === t.length - 1)} @click=${() => w(1)}>↓</button>
          </div>
        </fieldset>
      </details>`;
    });
    return {
      display: p`<fieldset class="room-settings-group">
        <legend>Dans le bandeau</legend>
        ${this.checkbox(
        "Activer : Ouvertures",
        s,
        (h) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: h } })
      )}
        ${s ? d : g}
      </fieldset>`,
      sources: p`<fieldset class="room-settings-group" aria-label="Ouvertures">
        ${this.picker("Ajouter une ouverture", "opening", a ? e.openings?.items?.map((h) => h.entity) : t.map((h) => h.entity), !0, u, a, r)}
      </fieldset>`,
      legacy: n.length ? p`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((h) => {
        const m = e.metrics?.[h.key], f = [...new Set(m?.entities)], y = $i(e, h) && V(m) && m?.opening_visibility !== "hidden" && m?.mode !== "console" && f.length > 0 && f.every((x) => !l.has(x)), w = () => {
          const x = m?.opening_icon && Qt[m.opening_icon], _ = f.map((S) => ({
            entity: S,
            type: "custom",
            icon: x && x.closed || m?.icon?.trim() || h.inactiveIcon,
            open_icon: x && x.open || m?.icon?.trim() || h.icon,
            visibility: m?.opening_visibility === "open" ? "open" : "always",
            legacy_group: h.key
          })), k = { ...e.metrics };
          delete k[h.key];
          const v = Rn(e), $ = (S) => {
            const q = S.legacy_group, O = !q || e.indicator_order?.includes("openings") && !e.indicator_order.includes(q);
            return v.indexOf(O ? "openings" : q) * 3 + (q === "doors" ? 0 : q === "windows" ? 1 : 2);
          }, z = [...t, ..._].sort((S, q) => $(S) - $(q)), A = {
            ...e,
            [h.field]: void 0,
            metrics: k,
            openings: { ...e.openings, items: z }
          };
          delete A[h.field], this.changeConfig(A);
        };
        return p`${this.renderMetric(e, h)}
              ${y ? p`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${w}>Séparer : ${h.label}</button>` : g}`;
      })}
      </fieldset></details>` : g
    };
  }
  renderMetric(e, t) {
    const { key: n, label: a, field: s } = t, o = e.metrics?.[n], r = $i(e, t) && V(o) && o?.opening_visibility !== "hidden", c = o?.mode ?? "icon";
    return this.category(a, r, (l) => {
      const u = { ...o };
      l && (delete u.visible, u.mode === "hidden" && delete u.mode, u.opening_visibility === "hidden" && delete u.opening_visibility), this.changeConfig({ ...e, [s]: l, ...l && o ? { metrics: { ...e.metrics, [n]: u } } : {} });
    }, p`<fieldset aria-label=${a}>
      ${this.picker(a, t, o?.entities, !0, (l) => this.changeMetric(n, "entities", l))}
      ${r ? p`<label>Afficher
        <select data-value=${o?.active_only || o?.opening_visibility === "open" ? "open" : "always"}
          @change=${(l) => n === "presence" ? this.changeMetric(n, "active_only", B(l) === "open") : this.changeMetric(n, "opening_visibility", B(l))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${c !== "value" ? p`<details><summary>Pictogramme</summary><fieldset>
             ${n === "doors" || n === "windows" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${o?.opening_icon ?? ""} @change=${(l) => {
      this.changeMetric(n, "opening_icon", B(l) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(Qt).map(([l, u]) => p`<option value=${l}>${u.label}</option>`)}
                 </select>
               </label>` : g}
        ${o?.opening_icon ? g : this.selector(
      "Icône personnalisée",
      { icon: {} },
      o?.icon,
      (l) => this.changeMetric(n, "icon", typeof l == "string" && l.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${ee(o?.icon ?? "")} placeholder=${t.icon}
            @change=${(l) => this.changeMetric(n, "icon", B(l).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : g}` : g}
    </fieldset>`, r || n === "presence");
  }
  precisionSelection(e) {
    return p`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(B(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => p`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  checkbox(e, t, n) {
    return p`
      <label><input type="checkbox" .checked=${ee(t)}
          @change=${(a) => n(a.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [fe[0], fe[1]], n = e.ambient_enabled !== !1, a = e.ambient_device, s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
    for (const [v, $] of Object.entries(this.hass?.entities ?? {})) {
      if (!v.startsWith("sensor.") || !$?.device_id || $.hidden || $.entity_category) continue;
      const z = C(this.hass?.states, v);
      (!z || !z.attributes.device_class && ["unknown", "unavailable"].includes(z.state)) && o.add($.device_id);
    }
    const r = t.map((v) => mi(this.hass, v, e.area).filter(($) => {
      const z = C(this.hass?.entities, $.id);
      if (!$.matching || z?.hidden || z?.entity_category) return !1;
      const A = z?.device_id, S = C(this.hass?.devices, A);
      return A && S && s.set(A, S.name_by_user || S.name || A), !0;
    })), c = r.map((v) => v.filter(($) => !a || C(this.hass?.entities, $.id)?.device_id === a)), l = (v) => {
      const $ = { ...e.metrics }, z = { ...e, metrics: $, ambient_device: v || void 0 };
      if (v) for (const [A, S] of t.entries()) {
        const q = r[A].filter((N) => C(this.hass?.entities, N.id)?.device_id === v).map((N) => N.id), O = $[S.key];
        $[S.key] = { ...O, entities: q.length === 1 && !o.has(v) ? q : [] }, z[S.field] = q.length > 0, q.length && !V(O) && ($[S.key] = { ...$[S.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(z);
    }, u = (v) => e[`show_${v}`] !== !1 && V(e.metrics?.[v]), d = e.history ?? {}, h = (v) => this.changeConfig({ ...e, history: { ...d, ...v } }), m = t.filter(({ key: v }) => u(v) && e.metrics?.[v]?.mode !== "console"), f = d.style && d.style !== "off" && m.some(({ key: v }) => d[v] !== !1), b = d.profile ?? "custom", y = xc(mo(
      this.hass?.themes?.darkMode,
      !1,
      e.background_opacity
    )), w = _i(this.hass, e.area), x = C(this.hass?.areas, e.area), _ = this.advanced.has("ambient"), k = (v, $) => {
      const [z, A] = vi(d, v);
      return p`${["min", "max"].map((S, q) => p`<label>${$} · ${q ? "maximum" : "minimum"} (${v === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${ee(String(q ? A : z))}
          @change=${(O) => {
        const N = O.target, D = N.valueAsNumber;
        if (!Number.isFinite(D) || (q ? D <= z : D >= A) || v === "humidity" && (D < 0 || D > 100)) {
          N.value = String(q ? A : z), N.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), N.reportValidity(), N.setCustomValidity("");
          return;
        }
        h({ [`${v}_${S}`]: D });
      }}></label>`)}`;
    };
    return {
      sources: p`<details><summary>Sources de température et d’humidité</summary><fieldset>
        <label>Appareil de mesure<select data-value=${a ?? ""} @change=${(v) => l(B(v))}>
          <option value="">Zone ou sélection manuelle</option>
          ${a && !s.has(a) ? p`<option value=${a}>Appareil indisponible</option>` : g}
          ${Array.from(s, ([v, $]) => p`<option value=${v}>${$}</option>`)}
        </select></label>
        ${t.map((v, $) => {
        const { key: z, label: A } = v, S = e.metrics?.[z], q = S?.entities, O = _ ? mi(this.hass, v, e.area) : c[$], N = q?.[0], D = [];
        return q || Hn(this.hass, v, S, x, w, D), a && !O.length && !N ? g : p`${a && O.length === 1 && N === O[0].id ? g : p`<label>${A}<select aria-label=${A} data-value=${N ?? (q || a ? "-" : "")}
            @change=${(M) => {
          const L = B(M);
          this.changeMetric(z, "entities", L === "-" ? [] : L ? [L] : void 0);
        }}>
            ${a ? g : p`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${N && !O.some((M) => M.id === N) ? p`<option value=${N}>${N} · à vérifier</option>` : g}
            ${O.map((M) => p`<option value=${M.id}>${M.local ? "Zone · " : ""}${M.label}</option>`)}
          </select></label>
          ${D[0] ? p`<small data-auto-source=${z}>Détecté dans la zone ·
            ${O.find((M) => M.id === D[0])?.label ?? D[0]}</small>` : g}
          ${(q ?? D).filter((M) => this.sourceUnavailable(M)).map((M) => p`<small>Source indisponible · ${M}</small>`)}
          ${q && q.length > 1 ? p`<small>Sources configurées : ${q.join(", ")}.</small>` : g}
          ${!N && a && o.has(a) ? p`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !N && (a ? O.length > 1 : !q && O.filter((M) => M.local).length > 1 && !Ln(t[$], C(this.hass?.areas, e.area))) ? p`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : g}`}`;
      })}
        ${this.checkbox("Afficher les sources atypiques", _, (v) => {
        v ? this.advanced.add("ambient") : this.advanced.delete("ambient"), this.requestUpdate();
      })}
      </fieldset></details>`,
      display: p`<fieldset class="room-settings-group">
        <legend>Température et humidité</legend>
        ${this.checkbox(
        "Activer : Ambiance intérieure",
        n,
        (v) => this.changeConfig({ ...e, ambient_enabled: v })
      )}
        ${n ? t.map(({ key: v, field: $ }, z) => this.checkbox(
        `Afficher ${z ? "l’humidité" : "la température"}`,
        u(v),
        (A) => {
          const S = { ...e.metrics?.[v] };
          A && (delete S.visible, S.mode === "hidden" && delete S.mode), this.changeConfig({ ...e, [$]: A, ...e.metrics?.[v] ? { metrics: { ...e.metrics, [v]: S } } : {} });
        }
      )) : g}
        ${n && m.some((v) => v.key === "temperature") ? p`
          ${this.checkbox(
        "Afficher la tendance thermique",
        (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
        (v) => this.changeMetric("temperature", "show_trend", v)
      )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : g}` : g}
      </fieldset>`,
      curves: n && m.length ? p`<details><summary>Courbes et confort</summary><fieldset>
        <label>Historique graphique<select data-value=${d.style === "wave" ? "fine" : d.style ?? "off"}
          @change=${(v) => h({ style: B(v) })}>${Ye(uo)}</select></label>
          ${d.style && d.style !== "off" ? m.map(({ key: v, label: $ }) => this.checkbox(`Historique · ${$}`, d[v] !== !1, (z) => h({ [v]: z }))) : g}
          ${f ? p`
          ${d.coloring !== "comfort" ? m.filter(({ key: v }) => d[v] !== !1).map(({ key: v, label: $ }) => p`<label>Couleur · ${$}
              <input type="color" aria-label=${`Couleur · ${$}`} .value=${d[`${v}_color`] ?? y[v]}
                @input=${(z) => h({ [`${v}_color`]: B(z) })}>
            </label>`) : g}
          ${go(d.style) ? p`
            <label>Largeur<select aria-label="Largeur" data-value=${d.width ?? "card"}
              @change=${(v) => h({ width: B(v) })}>${Ye(ho)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${d.layout ?? "overlay"}
              @change=${(v) => h({ layout: B(v) })}>${Ye(po)}</select></label>
            ${this.checkbox("Différencier les courbes", !!d.differentiate, (v) => h({ differentiate: v }))}
          ` : g}
          <label>Coloration<select data-value=${d.coloring ?? "fixed"}
            @change=${(v) => h({ coloring: B(v) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>
          <label>Opacité des courbes · ${d.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(d.opacity ?? 42)}
            @input=${(v) => h({ opacity: Number(B(v)) })}></label>
          <label>Période<select data-value=${d.period ?? 6} @change=${(v) => h({ period: Number(B(v)) })}>
            ${[3, 6, 12, 24].map((v) => p`<option value=${v}>${v} h</option>`)}</select></label>
          ` : g}
          ${this.checkbox("Colorer également les valeurs actuelles", !!d.color_values, (v) => h({ color_values: v }))}
          ${d.color_values || f && d.coloring === "comfort" ? p`
            <label>Profil de confort<select data-value=${b} @change=${(v) => h({ profile: B(v) })}>
              ${Object.entries(da).map(([v, [$]]) => p`<option value=${v}>${$}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${vi(d, "temperature").join(" à ")} °C · ${vi(d, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${b === "custom" ? p`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${m.filter(({ key: v }) => d.color_values || d[v] !== !1).map(({ key: v, label: $ }) => k(v, $))}
            </fieldset></details>` : g}` : g}
      </fieldset></details>` : g
    };
  }
  equipment(e, t) {
    const n = t === "lighting", a = e[t], s = !!a && a.enabled !== !1, o = a?.information ?? s, r = e.lighting ?? {}, c = e.climate ?? {}, l = kt(c), u = wi(e), d = (M) => {
      const L = { enabled: s, information: o, ...a, ...M };
      !n && !a && (L.auto_entity = !0);
      for (const U of Object.keys(L)) L[U] === void 0 && delete L[U];
      this.changeConfig({ ...e, [t]: L });
    }, h = Ri(this.hass, e.area, "climate"), m = c.entity ?? (c.auto_entity && h.length === 1 ? h[0] : void 0), f = C(this.hass?.states, m), { modes: b, single: y, range: w, on: x, off: _ } = Qo(f), k = y || w, v = {
      band_icon: o && l.band_icon,
      band_name: o && l.band_name,
      band_targets: o && l.band_targets
    }, $ = (M) => {
      const L = { ...v, ...M };
      d({ ...L, information: !0 });
    }, z = ba(this.hass, e.area, r).map(({ id: M }) => Xo(C(this.hass?.states, M))), A = !r.global_entity && z.length > 1, S = !!r.global_entity || o && z.length === 1, q = s && r.show_power !== !1 && !r.tap_details, O = a ? {} : { information: !0 }, N = n ? p`
      ${this.picker(
      "Éclairage global",
      "light",
      r.global_entity ? [r.global_entity] : [],
      !1,
      (M) => d({ ...O, global_entity: M?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      r.entities,
      !0,
      (M) => d({ ...O, entities: M }),
      !0,
      r.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      c.entity ? [c.entity] : c.auto_entity ? void 0 : [],
      !1,
      (M) => d({ ...O, entity: M?.[0], auto_entity: M === void 0 })
    );
    return p`<details><summary>${n ? "Éclairage" : "Chauffage et climatisation"}</summary>
      <fieldset class="room-settings-group"><legend>Appareils</legend>${N}</fieldset>
      <fieldset class="room-settings-group"><legend>${u ? "Dans le bandeau" : "Informations"}</legend>
        ${u ? n ? p`<label>Affichage<select data-value=${o ? r.display ?? "auto" : "hidden"}
          @change=${(M) => d({
      information: B(M) !== "hidden",
      display: B(M) === "hidden" ? r.display : B(M) === "auto" ? void 0 : B(M)
    })}>
          <option value="hidden">Masqué</option><option value="auto">Automatique</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : p`
          ${this.checkbox(
      "Afficher le chauffage / la climatisation",
      o,
      (M) => d({ information: M, ...M && l.explicit && !l.band_icon && !l.band_name && !l.band_targets ? { band_icon: !0 } : {} })
    )}
          ${o ? p`
          ${this.checkbox("Afficher l’icône du mode", v.band_icon, (M) => $({ band_icon: M }))}
          ${this.checkbox("Afficher le nom du mode", v.band_name, (M) => $({ band_name: M }))}
          ${k || v.band_targets || !f ? this.checkbox(
      "Afficher les consignes",
      v.band_targets,
      (M) => $({ band_targets: M })
    ) : g}
          ${v.band_icon || v.band_name || v.band_targets ? this.checkbox(
      "Masquer lorsque l’équipement est arrêté",
      !!c.hide_icon_when_off,
      (M) => $({ hide_icon_when_off: M })
    ) : g}` : g}` : p`
          ${s ? g : this.checkbox(
      "Afficher les informations sans commandes",
      o,
      (M) => d({ information: M })
    )}
          ${s || o ? p`<small>La présentation héritée affiche la première information disponible par appareil.</small>` : g}
        `}
        ${(o || !u && s) && (n || !l.explicit && !c.display) ? p`
          <fieldset>
            ${Object.entries(n ? we : Ce).map(([M, { label: L }]) => {
      const U = a?.readings ?? {}, G = C(U, M);
      if (n && u && (r.display && (M === "color" || M === "color_temperature") || (A || r.display === "icon") && M !== "power")) return g;
      const se = n ? !u || !A && (!r.display || M === "power" && r.display !== "value") : M !== "mode";
      if (!G && n && M !== "power" && !z.some((ue) => ue?.[`show_${M}`]) || !G && !n && (M === "target_temperature" && !k || !m || M === "current_temperature" && f?.attributes.current_temperature === void 0)) return g;
      const ne = (ue) => d({ readings: { ...U, [M]: { ...G, ...ue } } });
      return p`${this.checkbox(L, V(G), (ue) => ne({ visible: ue, mode: G?.mode === "hidden" ? void 0 : G?.mode }))}
                ${V(G) && se ? p`<label>Icône · ${L}
                  <input .value=${ee(G?.icon ?? "")} placeholder="Par défaut"
                    @change=${(ue) => ne({ icon: B(ue).trim() })}></label>` : g}`;
    })}
          </fieldset>
        ` : g}
      </fieldset>
      ${u ? p`
        ${o ? g : this.checkbox("Garder l’accès aux fiches quand les informations sont masquées", s, (M) => d({ enabled: M }))}
        ${n && S && (s || o) ? p`<fieldset class="room-settings-group"><legend>Geste sur la lumière</legend>
          <label>Appui<select data-value=${q ? "toggle" : "details"}
            @change=${(M) => d(B(M) === "details" ? { enabled: !0, tap_details: !0 } : { enabled: !0, show_power: !0, tap_details: !1 })}>
            <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir la fiche Home Assistant</option>
          </select></label>
          ${q ? this.checkbox(
      "Ouvrir la fiche Home Assistant par appui long",
      !r.disable_hold,
      (M) => d({ disable_hold: !M })
    ) : g}
        </fieldset>` : o && (n ? z.length : m) ? p`<small>Un appui ouvre la fiche Home Assistant de l’équipement.</small>` : g}
      ` : p`<fieldset class="room-settings-group">
        ${this.checkbox("Commandes", s, (M) => d({ enabled: M }))}
        ${s ? n ? p`
          ${Object.entries(No).map(([M, L]) => {
      const U = M;
      return U === "show_power" || U !== "show_color_temperature" && (r[U] !== void 0 || z.some((G) => G?.[U])) ? this.checkbox(
        L,
        r[U] !== !1,
        (G) => d({ [U]: G })
      ) : g;
    })}
        ` : m ? p`
          ${Object.entries(Do).map(([M, L]) => {
      const U = M;
      return U === "show_setpoint" && (y || c.show_setpoint !== void 0) || U === "show_turn_on" && (x || c.show_turn_on !== void 0) || U === "show_turn_off" && (_ || b?.includes("off") || c.show_turn_off !== void 0) ? this.checkbox(L, c[U] !== !1, (G) => d({ [U]: G })) : g;
    })}
          ${b?.some((M) => Object.hasOwn(We, M)) || Object.keys(c.modes ?? {}).length ? p`<strong>Modes proposés</strong>` : g}
          ${Object.entries(We).filter(([M]) => b?.includes(M) || c.modes?.[M] !== void 0).map(([M, L]) => this.checkbox(
      L,
      c.modes?.[M] !== !1,
      (U) => d({ modes: { ...c.modes, [M]: U } })
    ))}
        ` : g : g}
      </fieldset>`}
    </details>`;
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && bt(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !Dt(this.hass?.areas, e.area)), n = [...new Set(Rn(e, t).map((s) => jn(s) ? "openings" : s))], a = (s, o) => {
      if (o < 0 || o >= n.length || n[o] === s) return;
      const r = n.filter((c) => c !== s);
      r.splice(o, 0, s), this.changeConfig({ ...e, indicator_order: r });
    };
    return p`<ol class="indicator-order">
          ${Se(n, (s) => s, (s, o) => p`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), jn(this.draggedGroup) || a(this.draggedGroup, o), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${ft[s]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = s, r.dataTransfer?.setData("text/plain", ft[s]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${ft[s]}`} aria-disabled=${String(o === 0)}
                @click=${() => a(s, o - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${ft[s]}`} aria-disabled=${String(o === n.length - 1)}
                @click=${() => a(s, o + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  renderTitle(e) {
    const t = wi(e), n = t && sa(e.text_size) !== void 0, a = Dt(this.hass?.areas, e.area), s = !!a && (e.show_name === !1 || !!e.name?.trim() && e.name.trim() !== a), o = s && e.show_area !== !1 ? 18 : 20, r = t ? o : 24;
    return p`
      ${this.checkbox("Afficher le titre", e.show_name !== !1, (c) => this.changeConfig({ ...e, show_name: c }))}
      ${s ? this.checkbox(
      e.show_name === !1 ? "Afficher la zone" : "Afficher la zone sous le titre",
      e.show_area !== !1,
      (c) => this.changeConfig({ ...e, show_area: c })
    ) : g}
      ${e.show_name !== !1 && n ? p`<small>Le titre suit la taille du texte réglée dans Apparence.</small>` : g}
      ${e.show_name !== !1 && !n ? p`
        <label>Taille maximale du titre (px)
          <input type="number" min="14" max=${t ? o : 36} .value=${String(t ? Math.min(e.title_size ?? o, o) : e.title_size ?? r)}
            @input=${(c) => {
      const l = c.currentTarget;
      l.value && l.validity.valid && this.changeConfig({ ...e, title_size: l.valueAsNumber });
    }} @change=${(c) => {
      const l = c.currentTarget;
      (!l.value || !l.reportValidity()) && (l.value = String(Math.min(e.title_size ?? r, Number(l.max))));
    }}>
        </label>
        ${t ? p`<small>Le bandeau limite le titre à 20 px, ou 18 px avec un sous-titre.</small>` : g}
      ` : g}
    `;
  }
  renderBackgroundSettings(e) {
    return it(e, (t, n) => {
      const a = { ...e };
      n === void 0 ? delete a[t] : a[t] = n, this.changeConfig(a);
    });
  }
  renderIllumination(e) {
    return tr(e, (t) => this.changeConfig({ ...e, ...t }), !0);
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((f) => {
      const b = Dt(t, f);
      return b ? [{ id: f, name: b }] : [];
    }).sort((f, b) => f.name.localeCompare(b.name)), a = e.area && !Dt(t, e.area), s = p`
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (f) => this.changeText("area", typeof f == "string" ? f : ""),
      () => p`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(f) => this.changeText("area", B(f))}>
              <option value="">Aucune zone</option>
              ${a ? p`<option value=${e.area}>Zone indisponible</option>` : g}
              ${n.map(({ id: f, name: b }) => p`<option value=${f}>${b}</option>`)}
            </select>
            ${n.length === 0 ? p`<small>Aucune zone disponible.</small>` : g}
          `
    )}
          ${e.show_name !== !1 ? Ee(e.name, (f) => this.changeText("name", f ?? "")) : g}
    `, { manual: o, ...r } = Io, c = this.ambient(e), l = this.renderOpenings(e), u = this.equipment(e, "lighting"), d = this.equipment(e, "climate"), h = fe[2], m = [fe[0], fe[1]].filter(({ field: f, key: b }) => e[f] !== !1 && V(e.metrics?.[b]));
    return this.navigation.render({
      essentials: s,
      sources: { title: "Mesures et présence", summary: "Capteurs, valeurs et courbes", fields: p`
        ${c.display}
        ${e.ambient_enabled !== !1 ? c.sources : g}
        ${e.ambient_enabled !== !1 && m.length ? p`<details><summary>Valeurs et pictogrammes</summary><fieldset>
          ${m.map(({ key: f, label: b }) => {
        const y = e.metrics?.[f], w = y?.mode === "icon" || !y?.mode && f === "humidity";
        return p`<strong>${b}</strong>
              ${f === "temperature" ? this.precisionSelection(y?.precision) : g}
              ${this.checkbox(`Icône · ${b}`, w, (x) => this.changeMetric(f, "mode", x ? "icon" : "value"))}
              ${w ? this.selector(
          `Icône personnalisée · ${b}`,
          { icon: {} },
          y?.icon,
          (x) => this.changeMetric(f, "icon", typeof x == "string" ? x : void 0),
          () => p`<label>Icône personnalisée · ${b}<input .value=${ee(y?.icon ?? "")}
                  @change=${(x) => this.changeMetric(f, "icon", B(x))}></label>`
        ) : g}`;
      })}
        </fieldset></details>` : g}
        ${c.curves}
        ${this.renderMetric(e, h)}
      ` },
      openings: p`${l.sources}${l.display}${l.legacy}`,
      equipment: p`${u}${d}`,
      display: { title: "Titre et bandeau", summary: "Titre, icône et ordre des indicateurs", fields: p`
        <fieldset class="room-settings-group"><legend>Titre</legend>${this.renderTitle(e)}</fieldset>
        <fieldset class="room-settings-group"><legend>Bandeau</legend>
          ${wi(e) ? g : p`
            <label for="presentation">Présentation</label>
            <select id="presentation" data-value=${e.presentation ?? Fn}
              @change=${(f) => this.changeConfig({
        ...e,
        presentation: B(f)
      })}>
              ${Ye(r)}
              ${e.presentation === "manual" ? p`<option value="manual">${o}</option>` : g}
            </select>`}
          <label>Disposition du bandeau
            <select data-value=${e.band === "overlay" ? "bottom" : e.band ?? "bottom"} @change=${(f) => this.changeConfig({
        ...e,
        band: B(f)
      })}>${Ye({ bottom: xi.bottom, side: xi.side, auto: xi.auto })}</select>
          </label>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (f) => this.changeConfig({ ...e, show_more: f }))}
        </fieldset>
        <details><summary>Ordre des indicateurs</summary>${this.renderIndicatorOrder(e)}</details>
        <details><summary>Icône de la pièce</summary><fieldset>
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${bt(e)} @change=${(f) => this.changeConfig({
        ...e,
        room_icon: B(f)
      })}>${Ye(Po)}</select>
        </label>
        ${bt(e) === "custom" ? this.selector(
        "Icône personnalisée de la pièce",
        { icon: {} },
        e.area_icon,
        (f) => this.changeText("area_icon", typeof f == "string" ? f.trim() : ""),
        () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${ee(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(f) => this.changeText("area_icon", B(f).trim())}>
          </label>`
      ) : g}
        ${bt(e) !== "none" ? this.checkbox(
        "Colorer l’icône selon l’éclairage",
        e.color_icon ?? e.lighting?.show_indicator ?? !0,
        (f) => this.changeConfig({ ...e, color_icon: f })
      ) : g}
        </fieldset></details>
      ` },
      appearance: { summary: "Fond, texte, icônes et illumination", fields: p`
        ${this.renderBackgroundSettings(e)}
        <fieldset class="room-settings-group"><legend>Illumination du fond</legend>
          ${this.renderIllumination(e)}
        </fieldset>
      ` }
    }, ["display", "sources", "openings", "equipment", "appearance"]);
  }
  static styles = [Ve, st, F`
    .room-settings-group { border-block-start:1px solid var(--noctis-border) }
    .room-settings-group > legend { padding-inline:4px; font-weight:600 }
    .order-name { line-height:44px; padding-right:120px; overflow-wrap:anywhere }
    input[type=color] { padding:2px; height:36px }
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
const zd = 500;
function Ad(i, e, t) {
  const n = C(i?.entities, e), a = C(i?.states, e), s = Bl(i, e), o = i?.connected === !1 ? void 0 : a?.state, r = a?.attributes.icon, c = o === "on", l = c && a ? ga(a) : "var(--noctis-focus)";
  return {
    on: c,
    color: l,
    unavailable: !c && o !== "off",
    label: Wl(i, e, t),
    icon: n?.icon || typeof r == "string" && r || (s ? "mdi:lightbulb-group-outline" : c ? "mdi:lightbulb-on-outline" : "mdi:lightbulb-outline"),
    status: c ? "Allumée" : o === "off" ? "Éteinte" : "Indisponible"
  };
}
class Cd {
  constructor(e, t, n, a, s) {
    this.host = e, this.hass = t, this.isReadOnly = n, this.openDetails = a, this.single = s, e.addController(this);
  }
  host;
  hass;
  isReadOnly;
  openDetails;
  single;
  press;
  hostDisconnected() {
    this.cancel();
  }
  cancel() {
    this.single.cancel(), this.stopPress(!0), this.press = void 0;
  }
  stopPress(e) {
    this.press && (clearTimeout(this.press.timer), this.press.blocked ||= e);
  }
  moved(e, t) {
    const n = t.target.getBoundingClientRect();
    return Math.hypot(e.clientX - t.x, e.clientY - t.y) > 12 || e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom;
  }
  startPress(e, t) {
    if (!e.isTrusted || !e.isPrimary || e.button !== 0 || this.isReadOnly()) return;
    this.stopPress(!0);
    const n = e.currentTarget, a = this.press = {
      id: t,
      target: n,
      pointer: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      blocked: !1,
      finished: !1,
      controlsAtStart: this.single.controlsAvailable,
      timer: setTimeout(() => {
        a.held = !0;
      }, zd)
    };
    n.setPointerCapture(a.pointer);
  }
  endPress(e, t) {
    const n = this.press;
    n?.pointer === e.pointerId && (n.finished = !0, this.stopPress(t || this.moved(e, n)), n.held && !n.blocked && (n.blocked = !0, e.isTrusted && n.target.isConnected && !n.target.disabled && this.single.run("hold", n.id, n.controlsAtStart)));
  }
  activate(e, t) {
    e.stopPropagation();
    const n = this.press;
    this.stopPress(!1), this.press = void 0, !(!e.isTrusted || this.isReadOnly() || !this.host.isConnected || e.detail > 0 && (n?.id !== t || n.target !== e.currentTarget || n.blocked)) && this.single.tap(t, e.detail === 0, n?.controlsAtStart);
  }
  renderSingle(e, t) {
    const { label: n, icon: a, status: s, on: o, color: r, unavailable: c } = Ad(this.hass(), e, t), l = this.single.hasHold, u = !this.isReadOnly() && this.single.enabled, d = [l && "ArrowDown ContextMenu Shift+F10", this.single.canDouble && "Shift+Enter"].filter(Boolean).join(" ");
    return p`<button type="button" class="lighting-lamp"
      data-entity=${e} ?data-on=${o} ?data-unavailable=${c} style=${Z({ "--lamp-color": r })}
      title=${`${n} · ${s}`}
      aria-label=${n}
      aria-describedby=${`lighting-state-${e}`}
      aria-pressed=${String(o)}
      aria-keyshortcuts=${u && d || g}
      ?disabled=${!u}
      @pointerdown=${(h) => this.startPress(h, e)}
      @pointermove=${(h) => {
      const m = this.press;
      m?.pointer === h.pointerId && this.moved(h, m) && this.stopPress(!0);
    }}
      @pointerup=${(h) => this.endPress(h, !1)}
      @pointercancel=${(h) => this.endPress(h, !0)}
      @lostpointercapture=${(h) => {
      this.press?.pointer === h.pointerId && !this.press.finished && this.stopPress(!0);
    }}
      @touchend=${(h) => {
      this.press?.target === h.currentTarget && this.press.blocked && h.preventDefault();
    }}
      @contextmenu=${(h) => h.preventDefault()}
      @keydown=${(h) => {
      if (h.repeat) {
        h.preventDefault();
        return;
      }
      !h.isTrusted || this.isReadOnly() || (this.single.hasDouble && h.shiftKey && h.key === "Enter" ? (h.preventDefault(), h.stopPropagation(), this.cancel(), this.single.run("double_tap", e)) : l && (h.key === "ArrowDown" || h.key === "ContextMenu" || h.shiftKey && h.key === "F10") && (h.preventDefault(), h.stopPropagation(), this.cancel(), this.openDetails(e)));
    }}
      @click=${(h) => this.activate(h, e)}>
      <span class="lighting-icon"><ha-icon aria-hidden="true" .icon=${c ? "mdi:lightbulb-alert-outline" : a}></ha-icon></span>
      <span class="lighting-name">${n}</span>
      <span class="lighting-state" id=${`lighting-state-${e}`}>${s}</span>
    </button>`;
  }
}
const Sd = F`
  .lighting-lamp, .lighting-placeholder {
    position:relative; isolation:isolate; box-sizing:border-box; min-inline-size:0; min-block-size:44px;
    margin:0;
    display:grid; justify-items:center; align-content:center; gap:2px;
    padding:3px 2px; border:1px solid transparent; border-radius:10px;
    color:var(--noctis-text); font:inherit; line-height:1.15; text-align:center; overflow-wrap:anywhere;
  }
  .lighting-placeholder { color:var(--noctis-muted); font-size:var(--noctis-text-size,12px) }
  .lighting-lamp:not(:disabled) { cursor:pointer; touch-action:manipulation; user-select:none }
  .lighting-lamp:disabled { cursor:default }
  .lighting-lamp:hover:not(:disabled) { border-color:var(--noctis-muted) }
  .lighting-lamp:focus-visible { outline:2px solid var(--noctis-focus); outline-offset:-3px }
  .lighting-icon { color:var(--noctis-muted); display:grid; place-items:center; min-inline-size:0 }
  .lighting-icon ha-icon { --mdc-icon-size:18px; --ha-icon-display-size:18px }
  .lighting-name { font-size:var(--noctis-text-size,12px); font-weight:650; min-inline-size:0 }
  .lighting-state { color:var(--noctis-muted); font-size:calc(var(--noctis-text-size,12px) * 11 / 12); min-inline-size:0 }
  .lighting-lamp[data-on] .lighting-icon { color:color-mix(in srgb,var(--noctis-text) 54%,var(--lamp-color)) }
  .lighting-lamp[data-on]::before {
    --lamp-highlight:color-mix(in srgb,var(--lamp-color) 43%,transparent);
    --lamp-fade:color-mix(in srgb,var(--lamp-color) 10%,transparent);
    content:""; position:absolute; inset:0; border-radius:inherit; z-index:-1; pointer-events:none;
    opacity:var(--lighting-intensity);
    background-image:linear-gradient(var(--lighting-angle),var(--lamp-highlight),var(--lamp-fade) 73%,transparent);
  }
  [data-effect=horizontal][data-direction=horizontal] .lighting-lamp { --lighting-angle:90deg }
  [data-effect=horizontal][data-direction=vertical] .lighting-lamp { --lighting-angle:180deg }
  [data-effect=horizontal][data-direction=center] .lighting-lamp[data-on]::before {
    background-image:radial-gradient(ellipse closest-side at center,
      var(--lamp-highlight) 0% 40%,var(--lamp-fade) 84%,transparent 100%);
  }
  [data-effect=uniform] .lighting-lamp[data-on]::before { --lamp-fade:var(--lamp-highlight) }
  [data-effect=halo] .lighting-lamp[data-on]::before {
    background-image:linear-gradient(var(--lighting-angle),var(--lamp-highlight),transparent 90%),
      radial-gradient(ellipse at center,var(--lamp-fade),transparent 70%);
  }
  [data-effect=outline] .lighting-lamp[data-on]::before { box-shadow:inset 0 0 0 2px var(--lamp-highlight) }
  [data-effect=none] .lighting-lamp[data-on]::before { content:none }
`;
function ir(i, e = "none") {
  return [
    { key: "tap_action", label: "Appui", fallback: i },
    { key: "hold_action", label: "Appui long", fallback: e },
    { key: "double_tap_action", label: "Double appui", fallback: "none" }
  ];
}
class nr {
  pending;
  config = {};
  host;
  hass;
  readOnly;
  constructor(e, t, n) {
    this.host = e, this.hass = t, this.readOnly = n;
  }
  setConfig(e) {
    this.cancel(), this.config = { ...e };
    for (const { key: t, fallback: n } of this.gestures)
      e[t] == null && (this.config[t] = { action: n });
  }
  selected(e) {
    const t = this.config[`${e}_action`];
    return T(t) && typeof t.action == "string" && t.action !== "none" ? t : void 0;
  }
  get controlsAvailable() {
    const e = this.hass(), t = this.config.entity;
    return typeof t == "string" && this.canControl(e, C(e?.states, t)?.state);
  }
  choice(e, t = !0) {
    const n = this.selected(e);
    if (!n) return;
    const a = this.hass(), s = this.config.entity;
    if (!a || a.connected === !1 || typeof s != "string") return;
    const o = C(a.states, s);
    if (o) {
      if (this.allowUnavailableDetails && n.action === "more-info") return n;
      if (!(n.action !== "navigate" && n.action !== "url" && n.action !== "assist" && (!t || !this.canControl(a, o.state))))
        return n;
    }
  }
  get hasHold() {
    return !!this.choice("hold");
  }
  // An unavailable double action must not become two single taps.
  get hasDouble() {
    return !!this.selected("double_tap");
  }
  get canDouble() {
    return !!this.choice("double_tap");
  }
  get enabled() {
    return !!this.choice("tap") || this.hasHold || this.canDouble;
  }
  // Once a second press begins, wait for its release or cancellation.
  // Never run the queued single while the user is still pressing.
  beginNextPress() {
    clearTimeout(this.pending?.timer);
  }
  invalidateControls() {
    this.pending && (this.pending.controls = !1);
  }
  cancel() {
    clearTimeout(this.pending?.timer), this.pending = void 0;
  }
  tap(e, t, n = !0) {
    if (this.readOnly() || !this.host.isConnected || this.config.entity !== e || !this.enabled) {
      this.cancel();
      return;
    }
    const a = n && this.controlsAvailable;
    t || !this.hasDouble ? this.run("tap", e, a) : this.pending ? this.run("double_tap", e, this.pending.controls && a) : this.pending = { controls: a, timer: setTimeout(() => {
      this.pending && this.run("tap", e, this.pending.controls);
    }, 250) };
  }
  run(e, t, n = !0) {
    this.cancel();
    const a = this.choice(e, n);
    if (!(!a || !this.host.isConnected || this.readOnly() || this.config.entity !== t)) {
      if (a.action === "perform-action" || a.action === "call-service") {
        const s = a.perform_action || a.service;
        if (typeof s != "string" || !/^\w+\.\w+$/.test(s)) return;
      }
      this.host.dispatchEvent(new CustomEvent("hass-action", {
        bubbles: !0,
        composed: !0,
        detail: { config: this.config, action: e }
      }));
    }
  }
}
const ar = ir("toggle", "more-info");
class Md extends nr {
  gestures = ar;
  canControl = Ul;
  allowUnavailableDetails = !1;
}
const ei = "noctis-light-card", Vn = "noctis-light-card-editor";
function sr(i) {
  return i === "horizontal" || i === "vertical" ? i : "auto";
}
class Td extends X {
  static properties = { hass: { attribute: !1 }, preview: { attribute: !1 }, editMode: { attribute: !1 } };
  config = {};
  actions = new Md(this, () => this.hass, () => ye(this));
  lighting = new Cd(
    this,
    () => this.hass,
    () => ye(this),
    (e) => this.actions.run("hold", e),
    this.actions
  );
  static getConfigElement() {
    return document.createElement(Vn);
  }
  static getStubConfig() {
    return { type: `custom:${ei}` };
  }
  setConfig(e) {
    if (!T(e) || e.entity !== void 0 && !et(e.entity))
      throw new Error("Choisissez une entité de type light.");
    this.lighting.cancel(), this.config = e, this.actions.setConfig(e), this.requestUpdate();
  }
  getGridOptions() {
    return { columns: 4, rows: 1, min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return 1;
  }
  render() {
    const e = this.config, { effect: t, axis: n, strength: a } = Eo(e), s = J(e.name);
    return nt(s ?? "Noctis Lumière", p`
      <div class="tile" data-orientation=${sr(e.orientation)}
        data-effect=${t} data-direction=${n} ?data-hide-state=${e.show_state === !1}
        style=${Z({ "--lighting-intensity": String(a) })}>
        ${Gt(s)}
        ${et(e.entity) ? this.lighting.renderSingle(e.entity, J(e.light_name)) : p`<div class="lighting-placeholder" title="Choisir une lumière">
              <ha-icon .icon=${"mdi:lightbulb-outline"}></ha-icon><span class="lighting-name">Choisir une lumière</span>
            </div>`}
      </div>`, e.background_opacity, e.background_blur, e.text_size, e.icon_size);
  }
  static styles = [Ve, At, Sd, F`
    :host { --noctis-intrinsic-height: var(--row-height,var(--ha-section-grid-row-height,56px)) }
    /* A definite slot wins over the single-row intrinsic fallback, including in preview. */
    ha-card { display:block; container-type:size }
    .viewport, .tile { display:grid; grid-template:minmax(0,1fr) / minmax(0,1fr); min-inline-size:0; min-block-size:0 }
    .viewport { container-type:size }
    .tile {
      --lighting-angle:90deg;
      --tile-icon:min(var(--noctis-icon-size,clamp(28px,26cqmin,48px)),85cqw,65cqh);
      block-size:100%;
    }
    .tile .lighting-lamp, .tile .lighting-placeholder {
      inline-size:100%; block-size:100%; min-block-size:0; border:0;
      background:transparent; backdrop-filter:none; border-radius:var(--noctis-radius);
      grid-template-columns:auto minmax(0,1fr); align-items:center;
      justify-items:start; column-gap:min(6cqw,10px); row-gap:1px; padding:2px min(6cqw,12px);
      text-align:start;
    }
    .tile .lighting-icon { grid-row:1 / span 2 }
    .tile[data-hide-state] .lighting-state { display:none }
    .tile[data-hide-state] .lighting-icon { grid-row:auto }
    .tile[data-hide-state] .lighting-name { font-size:min(var(--noctis-text-size,14px),52cqh) }
    /* The existing multi-lamp styles are overlays. On a single tile the
       effect occupies the entire surface, so a contour is just the rim. */
    .tile[data-effect=uniform] .lighting-lamp[data-on]::before { background:var(--lamp-highlight) }
    .tile[data-effect=outline] .lighting-lamp[data-on]::before { background:none }
    .tile .lighting-icon ha-icon, .lighting-placeholder ha-icon {
      --mdc-icon-size:var(--tile-icon); --ha-icon-display-size:var(--tile-icon);
    }
    .lighting-name, .lighting-state {
      max-inline-size:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
    }
    .lighting-name { font-size:min(var(--noctis-text-size,14px),var(--tile-limit,38cqh)) }
    .lighting-state { font-size:min(calc(var(--noctis-text-size,14px) * .85),calc(var(--tile-limit,38cqh) * .85)) }
    .lighting-lamp[data-unavailable] .lighting-icon { color:var(--disabled-text-color,var(--noctis-muted)) }
    .tile[data-orientation=vertical] { --lighting-angle:180deg; --stack-icon:var(--tile-icon); --tile-limit:calc((100cqh - var(--tile-icon) - 14px) / 2.2) }
    .tile[data-orientation=vertical] :is(.lighting-lamp,.lighting-placeholder) {
      grid-template-columns:minmax(0,1fr); justify-items:center; text-align:center;
      padding:2px; row-gap:3px;
    }
    @container (min-height:78px) and (max-aspect-ratio: 6 / 5) {
      .tile[data-orientation=auto] { --lighting-angle:180deg; --stack-icon:var(--tile-icon); --tile-limit:calc((100cqh - var(--tile-icon) - 14px) / 2.2) }
      .tile[data-orientation=auto] :is(.lighting-lamp,.lighting-placeholder) {
        grid-template-columns:minmax(0,1fr); justify-items:center; text-align:center;
        padding:2px; row-gap:3px;
      }
    }
    @container (max-width:92px) {
      .tile { --tile-icon:min(var(--noctis-icon-size,23px),85cqw,42cqw,60cqh) }
      .tile .lighting-icon { grid-row:auto }
      .tile :is(.lighting-lamp,.lighting-placeholder) { column-gap:3px; padding-inline:2px }
      .lighting-name { font-size:min(var(--noctis-text-size,14px),max(10px,16cqw)) }
      .lighting-state { font-size:min(calc(var(--noctis-text-size,14px) * .85),max(9px,14cqw)) }
      .tile[data-orientation=horizontal] .lighting-state { display:none }
    }
    @container (max-width:42px) or ((max-width:63px) and (max-height:77px)) {
      .tile { --tile-icon:min(var(--noctis-icon-size,23px),85cqw,75cqh) }
      .tile :is(.lighting-lamp,.lighting-placeholder) {
        grid-template-columns:minmax(0,1fr); justify-items:center; padding:0;
      }
      .lighting-name, .lighting-state { display:none }
    }
    @container (max-height:77px) {
      .tile[data-orientation=vertical] .lighting-state { display:none }
      .tile[data-orientation=vertical] .lighting-name { font-size:min(var(--noctis-text-size,14px),27cqh) }
    }
    @container (max-height:77px) and (max-width:92px) {
      .lighting-state { display:none }
    }
    @container (min-height:78px) {
      .tile[data-hide-state] .lighting-name {
        font-size:min(var(--noctis-text-size,14px),max(10px,20cqw),calc((100cqh - var(--tile-icon) - 9px) / 1.15));
      }
    }
    @container (max-width:63px) {
      .tile[data-orientation=horizontal] :is(.lighting-lamp,.lighting-placeholder) {
        grid-template-columns:minmax(0,1fr); justify-items:center; padding:0;
      }
      .tile[data-orientation=horizontal] .lighting-name { display:none }
    }
    /* Keep the whole tile actionable, including the optional heading. */
    .tile:has(.noctis-title) {
      position:relative;
      --title-height:min(22px,29cqh);
    }
    .tile .noctis-title {
      position:absolute; inset:0 0 auto; z-index:1; pointer-events:none; text-align:center;
      padding:0 min(8px,4cqw); font-size:min(var(--noctis-text-size,13px),24cqh,16px);
      line-height:var(--title-height);
    }
    .tile .noctis-title + :is(.lighting-lamp,.lighting-placeholder) {
      padding-block-start:var(--title-height);
    }
    @container (min-height:78px) {
      .tile:has(.noctis-title) {
        --tile-icon:min(var(--noctis-icon-size,clamp(28px,26cqmin,48px)),65cqw,100cqh - var(--title-height) - 36px);
        --tile-limit:calc((100cqh - var(--title-height) - var(--stack-icon,0px) - 11px) / 2.2);
      }
      .tile:has(.noctis-title) .lighting-name { font-size:min(var(--noctis-text-size,14px),var(--tile-limit),max(10px,20cqw)) }
      .tile:has(.noctis-title) .lighting-state { font-size:min(calc(var(--noctis-text-size,14px) * .85),calc(var(--tile-limit) * .85),max(9px,16cqw)) }
    }
    @container (max-height:77px) {
      .tile:has(.noctis-title) { --tile-icon:min(var(--noctis-icon-size,25px),76cqw,54cqh) }
      .tile:has(.noctis-title) .lighting-name { font-size:min(var(--noctis-text-size,14px),30cqh) }
      .tile:has(.noctis-title) .lighting-state { font-size:min(calc(var(--noctis-text-size,14px) * .85),23cqh) }
      .tile[data-orientation=vertical]:has(.noctis-title) {
        --tile-icon:min(var(--noctis-icon-size,20px),76cqw,35cqh);
      }
      .tile[data-orientation=vertical]:has(.noctis-title) .lighting-name { font-size:min(var(--noctis-text-size,12px),22cqh) }
      .tile[data-orientation=vertical]:has(.noctis-title) :is(.lighting-lamp,.lighting-placeholder) { row-gap:1px }
    }
  `];
}
const or = F`
    .noctis-action { min-inline-size:0; display:grid; grid-template-columns:minmax(0,1fr); gap:4px }
    .noctis-action + .noctis-action { padding-block-start:12px; border-block-start:1px solid var(--editor-border) }
    .noctis-action details[open] { display:grid; gap:8px }
  `;
function rr(i, e, { key: t, label: n, fallback: a }, s, o = "de l’entité affichée") {
  const r = T(e[t]) ? e[t] : void 0, c = r?.action ?? a, l = (m, f) => {
    const b = { action: c, ...r };
    f === void 0 ? delete b[m] : b[m] = f, s(t, b);
  }, u = r?.confirmation, d = T(u) ? u : {}, h = (m, f) => p`
    <label><input type="checkbox" data-field=${f} .checked=${!!r?.[f]}
      @change=${(b) => l(f, b.currentTarget.checked || void 0)}>
      ${m}</label>`;
  return p`<div class="noctis-action" role="group" aria-label=${n} data-gesture=${t}>
    <ha-selector data-field=${t} .hass=${i} .label=${n}
      .selector=${{ ui_action: { default_action: a } }}
      .context=${{ entity_id: e.entity }} .value=${r} .required=${!1}
      @value-changed=${(m) => {
    m.stopPropagation(), s(t, m.detail.value);
  }}></ha-selector>
    ${c === "more-info" ? p`
      ${be(
    i,
    "entity",
    "Entité de la fiche",
    { entity: {} },
    r?.entity,
    (m) => l("entity", m || void 0)
  )}
      <small>Vide pour ouvrir la fiche ${o}.</small>` : g}
    ${c === "navigate" ? h("Remplacer la page dans l’historique", "navigation_replace") : g}
    ${c !== "none" ? h("Demander confirmation", "confirmation") : g}
    ${c !== "none" && u ? p`<details>
      <summary>Personnaliser la confirmation</summary>
      ${[["title", "Titre"], ["text", "Message"], ["confirm_text", "Bouton de confirmation"], ["dismiss_text", "Bouton d’annulation"]].map(([m, f]) => p`<label>${f}
          <input type="text" data-field=${m} placeholder="Par défaut" .value=${String(d[m] ?? "")}
            @input=${(b) => {
    const y = b.currentTarget.value, w = { ...d };
    y.trim() ? w[m] = y : delete w[m], l("confirmation", Object.keys(w).length ? w : !0);
  }}>
        </label>`)}
    </details>` : g}
  </div>`;
}
class qd extends X {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [st, or];
  navigation = new at(this);
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, He(this, n);
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = (a) => {
      (!a || et(a)) && this.updateConfig("entity", a || void 0);
    }, n = sr(e.orientation);
    return this.navigation.render({
      essentials: p`
        ${Ee(e.name, (a) => this.updateConfig("name", a))}
        ${this.hass && customElements.get("ha-selector") ? be(
        this.hass,
        "entity",
        "Lumière",
        { entity: { filter: [{ domain: "light" }] } },
        e.entity,
        t
      ) : p`<label>Lumière<input data-field="entity" placeholder="light.nom" pattern="light[.][a-z0-9_]+"
              .value=${ee(String(e.entity ?? ""))} @change=${(a) => {
        const s = a.currentTarget;
        s.reportValidity() && t(s.value);
      }}></label>`}
        ${Ee(e.light_name, (a) => this.updateConfig("light_name", a), "light_name")}
        <label>Orientation
          <select data-field="orientation" @change=${(a) => this.updateConfig("orientation", a.currentTarget.value)}>
            <option value="auto" ?selected=${n === "auto"}>Auto</option>
            <option value="horizontal" ?selected=${n === "horizontal"}>Horizontal</option>
            <option value="vertical" ?selected=${n === "vertical"}>Vertical</option>
          </select>
        </label>
        <label><input type="checkbox" data-field="show_state" .checked=${e.show_state !== !1}
          @change=${(a) => this.updateConfig("show_state", a.currentTarget.checked)}>
          Afficher l’état</label>
        <small>Personnalisez les gestes dans Actions.</small>`,
      actions: { summary: "Appui, appui long et double appui", fields: p`
        <small>Par défaut, un appui bascule la lumière et un appui long ouvre sa fiche.
          Au clavier, utilisez Entrée, Maj + F10 et Maj + Entrée pour les trois gestes.</small>
        ${ar.map((a) => rr(
        this.hass,
        e,
        a,
        (s, o) => this.updateConfig(s, o),
        "de la lampe"
      ))}` },
      appearance: { summary: "Fond, texte et illumination", fields: p`
        ${it(e, (a, s) => this.updateConfig(a, s))}
        ${tr(e, (a) => {
        this.config = { ...e, ...a }, He(this, this.config);
      })}` }
    });
  }
}
const ti = "noctis-thermostat-card", Gn = "noctis-thermostat-card-editor", cr = { ...We, off: "Arrêt" }, Ed = {
  heat: "#f0ac48",
  cool: "#69b5ff",
  dry: "#bc92ed",
  fan_only: "#4ecfc6",
  auto: "#80cc97",
  off: "#96a1b1",
  heat_cool: "#94a4f0"
};
function ki(i) {
  return { label: cr[i], icon: pa(i), accent: Ed[i] };
}
function va(i) {
  return typeof i == "string" && Object.hasOwn(cr, i);
}
function Zn(i) {
  return Array.isArray(i) ? [...new Set(i.filter(va))] : [];
}
function Od(i) {
  const e = Object.keys(i?.states ?? {}).filter((n) => Me("climate", n) && !C(i?.entities, n)?.hidden);
  if (e.length !== 1) return;
  const t = i?.states?.[e[0]];
  if (t && i?.connected !== !1 && va(t.state) && Zn(t.attributes.hvac_modes).includes(t.state)) return e[0];
}
function Ut(i, e) {
  const t = Me("climate", e.entity) ? e.entity : void 0, n = C(i?.states, t), a = Zn(n?.attributes.hvac_modes), s = e.modes === void 0 ? a : Zn(e.modes), o = s.filter((d) => a.includes(d)), r = i?.connected !== !1 && !!W(n), c = r && va(n?.state) && a.includes(n.state) ? n.state : void 0, l = !!(c && i?.callService && i.services?.climate?.set_hvac_mode), u = J(e.icon) ?? J(C(i?.entities, t)?.icon) ?? J(n?.attributes.icon) ?? "mdi:thermostat";
  return { id: t, state: n, advertised: a, selected: s, visible: o, available: r, current: c, enabled: l, icon: u };
}
function fi(i) {
  return typeof i == "number" && Number.isFinite(i);
}
function Nd(i, e) {
  const { temperature: t, target_temp_low: n, target_temp_high: a, temperature_unit: s } = e.attributes, o = s ?? i.config?.unit_system?.temperature, r = (c, l) => {
    const u = i.formatEntityAttributeValue?.(e, c);
    if (u) return u;
    const d = new Intl.NumberFormat(i.locale?.language, { maximumFractionDigits: 10 }).format(l);
    return typeof o == "string" && o ? `${d} ${o}` : d;
  };
  return (e.state === "heat_cool" || !fi(t)) && fi(n) && fi(a) && n <= a ? `${r("target_temp_low", n)} – ${r("target_temp_high", a)}` : fi(t) ? r("temperature", t) : void 0;
}
function Dd(i) {
  return i.replace(/^(.+?)\s*(°[CF]|K) – (.+?)\s*\2$/u, "$1–$3$2").replace(/\s+(?=°[CF]|K$)/gu, "");
}
const Id = F`
  :host {
    --noctis-intrinsic-height:calc(2 * var(--row-height,var(--ha-section-grid-row-height,56px)) + var(--row-gap,var(--ha-section-grid-row-gap,8px)));
  }
  ha-card { display:block }
  .viewport { container-type:size }
  .tile {
    --space:min(4cqw,10cqh,14px);
    --stacked-modes-height:min(40px,60%);
    --inline-modes-height:min(100%,56px);
    display:grid;
    grid-template:minmax(0,1fr) var(--stacked-modes-height) / minmax(0,1fr);
    gap:min(4px,3cqh); box-sizing:border-box; height:100%;
    padding:min(6cqh,10px) var(--space) min(10cqh,14px);
    font-family:var(--primary-font-family,system-ui,sans-serif);
  }
  button {
    display:flex; align-items:center; justify-content:center;
    padding:0; border:none; background:none; color:inherit; font:inherit;
    min-width:0; min-height:0; cursor:pointer; touch-action:manipulation;
    box-sizing:border-box; border-radius:12px;
  }
  button:disabled, button[aria-disabled=true] { cursor:default }
  button:focus-visible { outline:2px solid currentColor; outline-offset:-3px }
  .heading {
    gap:min(8px,2cqw); padding-inline:min(6px,1cqw); overflow:clip;
    font-size:min(var(--noctis-text-size,18px),28cqh); font-weight:600; line-height:1.15;
  }
  .identity {
    display:flex; flex:1; min-width:0; align-items:center; gap:inherit; overflow:clip;
  }
  .identity:only-child:not(:has(.name)) { justify-content:center }
  .leading {
    flex:none; --mdc-icon-size:min(var(--noctis-icon-size,24px),28cqh,24cqw);
    --ha-icon-display-size:var(--mdc-icon-size);
  }
  .name,.target,[role=status] { overflow:hidden; white-space:nowrap; text-overflow:ellipsis }
  .name { flex:1; text-align:start }
  .target { flex:none; max-width:100%; font-variant-numeric:tabular-nums; font-weight:500 }
  .compact { display:none }
  .heating {
    color:var(--state-climate-heat-color,#e99434); flex:none;
    --mdc-icon-size:min(19px,1em); --ha-icon-display-size:var(--mdc-icon-size);
  }
  .modes {
    display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr);
    min-width:0; min-height:0; border-radius:16px; overflow:clip;
    outline:1px solid color-mix(in srgb,var(--noctis-border) var(--noctis-background-opacity,100%),transparent);
    outline-offset:-1px;
  }
  .mode,.more { position:relative }
  .modes > button { container-type:size; border-radius:0 }
  .modes > :is([aria-pressed=true],[data-active]) { border-radius:inherit }
  .modes ha-icon {
    --mdc-icon-size:min(var(--noctis-icon-size,24px),72cqh,66cqw);
    --ha-icon-display-size:var(--mdc-icon-size);
  }
  .modes .caption { display:none }
  @container (min-width:170px) and (min-height:40px) {
    .modes .caption {
      display:inline; margin-inline-start:6px; font-size:min(var(--noctis-text-size,14px),15px);
      max-width:calc(100cqw - 55px); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
    }
  }
  .mode[aria-pressed=true],.more[data-active] {
    background:color-mix(in srgb,var(--accent) 38%,transparent);
    box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--accent) 75%,var(--noctis-text));
  }
  .mode[aria-pressed=true]::after,.more[data-active]::after {
    content:""; position:absolute; bottom:4px; width:14px; height:3px;
    background:currentColor; border-radius:4px;
  }
  .mode:disabled[aria-pressed=false] ha-icon { opacity:.64 }
  @media (hover:hover) {
    :is(.mode[aria-disabled=false],.more:enabled:not([data-active])):hover {
      background:color-mix(in srgb,var(--noctis-text) 14%,transparent);
    }
    .heading:enabled:hover { background:color-mix(in srgb,var(--noctis-text) 5%,transparent) }
  }
  [role=status] { color:var(--noctis-muted); font-size:min(14px,20cqh); text-align:center; pointer-events:none }
  [role=status]:empty { display:none }
  .tile:has([role=status]:not(:empty)) .heading { padding-bottom:min(18px,16cqh) }
  [role=status]:not(:empty) { grid-area:1/1; align-self:end }
  .heading { grid-area:1/1 }
  .tile[data-empty] { grid-template-rows:minmax(0,1fr) 0; gap:0 }
  .tile[data-empty] .modes { display:none }
  .tile[data-empty]:has([role=status]:not(:empty)) .heading { padding-bottom:0 }
  .modes { grid-area:2/1 }
  @container (max-width:205px) and (min-height:79px) {
    .tile {
      --inline-modes-height:min(100%,50px);
    }
    .heading { gap:min(6px,2cqw); font-size:min(var(--noctis-text-size,15px),25cqh,13cqw) }
    .leading { --mdc-icon-size:min(var(--noctis-icon-size,21px),19cqh,24cqw) }
  }
  @container (max-height:78px) {
    .tile {
      --inline-modes-height:min(100%, max(38px, calc(100% - 6px)));
      grid-template:minmax(0,1fr) / minmax(0,1fr) 54%; padding:min(6px,10cqh) var(--space); gap:min(6px,2cqw);
    }
    .heading { gap:min(6px,2cqw); font-size:min(var(--noctis-text-size,15px),34cqh) }
    .modes { grid-area:1/2; align-self:center; height:var(--inline-modes-height) }
    .tile[data-empty] { grid-template:minmax(0,1fr) / minmax(0,1fr) 0; gap:0 }
    .tile:has([role=status]:not(:empty)) .heading { padding-bottom:14px }
    [role=status] { text-align:start }
  }
  @container (max-height:78px) and (max-width:309px) {
    .heading { font-size:min(var(--noctis-text-size,14px),34cqh,12cqw) }
  }
  @container (max-height:78px) and (max-width:135px) {
    .tile { grid-template:minmax(0,1fr) minmax(0,1fr) / minmax(0,1fr); padding:1px 3px; gap:1px }
    .heading { gap:3px; font-size:min(var(--noctis-text-size,12px),34cqh,23cqw); padding-inline:min(4px,3cqw) }
    .modes { grid-area:2/1; align-self:stretch; height:auto; border-radius:10px }
    .mode[aria-pressed=true]::after,.more[data-active]::after { height:2px; bottom:2px; width:10px }
    .tile:has([role=status]:not(:empty)) .heading { padding:0 }
    .tile:has([role=status]:not(:empty)) .heading > * { display:none }
    [role=status]:not(:empty) { text-align:center; align-self:center }
  }
  @container (max-width:205px) or ((max-height:78px) and (max-width:309px)) {
    .target .full { display:none }
    .target .compact { display:inline }
  }
  @container (max-width:105px) {
    .target[data-range] { font-size:min(1em,13cqw) }
  }
  @container (min-width:136px) and (max-width:309px) and (max-height:78px) {
    /* A half-section can hold a single menu button beside the title.
       Keep the whole setpoint visible before allocating extra mode slots. */
    .tile:not([data-empty]):has(.identity + .target) {
      padding-inline:4px;
      grid-template-columns:minmax(0,1fr) max(44px,min(54%,calc(100% - 134px)));
    }
    .heading:has(.identity + .target) { gap:2px; padding-inline:0 }
    .heading:has(.target) :is(.leading,.heating) { --mdc-icon-size:min(var(--noctis-icon-size,24px),14px) }
    /* Scale both texts together. A fixed width cap alone made two
       different text settings render the same range in a half-section. */
    .heading:has(.identity + .target[data-range]) {
      --requested-size:var(--noctis-text-size,14px);
      font-size:min(var(--requested-size),34cqh,8.25cqw,calc(4cqw + var(--requested-size) * .4));
    }
  }
  @container (min-width:136px) and (max-width:176px) and (max-height:78px) {
    .heading:has(.identity + .target) { font-size:min(var(--noctis-text-size,14px),9cqw) }
  }
  @container (min-width:206px) and (max-width:310px) and (min-height:79px) {
    .target[data-range] .full { display:none }
    .target[data-range] .compact { display:inline }
  }
  @container (max-width:60px) {
    .identity:has(+ .target) { display:none }
    .target { font-size:min(1em,23cqw); text-align:center }
    .target[data-range] { overflow-wrap:anywhere; white-space:normal }
  }
  .target:only-child { text-align:center; max-width:100% }
  .link { font-size:min(14px,27cqh,24cqw); font-weight:500 }
  /* Keep the native details action in reach even with all fields hidden. */
  @container (min-width:94px) {
    .tile[data-inline]:not([data-empty]) {
      grid-template:minmax(0,1fr) / clamp(44px,14%,64px) minmax(0,1fr);
      align-content:center; gap:min(6px,2cqw); padding-block:min(6px,10cqh);
    }
    .tile[data-inline] .modes { grid-area:1/2; align-self:center; height:var(--inline-modes-height) }
    .tile[data-inline] [role=status]:not(:empty) { font-size:min(12px,20cqh); text-align:center }
  }
  .chevron {
    position:absolute; right:6px; top:7px; border:solid currentColor; border-width:0 1.5px 1.5px 0;
    transform:rotate(45deg); width:4px; height:4px;
  }
  [popover] {
    font-family:var(--primary-font-family,system-ui,sans-serif);
    position:fixed; margin:0; inset:auto; padding:6px; border:1px solid var(--noctis-border); border-radius:16px;
    background:var(--card-background-color,#161b23); color:var(--noctis-text);
    box-shadow:0 4px 18px rgb(0 0 0/.22); overflow:auto; overscroll-behavior:contain; box-sizing:border-box;
  }
  [popover] .mode { width:100%; min-height:46px; gap:12px; padding:8px 12px; justify-content:start; text-align:start; overflow-wrap:anywhere }
  [popover] .mode + .mode { margin-top:4px }
  [popover] .mode[aria-pressed=true]::after { left:17px }
  [popover] .mode ha-icon { flex:none }
`;
class Pd extends X {
  static properties = { hass: { attribute: !1 }, preview: { attribute: !1 }, editMode: { attribute: !1 } };
  static styles = [Ve, At, Id];
  config = {};
  observer;
  anchorListeners;
  slots = 1;
  pending;
  error;
  static getConfigElement() {
    return document.createElement(Gn);
  }
  static getStubConfig(e) {
    const t = Od(e);
    return { type: `custom:${ti}`, ...t ? { entity: t } : {} };
  }
  setConfig(e) {
    if (!T(e) || e.entity !== void 0 && !Me("climate", e.entity))
      throw new Error("Choisissez une entité de type climate.");
    e.entity !== this.config.entity && (this.closeModes(), this.finish()), this.config = e, this.requestUpdate();
  }
  getGridOptions() {
    return { columns: 12, rows: 2, min_columns: 2, min_rows: 1 };
  }
  getCardSize() {
    return 2;
  }
  connectedCallback() {
    super.connectedCallback(), this.updateComplete.then(() => {
      !this.isConnected || this.observer || (this.observer = new ResizeObserver(([e]) => {
        const t = Math.max(1, Math.floor(e.contentRect.width / 44));
        t !== this.slots && (this.closeModes(), this.slots = t, this.requestUpdate());
      }), this.observer.observe(this.renderRoot.querySelector(".modes")));
    });
  }
  disconnectedCallback() {
    this.observer?.disconnect(), this.observer = void 0, this.closeModes(), this.finish(), super.disconnectedCallback();
  }
  finish(e = "") {
    clearTimeout(this.pending?.timer), this.error = e && this.pending ? { mode: this.pending.mode, message: e } : void 0, this.pending = void 0, this.requestUpdate();
  }
  updated() {
    const { current: e, visible: t, enabled: n } = Ut(this.hass, this.config), a = this.pending ?? this.error;
    a && (!n || e === a.mode || !t.includes(a.mode)) && this.finish(), this.anchorListeners && (!n || t.length <= this.slots || ye(this)) && this.closeModes();
  }
  async activate(e, t, n) {
    e.stopPropagation();
    const a = this.hass, s = Ut(a, this.config);
    if (!e.isTrusted || !this.isConnected || ye(this) || this.pending || !a?.callService || !s.enabled || s.id !== t || !s.visible.includes(n) || s.current === n) return;
    this.closeModes(), this.error = void 0;
    const o = { mode: n, timer: setTimeout(() => {
      this.pending === o && this.finish("Mode non confirmé");
    }, 12e3) };
    this.pending = o, this.requestUpdate();
    try {
      await a.callService("climate", "set_hvac_mode", { hvac_mode: n }, { entity_id: t });
    } catch {
      this.pending === o && this.finish("Commande refusée");
    }
  }
  placeModes(e) {
    if (this.anchorListeners?.abort(), this.anchorListeners = void 0, e.newState !== "open") return;
    const t = this.renderRoot.querySelector(".more");
    if (!t || ye(this)) {
      e.preventDefault();
      return;
    }
    const n = e.currentTarget, a = t.getBoundingClientRect(), s = window.innerHeight - a.bottom, o = s < 310 && a.top > s, r = Math.min(256, window.innerWidth - 16);
    n.style.width = `${r}px`, n.style.left = `${Math.max(8, Math.min(a.right - r, window.innerWidth - r - 8))}px`, n.style.top = o ? "auto" : `${a.bottom + 5}px`, n.style.bottom = o ? `${window.innerHeight - a.top + 5}px` : "auto", n.style.maxHeight = `${Math.max(48, (o ? a.top : s) - 13)}px`, this.anchorListeners = new AbortController();
    const c = { signal: this.anchorListeners.signal, passive: !0 }, l = () => this.closeModes();
    window.addEventListener("resize", l, c);
    for (let u = this.parentNode; u; u = u instanceof ShadowRoot ? u.host : u.parentNode)
      u.addEventListener("scroll", l, c);
  }
  closeModes() {
    this.anchorListeners?.abort(), this.anchorListeners = void 0, this.renderRoot?.querySelector("[popover]")?.hidePopover?.();
  }
  render() {
    const e = this.config, { id: t, state: n, available: a, current: s, enabled: o, visible: r, advertised: c, icon: l } = Ut(this.hass, e), u = J(e.name) ?? J(n?.attributes.friendly_name) ?? t ?? "Thermostat", d = ye(this), h = a && e.show_target !== !1 ? Nd(this.hass, n) : void 0, m = a && n?.attributes.hvac_action === "heating", f = e.show_name !== !1, b = e.show_icon === !0, y = f || b || m, w = t ? a ? c.length ? s ? o ? this.error?.message ?? (this.pending ? "En attente…" : "") : "Commande indisponible" : "Mode inconnu" : "Aucun mode disponible" : "Indisponible" : "Choisir un thermostat", x = [u, h, m && "Chauffe en cours", s && ki(s).label, w].filter(Boolean).join(", "), _ = r.length > this.slots, k = r.slice(0, _ ? this.slots - 1 : this.slots), v = r.slice(k.length), $ = s && v.includes(s) ? ki(s) : void 0, z = $ ? `Autres modes, ${$.label} sélectionné` : "Autres modes", A = (S) => {
      const { icon: q, label: O, accent: N } = ki(S);
      return p`<button type="button" class="mode" data-mode=${S} aria-label=${O} title=${O}
        aria-pressed=${String(S === s)} style=${`--accent:${N}`}
        ?disabled=${d || !o} aria-disabled=${String(d || !o || !!this.pending || S === s)}
        @click=${(D) => this.activate(D, t, S)}>
        <ha-icon aria-hidden="true" .icon=${q}></ha-icon>
        <span class="caption">${O}</span>
      </button>`;
    };
    return nt(u, p`
      <div class="tile" ?data-empty=${!r.length} ?data-inline=${!f && !b && !h}>
        <button type="button" class="heading" title=${x} aria-label=${`Fiche de ${x}`}
          ?disabled=${!t || !n || d} @click=${(S) => {
      S.stopPropagation(), S.isTrusted && this.isConnected && !ye(this) && t && t === this.config.entity && Ue(this, t);
    }}>
          ${y ? p`<span class="identity">
            ${b ? p`<ha-icon class="leading" aria-hidden="true" .icon=${l}></ha-icon>` : g}
            ${f ? p`<span class="name" dir="auto">${u}</span>` : g}
            ${m ? p`<ha-icon class="heating" aria-hidden="true" .icon=${"mdi:fire"}></ha-icon>` : g}
          </span>` : g}
          ${!y && !h ? p`<span class="link">Fiche</span>` : g}
          ${h ? p`<span class="target" ?data-range=${h.includes(" – ")} dir="auto">
            <span class="full">${h}</span><span class="compact">${Dd(h)}</span>
          </span>` : g}
        </button>
        <div class="modes noctis-panel" role="group" aria-label="Modes du thermostat" aria-busy=${String(!!this.pending)}>
          ${Se(k, (S) => S, A)}
          ${_ ? p`<button type="button" popovertarget="extra-modes" class="more" title=${z}
            ?data-active=${!!$} style=${$ ? `--accent:${$.accent}` : g}
            aria-label=${z} ?disabled=${d || !o}>
            <ha-icon aria-hidden="true" .icon=${$?.icon ?? "mdi:dots-horizontal"}></ha-icon>
            ${$ ? p`<span class="chevron" aria-hidden="true"></span>` : g}
          </button>` : g}
        </div>
        <span role="status">${w}</span>
      </div>
      ${_ ? p`<div id="extra-modes" popover="auto" role="group" aria-label="Autres modes"
        @beforetoggle=${this.placeModes}>${Se(v, (S) => S, A)}</div>` : g}
    `, e.background_opacity, e.background_blur, e.text_size, e.icon_size);
  }
}
class jd extends X {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  navigation = new at(this);
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e) {
    if (!this.config) return;
    const t = { ...this.config, ...e };
    for (const n of Object.keys(e)) t[n] === void 0 && delete t[n];
    this.config = t, He(this, t);
  }
  modeChoices(e) {
    const { id: t, available: n, selected: a, advertised: s } = Ut(this.hass, e);
    if (!t) return p`<small>Choisissez un thermostat pour afficher ses modes.</small>`;
    const o = [...a, ...s.filter((c) => !a.includes(c))], r = async (c, l) => {
      const u = [...a], d = u.indexOf(c);
      u.splice(d, 1), u.splice(d + l, 0, c), this.updateConfig({ modes: u }), await this.updateComplete;
      const h = this.renderRoot.querySelector(`[data-mode="${c}"]`);
      (h?.querySelector(`button[data-step="${l}"]:enabled`) ?? h?.querySelector("input"))?.focus();
    };
    return p`<div role="group" aria-label="Modes visibles">
      <strong>Modes visibles</strong>
      ${n ? s.length ? g : p`<p>Aucun mode annoncé.</p>` : p`<p>Thermostat indisponible. Vos choix restent enregistrés.</p>`}
      ${Se(o, (c) => c, (c, l) => {
      const { label: u, icon: d } = ki(c), h = a.includes(c), m = !s.includes(c);
      return p`<div class="row" data-mode=${c}>
          <label>
            <input type="checkbox" .checked=${h}
              @change=${() => this.updateConfig({ modes: h ? a.filter((f) => f !== c) : [...a, c] })}>
            <ha-icon aria-hidden="true" .icon=${d}></ha-icon>
            <span>${u}${m ? p`<small>Non annoncé</small>` : g}</span>
          </label>
          ${h ? [-1, 1].map((f) => p`<button type="button" data-step=${f}
            aria-label=${`${f < 0 ? "Monter" : "Descendre"} ${u}`}
            ?disabled=${l + f < 0 || l + f >= a.length}
            @click=${() => r(c, f)}>${f < 0 ? "↑" : "↓"}</button>`) : g}
        </div>`;
    })}
      ${e.modes === void 0 ? p`<small>Tous les modes annoncés, dans l’ordre du thermostat.</small>` : p`<small>${a.length ? "Les nouveaux modes restent décochés." : "Aucun bouton de mode."}</small>
          <button type="button" class="reset" @click=${() => this.updateConfig({ modes: void 0 })}>
            Suivre les modes du thermostat</button>`}
    </div>`;
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = (n, a, s) => p`
      <label><input type="checkbox" role="switch" data-field=${n} .checked=${s}
        @change=${(o) => this.updateConfig({ [n]: o.currentTarget.checked })}>
        ${a}</label>`;
    return this.navigation.render({
      essentials: p`
        ${be(
        this.hass,
        "entity",
        "Thermostat",
        { entity: { filter: [{ domain: "climate" }] } },
        e.entity,
        (n) => {
          const a = n || void 0;
          a !== e.entity && (!a || Me("climate", a)) && this.updateConfig({ entity: a, modes: void 0 });
        }
      )}
        ${t("show_name", "Afficher le titre", e.show_name !== !1)}
        ${e.show_name !== !1 ? Ee(e.name, (n) => this.updateConfig({ name: n })) : g}
        ${t("show_icon", "Afficher l’icône", e.show_icon === !0)}
        ${e.show_icon === !0 ? be(
        this.hass,
        "icon",
        "Icône du thermostat",
        { icon: {} },
        Ut(this.hass, e).icon,
        (n) => this.updateConfig({ icon: J(n) })
      ) : g}
        ${t("show_target", "Afficher la consigne", e.show_target !== !1)}
        ${this.modeChoices(e)}`,
      appearance: { summary: "Fond, flou, texte et icônes", fields: it(e, (n, a) => this.updateConfig({ [n]: a })) }
    });
  }
  static styles = [st, F`
    .row { display:flex; align-items:center; gap:4px; border-bottom:1px solid var(--editor-border) }
    label { flex:1; min-inline-size:0 }
    ha-icon { flex:none; --mdc-icon-size:20px; --ha-icon-display-size:20px }
    button { font:inherit; background:none; color:inherit; border:0; border-radius:8px }
    .row button { min-width:44px; font-size:20px }
    button:disabled { opacity:.35; cursor:default }
    button:enabled:hover { background:var(--secondary-background-color) }
    .reset { border:1px solid var(--editor-border); padding:6px 12px }
    small { display:block; margin-block:6px }
    @container (max-width:290px) { .row ha-icon { display:none } }
  `];
}
const Kn = {
  auto: "Automatique",
  accent: "Accent du thème",
  neutral: "Neutre",
  red: "Rouge",
  orange: "Orange",
  gold: "Or",
  green: "Vert",
  teal: "Turquoise",
  blue: "Bleu",
  purple: "Violet",
  pink: "Rose"
}, Rd = {
  accent: "var(--accent-color, var(--noctis-focus))",
  neutral: "var(--noctis-muted)",
  red: "#d44450",
  orange: "#c76122",
  gold: "#a67513",
  green: "#458637",
  teal: "#168677",
  blue: "#3675d9",
  purple: "#8c5cce",
  pink: "#c9498a"
};
function Fi(i, e) {
  return typeof i == "string" && Object.hasOwn(Kn, i) ? i : e;
}
function bn(i, e = "var(--noctis-focus)") {
  return i === "auto" ? e : Rd[i];
}
const ii = "noctis-entity-card", Yn = "noctis-entity-card-editor", Jn = { name: "Nom", state: "État", last_changed: "Temps depuis le dernier changement", none: "Aucun" };
function Li(i) {
  return typeof i == "string" && /^\w+\.\w+$/.test(i) ? i : void 0;
}
const Fd = /* @__PURE__ */ new Set([
  "automation",
  "binary_sensor",
  "calendar",
  "fan",
  "humidifier",
  "input_boolean",
  "light",
  "remote",
  "schedule",
  "script",
  "siren",
  "switch",
  "update"
]);
function lr(i, e) {
  if (!i) return !1;
  const t = i.split(".", 1)[0];
  return Fd.has(t) || (t === "group" || t === "sensor") && (e === "on" || e === "off");
}
function Ld(i, e, t, n) {
  if (!e) return;
  if (n) return bn("neutral");
  const a = lr(e, t);
  if (a && t === "off")
    return bn(
      Fi(i.icon_color_off, "neutral"),
      "var(--state-inactive-color, var(--noctis-muted))"
    );
  const s = e.split(".", 1)[0], o = a && t === "on" ? `var(--state-${s}-on-color, var(--state-${s}-active-color, var(--state-active-color, var(--noctis-focus))))` : "var(--noctis-focus)";
  return bn(Fi(i.icon_color, "auto"), o);
}
function dr(i) {
  const e = (o, r) => typeof o == "string" && Object.hasOwn(Jn, o) ? o : r, t = e(i.primary, "name"), n = e(i.secondary, "state"), a = J(i.icon), s = i.icon_mode === "hidden" || i.icon_mode === "native" || i.icon_mode === "custom" ? i.icon_mode : a ? "custom" : "native";
  return {
    first: t,
    second: n,
    mode: s,
    icon: a,
    vertical: i.orientation === "vertical",
    empty: s === "hidden" && t === "none" && n === "none"
  };
}
const Cs = /* @__PURE__ */ new Map();
function Hd(i, e) {
  const t = Cs.get(e);
  if (t?.language === i) return t.format;
  const n = { style: "short", numeric: e };
  let a;
  try {
    a = new Intl.RelativeTimeFormat(i, n);
  } catch {
    a = new Intl.RelativeTimeFormat("fr", n);
  }
  return Cs.set(e, { language: i, format: a }), a;
}
function Ud(i, e, t = "fr") {
  const n = i ? Date.parse(i) : NaN;
  if (!Number.isFinite(n)) return;
  const a = Math.max(0, e - n), [s, o] = a < 6e4 ? ["second", 1e3] : a < 36e5 ? ["minute", 6e4] : a < 864e5 ? ["hour", 36e5] : ["day", 864e5], r = Math.floor(a / o);
  return { text: Hd(t, s === "day" ? "always" : "auto").format(-r, s), next: e + o - a % o };
}
function Ss(i, e, t) {
  const n = dr(e), a = Li(e.entity), s = C(i?.states, a), o = J(e.name) ?? (s && J(i?.formatEntityName?.(s))) ?? J(s?.attributes.friendly_name) ?? J(C(i?.entities, a)?.name) ?? a ?? "Choisir une entité", r = J(s?.attributes.unit_of_measurement), c = i?.connected === !1, l = a ? c ? "Déconnecté" : s ? i?.formatEntityState?.(s) || (s.state === "unavailable" ? "Indisponible" : s.state === "unknown" ? "Inconnu" : r ? `${s.state} ${r}` : s.state) : "Entité introuvable" : "", u = !s || c || ["unavailable", "unknown"].includes(s.state), d = !c && (n.first === "last_changed" || n.second === "last_changed") ? Ud(s?.last_changed, t, i?.locale?.language) : void 0, h = { name: o, state: l, last_changed: d?.text ?? (u ? l : "—"), none: "" };
  return {
    ...n,
    id: a,
    entity: s,
    unavailable: u,
    name: o,
    state: l,
    relative: d,
    primary: a ? h[n.first] : "Choisir une entité",
    secondary: a ? h[n.second] : ""
  };
}
const ur = ir("more-info");
class Bd extends nr {
  gestures = ur;
  allowUnavailableDetails = !0;
  canControl(e, t) {
    return !!e?.callService && e.connected !== !1 && !!t && t !== "unknown" && t !== "unavailable";
  }
}
class Wd {
  press;
  space;
  actions;
  readOnly;
  id = "";
  constructor(e, t) {
    this.actions = e, this.readOnly = t;
  }
  sync(e, t) {
    (this.id !== e || !t) && this.cancel(), this.id = e, this.actions.controlsAvailable || (this.actions.invalidateControls(), this.press && (this.press.controls = !1), this.space && (this.space.controls = !1));
  }
  cancel = () => {
    this.actions.cancel(), this.press = void 0, this.space = void 0;
  };
  down = (e) => {
    if (!(!e.isTrusted || this.readOnly())) {
      if (!e.isPrimary || e.button !== 0 || this.press || this.space) return this.cancel();
      this.actions.beginNextPress(), this.press = {
        pointer: e.pointerId,
        start: e.timeStamp,
        x: e.clientX,
        y: e.clientY,
        controls: this.actions.controlsAvailable
      }, e.currentTarget.setPointerCapture(e.pointerId);
    }
  };
  move = (e) => {
    const t = this.press;
    if (t?.pointer !== e.pointerId) return;
    const n = e.currentTarget.getBoundingClientRect();
    (Math.hypot(e.clientX - t.x, e.clientY - t.y) > 12 || e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) && this.cancel();
  };
  lost = (e) => {
    this.press?.pointer === e.pointerId && this.cancel();
  };
  up = (e) => {
    this.move(e);
    const t = this.press;
    !e.isTrusted || t?.pointer !== e.pointerId || (this.press = void 0, e.timeStamp - t.start >= 500 ? this.actions.run("hold", this.id, t.controls) : this.actions.tap(this.id, !1, t.controls));
  };
  click = (e) => {
    e.stopPropagation(), e.isTrusted && e.detail === 0 && this.actions.tap(this.id, !0);
  };
  key = (e) => {
    if (!e.isTrusted || this.readOnly()) return;
    if (e.key === " ") {
      e.preventDefault(), e.stopPropagation(), e.repeat || (this.cancel(), this.space = { controls: this.actions.controlsAvailable });
      return;
    }
    e.key === "Escape" && this.cancel(), e.key === "Enter" && (e.repeat || this.space) && e.preventDefault();
    const t = e.shiftKey && e.key === "Enter", n = e.key === "ContextMenu" || e.shiftKey && e.key === "F10";
    !t && !n || (e.preventDefault(), e.stopPropagation(), this.cancel(), e.repeat || this.actions.run(t ? "double_tap" : "hold", this.id));
  };
  release = (e) => {
    if (!e.isTrusted || e.key !== " ") return;
    e.preventDefault(), e.stopPropagation();
    const t = this.space;
    this.space = void 0, t && this.actions.tap(this.id, !0, t.controls);
  };
  blur = () => {
    this.space = void 0;
  };
}
const Vd = F`
  :host { --noctis-intrinsic-height:var(--row-height,var(--ha-section-grid-row-height,56px)) }
  ha-card:has(button[data-orientation=vertical]) {
    --noctis-intrinsic-height:calc(2 * var(--row-height,var(--ha-section-grid-row-height,56px)) + var(--row-gap,8px));
  }
  ha-card { display:block }
  .viewport { container-type:size }
  button {
    all:unset;
    box-sizing:border-box; inline-size:100%; block-size:100%; display:flex;
    align-items:center; gap:min(4cqw,10px); padding:2px min(5cqw,14px);
    border-radius:inherit; font-family:var(--primary-font-family,system-ui,sans-serif);
    --size:min(var(--noctis-icon-size,28px),90cqh,65cqw);
    --limit:44cqh;
  }
  button:enabled { cursor:pointer; touch-action:manipulation; user-select:none; -webkit-touch-callout:none }
  button:focus-visible { outline:2px solid var(--noctis-focus); outline-offset:-3px }
  button:enabled:active > * { opacity:.75 }
  ha-state-icon, ha-icon {
    flex:none; display:grid; place-content:center;
    color:var(--noctis-focus); inline-size:var(--size); block-size:var(--size);
    --icon-primary-color:currentColor; --icon-secondary-color:currentColor;
    --mdc-icon-size:var(--size); --ha-icon-display-size:var(--size);
  }
  .fields {
    display:grid; grid-template-columns:minmax(0,1fr); gap:1px;
    min-inline-size:0; max-inline-size:100%; font-variant-numeric:tabular-nums;
    font-size:min(var(--noctis-text-size,14px),var(--limit)); line-height:1.13;
  }
  .fields span { min-inline-size:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
  .fields span:first-child { font-weight:600 }
  .secondary:not(:only-child) { font-size:.88em; color:var(--noctis-muted) }
  button:has(.fields span:only-child) { --limit:78cqh }
  button:not(:has(.fields)) { justify-content:center; --size:min(var(--noctis-icon-size,30px),90cqh,90cqw) }
  button[data-orientation=vertical] {
    flex-direction:column; justify-content:center; text-align:center;
    gap:min(4cqh,6px); padding:2px min(3cqw,6px);
  }
  button[data-orientation=vertical]:has(.fields:not(:only-child)) {
    --size:min(var(--noctis-icon-size,32px),86cqw,100cqh - 34px);
    --limit:calc((96cqh - var(--size) - 6px) / 2.15);
  }
  button[data-orientation=vertical]:has(.fields:not(:only-child) span:only-child) {
    --size:min(var(--noctis-icon-size,32px),86cqw,100cqh - 22px);
    --limit:calc((96cqh - var(--size) - 5px) / 1.15);
  }
  @container (max-width:110px) {
    button[data-orientation=horizontal]:has(.fields) { padding-inline:3px; gap:4px; --size:min(var(--noctis-icon-size,24px),40cqw,88cqh) }
  }
  @container (max-width:64px) {
    button[data-orientation=horizontal]:has(.fields:not(:only-child)) { justify-content:center; padding:0; --size:min(var(--noctis-icon-size,26px),90cqw,88cqh) }
    button[data-orientation=horizontal] .fields:not(:only-child) { display:none }
    button:has(.fields:only-child) { padding-inline:1px; justify-content:center }
  }
`;
class Gd extends X {
  static properties = { hass: { attribute: !1 }, preview: { attribute: !1 }, editMode: { attribute: !1 } };
  static styles = [Ve, At, Vd];
  config = {};
  actions = new Bd(this, () => this.hass, () => ye(this));
  gestures = new Wd(this.actions, () => ye(this));
  clock;
  view = Ss(void 0, {}, Date.now());
  enabled = !1;
  static getConfigElement() {
    return document.createElement(Yn);
  }
  static getStubConfig() {
    return { type: `custom:${ii}` };
  }
  setConfig(e) {
    if (!T(e) || e.entity !== void 0 && !Li(e.entity))
      throw new Error("Choisissez une entité Home Assistant.");
    this.gestures.cancel(), this.config = e, this.actions.setConfig(e), this.requestUpdate();
  }
  getGridOptions() {
    return { columns: 6, rows: this.getCardSize(), min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.config.orientation === "vertical" ? 2 : 1;
  }
  connectedCallback() {
    super.connectedCallback(), this.requestUpdate();
  }
  disconnectedCallback() {
    this.gestures.cancel(), this.schedule(void 0), super.disconnectedCallback();
  }
  schedule(e) {
    this.clock?.next !== e && (clearTimeout(this.clock?.timer), this.clock = void 0, e !== void 0 && this.isConnected && (this.clock = { next: e, timer: setTimeout(() => {
      this.clock = void 0, this.requestUpdate();
    }, Math.max(1, e - Date.now())) }));
  }
  willUpdate() {
    this.view = Ss(this.hass, this.config, Date.now()), this.enabled = !this.view.empty && !ye(this) && this.actions.enabled, this.gestures.sync(this.view.id ?? "", this.enabled), this.schedule(this.view.relative?.next);
  }
  icon() {
    const { id: e, entity: t, mode: n, icon: a, unavailable: s } = this.view;
    if (e && n === "hidden") return g;
    const o = Z({ color: Ld(this.config, e, t?.state, s) });
    return t && (n !== "custom" || !a) ? p`<ha-state-icon aria-hidden="true" style=${o} .hass=${this.hass} .stateObj=${t}></ha-state-icon>` : p`<ha-icon aria-hidden="true" style=${o} .icon=${n === "custom" && a ? a : e ? "mdi:alert-circle-outline" : "mdi:shape-outline"}></ha-icon>`;
  }
  render() {
    const { name: e, state: t, relative: n, vertical: a, primary: s, secondary: o, unavailable: r, id: c } = this.view, l = [e, t, n?.text].filter(Boolean).join(" · "), u = [this.actions.hasHold && "ContextMenu Shift+F10", this.actions.canDouble && "Shift+Enter"].filter(Boolean), d = this.gestures, h = this.config;
    return nt(e, p`
      <button type="button" aria-label=${l} title=${l} ?disabled=${!this.enabled}
        aria-keyshortcuts=${this.enabled && u.length ? u.join(" ") : g}
        data-orientation=${a ? "vertical" : "horizontal"} ?data-unavailable=${!!c && r}
        @pointerdown=${d.down} @pointermove=${d.move} @pointerup=${d.up}
        @pointercancel=${d.cancel} @lostpointercapture=${d.lost} @keydown=${d.key} @keyup=${d.release} @blur=${d.blur}
        @contextmenu=${(m) => m.preventDefault()} @click=${d.click}>
        ${this.icon()}
        ${s || o ? p`<span class="fields">
          ${s ? p`<span class="primary" dir="auto">${s}</span>` : g}
          ${o ? p`<span class="secondary" dir="auto">${o}</span>` : g}
        </span>` : g}
      </button>`, h.background_opacity, h.background_blur, h.text_size, h.icon_size);
  }
}
class Zd extends X {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [st, or, F`
    .pair { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px }
    @container (max-width:340px) { .pair { grid-template-columns:minmax(0,1fr) } }
    fieldset { display:grid; gap:4px; margin:0; border:1px solid var(--editor-border); border-radius:8px; padding:8px }
  `];
  navigation = new at(this);
  setConfig(e) {
    this.config = e;
  }
  updateConfig = (e, t) => {
    if (!this.config) return;
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, He(this, n);
  };
  choice(e, t, n, a, s) {
    return p`<label>${t}
      <select data-field=${e} @change=${(o) => {
      const r = o.currentTarget.value;
      this.updateConfig(e, r === s ? void 0 : r);
    }}>
        ${Object.entries(a).map(([o, r]) => p`<option value=${o} ?selected=${n === o}>${r}</option>`)}
      </select>
    </label>`;
  }
  iconColors(e) {
    const t = Li(e.entity), n = lr(t, C(this.hass?.states, t)?.state);
    return p`<fieldset>
      <legend>Couleur de l’icône</legend>
      <div class=${n ? "pair" : ""}>
        ${this.choice("icon_color", n ? "Allumé" : "Teinte", Fi(e.icon_color, "auto"), Kn, "auto")}
        ${n ? this.choice("icon_color_off", "Éteint", Fi(e.icon_color_off, "neutral"), Kn, "neutral") : g}
      </div>
    </fieldset>`;
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const { vertical: t, first: n, second: a, mode: s, icon: o, empty: r } = dr(e);
    return this.navigation.render({
      essentials: p`
        ${be(this.hass, "entity", "Entité", { entity: {} }, e.entity, (c) => {
        (!c || Li(c)) && this.updateConfig("entity", c || void 0);
      })}
        ${Ee(e.name, (c) => this.updateConfig("name", c))}
        <div class="pair">
          ${this.choice(
        "orientation",
        "Disposition",
        t ? "vertical" : "horizontal",
        { horizontal: "Horizontale", vertical: "Verticale" }
      )}
          ${this.choice("icon_mode", "Icône", s, { native: "De l’entité", custom: "Personnalisée", hidden: "Masquée" })}
        </div>
        ${s === "custom" ? be(
        this.hass,
        "icon",
        "Icône personnalisée",
        { icon: {} },
        o,
        (c) => this.updateConfig("icon", J(c))
      ) : g}
        ${this.choice("primary", "Première ligne", n, Jn)}
        ${this.choice("secondary", "Deuxième ligne", a, Jn)}
        ${r ? p`<small role="status">Tout est masqué. Affichez une icône ou un texte pour activer la carte.</small>` : g}`,
      appearance: { summary: "Fond, flou, texte et icône", fields: p`
        ${s !== "hidden" ? this.iconColors(e) : g}
        ${it(e, this.updateConfig)}` },
      actions: { summary: "Appui, appui long et double appui", fields: p`
        <small>Par défaut, un appui ouvre la fiche de l’entité.
          Au clavier, utilisez Entrée, Maj + F10 et Maj + Entrée pour les trois gestes.</small>
        ${ur.map((c) => rr(this.hass, e, c, this.updateConfig))}` }
    });
  }
}
customElements.get(Pn) || customElements.define(Pn, kd);
customElements.get(Xt) || customElements.define(Xt, _d);
customElements.get(Sn) || customElements.define(Sn, ql);
customElements.get(_t) || customElements.define(_t, Ml);
customElements.get($n) || customElements.define($n, Gc);
customElements.get($t) || customElements.define($t, Wc);
const de = window.customCards ??= [];
de.some(({ type: i }) => i === Xt) || de.push({
  type: Xt,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
de.some(({ type: i }) => i === _t) || de.push({
  type: _t,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
de.some(({ type: i }) => i === $t) || de.push({
  type: $t,
  name: "Noctis En-tête",
  description: "Heure, mesures, état de l’alarme et notifications du tableau de bord.",
  preview: !0
});
customElements.get(yn) || customElements.define(yn, hc);
const Ms = { weather: Ki, today: cc, rain: lc, week: dc };
for (const i of Object.keys(Ms)) {
  const { tag: e, name: t, description: n } = xe[i];
  customElements.get(e) || customElements.define(e, Ms[i]), i === "weather" && !de.some(({ type: a }) => a === e) && de.push({ type: e, name: t, description: n, preview: !0 });
}
customElements.get(Vn) || customElements.define(Vn, qd);
customElements.get(ei) || customElements.define(ei, Td);
de.some(({ type: i }) => i === ei) || de.push({
  type: ei,
  name: "Noctis Lumière",
  preview: !0,
  description: "Commande d’une lumière avec accès à sa fiche par appui long."
});
customElements.get(Gn) || customElements.define(Gn, jd);
customElements.get(ti) || customElements.define(ti, Pd);
de.some(({ type: i }) => i === ti) || de.push({
  type: ti,
  name: "Noctis Thermostat",
  preview: !0,
  description: "Consigne, chauffe en cours et sélection des modes d’un thermostat."
});
customElements.get(Yn) || customElements.define(Yn, Zd);
customElements.get(ii) || customElements.define(ii, Gd);
de.some(({ type: i }) => i === ii) || de.push({
  type: ii,
  name: "Noctis Entité",
  preview: !0,
  description: "Nom, état ou dernier changement d’une entité, avec accès à sa fiche."
});
