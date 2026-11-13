var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/css-tag.js
var t, e, s, o, n, r, i, S, c;
var init_css_tag = __esm({
  "../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/css-tag.js"() {
    t = globalThis;
    e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
    s = Symbol();
    o = /* @__PURE__ */ new WeakMap();
    n = class {
      constructor(t3, e5, o7) {
        if (this._$cssResult$ = true, o7 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
        this.cssText = t3, this.t = e5;
      }
      get styleSheet() {
        let t3 = this.o;
        const s4 = this.t;
        if (e && void 0 === t3) {
          const e5 = void 0 !== s4 && 1 === s4.length;
          e5 && (t3 = o.get(s4)), void 0 === t3 && ((this.o = t3 = new CSSStyleSheet()).replaceSync(this.cssText), e5 && o.set(s4, t3));
        }
        return t3;
      }
      toString() {
        return this.cssText;
      }
    };
    r = (t3) => new n("string" == typeof t3 ? t3 : t3 + "", void 0, s);
    i = (t3, ...e5) => {
      const o7 = 1 === t3.length ? t3[0] : e5.reduce((e6, s4, o8) => e6 + ((t4) => {
        if (true === t4._$cssResult$) return t4.cssText;
        if ("number" == typeof t4) return t4;
        throw Error("Value passed to 'css' function must be a 'css' function result: " + t4 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
      })(s4) + t3[o8 + 1], t3[0]);
      return new n(o7, t3, s);
    };
    S = (s4, o7) => {
      if (e) s4.adoptedStyleSheets = o7.map((t3) => t3 instanceof CSSStyleSheet ? t3 : t3.styleSheet);
      else for (const e5 of o7) {
        const o8 = document.createElement("style"), n5 = t.litNonce;
        void 0 !== n5 && o8.setAttribute("nonce", n5), o8.textContent = e5.cssText, s4.appendChild(o8);
      }
    };
    c = e ? (t3) => t3 : (t3) => t3 instanceof CSSStyleSheet ? ((t4) => {
      let e5 = "";
      for (const s4 of t4.cssRules) e5 += s4.cssText;
      return r(e5);
    })(t3) : t3;
  }
});

// ../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/reactive-element.js
var i2, e2, h, r2, o2, n2, a, c2, l, p, d, u, f, b, y;
var init_reactive_element = __esm({
  "../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/reactive-element.js"() {
    init_css_tag();
    init_css_tag();
    ({ is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object);
    a = globalThis;
    c2 = a.trustedTypes;
    l = c2 ? c2.emptyScript : "";
    p = a.reactiveElementPolyfillSupport;
    d = (t3, s4) => t3;
    u = { toAttribute(t3, s4) {
      switch (s4) {
        case Boolean:
          t3 = t3 ? l : null;
          break;
        case Object:
        case Array:
          t3 = null == t3 ? t3 : JSON.stringify(t3);
      }
      return t3;
    }, fromAttribute(t3, s4) {
      let i5 = t3;
      switch (s4) {
        case Boolean:
          i5 = null !== t3;
          break;
        case Number:
          i5 = null === t3 ? null : Number(t3);
          break;
        case Object:
        case Array:
          try {
            i5 = JSON.parse(t3);
          } catch (t4) {
            i5 = null;
          }
      }
      return i5;
    } };
    f = (t3, s4) => !i2(t3, s4);
    b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
    Symbol.metadata ??= Symbol("metadata"), a.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
    y = class extends HTMLElement {
      static addInitializer(t3) {
        this._$Ei(), (this.l ??= []).push(t3);
      }
      static get observedAttributes() {
        return this.finalize(), this._$Eh && [...this._$Eh.keys()];
      }
      static createProperty(t3, s4 = b) {
        if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t3) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t3, s4), !s4.noAccessor) {
          const i5 = Symbol(), h7 = this.getPropertyDescriptor(t3, i5, s4);
          void 0 !== h7 && e2(this.prototype, t3, h7);
        }
      }
      static getPropertyDescriptor(t3, s4, i5) {
        const { get: e5, set: r6 } = h(this.prototype, t3) ?? { get() {
          return this[s4];
        }, set(t4) {
          this[s4] = t4;
        } };
        return { get: e5, set(s5) {
          const h7 = e5?.call(this);
          r6?.call(this, s5), this.requestUpdate(t3, h7, i5);
        }, configurable: true, enumerable: true };
      }
      static getPropertyOptions(t3) {
        return this.elementProperties.get(t3) ?? b;
      }
      static _$Ei() {
        if (this.hasOwnProperty(d("elementProperties"))) return;
        const t3 = n2(this);
        t3.finalize(), void 0 !== t3.l && (this.l = [...t3.l]), this.elementProperties = new Map(t3.elementProperties);
      }
      static finalize() {
        if (this.hasOwnProperty(d("finalized"))) return;
        if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
          const t4 = this.properties, s4 = [...r2(t4), ...o2(t4)];
          for (const i5 of s4) this.createProperty(i5, t4[i5]);
        }
        const t3 = this[Symbol.metadata];
        if (null !== t3) {
          const s4 = litPropertyMetadata.get(t3);
          if (void 0 !== s4) for (const [t4, i5] of s4) this.elementProperties.set(t4, i5);
        }
        this._$Eh = /* @__PURE__ */ new Map();
        for (const [t4, s4] of this.elementProperties) {
          const i5 = this._$Eu(t4, s4);
          void 0 !== i5 && this._$Eh.set(i5, t4);
        }
        this.elementStyles = this.finalizeStyles(this.styles);
      }
      static finalizeStyles(s4) {
        const i5 = [];
        if (Array.isArray(s4)) {
          const e5 = new Set(s4.flat(1 / 0).reverse());
          for (const s5 of e5) i5.unshift(c(s5));
        } else void 0 !== s4 && i5.push(c(s4));
        return i5;
      }
      static _$Eu(t3, s4) {
        const i5 = s4.attribute;
        return false === i5 ? void 0 : "string" == typeof i5 ? i5 : "string" == typeof t3 ? t3.toLowerCase() : void 0;
      }
      constructor() {
        super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
      }
      _$Ev() {
        this._$ES = new Promise((t3) => this.enableUpdating = t3), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t3) => t3(this));
      }
      addController(t3) {
        (this._$EO ??= /* @__PURE__ */ new Set()).add(t3), void 0 !== this.renderRoot && this.isConnected && t3.hostConnected?.();
      }
      removeController(t3) {
        this._$EO?.delete(t3);
      }
      _$E_() {
        const t3 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
        for (const i5 of s4.keys()) this.hasOwnProperty(i5) && (t3.set(i5, this[i5]), delete this[i5]);
        t3.size > 0 && (this._$Ep = t3);
      }
      createRenderRoot() {
        const t3 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
        return S(t3, this.constructor.elementStyles), t3;
      }
      connectedCallback() {
        this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(true), this._$EO?.forEach((t3) => t3.hostConnected?.());
      }
      enableUpdating(t3) {
      }
      disconnectedCallback() {
        this._$EO?.forEach((t3) => t3.hostDisconnected?.());
      }
      attributeChangedCallback(t3, s4, i5) {
        this._$AK(t3, i5);
      }
      _$ET(t3, s4) {
        const i5 = this.constructor.elementProperties.get(t3), e5 = this.constructor._$Eu(t3, i5);
        if (void 0 !== e5 && true === i5.reflect) {
          const h7 = (void 0 !== i5.converter?.toAttribute ? i5.converter : u).toAttribute(s4, i5.type);
          this._$Em = t3, null == h7 ? this.removeAttribute(e5) : this.setAttribute(e5, h7), this._$Em = null;
        }
      }
      _$AK(t3, s4) {
        const i5 = this.constructor, e5 = i5._$Eh.get(t3);
        if (void 0 !== e5 && this._$Em !== e5) {
          const t4 = i5.getPropertyOptions(e5), h7 = "function" == typeof t4.converter ? { fromAttribute: t4.converter } : void 0 !== t4.converter?.fromAttribute ? t4.converter : u;
          this._$Em = e5;
          const r6 = h7.fromAttribute(s4, t4.type);
          this[e5] = r6 ?? this._$Ej?.get(e5) ?? r6, this._$Em = null;
        }
      }
      requestUpdate(t3, s4, i5, e5 = false, h7) {
        if (void 0 !== t3) {
          const r6 = this.constructor;
          if (false === e5 && (h7 = this[t3]), i5 ??= r6.getPropertyOptions(t3), !((i5.hasChanged ?? f)(h7, s4) || i5.useDefault && i5.reflect && h7 === this._$Ej?.get(t3) && !this.hasAttribute(r6._$Eu(t3, i5)))) return;
          this.C(t3, s4, i5);
        }
        false === this.isUpdatePending && (this._$ES = this._$EP());
      }
      C(t3, s4, { useDefault: i5, reflect: e5, wrapped: h7 }, r6) {
        i5 && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t3) && (this._$Ej.set(t3, r6 ?? s4 ?? this[t3]), true !== h7 || void 0 !== r6) || (this._$AL.has(t3) || (this.hasUpdated || i5 || (s4 = void 0), this._$AL.set(t3, s4)), true === e5 && this._$Em !== t3 && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t3));
      }
      async _$EP() {
        this.isUpdatePending = true;
        try {
          await this._$ES;
        } catch (t4) {
          Promise.reject(t4);
        }
        const t3 = this.scheduleUpdate();
        return null != t3 && await t3, !this.isUpdatePending;
      }
      scheduleUpdate() {
        return this.performUpdate();
      }
      performUpdate() {
        if (!this.isUpdatePending) return;
        if (!this.hasUpdated) {
          if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
            for (const [t5, s5] of this._$Ep) this[t5] = s5;
            this._$Ep = void 0;
          }
          const t4 = this.constructor.elementProperties;
          if (t4.size > 0) for (const [s5, i5] of t4) {
            const { wrapped: t5 } = i5, e5 = this[s5];
            true !== t5 || this._$AL.has(s5) || void 0 === e5 || this.C(s5, void 0, i5, e5);
          }
        }
        let t3 = false;
        const s4 = this._$AL;
        try {
          t3 = this.shouldUpdate(s4), t3 ? (this.willUpdate(s4), this._$EO?.forEach((t4) => t4.hostUpdate?.()), this.update(s4)) : this._$EM();
        } catch (s5) {
          throw t3 = false, this._$EM(), s5;
        }
        t3 && this._$AE(s4);
      }
      willUpdate(t3) {
      }
      _$AE(t3) {
        this._$EO?.forEach((t4) => t4.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t3)), this.updated(t3);
      }
      _$EM() {
        this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
      }
      get updateComplete() {
        return this.getUpdateComplete();
      }
      getUpdateComplete() {
        return this._$ES;
      }
      shouldUpdate(t3) {
        return true;
      }
      update(t3) {
        this._$Eq &&= this._$Eq.forEach((t4) => this._$ET(t4, this[t4])), this._$EM();
      }
      updated(t3) {
      }
      firstUpdated(t3) {
      }
    };
    y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ??= []).push("2.1.2");
  }
});

// ../_kit/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/lit-html.js
function V(t3, i5) {
  if (!u2(t3) || !t3.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i5) : i5;
}
function M(t3, i5, s4 = t3, e5) {
  if (i5 === E) return i5;
  let h7 = void 0 !== e5 ? s4._$Co?.[e5] : s4._$Cl;
  const o7 = a2(i5) ? void 0 : i5._$litDirective$;
  return h7?.constructor !== o7 && (h7?._$AO?.(false), void 0 === o7 ? h7 = void 0 : (h7 = new o7(t3), h7._$AT(t3, s4, e5)), void 0 !== e5 ? (s4._$Co ??= [])[e5] = h7 : s4._$Cl = h7), void 0 !== h7 && (i5 = M(t3, h7._$AS(t3, i5.values), h7, e5)), i5;
}
var t2, i3, s2, e3, h2, o3, n3, r3, l2, c3, a2, u2, d2, f2, v, _, m, p2, g, $, y2, x, b2, w, T, E, A, C, P, N, S2, R, k, H, I, L, z, Z, B, D;
var init_lit_html = __esm({
  "../_kit/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/lit-html.js"() {
    t2 = globalThis;
    i3 = (t3) => t3;
    s2 = t2.trustedTypes;
    e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t3) => t3 }) : void 0;
    h2 = "$lit$";
    o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
    n3 = "?" + o3;
    r3 = `<${n3}>`;
    l2 = document;
    c3 = () => l2.createComment("");
    a2 = (t3) => null === t3 || "object" != typeof t3 && "function" != typeof t3;
    u2 = Array.isArray;
    d2 = (t3) => u2(t3) || "function" == typeof t3?.[Symbol.iterator];
    f2 = "[ 	\n\f\r]";
    v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
    _ = /-->/g;
    m = />/g;
    p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
    g = /'/g;
    $ = /"/g;
    y2 = /^(?:script|style|textarea|title)$/i;
    x = (t3) => (i5, ...s4) => ({ _$litType$: t3, strings: i5, values: s4 });
    b2 = x(1);
    w = x(2);
    T = x(3);
    E = Symbol.for("lit-noChange");
    A = Symbol.for("lit-nothing");
    C = /* @__PURE__ */ new WeakMap();
    P = l2.createTreeWalker(l2, 129);
    N = (t3, i5) => {
      const s4 = t3.length - 1, e5 = [];
      let n5, l5 = 2 === i5 ? "<svg>" : 3 === i5 ? "<math>" : "", c4 = v;
      for (let i6 = 0; i6 < s4; i6++) {
        const s5 = t3[i6];
        let a3, u7, d5 = -1, f8 = 0;
        for (; f8 < s5.length && (c4.lastIndex = f8, u7 = c4.exec(s5), null !== u7); ) f8 = c4.lastIndex, c4 === v ? "!--" === u7[1] ? c4 = _ : void 0 !== u7[1] ? c4 = m : void 0 !== u7[2] ? (y2.test(u7[2]) && (n5 = RegExp("</" + u7[2], "g")), c4 = p2) : void 0 !== u7[3] && (c4 = p2) : c4 === p2 ? ">" === u7[0] ? (c4 = n5 ?? v, d5 = -1) : void 0 === u7[1] ? d5 = -2 : (d5 = c4.lastIndex - u7[2].length, a3 = u7[1], c4 = void 0 === u7[3] ? p2 : '"' === u7[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n5 = void 0);
        const x7 = c4 === p2 && t3[i6 + 1].startsWith("/>") ? " " : "";
        l5 += c4 === v ? s5 + r3 : d5 >= 0 ? (e5.push(a3), s5.slice(0, d5) + h2 + s5.slice(d5) + o3 + x7) : s5 + o3 + (-2 === d5 ? i6 : x7);
      }
      return [V(t3, l5 + (t3[s4] || "<?>") + (2 === i5 ? "</svg>" : 3 === i5 ? "</math>" : "")), e5];
    };
    S2 = class _S {
      constructor({ strings: t3, _$litType$: i5 }, e5) {
        let r6;
        this.parts = [];
        let l5 = 0, a3 = 0;
        const u7 = t3.length - 1, d5 = this.parts, [f8, v6] = N(t3, i5);
        if (this.el = _S.createElement(f8, e5), P.currentNode = this.el.content, 2 === i5 || 3 === i5) {
          const t4 = this.el.content.firstChild;
          t4.replaceWith(...t4.childNodes);
        }
        for (; null !== (r6 = P.nextNode()) && d5.length < u7; ) {
          if (1 === r6.nodeType) {
            if (r6.hasAttributes()) for (const t4 of r6.getAttributeNames()) if (t4.endsWith(h2)) {
              const i6 = v6[a3++], s4 = r6.getAttribute(t4).split(o3), e6 = /([.?@])?(.*)/.exec(i6);
              d5.push({ type: 1, index: l5, name: e6[2], strings: s4, ctor: "." === e6[1] ? I : "?" === e6[1] ? L : "@" === e6[1] ? z : H }), r6.removeAttribute(t4);
            } else t4.startsWith(o3) && (d5.push({ type: 6, index: l5 }), r6.removeAttribute(t4));
            if (y2.test(r6.tagName)) {
              const t4 = r6.textContent.split(o3), i6 = t4.length - 1;
              if (i6 > 0) {
                r6.textContent = s2 ? s2.emptyScript : "";
                for (let s4 = 0; s4 < i6; s4++) r6.append(t4[s4], c3()), P.nextNode(), d5.push({ type: 2, index: ++l5 });
                r6.append(t4[i6], c3());
              }
            }
          } else if (8 === r6.nodeType) if (r6.data === n3) d5.push({ type: 2, index: l5 });
          else {
            let t4 = -1;
            for (; -1 !== (t4 = r6.data.indexOf(o3, t4 + 1)); ) d5.push({ type: 7, index: l5 }), t4 += o3.length - 1;
          }
          l5++;
        }
      }
      static createElement(t3, i5) {
        const s4 = l2.createElement("template");
        return s4.innerHTML = t3, s4;
      }
    };
    R = class {
      constructor(t3, i5) {
        this._$AV = [], this._$AN = void 0, this._$AD = t3, this._$AM = i5;
      }
      get parentNode() {
        return this._$AM.parentNode;
      }
      get _$AU() {
        return this._$AM._$AU;
      }
      u(t3) {
        const { el: { content: i5 }, parts: s4 } = this._$AD, e5 = (t3?.creationScope ?? l2).importNode(i5, true);
        P.currentNode = e5;
        let h7 = P.nextNode(), o7 = 0, n5 = 0, r6 = s4[0];
        for (; void 0 !== r6; ) {
          if (o7 === r6.index) {
            let i6;
            2 === r6.type ? i6 = new k(h7, h7.nextSibling, this, t3) : 1 === r6.type ? i6 = new r6.ctor(h7, r6.name, r6.strings, this, t3) : 6 === r6.type && (i6 = new Z(h7, this, t3)), this._$AV.push(i6), r6 = s4[++n5];
          }
          o7 !== r6?.index && (h7 = P.nextNode(), o7++);
        }
        return P.currentNode = l2, e5;
      }
      p(t3) {
        let i5 = 0;
        for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t3, s4, i5), i5 += s4.strings.length - 2) : s4._$AI(t3[i5])), i5++;
      }
    };
    k = class _k {
      get _$AU() {
        return this._$AM?._$AU ?? this._$Cv;
      }
      constructor(t3, i5, s4, e5) {
        this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t3, this._$AB = i5, this._$AM = s4, this.options = e5, this._$Cv = e5?.isConnected ?? true;
      }
      get parentNode() {
        let t3 = this._$AA.parentNode;
        const i5 = this._$AM;
        return void 0 !== i5 && 11 === t3?.nodeType && (t3 = i5.parentNode), t3;
      }
      get startNode() {
        return this._$AA;
      }
      get endNode() {
        return this._$AB;
      }
      _$AI(t3, i5 = this) {
        t3 = M(this, t3, i5), a2(t3) ? t3 === A || null == t3 || "" === t3 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t3 !== this._$AH && t3 !== E && this._(t3) : void 0 !== t3._$litType$ ? this.$(t3) : void 0 !== t3.nodeType ? this.T(t3) : d2(t3) ? this.k(t3) : this._(t3);
      }
      O(t3) {
        return this._$AA.parentNode.insertBefore(t3, this._$AB);
      }
      T(t3) {
        this._$AH !== t3 && (this._$AR(), this._$AH = this.O(t3));
      }
      _(t3) {
        this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t3 : this.T(l2.createTextNode(t3)), this._$AH = t3;
      }
      $(t3) {
        const { values: i5, _$litType$: s4 } = t3, e5 = "number" == typeof s4 ? this._$AC(t3) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
        if (this._$AH?._$AD === e5) this._$AH.p(i5);
        else {
          const t4 = new R(e5, this), s5 = t4.u(this.options);
          t4.p(i5), this.T(s5), this._$AH = t4;
        }
      }
      _$AC(t3) {
        let i5 = C.get(t3.strings);
        return void 0 === i5 && C.set(t3.strings, i5 = new S2(t3)), i5;
      }
      k(t3) {
        u2(this._$AH) || (this._$AH = [], this._$AR());
        const i5 = this._$AH;
        let s4, e5 = 0;
        for (const h7 of t3) e5 === i5.length ? i5.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i5[e5], s4._$AI(h7), e5++;
        e5 < i5.length && (this._$AR(s4 && s4._$AB.nextSibling, e5), i5.length = e5);
      }
      _$AR(t3 = this._$AA.nextSibling, s4) {
        for (this._$AP?.(false, true, s4); t3 !== this._$AB; ) {
          const s5 = i3(t3).nextSibling;
          i3(t3).remove(), t3 = s5;
        }
      }
      setConnected(t3) {
        void 0 === this._$AM && (this._$Cv = t3, this._$AP?.(t3));
      }
    };
    H = class {
      get tagName() {
        return this.element.tagName;
      }
      get _$AU() {
        return this._$AM._$AU;
      }
      constructor(t3, i5, s4, e5, h7) {
        this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t3, this.name = i5, this._$AM = e5, this.options = h7, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
      }
      _$AI(t3, i5 = this, s4, e5) {
        const h7 = this.strings;
        let o7 = false;
        if (void 0 === h7) t3 = M(this, t3, i5, 0), o7 = !a2(t3) || t3 !== this._$AH && t3 !== E, o7 && (this._$AH = t3);
        else {
          const e6 = t3;
          let n5, r6;
          for (t3 = h7[0], n5 = 0; n5 < h7.length - 1; n5++) r6 = M(this, e6[s4 + n5], i5, n5), r6 === E && (r6 = this._$AH[n5]), o7 ||= !a2(r6) || r6 !== this._$AH[n5], r6 === A ? t3 = A : t3 !== A && (t3 += (r6 ?? "") + h7[n5 + 1]), this._$AH[n5] = r6;
        }
        o7 && !e5 && this.j(t3);
      }
      j(t3) {
        t3 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t3 ?? "");
      }
    };
    I = class extends H {
      constructor() {
        super(...arguments), this.type = 3;
      }
      j(t3) {
        this.element[this.name] = t3 === A ? void 0 : t3;
      }
    };
    L = class extends H {
      constructor() {
        super(...arguments), this.type = 4;
      }
      j(t3) {
        this.element.toggleAttribute(this.name, !!t3 && t3 !== A);
      }
    };
    z = class extends H {
      constructor(t3, i5, s4, e5, h7) {
        super(t3, i5, s4, e5, h7), this.type = 5;
      }
      _$AI(t3, i5 = this) {
        if ((t3 = M(this, t3, i5, 0) ?? A) === E) return;
        const s4 = this._$AH, e5 = t3 === A && s4 !== A || t3.capture !== s4.capture || t3.once !== s4.once || t3.passive !== s4.passive, h7 = t3 !== A && (s4 === A || e5);
        e5 && this.element.removeEventListener(this.name, this, s4), h7 && this.element.addEventListener(this.name, this, t3), this._$AH = t3;
      }
      handleEvent(t3) {
        "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t3) : this._$AH.handleEvent(t3);
      }
    };
    Z = class {
      constructor(t3, i5, s4) {
        this.element = t3, this.type = 6, this._$AN = void 0, this._$AM = i5, this.options = s4;
      }
      get _$AU() {
        return this._$AM._$AU;
      }
      _$AI(t3) {
        M(this, t3);
      }
    };
    B = t2.litHtmlPolyfillSupport;
    B?.(S2, k), (t2.litHtmlVersions ??= []).push("3.3.3");
    D = (t3, i5, s4) => {
      const e5 = s4?.renderBefore ?? i5;
      let h7 = e5._$litPart$;
      if (void 0 === h7) {
        const t4 = s4?.renderBefore ?? null;
        e5._$litPart$ = h7 = new k(i5.insertBefore(c3(), t4), t4, void 0, s4 ?? {});
      }
      return h7._$AI(t3), h7;
    };
  }
});

// ../_kit/node_modules/.pnpm/lit-element@4.2.2/node_modules/lit-element/lit-element.js
var s3, i4, o4;
var init_lit_element = __esm({
  "../_kit/node_modules/.pnpm/lit-element@4.2.2/node_modules/lit-element/lit-element.js"() {
    init_reactive_element();
    init_reactive_element();
    init_lit_html();
    init_lit_html();
    s3 = globalThis;
    i4 = class extends y {
      constructor() {
        super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
      }
      createRenderRoot() {
        const t3 = super.createRenderRoot();
        return this.renderOptions.renderBefore ??= t3.firstChild, t3;
      }
      update(t3) {
        const r6 = this.render();
        this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t3), this._$Do = D(r6, this.renderRoot, this.renderOptions);
      }
      connectedCallback() {
        super.connectedCallback(), this._$Do?.setConnected(true);
      }
      disconnectedCallback() {
        super.disconnectedCallback(), this._$Do?.setConnected(false);
      }
      render() {
        return E;
      }
    };
    i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
    o4 = s3.litElementPolyfillSupport;
    o4?.({ LitElement: i4 });
    (s3.litElementVersions ??= []).push("4.2.2");
  }
});

// ../_kit/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/is-server.js
var init_is_server = __esm({
  "../_kit/node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/is-server.js"() {
  }
});

// ../_kit/node_modules/.pnpm/lit@3.3.3/node_modules/lit/index.js
var init_lit = __esm({
  "../_kit/node_modules/.pnpm/lit@3.3.3/node_modules/lit/index.js"() {
    init_reactive_element();
    init_lit_html();
    init_lit_element();
    init_is_server();
  }
});

// ../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/custom-element.js
var init_custom_element = __esm({
  "../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/custom-element.js"() {
  }
});

// ../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/property.js
function n4(t3) {
  return (e5, o7) => "object" == typeof o7 ? r4(t3, e5, o7) : ((t4, e6, o8) => {
    const r6 = e6.hasOwnProperty(o8);
    return e6.constructor.createProperty(o8, t4), r6 ? Object.getOwnPropertyDescriptor(e6, o8) : void 0;
  })(t3, e5, o7);
}
var o5, r4;
var init_property = __esm({
  "../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/property.js"() {
    init_reactive_element();
    o5 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
    r4 = (t3 = o5, e5, r6) => {
      const { kind: n5, metadata: i5 } = r6;
      let s4 = globalThis.litPropertyMetadata.get(i5);
      if (void 0 === s4 && globalThis.litPropertyMetadata.set(i5, s4 = /* @__PURE__ */ new Map()), "setter" === n5 && ((t3 = Object.create(t3)).wrapped = true), s4.set(r6.name, t3), "accessor" === n5) {
        const { name: o7 } = r6;
        return { set(r7) {
          const n6 = e5.get.call(this);
          e5.set.call(this, r7), this.requestUpdate(o7, n6, t3, true, r7);
        }, init(e6) {
          return void 0 !== e6 && this.C(o7, void 0, t3, e6), e6;
        } };
      }
      if ("setter" === n5) {
        const { name: o7 } = r6;
        return function(r7) {
          const n6 = this[o7];
          e5.call(this, r7), this.requestUpdate(o7, n6, t3, true, r7);
        };
      }
      throw Error("Unsupported decorator location: " + n5);
    };
  }
});

// ../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/state.js
function r5(r6) {
  return n4({ ...r6, state: true, attribute: false });
}
var init_state = __esm({
  "../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/state.js"() {
    init_property();
  }
});

// ../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/event-options.js
var init_event_options = __esm({
  "../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/event-options.js"() {
  }
});

// ../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/base.js
var init_base = __esm({
  "../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/base.js"() {
  }
});

// ../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query.js
var init_query = __esm({
  "../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query.js"() {
    init_base();
  }
});

// ../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-all.js
var init_query_all = __esm({
  "../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-all.js"() {
    init_base();
  }
});

// ../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-async.js
var init_query_async = __esm({
  "../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-async.js"() {
    init_base();
  }
});

// ../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-assigned-elements.js
var init_query_assigned_elements = __esm({
  "../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-assigned-elements.js"() {
    init_base();
  }
});

// ../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-assigned-nodes.js
var init_query_assigned_nodes = __esm({
  "../_kit/node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/query-assigned-nodes.js"() {
    init_base();
  }
});

// ../_kit/node_modules/.pnpm/lit@3.3.3/node_modules/lit/decorators.js
var init_decorators = __esm({
  "../_kit/node_modules/.pnpm/lit@3.3.3/node_modules/lit/decorators.js"() {
    init_custom_element();
    init_property();
    init_state();
    init_event_options();
    init_query();
    init_query_all();
    init_query_async();
    init_query_assigned_elements();
    init_query_assigned_nodes();
  }
});

// dist/baseera-device.js
var baseera_device_exports = {};
__export(baseera_device_exports, {
  default: () => $2
});
async function M2(r6, t3 = 1, e5) {
  var i5, a3, n5;
  await T2();
  try {
    return await ((n5 = (a3 = (i5 = f3()) == null ? void 0 : i5.cart) == null ? void 0 : a3.addItem) == null ? void 0 : n5.call(a3, e5 ? { id: r6, quantity: t3, notes: e5 } : { id: r6, quantity: t3 })), true;
  } catch {
    return false;
  }
}
function W(r6, t3 = true) {
  var e5, i5, a3;
  try {
    (a3 = t3 ? (e5 = f3()) == null ? void 0 : e5.success : (i5 = f3()) == null ? void 0 : i5.error) == null || a3(r6);
  } catch {
  }
}
function B2() {
  try {
    return { ...I2(), ...JSON.parse(localStorage.getItem(k2) || "{}") };
  } catch {
    return I2();
  }
}
function H2(r6) {
  try {
    localStorage.setItem(k2, JSON.stringify(r6));
  } catch {
  }
}
function C2(r6) {
  const t3 = B2();
  return r6(t3), H2(t3), t3;
}
function U() {
  let r6 = false;
  try {
    r6 = !sessionStorage.getItem(k2), sessionStorage.setItem(k2, "1");
  } catch {
  }
  return r6 ? C2((t3) => {
    t3.visits += 1, t3.last = Date.now();
  }) : B2();
}
function J() {
  N2 || (N2 = true, q("cart::item.added", (r6) => {
    var e5;
    const t3 = Number(((e5 = r6 == null ? void 0 : r6.data) == null ? void 0 : e5.product_id) ?? 0);
    t3 && C2((i5) => {
      i5.carted.includes(t3) || (i5.carted = [...i5.carted.slice(-40), t3]);
    });
  }));
}
function tt(r6) {
  const t3 = Z2[r6];
  if (!t3 || F.has(t3)) return t3;
  F.add(t3);
  const e5 = document.createElement("link");
  return e5.rel = "stylesheet", e5.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t3)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e5), t3;
}
var f3, T2, R2, L2, o6, l3, x2, h3, u3, G, q, k2, I2, _2, N2, D2, Y, K, X, V2, Q, Z2, F, et, rt, S3, y3, at, it, z2, $2;
var init_baseera_device = __esm({
  "dist/baseera-device.js"() {
    "use strict";
    init_lit();
    init_decorators();
    f3 = () => window.salla ?? window.Salla;
    T2 = async () => {
      var r6, t3;
      try {
        await ((t3 = (r6 = f3()) == null ? void 0 : r6.onReady) == null ? void 0 : t3.call(r6));
      } catch {
      }
    };
    R2 = () => {
      var r6, t3, e5, i5, a3;
      try {
        const n5 = ((t3 = (r6 = f3()) == null ? void 0 : r6.lang) == null ? void 0 : t3.locale) ?? ((a3 = (i5 = (e5 = f3()) == null ? void 0 : e5.config) == null ? void 0 : i5.get) == null ? void 0 : a3.call(i5, "user.language_code"));
        if (typeof n5 == "string" && n5) return n5.slice(0, 2);
      } catch {
      }
      return (document.documentElement.lang || "ar").slice(0, 2);
    };
    L2 = () => R2() === "en";
    o6 = (r6, t3) => L2() ? t3 : r6;
    l3 = (r6, t3 = "") => {
      if (r6 == null) return t3;
      if (typeof r6 == "string") {
        const e5 = r6.trim();
        if (e5.startsWith("{") && e5.endsWith("}"))
          try {
            return l3(JSON.parse(e5), t3);
          } catch {
          }
        return e5 || t3;
      }
      if (typeof r6 == "number" || typeof r6 == "boolean") return String(r6);
      if (typeof r6 == "object") {
        const e5 = r6, i5 = e5[R2()] ?? e5.ar ?? e5.en ?? Object.values(e5).find((a3) => typeof a3 == "string" && a3);
        return typeof i5 == "string" && i5.trim() ? i5 : t3;
      }
      return t3;
    };
    x2 = (r6, t3 = "") => {
      const e5 = Array.isArray(r6) ? r6[0] : r6, i5 = typeof e5 == "object" && e5 ? e5.value : e5;
      return i5 == null || i5 === "" ? t3 : String(i5);
    };
    h3 = (r6, t3 = 0) => {
      const e5 = Number(r6);
      return r6 === "" || r6 == null || !Number.isFinite(e5) ? t3 : e5;
    };
    u3 = (r6, t3 = false) => r6 == null || r6 === "" ? t3 : r6 === true || r6 === "true" || r6 === 1 || r6 === "1";
    G = (r6) => {
      var t3, e5;
      try {
        const i5 = (e5 = (t3 = f3()) == null ? void 0 : t3.money) == null ? void 0 : e5.call(t3, r6);
        if (i5) return String(i5);
      } catch {
      }
      return `${Math.round(r6 * 100) / 100} ${o6("\u0631.\u0633", "SAR")}`;
    };
    q = (r6, t3) => {
      var e5, i5, a3;
      try {
        (a3 = (i5 = (e5 = f3()) == null ? void 0 : e5.event) == null ? void 0 : i5.on) == null || a3.call(i5, r6, t3);
      } catch {
      }
    };
    k2 = "tw_smart_mem_v1";
    I2 = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
    _2 = (r6, t3 = 1) => C2((e5) => {
      e5.seen[r6.id] = (e5.seen[r6.id] || 0) + t3, e5.prices = [...e5.prices.slice(-29), r6.price], r6.category && (e5.tags[r6.category] = (e5.tags[r6.category] || 0) + t3);
    });
    N2 = false;
    D2 = () => {
      const r6 = innerWidth, t3 = navigator.userAgent;
      return /iPad|Tablet/i.test(t3) || r6 >= 700 && r6 < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t3) || r6 < 700 ? "mobile" : "desktop";
    };
    Y = () => /iPhone|iPad|iPod/i.test(navigator.userAgent) ? "ios" : /Android/i.test(navigator.userAgent) ? "android" : "other";
    K = () => {
      const r6 = navigator.userAgent;
      return /Snapchat/i.test(r6) ? "Snapchat" : /musical_ly|TikTok|Bytedance/i.test(r6) ? "TikTok" : /Instagram/i.test(r6) ? "Instagram" : /FBAN|FBAV/i.test(r6) ? "Facebook" : /Twitter/i.test(r6) ? "X" : "";
    };
    X = () => {
      try {
        return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
      } catch {
        return true;
      }
    };
    V2 = Object.defineProperty;
    Q = (r6, t3, e5, i5) => {
      for (var a3 = void 0, n5 = r6.length - 1, c4; n5 >= 0; n5--)
        (c4 = r6[n5]) && (a3 = c4(t3, e5, a3) || a3);
      return a3 && V2(t3, e5, a3), a3;
    };
    Z2 = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" };
    F = /* @__PURE__ */ new Set();
    et = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" };
    rt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"];
    S3 = class S4 extends i4 {
      get c() {
        return this.config ?? {};
      }
      connectedCallback() {
        super.connectedCallback(), J(), U();
      }
      firstUpdated() {
        if (!("IntersectionObserver" in window)) {
          this.setAttribute("in", "");
          return;
        }
        this.io = new IntersectionObserver((t3) => {
          var e5;
          t3.some((i5) => i5.isIntersecting) && (this.setAttribute("in", ""), (e5 = this.io) == null || e5.disconnect());
        }, { threshold: 0.12 }), this.io.observe(this);
      }
      disconnectedCallback() {
        var t3;
        super.disconnectedCallback(), (t3 = this.io) == null || t3.disconnect();
      }
      /** Hidden by the merchant's schedule or device rule? */
      hiddenNow() {
        const t3 = this.c, e5 = Date.now(), i5 = Date.parse(String(t3.s_from || "")), a3 = Date.parse(String(t3.s_to || ""));
        if (Number.isFinite(i5) && e5 < i5 || Number.isFinite(a3) && e5 > a3) return true;
        const n5 = D2();
        return !!(u3(t3.s_hide_mobile) && n5 === "mobile" || u3(t3.s_hide_desktop) && n5 !== "mobile");
      }
      vars(t3 = "") {
        const e5 = this.c, i5 = [], a3 = (c4, p6) => {
          p6 !== "" && p6 != null && i5.push(`${c4}:${p6}`);
        };
        a3("--a", e5.s_accent || ""), a3("--a2", e5.s_accent2 || ""), a3("--bgc", e5.s_bg || ""), a3("--fgc", e5.s_text || ""), a3("--cardc", e5.s_card || ""), a3("--r", `${h3(e5.s_radius, 22)}px`), a3("--gap", `${h3(e5.s_gap, 18)}px`), a3("--ts", `${h3(e5.s_title_size, 38)}px`), a3("--fs", `${h3(e5.s_text_size, 16)}px`), a3("--pt", `${h3(e5.s_pad_top, 56)}px`), a3("--pb", `${h3(e5.s_pad_bottom, 56)}px`), a3("--maxw", et[x2(e5.s_width, "normal")] ?? "1240px"), a3("--sh", rt[Math.max(0, Math.min(5, h3(e5.s_shadow, 2)))]), a3("--ms", `${h3(e5.s_anim_ms, 700)}ms`), a3("--ov", String(h3(e5.s_overlay, 45) / 100)), e5.s_bg_image && a3("--bgimg", `url("${String(e5.s_bg_image)}")`);
        const n5 = tt(x2(e5.s_font, "inherit"));
        return n5 && a3("font-family", `'${n5}', inherit`), i5.join(";") + (t3 ? ";" + t3 : "");
      }
      cls() {
        const t3 = this.c;
        return [
          "sec",
          `th-${x2(t3.s_theme, "auto")}`,
          `al-${x2(t3.s_align, "start")}`,
          `an-${x2(t3.s_anim, "rise")}`,
          `pt-${x2(t3.s_pattern, "none")}`,
          `bs-${x2(t3.s_btn_style, "pill")}`,
          u3(t3.s_border) ? "bordered" : "",
          u3(t3.s_stagger, true) ? "stagger" : "",
          t3.s_bg_image ? "has-img" : ""
        ].join(" ");
      }
      /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
      shell(t3, e5 = {}, i5 = "", a3 = "", n5 = true) {
        if (this.hiddenNow()) return A;
        const c4 = this.c, p6 = l3(c4.eyebrow, e5.eyebrow ?? ""), m4 = l3(c4.title, e5.title ?? ""), d5 = l3(c4.subtitle, e5.sub ?? ""), b6 = n5 && u3(c4.s_show_head, true) && (p6 || m4 || d5);
        return b2`<section class="${this.cls()} ${i5}" style=${this.vars(a3)} id=${String(c4.s_anchor || "") || A}>
      <div class="wrap">${b6 ? b2`<header class="head">${p6 ? b2`<span class="eyebrow">${p6}</span>` : ""}${m4 ? b2`<h2 class="title">${m4}</h2>` : ""}${d5 ? b2`<p class="sub">${d5}</p>` : ""}</header>` : ""}
      ${t3}</div></section>`;
      }
      /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
      hints(t3) {
        const e5 = t3.filter(Boolean);
        return !e5.length || !X() || !u3(this.c.s_hints, true) ? "" : b2`<aside class="hints" role="note"><b>💡 ${o6("\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0625\u0639\u062F\u0627\u062F (\u064A\u0638\u0647\u0631 \u0644\u0643 \u0641\u0642\u0637)", "Setup assistant (only you see this)")}</b><ul>${e5.map((i5) => b2`<li>${i5}</li>`)}</ul></aside>`;
      }
      card(t3, e5 = {}) {
        var i5;
        return b2`<article class="pc ${t3.available ? "" : "oos"}">
      <a class="ph" href=${t3.url} @click=${() => _2(t3)}><img src=${t3.image} alt=${t3.name} loading="lazy" />${(i5 = e5.badges) != null && i5.length ? b2`<span class="badges">${e5.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t3.url} @click=${() => _2(t3)}>${t3.name}</a>
        <div class="pr"><b>${G(t3.price)}</b>${t3.regular > t3.price ? b2`<s>${G(t3.regular)}</s>` : ""}</div>
        ${e5.rating !== false && t3.rating > 0 ? b2`<div class="rt">★ ${t3.rating.toFixed(1)}${t3.ratingCount ? b2` <small>(${t3.ratingCount})</small>` : ""}</div>` : ""}
        ${e5.extra ?? ""}
        ${e5.quick !== false ? b2`<button class="btn sm" ?disabled=${!t3.available} @click=${() => this.add(t3)}>${t3.available ? o6("\u0623\u0636\u0641 \u0644\u0644\u0633\u0644\u0629", "Add to cart") : o6("\u0646\u0641\u062F\u062A \u0627\u0644\u0643\u0645\u064A\u0629", "Sold out")}</button>` : ""}
      </div></article>`;
      }
      async add(t3, e5 = 1, i5) {
        _2(t3, 3), await M2(t3.id, e5, i5) ? W(o6("\u062A\u0645\u062A \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0633\u0644\u0629", "Added to cart")) : location.href = t3.url;
      }
    };
    S3.base = i`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
    y3 = S3;
    Q([
      n4({ type: Object })
    ], y3.prototype, "config");
    at = Object.defineProperty;
    it = (r6, t3, e5, i5) => {
      for (var a3 = void 0, n5 = r6.length - 1, c4; n5 >= 0; n5--)
        (c4 = r6[n5]) && (a3 = c4(t3, e5, a3) || a3);
      return a3 && at(t3, e5, a3), a3;
    };
    z2 = class z3 extends y3 {
      constructor() {
        super(...arguments), this.copied = false;
      }
      render() {
        const t3 = this.c, e5 = D2(), i5 = Y(), a3 = K(), n5 = location.href.split("#")[0], c4 = String(t3.ios_url || ""), p6 = String(t3.android_url || ""), m4 = String(t3.whatsapp || "").replace(/\D/g, "");
        let d5 = "\u{1F4AC}", b6 = "", v6 = "";
        const g3 = [];
        return e5 !== "desktop" && i5 === "ios" && c4 ? (d5 = "", b6 = l3(t3.ios_title, o6("\u062A\u0637\u0628\u064A\u0642\u0646\u0627 \u0639\u0644\u0649 \u0627\u0644\u0622\u064A\u0641\u0648\u0646", "Our iPhone app")), v6 = l3(t3.ios_text, o6("\u062A\u062C\u0631\u0628\u0629 \u0623\u0633\u0631\u0639 \u0648\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0628\u0627\u0644\u0639\u0631\u0648\u0636", "Faster, with offer alerts")), g3.push(b2`<a class="btn" href=${c4}>${o6("\u062D\u0645\u0651\u0644 \u0645\u0646 App Store", "Get it on the App Store")}</a>`)) : e5 !== "desktop" && i5 === "android" && p6 ? (d5 = "\u{1F916}", b6 = l3(t3.android_title, o6("\u062A\u0637\u0628\u064A\u0642\u0646\u0627 \u0639\u0644\u0649 \u0623\u0646\u062F\u0631\u0648\u064A\u062F", "Our Android app")), v6 = l3(t3.android_text, o6("\u062A\u062C\u0631\u0628\u0629 \u0623\u0633\u0631\u0639 \u0648\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0628\u0627\u0644\u0639\u0631\u0648\u0636", "Faster, with offer alerts")), g3.push(b2`<a class="btn" href=${p6}>${o6("\u062D\u0645\u0651\u0644 \u0645\u0646 Google Play", "Get it on Google Play")}</a>`)) : e5 !== "desktop" ? (d5 = "\u{1F4AC}", b6 = l3(t3.mobile_title, o6("\u0645\u062D\u062A\u0627\u0631\u061F \u0643\u0644\u0651\u0645\u0646\u0627 \u0628\u0636\u063A\u0637\u0629", "Need help? One tap away")), v6 = l3(t3.mobile_text, o6("\u0646\u0631\u062F \u0639\u0644\u064A\u0643 \u0648\u0627\u062A\u0633\u0627\u0628 \u0648\u0646\u0633\u0627\u0639\u062F\u0643 \u062A\u062E\u062A\u0627\u0631", "We reply on WhatsApp and help you choose")), m4 && g3.push(b2`<a class="btn" href=${`https://wa.me/${m4}?text=${encodeURIComponent(l3(t3.wa_message, o6("\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064A\u0643\u0645\u060C \u0639\u0646\u062F\u064A \u0627\u0633\u062A\u0641\u0633\u0627\u0631", "Hello, I have a question")))}`}>${o6("\u0648\u0627\u062A\u0633\u0627\u0628", "WhatsApp")}</a>`), t3.phone && g3.push(b2`<a class="btn ghost" href=${`tel:${t3.phone}`}>${o6("\u0627\u062A\u0635\u0627\u0644", "Call")}</a>`)) : (d5 = "\u{1F4F2}", b6 = l3(t3.desktop_title, o6("\u0643\u0645\u0651\u0644 \u0627\u0644\u062A\u0633\u0648\u0642 \u0645\u0646 \u062C\u0648\u0627\u0644\u0643", "Continue on your phone")), v6 = l3(t3.desktop_text, o6("\u0623\u0631\u0633\u0644 \u0631\u0627\u0628\u0637 \u0627\u0644\u0635\u0641\u062D\u0629 \u0644\u062C\u0648\u0627\u0644\u0643 \u0648\u0643\u0645\u0651\u0644 \u0645\u0646 \u0648\u064A\u0646 \u0645\u0627 \u0643\u0646\u062A", "Send this page to your phone and continue anywhere")), g3.push(b2`<a class="btn" target="_blank" rel="noopener" href=${`https://wa.me/?text=${encodeURIComponent(n5)}`}>${o6("\u0623\u0631\u0633\u0644\u0647 \u0644\u064A \u0648\u0627\u062A\u0633\u0627\u0628", "Send via WhatsApp")}</a>`), g3.push(b2`<button class="btn ghost" @click=${() => {
          var w5;
          (w5 = navigator.clipboard) == null || w5.writeText(n5), this.copied = true;
        }}>${this.copied ? o6("\u062A\u0645 \u0627\u0644\u0646\u0633\u062E \u2713", "Copied \u2713") : o6("\u0627\u0646\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637", "Copy link")}</button>`)), !g3.length && !(a3 && u3(t3.inapp_tip, true)) ? A : this.shell(b2`<div class="panel">
      ${g3.length ? b2`<div class="row"><div class="ic">${d5}</div><div><h3>${b6}</h3><p>${v6}</p></div><div class="acts">${g3}</div></div>` : ""}
      ${a3 && u3(t3.inapp_tip, true) ? b2`<div class="inapp"><span>⚡ ${l3(t3.inapp_text, o6(`\u062A\u062A\u0635\u0641\u062D \u0645\u0646 \u062F\u0627\u062E\u0644 ${a3}\u061F \u0627\u0641\u062A\u062D \u0627\u0644\u0635\u0641\u062D\u0629 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u062F\u0641\u0639 \u0623\u0633\u0631\u0639 \u0628\u0640 Apple Pay \u0648\u0645\u062F\u0649`, `Browsing inside ${a3}? Open in your browser for faster Apple Pay checkout`))}</span>
        <button class="btn sm" @click=${() => {
          var w5;
          (w5 = navigator.clipboard) == null || w5.writeText(n5), this.copied = true;
        }}>${this.copied ? o6("\u062A\u0645 \u2713", "Done \u2713") : o6("\u0627\u0646\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637", "Copy link")}</button></div>` : ""}
    </div>`, { title: "" });
      }
    };
    z2.styles = [y3.base, i`
    .row { display: grid; grid-template-columns: auto 1fr auto; gap: 18px; align-items: center; }
    @media (max-width: 760px) { .row { grid-template-columns: 1fr; text-align: center; justify-items: center; } }
    .ic { width: 64px; height: 64px; border-radius: 20px; display: grid; place-items: center; font-size: 30px; background: color-mix(in srgb, var(--A) 15%, transparent); }
    h3 { margin: 0 0 4px; font-size: clamp(20px, 2.4vw, 28px); } p { margin: 0; opacity: .75; line-height: 1.7; }
    .acts { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
    .inapp { margin-top: 14px; padding: 12px 16px; border-radius: 14px; background: #fff7e6; color: #6b4a00; font-size: 14px; display: flex; gap: 10px; align-items: center; justify-content: space-between; flex-wrap: wrap; }
  `];
    $2 = z2;
    it([
      r5()
    ], $2.prototype, "copied");
    typeof $2 < "u" && $2.registerSallaComponent("salla-baseera-device");
  }
});

// dist/baseera-for-you.js
var baseera_for_you_exports = {};
__export(baseera_for_you_exports, {
  default: () => k3
});
function J2(t3) {
  var s4, h7, g3, p6, b6, l5, w5, C5, _4;
  const e5 = v2(t3 == null ? void 0 : t3.sale_price), r6 = v2((t3 == null ? void 0 : t3.regular_price) ?? (t3 == null ? void 0 : t3.price)), a3 = e5 && e5 < r6 ? e5 : v2(t3 == null ? void 0 : t3.price) || r6, n5 = Math.max(v2(t3 == null ? void 0 : t3.regular_price), v2(t3 == null ? void 0 : t3.price), a3), i5 = (Array.isArray(t3 == null ? void 0 : t3.images) ? t3.images : []).map(($5) => String(($5 == null ? void 0 : $5.url) ?? $5 ?? "")).filter(Boolean), o7 = (t3 == null ? void 0 : t3.sold_quantity) ?? (t3 == null ? void 0 : t3.sold);
  return {
    id: Number(t3 == null ? void 0 : t3.id),
    name: String((t3 == null ? void 0 : t3.name) ?? ""),
    url: String((t3 == null ? void 0 : t3.url) ?? "#"),
    image: String(((s4 = t3 == null ? void 0 : t3.image) == null ? void 0 : s4.url) ?? (t3 == null ? void 0 : t3.main_image) ?? (t3 == null ? void 0 : t3.thumbnail) ?? i5[0] ?? ""),
    images: i5,
    price: a3,
    regular: n5,
    discount: n5 > a3 ? Math.round((1 - a3 / n5) * 100) : 0,
    rating: v2(((h7 = t3 == null ? void 0 : t3.rating) == null ? void 0 : h7.stars) ?? ((g3 = t3 == null ? void 0 : t3.rating) == null ? void 0 : g3.rate) ?? (t3 == null ? void 0 : t3.rating)),
    ratingCount: v2((p6 = t3 == null ? void 0 : t3.rating) == null ? void 0 : p6.count),
    qty: (t3 == null ? void 0 : t3.quantity) == null || t3 != null && t3.unlimited_quantity ? null : v2(t3 == null ? void 0 : t3.quantity),
    available: (t3 == null ? void 0 : t3.is_available) !== false && (t3 == null ? void 0 : t3.status) !== "out" && !((t3 == null ? void 0 : t3.quantity) === 0 && !(t3 != null && t3.unlimited_quantity)),
    sold: o7 == null || o7 === "" || !Number.isFinite(Number(o7)) ? null : Number(o7),
    endsAt: et2((t3 == null ? void 0 : t3.discount_ends) ?? (t3 == null ? void 0 : t3.sale_end) ?? (t3 == null ? void 0 : t3.discount_end)),
    category: String(((b6 = t3 == null ? void 0 : t3.category) == null ? void 0 : b6.name) ?? ((w5 = (l5 = t3 == null ? void 0 : t3.categories) == null ? void 0 : l5[0]) == null ? void 0 : w5.name) ?? ""),
    brand: String(((C5 = t3 == null ? void 0 : t3.brand) == null ? void 0 : C5.name) ?? ""),
    promo: String(((_4 = t3 == null ? void 0 : t3.promotion) == null ? void 0 : _4.title) ?? (t3 == null ? void 0 : t3.promotion_title) ?? "")
  };
}
async function rt2(t3) {
  var a3, n5, i5;
  const e5 = (a3 = y4()) == null ? void 0 : a3.product;
  if (!e5) return null;
  const r6 = e5.getDetails ? e5.getDetails.bind(e5) : (i5 = (n5 = e5.api) == null ? void 0 : n5.getDetails) == null ? void 0 : i5.bind(e5.api);
  if (!r6) return null;
  try {
    const o7 = await r6(t3, ["images", "sold_quantity", "category"]), s4 = J2((o7 == null ? void 0 : o7.data) ?? o7);
    return s4.name ? s4 : null;
  } catch {
    return null;
  }
}
async function K2(t3) {
  await j();
  const e5 = "ids:" + t3.join(",");
  return A2.has(e5) || A2.set(e5, Promise.all(t3.map(rt2)).then((r6) => r6.filter((a3) => !!a3))), A2.get(e5);
}
async function M3(t3, e5 = [], r6 = 12) {
  await j();
  const a3 = `src:${t3}:${e5.join(",")}:${r6}`;
  return A2.has(a3) || A2.set(a3, (async () => {
    var o7, s4, h7, g3;
    const n5 = (o7 = y4()) == null ? void 0 : o7.product, i5 = n5 != null && n5.fetch ? n5.fetch.bind(n5) : (h7 = (s4 = n5 == null ? void 0 : n5.api) == null ? void 0 : s4.fetch) == null ? void 0 : h7.bind(n5.api);
    if (!i5) return [];
    try {
      const p6 = { source: t3, per_page: r6 };
      e5.length && (p6.source_value = e5);
      const b6 = await i5(p6);
      return (Array.isArray(b6 == null ? void 0 : b6.data) ? b6.data : Array.isArray(b6) ? b6 : ((g3 = b6 == null ? void 0 : b6.data) == null ? void 0 : g3.products) ?? []).map(J2).filter((w5) => w5.name).slice(0, r6);
    } catch {
      return [];
    }
  })()), A2.get(a3);
}
async function at2(t3, e5 = "best_selling", r6 = 12) {
  const a3 = I3(t3);
  if (a3.length) return { items: (await K2(a3)).slice(0, r6), auto: false };
  let n5 = await M3(e5, [], r6);
  return !n5.length && e5 !== "latest" && (n5 = await M3("latest", [], r6)), { items: n5, auto: true };
}
async function nt(t3, e5 = 1, r6) {
  var a3, n5, i5;
  await j();
  try {
    return await ((i5 = (n5 = (a3 = y4()) == null ? void 0 : a3.cart) == null ? void 0 : n5.addItem) == null ? void 0 : i5.call(n5, r6 ? { id: t3, quantity: e5, notes: r6 } : { id: t3, quantity: e5 })), true;
  } catch {
    return false;
  }
}
function it2(t3, e5 = true) {
  var r6, a3, n5;
  try {
    (n5 = e5 ? (r6 = y4()) == null ? void 0 : r6.success : (a3 = y4()) == null ? void 0 : a3.error) == null || n5(t3);
  } catch {
  }
}
function x3() {
  try {
    return { ...P2(), ...JSON.parse(localStorage.getItem(z4) || "{}") };
  } catch {
    return P2();
  }
}
function ot(t3) {
  try {
    localStorage.setItem(z4, JSON.stringify(t3));
  } catch {
  }
}
function D3(t3) {
  const e5 = x3();
  return t3(e5), ot(e5), e5;
}
function ct() {
  let t3 = false;
  try {
    t3 = !sessionStorage.getItem(z4), sessionStorage.setItem(z4, "1");
  } catch {
  }
  return t3 ? D3((e5) => {
    e5.visits += 1, e5.last = Date.now();
  }) : x3();
}
function lt() {
  const t3 = [...x3().prices].sort((e5, r6) => e5 - r6);
  return t3.length >= 3 ? t3[Math.floor(t3.length / 2)] : 0;
}
function V3(t3, e5 = x3()) {
  let r6 = (e5.seen[t3.id] || 0) * 2 + (e5.carted.includes(t3.id) ? 4 : 0) + (t3.category && e5.tags[t3.category] || 0);
  const a3 = lt();
  return a3 && (r6 += Math.max(0, 2 - Math.abs(t3.price - a3) / a3 * 2)), r6;
}
function ut() {
  T3 || (T3 = true, st("cart::item.added", (t3) => {
    var r6;
    const e5 = Number(((r6 = t3 == null ? void 0 : t3.data) == null ? void 0 : r6.product_id) ?? 0);
    e5 && D3((a3) => {
      a3.carted.includes(e5) || (a3.carted = [...a3.carted.slice(-40), e5]);
    });
  }));
}
function ht() {
  const t3 = new URLSearchParams(location.search);
  let e5 = (t3.get("utm_source") || t3.get("source") || t3.get("ref") || "").toLowerCase();
  e5 || (t3.get("ScCid") || t3.get("sccid") ? e5 = "snapchat" : t3.get("ttclid") ? e5 = "tiktok" : t3.get("gclid") ? e5 = "google" : t3.get("fbclid") ? e5 = "facebook" : t3.get("twclid") && (e5 = "x"));
  const r6 = navigator.userAgent;
  if (e5 || (/Snapchat/i.test(r6) ? e5 = "snapchat" : /musical_ly|TikTok|BytedanceWebview/i.test(r6) ? e5 = "tiktok" : /Instagram/i.test(r6) ? e5 = "instagram" : /FBAN|FBAV/i.test(r6) ? e5 = "facebook" : /Twitter/i.test(r6) && (e5 = "x")), !e5 && document.referrer)
    try {
      const n5 = new URL(document.referrer).hostname;
      n5 !== location.hostname && (e5 = n5);
    } catch {
    }
  const a3 = gt.find(([n5]) => n5.test(e5));
  return { src: e5 ? a3 ? a3[1] : "other" : "direct", raw: e5, campaign: (t3.get("utm_campaign") || "").toLowerCase() };
}
function ft(t3 = 7) {
  const e5 = ht(), r6 = x3(), a3 = Date.now() - (r6.last || 0) > t3 * 864e5;
  e5.src !== "direct" && D3((i5) => {
    i5.srcLast = e5.src, (!i5.srcFirst || a3) && (i5.srcFirst = e5.src);
  });
  const n5 = t3 > 0 && !a3 ? r6.srcLast : "";
  return { ...e5, src: e5.src !== "direct" ? e5.src : n5 || "direct", first: r6.srcFirst || e5.src };
}
function vt(t3) {
  const e5 = wt[t3];
  if (!e5 || U2.has(e5)) return e5;
  U2.add(e5);
  const r6 = document.createElement("link");
  return r6.rel = "stylesheet", r6.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(e5)}:wght@400;500;700;800&display=swap`, document.head.appendChild(r6), e5;
}
var y4, j, H3, tt2, f4, S5, d3, m2, u4, R3, v2, et2, I3, A2, O, st, z4, P2, G2, dt, T3, gt, X2, bt, mt, pt, xt, yt, wt, U2, kt, _t, B3, N3, $t, F2, E2, k3;
var init_baseera_for_you = __esm({
  "dist/baseera-for-you.js"() {
    "use strict";
    init_lit();
    init_decorators();
    y4 = () => window.salla ?? window.Salla;
    j = async () => {
      var t3, e5;
      try {
        await ((e5 = (t3 = y4()) == null ? void 0 : t3.onReady) == null ? void 0 : e5.call(t3));
      } catch {
      }
    };
    H3 = () => {
      var t3, e5, r6, a3, n5;
      try {
        const i5 = ((e5 = (t3 = y4()) == null ? void 0 : t3.lang) == null ? void 0 : e5.locale) ?? ((n5 = (a3 = (r6 = y4()) == null ? void 0 : r6.config) == null ? void 0 : a3.get) == null ? void 0 : n5.call(a3, "user.language_code"));
        if (typeof i5 == "string" && i5) return i5.slice(0, 2);
      } catch {
      }
      return (document.documentElement.lang || "ar").slice(0, 2);
    };
    tt2 = () => H3() === "en";
    f4 = (t3, e5) => tt2() ? e5 : t3;
    S5 = (t3, e5 = "") => {
      if (t3 == null) return e5;
      if (typeof t3 == "string") {
        const r6 = t3.trim();
        if (r6.startsWith("{") && r6.endsWith("}"))
          try {
            return S5(JSON.parse(r6), e5);
          } catch {
          }
        return r6 || e5;
      }
      if (typeof t3 == "number" || typeof t3 == "boolean") return String(t3);
      if (typeof t3 == "object") {
        const r6 = t3, a3 = r6[H3()] ?? r6.ar ?? r6.en ?? Object.values(r6).find((n5) => typeof n5 == "string" && n5);
        return typeof a3 == "string" && a3.trim() ? a3 : e5;
      }
      return e5;
    };
    d3 = (t3, e5 = "") => {
      const r6 = Array.isArray(t3) ? t3[0] : t3, a3 = typeof r6 == "object" && r6 ? r6.value : r6;
      return a3 == null || a3 === "" ? e5 : String(a3);
    };
    m2 = (t3, e5 = 0) => {
      const r6 = Number(t3);
      return t3 === "" || t3 == null || !Number.isFinite(r6) ? e5 : r6;
    };
    u4 = (t3, e5 = false) => t3 == null || t3 === "" ? e5 : t3 === true || t3 === "true" || t3 === 1 || t3 === "1";
    R3 = (t3) => Array.isArray(t3) ? t3 : [];
    v2 = (t3) => {
      const e5 = typeof t3 == "object" && t3 ? t3.amount : t3, r6 = Number(e5);
      return Number.isFinite(r6) ? r6 : 0;
    };
    et2 = (t3) => {
      if (!t3) return null;
      const e5 = typeof t3 == "number" ? t3 < 1e12 ? t3 * 1e3 : t3 : Date.parse(String(t3).replace(" ", "T"));
      return Number.isFinite(e5) && e5 > Date.now() ? e5 : null;
    };
    I3 = (t3) => (Array.isArray(t3) ? t3 : []).map((e5) => Number(typeof e5 == "object" && e5 ? e5.value : e5)).filter((e5) => Number.isFinite(e5) && e5 > 0);
    A2 = /* @__PURE__ */ new Map();
    O = (t3) => {
      var e5, r6;
      try {
        const a3 = (r6 = (e5 = y4()) == null ? void 0 : e5.money) == null ? void 0 : r6.call(e5, t3);
        if (a3) return String(a3);
      } catch {
      }
      return `${Math.round(t3 * 100) / 100} ${f4("\u0631.\u0633", "SAR")}`;
    };
    st = (t3, e5) => {
      var r6, a3, n5;
      try {
        (n5 = (a3 = (r6 = y4()) == null ? void 0 : r6.event) == null ? void 0 : a3.on) == null || n5.call(a3, t3, e5);
      } catch {
      }
    };
    z4 = "tw_smart_mem_v1";
    P2 = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
    G2 = (t3, e5 = 1) => D3((r6) => {
      r6.seen[t3.id] = (r6.seen[t3.id] || 0) + e5, r6.prices = [...r6.prices.slice(-29), t3.price], t3.category && (r6.tags[t3.category] = (r6.tags[t3.category] || 0) + e5);
    });
    dt = (t3, e5 = true) => {
      if (!e5) return t3;
      const r6 = x3();
      return t3.map((a3, n5) => ({ p: a3, i: n5, s: V3(a3, r6) })).sort((a3, n5) => n5.s - a3.s || a3.i - n5.i).map((a3) => a3.p);
    };
    T3 = false;
    gt = [
      [/snap/, "snapchat"],
      [/tiktok/, "tiktok"],
      [/insta/, "instagram"],
      [/(facebook|fb\.|^fb$|meta)/, "facebook"],
      [/(google|gclid|bing|yahoo|duckduckgo)/, "google"],
      [/(^x$|twitter|t\.co$|x\.com)/, "x"],
      [/(whatsapp|wa\.me)/, "whatsapp"],
      [/(youtube|youtu\.be)/, "youtube"],
      [/(mail|newsletter|klaviyo)/, "email"]
    ];
    X2 = () => {
      const t3 = innerWidth, e5 = navigator.userAgent;
      return /iPad|Tablet/i.test(e5) || t3 >= 700 && t3 < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(e5) || t3 < 700 ? "mobile" : "desktop";
    };
    bt = (t3 = /* @__PURE__ */ new Date()) => {
      const e5 = t3.getHours();
      return e5 >= 5 && e5 < 11 ? "morning" : e5 >= 11 && e5 < 15 ? "noon" : e5 >= 15 && e5 < 19 ? "evening" : e5 >= 19 ? "night" : "late";
    };
    mt = (t3 = 4) => {
      const e5 = x3().visits;
      return e5 <= 1 ? "new" : e5 >= t3 ? "loyal" : "returning";
    };
    pt = () => {
      try {
        return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
      } catch {
        return true;
      }
    };
    xt = Object.defineProperty;
    yt = (t3, e5, r6, a3) => {
      for (var n5 = void 0, i5 = t3.length - 1, o7; i5 >= 0; i5--)
        (o7 = t3[i5]) && (n5 = o7(e5, r6, n5) || n5);
      return n5 && xt(e5, r6, n5), n5;
    };
    wt = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" };
    U2 = /* @__PURE__ */ new Set();
    kt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" };
    _t = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"];
    B3 = class B4 extends i4 {
      get c() {
        return this.config ?? {};
      }
      connectedCallback() {
        super.connectedCallback(), ut(), ct();
      }
      firstUpdated() {
        if (!("IntersectionObserver" in window)) {
          this.setAttribute("in", "");
          return;
        }
        this.io = new IntersectionObserver((e5) => {
          var r6;
          e5.some((a3) => a3.isIntersecting) && (this.setAttribute("in", ""), (r6 = this.io) == null || r6.disconnect());
        }, { threshold: 0.12 }), this.io.observe(this);
      }
      disconnectedCallback() {
        var e5;
        super.disconnectedCallback(), (e5 = this.io) == null || e5.disconnect();
      }
      /** Hidden by the merchant's schedule or device rule? */
      hiddenNow() {
        const e5 = this.c, r6 = Date.now(), a3 = Date.parse(String(e5.s_from || "")), n5 = Date.parse(String(e5.s_to || ""));
        if (Number.isFinite(a3) && r6 < a3 || Number.isFinite(n5) && r6 > n5) return true;
        const i5 = X2();
        return !!(u4(e5.s_hide_mobile) && i5 === "mobile" || u4(e5.s_hide_desktop) && i5 !== "mobile");
      }
      vars(e5 = "") {
        const r6 = this.c, a3 = [], n5 = (o7, s4) => {
          s4 !== "" && s4 != null && a3.push(`${o7}:${s4}`);
        };
        n5("--a", r6.s_accent || ""), n5("--a2", r6.s_accent2 || ""), n5("--bgc", r6.s_bg || ""), n5("--fgc", r6.s_text || ""), n5("--cardc", r6.s_card || ""), n5("--r", `${m2(r6.s_radius, 22)}px`), n5("--gap", `${m2(r6.s_gap, 18)}px`), n5("--ts", `${m2(r6.s_title_size, 38)}px`), n5("--fs", `${m2(r6.s_text_size, 16)}px`), n5("--pt", `${m2(r6.s_pad_top, 56)}px`), n5("--pb", `${m2(r6.s_pad_bottom, 56)}px`), n5("--maxw", kt[d3(r6.s_width, "normal")] ?? "1240px"), n5("--sh", _t[Math.max(0, Math.min(5, m2(r6.s_shadow, 2)))]), n5("--ms", `${m2(r6.s_anim_ms, 700)}ms`), n5("--ov", String(m2(r6.s_overlay, 45) / 100)), r6.s_bg_image && n5("--bgimg", `url("${String(r6.s_bg_image)}")`);
        const i5 = vt(d3(r6.s_font, "inherit"));
        return i5 && n5("font-family", `'${i5}', inherit`), a3.join(";") + (e5 ? ";" + e5 : "");
      }
      cls() {
        const e5 = this.c;
        return [
          "sec",
          `th-${d3(e5.s_theme, "auto")}`,
          `al-${d3(e5.s_align, "start")}`,
          `an-${d3(e5.s_anim, "rise")}`,
          `pt-${d3(e5.s_pattern, "none")}`,
          `bs-${d3(e5.s_btn_style, "pill")}`,
          u4(e5.s_border) ? "bordered" : "",
          u4(e5.s_stagger, true) ? "stagger" : "",
          e5.s_bg_image ? "has-img" : ""
        ].join(" ");
      }
      /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
      shell(e5, r6 = {}, a3 = "", n5 = "", i5 = true) {
        if (this.hiddenNow()) return A;
        const o7 = this.c, s4 = S5(o7.eyebrow, r6.eyebrow ?? ""), h7 = S5(o7.title, r6.title ?? ""), g3 = S5(o7.subtitle, r6.sub ?? ""), p6 = i5 && u4(o7.s_show_head, true) && (s4 || h7 || g3);
        return b2`<section class="${this.cls()} ${a3}" style=${this.vars(n5)} id=${String(o7.s_anchor || "") || A}>
      <div class="wrap">${p6 ? b2`<header class="head">${s4 ? b2`<span class="eyebrow">${s4}</span>` : ""}${h7 ? b2`<h2 class="title">${h7}</h2>` : ""}${g3 ? b2`<p class="sub">${g3}</p>` : ""}</header>` : ""}
      ${e5}</div></section>`;
      }
      /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
      hints(e5) {
        const r6 = e5.filter(Boolean);
        return !r6.length || !pt() || !u4(this.c.s_hints, true) ? "" : b2`<aside class="hints" role="note"><b>💡 ${f4("\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0625\u0639\u062F\u0627\u062F (\u064A\u0638\u0647\u0631 \u0644\u0643 \u0641\u0642\u0637)", "Setup assistant (only you see this)")}</b><ul>${r6.map((a3) => b2`<li>${a3}</li>`)}</ul></aside>`;
      }
      card(e5, r6 = {}) {
        var a3;
        return b2`<article class="pc ${e5.available ? "" : "oos"}">
      <a class="ph" href=${e5.url} @click=${() => G2(e5)}><img src=${e5.image} alt=${e5.name} loading="lazy" />${(a3 = r6.badges) != null && a3.length ? b2`<span class="badges">${r6.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${e5.url} @click=${() => G2(e5)}>${e5.name}</a>
        <div class="pr"><b>${O(e5.price)}</b>${e5.regular > e5.price ? b2`<s>${O(e5.regular)}</s>` : ""}</div>
        ${r6.rating !== false && e5.rating > 0 ? b2`<div class="rt">★ ${e5.rating.toFixed(1)}${e5.ratingCount ? b2` <small>(${e5.ratingCount})</small>` : ""}</div>` : ""}
        ${r6.extra ?? ""}
        ${r6.quick !== false ? b2`<button class="btn sm" ?disabled=${!e5.available} @click=${() => this.add(e5)}>${e5.available ? f4("\u0623\u0636\u0641 \u0644\u0644\u0633\u0644\u0629", "Add to cart") : f4("\u0646\u0641\u062F\u062A \u0627\u0644\u0643\u0645\u064A\u0629", "Sold out")}</button>` : ""}
      </div></article>`;
      }
      async add(e5, r6 = 1, a3) {
        G2(e5, 3), await nt(e5.id, r6, a3) ? it2(f4("\u062A\u0645\u062A \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0633\u0644\u0629", "Added to cart")) : location.href = e5.url;
      }
    };
    B3.base = i`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
    N3 = B3;
    yt([
      n4({ type: Object })
    ], N3.prototype, "config");
    $t = Object.defineProperty;
    F2 = (t3, e5, r6, a3) => {
      for (var n5 = void 0, i5 = t3.length - 1, o7; i5 >= 0; i5--)
        (o7 = t3[i5]) && (n5 = o7(e5, r6, n5) || n5);
      return n5 && $t(e5, r6, n5), n5;
    };
    E2 = class E3 extends N3 {
      constructor() {
        super(...arguments), this.items = null, this.why = "", this.auto = false, this.tab = 0, this.seq = 0;
      }
      willUpdate(e5) {
        e5.has("config") && this.load();
      }
      async load() {
        const e5 = ++this.seq, r6 = this.c, a3 = ft(), n5 = X2(), i5 = bt(), o7 = mt();
        let s4 = null, h7 = -1;
        for (const l5 of R3(r6.rules)) {
          let w5 = 0, C5 = true;
          const _4 = ($5, Y6) => {
            $5 && $5 !== "any" && (Y6 ? w5++ : C5 = false);
          };
          _4(d3(l5.src, "any"), d3(l5.src) === a3.src), _4(d3(l5.time, "any"), d3(l5.time) === i5), _4(d3(l5.device, "any"), d3(l5.device) === n5), _4(d3(l5.visitor, "any"), d3(l5.visitor) === o7), C5 && I3(l5.products).length && w5 > h7 && (h7 = w5, s4 = l5);
        }
        let g3, p6 = false;
        if (s4)
          g3 = await K2(I3(s4.products)), this.why = S5(s4.label);
        else {
          const l5 = await at2(r6.products, d3(r6.auto_source, "best_selling"), Math.max(m2(r6.limit, 8) * 2, 12));
          g3 = l5.items, p6 = l5.auto, this.why = "";
        }
        u4(r6.hide_oos, true) && (g3 = g3.filter((l5) => l5.available));
        const b6 = u4(r6.personalize, true) && Object.keys(x3().seen).length > 0;
        g3 = dt(g3, u4(r6.personalize, true)).slice(0, m2(r6.limit, 8)), !this.why && b6 && (this.why = f4("\u0645\u0631\u062A\u0628\u0629 \u062D\u0633\u0628 \u0627\u0647\u062A\u0645\u0627\u0645\u0643", "Ordered by your interests")), e5 === this.seq && (this.items = g3, this.auto = p6);
      }
      badges(e5) {
        const r6 = this.c, a3 = [];
        return u4(r6.badge_discount, true) && e5.discount >= 5 && a3.push(b2`<span class="bdg">-${e5.discount}%</span>`), u4(r6.badge_stock, true) && e5.qty != null && e5.qty > 0 && e5.qty <= m2(r6.low_stock, 5) && a3.push(b2`<span class="bdg warn">${f4(`\u0628\u0627\u0642\u064A ${e5.qty}`, `${e5.qty} left`)}</span>`), u4(r6.badge_rating, true) && e5.rating >= 4.8 && e5.ratingCount >= 10 && a3.push(b2`<span class="bdg alt">★ ${f4("\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0642\u064A\u064A\u0645\u0627\u064B", "Top rated")}</span>`), u4(r6.badge_seen, true) && (x3().seen[e5.id] || 0) > 0 && a3.push(b2`<span class="bdg soft">👀 ${f4("\u0634\u0627\u0647\u062F\u062A\u0647", "Viewed")}</span>`), a3;
      }
      render() {
        const e5 = this.c, r6 = this.items, a3 = d3(e5.layout, "grid"), n5 = u4(e5.category_tabs, true) && r6 ? ["", ...new Set(r6.map((s4) => s4.category).filter(Boolean))].slice(0, 6) : [""], i5 = r6 ? r6.filter((s4) => !n5[this.tab] || s4.category === n5[this.tab]) : null, o7 = x3();
        return this.shell(
          b2`
      ${this.hints([
            this.auto && f4("\u0644\u0645 \u062A\u062E\u062A\u0631 \u0645\u0646\u062A\u062C\u0627\u062A\u061B \u0627\u0644\u0639\u0646\u0635\u0631 \u064A\u0639\u0631\u0636 \u0627\u0644\u0622\u0646 \u0645\u0646 \xAB" + d3(e5.auto_source, "best_selling") + "\xBB \u0641\u064A \u0645\u062A\u062C\u0631\u0643 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B.", "No products picked: showing your store source automatically."),
            !R3(e5.rules).length && f4("\u0623\u0636\u0641 \xAB\u0642\u0627\u0639\u062F\u0629\xBB \u0644\u062A\u0639\u0631\u0636 \u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062E\u062A\u0644\u0641\u0629 \u0644\u0632\u0648\u0627\u0631 \u0633\u0646\u0627\u0628 \u0623\u0648 \u0641\u064A \u0627\u0644\u0645\u0633\u0627\u0621 \u0645\u062B\u0644\u0627\u064B.", "Add a rule to show different products per source or time.")
          ])}
      ${this.why && u4(e5.show_why, true) ? b2`<div class="why">🧠 ${this.why}</div>` : ""}
      ${n5.length > 2 ? b2`<div class="tabs">${n5.map((s4, h7) => b2`<button class="chip ${h7 === this.tab ? "on" : ""}" @click=${() => this.tab = h7}>${s4 || f4("\u0627\u0644\u0643\u0644", "All")}</button>`)}</div>` : ""}
      ${i5 == null ? b2`<div class="skel"></div>` : b2`<div class=${a3 === "rail" ? "rail" : "grid"} style=${`--cols:${m2(e5.cols, 4)};--mcols:${m2(e5.mcols, 2)};--ratio:${d3(e5.ratio, "1")}`}>
        ${i5.map((s4) => this.card(s4, {
            badges: this.badges(s4),
            quick: u4(e5.quick_add, true),
            rating: u4(e5.show_rating, true),
            extra: u4(e5.show_reason, true) && ((o7.seen[s4.id] || 0) > 0 || s4.category && (o7.tags[s4.category] || 0) > 1) && V3(s4, o7) > 1 ? b2`<span class="reason">${f4("\u0644\u0623\u0646\u0647 \u064A\u0634\u0628\u0647 \u0627\u0644\u0644\u064A \u062A\u0635\u0641\u062D\u062A\u0647", "Similar to what you browsed")}</span>` : ""
          }))}</div>`}`,
          { eyebrow: f4("\u0645\u062E\u062A\u0627\u0631 \u0644\u0643", "For you"), title: f4("\u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A \u062A\u062A\u063A\u064A\u0651\u0631 \u0645\u0639\u0643", "Picks that adapt to you") }
        );
      }
    };
    E2.styles = [N3.base, i`
    .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 18px; } .al-center .tabs { justify-content: center; }
    .why { display: inline-flex; gap: 8px; align-items: center; font-size: 13px; padding: 6px 12px; border-radius: 999px; background: color-mix(in srgb, var(--A) 12%, transparent); color: var(--A); margin-bottom: 16px; font-weight: 700; }
    .th-dark .why, .th-midnight .why, .th-accent .why { color: inherit; }
    .reason { font-size: 12px; opacity: .7; }
  `];
    k3 = E2;
    F2([
      r5()
    ], k3.prototype, "items");
    F2([
      r5()
    ], k3.prototype, "why");
    F2([
      r5()
    ], k3.prototype, "auto");
    F2([
      r5()
    ], k3.prototype, "tab");
    typeof k3 < "u" && k3.registerSallaComponent("salla-baseera-for-you");
  }
});

// dist/baseera-hero.js
var baseera_hero_exports = {};
__export(baseera_hero_exports, {
  default: () => S6
});
function ft2(t3) {
  var s4, o7, l5, u7, d5, p6, y7, g3, C5;
  const e5 = $3(t3 == null ? void 0 : t3.sale_price), a3 = $3((t3 == null ? void 0 : t3.regular_price) ?? (t3 == null ? void 0 : t3.price)), i5 = e5 && e5 < a3 ? e5 : $3(t3 == null ? void 0 : t3.price) || a3, r6 = Math.max($3(t3 == null ? void 0 : t3.regular_price), $3(t3 == null ? void 0 : t3.price), i5), n5 = (Array.isArray(t3 == null ? void 0 : t3.images) ? t3.images : []).map((F6) => String((F6 == null ? void 0 : F6.url) ?? F6 ?? "")).filter(Boolean), c4 = (t3 == null ? void 0 : t3.sold_quantity) ?? (t3 == null ? void 0 : t3.sold);
  return {
    id: Number(t3 == null ? void 0 : t3.id),
    name: String((t3 == null ? void 0 : t3.name) ?? ""),
    url: String((t3 == null ? void 0 : t3.url) ?? "#"),
    image: String(((s4 = t3 == null ? void 0 : t3.image) == null ? void 0 : s4.url) ?? (t3 == null ? void 0 : t3.main_image) ?? (t3 == null ? void 0 : t3.thumbnail) ?? n5[0] ?? ""),
    images: n5,
    price: i5,
    regular: r6,
    discount: r6 > i5 ? Math.round((1 - i5 / r6) * 100) : 0,
    rating: $3(((o7 = t3 == null ? void 0 : t3.rating) == null ? void 0 : o7.stars) ?? ((l5 = t3 == null ? void 0 : t3.rating) == null ? void 0 : l5.rate) ?? (t3 == null ? void 0 : t3.rating)),
    ratingCount: $3((u7 = t3 == null ? void 0 : t3.rating) == null ? void 0 : u7.count),
    qty: (t3 == null ? void 0 : t3.quantity) == null || t3 != null && t3.unlimited_quantity ? null : $3(t3 == null ? void 0 : t3.quantity),
    available: (t3 == null ? void 0 : t3.is_available) !== false && (t3 == null ? void 0 : t3.status) !== "out" && !((t3 == null ? void 0 : t3.quantity) === 0 && !(t3 != null && t3.unlimited_quantity)),
    sold: c4 == null || c4 === "" || !Number.isFinite(Number(c4)) ? null : Number(c4),
    endsAt: _t2((t3 == null ? void 0 : t3.discount_ends) ?? (t3 == null ? void 0 : t3.sale_end) ?? (t3 == null ? void 0 : t3.discount_end)),
    category: String(((d5 = t3 == null ? void 0 : t3.category) == null ? void 0 : d5.name) ?? ((y7 = (p6 = t3 == null ? void 0 : t3.categories) == null ? void 0 : p6[0]) == null ? void 0 : y7.name) ?? ""),
    brand: String(((g3 = t3 == null ? void 0 : t3.brand) == null ? void 0 : g3.name) ?? ""),
    promo: String(((C5 = t3 == null ? void 0 : t3.promotion) == null ? void 0 : C5.title) ?? (t3 == null ? void 0 : t3.promotion_title) ?? "")
  };
}
async function At(t3) {
  var i5, r6, n5;
  const e5 = (i5 = k4()) == null ? void 0 : i5.product;
  if (!e5) return null;
  const a3 = e5.getDetails ? e5.getDetails.bind(e5) : (n5 = (r6 = e5.api) == null ? void 0 : r6.getDetails) == null ? void 0 : n5.bind(e5.api);
  if (!a3) return null;
  try {
    const c4 = await a3(t3, ["images", "sold_quantity", "category"]), s4 = ft2((c4 == null ? void 0 : c4.data) ?? c4);
    return s4.name ? s4 : null;
  } catch {
    return null;
  }
}
async function Ct(t3) {
  await P3();
  const e5 = "ids:" + t3.join(",");
  return j2.has(e5) || j2.set(e5, Promise.all(t3.map(At)).then((a3) => a3.filter((i5) => !!i5))), j2.get(e5);
}
async function tt3(t3, e5 = [], a3 = 12) {
  await P3();
  const i5 = `src:${t3}:${e5.join(",")}:${a3}`;
  return j2.has(i5) || j2.set(i5, (async () => {
    var c4, s4, o7, l5;
    const r6 = (c4 = k4()) == null ? void 0 : c4.product, n5 = r6 != null && r6.fetch ? r6.fetch.bind(r6) : (o7 = (s4 = r6 == null ? void 0 : r6.api) == null ? void 0 : s4.fetch) == null ? void 0 : o7.bind(r6.api);
    if (!n5) return [];
    try {
      const u7 = { source: t3, per_page: a3 };
      e5.length && (u7.source_value = e5);
      const d5 = await n5(u7);
      return (Array.isArray(d5 == null ? void 0 : d5.data) ? d5.data : Array.isArray(d5) ? d5 : ((l5 = d5 == null ? void 0 : d5.data) == null ? void 0 : l5.products) ?? []).map(ft2).filter((y7) => y7.name).slice(0, a3);
    } catch {
      return [];
    }
  })()), j2.get(i5);
}
async function et3(t3, e5 = "best_selling", a3 = 12) {
  const i5 = $t2(t3);
  if (i5.length) return { items: (await Ct(i5)).slice(0, a3), auto: false };
  let r6 = await tt3(e5, [], a3);
  return !r6.length && e5 !== "latest" && (r6 = await tt3("latest", [], a3)), { items: r6, auto: true };
}
async function St(t3, e5 = 1, a3) {
  var i5, r6, n5;
  await P3();
  try {
    return await ((n5 = (r6 = (i5 = k4()) == null ? void 0 : i5.cart) == null ? void 0 : r6.addItem) == null ? void 0 : n5.call(r6, a3 ? { id: t3, quantity: e5, notes: a3 } : { id: t3, quantity: e5 })), true;
  } catch {
    return false;
  }
}
function Dt(t3, e5 = true) {
  var a3, i5, r6;
  try {
    (r6 = e5 ? (a3 = k4()) == null ? void 0 : a3.success : (i5 = k4()) == null ? void 0 : i5.error) == null || r6(t3);
  } catch {
  }
}
async function jt() {
  var t3, e5, a3, i5, r6, n5, c4, s4;
  await P3();
  try {
    const o7 = await ((c4 = ((e5 = (t3 = k4()) == null ? void 0 : t3.cart) == null ? void 0 : e5.details) ?? ((r6 = (i5 = (a3 = k4()) == null ? void 0 : a3.cart) == null ? void 0 : i5.api) == null ? void 0 : r6.details)) == null ? void 0 : c4.call((n5 = k4()) == null ? void 0 : n5.cart, null)), l5 = ((s4 = o7 == null ? void 0 : o7.data) == null ? void 0 : s4.cart) ?? (o7 == null ? void 0 : o7.data) ?? o7;
    if (!l5) return null;
    const u7 = Array.isArray(l5.items) ? l5.items : [];
    return { total: $3(l5.sub_total ?? l5.total), count: u7.reduce((d5, p6) => d5 + $3(p6.quantity || 1), 0), ids: u7.map((d5) => Number(d5.product_id ?? d5.id)) };
  } catch {
    return null;
  }
}
function D4() {
  try {
    return { ...rt3(), ...JSON.parse(localStorage.getItem(R4) || "{}") };
  } catch {
    return rt3();
  }
}
function zt(t3) {
  try {
    localStorage.setItem(R4, JSON.stringify(t3));
  } catch {
  }
}
function M4(t3) {
  const e5 = D4();
  return t3(e5), zt(e5), e5;
}
function Et() {
  let t3 = false;
  try {
    t3 = !sessionStorage.getItem(R4), sessionStorage.setItem(R4, "1");
  } catch {
  }
  return t3 ? M4((e5) => {
    e5.visits += 1, e5.last = Date.now();
  }) : D4();
}
function It() {
  const t3 = [...D4().prices].sort((e5, a3) => e5 - a3);
  return t3.length >= 3 ? t3[Math.floor(t3.length / 2)] : 0;
}
function Tt(t3, e5 = D4()) {
  let a3 = (e5.seen[t3.id] || 0) * 2 + (e5.carted.includes(t3.id) ? 4 : 0) + (t3.category && e5.tags[t3.category] || 0);
  const i5 = It();
  return i5 && (a3 += Math.max(0, 2 - Math.abs(t3.price - i5) / i5 * 2)), a3;
}
function Gt() {
  it3 || (it3 = true, Ft("cart::item.added", (t3) => {
    var a3;
    const e5 = Number(((a3 = t3 == null ? void 0 : t3.data) == null ? void 0 : a3.product_id) ?? 0);
    e5 && M4((i5) => {
      i5.carted.includes(e5) || (i5.carted = [...i5.carted.slice(-40), e5]);
    });
  }));
}
function Mt() {
  const t3 = new URLSearchParams(location.search);
  let e5 = (t3.get("utm_source") || t3.get("source") || t3.get("ref") || "").toLowerCase();
  e5 || (t3.get("ScCid") || t3.get("sccid") ? e5 = "snapchat" : t3.get("ttclid") ? e5 = "tiktok" : t3.get("gclid") ? e5 = "google" : t3.get("fbclid") ? e5 = "facebook" : t3.get("twclid") && (e5 = "x"));
  const a3 = navigator.userAgent;
  if (e5 || (/Snapchat/i.test(a3) ? e5 = "snapchat" : /musical_ly|TikTok|BytedanceWebview/i.test(a3) ? e5 = "tiktok" : /Instagram/i.test(a3) ? e5 = "instagram" : /FBAN|FBAV/i.test(a3) ? e5 = "facebook" : /Twitter/i.test(a3) && (e5 = "x")), !e5 && document.referrer)
    try {
      const r6 = new URL(document.referrer).hostname;
      r6 !== location.hostname && (e5 = r6);
    } catch {
    }
  const i5 = Pt.find(([r6]) => r6.test(e5));
  return { src: e5 ? i5 ? i5[1] : "other" : "direct", raw: e5, campaign: (t3.get("utm_campaign") || "").toLowerCase() };
}
function Ot(t3 = 7) {
  const e5 = Mt(), a3 = D4(), i5 = Date.now() - (a3.last || 0) > t3 * 864e5;
  e5.src !== "direct" && M4((n5) => {
    n5.srcLast = e5.src, (!n5.srcFirst || i5) && (n5.srcFirst = e5.src);
  });
  const r6 = t3 > 0 && !i5 ? a3.srcLast : "";
  return { ...e5, src: e5.src !== "direct" ? e5.src : r6 || "direct", first: a3.srcFirst || e5.src };
}
function Kt(t3) {
  const e5 = Jt[t3];
  if (!e5 || nt2.has(e5)) return e5;
  nt2.add(e5);
  const a3 = document.createElement("link");
  return a3.rel = "stylesheet", a3.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(e5)}:wght@400;500;700;800&display=swap`, document.head.appendChild(a3), e5;
}
function Qt(t3) {
  try {
    ot2 ?? (ot2 = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric" }));
    const e5 = Object.fromEntries(ot2.formatToParts(t3).map((a3) => [a3.type, a3.value]));
    return { y: parseInt(e5.year), m: parseInt(e5.month), d: parseInt(e5.day) };
  } catch {
    return { y: 0, m: 0, d: 0 };
  }
}
function Zt(t3, e5, a3, i5) {
  const r6 = [];
  for (let n5 = 0; n5 <= i5; n5++) {
    const c4 = A3(a3, n5), s4 = Qt(c4);
    s4.m === t3 && s4.d === e5 && (r6.push(c4), n5 += 300);
  }
  return r6;
}
function te(t3) {
  const e5 = _3(t3, 11, 30);
  for (; e5.getDay() !== 5; ) e5.setDate(e5.getDate() - 1);
  return e5;
}
function ee(t3, e5, a3 = 27, i5 = "before") {
  const r6 = _3(t3, e5, Math.min(a3, new Date(t3, e5, 0).getDate()));
  if (i5 !== "none") for (; r6.getDay() === 5 || r6.getDay() === 6; ) r6.setDate(r6.getDate() + (i5 === "before" ? -1 : 1));
  return r6;
}
function ae(t3, e5 = {}) {
  const a3 = A3(t3, -40), i5 = 440, r6 = [], n5 = (o7, l5, u7, d5) => Zt(l5, u7, a3, i5).forEach((p6) => r6.push({ id: o7, start: p6, end: A3(p6, d5) }));
  n5("ramadan", 9, 1, 29), n5("eid_fitr", 10, 1, 3), n5("hajj", 12, 1, 7), n5("arafah", 12, 9, 0), n5("eid_adha", 12, 10, 3), n5("hijri_new_year", 1, 1, 0);
  for (const o7 of [t3.getFullYear() - 1, t3.getFullYear(), t3.getFullYear() + 1]) {
    r6.push({ id: "founding", start: _3(o7, 2, 22), end: _3(o7, 2, 22) }), r6.push({ id: "national", start: _3(o7, 9, 23), end: _3(o7, 9, 23) }), r6.push({ id: "mothers", start: _3(o7, 3, 21), end: _3(o7, 3, 21) });
    const l5 = te(o7);
    r6.push({ id: "white_friday", start: A3(l5, -(e5.whiteFridayDays ?? 7)), end: A3(l5, 3) }), r6.push({ id: "summer", start: _3(o7, 6, 15), end: _3(o7, 8, 31) }), r6.push({ id: "winter", start: _3(o7, 12, 1), end: _3(o7 + 1, 2, 28) });
    for (let u7 = 1; u7 <= 12; u7++) {
      const d5 = ee(o7, u7, e5.payDay ?? 27, e5.payShift ?? "before");
      r6.push({ id: "payday", start: d5, end: A3(d5, 3) });
      const p6 = _3(o7, u7, 10);
      r6.push({ id: "citizen", start: p6, end: A3(p6, 1) });
    }
  }
  if (e5.school) {
    const o7 = /* @__PURE__ */ new Date(e5.school + "T00:00:00");
    isNaN(+o7) || r6.push({ id: "back_to_school", start: A3(o7, -14), end: o7 });
  }
  for (const o7 of r6.filter((l5) => l5.id === "ramadan")) {
    const l5 = r6.find((u7) => u7.id === "eid_fitr" && +u7.start > +o7.start && +u7.start - +o7.start < 32 * E4);
    l5 && (o7.end = A3(l5.start, -1));
  }
  const c4 = +a3, s4 = +a3 + i5 * E4;
  return r6.filter((o7) => +o7.end >= c4 && +o7.start <= s4).sort((o7, l5) => +o7.start - +l5.start);
}
function re(t3, e5, a3 = {}) {
  const i5 = ae(t3, a3).filter((s4) => true), r6 = +t3, n5 = i5.filter((s4) => r6 >= +s4.start && r6 <= st2(s4.end)).sort((s4, o7) => N4[o7.id].pri - N4[s4.id].pri), c4 = i5.filter((s4) => +s4.start > r6);
  return {
    active: n5,
    next: c4,
    phase: (s4) => r6 < +s4.start ? "soon" : st2(s4.end) - r6 < 2 * E4 && +s4.end > +s4.start ? "last" : "on",
    dayOf: (s4) => Math.floor((r6 - +s4.start) / E4) + 1
  };
}
var k4, P3, lt2, dt2, v3, ut2, w2, m3, b3, h4, Z3, $3, _t2, $t2, j2, W2, Ft, at3, Nt, R4, rt3, L3, Rt, it3, Pt, pt2, Bt, Lt, Wt, qt, Yt, Ht, Ut, Jt, nt2, Xt, Vt, q2, z5, N4, E4, _3, A3, ot2, st2, ie, O2, ne, T4, oe, se, Y2, S6;
var init_baseera_hero = __esm({
  "dist/baseera-hero.js"() {
    "use strict";
    init_lit();
    init_decorators();
    k4 = () => window.salla ?? window.Salla;
    P3 = async () => {
      var t3, e5;
      try {
        await ((e5 = (t3 = k4()) == null ? void 0 : t3.onReady) == null ? void 0 : e5.call(t3));
      } catch {
      }
    };
    lt2 = () => {
      var t3, e5, a3, i5, r6;
      try {
        const n5 = ((e5 = (t3 = k4()) == null ? void 0 : t3.lang) == null ? void 0 : e5.locale) ?? ((r6 = (i5 = (a3 = k4()) == null ? void 0 : a3.config) == null ? void 0 : i5.get) == null ? void 0 : r6.call(i5, "user.language_code"));
        if (typeof n5 == "string" && n5) return n5.slice(0, 2);
      } catch {
      }
      return (document.documentElement.lang || "ar").slice(0, 2);
    };
    dt2 = () => lt2() === "en";
    v3 = (t3, e5) => dt2() ? e5 : t3;
    ut2 = (t3) => {
      var e5, a3, i5;
      try {
        return (i5 = (a3 = (e5 = k4()) == null ? void 0 : e5.config) == null ? void 0 : a3.get) == null ? void 0 : i5.call(a3, t3);
      } catch {
        return;
      }
    };
    w2 = (t3, e5 = "") => {
      if (t3 == null) return e5;
      if (typeof t3 == "string") {
        const a3 = t3.trim();
        if (a3.startsWith("{") && a3.endsWith("}"))
          try {
            return w2(JSON.parse(a3), e5);
          } catch {
          }
        return a3 || e5;
      }
      if (typeof t3 == "number" || typeof t3 == "boolean") return String(t3);
      if (typeof t3 == "object") {
        const a3 = t3, i5 = a3[lt2()] ?? a3.ar ?? a3.en ?? Object.values(a3).find((r6) => typeof r6 == "string" && r6);
        return typeof i5 == "string" && i5.trim() ? i5 : e5;
      }
      return e5;
    };
    m3 = (t3, e5 = "") => {
      const a3 = Array.isArray(t3) ? t3[0] : t3, i5 = typeof a3 == "object" && a3 ? a3.value : a3;
      return i5 == null || i5 === "" ? e5 : String(i5);
    };
    b3 = (t3, e5 = 0) => {
      const a3 = Number(t3);
      return t3 === "" || t3 == null || !Number.isFinite(a3) ? e5 : a3;
    };
    h4 = (t3, e5 = false) => t3 == null || t3 === "" ? e5 : t3 === true || t3 === "true" || t3 === 1 || t3 === "1";
    Z3 = (t3) => Array.isArray(t3) ? t3 : [];
    $3 = (t3) => {
      const e5 = typeof t3 == "object" && t3 ? t3.amount : t3, a3 = Number(e5);
      return Number.isFinite(a3) ? a3 : 0;
    };
    _t2 = (t3) => {
      if (!t3) return null;
      const e5 = typeof t3 == "number" ? t3 < 1e12 ? t3 * 1e3 : t3 : Date.parse(String(t3).replace(" ", "T"));
      return Number.isFinite(e5) && e5 > Date.now() ? e5 : null;
    };
    $t2 = (t3) => (Array.isArray(t3) ? t3 : []).map((e5) => Number(typeof e5 == "object" && e5 ? e5.value : e5)).filter((e5) => Number.isFinite(e5) && e5 > 0);
    j2 = /* @__PURE__ */ new Map();
    W2 = (t3) => {
      var e5, a3;
      try {
        const i5 = (a3 = (e5 = k4()) == null ? void 0 : e5.money) == null ? void 0 : a3.call(e5, t3);
        if (i5) return String(i5);
      } catch {
      }
      return `${Math.round(t3 * 100) / 100} ${v3("\u0631.\u0633", "SAR")}`;
    };
    Ft = (t3, e5) => {
      var a3, i5, r6;
      try {
        (r6 = (i5 = (a3 = k4()) == null ? void 0 : a3.event) == null ? void 0 : i5.on) == null || r6.call(i5, t3, e5);
      } catch {
      }
    };
    at3 = () => String(ut2("store.name") ?? "");
    Nt = () => String(ut2("user.first_name") ?? "").trim();
    R4 = "tw_smart_mem_v1";
    rt3 = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
    L3 = (t3, e5 = 1) => M4((a3) => {
      a3.seen[t3.id] = (a3.seen[t3.id] || 0) + e5, a3.prices = [...a3.prices.slice(-29), t3.price], t3.category && (a3.tags[t3.category] = (a3.tags[t3.category] || 0) + e5);
    });
    Rt = (t3, e5 = true) => {
      if (!e5) return t3;
      const a3 = D4();
      return t3.map((i5, r6) => ({ p: i5, i: r6, s: Tt(i5, a3) })).sort((i5, r6) => r6.s - i5.s || i5.i - r6.i).map((i5) => i5.p);
    };
    it3 = false;
    Pt = [
      [/snap/, "snapchat"],
      [/tiktok/, "tiktok"],
      [/insta/, "instagram"],
      [/(facebook|fb\.|^fb$|meta)/, "facebook"],
      [/(google|gclid|bing|yahoo|duckduckgo)/, "google"],
      [/(^x$|twitter|t\.co$|x\.com)/, "x"],
      [/(whatsapp|wa\.me)/, "whatsapp"],
      [/(youtube|youtu\.be)/, "youtube"],
      [/(mail|newsletter|klaviyo)/, "email"]
    ];
    pt2 = () => {
      const t3 = innerWidth, e5 = navigator.userAgent;
      return /iPad|Tablet/i.test(e5) || t3 >= 700 && t3 < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(e5) || t3 < 700 ? "mobile" : "desktop";
    };
    Bt = () => /iPhone|iPad|iPod/i.test(navigator.userAgent) ? "ios" : /Android/i.test(navigator.userAgent) ? "android" : "other";
    Lt = (t3 = /* @__PURE__ */ new Date()) => {
      const e5 = t3.getHours();
      return e5 >= 5 && e5 < 11 ? "morning" : e5 >= 11 && e5 < 15 ? "noon" : e5 >= 15 && e5 < 19 ? "evening" : e5 >= 19 ? "night" : "late";
    };
    Wt = (t3 = 4) => {
      const e5 = D4().visits;
      return e5 <= 1 ? "new" : e5 >= t3 ? "loyal" : "returning";
    };
    qt = () => {
      try {
        return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
      } catch {
        return true;
      }
    };
    Yt = () => {
      const t3 = new URLSearchParams(location.search).get("tw_date"), e5 = t3 ? /* @__PURE__ */ new Date(t3 + "T12:00:00") : null;
      return e5 && !isNaN(+e5) ? e5 : /* @__PURE__ */ new Date();
    };
    Ht = Object.defineProperty;
    Ut = (t3, e5, a3, i5) => {
      for (var r6 = void 0, n5 = t3.length - 1, c4; n5 >= 0; n5--)
        (c4 = t3[n5]) && (r6 = c4(e5, a3, r6) || r6);
      return r6 && Ht(e5, a3, r6), r6;
    };
    Jt = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" };
    nt2 = /* @__PURE__ */ new Set();
    Xt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" };
    Vt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"];
    q2 = class q3 extends i4 {
      get c() {
        return this.config ?? {};
      }
      connectedCallback() {
        super.connectedCallback(), Gt(), Et();
      }
      firstUpdated() {
        if (!("IntersectionObserver" in window)) {
          this.setAttribute("in", "");
          return;
        }
        this.io = new IntersectionObserver((e5) => {
          var a3;
          e5.some((i5) => i5.isIntersecting) && (this.setAttribute("in", ""), (a3 = this.io) == null || a3.disconnect());
        }, { threshold: 0.12 }), this.io.observe(this);
      }
      disconnectedCallback() {
        var e5;
        super.disconnectedCallback(), (e5 = this.io) == null || e5.disconnect();
      }
      /** Hidden by the merchant's schedule or device rule? */
      hiddenNow() {
        const e5 = this.c, a3 = Date.now(), i5 = Date.parse(String(e5.s_from || "")), r6 = Date.parse(String(e5.s_to || ""));
        if (Number.isFinite(i5) && a3 < i5 || Number.isFinite(r6) && a3 > r6) return true;
        const n5 = pt2();
        return !!(h4(e5.s_hide_mobile) && n5 === "mobile" || h4(e5.s_hide_desktop) && n5 !== "mobile");
      }
      vars(e5 = "") {
        const a3 = this.c, i5 = [], r6 = (c4, s4) => {
          s4 !== "" && s4 != null && i5.push(`${c4}:${s4}`);
        };
        r6("--a", a3.s_accent || ""), r6("--a2", a3.s_accent2 || ""), r6("--bgc", a3.s_bg || ""), r6("--fgc", a3.s_text || ""), r6("--cardc", a3.s_card || ""), r6("--r", `${b3(a3.s_radius, 22)}px`), r6("--gap", `${b3(a3.s_gap, 18)}px`), r6("--ts", `${b3(a3.s_title_size, 38)}px`), r6("--fs", `${b3(a3.s_text_size, 16)}px`), r6("--pt", `${b3(a3.s_pad_top, 56)}px`), r6("--pb", `${b3(a3.s_pad_bottom, 56)}px`), r6("--maxw", Xt[m3(a3.s_width, "normal")] ?? "1240px"), r6("--sh", Vt[Math.max(0, Math.min(5, b3(a3.s_shadow, 2)))]), r6("--ms", `${b3(a3.s_anim_ms, 700)}ms`), r6("--ov", String(b3(a3.s_overlay, 45) / 100)), a3.s_bg_image && r6("--bgimg", `url("${String(a3.s_bg_image)}")`);
        const n5 = Kt(m3(a3.s_font, "inherit"));
        return n5 && r6("font-family", `'${n5}', inherit`), i5.join(";") + (e5 ? ";" + e5 : "");
      }
      cls() {
        const e5 = this.c;
        return [
          "sec",
          `th-${m3(e5.s_theme, "auto")}`,
          `al-${m3(e5.s_align, "start")}`,
          `an-${m3(e5.s_anim, "rise")}`,
          `pt-${m3(e5.s_pattern, "none")}`,
          `bs-${m3(e5.s_btn_style, "pill")}`,
          h4(e5.s_border) ? "bordered" : "",
          h4(e5.s_stagger, true) ? "stagger" : "",
          e5.s_bg_image ? "has-img" : ""
        ].join(" ");
      }
      /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
      shell(e5, a3 = {}, i5 = "", r6 = "", n5 = true) {
        if (this.hiddenNow()) return A;
        const c4 = this.c, s4 = w2(c4.eyebrow, a3.eyebrow ?? ""), o7 = w2(c4.title, a3.title ?? ""), l5 = w2(c4.subtitle, a3.sub ?? ""), u7 = n5 && h4(c4.s_show_head, true) && (s4 || o7 || l5);
        return b2`<section class="${this.cls()} ${i5}" style=${this.vars(r6)} id=${String(c4.s_anchor || "") || A}>
      <div class="wrap">${u7 ? b2`<header class="head">${s4 ? b2`<span class="eyebrow">${s4}</span>` : ""}${o7 ? b2`<h2 class="title">${o7}</h2>` : ""}${l5 ? b2`<p class="sub">${l5}</p>` : ""}</header>` : ""}
      ${e5}</div></section>`;
      }
      /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
      hints(e5) {
        const a3 = e5.filter(Boolean);
        return !a3.length || !qt() || !h4(this.c.s_hints, true) ? "" : b2`<aside class="hints" role="note"><b>💡 ${v3("\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0625\u0639\u062F\u0627\u062F (\u064A\u0638\u0647\u0631 \u0644\u0643 \u0641\u0642\u0637)", "Setup assistant (only you see this)")}</b><ul>${a3.map((i5) => b2`<li>${i5}</li>`)}</ul></aside>`;
      }
      card(e5, a3 = {}) {
        var i5;
        return b2`<article class="pc ${e5.available ? "" : "oos"}">
      <a class="ph" href=${e5.url} @click=${() => L3(e5)}><img src=${e5.image} alt=${e5.name} loading="lazy" />${(i5 = a3.badges) != null && i5.length ? b2`<span class="badges">${a3.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${e5.url} @click=${() => L3(e5)}>${e5.name}</a>
        <div class="pr"><b>${W2(e5.price)}</b>${e5.regular > e5.price ? b2`<s>${W2(e5.regular)}</s>` : ""}</div>
        ${a3.rating !== false && e5.rating > 0 ? b2`<div class="rt">★ ${e5.rating.toFixed(1)}${e5.ratingCount ? b2` <small>(${e5.ratingCount})</small>` : ""}</div>` : ""}
        ${a3.extra ?? ""}
        ${a3.quick !== false ? b2`<button class="btn sm" ?disabled=${!e5.available} @click=${() => this.add(e5)}>${e5.available ? v3("\u0623\u0636\u0641 \u0644\u0644\u0633\u0644\u0629", "Add to cart") : v3("\u0646\u0641\u062F\u062A \u0627\u0644\u0643\u0645\u064A\u0629", "Sold out")}</button>` : ""}
      </div></article>`;
      }
      async add(e5, a3 = 1, i5) {
        L3(e5, 3), await St(e5.id, a3, i5) ? Dt(v3("\u062A\u0645\u062A \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0633\u0644\u0629", "Added to cart")) : location.href = e5.url;
      }
    };
    q2.base = i`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
    z5 = q2;
    Ut([
      n4({ type: Object })
    ], z5.prototype, "config");
    N4 = {
      ramadan: { ar: "\u0631\u0645\u0636\u0627\u0646", en: "Ramadan", emoji: "\u{1F319}", pal: ["#0f2a3f", "#d9b25f", "#f7efd9"], pri: 9 },
      eid_fitr: { ar: "\u0639\u064A\u062F \u0627\u0644\u0641\u0637\u0631", en: "Eid al-Fitr", emoji: "\u{1F389}", pal: ["#3b1f5e", "#f2c14e", "#fff6e0"], pri: 10 },
      hajj: { ar: "\u0639\u0634\u0631 \u0630\u064A \u0627\u0644\u062D\u062C\u0629", en: "First ten of Dhul-Hijjah", emoji: "\u{1F54B}", pal: ["#1d2b24", "#c9a45c", "#f4efe2"], pri: 6 },
      arafah: { ar: "\u064A\u0648\u0645 \u0639\u0631\u0641\u0629", en: "Day of Arafah", emoji: "\u{1F932}", pal: ["#1d2b24", "#e7c873", "#f6f1e2"], pri: 8 },
      eid_adha: { ar: "\u0639\u064A\u062F \u0627\u0644\u0623\u0636\u062D\u0649", en: "Eid al-Adha", emoji: "\u{1F411}", pal: ["#14361f", "#e2b857", "#fbf5e4"], pri: 10 },
      hijri_new_year: { ar: "\u0631\u0623\u0633 \u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u0647\u062C\u0631\u064A\u0629", en: "Hijri New Year", emoji: "\u2728", pal: ["#1c1c2e", "#b9a26a", "#f3eee0"], pri: 4 },
      founding: { ar: "\u064A\u0648\u0645 \u0627\u0644\u062A\u0623\u0633\u064A\u0633", en: "Founding Day", emoji: "\u{1F3F0}", pal: ["#4a2c17", "#c8a165", "#f7ecd9"], pri: 8 },
      national: { ar: "\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0648\u0637\u0646\u064A", en: "Saudi National Day", emoji: "\u{1F1F8}\u{1F1E6}", pal: ["#0b5d3b", "#ffffff", "#e8f5ee"], pri: 9 },
      white_friday: { ar: "\u0627\u0644\u062C\u0645\u0639\u0629 \u0627\u0644\u0628\u064A\u0636\u0627\u0621", en: "White Friday", emoji: "\u{1F3F7}\uFE0F", pal: ["#0d0d0f", "#ffffff", "#f2f2f2"], pri: 9 },
      payday: { ar: "\u0645\u0648\u0633\u0645 \u0627\u0644\u0631\u0648\u0627\u062A\u0628", en: "Payday", emoji: "\u{1F4B8}", pal: ["#103b2c", "#3ddc97", "#ecfff6"], pri: 5 },
      citizen: { ar: "\u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u0648\u0627\u0637\u0646", en: "Citizen Account day", emoji: "\u{1F3E6}", pal: ["#0e3a4a", "#58c4dd", "#eaf8fc"], pri: 3 },
      mothers: { ar: "\u064A\u0648\u0645 \u0627\u0644\u0623\u0645", en: "Mother's Day", emoji: "\u{1F490}", pal: ["#5a1f3a", "#f2a7c3", "#fff0f6"], pri: 6 },
      back_to_school: { ar: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0645\u062F\u0627\u0631\u0633", en: "Back to school", emoji: "\u{1F392}", pal: ["#1e2f6b", "#ffcc33", "#eef2ff"], pri: 6 },
      summer: { ar: "\u0627\u0644\u0635\u064A\u0641", en: "Summer", emoji: "\u2600\uFE0F", pal: ["#0f4c5c", "#ffb703", "#fff8e6"], pri: 1 },
      winter: { ar: "\u0627\u0644\u0634\u062A\u0627\u0621", en: "Winter", emoji: "\u2744\uFE0F", pal: ["#1b263b", "#9ad1ff", "#eef6ff"], pri: 1 }
    };
    E4 = 864e5;
    _3 = (t3, e5, a3) => new Date(t3, e5 - 1, a3, 0, 0, 0);
    A3 = (t3, e5) => new Date(t3.getFullYear(), t3.getMonth(), t3.getDate() + e5);
    ot2 = null;
    st2 = (t3) => +t3 + E4 - 1;
    ie = Object.defineProperty;
    O2 = (t3, e5, a3, i5) => {
      for (var r6 = void 0, n5 = t3.length - 1, c4; n5 >= 0; n5--)
        (c4 = t3[n5]) && (r6 = c4(e5, a3, r6) || r6);
      return r6 && ie(e5, a3, r6), r6;
    };
    ne = {
      snapchat: ["\u{1F47B} \u0623\u0647\u0644\u0627\u064B \u0628\u0645\u062A\u0627\u0628\u0639\u064A \u0633\u0646\u0627\u0628", "\u0627\u0644\u0644\u064A \u0634\u0641\u062A\u0647 \u0641\u064A \u0633\u0646\u0627\u0628\u2026 \u0635\u0627\u0631 \u0628\u064A\u0646 \u064A\u062F\u064A\u0643", "\u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A \u0645\u062A\u0627\u0628\u0639\u064A\u0646\u0627 \u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0637\u0644\u0628 \u0628\u062E\u0637\u0648\u0629 \u0648\u062D\u062F\u0629", "\u{1F47B} Hello Snapchat friends", "What you saw on Snap is one tap away", "Our followers\u2019 picks, ready to order"],
      tiktok: ["\u{1F3B5} \u062C\u0627\u064A \u0645\u0646 \u062A\u064A\u0643 \u062A\u0648\u0643\u061F", "\u0627\u0644\u062A\u0631\u0646\u062F \u0627\u0644\u0644\u064A \u0634\u0641\u062A\u0647\u2026 \u0645\u0648\u062C\u0648\u062F \u0647\u0646\u0627", "\u0634\u0648\u0641 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0644\u064A \u064A\u062A\u0643\u0644\u0645\u0648\u0646 \u0639\u0646\u0647\u0627 \u0648\u0627\u0637\u0644\u0628\u0647\u0627 \u0642\u0628\u0644 \u062A\u062E\u0644\u0635", "\u{1F3B5} Came from TikTok?", "The trend you saw is right here", "See the pieces everyone talks about"],
      instagram: ["\u{1F4F8} \u0645\u0646 \u0625\u0646\u0633\u062A\u0642\u0631\u0627\u0645 \u0644\u0643", "\u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629 \u0627\u0644\u0644\u064A \u0639\u062C\u0628\u062A\u0643 \u0628\u0627\u0646\u062A\u0638\u0627\u0631\u0643", "\u0646\u0641\u0633 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0644\u064A \u0634\u0641\u062A\u0647\u0627 \u0641\u064A \u0627\u0644\u0635\u0648\u0631\u060C \u0628\u062C\u0648\u062F\u0629 \u062A\u0634\u0648\u0641\u0647\u0627 \u0628\u0639\u064A\u0646\u0643", "\u{1F4F8} From Instagram to you", "The look you loved is waiting", "The same pieces from our posts"],
      google: ["\u{1F50D} \u0648\u0635\u0644\u062A \u0644\u0644\u0645\u0643\u0627\u0646 \u0627\u0644\u0635\u062D", "\u0627\u0644\u0644\u064A \u062A\u0628\u062D\u062B \u0639\u0646\u0647\u2026 \u0644\u0642\u064A\u062A\u0647", "\u062A\u0635\u0641\u0651\u062D \u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A\u0646\u0627 \u0648\u0642\u0627\u0631\u0646 \u0628\u0631\u0627\u062D\u062A\u0643", "\u{1F50D} You found the right place", "What you searched for, found", "Browse and compare at your pace"],
      x: ["\u0623\u0647\u0644\u0627\u064B \u0628\u0645\u062A\u0627\u0628\u0639\u064A\u0646\u0627 \u0641\u064A \u0625\u0643\u0633", "\u0645\u0646 \u0627\u0644\u062A\u063A\u0631\u064A\u062F\u0629 \u0625\u0644\u0649 \u0628\u0627\u0628\u0643", "\u0627\u0637\u0644\u0628 \u0627\u0644\u0644\u064A \u0634\u0641\u062A\u0647 \u0639\u0646\u062F\u0646\u0627 \u0628\u062E\u0637\u0648\u0627\u062A \u0628\u0633\u064A\u0637\u0629", "Hello from X", "From the post to your door", "Order what you saw in a few steps"],
      whatsapp: ["\u{1F4AC} \u0648\u0635\u0644\u0643 \u0627\u0644\u0631\u0627\u0628\u0637 \u0645\u0646 \u0648\u0627\u062A\u0633\u0627\u0628\u061F", "\u062D\u064A\u0627\u0643\u060C \u0647\u0630\u064A \u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A\u0646\u0627 \u0644\u0643", "\u062A\u0635\u0641\u0651\u062D \u0628\u0647\u062F\u0648\u0621\u060C \u0648\u0644\u0648 \u0627\u062D\u062A\u062C\u062A \u0634\u064A \u0643\u0644\u0651\u0645\u0646\u0627", "\u{1F4AC} Got our link on WhatsApp?", "Welcome, here are our picks", "Browse calmly and message us anytime"],
      facebook: ["\u0623\u0647\u0644\u0627\u064B \u0628\u0645\u062A\u0627\u0628\u0639\u064A \u0641\u064A\u0633\u0628\u0648\u0643", "\u0627\u0644\u0644\u064A \u0634\u0641\u062A\u0647 \u0641\u064A \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0645\u0648\u062C\u0648\u062F \u0647\u0646\u0627", "\u0627\u0637\u0644\u0628\u0647 \u0627\u0644\u062D\u064A\u0646 \u0628\u062E\u0637\u0648\u0627\u062A \u0628\u0633\u064A\u0637\u0629", "Hello Facebook friends", "What you saw in the ad is here", "Order it now in a few steps"],
      youtube: ["\u25B6\uFE0F \u062C\u0627\u064A \u0645\u0646 \u064A\u0648\u062A\u064A\u0648\u0628\u061F", "\u0634\u0641\u062A\u0647 \u0641\u064A \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u2026 \u062C\u0631\u0628\u0647 \u0628\u0646\u0641\u0633\u0643", "\u0643\u0644 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u0644\u064A \u0638\u0647\u0631\u062A \u0628\u064A\u0646 \u064A\u062F\u064A\u0643", "\u25B6\uFE0F From YouTube?", "Saw it in the video? Try it yourself", "Everything from the video, here"],
      email: ["\u{1F4E9} \u0623\u0647\u0644\u0627\u064B \u0628\u0645\u0634\u062A\u0631\u0643\u064A\u0646\u0627", "\u062C\u062F\u064A\u062F\u0646\u0627 \u0648\u0635\u0644\u0643 \u0623\u0648\u0644", "\u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A \u062E\u0627\u0635\u0629 \u0644\u0645\u0634\u062A\u0631\u0643\u064A \u0627\u0644\u0646\u0634\u0631\u0629", "\u{1F4E9} Hello subscribers", "Our latest, first for you", "Picks for our newsletter readers"]
    };
    T4 = { morning: ["\u0635\u0628\u0627\u062D \u0627\u0644\u062E\u064A\u0631 \u2600\uFE0F", "Good morning \u2600\uFE0F"], noon: ["\u064A\u0648\u0645\u0643 \u0633\u0639\u064A\u062F \u{1F324}\uFE0F", "Good afternoon \u{1F324}\uFE0F"], evening: ["\u0645\u0633\u0627\u0621 \u0627\u0644\u062E\u064A\u0631 \u{1F307}", "Good evening \u{1F307}"], night: ["\u0645\u0633\u0627\u0621 \u0627\u0644\u0646\u0648\u0631 \u{1F319}", "Good evening \u{1F319}"], late: ["\u0633\u0647\u0631\u0627\u0646\u064A\u0646\u061F \u{1F30C}", "Up late? \u{1F30C}"] };
    oe = {
      ramadan: ["\u0631\u0645\u0636\u0627\u0646 \u0643\u0631\u064A\u0645", "\u062A\u062C\u0647\u064A\u0632\u0627\u062A \u0631\u0645\u0636\u0627\u0646 \u0643\u0644\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F", "Ramadan Kareem", "Everything for Ramadan in one place"],
      eid_fitr: ["\u0639\u064A\u062F\u0643\u0645 \u0645\u0628\u0627\u0631\u0643", "\u0643\u0645\u0651\u0644 \u0641\u0631\u062D\u0629 \u0627\u0644\u0639\u064A\u062F \u0628\u0625\u0637\u0644\u0627\u0644\u0629 \u062A\u0644\u064A\u0642", "Eid Mubarak", "Complete your Eid with the perfect look"],
      eid_adha: ["\u0639\u064A\u062F \u0623\u0636\u062D\u0649 \u0645\u0628\u0627\u0631\u0643", "\u0623\u062C\u0645\u0644 \u0645\u0627 \u064A\u0644\u064A\u0642 \u0628\u0623\u064A\u0627\u0645 \u0627\u0644\u0639\u064A\u062F", "Eid al-Adha Mubarak", "The finest for the Eid days"],
      national: ["\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0648\u0637\u0646\u064A \u{1F1F8}\u{1F1E6}", "\u0641\u062E\u0631\u0646\u0627 \u0623\u062E\u0636\u0631\u2026 \u0648\u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A\u0646\u0627 \u0643\u0630\u0644\u0643", "Saudi National Day \u{1F1F8}\u{1F1E6}", "Proud and green, like our picks"],
      founding: ["\u064A\u0648\u0645 \u0627\u0644\u062A\u0623\u0633\u064A\u0633", "\u0645\u0646 \u0625\u0631\u062B\u0646\u0627\u2026 \u0644\u0623\u064A\u0627\u0645\u0646\u0627", "Founding Day", "From our heritage to today"],
      white_friday: ["\u0627\u0644\u062C\u0645\u0639\u0629 \u0627\u0644\u0628\u064A\u0636\u0627\u0621", "\u0623\u0642\u0648\u0649 \u0627\u0644\u0639\u0631\u0648\u0636 \u0628\u062F\u0623\u062A", "White Friday", "The biggest deals are on"],
      payday: ["\u0646\u0632\u0644 \u0627\u0644\u0631\u0627\u062A\u0628\u061F \u{1F389}", "\u0648\u0642\u062A \u062A\u062F\u0644\u0651\u0644 \u0646\u0641\u0633\u0643", "Payday \u{1F389}", "Time to treat yourself"]
    };
    se = { snapchat: ["\u0633\u0646\u0627\u0628 \u0634\u0627\u062A", "Snapchat"], tiktok: ["\u062A\u064A\u0643 \u062A\u0648\u0643", "TikTok"], instagram: ["\u0625\u0646\u0633\u062A\u0642\u0631\u0627\u0645", "Instagram"], google: ["\u0642\u0648\u0642\u0644", "Google"], x: ["\u0625\u0643\u0633", "X"], whatsapp: ["\u0648\u0627\u062A\u0633\u0627\u0628", "WhatsApp"], facebook: ["\u0641\u064A\u0633\u0628\u0648\u0643", "Facebook"], youtube: ["\u064A\u0648\u062A\u064A\u0648\u0628", "YouTube"], email: ["\u0627\u0644\u0628\u0631\u064A\u062F", "Email"], direct: ["\u0632\u064A\u0627\u0631\u0629 \u0645\u0628\u0627\u0634\u0631\u0629", "Direct visit"], other: ["\u0631\u0627\u0628\u0637 \u062E\u0627\u0631\u062C\u064A", "External link"] };
    Y2 = class Y3 extends z5 {
      constructor() {
        super(...arguments), this.prods = [], this.typed = 0, this.hasCart = false, this.copied = false, this.timer = 0;
      }
      willUpdate(e5) {
        e5.has("config") && (h4(this.c.show_products, true) ? et3(this.c.products, m3(this.c.auto_source, "best_selling"), b3(this.c.limit, 3)).then((a3) => {
          this.prods = Rt(a3.items.filter((i5) => !h4(this.c.hide_oos, true) || i5.available), h4(this.c.personalize, true));
        }) : et3(this.c.products, m3(this.c.auto_source, "best_selling"), 1).then((a3) => {
          this.prods = a3.items;
        }), jt().then((a3) => {
          this.hasCart = !!a3 && a3.count > 0;
        }), this.typed = 0, clearInterval(this.timer), h4(this.c.typewriter, true) && !matchMedia("(prefers-reduced-motion: reduce)").matches ? this.timer = window.setInterval(() => {
          this.typed++, this.typed > 200 && clearInterval(this.timer);
        }, 45) : this.typed = 999);
      }
      disconnectedCallback() {
        super.disconnectedCallback(), clearInterval(this.timer);
      }
      /** Which merchant variant fits this visitor best (every rule it sets must match; more matched rules + priority wins). */
      pick(e5) {
        let a3 = null, i5 = -1;
        for (const r6 of Z3(this.c.variants)) {
          let n5 = 0, c4 = true;
          const s4 = (g3, C5) => {
            g3 && g3 !== "any" && (C5 ? n5 += 10 : c4 = false);
          }, o7 = m3(r6.src, "any"), l5 = w2(r6.src_custom).toLowerCase();
          s4(o7, o7 === e5.src), l5 && (e5.raw.includes(l5) || e5.campaign.includes(l5) ? n5 += 12 : c4 = false);
          const u7 = m3(r6.device, "any");
          s4(u7, u7 === e5.dev || u7 === e5.os);
          const d5 = m3(r6.time, "any");
          s4(d5, d5 === e5.dp);
          const p6 = m3(r6.season, "any");
          s4(p6, e5.season.includes(p6));
          const y7 = m3(r6.visitor, "any");
          s4(y7, y7 === e5.vis || y7 === "cart" && this.hasCart), c4 && n5 + b3(r6.priority, 0) > i5 && (i5 = n5 + b3(r6.priority, 0), a3 = r6);
        }
        return a3;
      }
      render() {
        var K4, X6, V6;
        const e5 = this.c, a3 = dt2(), i5 = Ot(b3(e5.sticky_days, 7)), r6 = pt2(), n5 = Lt(), c4 = Wt(), o7 = re(Yt(), null, {}).active.map((x7) => x7.id), l5 = this.pick({ src: i5.src, raw: i5.raw, campaign: i5.campaign, dev: r6, os: Bt(), dp: n5, season: o7, vis: c4 }) ?? {}, u7 = m3(e5.smart_mode, "full"), d5 = Nt(), p6 = [];
        let y7 = w2(l5.eyebrow) || w2(e5.eyebrow), g3 = w2(l5.title) || w2(e5.title), C5 = w2(l5.subtitle) || w2(e5.subtitle);
        if (!Object.keys(l5).length && u7 !== "off") {
          const x7 = o7.map((wt3) => oe[wt3]).find(Boolean), I6 = ne[i5.src], xt5 = d5 ? a3 ? `${T4[n5][1].replace(/ .+$/, "")} ${d5}` : `${T4[n5][0].split(" ")[0]} ${T4[n5][0].split(" ")[1]} \u064A\u0627 ${d5}` : T4[n5][a3 ? 1 : 0];
          u7 === "full" && x7 && h4(e5.auto_season, true) ? (y7 = `${N4[o7[0]].emoji} ${x7[a3 ? 2 : 0]}`, g3 = g3 && !h4(e5.override_title, true) ? g3 : x7[a3 ? 3 : 1]) : u7 === "full" && I6 ? (y7 = I6[a3 ? 3 : 0], (h4(e5.override_title, true) || !g3) && (g3 = I6[a3 ? 4 : 1], C5 = I6[a3 ? 5 : 2])) : u7 === "full" && c4 !== "new" && !g3 && (g3 = a3 ? `Welcome back${d5 ? ", " + d5 : ""}` : `\u062D\u064A\u0627\u0643 \u0645\u0646 \u062C\u062F\u064A\u062F${d5 ? " \u064A\u0627 " + d5 : ""}`), y7 || (y7 = c4 === "new" ? a3 ? `Welcome to ${at3() || "our store"}` : `\u0623\u0647\u0644\u0627\u064B \u0628\u0643 \u0641\u064A ${at3() || "\u0645\u062A\u062C\u0631\u0646\u0627"}` : xt5);
        }
        g3 || (g3 = a3 ? "Picked for you, today" : "\u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A \u062A\u0644\u064A\u0642 \u0628\u0643\u2026 \u0627\u0644\u064A\u0648\u0645"), i5.src !== "direct" && p6.push((a3 ? "Visiting from " : "\u0642\u0627\u062F\u0645 \u0645\u0646 ") + (((K4 = se[i5.src]) == null ? void 0 : K4[a3 ? 1 : 0]) ?? i5.raw)), o7[0] && p6.push(N4[o7[0]].emoji + " " + N4[o7[0]][a3 ? "en" : "ar"]), p6.push(r6 === "mobile" ? v3("\u{1F4F1} \u062C\u0648\u0627\u0644", "\u{1F4F1} Mobile") : v3("\u{1F5A5}\uFE0F \u0643\u0645\u0628\u064A\u0648\u062A\u0631", "\u{1F5A5}\uFE0F Desktop")), c4 !== "new" && p6.push(v3("\u0632\u064A\u0627\u0631\u0629 \u0639\u0627\u0626\u062F\u0629", "Returning visit"));
        const H6 = String(r6 === "mobile" && (l5.image_m || e5.image_m) || l5.image || e5.image || ((X6 = this.prods[0]) == null ? void 0 : X6.image) || ""), gt5 = w2(l5.button) || w2(e5.button, v3("\u062A\u0633\u0648\u0651\u0642 \u0627\u0644\u0622\u0646", "Shop now")), ht5 = String(l5.link || e5.link || ((V6 = this.prods[0]) == null ? void 0 : V6.url) || "/"), U5 = w2(l5.button2) || w2(e5.button2), mt5 = String(l5.link2 || e5.link2 || ""), B6 = String(l5.coupon || e5.coupon || ""), bt5 = m3(e5.layout, "overlay"), yt3 = this.typed >= g3.length ? g3 : g3.slice(0, this.typed), J4 = String(l5.accent || "");
        return this.shell(b2`
      ${this.hints([
          !Z3(e5.variants).length && v3("\u0644\u0645 \u062A\u0636\u0641 \u0646\u0633\u062E\u0627\u064B \u0645\u062E\u0635\u0635\u0629 \u0628\u0639\u062F\u061B \u0627\u0644\u0639\u0646\u0635\u0631 \u064A\u0639\u0645\u0644 \u0627\u0644\u0622\u0646 \u0628\u0646\u0635\u0648\u0635 \u0630\u0643\u064A\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u0629 \u0644\u0643\u0644 \u0645\u0635\u062F\u0631 \u0648\u0645\u0648\u0633\u0645. \u0623\u0636\u0641 \xAB\u0646\u0633\u062E\u0629\xBB \u0644\u062A\u062A\u062D\u0643\u0645 \u0628\u0647\u0627.", "No variants yet: smart built-in copy is used for each source and season."),
          !e5.image && v3("\u0644\u0627 \u062A\u0648\u062C\u062F \u0635\u0648\u0631\u0629\u061B \u0646\u0633\u062A\u062E\u062F\u0645 \u0635\u0648\u0631\u0629 \u0623\u0648\u0644 \u0645\u0646\u062A\u062C \u0645\u0646 \u0645\u062A\u062C\u0631\u0643 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B.", "No image set: the first store product image is used."),
          v3("\u062C\u0631\u0651\u0628 \u0627\u0644\u0622\u0646: \u0623\u0636\u0641 ?utm_source=snapchat \u0623\u0648 ?tw_date=2027-02-10 \u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629.", "Try ?utm_source=snapchat or ?tw_date=2027-02-10 on the preview URL.")
        ])}
      <div class="hero" style=${`--h:${b3(e5.height, 78)}vh;--ov2:${b3(e5.overlay, 50) / 100};--ts2:${b3(e5.headline_size, 60)}px;${J4 ? `--a:${J4};` : ""}`}>
        ${H6 ? b2`<div class="media"><img src=${H6} alt="" fetchpriority="high" /></div>` : ""}
        <div class="txt">
          ${y7 ? b2`<span class="eb">${y7}</span>` : ""}
          <h1>${yt3}${this.typed < g3.length ? b2`<span class="cur"></span>` : ""}</h1>
          ${C5 ? b2`<p class="lead">${C5}</p>` : ""}
          ${B6 && h4(e5.show_coupon, true) ? b2`<button class="cp" @click=${() => {
          var x7;
          (x7 = navigator.clipboard) == null || x7.writeText(B6), this.copied = true, setTimeout(() => this.copied = false, 1800);
        }}>${v3("\u0643\u0648\u062F \u0627\u0644\u062E\u0635\u0645", "Code")} <code>${B6}</code><span>${this.copied ? v3("\u062A\u0645 \u0627\u0644\u0646\u0633\u062E \u2713", "Copied \u2713") : v3("\u0627\u0646\u0633\u062E", "Copy")}</span></button>` : ""}
          <div class="cta"><a class="btn" href=${ht5}>${gt5}</a>${U5 ? b2`<a class="btn ghost" href=${mt5 || "#"}>${U5}</a>` : ""}</div>
          ${h4(e5.show_products, true) && this.prods.length ? b2`<div class="mini">${this.prods.slice(0, b3(e5.limit, 3)).map((x7) => b2`<a href=${x7.url}><img src=${x7.image} alt="" /><div><span>${x7.name}</span><b>${W2(x7.price)}</b></div></a>`)}</div>` : ""}
          ${h4(e5.show_reason, false) ? b2`<div class="why">${p6.map((x7) => b2`<i>${x7}</i>`)}</div>` : ""}
        </div>
      </div>`, { eyebrow: "", title: "", sub: "" }, `lay-${bt5} ${h4(e5.kenburns, true) ? "kb" : ""} ${m3(e5.s_width, "normal") === "full" ? "full" : ""}`, `--dir:${document.documentElement.dir === "ltr" ? "90deg" : "270deg"}`, false);
      }
    };
    Y2.styles = [z5.base, i`
    .hero { position: relative; min-height: var(--h, 78vh); display: grid; align-items: center; border-radius: var(--r); overflow: hidden; background: var(--CARD); box-shadow: var(--sh); }
    .full .hero { border-radius: 0; }
    .media { position: absolute; inset: 0; } .media img { width: 100%; height: 100%; object-fit: cover; }
    .kb .media img { animation: kb 18s ease-in-out infinite alternate; } @keyframes kb { to { transform: scale(1.12) translate(-2%, -1%); } }
    .lay-overlay .media::after, .lay-center .media::after { content: ''; position: absolute; inset: 0; background: linear-gradient(var(--dir, 270deg), rgba(0,0,0,var(--ov2)) 0, rgba(0,0,0,calc(var(--ov2) * .25)) 70%); }
    .lay-center .media::after { background: rgba(0,0,0,var(--ov2)); }
    .txt { position: relative; z-index: 1; padding: clamp(24px, 5vw, 72px); max-width: 680px; display: grid; gap: 14px; }
    .lay-overlay .txt, .lay-center .txt { color: #fff; } .lay-center .txt { margin: 0 auto; text-align: center; justify-items: center; }
    .lay-split .hero { grid-template-columns: 1.05fr 1fr; } .lay-split .media { position: relative; inset: auto; height: 100%; min-height: 360px; }
    .lay-split .media img { border-radius: var(--r); } .lay-split .hero { padding: 14px; gap: 10px; }
    @media (max-width: 860px) { .lay-split .hero { grid-template-columns: 1fr; } .lay-split .media { order: -1; min-height: 260px; } .txt { padding: 22px; } }
    .eb { display: inline-flex; width: fit-content; gap: 8px; align-items: center; font-weight: 700; font-size: 13px; padding: 7px 14px; border-radius: 999px; background: color-mix(in srgb, var(--A) 85%, transparent); color: #fff; backdrop-filter: blur(6px); }
    h1 { margin: 0; font-size: clamp(30px, 5vw, var(--ts2, 60px)); line-height: 1.15; font-weight: 800; letter-spacing: -.01em; }
    h1 .cur { display: inline-block; width: 3px; height: .9em; background: currentColor; margin-inline-start: 4px; vertical-align: -.1em; animation: bl 1s steps(1) infinite; } @keyframes bl { 50% { opacity: 0; } }
    .lead { margin: 0; font-size: clamp(15px, 1.7vw, 19px); line-height: 1.8; opacity: .88; }
    .cta { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 6px; } .lay-center .cta { justify-content: center; }
    .lay-overlay .btn.ghost, .lay-center .btn.ghost { color: #fff; }
    .cp { display: inline-flex; gap: 10px; align-items: center; width: fit-content; padding: 8px 8px 8px 14px; border: 1.5px dashed currentColor; border-radius: 14px; font-size: 14px; cursor: pointer; background: transparent; color: inherit; font: inherit; }
    .cp code { font-weight: 800; letter-spacing: .12em; direction: ltr; } .cp span { background: var(--A); color: #fff; border-radius: 9px; padding: 5px 10px; font-size: 12px; }
    .why { display: flex; flex-wrap: wrap; gap: 6px; font-size: 12px; opacity: .85; } .why i { font-style: normal; padding: 4px 10px; border-radius: 999px; background: rgba(127,127,127,.18); }
    .mini { display: flex; gap: 10px; margin-top: 10px; flex-wrap: wrap; } .lay-center .mini { justify-content: center; }
    .mini a { display: flex; gap: 10px; align-items: center; padding: 6px 12px 6px 6px; border-radius: 16px; background: rgba(255,255,255,.92); color: #111; text-decoration: none; font-size: 13px; max-width: 240px; box-shadow: 0 10px 24px -14px #0008; transition: transform .25s; }
    .mini a:hover { transform: translateY(-3px); } .mini img { width: 44px; height: 44px; object-fit: cover; border-radius: 11px; } .mini b { display: block; color: var(--A); font-size: 12px; }
    .mini span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 160px; display: block; }
  `];
    S6 = Y2;
    O2([
      r5()
    ], S6.prototype, "prods");
    O2([
      r5()
    ], S6.prototype, "typed");
    O2([
      r5()
    ], S6.prototype, "hasCart");
    O2([
      r5()
    ], S6.prototype, "copied");
    typeof S6 < "u" && S6.registerSallaComponent("salla-baseera-hero");
  }
});

// dist/baseera-lifecycle.js
var baseera_lifecycle_exports = {};
__export(baseera_lifecycle_exports, {
  default: () => w3
});
function U3(t3) {
  var o7, c4, d5, h7, l5, $5, _4, m4, B6;
  const r6 = p3(t3 == null ? void 0 : t3.sale_price), e5 = p3((t3 == null ? void 0 : t3.regular_price) ?? (t3 == null ? void 0 : t3.price)), n5 = r6 && r6 < e5 ? r6 : p3(t3 == null ? void 0 : t3.price) || e5, a3 = Math.max(p3(t3 == null ? void 0 : t3.regular_price), p3(t3 == null ? void 0 : t3.price), n5), i5 = (Array.isArray(t3 == null ? void 0 : t3.images) ? t3.images : []).map((S10) => String((S10 == null ? void 0 : S10.url) ?? S10 ?? "")).filter(Boolean), s4 = (t3 == null ? void 0 : t3.sold_quantity) ?? (t3 == null ? void 0 : t3.sold);
  return {
    id: Number(t3 == null ? void 0 : t3.id),
    name: String((t3 == null ? void 0 : t3.name) ?? ""),
    url: String((t3 == null ? void 0 : t3.url) ?? "#"),
    image: String(((o7 = t3 == null ? void 0 : t3.image) == null ? void 0 : o7.url) ?? (t3 == null ? void 0 : t3.main_image) ?? (t3 == null ? void 0 : t3.thumbnail) ?? i5[0] ?? ""),
    images: i5,
    price: n5,
    regular: a3,
    discount: a3 > n5 ? Math.round((1 - n5 / a3) * 100) : 0,
    rating: p3(((c4 = t3 == null ? void 0 : t3.rating) == null ? void 0 : c4.stars) ?? ((d5 = t3 == null ? void 0 : t3.rating) == null ? void 0 : d5.rate) ?? (t3 == null ? void 0 : t3.rating)),
    ratingCount: p3((h7 = t3 == null ? void 0 : t3.rating) == null ? void 0 : h7.count),
    qty: (t3 == null ? void 0 : t3.quantity) == null || t3 != null && t3.unlimited_quantity ? null : p3(t3 == null ? void 0 : t3.quantity),
    available: (t3 == null ? void 0 : t3.is_available) !== false && (t3 == null ? void 0 : t3.status) !== "out" && !((t3 == null ? void 0 : t3.quantity) === 0 && !(t3 != null && t3.unlimited_quantity)),
    sold: s4 == null || s4 === "" || !Number.isFinite(Number(s4)) ? null : Number(s4),
    endsAt: Q2((t3 == null ? void 0 : t3.discount_ends) ?? (t3 == null ? void 0 : t3.sale_end) ?? (t3 == null ? void 0 : t3.discount_end)),
    category: String(((l5 = t3 == null ? void 0 : t3.category) == null ? void 0 : l5.name) ?? ((_4 = ($5 = t3 == null ? void 0 : t3.categories) == null ? void 0 : $5[0]) == null ? void 0 : _4.name) ?? ""),
    brand: String(((m4 = t3 == null ? void 0 : t3.brand) == null ? void 0 : m4.name) ?? ""),
    promo: String(((B6 = t3 == null ? void 0 : t3.promotion) == null ? void 0 : B6.title) ?? (t3 == null ? void 0 : t3.promotion_title) ?? "")
  };
}
async function tt4(t3) {
  var n5, a3, i5;
  const r6 = (n5 = u5()) == null ? void 0 : n5.product;
  if (!r6) return null;
  const e5 = r6.getDetails ? r6.getDetails.bind(r6) : (i5 = (a3 = r6.api) == null ? void 0 : a3.getDetails) == null ? void 0 : i5.bind(r6.api);
  if (!e5) return null;
  try {
    const s4 = await e5(t3, ["images", "sold_quantity", "category"]), o7 = U3((s4 == null ? void 0 : s4.data) ?? s4);
    return o7.name ? o7 : null;
  } catch {
    return null;
  }
}
async function F3(t3) {
  await I4();
  const r6 = "ids:" + t3.join(",");
  return k5.has(r6) || k5.set(r6, Promise.all(t3.map(tt4)).then((e5) => e5.filter((n5) => !!n5))), k5.get(r6);
}
async function M5(t3, r6 = [], e5 = 12) {
  await I4();
  const n5 = `src:${t3}:${r6.join(",")}:${e5}`;
  return k5.has(n5) || k5.set(n5, (async () => {
    var s4, o7, c4, d5;
    const a3 = (s4 = u5()) == null ? void 0 : s4.product, i5 = a3 != null && a3.fetch ? a3.fetch.bind(a3) : (c4 = (o7 = a3 == null ? void 0 : a3.api) == null ? void 0 : o7.fetch) == null ? void 0 : c4.bind(a3.api);
    if (!i5) return [];
    try {
      const h7 = { source: t3, per_page: e5 };
      r6.length && (h7.source_value = r6);
      const l5 = await i5(h7);
      return (Array.isArray(l5 == null ? void 0 : l5.data) ? l5.data : Array.isArray(l5) ? l5 : ((d5 = l5 == null ? void 0 : l5.data) == null ? void 0 : d5.products) ?? []).map(U3).filter((_4) => _4.name).slice(0, e5);
    } catch {
      return [];
    }
  })()), k5.get(n5);
}
async function rt4(t3, r6 = "best_selling", e5 = 12) {
  const n5 = Z4(t3);
  if (n5.length) return { items: (await F3(n5)).slice(0, e5), auto: false };
  let a3 = await M5(r6, [], e5);
  return !a3.length && r6 !== "latest" && (a3 = await M5("latest", [], e5)), { items: a3, auto: true };
}
async function et4(t3, r6 = 1, e5) {
  var n5, a3, i5;
  await I4();
  try {
    return await ((i5 = (a3 = (n5 = u5()) == null ? void 0 : n5.cart) == null ? void 0 : a3.addItem) == null ? void 0 : i5.call(a3, e5 ? { id: t3, quantity: r6, notes: e5 } : { id: t3, quantity: r6 })), true;
  } catch {
    return false;
  }
}
function at4(t3, r6 = true) {
  var e5, n5, a3;
  try {
    (a3 = r6 ? (e5 = u5()) == null ? void 0 : e5.success : (n5 = u5()) == null ? void 0 : n5.error) == null || a3(t3);
  } catch {
  }
}
async function nt3() {
  var t3, r6, e5, n5, a3, i5, s4, o7;
  await I4();
  try {
    const c4 = await ((s4 = ((r6 = (t3 = u5()) == null ? void 0 : t3.cart) == null ? void 0 : r6.details) ?? ((a3 = (n5 = (e5 = u5()) == null ? void 0 : e5.cart) == null ? void 0 : n5.api) == null ? void 0 : a3.details)) == null ? void 0 : s4.call((i5 = u5()) == null ? void 0 : i5.cart, null)), d5 = ((o7 = c4 == null ? void 0 : c4.data) == null ? void 0 : o7.cart) ?? (c4 == null ? void 0 : c4.data) ?? c4;
    if (!d5) return null;
    const h7 = Array.isArray(d5.items) ? d5.items : [];
    return { total: p3(d5.sub_total ?? d5.total), count: h7.reduce((l5, $5) => l5 + p3($5.quantity || 1), 0), ids: h7.map((l5) => Number(l5.product_id ?? l5.id)) };
  } catch {
    return null;
  }
}
function N5() {
  try {
    return { ...P4(), ...JSON.parse(localStorage.getItem(C3) || "{}") };
  } catch {
    return P4();
  }
}
function ct2(t3) {
  try {
    localStorage.setItem(C3, JSON.stringify(t3));
  } catch {
  }
}
function j3(t3) {
  const r6 = N5();
  return t3(r6), ct2(r6), r6;
}
function lt3() {
  let t3 = false;
  try {
    t3 = !sessionStorage.getItem(C3), sessionStorage.setItem(C3, "1");
  } catch {
  }
  return t3 ? j3((r6) => {
    r6.visits += 1, r6.last = Date.now();
  }) : N5();
}
function dt3() {
  Y4 || (Y4 = true, it4("cart::item.added", (t3) => {
    var e5;
    const r6 = Number(((e5 = t3 == null ? void 0 : t3.data) == null ? void 0 : e5.product_id) ?? 0);
    r6 && j3((n5) => {
      n5.carted.includes(r6) || (n5.carted = [...n5.carted.slice(-40), r6]);
    });
  }));
}
function mt2(t3) {
  const r6 = ht2[t3];
  if (!r6 || L4.has(r6)) return r6;
  L4.add(r6);
  const e5 = document.createElement("link");
  return e5.rel = "stylesheet", e5.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(r6)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e5), r6;
}
var u5, I4, W3, X3, f5, H4, y5, x4, b4, v4, p3, Q2, Z4, k5, E5, it4, st3, ot3, C3, P4, G3, Y4, gt2, J3, ut3, ft3, ht2, L4, bt2, pt3, q4, A4, xt2, D5, vt2, R5, w3;
var init_baseera_lifecycle = __esm({
  "dist/baseera-lifecycle.js"() {
    "use strict";
    init_lit();
    init_decorators();
    u5 = () => window.salla ?? window.Salla;
    I4 = async () => {
      var t3, r6;
      try {
        await ((r6 = (t3 = u5()) == null ? void 0 : t3.onReady) == null ? void 0 : r6.call(t3));
      } catch {
      }
    };
    W3 = () => {
      var t3, r6, e5, n5, a3;
      try {
        const i5 = ((r6 = (t3 = u5()) == null ? void 0 : t3.lang) == null ? void 0 : r6.locale) ?? ((a3 = (n5 = (e5 = u5()) == null ? void 0 : e5.config) == null ? void 0 : n5.get) == null ? void 0 : a3.call(n5, "user.language_code"));
        if (typeof i5 == "string" && i5) return i5.slice(0, 2);
      } catch {
      }
      return (document.documentElement.lang || "ar").slice(0, 2);
    };
    X3 = () => W3() === "en";
    f5 = (t3, r6) => X3() ? r6 : t3;
    H4 = (t3) => {
      var r6, e5, n5;
      try {
        return (n5 = (e5 = (r6 = u5()) == null ? void 0 : r6.config) == null ? void 0 : e5.get) == null ? void 0 : n5.call(e5, t3);
      } catch {
        return;
      }
    };
    y5 = (t3, r6 = "") => {
      if (t3 == null) return r6;
      if (typeof t3 == "string") {
        const e5 = t3.trim();
        if (e5.startsWith("{") && e5.endsWith("}"))
          try {
            return y5(JSON.parse(e5), r6);
          } catch {
          }
        return e5 || r6;
      }
      if (typeof t3 == "number" || typeof t3 == "boolean") return String(t3);
      if (typeof t3 == "object") {
        const e5 = t3, n5 = e5[W3()] ?? e5.ar ?? e5.en ?? Object.values(e5).find((a3) => typeof a3 == "string" && a3);
        return typeof n5 == "string" && n5.trim() ? n5 : r6;
      }
      return r6;
    };
    x4 = (t3, r6 = "") => {
      const e5 = Array.isArray(t3) ? t3[0] : t3, n5 = typeof e5 == "object" && e5 ? e5.value : e5;
      return n5 == null || n5 === "" ? r6 : String(n5);
    };
    b4 = (t3, r6 = 0) => {
      const e5 = Number(t3);
      return t3 === "" || t3 == null || !Number.isFinite(e5) ? r6 : e5;
    };
    v4 = (t3, r6 = false) => t3 == null || t3 === "" ? r6 : t3 === true || t3 === "true" || t3 === 1 || t3 === "1";
    p3 = (t3) => {
      const r6 = typeof t3 == "object" && t3 ? t3.amount : t3, e5 = Number(r6);
      return Number.isFinite(e5) ? e5 : 0;
    };
    Q2 = (t3) => {
      if (!t3) return null;
      const r6 = typeof t3 == "number" ? t3 < 1e12 ? t3 * 1e3 : t3 : Date.parse(String(t3).replace(" ", "T"));
      return Number.isFinite(r6) && r6 > Date.now() ? r6 : null;
    };
    Z4 = (t3) => (Array.isArray(t3) ? t3 : []).map((r6) => Number(typeof r6 == "object" && r6 ? r6.value : r6)).filter((r6) => Number.isFinite(r6) && r6 > 0);
    k5 = /* @__PURE__ */ new Map();
    E5 = (t3) => {
      var r6, e5;
      try {
        const n5 = (e5 = (r6 = u5()) == null ? void 0 : r6.money) == null ? void 0 : e5.call(r6, t3);
        if (n5) return String(n5);
      } catch {
      }
      return `${Math.round(t3 * 100) / 100} ${f5("\u0631.\u0633", "SAR")}`;
    };
    it4 = (t3, r6) => {
      var e5, n5, a3;
      try {
        (a3 = (n5 = (e5 = u5()) == null ? void 0 : e5.event) == null ? void 0 : n5.on) == null || a3.call(n5, t3, r6);
      } catch {
      }
    };
    st3 = () => String(H4("store.name") ?? "");
    ot3 = () => String(H4("user.first_name") ?? "").trim();
    C3 = "tw_smart_mem_v1";
    P4 = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
    G3 = (t3, r6 = 1) => j3((e5) => {
      e5.seen[t3.id] = (e5.seen[t3.id] || 0) + r6, e5.prices = [...e5.prices.slice(-29), t3.price], t3.category && (e5.tags[t3.category] = (e5.tags[t3.category] || 0) + r6);
    });
    Y4 = false;
    gt2 = () => {
      const t3 = innerWidth, r6 = navigator.userAgent;
      return /iPad|Tablet/i.test(r6) || t3 >= 700 && t3 < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(r6) || t3 < 700 ? "mobile" : "desktop";
    };
    J3 = () => {
      try {
        return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
      } catch {
        return true;
      }
    };
    ut3 = Object.defineProperty;
    ft3 = (t3, r6, e5, n5) => {
      for (var a3 = void 0, i5 = t3.length - 1, s4; i5 >= 0; i5--)
        (s4 = t3[i5]) && (a3 = s4(r6, e5, a3) || a3);
      return a3 && ut3(r6, e5, a3), a3;
    };
    ht2 = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" };
    L4 = /* @__PURE__ */ new Set();
    bt2 = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" };
    pt3 = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"];
    q4 = class q5 extends i4 {
      get c() {
        return this.config ?? {};
      }
      connectedCallback() {
        super.connectedCallback(), dt3(), lt3();
      }
      firstUpdated() {
        if (!("IntersectionObserver" in window)) {
          this.setAttribute("in", "");
          return;
        }
        this.io = new IntersectionObserver((r6) => {
          var e5;
          r6.some((n5) => n5.isIntersecting) && (this.setAttribute("in", ""), (e5 = this.io) == null || e5.disconnect());
        }, { threshold: 0.12 }), this.io.observe(this);
      }
      disconnectedCallback() {
        var r6;
        super.disconnectedCallback(), (r6 = this.io) == null || r6.disconnect();
      }
      /** Hidden by the merchant's schedule or device rule? */
      hiddenNow() {
        const r6 = this.c, e5 = Date.now(), n5 = Date.parse(String(r6.s_from || "")), a3 = Date.parse(String(r6.s_to || ""));
        if (Number.isFinite(n5) && e5 < n5 || Number.isFinite(a3) && e5 > a3) return true;
        const i5 = gt2();
        return !!(v4(r6.s_hide_mobile) && i5 === "mobile" || v4(r6.s_hide_desktop) && i5 !== "mobile");
      }
      vars(r6 = "") {
        const e5 = this.c, n5 = [], a3 = (s4, o7) => {
          o7 !== "" && o7 != null && n5.push(`${s4}:${o7}`);
        };
        a3("--a", e5.s_accent || ""), a3("--a2", e5.s_accent2 || ""), a3("--bgc", e5.s_bg || ""), a3("--fgc", e5.s_text || ""), a3("--cardc", e5.s_card || ""), a3("--r", `${b4(e5.s_radius, 22)}px`), a3("--gap", `${b4(e5.s_gap, 18)}px`), a3("--ts", `${b4(e5.s_title_size, 38)}px`), a3("--fs", `${b4(e5.s_text_size, 16)}px`), a3("--pt", `${b4(e5.s_pad_top, 56)}px`), a3("--pb", `${b4(e5.s_pad_bottom, 56)}px`), a3("--maxw", bt2[x4(e5.s_width, "normal")] ?? "1240px"), a3("--sh", pt3[Math.max(0, Math.min(5, b4(e5.s_shadow, 2)))]), a3("--ms", `${b4(e5.s_anim_ms, 700)}ms`), a3("--ov", String(b4(e5.s_overlay, 45) / 100)), e5.s_bg_image && a3("--bgimg", `url("${String(e5.s_bg_image)}")`);
        const i5 = mt2(x4(e5.s_font, "inherit"));
        return i5 && a3("font-family", `'${i5}', inherit`), n5.join(";") + (r6 ? ";" + r6 : "");
      }
      cls() {
        const r6 = this.c;
        return [
          "sec",
          `th-${x4(r6.s_theme, "auto")}`,
          `al-${x4(r6.s_align, "start")}`,
          `an-${x4(r6.s_anim, "rise")}`,
          `pt-${x4(r6.s_pattern, "none")}`,
          `bs-${x4(r6.s_btn_style, "pill")}`,
          v4(r6.s_border) ? "bordered" : "",
          v4(r6.s_stagger, true) ? "stagger" : "",
          r6.s_bg_image ? "has-img" : ""
        ].join(" ");
      }
      /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
      shell(r6, e5 = {}, n5 = "", a3 = "", i5 = true) {
        if (this.hiddenNow()) return A;
        const s4 = this.c, o7 = y5(s4.eyebrow, e5.eyebrow ?? ""), c4 = y5(s4.title, e5.title ?? ""), d5 = y5(s4.subtitle, e5.sub ?? ""), h7 = i5 && v4(s4.s_show_head, true) && (o7 || c4 || d5);
        return b2`<section class="${this.cls()} ${n5}" style=${this.vars(a3)} id=${String(s4.s_anchor || "") || A}>
      <div class="wrap">${h7 ? b2`<header class="head">${o7 ? b2`<span class="eyebrow">${o7}</span>` : ""}${c4 ? b2`<h2 class="title">${c4}</h2>` : ""}${d5 ? b2`<p class="sub">${d5}</p>` : ""}</header>` : ""}
      ${r6}</div></section>`;
      }
      /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
      hints(r6) {
        const e5 = r6.filter(Boolean);
        return !e5.length || !J3() || !v4(this.c.s_hints, true) ? "" : b2`<aside class="hints" role="note"><b>💡 ${f5("\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0625\u0639\u062F\u0627\u062F (\u064A\u0638\u0647\u0631 \u0644\u0643 \u0641\u0642\u0637)", "Setup assistant (only you see this)")}</b><ul>${e5.map((n5) => b2`<li>${n5}</li>`)}</ul></aside>`;
      }
      card(r6, e5 = {}) {
        var n5;
        return b2`<article class="pc ${r6.available ? "" : "oos"}">
      <a class="ph" href=${r6.url} @click=${() => G3(r6)}><img src=${r6.image} alt=${r6.name} loading="lazy" />${(n5 = e5.badges) != null && n5.length ? b2`<span class="badges">${e5.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${r6.url} @click=${() => G3(r6)}>${r6.name}</a>
        <div class="pr"><b>${E5(r6.price)}</b>${r6.regular > r6.price ? b2`<s>${E5(r6.regular)}</s>` : ""}</div>
        ${e5.rating !== false && r6.rating > 0 ? b2`<div class="rt">★ ${r6.rating.toFixed(1)}${r6.ratingCount ? b2` <small>(${r6.ratingCount})</small>` : ""}</div>` : ""}
        ${e5.extra ?? ""}
        ${e5.quick !== false ? b2`<button class="btn sm" ?disabled=${!r6.available} @click=${() => this.add(r6)}>${r6.available ? f5("\u0623\u0636\u0641 \u0644\u0644\u0633\u0644\u0629", "Add to cart") : f5("\u0646\u0641\u062F\u062A \u0627\u0644\u0643\u0645\u064A\u0629", "Sold out")}</button>` : ""}
      </div></article>`;
      }
      async add(r6, e5 = 1, n5) {
        G3(r6, 3), await et4(r6.id, e5, n5) ? at4(f5("\u062A\u0645\u062A \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0633\u0644\u0629", "Added to cart")) : location.href = r6.url;
      }
    };
    q4.base = i`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
    A4 = q4;
    ft3([
      n4({ type: Object })
    ], A4.prototype, "config");
    xt2 = Object.defineProperty;
    D5 = (t3, r6, e5, n5) => {
      for (var a3 = void 0, i5 = t3.length - 1, s4; i5 >= 0; i5--)
        (s4 = t3[i5]) && (a3 = s4(r6, e5, a3) || a3);
      return a3 && xt2(r6, e5, a3), a3;
    };
    vt2 = {
      new: ["\u2728 \u0623\u0648\u0644 \u0632\u064A\u0627\u0631\u0629", "\u062D\u064A\u0627\u0643 \u0641\u064A {store}", "\u062E\u0630 \u062C\u0648\u0644\u0629\u060C \u0648\u0647\u0630\u064A \u0623\u0634\u064A\u0627\u0621 \u064A\u062D\u0628\u0647\u0627 \u0639\u0645\u0644\u0627\u0624\u0646\u0627", "\u2728 First visit", "Welcome to {store}", "Take a tour, here is what our customers love"],
      returning: ["\u{1F44B} \u0631\u062C\u0639\u062A \u0644\u0646\u0627", "\u062D\u064A\u0627\u0643 \u0645\u0646 \u062C\u062F\u064A\u062F{name}", "\u0647\u0630\u064A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u0644\u064A \u0634\u0641\u062A\u0647\u0627 \u0622\u062E\u0631 \u0645\u0631\u0629", "\u{1F44B} You are back", "Welcome back{name}", "Here is what you looked at last time"],
      cart: ["\u{1F6D2} \u0633\u0644\u062A\u0643 \u0628\u0627\u0646\u062A\u0638\u0627\u0631\u0643", "\u0628\u0627\u0642\u064A \u062E\u0637\u0648\u0629 \u0648\u062A\u0643\u0648\u0646 \u0644\u0643", "\u0645\u0646\u062A\u062C\u0627\u062A\u0643 \u0645\u062D\u0641\u0648\u0638\u0629 \u0641\u064A \u0627\u0644\u0633\u0644\u0629", "\u{1F6D2} Your cart is waiting", "One step left", "Your items are saved in the cart"],
      loyal: ["\u{1F49B} \u0645\u0646 \u0623\u0647\u0644 \u0627\u0644\u0628\u064A\u062A", "\u0632\u064A\u0627\u0631\u062A\u0643 \u0631\u0642\u0645 {visits}\u2026 \u0634\u0643\u0631\u0627\u064B \u0644\u0643{name}", "\u0648\u062C\u0648\u062F\u0643 \u064A\u0641\u0631\u062D\u0646\u0627\u060C \u0648\u0647\u0630\u0627 \u0634\u064A \u064A\u0644\u064A\u0642 \u0628\u0643", "\u{1F49B} One of us", "Visit number {visits}, thank you{name}", "Glad to see you again"]
    };
    R5 = class R6 extends A4 {
      constructor() {
        super(...arguments), this.stage = "new", this.prods = [], this.cartInfo = null, this.copied = false, this.seq = 0;
      }
      willUpdate(r6) {
        r6.has("config") && this.load();
      }
      async load() {
        const r6 = ++this.seq, e5 = this.c, n5 = N5(), a3 = await nt3();
        let i5 = n5.visits >= b4(e5.loyal_after, 4) ? "loyal" : n5.visits > 1 ? "returning" : "new";
        a3 && a3.count > 0 && v4(e5.cart_stage, true) && (i5 = "cart");
        const s4 = x4(e5.preview_stage, "auto");
        s4 !== "auto" && J3() && (i5 = s4);
        let o7 = [];
        i5 === "cart" && a3 ? o7 = await F3(a3.ids.slice(0, 5)) : (i5 === "returning" || i5 === "loyal") && (o7 = await F3(Object.entries(n5.seen).sort((c4, d5) => d5[1] - c4[1]).slice(0, 5).map(([c4]) => Number(c4)))), o7.length || (o7 = (await rt4(e5.products, x4(e5.auto_source, "best_selling"), 5)).items), r6 === this.seq && (this.stage = i5, this.prods = o7, this.cartInfo = a3);
      }
      render() {
        const r6 = this.c, e5 = this.stage, n5 = vt2[e5], a3 = f5("a", "b") === "b", i5 = ot3(), s4 = N5(), o7 = (m4) => m4.replace("{store}", st3() || f5("\u0645\u062A\u062C\u0631\u0646\u0627", "our store")).replace("{name}", i5 ? a3 ? `, ${i5}` : ` \u064A\u0627 ${i5}` : "").replace("{visits}", String(s4.visits)), c4 = y5(r6[`${e5}_eyebrow`]) || n5[a3 ? 3 : 0], d5 = o7(y5(r6[`${e5}_title`]) || n5[a3 ? 4 : 1]), h7 = o7(y5(r6[`${e5}_text`]) || n5[a3 ? 5 : 2]), l5 = String(r6[`${e5}_coupon`] || ""), $5 = y5(r6[`${e5}_button`]) || (e5 === "cart" ? f5("\u0623\u0643\u0645\u0644 \u0627\u0644\u0637\u0644\u0628", "Checkout") : f5("\u062A\u0633\u0648\u0651\u0642 \u0627\u0644\u0622\u0646", "Shop now")), _4 = String(r6[`${e5}_link`] || (e5 === "cart" ? "/cart" : "/"));
        return this.shell(b2`
      ${this.hints([f5("\u0644\u0644\u0645\u0639\u0627\u064A\u0646\u0629: \u063A\u064A\u0651\u0631 \xAB\u0627\u0639\u0631\u0636 \u0627\u0644\u0645\u0631\u062D\u0644\u0629\xBB \u0644\u062A\u0634\u0648\u0641 \u0643\u0644 \u062D\u0627\u0644\u0629.", "Use \xABPreview stage\xBB to see each state.")])}
      <div class="panel box"><div>
        <span class="stage">${c4}</span><h3>${d5}</h3><p>${h7}</p>
        ${e5 === "cart" && this.cartInfo ? b2`<div class="sum"><span>${f5("\u0639\u062F\u062F \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A", "Items")}<b>${this.cartInfo.count}</b></span><span>${f5("\u0627\u0644\u0645\u062C\u0645\u0648\u0639", "Subtotal")}<b>${E5(this.cartInfo.total)}</b></span></div>` : ""}
        <div class="acts">${l5 ? b2`<button class="cp" @click=${() => {
          var m4;
          (m4 = navigator.clipboard) == null || m4.writeText(l5), this.copied = true;
        }}>${f5("\u0643\u0648\u062F\u0643", "Your code")} <code>${l5}</code> ${this.copied ? "\u2713" : ""}</button>` : ""}<a class="btn" href=${_4}>${$5}</a></div>
      </div>
      ${v4(r6.show_products, true) && this.prods.length ? b2`<div class="stack">${this.prods.map((m4) => b2`<a href=${m4.url} title=${m4.name}><img src=${m4.image} alt=${m4.name} loading="lazy" /></a>`)}</div>` : ""}
      </div>`, { title: "" });
      }
    };
    R5.styles = [A4.base, i`
    .box { display: grid; grid-template-columns: 1.1fr 1fr; gap: calc(var(--gap) * 1.4); align-items: center; }
    @media (max-width: 860px) { .box { grid-template-columns: 1fr; } }
    .stage { display: inline-flex; padding: 6px 14px; border-radius: 999px; background: color-mix(in srgb, var(--A) 14%, transparent); color: var(--A); font-weight: 800; font-size: 13px; }
    .th-accent .stage, .th-dark .stage, .th-midnight .stage { color: inherit; }
    h3 { margin: 12px 0 8px; font-size: clamp(26px, 3.6vw, 44px); line-height: 1.2; } p { margin: 0 0 18px; opacity: .78; line-height: 1.8; }
    .stack { display: flex; } .stack a { width: clamp(80px, 12vw, 130px); aspect-ratio: 3/4; border-radius: 18px; overflow: hidden; margin-inline-start: -26px; border: 4px solid var(--CARD); box-shadow: var(--sh); transition: transform .3s; background: #8881; }
    .stack a:first-child { margin-inline-start: 0; } .stack a:nth-child(even) { transform: translateY(14px) rotate(3deg); } .stack a:nth-child(odd) { transform: rotate(-3deg); } .stack a:hover { transform: translateY(-8px) rotate(0); z-index: 2; }
    .stack img { width: 100%; height: 100%; object-fit: cover; }
    .sum { display: flex; gap: 16px; flex-wrap: wrap; margin: 0 0 16px; font-size: 14px; } .sum b { color: var(--A); font-size: 20px; display: block; }
    .cp { border: 1.5px dashed var(--A); border-radius: 12px; padding: 8px 14px; background: transparent; color: inherit; font: inherit; cursor: pointer; margin-inline-end: 8px; } .cp code { font-weight: 800; letter-spacing: .1em; }
    .acts { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
  `];
    w3 = R5;
    D5([
      r5()
    ], w3.prototype, "stage");
    D5([
      r5()
    ], w3.prototype, "prods");
    D5([
      r5()
    ], w3.prototype, "cartInfo");
    D5([
      r5()
    ], w3.prototype, "copied");
    typeof w3 < "u" && w3.registerSallaComponent("salla-baseera-lifecycle");
  }
});

// dist/baseera-sky.js
var baseera_sky_exports = {};
__export(baseera_sky_exports, {
  default: () => v5
});
async function Z5(a3, t3 = 1, e5) {
  var r6, n5, i5;
  await X4();
  try {
    return await ((i5 = (n5 = (r6 = f6()) == null ? void 0 : r6.cart) == null ? void 0 : n5.addItem) == null ? void 0 : i5.call(n5, e5 ? { id: a3, quantity: t3, notes: e5 } : { id: a3, quantity: t3 })), true;
  } catch {
    return false;
  }
}
function tt5(a3, t3 = true) {
  var e5, r6, n5;
  try {
    (n5 = t3 ? (e5 = f6()) == null ? void 0 : e5.success : (r6 = f6()) == null ? void 0 : r6.error) == null || n5(a3);
  } catch {
  }
}
function P5() {
  try {
    return { ...F4(), ...JSON.parse(localStorage.getItem(k6) || "{}") };
  } catch {
    return F4();
  }
}
function rt5(a3) {
  try {
    localStorage.setItem(k6, JSON.stringify(a3));
  } catch {
  }
}
function C4(a3) {
  const t3 = P5();
  return a3(t3), rt5(t3), t3;
}
function nt4() {
  let a3 = false;
  try {
    a3 = !sessionStorage.getItem(k6), sessionStorage.setItem(k6, "1");
  } catch {
  }
  return a3 ? C4((t3) => {
    t3.visits += 1, t3.last = Date.now();
  }) : P5();
}
function it5() {
  R7 || (R7 = true, et5("cart::item.added", (a3) => {
    var e5;
    const t3 = Number(((e5 = a3 == null ? void 0 : a3.data) == null ? void 0 : e5.product_id) ?? 0);
    t3 && C4((r6) => {
      r6.carted.includes(t3) || (r6.carted = [...r6.carted.slice(-40), t3]);
    });
  }));
}
function ft4(a3) {
  const t3 = gt3[a3];
  if (!t3 || B5.has(t3)) return t3;
  B5.add(t3);
  const e5 = document.createElement("link");
  return e5.rel = "stylesheet", e5.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t3)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e5), t3;
}
var f6, X4, L5, O3, g2, Q3, h5, p4, d4, l4, V4, N6, et5, at5, k6, F4, A5, R7, ot4, st4, ct3, dt4, lt4, pt4, gt3, B5, ut4, ht3, S7, x5, bt3, mt3, j4, xt3, vt3, D6, v5;
var init_baseera_sky = __esm({
  "dist/baseera-sky.js"() {
    "use strict";
    init_lit();
    init_decorators();
    f6 = () => window.salla ?? window.Salla;
    X4 = async () => {
      var a3, t3;
      try {
        await ((t3 = (a3 = f6()) == null ? void 0 : a3.onReady) == null ? void 0 : t3.call(a3));
      } catch {
      }
    };
    L5 = () => {
      var a3, t3, e5, r6, n5;
      try {
        const i5 = ((t3 = (a3 = f6()) == null ? void 0 : a3.lang) == null ? void 0 : t3.locale) ?? ((n5 = (r6 = (e5 = f6()) == null ? void 0 : e5.config) == null ? void 0 : r6.get) == null ? void 0 : n5.call(r6, "user.language_code"));
        if (typeof i5 == "string" && i5) return i5.slice(0, 2);
      } catch {
      }
      return (document.documentElement.lang || "ar").slice(0, 2);
    };
    O3 = () => L5() === "en";
    g2 = (a3, t3) => O3() ? t3 : a3;
    Q3 = (a3) => {
      var t3, e5, r6;
      try {
        return (r6 = (e5 = (t3 = f6()) == null ? void 0 : t3.config) == null ? void 0 : e5.get) == null ? void 0 : r6.call(e5, a3);
      } catch {
        return;
      }
    };
    h5 = (a3, t3 = "") => {
      if (a3 == null) return t3;
      if (typeof a3 == "string") {
        const e5 = a3.trim();
        if (e5.startsWith("{") && e5.endsWith("}"))
          try {
            return h5(JSON.parse(e5), t3);
          } catch {
          }
        return e5 || t3;
      }
      if (typeof a3 == "number" || typeof a3 == "boolean") return String(a3);
      if (typeof a3 == "object") {
        const e5 = a3, r6 = e5[L5()] ?? e5.ar ?? e5.en ?? Object.values(e5).find((n5) => typeof n5 == "string" && n5);
        return typeof r6 == "string" && r6.trim() ? r6 : t3;
      }
      return t3;
    };
    p4 = (a3, t3 = "") => {
      const e5 = Array.isArray(a3) ? a3[0] : a3, r6 = typeof e5 == "object" && e5 ? e5.value : e5;
      return r6 == null || r6 === "" ? t3 : String(r6);
    };
    d4 = (a3, t3 = 0) => {
      const e5 = Number(a3);
      return a3 === "" || a3 == null || !Number.isFinite(e5) ? t3 : e5;
    };
    l4 = (a3, t3 = false) => a3 == null || a3 === "" ? t3 : a3 === true || a3 === "true" || a3 === 1 || a3 === "1";
    V4 = (a3) => Array.isArray(a3) ? a3 : [];
    N6 = (a3) => {
      var t3, e5;
      try {
        const r6 = (e5 = (t3 = f6()) == null ? void 0 : t3.money) == null ? void 0 : e5.call(t3, a3);
        if (r6) return String(r6);
      } catch {
      }
      return `${Math.round(a3 * 100) / 100} ${g2("\u0631.\u0633", "SAR")}`;
    };
    et5 = (a3, t3) => {
      var e5, r6, n5;
      try {
        (n5 = (r6 = (e5 = f6()) == null ? void 0 : e5.event) == null ? void 0 : r6.on) == null || n5.call(r6, a3, t3);
      } catch {
      }
    };
    at5 = () => String(Q3("user.first_name") ?? "").trim();
    k6 = "tw_smart_mem_v1";
    F4 = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
    A5 = (a3, t3 = 1) => C4((e5) => {
      e5.seen[a3.id] = (e5.seen[a3.id] || 0) + t3, e5.prices = [...e5.prices.slice(-29), a3.price], a3.category && (e5.tags[a3.category] = (e5.tags[a3.category] || 0) + t3);
    });
    R7 = false;
    ot4 = () => {
      const a3 = innerWidth, t3 = navigator.userAgent;
      return /iPad|Tablet/i.test(t3) || a3 >= 700 && a3 < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t3) || a3 < 700 ? "mobile" : "desktop";
    };
    st4 = (a3 = /* @__PURE__ */ new Date()) => {
      const t3 = a3.getHours();
      return t3 >= 5 && t3 < 11 ? "morning" : t3 >= 11 && t3 < 15 ? "noon" : t3 >= 15 && t3 < 19 ? "evening" : t3 >= 19 ? "night" : "late";
    };
    ct3 = (a3 = /* @__PURE__ */ new Date()) => a3.getDay() === 5 || a3.getDay() === 6;
    dt4 = () => {
      try {
        return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
      } catch {
        return true;
      }
    };
    lt4 = Object.defineProperty;
    pt4 = (a3, t3, e5, r6) => {
      for (var n5 = void 0, i5 = a3.length - 1, s4; i5 >= 0; i5--)
        (s4 = a3[i5]) && (n5 = s4(t3, e5, n5) || n5);
      return n5 && lt4(t3, e5, n5), n5;
    };
    gt3 = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" };
    B5 = /* @__PURE__ */ new Set();
    ut4 = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" };
    ht3 = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"];
    S7 = class S8 extends i4 {
      get c() {
        return this.config ?? {};
      }
      connectedCallback() {
        super.connectedCallback(), it5(), nt4();
      }
      firstUpdated() {
        if (!("IntersectionObserver" in window)) {
          this.setAttribute("in", "");
          return;
        }
        this.io = new IntersectionObserver((t3) => {
          var e5;
          t3.some((r6) => r6.isIntersecting) && (this.setAttribute("in", ""), (e5 = this.io) == null || e5.disconnect());
        }, { threshold: 0.12 }), this.io.observe(this);
      }
      disconnectedCallback() {
        var t3;
        super.disconnectedCallback(), (t3 = this.io) == null || t3.disconnect();
      }
      /** Hidden by the merchant's schedule or device rule? */
      hiddenNow() {
        const t3 = this.c, e5 = Date.now(), r6 = Date.parse(String(t3.s_from || "")), n5 = Date.parse(String(t3.s_to || ""));
        if (Number.isFinite(r6) && e5 < r6 || Number.isFinite(n5) && e5 > n5) return true;
        const i5 = ot4();
        return !!(l4(t3.s_hide_mobile) && i5 === "mobile" || l4(t3.s_hide_desktop) && i5 !== "mobile");
      }
      vars(t3 = "") {
        const e5 = this.c, r6 = [], n5 = (s4, c4) => {
          c4 !== "" && c4 != null && r6.push(`${s4}:${c4}`);
        };
        n5("--a", e5.s_accent || ""), n5("--a2", e5.s_accent2 || ""), n5("--bgc", e5.s_bg || ""), n5("--fgc", e5.s_text || ""), n5("--cardc", e5.s_card || ""), n5("--r", `${d4(e5.s_radius, 22)}px`), n5("--gap", `${d4(e5.s_gap, 18)}px`), n5("--ts", `${d4(e5.s_title_size, 38)}px`), n5("--fs", `${d4(e5.s_text_size, 16)}px`), n5("--pt", `${d4(e5.s_pad_top, 56)}px`), n5("--pb", `${d4(e5.s_pad_bottom, 56)}px`), n5("--maxw", ut4[p4(e5.s_width, "normal")] ?? "1240px"), n5("--sh", ht3[Math.max(0, Math.min(5, d4(e5.s_shadow, 2)))]), n5("--ms", `${d4(e5.s_anim_ms, 700)}ms`), n5("--ov", String(d4(e5.s_overlay, 45) / 100)), e5.s_bg_image && n5("--bgimg", `url("${String(e5.s_bg_image)}")`);
        const i5 = ft4(p4(e5.s_font, "inherit"));
        return i5 && n5("font-family", `'${i5}', inherit`), r6.join(";") + (t3 ? ";" + t3 : "");
      }
      cls() {
        const t3 = this.c;
        return [
          "sec",
          `th-${p4(t3.s_theme, "auto")}`,
          `al-${p4(t3.s_align, "start")}`,
          `an-${p4(t3.s_anim, "rise")}`,
          `pt-${p4(t3.s_pattern, "none")}`,
          `bs-${p4(t3.s_btn_style, "pill")}`,
          l4(t3.s_border) ? "bordered" : "",
          l4(t3.s_stagger, true) ? "stagger" : "",
          t3.s_bg_image ? "has-img" : ""
        ].join(" ");
      }
      /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
      shell(t3, e5 = {}, r6 = "", n5 = "", i5 = true) {
        if (this.hiddenNow()) return A;
        const s4 = this.c, c4 = h5(s4.eyebrow, e5.eyebrow ?? ""), u7 = h5(s4.title, e5.title ?? ""), m4 = h5(s4.subtitle, e5.sub ?? ""), w5 = i5 && l4(s4.s_show_head, true) && (c4 || u7 || m4);
        return b2`<section class="${this.cls()} ${r6}" style=${this.vars(n5)} id=${String(s4.s_anchor || "") || A}>
      <div class="wrap">${w5 ? b2`<header class="head">${c4 ? b2`<span class="eyebrow">${c4}</span>` : ""}${u7 ? b2`<h2 class="title">${u7}</h2>` : ""}${m4 ? b2`<p class="sub">${m4}</p>` : ""}</header>` : ""}
      ${t3}</div></section>`;
      }
      /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
      hints(t3) {
        const e5 = t3.filter(Boolean);
        return !e5.length || !dt4() || !l4(this.c.s_hints, true) ? "" : b2`<aside class="hints" role="note"><b>💡 ${g2("\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0625\u0639\u062F\u0627\u062F (\u064A\u0638\u0647\u0631 \u0644\u0643 \u0641\u0642\u0637)", "Setup assistant (only you see this)")}</b><ul>${e5.map((r6) => b2`<li>${r6}</li>`)}</ul></aside>`;
      }
      card(t3, e5 = {}) {
        var r6;
        return b2`<article class="pc ${t3.available ? "" : "oos"}">
      <a class="ph" href=${t3.url} @click=${() => A5(t3)}><img src=${t3.image} alt=${t3.name} loading="lazy" />${(r6 = e5.badges) != null && r6.length ? b2`<span class="badges">${e5.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t3.url} @click=${() => A5(t3)}>${t3.name}</a>
        <div class="pr"><b>${N6(t3.price)}</b>${t3.regular > t3.price ? b2`<s>${N6(t3.regular)}</s>` : ""}</div>
        ${e5.rating !== false && t3.rating > 0 ? b2`<div class="rt">★ ${t3.rating.toFixed(1)}${t3.ratingCount ? b2` <small>(${t3.ratingCount})</small>` : ""}</div>` : ""}
        ${e5.extra ?? ""}
        ${e5.quick !== false ? b2`<button class="btn sm" ?disabled=${!t3.available} @click=${() => this.add(t3)}>${t3.available ? g2("\u0623\u0636\u0641 \u0644\u0644\u0633\u0644\u0629", "Add to cart") : g2("\u0646\u0641\u062F\u062A \u0627\u0644\u0643\u0645\u064A\u0629", "Sold out")}</button>` : ""}
      </div></article>`;
      }
      async add(t3, e5 = 1, r6) {
        A5(t3, 3), await Z5(t3.id, e5, r6) ? tt5(g2("\u062A\u0645\u062A \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0633\u0644\u0629", "Added to cart")) : location.href = t3.url;
      }
    };
    S7.base = i`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
    x5 = S7;
    pt4([
      n4({ type: Object })
    ], x5.prototype, "config");
    bt3 = Object.defineProperty;
    mt3 = (a3, t3, e5, r6) => {
      for (var n5 = void 0, i5 = a3.length - 1, s4; i5 >= 0; i5--)
        (s4 = a3[i5]) && (n5 = s4(t3, e5, n5) || n5);
      return n5 && bt3(t3, e5, n5), n5;
    };
    j4 = { morning: ["#ffd9a8", "#8ec5ff"], noon: ["#7cc4ff", "#cfeaff"], evening: ["#ff9a62", "#7b4fa1"], night: ["#1b2a5a", "#0b1026"], late: ["#0b1026", "#020308"] };
    xt3 = {
      morning: ["\u0635\u0628\u0627\u062D \u0627\u0644\u062E\u064A\u0631", "\u0627\u0628\u062F\u0623 \u064A\u0648\u0645\u0643 \u0628\u0634\u064A\u0621 \u064A\u0641\u0631\u062D\u0643", "Good morning", "Start your day with something you love"],
      noon: ["\u064A\u0648\u0645\u0643 \u0633\u0639\u064A\u062F", "\u0627\u0633\u062A\u0631\u0627\u062D\u0629 \u0642\u0635\u064A\u0631\u0629\u061F \u062A\u0635\u0641\u0651\u062D \u0627\u0644\u062C\u062F\u064A\u062F", "Good afternoon", "Short break? See what is new"],
      evening: ["\u0645\u0633\u0627\u0621 \u0627\u0644\u062E\u064A\u0631", "\u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0633\u0627\u0621 \u062C\u0627\u0647\u0632\u0629", "Good evening", "Evening picks are ready"],
      night: ["\u0645\u0633\u0627\u0621 \u0627\u0644\u0646\u0648\u0631", "\u0648\u0642\u062A \u0647\u0627\u062F\u064A \u0644\u0644\u062A\u0633\u0648\u0642 \u0628\u0631\u0627\u062D\u062A\u0643", "Good evening", "A calm time to shop"],
      late: ["\u0633\u0647\u0631\u0627\u0646\u064A\u0646\u061F", "\u0627\u0644\u0645\u062A\u062C\u0631 \u0635\u0627\u062D\u064A \u0645\u0639\u0643", "Up late?", "The store is awake with you"]
    };
    vt3 = ["\u0627\u0644\u0623\u062D\u062F", "\u0627\u0644\u0627\u062B\u0646\u064A\u0646", "\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621", "\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621", "\u0627\u0644\u062E\u0645\u064A\u0633", "\u0627\u0644\u062C\u0645\u0639\u0629", "\u0627\u0644\u0633\u0628\u062A"];
    D6 = class D7 extends x5 {
      constructor() {
        super(...arguments), this.now = /* @__PURE__ */ new Date(), this.tm = 0;
      }
      connectedCallback() {
        super.connectedCallback(), this.tm = window.setInterval(() => this.now = /* @__PURE__ */ new Date(), 3e4);
      }
      disconnectedCallback() {
        super.disconnectedCallback(), clearInterval(this.tm);
      }
      /** Real support status from the merchant's hours (Saudi weekend aware). */
      support() {
        const t3 = this.c;
        if (!l4(t3.show_hours, true)) return null;
        const e5 = d4(t3.open_from, 9), r6 = d4(t3.open_to, 23), n5 = l4(t3.closed_friday, false) && this.now.getDay() === 5, i5 = this.now.getHours() + this.now.getMinutes() / 60, s4 = !n5 && (e5 < r6 ? i5 >= e5 && i5 < r6 : i5 >= e5 || i5 < r6), c4 = (u7) => `${(u7 + 11) % 12 + 1}${u7 < 12 ? g2(" \u0635", " am") : g2(" \u0645", " pm")}`;
        return { open: s4, text: s4 ? g2(`\u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646 \u062D\u062A\u0649 ${c4(r6)}`, `Support is online until ${c4(r6)}`) : g2(`\u0646\u0631\u062F \u0639\u0644\u064A\u0643 \u0645\u0646 ${c4(e5)}${n5 ? " \u064A\u0648\u0645 \u0627\u0644\u0633\u0628\u062A" : ""}`, `We reply from ${c4(e5)}`) };
      }
      render() {
        const t3 = this.c, e5 = O3(), r6 = st4(this.now), n5 = ct3(this.now), i5 = V4(t3.moments).find((y7) => (p4(y7.time, "any") === "any" || p4(y7.time) === r6) && (p4(y7.day, "any") === "any" || p4(y7.day) === "weekend" === n5)), s4 = xt3[r6], c4 = at5(), u7 = i5 && h5(i5.title) || `${s4[e5 ? 2 : 0]}${c4 ? e5 ? `, ${c4}` : ` \u064A\u0627 ${c4}` : ""}`, m4 = i5 && h5(i5.text) || (n5 && l4(t3.weekend_line, true) ? g2("\u0648\u064A\u0643\u0646\u062F \u0633\u0639\u064A\u062F! \u062E\u0630 \u0648\u0642\u062A\u0643 \u0641\u064A \u0627\u0644\u062A\u0635\u0641\u062D", "Happy weekend! Take your time") : s4[e5 ? 3 : 1]), w5 = i5 && h5(i5.button) || h5(t3.button, g2("\u062A\u0633\u0648\u0651\u0642 \u0627\u0644\u0622\u0646", "Shop now")), T5 = String(i5 && i5.link || t3.link || "/"), b6 = this.now.getHours() + this.now.getMinutes() / 60, $5 = b6 >= 5.5 && b6 < 18.5, z6 = $5 ? (b6 - 5.5) / 13 : ((b6 < 5.5 ? b6 + 24 : b6) - 18.5) / 11, G4 = 8 + z6 * 84, H6 = 70 - Math.sin(z6 * Math.PI) * 55, [W5, Y6] = [String(t3[`${r6}_top`] || j4[r6][0]), String(t3[`${r6}_bottom`] || j4[r6][1])], _4 = this.support(), E8 = String(i5 && i5.image || ""), q6 = new Intl.DateTimeFormat(e5 ? "en-GB" : "ar-SA-u-nu-latn", { hour: "numeric", minute: "2-digit" }).format(this.now);
        return this.shell(b2`<div class="sky" style=${`--s1:${W5};--s2:${Y6};--h:${d4(t3.height, 340)}px;--st:${$5 ? 0 : 1};${t3.sky_text ? `--skyfg:${t3.sky_text}` : ""}`}>
        <div class="stars"></div>${l4(t3.show_orb, true) ? b2`<div class="orb ${$5 ? "sun" : "moon"}" style=${`--x:${document.documentElement.dir === "rtl" ? 100 - G4 : G4}%;--y:${H6}%`}></div>` : ""}
        ${E8 ? b2`<img src=${E8} alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35;mix-blend-mode:luminosity" />` : ""}
        ${l4(t3.show_dunes, true) ? b2`<div class="dunes"></div>` : ""}
        <div class="c">
          ${l4(t3.show_clock, true) ? b2`<div class="clock"><span>🕰️ ${q6}</span><span>${e5 ? this.now.toLocaleDateString("en-GB", { weekday: "long" }) : vt3[this.now.getDay()]}</span>${_4 ? b2`<span class="open"><i class="dot ${_4.open ? "" : "off"}"></i>${_4.text}</span>` : ""}</div>` : ""}
          <h3>${u7}</h3><p>${m4}</p>
          ${w5 ? b2`<div><a class="btn" href=${T5}>${w5}</a></div>` : ""}
        </div></div>`, { title: "" });
      }
    };
    D6.styles = [x5.base, i`
    .sky { position: relative; overflow: hidden; border-radius: var(--r); min-height: var(--h, 340px); background: linear-gradient(180deg, var(--s1), var(--s2)); color: var(--skyfg, #fff); display: grid; align-items: end; box-shadow: var(--sh); transition: background 2s; }
    .orb { position: absolute; width: 90px; height: 90px; border-radius: 50%; left: var(--x); top: var(--y); transform: translate(-50%, -50%); transition: all 2s; }
    .sun { background: radial-gradient(circle, #fff6c9, #ffd166 60%, #ffb34700 72%); box-shadow: 0 0 80px 30px #ffd16655; }
    .moon { background: radial-gradient(circle at 35% 35%, #fffbe8, #e9e3c9 60%); box-shadow: 0 0 60px 10px #fff3; }
    .stars { position: absolute; inset: 0; background-image: radial-gradient(1.5px 1.5px at 20% 30%, #fff, transparent), radial-gradient(1px 1px at 70% 20%, #fff, transparent), radial-gradient(1.2px 1.2px at 40% 60%, #fff, transparent), radial-gradient(1px 1px at 85% 55%, #fff, transparent), radial-gradient(1.4px 1.4px at 10% 75%, #fff, transparent), radial-gradient(1px 1px at 55% 35%, #fff, transparent); opacity: var(--st, 0); animation: tw 4s ease-in-out infinite alternate; } @keyframes tw { to { opacity: calc(var(--st) * .5); } }
    .dunes { position: absolute; inset: auto 0 0 0; height: 38%; background: radial-gradient(120% 100% at 30% 100%, #0003 0 55%, transparent 56%), radial-gradient(120% 100% at 80% 110%, #0004 0 55%, transparent 56%); }
    .c { position: relative; z-index: 1; padding: clamp(22px, 4vw, 48px); display: grid; gap: 10px; max-width: 760px; }
    .clock { font-variant-numeric: tabular-nums; font-size: 13px; font-weight: 700; opacity: .9; display: flex; gap: 10px; flex-wrap: wrap; }
    .clock span { background: #ffffff26; backdrop-filter: blur(6px); padding: 5px 12px; border-radius: 999px; }
    h3 { margin: 0; font-size: clamp(28px, 4.4vw, 52px); line-height: 1.15; } p { margin: 0; opacity: .9; font-size: 17px; line-height: 1.8; }
    .open { display: inline-flex; gap: 8px; align-items: center; } .dot { width: 9px; height: 9px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 0 4px #22c55e44; } .dot.off { background: #f59e0b; box-shadow: 0 0 0 4px #f59e0b44; }
    .th-accent .btn:not(.ghost), .btn { background: #fff; color: #111; }
  `];
    v5 = D6;
    mt3([
      r5()
    ], v5.prototype, "now");
    typeof v5 < "u" && v5.registerSallaComponent("salla-baseera-sky");
  }
});

// dist/baseera-welcome-bar.js
var baseera_welcome_bar_exports = {};
__export(baseera_welcome_bar_exports, {
  default: () => w4
});
async function ct4(r6, t3 = 1, e5) {
  var i5, a3, n5;
  await K3();
  try {
    return await ((n5 = (a3 = (i5 = f7()) == null ? void 0 : i5.cart) == null ? void 0 : a3.addItem) == null ? void 0 : n5.call(a3, e5 ? { id: r6, quantity: t3, notes: e5 } : { id: r6, quantity: t3 })), true;
  } catch {
    return false;
  }
}
function lt5(r6, t3 = true) {
  var e5, i5, a3;
  try {
    (a3 = t3 ? (e5 = f7()) == null ? void 0 : e5.success : (i5 = f7()) == null ? void 0 : i5.error) == null || a3(r6);
  } catch {
  }
}
async function dt5() {
  var r6, t3, e5, i5, a3, n5, l5, o7;
  await K3();
  try {
    const g3 = await ((l5 = ((t3 = (r6 = f7()) == null ? void 0 : r6.cart) == null ? void 0 : t3.details) ?? ((a3 = (i5 = (e5 = f7()) == null ? void 0 : e5.cart) == null ? void 0 : i5.api) == null ? void 0 : a3.details)) == null ? void 0 : l5.call((n5 = f7()) == null ? void 0 : n5.cart, null)), s4 = ((o7 = g3 == null ? void 0 : g3.data) == null ? void 0 : o7.cart) ?? (g3 == null ? void 0 : g3.data) ?? g3;
    if (!s4) return null;
    const v6 = Array.isArray(s4.items) ? s4.items : [];
    return { total: O4(s4.sub_total ?? s4.total), count: v6.reduce((m4, _4) => m4 + O4(_4.quantity || 1), 0), ids: v6.map((m4) => Number(m4.product_id ?? m4.id)) };
  } catch {
    return null;
  }
}
function k7() {
  try {
    return { ...W4(), ...JSON.parse(localStorage.getItem(S9) || "{}") };
  } catch {
    return W4();
  }
}
function ut5(r6) {
  try {
    localStorage.setItem(S9, JSON.stringify(r6));
  } catch {
  }
}
function $4(r6) {
  const t3 = k7();
  return r6(t3), ut5(t3), t3;
}
function ft5() {
  let r6 = false;
  try {
    r6 = !sessionStorage.getItem(S9), sessionStorage.setItem(S9, "1");
  } catch {
  }
  return r6 ? $4((t3) => {
    t3.visits += 1, t3.last = Date.now();
  }) : k7();
}
function ht4() {
  U4 || (U4 = true, pt5("cart::item.added", (r6) => {
    var e5;
    const t3 = Number(((e5 = r6 == null ? void 0 : r6.data) == null ? void 0 : e5.product_id) ?? 0);
    t3 && $4((i5) => {
      i5.carted.includes(t3) || (i5.carted = [...i5.carted.slice(-40), t3]);
    });
  }));
}
function mt4() {
  const r6 = new URLSearchParams(location.search);
  let t3 = (r6.get("utm_source") || r6.get("source") || r6.get("ref") || "").toLowerCase();
  t3 || (r6.get("ScCid") || r6.get("sccid") ? t3 = "snapchat" : r6.get("ttclid") ? t3 = "tiktok" : r6.get("gclid") ? t3 = "google" : r6.get("fbclid") ? t3 = "facebook" : r6.get("twclid") && (t3 = "x"));
  const e5 = navigator.userAgent;
  if (t3 || (/Snapchat/i.test(e5) ? t3 = "snapchat" : /musical_ly|TikTok|BytedanceWebview/i.test(e5) ? t3 = "tiktok" : /Instagram/i.test(e5) ? t3 = "instagram" : /FBAN|FBAV/i.test(e5) ? t3 = "facebook" : /Twitter/i.test(e5) && (t3 = "x")), !t3 && document.referrer)
    try {
      const a3 = new URL(document.referrer).hostname;
      a3 !== location.hostname && (t3 = a3);
    } catch {
    }
  const i5 = bt4.find(([a3]) => a3.test(t3));
  return { src: t3 ? i5 ? i5[1] : "other" : "direct", raw: t3, campaign: (r6.get("utm_campaign") || "").toLowerCase() };
}
function xt4(r6 = 7) {
  const t3 = mt4(), e5 = k7(), i5 = Date.now() - (e5.last || 0) > r6 * 864e5;
  t3.src !== "direct" && $4((n5) => {
    n5.srcLast = t3.src, (!n5.srcFirst || i5) && (n5.srcFirst = t3.src);
  });
  const a3 = r6 > 0 && !i5 ? e5.srcLast : "";
  return { ...t3, src: t3.src !== "direct" ? t3.src : a3 || "direct", first: e5.srcFirst || t3.src };
}
function Ct2(r6) {
  const t3 = At2[r6];
  if (!t3 || H5.has(t3)) return t3;
  H5.add(t3);
  const e5 = document.createElement("link");
  return e5.rel = "stylesheet", e5.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t3)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e5), t3;
}
var f7, K3, X5, V5, x6, ot5, b5, p5, u6, h6, st5, O4, M6, pt5, gt4, S9, W4, F5, U4, bt4, Q4, vt4, wt2, yt2, kt2, $t3, _t3, At2, H5, St2, zt2, D8, y6, Nt2, I5, Y5, E6, w4;
var init_baseera_welcome_bar = __esm({
  "dist/baseera-welcome-bar.js"() {
    "use strict";
    init_lit();
    init_decorators();
    f7 = () => window.salla ?? window.Salla;
    K3 = async () => {
      var r6, t3;
      try {
        await ((t3 = (r6 = f7()) == null ? void 0 : r6.onReady) == null ? void 0 : t3.call(r6));
      } catch {
      }
    };
    X5 = () => {
      var r6, t3, e5, i5, a3;
      try {
        const n5 = ((t3 = (r6 = f7()) == null ? void 0 : r6.lang) == null ? void 0 : t3.locale) ?? ((a3 = (i5 = (e5 = f7()) == null ? void 0 : e5.config) == null ? void 0 : i5.get) == null ? void 0 : a3.call(i5, "user.language_code"));
        if (typeof n5 == "string" && n5) return n5.slice(0, 2);
      } catch {
      }
      return (document.documentElement.lang || "ar").slice(0, 2);
    };
    V5 = () => X5() === "en";
    x6 = (r6, t3) => V5() ? t3 : r6;
    ot5 = (r6) => {
      var t3, e5, i5;
      try {
        return (i5 = (e5 = (t3 = f7()) == null ? void 0 : t3.config) == null ? void 0 : e5.get) == null ? void 0 : i5.call(e5, r6);
      } catch {
        return;
      }
    };
    b5 = (r6, t3 = "") => {
      if (r6 == null) return t3;
      if (typeof r6 == "string") {
        const e5 = r6.trim();
        if (e5.startsWith("{") && e5.endsWith("}"))
          try {
            return b5(JSON.parse(e5), t3);
          } catch {
          }
        return e5 || t3;
      }
      if (typeof r6 == "number" || typeof r6 == "boolean") return String(r6);
      if (typeof r6 == "object") {
        const e5 = r6, i5 = e5[X5()] ?? e5.ar ?? e5.en ?? Object.values(e5).find((a3) => typeof a3 == "string" && a3);
        return typeof i5 == "string" && i5.trim() ? i5 : t3;
      }
      return t3;
    };
    p5 = (r6, t3 = "") => {
      const e5 = Array.isArray(r6) ? r6[0] : r6, i5 = typeof e5 == "object" && e5 ? e5.value : e5;
      return i5 == null || i5 === "" ? t3 : String(i5);
    };
    u6 = (r6, t3 = 0) => {
      const e5 = Number(r6);
      return r6 === "" || r6 == null || !Number.isFinite(e5) ? t3 : e5;
    };
    h6 = (r6, t3 = false) => r6 == null || r6 === "" ? t3 : r6 === true || r6 === "true" || r6 === 1 || r6 === "1";
    st5 = (r6) => Array.isArray(r6) ? r6 : [];
    O4 = (r6) => {
      const t3 = typeof r6 == "object" && r6 ? r6.amount : r6, e5 = Number(t3);
      return Number.isFinite(e5) ? e5 : 0;
    };
    M6 = (r6) => {
      var t3, e5;
      try {
        const i5 = (e5 = (t3 = f7()) == null ? void 0 : t3.money) == null ? void 0 : e5.call(t3, r6);
        if (i5) return String(i5);
      } catch {
      }
      return `${Math.round(r6 * 100) / 100} ${x6("\u0631.\u0633", "SAR")}`;
    };
    pt5 = (r6, t3) => {
      var e5, i5, a3;
      try {
        (a3 = (i5 = (e5 = f7()) == null ? void 0 : e5.event) == null ? void 0 : i5.on) == null || a3.call(i5, r6, t3);
      } catch {
      }
    };
    gt4 = () => String(ot5("user.first_name") ?? "").trim();
    S9 = "tw_smart_mem_v1";
    W4 = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
    F5 = (r6, t3 = 1) => $4((e5) => {
      e5.seen[r6.id] = (e5.seen[r6.id] || 0) + t3, e5.prices = [...e5.prices.slice(-29), r6.price], r6.category && (e5.tags[r6.category] = (e5.tags[r6.category] || 0) + t3);
    });
    U4 = false;
    bt4 = [
      [/snap/, "snapchat"],
      [/tiktok/, "tiktok"],
      [/insta/, "instagram"],
      [/(facebook|fb\.|^fb$|meta)/, "facebook"],
      [/(google|gclid|bing|yahoo|duckduckgo)/, "google"],
      [/(^x$|twitter|t\.co$|x\.com)/, "x"],
      [/(whatsapp|wa\.me)/, "whatsapp"],
      [/(youtube|youtu\.be)/, "youtube"],
      [/(mail|newsletter|klaviyo)/, "email"]
    ];
    Q4 = () => {
      const r6 = innerWidth, t3 = navigator.userAgent;
      return /iPad|Tablet/i.test(t3) || r6 >= 700 && r6 < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t3) || r6 < 700 ? "mobile" : "desktop";
    };
    vt4 = () => /iPhone|iPad|iPod/i.test(navigator.userAgent) ? "ios" : /Android/i.test(navigator.userAgent) ? "android" : "other";
    wt2 = (r6 = /* @__PURE__ */ new Date()) => {
      const t3 = r6.getHours();
      return t3 >= 5 && t3 < 11 ? "morning" : t3 >= 11 && t3 < 15 ? "noon" : t3 >= 15 && t3 < 19 ? "evening" : t3 >= 19 ? "night" : "late";
    };
    yt2 = (r6 = 4) => {
      const t3 = k7().visits;
      return t3 <= 1 ? "new" : t3 >= r6 ? "loyal" : "returning";
    };
    kt2 = () => {
      try {
        return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
      } catch {
        return true;
      }
    };
    $t3 = Object.defineProperty;
    _t3 = (r6, t3, e5, i5) => {
      for (var a3 = void 0, n5 = r6.length - 1, l5; n5 >= 0; n5--)
        (l5 = r6[n5]) && (a3 = l5(t3, e5, a3) || a3);
      return a3 && $t3(t3, e5, a3), a3;
    };
    At2 = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" };
    H5 = /* @__PURE__ */ new Set();
    St2 = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" };
    zt2 = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"];
    D8 = class D9 extends i4 {
      get c() {
        return this.config ?? {};
      }
      connectedCallback() {
        super.connectedCallback(), ht4(), ft5();
      }
      firstUpdated() {
        if (!("IntersectionObserver" in window)) {
          this.setAttribute("in", "");
          return;
        }
        this.io = new IntersectionObserver((t3) => {
          var e5;
          t3.some((i5) => i5.isIntersecting) && (this.setAttribute("in", ""), (e5 = this.io) == null || e5.disconnect());
        }, { threshold: 0.12 }), this.io.observe(this);
      }
      disconnectedCallback() {
        var t3;
        super.disconnectedCallback(), (t3 = this.io) == null || t3.disconnect();
      }
      /** Hidden by the merchant's schedule or device rule? */
      hiddenNow() {
        const t3 = this.c, e5 = Date.now(), i5 = Date.parse(String(t3.s_from || "")), a3 = Date.parse(String(t3.s_to || ""));
        if (Number.isFinite(i5) && e5 < i5 || Number.isFinite(a3) && e5 > a3) return true;
        const n5 = Q4();
        return !!(h6(t3.s_hide_mobile) && n5 === "mobile" || h6(t3.s_hide_desktop) && n5 !== "mobile");
      }
      vars(t3 = "") {
        const e5 = this.c, i5 = [], a3 = (l5, o7) => {
          o7 !== "" && o7 != null && i5.push(`${l5}:${o7}`);
        };
        a3("--a", e5.s_accent || ""), a3("--a2", e5.s_accent2 || ""), a3("--bgc", e5.s_bg || ""), a3("--fgc", e5.s_text || ""), a3("--cardc", e5.s_card || ""), a3("--r", `${u6(e5.s_radius, 22)}px`), a3("--gap", `${u6(e5.s_gap, 18)}px`), a3("--ts", `${u6(e5.s_title_size, 38)}px`), a3("--fs", `${u6(e5.s_text_size, 16)}px`), a3("--pt", `${u6(e5.s_pad_top, 56)}px`), a3("--pb", `${u6(e5.s_pad_bottom, 56)}px`), a3("--maxw", St2[p5(e5.s_width, "normal")] ?? "1240px"), a3("--sh", zt2[Math.max(0, Math.min(5, u6(e5.s_shadow, 2)))]), a3("--ms", `${u6(e5.s_anim_ms, 700)}ms`), a3("--ov", String(u6(e5.s_overlay, 45) / 100)), e5.s_bg_image && a3("--bgimg", `url("${String(e5.s_bg_image)}")`);
        const n5 = Ct2(p5(e5.s_font, "inherit"));
        return n5 && a3("font-family", `'${n5}', inherit`), i5.join(";") + (t3 ? ";" + t3 : "");
      }
      cls() {
        const t3 = this.c;
        return [
          "sec",
          `th-${p5(t3.s_theme, "auto")}`,
          `al-${p5(t3.s_align, "start")}`,
          `an-${p5(t3.s_anim, "rise")}`,
          `pt-${p5(t3.s_pattern, "none")}`,
          `bs-${p5(t3.s_btn_style, "pill")}`,
          h6(t3.s_border) ? "bordered" : "",
          h6(t3.s_stagger, true) ? "stagger" : "",
          t3.s_bg_image ? "has-img" : ""
        ].join(" ");
      }
      /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
      shell(t3, e5 = {}, i5 = "", a3 = "", n5 = true) {
        if (this.hiddenNow()) return A;
        const l5 = this.c, o7 = b5(l5.eyebrow, e5.eyebrow ?? ""), g3 = b5(l5.title, e5.title ?? ""), s4 = b5(l5.subtitle, e5.sub ?? ""), v6 = n5 && h6(l5.s_show_head, true) && (o7 || g3 || s4);
        return b2`<section class="${this.cls()} ${i5}" style=${this.vars(a3)} id=${String(l5.s_anchor || "") || A}>
      <div class="wrap">${v6 ? b2`<header class="head">${o7 ? b2`<span class="eyebrow">${o7}</span>` : ""}${g3 ? b2`<h2 class="title">${g3}</h2>` : ""}${s4 ? b2`<p class="sub">${s4}</p>` : ""}</header>` : ""}
      ${t3}</div></section>`;
      }
      /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
      hints(t3) {
        const e5 = t3.filter(Boolean);
        return !e5.length || !kt2() || !h6(this.c.s_hints, true) ? "" : b2`<aside class="hints" role="note"><b>💡 ${x6("\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0625\u0639\u062F\u0627\u062F (\u064A\u0638\u0647\u0631 \u0644\u0643 \u0641\u0642\u0637)", "Setup assistant (only you see this)")}</b><ul>${e5.map((i5) => b2`<li>${i5}</li>`)}</ul></aside>`;
      }
      card(t3, e5 = {}) {
        var i5;
        return b2`<article class="pc ${t3.available ? "" : "oos"}">
      <a class="ph" href=${t3.url} @click=${() => F5(t3)}><img src=${t3.image} alt=${t3.name} loading="lazy" />${(i5 = e5.badges) != null && i5.length ? b2`<span class="badges">${e5.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t3.url} @click=${() => F5(t3)}>${t3.name}</a>
        <div class="pr"><b>${M6(t3.price)}</b>${t3.regular > t3.price ? b2`<s>${M6(t3.regular)}</s>` : ""}</div>
        ${e5.rating !== false && t3.rating > 0 ? b2`<div class="rt">★ ${t3.rating.toFixed(1)}${t3.ratingCount ? b2` <small>(${t3.ratingCount})</small>` : ""}</div>` : ""}
        ${e5.extra ?? ""}
        ${e5.quick !== false ? b2`<button class="btn sm" ?disabled=${!t3.available} @click=${() => this.add(t3)}>${t3.available ? x6("\u0623\u0636\u0641 \u0644\u0644\u0633\u0644\u0629", "Add to cart") : x6("\u0646\u0641\u062F\u062A \u0627\u0644\u0643\u0645\u064A\u0629", "Sold out")}</button>` : ""}
      </div></article>`;
      }
      async add(t3, e5 = 1, i5) {
        F5(t3, 3), await ct4(t3.id, e5, i5) ? lt5(x6("\u062A\u0645\u062A \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0644\u0644\u0633\u0644\u0629", "Added to cart")) : location.href = t3.url;
      }
    };
    D8.base = i`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
    y6 = D8;
    _t3([
      n4({ type: Object })
    ], y6.prototype, "config");
    Nt2 = Object.defineProperty;
    I5 = (r6, t3, e5, i5) => {
      for (var a3 = void 0, n5 = r6.length - 1, l5; n5 >= 0; n5--)
        (l5 = r6[n5]) && (a3 = l5(t3, e5, a3) || a3);
      return a3 && Nt2(t3, e5, a3), a3;
    };
    Y5 = {
      snapchat: ["\u{1F47B} \u0623\u0647\u0644\u0627\u064B \u0628\u0645\u062A\u0627\u0628\u0639\u064A \u0633\u0646\u0627\u0628! \u062A\u0635\u0641\u0651\u062D \u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A\u0646\u0627 \u0644\u0643", "\u{1F47B} Hi Snapchat friends! Browse our picks"],
      tiktok: ["\u{1F3B5} \u0634\u0641\u062A \u0627\u0644\u062A\u0631\u0646\u062F\u061F \u0647\u0648 \u0647\u0646\u0627", "\u{1F3B5} Saw the trend? It is here"],
      instagram: ["\u{1F4F8} \u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629 \u0627\u0644\u0644\u064A \u0634\u0641\u062A\u0647\u0627 \u0641\u064A \u0625\u0646\u0633\u062A\u0642\u0631\u0627\u0645 \u0628\u0627\u0646\u062A\u0638\u0627\u0631\u0643", "\u{1F4F8} The look from Instagram is waiting"],
      google: ["\u{1F50D} \u0623\u0647\u0644\u0627\u064B \u0628\u0643\u060C \u062A\u0635\u0641\u0651\u062D \u0648\u0642\u0627\u0631\u0646 \u0628\u0631\u0627\u062D\u062A\u0643", "\u{1F50D} Welcome, browse and compare at your pace"],
      whatsapp: ["\u{1F4AC} \u062D\u064A\u0627\u0643! \u0644\u0648 \u0627\u062D\u062A\u062C\u062A \u0645\u0633\u0627\u0639\u062F\u0629 \u0643\u0644\u0651\u0645\u0646\u0627 \u0648\u0627\u062A\u0633\u0627\u0628", "\u{1F4AC} Welcome! Message us anytime"],
      new: ["\u2728 \u0623\u0648\u0644 \u0632\u064A\u0627\u0631\u0629\u061F \u062D\u064A\u0627\u0643 \u0627\u0644\u0644\u0647", "\u2728 First visit? Welcome"],
      returning: ["\u{1F44B} \u062D\u064A\u0627\u0643 \u0645\u0646 \u062C\u062F\u064A\u062F", "\u{1F44B} Welcome back"],
      loyal: ["\u{1F49B} \u0634\u0643\u0631\u0627\u064B \u0625\u0646\u0643 \u0645\u0646 \u0639\u0645\u0644\u0627\u0626\u0646\u0627 \u0627\u0644\u062F\u0627\u0626\u0645\u064A\u0646", "\u{1F49B} Thank you for being a regular"]
    };
    E6 = class E7 extends y6 {
      constructor() {
        super(...arguments), this.closed = false, this.hasCart = false, this.copied = false;
      }
      willUpdate(t3) {
        if (!t3.has("config")) return;
        const e5 = String(this.c.s_anchor || "bar"), i5 = k7().dismissed[e5] || 0;
        this.closed = h6(this.c.dismissible, true) && Date.now() - i5 < u6(this.c.remember_days, 3) * 864e5, dt5().then((a3) => this.hasCart = !!a3 && a3.count > 0);
      }
      render() {
        var q6, B6;
        if (this.closed || this.hiddenNow()) return A;
        const t3 = this.c, e5 = V5(), i5 = xt4(u6(t3.sticky_days, 7)), a3 = Q4(), n5 = wt2(), l5 = yt2();
        let o7 = null, g3 = -1;
        for (const d5 of st5(t3.rules)) {
          let z6 = 0, T5 = true;
          const A6 = (P6, at6) => {
            P6 && P6 !== "any" && (at6 ? z6++ : T5 = false);
          };
          A6(p5(d5.src, "any"), p5(d5.src) === i5.src), A6(p5(d5.device, "any"), p5(d5.device) === a3 || p5(d5.device) === vt4()), A6(p5(d5.time, "any"), p5(d5.time) === n5);
          const N7 = p5(d5.visitor, "any");
          A6(N7, N7 === l5 || N7 === "cart" && this.hasCart), T5 && z6 > g3 && (g3 = z6, o7 = d5);
        }
        let s4 = o7 ? b5(o7.message) : "";
        const v6 = o7 ? b5(o7.emoji) : "";
        if (!s4 && h6(t3.auto_messages, true)) {
          const d5 = gt4();
          this.hasCart && h6(t3.cart_reminder, true) ? s4 = x6("\u{1F6D2} \u0633\u0644\u062A\u0643 \u0645\u062D\u0641\u0648\u0638\u0629\u060C \u0643\u0645\u0651\u0644 \u0637\u0644\u0628\u0643 \u0645\u062A\u0649 \u0645\u0627 \u062A\u0628\u064A", "\u{1F6D2} Your cart is saved, check out anytime") : s4 = ((q6 = Y5[i5.src]) == null ? void 0 : q6[e5 ? 1 : 0]) || (((B6 = Y5[l5]) == null ? void 0 : B6[e5 ? 1 : 0]) ?? ""), d5 && s4 && (s4 = s4.replace(/^(\S+)\s/, `$1 ${e5 ? d5 + "," : "\u064A\u0627 " + d5 + "\u060C"} `));
        }
        if (s4 || (s4 = b5(t3.fallback)), !s4) return A;
        const m4 = String((o7 == null ? void 0 : o7.coupon) || t3.coupon || ""), _4 = String((o7 == null ? void 0 : o7.link) || t3.link || ""), Z6 = b5(o7 == null ? void 0 : o7.link_text) || b5(t3.link_text, x6("\u062A\u0633\u0648\u0651\u0642 \u0627\u0644\u0622\u0646", "Shop now")), R8 = String((o7 == null ? void 0 : o7.bg) || t3.bar_bg || ""), j5 = String(t3.bar_text || ""), tt6 = p5(t3.position, "static"), et6 = h6(t3.marquee, false), rt6 = () => {
          this.closed = true, $4((d5) => {
            d5.dismissed[String(t3.s_anchor || "bar")] = Date.now();
          });
        }, L6 = b2`${v6 ? b2`<span class="em">${v6}</span>` : ""}<span>${s4}</span>
      ${m4 ? b2`<button class="code" @click=${() => {
          var d5;
          (d5 = navigator.clipboard) == null || d5.writeText(m4), this.copied = true, setTimeout(() => this.copied = false, 1500);
        }}>${this.copied ? "\u2713" : m4}</button>` : ""}
      ${_4 ? b2`<a href=${_4}>${Z6} ${e5 ? "\u2192" : "\u2190"}</a>` : ""}`;
        return b2`<div class="bar pos-${tt6}" role="status" style=${this.vars(`${R8 ? `--barbg:${R8};` : ""}${j5 ? `--barfg:${j5};` : ""}--spd:${u6(t3.speed, 18)}s;--mqx:${document.documentElement.dir === "ltr" ? "-100%" : "100%"}`)}>
      ${et6 ? b2`<div class="mq"><span>${L6}</span></div>` : L6}
      ${h6(t3.dismissible, true) ? b2`<button class="x" aria-label=${x6("\u0625\u063A\u0644\u0627\u0642", "Close")} @click=${rt6}>×</button>` : ""}</div>`;
      }
    };
    E6.styles = [y6.base, i`
    .bar { display: flex; gap: 12px; align-items: center; justify-content: center; padding: 11px 44px; min-height: 46px; background: var(--barbg, var(--A)); color: var(--barfg, #fff); font-weight: 600; font-size: 14px; position: relative; text-align: center; flex-wrap: wrap; }
    .pos-sticky { position: sticky; top: 0; z-index: 50; } .pos-float { position: fixed; z-index: 60; inset: auto 16px 16px 16px; border-radius: 18px; box-shadow: 0 20px 50px -20px #0008; max-width: 720px; margin: 0 auto; }
    .bar a { color: inherit; font-weight: 800; } .x { position: absolute; inset-inline-end: 10px; top: 50%; translate: 0 -50%; background: none; border: 0; color: inherit; font-size: 20px; cursor: pointer; opacity: .8; }
    .code { border: 1.5px dashed currentColor; padding: 3px 10px; border-radius: 9px; background: transparent; color: inherit; font: inherit; font-weight: 800; cursor: pointer; direction: ltr; letter-spacing: .1em; }
    .mq { overflow: hidden; white-space: nowrap; width: 100%; } .mq span { display: inline-block; padding-inline-start: 100%; animation: mq var(--spd, 18s) linear infinite; } @keyframes mq { to { transform: translateX(var(--mqx, 100%)); } }
    .em { font-size: 18px; }
  `];
    w4 = E6;
    I5([
      r5()
    ], w4.prototype, "closed");
    I5([
      r5()
    ], w4.prototype, "hasCart");
    I5([
      r5()
    ], w4.prototype, "copied");
    typeof w4 < "u" && w4.registerSallaComponent("salla-baseera-welcome-bar");
  }
});

// demo/entry.js
init_lit();
i4.registerSallaComponent = function(n5) {
  if (!customElements.get(n5)) customElements.define(n5, this);
};
await Promise.resolve().then(() => (init_baseera_device(), baseera_device_exports));
await Promise.resolve().then(() => (init_baseera_for_you(), baseera_for_you_exports));
await Promise.resolve().then(() => (init_baseera_hero(), baseera_hero_exports));
await Promise.resolve().then(() => (init_baseera_lifecycle(), baseera_lifecycle_exports));
await Promise.resolve().then(() => (init_baseera_sky(), baseera_sky_exports));
await Promise.resolve().then(() => (init_baseera_welcome_bar(), baseera_welcome_bar_exports));
window.__ready = true;
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
