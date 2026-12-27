function q(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function T(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function Et(i, e) {
  const t = T(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function Ri(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
function te(i) {
  if (!q(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Ye = "noctis-header-card", bi = "noctis-header-card-editor", Gs = [
  { key: "temperature_entity", label: "Température intérieure", domain: "sensor" },
  { key: "humidity_entity", label: "Humidité intérieure", domain: "sensor" },
  { key: "power_entity", label: "Puissance Linky", domain: "sensor" },
  { key: "alarm_entity", label: "Alarme Somfy", domain: "alarm_control_panel" }
], Zs = {
  state: "État égal à",
  state_not: "État différent de",
  above: "Valeur supérieure à",
  below: "Valeur inférieure à"
};
function Rt(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Ln(i) {
  const e = q(i) ? i : {}, t = e.entity_id ?? e.entity, n = Array.isArray(t) && t.length === 1 ? t[0] : t, s = typeof n == "string" && n.trim() || void 0;
  if (e.condition === "numeric_state") {
    const r = Object.hasOwn(e, "above") ? "above" : "below", c = e[r];
    return { entity: s, operator: r, value: typeof c == "number" || typeof c == "string" ? String(c) : "" };
  }
  const a = Object.hasOwn(e, "state_not") ? "state_not" : "state", o = e[a];
  return { entity: s, operator: a, value: typeof o == "string" ? o : "" };
}
function Js(i, e) {
  const t = i.condition;
  if (t !== "state" && t !== "numeric_state" || Object.hasOwn(i, "attribute") || (t === "state" ? ["state", "state_not"] : ["above", "below"]).filter((d) => Object.hasOwn(i, d)).length !== 1) return !1;
  const { entity: s, operator: a, value: o } = Ln(i);
  if (!o.trim()) return !1;
  const r = T(e?.states, s);
  if (a === "state") return r?.state === o;
  const c = te(r);
  if (c === void 0) return !1;
  if (a === "state_not") return c !== o;
  const l = Rt(c), u = Rt(o);
  return l === void 0 || u === void 0 ? !1 : a === "above" ? l > u : l < u;
}
function Ks(i, e) {
  return Array.isArray(i) ? i.flatMap((t) => {
    if (!q(t) || typeof t.message != "string" || !q(t.condition)) return [];
    const n = t.message.trim();
    return n && Js(t.condition, e) ? [n] : [];
  }) : [];
}
const Ot = globalThis, Di = Ot.ShadowRoot && (Ot.ShadyCSS === void 0 || Ot.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Pi = /* @__PURE__ */ Symbol(), en = /* @__PURE__ */ new WeakMap();
let Fn = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== Pi) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Di && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = en.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && en.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const me = (i) => new Fn(typeof i == "string" ? i : i + "", void 0, Pi), ce = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, s, a) => n + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[a + 1], i[0]);
  return new Fn(t, i, Pi);
}, Ys = (i, e) => {
  if (Di) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), s = Ot.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = t.cssText, i.appendChild(n);
  }
}, tn = Di ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return me(t);
})(i) : i;
const { is: Xs, defineProperty: Qs, getOwnPropertyDescriptor: ea, getOwnPropertyNames: ta, getOwnPropertySymbols: ia, getPrototypeOf: na } = Object, Kt = globalThis, nn = Kt.trustedTypes, sa = nn ? nn.emptyScript : "", aa = Kt.reactiveElementPolyfillSupport, lt = (i, e) => i, yi = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? sa : null;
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
} }, Hn = (i, e) => !Xs(i, e), sn = { attribute: !0, type: String, converter: yi, reflect: !1, useDefault: !1, hasChanged: Hn };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Kt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Ue = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = sn) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, n, t);
      s !== void 0 && Qs(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: s, set: a } = ea(this.prototype, e) ?? { get() {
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
    return this.elementProperties.get(e) ?? sn;
  }
  static _$Ei() {
    if (this.hasOwnProperty(lt("elementProperties"))) return;
    const e = na(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(lt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(lt("properties"))) {
      const t = this.properties, n = [...ta(t), ...ia(t)];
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
      for (const s of n) t.unshift(tn(s));
    } else e !== void 0 && t.push(tn(e));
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
    return Ys(e, this.constructor.elementStyles), e;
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
      const a = (n.converter?.toAttribute !== void 0 ? n.converter : yi).toAttribute(t, n.type);
      this._$Em = e, a == null ? this.removeAttribute(s) : this.setAttribute(s, a), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, s = n._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const a = n.getPropertyOptions(s), o = typeof a.converter == "function" ? { fromAttribute: a.converter } : a.converter?.fromAttribute !== void 0 ? a.converter : yi;
      this._$Em = s;
      const r = o.fromAttribute(t, a.type);
      this[s] = r ?? this._$Ej?.get(s) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, s = !1, a) {
    if (e !== void 0) {
      const o = this.constructor;
      if (s === !1 && (a = this[e]), n ??= o.getPropertyOptions(e), !((n.hasChanged ?? Hn)(a, t) || n.useDefault && n.reflect && a === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, n)))) return;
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
Ue.elementStyles = [], Ue.shadowRootOptions = { mode: "open" }, Ue[lt("elementProperties")] = /* @__PURE__ */ new Map(), Ue[lt("finalized")] = /* @__PURE__ */ new Map(), aa?.({ ReactiveElement: Ue }), (Kt.reactiveElementVersions ??= []).push("2.1.2");
const ji = globalThis, an = (i) => i, Dt = ji.trustedTypes, on = Dt ? Dt.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Un = "$lit$", Se = `lit$${Math.random().toFixed(9).slice(2)}$`, Wn = "?" + Se, oa = `<${Wn}>`, qe = document, ft = () => qe.createComment(""), gt = (i) => i === null || typeof i != "object" && typeof i != "function", Li = Array.isArray, ra = (i) => Li(i) || typeof i?.[Symbol.iterator] == "function", ii = `[ 	
\f\r]`, st = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, rn = /-->/g, cn = />/g, ze = RegExp(`>|${ii}(?:([^\\s"'>=/]+)(${ii}*=${ii}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ln = /'/g, dn = /"/g, Bn = /^(?:script|style|textarea|title)$/i, Vn = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), p = Vn(1), ni = Vn(2), se = /* @__PURE__ */ Symbol.for("lit-noChange"), g = /* @__PURE__ */ Symbol.for("lit-nothing"), un = /* @__PURE__ */ new WeakMap(), Ee = qe.createTreeWalker(qe, 129);
function Gn(i, e) {
  if (!Li(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return on !== void 0 ? on.createHTML(e) : e;
}
const ca = (i, e) => {
  const t = i.length - 1, n = [];
  let s, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = st;
  for (let r = 0; r < t; r++) {
    const c = i[r];
    let l, u, d = -1, h = 0;
    for (; h < c.length && (o.lastIndex = h, u = o.exec(c), u !== null); ) h = o.lastIndex, o === st ? u[1] === "!--" ? o = rn : u[1] !== void 0 ? o = cn : u[2] !== void 0 ? (Bn.test(u[2]) && (s = RegExp("</" + u[2], "g")), o = ze) : u[3] !== void 0 && (o = ze) : o === ze ? u[0] === ">" ? (o = s ?? st, d = -1) : u[1] === void 0 ? d = -2 : (d = o.lastIndex - u[2].length, l = u[1], o = u[3] === void 0 ? ze : u[3] === '"' ? dn : ln) : o === dn || o === ln ? o = ze : o === rn || o === cn ? o = st : (o = ze, s = void 0);
    const m = o === ze && i[r + 1].startsWith("/>") ? " " : "";
    a += o === st ? c + oa : d >= 0 ? (n.push(l), c.slice(0, d) + Un + c.slice(d) + Se + m) : c + Se + (d === -2 ? r : m);
  }
  return [Gn(i, a + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class bt {
  constructor({ strings: e, _$litType$: t }, n) {
    let s;
    this.parts = [];
    let a = 0, o = 0;
    const r = e.length - 1, c = this.parts, [l, u] = ca(e, t);
    if (this.el = bt.createElement(l, n), Ee.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (s = Ee.nextNode()) !== null && c.length < r; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const d of s.getAttributeNames()) if (d.endsWith(Un)) {
          const h = u[o++], m = s.getAttribute(d).split(Se), b = /([.?@])?(.*)/.exec(h);
          c.push({ type: 1, index: a, name: b[2], strings: m, ctor: b[1] === "." ? da : b[1] === "?" ? ua : b[1] === "@" ? ha : Yt }), s.removeAttribute(d);
        } else d.startsWith(Se) && (c.push({ type: 6, index: a }), s.removeAttribute(d));
        if (Bn.test(s.tagName)) {
          const d = s.textContent.split(Se), h = d.length - 1;
          if (h > 0) {
            s.textContent = Dt ? Dt.emptyScript : "";
            for (let m = 0; m < h; m++) s.append(d[m], ft()), Ee.nextNode(), c.push({ type: 2, index: ++a });
            s.append(d[h], ft());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Wn) c.push({ type: 2, index: a });
      else {
        let d = -1;
        for (; (d = s.data.indexOf(Se, d + 1)) !== -1; ) c.push({ type: 7, index: a }), d += Se.length - 1;
      }
      a++;
    }
  }
  static createElement(e, t) {
    const n = qe.createElement("template");
    return n.innerHTML = e, n;
  }
}
function Xe(i, e, t = i, n) {
  if (e === se) return e;
  let s = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const a = gt(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== a && (s?._$AO?.(!1), a === void 0 ? s = void 0 : (s = new a(i), s._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = s : t._$Cl = s), s !== void 0 && (e = Xe(i, s._$AS(i, e.values), s, n)), e;
}
class la {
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
    Ee.currentNode = s;
    let a = Ee.nextNode(), o = 0, r = 0, c = n[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let l;
        c.type === 2 ? l = new tt(a, a.nextSibling, this, e) : c.type === 1 ? l = new c.ctor(a, c.name, c.strings, this, e) : c.type === 6 && (l = new pa(a, this, e)), this._$AV.push(l), c = n[++r];
      }
      o !== c?.index && (a = Ee.nextNode(), o++);
    }
    return Ee.currentNode = qe, s;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class tt {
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
    e = Xe(this, e, t), gt(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== se && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ra(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && gt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(qe.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = bt.createElement(Gn(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const a = new la(s, this), o = a.u(this.options);
      a.p(t), this.T(o), this._$AH = a;
    }
  }
  _$AC(e) {
    let t = un.get(e.strings);
    return t === void 0 && un.set(e.strings, t = new bt(e)), t;
  }
  k(e) {
    Li(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, s = 0;
    for (const a of e) s === t.length ? t.push(n = new tt(this.O(ft()), this.O(ft()), this, this.options)) : n = t[s], n._$AI(a), s++;
    s < t.length && (this._$AR(n && n._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = an(e).nextSibling;
      an(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Yt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, s, a) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = a, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = g;
  }
  _$AI(e, t = this, n, s) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) e = Xe(this, e, t, 0), o = !gt(e) || e !== this._$AH && e !== se, o && (this._$AH = e);
    else {
      const r = e;
      let c, l;
      for (e = a[0], c = 0; c < a.length - 1; c++) l = Xe(this, r[n + c], t, c), l === se && (l = this._$AH[c]), o ||= !gt(l) || l !== this._$AH[c], l === g ? e = g : e !== g && (e += (l ?? "") + a[c + 1]), this._$AH[c] = l;
    }
    o && !s && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class da extends Yt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class ua extends Yt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class ha extends Yt {
  constructor(e, t, n, s, a) {
    super(e, t, n, s, a), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = Xe(this, e, t, 0) ?? g) === se) return;
    const n = this._$AH, s = e === g && n !== g || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, a = e !== g && (n === g || s);
    s && this.element.removeEventListener(this.name, this, n), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class pa {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Xe(this, e);
  }
}
const ma = { I: tt }, fa = ji.litHtmlPolyfillSupport;
fa?.(bt, tt), (ji.litHtmlVersions ??= []).push("3.3.3");
const ga = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const a = t?.renderBefore ?? null;
    n._$litPart$ = s = new tt(e.insertBefore(ft(), a), a, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
const Fi = globalThis;
let ye = class extends Ue {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ga(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return se;
  }
};
ye._$litElement$ = !0, ye.finalized = !0, Fi.litElementHydrateSupport?.({ LitElement: ye });
const ba = Fi.litElementPolyfillSupport;
ba?.({ LitElement: ye });
(Fi.litElementVersions ??= []).push("4.2.2");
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
const { I: ya } = ma, hn = (i) => i, va = (i) => i.strings === void 0, pn = () => document.createComment(""), at = (i, e, t) => {
  const n = i._$AA.parentNode, s = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const a = n.insertBefore(pn(), s), o = n.insertBefore(pn(), s);
    t = new ya(a, o, i, i.options);
  } else {
    const a = t._$AB.nextSibling, o = t._$AM, r = o !== i;
    if (r) {
      let c;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (c = i._$AU) !== o._$AU && t._$AP(c);
    }
    if (a !== s || r) {
      let c = t._$AA;
      for (; c !== a; ) {
        const l = hn(c).nextSibling;
        hn(n).insertBefore(c, s), c = l;
      }
    }
  }
  return t;
}, Te = (i, e, t = i) => (i._$AI(e, t), i), $a = {}, Hi = (i, e = $a) => i._$AH = e, wa = (i) => i._$AH, si = (i) => {
  i._$AR(), i._$AA.remove();
};
const G = Xt(class extends Qt {
  constructor(i) {
    if (super(i), i.type !== Ae.PROPERTY && i.type !== Ae.ATTRIBUTE && i.type !== Ae.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!va(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === se || e === g) return e;
    const t = i.element, n = i.name;
    if (i.type === Ae.PROPERTY) {
      if (e === t[n]) return se;
    } else if (i.type === Ae.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return se;
    } else if (i.type === Ae.ATTRIBUTE && t.getAttribute(n) === e + "") return se;
    return Hi(i), e;
  }
});
function wt(i) {
  if (!(typeof i != "number" || !Number.isFinite(i)))
    return Math.min(100, Math.max(0, i));
}
function Zn(i, e) {
  const t = { ...i };
  return e === void 0 ? delete t.background_opacity : t.background_opacity = e, t;
}
function Ui(i, e, t = 100) {
  const n = wt(i), s = n ?? t;
  return p`
    <label>Opacité du fond
      <input type="range" min="0" max="100" step="1" aria-label="Opacité du fond"
        aria-valuetext=${`${s} %`} .value=${G(String(s))}
        @input=${(a) => e(a.currentTarget.valueAsNumber)}>
      <output>${s} %</output>
    </label>
    ${n === void 0 ? g : p`
      <button type="button" @click=${() => e(void 0)}>Reprendre l’opacité d’origine</button>
    `}
  `;
}
const Jn = "important", xa = " !" + Jn, Q = Xt(class extends Qt {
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
        const a = typeof s == "string" && s.endsWith(xa);
        n.includes("-") || a ? t.setProperty(n, a ? s.slice(0, -11) : s, a ? Jn : "") : t[n] = s;
      }
    }
    return se;
  }
});
function Wi(i, e, t) {
  const n = wt(t);
  return p`
    <ha-card ?data-background-opacity=${n !== void 0} style=${Q({
    "--noctis-background-opacity": n === void 0 ? void 0 : `${n}%`
  })}>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const Bi = ce`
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

  ha-card[data-background-opacity] {
    background: color-mix(in srgb, var(--noctis-surface) var(--noctis-background-opacity), transparent);
  }

  ha-card[data-background-opacity] .viewport {
    border-color: color-mix(in srgb, var(--noctis-border) var(--noctis-background-opacity), transparent);
  }
`, Pt = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function qt(i, e) {
  const t = i.profile ?? "custom", [, n, s] = Pt[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? s] : [n, s];
}
function Kn(i, e) {
  return i === "temperature" ? e ? ["#1854ba", "#096934", "#bc2727"] : ["#599aff", "#68df81", "#ff6860"] : e ? ["#994c00", "#007268", "#8133ac"] : ["#ffc053", "#39dfc9", "#ce91ff"];
}
function Yn(i, e, t) {
  const n = qt(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((s) => Number((s * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((s) => Number((s + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function _a(i, e, t, n, s) {
  const a = Number(t), o = Yn(i, e, n);
  if (!(!t.trim() || !Number.isFinite(a) || !o))
    return Kn(e, s)[a < o[0] - 1e-9 ? 0 : a > o[1] + 1e-9 ? 2 : 1];
}
function ka(i, e, t, n) {
  const s = Yn(i, e, t.unit);
  if (!s) return;
  const [a, o] = s.map((u, d) => u < t.lo - 1e-9 || !d && u <= t.lo + 1e-9 ? 1 : u > t.hi + 1e-9 || d && u >= t.hi - 1e-9 ? 0 : 0.5 - (u - t.middle) / t.range * 0.68), [r, c, l] = Kn(e, n);
  return [{ offset: o, color: l }, { offset: o, color: c }, { offset: a, color: c }, { offset: a, color: r }];
}
const Xn = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, Qn = { temperature: "#ffb54d", humidity: "#54baff" }, es = { card: "Toute la carte", indicators: "Derrière les informations" }, ts = { overlay: "Superposées", split: "Haut et bas" };
function Aa(i) {
  if (i !== void 0) {
    if (!q(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(Xn, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(Pt, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(es, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(ts, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function is(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function ns(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function Sa(i, e, t, n, s) {
  const a = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (u, d, h) => `${(Number(d) * e / 1e3).toFixed(2)} ${(Number(h) * t / 100).toFixed(2)}`), [o, r] = a.slice(a.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: a, x: o, y: r };
  const c = s.createElementNS("http://www.w3.org/2000/svg", "path"), l = [];
  for (const u of a.match(/M[^M]+/g) ?? []) {
    c.setAttribute("d", u);
    const d = c.getTotalLength(), h = Math.min(120, Math.floor(d / 8));
    if (!h) {
      l.push(u);
      continue;
    }
    for (let m = 0; m < h; m++) {
      const b = c.getPointAtLength((m + 0.5) * d / h);
      l.push(ns(b.x, b.y, 1.35));
    }
  }
  return { trace: l.join(""), x: o, y: r };
}
function Ca(i, e, t, n, s, a) {
  const o = n * 36e5, r = t - o, c = [];
  let l = [], u = -1 / 0;
  for (const y of i) {
    if (!q(y) || typeof y.lu != "number" || !Number.isFinite(y.lu)) return "";
    const w = y.lu * 1e3;
    if (w <= u || w > t + 1) return "";
    u = w;
    const _ = typeof y.s == "string" && y.s.trim() ? Number(y.s) : NaN;
    if (!Number.isFinite(_) || !q(y.a) || y.a.unit_of_measurement !== e) {
      l = [];
      continue;
    }
    l.length || c.push(l), w <= r && (l.length = 0), l.push([Math.max(r, w), _]);
  }
  l.length && l.at(-1)[1] === s && u < t && l.push([t, s]);
  const d = c.filter((y) => y.length > 1).slice(-48);
  if (!d.length) return "";
  let h = 1 / 0, m = -1 / 0;
  for (const y of d) for (const [, w] of y)
    h = Math.min(h, w), m = Math.max(m, w);
  const b = Math.max(m - h, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  a?.({ middle: (h + m) / 2, range: b, unit: e, lo: h, hi: m });
  const v = Math.floor(144 / d.length);
  return d.map((y) => {
    const w = Math.min(y.length, v), _ = Array.from({ length: w }, ($, x) => {
      const [S, C] = y[Math.round(x * (y.length - 1) / (w - 1))], A = Math.round((S - r) / o * 1e4) / 10, z = Math.round(500 - (C - (h + m) / 2) / b * 680) / 10;
      return { x: A, y: z };
    }), f = ($) => {
      const x = _[$], S = _[$ + 1];
      return x && S && x.x < S.x ? (S.y - x.y) / (S.x - x.x) : 0;
    }, k = ($) => {
      const x = f($ - 1), S = f($);
      return x * S > 0 ? Math.sign(x) * Math.min(Math.abs(x), Math.abs(S)) : 0;
    };
    return _.map(({ x: $, y: x }, S) => {
      if (!S) return `M${$} ${x}`;
      const C = _[S - 1], A = ($ - C.x) / 3;
      return `C${(C.x + A).toFixed(2)} ${(C.y + A * k(S - 1)).toFixed(2)} ${($ - A).toFixed(2)} ${(x - A * k(S)).toFixed(2)} ${$} ${x}`;
    }).join("");
  }).join("");
}
const ei = 6e4, Ma = 120 * ei, jt = 5 * ei, ss = 5 * ei, vi = 1440 * ei, mn = /* @__PURE__ */ new WeakMap();
function fn(i, e) {
  let t = mn.get(i);
  t || mn.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function It(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return q(e) && e.readyState === 1 ? e : void 0;
}
function gn(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), s = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(s <= i.gap)) {
    i.gap = s, i.reads.clear();
    for (const a of i.listeners) a();
  }
}
function za(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const s = [];
  let a = [];
  const o = Math.ceil(i.length / 2048);
  let r = !1, c = -1 / 0;
  for (let l = 0; l < i.length; l++) {
    const u = i[l];
    if (!q(u) || typeof u.lu != "number" || !Number.isFinite(u.lu)) return { points: [], baseline: [] };
    const d = u.lu * 1e3;
    if (d <= c || d > t + 1) return { points: [], baseline: [] };
    if (c = d, d <= n) continue;
    q(u.a) && u.a.unit_of_measurement === e && fe(u.s) !== void 0 ? d <= t - jt ? a[0] = u : a.push(u) : (a = [], r = !0), (!l || l % o === 0 || l === i.length - 1) && (s.push(r ? { lu: u.lu } : u), r = !1);
  }
  return { points: s, baseline: a };
}
function Ta(i, e) {
  const { id: t, unit: n, sensor: { reads: s, gap: a } } = i, o = s.get(n), r = o && o.transport === e && o.gap === a && o.expires > Date.now() ? o : void 0, c = r?.end ?? Date.now(), l = i.hours || 2;
  if (r && (!r.started || r.hours >= l))
    return r.hours = Math.max(l, r.hours), r;
  let u = 1 / 0;
  const d = new Promise((m) => setTimeout(m, 0)).then(async () => {
    if (!h.readers || i.sensor.gap !== a || It(i.session) !== e)
      return s.get(n) === h && (r && r.expires > Date.now() ? s.set(n, r) : s.delete(n)), { points: [], baseline: [] };
    h.started = !0;
    const m = h.hours * 36e5, b = c - (r?.hours ?? 0) * 36e5, v = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(c - m).toISOString(),
      end_time: new Date(b).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), y = q(v) ? T(v, t) : void 0, w = za(Array.isArray(y) ? y : [], n, b, a);
    if (!r) return w;
    const _ = await r.entries;
    if (!_.points.length) {
      const x = w.points.filter((S) => q(S) && typeof S.lu == "number" && S.lu < b / 1e3);
      return x.length && x.push({ lu: b / 1e3 }), { points: x, baseline: [] };
    }
    const f = _.points[0], k = q(f) && typeof f.lu == "number" ? f.lu : b / 1e3, $ = w.points.filter((x) => q(x) && typeof x.lu == "number" && x.lu < Math.min(k, b / 1e3));
    return k * 1e3 > b + 1 && $.push({ lu: b / 1e3 }), { points: $.concat(_.points), baseline: _.baseline };
  }).catch(async () => r ? r.entries : { points: [], baseline: [], failed: !0 }).then((m) => (u = Date.now() + ss, h.started && setTimeout(() => {
    s.get(n) === h && s.delete(n);
  }, Math.max(0, h.expires - Date.now())), m)), h = {
    transport: e,
    gap: a,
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
  return s.set(n, h), h;
}
function fe(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Ea(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function as(i, e, t, n = NaN) {
  const s = Number.isFinite(n) && n <= i && e === t;
  return i + (s ? vi : Ma);
}
function Oa(i, e, t, n, s) {
  let a, o = -1 / 0;
  for (const l of i) {
    if (!q(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const u = l.lu * 1e3;
    if (u > n || u <= o) return;
    o = u;
    const d = q(l.a) && l.a.unit_of_measurement === e ? fe(l.s) : void 0;
    (d === void 0 || u <= n - jt) && (a = n <= as(u, d, t, s) ? d : void 0);
  }
  if (a === void 0) return;
  const r = t - a, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < c ? "steady" : r > 0 ? "up" : "down";
}
class Lt {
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
    const a = T(e?.states, t), o = a?.attributes.unit_of_measurement, r = this.source, c = e?.callWS, l = e?.connection ?? c, u = l && It(l), d = !!c && e?.connected !== !1 && !!u;
    if (r) {
      const h = T(e?.states, r.id), m = h?.attributes.unit_of_measurement, b = (d || h) && fe(te(h)) === void 0, v = (d || typeof m == "string") && m !== r.unit;
      (b || v) && gn(r.sensor, b ? h?.last_changed ?? h?.last_updated : h?.last_updated);
    } else l && t && a && fe(te(a)) === void 0 && gn(fn(l, t), a.last_changed ?? a.last_updated);
    if (!t || !e || !l || !u || !d || typeof o != "string" || !o || fe(te(a)) === void 0) {
      this.reset(), this.publish(void 0, t ? d ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (r?.id !== t || r.unit !== o || r.session !== l || r.transport !== u || r.hours !== n || r.trend !== s) {
      this.reset();
      const h = fn(l, t), m = { id: t, unit: o, session: l, transport: u, sensor: h, hass: e, hours: n, trend: s, onBreak: () => {
        m.batch = void 0, m.read = void 0, m.extended = !1, m.missed = !1, this.clearResult(!0);
      } };
      this.source = m, h.listeners.add(m.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(m);
    } else {
      const h = r.hass.states?.[t] !== a;
      if (r.hass = e, r.request?.gap !== r.sensor.gap) {
        const m = Date.parse(a?.last_updated ?? a?.last_changed ?? "");
        if (m > r.sensor.gap || !Number.isFinite(m) && h) {
          clearTimeout(this.timer), this.refresh(r);
          return;
        }
      }
      if (r.extended && r.read) {
        const m = Date.parse(a?.last_changed ?? a?.last_updated ?? "");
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
    const t = It(e.session);
    if (!t) return;
    const n = Ta(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((a) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, a - Date.now())));
    });
    const s = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== It(e.session))) {
      if (s.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * ss) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = s, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const s = e.sensor.gap, a = e.hass.states?.[e.id], o = t.points.at(-1), r = Date.parse(a?.last_changed ?? a?.last_updated ?? ""), c = q(o) && typeof o.lu == "number" && r <= o.lu * 1e3 + 1 && fe(o.s) === fe(te(a));
    e.extended = c;
    const l = `${e.hours}:${c}:${s}:${e.unit}`;
    if (!n.paths.has(l)) {
      const h = s === -1 / 0 ? t.points : t.points.filter((v) => q(v) && typeof v.lu == "number" && v.lu * 1e3 > s);
      let m;
      const b = Ca(
        h,
        e.unit,
        n.end,
        e.hours,
        c ? fe(te(a)) : void 0,
        (v) => {
          m = v;
        }
      );
      n.paths.set(l, { path: b, scale: m });
    }
    const { path: u, scale: d } = n.paths.get(l);
    (u !== this.path || d !== this.scale) && (this.path = u, this.scale = d, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = T(e.hass.states, e.id), n = fe(te(t));
    if (!e.batch) return;
    const s = t?.last_changed ?? t?.last_updated, a = t?.last_updated ?? t?.last_changed, o = Date.parse(s ?? ""), r = Ea(s, o), c = Date.parse(a ?? ""), l = Date.now(), u = c < l - vi, d = o > l || c > l || o > c || s !== void 0 && !Number.isFinite(o) || a !== void 0 && !Number.isFinite(c), h = e.sensor.gap, m = e.batch.baseline;
    let b = 0, v = m.length;
    for (; b < v; ) {
      const C = Math.floor((b + v) / 2), A = m[C];
      q(A) && typeof A.lu == "number" && A.lu * 1e3 <= l - jt ? b = C + 1 : v = C;
    }
    const y = m[b - 1], w = q(y) && typeof y.lu == "number" ? y.lu * 1e3 : -1 / 0, _ = n !== void 0 && !u && !d && !(c <= h), f = !_ || w <= h ? void 0 : Oa([y], e.unit, n, l, r);
    this.publish(f, f ? "" : u ? "Mesure périmée." : d ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const k = m[b], $ = q(k) && typeof k.lu == "number" ? k.lu * 1e3 + jt : 1 / 0, x = f && n !== void 0 && q(y) ? Math.floor(as(w, fe(y.s), n, r)) + 1 : 1 / 0, S = Math.min($, x, Number.isFinite(c) ? c + vi + 1 : 1 / 0);
    _ && S > l && Number.isFinite(S) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(S - l)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
function bn(i) {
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
function qa(i, e, t, n) {
  const s = T(i?.states, typeof e == "string" ? e : void 0), a = Rt(te(s)), o = s?.attributes.unit_of_measurement;
  return a === void 0 ? void 0 : {
    value: t.format(a),
    unit: typeof o == "string" ? o : n
  };
}
const Ia = {
  night: { label: "Nuit", icon: "mdi:shield-moon-outline" },
  armed: { label: "Normale", icon: "mdi:shield-check-outline" },
  disarmed: { label: "Désactivée", icon: "mdi:shield-off-outline" },
  triggered: { label: "Déclenchée", icon: "mdi:shield-alert-outline" },
  pending: { label: "Transition", icon: "mdi:shield-sync-outline" },
  unavailable: { label: "Indisponible", icon: "mdi:shield-question-outline" }
};
function Na(i, e) {
  const t = te(T(i?.states, typeof e == "string" ? e : void 0));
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
  return { status: n, ...Ia[n] };
}
const Ra = ce`
  :host {
    --header-row: var(--row-height, var(--ha-section-grid-row-height, 56px));
    --header-gap: var(--row-gap, var(--ha-section-grid-row-gap, 8px));
    --noctis-intrinsic-height: calc(3 * var(--header-row) + 2 * var(--header-gap));
    --header-text: #e6ecf2;
    --header-label: #b7c5d2;
    --header-divider: #344755;
    --header-radius: 12px;
    color: var(--header-text);
    font-family: var(--primary-font-family, system-ui, sans-serif);
  }

  ha-card, ha-card[data-background-opacity], .viewport, ha-card[data-background-opacity] .viewport {
    background: transparent;
    border: 0;
    border-radius: 0;
    color: inherit;
  }

  .viewport {
    container: header-card / inline-size;
    display: grid;
    grid-template-rows: minmax(0, 1fr) min(100%, calc(2 * var(--header-row) + var(--header-gap))) minmax(0, 1fr);
  }

  .viewport:has(> .banner[data-tall]) {
    grid-template-rows: 0 minmax(0, 1fr) var(--header-row);
  }

  .banner, .ribbon, .clock, .metrics, .metric, .alarm {
    min-inline-size: 0;
    min-block-size: 0;
  }

  .banner {
    grid-row: 2;
    box-sizing: border-box;
    container: banner / size;
    border: 1px solid #2a3d4c;
    border-radius: var(--header-radius);
    background: linear-gradient(105deg, #121e28, #101a23);
  }

  .banner[data-tall] {
    margin-block-end: var(--header-gap);
  }

  ha-card[data-background-opacity] .banner:not([data-transparent]) {
    border-color: color-mix(in srgb, #2a3d4c var(--noctis-background-opacity), transparent);
    background: linear-gradient(105deg,
      color-mix(in srgb, #121e28 var(--noctis-background-opacity), transparent),
      color-mix(in srgb, #101a23 var(--noctis-background-opacity), transparent));
  }

  .banner[data-transparent] {
    background: transparent;
    border-color: transparent;
  }

  .banner:is([data-transparent], [data-light-ink]) {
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
  .banner[data-light-ink] .temperature-trend[data-trend="up"] { color: #854d14; }
  .banner[data-light-ink] .temperature-trend[data-trend="down"] { color: #215489; }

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

  .banner[data-light-ink] [data-tone="temperature"] { --value-color: #185f3f; }
  .banner[data-light-ink] [data-tone="humidity"] { --value-color: #6a3b8c; }
  .banner[data-light-ink] [data-tone="power"] dt ha-icon { color: #854d14; }
  .banner[data-light-ink] .alarm { --status-color: #445664; }
  .banner[data-light-ink] .alarm[data-status="night"] { --status-color: #594186; }
  .banner[data-light-ink] .alarm[data-status="armed"] { --status-color: #185f3f; }
  .banner[data-light-ink] .alarm[data-status="pending"] { --status-color: #854d14; }
  .banner[data-light-ink] .alarm[data-status="triggered"] { --status-color: #982c39; }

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
    grid-row: 3;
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
    padding: 2px 8px;
    font-size: 12px;
    line-height: 1.2;
    white-space: nowrap;
  }

  .banner[data-tall] + .ribbon .notice { padding-block: 4px; }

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
`, yn = 6e4, Da = {
  up: { icon: "mdi:arrow-top-right", label: "Tendance en hausse" },
  down: { icon: "mdi:arrow-bottom-right", label: "Tendance en baisse" },
  steady: { icon: "mdi:arrow-right", label: "Tendance stable" }
}, Pa = [
  { key: "temperature_entity", label: "Intérieur", short: "Int.", icon: "mdi:thermometer", tone: "temperature", unit: "°C" },
  { key: "humidity_entity", label: "Humidité", short: "HR", icon: "mdi:water-outline", tone: "humidity", unit: "%" },
  { key: "power_entity", label: "Linky", short: "Linky", icon: "mdi:lightning-bolt-outline", tone: "power", unit: "W" }
];
class ja extends ye {
  static styles = [Bi, Ra];
  static getConfigElement() {
    return document.createElement(bi);
  }
  static getStubConfig() {
    return { type: `custom:${Ye}` };
  }
  config = {};
  homeAssistant;
  formats = bn(void 0);
  localeKey = "";
  clockTimer;
  temperatureTrend = new Lt(() => this.requestUpdate());
  setConfig(e) {
    this.config = q(e) ? e : {}, this.syncTemperatureTrend(), this.requestUpdate();
  }
  set hass(e) {
    this.homeAssistant = e;
    const t = e?.locale, n = [t?.language, t?.time_format, t?.time_zone, e?.config?.time_zone].join("|");
    this.localeKey !== n && (this.formats = bn(e), this.localeKey = n), this.syncTemperatureTrend(), this.requestUpdate();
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
    window.clearTimeout(this.clockTimer), this.requestUpdate(), this.clockTimer = window.setTimeout(this.refreshClock, yn - Date.now() % yn);
  };
  render() {
    const e = /* @__PURE__ */ new Date(), t = this.formats.date.format(e), n = this.homeAssistant, s = Na(n, this.config.alarm_entity), a = Ks(this.config.notifications, n), o = this.config.grid_options, r = q(o) && typeof o.columns == "number", c = q(o) && o.rows === 4, l = wt(this.config.background_opacity), u = (l ?? (this.config.show_background === !1 ? 0 : 100)) === 0;
    return Wi("Noctis En-tête", p`
      <header class="banner" ?data-transparent=${u} ?data-tall=${c}
        ?data-light-ink=${n?.themes?.darkMode === !1 && (u || (l ?? 100) <= 55)}
        ?data-resized=${r}>
        <div class="band-content">
          <div class="clock">
            <time datetime=${e.toISOString()}>${this.formats.clock.formatToParts(e).map(
      ({ type: d, value: h }) => d === "dayPeriod" ? p`<span class="period">${h}</span>` : h
    )}</time>
            <span class="date" title=${t}>${t}</span>
          </div>
          <dl class="metrics">
            ${Pa.map(({ key: d, label: h, short: m, tone: b, icon: v, unit: y }) => {
      const w = b === "temperature" ? this.formats.temperature : this.formats.measure, _ = qa(
        n,
        this.config[d],
        w,
        b === "temperature" ? n?.config?.unit_system?.temperature ?? y : y
      ), f = b === "temperature" && _ ? this.temperatureTrend.direction : void 0, k = f ? Da[f] : void 0;
      return p`
                <div class="metric" data-tone=${b}>
                  <dt><ha-icon .icon=${v} aria-hidden="true"></ha-icon>
                    <span class="label">${h}</span><span class="short" aria-hidden="true">${m}</span>
                    ${k ? p`<ha-icon class="temperature-trend" data-trend=${f}
                      .icon=${k.icon} title=${k.label} aria-hidden="true"></ha-icon>` : g}
                  </dt>
                  <dd title=${_ ? `${_.value} ${_.unit}`.trim() : "Indisponible"}>
                    ${_ ? p`<span class="value">${_.value}</span><small>${_.unit}</small>` : p`<span aria-hidden="true">—</span><span class="visually-hidden">Indisponible</span>`}
                    ${k ? p`<span class="visually-hidden">${k.label}</span>` : g}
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
        ${a.length ? p`
          <ul class="notices" aria-label="Notifications" tabindex="0">
            ${a.map((d) => p`<li class="notice"><ha-icon .icon=${"mdi:bell-outline"} aria-hidden="true"></ha-icon>${d}</li>`)}
          </ul>` : g}
      </div>
    `, l);
  }
}
class La extends ye {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = ce`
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
    super(), this.config = { type: `custom:${Ye}` };
  }
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, Ri(this, n);
  }
  get notifications() {
    const e = this.config.notifications;
    return Array.isArray(e) ? e.filter(q) : [];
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
        [n]: a ? Rt(s) ?? "" : s
      }
    });
  }
  entityPicker(e, t, n, s, a) {
    return p`<ha-selector data-field=${e} .hass=${this.hass} .label=${t}
      .selector=${{ entity: a ? { filter: [{ domain: a }] } : {} }} .value=${n}
      @value-changed=${(o) => {
      o.stopPropagation(), s(typeof o.detail.value == "string" && o.detail.value || void 0);
    }}></ha-selector>`;
  }
  renderNotification(e, t) {
    const { entity: n, operator: s, value: a } = Ln(e.condition);
    return p`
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
            ${Object.entries(Zs).map(([o, r]) => p`<option value=${o} ?selected=${o === s}>${r}</option>`)}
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
    return p`
      <div class="fields">
        ${Gs.map(({ key: e, label: t, domain: n }) => this.entityPicker(e, t, this.config[e], (s) => this.updateConfig(e, s), n))}
      </div>
      ${Ui(
      this.config.background_opacity,
      (e) => this.updateConfig("background_opacity", e),
      this.config.show_background === !1 ? 0 : 100
    )}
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
const Qe = "noctis-laundry-card", $i = "noctis-laundry-card-editor", Ne = ["wash", "rinse", "spin", "dry"], Vi = [...Ne, "running", "paused", "ready", "finished", "unload"], Ft = {
  wash: "Lavage",
  rinse: "Rinçage",
  spin: "Essorage",
  dry: "Séchage",
  running: "En cours",
  paused: "En pause",
  ready: "Au repos",
  finished: "Cycle terminé",
  unload: "À vider"
}, os = { washer: "Lave-culotte", dryer: "Sèche-culotte" }, rs = {
  show_appliances: "Illustrations des machines",
  animate: "Animer les hublots"
}, cs = {
  night: "Cozy de nuit",
  original: "Cozy d’origine",
  slate: "Ardoise et bois",
  nocturne: "Buanderie nocturne",
  none: "Aucun fond"
}, wi = {
  auto: "Automatique",
  minutes: "Minutes",
  seconds: "Secondes",
  hours: "Heures",
  days: "Jours",
  milliseconds: "Millisecondes",
  microseconds: "Microsecondes",
  clock: "Durée (H:MM:SS)",
  timestamp: "Date de fin (ISO 8601)"
}, ls = { auto: "Automatique", below: "Sous les machines", beside: "À côté des machines" }, ds = { dark: "Neutre foncé", light: "Neutre clair" }, us = { none: "Aucun suivi", signal: "Signal de vidage", door: "Capteur de porte" };
function we(i) {
  if (typeof i != "string") return;
  const e = i.trim().toLowerCase();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const xi = {
  wash: ["wash", "washing", "lavage", "prewash", "pre_wash"],
  rinse: ["rinse", "rinsing", "rinçage"],
  spin: ["spin", "spinning", "essorage"],
  dry: ["dry", "drying", "séchage"],
  running: ["run", "running", "active", "in_progress", "en cours"],
  paused: ["pause", "paused", "en pause"],
  ready: ["idle", "ready", "prête"],
  finished: ["finish", "finished", "complete", "completed", "terminé"],
  unload: []
}, hs = new Map(Vi.flatMap(
  (i) => xi[i].map((e) => [e, i])
));
function Fa(i) {
  const e = we(i);
  return e === void 0 ? void 0 : hs.get(e);
}
function Le(i, e) {
  if (i === void 0) return;
  const t = typeof i == "string" ? { entity: i } : i;
  if (!q(t) || typeof t.entity != "string" || !/^\w+\.\w+$/.test(t.entity.trim()))
    throw new Error(`${e} : indiquer une entité Home Assistant.`);
  if (t.attribute !== void 0 && (typeof t.attribute != "string" || !t.attribute.trim()))
    throw new Error(`${e}.attribute : indiquer un nom d’attribut.`);
  return { entity: t.entity.trim(), attribute: t.attribute?.trim() };
}
function Ha(i, e) {
  const t = /* @__PURE__ */ new Map();
  if (i === void 0) return hs;
  if (!q(i)) throw new Error(`${e} : indiquer les correspondances d’états.`);
  for (const [n, s] of Object.entries(i)) {
    const a = Vi.find((o) => o === n);
    if (!a || !Array.isArray(s))
      throw new Error(`${e}.${n} : utiliser une liste pour un état reconnu.`);
    for (const o of s) {
      const r = we(o);
      if (!r || t.has(r))
        throw new Error(`${e}.${n} : chaque valeur doit être disponible et associée une seule fois.`);
      t.set(r, a);
    }
  }
  return t;
}
function vn(i, e) {
  if (!q(i)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = Le(i.remaining, `${e}.remaining`), n = Le(i.unload, `${e}.unload`), s = Le(i.door, `${e}.door`);
  if (s && (!s.entity.startsWith("binary_sensor.") || s.attribute))
    throw new Error(`${e}.door : choisir un capteur binaire de porte sans attribut.`);
  const a = q(i.remaining) ? i.remaining.format : void 0, o = dt(wi, a, "minutes", `${e}.remaining.format`);
  return {
    device: typeof i.device == "string" && i.device.trim() || void 0,
    status: Le(i.status, `${e}.status`),
    phase: Le(i.phase, `${e}.phase`),
    unload: n,
    door: s,
    unloadMode: dt(us, i.unload_mode, n ? "signal" : s ? "door" : "none", `${e}.unload_mode`),
    remaining: t && { ...t, format: o },
    estimatedEnd: Le(i.estimated_end, `${e}.estimated_end`),
    states: Ha(i.states, `${e}.states`)
  };
}
function dt(i, e, t, n) {
  if (e === void 0) return t;
  if (typeof e != "string" || !Object.hasOwn(i, e))
    throw new Error(`${n} : choisir une des valeurs ${Object.keys(i).join(", ")}.`);
  return e;
}
function ut(i) {
  if (!q(i)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of [...Object.keys(rs), "show_background"])
    if (i[e] !== void 0 && typeof i[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    washer: vn(i.washer ?? {}, "washer"),
    dryer: vn(i.dryer ?? {}, "dryer"),
    animate: i.animate !== !1,
    background: dt(cs, i.background, i.show_background === !1 ? "none" : "slate", "background"),
    backgroundOpacity: wt(i.background_opacity),
    showAppliances: i.show_appliances !== !1,
    readyLabel: (typeof i.ready_label == "string" ? i.ready_label.trim() : "") || Ft.ready,
    infoPosition: dt(ls, i.info_position, "auto", "info_position"),
    finish: dt(ds, i.finish, "dark", "finish")
  };
}
const Gi = ce`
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
`, At = 6e4, Ua = {
  min: "minutes",
  s: "seconds",
  h: "hours",
  d: "days",
  ms: "milliseconds",
  μs: "microseconds",
  µs: "microseconds"
}, Wa = {
  minutes: 1,
  seconds: 1 / 60,
  hours: 60,
  days: 1440,
  milliseconds: 1 / 6e4,
  microseconds: 1 / 6e7
};
function xe(i, e) {
  const t = T(i, e?.entity), n = te(t);
  if (!(!n || /^(unknown|unavailable)$/i.test(n)))
    return e?.attribute ? T(t?.attributes, e.attribute) : n;
}
function Ht(i) {
  return typeof i == "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(i) ? Date.parse(i) : NaN;
}
function xt(i, e) {
  const t = T(i?.states, e.entity);
  if (!e.attribute) {
    if ((t?.attributes.device_class ?? T(i?.entities, e.entity)?.device_class) === "timestamp") return "timestamp";
    const a = t?.attributes.unit_of_measurement, o = typeof a == "string" ? T(Ua, a.trim()) : void 0;
    if (o) return o;
  }
  const n = xe(i?.states, e);
  if (Number.isFinite(Ht(n))) return "timestamp";
  if (typeof n == "string" && /^\d+:[0-5]\d:[0-5]\d$/.test(n)) return "clock";
}
function Ba(i, e) {
  if (e === "clock") {
    const s = typeof i == "string" && /^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/.exec(i.trim());
    if (!s || s[1] && Number(s[2]) >= 60) return;
    const a = Number(s[1] ?? 0) * 60 + Number(s[2]) + Number(s[3]) / 60;
    return Number.isSafeInteger(Math.ceil(a)) ? a : void 0;
  }
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d+(?:\.\d+)?$/.test(i.trim()) ? Number(i) : NaN, n = t * Wa[e];
  return t >= 0 && Number.isSafeInteger(Math.ceil(n)) ? n : void 0;
}
function Va(i, e, t) {
  const n = Ht(xe(i?.states, e));
  return n > t ? n : void 0;
}
function Ga(i, e, t, n) {
  const s = xe(i?.states, e), a = e.format === "auto" ? xt(i, e) : e.format;
  if (!a) return {};
  if (a !== "timestamp") {
    const c = Ba(s, a);
    if (c === void 0) return {};
    const l = T(i?.states, e.entity), u = JSON.stringify([e.entity, e.attribute, a]), d = n?.duration?.key === u ? n.duration : void 0, h = Ht(e.attribute ? l?.last_updated : l?.last_changed), m = d?.minutes === c;
    let b = h;
    m && (e.attribute || !Number.isFinite(h)) && Number.isFinite(d.measuredAt) && (b = d.measuredAt), !Number.isFinite(b) && d && !m && (b = t), n && (n.duration = { key: u, minutes: c, measuredAt: b });
    const v = b + c * At;
    return {
      minutes: Math.ceil(c),
      end: b <= t && v > t && Number.isFinite(new Date(v).getTime()) ? v : void 0
    };
  }
  const o = Ht(s);
  if (!Number.isFinite(o)) return { isTimestamp: !0 };
  const r = Math.max(0, o - t);
  return {
    isTimestamp: !0,
    minutes: Math.ceil(r / At),
    end: r ? o : void 0,
    refreshIn: r ? r % At || At : void 0
  };
}
function Za(i, e) {
  const t = e?.locale?.language || "fr", n = e?.locale?.time_zone === "local" ? void 0 : e?.config?.time_zone, s = e?.locale?.time_format, a = s === "12" || s !== "24" && new Intl.DateTimeFormat(s === "system" ? void 0 : t, { hour: "numeric" }).resolvedOptions().hour12, o = new Intl.DateTimeFormat(t, {
    hour: a ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: a ? "h12" : "h23",
    timeZone: n
  }), r = new Intl.DateTimeFormat(t, { dateStyle: "full", timeZone: n }), c = o.format(i);
  return { time: t.split("-")[0].toLowerCase() === "fr" ? c.replace(/^0?(\d{1,2})\s*[:h]\s*(\d{2})/, "$1h$2") : c, date: r.format(i) };
}
const Ja = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, Ka = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, Ya = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, Xa = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, ai = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, St = /\b(?:phase|progress|progression|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, oi = /\b(?:cycle|programme?|program|laundry job)\b/, ri = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, Qa = /\b(?:estimated end|expected end|estimated finish|estimated completion|finish time|finish at|finishes at|end time|end at|completion time|expected completion|fin estimee|fin prevue|heure de fin|fin de cycle|fin du cycle)\b/, $n = /\b(?:last|previous|derniere|dernier|debut|start)\b/, ci = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, eo = /\b(?:door|porte|contact)\b/, li = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, to = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, io = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function ht(i) {
  return typeof i == "string" ? i.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function Ct(i, e) {
  return e.some((t) => {
    const n = ht(t);
    return Ja.test(n) || !Xa.test(n) && (i === "washer" ? Ka : Ya).test(n);
  });
}
function ps(i, e) {
  const t = T(i?.entities, e), s = T(i?.states, e)?.attributes ?? {}, a = e.split(".", 1)[0], o = [e.slice(a.length + 1), t?.name, t?.translation_key, s.friendly_name];
  return { entry: t, attributes: s, domain: a, name: o };
}
function _i(i, e) {
  const { entry: t, attributes: n, domain: s, name: a } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(s)) return !1;
  const o = a.map(ht).join(" "), r = Object.keys(n).map(ht), c = n.device_class ?? t?.device_class;
  if (i === "door")
    return s === "binary_sensor" && (c === "door" || c === "opening" || c === "window");
  const l = Array.isArray(n.options) && n.options.some((u) => to.test(ht(u)));
  return i === "estimated_end" ? s === "sensor" && Qa.test(o) && !$n.test(o) && !li.test(o) : i === "remaining" ? r.some((u) => ri.test(u)) ? !0 : li.test(o) ? !1 : ri.test(o) || s === "timer" && oi.test(o) || (c === "duration" || c === "timestamp" || io.test(String(n.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(o) && !$n.test(o) : i === "unload" ? r.some((u) => ci.test(u)) || ci.test(o) : li.test(o) || ri.test(o) || ci.test(o) ? !1 : i === "phase" ? l || St.test(o) || r.some((u) => St.test(u)) || oi.test(o) && ai.test(o) && s === "sensor" : l || ai.test(o) || St.test(o) || oi.test(o) || r.some((u) => St.test(u) || ai.test(u));
}
function ms(i, e, t) {
  const n = [.../* @__PURE__ */ new Set([...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])].map((u) => ({ id: u, ...ps(i, u) })), s = new Set(n.filter(({ entry: u, name: d }) => u?.device_id && Ct(e, d)).map(({ entry: u }) => u.device_id)), a = Object.entries(i?.devices ?? {}).flatMap(([u, d]) => !d || d.entry_type === "service" ? [] : !s.has(u) && !Ct(e, [d.name_by_user, d.name, d.model, d.model_id]) ? [] : [u]), o = new Set(a), r = ({ entry: u, name: d }) => t ? u?.device_id === t : u?.device_id ? o.has(u.device_id) : Ct(e, d), c = n.filter(r), l = () => {
    const u = T(i?.devices, t)?.area_id;
    return n.filter((d) => {
      if (!_i("door", d)) return !1;
      if (r(d)) return !0;
      const h = T(i?.devices, d.entry?.device_id), m = d.entry?.area_id || h?.area_id;
      return m ? m === u : [...d.name, h?.name_by_user, h?.name].some((b) => eo.test(ht(b)) && Ct(e, [b]));
    }).map(({ id: d }) => d);
  };
  return {
    devices: a,
    entities: (u) => u === "door" ? l() : c.filter((d) => _i(u, d) && (u !== "estimated_end" || xt(i, { entity: d.id }) === "timestamp")).map(({ id: d }) => d)
  };
}
function no(i, e) {
  const t = new Set([e.status, e.phase, e.remaining].flatMap((a) => {
    const o = T(i?.entities, a?.entity)?.device_id;
    return o ? [o] : [];
  })), n = e.device ?? (t.size === 1 ? t.values().next().value : void 0);
  if (!n) return;
  const s = Object.entries(i?.entities ?? {}).flatMap(([a, o]) => o?.device_id === n && _i("estimated_end", ps(i, a)) && xt(i, { entity: a }) === "timestamp" ? [{ entity: a }] : []);
  return s.length === 1 ? s[0] : void 0;
}
function Ut(i, e) {
  const t = we(e);
  return t ? i.states.get(t) : void 0;
}
function We(i, e) {
  const t = T(i, e?.entity);
  return Date.parse((e?.attribute ? t?.last_updated : t?.last_changed) ?? "");
}
function fs(i, e) {
  return we(xe(i, e))?.normalize("NFD").replace(/\p{M}/gu, "");
}
function so(i, e, t) {
  const n = Ut(i, xe(e, i.status)), s = Ut(i, xe(e, i.phase)), a = We(e, i.status), o = [
    n === "finished" || n === "unload" ? i.status : void 0,
    s === "finished" && (n !== "running" || We(e, i.phase) >= a) ? i.phase : void 0
  ].flatMap((c) => c && !c.attribute ? [We(e, c)] : []);
  if (i.unloadMode === "signal" && i.unload && !i.unload.attribute && fs(e, i.unload) === "termine") {
    const c = We(e, i.unload);
    if (Number.isFinite(c) && c <= t) return c;
  }
  const r = o.filter((c) => Number.isFinite(c) && c <= t);
  return r.length ? Math.min(...r) : void 0;
}
function gs(i, e) {
  if (i === void 0 || !Number.isFinite(i) || i > e) return { state: "unload" };
  const t = e - i;
  return { state: "unload", completedAt: i, elapsed: Math.floor(t / 6e4), refreshIn: 6e4 - t % 6e4 };
}
function ao(i, e) {
  const t = Ut(i, xe(e, i.status));
  if (!t) return "unavailable";
  const n = Ut(i, xe(e, i.phase)), s = t === "running" && n === "finished" && We(e, i.phase) >= We(e, i.status);
  if (t === "running" && !s)
    return Ne.find((o) => o === n) ?? "running";
  const a = s || t === "ready" && n === "finished" ? "finished" : t;
  if (a !== "ready" && a !== "unload" && a !== "finished") return a;
  if (i.unloadMode === "signal" && i.unload) {
    const o = fs(e, i.unload);
    return o === "on" || o === "termine" ? "unload" : o === "off" || o === "vide" ? "ready" : o === "en cours" ? a === "finished" ? "finished" : "running" : a === "finished" ? "finished" : "unavailable";
  }
  return a;
}
function oo(i, e, t = Date.now(), n) {
  const s = e?.connected === !1 ? "unavailable" : ao(i, e?.states);
  if (s === "unload" || s === "finished" && i.unloadMode === "door") {
    const u = so(i, e?.states, t);
    if (s === "unload") return gs(u, t);
    if (u !== void 0) return { state: s, completedAt: u };
  }
  if (s !== "running" && !Ne.some((u) => u === s)) return { state: s };
  const a = i.remaining ? Ga(e, i.remaining, t, n) : {}, o = i.estimatedEnd ?? (a.isTimestamp ? void 0 : no(e, i)), r = Va(e, o, t) ?? a.end, c = a.isTimestamp && a.minutes === 0 ? void 0 : a.minutes, l = Math.min(a.refreshIn ?? 1 / 0, r === void 0 ? 1 / 0 : r - t);
  return {
    state: s,
    ...c !== void 0 ? { minutes: c } : {},
    ...r !== void 0 ? { end: r } : {},
    ...Number.isFinite(l) ? { refreshIn: l } : {}
  };
}
function wn(i) {
  return i < 60 ? `${i} min` : `${Math.floor(i / 60)}h${String(i % 60).padStart(2, "0")}`;
}
const ro = ce`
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
    opacity: var(--noctis-background-opacity, 100%);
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

  ha-card[data-background-opacity] { background: transparent; }
  ha-card[data-background-opacity] .band {
    background: color-mix(in srgb, var(--noctis-surface) var(--noctis-background-opacity), transparent);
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
  :host([noctis-light-theme]) .band[data-faint-background]:has(.backdrop) .machine-name {
    color: var(--noctis-text);
    text-shadow: 0 0 2px #fff;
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
`, co = 2880 * 60, ct = 1e-6;
function lo(i) {
  return ["status", "phase", "door"].flatMap((e) => {
    const t = i[e];
    return t ? [{ signal: e, source: t }] : [];
  });
}
function uo(i) {
  if (typeof i != "string") return;
  const e = Date.parse(i);
  if (!Number.isFinite(e)) return;
  const t = i.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1];
  return t ? Math.floor(e / 1e3) + +`0.${t}` : e / 1e3;
}
function ho(i, e, t, n, s) {
  if (!Array.isArray(i) || i.length === 0 || i.length > 2e4) return;
  const a = [];
  for (const o of i) {
    if (!q(o) || typeof o.s != "string" || typeof o.lu != "number" || !Number.isFinite(o.lu) || o.lu < n - ct || o.lu > s + ct) return;
    const r = q(o.a) ? o.a : void 0;
    if (t.attribute && !r && we(o.s)) return;
    const c = !t.attribute && typeof o.lc == "number" ? o.lc : o.lu;
    if (!Number.isFinite(c) || c > o.lu + ct) return;
    const l = we(t.attribute && we(o.s) ? T(r, t.attribute) : o.s);
    a.push({
      signal: e,
      state: l,
      at: Math.max(c, n),
      recorded: !0,
      boundary: c <= n + ct,
      updatedAt: o.lu
    });
  }
  return a;
}
function po(i, e, t, n) {
  const s = q(i) ? i : void 0, a = e.map(({ signal: o, source: r }) => ho(T(s, r.entity), o, r, t, n));
  return {
    events: a.flatMap((o) => o ?? []),
    complete: a.every((o, r) => !!o || e[r].signal === "phase")
  };
}
function ki(i) {
  return i === "running" || Ne.some((e) => e === i);
}
function di(i) {
  return ki(i) || i === "paused";
}
function mo(i) {
  const e = (t) => (t.boundary ? 0 : 2) + Number(t.recorded);
  return [...i].sort((t, n) => t.at - n.at || e(n) - e(t));
}
function fo(i, e, t) {
  const n = mo(e), s = {}, a = (d) => d?.state ? i.states.get(d.state) : void 0;
  let o, r, c = -1 / 0, l = !1, u = 0;
  for (; u < n.length; ) {
    const d = n[u].at, h = { ...s }, m = {};
    for (; u < n.length && n[u].at === d; u++) {
      const S = n[u], C = m[S.signal];
      C ? C.recorded === S.recorded && C.boundary === S.boundary && C.state !== S.state && (m[S.signal] = { ...C, state: void 0 }) : m[S.signal] = S;
    }
    Object.assign(s, m);
    const b = a(s.status), v = a(s.phase), y = a(h.status) !== b, w = a(h.phase) !== v;
    (y && di(b) && !di(a(h.status)) || o && ki(b) && w && ki(v)) && (o = void 0), (m.status && !m.status.state || m.phase && h.phase?.state && !m.phase.state) && (c = d, l = !1), l ||= [m.status, m.phase].some((S) => S?.recorded && di(a(S)));
    const _ = m.status && y && (b === "finished" || b === "unload") ? m.status : m.phase && w && v === "finished" ? m.phase : void 0, f = !!(_?.recorded && !_.boundary && b && l);
    _ && (!o || !o.recorded && f) && (o = { at: d, recorded: f, opened: !1 }, f && (l = !1));
    const k = m.door, $ = r && (r.updatedAt ?? r.at), x = k?.recorded && r?.state === "off" && $ !== void 0 && $ >= c && $ <= d;
    o && t && o.recorded && b && k && !k.boundary && d > o.at && k.state === "on" && h.door?.state === "off" && x && (o.opened = !0), k?.recorded && (r = k);
  }
  return o;
}
const xn = [0, 1500, 6e3, 3e4];
class go {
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
      d !== this.key && (this.suspend(), this.key = d, this.sources = d ? lo(e) : []);
    }
    if (e.unloadMode !== "door") return n;
    if (!this.key) return n === "ready" ? "unavailable" : n === "finished" ? "unload" : n;
    if (!t || t.connected === !1)
      return this.hass && this.suspend(), n;
    t.connection !== this.session && (this.suspend(), this.session = t.connection), this.hass = t, this.state = n, this.changed = s;
    const a = Date.now() / 1e3, o = n === "running" || n === "paused" || Ne.some((d) => d === n);
    o && (this.pendingSince = void 0, this.openedAt = void 0);
    let r;
    const c = this.sources.map(({ signal: d, source: h }) => {
      const m = T(t.states, h.entity), b = uo(h.attribute ? m?.last_updated : m?.last_changed);
      return {
        signal: d,
        state: we(xe(t.states, h)),
        stamp: b !== void 0 && b <= a + 5 ? b : void 0
      };
    }), l = JSON.stringify(c);
    if (l !== this.signature) {
      this.signature = l, this.invalidate();
      for (const { signal: h, state: m, stamp: b } of c) {
        const v = this.last.get(h), y = b ?? a;
        if (v && v.state === m && (v.at === y || b === void 0)) continue;
        h === "door" && m === "on" && b !== void 0 && v && v.state !== "on" && (!v.stamped || v.at < b) && (r = b);
        const w = { signal: h, state: m, at: y, recorded: !1, boundary: !1, stamped: b !== void 0 };
        this.live.push(w), this.last.set(h, w);
      }
      this.live = this.live.slice(-256);
      const d = c.some(({ signal: h, state: m, stamp: b }) => h !== "door" && b !== void 0 && !!m && ["finished", "unload"].includes(e.states.get(m) ?? ""));
      n === "unload" || n === "finished" ? this.untimedEnd ||= !d : n !== "ready" && n !== "unavailable" && (this.untimedEnd = !1), this.replay();
    }
    if (o) return n;
    const u = c.reduce((d, { signal: h, state: m, stamp: b }) => h !== "door" && b !== void 0 && m && ["finished", "unload"].includes(e.states.get(m) ?? "") ? Math.max(d, b) : d, this.end?.at ?? -1 / 0);
    return this.openedAt !== void 0 && u > this.openedAt && (this.openedAt = void 0, this.pendingSince = void 0), r !== void 0 && this.pendingSince !== void 0 && r > Math.max(this.pendingSince, u) && (this.openedAt = r), this.schedule(), this.openedAt !== void 0 ? "ready" : this.end?.opened && n !== "unavailable" ? (this.pendingSince = void 0, "ready") : this.end || this.untimedEnd || n === "finished" || n === "unload" ? (this.pendingSince ??= a, "unload") : (this.pendingSince = void 0, n === "ready" && !this.currentCycleMatches ? "unavailable" : n);
  }
  replay() {
    this.config && (this.end = fo(this.config, [...this.history?.events ?? [], ...this.live], this.history?.complete ?? !1), this.recordedCycleMatches = this.matchesCurrentCycle(), this.end?.opened && !this.recordedCycleMatches && (this.end.opened = !1));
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
    if (this.busy || this.timer !== void 0 || !this.hass?.callWS || this.attempts >= xn.length || this.state === "unavailable" || this.end?.opened || !this.end && !this.untimedEnd && this.state !== "ready" && this.state !== "finished" && this.state !== "unload" || this.attempts && this.currentCycleMatches && !this.end && !this.untimedEnd && this.state !== "finished" && this.state !== "unload") return;
    const e = Math.max(xn[this.attempts], this.lastRequest + 1e3 - performance.now());
    this.timer = window.setTimeout(() => {
      this.timer = void 0, this.load();
    }, e);
  }
  async load() {
    const e = this.hass;
    if (!e?.callWS) return;
    this.busy = !0, this.attempts++, this.lastRequest = performance.now();
    const t = this.generation, n = this.sources, s = Date.now(), a = s - co * 1e3;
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
        new Promise((c, l) => {
          o = window.setTimeout(() => l(new Error("Recorder timeout")), 8e3);
        })
      ]);
      if (t === this.generation) {
        const c = po(r, n, a / 1e3, s / 1e3);
        (c.complete || !this.history?.complete) && (this.history = c), this.replay();
      }
    } catch {
    } finally {
      window.clearTimeout(o), this.busy = !1, t === this.generation && this.changed?.(), this.schedule();
    }
  }
}
function bo(i, e, t) {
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
function yo(i, e, t) {
  if (e.unloadMode === "door" && t !== void 0) return `recorder:${t}`;
  const n = [e.status, e.phase, e.unloadMode === "signal" ? e.unload : void 0].map((s) => {
    const a = T(i.states, s?.entity);
    if (!a || a.state === "unknown" || a.state === "unavailable") return;
    const o = s?.attribute ? a.last_updated : a.last_changed;
    return o && Number.isFinite(Date.parse(o)) ? o : void 0;
  });
  return n.some(Boolean) ? JSON.stringify(n) : t === void 0 ? void 0 : String(t);
}
class vo {
  key;
  cycle;
  confirmed = !1;
  confirmedAt;
  wasActive = !1;
  update(e, t, n, s, a) {
    const o = bo(e, t, n), r = s === "unload" ? yo(e, n, a) : void 0, c = s === "running" || s === "paused" || Ne.some((u) => u === s), l = this.key === o && r !== void 0 && r !== this.cycle && !this.cycle?.startsWith("recorder:") && r.startsWith("recorder:") && a !== void 0 && this.confirmedAt !== void 0 && a <= this.confirmedAt;
    if ((this.key !== o || this.cycle !== r && !l || s !== "unload") && (this.confirmed = !1, this.confirmedAt = void 0), c && (!this.wasActive || this.key !== o))
      try {
        window.localStorage.removeItem(o);
      } catch {
      }
    if (this.key = o, this.cycle = r, this.wasActive = c, this.confirmed && l && this.confirm(), s !== "unload") return !1;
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
const $o = {
  ...Ft,
  unavailable: "Indisponible"
}, be = (i) => new URL(i, import.meta.url).href, wo = {
  night: be("cozy-laundry-night.webp"),
  original: be("cozy-laundry-original.webp"),
  slate: be("cozy-laundry-nook.webp"),
  nocturne: be("cozy-laundry-nocturne.webp")
}, Fe = [
  { side: "washer", image: be("cozy-laundry-wash.jpg"), plates: {
    dark: be("cozy-laundry-washer-dark.webp"),
    light: be("cozy-laundry-washer-light.webp")
  } },
  { side: "dryer", image: be("cozy-laundry-dry.jpg"), plates: {
    dark: be("cozy-laundry-dryer-dark.webp"),
    light: be("cozy-laundry-dryer-light.webp")
  } }
];
class xo extends ye {
  static styles = [Gi, Bi, ro];
  static properties = { preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement($i);
  }
  static getStubConfig() {
    return { type: `custom:${Qe}`, background: "night" };
  }
  config = ut({});
  homeAssistant;
  observations = Fe.map(() => ({}));
  doors = Fe.map(() => new go());
  confirmations = Fe.map(() => new vo());
  lastTap;
  readings = Fe.map(() => ({ state: "unavailable" }));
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
    const e = Date.now(), t = Fe.map(({ side: a }, o) => {
      const r = this.config[a], c = oo(r, this.homeAssistant, e, this.observations[o]), l = this.doors[o], u = this.isConnected ? l.update(r, this.homeAssistant, c.state, () => this.updateReadings()) : c.state, d = r.unloadMode === "door" ? l.completedAt : c.completedAt;
      return this.homeAssistant && !this.inEditor() && this.confirmations[o].update(this.homeAssistant, a, r, u, d) ? { state: "ready" } : r.unloadMode === "door" && u === "unload" ? gs(d, e) : u === c.state ? c : { state: u };
    });
    t.some(({ state: a, minutes: o, end: r, completedAt: c, elapsed: l }, u) => {
      const d = this.readings[u];
      return a !== d.state || o !== d.minutes || r !== d.end || c !== d.completedAt || l !== d.elapsed;
    }) && (this.lastTap && t[this.lastTap.index].state !== "unload" && (this.lastTap = void 0), this.readings = t, this.requestUpdate()), this.clearRefresh();
    const s = Math.min(...t.map((a) => a.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(s) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), Math.min(s, 2147483647)));
  }
  render() {
    const e = this.config.infoPosition === "beside" || this.config.infoPosition === "auto" && this.isWide, { background: t } = this.config;
    return Wi("Buanderie", p`
      <div class="band" data-position=${this.config.infoPosition} data-finish=${this.config.finish}
        ?data-faint-background=${this.config.backgroundOpacity !== void 0 && this.config.backgroundOpacity <= 40}
        ?data-lateral=${e} ?data-pictures=${this.config.showAppliances} ?data-static=${!this.config.animate}>
        ${t !== "none" ? p`
          <div class="backdrop" data-background=${t} aria-hidden="true"><img src=${wo[t]} alt=""></div>
        ` : g}
        ${Fe.map(({ side: n, image: s, plates: a }, o) => {
      const { state: r, minutes: c, end: l, elapsed: u } = this.readings[o], d = l === void 0 ? void 0 : Za(l, this.homeAssistant), h = os[n], m = r === "unload" && !this.inEditor();
      return p`
            <section class=${n} data-state=${r} aria-labelledby=${`${n}-name`}
              @dblclick=${(b) => this.confirmUnload(o, b)}
              @pointerup=${(b) => this.tapUnload(o, b)}>
              <h3 class="machine-name" id=${`${n}-name`}>${h}</h3>
              ${this.config.showAppliances ? p`
                <div class="picture-slot" aria-hidden="true">
                  <div class="picture">
                    <img class="plate" src=${a[this.config.finish]} alt="">
                    <div class="window ${n}" data-state=${r}>
                      <img class="drum" src=${s} alt="">
                    </div>
                  </div>
                </div>
              ` : g}
              <div class="details">
                <div class="info">
                  <p class="reading" title=${r === "ready" ? this.config.readyLabel : g}>
                    <span class="phase" aria-live="polite" role=${m ? "button" : g}
                      tabindex=${m ? "0" : g}
                      aria-label=${m ? `${h} à vider. Confirmer le vidage` : g}
                      @keydown=${(b) => {
        !b.repeat && (b.key === "Enter" || b.key === " ") && this.confirmUnload(o, b);
      }}>${r === "ready" ? this.config.readyLabel : $o[r]}</span>
                  </p>
                </div>
                <p class="timing" ?data-visible=${d !== void 0 || c !== void 0 || u !== void 0}>
                  ${l === void 0 || !d ? g : p`
                    <time class="end-slot estimated-end" datetime=${new Date(l).toISOString()}
                      title=${`Fin prévue le ${d.date} à ${d.time}`}>à <span class="time-value">${d.time}</span></time>
                  `}
                  ${c === void 0 ? g : p`
                    <span class="duration-slot">dans <span class="remaining">${wn(c)}</span></span>
                  `}
                  ${u === void 0 ? g : p`
                    <span class="elapsed">depuis <span class="time-value">${wn(u)}</span></span>
                  `}
                </p>
              </div>
            </section>
          `;
    })}
      </div>
    `, this.config.backgroundOpacity);
  }
}
const Wt = ["status", "phase", "remaining", "unload"];
function bs(i) {
  return i.unload_mode === "signal" || i.unload_mode === void 0 && (i.unload !== void 0 || i.door === void 0);
}
function _n(i, e) {
  const t = T(i?.states, e)?.attributes.options;
  return Array.isArray(t) ? t : [];
}
function ui(i) {
  return Ne.some((e) => i.includes(e));
}
function kn(i, e, t) {
  const n = {}, s = [];
  if (!t || !T(i?.devices, t)) return { preset: n, ambiguous: s };
  const a = ms(i, e, t), o = (v) => _n(i, v).map(Fa), r = a.entities("status").filter((v) => {
    const y = o(v);
    return y.includes("ready") && y.includes("running") && !ui(y);
  }), c = a.entities("status").filter((v) => {
    const y = o(v);
    return y.includes("ready") && ui(y);
  }), l = r.length ? r : c, u = a.entities("phase").filter((v) => !l.includes(v) && ui(o(v))), d = a.entities("remaining").flatMap((v) => {
    const y = xt(i, { entity: v });
    return y ? [{ id: v, format: y }] : [];
  }), h = d.filter(({ format: v }) => v !== "timestamp"), m = (h.length ? h : d).map(({ id: v }) => v), b = Object.entries(i?.entities ?? {}).flatMap(([v, y]) => {
    if (y?.device_id !== t) return [];
    const w = _n(i, v).map(we);
    return ["en cours", "terminé", "vidé"].every((_) => w.includes(_)) ? [v] : [];
  });
  for (const [v, y] of Object.entries({ status: l, phase: u, remaining: m, unload: b }))
    y.length > 1 && s.push(v), y.length === 1 && (n[v] = v === "remaining" ? { entity: y[0], format: "auto" } : y[0]);
  return { preset: n, ambiguous: s };
}
function _o(i, e, t) {
  const n = { ...i };
  e ? n.device = e : delete n.device;
  const s = new Set(Wt.filter((a) => Array.isArray(i.detected_sources) && i.detected_sources.includes(a)));
  if (e !== i.device) {
    for (const a of s) delete n[a];
    s.clear();
  }
  for (const a of Wt)
    n[a] !== void 0 || t[a] === void 0 || a === "unload" && !bs(i) || (n[a] = t[a], s.add(a));
  return s.size ? n.detected_sources = [...s] : delete n.detected_sources, n;
}
const hi = {
  status: "État du cycle",
  phase: "Phase du cycle",
  remaining: "Temps restant",
  estimated_end: "Fin estimée (facultative)",
  unload: "Signal de vidage",
  door: "Capteur de porte"
}, ko = ["phase", "remaining", "estimated_end", "unload"], ot = (i) => ({
  select: { options: Object.entries(i).map(([e, t]) => ({ value: e, label: t })), mode: "dropdown" }
});
function rt(i) {
  return typeof i == "string" ? i : q(i) && typeof i.entity == "string" ? i.entity : void 0;
}
class Ao extends ye {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${Qe}` };
  }
  setConfig(e) {
    ut(e), this.config = e;
  }
  machine(e) {
    const t = this.config[e];
    return q(t) ? t : {};
  }
  updateConfig(e) {
    try {
      ut(e);
    } catch (t) {
      return this.error = t instanceof Error ? t.message : String(t), !1;
    }
    return this.error = void 0, this.config = e, Ri(this, e), !0;
  }
  updateMachine(e, t, n) {
    const s = { ...this.machine(e) };
    if (n === void 0 ? delete s[t] : s[t] = n, Wt.some((a) => a === t) && Array.isArray(s.detected_sources)) {
      const a = s.detected_sources.filter((o) => o !== t);
      a.length ? s.detected_sources = a : delete s.detected_sources;
    }
    return this.updateConfig({ ...this.config, [e]: s });
  }
  updateDevice(e, t) {
    const { preset: n } = kn(this.hass, e, t);
    this.updateConfig({ ...this.config, [e]: _o(this.machine(e), t, n) });
  }
  updateSource(e, t, n, s) {
    const a = this.machine(e)[t], o = typeof s == "string" && s.trim() ? n === "attribute" ? s : s.trim() : void 0;
    if (n === "entity" && (!o || !q(a))) {
      const c = o && t === "remaining" && a === void 0 ? { entity: o, format: "auto" } : o;
      this.updateMachine(e, t, c);
      return;
    }
    const r = q(a) ? { ...a } : { entity: rt(a) };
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
      const c = T(this.hass?.devices, r);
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
    const a = n[t], o = rt(a), r = t === "door" ? { filter: { domain: "binary_sensor" } } : {}, c = this.allEntities.has(e) ? r : { include_entities: o ? [.../* @__PURE__ */ new Set([...s, o])] : s };
    return this.selector(
      t,
      hi[t],
      { entity: c },
      o,
      (l) => this.updateSource(e, t, "entity", l)
    );
  }
  stateField(e, t, n) {
    const s = n[t], a = Array.isArray(s) ? s.join(`
`) : "";
    return p`
      <label class="mapping">
        <span>${Ft[t]}</span>
        <textarea rows="1" data-state=${t} .value=${a} @change=${(o) => {
      const r = o.currentTarget, c = r.value.split(`
`).map((d) => d.trim()).filter(Boolean), l = this.machine(e).states, u = { ...q(l) ? l : xi };
      c.length ? u[t] = c : delete u[t], this.updateMachine(e, "states", u) || (r.value = a);
    }}></textarea>
      </label>
    `;
  }
  machineFields(e, t) {
    const n = this.machine(e), s = typeof n.device == "string" ? n.device : void 0, a = ms(this.hass, e, s), { preset: o, ambiguous: r } = kn(this.hass, e, s), c = (f) => f !== "unload" || bs(n), l = r.filter((f) => !n[f] && c(f)), u = (f) => this.sourcePicker(e, f, n, a.entities(f)), d = n.remaining, h = rt(d), m = q(d) ? d.format ?? "minutes" : "minutes", b = m === "auto" && h ? xt(this.hass, {
      entity: h,
      attribute: q(d) && typeof d.attribute == "string" ? d.attribute.trim() : void 0
    }) : m, v = rt(n.phase), y = T(this.hass?.states, v)?.attributes.friendly_name, w = q(n.states) ? n.states : xi, _ = ["status", ...ko].filter((f) => (f !== "unload" || t === "signal") && rt(n[f]));
    return p`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${os[e]}</summary>
        <div class="fields">
          ${s || Object.keys(this.hass?.devices ?? {}).length ? p`
            ${this.devicePicker(e, a.devices, s)}
            ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils")}
          ` : g}
          ${s && Wt.some((f) => o[f] && !n[f] && c(f)) ? p`
            <button type="button" class="complete" @click=${() => this.updateDevice(e, s)}>Compléter les sources</button>
          ` : g}
          ${u("status")}
          ${u("remaining")}
          ${v || h ? p`
            <div class="summary">
              ${v ? p`<p>Phase du cycle · ${typeof y == "string" ? y : v}</p>` : g}
              ${h ? p`<p>${b ? `Format du temps restant · ${wi[b]}` : "Choisir le format du temps restant dans Sources avancées."}</p>` : g}
            </div>
          ` : g}
          ${l.length ? p`<p>Plusieurs sources possibles pour ${l.map((f) => hi[f].toLowerCase()).join(", ")}.</p>` : g}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          <details>
            <summary>Sources avancées</summary>
            <div class="fields">
              ${u("phase")}
              ${this.selector(
      "unload_mode",
      "Mode de suivi du vidage",
      ot(us),
      t,
      (f) => this.updateMachine(e, "unload_mode", f ?? "none")
    )}
              ${t === "signal" ? u("unload") : g}
              ${t === "door" ? p`
                ${u("door")}
                <p>Le passage de porte fermée à ouverte après la fin du cycle sert de signal de vidage.</p>
              ` : g}
              ${u("estimated_end")}
              ${h ? this.selector(
      "format",
      "Format du temps restant",
      ot(wi),
      m,
      (f) => this.updateSource(e, "remaining", "format", f)
    ) : g}
              ${_.map((f) => {
      const k = n[f];
      return p`
                  <label class="attribute">
                    <span>Attribut · ${hi[f]}</span>
                    <input type="text" data-field=${`attribute-${f}`}
                      .value=${q(k) ? k.attribute ?? "" : ""}
                      @input=${($) => this.updateSource(e, f, "attribute", $.currentTarget.value)}>
                  </label>
                `;
    })}
            </div>
          </details>
          <details class="states">
            <summary>Correspondances des états</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${Vi.map((f) => this.stateField(e, f, w))}
            </div>
          </details>
        </div>
      </details>
    `;
  }
  render() {
    const { washer: e, dryer: t, background: n } = ut(this.config);
    return p`
      <div class="editor">
        ${this.error ? p`<p class="error" role="alert">${this.error}</p>` : g}
        ${this.machineFields("washer", e.unloadMode)}
        ${this.machineFields("dryer", t.unloadMode)}
        <details class="appearance">
          <summary>Apparence</summary>
          <div class="fields">
            ${this.selector("background", "Fond", ot(cs), n, (s) => {
      const a = { ...this.config, background: s ?? "none" };
      delete a.show_background, this.updateConfig(a);
    })}
            ${Ui(
      this.config.background_opacity,
      (s) => this.updateConfig(Zn(this.config, s))
    )}
            ${this.selector(
      "info_position",
      "Position des informations",
      ot(ls),
      this.config.info_position ?? "auto",
      (s) => this.updateConfig({ ...this.config, info_position: s ?? "auto" })
    )}
            ${this.selector(
      "finish",
      "Finition des machines",
      ot(ds),
      this.config.finish ?? "dark",
      (s) => this.updateConfig({ ...this.config, finish: s ?? "dark" })
    )}
            ${this.selector(
      "ready_label",
      "Libellé au repos",
      { text: { placeholder: Ft.ready } },
      typeof this.config.ready_label == "string" ? this.config.ready_label : void 0,
      (s) => {
        const a = { ...this.config };
        typeof s == "string" && s.trim() ? a.ready_label = s : delete a.ready_label, this.updateConfig(a);
      }
    )}
            ${Object.entries(rs).map(([s, a]) => p`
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
  static styles = ce`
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
const yt = Xt(class extends Qt {
  constructor() {
    super(...arguments), this.key = g;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (Hi(i), this.key = e), t;
  }
}), Be = {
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
function Ai(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function Bt(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const s = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (s?.startsWith("data:image/webp;base64,")) return s;
  }
  return new URL(n, import.meta.url).href;
}
function So(i, e = []) {
  return Be[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: Bt(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: Bt(i, n) }
  }] : []);
}
function Vt(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function Co(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!q(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !Vt(e.mask, !0) || e.layer !== void 0 && !Vt(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function Mo(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((o) => Math.round(o * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const s = i.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [o, r] = s, c = 1 - o - r, l = [3.2406 * o - 1.5372 * r - 0.4986 * c, -0.9689 * o + 1.8758 * r + 0.0415 * c, 0.0557 * o - 0.204 * r + 1.057 * c], u = Math.max(...l);
    if (u > 0) return `rgb(${l.map((d) => Math.round(255 * Math.max(0, d / u) ** (1 / 2.2))).join(",")})`;
  }
  const a = i.color_temp_kelvin;
  if (typeof a == "number" && Number.isFinite(a) && a > 0) {
    const o = Math.max(0, Math.min(1, (a - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + o * 119)},${Math.round(52 + o * 203)})`;
  }
  return e;
}
function Mt(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const s = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const a = e.attributes, o = Array.isArray(a.supported_color_modes) ? a.supported_color_modes : [a.color_mode], r = o.some((d) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d)), c = a.brightness, l = r && typeof c == "number" && Number.isFinite(c) ? Math.max(0, Math.min(255, c)) / 255 : 1, u = o.some((d) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d));
  return { power: s * l, color: i.dynamic && u ? Mo(a, t) : t };
}
function zo(i, e) {
  const t = new Set(i.map((c) => c.entity)), n = e?.connected === !1 ? void 0 : e?.states, s = (c) => {
    const l = T(n, c)?.attributes.entity_id;
    return Array.isArray(l) ? l.filter((u) => typeof u == "string") : [];
  }, a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  function r(c) {
    const l = a.get(c);
    if (l) return l;
    const u = [c], d = new Set(u), h = /* @__PURE__ */ new Set();
    for (; u.length; ) {
      const b = u.pop(), v = s(b);
      v.length || h.add(b);
      for (const y of v)
        d.has(y) || (d.add(y), u.push(y));
    }
    d.delete(c);
    const m = { seen: d, leaves: h };
    return a.set(c, m), m;
  }
  return i.map((c) => {
    const l = T(n, c.entity);
    if (l?.state !== "on" || !s(c.entity).length) return Mt(c, l);
    const { seen: u, leaves: d } = r(c.entity), h = new Set(d);
    for (const b of u)
      if (t.has(b))
        for (const v of r(b).leaves) h.delete(v);
    for (const b of h)
      o.has(b) ? h.delete(b) : o.add(b);
    if (h.size === d.size) return Mt(c, l);
    let m = Mt(c);
    for (const b of h) {
      const v = Mt(c, T(n, b));
      v.power > m.power && (m = v);
    }
    return m;
  });
}
function O(i, e, t, n, s, a = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${s}" rx="${a}"/>`;
}
const Z = "#101426", ae = "url(#oak)", oe = "url(#cloth)", Si = "url(#sky)", Gt = (i) => O(i, 312, 10, 82, Z), An = Gt(352) + Gt(676) + O(335, 299, 369, 17, ae), Sn = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', Cn = (i) => O(i, 253, 77, 60, oe, 14), He = (i) => Gt(i + 5) + Gt(i + 86) + O(i, 259, 100, 79, oe, 22), To = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + O(128, 306, 74, 87, ae, 21), Eo = O(385, 0, 3, 104, Z) + O(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${Z}"/>`, pi = Array.from({ length: 5 }, (i, e) => O(300 + e * 58, 130, 56, 160, oe)).join(""), zt = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${Z}" stroke="#637189" stroke-width="8"/>`, Oo = [0, 1, 2].map((i) => O(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, ae) + O(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, Z)).join(""), pt = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", O(302, 228, 400, 149, oe, 34) + Cn(343) + Cn(580) + O(282, 293, 445, 83, Z, 24) + O(329, 309, 351, 35, oe, 13) + O(449, 363, 83, 55, Z) + O(382, 355, 214, 15, ae, 8)],
  cuisine: ["Cuisine", pi + O(276, 54, 347, 127, ae) + O(280, 181, 339, 4, "#ffcb81") + Sn + O(245, 274, 482, 112, ae) + O(230, 268, 510, 13, "#bdb7b7") + O(325, 293, 126, 87, Z) + O(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", He(305) + He(588) + An + He(394) + O(485, 239, 42, 60, ae, 20) + O(496, 224, 19, 25, ae)],
  chambre: ["Chambre", O(264, 188, 358, 183, ae, 34) + O(280, 235, 152, 74, "#e1c4ab", 24) + O(447, 235, 151, 74, "#bcaeae", 24) + O(245, 286, 479, 109, oe, 27) + O(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", An + O(511, 233, 19, 68, Z) + O(411, 147, 222, 130, Z, 9) + O(417, 153, 210, 115, Si) + He(379) + O(368, 227, 122, 98, oe, 19)],
  bains: ["Salle de bains", pi + Sn + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${oe}"/>` + O(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", pi + O(349, 203, 117, 139, "#c2cad4", 14) + O(389, 311, 98, 79, oe, 10) + O(353, 283, 229, 77, "#a4adbf", 38) + O(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", O(288, 187, 403, 202, oe) + O(271, 171, 437, 22, ae) + zt(391, 300) + zt(586, 300) + O(299, 201, 380, 22, Z) + O(479, 111, 77, 60, oe, 14)],
  garage: ["Garage", O(232, 56, 493, 335, Z) + Array.from({ length: 6 }, (i, e) => O(240, 65 + e * 50, 478, 47, oe)).join("") + zt(357, 345) + zt(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + O(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", O(311, 48, 203, 342, ae) + O(470, 211, 31, 8, "#f4c985") + O(536, 306, 159, 82, Z) + O(523, 291, 184, 20, ae)],
  couloir: ["Couloir", Oo + O(398, 125, 125, 195, Si) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", O(0, 247, 800, 9, Z) + Array.from({ length: 10 }, (i, e) => O(20 + e * 80, 251, 5, 120, Z)).join("") + He(290) + He(579) + O(470, 304, 10, 95, Z) + O(409, 299, 134, 11, ae)]
}, Mn = /* @__PURE__ */ new Map();
function Ci(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = Mn.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (a, o) => O(o * 47, 154 + o * 73 % 107, 49, 225, "#303653") + O(o * 47 + 13, 184 + o * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${O(0, 0, 800, 450, Si)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : O(-117, -240, 635, 611, "url(#wall)") + O(532, 0, 10, 375, Z) + O(738, 0, 14, 375, Z)}
    ${O(0, 368, 800, 83, Z)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${To}${pt[i][1]}${Eo}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return Mn.set(i, s), s;
}
function ys(i, e = !1) {
  if (Vt(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function qo(i) {
  if (i === void 0) return;
  if (!q(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(pt, i.scene) || i.url !== void 0) || i.url !== void 0 && !ys(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(Be, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${Ai(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (Co(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function Io(i, e) {
  const t = i.cozy ? Bt(i.cozy) : i.scene ? Ci(i.scene) : i.url;
  if (!t) return g;
  const n = i.x ?? 50, s = i.y ?? 50;
  return yt(t, p`<div class="scene" aria-hidden="true" style=${Q({
    "--veil": String((i.shade ?? (i.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${Q({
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
    const r = e[o], c = a.mask ?? a.layer, l = c ? `url("${c}")` : void 0;
    return p`<div class="emitter" data-kind=${a.layer ? "layer" : a.mask ? "mask" : "halo"}
          style=${Q({
      left: `${a.x}%`,
      top: `${a.y}%`,
      width: `${a.extent}%`,
      height: `${a.extent}%`,
      transform: c ? `translate(-${a.anchor_x ?? 50}%,-${a.anchor_y ?? 50}%)` : void 0,
      color: r.color,
      opacity: String(r.power),
      maskImage: a.mask ? l : void 0,
      backgroundImage: a.layer ? l : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const No = ce`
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
`, Ro = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, Do = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function W(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function de(i) {
  return W(i) && i?.mode !== "console";
}
function vs(i, e) {
  if (!q(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(Ro, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(Do, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Ie = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, $s = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, ws = {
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
function Je(i) {
  return {
    explicit: [i.band_icon, i.band_name, i.band_targets].some((t) => t !== void 0),
    band_icon: i.band_icon ?? !0,
    band_name: i.band_name ?? i.display === "mode",
    band_targets: i.band_targets ?? (i.display ? i.display === "target" : i.show_target_temperature !== !1 && i.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(i.readings?.target_temperature?.mode ?? ""))
  };
}
function Ke(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function Po(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, s, a, o] of [
    [e, $s, ue, "Éclairages"],
    [t, ws, $e, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!q(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(s)].some(
        (r) => n[r] !== void 0 && typeof n[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${o}.`);
      if (n.readings !== void 0) {
        if (!q(n.readings)) throw new Error(`Réglages d’affichage invalides : ${o}.`);
        for (const [r, c] of Object.entries(n.readings)) {
          if (!Object.hasOwn(a, r)) throw new Error(`Information inconnue : ${r}.`);
          vs(c, r);
        }
      }
    }
  if (q(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !Ke("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !Ke("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (q(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !Ke("climate", t.entity) || t.modes !== void 0 && (!q(t.modes) || Object.entries(t.modes).some(
    ([n, s]) => !Object.hasOwn(Ie, n) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const vt = "noctis-room-card", zn = `custom:${vt}`, Mi = "noctis-room-card-editor", re = [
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
], xs = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, _s = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, ks = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, As = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, $t = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, jo = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, Ve = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: $t.garage
};
function Zi(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const Ge = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, Lo = re.filter((i) => "coverClasses" in i);
function Ss(i) {
  return Lo.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function zi(i) {
  return i === "doors" || i === "windows";
}
const Tn = Object.keys(Ge);
function Ti(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...Tn.slice(0, -2), "lighting", "climate"] : Tn;
  return [...t, ...n.filter((s) => !t.includes(s))];
}
function mt(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function Ze(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const Ei = "auto", Fo = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function _t(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function Cs(i) {
  if (!q(i) || i.type !== zn)
    throw new Error(`Type de carte attendu : ${zn}.`);
  if (Aa(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const t of ["name", "area", "area_icon", "ambient_device"])
    if (i[t] != null && typeof i[t] != "string")
      throw new Error(`Le champ ${t} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(xs, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const t of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...re.map(({ field: n }) => n)])
    if (i[t] !== void 0 && typeof i[t] != "boolean")
      throw new Error(`Le champ ${t} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!q(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const t of re) {
      const n = i.metrics[t.key];
      if (n === void 0) continue;
      if (!q(n)) throw new Error(`Réglages invalides : ${t.label}.`);
      if (vs(n, t.label), n.opening_icon !== void 0 && (t.key !== "doors" && t.key !== "windows" || typeof n.opening_icon != "string" || !Object.hasOwn($t, n.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${t.label}.`);
      if (n.opening_visibility !== void 0 && (!("coverClasses" in t) || typeof n.opening_visibility != "string" || !Object.hasOwn(jo, n.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${t.label}.`);
      if (n.active_only !== void 0 && (t.key !== "presence" || typeof n.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (n.show_trend !== void 0 && (t.key !== "temperature" || typeof n.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${t.label}.`);
      if (Ms(t) && n.precision !== void 0 && (typeof n.precision != "number" || !Number.isInteger(n.precision) || n.precision < 0 || n.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const s = n.entities;
      if (s !== void 0 && (!Array.isArray(s) || t.domain === "sensor" && s.length > 1 || s.some((a) => typeof a != "string" || !Fo.test(a) || !_t(t, a))))
        throw new Error(`Sélection d’entités invalide : ${t.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!q(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const t = /* @__PURE__ */ new Set();
      for (const n of e.items) {
        if (!q(n) || !Zi(n.entity) || t.has(n.entity) || n.type !== void 0 && (typeof n.type != "string" || n.type !== "auto" && n.type !== "custom" && !Object.hasOwn(Ve, n.type)) || n.visibility !== void 0 && n.visibility !== "always" && n.visibility !== "open" || n.legacy_group !== void 0 && n.legacy_group !== "doors" && n.legacy_group !== "windows" || [n.icon, n.open_icon].some((s) => s !== void 0 && typeof s != "string"))
          throw new Error("Ouverture invalide ou en double.");
        t.add(n.entity);
      }
    }
  }
  if (Po(i), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((t) => typeof t != "string" || !Object.hasOwn(Ge, t)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive") throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(_s, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(ks, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(As, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (qo(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
}
function Ho(i) {
  Cs(i);
  const e = { ...i };
  e.history?.style === "wave" && (e.history = { ...e.history, style: "fine" });
  const t = e.background;
  return e.mode === "immersive" && !t?.cozy && !t?.scene && !t?.url && (e.background = { ...t, cozy: "salon" }), i.name == null && delete e.name, i.area == null && delete e.area, i.area_icon == null && delete e.area_icon, e;
}
function Ms(i) {
  return i.key === "temperature";
}
function Uo(i) {
  return re.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return Nt(i, e) && W(t) && t?.opening_visibility !== "hidden";
  });
}
function En(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function Nt(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const On = (i, e, t) => {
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
    const s = wa(i), { values: a, keys: o } = this.dt(e, t, n);
    if (!Array.isArray(s)) return this.ut = o, a;
    const r = this.ut ??= [], c = [];
    let l, u, d = 0, h = s.length - 1, m = 0, b = a.length - 1;
    for (; d <= h && m <= b; ) if (s[d] === null) d++;
    else if (s[h] === null) h--;
    else if (r[d] === o[m]) c[m] = Te(s[d], a[m]), d++, m++;
    else if (r[h] === o[b]) c[b] = Te(s[h], a[b]), h--, b--;
    else if (r[d] === o[b]) c[b] = Te(s[d], a[b]), at(i, c[b + 1], s[d]), d++, b--;
    else if (r[h] === o[m]) c[m] = Te(s[h], a[m]), at(i, s[d], s[h]), h--, m++;
    else if (l === void 0 && (l = On(o, m, b), u = On(r, d, h)), l.has(r[d])) if (l.has(r[h])) {
      const v = u.get(o[m]), y = v !== void 0 ? s[v] : null;
      if (y === null) {
        const w = at(i, s[d]);
        Te(w, a[m]), c[m] = w;
      } else c[m] = Te(y, a[m]), at(i, s[d], y), s[v] = null;
      m++;
    } else si(s[h]), h--;
    else si(s[d]), d++;
    for (; m <= b; ) {
      const v = at(i, c[b + 1]);
      Te(v, a[m]), c[m++] = v;
    }
    for (; d <= h; ) {
      const v = s[d++];
      v !== null && si(v);
    }
    return this.ut = o, Hi(i, c), se;
  }
});
function Wo(i) {
  return i >= 225 && i < 410;
}
function Ji(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const zs = 54;
function Bo(i, e, t, n = 56, s = 8) {
  const a = (c) => Math.max(2, Math.round((c + s) / (n + s))) * (n + s) - s, o = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: a(o ? (i - Ji(i)) / e : i / e + (t === "overlay" ? 0 : zs)), side: o };
}
function qn(i, e, t, n) {
  const { width: s, height: a } = i, o = s >= 148 && a >= 100 && (e === "side" || e === "auto" && a > s * 1.35), r = n && (e === "overlay" || !o && a < 114), c = o ? Ji(s) : s, l = Math.max(0, Math.min(5, Math.floor((Math.min(c, a) - 44) / 2))), u = Math.max(0, c - 2 * l), d = 47, h = !o && !n, m = o ? Math.floor((a - 2 * l + 3) / d) : Math.max(1, Math.min(2, Math.floor((a * (n ? 0.4 : 1) - (h ? 0 : 2 * l) + 3) / d))), b = t.reduce((A, z) => A + (z.preferred ?? z.width) + 3, -3), v = !o && !n && m > 1 && Wo(s) && t.length > 1 && b > u, y = /* @__PURE__ */ new Map(), w = () => {
    const A = [[]];
    let z = u;
    for (const { key: E } of t) {
      const D = y.get(E);
      if (D === void 0) continue;
      const N = A.at(-1);
      (z < D || o && N.length || v && N[0] === "title") && (A.push([]), z = u), A.at(-1).push(E), z -= D + 3;
    }
    return A;
  }, _ = [...t].sort((A, z) => A.priority - z.priority);
  for (const { key: A, minimum: z } of _)
    A !== "more" && z > u || (y.set(A, Math.min(z, u)), w().length > m && y.delete(A));
  const f = w().length;
  for (const { key: A, width: z, alternatives: E } of _) {
    const D = y.get(A);
    if (D !== void 0) {
      for (const N of E ?? [z])
        if (!(N > u)) {
          if (y.set(A, N), w().length <= f) break;
          y.set(A, D);
        }
    }
  }
  const k = _.find((A) => A.fallback);
  !y.size && k && u > 0 && y.set(k.key, u);
  const $ = y.size ? w() : [], x = $.length * d - 3, S = h ? Math.max(0, Math.min(l, Math.floor((a - x) / 2))) : l, C = $.length ? o ? c : Math.min(a, x + S * 2) : 0;
  return { rows: $, widths: y, side: o, overlay: r, padding: l, blockPadding: S, size: C };
}
const Vo = ce`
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
  ha-card[data-background-opacity] .art { opacity:var(--noctis-background-opacity) }
  ha-card[data-background-opacity] .band[data-immersive] {
    background:color-mix(in srgb,#10182a var(--noctis-background-opacity),transparent);
    box-shadow:inset 0 1px color-mix(in srgb,#ffffff18 var(--noctis-background-opacity),transparent);
  }
  ha-card[data-background-opacity] .band[data-immersive][data-overlay] {
    background:color-mix(in srgb,rgb(8 15 31 / 94%) var(--noctis-background-opacity),transparent);
  }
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
  :host([noctis-light-theme]) .band[data-immersive][data-faint-background] {
    --noctis-text:var(--primary-text-color,#202632);
    --noctis-muted:var(--secondary-text-color,#404952);
    color:var(--noctis-text);
  }
  :host([noctis-light-theme]) .band[data-immersive][data-faint-background] .icon { color:var(--noctis-muted) }
  :host([noctis-light-theme]) .band[data-immersive][data-faint-background] .metric { --noctis-humidity:#365d6d }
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
function Go({ width: i, height: e }, t, n, s, a) {
  const { padding: o, gap: r, titleHeight: c, areaHeight: l, metricHeight: u } = Y, d = i - 2 * o, h = e - 2 * o, m = Math.max(0, Math.floor((h + r) / (u + r))), b = n === "vertical" || n === "manual", v = (w) => {
    const _ = (d - (w - 1) * r) / w, f = t.flatMap(({ widths: E }, D) => {
      const N = E.findIndex((P) => P <= _);
      return N < 0 ? [] : [{ index: D, variant: N }];
    }).slice(0, w * m), k = Math.min(w, Math.max(1, f.length)), $ = Math.ceil(f.length / k);
    let x = h - $ * u - Math.max(0, $ - 1) * r;
    const S = c + (f.length ? r : 0), C = s && d >= 28 && x >= S;
    C && (x -= S);
    const A = l + (C || f.length ? r : 0), z = a && d >= 28 && x >= A;
    return {
      columns: k,
      visible: f,
      showTitle: C,
      showArea: z,
      degradation: f.reduce((E, { variant: D }) => E + D, 0)
    };
  };
  let y = v(1);
  for (let w = 2; w <= t.length; w++) {
    const _ = v(w), f = _.visible.length - y.visible.length, k = Number(_.showTitle) - Number(y.showTitle), $ = (_.columns - y.columns) * (b ? -1 : 1), x = y.degradation - _.degradation;
    (f || k || (n === "auto" ? x || $ : $ || x) || Number(_.showArea) - Number(y.showArea)) > 0 && (y = _);
  }
  return y;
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
function Zt(i, e, t, n = !1) {
  const s = t?.content ?? "text", a = t?.mode === "console" ? "full" : t?.mode ?? "auto", o = { icon: e.icon, statusIcon: e.statusIcon };
  if (!W(t)) return [];
  if (a === "symbol") return [{ kind: "icon", ...o }];
  if (a === "value")
    return mi(e, n);
  if (a === "icon" || s === "icon") {
    if (i.domain === "sensor") {
      const d = mi(e, n);
      return [...d.map((h) => ({ ...h, ...o })), ...d];
    }
    return [{ kind: "icon", ...o }];
  }
  const r = [], c = { kind: "full", label: i.label, value: e.value }, l = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  s === "both" && a !== "compact" && r.push({ ...c, ...o }), a === "full" && r.push(c), s === "both" && r.push({ ...l, ...o }), a === "auto" && r.push(c), r.push(l);
  const u = mi(e, n);
  return s === "both" && i.domain === "sensor" && r.push(...u.map((d) => ({ ...d, ...o }))), r.push(...u), s === "both" && i.domain !== "sensor" && r.push({ kind: "icon", ...o }), r;
}
function mi(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
const In = /* @__PURE__ */ new WeakMap();
function kt(i, e) {
  const t = i?.entities;
  if (!t || !e || !T(i.areas, e)) return [];
  let n = In.get(t);
  if (!n || n.devices !== i.devices) {
    const s = /* @__PURE__ */ new Map();
    for (const a of Object.keys(t).sort()) {
      const o = t[a];
      if (!o || o.hidden || o.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(a)) continue;
      const r = o.area_id || T(i.devices, o.device_id)?.area_id;
      if (!r) continue;
      const c = s.get(r);
      c ? c.push(a) : s.set(r, [a]);
    }
    n = { devices: i.devices, ids: s }, In.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function Oi(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of kt(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const s = T(i?.states, n), a = s?.attributes.device_class;
    typeof a == "string" && a ? t.set(n, a) : te(s) === void 0 && t.set(n, void 0);
  }
  return t;
}
function Zo(i, e, t) {
  return _t(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((s) => s === t) : !1;
}
function Ts(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && _t(i, t));
}
function ti(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!Zo(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const s = n.unit_of_measurement;
    return !s || (i.key === "humidity" ? s === "%" : ["°C", "°F", "K"].includes(String(s)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((s) => s === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function Jt(i, e, t) {
  const n = kt(i, e).filter((a) => a.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const s = T(i?.states, n[0]);
  return s && ti(t, n[0], s) ? n : [];
}
function qi(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && _t(i, t) ? t : void 0;
}
function fi(i, e, t) {
  const n = new Set(kt(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([s, a]) => {
    if (!a || !(typeof e != "string" ? _t(e, s) : e === "opening" ? Zi(s) : e === "zone" ? /^(light|binary_sensor)\./.test(s) : s.startsWith(`${e}.`))) return [];
    const o = a.attributes.friendly_name;
    return [{
      id: s,
      label: typeof o == "string" && o !== s ? `${o} (${s})` : s,
      local: n.has(s),
      matching: e === "opening" ? Es(i, s, a) : ti(e, s, a)
    }];
  }).sort((s, a) => Number(a.local) - Number(s.local) || s.label.localeCompare(a.label));
}
const Nn = /* @__PURE__ */ new WeakMap();
function Es(i, e, t) {
  const n = i?.connection ?? i?.entities, s = n && (Nn.get(n) ?? /* @__PURE__ */ new Set());
  return t && ti("opening", e, t) ? (s && n && (s.add(e), Nn.set(n, s)), !0) : typeof t?.attributes.device_class == "string" || te(t) !== void 0 ? (s?.delete(e), !1) : s?.has(e) ?? !1;
}
function Os(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (Ss(e).length) return [];
  const t = qs(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function qs(i, e) {
  return kt(i, e).filter((t) => Zi(t) && Es(i, t, T(i?.states, t)));
}
function Is(i, e, t, n) {
  const s = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${s} ${n}` : s;
}
function Jo(i, e, t) {
  const n = te(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? Is(i, Number(n), t, s) : i?.formatEntityState?.(e) || (typeof s == "string" && s ? `${n} ${s}` : n);
}
function Ns(i, e) {
  const t = te(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function Ko(i, e) {
  const t = T(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, s = n ? Ns(e.entity, t) : void 0, a = n ? s === !0 ? "open" : s === !1 ? "closed" : "unknown" : "unavailable", o = t?.attributes.device_class, r = o === "window" ? Ve.window : o === "garage" || o === "garage_door" ? Ve.garage : Ve.door, c = e.type && e.type !== "auto" && e.type !== "custom" ? Ve[e.type] : r, l = a === "unknown" ? "mdi:help-circle-outline" : a === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? c[a] : a === "open" && e.open_icon?.trim() || e.icon?.trim() || r[a], u = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, d = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[a];
  return { status: a, icon: l, label: u, description: d };
}
function Rs(i, e, t, n, s, a) {
  const o = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = i?.connected !== !1, c = t?.entities ?? Array.from(s).filter(([f, k]) => {
    if (k === void 0) return !1;
    const $ = T(i?.states, f);
    return $ && ti(e, f, $);
  }).map(([f]) => f), l = qi(e, n), u = t?.entities ?? (l ? [l] : c.length === 1 ? c : []), d = u.map((f) => T(i?.states, f)), h = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [f, k] of d.entries()) {
      const $ = Jo(i, k, Ms(e) ? t?.precision ?? 1 : void 0);
      if ($ !== void 0)
        return a?.push(u[f]), r ? { value: $, compactValue: $, icon: h || e.icon, unavailable: !1 } : o;
    }
    return u.length && a?.push(u[0]), o;
  }
  const m = u.map((f, k) => Ns(f, d[k]));
  a?.push(...u);
  const b = m.includes(!0), v = "coverClasses" in e, y = t?.opening_icon ? $t[t.opening_icon] : void 0, w = !t?.entities && !l && Ts(e, s);
  if (!r || !b && (w || !m.length || m.includes(void 0))) {
    const f = v && !w && r && d.length > 0 && d.every((x) => x && x.state !== "unavailable"), k = v ? {
      ...o,
      opening: f ? "unknown" : "unavailable",
      ...f ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : o, $ = y?.closed ?? h;
    return $ ? { ...k, icon: $, statusIcon: k.icon } : k;
  }
  const _ = b ? y?.open ?? e.icon : y?.closed ?? e.inactiveIcon;
  return {
    value: b ? e.active : e.inactive,
    compactValue: b ? e.compactActive : e.compactInactive,
    icon: y ? _ : h || _,
    statusIcon: !y && h ? _ : void 0,
    unavailable: !1,
    active: b,
    opening: v ? b ? "open" : "closed" : void 0
  };
}
function Oe(i, e, t, n, s = n, a) {
  if (!W(t)) return;
  const o = t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, c = {
    value: n,
    compactValue: s,
    icon: o || a || e.icon,
    statusIcon: o ? a : void 0,
    unavailable: n === "Indisponible"
  };
  c.unavailable && (c.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (o || e === $e.mode ? "both" : "text") }, [u] = Zt(r, c, l), [d] = !t?.mode || t.mode === "auto" ? Zt(r, c, { ...l, mode: "compact" }) : [u], h = e === $e.mode ? "mode" : e === $e.target_temperature ? "setpoint" : e === $e.current_temperature ? "equipment-temperature" : e === ue.power ? "power" : e === ue.brightness ? "brightness" : e === ue.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: h,
    inline: de(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${n}`,
    normal: u,
    narrow: d,
    powerIcon: e === ue.power && !o && !t?.content && (!t?.mode || t.mode === "auto") ? a : void 0
  });
}
const Yo = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Ki = ["hs", "xy", "rgb", "rgbw", "rgbww"], Tt = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, Xo = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function Ds(i) {
  return T(Xo, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function ee(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function Ps(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function js(i, e, t, n, s, a) {
  const o = ee(n), r = ee(s);
  if (o === void 0 || r === void 0 || r < o) return;
  const c = ee(t);
  return { type: "number", key: i, label: e, value: c !== void 0 && c >= o && c <= r ? c : void 0, min: o, max: r, step: a };
}
function Ii(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function Rn(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function Qo(i, e) {
  const t = String(i.attributes.color_mode), n = Ii(e), s = Ii(i.attributes.rgb_color);
  if (i.state !== "on" || !Ki.includes(t) || !n || !s) return !1;
  const a = t === "hs" || t === "xy", o = (l) => a ? Math.max(...l) / 255 : 1, r = o(s), c = o(n);
  return r > 0 && c > 0 && s.every(
    (l, u) => Math.abs(l / r - n[u] / c) <= 2
  );
}
function er(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(Ie, i) ? Ie[i] : i;
}
function Yi(i, e, t) {
  const n = t.global_entity, s = Jt(i, e, "light").filter((o) => o !== n), a = [...new Set(t.entities ?? (s.length === 1 ? s : []))].filter((o) => o !== n && Ke("light", o)).map((o) => ({ id: o, global: !1 }));
  return Ke("light", n) && a.unshift({ id: n, global: !0 }), a;
}
function Ls(i) {
  const e = Ps(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => Yo.includes(t)),
      show_color: e.some((t) => Ki.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function Fs(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? Ps(i.attributes.hvac_modes) : void 0, t = ee(i?.attributes.supported_features), n = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: n(Tt.targetTemperature),
    range: n(Tt.targetRange),
    on: n(Tt.turnOn),
    off: n(Tt.turnOff)
  };
}
function tr(i, e, t) {
  const n = e.attributes, s = Ls(e), a = e.state === "on", o = a ? "Allumé" : "Éteint", r = i.readings?.power;
  if (W(r) && (t.power = a ? "on" : "off"), t.compactIcon = r?.icon && de(r) ? r.icon : a ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", a && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), Oe(
    t,
    ue.power,
    r,
    o,
    o,
    a ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const c = W(r) ? [a ? "off" : "on"] : ["on", "off"];
    for (const l of c)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (u) => u.state === l
      });
  }
  if (s?.show_brightness) {
    const c = ee(n.brightness), l = c === void 0 ? void 0 : Math.max(1, Math.round(c * 100 / 255));
    e.state === "on" && l !== void 0 && (de(i.readings?.brightness) && (t.compactValue = `${l}%`), Oe(t, ue.brightness, i.readings?.brightness, `${l} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: W(i.readings?.brightness) ? l : void 0
      }],
      confirmed: (u, d) => u.state === "on" && typeof d.brightness_pct == "number" && Math.abs((ee(u.attributes.brightness) ?? -255) - d.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const c = Ki.includes(String(n.color_mode)) ? Ii(n.rgb_color) : void 0;
    e.state === "on" && c && Oe(t, ue.color, i.readings?.color, Rn(c)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: c && W(i.readings?.color) ? Rn(c) : void 0
      }],
      confirmed: (l, u) => Qo(l, u.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const c = n.color_mode === "color_temp" ? ee(n.color_temp_kelvin) : void 0, l = js(
      "color_temp_kelvin",
      "Température de couleur (K)",
      W(i.readings?.color_temperature) ? c : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && c !== void 0 && Oe(t, ue.color_temperature, i.readings?.color_temperature, `${c} K`), i.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (u, d) => u.state === "on" && u.attributes.color_mode === "color_temp" && u.attributes.color_temp_kelvin === d.color_temp_kelvin
    });
  }
}
function ir(i, e, t, n, s) {
  const a = n.attributes, o = Je(e), r = Fs(n), c = r.modes ?? [], l = r.range && (!r.single || n.state === "heat_cool" || ee(a.temperature) === void 0 && ee(a.target_temp_low) !== void 0 && ee(a.target_temp_high) !== void 0), u = r.single && n.state !== "heat_cool" && !l, d = typeof a.temperature_unit == "string" ? a.temperature_unit : i?.config?.unit_system?.temperature, h = (v) => {
    const y = ee(a[v]);
    return y === void 0 ? "Indisponible" : Is(i, y, t, d);
  }, m = e.show_mode !== !1 && W(e.readings?.mode), b = e.show_target_temperature !== !1 && W(e.readings?.target_temperature);
  if (m || e.display || o.explicit) {
    const v = er(n.state), [y, w] = Ds(n.state), _ = n.state !== "off" ? y : c.includes("heat_cool") || c.includes("cool") && c.includes("heat") ? "mdi:sun-snowflake" : c.includes("cool") ? "mdi:snowflake" : c.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    s.bandMode = { key: n.state, label: v, color: w }, s.compactIcon = e.readings?.mode?.icon || _, m && (s.mode = s.bandMode, Oe(s, $e.mode, e.readings?.mode, v, v, _));
  }
  if (e.show_current_temperature !== !1 && Oe(s, $e.current_temperature, e.readings?.current_temperature, h("current_temperature")), (b || o.band_targets) && (l || u)) {
    const v = o.explicit || e.display ? o.band_targets : de(e.readings?.target_temperature);
    v && n.state !== "off" && !l && ee(a.temperature) !== void 0 && (s.compactValue = h("temperature").replace(/\s/g, "")), v && n.state !== "off" && l && ee(a.target_temp_low) !== void 0 && ee(a.target_temp_high) !== void 0 && (s.compactRange = [h("target_temp_low").replace(/\s/g, ""), h("target_temp_high").replace(/\s/g, "")]), b && Oe(s, $e.target_temperature, e.readings?.target_temperature, l ? `${h("target_temp_low")} – ${h("target_temp_high")}` : h("temperature"));
  }
  if (e.show_turn_on !== !1 && (!m || n.state === "off") && r.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (v) => v.state !== "off"
  }), e.show_turn_off !== !1 && (r.off || c.includes("off"))) {
    const v = r.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: v ? "turn_off" : "set_hvac_mode",
      data: v ? void 0 : { hvac_mode: "off" },
      pressed: m ? n.state === "off" : void 0,
      confirmed: (y) => y.state === "off"
    });
  }
  for (const [v, y] of Object.entries(Ie))
    !c.includes(v) || e.modes?.[v] === !1 || s.commands.push({
      key: `mode_${v}`,
      label: y,
      service: "set_hvac_mode",
      data: { hvac_mode: v },
      pressed: m ? n.state === v : void 0,
      confirmed: (w) => w.state === v
    });
  if (e.show_setpoint !== !1 && (l || u)) {
    const v = ee(a.target_temp_step), w = (l ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: _, label: f }) => js(
      _,
      d ? `${f} (${d})` : f,
      b ? a[_] : void 0,
      a.min_temp,
      a.max_temp,
      v !== void 0 && v > 0 ? v : "any"
    ));
    w.every((_) => _ !== void 0) && s.commands.push({
      key: l ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: w.map((_) => ({ ..._, unit: d })),
      mode: n.state,
      confirmed: (_, f) => _.state === n.state && w.every(({ key: k }) => Math.abs((ee(_.attributes[k]) ?? 1 / 0) - Number(f[k])) < 1e-6)
    });
  }
}
function Ni(i, e, t = !1) {
  const n = [], s = (l, u, d = !1) => {
    const h = T(i?.states, u), m = i?.connected !== !1 && te(h) !== void 0 && (l !== "light" || h?.state === "on" || h?.state === "off"), b = h?.attributes.friendly_name, v = typeof b == "string" && b.trim() ? b : u, y = {
      id: u,
      domain: l,
      label: d ? `Éclairage global : ${v}` : v,
      available: m,
      readings: [],
      commands: []
    };
    m && h && (l === "light" && a && tr(a, h, y), l === "climate" && o && ir(i, o, e.metrics?.temperature?.precision ?? 1, h, y), (l === "light" ? a : o)?.enabled === !1 && (y.commands = [])), (!m || y.readings.length || y.commands.length || t && (d || l === "climate")) && n.push(y);
  }, { lighting: a, climate: o } = e;
  if (a && (a.enabled !== !1 || a.information) && Object.keys(ue).some((l) => a[`show_${l}`] !== !1 || W(a.readings?.[l])))
    for (const { id: l, global: u } of Yi(i, e.area, a)) s("light", l, u);
  const r = o?.auto_entity ? Jt(i, e.area, "climate") : [], c = o?.entity ?? (r.length === 1 ? r[0] : void 0);
  if (o && (o.enabled !== !1 || o.information) && Ke("climate", c)) {
    const l = [
      o.show_mode !== !1 && W(o.readings?.mode),
      o.show_current_temperature !== !1 && W(o.readings?.current_temperature),
      o.show_target_temperature !== !1 && W(o.readings?.target_temperature),
      o.show_setpoint,
      o.show_turn_on,
      o.show_turn_off
    ];
    (Je(o).explicit || l.some((u) => u !== !1) || Object.keys(Ie).some((u) => o.modes?.[u] !== !1)) && s("climate", c);
  }
  return n;
}
function Hs(i, e, t) {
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
function Dn(i, e) {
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
  if (t.has(e.field)) return Hs(i, t, n);
}
const nr = 12e3, sr = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function gi(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && T(
    T(i.services, e),
    t
  ));
}
class ar {
  constructor(e, t) {
    this.host = e, this.openClimate = t, e.addController(this);
  }
  host;
  openClimate;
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
      !s || te(s) === void 0 || (n.command.mode !== void 0 && s.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(s, n.data) && this.finish(t, n, "État confirmé."));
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
    const c = a(), l = Ni(c, s).find((y) => y.id === t), u = l?.commands.find((y) => y.key === n);
    if (!l || !u || u.pressed || !c?.callService || !gi(c, l.domain, u.service)) return;
    const d = e.currentTarget.closest(".command");
    if (u.mode !== void 0 && !r && d?.getAttribute("data-mode") !== u.mode) return;
    const h = d?.querySelectorAll("input") ?? [], m = r ? Dn(u, r) : Hs(u, new Map(Array.from(h, ({ name: y, value: w }) => [y, w])));
    if (!m) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const b = T(c.states, t);
    if (b && u.confirmed(b, m)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const v = {
      command: u,
      data: m,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, v, "État non confirmé dans le délai prévu."), nr)
    };
    this.pending.set(t, v), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(l.domain, u.service, m, { entity_id: t }, !1), this.pending.get(t) !== v) return;
      v.acknowledged = !0, v.uncertain ? this.finish(t, v, v.uncertain) : this.updateStates(a());
    } catch (y) {
      const w = q(y) && ["unauthorized", "forbidden", "permission_denied"].includes(String(y.code));
      this.finish(t, v, w ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
    }
  }
  details(e, t) {
    if (e.startsWith("climate.")) {
      this.openClimate(e);
      return;
    }
    this.host.shadowRoot?.querySelector("dialog[open]") || (this.trigger = t instanceof HTMLElement ? t : void 0, this.selected = e, this.host.requestUpdate(), this.host.updateComplete.then(() => {
      this.host.isConnected && this.host.shadowRoot?.querySelector("dialog")?.showModal();
    }));
  }
  feedback(e) {
    return { pending: this.pending.has(e), message: this.messages.get(e) };
  }
  command(e, t, n, s, a) {
    const { id: o, label: r } = e, c = this.pending.has(o), l = (h) => s(h, o, t.key), u = `${t.label} — ${r}`;
    if (!t.fields) {
      const h = e.domain === "climate" && t.key !== "on" ? Ds(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${u} title=${u}
        style=${h ? `--mode-accent:${h[1]}` : g}
        aria-pressed=${t.pressed === void 0 ? g : String(t.pressed)}
        aria-disabled=${c || t.pressed ? "true" : g}
        ?disabled=${n} @click=${l}>
        <ha-icon aria-hidden="true" .icon=${h?.[0] ?? `mdi:${sr[t.key] ?? "tune"}`}></ha-icon>
        ${a ? t.label : g}
      </button>`;
    }
    const d = t.fields[0];
    if (d.type === "color") return p`<div class="command swatches">
      ${a ? p`<strong>Couleur</strong>` : g}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${d.key} .value=${G(d.value ?? "#000000")}
          ?disabled=${n || c} @change=${l}>
      </label>
      ${a ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([h, m]) => p`<button type="button" aria-label=${m} title=${m}
          style=${`background:${h}`} ?disabled=${n || c} @click=${(b) => {
      const v = b.currentTarget.closest(".command").querySelector("input");
      v.value = h, l(b);
    }}></button>`) : g}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const h = `${o}:${t.key}:${a}`, m = this.gestures.has(h), b = () => {
        const w = this.gestures.get(h);
        this.gestures.delete(h), w === !1 && this.host.requestUpdate(), w === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, v = t.key === "brightness" ? " %" : " K", y = d.value === void 0 ? "À régler" : `${d.value}${v}`;
      return p`<label class="command slider">
        ${a ? p`<strong>${d.label}</strong><span class="slider-value"
          .textContent=${m ? se : G(y)}></span>` : g}
        <input type="range" aria-label=${d.label} name=${d.key}
          min=${d.value === void 0 ? d.min - 1 : d.min} max=${d.max} step=${d.step}
          .value=${m ? se : G(String(d.value ?? d.min - 1))}
          aria-valuetext=${m ? se : d.value === void 0 ? G("À régler") : g}
          @pointerdown=${(w) => {
        w.isTrusted && w.isPrimary && w.button === 0 && this.gestures.set(h, !1);
      }}
          @pointerup=${b} @lostpointercapture=${b}
          @pointercancel=${() => {
        b(), this.host.requestUpdate();
      }}
          @blur=${b}
          @input=${(w) => {
        this.gestures.has(h) && this.gestures.set(h, !0);
        const _ = w.currentTarget;
        _.valueAsNumber < d.min && (_.valueAsNumber = d.min), _.removeAttribute("aria-valuetext");
        const f = _.closest("label")?.querySelector(".slider-value");
        f && (f.textContent = `${_.value}${v}`);
      }}
          @keydown=${(w) => {
        w.repeat && w.preventDefault();
      }}
          ?disabled=${n || c} @change=${(w) => {
        b(), l(w);
      }}>
      </label>`;
    }
    return t.fields.every((h) => h.type === "number" && h.value !== void 0) ? p`<div class="setpoints">${Ce(t.fields, (h) => `${t.mode}:${h.key}`, (h) => {
      if (h.type !== "number" || h.value === void 0) return g;
      const m = h.value, b = h.key === "target_temp_low" ? "heat" : h.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", v = (y) => {
        const w = { field: h.key, mode: t.mode, displayed: m, direction: y }, _ = `${y > 0 ? "Augmenter" : "Diminuer"} la ${h.label.toLowerCase()} — ${r}`, f = c || !Dn(t, w);
        return p`<button type="button" aria-label=${_} title=${_} aria-disabled=${String(n || f)}
            @click=${(k) => {
          !n && !f && s(k, o, t.key, w);
        }}>
            ${y > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${b}>
          ${a ? p`<strong>${h.label}</strong>` : g}
          <div class="stepper">${v(-1)}<b title=${h.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(m)}${a && h.unit ? ` ${h.unit}` : "°"}
          </b>${v(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? g}>
      ${t.fields.map((h) => h.type === "number" ? p`
        <label>${a ? h.label : g}
          <input type="number" aria-label=${h.label} name=${h.key} .value=${String(h.value ?? "")}
            min=${h.min} max=${h.max} step=${h.step} ?disabled=${n || c}
            @keydown=${(m) => {
      m.key === "Enter" && l(m);
    }}>
        </label>` : g)}
      <button type="button" title=${u} aria-label=${u}
        ?disabled=${n || c} @click=${l}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, s, a, o, r, c, l, u = !0) {
    const d = Math.max(1, Math.floor((s + 4) / 328)), h = Math.max(1, Math.floor((a + 1) / 42)), m = d * h, b = e.slice(0, m);
    m > 1 && e.length > m && e.at(-1)?.domain === "climate" && (b[m - 1] = e[e.length - 1]);
    const v = (s + 4) / Math.max(1, Math.min(d, b.length)) - 4, y = e.find(({ id: $ }) => $ === this.selected) ?? e[0], w = this.selected === "room" ? void 0 : y, _ = ($, x) => {
      const { id: S, label: C, commands: A } = $, z = t ? "" : this.messages.get(S), E = C.startsWith("Éclairage global : ") ? "Éclairage" : C === o ? $.domain === "light" ? "Lumière" : "Climat" : C;
      let D = v - 130;
      const N = x ? A : [...A].sort((P, B) => +(B.key === "temperature") - +(P.key === "temperature")).filter(({ key: P }) => {
        if (P === "range" || P === "color_temperature") return !1;
        const B = P === "brightness" ? 90 : P === "temperature" ? 128 : 36;
        return D < B ? !1 : (D -= B, !0);
      });
      return p`<section class="equipment-item" aria-label=${C}
        style=${$.mode ? `--hvac:${$.mode.color}` : g}>
        ${x ? g : p`<div class="caption">
          ${u ? p`<strong title=${C}>${E}</strong>` : p`<button class="caption-link" type="button" aria-label=${`Détails — ${C}`} ?disabled=${t}
              @click=${(P) => this.details(S, P.currentTarget)}>${E}</button>`}
          ${$.available ? $.readings.filter((P) => P.inline).slice(0, 1).map(({ narrow: P, description: B, powerIcon: ie }) => p`
               <span ?data-power=${!!ie} ?data-hvac-reading=${!!$.mode}
                 title=${B} aria-label=${B}>${ie ? p`
                <ha-icon aria-hidden="true" .icon=${ie} ?data-lit=${ie === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${B}</span>` : ge(P)}</span>`) : "Indisponible"}
        </div>`}
        ${x ? this.sheet($, N, n, t, r, l) : Ce(N, ({ key: P, mode: B }) => `${P}:${B}`, (P) => this.command(
        $,
        P,
        t || !gi(n, $.domain, P.service),
        r,
        !1
      ))}
        <span role="status" class=${x ? "" : "sr-only"}>${z ?? ""}</span>
        ${x || !u || !$.available && e.length <= m ? g : f($)}
      </section>`;
    }, f = ($) => p`
      <button type="button" class=${u ? "more" : "caption-link"} aria-label=${`Détails — ${$.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get($.id) ?? "Détails"}
         @click=${(x) => this.details($.id, x.currentTarget)}>${u ? e.length > m && $ === b.at(-1) && v >= 134 ? p`<b>+${e.length - m}</b>` : p`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails"}</button>`, k = v < 134 || a < 38;
    return p`
      ${c ? g : p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${k ? 1 : Math.min(d, b.length)}`}>
        ${k ? f(y) : Ce(b, ({ id: $ }) => $, ($) => _($, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${n?.themes?.darkMode === !1} @close=${($) => {
      if ($.currentTarget.open) return;
      this.selected = void 0;
      const x = this.trigger;
      this.trigger = void 0;
      const S = this.host.shadowRoot, C = this.host.ownerDocument.activeElement;
      if (x && S && (!x.isConnected || !S.activeElement && (C === this.host || C === this.host.ownerDocument.body))) {
        const A = x.dataset.bandFocus, z = A?.endsWith(":brightness") ? A.slice(0, -11) : A;
        (x.isConnected && !x.matches(":disabled") ? x : (z ? S.querySelector(`[data-band-focus="${CSS.escape(z)}"]:enabled`) : null) ?? S.querySelector(".band :is(.more,.shortcut,.console-access):enabled, .equipment :is(.more,.caption-link):enabled"))?.focus({ preventScroll: !0 });
      }
      this.host.requestUpdate();
    }}>
        ${this.selected ? p`
          <header>
            <h3 tabindex="-1">${w?.domain === "climate" ? "Chauffage et climatisation" : w?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${($) => $.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !w ? p`<select aria-label="Équipement" .value=${G(w?.id ?? "room")} @change=${($) => {
      const x = $.currentTarget, S = x.value;
      if (S.startsWith("info:")) {
        x.value = w?.id ?? "room", this.openClimate(S.slice(5));
        return;
      }
      this.selected = S, this.host.requestUpdate();
    }}>
              ${c ? p`<option value="room" ?selected=${!w}>Informations de la pièce</option>` : g}
              ${e.map(({ id: $, label: x, domain: S, commands: C }) => S === "climate" ? p`
                <option value=${`info:${$}`}>Fiche · ${x}</option>
                ${C.length ? p`<option value=${$} ?selected=${w?.id === $}>Commandes · ${x}</option>` : g}
              ` : p`<option value=${$} ?selected=${w?.id === $}>${x}</option>`)}
            </select>` : w ? p`<p class="sheet-device">${w.label}</p>` : g}
          ${w ? Ce([w], ({ id: $ }) => $, ($) => _($, !0)) : g}
          ${c && w ? p`<details class="sheet-details"><summary>Informations de la pièce</summary>${c}</details>` : c}
        ` : g}
      </dialog>
    `;
  }
  sheet(e, t, n, s, a, o) {
    const r = e.domain === "climate", c = (b) => Ce(b, (v) => `${v.key}:${v.mode}`, (v) => this.command(e, v, s || !gi(n, e.domain, v.service), a, !0)), l = ({ description: b, normal: v, kind: y, automatic: w }) => p`
      <div class="equipment-reading" title=${y === "equipment-temperature" ? `Température interne (PAC) : ${v.value ?? ""}` : b}>
        ${y === "equipment-temperature" && w ? p`<span>Température interne (PAC) <b>${v.value}</b></span>` : p`<span>${ge(v, !1, " :")}</span>`}
      </div>`, u = e.readings.find(({ kind: b }) => b === "mode"), d = e.readings.find(({ kind: b }) => b === "power"), h = e.readings.filter(({ kind: b, automatic: v, normal: y }) => r ? b === "equipment-temperature" || b === "setpoint" && (!t.some((w) => w.key === "temperature" || w.key === "range") || !v && (y.icon || y.label)) : b !== "power" && b !== "brightness" && !(v && b === "color-temperature" && t.some((w) => w.key === "color_temperature"))), m = e.readings.find(({ kind: b, automatic: v }) => b === "brightness" && (!v || !t.some((y) => y.key === "brightness")));
    return p`
      ${r && (o?.temperature || o?.humidity) ? p`<div class="sheet-ambient">
        ${o.temperature ? p`<span>Température ambiante</span><strong>${o.temperature}</strong>` : g}
        ${o.humidity ? p`<small>Humidité · ${o.humidity}</small>` : g}
      </div>` : g}
      ${e.available ? g : p`<p>Indisponible</p>`}
      ${u && e.mode ? u.automatic ? p`<p class="sheet-state"><span>Mode sélectionné</span> <b>${e.mode.label}</b></p>` : l(u) : g}
      ${d && e.power ? d.automatic ? p`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : g} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : l(d) : g}
      ${m ? l(m) : g}
      ${t.some((b) => !b.fields) ? p`<div class=${r ? "mode-grid" : "light-actions"}>
        ${c(t.filter((b) => !b.fields))}
      </div>` : g}
      ${c(t.filter((b) => b.fields))}
      ${h.length ? p`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${h.map(l)}</details>` : g}
      ${e.available && !e.readings.length && !t.length ? p`<p>Aucune lecture ni commande affichée.</p>` : g}
    `;
  }
}
const or = ce`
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
`, Us = "#ffd8a4";
function rr({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: s } = i;
  if (e === "color_temp" || e === void 0) {
    const a = typeof t == "number" && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (a && Number.isFinite(a)) {
      const o = Math.max(0, Math.min(1, (a - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * o)}, ${Math.round(169 + 61 * o)}, ${Math.round(96 + 159 * o)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && s.some((a) => a > 0) ? `rgb(${s.join(", ")})` : Us;
}
function cr(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  function o(d) {
    const h = T(n, d)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((m) => typeof m == "string" && m.startsWith("light.") && m !== d) : [];
  }
  function r(d, h) {
    if (!(d === h || a.has(d))) {
      a.add(d);
      for (const m of o(d)) r(m, h);
    }
  }
  function c(d) {
    if (s.has(d)) return;
    s.add(d);
    const h = T(n, d);
    if (!h) return;
    const m = o(d), b = m.filter((v) => ["on", "off"].includes(T(n, v)?.state ?? ""));
    if (b.length && (b.length === m.length || h.state !== "on")) b.forEach(c);
    else if (h.state === "on") {
      t.set(d, h);
      for (const v of m) r(v, d);
    }
  }
  e.forEach(c);
  let l = 0;
  const u = /* @__PURE__ */ new Set();
  for (const [d, h] of t) {
    if (a.has(d)) continue;
    const { brightness: m, color_mode: b, supported_color_modes: v } = h.attributes, w = !(b === "onoff" || Array.isArray(v) && v.length === 1 && v[0] === "onoff") && typeof m == "number" && Number.isFinite(m) ? Math.max(0, Math.min(255, m)) / 255 : 0.75;
    l = Math.max(l, w), w > 0 && u.add(rr(h));
  }
  return { power: l, color: u.size === 1 ? [...u][0] : Us };
}
const lr = ce`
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
`, Pn = 184, dr = { up: -45, down: 45, steady: 0 };
function jn(i) {
  return p`<span class="trend" data-trend=${i} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${dr[i]} 12 12)`}/>
    </svg>
  </span>`;
}
class ur extends ye {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new ar(this, (e) => this.moreInfo(e));
  temperatureTrend = new Lt(() => this.requestUpdate());
  humidityHistory = new Lt(() => this.requestUpdate());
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
    return document.createElement(Mi);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Ei, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = Ho(e), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = Ni(void 0, this.config).filter((a) => a.domain === "climate" || a.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const n = mt(this.config) === "immersive";
    this.compact = n || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || Je(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((a) => a.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !n), this.toggleAttribute("noctis-immersive", n), n || this.style.removeProperty("--noctis-intrinsic-height");
    const s = this.config.background;
    this.image = n ? s?.cozy ? { ...s, zones: So(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const $ = zo(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify($) && (this.lights = $, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? Ni(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const s = T(t?.areas, e.area), a = Et(t?.areas, e.area), o = e.name?.trim(), r = e.show_name === !1 ? void 0 : o || a || "Pièce", c = Oi(t, e.area), l = Ze(e), u = mt(e) === "standard" && e.illumination && e.illumination !== "none", d = e.color_icon ?? e.lighting?.show_indicator ?? !0, h = e.lighting || l === "light" || u || d ? Yi(t, e.area, e.lighting ?? {}) : [], m = e.lighting?.global_entity && e.lighting.entities === void 0 ? h.filter(($) => $.global) : h, b = h[0]?.id, v = T(t?.states, b), y = v?.attributes.icon, w = l === "area" ? s?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof y == "string" && y.trim() ? y : T(t?.entities, b)?.icon || void 0 : void 0, _ = cr(t, m.map(({ id: $ }) => $)), f = {
      presentation: e.presentation ?? Ei,
      title: r,
      area: e.show_area !== !1 && a !== r ? a : void 0,
      icon: w,
      iconEntity: l === "light" && !w ? v : void 0,
      hasLightIconSlot: l === "light" && !!b,
      iconOn: d && _.power > 0,
      iconColor: d && _.power > 0 ? _.color : void 0,
      illumination: u ? _ : void 0,
      metrics: Uo(e).flatMap(($) => {
        const x = e.metrics?.[$.key], S = [], C = Rs(t, $, x, s, c, S);
        if (x?.active_only && !C.active) return [];
        if (x?.opening_visibility === "open" && C.opening !== "open") return [];
        const A = this.compact && !x?.content && (!x?.mode || x.mode === "auto"), z = A ? {
          ...x,
          content: "icon",
          mode: $.key === "temperature" ? "value" : "auto"
        } : x;
        A && $.key === "humidity" && !x?.icon && !C.unavailable && (C.icon = "mdi:water-outline");
        const E = C.value, D = T(t?.states, S[0]), N = e.history?.color_values && $.domain === "sensor" && D && !C.unavailable ? _a(
          e.history,
          $.key,
          D.state,
          D.attributes.unit_of_measurement,
          !this.image && t?.themes?.darkMode === !1
        ) : void 0, P = `${$.label} : ${E}`;
        if (this.compact && $.domain === "sensor" && !C.unavailable) {
          C.value = C.compactValue = C.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const ve = $.key === "humidity" && T(t?.states, S[0]);
          ve && ve.attributes.unit_of_measurement === "%" && (C.value = C.compactValue = `${Math.round(Number(ve.state))}%`);
        }
        const B = $.key === "humidity", ie = $.key === "temperature" ? x?.precision ?? 1 : 0, _e = `−88${ie ? `,${"8".repeat(ie)}` : ""}`;
        let K = D?.attributes.unit_of_measurement;
        $.key === "temperature" && S[0] && (typeof K == "string" ? this.lastTemperatureUnit = { id: S[0], unit: K } : C.unavailable && this.lastTemperatureUnit?.id === S[0] ? K = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const he = B ? "100%" : `${_e}${K === "K" ? " K" : K === "°F" ? "°F" : "°"}`, Re = this.compact ? Zt($, {
          ...C,
          icon: $.icon,
          statusIcon: void 0,
          value: $.domain === "sensor" ? he : "Indisponible",
          compactValue: $.domain === "sensor" ? he : "Indisp."
        }, z, !0) : void 0;
        return [{
          ids: S,
          field: $.field,
          description: P,
          value: C.unavailable ? void 0 : E,
          comfort: N,
          opening: C.opening,
          console: x?.mode === "console",
          history: $.domain === "sensor" ? "history" : void 0,
          variants: Zt($, C, z, this.compact),
          sizing: Re
        }];
      })
    };
    if (this.compact) {
      const $ = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      f.metrics.sort((x, S) => $.findIndex((C) => C === x.field) - $.findIndex((C) => C === S.field));
    }
    for (const $ of Os(t, e)) {
      const { status: x, icon: S, label: C, description: A } = Ko(t, $);
      $.visibility === "open" && x === "closed" || f.metrics.push({
        field: `opening:${$.entity}`,
        ids: [$.entity],
        description: `${C} : ${A}`,
        opening: x,
        legacyGroup: $.legacy_group,
        variants: [{ kind: "icon", icon: S }]
      });
    }
    if (!this.compact && f.metrics.some(($) => $.legacyGroup)) {
      const $ = (x) => {
        const S = re.findIndex((C) => C.field === x.field || C.key === x.legacyGroup);
        return S === -1 ? re.length : S;
      };
      f.metrics.sort((x, S) => $(x) - $(S));
    }
    const k = JSON.stringify(f);
    k !== this.signature && (this.signature = k, this.compact || (this.measuredLayout = void 0), this.room = f);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || Pn) / 50;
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
      const l = parseFloat(n.getPropertyValue(r));
      return Number.isFinite(l) && l >= 0 ? l : c;
    }, a = Bo(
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
      const s = n === "temperature" && En(e), a = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, o = n === "temperature" ? this.temperatureTrend : this.humidityHistory, r = (s || a) && de(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((c) => c.field === `show_${n}`)?.ids[0] : void 0;
      o.sync(this.homeAssistant, r, a, s);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: s, scale: a } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!s || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return g;
    const o = n.coloring === "comfort" && a ? ka(n, e, a, !this.image && this.homeAssistant?.themes?.darkMode === !1) : void 0, r = `comfort-${e}`, c = t?.trace !== void 0, l = o ? `url(#${r})` : "currentColor";
    return p`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${c} data-half=${t?.half ?? g}
      style=${Q({
      color: n[`${e}_color`] ?? Qn[e],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${c ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${o ? ni`<defs><linearGradient id=${r} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${c ? t.height : 100}>
        ${o.map((u) => ni`<stop offset=${u.offset} stop-color=${u.color}/>`)}
      </linearGradient></defs>` : g}
      <path d=${t?.trace ?? s} vector-effect="non-scaling-stroke" stroke=${l} stroke-linecap="round"
        stroke-width=${c ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!c && o && t && e === "humidity" && n.temperature !== !1 ? "7 3" : g}/>
      ${t?.terminal ? ni`<path class="history-terminal" d=${t.terminal.path} stroke=${l} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : g}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!is(n?.style)) return g;
    const { padding: s, rows: a, side: o, size: r, widths: c } = e, l = a.map((_) => {
      const f = _.filter((k) => k !== "title");
      return f.reduce((k, $) => k + c.get($), 0) + Math.max(0, f.length - 1) * 3;
    }), u = n?.width === "indicators", d = o ? r : t.width, h = u ? Math.max(...l) : n?.width === "card" ? t.width : d, m = o ? t.height : r;
    if (h <= 0 || m <= 0) return g;
    const b = u ? s : void 0, v = n?.layout === "split", y = (m - (a.length * 47 - 3)) / 2;
    let w;
    return ["temperature", "humidity"].map((_) => {
      const f = { width: h, height: v ? m / 2 : m, inset: b };
      v && (f.half = _ === "temperature" ? "top" : "bottom");
      const { path: k } = _ === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[_] !== !1 && k) {
        let $ = this.historySignatures.get(_);
        ($?.path !== k || $.width !== h || $.height !== f.height) && ($ = { path: k, width: h, height: f.height, drawing: Sa(k, h, f.height, _, this.ownerDocument) }, this.historySignatures.set(_, $)), f.trace = $.drawing.trace;
        const x = Math.min($.drawing.x, h - 4), S = $.drawing.y, C = S + (f.half === "bottom" ? f.height : 0), A = h - x + (b ?? 0), z = u ? s + x : d - A, E = (N) => a.some((P, B) => {
          const ie = y + B * 47, _e = P.includes("title") ? d - s : s + l[B];
          return C + 5 > ie && C - 5 < ie + 44 && N + 5 > s && N - 5 < _e;
        }), D = w && Math.abs(x - w.x) < 10 && Math.abs(C - w.y) < 10;
        if (x >= 4 && S >= 4 && S <= f.height - 4) {
          const N = !(D && w?.ltr) && !E(A), P = !(D && w?.rtl) && !E(z);
          if (N || P) {
            const B = _ === "humidity" ? ns(x, S, 3) : `M${x - 1} ${S + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            f.terminal = { path: B, ltr: N, rtl: P }, w = { x, y: C, ltr: N, rtl: P };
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
        for (const { target: a, contentRect: { width: o, height: r }, borderBoxSize: c, contentBoxSize: l } of s)
          if (a === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), a === e) {
            const u = Math.max(0, (c[0]?.blockSize ?? r) - (l[0]?.blockSize ?? r));
            (o !== this.viewportSize?.width || r !== this.viewportSize.height || u !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: o, height: r }, this.viewportBlockInsets = u, this.sizeImage();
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
      const _ = Object.fromEntries(e.map(({ field: $ }, x) => [$, r[x].widths])), f = Object.fromEntries(["show_temperature", "show_humidity"].map(($) => [
        $,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${$}]`)].map((x) => x.offsetWidth + 1)
      ])), k = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (k !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(_) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(f)) && (this.headingWidth = k, this.bandWidths = _, this.emphasisWidths = f, this.requestUpdate());
      return;
    }
    const { width: c, height: l } = this.viewportSize, u = l - 2 * Y.padding, d = this.controls?.length ?? 0, h = (n ? Y.titleHeight + Y.gap : 0) + (e.length ? Y.metricHeight + Y.gap : 0), m = Math.max(1, Math.floor((u - h + 1) / 42)), b = Math.max(1, Math.floor((c - 4) / 328)), v = d && c > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      u,
      c < 142 ? 40 : Math.min(m, Math.ceil(d / b)) * 42 - 1
    ))) : 0, y = l - (v ? v + Y.gap : 0);
    this.equipmentHeight !== v && (this.equipmentHeight = v);
    const w = Go({ width: c, height: y }, r, t, !!n, !!s);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(w) && (this.measuredLayout = w);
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
    const t = this.config?.climate ?? {}, n = Je(t), s = e.mode?.key === "auto" && e.compactRange && e.readings.some((v) => v.kind === "mode" && v.inline && v.automatic) && e.readings.some((v) => v.kind === "setpoint" && v.inline && v.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || s)) return;
    const a = e.bandMode, o = n.band_icon, r = n.band_name ? a?.key === "heat_cool" ? "Chaud / froid" : a?.label ?? "Indisponible" : "", c = n.band_targets ? e.compactRange : void 0, l = n.band_targets ? e.compactValue : void 0, u = Math.max(l?.length ?? 0, ...c?.map((v) => v.length) ?? []), d = u ? 8 * u + (c ? 31 : 9) : 0, h = r ? r.length * 8 + 8 : 0, m = Math.max(44, (o ? 25 : 0) + h + d + 6), b = c ? p`<span class="band-dual" aria-hidden="true">${c.map((v, y) => p`
      <span data-tone=${y ? "cool" : "heat"}><ha-icon .icon=${y ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${v}</span>`)}</span>` : l ? p`<span>${l}</span>` : g;
    return { icon: o, name: r, targets: b, width: m, targetWidth: d, nameWidth: h, mode: a };
  }
  shortcut(e, t, n, s = !0, a = !1, o = !1) {
    const { id: r, domain: c, commands: l, label: u, compactIcon: d, indicator: h, compactValue: m, compactRange: b, power: v } = e, y = l.filter((I) => I.key === "on" || I.key === "off"), w = s && c === "light" && y.length > 0 && !this.config?.lighting?.tap_details, _ = (I) => {
      this.inEditor() || this.panel.details(r, I);
    }, { pending: f, message: k } = this.panel.feedback(r), $ = w ? y.length === 1 ? y[0].label : "Marche / arrêt" : "Détails", x = w ? T(this.homeAssistant?.states, r)?.state : void 0, S = `${$}:${x ?? ""}`, C = e.readings.filter((I) => I.inline), A = a ? void 0 : C.find((I) => I.kind === "mode"), z = C.find((I) => I.kind === "setpoint"), E = this.climateContents(e), D = E ? E.mode : A ? e.mode : void 0, N = A?.automatic, P = C.some((I) => I.kind === "power") && v ? v === "on" ? "Allumé" : "Éteint" : void 0, B = m ?? b?.join(" – "), ie = [`${$} — ${n?.title ?? u}`, D?.label ?? P, B].filter(Boolean).join(" · "), _e = e.available ? c === "climate" && !A && !E ? "mdi:thermostat" : d ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", K = t && z?.automatic ? b : void 0, he = A && !N ? t ? A.normal : A.narrow : void 0, Re = !a && (c === "light" || !he && (!t || !z || !!A)), ve = (I, X) => {
      const le = I.getBoundingClientRect();
      return X.clientX >= le.left && X.clientX < le.right && X.clientY >= le.top && X.clientY < le.bottom;
    }, De = p`<button class="shortcut" type="button" data-domain=${c} data-band-focus=${r}
      style=${Q({ "--lamp": n ? this.room?.iconColor : h, "--hvac": D?.color })}
      ?data-on=${n ? n.on : !!h}
      data-hvac-mode=${D?.key ?? g}
      ?data-selected=${!!E}
      ?data-setpoint-slot=${!E && t && c === "climate" && !he && (A || !e.available) && !(K && N)}
      data-light-state=${v ?? g}
      title=${k ?? ie}
      aria-label=${ie} aria-busy=${String(f)} ?disabled=${this.inEditor()}
      @pointerdown=${(I) => {
      if (this.cancelHold(), this.cancelTap = !I.isPrimary || I.button !== 0, this.pressed = I.isTrusted && !this.cancelTap ? { target: I.currentTarget, action: S } : void 0, this.cancelTap || !I.isTrusted || !w) return;
      const X = I.currentTarget;
      X.setPointerCapture(I.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), X.isConnected && ve(X, I) && !this.config?.lighting?.disable_hold && _(X);
      }, 500);
    }}
      @pointermove=${(I) => {
      this.hold && !ve(I.currentTarget, I) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(I) => {
      ve(I.currentTarget, I) || (this.cancelTap = !0), this.cancelHold();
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
      const X = this.pressed?.target === I.currentTarget && this.pressed?.action === S;
      if (this.pressed = void 0, !I.isTrusted || I.detail && (this.cancelTap || !X) || this.inEditor()) return;
      if (!w) return _(I.currentTarget);
      const le = T(this.homeAssistant?.states, r)?.state;
      le !== "on" && le !== "off" || this.panel.activate(
        I,
        r,
        le === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${E ? p`
          ${E.icon ? p`<ha-icon aria-hidden="true" .icon=${_e}></ha-icon>` : g}
          ${E.name && (t || !E.icon && !E.targetWidth) ? p`<span>${E.name}</span>` : g}
          ${t || o || !E.icon ? E.targets : g}` : p`
        ${n ? n.icon : Re && !(K && N) ? p`<ha-icon aria-hidden="true"
          .icon=${f ? "mdi:clock-outline" : _e}></ha-icon>` : g}
        ${he ? ge(he, !1, " :") : g}
        ${t && N && D?.key === "off" ? p`<span>${D.label}</span>` : g}
        ${K ? p`<span class="band-dual" aria-hidden="true">${K.map((I, X) => p`
          <span data-tone=${X === 0 ? "heat" : "cool"}>
            ${N && D?.key === "heat_cool" ? p`<ha-icon .icon=${X === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : g}${I}
          </span>`)}</span>` : t && z && B ? z.automatic ? p`<span>${B}</span>` : ge(z.normal, !1, " :") : g}
        ${t && c === "climate" ? C.filter((I) => I.kind === "equipment-temperature" && !I.automatic).map((I) => ge(I.normal, !1, " :")) : g}`}
    </button>`;
    return yt(r, c === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== g}>
       ${De}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : g}
    </div>` : De);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: s, power: a } = e, o = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return g;
    if (o) return p`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${a === "on" ? s ?? "Allumé" : a === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(h) => this.panel.details(t, h.currentTarget)}>
      ${o !== "value" ? p`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : g}
      ${o !== "icon" ? s ?? (a === "on" ? "On" : a === "off" ? "Off" : "—") : g}</button>`;
    const r = e.readings.filter((h) => h.inline), c = r.some((h) => h.kind === "brightness"), l = r.filter((h) => h.kind === "brightness" || !h.automatic || h.kind === "power" && !c), u = !e.available && (de(this.config?.lighting?.readings?.power) || de(this.config?.lighting?.readings?.brightness)), d = a === "on" ? "Allumé" : a === "off" ? "Éteint" : void 0;
    return l.length || u ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, d, s].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(h) => {
      this.inEditor() || this.panel.details(t, h.currentTarget);
    }}>${l.map((h) => h.automatic ? h.kind === "brightness" ? s : d : ge(h.normal, !1, " :"))}${u ? "Indisp." : g}</button>` : g;
  }
  renderBand(e, t, n) {
    const s = this.controls ?? [], a = s.filter((M) => M.domain === "climate" ? t.climate?.information !== !1 : M.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), o = s.filter((M) => M.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && o.length === 1 && a.push(o[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !a.some((M) => M.domain === "light") ? s.find((M) => M.domain === "light") : void 0;
    r && a.unshift(r);
    const c = s, l = a.find((M) => M.domain === "light"), u = this.inEditor(), d = [], h = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), b = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : g, v = !!t.room_icon || Ze(t) === "none", y = !e.icon && !e.iconEntity, w = !e.title && !e.area && l && v && y ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, _ = [e.title, e.area].filter(Boolean).join(" · ") || w || (t.room_icon && b !== g ? l?.label || "Pièce" : ""), f = l ? this.lightReadingShortcut(l) : g;
    if (!l && t.lighting?.information && o.length > 1 && de(t.lighting.readings?.power)) {
      const M = o.filter((F) => F.power === "on").length, R = t.lighting.display ?? "both", j = R === "both" ? 68 : 44;
      d.push({ key: "light-reading", minimum: j, width: j, priority: 5, render: () => p`
        <button class="brightness-shortcut" type="button" aria-label="Détails des éclairages" ?disabled=${u}
          @click=${(F) => this.panel.details(o[0].id, F.currentTarget)}>
          ${R !== "value" ? p`<ha-icon .icon=${M ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : g}
          ${R !== "icon" ? o.every((F) => F.available) ? `${M}/${o.length}` : "—" : g}
        </button>` });
    }
    const k = a.find((M) => M.domain === "climate"), $ = t.climate?.hide_icon_when_off === !0 && k?.available === !0 && T(this.homeAssistant?.states, k.id)?.state === "off", x = n.width < 225 ? 58 : b !== g ? 84 : 62, S = b === g ? 16 : 43;
    _ && d.push({
      key: "title",
      minimum: x,
      width: x,
      priority: 1,
      preferred: Math.max(x, this.headingWidth + S),
      fallback: !!l,
      render: () => {
        const M = p`<div class="identity" ?data-icon-pending=${w && e.hasLightIconSlot}
        title=${_}>
        ${e.title ? p`<h2>${e.title}</h2>` : g}
        ${e.area ? p`<div class="area">${e.area}</div>` : g}
        ${w ? p`<span>${w}</span>` : g}
      </div>`;
        return l ? this.shortcut(
          l,
          !1,
          { contents: M, icon: b, on: e.iconOn, title: _ },
          !r
        ) : p`<div class="static-identity" ?data-on=${e.iconOn}>
          ${b}
          ${M}
        </div>`;
      }
    });
    for (const M of e.metrics) {
      const { ids: R, description: j, variants: F, field: H, history: V } = M, ne = this.bandWidths[H];
      if (M.console || !ne || !R.length && !M.value) continue;
      const U = H === "show_temperature" && En(t) && M.value ? this.temperatureTrend.direction : void 0, it = F.map((J, pe) => ({ variant: J, index: pe, width: Math.max(44, ne[pe]), trend: void 0 })), Me = U ? [
        ...it.flatMap(({ variant: J, index: pe }) => J.value || J.kind === "icon" ? [{ variant: J, index: pe, width: Math.max(44, ne[pe] + 17), trend: U }] : [])
      ] : it, Pe = () => Me.find((J) => J.width <= X.get(H)), je = H === "show_temperature" || H === "show_humidity";
      je && h.set(H, () => {
        const J = Pe();
        return (this.emphasisWidths[H]?.[J.index] ?? 1 / 0) + (J.trend ? 18 : 0);
      });
      const nt = Me.map((J) => J.width), Qi = U === "up" ? "en hausse" : U === "down" ? "en baisse" : "stable";
      d.push({
        key: H,
        minimum: Math.min(...nt),
        width: nt[0],
        alternatives: nt,
        priority: H === "show_temperature" ? 2 : H === "show_humidity" ? 4 : H === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: J, trend: pe } = Pe(), Bs = je && !M.value && !!J.value;
          return p`
          <button type="button" data-metric=${H} data-band-focus=${H} class="metric" data-opening=${M.opening ?? g}
            style=${Q({ "--measure-color": M.comfort })}
            data-opening-entity=${H.startsWith("opening:") ? R[0] : g}
           title=${pe ? `${j} · Tendance ${Qi}` : j}
          data-variant=${J.kind}
           aria-label=${pe ? `${j} · Tendance ${Qi}` : j} ?disabled=${u || !R.length}
           @click=${(Vs) => R.length === 1 ? this.moreInfo(R[0], V) : this.panel.details("room", Vs.currentTarget)}>
           <span class="metric-body" ?data-emphasis=${m.has(H)} aria-hidden="true">
             ${Bs ? p`<span class="value ambient-unavailable">Indisp.</span>` : ge(J, !1, "", je)}
             ${pe ? jn(pe) : g}
           </span>
           ${J.value && H === "show_temperature" ? this.graph("temperature") : J.value && H === "show_humidity" ? this.graph("humidity") : g}
        </button>`;
        }
      });
    }
    for (const M of a) {
      if (M === l && _) continue;
      const R = M === k && $, j = this.climateContents(M);
      if (j) {
        const { icon: U, name: it, width: Me, targetWidth: Pe } = j;
        if (R || !U && !it && !Pe) continue;
        const je = Me - j.nameWidth;
        d.push({
          key: "climate",
          width: Me,
          minimum: U ? 44 : Math.max(44, Pe || Me),
          alternatives: U && it && Pe ? [Me, je] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (nt) => this.shortcut(M, nt, void 0, !1, !1, N.widths.get("climate") === je)
        });
        continue;
      }
      const F = M.readings.some((U) => U.inline && (U.kind === "setpoint" && (M.compactValue || M.compactRange) || U.kind === "equipment-temperature" && !U.automatic));
      if (R && !F) continue;
      const H = M.domain === "light" ? f !== g : R ? F : t.climate?.show_target_temperature !== !1 && de(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && de(t.climate.readings.current_temperature), V = M.domain === "climate" && M.readings.some((U) => U.inline && !U.automatic), ne = V || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      d.push({
        key: M.domain,
        minimum: R ? ne : 44,
        width: H ? M.domain === "climate" ? ne : 106 : 44,
        priority: M === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !R,
        render: (U) => this.shortcut(M, U && H || V, void 0, M !== r, R)
      });
    }
    if (_ && f !== g) {
      const M = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((R) => de(R) && (R.content || R.mode && R.mode !== "auto")) ? 106 : 62;
      d.push({
        key: "light-reading",
        minimum: M,
        width: M,
        priority: 7,
        render: () => f
      });
    }
    const C = e.metrics.some((M) => M.console), A = c.some((M) => M.domain === "light" ? M.commands.length || M.readings.length || !M.available && t.lighting?.enabled !== !1 : M.commands.length), z = !d.length && !c.length && !C;
    if (z && !this.image) return g;
    const E = l && !u ? this.panel.feedback(l.id).message : void 0;
    !z && t.show_more !== !1 && d.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => p`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
         title="Détails" ?disabled=${u}
         @click=${(M) => this.panel.details(c[0]?.domain === "light" ? c[0].id : "room", M.currentTarget)}>…</button>` });
    const D = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((R) => R.field.startsWith("opening:"))) {
        const R = ["title", ...Ti(t, !_), "more", "console"], j = new Map(
          e.metrics.filter((V) => V.legacyGroup).map((V) => [V.field, V.legacyGroup])
        ), F = (V) => {
          if (V === "light" || V === "light-reading") return "lighting";
          const ne = V.startsWith("opening:") ? j.get(V) ?? "openings" : V.startsWith("show_") ? V.slice(5) : V, U = t.indicator_order;
          return zi(ne) && U?.includes("openings") && !U.includes(ne) ? "openings" : ne;
        }, H = (V) => {
          const ne = F(V), U = j.get(V) ?? V.slice(5);
          return R.indexOf(ne) * 3 + (ne !== "openings" || U === "doors" ? 0 : U === "windows" ? 1 : 2);
        };
        d.sort((V, ne) => H(V.key) - H(ne.key));
      }
      const M = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return qn(n, M, d, !!this.image);
    };
    let N = D();
    if ($ && k && !Je(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !N.widths.has("climate") && t.show_more === !1 && !(l && N.widths.has(_ ? "title" : "light"))) {
      const M = d.findIndex((j) => j.key === "climate"), R = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${k.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${u}
          @click=${(j) => this.panel.details(k.id, j.currentTarget)}>Climat</button>`
      };
      M >= 0 ? d.splice(M, 1, R) : d.push(R), N = D();
    }
    const P = l && l !== r && !t.lighting?.tap_details && l.commands.some((M) => M.key === "on" || M.key === "off"), B = l && N.widths.has(_ ? "title" : "light") && (!P || !t.lighting?.disable_hold), ie = N.widths.has("light-reading") || B, _e = !N.widths.has("climate") && c.some((M) => M.domain === "climate");
    if (t.show_more === !1 && !ie && (C || A || _e)) {
      const M = c[0], R = C || M?.domain === "climate" && M.commands.length ? "room" : M?.id ?? "room";
      d.push({ key: "console", minimum: 44, width: 72, priority: R === "room" ? -1 : 0, fallback: !0, render: (j) => p`
        <button type="button" class="console-access" data-band-focus="console" aria-label=${C ? "Ouvrir la console de la pièce" : "Commandes de la pièce"}
          aria-haspopup="dialog" ?disabled=${u}
          @click=${(F) => this.panel.details(R, F.currentTarget)}>
           ${j ? C ? "Détails" : "Réglages" : C ? "Infos" : "Régler"}
        </button>` }), N = D();
    }
    const { side: K, overlay: he, padding: Re, blockPadding: ve, size: De } = N, I = !this.image && t.band !== "side" && n.width >= 225 && qn({ width: n.width, height: 104 }, t.band, d, !1).rows.length === 2, X = new Map(N.widths);
    for (const M of N.rows) {
      let R = (K ? De : n.width) - 2 * Re - 3 * (M.length - 1) - M.reduce((j, F) => j + (F === "title" ? d.find((H) => H.key === F).preferred : N.widths.get(F)), 0);
      for (const j of ["show_temperature", "show_humidity"]) {
        if (!M.includes(j)) continue;
        const F = N.widths.get(j), H = Math.max(0, (h.get(j)?.() ?? 1 / 0) - F);
        H <= Math.max(0, R) && (m.add(j), N.widths.set(j, F + H), R -= H);
      }
    }
    const le = (M) => {
      const R = d.find((F) => F.key === M), j = N.widths.get(M);
      return p`<div class=${M === "title" ? "band-identity" : "cell"} data-band-group=${M}
        style=${Q({ width: `${j}px` })}>${R.render(j === R.width)}</div>`;
    }, Ws = p`<div class="room-summary">
      ${_ ? p`<strong>${_}</strong>` : g}
       ${e.metrics.map(({ description: M, ids: R, history: j }) => p`
        ${R.length === 1 ? g : p`<span>${M}</span>`}
        ${R.map((F) => yt(F, p`
           <button type="button" ?disabled=${u} @click=${() => this.moreInfo(F, j)}>
            ${R.length === 1 ? M : F}
          </button>`))}`)}
    </div>`, Xi = wt(t.background_opacity);
    return p`
      ${this.image ? p`<div class="art" style=${Q({
      bottom: !K && !he ? `${zs}px` : void 0,
      right: K ? `${Ji(n.width)}px` : void 0
    })}>${Io(this.image, this.lights)}</div>` : g}
       ${N.rows.length ? p`<div class="band" ?data-side=${K} ?data-overlay=${he} ?data-immersive=${!!this.image}
        ?data-faint-background=${Xi !== void 0 && Xi <= 40}
        ?data-two-rows=${I}
        style=${Q({
      "--lamp": e.iconColor,
      width: K ? `${De}px` : void 0,
      height: K ? void 0 : `${De}px`,
      padding: `${ve}px ${Re}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(N, n)}
        ${N.rows.map((M) => {
      const R = M.filter((j) => j !== "title");
      return p`<div class="band-row">
            ${M.includes("title") ? le("title") : g}
            ${R.length ? p`<div class="band-indicators">${Ce(R, (j) => j, le)}</div>` : g}
          </div>`;
    })}
        <span class="sr-only" role="status">${E}</span>
       </div>` : g}
      ${this.panel.render(
      c,
      u,
      this.homeAssistant,
      n.width,
      n.height,
      e.title,
      (M, R, j, F) => {
        this.panel.activate(
          M,
          R,
          j,
          this.config,
          () => this.homeAssistant,
          this.inEditor(),
          F
        );
      },
      Ws,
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
    return Wi("Noctis Room Card", p`
      ${e?.illumination && this.config ? p`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${Q({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : g}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : g}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? p`<div class="heading-probe" style=${Q({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? p`<b>${e.title}</b>` : g}${e.area ? p`<small>${e.area}</small>` : g}
          </div>` : g}
          ${e?.metrics.map(({ field: s, variants: a, sizing: o }) => (o ?? a).map((r) => p`
            <div class="metric-body" data-probe-metric=${s}>${ge(r, !0)}</div>
            ${this.compact && (s === "show_temperature" || s === "show_humidity") ? p`<div class="metric-body" data-emphasis data-probe-metric=${s}>${ge(r, !0, "", !0)}</div>` : g}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" style=${Q({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + Y.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : g}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : g}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${Q({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: a }) => {
      const o = e.metrics[s], r = o.variants[a];
      return p`
                   <li class="metric" data-metric=${o.field} data-variant=${r.kind} data-opening=${o.opening ?? g}
                      style=${Q({ "--measure-color": o.comfort })}
                      data-opening-entity=${o.field.startsWith("opening:") ? o.ids[0] : g}
                      title=${o.description}>
                     <div class="metric-body" aria-hidden="true">${ge(r, !1, "", o.field === "show_temperature" || o.field === "show_humidity")}
                       ${o.field === "show_temperature" && this.temperatureTrend.direction ? p`
                           ${jn(this.temperatureTrend.direction)}` : g}
                     </div>
                    <span class="sr-only">${o.description}</span>
                  </li>`;
    })}
            </ul>
          ` : g}
        </div>
      ` : g}
      ${!this.compact && n && this.controls ? p`
        <div class="equipment-slot" style=${Q({ "--equipment-height": `${n}px` })}>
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
      ` : g}
    `, this.config?.background_opacity);
  }
  static styles = [Gi, Bi, No, or, ce`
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
      --noctis-intrinsic-height: ${me(Pn)}px;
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
      gap: ${me(Y.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${me(Y.padding)}px;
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
    :host(:is([noctis-immersive],[noctis-compact])) ha-card[data-background-opacity] .viewport {
      background:color-mix(in srgb,var(--noctis-surface) var(--noctis-background-opacity),transparent);
    }
    :host(:is([noctis-immersive],[noctis-compact])) ha-card[data-background-opacity] .viewport::after {
      border-color:color-mix(in srgb,var(--noctis-border) var(--noctis-background-opacity),transparent);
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
      inset-inline: min(${me(Y.padding)}px, 10cqw);
      inset-block-end: min(${me(Y.padding)}px, 10cqh);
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
      line-height: ${me(Y.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${me(Y.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${me(Y.gap)}px;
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
      block-size: ${me(Y.metricHeight)}px;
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
  `, Vo, lr];
}
function ke(i) {
  return Object.entries(i).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function L(i) {
  return i.currentTarget.value;
}
class hr extends ye {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    Cs(e), this.config = e;
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new Lt(() => this.requestUpdate());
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
      Rs(
        this.hass,
        re[0],
        t,
        T(this.hass?.areas, e.area),
        Oi(this.hass, e.area),
        n
      );
      const s = e.history;
      this.trend.sync(this.hass, n[0], s?.style && s.style !== "off" && s.temperature !== !1 && s.opacity !== 0 ? s.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, Ri(this, e);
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
  picker(e, t, n, s, a, o = !0, r, c) {
    const l = (x) => typeof r == "string" ? x === r : r?.has(x), u = fi(this.hass, t, this.config?.area).filter((x) => !l(x.id)), d = u.filter((x) => x.local && x.matching), h = typeof t != "string" && Ts(t, Oi(this.hass, this.config?.area)), m = typeof t != "string" && qi(t, T(this.hass?.areas, this.config?.area)), b = t === "light" || t === "climate", v = b ? kt(this.hass, this.config?.area).filter((x) => x.startsWith(`${t}.`)) : t === "opening" ? qs(this.hass, this.config?.area) : [], y = t === "opening" ? v : d.map((x) => x.id), w = b ? Jt(this.hass, this.config?.area, t).filter((x) => !l(x)) : m ? [m] : y.length === 1 ? y : [], _ = n ?? (o ? w : []), f = this.searches.get(e) ?? "", k = this.advanced.has(e), $ = u.filter((x) => !_.includes(x.id) && (k || x.matching) && x.label.toLowerCase().includes(f.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !m && h ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : g}
      ${n === void 0 && m ? p`<small>Référence définie dans Home Assistant.</small>` : g}
      ${n === void 0 && !m && o && (b ? v.length : y.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : g}
      ${c ? g : _.length ? _.map((x) => p`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${u.find((S) => S.id === x)?.label ?? x}</span>
        <button type="button" aria-label=${`Retirer ${x}`} @click=${() => a(_.filter((S) => S !== x))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      ${u.length > 10 || f ? p`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${G(f)} @input=${(x) => {
      this.searches.set(e, L(x)), this.requestUpdate();
    }}>` : g}
      <select aria-label=${e} data-value="" @change=${(x) => {
      const S = L(x);
      $.some((C) => C.id === S) && (this.searches.delete(e), a(s ? [..._, S] : [S]));
    }}><option value="">${s ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((x) => p`<optgroup label=${x ? "Dans la zone" : "Autres entités"}>
          ${$.filter((S) => S.local === x).slice(0, 100).map((S) => p`<option value=${S.id}>${S.label}</option>`)}
        </optgroup>`)}
      </select>
      ${$.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : g}
      ${o && n !== void 0 ? p`<button type="button" @click=${() => a(void 0)}>Suivre la zone</button>` : g}
      ${u.some((x) => !x.matching) ? this.checkbox("Avancé : inclure les entités atypiques", k, (x) => {
      x ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : g}
      ${c ?? g}
    </div>`;
  }
  category(e, t, n, s) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${G(t)}
          @change=${(a) => n(a.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? s : g}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = e.openings?.items ?? Os(this.hass, e), n = Ss(e), s = !n.length, a = e.openings?.enabled ?? (!!e.openings || n.some((h) => Nt(e, h) && W(e.metrics?.[h.key]) && e.metrics?.[h.key]?.opening_visibility !== "hidden")), o = (h) => this.changeConfig({ ...e, openings: { ...e.openings ?? { enabled: a }, items: h } }), r = new Set(n.flatMap(({ key: h }) => e.metrics?.[h]?.entities ?? [])), c = fi(this.hass, "opening", e.area), l = new Map(t.map((h) => [h.entity, h])), u = (h) => o(h?.map((m) => l.get(m) ?? { entity: m })), d = p`<strong>Ouvertures configurées</strong>${Ce(t, ({ entity: h }) => h, (h, m) => {
      const { entity: b } = h, v = c.find((_) => _.id === b)?.label ?? b, y = (_) => o(t.map((f) => f === h ? { ...h, ..._ } : f)), w = (_) => {
        const f = [...t], k = m + _;
        k < 0 || k >= f.length || ([f[m], f[k]] = [f[k], f[m]], o(f.map(($) => ({ ...$, legacy_group: void 0 }))));
      };
      return p`<details class="opening-entry" data-entity=${b}>
        <summary>${v}</summary>
        <fieldset>
          <label>Type
            <select data-value=${h.type ?? "auto"}
              @change=${(_) => y({ type: L(_) })}>
              ${ke({ auto: "Automatique", ...Object.fromEntries(Object.entries(Ve).map(([_, f]) => [_, f.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${h.type === "custom" ? p`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([_, f]) => this.selector(
        f,
        { icon: {} },
        h[_],
        (k) => y({ [_]: typeof k == "string" ? k.trim() : void 0 }),
        () => p`<label>${f}<input .value=${G(h[_] ?? "")} placeholder="mdi:door"
                @change=${(k) => y({ [_]: L(k).trim() })}></label>`
      ))}
          ` : g}
          <label>Affichage
            <select data-value=${h.visibility ?? "always"}
              @change=${(_) => y({ visibility: L(_) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${v}`} aria-disabled=${String(m === 0)} @click=${() => w(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${v}`} aria-disabled=${String(m === t.length - 1)} @click=${() => w(1)}>↓</button>
            <button type="button" aria-label=${`Retirer ${v}`} @click=${() => o(t.filter((_) => _ !== h))}>Retirer</button>
          </div>
        </fieldset>
      </details>`;
    })}`;
    return {
      display: this.checkbox(
        "Activer : Ouvertures",
        a,
        (h) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: h } })
      ),
      sources: p`<details><summary>Sources des ouvertures</summary><fieldset aria-label="Ouvertures">
        ${this.picker(
        "Ajouter une ouverture",
        "opening",
        s ? e.openings?.items?.map((h) => h.entity) : t.map((h) => h.entity),
        !0,
        u,
        s,
        r,
        t.length ? d : void 0
      )}
      </fieldset></details>`,
      advanced: n.length ? p`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((h) => {
        const m = e.metrics?.[h.key], b = [...new Set(m?.entities)], y = Nt(e, h) && W(m) && m?.opening_visibility !== "hidden" && m?.mode !== "console" && b.length > 0 && b.every((_) => !l.has(_)), w = () => {
          const _ = m?.opening_icon && $t[m.opening_icon], f = b.map((A) => ({
            entity: A,
            type: "custom",
            icon: _ && _.closed || m?.icon?.trim() || h.inactiveIcon,
            open_icon: _ && _.open || m?.icon?.trim() || h.icon,
            visibility: m?.opening_visibility === "open" ? "open" : "always",
            legacy_group: h.key
          })), k = { ...e.metrics };
          delete k[h.key];
          const $ = Ti(e), x = (A) => {
            const z = A.legacy_group, E = !z || e.indicator_order?.includes("openings") && !e.indicator_order.includes(z);
            return $.indexOf(E ? "openings" : z) * 3 + (z === "doors" ? 0 : z === "windows" ? 1 : 2);
          }, S = [...t, ...f].sort((A, z) => x(A) - x(z)), C = {
            ...e,
            [h.field]: void 0,
            metrics: k,
            openings: { ...e.openings, items: S }
          };
          delete C[h.field], this.changeConfig(C);
        };
        return p`${this.renderMetric(e, h)}
              ${y ? p`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${w}>Séparer : ${h.label}</button>` : g}`;
      })}
      </fieldset></details>` : g
    };
  }
  renderMetric(e, t) {
    const { key: n, label: s, field: a } = t, o = e.metrics?.[n], r = Nt(e, t) && W(o) && o?.opening_visibility !== "hidden", c = o?.mode ?? "icon";
    return this.category(s, r, (l) => {
      const u = { ...o };
      l && (delete u.visible, u.mode === "hidden" && delete u.mode, u.opening_visibility === "hidden" && delete u.opening_visibility), this.changeConfig({ ...e, [a]: l, ...l && o ? { metrics: { ...e.metrics, [n]: u } } : {} });
    }, p`${r ? p`<fieldset aria-label=${s}>
      ${this.picker(s, t, o?.entities, !0, (l) => this.changeMetric(n, "entities", l))}
      <label>Afficher
        <select data-value=${o?.active_only || o?.opening_visibility === "open" ? "open" : "always"}
          @change=${(l) => n === "presence" ? this.changeMetric(n, "active_only", L(l) === "open") : this.changeMetric(n, "opening_visibility", L(l))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${c !== "value" ? p`<details><summary>Pictogramme</summary><fieldset>
             ${n === "doors" || n === "windows" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${o?.opening_icon ?? ""} @change=${(l) => {
      this.changeMetric(n, "opening_icon", L(l) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries($t).map(([l, u]) => p`<option value=${l}>${u.label}</option>`)}
                 </select>
               </label>` : g}
        ${o?.opening_icon ? g : this.selector(
      "Icône personnalisée",
      { icon: {} },
      o?.icon,
      (l) => this.changeMetric(n, "icon", typeof l == "string" && l.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${G(o?.icon ?? "")} placeholder=${t.icon}
            @change=${(l) => this.changeMetric(n, "icon", L(l).trim() || void 0)}></label>`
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
    const t = [re[0], re[1]], n = e.ambient_enabled !== !1, s = e.ambient_device, a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
    for (const [f, k] of Object.entries(this.hass?.entities ?? {})) {
      if (!f.startsWith("sensor.") || !k?.device_id || k.hidden || k.entity_category) continue;
      const $ = T(this.hass?.states, f);
      (!$ || !$.attributes.device_class && ["unknown", "unavailable"].includes($.state)) && o.add(k.device_id);
    }
    const r = t.map((f) => fi(this.hass, f, e.area).filter((k) => {
      const $ = T(this.hass?.entities, k.id);
      if (!k.matching || $?.hidden || $?.entity_category) return !1;
      const x = $?.device_id, S = T(this.hass?.devices, x);
      return x && S && a.set(x, S.name_by_user || S.name || x), !0;
    })), c = r.map((f) => f.filter((k) => !s || T(this.hass?.entities, k.id)?.device_id === s)), l = (f) => {
      const k = { ...e.metrics }, $ = { ...e, metrics: k, ambient_device: f || void 0 };
      if (f) for (const [x, S] of t.entries()) {
        const C = r[x].filter((z) => T(this.hass?.entities, z.id)?.device_id === f).map((z) => z.id), A = k[S.key];
        k[S.key] = { ...A, entities: C.length === 1 && !o.has(f) ? C : [] }, $[S.field] = C.length > 0, C.length && !W(A) && (k[S.key] = { ...k[S.key], visible: !0, mode: "auto" });
      }
      this.changeConfig($);
    }, u = (f) => e[`show_${f}`] !== !1 && W(e.metrics?.[f]), d = e.history ?? {}, h = (f) => this.changeConfig({ ...e, history: { ...d, ...f } }), m = t.filter(({ key: f }) => u(f) && e.metrics?.[f]?.mode !== "console"), b = d.style && d.style !== "off" && m.some(({ key: f }) => d[f] !== !1), v = d.profile ?? "custom", y = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, w = e.background?.cozy && y[e.background.cozy], _ = (f, k) => {
      const [$, x] = qt(d, f);
      return p`${["min", "max"].map((S, C) => p`<label>${k} · ${C ? "maximum" : "minimum"} (${f === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${G(String(C ? x : $))}
          @change=${(A) => {
        const z = A.target, E = z.valueAsNumber;
        if (!Number.isFinite(E) || (C ? E <= $ : E >= x) || f === "humidity" && (E < 0 || E > 100)) {
          z.value = String(C ? x : $), z.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), z.reportValidity(), z.setCustomValidity("");
          return;
        }
        h({ [`${f}_${S}`]: E });
      }}></label>`)}`;
    };
    return {
      sources: p`<details><summary>Sources de température et d’humidité</summary><fieldset>
        <label>Appareil de mesure<select data-value=${s ?? ""} @change=${(f) => l(L(f))}>
          <option value="">Zone ou sélection manuelle</option>
          ${s && !a.has(s) ? p`<option value=${s}>Appareil indisponible</option>` : g}
          ${Array.from(a, ([f, k]) => p`<option value=${f}>${k}</option>`)}
        </select></label>
        ${t.map(({ key: f, label: k }, $) => {
        const S = e.metrics?.[f]?.entities, C = c[$], A = S?.[0];
        return s && !C.length && !A ? g : p`${s && C.length === 1 && A === C[0].id ? g : p`<label>${k}<select aria-label=${k} data-value=${A ?? (S || s ? "-" : "")}
            @change=${(z) => {
          const E = L(z);
          this.changeMetric(f, "entities", E === "-" ? [] : E ? [E] : void 0);
        }}>
            ${s ? g : p`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${A && !C.some((z) => z.id === A) ? p`<option value=${A}>${A} · à vérifier</option>` : g}
            ${C.map((z) => p`<option value=${z.id}>${z.local ? "Zone · " : ""}${z.label}</option>`)}
          </select></label>
          ${!A && s && o.has(s) ? p`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !A && (s ? C.length > 1 : !S && C.filter((z) => z.local).length > 1 && !qi(t[$], T(this.hass?.areas, e.area))) ? p`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : g}`}`;
      })}
      </fieldset></details>`,
      display: this.category(
        "Ambiance intérieure",
        n,
        (f) => this.changeConfig({ ...e, ambient_enabled: f }),
        p`<fieldset>
        ${t.map(({ key: f, field: k }, $) => this.checkbox(
          `Afficher ${$ ? "l’humidité" : "la température"}`,
          u(f),
          (x) => {
            const S = { ...e.metrics?.[f] };
            x && (delete S.visible, S.mode === "hidden" && delete S.mode), this.changeConfig({ ...e, [k]: x, ...e.metrics?.[f] ? { metrics: { ...e.metrics, [f]: S } } : {} });
          }
        ))}
        ${m.some((f) => f.key === "temperature") ? p`
          ${this.checkbox(
          "Afficher la tendance thermique",
          (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
          (f) => this.changeMetric("temperature", "show_trend", f)
        )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : g}` : g}
        ${m.length ? p`<label>Historique graphique<select data-value=${d.style === "wave" ? "fine" : d.style ?? "off"}
          @change=${(f) => h({ style: L(f) })}>${ke(Xn)}</select></label>
          ${d.style && d.style !== "off" ? m.map(({ key: f, label: k }) => this.checkbox(`Historique · ${k}`, d[f] !== !1, ($) => h({ [f]: $ }))) : g}
        ` : g}
      </fieldset>`
      ),
      advanced: n && m.length ? p`<details><summary>Courbes et confort</summary><fieldset>
          ${d.style && d.style !== "off" && d.coloring !== "comfort" ? m.filter(({ key: f }) => d[f] !== !1).map(({ key: f, label: k }) => p`<label>Couleur · ${k}
              <input type="color" aria-label=${`Couleur · ${k}`} .value=${d[`${f}_color`] ?? Qn[f]}
                @input=${($) => h({ [`${f}_color`]: L($) })}>
            </label>`) : g}
          ${b && is(d.style) ? p`
            <label>Largeur<select aria-label="Largeur" data-value=${d.width ?? "card"}
              @change=${(f) => h({ width: L(f) })}>${ke(es)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${d.layout ?? "overlay"}
              @change=${(f) => h({ layout: L(f) })}>${ke(ts)}</select></label>
            ${this.checkbox("Différencier les courbes", !!d.differentiate, (f) => h({ differentiate: f }))}
          ` : g}
          ${b ? p`<label>Coloration<select data-value=${d.coloring ?? "fixed"}
            @change=${(f) => h({ coloring: L(f) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>` : g}
          ${this.checkbox("Colorer également les valeurs actuelles", !!d.color_values, (f) => h({ color_values: f }))}
          ${d.color_values || b && d.coloring === "comfort" ? p`
            <label>Profil de confort<select data-value=${v} @change=${(f) => h({ profile: L(f) })}>
              ${Object.entries(Pt).map(([f, [k]]) => p`<option value=${f}>${k}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${qt(d, "temperature").join(" à ")} °C · ${qt(d, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!d.profile && w ? p`<small>Suggestion d’après l’illustration : ${Pt[w][0]}.</small>` : g}
            ${v === "custom" ? p`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${m.filter(({ key: f }) => d.color_values || d[f] !== !1).map(({ key: f, label: k }) => _(f, k))}
            </fieldset></details>` : g}` : g}
          ${b ? p`
            <label>Période<select data-value=${d.period ?? 6} @change=${(f) => h({ period: Number(L(f)) })}>
              ${[3, 6, 12, 24].map((f) => p`<option value=${f}>${f} h</option>`)}</select></label>
            <label>Opacité · ${d.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(d.opacity ?? 42)}
              @input=${(f) => h({ opacity: Number(L(f)) })}></label>` : g}
      </fieldset></details>` : g
    };
  }
  equipment(e, t) {
    const n = t === "lighting", s = e[t], a = !!s && s.enabled !== !1, o = s?.information ?? a, r = e.lighting ?? {}, c = e.climate ?? {}, l = Je(c), u = (A) => {
      const z = { enabled: a, information: o, ...s, ...A };
      !n && !s && (z.auto_entity = !0);
      for (const E of Object.keys(z)) z[E] === void 0 && delete z[E];
      this.changeConfig({ ...e, [t]: z });
    }, d = Jt(this.hass, e.area, "climate"), h = c.entity ?? (c.auto_entity && d.length === 1 ? d[0] : void 0), m = T(this.hass?.states, h), { modes: b, single: v, range: y, on: w, off: _ } = Fs(m), f = v || y, k = {
      band_icon: o && l.band_icon,
      band_name: o && l.band_name,
      band_targets: o && l.band_targets
    }, $ = (A) => {
      const z = { ...k, ...A };
      u({ ...z, information: !0 });
    }, x = Yi(this.hass, e.area, r).map(({ id: A }) => Ls(T(this.hass?.states, A))), S = n ? p`
      ${this.picker(
      "Éclairage global",
      "light",
      r.global_entity ? [r.global_entity] : [],
      !1,
      (A) => u({ global_entity: A?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      r.entities,
      !0,
      (A) => u({ entities: A }),
      !0,
      r.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      c.entity ? [c.entity] : c.auto_entity ? void 0 : [],
      !1,
      (A) => u({ entity: A?.[0], auto_entity: A === void 0 })
    ), C = n ? "Éclairage" : "Chauffage et climatisation";
    return {
      sources: p`<details><summary>${n ? "Sources de l’éclairage" : "Source du chauffage"}</summary>
        <fieldset>${S}</fieldset></details>`,
      display: p`<details><summary>${C}</summary><fieldset>
        ${n ? p`<label>Affichage<select data-value=${o ? r.display ?? "both" : "hidden"}
          @change=${(A) => u({
        information: L(A) !== "hidden",
        display: L(A) === "hidden" ? r.display : L(A)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : p`
          ${this.checkbox(
        "Afficher le chauffage / la climatisation",
        o,
        (A) => u({ information: A, ...A && l.explicit && !l.band_icon && !l.band_name && !l.band_targets ? { band_icon: !0 } : {} })
      )}
          ${o ? p`
          ${this.checkbox("Afficher l’icône du mode", k.band_icon, (A) => $({ band_icon: A }))}
          ${this.checkbox("Afficher le nom du mode", k.band_name, (A) => $({ band_name: A }))}
          ${f || k.band_targets || !m ? this.checkbox(
        "Afficher les consignes",
        k.band_targets,
        (A) => $({ band_targets: A })
      ) : g}
          ${k.band_icon || k.band_name || k.band_targets ? this.checkbox(
        "Masquer lorsque l’équipement est arrêté",
        !!c.hide_icon_when_off,
        (A) => $({ hide_icon_when_off: A })
      ) : g}` : g}`}
        ${this.checkbox("Commandes", a, (A) => u({ enabled: A }))}
      </fieldset></details>`,
      advanced: a || o ? p`<details><summary>${n ? "Options de l’éclairage" : "Options du chauffage"}</summary><fieldset>
        ${a ? n ? p`
          ${Object.entries($s).map(([A, z]) => {
        const E = A;
        return E === "show_power" || x.some((D) => D?.[E]) ? this.checkbox(
          z,
          r[E] !== !1,
          (D) => u({ [E]: D })
        ) : g;
      })}
          ${r.show_power !== !1 && (r.global_entity || o && x.length === 1) ? p`
            <label>Appui<select data-value=${r.tap_details ? "details" : "toggle"}
              @change=${(A) => u({ tap_details: L(A) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir les réglages</option>
            </select></label>
            ${r.tap_details ? g : this.checkbox(
        "Appui long : ouvrir les réglages",
        !r.disable_hold,
        (A) => u({ disable_hold: !A })
      )}` : g}
        ` : h ? p`
          ${Object.entries(ws).map(([A, z]) => {
        const E = A;
        return E === "show_setpoint" && f || E === "show_turn_on" && w || E === "show_turn_off" && (_ || b?.includes("off")) ? this.checkbox(z, c[E] !== !1, (D) => u({ [E]: D })) : g;
      })}
          ${b?.some((A) => Object.hasOwn(Ie, A)) ? p`<strong>Modes proposés</strong>` : g}
          ${Object.entries(Ie).filter(([A]) => b?.includes(A)).map(([A, z]) => this.checkbox(
        z,
        c.modes?.[A] !== !1,
        (E) => u({ modes: { ...c.modes, [A]: E } })
      ))}
        ` : g : g}
        ${o ? p`
          <fieldset>
            ${Object.entries(n ? ue : $e).map(([A, { label: z }]) => {
        if (n && A !== "power" && !x.some((P) => P?.[`show_${A}`]) || !n && (A === "target_temperature" && !f || !h || A === "current_temperature" && m?.attributes.current_temperature === void 0)) return g;
        const E = s?.readings ?? {}, D = T(E, A), N = (P) => u({ readings: { ...E, [A]: { ...D, ...P } } });
        return !n && (c.display || l.explicit) && A !== "current_temperature" ? g : p`${this.checkbox(z, W(D), (P) => N({ visible: P, mode: D?.mode === "hidden" ? void 0 : D?.mode }))}
                ${W(D) ? p`<label>Icône · ${z}
                  <input .value=${G(D?.icon ?? "")} placeholder="Par défaut"
                    @change=${(P) => N({ icon: L(P).trim() })}></label>` : g}`;
      })}
          </fieldset>
        ` : g}
      </fieldset></details>` : g
    };
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], s = Math.min(this.zoneIndex, n.length - 1), a = n[s], o = e.scene ? Ci(e.scene) : e.url, r = (l) => t({
      ...e,
      zones: n.map((u, d) => d === s ? { ...u, ...l } : u)
    }), c = (l, u, d) => this.picker(l, "zone", u ? [u] : [], !1, (h) => {
      h?.[0] && d(h[0]);
    }, !1);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? yt(n.length, c("Nouvelle source", void 0, (l) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: l, x: 50, y: 50, extent: 70, dynamic: l.startsWith("light.") }] });
    })) : g}
        ${a ? p`
          <label>Zone active<select data-value=${s} @change=${(l) => {
      this.zoneIndex = Number(L(l)), this.requestUpdate();
    }}>${n.map((l, u) => p`<option value=${u}>${u + 1} · ${l.entity}</option>`)}</select></label>
          ${c("Entité de la zone", a.entity, (l) => r({ entity: l }))}
          ${this.renderRoot.querySelector(".zones")?.open ? p`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(l) => {
      if (!l.detail) return;
      const u = l.currentTarget.getBoundingClientRect(), d = (h) => Math.min(100, Math.max(0, Math.round(h * 1e3) / 10));
      r({ x: d((l.clientX - u.left) / u.width), y: d((l.clientY - u.top) / u.height) });
    }}>
              <img alt="" src=${o ?? ""} referrerpolicy="no-referrer">
              ${n.map((l, u) => p`<b ?data-current=${u === s}
                style=${`left:${l.x}%;top:${l.y}%`}>${u + 1}</b>`)}
            </button>` : g}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([l, u]) => p`<label>${u} · ${a[l] ?? 100} %
              <input type="range" min=${l === "extent" ? 1 : 0} max=${l === "extent" ? 200 : 100} step=".1"
                .value=${String(a[l] ?? 100)}
                @input=${(d) => r({ [l]: d.target.valueAsNumber })}>
            </label>`)}
          ${a.layer ? g : p`
            ${a.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!a.dynamic,
      (l) => r({ dynamic: l })
    ) : g}
            <label>Teinte fixe ou de repli <input type="color" .value=${a.color ?? "#ffad56"}
              @change=${(l) => r({ color: L(l) })}></label>`}
          ${["mask", "layer"].map((l) => p`<label>${l === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${G(a[l] ?? "")}
              @change=${(u) => {
      const d = u.target;
      d.setCustomValidity(!d.value || Vt(d.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), d.reportValidity() && r({ mask: void 0, layer: void 0, [l]: d.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((l, u) => u !== s) })}>
            Supprimer cette zone</button>` : g}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = (o, r = !1) => {
      const c = { ...e };
      r && (c.mode = o ? "immersive" : "standard");
      const l = { ...t };
      delete l.url, delete l.scene, delete l.cozy, r && t.cozy !== o?.cozy && delete l.sources, o || Object.keys(l).length ? c.background = { ...l, ...o } : delete c.background, this.changeConfig(c);
    }, s = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, a = t.cozy ?? (t.scene || t.url ? void 0 : "salon");
    return {
      basic: p`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !a)}
            @click=${() => n(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(Be).map((o) => p`
            <button type="button" aria-pressed=${String(a === o)}
              @click=${() => n({ cozy: o }, !0)}>
              <img alt="" loading="lazy" src=${Bt(o)}>Cozy · ${o === "salon-rustique" ? "Salon rustique" : pt[o][0]}
            </button>`) : g}
        </div>
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(pt).map((o) => p`
              <button type="button" aria-pressed=${String(t.scene === o)}
                @click=${() => n({ scene: o }, !0)}>
                <img alt="" loading="lazy" src=${Ci(o)}
                  @error=${(r) => {
        r.target.hidden = !0;
      }}>${pt[o][0]}
              </button>`) : g}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : g}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${G(t.url ?? "")}
            @input=${(o) => {
        const r = o.target;
        r.setCustomValidity(!r.value || ys(r.value) ? "" : "Chemin local ou URL HTTPS attendu.");
      }}
            @change=${(o) => {
        const r = o.target;
        r.reportValidity() && n(r.value ? { url: r.value } : void 0, !0);
      }}>
        </label>
      </fieldset>
    </details>`,
      advanced: p`<details><summary>Cadrage et éclairage du décor</summary><fieldset>
        ${a ? p`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${Be[a].map((o, r) => {
        if (Ai(a, r) === "binary_sensor") return g;
        const c = t.sources?.[r] || void 0, l = Ai(a, r);
        return yt(`${a}-${r}`, this.picker(o, l, c ? [c] : [], !1, (u) => {
          const d = Be[a].map((h, m) => t.sources?.[m] ?? "");
          d[r] = u?.[0] ?? "", n({ ...t, cozy: a, sources: d });
        }, !1));
      })}` : g}
        ${[
        ["x", "Position horizontale", 50],
        ["y", "Position verticale", 50],
        ["zoom", "Zoom", 100],
        ["shade", "Voile de contraste", a === "salon-rustique" ? 0 : 8],
        ["opacity", "Opacité de l’image", 100]
      ].map(([o, r, c]) => p`
          <label>${r} · ${t[o] ?? c} %
            <input type="range" min=${o === "zoom" ? 100 : 0} max=${o === "zoom" ? 300 : 100}
              .value=${String(t[o] ?? c)}
              @input=${(l) => n({ ...t, [o]: l.target.valueAsNumber })}>
          </label>`)}
        ${t.scene || t.url ? p`
          ${this.checkbox(
        "Activer les zones sur cette image",
        t.interactive !== !1,
        (o) => n({ ...t, interactive: o })
      )}
          ${t.interactive === !1 ? g : this.zoneEditor(t, n)}
        ` : g}
      </fieldset>
    </details>`
    };
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && Ze(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !Et(this.hass?.areas, e.area)), n = [...new Set(Ti(e, t).map((a) => zi(a) ? "openings" : a))], s = (a, o) => {
      if (o < 0 || o >= n.length || n[o] === a) return;
      const r = n.filter((c) => c !== a);
      r.splice(o, 0, a), this.changeConfig({ ...e, indicator_order: r });
    };
    return p`<ol class="indicator-order">
          ${Ce(n, (a) => a, (a, o) => p`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), zi(this.draggedGroup) || s(this.draggedGroup, o), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${Ge[a]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = a, r.dataTransfer?.setData("text/plain", Ge[a]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${Ge[a]}`} aria-disabled=${String(o === 0)}
                @click=${() => s(a, o - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${Ge[a]}`} aria-disabled=${String(o === n.length - 1)}
                @click=${() => s(a, o + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((y) => {
      const w = Et(t, y);
      return w ? [{ id: y, name: w }] : [];
    }).sort((y, w) => y.name.localeCompare(w.name)), s = e.area && !Et(t, e.area), { manual: a, ...o } = xs, r = e.background, c = mt(e) === "immersive", l = c ? this.gallery(e) : void 0, u = this.ambient(e), d = this.renderOpenings(e), h = this.equipment(e, "lighting"), m = this.equipment(e, "climate"), b = r?.sources?.[4], v = (y) => {
      const w = Be["salon-rustique"].map((_, f) => f === 4 ? y : r?.sources?.[f] ?? "");
      this.changeConfig({ ...e, background: { ...r, sources: w } });
    };
    return p`
      <div class="fields">
        <details open>
        <summary>Pièce</summary><fieldset>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (y) => this.changeText("area", typeof y == "string" ? y : ""),
      () => p`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(y) => this.changeText("area", L(y))}>
              <option value="">Aucune zone</option>
              ${s ? p`<option value=${e.area}>Zone indisponible</option>` : g}
              ${n.map(({ id: y, name: w }) => p`<option value=${y}>${w}</option>`)}
            </select>
            ${n.length === 0 ? p`<small>Aucune zone disponible.</small>` : g}
          `
    )}
        ${e.show_name !== !1 ? p`
          <label for="name">Nom</label>
          <input id="name" .value=${G(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(y) => this.changeText("name", L(y))}>
        ` : g}
        <small>La zone sert à détecter les entités. Vous pouvez choisir une source manuelle pour chaque fonction.</small>
        ${u.sources}
        ${d.sources}
        ${h.sources}
        ${m.sources}
        </fieldset></details>
        <details><summary>À afficher</summary><fieldset>
          ${u.display}
          ${d.display}
          ${h.display}
          ${m.display}
          ${this.renderMetric(e, re[2])}
        </fieldset></details>
        <details><summary>Apparence</summary><fieldset>
          <label>Mode de la carte
            <select data-value=${mt(e)} @change=${(y) => this.changeConfig({
      ...e,
      mode: L(y)
    })}>
              <option value="standard">Standard</option><option value="immersive">Immersif</option>
            </select>
          </label>
          ${l?.basic ?? g}
          ${Ui(
      e.background_opacity,
      (y) => this.changeConfig(Zn(e, y))
    )}
          <details><summary>Avancé</summary><fieldset>
          ${l?.advanced ?? g}
          ${u.advanced}
          ${d.advanced}
          ${h.advanced}
          ${m.advanced}
          <details><summary>Titre et disposition</summary><fieldset>
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([y, w]) => this.checkbox(
      w,
      e[y] !== !1,
      (_) => this.changeConfig({ ...e, [y]: _ })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${Ze(e)} @change=${(y) => this.changeConfig({
      ...e,
      room_icon: L(y)
    })}>${ke(ks)}</select>
        </label>
        ${Ze(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (y) => this.changeText("area_icon", typeof y == "string" ? y.trim() : ""),
      () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${G(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(y) => this.changeText("area_icon", L(y).trim())}>
          </label>`
    ) : g}
        ${e.show_name !== !1 ? p`
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${G(String(e.title_size ?? 24))}
              @change=${(y) => {
      const w = y.target;
      w.value && w.reportValidity() && this.changeConfig({ ...e, title_size: w.valueAsNumber });
    }}>
          </label>
        ` : g}

        ${!e.mode && !e.band && mt(e) === "standard" ? p`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? Ei}
          @change=${(y) => this.changeConfig({
      ...e,
      presentation: L(y)
    })}>
          ${ke(o)}
          ${e.presentation === "manual" ? p`<option value="manual">${a}</option>` : g}
        </select>` : g}
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(y) => this.changeConfig({
      ...e,
      band: L(y)
    })}>${ke(_s)}</select>
        </label>
        ${c ? g : p`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(y) => this.changeConfig({
      ...e,
      illumination: L(y)
    })}>${ke(As)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? p`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${G(String(e.illumination_intensity ?? 70))}
              @input=${(y) => this.changeConfig({
      ...e,
      illumination_intensity: y.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : g}
        `}
        ${Ze(e) !== "none" ? this.checkbox(
      "Colorer l’icône selon l’éclairage",
      e.color_icon ?? e.lighting?.show_indicator ?? !0,
      (y) => this.changeConfig({ ...e, color_icon: y })
    ) : g}
          ${c && r?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!b || this.advanced.has("fire"), (y) => {
      y ? this.advanced.add("fire") : (this.advanced.delete("fire"), v("")), this.requestUpdate();
    }, p`<fieldset>${this.picker(
      "Foyer (capteur passif)",
      "binary_sensor",
      b ? [b] : [],
      !1,
      (y) => v(y?.[0] ?? ""),
      !1
    )}</fieldset>`) : g}
          ${this.checkbox("Menu trois points", e.show_more !== !1, (y) => this.changeConfig({ ...e, show_more: y }))}
          <strong>Ordre des indicateurs</strong>${this.renderIndicatorOrder(e)}
          </fieldset></details>
          ${e.ambient_enabled !== !1 ? [re[0], re[1]].map(({ field: y, key: w, label: _ }) => {
      const f = e.metrics?.[w];
      if (e[y] === !1 || !W(f)) return g;
      const k = f?.mode === "icon" || !f?.mode && w === "humidity";
      return p`<strong>${_}</strong>
              ${w === "temperature" ? this.precisionSelection(f?.precision) : g}
              ${this.checkbox(`Icône · ${_}`, k, ($) => this.changeMetric(w, "mode", $ ? "icon" : "value"))}
              ${k ? this.selector(
        `Icône personnalisée · ${_}`,
        { icon: {} },
        f?.icon,
        ($) => this.changeMetric(w, "icon", typeof $ == "string" ? $ : void 0),
        () => p`<label>Icône personnalisée · ${_}<input .value=${G(f?.icon ?? "")}
                  @change=${($) => this.changeMetric(w, "icon", L($))}></label>`
      ) : g}`;
    }) : g}
          </fieldset></details>
        </fieldset></details>
      </div>
    `;
  }
  static styles = [Gi, ce`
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
customElements.get(Mi) || customElements.define(Mi, hr);
customElements.get(vt) || customElements.define(vt, ur);
customElements.get($i) || customElements.define($i, Ao);
customElements.get(Qe) || customElements.define(Qe, xo);
customElements.get(bi) || customElements.define(bi, La);
customElements.get(Ye) || customElements.define(Ye, ja);
const et = window.customCards ??= [];
et.some(({ type: i }) => i === vt) || et.push({
  type: vt,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
et.some(({ type: i }) => i === Qe) || et.push({
  type: Qe,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
et.some(({ type: i }) => i === Ye) || et.push({
  type: Ye,
  name: "Noctis En-tête",
  description: "Heure, mesures, état de l’alarme et notifications du tableau de bord.",
  preview: !0
});
