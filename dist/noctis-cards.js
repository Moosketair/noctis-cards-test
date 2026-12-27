function I(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function E(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function Tt(i, e) {
  const t = E(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function Ni(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
function Q(i) {
  if (!I(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Ke = "noctis-header-card", gi = "noctis-header-card-editor", Hs = [
  { key: "temperature_entity", label: "Température intérieure", domain: "sensor" },
  { key: "humidity_entity", label: "Humidité intérieure", domain: "sensor" },
  { key: "power_entity", label: "Puissance Linky", domain: "sensor" },
  { key: "alarm_entity", label: "Alarme Somfy", domain: "alarm_control_panel" }
], Us = {
  state: "État égal à",
  state_not: "État différent de",
  above: "Valeur supérieure à",
  below: "Valeur inférieure à"
};
function Nt(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Dn(i) {
  const e = I(i) ? i : {}, t = e.entity_id ?? e.entity, n = Array.isArray(t) && t.length === 1 ? t[0] : t, s = typeof n == "string" && n.trim() || void 0;
  if (e.condition === "numeric_state") {
    const r = Object.hasOwn(e, "above") ? "above" : "below", c = e[r];
    return { entity: s, operator: r, value: typeof c == "number" || typeof c == "string" ? String(c) : "" };
  }
  const a = Object.hasOwn(e, "state_not") ? "state_not" : "state", o = e[a];
  return { entity: s, operator: a, value: typeof o == "string" ? o : "" };
}
function Ws(i, e) {
  const t = i.condition;
  if (t !== "state" && t !== "numeric_state" || Object.hasOwn(i, "attribute") || (t === "state" ? ["state", "state_not"] : ["above", "below"]).filter((u) => Object.hasOwn(i, u)).length !== 1) return !1;
  const { entity: s, operator: a, value: o } = Dn(i);
  if (!o.trim()) return !1;
  const r = E(e?.states, s);
  if (a === "state") return r?.state === o;
  const c = Q(r);
  if (c === void 0) return !1;
  if (a === "state_not") return c !== o;
  const d = Nt(c), l = Nt(o);
  return d === void 0 || l === void 0 ? !1 : a === "above" ? d > l : d < l;
}
function Bs(i, e) {
  return Array.isArray(i) ? i.flatMap((t) => {
    if (!I(t) || typeof t.message != "string" || !I(t.condition)) return [];
    const n = t.message.trim();
    return n && Ws(t.condition, e) ? [n] : [];
  }) : [];
}
const Et = globalThis, Ri = Et.ShadowRoot && (Et.ShadyCSS === void 0 || Et.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Di = /* @__PURE__ */ Symbol(), Yi = /* @__PURE__ */ new WeakMap();
let Pn = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== Di) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Ri && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = Yi.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && Yi.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ge = (i) => new Pn(typeof i == "string" ? i : i + "", void 0, Di), le = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, s, a) => n + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[a + 1], i[0]);
  return new Pn(t, i, Di);
}, Vs = (i, e) => {
  if (Ri) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), s = Et.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = t.cssText, i.appendChild(n);
  }
}, Xi = Ri ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return ge(t);
})(i) : i;
const { is: Gs, defineProperty: Zs, getOwnPropertyDescriptor: Js, getOwnPropertyNames: Ks, getOwnPropertySymbols: Ys, getPrototypeOf: Xs } = Object, Jt = globalThis, Qi = Jt.trustedTypes, Qs = Qi ? Qi.emptyScript : "", ea = Jt.reactiveElementPolyfillSupport, lt = (i, e) => i, bi = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Qs : null;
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
} }, jn = (i, e) => !Gs(i, e), en = { attribute: !0, type: String, converter: bi, reflect: !1, useDefault: !1, hasChanged: jn };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Jt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let He = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = en) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, n, t);
      s !== void 0 && Zs(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: s, set: a } = Js(this.prototype, e) ?? { get() {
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
    return this.elementProperties.get(e) ?? en;
  }
  static _$Ei() {
    if (this.hasOwnProperty(lt("elementProperties"))) return;
    const e = Xs(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(lt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(lt("properties"))) {
      const t = this.properties, n = [...Ks(t), ...Ys(t)];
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
      for (const s of n) t.unshift(Xi(s));
    } else e !== void 0 && t.push(Xi(e));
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
    return Vs(e, this.constructor.elementStyles), e;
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
      const a = (n.converter?.toAttribute !== void 0 ? n.converter : bi).toAttribute(t, n.type);
      this._$Em = e, a == null ? this.removeAttribute(s) : this.setAttribute(s, a), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, s = n._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const a = n.getPropertyOptions(s), o = typeof a.converter == "function" ? { fromAttribute: a.converter } : a.converter?.fromAttribute !== void 0 ? a.converter : bi;
      this._$Em = s;
      const r = o.fromAttribute(t, a.type);
      this[s] = r ?? this._$Ej?.get(s) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, s = !1, a) {
    if (e !== void 0) {
      const o = this.constructor;
      if (s === !1 && (a = this[e]), n ??= o.getPropertyOptions(e), !((n.hasChanged ?? jn)(a, t) || n.useDefault && n.reflect && a === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, n)))) return;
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
He.elementStyles = [], He.shadowRootOptions = { mode: "open" }, He[lt("elementProperties")] = /* @__PURE__ */ new Map(), He[lt("finalized")] = /* @__PURE__ */ new Map(), ea?.({ ReactiveElement: He }), (Jt.reactiveElementVersions ??= []).push("2.1.2");
const Pi = globalThis, tn = (i) => i, Rt = Pi.trustedTypes, nn = Rt ? Rt.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Ln = "$lit$", Se = `lit$${Math.random().toFixed(9).slice(2)}$`, Fn = "?" + Se, ta = `<${Fn}>`, Ie = document, mt = () => Ie.createComment(""), ft = (i) => i === null || typeof i != "object" && typeof i != "function", ji = Array.isArray, ia = (i) => ji(i) || typeof i?.[Symbol.iterator] == "function", ti = `[ 	
\f\r]`, st = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, sn = /-->/g, an = />/g, ze = RegExp(`>|${ti}(?:([^\\s"'>=/]+)(${ti}*=${ti}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), on = /'/g, rn = /"/g, Hn = /^(?:script|style|textarea|title)$/i, Un = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), m = Un(1), ii = Un(2), ne = /* @__PURE__ */ Symbol.for("lit-noChange"), f = /* @__PURE__ */ Symbol.for("lit-nothing"), cn = /* @__PURE__ */ new WeakMap(), Oe = Ie.createTreeWalker(Ie, 129);
function Wn(i, e) {
  if (!ji(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return nn !== void 0 ? nn.createHTML(e) : e;
}
const na = (i, e) => {
  const t = i.length - 1, n = [];
  let s, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = st;
  for (let r = 0; r < t; r++) {
    const c = i[r];
    let d, l, u = -1, h = 0;
    for (; h < c.length && (o.lastIndex = h, l = o.exec(c), l !== null); ) h = o.lastIndex, o === st ? l[1] === "!--" ? o = sn : l[1] !== void 0 ? o = an : l[2] !== void 0 ? (Hn.test(l[2]) && (s = RegExp("</" + l[2], "g")), o = ze) : l[3] !== void 0 && (o = ze) : o === ze ? l[0] === ">" ? (o = s ?? st, u = -1) : l[1] === void 0 ? u = -2 : (u = o.lastIndex - l[2].length, d = l[1], o = l[3] === void 0 ? ze : l[3] === '"' ? rn : on) : o === rn || o === on ? o = ze : o === sn || o === an ? o = st : (o = ze, s = void 0);
    const p = o === ze && i[r + 1].startsWith("/>") ? " " : "";
    a += o === st ? c + ta : u >= 0 ? (n.push(d), c.slice(0, u) + Ln + c.slice(u) + Se + p) : c + Se + (u === -2 ? r : p);
  }
  return [Wn(i, a + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class gt {
  constructor({ strings: e, _$litType$: t }, n) {
    let s;
    this.parts = [];
    let a = 0, o = 0;
    const r = e.length - 1, c = this.parts, [d, l] = na(e, t);
    if (this.el = gt.createElement(d, n), Oe.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = Oe.nextNode()) !== null && c.length < r; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(Ln)) {
          const h = l[o++], p = s.getAttribute(u).split(Se), b = /([.?@])?(.*)/.exec(h);
          c.push({ type: 1, index: a, name: b[2], strings: p, ctor: b[1] === "." ? aa : b[1] === "?" ? oa : b[1] === "@" ? ra : Kt }), s.removeAttribute(u);
        } else u.startsWith(Se) && (c.push({ type: 6, index: a }), s.removeAttribute(u));
        if (Hn.test(s.tagName)) {
          const u = s.textContent.split(Se), h = u.length - 1;
          if (h > 0) {
            s.textContent = Rt ? Rt.emptyScript : "";
            for (let p = 0; p < h; p++) s.append(u[p], mt()), Oe.nextNode(), c.push({ type: 2, index: ++a });
            s.append(u[h], mt());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Fn) c.push({ type: 2, index: a });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(Se, u + 1)) !== -1; ) c.push({ type: 7, index: a }), u += Se.length - 1;
      }
      a++;
    }
  }
  static createElement(e, t) {
    const n = Ie.createElement("template");
    return n.innerHTML = e, n;
  }
}
function Ye(i, e, t = i, n) {
  if (e === ne) return e;
  let s = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const a = ft(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== a && (s?._$AO?.(!1), a === void 0 ? s = void 0 : (s = new a(i), s._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = s : t._$Cl = s), s !== void 0 && (e = Ye(i, s._$AS(i, e.values), s, n)), e;
}
class sa {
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
    let a = Oe.nextNode(), o = 0, r = 0, c = n[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let d;
        c.type === 2 ? d = new et(a, a.nextSibling, this, e) : c.type === 1 ? d = new c.ctor(a, c.name, c.strings, this, e) : c.type === 6 && (d = new ca(a, this, e)), this._$AV.push(d), c = n[++r];
      }
      o !== c?.index && (a = Oe.nextNode(), o++);
    }
    return Oe.currentNode = Ie, s;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class et {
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
    e = Ye(this, e, t), ft(e) ? e === f || e == null || e === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : e !== this._$AH && e !== ne && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ia(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== f && ft(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Ie.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = gt.createElement(Wn(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const a = new sa(s, this), o = a.u(this.options);
      a.p(t), this.T(o), this._$AH = a;
    }
  }
  _$AC(e) {
    let t = cn.get(e.strings);
    return t === void 0 && cn.set(e.strings, t = new gt(e)), t;
  }
  k(e) {
    ji(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, s = 0;
    for (const a of e) s === t.length ? t.push(n = new et(this.O(mt()), this.O(mt()), this, this.options)) : n = t[s], n._$AI(a), s++;
    s < t.length && (this._$AR(n && n._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = tn(e).nextSibling;
      tn(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Kt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, s, a) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = a, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = f;
  }
  _$AI(e, t = this, n, s) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) e = Ye(this, e, t, 0), o = !ft(e) || e !== this._$AH && e !== ne, o && (this._$AH = e);
    else {
      const r = e;
      let c, d;
      for (e = a[0], c = 0; c < a.length - 1; c++) d = Ye(this, r[n + c], t, c), d === ne && (d = this._$AH[c]), o ||= !ft(d) || d !== this._$AH[c], d === f ? e = f : e !== f && (e += (d ?? "") + a[c + 1]), this._$AH[c] = d;
    }
    o && !s && this.j(e);
  }
  j(e) {
    e === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class aa extends Kt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === f ? void 0 : e;
  }
}
class oa extends Kt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== f);
  }
}
class ra extends Kt {
  constructor(e, t, n, s, a) {
    super(e, t, n, s, a), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = Ye(this, e, t, 0) ?? f) === ne) return;
    const n = this._$AH, s = e === f && n !== f || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, a = e !== f && (n === f || s);
    s && this.element.removeEventListener(this.name, this, n), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ca {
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
const la = { I: et }, da = Pi.litHtmlPolyfillSupport;
da?.(gt, et), (Pi.litHtmlVersions ??= []).push("3.3.3");
const ua = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const a = t?.renderBefore ?? null;
    n._$litPart$ = s = new et(e.insertBefore(mt(), a), a, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
const Li = globalThis;
let $e = class extends He {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ua(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return ne;
  }
};
$e._$litElement$ = !0, $e.finalized = !0, Li.litElementHydrateSupport?.({ LitElement: $e });
const ha = Li.litElementPolyfillSupport;
ha?.({ LitElement: $e });
(Li.litElementVersions ??= []).push("4.2.2");
function Fi(i, e) {
  return m`
    <ha-card>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const Hi = le`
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
`, Dt = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function Ot(i, e) {
  const t = i.profile ?? "custom", [, n, s] = Dt[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? s] : [n, s];
}
function Bn(i, e) {
  return i === "temperature" ? e ? ["#1854ba", "#096934", "#bc2727"] : ["#599aff", "#68df81", "#ff6860"] : e ? ["#994c00", "#007268", "#8133ac"] : ["#ffc053", "#39dfc9", "#ce91ff"];
}
function Vn(i, e, t) {
  const n = Ot(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((s) => Number((s * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((s) => Number((s + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function pa(i, e, t, n, s) {
  const a = Number(t), o = Vn(i, e, n);
  if (!(!t.trim() || !Number.isFinite(a) || !o))
    return Bn(e, s)[a < o[0] - 1e-9 ? 0 : a > o[1] + 1e-9 ? 2 : 1];
}
function ma(i, e, t, n) {
  const s = Vn(i, e, t.unit);
  if (!s) return;
  const [a, o] = s.map((l, u) => l < t.lo - 1e-9 || !u && l <= t.lo + 1e-9 ? 1 : l > t.hi + 1e-9 || u && l >= t.hi - 1e-9 ? 0 : 0.5 - (l - t.middle) / t.range * 0.68), [r, c, d] = Bn(e, n);
  return [{ offset: o, color: d }, { offset: o, color: c }, { offset: a, color: c }, { offset: a, color: r }];
}
const Gn = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, Zn = { temperature: "#ffb54d", humidity: "#54baff" }, Jn = { card: "Toute la carte", indicators: "Derrière les informations" }, Kn = { overlay: "Superposées", split: "Haut et bas" };
function fa(i) {
  if (i !== void 0) {
    if (!I(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(Gn, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(Dt, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(Jn, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(Kn, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function Yn(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function Xn(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function ga(i, e, t, n, s) {
  const a = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (l, u, h) => `${(Number(u) * e / 1e3).toFixed(2)} ${(Number(h) * t / 100).toFixed(2)}`), [o, r] = a.slice(a.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: a, x: o, y: r };
  const c = s.createElementNS("http://www.w3.org/2000/svg", "path"), d = [];
  for (const l of a.match(/M[^M]+/g) ?? []) {
    c.setAttribute("d", l);
    const u = c.getTotalLength(), h = Math.min(120, Math.floor(u / 8));
    if (!h) {
      d.push(l);
      continue;
    }
    for (let p = 0; p < h; p++) {
      const b = c.getPointAtLength((p + 0.5) * u / h);
      d.push(Xn(b.x, b.y, 1.35));
    }
  }
  return { trace: d.join(""), x: o, y: r };
}
function ba(i, e, t, n, s, a) {
  const o = n * 36e5, r = t - o, c = [];
  let d = [], l = -1 / 0;
  for (const $ of i) {
    if (!I($) || typeof $.lu != "number" || !Number.isFinite($.lu)) return "";
    const x = $.lu * 1e3;
    if (x <= l || x > t + 1) return "";
    l = x;
    const _ = typeof $.s == "string" && $.s.trim() ? Number($.s) : NaN;
    if (!Number.isFinite(_) || !I($.a) || $.a.unit_of_measurement !== e) {
      d = [];
      continue;
    }
    d.length || c.push(d), x <= r && (d.length = 0), d.push([Math.max(r, x), _]);
  }
  d.length && d.at(-1)[1] === s && l < t && d.push([t, s]);
  const u = c.filter(($) => $.length > 1).slice(-48);
  if (!u.length) return "";
  let h = 1 / 0, p = -1 / 0;
  for (const $ of u) for (const [, x] of $)
    h = Math.min(h, x), p = Math.max(p, x);
  const b = Math.max(p - h, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  a?.({ middle: (h + p) / 2, range: b, unit: e, lo: h, hi: p });
  const g = Math.floor(144 / u.length);
  return u.map(($) => {
    const x = Math.min($.length, g), _ = Array.from({ length: x }, (v, w) => {
      const [S, C] = $[Math.round(w * ($.length - 1) / (x - 1))], k = Math.round((S - r) / o * 1e4) / 10, M = Math.round(500 - (C - (h + p) / 2) / b * 680) / 10;
      return { x: k, y: M };
    }), y = (v) => {
      const w = _[v], S = _[v + 1];
      return w && S && w.x < S.x ? (S.y - w.y) / (S.x - w.x) : 0;
    }, A = (v) => {
      const w = y(v - 1), S = y(v);
      return w * S > 0 ? Math.sign(w) * Math.min(Math.abs(w), Math.abs(S)) : 0;
    };
    return _.map(({ x: v, y: w }, S) => {
      if (!S) return `M${v} ${w}`;
      const C = _[S - 1], k = (v - C.x) / 3;
      return `C${(C.x + k).toFixed(2)} ${(C.y + k * A(S - 1)).toFixed(2)} ${(v - k).toFixed(2)} ${(w - k * A(S)).toFixed(2)} ${v} ${w}`;
    }).join("");
  }).join("");
}
const Yt = 6e4, ya = 120 * Yt, Pt = 5 * Yt, Qn = 5 * Yt, yi = 1440 * Yt, ln = /* @__PURE__ */ new WeakMap();
function dn(i, e) {
  let t = ln.get(i);
  t || ln.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function qt(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return I(e) && e.readyState === 1 ? e : void 0;
}
function un(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), s = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(s <= i.gap)) {
    i.gap = s, i.reads.clear();
    for (const a of i.listeners) a();
  }
}
function va(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const s = [];
  let a = [];
  const o = Math.ceil(i.length / 2048);
  let r = !1, c = -1 / 0;
  for (let d = 0; d < i.length; d++) {
    const l = i[d];
    if (!I(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return { points: [], baseline: [] };
    const u = l.lu * 1e3;
    if (u <= c || u > t + 1) return { points: [], baseline: [] };
    if (c = u, u <= n) continue;
    I(l.a) && l.a.unit_of_measurement === e && be(l.s) !== void 0 ? u <= t - Pt ? a[0] = l : a.push(l) : (a = [], r = !0), (!d || d % o === 0 || d === i.length - 1) && (s.push(r ? { lu: l.lu } : l), r = !1);
  }
  return { points: s, baseline: a };
}
function $a(i, e) {
  const { id: t, unit: n, sensor: { reads: s, gap: a } } = i, o = s.get(n), r = o && o.transport === e && o.gap === a && o.expires > Date.now() ? o : void 0, c = r?.end ?? Date.now(), d = i.hours || 2;
  if (r && (!r.started || r.hours >= d))
    return r.hours = Math.max(d, r.hours), r;
  let l = 1 / 0;
  const u = new Promise((p) => setTimeout(p, 0)).then(async () => {
    if (!h.readers || i.sensor.gap !== a || qt(i.session) !== e)
      return s.get(n) === h && (r && r.expires > Date.now() ? s.set(n, r) : s.delete(n)), { points: [], baseline: [] };
    h.started = !0;
    const p = h.hours * 36e5, b = c - (r?.hours ?? 0) * 36e5, g = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(c - p).toISOString(),
      end_time: new Date(b).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), $ = I(g) ? E(g, t) : void 0, x = va(Array.isArray($) ? $ : [], n, b, a);
    if (!r) return x;
    const _ = await r.entries;
    if (!_.points.length) {
      const w = x.points.filter((S) => I(S) && typeof S.lu == "number" && S.lu < b / 1e3);
      return w.length && w.push({ lu: b / 1e3 }), { points: w, baseline: [] };
    }
    const y = _.points[0], A = I(y) && typeof y.lu == "number" ? y.lu : b / 1e3, v = x.points.filter((w) => I(w) && typeof w.lu == "number" && w.lu < Math.min(A, b / 1e3));
    return A * 1e3 > b + 1 && v.push({ lu: b / 1e3 }), { points: v.concat(_.points), baseline: _.baseline };
  }).catch(async () => r ? r.entries : { points: [], baseline: [], failed: !0 }).then((p) => (l = Date.now() + Qn, h.started && setTimeout(() => {
    s.get(n) === h && s.delete(n);
  }, Math.max(0, h.expires - Date.now())), p)), h = {
    transport: e,
    gap: a,
    end: c,
    hours: d,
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
function wa(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function es(i, e, t, n = NaN) {
  const s = Number.isFinite(n) && n <= i && e === t;
  return i + (s ? yi : ya);
}
function xa(i, e, t, n, s) {
  let a, o = -1 / 0;
  for (const d of i) {
    if (!I(d) || typeof d.lu != "number" || !Number.isFinite(d.lu)) return;
    const l = d.lu * 1e3;
    if (l > n || l <= o) return;
    o = l;
    const u = I(d.a) && d.a.unit_of_measurement === e ? be(d.s) : void 0;
    (u === void 0 || l <= n - Pt) && (a = n <= es(l, u, t, s) ? u : void 0);
  }
  if (a === void 0) return;
  const r = t - a, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < c ? "steady" : r > 0 ? "up" : "down";
}
class jt {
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
    const a = E(e?.states, t), o = a?.attributes.unit_of_measurement, r = this.source, c = e?.callWS, d = e?.connection ?? c, l = d && qt(d), u = !!c && e?.connected !== !1 && !!l;
    if (r) {
      const h = E(e?.states, r.id), p = h?.attributes.unit_of_measurement, b = (u || h) && be(Q(h)) === void 0, g = (u || typeof p == "string") && p !== r.unit;
      (b || g) && un(r.sensor, b ? h?.last_changed ?? h?.last_updated : h?.last_updated);
    } else d && t && a && be(Q(a)) === void 0 && un(dn(d, t), a.last_changed ?? a.last_updated);
    if (!t || !e || !d || !l || !u || typeof o != "string" || !o || be(Q(a)) === void 0) {
      this.reset(), this.publish(void 0, t ? u ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (r?.id !== t || r.unit !== o || r.session !== d || r.transport !== l || r.hours !== n || r.trend !== s) {
      this.reset();
      const h = dn(d, t), p = { id: t, unit: o, session: d, transport: l, sensor: h, hass: e, hours: n, trend: s, onBreak: () => {
        p.batch = void 0, p.read = void 0, p.extended = !1, p.missed = !1, this.clearResult(!0);
      } };
      this.source = p, h.listeners.add(p.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(p);
    } else {
      const h = r.hass.states?.[t] !== a;
      if (r.hass = e, r.request?.gap !== r.sensor.gap) {
        const p = Date.parse(a?.last_updated ?? a?.last_changed ?? "");
        if (p > r.sensor.gap || !Number.isFinite(p) && h) {
          clearTimeout(this.timer), this.refresh(r);
          return;
        }
      }
      if (r.extended && r.read) {
        const p = Date.parse(a?.last_changed ?? a?.last_updated ?? "");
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
    const t = qt(e.session);
    if (!t) return;
    const n = $a(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((a) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, a - Date.now())));
    });
    const s = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== qt(e.session))) {
      if (s.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * Qn) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = s, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const s = e.sensor.gap, a = e.hass.states?.[e.id], o = t.points.at(-1), r = Date.parse(a?.last_changed ?? a?.last_updated ?? ""), c = I(o) && typeof o.lu == "number" && r <= o.lu * 1e3 + 1 && be(o.s) === be(Q(a));
    e.extended = c;
    const d = `${e.hours}:${c}:${s}:${e.unit}`;
    if (!n.paths.has(d)) {
      const h = s === -1 / 0 ? t.points : t.points.filter((g) => I(g) && typeof g.lu == "number" && g.lu * 1e3 > s);
      let p;
      const b = ba(
        h,
        e.unit,
        n.end,
        e.hours,
        c ? be(Q(a)) : void 0,
        (g) => {
          p = g;
        }
      );
      n.paths.set(d, { path: b, scale: p });
    }
    const { path: l, scale: u } = n.paths.get(d);
    (l !== this.path || u !== this.scale) && (this.path = l, this.scale = u, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = E(e.hass.states, e.id), n = be(Q(t));
    if (!e.batch) return;
    const s = t?.last_changed ?? t?.last_updated, a = t?.last_updated ?? t?.last_changed, o = Date.parse(s ?? ""), r = wa(s, o), c = Date.parse(a ?? ""), d = Date.now(), l = c < d - yi, u = o > d || c > d || o > c || s !== void 0 && !Number.isFinite(o) || a !== void 0 && !Number.isFinite(c), h = e.sensor.gap, p = e.batch.baseline;
    let b = 0, g = p.length;
    for (; b < g; ) {
      const C = Math.floor((b + g) / 2), k = p[C];
      I(k) && typeof k.lu == "number" && k.lu * 1e3 <= d - Pt ? b = C + 1 : g = C;
    }
    const $ = p[b - 1], x = I($) && typeof $.lu == "number" ? $.lu * 1e3 : -1 / 0, _ = n !== void 0 && !l && !u && !(c <= h), y = !_ || x <= h ? void 0 : xa([$], e.unit, n, d, r);
    this.publish(y, y ? "" : l ? "Mesure périmée." : u ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const A = p[b], v = I(A) && typeof A.lu == "number" ? A.lu * 1e3 + Pt : 1 / 0, w = y && n !== void 0 && I($) ? Math.floor(es(x, be($.s), n, r)) + 1 : 1 / 0, S = Math.min(v, w, Number.isFinite(c) ? c + yi + 1 : 1 / 0);
    _ && S > d && Number.isFinite(S) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(S - d)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
function hn(i) {
  const e = i?.locale?.language || "fr", t = i?.locale?.time_format, n = i?.locale?.time_zone === "server" ? i.config?.time_zone : void 0, s = t === "12" || t !== "24" && new Intl.DateTimeFormat(t === "system" ? void 0 : e, { hour: "numeric" }).resolvedOptions().hour12;
  return {
    clock: new Intl.DateTimeFormat(e, {
      hour: s ? "numeric" : "2-digit",
      minute: "2-digit",
      hourCycle: s ? "h12" : "h23",
      timeZone: n
    }),
    date: new Intl.DateTimeFormat(e, { weekday: "short", day: "numeric", month: "short", timeZone: n }),
    temperature: new Intl.NumberFormat(e, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    measure: new Intl.NumberFormat(e, { maximumFractionDigits: 1 })
  };
}
function _a(i, e, t, n) {
  const s = E(i?.states, typeof e == "string" ? e : void 0), a = Nt(Q(s)), o = s?.attributes.unit_of_measurement;
  return a === void 0 ? void 0 : {
    value: t.format(a),
    unit: typeof o == "string" ? o : n
  };
}
const ka = {
  night: { label: "Nuit", icon: "mdi:shield-moon-outline" },
  armed: { label: "Normale", icon: "mdi:shield-check-outline" },
  disarmed: { label: "Désactivée", icon: "mdi:shield-off-outline" },
  triggered: { label: "Déclenchée", icon: "mdi:shield-alert-outline" },
  pending: { label: "Transition", icon: "mdi:shield-sync-outline" },
  unavailable: { label: "Indisponible", icon: "mdi:shield-question-outline" }
};
function Aa(i, e) {
  const t = Q(E(i?.states, typeof e == "string" ? e : void 0));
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
  return { status: n, ...ka[n] };
}
const Sa = le`
  :host {
    --header-row: var(--ha-section-grid-row-height, 56px);
    --header-gap: var(--ha-section-grid-row-gap, 8px);
    --noctis-intrinsic-height: calc(3 * var(--header-row) + 2 * var(--header-gap));
    --header-text: #e6ecf2;
    --header-label: #b7c5d2;
    --header-divider: #344755;
    --header-radius: 12px;
    color: var(--header-text);
    font-family: var(--primary-font-family, system-ui, sans-serif);
  }

  ha-card, .viewport {
    background: transparent;
    border: 0;
    border-radius: 0;
    color: inherit;
  }

  .viewport {
    container: header-card / inline-size;
    display: grid;
    grid-template-rows: minmax(0, 1fr) var(--header-row);
    gap: var(--header-gap);
  }

  .banner, .ribbon, .clock, .metrics, .metric, .alarm {
    min-inline-size: 0;
    min-block-size: 0;
  }

  .banner {
    box-sizing: border-box;
    container: banner / size;
    border: 1px solid #2a3d4c;
    border-radius: var(--header-radius);
    background: linear-gradient(105deg, #121e28, #101a23);
  }

  .banner[data-transparent] {
    background: transparent;
    border-color: transparent;
    --header-text: var(--primary-text-color, #e6ecf2);
    --header-label: var(--secondary-text-color, #b7c5d2);
    color: var(--header-text);
  }

  .banner[data-transparent] .band-content {
    --header-divider: transparent;
  }

  .band-content {
    box-sizing: border-box;
    block-size: 100%;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2.45fr) auto;
    align-items: center;
    gap: clamp(6px, 1.4cqi, 16px);
    padding: 6px clamp(8px, 2.1cqi, 23px);
  }

  .clock {
    display: grid;
    align-content: center;
    gap: 4px;
  }

  time, dd {
    font-variant-numeric: tabular-nums;
    letter-spacing: -.045em;
    font-weight: 650;
  }

  time {
    font-size: clamp(25px, 6cqi, 68px);
    line-height: 1;
    white-space: nowrap;
  }

  .period {
    font-size: .38em;
    letter-spacing: 0;
  }

  .date, dt, .alarm span {
    color: var(--header-label);
    font-size: clamp(11px, 1.55cqi, 15px);
    line-height: 1.2;
  }

  .date {
    font-size: clamp(13px, 1.95cqi, 18px);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .metrics {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin: 0;
  }

  .metric, .alarm {
    border-inline-start: 1px solid var(--header-divider);
    padding-inline-start: clamp(5px, 1.45cqi, 16px);
  }

  dt {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  dt ha-icon, .notice ha-icon {
    --mdc-icon-size: 15px;
    flex: none;
  }

  .temperature-trend { --mdc-icon-size: 16px; }
  .temperature-trend[data-trend="up"] { color: #ffbc92; }
  .temperature-trend[data-trend="down"] { color: #9dc9fc; }
  .banner[data-transparent][data-light] .temperature-trend[data-trend="up"] { color: #854d14; }
  .banner[data-transparent][data-light] .temperature-trend[data-trend="down"] { color: #215489; }

  dd {
    margin: 3px 0 0;
    font-size: clamp(17px, 3.65cqi, 39px);
    line-height: 1.08;
    white-space: nowrap;
  }

  .value {
    color: var(--value-color, var(--header-text));
  }

  small {
    margin-inline-start: .2em;
    color: var(--header-label);
    font-size: .52em;
    letter-spacing: 0;
  }

  [data-tone="temperature"] { --value-color: #76e3a8; }
  [data-tone="humidity"] { --value-color: #d7a8f4; }
  [data-tone="power"] dt ha-icon { color: #eab46f; }

  .alarm {
    --status-color: #becbd6;
    display: flex;
    align-items: center;
    gap: clamp(4px, .9cqi, 10px);
  }

  .alarm[data-status="night"] { --status-color: #c8b3fb; }
  .alarm[data-status="armed"] { --status-color: #76e3a8; }
  .alarm[data-status="pending"] { --status-color: #ffd18f; }
  .alarm[data-status="triggered"] { --status-color: #ff9a9d; }
  .alarm[data-status="unavailable"] { --status-color: #a7b5c3; }

  .banner[data-transparent][data-light] [data-tone="temperature"] { --value-color: #185f3f; }
  .banner[data-transparent][data-light] [data-tone="humidity"] { --value-color: #6a3b8c; }
  .banner[data-transparent][data-light] [data-tone="power"] dt ha-icon { color: #854d14; }
  .banner[data-transparent][data-light] .alarm { --status-color: #445664; }
  .banner[data-transparent][data-light] .alarm[data-status="night"] { --status-color: #594186; }
  .banner[data-transparent][data-light] .alarm[data-status="armed"] { --status-color: #185f3f; }
  .banner[data-transparent][data-light] .alarm[data-status="pending"] { --status-color: #854d14; }
  .banner[data-transparent][data-light] .alarm[data-status="triggered"] { --status-color: #982c39; }

  .alarm ha-icon {
    --mdc-icon-size: clamp(18px, 4.7cqi, 46px);
  }

  .alarm span, .alarm strong {
    display: block;
  }

  .alarm strong, .alarm ha-icon {
    color: var(--status-color);
  }

  .alarm strong {
    font-size: clamp(11px, 1.6cqi, 16px);
    line-height: 1.2;
  }

  .short {
    display: none;
  }

  .visually-hidden {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    clip-path: inset(50%);
    overflow: hidden;
    white-space: nowrap;
  }

  .ribbon {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
    overflow: hidden;
  }

  .notices {
    display: flex;
    align-items: center;
    gap: 6px;
    box-sizing: border-box;
    block-size: 100%;
    margin: 0;
    padding: 0 3px;
    list-style: none;
    overflow: auto hidden;
    scrollbar-width: thin;
    scrollbar-color: #8398aa transparent;
    outline-offset: -2px;
  }

  .notice {
    flex: none;
    display: flex;
    align-items: center;
    gap: 5px;
    border-radius: 7px;
    border: 1px solid #496377;
    background: #172936;
    color: #c4e0f3;
    padding: 4px 8px;
    font-size: 12px;
    line-height: 1.2;
    white-space: nowrap;
  }

  @container header-card (min-width: 800px) {
    .banner:not([data-resized]), .banner:not([data-resized]) + .ribbon {
      inline-size: 75%;
    }
  }

  @container banner (min-height: 160px) and (min-width: 560px) {
    time { font-size: clamp(34px, 7.4cqi, 82px); }
    dd { font-size: clamp(22px, 4.4cqi, 46px); }
  }

  @container banner (max-width: 559px) {
    .band-content {
      grid-template: minmax(0, 1.15fr) minmax(0, 1fr) / minmax(0, 1fr) auto;
      gap: 4px 6px;
      padding-block: 4px;
    }

    .metrics {
      grid-area: 2 / 1 / 3 / -1;
      align-items: center;
      align-self: stretch;
      border-block-start: 1px solid var(--header-divider);
    }

    .metric:first-child, .alarm {
      border: 0;
      padding-inline-start: 0;
    }

    .alarm {
      grid-area: 1 / 2;
    }
  }

  @container banner (max-width: 255px) {
    .band-content { padding-inline: 5px; }
    dt ha-icon:not(.temperature-trend) { display: none; }
    dd { font-size: clamp(14px, 7cqi, 17px); }
    small { font-size: .61em; }
  }

  @container banner (max-width: 210px) {
    .label {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      clip-path: inset(50%);
      overflow: hidden;
      white-space: nowrap;
    }
    .short { display: inline; }
    .clock { gap: 2px; }
    .date { font-size: 12px; }
    time { font-size: 22px; }
    .alarm { gap: 2px; }
    .alarm ha-icon { --mdc-icon-size: 14px; }
    dd:has(small) { display: grid; }
    small { margin-inline-start: 0; }
  }
`, pn = 6e4, Ca = {
  up: { icon: "mdi:arrow-top-right", label: "Tendance en hausse" },
  down: { icon: "mdi:arrow-bottom-right", label: "Tendance en baisse" },
  steady: { icon: "mdi:arrow-right", label: "Tendance stable" }
}, Ma = [
  { key: "temperature_entity", label: "Intérieur", short: "Int.", icon: "mdi:thermometer", tone: "temperature", unit: "°C" },
  { key: "humidity_entity", label: "Humidité", short: "HR", icon: "mdi:water-outline", tone: "humidity", unit: "%" },
  { key: "power_entity", label: "Linky", short: "Linky", icon: "mdi:lightning-bolt-outline", tone: "power", unit: "W" }
];
class za extends $e {
  static styles = [Hi, Sa];
  static getConfigElement() {
    return document.createElement(gi);
  }
  static getStubConfig() {
    return { type: `custom:${Ke}` };
  }
  config = {};
  homeAssistant;
  formats = hn(void 0);
  localeKey = "";
  clockTimer;
  temperatureTrend = new jt(() => this.requestUpdate());
  setConfig(e) {
    this.config = I(e) ? e : {}, this.syncTemperatureTrend(), this.requestUpdate();
  }
  set hass(e) {
    this.homeAssistant = e;
    const t = e?.locale, n = [t?.language, t?.time_format, t?.time_zone, e?.config?.time_zone].join("|");
    this.localeKey !== n && (this.formats = hn(e), this.localeKey = n), this.syncTemperatureTrend(), this.requestUpdate();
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
    this.ownerDocument.removeEventListener("visibilitychange", this.resume), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resume), window.clearTimeout(this.clockTimer), this.temperatureTrend.reset(), super.disconnectedCallback();
  }
  syncTemperatureTrend() {
    if (!this.isConnected) return;
    const e = this.config.temperature_entity;
    this.temperatureTrend.sync(this.homeAssistant, typeof e == "string" ? e : void 0);
  }
  resume = () => {
    this.ownerDocument.visibilityState !== "hidden" && (this.refreshClock(), this.temperatureTrend.resume());
  };
  refreshClock = () => {
    window.clearTimeout(this.clockTimer), this.requestUpdate(), this.clockTimer = window.setTimeout(this.refreshClock, pn - Date.now() % pn);
  };
  render() {
    const e = /* @__PURE__ */ new Date(), t = this.formats.date.format(e), n = this.homeAssistant, s = Aa(n, this.config.alarm_entity), a = Bs(this.config.notifications, n), o = this.config.grid_options, r = I(o) && typeof o.columns == "number";
    return Fi("Noctis En-tête", m`
      <header class="banner" ?data-transparent=${this.config.show_background === !1}
        ?data-light=${n?.themes?.darkMode === !1} ?data-resized=${r}>
        <div class="band-content">
          <div class="clock">
            <time datetime=${e.toISOString()}>${this.formats.clock.formatToParts(e).map(
      ({ type: c, value: d }) => c === "dayPeriod" ? m`<span class="period">${d}</span>` : d
    )}</time>
            <span class="date" title=${t}>${t}</span>
          </div>
          <dl class="metrics">
            ${Ma.map(({ key: c, label: d, short: l, tone: u, icon: h, unit: p }) => {
      const b = u === "temperature" ? this.formats.temperature : this.formats.measure, g = _a(
        n,
        this.config[c],
        b,
        u === "temperature" ? n?.config?.unit_system?.temperature ?? p : p
      ), $ = u === "temperature" && g ? this.temperatureTrend.direction : void 0, x = $ ? Ca[$] : void 0;
      return m`
                <div class="metric" data-tone=${u}>
                  <dt><ha-icon .icon=${h} aria-hidden="true"></ha-icon>
                    <span class="label">${d}</span><span class="short" aria-hidden="true">${l}</span>
                    ${x ? m`<ha-icon class="temperature-trend" data-trend=${$}
                      .icon=${x.icon} title=${x.label} aria-hidden="true"></ha-icon>` : f}
                  </dt>
                  <dd title=${g ? `${g.value} ${g.unit}`.trim() : "Indisponible"}>
                    ${g ? m`<span class="value">${g.value}</span><small>${g.unit}</small>` : m`<span aria-hidden="true">—</span><span class="visually-hidden">Indisponible</span>`}
                    ${x ? m`<span class="visually-hidden">${x.label}</span>` : f}
                  </dd>
                </div>`;
    })}
          </dl>
          <div class="alarm" data-status=${s.status} title=${`Somfy · ${s.label}`}>
            <ha-icon .icon=${s.icon} aria-hidden="true"></ha-icon>
            <div><span>Somfy</span><strong>${s.label}</strong></div>
          </div>
        </div>
      </header>
      <div class="ribbon" aria-live="polite">
        ${a.length ? m`
          <ul class="notices" aria-label="Notifications" tabindex="0">
            ${a.map((c) => m`<li class="notice"><ha-icon .icon=${"mdi:bell-outline"} aria-hidden="true"></ha-icon>${c}</li>`)}
          </ul>` : f}
      </div>
    `);
  }
}
class Ta extends $e {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = le`
    :host { display: grid; gap: 16px; }
    .fields, .notice-config { display: grid; gap: 8px; }
    .notice-config {
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 12px;
      margin-block: 8px;
    }
    summary { cursor: pointer; font-weight: 600; }
    label { display: grid; gap: 4px; }
    .toggle { display: flex; align-items: center; gap: 8px; }
    input, select {
      font: inherit;
      color: var(--primary-text-color);
      background: var(--card-background-color);
    }
    input:not([type="checkbox"]), select {
      box-sizing: border-box;
      width: 100%;
      padding: 7px;
      border: 1px solid var(--divider-color);
      border-radius: 4px;
    }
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
  `;
  constructor() {
    super(), this.config = { type: `custom:${Ke}` };
  }
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, Ni(this, n);
  }
  get notifications() {
    const e = this.config.notifications;
    return Array.isArray(e) ? e.filter(I) : [];
  }
  updateNotification(e, t) {
    const n = this.notifications;
    t ? n[e] = { ...n[e], ...t } : n.splice(e, 1), this.updateConfig("notifications", n.length ? n : void 0);
  }
  setCondition(e, t, n, s) {
    const a = n === "above" || n === "below";
    this.updateNotification(e, {
      condition: {
        condition: a ? "numeric_state" : "state",
        ...t ? { entity: t } : {},
        [n]: a ? Nt(s) ?? "" : s
      }
    });
  }
  entityPicker(e, t, n, s, a) {
    return m`<ha-selector data-field=${e} .hass=${this.hass} .label=${t}
      .selector=${{ entity: a ? { filter: [{ domain: a }] } : {} }} .value=${n}
      @value-changed=${(o) => {
      o.stopPropagation(), s(typeof o.detail.value == "string" && o.detail.value || void 0);
    }}></ha-selector>`;
  }
  renderNotification(e, t) {
    const { entity: n, operator: s, value: a } = Dn(e.condition);
    return m`
      <div class="notice-config">
        <label>Message
          <input type="text" data-field="message" .value=${typeof e.message == "string" ? e.message : ""}
            @change=${(o) => this.updateNotification(t, { message: o.currentTarget.value })}>
        </label>
        ${this.entityPicker("entity", "Entité de la condition", n, (o) => this.setCondition(t, o, s, a))}
        <label>Condition
          <select data-field="operator" .value=${s} @change=${(o) => {
      this.setCondition(t, n, o.currentTarget.value, "");
    }}>
            ${Object.entries(Us).map(([o, r]) => m`<option value=${o} ?selected=${o === s}>${r}</option>`)}
          </select>
        </label>
        <label>${s === "above" || s === "below" ? "Seuil" : "État (p. ex. on, off)"}
          <input data-field="state" type=${s === "above" || s === "below" ? "number" : "text"} step="any"
            .value=${a} @change=${(o) => {
      this.setCondition(t, n, s, o.currentTarget.value);
    }}>
        </label>
        <button type="button" @click=${() => this.updateNotification(t, void 0)}>Supprimer cette notification</button>
      </div>
    `;
  }
  render() {
    return m`
      <div class="fields">
        ${Hs.map(({ key: e, label: t, domain: n }) => this.entityPicker(e, t, this.config[e], (s) => this.updateConfig(e, s), n))}
      </div>
      <label class="toggle">
        <input type="checkbox" .checked=${this.config.show_background !== !1} @change=${(e) => {
      this.updateConfig("show_background", e.currentTarget.checked);
    }}>
        Fond et cadre du bandeau
      </label>
      <details>
        <summary>Notifications</summary>
        ${this.notifications.map((e, t) => this.renderNotification(e, t))}
        <div class="notice-config">
          <button type="button" @click=${() => this.updateNotification(this.notifications.length, {
      message: "",
      condition: { condition: "state", state: "on" }
    })}>Ajouter une notification</button>
        </div>
      </details>
    `;
  }
}
const Xe = "noctis-laundry-card", vi = "noctis-laundry-card-editor", Re = ["wash", "rinse", "spin", "dry"], Ui = [...Re, "running", "paused", "ready", "finished", "unload"], Lt = {
  wash: "Lavage",
  rinse: "Rinçage",
  spin: "Essorage",
  dry: "Séchage",
  running: "En cours",
  paused: "En pause",
  ready: "Au repos",
  finished: "Cycle terminé",
  unload: "À vider"
}, ts = { washer: "Lave-culotte", dryer: "Sèche-culotte" }, is = {
  show_appliances: "Illustrations des machines",
  animate: "Animer les hublots"
}, ns = {
  night: "Cozy de nuit",
  original: "Cozy d’origine",
  slate: "Ardoise et bois",
  nocturne: "Buanderie nocturne",
  none: "Aucun fond"
}, $i = {
  auto: "Automatique",
  minutes: "Minutes",
  seconds: "Secondes",
  hours: "Heures",
  days: "Jours",
  milliseconds: "Millisecondes",
  microseconds: "Microsecondes",
  clock: "Durée (H:MM:SS)",
  timestamp: "Date de fin (ISO 8601)"
}, ss = { auto: "Automatique", below: "Sous les machines", beside: "À côté des machines" }, as = { dark: "Neutre foncé", light: "Neutre clair" }, os = { none: "Aucun suivi", signal: "Signal de vidage", door: "Capteur de porte" };
function xe(i) {
  if (typeof i != "string") return;
  const e = i.trim().toLowerCase();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const wi = {
  wash: ["wash", "washing", "lavage", "prewash", "pre_wash"],
  rinse: ["rinse", "rinsing", "rinçage"],
  spin: ["spin", "spinning", "essorage"],
  dry: ["dry", "drying", "séchage"],
  running: ["run", "running", "active", "in_progress", "en cours"],
  paused: ["pause", "paused", "en pause"],
  ready: ["idle", "ready", "prête"],
  finished: ["finish", "finished", "complete", "completed", "terminé"],
  unload: []
}, rs = new Map(Ui.flatMap(
  (i) => wi[i].map((e) => [e, i])
));
function Ea(i) {
  const e = xe(i);
  return e === void 0 ? void 0 : rs.get(e);
}
function je(i, e) {
  if (i === void 0) return;
  const t = typeof i == "string" ? { entity: i } : i;
  if (!I(t) || typeof t.entity != "string" || !/^\w+\.\w+$/.test(t.entity.trim()))
    throw new Error(`${e} : indiquer une entité Home Assistant.`);
  if (t.attribute !== void 0 && (typeof t.attribute != "string" || !t.attribute.trim()))
    throw new Error(`${e}.attribute : indiquer un nom d’attribut.`);
  return { entity: t.entity.trim(), attribute: t.attribute?.trim() };
}
function Oa(i, e) {
  const t = /* @__PURE__ */ new Map();
  if (i === void 0) return rs;
  if (!I(i)) throw new Error(`${e} : indiquer les correspondances d’états.`);
  for (const [n, s] of Object.entries(i)) {
    const a = Ui.find((o) => o === n);
    if (!a || !Array.isArray(s))
      throw new Error(`${e}.${n} : utiliser une liste pour un état reconnu.`);
    for (const o of s) {
      const r = xe(o);
      if (!r || t.has(r))
        throw new Error(`${e}.${n} : chaque valeur doit être disponible et associée une seule fois.`);
      t.set(r, a);
    }
  }
  return t;
}
function mn(i, e) {
  if (!I(i)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = je(i.remaining, `${e}.remaining`), n = je(i.unload, `${e}.unload`), s = je(i.door, `${e}.door`);
  if (s && (!s.entity.startsWith("binary_sensor.") || s.attribute))
    throw new Error(`${e}.door : choisir un capteur binaire de porte sans attribut.`);
  const a = I(i.remaining) ? i.remaining.format : void 0, o = dt($i, a, "minutes", `${e}.remaining.format`);
  return {
    device: typeof i.device == "string" && i.device.trim() || void 0,
    status: je(i.status, `${e}.status`),
    phase: je(i.phase, `${e}.phase`),
    unload: n,
    door: s,
    unloadMode: dt(os, i.unload_mode, n ? "signal" : s ? "door" : "none", `${e}.unload_mode`),
    remaining: t && { ...t, format: o },
    estimatedEnd: je(i.estimated_end, `${e}.estimated_end`),
    states: Oa(i.states, `${e}.states`)
  };
}
function dt(i, e, t, n) {
  if (e === void 0) return t;
  if (typeof e != "string" || !Object.hasOwn(i, e))
    throw new Error(`${n} : choisir une des valeurs ${Object.keys(i).join(", ")}.`);
  return e;
}
function ut(i) {
  if (!I(i)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of [...Object.keys(is), "show_background"])
    if (i[e] !== void 0 && typeof i[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    washer: mn(i.washer ?? {}, "washer"),
    dryer: mn(i.dryer ?? {}, "dryer"),
    animate: i.animate !== !1,
    background: dt(ns, i.background, i.show_background === !1 ? "none" : "slate", "background"),
    showAppliances: i.show_appliances !== !1,
    readyLabel: (typeof i.ready_label == "string" ? i.ready_label.trim() : "") || Lt.ready,
    infoPosition: dt(ss, i.info_position, "auto", "info_position"),
    finish: dt(as, i.finish, "dark", "finish")
  };
}
const Wi = le`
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
`, kt = 6e4, qa = {
  min: "minutes",
  s: "seconds",
  h: "hours",
  d: "days",
  ms: "milliseconds",
  μs: "microseconds",
  µs: "microseconds"
}, Ia = {
  minutes: 1,
  seconds: 1 / 60,
  hours: 60,
  days: 1440,
  milliseconds: 1 / 6e4,
  microseconds: 1 / 6e7
};
function _e(i, e) {
  const t = E(i, e?.entity), n = Q(t);
  if (!(!n || /^(unknown|unavailable)$/i.test(n)))
    return e?.attribute ? E(t?.attributes, e.attribute) : n;
}
function Ft(i) {
  return typeof i == "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(i) ? Date.parse(i) : NaN;
}
function $t(i, e) {
  const t = E(i?.states, e.entity);
  if (!e.attribute) {
    if ((t?.attributes.device_class ?? E(i?.entities, e.entity)?.device_class) === "timestamp") return "timestamp";
    const a = t?.attributes.unit_of_measurement, o = typeof a == "string" ? E(qa, a.trim()) : void 0;
    if (o) return o;
  }
  const n = _e(i?.states, e);
  if (Number.isFinite(Ft(n))) return "timestamp";
  if (typeof n == "string" && /^\d+:[0-5]\d:[0-5]\d$/.test(n)) return "clock";
}
function Na(i, e) {
  if (e === "clock") {
    const s = typeof i == "string" && /^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/.exec(i.trim());
    if (!s || s[1] && Number(s[2]) >= 60) return;
    const a = Number(s[1] ?? 0) * 60 + Number(s[2]) + Number(s[3]) / 60;
    return Number.isSafeInteger(Math.ceil(a)) ? a : void 0;
  }
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d+(?:\.\d+)?$/.test(i.trim()) ? Number(i) : NaN, n = t * Ia[e];
  return t >= 0 && Number.isSafeInteger(Math.ceil(n)) ? n : void 0;
}
function Ra(i, e, t) {
  const n = Ft(_e(i?.states, e));
  return n > t ? n : void 0;
}
function Da(i, e, t, n) {
  const s = _e(i?.states, e), a = e.format === "auto" ? $t(i, e) : e.format;
  if (!a) return {};
  if (a !== "timestamp") {
    const c = Na(s, a);
    if (c === void 0) return {};
    const d = E(i?.states, e.entity), l = JSON.stringify([e.entity, e.attribute, a]), u = n?.duration?.key === l ? n.duration : void 0, h = Ft(e.attribute ? d?.last_updated : d?.last_changed), p = u?.minutes === c;
    let b = h;
    p && (e.attribute || !Number.isFinite(h)) && Number.isFinite(u.measuredAt) && (b = u.measuredAt), !Number.isFinite(b) && u && !p && (b = t), n && (n.duration = { key: l, minutes: c, measuredAt: b });
    const g = b + c * kt;
    return {
      minutes: Math.ceil(c),
      end: b <= t && g > t && Number.isFinite(new Date(g).getTime()) ? g : void 0
    };
  }
  const o = Ft(s);
  if (!Number.isFinite(o)) return { isTimestamp: !0 };
  const r = Math.max(0, o - t);
  return {
    isTimestamp: !0,
    minutes: Math.ceil(r / kt),
    end: r ? o : void 0,
    refreshIn: r ? r % kt || kt : void 0
  };
}
function Pa(i, e) {
  const t = e?.locale?.language || "fr", n = e?.locale?.time_zone === "local" ? void 0 : e?.config?.time_zone, s = e?.locale?.time_format, a = s === "12" || s !== "24" && new Intl.DateTimeFormat(s === "system" ? void 0 : t, { hour: "numeric" }).resolvedOptions().hour12, o = new Intl.DateTimeFormat(t, {
    hour: a ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: a ? "h12" : "h23",
    timeZone: n
  }), r = new Intl.DateTimeFormat(t, { dateStyle: "full", timeZone: n }), c = o.format(i);
  return { time: t.split("-")[0].toLowerCase() === "fr" ? c.replace(/^0?(\d{1,2})\s*[:h]\s*(\d{2})/, "$1h$2") : c, date: r.format(i) };
}
const ja = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, La = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, Fa = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, Ha = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, ni = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, At = /\b(?:phase|progress|progression|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, si = /\b(?:cycle|programme?|program|laundry job)\b/, ai = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, Ua = /\b(?:estimated end|expected end|estimated finish|estimated completion|finish time|finish at|finishes at|end time|end at|completion time|expected completion|fin estimee|fin prevue|heure de fin|fin de cycle|fin du cycle)\b/, fn = /\b(?:last|previous|derniere|dernier|debut|start)\b/, oi = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, Wa = /\b(?:door|porte|contact)\b/, ri = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, Ba = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, Va = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function ht(i) {
  return typeof i == "string" ? i.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function St(i, e) {
  return e.some((t) => {
    const n = ht(t);
    return ja.test(n) || !Ha.test(n) && (i === "washer" ? La : Fa).test(n);
  });
}
function cs(i, e) {
  const t = E(i?.entities, e), s = E(i?.states, e)?.attributes ?? {}, a = e.split(".", 1)[0], o = [e.slice(a.length + 1), t?.name, t?.translation_key, s.friendly_name];
  return { entry: t, attributes: s, domain: a, name: o };
}
function xi(i, e) {
  const { entry: t, attributes: n, domain: s, name: a } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(s)) return !1;
  const o = a.map(ht).join(" "), r = Object.keys(n).map(ht), c = n.device_class ?? t?.device_class;
  if (i === "door")
    return s === "binary_sensor" && (c === "door" || c === "opening" || c === "window");
  const d = Array.isArray(n.options) && n.options.some((l) => Ba.test(ht(l)));
  return i === "estimated_end" ? s === "sensor" && Ua.test(o) && !fn.test(o) && !ri.test(o) : i === "remaining" ? r.some((l) => ai.test(l)) ? !0 : ri.test(o) ? !1 : ai.test(o) || s === "timer" && si.test(o) || (c === "duration" || c === "timestamp" || Va.test(String(n.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(o) && !fn.test(o) : i === "unload" ? r.some((l) => oi.test(l)) || oi.test(o) : ri.test(o) || ai.test(o) || oi.test(o) ? !1 : i === "phase" ? d || At.test(o) || r.some((l) => At.test(l)) || si.test(o) && ni.test(o) && s === "sensor" : d || ni.test(o) || At.test(o) || si.test(o) || r.some((l) => At.test(l) || ni.test(l));
}
function ls(i, e, t) {
  const n = [.../* @__PURE__ */ new Set([...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])].map((l) => ({ id: l, ...cs(i, l) })), s = new Set(n.filter(({ entry: l, name: u }) => l?.device_id && St(e, u)).map(({ entry: l }) => l.device_id)), a = Object.entries(i?.devices ?? {}).flatMap(([l, u]) => !u || u.entry_type === "service" ? [] : !s.has(l) && !St(e, [u.name_by_user, u.name, u.model, u.model_id]) ? [] : [l]), o = new Set(a), r = ({ entry: l, name: u }) => t ? l?.device_id === t : l?.device_id ? o.has(l.device_id) : St(e, u), c = n.filter(r), d = () => {
    const l = E(i?.devices, t)?.area_id;
    return n.filter((u) => {
      if (!xi("door", u)) return !1;
      if (r(u)) return !0;
      const h = E(i?.devices, u.entry?.device_id), p = u.entry?.area_id || h?.area_id;
      return p ? p === l : [...u.name, h?.name_by_user, h?.name].some((b) => Wa.test(ht(b)) && St(e, [b]));
    }).map(({ id: u }) => u);
  };
  return {
    devices: a,
    entities: (l) => l === "door" ? d() : c.filter((u) => xi(l, u) && (l !== "estimated_end" || $t(i, { entity: u.id }) === "timestamp")).map(({ id: u }) => u)
  };
}
function Ga(i, e) {
  const t = new Set([e.status, e.phase, e.remaining].flatMap((a) => {
    const o = E(i?.entities, a?.entity)?.device_id;
    return o ? [o] : [];
  })), n = e.device ?? (t.size === 1 ? t.values().next().value : void 0);
  if (!n) return;
  const s = Object.entries(i?.entities ?? {}).flatMap(([a, o]) => o?.device_id === n && xi("estimated_end", cs(i, a)) && $t(i, { entity: a }) === "timestamp" ? [{ entity: a }] : []);
  return s.length === 1 ? s[0] : void 0;
}
function Ht(i, e) {
  const t = xe(e);
  return t ? i.states.get(t) : void 0;
}
function Ue(i, e) {
  const t = E(i, e?.entity);
  return Date.parse((e?.attribute ? t?.last_updated : t?.last_changed) ?? "");
}
function ds(i, e) {
  return xe(_e(i, e))?.normalize("NFD").replace(/\p{M}/gu, "");
}
function Za(i, e, t) {
  const n = Ht(i, _e(e, i.status)), s = Ht(i, _e(e, i.phase)), a = Ue(e, i.status), o = [
    n === "finished" || n === "unload" ? i.status : void 0,
    s === "finished" && (n !== "running" || Ue(e, i.phase) >= a) ? i.phase : void 0
  ].flatMap((c) => c && !c.attribute ? [Ue(e, c)] : []);
  if (i.unloadMode === "signal" && i.unload && !i.unload.attribute && ds(e, i.unload) === "termine") {
    const c = Ue(e, i.unload);
    if (Number.isFinite(c) && c <= t) return c;
  }
  const r = o.filter((c) => Number.isFinite(c) && c <= t);
  return r.length ? Math.min(...r) : void 0;
}
function us(i, e) {
  if (i === void 0 || !Number.isFinite(i) || i > e) return { state: "unload" };
  const t = e - i;
  return { state: "unload", completedAt: i, elapsed: Math.floor(t / 6e4), refreshIn: 6e4 - t % 6e4 };
}
function Ja(i, e) {
  const t = Ht(i, _e(e, i.status));
  if (!t) return "unavailable";
  const n = Ht(i, _e(e, i.phase)), s = t === "running" && n === "finished" && Ue(e, i.phase) >= Ue(e, i.status);
  if (t === "running" && !s)
    return Re.find((o) => o === n) ?? "running";
  const a = s || t === "ready" && n === "finished" ? "finished" : t;
  if (a !== "ready" && a !== "unload" && a !== "finished") return a;
  if (i.unloadMode === "signal" && i.unload) {
    const o = ds(e, i.unload);
    return o === "on" || o === "termine" ? "unload" : o === "off" || o === "vide" ? "ready" : o === "en cours" ? a === "finished" ? "finished" : "running" : a === "finished" ? "finished" : "unavailable";
  }
  return a;
}
function Ka(i, e, t = Date.now(), n) {
  const s = e?.connected === !1 ? "unavailable" : Ja(i, e?.states);
  if (s === "unload" || s === "finished" && i.unloadMode === "door") {
    const l = Za(i, e?.states, t);
    if (s === "unload") return us(l, t);
    if (l !== void 0) return { state: s, completedAt: l };
  }
  if (s !== "running" && !Re.some((l) => l === s)) return { state: s };
  const a = i.remaining ? Da(e, i.remaining, t, n) : {}, o = i.estimatedEnd ?? (a.isTimestamp ? void 0 : Ga(e, i)), r = Ra(e, o, t) ?? a.end, c = a.isTimestamp && a.minutes === 0 ? void 0 : a.minutes, d = Math.min(a.refreshIn ?? 1 / 0, r === void 0 ? 1 / 0 : r - t);
  return {
    state: s,
    ...c !== void 0 ? { minutes: c } : {},
    ...r !== void 0 ? { end: r } : {},
    ...Number.isFinite(d) ? { refreshIn: d } : {}
  };
}
function gn(i) {
  return i < 60 ? `${i} min` : `${Math.floor(i / 60)}h${String(i % 60).padStart(2, "0")}`;
}
const Ya = le`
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
`, Xa = 2880 * 60, ct = 1e-6;
function Qa(i) {
  return ["status", "phase", "door"].flatMap((e) => {
    const t = i[e];
    return t ? [{ signal: e, source: t }] : [];
  });
}
function eo(i) {
  if (typeof i != "string") return;
  const e = Date.parse(i);
  if (!Number.isFinite(e)) return;
  const t = i.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1];
  return t ? Math.floor(e / 1e3) + +`0.${t}` : e / 1e3;
}
function to(i, e, t, n, s) {
  if (!Array.isArray(i) || i.length === 0 || i.length > 2e4) return;
  const a = [];
  for (const o of i) {
    if (!I(o) || typeof o.s != "string" || typeof o.lu != "number" || !Number.isFinite(o.lu) || o.lu < n - ct || o.lu > s + ct) return;
    const r = I(o.a) ? o.a : void 0;
    if (t.attribute && !r && xe(o.s)) return;
    const c = !t.attribute && typeof o.lc == "number" ? o.lc : o.lu;
    if (!Number.isFinite(c) || c > o.lu + ct) return;
    const d = xe(t.attribute && xe(o.s) ? E(r, t.attribute) : o.s);
    a.push({
      signal: e,
      state: d,
      at: Math.max(c, n),
      recorded: !0,
      boundary: c <= n + ct,
      updatedAt: o.lu
    });
  }
  return a;
}
function io(i, e, t, n) {
  const s = I(i) ? i : void 0, a = e.map(({ signal: o, source: r }) => to(E(s, r.entity), o, r, t, n));
  return {
    events: a.flatMap((o) => o ?? []),
    complete: a.every((o, r) => !!o || e[r].signal === "phase")
  };
}
function _i(i) {
  return i === "running" || Re.some((e) => e === i);
}
function ci(i) {
  return _i(i) || i === "paused";
}
function no(i) {
  const e = (t) => (t.boundary ? 0 : 2) + Number(t.recorded);
  return [...i].sort((t, n) => t.at - n.at || e(n) - e(t));
}
function so(i, e, t) {
  const n = no(e), s = {}, a = (u) => u?.state ? i.states.get(u.state) : void 0;
  let o, r, c = -1 / 0, d = !1, l = 0;
  for (; l < n.length; ) {
    const u = n[l].at, h = { ...s }, p = {};
    for (; l < n.length && n[l].at === u; l++) {
      const S = n[l], C = p[S.signal];
      C ? C.recorded === S.recorded && C.boundary === S.boundary && C.state !== S.state && (p[S.signal] = { ...C, state: void 0 }) : p[S.signal] = S;
    }
    Object.assign(s, p);
    const b = a(s.status), g = a(s.phase), $ = a(h.status) !== b, x = a(h.phase) !== g;
    ($ && ci(b) && !ci(a(h.status)) || o && _i(b) && x && _i(g)) && (o = void 0), (p.status && !p.status.state || p.phase && h.phase?.state && !p.phase.state) && (c = u, d = !1), d ||= [p.status, p.phase].some((S) => S?.recorded && ci(a(S)));
    const _ = p.status && $ && (b === "finished" || b === "unload") ? p.status : p.phase && x && g === "finished" ? p.phase : void 0, y = !!(_?.recorded && !_.boundary && b && d);
    _ && (!o || !o.recorded && y) && (o = { at: u, recorded: y, opened: !1 }, y && (d = !1));
    const A = p.door, v = r && (r.updatedAt ?? r.at), w = A?.recorded && r?.state === "off" && v !== void 0 && v >= c && v <= u;
    o && t && o.recorded && b && A && !A.boundary && u > o.at && A.state === "on" && h.door?.state === "off" && w && (o.opened = !0), A?.recorded && (r = A);
  }
  return o;
}
const bn = [0, 1500, 6e3, 3e4];
class ao {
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
      const u = e.unloadMode === "door" && e.door && e.status ? JSON.stringify([e.status, e.phase, e.door, [...e.states]]) : void 0;
      u !== this.key && (this.suspend(), this.key = u, this.sources = u ? Qa(e) : []);
    }
    if (e.unloadMode !== "door") return n;
    if (!this.key) return n === "ready" ? "unavailable" : n === "finished" ? "unload" : n;
    if (!t || t.connected === !1)
      return this.hass && this.suspend(), n;
    t.connection !== this.session && (this.suspend(), this.session = t.connection), this.hass = t, this.state = n, this.changed = s;
    const a = Date.now() / 1e3, o = n === "running" || n === "paused" || Re.some((u) => u === n);
    o && (this.pendingSince = void 0, this.openedAt = void 0);
    let r;
    const c = this.sources.map(({ signal: u, source: h }) => {
      const p = E(t.states, h.entity), b = eo(h.attribute ? p?.last_updated : p?.last_changed);
      return {
        signal: u,
        state: xe(_e(t.states, h)),
        stamp: b !== void 0 && b <= a + 5 ? b : void 0
      };
    }), d = JSON.stringify(c);
    if (d !== this.signature) {
      this.signature = d, this.invalidate();
      for (const { signal: h, state: p, stamp: b } of c) {
        const g = this.last.get(h), $ = b ?? a;
        if (g && g.state === p && (g.at === $ || b === void 0)) continue;
        h === "door" && p === "on" && b !== void 0 && g && g.state !== "on" && (!g.stamped || g.at < b) && (r = b);
        const x = { signal: h, state: p, at: $, recorded: !1, boundary: !1, stamped: b !== void 0 };
        this.live.push(x), this.last.set(h, x);
      }
      this.live = this.live.slice(-256);
      const u = c.some(({ signal: h, state: p, stamp: b }) => h !== "door" && b !== void 0 && !!p && ["finished", "unload"].includes(e.states.get(p) ?? ""));
      n === "unload" || n === "finished" ? this.untimedEnd ||= !u : n !== "ready" && n !== "unavailable" && (this.untimedEnd = !1), this.replay();
    }
    if (o) return n;
    const l = c.reduce((u, { signal: h, state: p, stamp: b }) => h !== "door" && b !== void 0 && p && ["finished", "unload"].includes(e.states.get(p) ?? "") ? Math.max(u, b) : u, this.end?.at ?? -1 / 0);
    return this.openedAt !== void 0 && l > this.openedAt && (this.openedAt = void 0, this.pendingSince = void 0), r !== void 0 && this.pendingSince !== void 0 && r > Math.max(this.pendingSince, l) && (this.openedAt = r), this.schedule(), this.openedAt !== void 0 ? "ready" : this.end?.opened && n !== "unavailable" ? (this.pendingSince = void 0, "ready") : this.end || this.untimedEnd || n === "finished" || n === "unload" ? (this.pendingSince ??= a, "unload") : (this.pendingSince = void 0, n === "ready" && !this.currentCycleMatches ? "unavailable" : n);
  }
  replay() {
    this.config && (this.end = so(this.config, [...this.history?.events ?? [], ...this.live], this.history?.complete ?? !1), this.recordedCycleMatches = this.matchesCurrentCycle(), this.end?.opened && !this.recordedCycleMatches && (this.end.opened = !1));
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
      return t === "phase" && (!n?.state || !s) ? !0 : !!n && !!s && s.state === n.state && (s.updatedAt ?? s.at) + ct >= n.at;
    });
  }
  invalidate() {
    this.generation++, this.attempts = 0, window.clearTimeout(this.timer), this.timer = void 0;
  }
  schedule() {
    if (this.busy || this.timer !== void 0 || !this.hass?.callWS || this.attempts >= bn.length || this.state === "unavailable" || this.end?.opened || !this.end && !this.untimedEnd && this.state !== "ready" && this.state !== "finished" && this.state !== "unload" || this.attempts && this.currentCycleMatches && !this.end && !this.untimedEnd && this.state !== "finished" && this.state !== "unload") return;
    const e = Math.max(bn[this.attempts], this.lastRequest + 1e3 - performance.now());
    this.timer = window.setTimeout(() => {
      this.timer = void 0, this.load();
    }, e);
  }
  async load() {
    const e = this.hass;
    if (!e?.callWS) return;
    this.busy = !0, this.attempts++, this.lastRequest = performance.now();
    const t = this.generation, n = this.sources, s = Date.now(), a = s - Xa * 1e3;
    let o;
    try {
      const r = await Promise.race([
        e.callWS({
          type: "history/history_during_period",
          entity_ids: [...new Set(n.map(({ source: c }) => c.entity))],
          start_time: new Date(a).toISOString(),
          end_time: new Date(s).toISOString(),
          include_start_time_state: !0,
          significant_changes_only: !1,
          minimal_response: !1,
          no_attributes: n.every(({ source: c }) => !c.attribute)
        }),
        new Promise((c, d) => {
          o = window.setTimeout(() => d(new Error("Recorder timeout")), 8e3);
        })
      ]);
      if (t === this.generation) {
        const c = io(r, n, a / 1e3, s / 1e3);
        (c.complete || !this.history?.complete) && (this.history = c), this.replay();
      }
    } catch {
    } finally {
      window.clearTimeout(o), this.busy = !1, t === this.generation && this.changed?.(), this.schedule();
    }
  }
}
function oo(i, e, t) {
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
function ro(i, e, t) {
  if (e.unloadMode === "door" && t !== void 0) return `recorder:${t}`;
  const n = [e.status, e.phase, e.unloadMode === "signal" ? e.unload : void 0].map((s) => {
    const a = E(i.states, s?.entity);
    if (!a || a.state === "unknown" || a.state === "unavailable") return;
    const o = s?.attribute ? a.last_updated : a.last_changed;
    return o && Number.isFinite(Date.parse(o)) ? o : void 0;
  });
  return n.some(Boolean) ? JSON.stringify(n) : t === void 0 ? void 0 : String(t);
}
class co {
  key;
  cycle;
  confirmed = !1;
  confirmedAt;
  wasActive = !1;
  update(e, t, n, s, a) {
    const o = oo(e, t, n), r = s === "unload" ? ro(e, n, a) : void 0, c = s === "running" || s === "paused" || Re.some((l) => l === s), d = this.key === o && r !== void 0 && r !== this.cycle && !this.cycle?.startsWith("recorder:") && r.startsWith("recorder:") && a !== void 0 && this.confirmedAt !== void 0 && a <= this.confirmedAt;
    if ((this.key !== o || this.cycle !== r && !d || s !== "unload") && (this.confirmed = !1, this.confirmedAt = void 0), c && (!this.wasActive || this.key !== o))
      try {
        window.localStorage.removeItem(o);
      } catch {
      }
    if (this.key = o, this.cycle = r, this.wasActive = c, this.confirmed && d && this.confirm(), s !== "unload") return !1;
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
const lo = {
  ...Lt,
  unavailable: "Indisponible"
}, ve = (i) => new URL(i, import.meta.url).href, uo = {
  night: ve("cozy-laundry-night.webp"),
  original: ve("cozy-laundry-original.webp"),
  slate: ve("cozy-laundry-nook.webp"),
  nocturne: ve("cozy-laundry-nocturne.webp")
}, Le = [
  { side: "washer", image: ve("cozy-laundry-wash.jpg"), plates: {
    dark: ve("cozy-laundry-washer-dark.webp"),
    light: ve("cozy-laundry-washer-light.webp")
  } },
  { side: "dryer", image: ve("cozy-laundry-dry.jpg"), plates: {
    dark: ve("cozy-laundry-dryer-dark.webp"),
    light: ve("cozy-laundry-dryer-light.webp")
  } }
];
class ho extends $e {
  static styles = [Wi, Hi, Ya];
  static properties = { preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(vi);
  }
  static getStubConfig() {
    return { type: `custom:${Xe}`, background: "night" };
  }
  config = ut({});
  homeAssistant;
  observations = Le.map(() => ({}));
  doors = Le.map(() => new ao());
  confirmations = Le.map(() => new co());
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
    this.config = ut(e), this.updateReadings(), this.requestUpdate();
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
    const n = this.lastTap, { clientX: s, clientY: a, timeStamp: o } = t;
    this.lastTap = { index: e, time: o, x: s, y: a }, n?.index === e && o - n.time < 400 && Math.hypot(n.x - s, n.y - a) < 24 && this.confirmUnload(e, t);
  }
  updateReadings() {
    const e = Date.now(), t = Le.map(({ side: a }, o) => {
      const r = this.config[a], c = Ka(r, this.homeAssistant, e, this.observations[o]), d = this.doors[o], l = this.isConnected ? d.update(r, this.homeAssistant, c.state, () => this.updateReadings()) : c.state, u = r.unloadMode === "door" ? d.completedAt : c.completedAt;
      return this.homeAssistant && !this.inEditor() && this.confirmations[o].update(this.homeAssistant, a, r, l, u) ? { state: "ready" } : r.unloadMode === "door" && l === "unload" ? us(u, e) : l === c.state ? c : { state: l };
    });
    t.some(({ state: a, minutes: o, end: r, completedAt: c, elapsed: d }, l) => {
      const u = this.readings[l];
      return a !== u.state || o !== u.minutes || r !== u.end || c !== u.completedAt || d !== u.elapsed;
    }) && (this.lastTap && t[this.lastTap.index].state !== "unload" && (this.lastTap = void 0), this.readings = t, this.requestUpdate()), this.clearRefresh();
    const s = Math.min(...t.map((a) => a.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(s) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), Math.min(s, 2147483647)));
  }
  render() {
    const e = this.config.infoPosition === "beside" || this.config.infoPosition === "auto" && this.isWide, { background: t } = this.config;
    return Fi("Buanderie", m`
      <div class="band" data-position=${this.config.infoPosition} data-finish=${this.config.finish}
        ?data-lateral=${e} ?data-pictures=${this.config.showAppliances} ?data-static=${!this.config.animate}>
        ${t !== "none" ? m`
          <div class="backdrop" data-background=${t} aria-hidden="true"><img src=${uo[t]} alt=""></div>
        ` : f}
        ${Le.map(({ side: n, image: s, plates: a }, o) => {
      const { state: r, minutes: c, end: d, elapsed: l } = this.readings[o], u = d === void 0 ? void 0 : Pa(d, this.homeAssistant), h = ts[n], p = r === "unload" && !this.inEditor();
      return m`
            <section class=${n} data-state=${r} aria-labelledby=${`${n}-name`}
              @dblclick=${(b) => this.confirmUnload(o, b)}
              @pointerup=${(b) => this.tapUnload(o, b)}>
              <h3 class="machine-name" id=${`${n}-name`}>${h}</h3>
              ${this.config.showAppliances ? m`
                <div class="picture-slot" aria-hidden="true">
                  <div class="picture">
                    <img class="plate" src=${a[this.config.finish]} alt="">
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
                      @keydown=${(b) => {
        !b.repeat && (b.key === "Enter" || b.key === " ") && this.confirmUnload(o, b);
      }}>${r === "ready" ? this.config.readyLabel : lo[r]}</span>
                  </p>
                </div>
                <p class="timing" ?data-visible=${u !== void 0 || c !== void 0 || l !== void 0}>
                  ${d === void 0 || !u ? f : m`
                    <time class="end-slot estimated-end" datetime=${new Date(d).toISOString()}
                      title=${`Fin prévue le ${u.date} à ${u.time}`}>à <span class="time-value">${u.time}</span></time>
                  `}
                  ${c === void 0 ? f : m`
                    <span class="duration-slot">dans <span class="remaining">${gn(c)}</span></span>
                  `}
                  ${l === void 0 ? f : m`
                    <span class="elapsed">depuis <span class="time-value">${gn(l)}</span></span>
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
const Ut = ["status", "phase", "remaining", "unload"];
function hs(i) {
  return i.unload_mode === "signal" || i.unload_mode === void 0 && (i.unload !== void 0 || i.door === void 0);
}
function yn(i, e) {
  const t = E(i?.states, e)?.attributes.options;
  return Array.isArray(t) ? t : [];
}
function li(i) {
  return Re.some((e) => i.includes(e));
}
function vn(i, e, t) {
  const n = {}, s = [];
  if (!t || !E(i?.devices, t)) return { preset: n, ambiguous: s };
  const a = ls(i, e, t), o = (g) => yn(i, g).map(Ea), r = a.entities("status").filter((g) => {
    const $ = o(g);
    return $.includes("ready") && $.includes("running") && !li($);
  }), c = a.entities("status").filter((g) => {
    const $ = o(g);
    return $.includes("ready") && li($);
  }), d = r.length ? r : c, l = a.entities("phase").filter((g) => !d.includes(g) && li(o(g))), u = a.entities("remaining").flatMap((g) => {
    const $ = $t(i, { entity: g });
    return $ ? [{ id: g, format: $ }] : [];
  }), h = u.filter(({ format: g }) => g !== "timestamp"), p = (h.length ? h : u).map(({ id: g }) => g), b = Object.entries(i?.entities ?? {}).flatMap(([g, $]) => {
    if ($?.device_id !== t) return [];
    const x = yn(i, g).map(xe);
    return ["en cours", "terminé", "vidé"].every((_) => x.includes(_)) ? [g] : [];
  });
  for (const [g, $] of Object.entries({ status: d, phase: l, remaining: p, unload: b }))
    $.length > 1 && s.push(g), $.length === 1 && (n[g] = g === "remaining" ? { entity: $[0], format: "auto" } : $[0]);
  return { preset: n, ambiguous: s };
}
function po(i, e, t) {
  const n = { ...i };
  e ? n.device = e : delete n.device;
  const s = new Set(Ut.filter((a) => Array.isArray(i.detected_sources) && i.detected_sources.includes(a)));
  if (e !== i.device) {
    for (const a of s) delete n[a];
    s.clear();
  }
  for (const a of Ut)
    n[a] !== void 0 || t[a] === void 0 || a === "unload" && !hs(i) || (n[a] = t[a], s.add(a));
  return s.size ? n.detected_sources = [...s] : delete n.detected_sources, n;
}
const di = {
  status: "État du cycle",
  phase: "Phase du cycle",
  remaining: "Temps restant",
  estimated_end: "Fin estimée (facultative)",
  unload: "Signal de vidage",
  door: "Capteur de porte"
}, mo = ["phase", "remaining", "estimated_end", "unload"], at = (i) => ({
  select: { options: Object.entries(i).map(([e, t]) => ({ value: e, label: t })), mode: "dropdown" }
});
function ot(i) {
  return typeof i == "string" ? i : I(i) && typeof i.entity == "string" ? i.entity : void 0;
}
class fo extends $e {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${Xe}` };
  }
  setConfig(e) {
    ut(e), this.config = e;
  }
  machine(e) {
    const t = this.config[e];
    return I(t) ? t : {};
  }
  updateConfig(e) {
    try {
      ut(e);
    } catch (t) {
      return this.error = t instanceof Error ? t.message : String(t), !1;
    }
    return this.error = void 0, this.config = e, Ni(this, e), !0;
  }
  updateMachine(e, t, n) {
    const s = { ...this.machine(e) };
    if (n === void 0 ? delete s[t] : s[t] = n, Ut.some((a) => a === t) && Array.isArray(s.detected_sources)) {
      const a = s.detected_sources.filter((o) => o !== t);
      a.length ? s.detected_sources = a : delete s.detected_sources;
    }
    return this.updateConfig({ ...this.config, [e]: s });
  }
  updateDevice(e, t) {
    const { preset: n } = vn(this.hass, e, t);
    this.updateConfig({ ...this.config, [e]: po(this.machine(e), t, n) });
  }
  updateSource(e, t, n, s) {
    const a = this.machine(e)[t], o = typeof s == "string" && s.trim() ? n === "attribute" ? s : s.trim() : void 0;
    if (n === "entity" && (!o || !I(a))) {
      const c = o && t === "remaining" && a === void 0 ? { entity: o, format: "auto" } : o;
      this.updateMachine(e, t, c);
      return;
    }
    const r = I(a) ? { ...a } : { entity: ot(a) };
    o === void 0 ? delete r[n] : Object.assign(r, { [n]: o }), this.updateMachine(e, t, r);
  }
  selector(e, t, n, s, a) {
    return m`
      <ha-selector data-field=${e} .hass=${this.hass} .label=${t} .selector=${n}
        .value=${s} .required=${!1}
        @value-changed=${(o) => {
      o.stopPropagation(), a(o.detail.value);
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
    const a = (n ? [.../* @__PURE__ */ new Set([...t, n])] : t).map((r) => {
      const c = E(this.hass?.devices, r);
      return { value: r, label: c?.name_by_user || c?.name || c?.model || r };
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
    const a = n[t], o = ot(a), r = t === "door" ? { filter: { domain: "binary_sensor" } } : {}, c = this.allEntities.has(e) ? r : { include_entities: o ? [.../* @__PURE__ */ new Set([...s, o])] : s };
    return this.selector(
      t,
      di[t],
      { entity: c },
      o,
      (d) => this.updateSource(e, t, "entity", d)
    );
  }
  stateField(e, t, n) {
    const s = n[t], a = Array.isArray(s) ? s.join(`
`) : "";
    return m`
      <label class="mapping">
        <span>${Lt[t]}</span>
        <textarea rows="1" data-state=${t} .value=${a} @change=${(o) => {
      const r = o.currentTarget, c = r.value.split(`
`).map((u) => u.trim()).filter(Boolean), d = this.machine(e).states, l = { ...I(d) ? d : wi };
      c.length ? l[t] = c : delete l[t], this.updateMachine(e, "states", l) || (r.value = a);
    }}></textarea>
      </label>
    `;
  }
  machineFields(e, t) {
    const n = this.machine(e), s = typeof n.device == "string" ? n.device : void 0, a = ls(this.hass, e, s), { preset: o, ambiguous: r } = vn(this.hass, e, s), c = (y) => y !== "unload" || hs(n), d = r.filter((y) => !n[y] && c(y)), l = (y) => this.sourcePicker(e, y, n, a.entities(y)), u = n.remaining, h = ot(u), p = I(u) ? u.format ?? "minutes" : "minutes", b = p === "auto" && h ? $t(this.hass, {
      entity: h,
      attribute: I(u) && typeof u.attribute == "string" ? u.attribute.trim() : void 0
    }) : p, g = ot(n.phase), $ = E(this.hass?.states, g)?.attributes.friendly_name, x = I(n.states) ? n.states : wi, _ = ["status", ...mo].filter((y) => (y !== "unload" || t === "signal") && ot(n[y]));
    return m`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${ts[e]}</summary>
        <div class="fields">
          ${s || Object.keys(this.hass?.devices ?? {}).length ? m`
            ${this.devicePicker(e, a.devices, s)}
            ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils")}
          ` : f}
          ${s && Ut.some((y) => o[y] && !n[y] && c(y)) ? m`
            <button type="button" class="complete" @click=${() => this.updateDevice(e, s)}>Compléter les sources</button>
          ` : f}
          ${l("status")}
          ${l("remaining")}
          ${g || h ? m`
            <div class="summary">
              ${g ? m`<p>Phase du cycle · ${typeof $ == "string" ? $ : g}</p>` : f}
              ${h ? m`<p>${b ? `Format du temps restant · ${$i[b]}` : "Choisir le format du temps restant dans Sources avancées."}</p>` : f}
            </div>
          ` : f}
          ${d.length ? m`<p>Plusieurs sources possibles pour ${d.map((y) => di[y].toLowerCase()).join(", ")}.</p>` : f}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          <details>
            <summary>Sources avancées</summary>
            <div class="fields">
              ${l("phase")}
              ${this.selector(
      "unload_mode",
      "Mode de suivi du vidage",
      at(os),
      t,
      (y) => this.updateMachine(e, "unload_mode", y ?? "none")
    )}
              ${t === "signal" ? l("unload") : f}
              ${t === "door" ? m`
                ${l("door")}
                <p>Le passage de porte fermée à ouverte après la fin du cycle sert de signal de vidage.</p>
              ` : f}
              ${l("estimated_end")}
              ${h ? this.selector(
      "format",
      "Format du temps restant",
      at($i),
      p,
      (y) => this.updateSource(e, "remaining", "format", y)
    ) : f}
              ${_.map((y) => {
      const A = n[y];
      return m`
                  <label class="attribute">
                    <span>Attribut · ${di[y]}</span>
                    <input type="text" data-field=${`attribute-${y}`}
                      .value=${I(A) ? A.attribute ?? "" : ""}
                      @input=${(v) => this.updateSource(e, y, "attribute", v.currentTarget.value)}>
                  </label>
                `;
    })}
            </div>
          </details>
          <details class="states">
            <summary>Correspondances des états</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${Ui.map((y) => this.stateField(e, y, x))}
            </div>
          </details>
        </div>
      </details>
    `;
  }
  render() {
    const { washer: e, dryer: t, background: n } = ut(this.config);
    return m`
      <div class="editor">
        ${this.error ? m`<p class="error" role="alert">${this.error}</p>` : f}
        ${this.machineFields("washer", e.unloadMode)}
        ${this.machineFields("dryer", t.unloadMode)}
        <details class="appearance">
          <summary>Apparence</summary>
          <div class="fields">
            ${this.selector("background", "Fond", at(ns), n, (s) => {
      const a = { ...this.config, background: s ?? "none" };
      delete a.show_background, this.updateConfig(a);
    })}
            ${this.selector(
      "info_position",
      "Position des informations",
      at(ss),
      this.config.info_position ?? "auto",
      (s) => this.updateConfig({ ...this.config, info_position: s ?? "auto" })
    )}
            ${this.selector(
      "finish",
      "Finition des machines",
      at(as),
      this.config.finish ?? "dark",
      (s) => this.updateConfig({ ...this.config, finish: s ?? "dark" })
    )}
            ${this.selector(
      "ready_label",
      "Libellé au repos",
      { text: { placeholder: Lt.ready } },
      typeof this.config.ready_label == "string" ? this.config.ready_label : void 0,
      (s) => {
        const a = { ...this.config };
        typeof s == "string" && s.trim() ? a.ready_label = s : delete a.ready_label, this.updateConfig(a);
      }
    )}
            ${Object.entries(is).map(([s, a]) => m`
              <label class="scope">
                <input type="checkbox" .checked=${this.config[s] !== !1}
                  @change=${(o) => this.updateConfig({ ...this.config, [s]: o.currentTarget.checked })}>
                ${a}
              </label>
            `)}
          </div>
        </details>
      </div>
    `;
  }
  static styles = le`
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
const Ae = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Xt = (i) => (...e) => ({ _$litDirective$: i, values: e });
let Qt = class {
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
const ps = "important", go = " !" + ps, ie = Xt(class extends Qt {
  constructor(i) {
    if (super(i), i.type !== Ae.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const a = typeof s == "string" && s.endsWith(go);
        n.includes("-") || a ? t.setProperty(n, a ? s.slice(0, -11) : s, a ? ps : "") : t[n] = s;
      }
    }
    return ne;
  }
});
const { I: bo } = la, $n = (i) => i, yo = (i) => i.strings === void 0, wn = () => document.createComment(""), rt = (i, e, t) => {
  const n = i._$AA.parentNode, s = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const a = n.insertBefore(wn(), s), o = n.insertBefore(wn(), s);
    t = new bo(a, o, i, i.options);
  } else {
    const a = t._$AB.nextSibling, o = t._$AM, r = o !== i;
    if (r) {
      let c;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (c = i._$AU) !== o._$AU && t._$AP(c);
    }
    if (a !== s || r) {
      let c = t._$AA;
      for (; c !== a; ) {
        const d = $n(c).nextSibling;
        $n(n).insertBefore(c, s), c = d;
      }
    }
  }
  return t;
}, Te = (i, e, t = i) => (i._$AI(e, t), i), vo = {}, Bi = (i, e = vo) => i._$AH = e, $o = (i) => i._$AH, ui = (i) => {
  i._$AR(), i._$AA.remove();
};
const bt = Xt(class extends Qt {
  constructor() {
    super(...arguments), this.key = f;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (Bi(i), this.key = e), t;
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
function ki(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function Wt(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const s = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (s?.startsWith("data:image/webp;base64,")) return s;
  }
  return new URL(n, import.meta.url).href;
}
function wo(i, e = []) {
  return We[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: Wt(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: Wt(i, n) }
  }] : []);
}
function Bt(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function xo(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!I(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !Bt(e.mask, !0) || e.layer !== void 0 && !Bt(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function _o(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((o) => Math.round(o * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const s = i.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [o, r] = s, c = 1 - o - r, d = [3.2406 * o - 1.5372 * r - 0.4986 * c, -0.9689 * o + 1.8758 * r + 0.0415 * c, 0.0557 * o - 0.204 * r + 1.057 * c], l = Math.max(...d);
    if (l > 0) return `rgb(${d.map((u) => Math.round(255 * Math.max(0, u / l) ** (1 / 2.2))).join(",")})`;
  }
  const a = i.color_temp_kelvin;
  if (typeof a == "number" && Number.isFinite(a) && a > 0) {
    const o = Math.max(0, Math.min(1, (a - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + o * 119)},${Math.round(52 + o * 203)})`;
  }
  return e;
}
function Ct(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const s = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const a = e.attributes, o = Array.isArray(a.supported_color_modes) ? a.supported_color_modes : [a.color_mode], r = o.some((u) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u)), c = a.brightness, d = r && typeof c == "number" && Number.isFinite(c) ? Math.max(0, Math.min(255, c)) / 255 : 1, l = o.some((u) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u));
  return { power: s * d, color: i.dynamic && l ? _o(a, t) : t };
}
function ko(i, e) {
  const t = new Set(i.map((c) => c.entity)), n = e?.connected === !1 ? void 0 : e?.states, s = (c) => {
    const d = E(n, c)?.attributes.entity_id;
    return Array.isArray(d) ? d.filter((l) => typeof l == "string") : [];
  }, a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  function r(c) {
    const d = a.get(c);
    if (d) return d;
    const l = [c], u = new Set(l), h = /* @__PURE__ */ new Set();
    for (; l.length; ) {
      const b = l.pop(), g = s(b);
      g.length || h.add(b);
      for (const $ of g)
        u.has($) || (u.add($), l.push($));
    }
    u.delete(c);
    const p = { seen: u, leaves: h };
    return a.set(c, p), p;
  }
  return i.map((c) => {
    const d = E(n, c.entity);
    if (d?.state !== "on" || !s(c.entity).length) return Ct(c, d);
    const { seen: l, leaves: u } = r(c.entity), h = new Set(u);
    for (const b of l)
      if (t.has(b))
        for (const g of r(b).leaves) h.delete(g);
    for (const b of h)
      o.has(b) ? h.delete(b) : o.add(b);
    if (h.size === u.size) return Ct(c, d);
    let p = Ct(c);
    for (const b of h) {
      const g = Ct(c, E(n, b));
      g.power > p.power && (p = g);
    }
    return p;
  });
}
function O(i, e, t, n, s, a = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${s}" rx="${a}"/>`;
}
const Z = "#101426", oe = "url(#oak)", re = "url(#cloth)", Ai = "url(#sky)", Vt = (i) => O(i, 312, 10, 82, Z), xn = Vt(352) + Vt(676) + O(335, 299, 369, 17, oe), _n = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', kn = (i) => O(i, 253, 77, 60, re, 14), Fe = (i) => Vt(i + 5) + Vt(i + 86) + O(i, 259, 100, 79, re, 22), Ao = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + O(128, 306, 74, 87, oe, 21), So = O(385, 0, 3, 104, Z) + O(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${Z}"/>`, hi = Array.from({ length: 5 }, (i, e) => O(300 + e * 58, 130, 56, 160, re)).join(""), Mt = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${Z}" stroke="#637189" stroke-width="8"/>`, Co = [0, 1, 2].map((i) => O(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, oe) + O(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, Z)).join(""), pt = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", O(302, 228, 400, 149, re, 34) + kn(343) + kn(580) + O(282, 293, 445, 83, Z, 24) + O(329, 309, 351, 35, re, 13) + O(449, 363, 83, 55, Z) + O(382, 355, 214, 15, oe, 8)],
  cuisine: ["Cuisine", hi + O(276, 54, 347, 127, oe) + O(280, 181, 339, 4, "#ffcb81") + _n + O(245, 274, 482, 112, oe) + O(230, 268, 510, 13, "#bdb7b7") + O(325, 293, 126, 87, Z) + O(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", Fe(305) + Fe(588) + xn + Fe(394) + O(485, 239, 42, 60, oe, 20) + O(496, 224, 19, 25, oe)],
  chambre: ["Chambre", O(264, 188, 358, 183, oe, 34) + O(280, 235, 152, 74, "#e1c4ab", 24) + O(447, 235, 151, 74, "#bcaeae", 24) + O(245, 286, 479, 109, re, 27) + O(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", xn + O(511, 233, 19, 68, Z) + O(411, 147, 222, 130, Z, 9) + O(417, 153, 210, 115, Ai) + Fe(379) + O(368, 227, 122, 98, re, 19)],
  bains: ["Salle de bains", hi + _n + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${re}"/>` + O(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", hi + O(349, 203, 117, 139, "#c2cad4", 14) + O(389, 311, 98, 79, re, 10) + O(353, 283, 229, 77, "#a4adbf", 38) + O(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", O(288, 187, 403, 202, re) + O(271, 171, 437, 22, oe) + Mt(391, 300) + Mt(586, 300) + O(299, 201, 380, 22, Z) + O(479, 111, 77, 60, re, 14)],
  garage: ["Garage", O(232, 56, 493, 335, Z) + Array.from({ length: 6 }, (i, e) => O(240, 65 + e * 50, 478, 47, re)).join("") + Mt(357, 345) + Mt(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + O(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", O(311, 48, 203, 342, oe) + O(470, 211, 31, 8, "#f4c985") + O(536, 306, 159, 82, Z) + O(523, 291, 184, 20, oe)],
  couloir: ["Couloir", Co + O(398, 125, 125, 195, Ai) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", O(0, 247, 800, 9, Z) + Array.from({ length: 10 }, (i, e) => O(20 + e * 80, 251, 5, 120, Z)).join("") + Fe(290) + Fe(579) + O(470, 304, 10, 95, Z) + O(409, 299, 134, 11, oe)]
}, An = /* @__PURE__ */ new Map();
function Si(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = An.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (a, o) => O(o * 47, 154 + o * 73 % 107, 49, 225, "#303653") + O(o * 47 + 13, 184 + o * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${O(0, 0, 800, 450, Ai)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : O(-117, -240, 635, 611, "url(#wall)") + O(532, 0, 10, 375, Z) + O(738, 0, 14, 375, Z)}
    ${O(0, 368, 800, 83, Z)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${Ao}${pt[i][1]}${So}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return An.set(i, s), s;
}
function ms(i, e = !1) {
  if (Bt(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function Mo(i) {
  if (i === void 0) return;
  if (!I(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(pt, i.scene) || i.url !== void 0) || i.url !== void 0 && !ms(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(We, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${ki(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (xo(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function zo(i, e) {
  const t = i.cozy ? Wt(i.cozy) : i.scene ? Si(i.scene) : i.url;
  if (!t) return f;
  const n = i.x ?? 50, s = i.y ?? 50;
  return bt(t, m`<div class="scene" aria-hidden="true" style=${ie({
    "--veil": String((i.shade ?? (i.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${ie({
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
    const r = e[o], c = a.mask ?? a.layer, d = c ? `url("${c}")` : void 0;
    return m`<div class="emitter" data-kind=${a.layer ? "layer" : a.mask ? "mask" : "halo"}
          style=${ie({
      left: `${a.x}%`,
      top: `${a.y}%`,
      width: `${a.extent}%`,
      height: `${a.extent}%`,
      transform: c ? `translate(-${a.anchor_x ?? 50}%,-${a.anchor_y ?? 50}%)` : void 0,
      color: r.color,
      opacity: String(r.power),
      maskImage: a.mask ? d : void 0,
      backgroundImage: a.layer ? d : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const To = le`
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
`, Eo = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, Oo = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function W(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function ue(i) {
  return W(i) && i?.mode !== "console";
}
function fs(i, e) {
  if (!I(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(Eo, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(Oo, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Ne = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, gs = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, bs = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, he = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, we = {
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
function qo(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, s, a, o] of [
    [e, gs, he, "Éclairages"],
    [t, bs, we, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!I(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(s)].some(
        (r) => n[r] !== void 0 && typeof n[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${o}.`);
      if (n.readings !== void 0) {
        if (!I(n.readings)) throw new Error(`Réglages d’affichage invalides : ${o}.`);
        for (const [r, c] of Object.entries(n.readings)) {
          if (!Object.hasOwn(a, r)) throw new Error(`Information inconnue : ${r}.`);
          fs(c, r);
        }
      }
    }
  if (I(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !Je("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !Je("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (I(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !Je("climate", t.entity) || t.modes !== void 0 && (!I(t.modes) || Object.entries(t.modes).some(
    ([n, s]) => !Object.hasOwn(Ne, n) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const yt = "noctis-room-card", Sn = `custom:${yt}`, Ci = "noctis-room-card-editor", ce = [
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
], ys = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, vs = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, $s = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, ws = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, vt = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, Io = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, Be = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: vt.garage
};
function Vi(i) {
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
}, No = ce.filter((i) => "coverClasses" in i);
function xs(i) {
  return No.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function Mi(i) {
  return i === "doors" || i === "windows";
}
const Cn = Object.keys(Ve);
function zi(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...Cn.slice(0, -2), "lighting", "climate"] : Cn;
  return [...t, ...n.filter((s) => !t.includes(s))];
}
function Ee(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function Ge(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const Ti = "auto", Ro = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function wt(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function _s(i) {
  if (!I(i) || i.type !== Sn)
    throw new Error(`Type de carte attendu : ${Sn}.`);
  if (fa(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const s of ["name", "area", "area_icon", "ambient_device"])
    if (i[s] != null && typeof i[s] != "string")
      throw new Error(`Le champ ${s} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(ys, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const s of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...ce.map(({ field: a }) => a)])
    if (i[s] !== void 0 && typeof i[s] != "boolean")
      throw new Error(`Le champ ${s} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!I(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const s of ce) {
      const a = i.metrics[s.key];
      if (a === void 0) continue;
      if (!I(a)) throw new Error(`Réglages invalides : ${s.label}.`);
      if (fs(a, s.label), a.opening_icon !== void 0 && (s.key !== "doors" && s.key !== "windows" || typeof a.opening_icon != "string" || !Object.hasOwn(vt, a.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${s.label}.`);
      if (a.opening_visibility !== void 0 && (!("coverClasses" in s) || typeof a.opening_visibility != "string" || !Object.hasOwn(Io, a.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${s.label}.`);
      if (a.active_only !== void 0 && (s.key !== "presence" || typeof a.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (a.show_trend !== void 0 && (s.key !== "temperature" || typeof a.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${s.label}.`);
      if (ks(s) && a.precision !== void 0 && (typeof a.precision != "number" || !Number.isInteger(a.precision) || a.precision < 0 || a.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const o = a.entities;
      if (o !== void 0 && (!Array.isArray(o) || s.domain === "sensor" && o.length > 1 || o.some((r) => typeof r != "string" || !Ro.test(r) || !wt(s, r))))
        throw new Error(`Sélection d’entités invalide : ${s.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!I(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const s = /* @__PURE__ */ new Set();
      for (const a of e.items) {
        if (!I(a) || !Vi(a.entity) || s.has(a.entity) || a.type !== void 0 && (typeof a.type != "string" || a.type !== "auto" && a.type !== "custom" && !Object.hasOwn(Be, a.type)) || a.visibility !== void 0 && a.visibility !== "always" && a.visibility !== "open" || a.legacy_group !== void 0 && a.legacy_group !== "doors" && a.legacy_group !== "windows" || [a.icon, a.open_icon].some((o) => o !== void 0 && typeof o != "string"))
          throw new Error("Ouverture invalide ou en double.");
        s.add(a.entity);
      }
    }
  }
  if (qo(i), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((s) => typeof s != "string" || !Object.hasOwn(Ve, s)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive") throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(vs, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn($s, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(ws, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (Mo(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const t = { ...i };
  t.history?.style === "wave" && (t.history = { ...t.history, style: "fine" });
  const n = t.background;
  return t.mode === "immersive" && !n?.cozy && !n?.scene && !n?.url && (t.background = { ...n, cozy: "salon" }), i.name == null && delete t.name, i.area == null && delete t.area, i.area_icon == null && delete t.area_icon, t;
}
function ks(i) {
  return i.key === "temperature";
}
function Do(i) {
  return ce.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return It(i, e) && W(t) && t?.opening_visibility !== "hidden";
  });
}
function Mn(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function It(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const zn = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) n.set(i[s], s);
  return n;
}, Ce = Xt(class extends Qt {
  constructor(i) {
    if (super(i), i.type !== Ae.CHILD) throw Error("repeat() can only be used in text expressions");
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
    const s = $o(i), { values: a, keys: o } = this.dt(e, t, n);
    if (!Array.isArray(s)) return this.ut = o, a;
    const r = this.ut ??= [], c = [];
    let d, l, u = 0, h = s.length - 1, p = 0, b = a.length - 1;
    for (; u <= h && p <= b; ) if (s[u] === null) u++;
    else if (s[h] === null) h--;
    else if (r[u] === o[p]) c[p] = Te(s[u], a[p]), u++, p++;
    else if (r[h] === o[b]) c[b] = Te(s[h], a[b]), h--, b--;
    else if (r[u] === o[b]) c[b] = Te(s[u], a[b]), rt(i, c[b + 1], s[u]), u++, b--;
    else if (r[h] === o[p]) c[p] = Te(s[h], a[p]), rt(i, s[u], s[h]), h--, p++;
    else if (d === void 0 && (d = zn(o, p, b), l = zn(r, u, h)), d.has(r[u])) if (d.has(r[h])) {
      const g = l.get(o[p]), $ = g !== void 0 ? s[g] : null;
      if ($ === null) {
        const x = rt(i, s[u]);
        Te(x, a[p]), c[p] = x;
      } else c[p] = Te($, a[p]), rt(i, s[u], $), s[g] = null;
      p++;
    } else ui(s[h]), h--;
    else ui(s[u]), u++;
    for (; p <= b; ) {
      const g = rt(i, c[b + 1]);
      Te(g, a[p]), c[p++] = g;
    }
    for (; u <= h; ) {
      const g = s[u++];
      g !== null && ui(g);
    }
    return this.ut = o, Bi(i, c), ne;
  }
});
function Po(i) {
  return i >= 225 && i < 410;
}
function Gi(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const As = 54;
function jo(i, e, t, n = 56, s = 8) {
  const a = (c) => Math.max(2, Math.round((c + s) / (n + s))) * (n + s) - s, o = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: a(o ? (i - Gi(i)) / e : i / e + (t === "overlay" ? 0 : As)), side: o };
}
function Tn(i, e, t, n) {
  const { width: s, height: a } = i, o = s >= 148 && a >= 100 && (e === "side" || e === "auto" && a > s * 1.35), r = n && (e === "overlay" || !o && a < 114), c = o ? Gi(s) : s, d = Math.max(0, Math.min(5, Math.floor((Math.min(c, a) - 44) / 2))), l = Math.max(0, c - 2 * d), u = 47, h = !o && !n, p = o ? Math.floor((a - 2 * d + 3) / u) : Math.max(1, Math.min(2, Math.floor((a * (n ? 0.4 : 1) - (h ? 0 : 2 * d) + 3) / u))), b = t.reduce((k, M) => k + (M.preferred ?? M.width) + 3, -3), g = !o && !n && p > 1 && Po(s) && t.length > 1 && b > l, $ = /* @__PURE__ */ new Map(), x = () => {
    const k = [[]];
    let M = l;
    for (const { key: T } of t) {
      const N = $.get(T);
      if (N === void 0) continue;
      const R = k.at(-1);
      (M < N || o && R.length || g && R[0] === "title") && (k.push([]), M = l), k.at(-1).push(T), M -= N + 3;
    }
    return k;
  }, _ = [...t].sort((k, M) => k.priority - M.priority);
  for (const { key: k, minimum: M } of _)
    k !== "more" && M > l || ($.set(k, Math.min(M, l)), x().length > p && $.delete(k));
  const y = x().length;
  for (const { key: k, width: M, alternatives: T } of _) {
    const N = $.get(k);
    if (N !== void 0) {
      for (const R of T ?? [M])
        if (!(R > l)) {
          if ($.set(k, R), x().length <= y) break;
          $.set(k, N);
        }
    }
  }
  const A = _.find((k) => k.fallback);
  !$.size && A && l > 0 && $.set(A.key, l);
  const v = $.size ? x() : [], w = v.length * u - 3, S = h ? Math.max(0, Math.min(d, Math.floor((a - w) / 2))) : d, C = v.length ? o ? c : Math.min(a, w + S * 2) : 0;
  return { rows: v, widths: $, side: o, overlay: r, padding: d, blockPadding: S, size: C };
}
const Lo = le`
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
function Fo({ width: i, height: e }, t, n, s, a) {
  const { padding: o, gap: r, titleHeight: c, areaHeight: d, metricHeight: l } = Y, u = i - 2 * o, h = e - 2 * o, p = Math.max(0, Math.floor((h + r) / (l + r))), b = n === "vertical" || n === "manual", g = (x) => {
    const _ = (u - (x - 1) * r) / x, y = t.flatMap(({ widths: T }, N) => {
      const R = T.findIndex((P) => P <= _);
      return R < 0 ? [] : [{ index: N, variant: R }];
    }).slice(0, x * p), A = Math.min(x, Math.max(1, y.length)), v = Math.ceil(y.length / A);
    let w = h - v * l - Math.max(0, v - 1) * r;
    const S = c + (y.length ? r : 0), C = s && u >= 28 && w >= S;
    C && (w -= S);
    const k = d + (C || y.length ? r : 0), M = a && u >= 28 && w >= k;
    return {
      columns: A,
      visible: y,
      showTitle: C,
      showArea: M,
      degradation: y.reduce((T, { variant: N }) => T + N, 0)
    };
  };
  let $ = g(1);
  for (let x = 2; x <= t.length; x++) {
    const _ = g(x), y = _.visible.length - $.visible.length, A = Number(_.showTitle) - Number($.showTitle), v = (_.columns - $.columns) * (b ? -1 : 1), w = $.degradation - _.degradation;
    (y || A || (n === "auto" ? w || v : v || w) || Number(_.showArea) - Number($.showArea)) > 0 && ($ = _);
  }
  return $;
}
function ye(i, e = !1, t = "", n = !1) {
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
function Gt(i, e, t, n = !1) {
  const s = t?.content ?? "text", a = t?.mode === "console" ? "full" : t?.mode ?? "auto", o = { icon: e.icon, statusIcon: e.statusIcon };
  if (!W(t)) return [];
  if (a === "symbol") return [{ kind: "icon", ...o }];
  if (a === "value")
    return pi(e, n);
  if (a === "icon" || s === "icon") {
    if (i.domain === "sensor") {
      const u = pi(e, n);
      return [...u.map((h) => ({ ...h, ...o })), ...u];
    }
    return [{ kind: "icon", ...o }];
  }
  const r = [], c = { kind: "full", label: i.label, value: e.value }, d = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  s === "both" && a !== "compact" && r.push({ ...c, ...o }), a === "full" && r.push(c), s === "both" && r.push({ ...d, ...o }), a === "auto" && r.push(c), r.push(d);
  const l = pi(e, n);
  return s === "both" && i.domain === "sensor" && r.push(...l.map((u) => ({ ...u, ...o }))), r.push(...l), s === "both" && i.domain !== "sensor" && r.push({ kind: "icon", ...o }), r;
}
function pi(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
const En = /* @__PURE__ */ new WeakMap();
function xt(i, e) {
  const t = i?.entities;
  if (!t || !e || !E(i.areas, e)) return [];
  let n = En.get(t);
  if (!n || n.devices !== i.devices) {
    const s = /* @__PURE__ */ new Map();
    for (const a of Object.keys(t).sort()) {
      const o = t[a];
      if (!o || o.hidden || o.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(a)) continue;
      const r = o.area_id || E(i.devices, o.device_id)?.area_id;
      if (!r) continue;
      const c = s.get(r);
      c ? c.push(a) : s.set(r, [a]);
    }
    n = { devices: i.devices, ids: s }, En.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function Ei(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of xt(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const s = E(i?.states, n), a = s?.attributes.device_class;
    typeof a == "string" && a ? t.set(n, a) : Q(s) === void 0 && t.set(n, void 0);
  }
  return t;
}
function Ho(i, e, t) {
  return wt(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((s) => s === t) : !1;
}
function Ss(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && wt(i, t));
}
function ei(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!Ho(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const s = n.unit_of_measurement;
    return !s || (i.key === "humidity" ? s === "%" : ["°C", "°F", "K"].includes(String(s)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((s) => s === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function Zt(i, e, t) {
  const n = xt(i, e).filter((a) => a.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const s = E(i?.states, n[0]);
  return s && ei(t, n[0], s) ? n : [];
}
function Oi(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && wt(i, t) ? t : void 0;
}
function mi(i, e, t) {
  const n = new Set(xt(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([s, a]) => {
    if (!a || !(typeof e != "string" ? wt(e, s) : e === "opening" ? Vi(s) : e === "zone" ? /^(light|binary_sensor)\./.test(s) : s.startsWith(`${e}.`))) return [];
    const o = a.attributes.friendly_name;
    return [{
      id: s,
      label: typeof o == "string" && o !== s ? `${o} (${s})` : s,
      local: n.has(s),
      matching: e === "opening" ? Cs(i, s, a) : ei(e, s, a)
    }];
  }).sort((s, a) => Number(a.local) - Number(s.local) || s.label.localeCompare(a.label));
}
const On = /* @__PURE__ */ new WeakMap();
function Cs(i, e, t) {
  const n = i?.connection ?? i?.entities, s = n && (On.get(n) ?? /* @__PURE__ */ new Set());
  return t && ei("opening", e, t) ? (s && n && (s.add(e), On.set(n, s)), !0) : typeof t?.attributes.device_class == "string" || Q(t) !== void 0 ? (s?.delete(e), !1) : s?.has(e) ?? !1;
}
function Ms(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (xs(e).length) return [];
  const t = zs(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function zs(i, e) {
  return xt(i, e).filter((t) => Vi(t) && Cs(i, t, E(i?.states, t)));
}
function Ts(i, e, t, n) {
  const s = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${s} ${n}` : s;
}
function Uo(i, e, t) {
  const n = Q(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? Ts(i, Number(n), t, s) : i?.formatEntityState?.(e) || (typeof s == "string" && s ? `${n} ${s}` : n);
}
function Es(i, e) {
  const t = Q(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function Wo(i, e) {
  const t = E(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, s = n ? Es(e.entity, t) : void 0, a = n ? s === !0 ? "open" : s === !1 ? "closed" : "unknown" : "unavailable", o = t?.attributes.device_class, r = o === "window" ? Be.window : o === "garage" || o === "garage_door" ? Be.garage : Be.door, c = e.type && e.type !== "auto" && e.type !== "custom" ? Be[e.type] : r, d = a === "unknown" ? "mdi:help-circle-outline" : a === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? c[a] : a === "open" && e.open_icon?.trim() || e.icon?.trim() || r[a], l = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, u = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[a];
  return { status: a, icon: d, label: l, description: u };
}
function Os(i, e, t, n, s, a) {
  const o = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = i?.connected !== !1, c = t?.entities ?? Array.from(s).filter(([y, A]) => {
    if (A === void 0) return !1;
    const v = E(i?.states, y);
    return v && ei(e, y, v);
  }).map(([y]) => y), d = Oi(e, n), l = t?.entities ?? (d ? [d] : c.length === 1 ? c : []), u = l.map((y) => E(i?.states, y)), h = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [y, A] of u.entries()) {
      const v = Uo(i, A, ks(e) ? t?.precision ?? 1 : void 0);
      if (v !== void 0)
        return a?.push(l[y]), r ? { value: v, compactValue: v, icon: h || e.icon, unavailable: !1 } : o;
    }
    return l.length && a?.push(l[0]), o;
  }
  const p = l.map((y, A) => Es(y, u[A]));
  a?.push(...l);
  const b = p.includes(!0), g = "coverClasses" in e, $ = t?.opening_icon ? vt[t.opening_icon] : void 0, x = !t?.entities && !d && Ss(e, s);
  if (!r || !b && (x || !p.length || p.includes(void 0))) {
    const y = g && !x && r && u.length > 0 && u.every((w) => w && w.state !== "unavailable"), A = g ? {
      ...o,
      opening: y ? "unknown" : "unavailable",
      ...y ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : o, v = $?.closed ?? h;
    return v ? { ...A, icon: v, statusIcon: A.icon } : A;
  }
  const _ = b ? $?.open ?? e.icon : $?.closed ?? e.inactiveIcon;
  return {
    value: b ? e.active : e.inactive,
    compactValue: b ? e.compactActive : e.compactInactive,
    icon: $ ? _ : h || _,
    statusIcon: !$ && h ? _ : void 0,
    unavailable: !1,
    active: b,
    opening: g ? b ? "open" : "closed" : void 0
  };
}
const G = Xt(class extends Qt {
  constructor(i) {
    if (super(i), i.type !== Ae.PROPERTY && i.type !== Ae.ATTRIBUTE && i.type !== Ae.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!yo(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === ne || e === f) return e;
    const t = i.element, n = i.name;
    if (i.type === Ae.PROPERTY) {
      if (e === t[n]) return ne;
    } else if (i.type === Ae.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return ne;
    } else if (i.type === Ae.ATTRIBUTE && t.getAttribute(n) === e + "") return ne;
    return Bi(i), e;
  }
});
function qe(i, e, t, n, s = n, a) {
  if (!W(t)) return;
  const o = t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, c = {
    value: n,
    compactValue: s,
    icon: o || a || e.icon,
    statusIcon: o ? a : void 0,
    unavailable: n === "Indisponible"
  };
  c.unavailable && (c.icon = "mdi:help-circle-outline");
  const d = { ...t, content: t?.content ?? (o || e === we.mode ? "both" : "text") }, [l] = Gt(r, c, d), [u] = !t?.mode || t.mode === "auto" ? Gt(r, c, { ...d, mode: "compact" }) : [l], h = e === we.mode ? "mode" : e === we.target_temperature ? "setpoint" : e === we.current_temperature ? "equipment-temperature" : e === he.power ? "power" : e === he.brightness ? "brightness" : e === he.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: h,
    inline: ue(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${n}`,
    normal: l,
    narrow: u,
    powerIcon: e === he.power && !o && !t?.content && (!t?.mode || t.mode === "auto") ? a : void 0
  });
}
const Bo = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Zi = ["hs", "xy", "rgb", "rgbw", "rgbww"], zt = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, Vo = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function qs(i) {
  return E(Vo, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function X(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function Is(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function Ns(i, e, t, n, s, a) {
  const o = X(n), r = X(s);
  if (o === void 0 || r === void 0 || r < o) return;
  const c = X(t);
  return { type: "number", key: i, label: e, value: c !== void 0 && c >= o && c <= r ? c : void 0, min: o, max: r, step: a };
}
function qi(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function qn(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function Go(i, e) {
  const t = String(i.attributes.color_mode), n = qi(e), s = qi(i.attributes.rgb_color);
  if (i.state !== "on" || !Zi.includes(t) || !n || !s) return !1;
  const a = t === "hs" || t === "xy", o = (d) => a ? Math.max(...d) / 255 : 1, r = o(s), c = o(n);
  return r > 0 && c > 0 && s.every(
    (d, l) => Math.abs(d / r - n[l] / c) <= 2
  );
}
function Zo(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(Ne, i) ? Ne[i] : i;
}
function Ji(i, e, t) {
  const n = t.global_entity, s = Zt(i, e, "light").filter((o) => o !== n), a = [...new Set(t.entities ?? (s.length === 1 ? s : []))].filter((o) => o !== n && Je("light", o)).map((o) => ({ id: o, global: !1 }));
  return Je("light", n) && a.unshift({ id: n, global: !0 }), a;
}
function Rs(i) {
  const e = Is(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => Bo.includes(t)),
      show_color: e.some((t) => Zi.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function Ds(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? Is(i.attributes.hvac_modes) : void 0, t = X(i?.attributes.supported_features), n = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: n(zt.targetTemperature),
    range: n(zt.targetRange),
    on: n(zt.turnOn),
    off: n(zt.turnOff)
  };
}
function Jo(i, e, t) {
  const n = e.attributes, s = Rs(e), a = e.state === "on", o = a ? "Allumé" : "Éteint", r = i.readings?.power;
  if (W(r) && (t.power = a ? "on" : "off"), t.compactIcon = r?.icon && ue(r) ? r.icon : a ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", a && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), qe(
    t,
    he.power,
    r,
    o,
    o,
    a ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const c = W(r) ? [a ? "off" : "on"] : ["on", "off"];
    for (const d of c)
      t.commands.push({
        key: d,
        label: d === "on" ? "Allumer" : "Éteindre",
        service: `turn_${d}`,
        confirmed: (l) => l.state === d
      });
  }
  if (s?.show_brightness) {
    const c = X(n.brightness), d = c === void 0 ? void 0 : Math.max(1, Math.round(c * 100 / 255));
    e.state === "on" && d !== void 0 && (ue(i.readings?.brightness) && (t.compactValue = `${d}%`), qe(t, he.brightness, i.readings?.brightness, `${d} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: W(i.readings?.brightness) ? d : void 0
      }],
      confirmed: (l, u) => l.state === "on" && typeof u.brightness_pct == "number" && Math.abs((X(l.attributes.brightness) ?? -255) - u.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const c = Zi.includes(String(n.color_mode)) ? qi(n.rgb_color) : void 0;
    e.state === "on" && c && qe(t, he.color, i.readings?.color, qn(c)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: c && W(i.readings?.color) ? qn(c) : void 0
      }],
      confirmed: (d, l) => Go(d, l.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const c = n.color_mode === "color_temp" ? X(n.color_temp_kelvin) : void 0, d = Ns(
      "color_temp_kelvin",
      "Température de couleur (K)",
      W(i.readings?.color_temperature) ? c : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && c !== void 0 && qe(t, he.color_temperature, i.readings?.color_temperature, `${c} K`), i.show_color_temperature !== !1 && d && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [d],
      confirmed: (l, u) => l.state === "on" && l.attributes.color_mode === "color_temp" && l.attributes.color_temp_kelvin === u.color_temp_kelvin
    });
  }
}
function Ko(i, e, t, n, s) {
  const a = n.attributes, o = Ze(e), r = Ds(n), c = r.modes ?? [], d = r.range && (!r.single || n.state === "heat_cool" || X(a.temperature) === void 0 && X(a.target_temp_low) !== void 0 && X(a.target_temp_high) !== void 0), l = r.single && n.state !== "heat_cool" && !d, u = typeof a.temperature_unit == "string" ? a.temperature_unit : i?.config?.unit_system?.temperature, h = (g) => {
    const $ = X(a[g]);
    return $ === void 0 ? "Indisponible" : Ts(i, $, t, u);
  }, p = e.show_mode !== !1 && W(e.readings?.mode), b = e.show_target_temperature !== !1 && W(e.readings?.target_temperature);
  if (p || e.display || o.explicit) {
    const g = Zo(n.state), [$, x] = qs(n.state), _ = n.state !== "off" ? $ : c.includes("heat_cool") || c.includes("cool") && c.includes("heat") ? "mdi:sun-snowflake" : c.includes("cool") ? "mdi:snowflake" : c.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    s.bandMode = { key: n.state, label: g, color: x }, s.compactIcon = e.readings?.mode?.icon || _, p && (s.mode = s.bandMode, qe(s, we.mode, e.readings?.mode, g, g, _));
  }
  if (e.show_current_temperature !== !1 && qe(s, we.current_temperature, e.readings?.current_temperature, h("current_temperature")), (b || o.band_targets) && (d || l)) {
    const g = o.explicit || e.display ? o.band_targets : ue(e.readings?.target_temperature);
    g && n.state !== "off" && !d && X(a.temperature) !== void 0 && (s.compactValue = h("temperature").replace(/\s/g, "")), g && n.state !== "off" && d && X(a.target_temp_low) !== void 0 && X(a.target_temp_high) !== void 0 && (s.compactRange = [h("target_temp_low").replace(/\s/g, ""), h("target_temp_high").replace(/\s/g, "")]), b && qe(s, we.target_temperature, e.readings?.target_temperature, d ? `${h("target_temp_low")} – ${h("target_temp_high")}` : h("temperature"));
  }
  if (e.show_turn_on !== !1 && (!p || n.state === "off") && r.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (g) => g.state !== "off"
  }), e.show_turn_off !== !1 && (r.off || c.includes("off"))) {
    const g = r.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: g ? "turn_off" : "set_hvac_mode",
      data: g ? void 0 : { hvac_mode: "off" },
      pressed: p ? n.state === "off" : void 0,
      confirmed: ($) => $.state === "off"
    });
  }
  for (const [g, $] of Object.entries(Ne))
    !c.includes(g) || e.modes?.[g] === !1 || s.commands.push({
      key: `mode_${g}`,
      label: $,
      service: "set_hvac_mode",
      data: { hvac_mode: g },
      pressed: p ? n.state === g : void 0,
      confirmed: (x) => x.state === g
    });
  if (e.show_setpoint !== !1 && (d || l)) {
    const g = X(a.target_temp_step), x = (d ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: _, label: y }) => Ns(
      _,
      u ? `${y} (${u})` : y,
      b ? a[_] : void 0,
      a.min_temp,
      a.max_temp,
      g !== void 0 && g > 0 ? g : "any"
    ));
    x.every((_) => _ !== void 0) && s.commands.push({
      key: d ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: x.map((_) => ({ ..._, unit: u })),
      mode: n.state,
      confirmed: (_, y) => _.state === n.state && x.every(({ key: A }) => Math.abs((X(_.attributes[A]) ?? 1 / 0) - Number(y[A])) < 1e-6)
    });
  }
}
function Ii(i, e, t = !1) {
  const n = [], s = (d, l, u = !1) => {
    const h = E(i?.states, l), p = i?.connected !== !1 && Q(h) !== void 0 && (d !== "light" || h?.state === "on" || h?.state === "off"), b = h?.attributes.friendly_name, g = typeof b == "string" && b.trim() ? b : l, $ = {
      id: l,
      domain: d,
      label: u ? `Éclairage global : ${g}` : g,
      available: p,
      readings: [],
      commands: []
    };
    p && h && (d === "light" && a && Jo(a, h, $), d === "climate" && o && Ko(i, o, e.metrics?.temperature?.precision ?? 1, h, $), (d === "light" ? a : o)?.enabled === !1 && ($.commands = [])), (!p || $.readings.length || $.commands.length || t && (u || d === "climate")) && n.push($);
  }, { lighting: a, climate: o } = e;
  if (a && (a.enabled !== !1 || a.information) && Object.keys(he).some((d) => a[`show_${d}`] !== !1 || W(a.readings?.[d])))
    for (const { id: d, global: l } of Ji(i, e.area, a)) s("light", d, l);
  const r = o?.auto_entity ? Zt(i, e.area, "climate") : [], c = o?.entity ?? (r.length === 1 ? r[0] : void 0);
  if (o && (o.enabled !== !1 || o.information) && Je("climate", c)) {
    const d = [
      o.show_mode !== !1 && W(o.readings?.mode),
      o.show_current_temperature !== !1 && W(o.readings?.current_temperature),
      o.show_target_temperature !== !1 && W(o.readings?.target_temperature),
      o.show_setpoint,
      o.show_turn_on,
      o.show_turn_off
    ];
    (Ze(o).explicit || d.some((l) => l !== !1) || Object.keys(Ne).some((l) => o.modes?.[l] !== !1)) && s("climate", c);
  }
  return n;
}
function Ps(i, e, t) {
  const n = { ...i.data };
  for (const s of i.fields ?? []) {
    const a = e.get(s.key);
    if (!a?.trim()) return;
    if (s.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(a) || a === "#000000") return;
      n[s.key] = [1, 3, 5].map((o) => Number.parseInt(a.slice(o, o + 2), 16));
    } else {
      const o = Number(a), r = s.step === "any" ? 0 : (o - s.min) / s.step, c = s.key === t && o === s.value;
      if (!Number.isFinite(o) || o < s.min || o > s.max || !c && Math.abs(r - Math.round(r)) > 1e-6) return;
      n[s.key] = o;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function In(i, e) {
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
        const o = (a - s.min) / s.step, r = Math.round(o), c = Math.abs(o - r) <= 1e-6 ? r + e.direction : e.direction === 1 ? Math.ceil(o) : Math.floor(o);
        a = s.min + c * s.step;
      }
      a = Number(a.toFixed(8));
    } else n = s.key;
    t.set(s.key, String(a));
  }
  if (t.has(e.field)) return Ps(i, t, n);
}
const Yo = 12e3, Xo = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function fi(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && E(
    E(i.services, e),
    t
  ));
}
class Qo {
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
      const s = E(e.states, t);
      !s || Q(s) === void 0 || (n.command.mode !== void 0 && s.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(s, n.data) && this.finish(t, n, "État confirmé."));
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
    const c = a(), d = Ii(c, s).find(($) => $.id === t), l = d?.commands.find(($) => $.key === n);
    if (!d || !l || l.pressed || !c?.callService || !fi(c, d.domain, l.service)) return;
    const u = e.currentTarget.closest(".command");
    if (l.mode !== void 0 && !r && u?.getAttribute("data-mode") !== l.mode) return;
    const h = u?.querySelectorAll("input") ?? [], p = r ? In(l, r) : Ps(l, new Map(Array.from(h, ({ name: $, value: x }) => [$, x])));
    if (!p) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const b = E(c.states, t);
    if (b && l.confirmed(b, p)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const g = {
      command: l,
      data: p,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, g, "État non confirmé dans le délai prévu."), Yo)
    };
    this.pending.set(t, g), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(d.domain, l.service, p, { entity_id: t }, !1), this.pending.get(t) !== g) return;
      g.acknowledged = !0, g.uncertain ? this.finish(t, g, g.uncertain) : this.updateStates(a());
    } catch ($) {
      const x = I($) && ["unauthorized", "forbidden", "permission_denied"].includes(String($.code));
      this.finish(t, g, x ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
    const { id: o, label: r } = e, c = this.pending.has(o), d = (h) => s(h, o, t.key), l = `${t.label} — ${r}`;
    if (!t.fields) {
      const h = e.domain === "climate" && t.key !== "on" ? qs(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return m`
      <button class="command action" type="button" aria-label=${l} title=${l}
        style=${h ? `--mode-accent:${h[1]}` : f}
        aria-pressed=${t.pressed === void 0 ? f : String(t.pressed)}
        aria-disabled=${c || t.pressed ? "true" : f}
        ?disabled=${n} @click=${d}>
        <ha-icon aria-hidden="true" .icon=${h?.[0] ?? `mdi:${Xo[t.key] ?? "tune"}`}></ha-icon>
        ${a ? t.label : f}
      </button>`;
    }
    const u = t.fields[0];
    if (u.type === "color") return m`<div class="command swatches">
      ${a ? m`<strong>Couleur</strong>` : f}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${u.key} .value=${G(u.value ?? "#000000")}
          ?disabled=${n || c} @change=${d}>
      </label>
      ${a ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([h, p]) => m`<button type="button" aria-label=${p} title=${p}
          style=${`background:${h}`} ?disabled=${n || c} @click=${(b) => {
      const g = b.currentTarget.closest(".command").querySelector("input");
      g.value = h, d(b);
    }}></button>`) : f}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const h = `${o}:${t.key}:${a}`, p = this.gestures.has(h), b = () => {
        const x = this.gestures.get(h);
        this.gestures.delete(h), x === !1 && this.host.requestUpdate(), x === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, g = t.key === "brightness" ? " %" : " K", $ = u.value === void 0 ? "À régler" : `${u.value}${g}`;
      return m`<label class="command slider">
        ${a ? m`<strong>${u.label}</strong><span class="slider-value"
          .textContent=${p ? ne : G($)}></span>` : f}
        <input type="range" aria-label=${u.label} name=${u.key}
          min=${u.value === void 0 ? u.min - 1 : u.min} max=${u.max} step=${u.step}
          .value=${p ? ne : G(String(u.value ?? u.min - 1))}
          aria-valuetext=${p ? ne : u.value === void 0 ? G("À régler") : f}
          @pointerdown=${(x) => {
        x.isTrusted && x.isPrimary && x.button === 0 && this.gestures.set(h, !1);
      }}
          @pointerup=${b} @lostpointercapture=${b}
          @pointercancel=${() => {
        b(), this.host.requestUpdate();
      }}
          @blur=${b}
          @input=${(x) => {
        this.gestures.has(h) && this.gestures.set(h, !0);
        const _ = x.currentTarget;
        _.valueAsNumber < u.min && (_.valueAsNumber = u.min), _.removeAttribute("aria-valuetext");
        const y = _.closest("label")?.querySelector(".slider-value");
        y && (y.textContent = `${_.value}${g}`);
      }}
          @keydown=${(x) => {
        x.repeat && x.preventDefault();
      }}
          ?disabled=${n || c} @change=${(x) => {
        b(), d(x);
      }}>
      </label>`;
    }
    return t.fields.every((h) => h.type === "number" && h.value !== void 0) ? m`<div class="setpoints">${Ce(t.fields, (h) => `${t.mode}:${h.key}`, (h) => {
      if (h.type !== "number" || h.value === void 0) return f;
      const p = h.value, b = h.key === "target_temp_low" ? "heat" : h.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", g = ($) => {
        const x = { field: h.key, mode: t.mode, displayed: p, direction: $ }, _ = `${$ > 0 ? "Augmenter" : "Diminuer"} la ${h.label.toLowerCase()} — ${r}`, y = c || !In(t, x);
        return m`<button type="button" aria-label=${_} title=${_} aria-disabled=${String(n || y)}
            @click=${(A) => {
          !n && !y && s(A, o, t.key, x);
        }}>
            ${$ > 0 ? "+" : "−"}</button>`;
      };
      return m`<div class="setpoint" data-tone=${b}>
          ${a ? m`<strong>${h.label}</strong>` : f}
          <div class="stepper">${g(-1)}<b title=${h.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(p)}${a && h.unit ? ` ${h.unit}` : "°"}
          </b>${g(1)}</div>
        </div>`;
    })}</div>` : m`<div class="command target" data-mode=${t.mode ?? f}>
      ${t.fields.map((h) => h.type === "number" ? m`
        <label>${a ? h.label : f}
          <input type="number" aria-label=${h.label} name=${h.key} .value=${String(h.value ?? "")}
            min=${h.min} max=${h.max} step=${h.step} ?disabled=${n || c}
            @keydown=${(p) => {
      p.key === "Enter" && d(p);
    }}>
        </label>` : f)}
      <button type="button" title=${l} aria-label=${l}
        ?disabled=${n || c} @click=${d}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, s, a, o, r, c, d, l = !0) {
    const u = Math.max(1, Math.floor((s + 4) / 328)), h = Math.max(1, Math.floor((a + 1) / 42)), p = u * h, b = e.slice(0, p);
    p > 1 && e.length > p && e.at(-1)?.domain === "climate" && (b[p - 1] = e[e.length - 1]);
    const g = (s + 4) / Math.max(1, Math.min(u, b.length)) - 4, $ = e.find(({ id: v }) => v === this.selected) ?? e[0], x = this.selected === "room" ? void 0 : $, _ = (v, w) => {
      const { id: S, label: C, commands: k } = v, M = t ? "" : this.messages.get(S), T = C.startsWith("Éclairage global : ") ? "Éclairage" : C === o ? v.domain === "light" ? "Lumière" : "Climat" : C;
      let N = g - 130;
      const R = w ? k : [...k].sort((P, B) => +(B.key === "temperature") - +(P.key === "temperature")).filter(({ key: P }) => {
        if (P === "range" || P === "color_temperature") return !1;
        const B = P === "brightness" ? 90 : P === "temperature" ? 128 : 36;
        return N < B ? !1 : (N -= B, !0);
      });
      return m`<section class="equipment-item" aria-label=${C}
        style=${v.mode ? `--hvac:${v.mode.color}` : f}>
        ${w ? f : m`<div class="caption">
          ${l ? m`<strong title=${C}>${T}</strong>` : m`<button class="caption-link" type="button" aria-label=${`Détails — ${C}`} ?disabled=${t}
              @click=${(P) => this.details(S, P.currentTarget)}>${T}</button>`}
          ${v.available ? v.readings.filter((P) => P.inline).slice(0, 1).map(({ narrow: P, description: B, powerIcon: ee }) => m`
               <span ?data-power=${!!ee} ?data-hvac-reading=${!!v.mode}
                 title=${B} aria-label=${B}>${ee ? m`
                <ha-icon aria-hidden="true" .icon=${ee} ?data-lit=${ee === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${B}</span>` : ye(P)}</span>`) : "Indisponible"}
        </div>`}
        ${w ? this.sheet(v, R, n, t, r, d) : Ce(R, ({ key: P, mode: B }) => `${P}:${B}`, (P) => this.command(
        v,
        P,
        t || !fi(n, v.domain, P.service),
        r,
        !1
      ))}
        <span role="status" class=${w ? "" : "sr-only"}>${M ?? ""}</span>
        ${w || !l || !v.available && e.length <= p ? f : y(v)}
      </section>`;
    }, y = (v) => m`
      <button type="button" class=${l ? "more" : "caption-link"} aria-label=${`Détails — ${v.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(v.id) ?? "Détails"}
         @click=${(w) => this.details(v.id, w.currentTarget)}>${l ? e.length > p && v === b.at(-1) && g >= 134 ? m`<b>+${e.length - p}</b>` : m`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails"}</button>`, A = g < 134 || a < 38;
    return m`
      ${c ? f : m`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${A ? 1 : Math.min(u, b.length)}`}>
        ${A ? y($) : Ce(b, ({ id: v }) => v, (v) => _(v, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${n?.themes?.darkMode === !1} @close=${(v) => {
      if (v.currentTarget.open) return;
      this.selected = void 0;
      const w = this.trigger;
      this.trigger = void 0;
      const S = this.host.shadowRoot, C = this.host.ownerDocument.activeElement;
      if (w && S && (!w.isConnected || !S.activeElement && (C === this.host || C === this.host.ownerDocument.body))) {
        const k = w.dataset.bandFocus, M = k?.endsWith(":brightness") ? k.slice(0, -11) : k;
        (w.isConnected && !w.matches(":disabled") ? w : (M ? S.querySelector(`[data-band-focus="${CSS.escape(M)}"]:enabled`) : null) ?? S.querySelector(".band :is(.more,.shortcut,.console-access):enabled, .equipment :is(.more,.caption-link):enabled"))?.focus({ preventScroll: !0 });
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
              ${c ? m`<option value="room">Informations de la pièce</option>` : f}
              ${e.map(({ id: v, label: w }) => m`<option value=${v} ?selected=${x?.id === v}>${w}</option>`)}
            </select>` : x ? m`<p class="sheet-device">${x.label}</p>` : f}
          ${x ? Ce([x], ({ id: v }) => v, (v) => _(v, !0)) : f}
          ${c && x ? m`<details class="sheet-details"><summary>Informations de la pièce</summary>${c}</details>` : c}
        ` : f}
      </dialog>
    `;
  }
  sheet(e, t, n, s, a, o) {
    const r = e.domain === "climate", c = (b) => Ce(b, (g) => `${g.key}:${g.mode}`, (g) => this.command(e, g, s || !fi(n, e.domain, g.service), a, !0)), d = ({ description: b, normal: g, kind: $, automatic: x }) => m`
      <div class="equipment-reading" title=${$ === "equipment-temperature" ? `Température interne (PAC) : ${g.value ?? ""}` : b}>
        ${$ === "equipment-temperature" && x ? m`<span>Température interne (PAC) <b>${g.value}</b></span>` : m`<span>${ye(g, !1, " :")}</span>`}
      </div>`, l = e.readings.find(({ kind: b }) => b === "mode"), u = e.readings.find(({ kind: b }) => b === "power"), h = e.readings.filter(({ kind: b, automatic: g, normal: $ }) => r ? b === "equipment-temperature" || b === "setpoint" && (!t.some((x) => x.key === "temperature" || x.key === "range") || !g && ($.icon || $.label)) : b !== "power" && b !== "brightness" && !(g && b === "color-temperature" && t.some((x) => x.key === "color_temperature"))), p = e.readings.find(({ kind: b, automatic: g }) => b === "brightness" && (!g || !t.some(($) => $.key === "brightness")));
    return m`
      ${r && (o?.temperature || o?.humidity) ? m`<div class="sheet-ambient">
        ${o.temperature ? m`<span>Température ambiante</span><strong>${o.temperature}</strong>` : f}
        ${o.humidity ? m`<small>Humidité · ${o.humidity}</small>` : f}
      </div>` : f}
      ${e.available ? f : m`<p>Indisponible</p>`}
      ${l && e.mode ? l.automatic ? m`<p class="sheet-state"><span>Mode sélectionné</span> <b>${e.mode.label}</b></p>` : d(l) : f}
      ${u && e.power ? u.automatic ? m`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : f} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : d(u) : f}
      ${p ? d(p) : f}
      ${t.some((b) => !b.fields) ? m`<div class=${r ? "mode-grid" : "light-actions"}>
        ${c(t.filter((b) => !b.fields))}
      </div>` : f}
      ${c(t.filter((b) => b.fields))}
      ${h.length ? m`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${h.map(d)}</details>` : f}
      ${e.available && !e.readings.length && !t.length ? m`<p>Aucune lecture ni commande affichée.</p>` : f}
    `;
  }
}
const er = le`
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
`, js = "#ffd8a4";
function tr({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: s } = i;
  if (e === "color_temp" || e === void 0) {
    const a = typeof t == "number" && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (a && Number.isFinite(a)) {
      const o = Math.max(0, Math.min(1, (a - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * o)}, ${Math.round(169 + 61 * o)}, ${Math.round(96 + 159 * o)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && s.some((a) => a > 0) ? `rgb(${s.join(", ")})` : js;
}
function ir(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  function o(u) {
    const h = E(n, u)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((p) => typeof p == "string" && p.startsWith("light.") && p !== u) : [];
  }
  function r(u, h) {
    if (!(u === h || a.has(u))) {
      a.add(u);
      for (const p of o(u)) r(p, h);
    }
  }
  function c(u) {
    if (s.has(u)) return;
    s.add(u);
    const h = E(n, u);
    if (!h) return;
    const p = o(u), b = p.filter((g) => ["on", "off"].includes(E(n, g)?.state ?? ""));
    if (b.length && (b.length === p.length || h.state !== "on")) b.forEach(c);
    else if (h.state === "on") {
      t.set(u, h);
      for (const g of p) r(g, u);
    }
  }
  e.forEach(c);
  let d = 0;
  const l = /* @__PURE__ */ new Set();
  for (const [u, h] of t) {
    if (a.has(u)) continue;
    const { brightness: p, color_mode: b, supported_color_modes: g } = h.attributes, x = !(b === "onoff" || Array.isArray(g) && g.length === 1 && g[0] === "onoff") && typeof p == "number" && Number.isFinite(p) ? Math.max(0, Math.min(255, p)) / 255 : 0.75;
    d = Math.max(d, x), x > 0 && l.add(tr(h));
  }
  return { power: d, color: l.size === 1 ? [...l][0] : js };
}
const nr = le`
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
`, Nn = 184, sr = { up: -45, down: 45, steady: 0 };
function Rn(i) {
  return m`<span class="trend" data-trend=${i} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${sr[i]} 12 12)`}/>
    </svg>
  </span>`;
}
class ar extends $e {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new Qo(this);
  temperatureTrend = new jt(() => this.requestUpdate());
  humidityHistory = new jt(() => this.requestUpdate());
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
    return document.createElement(Ci);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Ti, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = _s(e), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = Ii(void 0, this.config).filter((a) => a.domain === "climate" || a.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const n = Ee(this.config) === "immersive";
    this.compact = n || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || Ze(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((a) => a.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !n), this.toggleAttribute("noctis-immersive", n), n || this.style.removeProperty("--noctis-intrinsic-height");
    const s = this.config.background;
    this.image = n ? s?.cozy ? { ...s, zones: wo(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const v = ko(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(v) && (this.lights = v, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? Ii(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const s = E(t?.areas, e.area), a = Tt(t?.areas, e.area), o = e.name?.trim(), r = e.show_name === !1 ? void 0 : o || a || "Pièce", c = Ei(t, e.area), d = Ge(e), l = Ee(e) === "standard" && e.illumination && e.illumination !== "none", u = e.color_icon ?? e.lighting?.show_indicator ?? !0, h = e.lighting || d === "light" || l || u ? Ji(t, e.area, e.lighting ?? {}) : [], p = e.lighting?.global_entity && e.lighting.entities === void 0 ? h.filter((v) => v.global) : h, b = h[0]?.id, g = E(t?.states, b), $ = g?.attributes.icon, x = d === "area" ? s?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : d === "custom" ? e.area_icon?.trim() : d === "light" ? typeof $ == "string" && $.trim() ? $ : E(t?.entities, b)?.icon || void 0 : void 0, _ = ir(t, p.map(({ id: v }) => v)), y = {
      presentation: e.presentation ?? Ti,
      title: r,
      area: e.show_area !== !1 && a !== r ? a : void 0,
      icon: x,
      iconEntity: d === "light" && !x ? g : void 0,
      hasLightIconSlot: d === "light" && !!b,
      iconOn: u && _.power > 0,
      iconColor: u && _.power > 0 ? _.color : void 0,
      illumination: l ? _ : void 0,
      metrics: Do(e).flatMap((v) => {
        const w = e.metrics?.[v.key], S = [], C = Os(t, v, w, s, c, S);
        if (w?.active_only && !C.active) return [];
        if (w?.opening_visibility === "open" && C.opening !== "open") return [];
        const k = this.compact && !w?.content && (!w?.mode || w.mode === "auto"), M = k ? {
          ...w,
          content: "icon",
          mode: v.key === "temperature" ? "value" : "auto"
        } : w;
        k && v.key === "humidity" && !w?.icon && !C.unavailable && (C.icon = "mdi:water-outline");
        const T = C.value, N = E(t?.states, S[0]), R = e.history?.color_values && v.domain === "sensor" && N && !C.unavailable ? pa(
          e.history,
          v.key,
          N.state,
          N.attributes.unit_of_measurement,
          !this.image && t?.themes?.darkMode === !1
        ) : void 0, P = `${v.label} : ${T}`;
        if (this.compact && v.domain === "sensor" && !C.unavailable) {
          C.value = C.compactValue = C.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const de = v.key === "humidity" && E(t?.states, S[0]);
          de && de.attributes.unit_of_measurement === "%" && (C.value = C.compactValue = `${Math.round(Number(de.state))}%`);
        }
        const B = v.key === "humidity", ee = v.key === "temperature" ? w?.precision ?? 1 : 0, se = `−88${ee ? `,${"8".repeat(ee)}` : ""}`;
        let ae = N?.attributes.unit_of_measurement;
        v.key === "temperature" && S[0] && (typeof ae == "string" ? this.lastTemperatureUnit = { id: S[0], unit: ae } : C.unavailable && this.lastTemperatureUnit?.id === S[0] ? ae = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const pe = B ? "100%" : `${se}${ae === "K" ? " K" : ae === "°F" ? "°F" : "°"}`, tt = this.compact ? Gt(v, {
          ...C,
          icon: v.icon,
          statusIcon: void 0,
          value: v.domain === "sensor" ? pe : "Indisponible",
          compactValue: v.domain === "sensor" ? pe : "Indisp."
        }, M, !0) : void 0;
        return [{
          ids: S,
          field: v.field,
          description: P,
          value: C.unavailable ? void 0 : T,
          comfort: R,
          opening: C.opening,
          console: w?.mode === "console",
          history: v.domain === "sensor" ? "history" : void 0,
          variants: Gt(v, C, M, this.compact),
          sizing: tt
        }];
      })
    };
    if (this.compact) {
      const v = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      y.metrics.sort((w, S) => v.findIndex((C) => C === w.field) - v.findIndex((C) => C === S.field));
    }
    for (const v of Ms(t, e)) {
      const { status: w, icon: S, label: C, description: k } = Wo(t, v);
      v.visibility === "open" && w === "closed" || y.metrics.push({
        field: `opening:${v.entity}`,
        ids: [v.entity],
        description: `${C} : ${k}`,
        opening: w,
        legacyGroup: v.legacy_group,
        variants: [{ kind: "icon", icon: S }]
      });
    }
    if (!this.compact && y.metrics.some((v) => v.legacyGroup)) {
      const v = (w) => {
        const S = ce.findIndex((C) => C.field === w.field || C.key === w.legacyGroup);
        return S === -1 ? ce.length : S;
      };
      y.metrics.sort((w, S) => v(w) - v(S));
    }
    const A = JSON.stringify(y);
    A !== this.signature && (this.signature = A, this.compact || (this.measuredLayout = void 0), this.room = y);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || Nn) / 50;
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
    const e = this.renderRoot.querySelector(".plane img"), t = e?.naturalHeight ? e.naturalWidth / e.naturalHeight : 16 / 9, n = getComputedStyle(this), s = (r, c) => {
      const d = parseFloat(n.getPropertyValue(r));
      return Number.isFinite(d) && d >= 0 ? d : c;
    }, a = jo(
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
      const s = n === "temperature" && Mn(e), a = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, o = n === "temperature" ? this.temperatureTrend : this.humidityHistory, r = (s || a) && ue(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((c) => c.field === `show_${n}`)?.ids[0] : void 0;
      o.sync(this.homeAssistant, r, a, s);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: s, scale: a } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!s || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return f;
    const o = n.coloring === "comfort" && a ? ma(n, e, a, !this.image && this.homeAssistant?.themes?.darkMode === !1) : void 0, r = `comfort-${e}`, c = t?.trace !== void 0, d = o ? `url(#${r})` : "currentColor";
    return m`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${c} data-half=${t?.half ?? f}
      style=${ie({
      color: n[`${e}_color`] ?? Zn[e],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${c ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${o ? ii`<defs><linearGradient id=${r} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${c ? t.height : 100}>
        ${o.map((l) => ii`<stop offset=${l.offset} stop-color=${l.color}/>`)}
      </linearGradient></defs>` : f}
      <path d=${t?.trace ?? s} vector-effect="non-scaling-stroke" stroke=${d} stroke-linecap="round"
        stroke-width=${c ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!c && o && t && e === "humidity" && n.temperature !== !1 ? "7 3" : f}/>
      ${t?.terminal ? ii`<path class="history-terminal" d=${t.terminal.path} stroke=${d} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : f}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!Yn(n?.style)) return f;
    const { padding: s, rows: a, side: o, size: r, widths: c } = e, d = a.map((_) => {
      const y = _.filter((A) => A !== "title");
      return y.reduce((A, v) => A + c.get(v), 0) + Math.max(0, y.length - 1) * 3;
    }), l = n?.width === "indicators", u = o ? r : t.width, h = l ? Math.max(...d) : n?.width === "card" ? t.width : u, p = o ? t.height : r;
    if (h <= 0 || p <= 0) return f;
    const b = l ? s : void 0, g = n?.layout === "split", $ = (p - (a.length * 47 - 3)) / 2;
    let x;
    return ["temperature", "humidity"].map((_) => {
      const y = { width: h, height: g ? p / 2 : p, inset: b };
      g && (y.half = _ === "temperature" ? "top" : "bottom");
      const { path: A } = _ === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[_] !== !1 && A) {
        let v = this.historySignatures.get(_);
        (v?.path !== A || v.width !== h || v.height !== y.height) && (v = { path: A, width: h, height: y.height, drawing: ga(A, h, y.height, _, this.ownerDocument) }, this.historySignatures.set(_, v)), y.trace = v.drawing.trace;
        const w = Math.min(v.drawing.x, h - 4), S = v.drawing.y, C = S + (y.half === "bottom" ? y.height : 0), k = h - w + (b ?? 0), M = l ? s + w : u - k, T = (R) => a.some((P, B) => {
          const ee = $ + B * 47, se = P.includes("title") ? u - s : s + d[B];
          return C + 5 > ee && C - 5 < ee + 44 && R + 5 > s && R - 5 < se;
        }), N = x && Math.abs(w - x.x) < 10 && Math.abs(C - x.y) < 10;
        if (w >= 4 && S >= 4 && S <= y.height - 4) {
          const R = !(N && x?.ltr) && !T(k), P = !(N && x?.rtl) && !T(M);
          if (R || P) {
            const B = _ === "humidity" ? Xn(w, S, 3) : `M${w - 1} ${S + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            y.terminal = { path: B, ltr: R, rtl: P }, x = { x: w, y: C, ltr: R, rtl: P };
          }
        }
      }
      return this.graph(_, y);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((s) => {
      if (this.observer === n) {
        for (const { target: a, contentRect: { width: o, height: r }, borderBoxSize: c, contentBoxSize: d } of s)
          if (a === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), a === e) {
            const l = Math.max(0, (c[0]?.blockSize ?? r) - (d[0]?.blockSize ?? r));
            (o !== this.viewportSize?.width || r !== this.viewportSize.height || l !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: o, height: r }, this.viewportBlockInsets = l, this.sizeImage();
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
    const r = e.map(({ variants: _ }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: _.map(() => a[o++].offsetWidth + 1)
    }));
    if (this.compact) {
      const _ = Object.fromEntries(e.map(({ field: v }, w) => [v, r[w].widths])), y = Object.fromEntries(["show_temperature", "show_humidity"].map((v) => [
        v,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${v}]`)].map((w) => w.offsetWidth + 1)
      ])), A = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (A !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(_) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(y)) && (this.headingWidth = A, this.bandWidths = _, this.emphasisWidths = y, this.requestUpdate());
      return;
    }
    const { width: c, height: d } = this.viewportSize, l = d - 2 * Y.padding, u = this.controls?.length ?? 0, h = (n ? Y.titleHeight + Y.gap : 0) + (e.length ? Y.metricHeight + Y.gap : 0), p = Math.max(1, Math.floor((l - h + 1) / 42)), b = Math.max(1, Math.floor((c - 4) / 328)), g = u && c > 0 && d > 0 ? Math.min(d, Math.max(1, Math.min(
      l,
      c < 142 ? 40 : Math.min(p, Math.ceil(u / b)) * 42 - 1
    ))) : 0, $ = d - (g ? g + Y.gap : 0);
    this.equipmentHeight !== g && (this.equipmentHeight = g);
    const x = Fo({ width: c, height: $ }, r, t, !!n, !!s);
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
    const t = this.config?.climate ?? {}, n = Ze(t), s = e.mode?.key === "auto" && e.compactRange && e.readings.some((g) => g.kind === "mode" && g.inline && g.automatic) && e.readings.some((g) => g.kind === "setpoint" && g.inline && g.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || s)) return;
    const a = e.bandMode, o = n.band_icon, r = n.band_name ? a?.key === "heat_cool" ? "Chaud / froid" : a?.label ?? "Indisponible" : "", c = n.band_targets ? e.compactRange : void 0, d = n.band_targets ? e.compactValue : void 0, l = Math.max(d?.length ?? 0, ...c?.map((g) => g.length) ?? []), u = l ? 8 * l + (c ? 31 : 9) : 0, h = r ? r.length * 8 + 8 : 0, p = Math.max(44, (o ? 25 : 0) + h + u + 6), b = c ? m`<span class="band-dual" aria-hidden="true">${c.map((g, $) => m`
      <span data-tone=${$ ? "cool" : "heat"}><ha-icon .icon=${$ ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${g}</span>`)}</span>` : d ? m`<span>${d}</span>` : f;
    return { icon: o, name: r, targets: b, width: p, targetWidth: u, nameWidth: h, mode: a };
  }
  shortcut(e, t, n, s = !0, a = !1, o = !1) {
    const { id: r, domain: c, commands: d, label: l, compactIcon: u, indicator: h, compactValue: p, compactRange: b, power: g } = e, $ = d.filter((q) => q.key === "on" || q.key === "off"), x = s && c === "light" && $.length > 0 && !this.config?.lighting?.tap_details, _ = (q) => {
      this.inEditor() || this.panel.details(r, q);
    }, { pending: y, message: A } = this.panel.feedback(r), v = x ? $.length === 1 ? $[0].label : "Marche / arrêt" : "Détails", w = x ? E(this.homeAssistant?.states, r)?.state : void 0, S = `${v}:${w ?? ""}`, C = e.readings.filter((q) => q.inline), k = a ? void 0 : C.find((q) => q.kind === "mode"), M = C.find((q) => q.kind === "setpoint"), T = this.climateContents(e), N = T ? T.mode : k ? e.mode : void 0, R = k?.automatic, P = C.some((q) => q.kind === "power") && g ? g === "on" ? "Allumé" : "Éteint" : void 0, B = p ?? b?.join(" – "), ee = [`${v} — ${n?.title ?? l}`, N?.label ?? P, B].filter(Boolean).join(" · "), se = e.available ? c === "climate" && !k && !T ? "mdi:thermostat" : u ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", ae = t && M?.automatic ? b : void 0, pe = k && !R ? t ? k.normal : k.narrow : void 0, tt = !a && (c === "light" || !pe && (!t || !M || !!k)), de = (q, K) => {
      const me = q.getBoundingClientRect();
      return K.clientX >= me.left && K.clientX < me.right && K.clientY >= me.top && K.clientY < me.bottom;
    }, _t = m`<button class="shortcut" type="button" data-domain=${c} data-band-focus=${r}
      style=${ie({ "--lamp": n ? this.room?.iconColor : h, "--hvac": N?.color })}
      ?data-on=${n ? n.on : !!h}
      data-hvac-mode=${N?.key ?? f}
      ?data-selected=${!!T}
      ?data-setpoint-slot=${!T && t && c === "climate" && !pe && (k || !e.available) && !(ae && R)}
      data-light-state=${g ?? f}
      title=${A ?? ee}
      aria-label=${ee} aria-busy=${String(y)} ?disabled=${this.inEditor()}
      @pointerdown=${(q) => {
      if (this.cancelHold(), this.cancelTap = !q.isPrimary || q.button !== 0, this.pressed = q.isTrusted && !this.cancelTap ? { target: q.currentTarget, action: S } : void 0, this.cancelTap || !q.isTrusted || !x) return;
      const K = q.currentTarget;
      K.setPointerCapture(q.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), K.isConnected && de(K, q) && !this.config?.lighting?.disable_hold && _(K);
      }, 500);
    }}
      @pointermove=${(q) => {
      this.hold && !de(q.currentTarget, q) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(q) => {
      de(q.currentTarget, q) || (this.cancelTap = !0), this.cancelHold();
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
      const me = E(this.homeAssistant?.states, r)?.state;
      me !== "on" && me !== "off" || this.panel.activate(
        q,
        r,
        me === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${T ? m`
          ${T.icon ? m`<ha-icon aria-hidden="true" .icon=${se}></ha-icon>` : f}
          ${T.name && (t || !T.icon && !T.targetWidth) ? m`<span>${T.name}</span>` : f}
          ${t || o || !T.icon ? T.targets : f}` : m`
        ${n ? n.icon : tt && !(ae && R) ? m`<ha-icon aria-hidden="true"
          .icon=${y ? "mdi:clock-outline" : se}></ha-icon>` : f}
        ${pe ? ye(pe, !1, " :") : f}
        ${t && R && N?.key === "off" ? m`<span>${N.label}</span>` : f}
        ${ae ? m`<span class="band-dual" aria-hidden="true">${ae.map((q, K) => m`
          <span data-tone=${K === 0 ? "heat" : "cool"}>
            ${R && N?.key === "heat_cool" ? m`<ha-icon .icon=${K === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : f}${q}
          </span>`)}</span>` : t && M && B ? M.automatic ? m`<span>${B}</span>` : ye(M.normal, !1, " :") : f}
        ${t && c === "climate" ? C.filter((q) => q.kind === "equipment-temperature" && !q.automatic).map((q) => ye(q.normal, !1, " :")) : f}`}
    </button>`;
    return bt(r, c === "light" ? m`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== f}>
       ${_t}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : f}
    </div>` : _t);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: s, power: a } = e, o = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return f;
    if (o) return m`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${a === "on" ? s ?? "Allumé" : a === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(h) => this.panel.details(t, h.currentTarget)}>
      ${o !== "value" ? m`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : f}
      ${o !== "icon" ? s ?? (a === "on" ? "On" : a === "off" ? "Off" : "—") : f}</button>`;
    const r = e.readings.filter((h) => h.inline), c = r.some((h) => h.kind === "brightness"), d = r.filter((h) => h.kind === "brightness" || !h.automatic || h.kind === "power" && !c), l = !e.available && (ue(this.config?.lighting?.readings?.power) || ue(this.config?.lighting?.readings?.brightness)), u = a === "on" ? "Allumé" : a === "off" ? "Éteint" : void 0;
    return d.length || l ? m`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, u, s].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(h) => {
      this.inEditor() || this.panel.details(t, h.currentTarget);
    }}>${d.map((h) => h.automatic ? h.kind === "brightness" ? s : u : ye(h.normal, !1, " :"))}${l ? "Indisp." : f}</button>` : f;
  }
  renderBand(e, t, n) {
    const s = this.controls ?? [], a = s.filter((z) => z.domain === "climate" ? t.climate?.information !== !1 : z.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), o = s.filter((z) => z.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && o.length === 1 && a.push(o[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !a.some((z) => z.domain === "light") ? s.find((z) => z.domain === "light") : void 0;
    r && a.unshift(r);
    const c = s, d = a.find((z) => z.domain === "light"), l = this.inEditor(), u = [], h = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Set(), b = e.icon ? m`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? m`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? m`<span class="area-icon" aria-hidden="true"></span>` : f, g = !!t.room_icon || Ge(t) === "none", $ = !e.icon && !e.iconEntity, x = !e.title && !e.area && d && g && $ ? e.hasLightIconSlot ? "Éclairage" : d.label : void 0, _ = [e.title, e.area].filter(Boolean).join(" · ") || x || (t.room_icon && b !== f ? d?.label || "Pièce" : ""), y = d ? this.lightReadingShortcut(d) : f;
    if (!d && t.lighting?.information && o.length > 1 && ue(t.lighting.readings?.power)) {
      const z = o.filter((H) => H.power === "on").length, D = t.lighting.display ?? "both", j = D === "both" ? 68 : 44;
      u.push({ key: "light-reading", minimum: j, width: j, priority: 5, render: () => m`
        <button class="brightness-shortcut" type="button" aria-label="Détails des éclairages" ?disabled=${l}
          @click=${(H) => this.panel.details(o[0].id, H.currentTarget)}>
          ${D !== "value" ? m`<ha-icon .icon=${z ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : f}
          ${D !== "icon" ? o.every((H) => H.available) ? `${z}/${o.length}` : "—" : f}
        </button>` });
    }
    const A = a.find((z) => z.domain === "climate"), v = t.climate?.hide_icon_when_off === !0 && A?.available === !0 && E(this.homeAssistant?.states, A.id)?.state === "off", w = n.width < 225 ? 58 : b !== f ? 84 : 62, S = b === f ? 16 : 43;
    _ && u.push({
      key: "title",
      minimum: w,
      width: w,
      priority: 1,
      preferred: Math.max(w, this.headingWidth + S),
      fallback: !!d,
      render: () => {
        const z = m`<div class="identity" ?data-icon-pending=${x && e.hasLightIconSlot}
        title=${_}>
        ${e.title ? m`<h2>${e.title}</h2>` : f}
        ${e.area ? m`<div class="area">${e.area}</div>` : f}
        ${x ? m`<span>${x}</span>` : f}
      </div>`;
        return d ? this.shortcut(
          d,
          !1,
          { contents: z, icon: b, on: e.iconOn, title: _ },
          !r
        ) : m`<div class="static-identity" ?data-on=${e.iconOn}>
          ${b}
          ${z}
        </div>`;
      }
    });
    for (const z of e.metrics) {
      const { ids: D, description: j, variants: H, field: F, history: V } = z, te = this.bandWidths[F];
      if (z.console || !te || !D.length && !z.value) continue;
      const U = F === "show_temperature" && Mn(t) && z.value ? this.temperatureTrend.direction : void 0, it = H.map((J, fe) => ({ variant: J, index: fe, width: Math.max(44, te[fe]), trend: void 0 })), Me = U ? [
        ...it.flatMap(({ variant: J, index: fe }) => J.value || J.kind === "icon" ? [{ variant: J, index: fe, width: Math.max(44, te[fe] + 17), trend: U }] : [])
      ] : it, De = () => Me.find((J) => J.width <= q.get(F)), Pe = F === "show_temperature" || F === "show_humidity";
      Pe && h.set(F, () => {
        const J = De();
        return (this.emphasisWidths[F]?.[J.index] ?? 1 / 0) + (J.trend ? 18 : 0);
      });
      const nt = Me.map((J) => J.width), Ki = U === "up" ? "en hausse" : U === "down" ? "en baisse" : "stable";
      u.push({
        key: F,
        minimum: Math.min(...nt),
        width: nt[0],
        alternatives: nt,
        priority: F === "show_temperature" ? 2 : F === "show_humidity" ? 4 : F === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: J, trend: fe } = De(), Ls = Pe && !z.value && !!J.value;
          return m`
          <button type="button" data-metric=${F} data-band-focus=${F} class="metric" data-opening=${z.opening ?? f}
            style=${ie({ "--measure-color": z.comfort })}
            data-opening-entity=${F.startsWith("opening:") ? D[0] : f}
           title=${fe ? `${j} · Tendance ${Ki}` : j}
          data-variant=${J.kind}
           aria-label=${fe ? `${j} · Tendance ${Ki}` : j} ?disabled=${l || !D.length}
           @click=${(Fs) => D.length === 1 ? this.moreInfo(D[0], V) : this.panel.details("room", Fs.currentTarget)}>
           <span class="metric-body" ?data-emphasis=${p.has(F)} aria-hidden="true">
             ${Ls ? m`<span class="value ambient-unavailable">Indisp.</span>` : ye(J, !1, "", Pe)}
             ${fe ? Rn(fe) : f}
           </span>
           ${J.value && F === "show_temperature" ? this.graph("temperature") : J.value && F === "show_humidity" ? this.graph("humidity") : f}
        </button>`;
        }
      });
    }
    for (const z of a) {
      if (z === d && _) continue;
      const D = z === A && v, j = this.climateContents(z);
      if (j) {
        const { icon: U, name: it, width: Me, targetWidth: De } = j;
        if (D || !U && !it && !De) continue;
        const Pe = Me - j.nameWidth;
        u.push({
          key: "climate",
          width: Me,
          minimum: U ? 44 : Math.max(44, De || Me),
          alternatives: U && it && De ? [Me, Pe] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (nt) => this.shortcut(z, nt, void 0, !1, !1, R.widths.get("climate") === Pe)
        });
        continue;
      }
      const H = z.readings.some((U) => U.inline && (U.kind === "setpoint" && (z.compactValue || z.compactRange) || U.kind === "equipment-temperature" && !U.automatic));
      if (D && !H) continue;
      const F = z.domain === "light" ? y !== f : D ? H : t.climate?.show_target_temperature !== !1 && ue(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && ue(t.climate.readings.current_temperature), V = z.domain === "climate" && z.readings.some((U) => U.inline && !U.automatic), te = V || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      u.push({
        key: z.domain,
        minimum: D ? te : 44,
        width: F ? z.domain === "climate" ? te : 106 : 44,
        priority: z === d ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !D,
        render: (U) => this.shortcut(z, U && F || V, void 0, z !== r, D)
      });
    }
    if (_ && y !== f) {
      const z = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((D) => ue(D) && (D.content || D.mode && D.mode !== "auto")) ? 106 : 62;
      u.push({
        key: "light-reading",
        minimum: z,
        width: z,
        priority: 7,
        render: () => y
      });
    }
    const C = e.metrics.some((z) => z.console), k = c.some((z) => z.commands.length || z.readings.length || !z.available && (z.domain === "light" ? t.lighting?.enabled !== !1 : t.climate?.enabled !== !1)), M = !u.length && !c.length && !C;
    if (M && !this.image) return f;
    const T = d && !l ? this.panel.feedback(d.id).message : void 0;
    !M && t.show_more !== !1 && u.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => m`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
         title="Détails" ?disabled=${l}
         @click=${(z) => this.panel.details(c[0]?.id ?? "room", z.currentTarget)}>…</button>` });
    const N = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((D) => D.field.startsWith("opening:"))) {
        const D = ["title", ...zi(t, !_), "more", "console"], j = new Map(
          e.metrics.filter((V) => V.legacyGroup).map((V) => [V.field, V.legacyGroup])
        ), H = (V) => {
          if (V === "light" || V === "light-reading") return "lighting";
          const te = V.startsWith("opening:") ? j.get(V) ?? "openings" : V.startsWith("show_") ? V.slice(5) : V, U = t.indicator_order;
          return Mi(te) && U?.includes("openings") && !U.includes(te) ? "openings" : te;
        }, F = (V) => {
          const te = H(V), U = j.get(V) ?? V.slice(5);
          return D.indexOf(te) * 3 + (te !== "openings" || U === "doors" ? 0 : U === "windows" ? 1 : 2);
        };
        u.sort((V, te) => F(V.key) - F(te.key));
      }
      const z = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return Tn(n, z, u, !!this.image);
    };
    let R = N();
    if (v && A && !Ze(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !R.widths.has("climate") && t.show_more === !1 && !(d && R.widths.has(_ ? "title" : "light"))) {
      const z = u.findIndex((j) => j.key === "climate"), D = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => m`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${A.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${l}
          @click=${(j) => this.panel.details(A.id, j.currentTarget)}>Climat</button>`
      };
      z >= 0 ? u.splice(z, 1, D) : u.push(D), R = N();
    }
    const P = d && d !== r && !t.lighting?.tap_details && d.commands.some((z) => z.key === "on" || z.key === "off"), B = d && R.widths.has(_ ? "title" : "light") && (!P || !t.lighting?.disable_hold), ee = R.widths.has("climate") || R.widths.has("light-reading") || B;
    t.show_more === !1 && !ee && (C || k) && (u.push({ key: "console", minimum: 44, width: 72, priority: 0, fallback: !0, render: (z) => m`
        <button type="button" class="console-access" data-band-focus="console" aria-label=${C ? "Ouvrir la console de la pièce" : "Commandes de la pièce"}
          aria-haspopup="dialog" ?disabled=${l}
          @click=${(D) => this.panel.details(C ? "room" : c[0]?.id ?? "room", D.currentTarget)}>
           ${z ? C ? "Détails" : "Réglages" : C ? "Infos" : "Régler"}
        </button>` }), R = N());
    const { side: se, overlay: ae, padding: pe, blockPadding: tt, size: de } = R, _t = !this.image && t.band !== "side" && n.width >= 225 && Tn({ width: n.width, height: 104 }, t.band, u, !1).rows.length === 2, q = new Map(R.widths);
    for (const z of R.rows) {
      let D = (se ? de : n.width) - 2 * pe - 3 * (z.length - 1) - z.reduce((j, H) => j + (H === "title" ? u.find((F) => F.key === H).preferred : R.widths.get(H)), 0);
      for (const j of ["show_temperature", "show_humidity"]) {
        if (!z.includes(j)) continue;
        const H = R.widths.get(j), F = Math.max(0, (h.get(j)?.() ?? 1 / 0) - H);
        F <= Math.max(0, D) && (p.add(j), R.widths.set(j, H + F), D -= F);
      }
    }
    const K = (z) => {
      const D = u.find((H) => H.key === z), j = R.widths.get(z);
      return m`<div class=${z === "title" ? "band-identity" : "cell"} data-band-group=${z}
        style=${ie({ width: `${j}px` })}>${D.render(j === D.width)}</div>`;
    }, me = m`<div class="room-summary">
      ${_ ? m`<strong>${_}</strong>` : f}
       ${e.metrics.map(({ description: z, ids: D, history: j }) => m`
        ${D.length === 1 ? f : m`<span>${z}</span>`}
        ${D.map((H) => bt(H, m`
           <button type="button" ?disabled=${l} @click=${() => this.moreInfo(H, j)}>
            ${D.length === 1 ? z : H}
          </button>`))}`)}
    </div>`;
    return m`
      ${this.image ? m`<div class="art" style=${ie({
      bottom: !se && !ae ? `${As}px` : void 0,
      right: se ? `${Gi(n.width)}px` : void 0
    })}>${zo(this.image, this.lights)}</div>` : f}
       ${R.rows.length ? m`<div class="band" ?data-side=${se} ?data-overlay=${ae} ?data-immersive=${!!this.image}
        ?data-two-rows=${_t}
        style=${ie({
      "--lamp": e.iconColor,
      width: se ? `${de}px` : void 0,
      height: se ? void 0 : `${de}px`,
      padding: `${tt}px ${pe}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(R, n)}
        ${R.rows.map((z) => {
      const D = z.filter((j) => j !== "title");
      return m`<div class="band-row">
            ${z.includes("title") ? K("title") : f}
            ${D.length ? m`<div class="band-indicators">${Ce(D, (j) => j, K)}</div>` : f}
          </div>`;
    })}
        <span class="sr-only" role="status">${T}</span>
       </div>` : f}
      ${this.panel.render(
      c,
      l,
      this.homeAssistant,
      n.width,
      n.height,
      e.title,
      (z, D, j, H) => {
        this.panel.activate(
          z,
          D,
          j,
          this.config,
          () => this.homeAssistant,
          this.inEditor(),
          H
        );
      },
      me,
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
    return Fi("Noctis Room Card", m`
      ${e?.illumination && this.config ? m`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${ie({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : f}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : f}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? m`<div class="heading-probe" style=${ie({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? m`<b>${e.title}</b>` : f}${e.area ? m`<small>${e.area}</small>` : f}
          </div>` : f}
          ${e?.metrics.map(({ field: s, variants: a, sizing: o }) => (o ?? a).map((r) => m`
            <div class="metric-body" data-probe-metric=${s}>${ye(r, !0)}</div>
            ${this.compact && (s === "show_temperature" || s === "show_humidity") ? m`<div class="metric-body" data-emphasis data-probe-metric=${s}>${ye(r, !0, "", !0)}</div>` : f}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? m`
        <div class="content" style=${ie({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + Y.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? m`<h2 title=${e.title ?? ""}>${e.title}</h2>` : f}
          ${t.showArea ? m`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : f}
          ${t.visible.length ? m`
            <ul class="metrics" role="list" style=${ie({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: a }) => {
      const o = e.metrics[s], r = o.variants[a];
      return m`
                   <li class="metric" data-metric=${o.field} data-variant=${r.kind} data-opening=${o.opening ?? f}
                      style=${ie({ "--measure-color": o.comfort })}
                      data-opening-entity=${o.field.startsWith("opening:") ? o.ids[0] : f}
                      title=${o.description}>
                     <div class="metric-body" aria-hidden="true">${ye(r, !1, "", o.field === "show_temperature" || o.field === "show_humidity")}
                       ${o.field === "show_temperature" && this.temperatureTrend.direction ? m`
                           ${Rn(this.temperatureTrend.direction)}` : f}
                     </div>
                    <span class="sr-only">${o.description}</span>
                  </li>`;
    })}
            </ul>
          ` : f}
        </div>
      ` : f}
      ${!this.compact && n && this.controls ? m`
        <div class="equipment-slot" style=${ie({ "--equipment-height": `${n}px` })}>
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
      ` : f}
    `);
  }
  static styles = [Wi, Hi, To, er, le`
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
      --noctis-intrinsic-height: ${ge(Nn)}px;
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
      gap: ${ge(Y.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${ge(Y.padding)}px;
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
      inset-inline: min(${ge(Y.padding)}px, 10cqw);
      inset-block-end: min(${ge(Y.padding)}px, 10cqh);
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
      line-height: ${ge(Y.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${ge(Y.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${ge(Y.gap)}px;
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
      block-size: ${ge(Y.metricHeight)}px;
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
  `, Lo, nr];
}
function ke(i) {
  return Object.entries(i).map(([e, t]) => m`<option value=${e}>${t}</option>`);
}
function L(i) {
  return i.currentTarget.value;
}
class or extends $e {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    this.config = _s(e);
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new jt(() => this.requestUpdate());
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
      Os(
        this.hass,
        ce[0],
        t,
        E(this.hass?.areas, e.area),
        Ei(this.hass, e.area),
        n
      );
      const s = e.history;
      this.trend.sync(this.hass, n[0], s?.style && s.style !== "off" && s.temperature !== !1 && s.opacity !== 0 ? s.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, Ni(this, e);
  }
  selector(e, t, n, s, a) {
    return this.hass && customElements.get("ha-selector") ? m`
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
  picker(e, t, n, s, a, o = !0, r, c) {
    const d = (w) => typeof r == "string" ? w === r : r?.has(w), l = mi(this.hass, t, this.config?.area).filter((w) => !d(w.id)), u = l.filter((w) => w.local && w.matching), h = typeof t != "string" && Ss(t, Ei(this.hass, this.config?.area)), p = typeof t != "string" && Oi(t, E(this.hass?.areas, this.config?.area)), b = t === "light" || t === "climate", g = b ? xt(this.hass, this.config?.area).filter((w) => w.startsWith(`${t}.`)) : t === "opening" ? zs(this.hass, this.config?.area) : [], $ = t === "opening" ? g : u.map((w) => w.id), x = b ? Zt(this.hass, this.config?.area, t).filter((w) => !d(w)) : p ? [p] : $.length === 1 ? $ : [], _ = n ?? (o ? x : []), y = this.searches.get(e) ?? "", A = this.advanced.has(e), v = l.filter((w) => !_.includes(w.id) && (A || w.matching) && w.label.toLowerCase().includes(y.toLowerCase()));
    return m`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !p && h ? m`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : f}
      ${n === void 0 && p ? m`<small>Référence définie dans Home Assistant.</small>` : f}
      ${n === void 0 && !p && o && (b ? g.length : $.length) > 1 ? m`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : f}
      ${c ? f : _.length ? _.map((w) => m`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${l.find((S) => S.id === w)?.label ?? w}</span>
        <button type="button" aria-label=${`Retirer ${w}`} @click=${() => a(_.filter((S) => S !== w))}>×</button>
      </div>`) : m`<small>Aucune sélection</small>`}
      ${l.length > 10 || y ? m`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${G(y)} @input=${(w) => {
      this.searches.set(e, L(w)), this.requestUpdate();
    }}>` : f}
      <select aria-label=${e} data-value="" @change=${(w) => {
      const S = L(w);
      v.some((C) => C.id === S) && (this.searches.delete(e), a(s ? [..._, S] : [S]));
    }}><option value="">${s ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((w) => m`<optgroup label=${w ? "Dans la zone" : "Autres entités"}>
          ${v.filter((S) => S.local === w).slice(0, 100).map((S) => m`<option value=${S.id}>${S.label}</option>`)}
        </optgroup>`)}
      </select>
      ${v.length > 100 ? m`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : f}
      ${o && n !== void 0 ? m`<button type="button" @click=${() => a(void 0)}>Suivre la zone</button>` : f}
      ${l.some((w) => !w.matching) ? this.checkbox("Avancé : inclure les entités atypiques", A, (w) => {
      w ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : f}
      ${c ?? f}
    </div>`;
  }
  category(e, t, n, s) {
    return m`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${G(t)}
          @change=${(a) => n(a.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? s : f}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = Ms(this.hass, e), n = xs(e), s = !n.length && !!e.openings, a = e.openings?.enabled ?? (!!e.openings || n.some((h) => It(e, h) && W(e.metrics?.[h.key]) && e.metrics?.[h.key]?.opening_visibility !== "hidden")), o = (h) => this.changeConfig({ ...e, openings: { ...e.openings, items: h } }), r = new Set(n.flatMap(({ key: h }) => e.metrics?.[h]?.entities ?? [])), c = mi(this.hass, "opening", e.area), d = new Map(t.map((h) => [h.entity, h])), l = (h) => o(h?.map((p) => d.get(p) ?? { entity: p })), u = m`<strong>Ouvertures configurées</strong>${Ce(t, ({ entity: h }) => h, (h, p) => {
      const { entity: b } = h, g = c.find((_) => _.id === b)?.label ?? b, $ = (_) => o(t.map((y) => y === h ? { ...h, ..._ } : y)), x = (_) => {
        const y = [...t], A = p + _;
        A < 0 || A >= y.length || ([y[p], y[A]] = [y[A], y[p]], o(y.map((v) => ({ ...v, legacy_group: void 0 }))));
      };
      return m`<details class="opening-entry" data-entity=${b}>
        <summary>${g}</summary>
        <fieldset>
          <label>Type
            <select data-value=${h.type ?? "auto"}
              @change=${(_) => $({ type: L(_) })}>
              ${ke({ auto: "Automatique", ...Object.fromEntries(Object.entries(Be).map(([_, y]) => [_, y.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${h.type === "custom" ? m`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([_, y]) => this.selector(
        y,
        { icon: {} },
        h[_],
        (A) => $({ [_]: typeof A == "string" ? A.trim() : void 0 }),
        () => m`<label>${y}<input .value=${G(h[_] ?? "")} placeholder="mdi:door"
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
            <button type="button" aria-label=${`Monter ${g}`} aria-disabled=${String(p === 0)} @click=${() => x(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${g}`} aria-disabled=${String(p === t.length - 1)} @click=${() => x(1)}>↓</button>
            <button type="button" aria-label=${`Retirer ${g}`} @click=${() => o(t.filter((_) => _ !== h))}>Retirer</button>
          </div>
        </fieldset>
      </details>`;
    })}`;
    return this.category("Ouvertures", a, (h) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: h } }), m`
      ${a ? m`<fieldset aria-label="Ouvertures">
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
        ${n.length ? m`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((h) => {
      const p = e.metrics?.[h.key], b = [...new Set(p?.entities)], $ = It(e, h) && W(p) && p?.opening_visibility !== "hidden" && p?.mode !== "console" && b.length > 0 && b.every((_) => !d.has(_)), x = () => {
        const _ = p?.opening_icon && vt[p.opening_icon], y = b.map((k) => ({
          entity: k,
          type: "custom",
          icon: _ && _.closed || p?.icon?.trim() || h.inactiveIcon,
          open_icon: _ && _.open || p?.icon?.trim() || h.icon,
          visibility: p?.opening_visibility === "open" ? "open" : "always",
          legacy_group: h.key
        })), A = { ...e.metrics };
        delete A[h.key];
        const v = zi(e), w = (k) => {
          const M = k.legacy_group, T = !M || e.indicator_order?.includes("openings") && !e.indicator_order.includes(M);
          return v.indexOf(T ? "openings" : M) * 3 + (M === "doors" ? 0 : M === "windows" ? 1 : 2);
        }, S = [...t, ...y].sort((k, M) => w(k) - w(M)), C = {
          ...e,
          [h.field]: void 0,
          metrics: A,
          openings: { ...e.openings, items: S }
        };
        delete C[h.field], this.changeConfig(C);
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
    const { key: n, label: s, field: a } = t, o = e.metrics?.[n], r = It(e, t) && W(o) && o?.opening_visibility !== "hidden", c = o?.mode ?? "icon";
    return this.category(s, r, (d) => {
      const l = { ...o };
      d && (delete l.visible, l.mode === "hidden" && delete l.mode, l.opening_visibility === "hidden" && delete l.opening_visibility), this.changeConfig({ ...e, [a]: d, ...d && o ? { metrics: { ...e.metrics, [n]: l } } : {} });
    }, m`${r ? m`<fieldset aria-label=${s}>
      ${this.picker(s, t, o?.entities, !0, (d) => this.changeMetric(n, "entities", d))}
      <label>Afficher
        <select data-value=${o?.active_only || o?.opening_visibility === "open" ? "open" : "always"}
          @change=${(d) => n === "presence" ? this.changeMetric(n, "active_only", L(d) === "open") : this.changeMetric(n, "opening_visibility", L(d))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${c !== "value" ? m`<details><summary>Avancé</summary><fieldset>
             ${n === "doors" || n === "windows" ? m`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${o?.opening_icon ?? ""} @change=${(d) => {
      this.changeMetric(n, "opening_icon", L(d) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(vt).map(([d, l]) => m`<option value=${d}>${l.label}</option>`)}
                 </select>
               </label>` : f}
        ${o?.opening_icon ? f : this.selector(
      "Icône personnalisée",
      { icon: {} },
      o?.icon,
      (d) => this.changeMetric(n, "icon", typeof d == "string" && d.trim() || void 0),
      () => m`<label>Icône personnalisée<input .value=${G(o?.icon ?? "")} placeholder=${t.icon}
            @change=${(d) => this.changeMetric(n, "icon", L(d).trim() || void 0)}></label>`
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
    const t = [ce[0], ce[1]], n = e.ambient_enabled !== !1, s = e.ambient_device, a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
    for (const [y, A] of Object.entries(this.hass?.entities ?? {})) {
      if (!y.startsWith("sensor.") || !A?.device_id || A.hidden || A.entity_category) continue;
      const v = E(this.hass?.states, y);
      (!v || !v.attributes.device_class && ["unknown", "unavailable"].includes(v.state)) && o.add(A.device_id);
    }
    const r = t.map((y) => mi(this.hass, y, e.area).filter((A) => {
      const v = E(this.hass?.entities, A.id);
      if (!A.matching || v?.hidden || v?.entity_category) return !1;
      const w = v?.device_id, S = E(this.hass?.devices, w);
      return w && S && a.set(w, S.name_by_user || S.name || w), !0;
    })), c = r.map((y) => y.filter((A) => !s || E(this.hass?.entities, A.id)?.device_id === s)), d = (y) => {
      const A = { ...e.metrics }, v = { ...e, metrics: A, ambient_device: y || void 0 };
      if (y) for (const [w, S] of t.entries()) {
        const C = r[w].filter((M) => E(this.hass?.entities, M.id)?.device_id === y).map((M) => M.id), k = A[S.key];
        A[S.key] = { ...k, entities: C.length === 1 && !o.has(y) ? C : [] }, v[S.field] = C.length > 0, C.length && !W(k) && (A[S.key] = { ...A[S.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(v);
    }, l = (y) => e[`show_${y}`] !== !1 && W(e.metrics?.[y]), u = e.history ?? {}, h = (y) => this.changeConfig({ ...e, history: { ...u, ...y } }), p = t.filter(({ key: y }) => l(y) && e.metrics?.[y]?.mode !== "console"), b = u.style && u.style !== "off" && p.some(({ key: y }) => u[y] !== !1), g = u.profile ?? "custom", $ = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, x = e.background?.cozy && $[e.background.cozy], _ = (y, A) => {
      const [v, w] = Ot(u, y);
      return m`${["min", "max"].map((S, C) => m`<label>${A} · ${C ? "maximum" : "minimum"} (${y === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${G(String(C ? w : v))}
          @change=${(k) => {
        const M = k.target, T = M.valueAsNumber;
        if (!Number.isFinite(T) || (C ? T <= v : T >= w) || y === "humidity" && (T < 0 || T > 100)) {
          M.value = String(C ? w : v), M.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), M.reportValidity(), M.setCustomValidity("");
          return;
        }
        h({ [`${y}_${S}`]: T });
      }}></label>`)}`;
    };
    return this.category("Ambiance intérieure", n, (y) => this.changeConfig({ ...e, ambient_enabled: y }), m`
      <fieldset>
        <label>Appareil de mesure<select data-value=${s ?? ""} @change=${(y) => d(L(y))}>
          <option value="">Zone ou sélection manuelle</option>
          ${s && !a.has(s) ? m`<option value=${s}>Appareil indisponible</option>` : f}
          ${Array.from(a, ([y, A]) => m`<option value=${y}>${A}</option>`)}
        </select></label>
        ${t.map(({ key: y, field: A, label: v }, w) => {
      const S = e.metrics?.[y], C = S?.entities, k = c[w], M = C?.[0];
      return s && !k.length && !M ? f : m`${this.checkbox(`Afficher ${w ? "l’humidité" : "la température"}`, l(y), (T) => {
        const N = { ...S };
        T && (delete N.visible, N.mode === "hidden" && delete N.mode), this.changeConfig({ ...e, [A]: T, ...S ? { metrics: { ...e.metrics, [y]: N } } : {} });
      })}
          ${l(y) && !(s && k.length === 1 && M === k[0].id) ? m`<label>${v}<select aria-label=${v} data-value=${M ?? (C || s ? "-" : "")}
            @change=${(T) => {
        const N = L(T);
        this.changeMetric(y, "entities", N === "-" ? [] : N ? [N] : void 0);
      }}>
            ${s ? f : m`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${M && !k.some((T) => T.id === M) ? m`<option value=${M}>${M} · à vérifier</option>` : f}
            ${k.map((T) => m`<option value=${T.id}>${T.local ? "Zone · " : ""}${T.label}</option>`)}
          </select></label>
          ${!M && s && o.has(s) ? m`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !M && (s ? k.length > 1 : !C && k.filter((T) => T.local).length > 1 && !Oi(t[w], E(this.hass?.areas, e.area))) ? m`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : f}` : f}`;
    })}
        ${p.some((y) => y.key === "temperature") ? m`
          ${this.checkbox(
      "Afficher la tendance thermique",
      (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
      (y) => this.changeMetric("temperature", "show_trend", y)
    )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? m`<small role="status">${this.trend.reason}</small>` : f}` : f}
        ${p.length ? m`<label>Historique graphique<select data-value=${u.style ?? "off"}
          @change=${(y) => h({ style: L(y) })}>${ke(Gn)}</select></label>
          ${u.style && u.style !== "off" ? m`
            ${p.map(({ key: y, label: A }) => m`<div class="history-option">
              ${this.checkbox(`Historique · ${A}`, u[y] !== !1, (v) => h({ [y]: v }))}
              ${u[y] !== !1 && u.coloring !== "comfort" ? m`<input type="color" aria-label=${`Couleur · ${A}`} .value=${u[`${y}_color`] ?? Zn[y]}
                @input=${(v) => h({ [`${y}_color`]: L(v) })}>` : f}</div>`)}
          ` : f}
          ${b && Yn(u.style) ? m`
            <label>Largeur<select aria-label="Largeur" data-value=${u.width ?? "card"}
              @change=${(y) => h({ width: L(y) })}>${ke(Jn)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${u.layout ?? "overlay"}
              @change=${(y) => h({ layout: L(y) })}>${ke(Kn)}</select></label>
            ${this.checkbox("Différencier les courbes", !!u.differentiate, (y) => h({ differentiate: y }))}
          ` : f}
          ${b ? m`<label>Coloration<select data-value=${u.coloring ?? "fixed"}
            @change=${(y) => h({ coloring: L(y) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>` : f}
          ${this.checkbox("Colorer également les valeurs actuelles", !!u.color_values, (y) => h({ color_values: y }))}
          ${u.color_values || b && u.coloring === "comfort" ? m`
            <label>Profil de confort<select data-value=${g} @change=${(y) => h({ profile: L(y) })}>
              ${Object.entries(Dt).map(([y, [A]]) => m`<option value=${y}>${A}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${Ot(u, "temperature").join(" à ")} °C · ${Ot(u, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!u.profile && x ? m`<small>Suggestion d’après l’illustration : ${Dt[x][0]}.</small>` : f}
            ${g === "custom" ? m`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${p.filter(({ key: y }) => u.color_values || u[y] !== !1).map(({ key: y, label: A }) => _(y, A))}
            </fieldset></details>` : f}` : f}
          ${b ? m`
            <label>Période<select data-value=${u.period ?? 6} @change=${(y) => h({ period: Number(L(y)) })}>
              ${[3, 6, 12, 24].map((y) => m`<option value=${y}>${y} h</option>`)}</select></label>
            <label>Opacité · ${u.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(u.opacity ?? 42)}
              @input=${(y) => h({ opacity: Number(L(y)) })}></label>` : f}` : f}
      </fieldset>`);
  }
  equipment(e, t) {
    const n = t === "lighting", s = e[t], a = !!s && s.enabled !== !1, o = s?.information ?? a, r = e.lighting ?? {}, c = e.climate ?? {}, d = Ze(c), l = (k) => {
      const M = { enabled: a, information: o, ...s, ...k };
      !n && !s && (M.auto_entity = !0);
      for (const T of Object.keys(M)) M[T] === void 0 && delete M[T];
      this.changeConfig({ ...e, [t]: M });
    }, u = Zt(this.hass, e.area, "climate"), h = c.entity ?? (c.auto_entity && u.length === 1 ? u[0] : void 0), p = E(this.hass?.states, h), { modes: b, single: g, range: $, on: x, off: _ } = Ds(p), y = g || $, A = {
      band_icon: o && d.band_icon,
      band_name: o && d.band_name,
      band_targets: o && d.band_targets
    }, v = (k) => {
      const M = { ...A, ...k };
      l({ ...M, display: void 0, information: !0 });
    }, w = Ji(this.hass, e.area, r).map(({ id: k }) => Rs(E(this.hass?.states, k))), S = n ? m`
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
      c.entity ? [c.entity] : c.auto_entity ? void 0 : [],
      !1,
      (k) => l({ entity: k?.[0], auto_entity: k === void 0 })
    ), C = a || o;
    return this.category(
      n ? "Éclairage" : "Chauffage et climatisation",
      C,
      (k) => l({ information: k, enabled: !1, ...!n && k && d.explicit && !d.band_icon && !d.band_name && !d.band_targets ? { band_icon: !0 } : {} }),
      m`
      <fieldset>
        ${S}
        ${n ? m`<label>Affichage<select data-value=${o ? r.display ?? "both" : "hidden"}
          @change=${(k) => l({
        information: L(k) !== "hidden",
        display: L(k) === "hidden" ? r.display : L(k)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : m`
          ${this.checkbox("Afficher l’icône du mode", A.band_icon, (k) => v({ band_icon: k }))}
          ${this.checkbox("Afficher le nom du mode", A.band_name, (k) => v({ band_name: k }))}
          ${y || A.band_targets || !p ? this.checkbox(
        "Afficher les consignes",
        A.band_targets,
        (k) => v({ band_targets: k })
      ) : f}
          ${A.band_icon || A.band_name || A.band_targets ? this.checkbox(
        "Masquer lorsque l’équipement est arrêté",
        !!c.hide_icon_when_off,
        (k) => v({ hide_icon_when_off: k })
      ) : f}`}
        ${this.checkbox("Commandes", a, (k) => l({ enabled: k }))}
        ${a ? n ? m`
          ${Object.entries(gs).map(([k, M]) => {
        const T = k;
        return T === "show_power" || w.some((N) => N?.[T]) ? this.checkbox(
          M,
          r[T] !== !1,
          (N) => l({ [T]: N })
        ) : f;
      })}
          ${r.show_power !== !1 && (r.global_entity || o && w.length === 1) ? m`
            <label>Appui<select data-value=${r.tap_details ? "details" : "toggle"}
              @change=${(k) => l({ tap_details: L(k) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir les réglages</option>
            </select></label>
            ${r.tap_details ? f : this.checkbox(
        "Appui long : ouvrir les réglages",
        !r.disable_hold,
        (k) => l({ disable_hold: !k })
      )}` : f}
        ` : h ? m`
          ${Object.entries(bs).map(([k, M]) => {
        const T = k;
        return T === "show_setpoint" && y || T === "show_turn_on" && x || T === "show_turn_off" && (_ || b?.includes("off")) ? this.checkbox(M, c[T] !== !1, (N) => l({ [T]: N })) : f;
      })}
          ${b?.some((k) => Object.hasOwn(Ne, k)) ? m`<strong>Modes proposés</strong>` : f}
          ${Object.entries(Ne).filter(([k]) => b?.includes(k)).map(([k, M]) => this.checkbox(
        M,
        c.modes?.[k] !== !1,
        (T) => l({ modes: { ...c.modes, [k]: T } })
      ))}
        ` : f : f}
        ${o ? m`
          <details><summary>Avancé · détails</summary><fieldset>
            ${Object.entries(n ? he : we).map(([k, { label: M }]) => {
        if (n && k !== "power" && !w.some((P) => P?.[`show_${k}`]) || !n && (k === "target_temperature" && !y || !h || k === "current_temperature" && p?.attributes.current_temperature === void 0)) return f;
        const T = s?.readings ?? {}, N = E(T, k), R = (P) => l({ readings: { ...T, [k]: { ...N, ...P } } });
        return !n && (c.display || d.explicit) && k !== "current_temperature" ? f : m`${this.checkbox(M, W(N), (P) => R({ visible: P, mode: N?.mode === "hidden" ? void 0 : N?.mode }))}
                ${W(N) ? m`<label>Icône · ${M}
                  <input .value=${G(N?.icon ?? "")} placeholder="Par défaut"
                    @change=${(P) => R({ icon: L(P).trim() })}></label>` : f}`;
      })}
          </fieldset></details>
        ` : f}
      </fieldset>`
    );
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], s = Math.min(this.zoneIndex, n.length - 1), a = n[s], o = e.scene ? Si(e.scene) : e.url, r = (d) => t({
      ...e,
      zones: n.map((l, u) => u === s ? { ...l, ...d } : l)
    }), c = (d, l, u) => this.picker(d, "zone", l ? [l] : [], !1, (h) => {
      h?.[0] && u(h[0]);
    }, !1);
    return m`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? bt(n.length, c("Nouvelle source", void 0, (d) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: d, x: 50, y: 50, extent: 70, dynamic: d.startsWith("light.") }] });
    })) : f}
        ${a ? m`
          <label>Zone active<select data-value=${s} @change=${(d) => {
      this.zoneIndex = Number(L(d)), this.requestUpdate();
    }}>${n.map((d, l) => m`<option value=${l}>${l + 1} · ${d.entity}</option>`)}</select></label>
          ${c("Entité de la zone", a.entity, (d) => r({ entity: d }))}
          ${this.renderRoot.querySelector(".zones")?.open ? m`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(d) => {
      if (!d.detail) return;
      const l = d.currentTarget.getBoundingClientRect(), u = (h) => Math.min(100, Math.max(0, Math.round(h * 1e3) / 10));
      r({ x: u((d.clientX - l.left) / l.width), y: u((d.clientY - l.top) / l.height) });
    }}>
              <img alt="" src=${o ?? ""} referrerpolicy="no-referrer">
              ${n.map((d, l) => m`<b ?data-current=${l === s}
                style=${`left:${d.x}%;top:${d.y}%`}>${l + 1}</b>`)}
            </button>` : f}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([d, l]) => m`<label>${l} · ${a[d] ?? 100} %
              <input type="range" min=${d === "extent" ? 1 : 0} max=${d === "extent" ? 200 : 100} step=".1"
                .value=${String(a[d] ?? 100)}
                @input=${(u) => r({ [d]: u.target.valueAsNumber })}>
            </label>`)}
          ${a.layer ? f : m`
            ${a.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!a.dynamic,
      (d) => r({ dynamic: d })
    ) : f}
            <label>Teinte fixe ou de repli <input type="color" .value=${a.color ?? "#ffad56"}
              @change=${(d) => r({ color: L(d) })}></label>`}
          ${["mask", "layer"].map((d) => m`<label>${d === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${G(a[d] ?? "")}
              @change=${(l) => {
      const u = l.target;
      u.setCustomValidity(!u.value || Bt(u.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), u.reportValidity() && r({ mask: void 0, layer: void 0, [d]: u.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((d, l) => l !== s) })}>
            Supprimer cette zone</button>` : f}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = (o, r = !1) => {
      const c = { ...e };
      r && (c.mode = o ? "immersive" : "standard");
      const d = { ...t };
      delete d.url, delete d.scene, delete d.cozy, r && t.cozy !== o?.cozy && delete d.sources, o || d.zones?.length ? c.background = { ...d, ...o } : delete c.background, this.changeConfig(c);
    }, s = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, a = t.cozy;
    return m`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !a)}
            @click=${() => n(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(We).map((o) => m`
            <button type="button" aria-pressed=${String(a === o)}
              @click=${() => n({ cozy: o }, !0)}>
              <img alt="" loading="lazy" src=${Wt(o)}>Cozy · ${o === "salon-rustique" ? "Salon rustique" : pt[o][0]}
            </button>`) : f}
        </div>
        ${a ? m`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${We[a].map((o, r) => {
      if (ki(a, r) === "binary_sensor") return f;
      const c = t.sources?.[r] || void 0, d = ki(a, r), l = (h) => typeof h == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(h) && h.startsWith(`${d}.`), u = (h) => {
        const p = We[a].map((b, g) => t.sources?.[g] ?? "");
        p[r] = l(h) ? h : "", n({ ...t, sources: p });
      };
      return bt(`${a}-${r}`, this.picker(
        o,
        d,
        c ? [c] : [],
        !1,
        (h) => u(h?.[0]),
        !1
      ));
    })}` : f}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(pt).map((o) => m`
              <button type="button" aria-pressed=${String(t.scene === o)}
                @click=${() => n({ scene: o }, !0)}>
                <img alt="" loading="lazy" src=${Si(o)}
                  @error=${(r) => {
      r.target.hidden = !0;
    }}>${pt[o][0]}
              </button>`) : f}
        </div></details>
        ${t.scene === "cozy" ? m`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : f}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${G(t.url ?? "")}
            @input=${(o) => {
      const r = o.target;
      r.setCustomValidity(!r.value || ms(r.value) ? "" : "Chemin local ou URL HTTPS attendu.");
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
    ].map(([o, r, c]) => m`
          <label>${r} · ${t[o] ?? c} %
            <input type="range" min=${o === "zoom" ? 100 : 0} max=${o === "zoom" ? 300 : 100}
              .value=${String(t[o] ?? c)}
              @input=${(d) => n({ ...t, [o]: d.target.valueAsNumber })}>
          </label>`) : f}
        ${t.scene || t.url ? m`
          ${this.checkbox(
      "Activer les zones sur cette image",
      t.interactive !== !1,
      (o) => n({ ...t, interactive: o })
    )}
          ${t.interactive === !1 ? f : this.zoneEditor(t, n)}
        ` : f}
      </fieldset>
    </details>`;
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && Ge(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !Tt(this.hass?.areas, e.area)), n = [...new Set(zi(e, t).map((a) => Mi(a) ? "openings" : a))], s = (a, o) => {
      if (o < 0 || o >= n.length || n[o] === a) return;
      const r = n.filter((c) => c !== a);
      r.splice(o, 0, a), this.changeConfig({ ...e, indicator_order: r });
    };
    return m`<ol class="indicator-order">
          ${Ce(n, (a) => a, (a, o) => m`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), Mi(this.draggedGroup) || s(this.draggedGroup, o), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${Ve[a]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = a, r.dataTransfer?.setData("text/plain", Ve[a]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${Ve[a]}`} aria-disabled=${String(o === 0)}
                @click=${() => s(a, o - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${Ve[a]}`} aria-disabled=${String(o === n.length - 1)}
                @click=${() => s(a, o + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return f;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((l) => {
      const u = Tt(t, l);
      return u ? [{ id: l, name: u }] : [];
    }).sort((l, u) => l.name.localeCompare(u.name)), s = e.area && !Tt(t, e.area), { manual: a, ...o } = ys, r = e.background, c = r?.sources?.[4], d = (l) => {
      const u = We["salon-rustique"].map((h, p) => p === 4 ? l : r?.sources?.[p] ?? "");
      this.changeConfig({ ...e, background: { ...r, sources: u } });
    };
    return m`
      <div class="fields">
        <details open>
        <summary>Général</summary><fieldset>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (l) => this.changeText("area", typeof l == "string" ? l : ""),
      () => m`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(l) => this.changeText("area", L(l))}>
              <option value="">Aucune zone</option>
              ${s ? m`<option value=${e.area}>Zone indisponible</option>` : f}
              ${n.map(({ id: l, name: u }) => m`<option value=${l}>${u}</option>`)}
            </select>
            ${n.length === 0 ? m`<small>Aucune zone disponible.</small>` : f}
          `
    )}
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([l, u]) => this.checkbox(
      u,
      e[l] !== !1,
      (h) => this.changeConfig({ ...e, [l]: h })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${Ge(e)} @change=${(l) => this.changeConfig({
      ...e,
      room_icon: L(l)
    })}>${ke($s)}</select>
        </label>
        ${Ge(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (l) => this.changeText("area_icon", typeof l == "string" ? l.trim() : ""),
      () => m`<label class="control">Icône personnalisée de la pièce
            <input .value=${G(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(l) => this.changeText("area_icon", L(l).trim())}>
          </label>`
    ) : f}
        ${e.show_name !== !1 ? m`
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
        ` : f}

        ${!e.mode && !e.band && Ee(e) === "standard" ? m`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? Ti}
          @change=${(l) => this.changeConfig({
      ...e,
      presentation: L(l)
    })}>
          ${ke(o)}
          ${e.presentation === "manual" ? m`<option value="manual">${a}</option>` : f}
        </select>` : f}
        </fieldset></details>
        <details><summary>Apparence</summary><fieldset>
        <label>Mode de la carte
          <select data-value=${Ee(e)} @change=${(l) => {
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
    })}>${ke(vs)}</select>
        </label>
        ${Ee(e) === "standard" ? m`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(l) => this.changeConfig({
      ...e,
      illumination: L(l)
    })}>${ke(ws)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? m`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${G(String(e.illumination_intensity ?? 70))}
              @input=${(l) => this.changeConfig({
      ...e,
      illumination_intensity: l.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : f}
        ` : f}
        ${Ge(e) !== "none" ? this.checkbox(
      "Colorer l’icône selon l’éclairage",
      e.color_icon ?? e.lighting?.show_indicator ?? !0,
      (l) => this.changeConfig({ ...e, color_icon: l })
    ) : f}
        ${Ee(e) === "immersive" ? this.gallery(e) : f}
        </fieldset></details>
        <details><summary>Équipements et informations</summary><fieldset>
          ${this.equipment(e, "lighting")}
          ${this.ambient(e)}
          ${this.renderOpenings(e)}
          ${this.equipment(e, "climate")}
          ${this.renderMetric(e, ce[2])}
          ${Ee(e) === "immersive" && r?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!c || this.advanced.has("fire"), (l) => {
      l ? this.advanced.add("fire") : (this.advanced.delete("fire"), d("")), this.requestUpdate();
    }, m`<fieldset>${this.picker(
      "Foyer (capteur passif)",
      "binary_sensor",
      c ? [c] : [],
      !1,
      (l) => d(l?.[0] ?? ""),
      !1
    )}</fieldset>`) : f}
        </fieldset></details>
        <details><summary>Réglages avancés</summary><fieldset>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (l) => this.changeConfig({ ...e, show_more: l }))}
          <strong>Ordre des indicateurs</strong>${this.renderIndicatorOrder(e)}
          ${e.ambient_enabled !== !1 ? [ce[0], ce[1]].map(({ field: l, key: u, label: h }) => {
      const p = e.metrics?.[u];
      if (e[l] === !1 || !W(p)) return f;
      const b = p?.mode === "icon" || !p?.mode && u === "humidity";
      return m`<strong>${h}</strong>
              ${u === "temperature" ? this.precisionSelection(p?.precision) : f}
              ${this.checkbox(`Icône · ${h}`, b, (g) => this.changeMetric(u, "mode", g ? "icon" : "value"))}
              ${b ? this.selector(
        `Icône personnalisée · ${h}`,
        { icon: {} },
        p?.icon,
        (g) => this.changeMetric(u, "icon", typeof g == "string" ? g : void 0),
        () => m`<label>Icône personnalisée · ${h}<input .value=${G(p?.icon ?? "")}
                  @change=${(g) => this.changeMetric(u, "icon", L(g))}></label>`
      ) : f}`;
    }) : f}
        </fieldset></details>
      </div>
    `;
  }
  static styles = [Wi, le`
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
customElements.get(Ci) || customElements.define(Ci, or);
customElements.get(yt) || customElements.define(yt, ar);
customElements.get(vi) || customElements.define(vi, fo);
customElements.get(Xe) || customElements.define(Xe, ho);
customElements.get(gi) || customElements.define(gi, Ta);
customElements.get(Ke) || customElements.define(Ke, za);
const Qe = window.customCards ??= [];
Qe.some(({ type: i }) => i === yt) || Qe.push({
  type: yt,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
Qe.some(({ type: i }) => i === Xe) || Qe.push({
  type: Xe,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
Qe.some(({ type: i }) => i === Ke) || Qe.push({
  type: Ke,
  name: "Noctis En-tête",
  description: "Heure, mesures, état de l’alarme et notifications du tableau de bord.",
  preview: !0
});
