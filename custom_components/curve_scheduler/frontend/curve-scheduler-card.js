/* curve-scheduler-card – built from frontend/src, do not edit */
var ei=globalThis,ti=ei.ShadowRoot&&(ei.ShadyCSS===void 0||ei.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ss=Symbol(),rn=new WeakMap,bt=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==ss)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(ti&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=rn.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&rn.set(e,t))}return t}toString(){return this.cssText}},on=n=>new bt(typeof n=="string"?n:n+"",void 0,ss),V=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((i,s,r)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+n[r+1],n[0]);return new bt(e,n,ss)},an=(n,t)=>{if(ti)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),s=ei.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=e.cssText,n.appendChild(i)}},ns=ti?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return on(e)})(n):n;var{is:Kr,defineProperty:Hr,getOwnPropertyDescriptor:Ur,getOwnPropertyNames:Vr,getOwnPropertySymbols:jr,getPrototypeOf:zr}=Object,ii=globalThis,ln=ii.trustedTypes,qr=ln?ln.emptyScript:"",Yr=ii.reactiveElementPolyfillSupport,vt=(n,t)=>n,rs={toAttribute(n,t){switch(t){case Boolean:n=n?qr:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},dn=(n,t)=>!Kr(n,t),cn={attribute:!0,type:String,converter:rs,reflect:!1,useDefault:!1,hasChanged:dn};Symbol.metadata??=Symbol("metadata"),ii.litPropertyMetadata??=new WeakMap;var ye=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=cn){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(t,i,e);s!==void 0&&Hr(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){let{get:s,set:r}=Ur(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:s,set(o){let a=s?.call(this);r?.call(this,o),this.requestUpdate(t,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??cn}static _$Ei(){if(this.hasOwnProperty(vt("elementProperties")))return;let t=zr(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(vt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(vt("properties"))){let e=this.properties,i=[...Vr(e),...jr(e)];for(let s of i)this.createProperty(s,e[s])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,s]of e)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let s=this._$Eu(e,i);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let s of i)e.unshift(ns(s))}else t!==void 0&&e.push(ns(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return an(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(s!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:rs).toAttribute(e,i.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){let i=this.constructor,s=i._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=i.getPropertyOptions(s),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:rs;this._$Em=s;let a=o.fromAttribute(e,r.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(t!==void 0){let o=this.constructor;if(s===!1&&(r=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??dn)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,r]of i){let{wrapped:o}=r,a=this[s];o!==!0||this._$AL.has(s)||a===void 0||this.C(s,void 0,r,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};ye.elementStyles=[],ye.shadowRootOptions={mode:"open"},ye[vt("elementProperties")]=new Map,ye[vt("finalized")]=new Map,Yr?.({ReactiveElement:ye}),(ii.reactiveElementVersions??=[]).push("2.1.2");var as=globalThis,hn=n=>n,si=as.trustedTypes,un=si?si.createPolicy("lit-html",{createHTML:n=>n}):void 0,ls="$lit$",be=`lit$${Math.random().toFixed(9).slice(2)}$`,cs="?"+be,Wr=`<${cs}>`,Ve=document,wt=()=>Ve.createComment(""),$t=n=>n===null||typeof n!="object"&&typeof n!="function",ds=Array.isArray,bn=n=>ds(n)||typeof n?.[Symbol.iterator]=="function",os=`[ 	
\f\r]`,_t=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,fn=/-->/g,pn=/>/g,He=RegExp(`>|${os}(?:([^\\s"'>=/]+)(${os}*=${os}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),mn=/'/g,gn=/"/g,vn=/^(?:script|style|textarea|title)$/i,hs=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),m=hs(1),j=hs(2),ra=hs(3),ve=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),yn=new WeakMap,Ue=Ve.createTreeWalker(Ve,129);function _n(n,t){if(!ds(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return un!==void 0?un.createHTML(t):t}var wn=(n,t)=>{let e=n.length-1,i=[],s,r=t===2?"<svg>":t===3?"<math>":"",o=_t;for(let a=0;a<e;a++){let l=n[a],c,u,d=-1,h=0;for(;h<l.length&&(o.lastIndex=h,u=o.exec(l),u!==null);)h=o.lastIndex,o===_t?u[1]==="!--"?o=fn:u[1]!==void 0?o=pn:u[2]!==void 0?(vn.test(u[2])&&(s=RegExp("</"+u[2],"g")),o=He):u[3]!==void 0&&(o=He):o===He?u[0]===">"?(o=s??_t,d=-1):u[1]===void 0?d=-2:(d=o.lastIndex-u[2].length,c=u[1],o=u[3]===void 0?He:u[3]==='"'?gn:mn):o===gn||o===mn?o=He:o===fn||o===pn?o=_t:(o=He,s=void 0);let p=o===He&&n[a+1].startsWith("/>")?" ":"";r+=o===_t?l+Wr:d>=0?(i.push(c),l.slice(0,d)+ls+l.slice(d)+be+p):l+be+(d===-2?a:p)}return[_n(n,r+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},xt=class n{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let r=0,o=0,a=t.length-1,l=this.parts,[c,u]=wn(t,e);if(this.el=n.createElement(c,i),Ue.currentNode=this.el.content,e===2||e===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(s=Ue.nextNode())!==null&&l.length<a;){if(s.nodeType===1){if(s.hasAttributes())for(let d of s.getAttributeNames())if(d.endsWith(ls)){let h=u[o++],p=s.getAttribute(d).split(be),y=/([.?@])?(.*)/.exec(h);l.push({type:1,index:r,name:y[2],strings:p,ctor:y[1]==="."?ri:y[1]==="?"?oi:y[1]==="@"?ai:ze}),s.removeAttribute(d)}else d.startsWith(be)&&(l.push({type:6,index:r}),s.removeAttribute(d));if(vn.test(s.tagName)){let d=s.textContent.split(be),h=d.length-1;if(h>0){s.textContent=si?si.emptyScript:"";for(let p=0;p<h;p++)s.append(d[p],wt()),Ue.nextNode(),l.push({type:2,index:++r});s.append(d[h],wt())}}}else if(s.nodeType===8)if(s.data===cs)l.push({type:2,index:r});else{let d=-1;for(;(d=s.data.indexOf(be,d+1))!==-1;)l.push({type:7,index:r}),d+=be.length-1}r++}}static createElement(t,e){let i=Ve.createElement("template");return i.innerHTML=t,i}};function je(n,t,e=n,i){if(t===ve)return t;let s=i!==void 0?e._$Co?.[i]:e._$Cl,r=$t(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(n),s._$AT(n,e,i)),i!==void 0?(e._$Co??=[])[i]=s:e._$Cl=s),s!==void 0&&(t=je(n,s._$AS(n,t.values),s,i)),t}var ni=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??Ve).importNode(e,!0);Ue.currentNode=s;let r=Ue.nextNode(),o=0,a=0,l=i[0];for(;l!==void 0;){if(o===l.index){let c;l.type===2?c=new et(r,r.nextSibling,this,t):l.type===1?c=new l.ctor(r,l.name,l.strings,this,t):l.type===6&&(c=new li(r,this,t)),this._$AV.push(c),l=i[++a]}o!==l?.index&&(r=Ue.nextNode(),o++)}return Ue.currentNode=Ve,s}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},et=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=je(this,t,e),$t(t)?t===b||t==null||t===""?(this._$AH!==b&&this._$AR(),this._$AH=b):t!==this._$AH&&t!==ve&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):bn(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==b&&$t(this._$AH)?this._$AA.nextSibling.data=t:this.T(Ve.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,s=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=xt.createElement(_n(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{let r=new ni(s,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(t){let e=yn.get(t.strings);return e===void 0&&yn.set(t.strings,e=new xt(t)),e}k(t){ds(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,s=0;for(let r of t)s===e.length?e.push(i=new n(this.O(wt()),this.O(wt()),this,this.options)):i=e[s],i._$AI(r),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=hn(t).nextSibling;hn(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},ze=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=b,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=b}_$AI(t,e=this,i,s){let r=this.strings,o=!1;if(r===void 0)t=je(this,t,e,0),o=!$t(t)||t!==this._$AH&&t!==ve,o&&(this._$AH=t);else{let a=t,l,c;for(t=r[0],l=0;l<r.length-1;l++)c=je(this,a[i+l],e,l),c===ve&&(c=this._$AH[l]),o||=!$t(c)||c!==this._$AH[l],c===b?t=b:t!==b&&(t+=(c??"")+r[l+1]),this._$AH[l]=c}o&&!s&&this.j(t)}j(t){t===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},ri=class extends ze{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===b?void 0:t}},oi=class extends ze{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==b)}},ai=class extends ze{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=je(this,t,e,0)??b)===ve)return;let i=this._$AH,s=t===b&&i!==b||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==b&&(i===b||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},li=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){je(this,t)}},$n={M:ls,P:be,A:cs,C:1,L:wn,R:ni,D:bn,V:je,I:et,H:ze,N:oi,U:ai,B:ri,F:li},Gr=as.litHtmlPolyfillSupport;Gr?.(xt,et),(as.litHtmlVersions??=[]).push("3.3.3");var xn=(n,t,e)=>{let i=e?.renderBefore??t,s=i._$litPart$;if(s===void 0){let r=e?.renderBefore??null;i._$litPart$=s=new et(t.insertBefore(wt(),r),r,void 0,e??{})}return s._$AI(n),s};var us=globalThis,B=class extends ye{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=xn(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ve}};B._$litElement$=!0,B.finalized=!0,us.litElementHydrateSupport?.({LitElement:B});var Jr=us.litElementPolyfillSupport;Jr?.({LitElement:B});(us.litElementVersions??=[]).push("4.2.2");var tt=n=>n.callWS({type:"curve_scheduler/list"}),kn=(n,t,e)=>n.callWS({type:"curve_scheduler/clone",entry_id:t,name:e});var ci=(n,t,e,i)=>n.callWS({type:"curve_scheduler/save",entry_id:t,revision:e,schedule:i}),Sn=(n,t,e)=>n.connection.subscribeMessage(e,{type:"curve_scheduler/subscribe",entry_id:t}),An=(n,t,e,i,s)=>n.callWS({type:"curve_scheduler/holidays",entry_id:t,start:e,end:i,...s?{source:s}:{}}),En=(n,t,e)=>e===null?n.callService("curve_scheduler","clear_override",{config_entry_id:t}):n.callService("curve_scheduler","set_override",{config_entry_id:t,profile:e}),Tn=(n,t,e,i,s,r)=>n.callService("curve_scheduler","add_exception",{config_entry_id:t,from:e,to:i,profile:s,note:r});function Xr(n){if(!Number.isFinite(n)||n<=0)return 1;let t=n.toFixed(6).replace(/0+$/,"").replace(/\.$/,""),e=t.indexOf(".");return e<0?0:t.length-e-1}function Ce(n,t,e){let i=Xr(t);return new Intl.NumberFormat(e,{minimumFractionDigits:0,maximumFractionDigits:i}).format(n)}function Ne(n,t,e,i){let s=Ce(n,t,i);return e?`${s}\xA0${e}`:s}function fs(n){let t=n.trim().replace(/\s/g,"").replace(",",".");return t===""||!/^-?\d*(\.\d*)?$/.test(t)?Number.NaN:Number(t)}function ps(n,t,e=5){let i=t-n;if(i<=0)return[n];let s=i/e,r=10**Math.floor(Math.log10(s)),o=[1,2,2.5,5,10].map(c=>c*r),a=o.find(c=>c>=s)??o[o.length-1],l=[];for(let c=Math.ceil(n/a)*a;c<=t+1e-9;c+=a)l.push(Math.round(c*1e6)/1e6);return l}function di(n,t,e=0){if(!Number.isFinite(n)||!Number.isFinite(t)||t<=n)return[];if(!(e>0)||!Number.isFinite(e))return ps(n,t);let i=Math.min(101,Math.floor((t-n)/e+1e-9)+1);return Array.from({length:i},(s,r)=>Number((n+r*e).toPrecision(12)))}var hi={"panel.instance":"Curve","panel.refresh":"Refresh list","panel.add":"Add curve","panel.clone":"Clone curve","panel.copy_suffix":"copy","panel.clone_name":"Clone name","panel.clone_hint":"Copies saved configuration, plans, activations and exceptions. The target is retained; the clone starts disabled with no manual override.","panel.clone_cancel":"Cancel","panel.cloning":"Cloning\u2026","panel.clone_failed":"Could not clone curve: {message}","panel.settings":"Curve settings","panel.empty":"No curves are loaded. Add a Curve Scheduler instance to get started.","panel.not_found":"This curve is not loaded. Choose another curve or refresh the list.","card.name":"Curve Schedule","card.description":"Shows the active plan and lets everyone edit the curves.","card.loading":"Loading\u2026","card.no_instance":"No time profile has been set up yet.","card.not_found":"This time profile no longer exists. Please choose another one in the card settings.","card.connection_error":"Connection problem: {message}","today.title":"Active plan: {profile}","today.now":"now {value}","today.next":"from {time} \u2192 {value}","today.disabled":"Paused \u2013 nothing is sent to the device.","today.target_paused":"This plan leaves the device unchanged. Curve values continue updating.","today.unavailable":"The device is not reachable right now.","today.reason.weekday":"weekly plan","today.reason.holiday":"holiday","today.reason.condition":"activation condition","today.reason.fallback":"No activation matched \u2014 using the configured fallback plan","today.reason.exception":"exception","today.reason.override":"chosen by hand","today.mode":"Mode","today.mode.auto":"Automatic","today.until":"until {time}","today.add_holiday":"Add exception","today.edit":"Edit","today.close_editor":"Close editor","holiday.title":"Add exception","holiday.from":"From","holiday.to":"To","holiday.profile":"Plan during this time","holiday.note":"Note","holiday.note_default":"Exception","holiday.save":"Add","holiday.cancel":"Cancel","holiday.added":"Exception added.","editor.tab.profiles":"Plans","editor.tab.week":"Activations","editor.tab.exceptions":"Exceptions","editor.save":"Save","editor.discard":"Discard","editor.undo":"Undo","editor.redo":"Redo","editor.saved":"Saved.","editor.saving":"Saving\u2026","editor.unsaved":"You have unsaved changes.","editor.confirm_leave":"You have unsaved changes. Discard them?","editor.confirm_discard":"Discard all changes?","editor.conflict":"Changed in the meantime \u2013 reload?","editor.reload":"Reload","editor.fix_errors":"Please fix the marked problems before saving.","profiles.add":"New plan","profiles.new_name":"New plan","profiles.name":"Name","profiles.color":"Color","profiles.apply_target":"Apply target values","profiles.duplicate":"Duplicate","profiles.delete":"Delete plan","profiles.copy_suffix":"(copy)","profiles.confirm_delete":'Delete the plan "{name}"?',"profiles.in_use":'"{name}" cannot be deleted because it is still used: {usages}. Choose another plan there first.',"profiles.last":"The last plan cannot be deleted.","profiles.copy_from":"Copy curve from","profiles.copy":"Copy","profiles.confirm_copy":'Replace all points of "{target}" with those of "{source}"?',"profiles.snap":"Snap to","profiles.snap_minutes":"{minutes} min","profiles.hint":"Tap the line to add a point. Drag points to move them.","profiles.continues":"continues into the next day","point.selected":"Selected point","point.time":"Time","point.value":"Temperature","point.value_generic":"Value","point.delete":"Delete point","point.add":"+ Point","point.minus":"Lower","point.plus":"Higher","point.table":"All points","point.full":"A plan can have at most {max} points.","point.min":"A plan needs at least one point.","point.taken":"There is already a point at {time}.","week.title":"Which plan applies on which day?","week.holiday":"On holidays:","week.no_holiday_source":"No holiday calendar is set up. An administrator can add one in the integration settings.","week.preview":"Month overview","week.prev_month":"Previous month","week.next_month":"Next month","week.legend_holiday":"holiday","week.legend_exception":"exception","week.day.mon":"Monday","week.day.tue":"Tuesday","week.day.wed":"Wednesday","week.day.thu":"Thursday","week.day.fri":"Friday","week.day.sat":"Saturday","week.day.sun":"Sunday","exceptions.title":"Exceptions","exceptions.empty":"No exceptions yet.","exceptions.add":"+ Exception","exceptions.from":"From","exceptions.to":"To","exceptions.profile":"Plan","exceptions.note":"Note","exceptions.delete":"Delete","exceptions.past":"over","exceptions.active":"today","exceptions.remove_past":"Remove past entries","exceptions.auto_cleanup":"Remove past entries automatically","error.too_few_points":"At least {min} point is needed.","error.too_many_points":"At most {max} points are allowed.","error.invalid_time":"The time {time} is not valid.","error.time_not_on_grid":"Times must be on a {grid} minute step ({time}).","error.duplicate_time":"There are two points at {time}.","error.times_not_sorted":"The points are not in time order ({time}).","error.invalid_value":"Please enter a number ({time}).","error.value_out_of_range":"{value} at {time} is outside {min} \u2026 {max}.","error.no_profiles":"At least one plan is needed.","error.too_many_profiles":"At most {max} plans are allowed.","error.invalid_profile_id":"Invalid plan.","error.empty_name":"Please enter a name.","error.name_too_long":"The name is too long (at most {max} characters).","error.reserved_name":'"{name}" cannot be used as a name.',"error.duplicate_name":'The name "{name}" is used twice.',"error.invalid_color":"Please choose a color.","error.unknown_profile":"The chosen plan does not exist.","error.invalid_date":"Please enter a valid date.","error.date_range_reversed":"The end is before the start.","error.note_too_long":"The note is too long (at most {max} characters).","error.too_many_exceptions":"At most {max} exceptions are allowed.","error.profile_in_use":'"{name}" is still used: {usages}.',"error.invalid_format":"Invalid data.","error.invalid_condition":"Check the condition: {detail}","error.invalid_anchor":"Choose a valid datetime source and one local anchor for each partner. Anchors cannot follow other anchors.","error.unknown":"Problem: {code}","usage.holiday_profile":"holidays","usage.fallback_profile":"fallback plan","usage.exception":"exception {number}","usage.activation":"activation {number}","error.invalid_curve":"Check plan points: use 1\u201348 points within the input and output limits.","error.invalid_x":"Use ascending, unique input values within the axis limits.","config.instance":"Time profile","config.view":"View","config.view.compact":"Compact (active plan, editor on demand)","config.editor_mode":"Editor","config.editor.hidden":"Hidden","config.editor.button":"Open with Edit button","config.editor.always":"Always open","config.show_title":"Show title","config.show_summary":"Show plan and current/next value","config.show_reason":"Show plan selection reason","config.show_input":"Show input and axis details","config.show_offset":"Show offset information","config.show_legend":"Show graph legend","config.show_clear_offset":"Show clear offset button at top","config.view.full":"Full (editor always open)","config.view.graph":"Graph only (no controls)","config.show_edit":"Show editor and Edit button","config.show_controls":"Show controls (mode and buttons)","config.allow_edit":"Allow editing for users without admin rights","config.title":"Title (optional)"},Qr={"panel.instance":"Kurve","panel.refresh":"Liste aktualisieren","panel.add":"Kurve hinzuf\xFCgen","panel.clone":"Kurve klonen","panel.copy_suffix":"Kopie","panel.clone_name":"Name der Kopie","panel.clone_hint":"Kopiert gespeicherte Einstellungen, Pl\xE4ne, Aktivierungen und Ausnahmen. Das Ziel bleibt erhalten; die Kopie startet deaktiviert und ohne manuelle \xDCbersteuerung.","panel.clone_cancel":"Abbrechen","panel.cloning":"Wird geklont\u2026","panel.clone_failed":"Kurve konnte nicht geklont werden: {message}","panel.settings":"Kurveneinstellungen","panel.empty":"Keine Kurven geladen. Zuerst eine Curve-Scheduler-Instanz hinzuf\xFCgen.","panel.not_found":"Diese Kurve ist nicht geladen. Eine andere w\xE4hlen oder die Liste aktualisieren.","card.name":"Curve Schedule","card.description":"Zeigt den aktiven Plan und l\xE4sst alle die Kurven bearbeiten.","card.loading":"Wird geladen \u2026","card.no_instance":"Es wurde noch kein Zeitprofil eingerichtet.","card.not_found":"Dieses Zeitprofil gibt es nicht mehr. Bitte in den Karteneinstellungen ein anderes w\xE4hlen.","card.connection_error":"Verbindungsproblem: {message}","today.title":"Aktiver Plan: {profile}","today.now":"jetzt {value}","today.next":"ab {time} \u2192 {value}","today.disabled":"Pausiert \u2013 es wird nichts an das Ger\xE4t gesendet.","today.target_paused":"Dieser Plan l\xE4sst das Ger\xE4t unver\xE4ndert. Die Kurvenwerte werden weiter berechnet.","today.unavailable":"Das Ger\xE4t ist gerade nicht erreichbar.","today.reason.weekday":"Aktivierungen","today.reason.holiday":"Feiertag","today.reason.condition":"Aktivierungsbedingung","today.reason.fallback":"Keine Aktivierung passt \u2014 R\xFCckfallplan wird verwendet","today.reason.exception":"Ausnahme","today.reason.override":"von Hand gew\xE4hlt","today.mode":"Modus","today.mode.auto":"Automatik","today.until":"bis {time}","today.add_holiday":"Ausnahme hinzuf\xFCgen","today.edit":"Bearbeiten","today.close_editor":"Editor schlie\xDFen","holiday.title":"Ausnahme hinzuf\xFCgen","holiday.from":"Von","holiday.to":"Bis","holiday.profile":"Plan in dieser Zeit","holiday.note":"Notiz","holiday.note_default":"Ausnahme","holiday.save":"Eintragen","holiday.cancel":"Abbrechen","holiday.added":"Ausnahme hinzugef\xFCgt.","editor.tab.profiles":"Pl\xE4ne","editor.tab.week":"Aktivierungen","editor.tab.exceptions":"Ausnahmen","editor.save":"Speichern","editor.discard":"Verwerfen","editor.undo":"R\xFCckg\xE4ngig","editor.redo":"Wiederholen","editor.saved":"Gespeichert.","editor.saving":"Wird gespeichert \u2026","editor.unsaved":"Es gibt ungespeicherte \xC4nderungen.","editor.confirm_leave":"Es gibt ungespeicherte \xC4nderungen. Verwerfen?","editor.confirm_discard":"Alle \xC4nderungen verwerfen?","editor.conflict":"Wurde inzwischen ge\xE4ndert \u2013 neu laden?","editor.reload":"Neu laden","editor.fix_errors":"Bitte vor dem Speichern die markierten Probleme beheben.","profiles.add":"Neuer Plan","profiles.new_name":"Neuer Plan","profiles.name":"Name","profiles.color":"Farbe","profiles.apply_target":"Zielwerte anwenden","profiles.duplicate":"Duplizieren","profiles.delete":"Plan l\xF6schen","profiles.copy_suffix":"(Kopie)","profiles.confirm_delete":"Den Plan \u201E{name}\u201C l\xF6schen?","profiles.in_use":"\u201E{name}\u201C kann nicht gel\xF6scht werden, weil er noch verwendet wird: {usages}. Bitte dort zuerst einen anderen Plan w\xE4hlen.","profiles.last":"Der letzte Plan kann nicht gel\xF6scht werden.","profiles.copy_from":"Kurve kopieren von","profiles.copy":"Kopieren","profiles.confirm_copy":"Alle Punkte von \u201E{target}\u201C durch die von \u201E{source}\u201C ersetzen?","profiles.snap":"Einrasten auf","profiles.snap_minutes":"{minutes} Min.","profiles.hint":"Auf die Linie tippen f\xFCgt einen Punkt hinzu. Punkte lassen sich verschieben.","profiles.continues":"geht in den n\xE4chsten Tag \xFCber","point.selected":"Ausgew\xE4hlter Punkt","point.time":"Uhrzeit","point.value":"Temperatur","point.value_generic":"Wert","point.delete":"Punkt l\xF6schen","point.add":"+ Punkt","point.minus":"Niedriger","point.plus":"H\xF6her","point.table":"Alle Punkte","point.full":"Ein Plan kann h\xF6chstens {max} Punkte haben.","point.min":"Ein Plan braucht mindestens einen Punkt.","point.taken":"Um {time} gibt es schon einen Punkt.","week.title":"Welcher Plan gilt an welchem Tag?","week.holiday":"An Feiertagen gilt:","week.no_holiday_source":"Es ist kein Feiertagskalender eingerichtet. Ein Administrator kann ihn in den Einstellungen der Integration hinzuf\xFCgen.","week.preview":"Monats\xFCbersicht","week.prev_month":"Vorheriger Monat","week.next_month":"N\xE4chster Monat","week.legend_holiday":"Feiertag","week.legend_exception":"Ausnahme","week.day.mon":"Montag","week.day.tue":"Dienstag","week.day.wed":"Mittwoch","week.day.thu":"Donnerstag","week.day.fri":"Freitag","week.day.sat":"Samstag","week.day.sun":"Sonntag","exceptions.title":"Ausnahmen","exceptions.empty":"Noch keine Ausnahmen.","exceptions.add":"+ Ausnahme","exceptions.from":"Von","exceptions.to":"Bis","exceptions.profile":"Plan","exceptions.note":"Notiz","exceptions.delete":"L\xF6schen","exceptions.past":"vorbei","exceptions.active":"heute","exceptions.remove_past":"Vergangene entfernen","exceptions.auto_cleanup":"Vergangene automatisch entfernen","error.too_few_points":"Es wird mindestens {min} Punkt ben\xF6tigt.","error.too_many_points":"H\xF6chstens {max} Punkte sind erlaubt.","error.invalid_time":"Die Uhrzeit {time} ist ung\xFCltig.","error.time_not_on_grid":"Uhrzeiten m\xFCssen auf {grid} Minuten genau sein ({time}).","error.duplicate_time":"Um {time} gibt es zwei Punkte.","error.times_not_sorted":"Die Punkte sind nicht nach Uhrzeit sortiert ({time}).","error.invalid_value":"Bitte eine Zahl eingeben ({time}).","error.value_out_of_range":"{value} um {time} liegt au\xDFerhalb von {min} \u2026 {max}.","error.no_profiles":"Mindestens ein Plan wird ben\xF6tigt.","error.too_many_profiles":"H\xF6chstens {max} Pl\xE4ne sind erlaubt.","error.invalid_profile_id":"Ung\xFCltiger Plan.","error.empty_name":"Bitte einen Namen eingeben.","error.name_too_long":"Der Name ist zu lang (h\xF6chstens {max} Zeichen).","error.reserved_name":"\u201E{name}\u201C kann nicht als Name verwendet werden.","error.duplicate_name":"Der Name \u201E{name}\u201C ist doppelt vergeben.","error.invalid_color":"Bitte eine Farbe w\xE4hlen.","error.unknown_profile":"Der gew\xE4hlte Plan existiert nicht.","error.invalid_date":"Bitte ein g\xFCltiges Datum eingeben.","error.date_range_reversed":"Das Ende liegt vor dem Anfang.","error.note_too_long":"Die Notiz ist zu lang (h\xF6chstens {max} Zeichen).","error.too_many_exceptions":"H\xF6chstens {max} Ausnahmen sind erlaubt.","error.profile_in_use":"\u201E{name}\u201C wird noch verwendet: {usages}.","error.invalid_format":"Ung\xFCltige Daten.","error.invalid_anchor":"G\xFCltige Datum-/Zeitquelle und einen lokalen Anker pro Partner w\xE4hlen. Anker d\xFCrfen anderen Ankern nicht folgen.","error.invalid_condition":"Bedingung pr\xFCfen: {detail}","error.unknown":"Problem: {code}","usage.holiday_profile":"Feiertage","usage.fallback_profile":"R\xFCckfallplan","usage.exception":"Ausnahme {number}","usage.activation":"Aktivierung {number}","error.invalid_curve":"Planpunkte pr\xFCfen: 1\u201348 Punkte innerhalb der Ein- und Ausgangsgrenzen verwenden.","error.invalid_x":"Aufsteigende, eindeutige Eingabewerte innerhalb der Achsengrenzen verwenden.","config.instance":"Zeitprofil","config.view":"Ansicht","config.view.compact":"Kompakt (aktiver Plan, Editor bei Bedarf)","config.editor_mode":"Editor","config.editor.hidden":"Ausgeblendet","config.editor.button":"Mit Bearbeiten-Schaltfl\xE4che \xF6ffnen","config.editor.always":"Immer ge\xF6ffnet","config.show_title":"Titel anzeigen","config.show_summary":"Plan und aktuellen/n\xE4chsten Wert anzeigen","config.show_reason":"Grund der Planauswahl anzeigen","config.show_input":"Eingangs- und Achsendetails anzeigen","config.show_offset":"Versatzinformationen anzeigen","config.show_legend":"Kurvenlegende anzeigen","config.show_clear_offset":"Versatz zur\xFCcksetzen oben anzeigen","config.view.full":"Voll (Editor immer offen)","config.view.graph":"Nur Diagramm (ohne Bedienelemente)","config.show_edit":"Editor und Bearbeiten-Schaltfl\xE4che anzeigen","config.show_controls":"Bedienelemente anzeigen (Modus und Schaltfl\xE4chen)","config.allow_edit":"Bearbeiten auch ohne Admin-Rechte erlauben","config.title":"Titel (optional)"},Zr={en:hi,de:Qr};function it(n){return(n?.locale?.language??n?.language??"en").toLowerCase().startsWith("de")?"de":"en"}function W(n){let t=Zr[n]??hi;return(e,i={})=>(t[e]??hi[e]??e).replace(/\{(\w+)\}/g,(r,o)=>o in i?String(i[o]):`{${o}}`)}function Pn(n){return n in hi}var eo=["step","linear","smooth","curve"];function G(n){let[t,e]=n.split(":");return Number(t)*60+Number(e)}function _e(n){let t=Math.round(n),e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function kt(n){if(n.length!==5)throw new Error(`expected 5 days, got ${n.length}`);let t=[];return n.forEach((e,i)=>{let s=(i-2)*1440;for(let[r,o]of e)t.push([r+s,o])}),t}function to(n,t){let e=n.length;if(e<2)return new Array(e).fill(0);let i=[],s=[];for(let o=0;o<e-1;o++)i.push(n[o+1]-n[o]),s.push((t[o+1]-t[o])/i[o]);let r=new Array(e).fill(0);r[0]=s[0],r[e-1]=s[e-2];for(let o=1;o<e-1;o++){let a=s[o-1],l=s[o];if(a===0||l===0||a<0!=l<0){r[o]=0;continue}let c=2*i[o]+i[o-1],u=i[o]+2*i[o-1];r[o]=(c+u)/(c/a+u/l)}return r}function io(n,t){let e=0,i=n.length-1;if(t<n[0])return-1;if(t>=n[i])return i;for(;i-e>1;){let s=Math.floor((e+i)/2);n[s]<=t?e=s:i=s}return e}var qe=class{constructor(t,e){this.mode=e;if(t.length===0)throw new Error("timeline is empty");if(!eo.includes(e))throw new Error(`unknown mode ${String(e)}`);this.xs=t.map(i=>i[0]),this.ys=t.map(i=>i[1]),this.tangents=e==="curve"?to(this.xs,this.ys):[]}at(t){let{xs:e,ys:i}=this,s=io(e,t);if(s<0)return i[0];if(s>=e.length-1)return i[i.length-1];let r=e[s],o=e[s+1],a=i[s],l=i[s+1];if(this.mode==="step")return a;let c=o-r,u=(t-r)/c;if(this.mode==="linear")return a+(l-a)*u;if(this.mode==="smooth")return a+(l-a)*(u*u*(3-2*u));let d=u*u,h=d*u,p=2*h-3*d+1,y=h-2*d+u,f=-2*h+3*d,g=h-d;return p*a+y*c*this.tangents[s]+f*l+g*c*this.tangents[s+1]}};function we(n,t){return t<=0?n:Math.round(Math.floor(n/t+.5)*t*1e6)/1e6}function D(n,t,e){return Math.max(t,Math.min(e,n))}var Cn=1,ae=48,K=5,st=20,ms=200,Ye=40,St=100,gs=2147483647,$e=["mon","tue","wed","thu","fri","sat","sun"],ui=["#e67e22","#27ae60","#2980b9","#8e44ad","#c0392b","#16a085","#f1c40f","#7f8c8d"];function le(n){return n.conditions?n.conditions:n.type==="weekday"?[{condition:"curve_scheduler_weekday",days:n.days??(n.day?[n.day]:[])}]:n.type==="holiday"?[{condition:"curve_scheduler_holiday",source:n.source??""}]:n.condition?[n.condition]:[]}function fi(n){return n.enabled===!1||["curve_scheduler_weekday","curve_scheduler_month","curve_scheduler_holiday"].includes(String(n.condition))}function xe(n){return n.profile_order??Object.keys(n.profiles)}var so=/^([01]\d|2[0-3]):[0-5]\d$/,no=/^\d{4}-\d{2}-\d{2}$/,ro=/^#[0-9a-fA-F]{6}$/,oo=/^[a-z0-9_]{1,40}$/;function F(n){return JSON.parse(JSON.stringify(n))}function ys(n){return n.points.map(t=>[G(t.t),t.v])}function Nn(n){if(typeof n!="string"||!no.test(n))return!1;let t=new Date(`${n}T00:00:00Z`);return!Number.isNaN(t.getTime())&&t.toISOString().startsWith(n)}function ao(n,t,e,i){let s=[],r=(l,c,u={})=>s.push({code:l,path:c,params:u});n.length<Cn&&r("too_few_points",t,{min:Cn}),n.length>ae&&r("too_many_points",t,{max:ae});let o,a=new Set;return n.forEach((l,c)=>{let u=`${t}.${c}`;if(typeof l.t!="string"||!so.test(l.t)){r("invalid_time",u,{time:String(l.t)});return}let d=G(l.t);d%K&&r("time_not_on_grid",u,{time:l.t,grid:K}),a.has(d)?r("duplicate_time",u,{time:l.t}):o!==void 0&&d<o&&r("times_not_sorted",u,{time:l.t}),a.add(d),o=d,typeof l.v!="number"||Number.isNaN(l.v)?r("invalid_value",u,{time:l.t}):(l.v<e||l.v>i)&&r("value_out_of_range",u,{time:l.t,value:l.v,min:e,max:i})}),s}function On(n,t){let e=[],i=new Set,s=new Set(n.filter(r=>r.anchor&&r.id).map(r=>r.id));return n.forEach((r,o)=>{let a=r.id!==void 0&&(typeof r.id!="string"||!r.id||r.id.length>64||i.has(r.id));r.id&&i.add(r.id),(a||r.anchor&&(!r.id||r.partner_of!==void 0||!/^(input_datetime|datetime|sensor)\.[a-z0-9_]+$/.test(r.anchor.entity_id)||!["shortest","direct"].includes(r.anchor.shift_mode??"shortest"))||r.partner_of!==void 0&&!s.has(r.partner_of))&&e.push({code:"invalid_anchor",path:`${t}.${o}`,params:{}})}),e}function Ln(n,t,e,i){let s=[],r=(d,h,p={})=>s.push({code:d,path:h,params:p}),o=n.profiles??{},a=Object.keys(o);a.length===0&&r("no_profiles","profiles"),a.length>st&&r("too_many_profiles","profiles",{max:st});let l=new Set;for(let d of a){let h=o[d],p=`profiles.${d}`;s.push(...On(h.points??[],`${p}.points`),...On(h.curve??[],`${p}.curve`)),oo.test(d)||r("invalid_profile_id",p);for(let f of["apply_offset","apply_target"])h[f]!==void 0&&typeof h[f]!="boolean"&&r("invalid_format",`${p}.${f}`);let y=typeof h.name=="string"?h.name:"";if(!y.trim())r("empty_name",`${p}.name`);else if(y.length>Ye)r("name_too_long",`${p}.name`,{max:Ye});else{let f=y.trim().toLowerCase();f==="auto"?r("reserved_name",`${p}.name`,{name:y}):l.has(f)&&r("duplicate_name",`${p}.name`,{name:y}),l.add(f)}if((typeof h.color!="string"||!ro.test(h.color))&&r("invalid_color",`${p}.color`),i&&i.source!=="time_of_day"){let f=h.curve;(!f||f.length<1||f.length>ae||f.some((g,v)=>!Number.isFinite(g.x)||!Number.isFinite(g.v)||g.x<i.min||g.x>i.max||i.wrap&&g.x===i.max||v>0&&g.x<=f[v-1].x||g.v<t||g.v>e))&&r("invalid_curve",`${p}.curve`)}else s.push(...ao(h.points??[],`${p}.points`,t,e))}let c=(d,h)=>{(typeof d!="string"||!(d in o))&&r("unknown_profile",h,{profile:String(d)})};if(n.fallback_profile!==void 0&&c(n.fallback_profile,"fallback_profile"),n.profile_order!==void 0&&(n.profile_order.length!==Object.keys(o).length||new Set(n.profile_order).size!==n.profile_order.length||n.profile_order.some(d=>!Object.hasOwn(o,d)))&&r("invalid_format","profile_order"),n.activations)n.activations.length>ms&&r("invalid_format","activations"),n.activations.forEach((d,h)=>{if(c(d.profile,`activations.${h}.profile`),d.delay!==void 0&&(!Number.isInteger(d.delay)||d.delay<0||d.delay>gs)&&r("invalid_format",`activations.${h}.delay`),d.conditions!==void 0){(!d.conditions.length||d.conditions.some(y=>!y||typeof y!="object"||Array.isArray(y)))&&r("invalid_format",`activations.${h}.conditions`);return}let p=d.days??[d.day];if(d.type==="condition"){(!d.condition||typeof d.condition!="object"||Array.isArray(d.condition))&&r("invalid_format",`activations.${h}.condition`);return}(d.type==="weekday"?!Array.isArray(p)||!p.length||p.some(y=>!$e.includes(y))||new Set(p).size!==p.length:d.type!=="holiday"||!/^(calendar|binary_sensor)\.[a-z0-9_]+$/.test(d.source??""))&&r("invalid_format",`activations.${h}`)});else{for(let d of $e)c(n.week?.[d],`week.${d}`);c(n.holiday_profile,"holiday_profile")}let u=n.exceptions??[];return u.length>ms&&r("too_many_exceptions","exceptions",{max:ms}),u.forEach((d,h)=>{let p=`exceptions.${h}`,y=Nn(d.from),f=Nn(d.to);y||r("invalid_date",`${p}.from`),f||r("invalid_date",`${p}.to`),y&&f&&d.to<d.from&&r("date_range_reversed",p),c(d.profile,`${p}.profile`),(d.note??"").length>St&&r("note_too_long",`${p}.note`,{max:St})}),s}function Mn(n,t){let e=n.activations?n.activations.flatMap((i,s)=>i.profile===t?[`activations.${s}`]:[]):$e.filter(i=>n.week[i]===t).map(i=>`week.${i}`);return n.fallback_profile===t&&e.push("fallback_profile"),!n.activations&&n.holiday_profile===t&&e.push("holiday_profile"),n.exceptions.forEach((i,s)=>{i.profile===t&&e.push(`exceptions.${s}`)}),e}function We(n){let t=n.getFullYear(),e=String(n.getMonth()+1).padStart(2,"0"),i=String(n.getDate()).padStart(2,"0");return`${t}-${e}-${i}`}function Oe(n){let[t,e,i]=n.split("-").map(Number);return new Date(t,e-1,i,12)}function pi(n,t){let e=Oe(n);return e.setDate(e.getDate()+t),We(e)}function In(n){let t=Oe(n).getDay();return $e[(t+6)%7]}function Dn(n,t,e){for(let i of n.exceptions)if(i.from<=t&&t<=i.to)return{profileId:i.profile,reason:"exception"};if(n.activations){for(let i of n.activations){let s=le(i);if(s.length&&s.every(r=>r.enabled===!1?!0:r.condition==="curve_scheduler_weekday"?Array.isArray(r.days)&&r.days.includes(In(t)):r.condition==="curve_scheduler_month"?Array.isArray(r.months)&&r.months.includes(Oe(t).getMonth()+1):r.condition==="curve_scheduler_holiday"&&typeof r.source=="string"&&e(t,r.source))){let[r]=s,o=s.length===1&&r.enabled!==!1&&r.condition==="curve_scheduler_weekday"?"weekday":s.length===1&&r.enabled!==!1&&r.condition==="curve_scheduler_holiday"?"holiday":"condition";return{profileId:i.profile,reason:o}}}return{profileId:n.fallback_profile??Object.keys(n.profiles)[0],reason:"fallback"}}return e(t)?{profileId:n.holiday_profile,reason:"holiday"}:{profileId:n.week[In(t)],reason:"weekday"}}function bs(n,t){let e=t.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,30)||"profile",i=e,s=2;for(;i in n.profiles;)i=`${e}_${s++}`;return i}function vs(n){let t=new Set(Object.values(n.profiles).map(e=>e.color.toLowerCase()));return ui.find(e=>!t.has(e))??ui[0]}function _s(n,t){let e=G(t.t),i=n.findIndex(s=>G(s.t)>e);return i<0&&(i=n.length),n.splice(i,0,t),i}function Rn(n){let t=n.map(o=>G(o.t)).sort((o,a)=>o-a);if(t.length===0)return 720;let e,i=0;for(let o=0;o<t.length;o++){let a=t[o],c=(o+1<t.length?t[o+1]:t[0]+1440)-a;c>i&&(i=c,e=a+c/2)}if(e===void 0||i<2*K)return;let s=Math.round(e/15)*15;s>=1440&&(s-=1440);let r=new Set(t);for(let o=0;o<1440;o+=K)for(let a of[1,-1]){let l=((s+a*o)%1440+1440)%1440;if(!r.has(l))return l}}var ce=V`
  :host {
    --zp-gap: 12px;
    --zp-radius: 10px;
    --zp-touch: 44px;
    color: var(--primary-text-color);
    font-family: var(--paper-font-body1_-_font-family, inherit);
  }
  button,
  .button {
    min-height: var(--zp-touch);
    min-width: var(--zp-touch);
    padding: 0 14px;
    border-radius: var(--zp-radius);
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 15px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    -webkit-tap-highlight-color: transparent;
  }
  button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  button.primary {
    background: var(--primary-color, #03a9f4);
    border-color: var(--primary-color, #03a9f4);
    color: var(--text-primary-color, #fff);
    font-weight: 500;
  }
  button.danger {
    color: var(--error-color, #db4437);
    border-color: var(--error-color, #db4437);
  }
  button.icon {
    padding: 0;
    width: var(--zp-touch);
    font-size: 20px;
  }
  button.flat {
    border-color: transparent;
    background: transparent;
  }
  input,
  select {
    min-height: var(--zp-touch);
    box-sizing: border-box;
    border-radius: var(--zp-radius);
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 16px; /* prevents zooming on iOS */
    padding: 0 10px;
    max-width: 100%;
  }
  input[type="checkbox"] {
    min-height: 0;
    width: 24px;
    height: 24px;
    accent-color: var(--primary-color);
  }
  label.field {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 13px;
    color: var(--secondary-text-color);
  }
  label.check {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: var(--zp-touch);
    cursor: pointer;
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
  .grow {
    flex: 1 1 auto;
  }
  .muted {
    color: var(--secondary-text-color);
    font-size: 13px;
  }
  .notice {
    padding: 10px 12px;
    border-radius: var(--zp-radius);
    background: rgba(127, 127, 127, 0.12);
    font-size: 14px;
  }
  .notice.error {
    background: rgba(219, 68, 55, 0.12);
    color: var(--error-color, #db4437);
  }
  .notice.warning {
    background: rgba(255, 152, 0, 0.15);
  }
  .notice.success {
    background: rgba(67, 160, 71, 0.15);
  }
  .swatch {
    display: inline-block;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex: none;
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }
`;var rt=44,lo=10,de=14,co=26,ho=120,uo=8,mi=44,At=class extends B{constructor(){super();this.tapStart=null;this.points=[],this.numericPoints=[],this.axis=null,this.context=null,this.mode="curve",this.min=20,this.max=70,this.step=.5,this.unit=null,this.language="en",this.color="var(--primary-color, #03a9f4)",this.snapMinutes=15,this.xLabelStep=0,this.yLabelStep=0,this.editable=!1,this.nowMinute=null,this.offset=0,this.nowValue=null,this.selected=null,this.height=220,this.showContinuation=!0,this._width=320,this._drag=null}connectedCallback(){super.connectedCallback(),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(e=>{let i=Math.round(e[0]?.contentRect.width??0);i>0&&i!==this._width&&(this._width=i)}),this.resizeObserver.observe(this))}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect()}willUpdate(e){(e.has("points")||e.has("numericPoints")||e.has("axis"))&&this._drag&&!this.editable&&(this._drag=null)}get domainStart(){return this.axis?.min??0}get cycleEnd(){return this.axis?.max??1440}get hasContinuation(){return this.showContinuation&&(!this.axis||this.axis.wrap)}get sourcePoints(){return this.axis?this.numericPoints:this.points}xOf(e){return"x"in e?e.x:G(e.t)}formatX(e){if(this.axis?.source==="day_of_week"){let i=Math.floor(e-1),s=new Intl.DateTimeFormat(this.language,{weekday:"short",timeZone:"UTC"}).format(new Date(Date.UTC(2024,0,1+(i%7+7)%7))),r=Math.round((e-Math.floor(e))*1440);return`${s}${i>=7?" +1":""}${r?` ${_e(r)}`:""}`}return this.axis?Ce(e,this.xLabelStep||this.axis.step,this.language):_e(e)}pointAt(e,i){return this.axis?{x:e,v:i}:{t:_e(e),v:i}}get domainEnd(){let e=(this.cycleEnd-this.domainStart)*ho/1440;return this.cycleEnd+(this.hasContinuation?e:0)}get plotWidth(){return Math.max(10,this._width-rt-lo)}get plotHeight(){return Math.max(10,this.height-de-co)}xFor(e){return rt+(e-this.domainStart)/(this.domainEnd-this.domainStart)*this.plotWidth}yFor(e){let i=this.max-this.min||1;return de+(1-(e-this.min)/i)*this.plotHeight}minuteAt(e){return this.domainStart+(e-rt)/this.plotWidth*(this.domainEnd-this.domainStart)}valueAt(e){let i=this.max-this.min||1;return this.min+(1-(e-de)/this.plotHeight)*i}get shownPoints(){return this._drag?.points??(this.displayPoints?this.displayPoints.map(([e,i])=>({x:e,v:i})):this.sourcePoints)}timeline(e,i=this.context){if(e.length===0)return null;let s=e.map(a=>[this.xOf(a),a.v]);if(this.axis){if(!this.axis.wrap)return s;let a=this.axis.max-this.axis.min;return[-2,-1,0,1,2].flatMap(l=>s.map(([c,u])=>[c+l*a,u]))}let r=i,o=r?[r[0],r[1],s,r[2],r[3]]:[s,s,s,s,s];return kt(o)}curveValue(e){let i=this.timeline(this.shownPoints);return i?new qe(i,this.mode).at(e):null}snapTime(e){if(this.axis)return this.axis.min+we(e-this.axis.min,this.axis.step);let i=Math.max(K,this.snapMinutes||K);return Math.round(e/i)*i}snapValue(e){return D(we(D(e,this.min,this.max),this.step),this.min,this.max)}timeLimits(e,i){let s=this.axis?.step??K,r=i>0?this.xOf(e[i-1])+s:this.domainStart,o=i<e.length-1?this.xOf(e[i+1])-s:this.axis?this.axis.max-(this.axis.wrap?s:0):1440-K;return[r,o]}movePoint(e,i,s,r){let[o,a]=this.timeLimits(e,i);if(o>a)return e;let l=D(this.snapTime(s),o,a),c=D(Math.round(l/K)*K,o,a),u=e.map(d=>({...d}));return u[i]={...u[i],...this.pointAt(this.axis?l:c,this.snapValue(r))},u}emitChange(e,i){this.dispatchEvent(new CustomEvent(this.axis?"numeric-points-changed":"points-changed",{detail:{points:e,selected:i},bubbles:!0,composed:!0}))}emitSelect(e){this.dispatchEvent(new CustomEvent("point-selected",{detail:{index:e},bubbles:!0,composed:!0}))}emitNotice(e){this.dispatchEvent(new CustomEvent("curve-notice",{detail:e,bubbles:!0,composed:!0}))}localPosition(e){let i=this.renderRoot.querySelector(".chart")?.getBoundingClientRect();return{x:e.clientX-(i?.left??0),y:e.clientY-(i?.top??0)}}addPointAt(e){if(!this.editable)return;let i=this.snapTime(this.minuteAt(e));if(i<this.domainStart||(this.axis&&!this.axis.wrap?i>this.domainEnd:i>=(this.axis?.max??1440)))return;let s=this.sourcePoints.findIndex(c=>this.xOf(c)===i);if(s>=0){this.emitSelect(s),this.emitNotice({key:"point.taken",params:{time:this.formatX(i)}});return}if(this.sourcePoints.length>=ae){this.emitNotice({key:"point.full",params:{max:ae}});return}let r=this.curveValue(i),o=this.snapValue(r??(this.min+this.max)/2),a=this.sourcePoints.map(c=>({...c})),l=a.findIndex(c=>this.xOf(c)>i);l<0&&(l=a.length),a.splice(l,0,this.pointAt(i,o)),this.emitChange(a,l)}onChartPointerDown(e){if(!this.editable||e.button>0)return;let{x:i,y:s}=this.localPosition(e);this.tapStart={x:i,y:s,pointerId:e.pointerId}}onChartPointerUp(e){let i=this.tapStart;if(this.tapStart=null,!i||i.pointerId!==e.pointerId||this._drag)return;let{x:s,y:r}=this.localPosition(e);Math.hypot(s-i.x,r-i.y)>uo||this.addPointAt(s)}onChartPointerCancel(){this.tapStart=null}onHandlePointerDown(e,i){if(!this.editable)return;e.stopPropagation(),e.preventDefault();let s=e.currentTarget;s.setPointerCapture?.(e.pointerId),s.focus?.({preventScroll:!0});let{x:r,y:o}=this.localPosition(e);this._drag={index:i,pointerId:e.pointerId,startX:r,startY:o,moved:!1,points:this.sourcePoints.map(a=>({...a}))},this.emitSelect(i)}onHandlePointerMove(e){let i=this._drag;if(!i||i.pointerId!==e.pointerId)return;e.preventDefault();let{x:s,y:r}=this.localPosition(e);if(!i.moved&&Math.hypot(s-i.startX,r-i.startY)<3)return;let o=this.movePoint(this.sourcePoints,i.index,this.minuteAt(s),this.valueAt(r));this._drag={...i,moved:!0,points:o}}onHandlePointerUp(e){let i=this._drag;if(!i||i.pointerId!==e.pointerId)return;this._drag=null;let s=i.points.some((r,o)=>this.xOf(r)!==this.xOf(this.sourcePoints[o])||r.v!==this.sourcePoints[o].v);i.moved&&s&&this.emitChange(i.points,i.index)}onHandlePointerCancel(){this._drag=null}onHandleKeyDown(e,i){if(!this.editable)return;let s=this.sourcePoints[i],r=this.xOf(s),o=s.v,a=this.axis?.step??Math.max(K,this.snapMinutes);switch(e.key){case"ArrowLeft":r-=a;break;case"ArrowRight":r+=a;break;case"ArrowUp":o+=this.step;break;case"ArrowDown":o-=this.step;break;default:return}e.preventDefault(),this.emitChange(this.movePoint(this.sourcePoints,i,r,o),i)}curvePath(e,i,s,r=!1,o=this.context){let a=this.timeline(e,o);if(!a)return"";let l=new qe(a,this.mode),c=Math.max(24,Math.round(this.plotWidth/2)),u=(s-i)/c,d=[],h=null,p=Array.from({length:c+1},(y,f)=>i+f*u);this.axis&&p.push(...a.flatMap(([y])=>[y-(s-i)*1e-9,y]).filter(y=>y>=i&&y<=s));for(let[y,f]of[...new Set(p)].sort((g,v)=>g-v).entries()){let g=D(l.at(f),this.min,this.max),v=r?D(g+this.offset,this.min,this.max):g,_=this.xFor(f).toFixed(1),x=this.yFor(v).toFixed(1);this.mode==="step"&&h!==null&&v!==h&&d.push(`L${_},${this.yFor(h).toFixed(1)}`),d.push(`${y===0?"M":"L"}${_},${x}`),h=v}return d.join("")}renderGrid(){let e=this.yLabelStep>0?di(this.min,this.max,this.yLabelStep):ps(this.min,this.max,this.height<180?3:5),i=this._width<420,s=this.axis?.source==="day_of_week"&&!this.xLabelStep&&this.axis.max-this.axis.min<=8?Array.from({length:Math.floor(this.axis.max)-Math.ceil(this.axis.min)+1},(o,a)=>Math.ceil(this.axis.min)+a):this.axis?di(this.axis.min,this.axis.max,this.xLabelStep):this.xLabelStep>0?di(0,1440,this.xLabelStep):(i?[0,6,12,18,24]:[0,3,6,9,12,15,18,21,24]).map(o=>o*60),r=de+this.plotHeight;return j`
      ${e.map(o=>j`
          <line class="grid" x1=${rt} x2=${this.xFor(this.domainEnd)}
            y1=${this.yFor(o)} y2=${this.yFor(o)}></line>
          <text class="label y" x=${rt-6} y=${this.yFor(o)+4}>${Ne(o,this.yLabelStep||.1,null,this.language)}</text>`)}
      ${s.map(o=>j`
          <line class="grid" x1=${this.xFor(o)} x2=${this.xFor(o)}
            y1=${de} y2=${r}></line>
          <text class="label x" style=${o===this.domainStart?"text-anchor:start":o===this.cycleEnd?"text-anchor:end":""} x=${this.xFor(o)} y=${r+17}>${this.axis?this.formatX(o):this.xLabelStep>0?_e(o):o/60}</text>`)}
      ${this.hasContinuation?j`<rect class="next-day" x=${this.xFor(this.cycleEnd)} y=${de}
              width=${this.xFor(this.domainEnd)-this.xFor(this.cycleEnd)}
              height=${this.plotHeight}></rect>
              <text class="label" x=${this.xFor((this.cycleEnd+this.domainEnd)/2)}
                y=${de+12}>+1</text>`:b}
    `}renderNow(){if(this.nowMinute===null)return b;let e=this.xFor(this.nowMinute);return j`
      <line class="now" x1=${e} x2=${e} y1=${de} y2=${de+this.plotHeight}></line>
      ${this.nowValue!==null?j`<circle class="now-dot" cx=${e} cy=${this.yFor(this.offset!==0?D(we(D(we(D(this.nowValue,this.min,this.max),this.step)+this.offset,this.min,this.max),this.step),this.min,this.max):D(this.nowValue,this.min,this.max))} r="6"></circle>`:b}
    `}renderHandles(e){let i=this._drag;return e.map((s,r)=>{let o=this.xOf(s),a=this.xFor(o),l=this.yFor(D(s.v,this.min,this.max)),c=r===this.selected,u=`${this.formatX(this.xOf(s))} \xB7 ${Ne(s.v,this.step,this.unit,this.language)}`;return m`
        <div
          class="handle ${c?"selected":""} ${i?.index===r?"dragging":""}"
          style="transform: translate(${a-mi/2}px, ${l-mi/2}px)"
          role="slider"
          tabindex=${this.editable?0:-1}
          aria-label=${u}
          aria-valuemin=${this.min}
          aria-valuemax=${this.max}
          aria-valuenow=${s.v}
          aria-valuetext=${u}
          data-index=${r}
          @pointerdown=${d=>this.onHandlePointerDown(d,r)}
          @pointermove=${d=>this.onHandlePointerMove(d)}
          @pointerup=${d=>this.onHandlePointerUp(d)}
          @pointercancel=${()=>this.onHandlePointerCancel()}
          @lostpointercapture=${d=>this.onHandlePointerUp(d)}
          @keydown=${d=>this.onHandleKeyDown(d,r)}
          @click=${d=>{d.stopPropagation(),this.emitSelect(r)}}
        >
          <span class="dot" style="border-color: ${this.color}"></span>
        </div>
      `})}renderTooltip(){let e=this._drag;if(!e?.moved)return b;let i=e.points[e.index],s=D(this.xFor(this.xOf(i)),50,this._width-50),r=this.yFor(i.v),o=r>48;return m`<div
      class="tooltip"
      style="left: ${s}px; top: ${o?r-40:r+26}px"
      role="status"
    >
      ${this.formatX(this.xOf(i))} · ${Ne(i.v,this.step,this.unit,this.language)}
    </div>`}renderOriginalPoints(){if(!this.referencePoints||this.editable)return b;let e=this.referencePoints,i=this.cycleEnd-this.domainStart;return j`
      ${e.map(([s,r],o)=>{let a=this.pointPositions?.[o];if(!a||!this.displayPoints?.length||Math.abs(a[0]-s)<1e-9)return b;let l=this.sourcePoints[o],c=l?.anchor??this.sourcePoints.find(y=>y.id===l?.partner_of)?.anchor,u=a[0],h=c?.shift_mode!=="direct"&&Math.abs(u-s)>i/2?u>s?[[s,this.domainStart],[this.cycleEnd,u]]:[[s,this.cycleEnd],[this.domainStart,u]]:[[s,u]],p=this.yFor(D(r,this.min,this.max));return h.filter(([y,f])=>y!==f).map(([y,f])=>{let g=this.xFor(f),v=g-Math.sign(f-y)*4;return j`<line class="shift-connector" x1=${this.xFor(y)} x2=${g} y1=${p} y2=${p}></line>
            <path class="shift-arrow" d=${`M${v},${p-2.5} L${g},${p} L${v},${p+2.5}`}></path>`})})}
      ${e.map(([s,r])=>j`<circle class="original-marker" cx=${this.xFor(s)} cy=${this.yFor(D(r,this.min,this.max))} r="3"></circle>`)}
    `}render(){let e=this.shownPoints,i=this.curvePath(e,this.domainStart,this.cycleEnd),s=this.hasContinuation?this.curvePath(e,this.cycleEnd,this.domainEnd):"";return m`
      <div
        class="chart"
        style="height: ${this.height}px"
        @pointerdown=${this.onChartPointerDown}
        @pointerup=${this.onChartPointerUp}
        @pointercancel=${this.onChartPointerCancel}
      >
        <svg
          width=${this._width}
          height=${this.height}
          viewBox="0 0 ${this._width} ${this.height}"
          role="img"
          aria-hidden="true"
        >
          ${this.renderGrid()}
          ${this.referencePoints?j`<path class="curve original-curve" d=${this.curvePath(this.referencePoints.map(([r,o])=>({x:r,v:o})),this.domainStart,this.domainEnd,!1,this.referenceContext??null)} style="stroke: var(--secondary-text-color, #888); opacity: .65"><title>${this.language.startsWith("de")?"Gespeicherte Originalkurve":"Saved original curve"}</title></path>`:b}
          ${this.renderOriginalPoints()}
          <path class="curve" d=${i} style="stroke: ${this.color}"></path>
          ${s?j`<path class="curve continuation" d=${s} style="stroke: ${this.color}"></path>`:b}
          ${this.offset!==0?j`<path class="curve offset-curve" d=${this.curvePath(e,this.domainStart,this.axis?.max??1440,!0)} style=${`stroke: ${this.referencePoints?this.color:"var(--secondary-text-color, #888)"}; stroke-dasharray: 7 4`}><title>${this.language.startsWith("de")?"Kurvenwert mit Versatz":"Curve value with offset"}</title></path>`:b}
          ${this.renderNow()}
          ${this._drag?j`
            <line class="guide" x1=${rt} x2=${this.xFor(this.xOf(e[this._drag.index]))} y1=${this.yFor(e[this._drag.index].v)} y2=${this.yFor(e[this._drag.index].v)}></line>
            <line class="guide" x1=${this.xFor(this.xOf(e[this._drag.index]))} x2=${this.xFor(this.xOf(e[this._drag.index]))} y1=${this.yFor(e[this._drag.index].v)} y2=${de+this.plotHeight}></line>
          `:b}
          ${this.editable?b:e.map(r=>j`<circle class="marker" cx=${this.xFor(this.xOf(r))}
                    cy=${this.yFor(D(r.v,this.min,this.max))} r="3"
                    style="fill: ${this.color}"></circle>`)}
        </svg>
        ${this.editable?this.renderHandles(e):b} ${this.renderTooltip()}
      </div>
      ${this.showLegend?m`<div class="legend" role="list" aria-label=${this.language.startsWith("de")?"Kurvenlegende":"Curve legend"}>
        ${this.referencePoints?.length?m`<span role="listitem"><i style="border-color:var(--secondary-text-color, #888);opacity:.65"></i>${this.language.startsWith("de")?"Original":"Raw"}</span>`:b}
        ${e.length?m`<span role="listitem"><i style=${`border-color:${this.color}`}></i>${this.referencePoints?this.language.startsWith("de")?"Verschoben":"Shifted":this.language.startsWith("de")?"Original":"Raw"}</span>`:b}
        ${e.length&&this.offset!==0?m`<span role="listitem"><i style=${`border-color:${this.referencePoints?this.color:"var(--secondary-text-color, #888)"};border-top-style:dashed`}></i>${this.referencePoints?this.language.startsWith("de")?"Verschoben + Versatz":"Shifted + offset":this.language.startsWith("de")?"Original + Versatz":"Raw + offset"}</span>`:b}
      </div>`:b}
    `}};At.properties={offset:{attribute:!1},showLegend:{type:Boolean},points:{attribute:!1},numericPoints:{attribute:!1},displayPoints:{attribute:!1},referencePoints:{attribute:!1},pointPositions:{attribute:!1},referenceContext:{attribute:!1},axis:{attribute:!1},context:{attribute:!1},mode:{},min:{type:Number},max:{type:Number},step:{type:Number},unit:{},language:{},color:{},snapMinutes:{type:Number,attribute:"snap-minutes"},xLabelStep:{type:Number},yLabelStep:{type:Number},editable:{type:Boolean,reflect:!0},nowMinute:{attribute:!1},nowValue:{attribute:!1},selected:{attribute:!1},height:{type:Number},showContinuation:{type:Boolean,attribute:"show-continuation"},_width:{state:!0},_drag:{state:!0}},At.styles=V`
    .original-marker { fill:var(--secondary-text-color, #888); opacity:.65; pointer-events:none; }
    .shift-arrow { fill:none; stroke:var(--secondary-text-color, #aaa); stroke-width:1; opacity:.5; pointer-events:none; }
    .shift-connector { stroke:var(--secondary-text-color, #aaa); stroke-width:1; stroke-dasharray:3 5; opacity:.5; pointer-events:none; }
    .legend { display:flex; flex-wrap:wrap; gap:6px 16px; margin:8px 0; font-size:12px; color:var(--secondary-text-color); }
    .legend span { display:inline-flex; align-items:center; gap:6px; }
    .legend i { display:inline-block; width:24px; border-top:2px solid; }
    .guide { stroke: var(--primary-color); stroke-dasharray: 4 3; stroke-width: 1; pointer-events: none; }
    :host {
      display: block;
      position: relative;
      user-select: none;
      -webkit-user-select: none;
    }
    .chart {
      position: relative;
      width: 100%;
      overflow: hidden;
      touch-action: pan-y;
    }
    svg {
      position: absolute;
      inset: 0;
      display: block;
    }
    .grid {
      stroke: var(--divider-color, rgba(127, 127, 127, 0.25));
      stroke-width: 1;
    }
    .label {
      fill: var(--secondary-text-color, #727272);
      font-size: 11px;
      font-family: inherit;
    }
    .label.y {
      text-anchor: end;
    }
    .label.x {
      text-anchor: middle;
    }
    .next-day {
      fill: var(--secondary-text-color, #727272);
      opacity: 0.08;
    }
    .curve {
      fill: none;
      stroke-width: 3;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .curve.continuation {
      stroke-dasharray: 6 6;
      opacity: 0.6;
    }
    .now {
      stroke: var(--error-color, #db4437);
      stroke-width: 2;
      stroke-dasharray: 3 3;
    }
    .now-dot {
      fill: var(--error-color, #db4437);
      stroke: var(--card-background-color, #fff);
      stroke-width: 2;
    }
    .handle {
      position: absolute;
      left: 0;
      top: 0;
      width: ${mi}px;
      height: ${mi}px;
      display: flex;
      align-items: center;
      justify-content: center;
      touch-action: none;
      cursor: grab;
      border-radius: 50%;
      outline: none;
      -webkit-tap-highlight-color: transparent;
    }
    .handle.dragging {
      cursor: grabbing;
      z-index: 2;
    }
    .dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: var(--card-background-color, #fff);
      border: 3px solid;
      box-sizing: border-box;
      transition: transform 0.1s;
    }
    .handle.selected .dot,
    .handle:focus-visible .dot {
      transform: scale(1.5);
      box-shadow: 0 0 0 4px rgba(127, 127, 127, 0.3);
    }
    @media (prefers-reduced-motion: reduce) { .dot { transition: none; } }
    .handle.dragging .dot {
      transform: scale(1.7);
    }
    .tooltip {
      position: absolute;
      transform: translateX(-50%);
      background: var(--primary-text-color, #212121);
      color: var(--card-background-color, #fff);
      padding: 4px 8px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 500;
      white-space: nowrap;
      pointer-events: none;
      z-index: 3;
    }
  `;customElements.get("curve-scheduler-curve")||customElements.define("curve-scheduler-curve",At);function gi(n,t,e,i,s){if(t===null||!n[t])return b;let r=i.startsWith("de"),o=(d,h)=>r?h:d,a=n[t],l=n.flatMap((d,h)=>d.anchor&&d.id&&h!==t?[{id:d.id,index:h}]:[]),c=d=>{let h=n.map(p=>({...p,...p.anchor?{anchor:{...p.anchor}}:{}}));d(h[t],h),s(h)},u=a.anchor?"anchor":a.partner_of?"partner":"fixed";return m`<fieldset class="anchor-controls"><legend>${o("Point","Punkt")} ${t+1} · ${o("Anchor assignment","Ankerzuordnung")}</legend>
    <label>${o("Role","Rolle")} <select aria-label=${o("Point role","Punktrolle")} .value=${u}
      @change=${d=>c((h,p)=>{let y=d.target.value;h.anchor&&p.forEach(f=>{f.partner_of===h.id&&delete f.partner_of}),delete h.anchor,delete h.partner_of,y==="anchor"&&(h.id??=crypto.randomUUID?.()??`point_${Date.now()}_${Math.random().toString(36).slice(2)}`,h.anchor={entity_id:"",shift_mode:"shortest"}),y==="partner"&&l[0]&&(h.partner_of=l[0].id)})}>
      <option value="fixed">${o("Fixed","Fest")}</option><option value="anchor">${o("Anchor","Anker")}</option>
      <option value="partner" ?disabled=${!l.length}>${o("Partner","Partner")}</option>
    </select></label>
    ${a.anchor?m`<label>${o("Datetime source","Datum-/Zeitquelle")}
      <ha-entity-picker .hass=${e} .includeDomains=${["input_datetime","datetime","sensor"]} .value=${a.anchor.entity_id}
        allow-custom-entity @value-changed=${d=>c(h=>{h.anchor.entity_id=d.detail.value??""})}></ha-entity-picker></label>
      <label>${o("Movement","Verschiebung")} <select aria-label=${o("Anchor movement","Ankerverschiebung")} .value=${a.anchor.shift_mode??"shortest"}
        @change=${d=>c(h=>{h.anchor.shift_mode=d.target.value})}>
        <option value="shortest">${o("Shortest around cycle","K\xFCrzester Weg im Zyklus")}</option>
        <option value="direct">${o("Direct difference","Direkte Differenz")}</option></select></label>`:b}
    ${a.partner_of?m`<label>${o("Follow anchor","Anker folgen")} <select aria-label=${o("Partner anchor","Partneranker")} .value=${a.partner_of}
      @change=${d=>c(h=>{h.partner_of=d.target.value})}>
      ${l.map(d=>m`<option value=${d.id}>${o("Point","Punkt")} ${d.index+1}</option>`)}</select></label>`:b}
    <p>${o("Edit saved coordinates here. Source changes move only the main graph. Removing an anchor detaches its partners.","Hier werden gespeicherte Koordinaten bearbeitet. Quellen\xE4nderungen verschieben nur die Hauptgrafik. Beim Entfernen eines Ankers werden seine Partner gel\xF6st.")}</p>
  </fieldset>`}function Et(n){let t=new Set(n.filter(e=>e.anchor).map(e=>e.id));return n.map(e=>{if(!e.partner_of||t.has(e.partner_of))return e;let i={...e};return delete i.partner_of,i})}var yi=Symbol.for("yaml.alias"),bi=Symbol.for("yaml.document"),X=Symbol.for("yaml.map"),ws=Symbol.for("yaml.pair"),Y=Symbol.for("yaml.scalar"),ke=Symbol.for("yaml.seq"),z=Symbol.for("yaml.node.type"),Q=n=>!!n&&typeof n=="object"&&n[z]===yi,Z=n=>!!n&&typeof n=="object"&&n[z]===bi,ee=n=>!!n&&typeof n=="object"&&n[z]===X,T=n=>!!n&&typeof n=="object"&&n[z]===ws,E=n=>!!n&&typeof n=="object"&&n[z]===Y,te=n=>!!n&&typeof n=="object"&&n[z]===ke;function C(n){if(n&&typeof n=="object")switch(n[z]){case X:case ke:return!0}return!1}function P(n){if(n&&typeof n=="object")switch(n[z]){case yi:case X:case Y:case ke:return!0}return!1}var vi=n=>(E(n)||C(n))&&!!n.anchor;var q=Symbol("break visit"),Bn=Symbol("skip children"),he=Symbol("remove node");function ue(n,t){let e=Fn(t);Z(n)?ot(null,n.contents,e,Object.freeze([n]))===he&&(n.contents=null):ot(null,n,e,Object.freeze([]))}ue.BREAK=q;ue.SKIP=Bn;ue.REMOVE=he;function ot(n,t,e,i){let s=Kn(n,t,e,i);if(P(s)||T(s))return Hn(n,i,s),ot(n,s,e,i);if(typeof s!="symbol"){if(C(t)){i=Object.freeze(i.concat(t));for(let r=0;r<t.items.length;++r){let o=ot(r,t.items[r],e,i);if(typeof o=="number")r=o-1;else{if(o===q)return q;o===he&&(t.items.splice(r,1),r-=1)}}}else if(T(t)){i=Object.freeze(i.concat(t));let r=ot("key",t.key,e,i);if(r===q)return q;r===he&&(t.key=null);let o=ot("value",t.value,e,i);if(o===q)return q;o===he&&(t.value=null)}}return s}async function _i(n,t){let e=Fn(t);Z(n)?await at(null,n.contents,e,Object.freeze([n]))===he&&(n.contents=null):await at(null,n,e,Object.freeze([]))}_i.BREAK=q;_i.SKIP=Bn;_i.REMOVE=he;async function at(n,t,e,i){let s=await Kn(n,t,e,i);if(P(s)||T(s))return Hn(n,i,s),at(n,s,e,i);if(typeof s!="symbol"){if(C(t)){i=Object.freeze(i.concat(t));for(let r=0;r<t.items.length;++r){let o=await at(r,t.items[r],e,i);if(typeof o=="number")r=o-1;else{if(o===q)return q;o===he&&(t.items.splice(r,1),r-=1)}}}else if(T(t)){i=Object.freeze(i.concat(t));let r=await at("key",t.key,e,i);if(r===q)return q;r===he&&(t.key=null);let o=await at("value",t.value,e,i);if(o===q)return q;o===he&&(t.value=null)}}return s}function Fn(n){return typeof n=="object"&&(n.Collection||n.Node||n.Value)?Object.assign({Alias:n.Node,Map:n.Node,Scalar:n.Node,Seq:n.Node},n.Value&&{Map:n.Value,Scalar:n.Value,Seq:n.Value},n.Collection&&{Map:n.Collection,Seq:n.Collection},n):n}function Kn(n,t,e,i){if(typeof e=="function")return e(n,t,i);if(ee(t))return e.Map?.(n,t,i);if(te(t))return e.Seq?.(n,t,i);if(T(t))return e.Pair?.(n,t,i);if(E(t))return e.Scalar?.(n,t,i);if(Q(t))return e.Alias?.(n,t,i)}function Hn(n,t,e){let i=t[t.length-1];if(C(i))i.items[n]=e;else if(T(i))n==="key"?i.key=e:i.value=e;else if(Z(i))i.contents=e;else{let s=Q(i)?"alias":"scalar";throw new Error(`Cannot replace node with ${s} parent`)}}var fo={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},po=n=>n.replace(/[!,[\]{}]/g,t=>fo[t]),fe=class n{constructor(t,e){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},n.defaultYaml,t),this.tags=Object.assign({},n.defaultTags,e)}clone(){let t=new n(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new n(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:n.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},n.defaultTags);break}return t}add(t,e){this.atNextDocument&&(this.yaml={explicit:n.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},n.defaultTags),this.atNextDocument=!1);let i=t.trim().split(/[ \t]+/),s=i.shift();switch(s){case"%TAG":{if(i.length!==2&&(e(0,"%TAG directive should contain exactly two parts"),i.length<2))return!1;let[r,o]=i;return this.tags[r]=o,!0}case"%YAML":{if(this.yaml.explicit=!0,i.length!==1)return e(0,"%YAML directive should contain exactly one part"),!1;let[r]=i;if(r==="1.1"||r==="1.2")return this.yaml.version=r,!0;{let o=/^\d+\.\d+$/.test(r);return e(6,`Unsupported YAML version ${r}`,o),!1}}default:return e(0,`Unknown directive ${s}`,!0),!1}}tagName(t,e){if(t==="!")return"!";if(t[0]!=="!")return e(`Not a valid tag: ${t}`),null;if(t[1]==="<"){let o=t.slice(2,-1);return o==="!"||o==="!!"?(e(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&e("Verbatim tags must end with a >"),o)}let[,i,s]=t.match(/^(.*!)([^!]*)$/s);s||e(`The ${t} tag has no suffix`);let r=this.tags[i];if(r)try{return r+decodeURIComponent(s)}catch(o){return e(String(o)),null}return i==="!"?t:(e(`Could not resolve tag: ${t}`),null)}tagString(t){for(let[e,i]of Object.entries(this.tags))if(t.startsWith(i))return e+po(t.substring(i.length));return t[0]==="!"?t:`!<${t}>`}toString(t){let e=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],i=Object.entries(this.tags),s;if(t&&i.length>0&&P(t.contents)){let r={};ue(t.contents,(o,a)=>{P(a)&&a.tag&&(r[a.tag]=!0)}),s=Object.keys(r)}else s=[];for(let[r,o]of i)r==="!!"&&o==="tag:yaml.org,2002:"||(!t||s.some(a=>a.startsWith(o)))&&e.push(`%TAG ${r} ${o}`);return e.join(`
`)}};fe.defaultYaml={explicit:!1,version:"1.2"};fe.defaultTags={"!!":"tag:yaml.org,2002:"};function wi(n){if(/[\x00-\x19\s,[\]{}]/.test(n)){let e=`Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;throw new Error(e)}return!0}function $s(n){let t=new Set;return ue(n,{Value(e,i){i.anchor&&t.add(i.anchor)}}),t}function xs(n,t){for(let e=1;;++e){let i=`${n}${e}`;if(!t.has(i))return i}}function Un(n,t){let e=[],i=new Map,s=null;return{onAnchor:r=>{e.push(r),s??(s=$s(n));let o=xs(t,s);return s.add(o),o},setAnchors:()=>{for(let r of e){let o=i.get(r);if(typeof o=="object"&&o.anchor&&(E(o.node)||C(o.node)))o.node.anchor=o.anchor;else{let a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=r,a}}},sourceObjects:i}}function Ie(n,t,e,i){if(i&&typeof i=="object")if(Array.isArray(i))for(let s=0,r=i.length;s<r;++s){let o=i[s],a=Ie(n,i,String(s),o);a===void 0?delete i[s]:a!==o&&(i[s]=a)}else if(i instanceof Map)for(let s of Array.from(i.keys())){let r=i.get(s),o=Ie(n,i,s,r);o===void 0?i.delete(s):o!==r&&i.set(s,o)}else if(i instanceof Set)for(let s of Array.from(i)){let r=Ie(n,i,s,s);r===void 0?i.delete(s):r!==s&&(i.delete(s),i.add(r))}else for(let[s,r]of Object.entries(i)){let o=Ie(n,i,s,r);o===void 0?delete i[s]:o!==r&&(i[s]=o)}return n.call(t,e,i)}function R(n,t,e){if(Array.isArray(n))return n.map((i,s)=>R(i,String(s),e));if(n&&typeof n.toJSON=="function"){if(!e||!vi(n))return n.toJSON(t,e);let i={aliasCount:0,count:1,res:void 0};e.anchors.set(n,i),e.onCreate=r=>{i.res=r,delete e.onCreate};let s=n.toJSON(t,e);return e.onCreate&&e.onCreate(s),s}return typeof n=="bigint"&&!e?.keep?Number(n):n}var Le=class{constructor(t){Object.defineProperty(this,z,{value:t})}clone(){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:e,maxAliasCount:i,onAnchor:s,reviver:r}={}){if(!Z(t))throw new TypeError("A document argument is required");let o={anchors:new Map,doc:t,keep:!0,mapAsMap:e===!0,mapKeyWarned:!1,maxAliasCount:typeof i=="number"?i:100},a=R(this,"",o);if(typeof s=="function")for(let{count:l,res:c}of o.anchors.values())s(c,l);return typeof r=="function"?Ie(r,{"":a},"",a):a}};var Se=class extends Le{constructor(t){super(yi),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t,e){if(e?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let i;e?.aliasResolveCache?i=e.aliasResolveCache:(i=[],ue(t,{Node:(r,o)=>{(Q(o)||vi(o))&&i.push(o)}}),e&&(e.aliasResolveCache=i));let s;for(let r of i){if(r===this)break;r.anchor===this.source&&(s=r)}if(s&&e){let{anchors:r,doc:o,maxAliasCount:a}=e,l=r.get(s);if(l||(R(s,null,e),l=r.get(s)),l?.res===void 0){let c="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(c)}if(a>=0&&(l.count+=1,l.aliasCount===0&&(l.aliasCount=$i(o,s,r)),l.count*l.aliasCount>a)){let c="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(c)}}return s}toJSON(t,e){if(!e)return{source:this.source};let i=this.resolve(e.doc,e);if(!i){let s=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(s)}return e.anchors.get(i).res}toString(t,e,i){let s=`*${this.source}`;if(t){if(wi(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(r)}if(t.implicitKey)return`${s} `}return s}};function $i(n,t,e){if(Q(t)){let i=t.resolve(n),s=e&&i&&e.get(i);return s?s.count*s.aliasCount:0}else if(C(t)){let i=0;for(let s of t.items){let r=$i(n,s,e);r>i&&(i=r)}return i}else if(T(t)){let i=$i(n,t.key,e),s=$i(n,t.value,e);return Math.max(i,s)}return 1}var xi=n=>!n||typeof n!="function"&&typeof n!="object",$=class extends Le{constructor(t){super(Y),this.value=t}toJSON(t,e){return e?.keep?this.value:R(this.value,t,e)}toString(){return String(this.value)}};$.BLOCK_FOLDED="BLOCK_FOLDED";$.BLOCK_LITERAL="BLOCK_LITERAL";$.PLAIN="PLAIN";$.QUOTE_DOUBLE="QUOTE_DOUBLE";$.QUOTE_SINGLE="QUOTE_SINGLE";var mo="tag:yaml.org,2002:";function go(n,t,e){if(t){let i=e.filter(r=>r.tag===t),s=i.find(r=>!r.format)??i[0];if(!s)throw new Error(`Tag ${t} not found`);return s}return e.find(i=>i.identify?.(n)&&!i.format)}function Ae(n,t,e){if(Z(n)&&(n=n.contents),P(n))return n;if(T(n)){let d=e.schema[X].createNode?.(e.schema,null,e);return d.items.push(n),d}(n instanceof String||n instanceof Number||n instanceof Boolean||typeof BigInt<"u"&&n instanceof BigInt)&&(n=n.valueOf());let{aliasDuplicateObjects:i,onAnchor:s,onTagObj:r,schema:o,sourceObjects:a}=e,l;if(i&&n&&typeof n=="object"){if(l=a.get(n),l)return l.anchor??(l.anchor=s(n)),new Se(l.anchor);l={anchor:null,node:null},a.set(n,l)}t?.startsWith("!!")&&(t=mo+t.slice(2));let c=go(n,t,o.tags);if(!c){if(n&&typeof n.toJSON=="function"&&(n=n.toJSON()),!n||typeof n!="object"){let d=new $(n);return l&&(l.node=d),d}c=n instanceof Map?o[X]:Symbol.iterator in Object(n)?o[ke]:o[X]}r&&(r(c),delete e.onTagObj);let u=c?.createNode?c.createNode(e.schema,n,e):typeof c?.nodeClass?.from=="function"?c.nodeClass.from(e.schema,n,e):new $(n);return t?u.tag=t:c.default||(u.tag=c.tag),l&&(l.node=u),u}function Tt(n,t,e){let i=e;for(let s=t.length-1;s>=0;--s){let r=t[s];if(typeof r=="number"&&Number.isInteger(r)&&r>=0){let o=[];o[r]=i,i=o}else i=new Map([[r,i]])}return Ae(i,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:n,sourceObjects:new Map})}var ct=n=>n==null||typeof n=="object"&&!!n[Symbol.iterator]().next().done,lt=class extends Le{constructor(t,e){super(t),Object.defineProperty(this,"schema",{value:e,configurable:!0,enumerable:!1,writable:!0})}clone(t){let e=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(e.schema=t),e.items=e.items.map(i=>P(i)||T(i)?i.clone(t):i),this.range&&(e.range=this.range.slice()),e}addIn(t,e){if(ct(t))this.add(e);else{let[i,...s]=t,r=this.get(i,!0);if(C(r))r.addIn(s,e);else if(r===void 0&&this.schema)this.set(i,Tt(this.schema,s,e));else throw new Error(`Expected YAML collection at ${i}. Remaining path: ${s}`)}}deleteIn(t){let[e,...i]=t;if(i.length===0)return this.delete(e);let s=this.get(e,!0);if(C(s))return s.deleteIn(i);throw new Error(`Expected YAML collection at ${e}. Remaining path: ${i}`)}getIn(t,e){let[i,...s]=t,r=this.get(i,!0);return s.length===0?!e&&E(r)?r.value:r:C(r)?r.getIn(s,e):void 0}hasAllNullValues(t){return this.items.every(e=>{if(!T(e))return!1;let i=e.value;return i==null||t&&E(i)&&i.value==null&&!i.commentBefore&&!i.comment&&!i.tag})}hasIn(t){let[e,...i]=t;if(i.length===0)return this.has(e);let s=this.get(e,!0);return C(s)?s.hasIn(i):!1}setIn(t,e){let[i,...s]=t;if(s.length===0)this.set(i,e);else{let r=this.get(i,!0);if(C(r))r.setIn(s,e);else if(r===void 0&&this.schema)this.set(i,Tt(this.schema,s,e));else throw new Error(`Expected YAML collection at ${i}. Remaining path: ${s}`)}}};var Vn=n=>n.replace(/^(?!$)(?: $)?/gm,"#");function J(n,t){return/^\n+$/.test(n)?n.substring(1):t?n.replace(/^(?! *$)/gm,t):n}var pe=(n,t,e)=>n.endsWith(`
`)?J(e,t):e.includes(`
`)?`
`+J(e,t):(n.endsWith(" ")?"":" ")+e;var ks="flow",ki="block",Pt="quoted";function Ct(n,t,e="flow",{indentAtStart:i,lineWidth:s=80,minContentWidth:r=20,onFold:o,onOverflow:a}={}){if(!s||s<0)return n;s<r&&(r=0);let l=Math.max(1+r,1+s-t.length);if(n.length<=l)return n;let c=[],u={},d=s-t.length;typeof i=="number"&&(i>s-Math.max(2,r)?c.push(0):d=s-i);let h,p,y=!1,f=-1,g=-1,v=-1;e===ki&&(f=jn(n,f,t.length),f!==-1&&(d=f+l));for(let x;x=n[f+=1];){if(e===Pt&&x==="\\"){switch(g=f,n[f+1]){case"x":f+=3;break;case"u":f+=5;break;case"U":f+=9;break;default:f+=1}v=f}if(x===`
`)e===ki&&(f=jn(n,f,t.length)),d=f+t.length+l,h=void 0;else{if(x===" "&&p&&p!==" "&&p!==`
`&&p!=="	"){let S=n[f+1];S&&S!==" "&&S!==`
`&&S!=="	"&&(h=f)}if(f>=d)if(h)c.push(h),d=h+l,h=void 0;else if(e===Pt){for(;p===" "||p==="	";)p=x,x=n[f+=1],y=!0;let S=f>v+1?f-2:g-1;if(u[S])return n;c.push(S),u[S]=!0,d=S+l,h=void 0}else y=!0}p=x}if(y&&a&&a(),c.length===0)return n;o&&o();let _=n.slice(0,c[0]);for(let x=0;x<c.length;++x){let S=c[x],A=c[x+1]||n.length;S===0?_=`
${t}${n.slice(0,A)}`:(e===Pt&&u[S]&&(_+=`${n[S]}\\`),_+=`
${t}${n.slice(S+1,A)}`)}return _}function jn(n,t,e){let i=t,s=t+1,r=n[s];for(;r===" "||r==="	";)if(t<s+e)r=n[++t];else{do r=n[++t];while(r&&r!==`
`);i=t,s=t+1,r=n[s]}return i}var Ai=(n,t)=>({indentAtStart:t?n.indent.length:n.indentAtStart,lineWidth:n.options.lineWidth,minContentWidth:n.options.minContentWidth}),Ei=n=>/^(%|---|\.\.\.)/m.test(n);function yo(n,t,e){if(!t||t<0)return!1;let i=t-e,s=n.length;if(s<=i)return!1;for(let r=0,o=0;r<s;++r)if(n[r]===`
`){if(r-o>i)return!0;if(o=r+1,s-o<=i)return!1}return!0}function Nt(n,t){let e=JSON.stringify(n);if(t.options.doubleQuotedAsJSON)return e;let{implicitKey:i}=t,s=t.options.doubleQuotedMinMultiLineLength,r=t.indent||(Ei(n)?"  ":""),o="",a=0;for(let l=0,c=e[l];c;c=e[++l])if(c===" "&&e[l+1]==="\\"&&e[l+2]==="n"&&(o+=e.slice(a,l)+"\\ ",l+=1,a=l,c="\\"),c==="\\")switch(e[l+1]){case"u":{o+=e.slice(a,l);let u=e.substr(l+2,4);switch(u){case"0000":o+="\\0";break;case"0007":o+="\\a";break;case"000b":o+="\\v";break;case"001b":o+="\\e";break;case"0085":o+="\\N";break;case"00a0":o+="\\_";break;case"2028":o+="\\L";break;case"2029":o+="\\P";break;default:u.substr(0,2)==="00"?o+="\\x"+u.substr(2):o+=e.substr(l,6)}l+=5,a=l+1}break;case"n":if(i||e[l+2]==='"'||e.length<s)l+=1;else{for(o+=e.slice(a,l)+`

`;e[l+2]==="\\"&&e[l+3]==="n"&&e[l+4]!=='"';)o+=`
`,l+=2;o+=r,e[l+2]===" "&&(o+="\\"),l+=1,a=l+1}break;default:l+=1}return o=a?o+e.slice(a):e,i?o:Ct(o,r,Pt,Ai(t,!1))}function Ss(n,t){if(t.options.singleQuote===!1||t.implicitKey&&n.includes(`
`)||/[ \t]\n|\n[ \t]/.test(n))return Nt(n,t);let e=t.indent||(Ei(n)?"  ":""),i="'"+n.replace(/'/g,"''").replace(/\n+/g,`$&
${e}`)+"'";return t.implicitKey?i:Ct(i,e,ks,Ai(t,!1))}function dt(n,t){let{singleQuote:e}=t.options,i;if(e===!1)i=Nt;else{let s=n.includes('"'),r=n.includes("'");s&&!r?i=Ss:r&&!s?i=Nt:i=e?Ss:Nt}return i(n,t)}var As;try{As=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{As=/\n+(?!\n|$)/g}function Si({comment:n,type:t,value:e},i,s,r){let{blockQuote:o,commentString:a,lineWidth:l}=i.options;if(!o||/\n[\t ]+$/.test(e))return dt(e,i);let c=i.indent||(i.forceBlockIndent||Ei(e)?"  ":""),u=o==="literal"?!0:o==="folded"||t===$.BLOCK_FOLDED?!1:t===$.BLOCK_LITERAL?!0:!yo(e,l,c.length);if(!e)return u?`|
`:`>
`;let d,h;for(h=e.length;h>0;--h){let A=e[h-1];if(A!==`
`&&A!=="	"&&A!==" ")break}let p=e.substring(h),y=p.indexOf(`
`);y===-1?d="-":e===p||y!==p.length-1?(d="+",r&&r()):d="",p&&(e=e.slice(0,-p.length),p[p.length-1]===`
`&&(p=p.slice(0,-1)),p=p.replace(As,`$&${c}`));let f=!1,g,v=-1;for(g=0;g<e.length;++g){let A=e[g];if(A===" ")f=!0;else if(A===`
`)v=g;else break}let _=e.substring(0,v<g?v+1:g);_&&(e=e.substring(_.length),_=_.replace(/\n+/g,`$&${c}`));let S=(f?c?"2":"1":"")+d;if(n&&(S+=" "+a(n.replace(/ ?[\r\n]+/g," ")),s&&s()),!u){let A=e.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${c}`),w=!1,N=Ai(i,!0);o!=="folded"&&t!==$.BLOCK_FOLDED&&(N.onOverflow=()=>{w=!0});let k=Ct(`${_}${A}${p}`,c,ki,N);if(!w)return`>${S}
${c}${k}`}return e=e.replace(/\n+/g,`$&${c}`),`|${S}
${c}${_}${e}${p}`}function bo(n,t,e,i){let{type:s,value:r}=n,{actualString:o,implicitKey:a,indent:l,indentStep:c,inFlow:u}=t;if(a&&r.includes(`
`)||u&&/[[\]{},]/.test(r))return dt(r,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(r))return a||u||!r.includes(`
`)?dt(r,t):Si(n,t,e,i);if(!a&&!u&&s!==$.PLAIN&&r.includes(`
`))return Si(n,t,e,i);if(Ei(r)){if(l==="")return t.forceBlockIndent=!0,Si(n,t,e,i);if(a&&l===c)return dt(r,t)}let d=r.replace(/\n+/g,`$&
${l}`);if(o){let h=f=>f.default&&f.tag!=="tag:yaml.org,2002:str"&&f.test?.test(d),{compat:p,tags:y}=t.doc.schema;if(y.some(h)||p?.some(h))return dt(r,t)}return a?d:Ct(d,l,ks,Ai(t,!1))}function Ge(n,t,e,i){let{implicitKey:s,inFlow:r}=t,o=typeof n.value=="string"?n:Object.assign({},n,{value:String(n.value)}),{type:a}=n;a!==$.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(a=$.QUOTE_DOUBLE);let l=u=>{switch(u){case $.BLOCK_FOLDED:case $.BLOCK_LITERAL:return s||r?dt(o.value,t):Si(o,t,e,i);case $.QUOTE_DOUBLE:return Nt(o.value,t);case $.QUOTE_SINGLE:return Ss(o.value,t);case $.PLAIN:return bo(o,t,e,i);default:return null}},c=l(a);if(c===null){let{defaultKeyType:u,defaultStringType:d}=t.options,h=s&&u||d;if(c=l(h),c===null)throw new Error(`Unsupported default string type ${h}`)}return c}function Ti(n,t){let e=Object.assign({blockQuote:!0,commentString:Vn,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},n.schema.toStringOptions,t),i;switch(e.collectionStyle){case"block":i=!1;break;case"flow":i=!0;break;default:i=null}return{anchors:new Set,doc:n,flowCollectionPadding:e.flowCollectionPadding?" ":"",indent:"",indentStep:typeof e.indent=="number"?" ".repeat(e.indent):"  ",inFlow:i,options:e}}function vo(n,t){if(t.tag){let s=n.filter(r=>r.tag===t.tag);if(s.length>0)return s.find(r=>r.format===t.format)??s[0]}let e,i;if(E(t)){i=t.value;let s=n.filter(r=>r.identify?.(i));if(s.length>1){let r=s.filter(o=>o.test);r.length>0&&(s=r)}e=s.find(r=>r.format===t.format)??s.find(r=>!r.format)}else i=t,e=n.find(s=>s.nodeClass&&i instanceof s.nodeClass);if(!e){let s=i?.constructor?.name??(i===null?"null":typeof i);throw new Error(`Tag not resolved for ${s} value`)}return e}function _o(n,t,{anchors:e,doc:i}){if(!i.directives)return"";let s=[],r=(E(n)||C(n))&&n.anchor;r&&wi(r)&&(e.add(r),s.push(`&${r}`));let o=n.tag??(t.default?null:t.tag);return o&&s.push(i.directives.tagString(o)),s.join(" ")}function Ee(n,t,e,i){if(T(n))return n.toString(t,e,i);if(Q(n)){if(t.doc.directives)return n.toString(t);if(t.resolvedAliases?.has(n))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(n):t.resolvedAliases=new Set([n]),n=n.resolve(t.doc)}let s,r=P(n)?n:t.doc.createNode(n,{onTagObj:l=>s=l});s??(s=vo(t.doc.schema.tags,r));let o=_o(r,s,t);o.length>0&&(t.indentAtStart=(t.indentAtStart??0)+o.length+1);let a=typeof s.stringify=="function"?s.stringify(r,t,e,i):E(r)?Ge(r,t,e,i):r.toString(t,e,i);return o?E(r)||a[0]==="{"||a[0]==="["?`${o} ${a}`:`${o}
${t.indent}${a}`:a}function zn({key:n,value:t},e,i,s){let{allNullValues:r,doc:o,indent:a,indentStep:l,options:{commentString:c,indentSeq:u,simpleKeys:d}}=e,h=P(n)&&n.comment||null;if(d){if(h)throw new Error("With simple keys, key nodes cannot have comments");if(C(n)||!P(n)&&typeof n=="object"){let N="With simple keys, collection cannot be used as a key value";throw new Error(N)}}let p=!d&&(!n||h&&t==null&&!e.inFlow||C(n)||(E(n)?n.type===$.BLOCK_FOLDED||n.type===$.BLOCK_LITERAL:typeof n=="object"));e=Object.assign({},e,{allNullValues:!1,implicitKey:!p&&(d||!r),indent:a+l});let y=!1,f=!1,g=Ee(n,e,()=>y=!0,()=>f=!0);if(!p&&!e.inFlow&&g.length>1024){if(d)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");p=!0}if(e.inFlow){if(r||t==null)return y&&i&&i(),g===""?"?":p?`? ${g}`:g}else if(r&&!d||t==null&&p)return g=`? ${g}`,h&&!y?g+=pe(g,e.indent,c(h)):f&&s&&s(),g;y&&(h=null),p?(h&&(g+=pe(g,e.indent,c(h))),g=`? ${g}
${a}:`):(g=`${g}:`,h&&(g+=pe(g,e.indent,c(h))));let v,_,x;P(t)?(v=!!t.spaceBefore,_=t.commentBefore,x=t.comment):(v=!1,_=null,x=null,t&&typeof t=="object"&&(t=o.createNode(t))),e.implicitKey=!1,!p&&!h&&E(t)&&(e.indentAtStart=g.length+1),f=!1,!u&&l.length>=2&&!e.inFlow&&!p&&te(t)&&!t.flow&&!t.tag&&!t.anchor&&(e.indent=e.indent.substring(2));let S=!1,A=Ee(t,e,()=>S=!0,()=>f=!0),w=" ";if(h||v||_){if(w=v?`
`:"",_){let N=c(_);w+=`
${J(N,e.indent)}`}A===""&&!e.inFlow?w===`
`&&x&&(w=`

`):w+=`
${e.indent}`}else if(!p&&C(t)){let N=A[0],k=A.indexOf(`
`),L=k!==-1,Pe=e.inFlow??t.flow??t.items.length===0;if(L||!Pe){let Ze=!1;if(L&&(N==="&"||N==="!")){let M=A.indexOf(" ");N==="&"&&M!==-1&&M<k&&A[M+1]==="!"&&(M=A.indexOf(" ",M+1)),(M===-1||k<M)&&(Ze=!0)}Ze||(w=`
${e.indent}`)}}else(A===""||A[0]===`
`)&&(w="");return g+=w+A,e.inFlow?S&&i&&i():x&&!S?g+=pe(g,e.indent,c(x)):f&&s&&s(),g}function Es(n,t){(n==="debug"||n==="warn")&&console.warn(t)}var Pi="<<",ie={identify:n=>n===Pi||typeof n=="symbol"&&n.description===Pi,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new $(Symbol(Pi)),{addToJSMap:Ps}),stringify:()=>Pi},qn=(n,t)=>(ie.identify(t)||E(t)&&(!t.type||t.type===$.PLAIN)&&ie.identify(t.value))&&n?.doc.schema.tags.some(e=>e.tag===ie.tag&&e.default);function Ps(n,t,e){let i=Yn(n,e);if(te(i))for(let s of i.items)Ts(n,t,s);else if(Array.isArray(i))for(let s of i)Ts(n,t,s);else Ts(n,t,i)}function Ts(n,t,e){let i=Yn(n,e);if(!ee(i))throw new Error("Merge sources must be maps or map aliases");let s=i.toJSON(null,n,Map);for(let[r,o]of s)t instanceof Map?t.has(r)||t.set(r,o):t instanceof Set?t.add(r):Object.prototype.hasOwnProperty.call(t,r)||Object.defineProperty(t,r,{value:o,writable:!0,enumerable:!0,configurable:!0});return t}function Yn(n,t){return n&&Q(t)?t.resolve(n.doc,n):t}function Ci(n,t,{key:e,value:i}){if(P(e)&&e.addToJSMap)e.addToJSMap(n,t,i);else if(qn(n,e))Ps(n,t,i);else{let s=R(e,"",n);if(t instanceof Map)t.set(s,R(i,s,n));else if(t instanceof Set)t.add(s);else{let r=wo(e,s,n),o=R(i,r,n);r in t?Object.defineProperty(t,r,{value:o,writable:!0,enumerable:!0,configurable:!0}):t[r]=o}}return t}function wo(n,t,e){if(t===null)return"";if(typeof t!="object")return String(t);if(P(n)&&e?.doc){let i=Ti(e.doc,{});i.anchors=new Set;for(let r of e.anchors.keys())i.anchors.add(r.anchor);i.inFlow=!0,i.inStringifyKey=!0;let s=n.toString(i);if(!e.mapKeyWarned){let r=JSON.stringify(s);r.length>40&&(r=r.substring(0,36)+'..."'),Es(e.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${r}. Set mapAsMap: true to use object keys.`),e.mapKeyWarned=!0}return s}return JSON.stringify(t)}function ht(n,t,e){let i=Ae(n,void 0,e),s=Ae(t,void 0,e);return new O(i,s)}var O=class n{constructor(t,e=null){Object.defineProperty(this,z,{value:ws}),this.key=t,this.value=e}clone(t){let{key:e,value:i}=this;return P(e)&&(e=e.clone(t)),P(i)&&(i=i.clone(t)),new n(e,i)}toJSON(t,e){let i=e?.mapAsMap?new Map:{};return Ci(e,i,this)}toString(t,e,i){return t?.doc?zn(this,t,e,i):JSON.stringify(this)}};function Oi(n,t,e){return(t.inFlow??n.flow?xo:$o)(n,t,e)}function $o({comment:n,items:t},e,{blockItemPrefix:i,flowChars:s,itemIndent:r,onChompKeep:o,onComment:a}){let{indent:l,options:{commentString:c}}=e,u=Object.assign({},e,{indent:r,type:null}),d=!1,h=[];for(let y=0;y<t.length;++y){let f=t[y],g=null;if(P(f))!d&&f.spaceBefore&&h.push(""),Ni(e,h,f.commentBefore,d),f.comment&&(g=f.comment);else if(T(f)){let _=P(f.key)?f.key:null;_&&(!d&&_.spaceBefore&&h.push(""),Ni(e,h,_.commentBefore,d))}d=!1;let v=Ee(f,u,()=>g=null,()=>d=!0);g&&(v+=pe(v,r,c(g))),d&&g&&(d=!1),h.push(i+v)}let p;if(h.length===0)p=s.start+s.end;else{p=h[0];for(let y=1;y<h.length;++y){let f=h[y];p+=f?`
${l}${f}`:`
`}}return n?(p+=`
`+J(c(n),l),a&&a()):d&&o&&o(),p}function xo({items:n},t,{flowChars:e,itemIndent:i}){let{indent:s,indentStep:r,flowCollectionPadding:o,options:{commentString:a}}=t;i+=r;let l=Object.assign({},t,{indent:i,inFlow:!0,type:null}),c=!1,u=0,d=[];for(let y=0;y<n.length;++y){let f=n[y],g=null;if(P(f))f.spaceBefore&&d.push(""),Ni(t,d,f.commentBefore,!1),f.comment&&(g=f.comment);else if(T(f)){let _=P(f.key)?f.key:null;_&&(_.spaceBefore&&d.push(""),Ni(t,d,_.commentBefore,!1),_.comment&&(c=!0));let x=P(f.value)?f.value:null;x?(x.comment&&(g=x.comment),x.commentBefore&&(c=!0)):f.value==null&&_?.comment&&(g=_.comment)}g&&(c=!0);let v=Ee(f,l,()=>g=null);c||(c=d.length>u||v.includes(`
`)),y<n.length-1?v+=",":t.options.trailingComma&&(t.options.lineWidth>0&&(c||(c=d.reduce((_,x)=>_+x.length+2,2)+(v.length+2)>t.options.lineWidth)),c&&(v+=",")),g&&(v+=pe(v,i,a(g))),d.push(v),u=d.length}let{start:h,end:p}=e;if(d.length===0)return h+p;if(!c){let y=d.reduce((f,g)=>f+g.length+2,2);c=t.options.lineWidth>0&&y>t.options.lineWidth}if(c){let y=h;for(let f of d)y+=f?`
${r}${s}${f}`:`
`;return`${y}
${s}${p}`}else return`${h}${o}${d.join(" ")}${o}${p}`}function Ni({indent:n,options:{commentString:t}},e,i,s){if(i&&s&&(i=i.replace(/^\n+/,"")),i){let r=J(t(i),n);e.push(r.trimStart())}}function Me(n,t){let e=E(t)?t.value:t;for(let i of n)if(T(i)&&(i.key===t||i.key===e||E(i.key)&&i.key.value===e))return i}var I=class extends lt{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(X,t),this.items=[]}static from(t,e,i){let{keepUndefined:s,replacer:r}=i,o=new this(t),a=(l,c)=>{if(typeof r=="function")c=r.call(e,l,c);else if(Array.isArray(r)&&!r.includes(l))return;(c!==void 0||s)&&o.items.push(ht(l,c,i))};if(e instanceof Map)for(let[l,c]of e)a(l,c);else if(e&&typeof e=="object")for(let l of Object.keys(e))a(l,e[l]);return typeof t.sortMapEntries=="function"&&o.items.sort(t.sortMapEntries),o}add(t,e){let i;T(t)?i=t:!t||typeof t!="object"||!("key"in t)?i=new O(t,t?.value):i=new O(t.key,t.value);let s=Me(this.items,i.key),r=this.schema?.sortMapEntries;if(s){if(!e)throw new Error(`Key ${i.key} already set`);E(s.value)&&xi(i.value)?s.value.value=i.value:s.value=i.value}else if(r){let o=this.items.findIndex(a=>r(i,a)<0);o===-1?this.items.push(i):this.items.splice(o,0,i)}else this.items.push(i)}delete(t){let e=Me(this.items,t);return e?this.items.splice(this.items.indexOf(e),1).length>0:!1}get(t,e){let s=Me(this.items,t)?.value;return(!e&&E(s)?s.value:s)??void 0}has(t){return!!Me(this.items,t)}set(t,e){this.add(new O(t,e),!0)}toJSON(t,e,i){let s=i?new i:e?.mapAsMap?new Map:{};e?.onCreate&&e.onCreate(s);for(let r of this.items)Ci(e,s,r);return s}toString(t,e,i){if(!t)return JSON.stringify(this);for(let s of this.items)if(!T(s))throw new Error(`Map items must all be pairs; found ${JSON.stringify(s)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),Oi(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:i,onComment:e})}};var se={collection:"map",default:!0,nodeClass:I,tag:"tag:yaml.org,2002:map",resolve(n,t){return ee(n)||t("Expected a mapping for this tag"),n},createNode:(n,t,e)=>I.from(n,t,e)};var H=class extends lt{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(ke,t),this.items=[]}add(t){this.items.push(t)}delete(t){let e=Ii(t);return typeof e!="number"?!1:this.items.splice(e,1).length>0}get(t,e){let i=Ii(t);if(typeof i!="number")return;let s=this.items[i];return!e&&E(s)?s.value:s}has(t){let e=Ii(t);return typeof e=="number"&&e<this.items.length}set(t,e){let i=Ii(t);if(typeof i!="number")throw new Error(`Expected a valid index, not ${t}.`);let s=this.items[i];E(s)&&xi(e)?s.value=e:this.items[i]=e}toJSON(t,e){let i=[];e?.onCreate&&e.onCreate(i);let s=0;for(let r of this.items)i.push(R(r,String(s++),e));return i}toString(t,e,i){return t?Oi(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:i,onComment:e}):JSON.stringify(this)}static from(t,e,i){let{replacer:s}=i,r=new this(t);if(e&&Symbol.iterator in Object(e)){let o=0;for(let a of e){if(typeof s=="function"){let l=e instanceof Set?a:String(o++);a=s.call(e,l,a)}r.items.push(Ae(a,void 0,i))}}return r}};function Ii(n){let t=E(n)?n.value:n;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}var ne={collection:"seq",default:!0,nodeClass:H,tag:"tag:yaml.org,2002:seq",resolve(n,t){return te(n)||t("Expected a sequence for this tag"),n},createNode:(n,t,e)=>H.from(n,t,e)};var De={identify:n=>typeof n=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:n=>n,stringify(n,t,e,i){return t=Object.assign({actualString:!0},t),Ge(n,t,e,i)}};var Je={identify:n=>n==null,createNode:()=>new $(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new $(null),stringify:({source:n},t)=>typeof n=="string"&&Je.test.test(n)?n:t.options.nullStr};var Ot={identify:n=>typeof n=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:n=>new $(n[0]==="t"||n[0]==="T"),stringify({source:n,value:t},e){if(n&&Ot.test.test(n)){let i=n[0]==="t"||n[0]==="T";if(t===i)return n}return t?e.options.trueStr:e.options.falseStr}};function U({format:n,minFractionDigits:t,tag:e,value:i}){if(typeof i=="bigint")return String(i);let s=typeof i=="number"?i:Number(i);if(!isFinite(s))return isNaN(s)?".nan":s<0?"-.inf":".inf";let r=Object.is(i,-0)?"-0":JSON.stringify(i);if(!n&&t&&(!e||e==="tag:yaml.org,2002:float")&&/^-?\d/.test(r)&&!r.includes("e")){let o=r.indexOf(".");o<0&&(o=r.length,r+=".");let a=t-(r.length-o-1);for(;a-- >0;)r+="0"}return r}var Li={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:n=>n.slice(-3).toLowerCase()==="nan"?NaN:n[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:U},Mi={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:n=>parseFloat(n),stringify(n){let t=Number(n.value);return isFinite(t)?t.toExponential():U(n)}},Di={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(n){let t=new $(parseFloat(n)),e=n.indexOf(".");return e!==-1&&n[n.length-1]==="0"&&(t.minFractionDigits=n.length-e-1),t},stringify:U};var Ri=n=>typeof n=="bigint"||Number.isInteger(n),Cs=(n,t,e,{intAsBigInt:i})=>i?BigInt(n):parseInt(n.substring(t),e);function Wn(n,t,e){let{value:i}=n;return Ri(i)&&i>=0?e+i.toString(t):U(n)}var Bi={identify:n=>Ri(n)&&n>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(n,t,e)=>Cs(n,2,8,e),stringify:n=>Wn(n,8,"0o")},Fi={identify:Ri,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(n,t,e)=>Cs(n,0,10,e),stringify:U},Ki={identify:n=>Ri(n)&&n>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(n,t,e)=>Cs(n,2,16,e),stringify:n=>Wn(n,16,"0x")};var Gn=[se,ne,De,Je,Ot,Bi,Fi,Ki,Li,Mi,Di];function Jn(n){return typeof n=="bigint"||Number.isInteger(n)}var Hi=({value:n})=>JSON.stringify(n),ko=[{identify:n=>typeof n=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:n=>n,stringify:Hi},{identify:n=>n==null,createNode:()=>new $(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:Hi},{identify:n=>typeof n=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:n=>n==="true",stringify:Hi},{identify:Jn,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(n,t,{intAsBigInt:e})=>e?BigInt(n):parseInt(n,10),stringify:({value:n})=>Jn(n)?n.toString():JSON.stringify(n)},{identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:n=>parseFloat(n),stringify:Hi}],So={default:!0,tag:"",test:/^/,resolve(n,t){return t(`Unresolved plain scalar ${JSON.stringify(n)}`),n}},Xn=[se,ne].concat(ko,So);var It={identify:n=>n instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(n,t){if(typeof atob=="function"){let e=atob(n.replace(/[\n\r]/g,"")),i=new Uint8Array(e.length);for(let s=0;s<e.length;++s)i[s]=e.charCodeAt(s);return i}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),n},stringify({comment:n,type:t,value:e},i,s,r){if(!e)return"";let o=e,a;if(typeof btoa=="function"){let l="";for(let c=0;c<o.length;++c)l+=String.fromCharCode(o[c]);a=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t??(t=$.BLOCK_LITERAL),t!==$.QUOTE_DOUBLE){let l=Math.max(i.options.lineWidth-i.indent.length,i.options.minContentWidth),c=Math.ceil(a.length/l),u=new Array(c);for(let d=0,h=0;d<c;++d,h+=l)u[d]=a.substr(h,l);a=u.join(t===$.BLOCK_LITERAL?`
`:" ")}return Ge({comment:n,type:t,value:a},i,s,r)}};function Ns(n,t){if(te(n))for(let e=0;e<n.items.length;++e){let i=n.items[e];if(!T(i)){if(ee(i)){i.items.length>1&&t("Each pair must have its own sequence indicator");let s=i.items[0]||new O(new $(null));if(i.commentBefore&&(s.key.commentBefore=s.key.commentBefore?`${i.commentBefore}
${s.key.commentBefore}`:i.commentBefore),i.comment){let r=s.value??s.key;r.comment=r.comment?`${i.comment}
${r.comment}`:i.comment}i=s}n.items[e]=T(i)?i:new O(i)}}else t("Expected a sequence for this tag");return n}function Os(n,t,e){let{replacer:i}=e,s=new H(n);s.tag="tag:yaml.org,2002:pairs";let r=0;if(t&&Symbol.iterator in Object(t))for(let o of t){typeof i=="function"&&(o=i.call(t,String(r++),o));let a,l;if(Array.isArray(o))if(o.length===2)a=o[0],l=o[1];else throw new TypeError(`Expected [key, value] tuple: ${o}`);else if(o&&o instanceof Object){let c=Object.keys(o);if(c.length===1)a=c[0],l=o[a];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`)}else a=o;s.items.push(ht(a,l,e))}return s}var Lt={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Ns,createNode:Os};var ut=class n extends H{constructor(){super(),this.add=I.prototype.add.bind(this),this.delete=I.prototype.delete.bind(this),this.get=I.prototype.get.bind(this),this.has=I.prototype.has.bind(this),this.set=I.prototype.set.bind(this),this.tag=n.tag}toJSON(t,e){if(!e)return super.toJSON(t);let i=new Map;e?.onCreate&&e.onCreate(i);for(let s of this.items){let r,o;if(T(s)?(r=R(s.key,"",e),o=R(s.value,r,e)):r=R(s,"",e),i.has(r))throw new Error("Ordered maps must not include duplicate keys");i.set(r,o)}return i}static from(t,e,i){let s=Os(t,e,i),r=new this;return r.items=s.items,r}};ut.tag="tag:yaml.org,2002:omap";var Mt={collection:"seq",identify:n=>n instanceof Map,nodeClass:ut,default:!1,tag:"tag:yaml.org,2002:omap",resolve(n,t){let e=Ns(n,t),i=[];for(let{key:s}of e.items)E(s)&&(i.includes(s.value)?t(`Ordered maps must not include duplicate keys: ${s.value}`):i.push(s.value));return Object.assign(new ut,e)},createNode:(n,t,e)=>ut.from(n,t,e)};function Qn({value:n,source:t},e){return t&&(n?Is:Ls).test.test(t)?t:n?e.options.trueStr:e.options.falseStr}var Is={identify:n=>n===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new $(!0),stringify:Qn},Ls={identify:n=>n===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new $(!1),stringify:Qn};var Zn={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:n=>n.slice(-3).toLowerCase()==="nan"?NaN:n[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:U},er={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:n=>parseFloat(n.replace(/_/g,"")),stringify(n){let t=Number(n.value);return isFinite(t)?t.toExponential():U(n)}},tr={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(n){let t=new $(parseFloat(n.replace(/_/g,""))),e=n.indexOf(".");if(e!==-1){let i=n.substring(e+1).replace(/_/g,"");i[i.length-1]==="0"&&(t.minFractionDigits=i.length)}return t},stringify:U};var Dt=n=>typeof n=="bigint"||Number.isInteger(n);function Ui(n,t,e,{intAsBigInt:i}){let s=n[0];if((s==="-"||s==="+")&&(t+=1),n=n.substring(t).replace(/_/g,""),i){switch(e){case 2:n=`0b${n}`;break;case 8:n=`0o${n}`;break;case 16:n=`0x${n}`;break}let o=BigInt(n);return s==="-"?BigInt(-1)*o:o}let r=parseInt(n,e);return s==="-"?-1*r:r}function Ms(n,t,e){let{value:i}=n;if(Dt(i)){let s=i.toString(t);return i<0?"-"+e+s.substr(1):e+s}return U(n)}var ir={identify:Dt,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(n,t,e)=>Ui(n,2,2,e),stringify:n=>Ms(n,2,"0b")},sr={identify:Dt,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(n,t,e)=>Ui(n,1,8,e),stringify:n=>Ms(n,8,"0")},nr={identify:Dt,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(n,t,e)=>Ui(n,0,10,e),stringify:U},rr={identify:Dt,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(n,t,e)=>Ui(n,2,16,e),stringify:n=>Ms(n,16,"0x")};var ft=class n extends I{constructor(t){super(t),this.tag=n.tag}add(t){let e;T(t)?e=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?e=new O(t.key,null):e=new O(t,null),Me(this.items,e.key)||this.items.push(e)}get(t,e){let i=Me(this.items,t);return!e&&T(i)?E(i.key)?i.key.value:i.key:i}set(t,e){if(typeof e!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof e}`);let i=Me(this.items,t);i&&!e?this.items.splice(this.items.indexOf(i),1):!i&&e&&this.items.push(new O(t))}toJSON(t,e){return super.toJSON(t,e,Set)}toString(t,e,i){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),e,i);throw new Error("Set items must all have null values")}static from(t,e,i){let{replacer:s}=i,r=new this(t);if(e&&Symbol.iterator in Object(e))for(let o of e)typeof s=="function"&&(o=s.call(e,o,o)),r.items.push(ht(o,null,i));return r}};ft.tag="tag:yaml.org,2002:set";var Rt={collection:"map",identify:n=>n instanceof Set,nodeClass:ft,default:!1,tag:"tag:yaml.org,2002:set",createNode:(n,t,e)=>ft.from(n,t,e),resolve(n,t){if(ee(n)){if(n.hasAllNullValues(!0))return Object.assign(new ft,n);t("Set items must all have null values")}else t("Expected a mapping for this tag");return n}};function Ds(n,t){let e=n[0],i=e==="-"||e==="+"?n.substring(1):n,s=o=>t?BigInt(o):Number(o),r=i.replace(/_/g,"").split(":").reduce((o,a)=>o*s(60)+s(a),s(0));return e==="-"?s(-1)*r:r}function or(n){let{value:t}=n,e=o=>o;if(typeof t=="bigint")e=o=>BigInt(o);else if(isNaN(t)||!isFinite(t))return U(n);let i="";t<0&&(i="-",t*=e(-1));let s=e(60),r=[t%s];return t<60?r.unshift(0):(t=(t-r[0])/s,r.unshift(t%s),t>=60&&(t=(t-r[0])/s,r.unshift(t))),i+r.map(o=>String(o).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var Vi={identify:n=>typeof n=="bigint"||Number.isInteger(n),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(n,t,{intAsBigInt:e})=>Ds(n,e),stringify:or},ji={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:n=>Ds(n,!1),stringify:or},pt={identify:n=>n instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(n){let t=n.match(pt.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,e,i,s,r,o,a]=t.map(Number),l=t[7]?Number((t[7]+"00").substr(1,3)):0,c=Date.UTC(e,i-1,s,r||0,o||0,a||0,l),u=t[8];if(u&&u!=="Z"){let d=Ds(u,!1);Math.abs(d)<30&&(d*=60),c-=6e4*d}return new Date(c)},stringify:({value:n})=>n?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var Rs=[se,ne,De,Je,Is,Ls,ir,sr,nr,rr,Zn,er,tr,It,ie,Mt,Lt,Rt,Vi,ji,pt];var ar=new Map([["core",Gn],["failsafe",[se,ne,De]],["json",Xn],["yaml11",Rs],["yaml-1.1",Rs]]),lr={binary:It,bool:Ot,float:Di,floatExp:Mi,floatNaN:Li,floatTime:ji,int:Fi,intHex:Ki,intOct:Bi,intTime:Vi,map:se,merge:ie,null:Je,omap:Mt,pairs:Lt,seq:ne,set:Rt,timestamp:pt},cr={"tag:yaml.org,2002:binary":It,"tag:yaml.org,2002:merge":ie,"tag:yaml.org,2002:omap":Mt,"tag:yaml.org,2002:pairs":Lt,"tag:yaml.org,2002:set":Rt,"tag:yaml.org,2002:timestamp":pt};function zi(n,t,e){let i=ar.get(t);if(i&&!n)return e&&!i.includes(ie)?i.concat(ie):i.slice();let s=i;if(!s)if(Array.isArray(n))s=[];else{let r=Array.from(ar.keys()).filter(o=>o!=="yaml11").map(o=>JSON.stringify(o)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${r} or define customTags array`)}if(Array.isArray(n))for(let r of n)s=s.concat(r);else typeof n=="function"&&(s=n(s.slice()));return e&&(s=s.concat(ie)),s.reduce((r,o)=>{let a=typeof o=="string"?lr[o]:o;if(!a){let l=JSON.stringify(o),c=Object.keys(lr).map(u=>JSON.stringify(u)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${c}`)}return r.includes(a)||r.push(a),r},[])}var Ao=(n,t)=>n.key<t.key?-1:n.key>t.key?1:0,Bt=class n{constructor({compat:t,customTags:e,merge:i,resolveKnownTags:s,schema:r,sortMapEntries:o,toStringDefaults:a}){this.compat=Array.isArray(t)?zi(t,"compat"):t?zi(null,t):null,this.name=typeof r=="string"&&r||"core",this.knownTags=s?cr:{},this.tags=zi(e,this.name,i),this.toStringOptions=a??null,Object.defineProperty(this,X,{value:se}),Object.defineProperty(this,Y,{value:De}),Object.defineProperty(this,ke,{value:ne}),this.sortMapEntries=typeof o=="function"?o:o===!0?Ao:null}clone(){let t=Object.create(n.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function dr(n,t){let e=[],i=t.directives===!0;if(t.directives!==!1&&n.directives){let l=n.directives.toString(n);l?(e.push(l),i=!0):n.directives.docStart&&(i=!0)}i&&e.push("---");let s=Ti(n,t),{commentString:r}=s.options;if(n.commentBefore){e.length!==1&&e.unshift("");let l=r(n.commentBefore);e.unshift(J(l,""))}let o=!1,a=null;if(n.contents){if(P(n.contents)){if(n.contents.spaceBefore&&i&&e.push(""),n.contents.commentBefore){let u=r(n.contents.commentBefore);e.push(J(u,""))}s.forceBlockIndent=!!n.comment,a=n.contents.comment}let l=a?void 0:()=>o=!0,c=Ee(n.contents,s,()=>a=null,l);a&&(c+=pe(c,"",r(a))),(c[0]==="|"||c[0]===">")&&e[e.length-1]==="---"?e[e.length-1]=`--- ${c}`:e.push(c)}else e.push(Ee(n.contents,s));if(n.directives?.docEnd)if(n.comment){let l=r(n.comment);l.includes(`
`)?(e.push("..."),e.push(J(l,""))):e.push(`... ${l}`)}else e.push("...");else{let l=n.comment;l&&o&&(l=l.replace(/^\n+/,"")),l&&((!o||a)&&e[e.length-1]!==""&&e.push(""),e.push(J(r(l),"")))}return e.join(`
`)+`
`}var Te=class n{constructor(t,e,i){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,z,{value:bi});let s=null;typeof e=="function"||Array.isArray(e)?s=e:i===void 0&&e&&(i=e,e=void 0);let r=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},i);this.options=r;let{version:o}=r;i?._directives?(this.directives=i._directives.atDocument(),this.directives.yaml.explicit&&(o=this.directives.yaml.version)):this.directives=new fe({version:o}),this.setSchema(o,i),this.contents=t===void 0?null:this.createNode(t,s,i)}clone(){let t=Object.create(n.prototype,{[z]:{value:bi}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=P(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){mt(this.contents)&&this.contents.add(t)}addIn(t,e){mt(this.contents)&&this.contents.addIn(t,e)}createAlias(t,e){if(!t.anchor){let i=$s(this);t.anchor=!e||i.has(e)?xs(e||"a",i):e}return new Se(t.anchor)}createNode(t,e,i){let s;if(typeof e=="function")t=e.call({"":t},"",t),s=e;else if(Array.isArray(e)){let g=_=>typeof _=="number"||_ instanceof String||_ instanceof Number,v=e.filter(g).map(String);v.length>0&&(e=e.concat(v)),s=e}else i===void 0&&e&&(i=e,e=void 0);let{aliasDuplicateObjects:r,anchorPrefix:o,flow:a,keepUndefined:l,onTagObj:c,tag:u}=i??{},{onAnchor:d,setAnchors:h,sourceObjects:p}=Un(this,o||"a"),y={aliasDuplicateObjects:r??!0,keepUndefined:l??!1,onAnchor:d,onTagObj:c,replacer:s,schema:this.schema,sourceObjects:p},f=Ae(t,u,y);return a&&C(f)&&(f.flow=!0),h(),f}createPair(t,e,i={}){let s=this.createNode(t,null,i),r=this.createNode(e,null,i);return new O(s,r)}delete(t){return mt(this.contents)?this.contents.delete(t):!1}deleteIn(t){return ct(t)?this.contents==null?!1:(this.contents=null,!0):mt(this.contents)?this.contents.deleteIn(t):!1}get(t,e){return C(this.contents)?this.contents.get(t,e):void 0}getIn(t,e){return ct(t)?!e&&E(this.contents)?this.contents.value:this.contents:C(this.contents)?this.contents.getIn(t,e):void 0}has(t){return C(this.contents)?this.contents.has(t):!1}hasIn(t){return ct(t)?this.contents!==void 0:C(this.contents)?this.contents.hasIn(t):!1}set(t,e){this.contents==null?this.contents=Tt(this.schema,[t],e):mt(this.contents)&&this.contents.set(t,e)}setIn(t,e){ct(t)?this.contents=e:this.contents==null?this.contents=Tt(this.schema,Array.from(t),e):mt(this.contents)&&this.contents.setIn(t,e)}setSchema(t,e={}){typeof t=="number"&&(t=String(t));let i;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new fe({version:"1.1"}),i={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new fe({version:t}),i={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,i=null;break;default:{let s=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${s}`)}}if(e.schema instanceof Object)this.schema=e.schema;else if(i)this.schema=new Bt(Object.assign(i,e));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:e,mapAsMap:i,maxAliasCount:s,onAnchor:r,reviver:o}={}){let a={anchors:new Map,doc:this,keep:!t,mapAsMap:i===!0,mapKeyWarned:!1,maxAliasCount:typeof s=="number"?s:100},l=R(this.contents,e??"",a);if(typeof r=="function")for(let{count:c,res:u}of a.anchors.values())r(u,c);return typeof o=="function"?Ie(o,{"":l},"",l):l}toJSON(t,e){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:e})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){let e=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${e}`)}return dr(this,t)}};function mt(n){if(C(n))return!0;throw new Error("Expected a YAML collection as document contents")}var Ft=class extends Error{constructor(t,e,i,s){super(),this.name=t,this.code=i,this.message=s,this.pos=e}},re=class extends Ft{constructor(t,e,i){super("YAMLParseError",t,e,i)}},Kt=class extends Ft{constructor(t,e,i){super("YAMLWarning",t,e,i)}},Bs=(n,t)=>e=>{if(e.pos[0]===-1)return;e.linePos=e.pos.map(a=>t.linePos(a));let{line:i,col:s}=e.linePos[0];e.message+=` at line ${i}, column ${s}`;let r=s-1,o=n.substring(t.lineStarts[i-1],t.lineStarts[i]).replace(/[\n\r]+$/,"");if(r>=60&&o.length>80){let a=Math.min(r-39,o.length-79);o="\u2026"+o.substring(a),r-=a-1}if(o.length>80&&(o=o.substring(0,79)+"\u2026"),i>1&&/^ *$/.test(o.substring(0,r))){let a=n.substring(t.lineStarts[i-2],t.lineStarts[i-1]);a.length>80&&(a=a.substring(0,79)+`\u2026
`),o=a+o}if(/[^ ]/.test(o)){let a=1,l=e.linePos[1];l?.line===i&&l.col>s&&(a=Math.max(1,Math.min(l.col-s,80-r)));let c=" ".repeat(r)+"^".repeat(a);e.message+=`:

${o}
${c}
`}};function me(n,{flow:t,indicator:e,next:i,offset:s,onError:r,parentIndent:o,startOnNewline:a}){let l=!1,c=a,u=a,d="",h="",p=!1,y=!1,f=null,g=null,v=null,_=null,x=null,S=null,A=null;for(let k of n)switch(y&&(k.type!=="space"&&k.type!=="newline"&&k.type!=="comma"&&r(k.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),y=!1),f&&(c&&k.type!=="comment"&&k.type!=="newline"&&r(f,"TAB_AS_INDENT","Tabs are not allowed as indentation"),f=null),k.type){case"space":!t&&(e!=="doc-start"||i?.type!=="flow-collection")&&k.source.includes("	")&&(f=k),u=!0;break;case"comment":{u||r(k,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let L=k.source.substring(1)||" ";d?d+=h+L:d=L,h="",c=!1;break}case"newline":c?d?d+=k.source:(!S||e!=="seq-item-ind")&&(l=!0):h+=k.source,c=!0,p=!0,(g||v)&&(_=k),u=!0;break;case"anchor":g&&r(k,"MULTIPLE_ANCHORS","A node can have at most one anchor"),k.source.endsWith(":")&&r(k.offset+k.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),g=k,A??(A=k.offset),c=!1,u=!1,y=!0;break;case"tag":{v&&r(k,"MULTIPLE_TAGS","A node can have at most one tag"),v=k,A??(A=k.offset),c=!1,u=!1,y=!0;break}case e:(g||v)&&r(k,"BAD_PROP_ORDER",`Anchors and tags must be after the ${k.source} indicator`),S&&r(k,"UNEXPECTED_TOKEN",`Unexpected ${k.source} in ${t??"collection"}`),S=k,c=e==="seq-item-ind"||e==="explicit-key-ind",u=!1;break;case"comma":if(t){x&&r(k,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),x=k,c=!1,u=!1;break}default:r(k,"UNEXPECTED_TOKEN",`Unexpected ${k.type} token`),c=!1,u=!1}let w=n[n.length-1],N=w?w.offset+w.source.length:s;return y&&i&&i.type!=="space"&&i.type!=="newline"&&i.type!=="comma"&&(i.type!=="scalar"||i.source!=="")&&r(i.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),f&&(c&&f.indent<=o||i?.type==="block-map"||i?.type==="block-seq")&&r(f,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:x,found:S,spaceBefore:l,comment:d,hasNewline:p,anchor:g,tag:v,newlineAfterProp:_,end:N,start:A??N}}function Re(n){if(!n)return null;switch(n.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(n.source.includes(`
`))return!0;if(n.end){for(let t of n.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(let t of n.items){for(let e of t.start)if(e.type==="newline")return!0;if(t.sep){for(let e of t.sep)if(e.type==="newline")return!0}if(Re(t.key)||Re(t.value))return!0}return!1;default:return!0}}function Ht(n,t,e){if(t?.type==="flow-collection"){let i=t.end[0];i.indent===n&&(i.source==="]"||i.source==="}")&&Re(t)&&e(i,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function qi(n,t,e){let{uniqueKeys:i}=n.options;if(i===!1)return!1;let s=typeof i=="function"?i:(r,o)=>r===o||E(r)&&E(o)&&r.value===o.value;return t.some(r=>s(r.key,e))}var hr="All mapping items must start at the same column";function ur({composeNode:n,composeEmptyNode:t},e,i,s,r){let o=r?.nodeClass??I,a=new o(e.schema);e.atRoot&&(e.atRoot=!1);let l=i.offset,c=null;for(let u of i.items){let{start:d,key:h,sep:p,value:y}=u,f=me(d,{indicator:"explicit-key-ind",next:h??p?.[0],offset:l,onError:s,parentIndent:i.indent,startOnNewline:!0}),g=!f.found;if(g){if(h&&(h.type==="block-seq"?s(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in h&&h.indent!==i.indent&&s(l,"BAD_INDENT",hr)),!f.anchor&&!f.tag&&!p){c=f.end,f.comment&&(a.comment?a.comment+=`
`+f.comment:a.comment=f.comment);continue}(f.newlineAfterProp||Re(h))&&s(h??d[d.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else f.found?.indent!==i.indent&&s(l,"BAD_INDENT",hr);e.atKey=!0;let v=f.end,_=h?n(e,h,f,s):t(e,v,d,null,f,s);e.schema.compat&&Ht(i.indent,h,s),e.atKey=!1,qi(e,a.items,_)&&s(v,"DUPLICATE_KEY","Map keys must be unique");let x=me(p??[],{indicator:"map-value-ind",next:y,offset:_.range[2],onError:s,parentIndent:i.indent,startOnNewline:!h||h.type==="block-scalar"});if(l=x.end,x.found){g&&(y?.type==="block-map"&&!x.hasNewline&&s(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),e.options.strict&&f.start<x.found.offset-1024&&s(_.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let S=y?n(e,y,x,s):t(e,l,p,null,x,s);e.schema.compat&&Ht(i.indent,y,s),l=S.range[2];let A=new O(_,S);e.options.keepSourceTokens&&(A.srcToken=u),a.items.push(A)}else{g&&s(_.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),x.comment&&(_.comment?_.comment+=`
`+x.comment:_.comment=x.comment);let S=new O(_);e.options.keepSourceTokens&&(S.srcToken=u),a.items.push(S)}}return c&&c<l&&s(c,"IMPOSSIBLE","Map comment with trailing content"),a.range=[i.offset,l,c??l],a}function fr({composeNode:n,composeEmptyNode:t},e,i,s,r){let o=r?.nodeClass??H,a=new o(e.schema);e.atRoot&&(e.atRoot=!1),e.atKey&&(e.atKey=!1);let l=i.offset,c=null;for(let{start:u,value:d}of i.items){let h=me(u,{indicator:"seq-item-ind",next:d,offset:l,onError:s,parentIndent:i.indent,startOnNewline:!0});if(!h.found)if(h.anchor||h.tag||d)d?.type==="block-seq"?s(h.end,"BAD_INDENT","All sequence items must start at the same column"):s(l,"MISSING_CHAR","Sequence item without - indicator");else{c=h.end,h.comment&&(a.comment=h.comment);continue}let p=d?n(e,d,h,s):t(e,h.end,u,null,h,s);e.schema.compat&&Ht(i.indent,d,s),l=p.range[2],a.items.push(p)}return a.range=[i.offset,l,c??l],a}function ge(n,t,e,i){let s="";if(n){let r=!1,o="";for(let a of n){let{source:l,type:c}=a;switch(c){case"space":r=!0;break;case"comment":{e&&!r&&i(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let u=l.substring(1)||" ";s?s+=o+u:s=u,o="";break}case"newline":s&&(o+=l),r=!0;break;default:i(a,"UNEXPECTED_TOKEN",`Unexpected ${c} at node end`)}t+=l.length}}return{comment:s,offset:t}}var Fs="Block collections are not allowed within flow collections",Ks=n=>n&&(n.type==="block-map"||n.type==="block-seq");function pr({composeNode:n,composeEmptyNode:t},e,i,s,r){let o=i.start.source==="{",a=o?"flow map":"flow sequence",l=r?.nodeClass??(o?I:H),c=new l(e.schema);c.flow=!0;let u=e.atRoot;u&&(e.atRoot=!1),e.atKey&&(e.atKey=!1);let d=i.offset+i.start.source.length;for(let g=0;g<i.items.length;++g){let v=i.items[g],{start:_,key:x,sep:S,value:A}=v,w=me(_,{flow:a,indicator:"explicit-key-ind",next:x??S?.[0],offset:d,onError:s,parentIndent:i.indent,startOnNewline:!1});if(!w.found){if(!w.anchor&&!w.tag&&!S&&!A){g===0&&w.comma?s(w.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):g<i.items.length-1&&s(w.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),w.comment&&(c.comment?c.comment+=`
`+w.comment:c.comment=w.comment),d=w.end;continue}!o&&e.options.strict&&Re(x)&&s(x,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(g===0)w.comma&&s(w.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(w.comma||s(w.start,"MISSING_CHAR",`Missing , between ${a} items`),w.comment){let N="";e:for(let k of _)switch(k.type){case"comma":case"space":break;case"comment":N=k.source.substring(1);break e;default:break e}if(N){let k=c.items[c.items.length-1];T(k)&&(k=k.value??k.key),k.comment?k.comment+=`
`+N:k.comment=N,w.comment=w.comment.substring(N.length+1)}}if(!o&&!S&&!w.found){let N=A?n(e,A,w,s):t(e,w.end,S,null,w,s);c.items.push(N),d=N.range[2],Ks(A)&&s(N.range,"BLOCK_IN_FLOW",Fs)}else{e.atKey=!0;let N=w.end,k=x?n(e,x,w,s):t(e,N,_,null,w,s);Ks(x)&&s(k.range,"BLOCK_IN_FLOW",Fs),e.atKey=!1;let L=me(S??[],{flow:a,indicator:"map-value-ind",next:A,offset:k.range[2],onError:s,parentIndent:i.indent,startOnNewline:!1});if(L.found){if(!o&&!w.found&&e.options.strict){if(S)for(let M of S){if(M===L.found)break;if(M.type==="newline"){s(M,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}w.start<L.found.offset-1024&&s(L.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else A&&("source"in A&&A.source?.[0]===":"?s(A,"MISSING_CHAR",`Missing space after : in ${a}`):s(L.start,"MISSING_CHAR",`Missing , or : between ${a} items`));let Pe=A?n(e,A,L,s):L.found?t(e,L.end,S,null,L,s):null;Pe?Ks(A)&&s(Pe.range,"BLOCK_IN_FLOW",Fs):L.comment&&(k.comment?k.comment+=`
`+L.comment:k.comment=L.comment);let Ze=new O(k,Pe);if(e.options.keepSourceTokens&&(Ze.srcToken=v),o){let M=c;qi(e,M.items,k)&&s(N,"DUPLICATE_KEY","Map keys must be unique"),M.items.push(Ze)}else{let M=new I(e.schema);M.flow=!0,M.items.push(Ze);let nn=(Pe??k).range;M.range=[k.range[0],nn[1],nn[2]],c.items.push(M)}d=Pe?Pe.range[2]:L.end}}let h=o?"}":"]",[p,...y]=i.end,f=d;if(p?.source===h)f=p.offset+p.source.length;else{let g=a[0].toUpperCase()+a.substring(1),v=u?`${g} must end with a ${h}`:`${g} in block collection must be sufficiently indented and end with a ${h}`;s(d,u?"MISSING_CHAR":"BAD_INDENT",v),p&&p.source.length!==1&&y.unshift(p)}if(y.length>0){let g=ge(y,f,e.options.strict,s);g.comment&&(c.comment?c.comment+=`
`+g.comment:c.comment=g.comment),c.range=[i.offset,f,g.offset]}else c.range=[i.offset,f,f];return c}function Hs(n,t,e,i,s,r){let o=e.type==="block-map"?ur(n,t,e,i,r):e.type==="block-seq"?fr(n,t,e,i,r):pr(n,t,e,i,r),a=o.constructor;return s==="!"||s===a.tagName?(o.tag=a.tagName,o):(s&&(o.tag=s),o)}function mr(n,t,e,i,s){let r=i.tag,o=r?t.directives.tagName(r.source,h=>s(r,"TAG_RESOLVE_FAILED",h)):null;if(e.type==="block-seq"){let{anchor:h,newlineAfterProp:p}=i,y=h&&r?h.offset>r.offset?h:r:h??r;y&&(!p||p.offset<y.offset)&&s(y,"MISSING_CHAR","Missing newline after block sequence props")}let a=e.type==="block-map"?"map":e.type==="block-seq"?"seq":e.start.source==="{"?"map":"seq";if(!r||!o||o==="!"||o===I.tagName&&a==="map"||o===H.tagName&&a==="seq")return Hs(n,t,e,s,o);let l=t.schema.tags.find(h=>h.tag===o&&h.collection===a);if(!l){let h=t.schema.knownTags[o];if(h?.collection===a)t.schema.tags.push(Object.assign({},h,{default:!1})),l=h;else return h?s(r,"BAD_COLLECTION_TYPE",`${h.tag} used for ${a} collection, but expects ${h.collection??"scalar"}`,!0):s(r,"TAG_RESOLVE_FAILED",`Unresolved tag: ${o}`,!0),Hs(n,t,e,s,o)}let c=Hs(n,t,e,s,o,l),u=l.resolve?.(c,h=>s(r,"TAG_RESOLVE_FAILED",h),t.options)??c,d=P(u)?u:new $(u);return d.range=c.range,d.tag=o,l?.format&&(d.format=l.format),d}function Us(n,t,e){let i=t.offset,s=Eo(t,n.options.strict,e);if(!s)return{value:"",type:null,comment:"",range:[i,i,i]};let r=s.mode===">"?$.BLOCK_FOLDED:$.BLOCK_LITERAL,o=t.source?To(t.source):[],a=o.length;for(let f=o.length-1;f>=0;--f){let g=o[f][1];if(g===""||g==="\r")a=f;else break}if(a===0){let f=s.chomp==="+"&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):"",g=i+s.length;return t.source&&(g+=t.source.length),{value:f,type:r,comment:s.comment,range:[i,g,g]}}let l=t.indent+s.indent,c=t.offset+s.length,u=0;for(let f=0;f<a;++f){let[g,v]=o[f];if(v===""||v==="\r")s.indent===0&&g.length>l&&(l=g.length);else{g.length<l&&e(c+g.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),s.indent===0&&(l=g.length),u=f,l===0&&!n.atRoot&&e(c,"BAD_INDENT","Block scalar values in collections must be indented");break}c+=g.length+v.length+1}for(let f=o.length-1;f>=a;--f)o[f][0].length>l&&(a=f+1);let d="",h="",p=!1;for(let f=0;f<u;++f)d+=o[f][0].slice(l)+`
`;for(let f=u;f<a;++f){let[g,v]=o[f];c+=g.length+v.length+1;let _=v[v.length-1]==="\r";if(_&&(v=v.slice(0,-1)),v&&g.length<l){let S=`Block scalar lines must not be less indented than their ${s.indent?"explicit indentation indicator":"first line"}`;e(c-v.length-(_?2:1),"BAD_INDENT",S),g=""}r===$.BLOCK_LITERAL?(d+=h+g.slice(l)+v,h=`
`):g.length>l||v[0]==="	"?(h===" "?h=`
`:!p&&h===`
`&&(h=`

`),d+=h+g.slice(l)+v,h=`
`,p=!0):v===""?h===`
`?d+=`
`:h=`
`:(d+=h+v,h=" ",p=!1)}switch(s.chomp){case"-":break;case"+":for(let f=a;f<o.length;++f)d+=`
`+o[f][0].slice(l);d[d.length-1]!==`
`&&(d+=`
`);break;default:d+=`
`}let y=i+s.length+t.source.length;return{value:d,type:r,comment:s.comment,range:[i,y,y]}}function Eo({offset:n,props:t},e,i){if(t[0].type!=="block-scalar-header")return i(t[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:s}=t[0],r=s[0],o=0,a="",l=-1;for(let h=1;h<s.length;++h){let p=s[h];if(!a&&(p==="-"||p==="+"))a=p;else{let y=Number(p);!o&&y?o=y:l===-1&&(l=n+h)}}l!==-1&&i(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${s}`);let c=!1,u="",d=s.length;for(let h=1;h<t.length;++h){let p=t[h];switch(p.type){case"space":c=!0;case"newline":d+=p.source.length;break;case"comment":e&&!c&&i(p,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),d+=p.source.length,u=p.source.substring(1);break;case"error":i(p,"UNEXPECTED_TOKEN",p.message),d+=p.source.length;break;default:{let y=`Unexpected token in block scalar header: ${p.type}`;i(p,"UNEXPECTED_TOKEN",y);let f=p.source;f&&typeof f=="string"&&(d+=f.length)}}}return{mode:r,indent:o,chomp:a,comment:u,length:d}}function To(n){let t=n.split(/\n( *)/),e=t[0],i=e.match(/^( *)/),r=[i?.[1]?[i[1],e.slice(i[1].length)]:["",e]];for(let o=1;o<t.length;o+=2)r.push([t[o],t[o+1]]);return r}function Vs(n,t,e){let{offset:i,type:s,source:r,end:o}=n,a,l,c=(h,p,y)=>e(i+h,p,y);switch(s){case"scalar":a=$.PLAIN,l=Po(r,c);break;case"single-quoted-scalar":a=$.QUOTE_SINGLE,l=Co(r,c);break;case"double-quoted-scalar":a=$.QUOTE_DOUBLE,l=No(r,c);break;default:return e(n,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${s}`),{value:"",type:null,comment:"",range:[i,i+r.length,i+r.length]}}let u=i+r.length,d=ge(o,u,t,e);return{value:l,type:a,comment:d.comment,range:[i,u,d.offset]}}function Po(n,t){let e="";switch(n[0]){case"	":e="a tab character";break;case",":e="flow indicator character ,";break;case"%":e="directive indicator character %";break;case"|":case">":{e=`block scalar indicator ${n[0]}`;break}case"@":case"`":{e=`reserved character ${n[0]}`;break}}return e&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${e}`),gr(n)}function Co(n,t){return(n[n.length-1]!=="'"||n.length===1)&&t(n.length,"MISSING_CHAR","Missing closing 'quote"),gr(n.slice(1,-1)).replace(/''/g,"'")}function gr(n){let t=/(.*?)\r?\n/sy,e=t.exec(n);if(!e)return n;let i,s;try{i=new RegExp("(?<![ 	])[ 	]+$"),s=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{i=/[ \t]+$/,s=/^[ \t]+|[ \t]+$/g}let r=e[1].replace(i,""),o=" ",a=t.lastIndex;for(;e=t.exec(n);){let c=e[1].replace(s,"");c===""?o===`
`?r+=o:o=`
`:(r+=o+c,o=" "),a=t.lastIndex}let l=/[ \t]*(.*)/sy;return l.lastIndex=a,e=l.exec(n),r+o+(e?.[1]??"")}function No(n,t){let e="";for(let i=1;i<n.length-1;++i){let s=n[i];if(!(s==="\r"&&n[i+1]===`
`))if(s===`
`){let{fold:r,offset:o}=Oo(n,i);e+=r,i=o}else if(s==="\\"){let r=n[++i],o=Io[r];if(o)e+=o;else if(r===`
`)for(r=n[i+1];r===" "||r==="	";)r=n[++i+1];else if(r==="\r"&&n[i+1]===`
`)for(r=n[++i+1];r===" "||r==="	";)r=n[++i+1];else if(r==="x"||r==="u"||r==="U"){let a=r==="x"?2:r==="u"?4:8;e+=Lo(n,i+1,a,t),i+=a}else{let a=n.substr(i-1,2);t(i-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),e+=a}}else if(s===" "||s==="	"){let r=i,o=n[i+1];for(;o===" "||o==="	";)o=n[++i+1];o!==`
`&&!(o==="\r"&&n[i+2]===`
`)&&(e+=i>r?n.slice(r,i+1):s)}else e+=s}return(n[n.length-1]!=='"'||n.length===1)&&t(n.length,"MISSING_CHAR",'Missing closing "quote'),e}function Oo(n,t){let e="",i=n[t+1];for(;(i===" "||i==="	"||i===`
`||i==="\r")&&!(i==="\r"&&n[t+2]!==`
`);)i===`
`&&(e+=`
`),t+=1,i=n[t+1];return e||(e=" "),{fold:e,offset:t}}var Io={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function Lo(n,t,e,i){let s=n.substr(t,e),o=s.length===e&&/^[0-9a-fA-F]+$/.test(s)?parseInt(s,16):NaN;try{return String.fromCodePoint(o)}catch{let a=n.substr(t-2,e+2);return i(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}}function js(n,t,e,i){let{value:s,type:r,comment:o,range:a}=t.type==="block-scalar"?Us(n,t,i):Vs(t,n.options.strict,i),l=e?n.directives.tagName(e.source,d=>i(e,"TAG_RESOLVE_FAILED",d)):null,c;n.options.stringKeys&&n.atKey?c=n.schema[Y]:l?c=Mo(n.schema,s,l,e,i):t.type==="scalar"?c=Do(n,s,t,i):c=n.schema[Y];let u;try{let d=c.resolve(s,h=>i(e??t,"TAG_RESOLVE_FAILED",h),n.options);u=E(d)?d:new $(d)}catch(d){let h=d instanceof Error?d.message:String(d);i(e??t,"TAG_RESOLVE_FAILED",h),u=new $(s)}return u.range=a,u.source=s,r&&(u.type=r),l&&(u.tag=l),c.format&&(u.format=c.format),o&&(u.comment=o),u}function Mo(n,t,e,i,s){if(e==="!")return n[Y];let r=[];for(let a of n.tags)if(!a.collection&&a.tag===e)if(a.default&&a.test)r.push(a);else return a;for(let a of r)if(a.test?.test(t))return a;let o=n.knownTags[e];return o&&!o.collection?(n.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(s(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${e}`,e!=="tag:yaml.org,2002:str"),n[Y])}function Do({atKey:n,directives:t,schema:e},i,s,r){let o=e.tags.find(a=>(a.default===!0||n&&a.default==="key")&&a.test?.test(i))||e[Y];if(e.compat){let a=e.compat.find(l=>l.default&&l.test?.test(i))??e[Y];if(o.tag!==a.tag){let l=t.tagString(o.tag),c=t.tagString(a.tag),u=`Value may be parsed as either ${l} or ${c}`;r(s,"TAG_RESOLVE_FAILED",u,!0)}}return o}function yr(n,t,e){if(t){e??(e=t.length);for(let i=e-1;i>=0;--i){let s=t[i];switch(s.type){case"space":case"comment":case"newline":n-=s.source.length;continue}for(s=t[++i];s?.type==="space";)n+=s.source.length,s=t[++i];break}}return n}var Ro={composeNode:zs,composeEmptyNode:Yi};function zs(n,t,e,i){let s=n.atKey,{spaceBefore:r,comment:o,anchor:a,tag:l}=e,c,u=!0;switch(t.type){case"alias":c=Bo(n,t,i),(a||l)&&i(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":c=js(n,t,l,i),a&&(c.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{c=mr(Ro,n,t,e,i),a&&(c.anchor=a.source.substring(1))}catch(d){let h=d instanceof Error?d.message:String(d);i(t,"RESOURCE_EXHAUSTION",h)}break;default:{let d=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;i(t,"UNEXPECTED_TOKEN",d),u=!1}}return c??(c=Yi(n,t.offset,void 0,null,e,i)),a&&c.anchor===""&&i(a,"BAD_ALIAS","Anchor cannot be an empty string"),s&&n.options.stringKeys&&(!E(c)||typeof c.value!="string"||c.tag&&c.tag!=="tag:yaml.org,2002:str")&&i(l??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),r&&(c.spaceBefore=!0),o&&(t.type==="scalar"&&t.source===""?c.comment=o:c.commentBefore=o),n.options.keepSourceTokens&&u&&(c.srcToken=t),c}function Yi(n,t,e,i,{spaceBefore:s,comment:r,anchor:o,tag:a,end:l},c){let u={type:"scalar",offset:yr(t,e,i),indent:-1,source:""},d=js(n,u,a,c);return o&&(d.anchor=o.source.substring(1),d.anchor===""&&c(o,"BAD_ALIAS","Anchor cannot be an empty string")),s&&(d.spaceBefore=!0),r&&(d.comment=r,d.range[2]=l),d}function Bo({options:n},{offset:t,source:e,end:i},s){let r=new Se(e.substring(1));r.source===""&&s(t,"BAD_ALIAS","Alias cannot be an empty string"),r.source.endsWith(":")&&s(t+e.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let o=t+e.length,a=ge(i,o,n.strict,s);return r.range=[t,o,a.offset],a.comment&&(r.comment=a.comment),r}function br(n,t,{offset:e,start:i,value:s,end:r},o){let a=Object.assign({_directives:t},n),l=new Te(void 0,a),c={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},u=me(i,{indicator:"doc-start",next:s??r?.[0],offset:e,onError:o,parentIndent:0,startOnNewline:!0});u.found&&(l.directives.docStart=!0,s&&(s.type==="block-map"||s.type==="block-seq")&&!u.hasNewline&&o(u.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=s?zs(c,s,u,o):Yi(c,u.end,i,null,u,o);let d=l.contents.range[2],h=ge(r,d,!1,o);return h.comment&&(l.comment=h.comment),l.range=[e,d,h.offset],l}function Ut(n){if(typeof n=="number")return[n,n+1];if(Array.isArray(n))return n.length===2?n:[n[0],n[1]];let{offset:t,source:e}=n;return[t,t+(typeof e=="string"?e.length:1)]}function vr(n){let t="",e=!1,i=!1;for(let s=0;s<n.length;++s){let r=n[s];switch(r[0]){case"#":t+=(t===""?"":i?`

`:`
`)+(r.substring(1)||" "),e=!0,i=!1;break;case"%":n[s+1]?.[0]!=="#"&&(s+=1),e=!1;break;default:e||(i=!0),e=!1}}return{comment:t,afterEmptyLine:i}}var Vt=class{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(e,i,s,r)=>{let o=Ut(e);r?this.warnings.push(new Kt(o,i,s)):this.errors.push(new re(o,i,s))},this.directives=new fe({version:t.version||"1.2"}),this.options=t}decorate(t,e){let{comment:i,afterEmptyLine:s}=vr(this.prelude);if(i){let r=t.contents;if(e)t.comment=t.comment?`${t.comment}
${i}`:i;else if(s||t.directives.docStart||!r)t.commentBefore=i;else if(C(r)&&!r.flow&&r.items.length>0){let o=r.items[0];T(o)&&(o=o.key);let a=o.commentBefore;o.commentBefore=a?`${i}
${a}`:i}else{let o=r.commentBefore;r.commentBefore=o?`${i}
${o}`:i}}if(e){for(let r=0;r<this.errors.length;++r)t.errors.push(this.errors[r]);for(let r=0;r<this.warnings.length;++r)t.warnings.push(this.warnings[r])}else t.errors=this.errors,t.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:vr(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,e=!1,i=-1){for(let s of t)yield*this.next(s);yield*this.end(e,i)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(e,i,s)=>{let r=Ut(t);r[0]+=e,this.onError(r,"BAD_DIRECTIVE",i,s)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{let e=br(this.options,this.directives,t,this.onError);this.atDirectives&&!e.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(e,!1),this.doc&&(yield this.doc),this.doc=e,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{let e=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,i=new re(Ut(t),"UNEXPECTED_TOKEN",e);this.atDirectives||!this.doc?this.errors.push(i):this.doc.errors.push(i);break}case"doc-end":{if(!this.doc){let i="Unexpected doc-end without preceding document";this.errors.push(new re(Ut(t),"UNEXPECTED_TOKEN",i));break}this.doc.directives.docEnd=!0;let e=ge(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),e.comment){let i=this.doc.comment;this.doc.comment=i?`${i}
${e.comment}`:e.comment}this.doc.range[2]=e.offset;break}default:this.errors.push(new re(Ut(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,e=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){let i=Object.assign({_directives:this.directives},this.options),s=new Te(void 0,i);this.atDirectives&&this.onError(e,"MISSING_CHAR","Missing directives-end indicator line"),s.range=[0,e,e],this.decorate(s,!1),yield s}}};var qs=Symbol("break visit"),Fo=Symbol("skip children"),_r=Symbol("remove item");function Xe(n,t){"type"in n&&n.type==="document"&&(n={start:n.start,value:n.value}),wr(Object.freeze([]),n,t)}Xe.BREAK=qs;Xe.SKIP=Fo;Xe.REMOVE=_r;Xe.itemAtPath=(n,t)=>{let e=n;for(let[i,s]of t){let r=e?.[i];if(r&&"items"in r)e=r.items[s];else return}return e};Xe.parentCollection=(n,t)=>{let e=Xe.itemAtPath(n,t.slice(0,-1)),i=t[t.length-1][0],s=e?.[i];if(s&&"items"in s)return s;throw new Error("Parent collection not found")};function wr(n,t,e){let i=e(t,n);if(typeof i=="symbol")return i;for(let s of["key","value"]){let r=t[s];if(r&&"items"in r){for(let o=0;o<r.items.length;++o){let a=wr(Object.freeze(n.concat([[s,o]])),r.items[o],e);if(typeof a=="number")o=a-1;else{if(a===qs)return qs;a===_r&&(r.items.splice(o,1),o-=1)}}typeof i=="function"&&s==="key"&&(i=i(t,n))}}return typeof i=="function"?i(t,n):i}var Ys="\uFEFF",Ws="",Gs="",Wi="";function $r(n){switch(n){case Ys:return"byte-order-mark";case Ws:return"doc-mode";case Gs:return"flow-error-end";case Wi:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(n[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function oe(n){switch(n){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var xr=new Set("0123456789ABCDEFabcdef"),Ho=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),Gi=new Set(",[]{}"),Uo=new Set(` ,[]{}
\r	`),Js=n=>!n||Uo.has(n),jt=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,e=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!e;let i=this.next??"stream";for(;i&&(e||this.hasChars(1));)i=yield*this.parseNext(i)}atLineEnd(){let t=this.pos,e=this.buffer[t];for(;e===" "||e==="	";)e=this.buffer[++t];return!e||e==="#"||e===`
`?!0:e==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let e=this.buffer[t];if(this.indentNext>0){let i=0;for(;e===" ";)e=this.buffer[++i+t];if(e==="\r"){let s=this.buffer[i+t+1];if(s===`
`||!s&&!this.atEnd)return t+i+1}return e===`
`||i>=this.indentNext||!e&&!this.atEnd?t+i:-1}if(e==="-"||e==="."){let i=this.buffer.substr(t,3);if((i==="---"||i==="...")&&oe(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===Ys&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let e=t.length,i=t.indexOf("#");for(;i!==-1;){let r=t[i-1];if(r===" "||r==="	"){e=i-1;break}else i=t.indexOf("#",i+1)}for(;;){let r=t[e-1];if(r===" "||r==="	")e-=1;else break}let s=(yield*this.pushCount(e))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-s),this.pushNewline(),"stream"}if(this.atLineEnd()){let e=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-e),yield*this.pushNewline(),"stream"}return yield Ws,yield*this.parseLineStart()}*parseLineStart(){let t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let e=this.peek(3);if((e==="---"||e==="...")&&oe(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,e==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!oe(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[t,e]=this.peek(2);if(!e&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&oe(e)){let i=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=i,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let t=this.getLine();if(t===null)return this.setNext("doc");let e=yield*this.pushIndicators();switch(t[e]){case"#":yield*this.pushCount(t.length-e);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(Js),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return e+=yield*this.parseBlockScalarHeader(),e+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-e),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,e,i=-1;do t=yield*this.pushNewline(),t>0?(e=yield*this.pushSpaces(!1),this.indentValue=i=e):e=0,e+=yield*this.pushSpaces(!0);while(t+e>0);let s=this.getLine();if(s===null)return this.setNext("flow");if((i!==-1&&i<this.indentNext&&s[0]!=="#"||i===0&&(s.startsWith("---")||s.startsWith("..."))&&oe(s[3]))&&!(i===this.indentNext-1&&this.flowLevel===1&&(s[0]==="]"||s[0]==="}")))return this.flowLevel=0,yield Gs,yield*this.parseLineStart();let r=0;for(;s[r]===",";)r+=yield*this.pushCount(1),r+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(r+=yield*this.pushIndicators(),s[r]){case void 0:return"flow";case"#":return yield*this.pushCount(s.length-r),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(Js),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let o=this.charAt(1);if(this.flowKey||oe(o)||o===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let t=this.charAt(0),e=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;e!==-1&&this.buffer[e+1]==="'";)e=this.buffer.indexOf("'",e+2);else for(;e!==-1;){let r=0;for(;this.buffer[e-1-r]==="\\";)r+=1;if(r%2===0)break;e=this.buffer.indexOf('"',e+1)}let i=this.buffer.substring(0,e),s=i.indexOf(`
`,this.pos);if(s!==-1){for(;s!==-1;){let r=this.continueScalar(s+1);if(r===-1)break;s=i.indexOf(`
`,r)}s!==-1&&(e=s-(i[s-1]==="\r"?2:1))}if(e===-1){if(!this.atEnd)return this.setNext("quoted-scalar");e=this.buffer.length}return yield*this.pushToIndex(e+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){let e=this.buffer[++t];if(e==="+")this.blockScalarKeep=!0;else if(e>"0"&&e<="9")this.blockScalarIndent=Number(e)-1;else if(e!=="-")break}return yield*this.pushUntil(e=>oe(e)||e==="#")}*parseBlockScalar(){let t=this.pos-1,e=0,i;e:for(let r=this.pos;i=this.buffer[r];++r)switch(i){case" ":e+=1;break;case`
`:t=r,e=0;break;case"\r":{let o=this.buffer[r+1];if(!o&&!this.atEnd)return this.setNext("block-scalar");if(o===`
`)break}default:break e}if(!i&&!this.atEnd)return this.setNext("block-scalar");if(e>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=e:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let r=this.continueScalar(t+1);if(r===-1)break;t=this.buffer.indexOf(`
`,r)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let s=t+1;for(i=this.buffer[s];i===" ";)i=this.buffer[++s];if(i==="	"){for(;i==="	"||i===" "||i==="\r"||i===`
`;)i=this.buffer[++s];t=s-1}else if(!this.blockScalarKeep)do{let r=t-1,o=this.buffer[r];o==="\r"&&(o=this.buffer[--r]);let a=r;for(;o===" ";)o=this.buffer[--r];if(o===`
`&&r>=this.pos&&r+1+e>a)t=r;else break}while(!0);return yield Wi,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let t=this.flowLevel>0,e=this.pos-1,i=this.pos-1,s;for(;s=this.buffer[++i];)if(s===":"){let r=this.buffer[i+1];if(oe(r)||t&&Gi.has(r))break;e=i}else if(oe(s)){let r=this.buffer[i+1];if(s==="\r"&&(r===`
`?(i+=1,s=`
`,r=this.buffer[i+1]):e=i),r==="#"||t&&Gi.has(r))break;if(s===`
`){let o=this.continueScalar(i+1);if(o===-1)break;i=Math.max(i,o-2)}}else{if(t&&Gi.has(s))break;e=i}return!s&&!this.atEnd?this.setNext("plain-scalar"):(yield Wi,yield*this.pushToIndex(e+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,e){let i=this.buffer.slice(this.pos,t);return i?(yield i,this.pos+=i.length,i.length):(e&&(yield""),0)}*pushIndicators(){let t=0;e:for(;;){switch(this.charAt(0)){case"!":t+=yield*this.pushTag(),t+=yield*this.pushSpaces(!0);continue e;case"&":t+=yield*this.pushUntil(Js),t+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let e=this.flowLevel>0,i=this.charAt(1);if(oe(i)||e&&Gi.has(i)){e?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,t+=yield*this.pushCount(1),t+=yield*this.pushSpaces(!0);continue e}}}break e}return t}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,e=this.buffer[t];for(;!oe(e)&&e!==">";)e=this.buffer[++t];return yield*this.pushToIndex(e===">"?t+1:t,!1)}else{let t=this.pos+1,e=this.buffer[t];for(;e;)if(Ho.has(e))e=this.buffer[++t];else if(e==="%"&&xr.has(this.buffer[t+1])&&xr.has(this.buffer[t+2]))e=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){let t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let e=this.pos-1,i;do i=this.buffer[++e];while(i===" "||t&&i==="	");let s=e-this.pos;return s>0&&(yield this.buffer.substr(this.pos,s),this.pos=e),s}*pushUntil(t){let e=this.pos,i=this.buffer[e];for(;!t(i);)i=this.buffer[++e];return yield*this.pushToIndex(e,!1)}};var zt=class{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let e=0,i=this.lineStarts.length;for(;e<i;){let r=e+i>>1;this.lineStarts[r]<t?e=r+1:i=r}if(this.lineStarts[e]===t)return{line:e+1,col:1};if(e===0)return{line:0,col:t};let s=this.lineStarts[e-1];return{line:e,col:t-s+1}}}};function Be(n,t){for(let e=0;e<n.length;++e)if(n[e].type===t)return!0;return!1}function kr(n){for(let t=0;t<n.length;++t)switch(n[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function Ar(n){switch(n?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Ji(n){switch(n.type){case"document":return n.start;case"block-map":{let t=n.items[n.items.length-1];return t.sep??t.start}case"block-seq":return n.items[n.items.length-1].start;default:return[]}}function gt(n){if(n.length===0)return[];let t=n.length;e:for(;--t>=0;)switch(n[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;n[++t]?.type==="space";);return n.splice(t,n.length)}function Xi(n,t){if(t.length<1e5)Array.prototype.push.apply(n,t);else for(let e=0;e<t.length;++e)n.push(t[e])}function Sr(n){if(n.start.type==="flow-seq-start")for(let t of n.items)t.sep&&!t.value&&!Be(t.start,"explicit-key-ind")&&!Be(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,Ar(t.value)?t.value.end?Xi(t.value.end,t.sep):t.value.end=t.sep:Xi(t.start,t.sep),delete t.sep)}var qt=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new jt,this.onNewLine=t}*parse(t,e=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let i of this.lexer.lex(t,e))yield*this.next(i);e||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}let e=$r(t);if(e)if(e==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=e,yield*this.step(),e){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{let i=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:i,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let t=this.peek(1);if(this.type==="doc-end"&&t?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){let e=t??this.stack.pop();if(!e)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield e;else{let i=this.peek(1);switch(e.type==="block-scalar"?e.indent="indent"in i?i.indent:0:e.type==="flow-collection"&&i.type==="document"&&(e.indent=0),e.type==="flow-collection"&&Sr(e),i.type){case"document":i.value=e;break;case"block-scalar":i.props.push(e);break;case"block-map":{let s=i.items[i.items.length-1];if(s.value){i.items.push({start:[],key:e,sep:[]}),this.onKeyLine=!0;return}else if(s.sep)s.value=e;else{Object.assign(s,{key:e,sep:[]}),this.onKeyLine=!s.explicitKey;return}break}case"block-seq":{let s=i.items[i.items.length-1];s.value?i.items.push({start:[],value:e}):s.value=e;break}case"flow-collection":{let s=i.items[i.items.length-1];!s||s.value?i.items.push({start:[],key:e,sep:[]}):s.sep?s.value=e:Object.assign(s,{key:e,sep:[]});return}default:yield*this.pop(),yield*this.pop(e)}if((i.type==="document"||i.type==="block-map"||i.type==="block-seq")&&(e.type==="block-map"||e.type==="block-seq")){let s=e.items[e.items.length-1];s&&!s.sep&&!s.value&&s.start.length>0&&kr(s.start)===-1&&(e.indent===0||s.start.every(r=>r.type!=="comment"||r.indent<e.indent))&&(i.type==="document"?i.end=s.start:i.items.push({start:s.start}),e.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{kr(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}let e=this.startBlockValue(t);e?this.stack.push(e):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){let e=Ji(this.peek(2)),i=gt(e),s;t.end?(s=t.end,s.push(this.sourceToken),delete t.end):s=[this.sourceToken];let r={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:i,key:t,sep:s}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=r}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){let e=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,e.value){let i="end"in e.value?e.value.end:void 0;(Array.isArray(i)?i[i.length-1]:void 0)?.type==="comment"?i?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else e.sep?e.sep.push(this.sourceToken):e.start.push(this.sourceToken);return;case"space":case"comment":if(e.value)t.items.push({start:[this.sourceToken]});else if(e.sep)e.sep.push(this.sourceToken);else{if(this.atIndentedComment(e.start,t.indent)){let s=t.items[t.items.length-2]?.value?.end;if(Array.isArray(s)){Xi(s,e.start),s.push(this.sourceToken),t.items.pop();return}}e.start.push(this.sourceToken)}return}if(this.indent>=t.indent){let i=!this.onKeyLine&&this.indent===t.indent,s=i&&(e.sep||e.explicitKey)&&this.type!=="seq-item-ind",r=[];if(s&&e.sep&&!e.value){let o=[];for(let a=0;a<e.sep.length;++a){let l=e.sep[a];switch(l.type){case"newline":o.push(a);break;case"space":break;case"comment":l.indent>t.indent&&(o.length=0);break;default:o.length=0}}o.length>=2&&(r=e.sep.splice(o[1]))}switch(this.type){case"anchor":case"tag":s||e.value?(r.push(this.sourceToken),t.items.push({start:r}),this.onKeyLine=!0):e.sep?e.sep.push(this.sourceToken):e.start.push(this.sourceToken);return;case"explicit-key-ind":!e.sep&&!e.explicitKey?(e.start.push(this.sourceToken),e.explicitKey=!0):s||e.value?(r.push(this.sourceToken),t.items.push({start:r,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(e.explicitKey)if(e.sep)if(e.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(Be(e.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,key:null,sep:[this.sourceToken]}]});else if(Ar(e.key)&&!Be(e.sep,"newline")){let o=gt(e.start),a=e.key,l=e.sep;l.push(this.sourceToken),delete e.key,delete e.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:a,sep:l}]})}else r.length>0?e.sep=e.sep.concat(r,this.sourceToken):e.sep.push(this.sourceToken);else if(Be(e.start,"newline"))Object.assign(e,{key:null,sep:[this.sourceToken]});else{let o=gt(e.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]})}else e.sep?e.value||s?t.items.push({start:r,key:null,sep:[this.sourceToken]}):Be(e.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):e.sep.push(this.sourceToken):Object.assign(e,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let o=this.flowScalar(this.type);s||e.value?(t.items.push({start:r,key:o,sep:[]}),this.onKeyLine=!0):e.sep?this.stack.push(o):(Object.assign(e,{key:o,sep:[]}),this.onKeyLine=!0);return}default:{let o=this.startBlockValue(t);if(o){if(o.type==="block-seq"){if(!e.explicitKey&&e.sep&&!Be(e.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else i&&t.items.push({start:r});this.stack.push(o);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){let e=t.items[t.items.length-1];switch(this.type){case"newline":if(e.value){let i="end"in e.value?e.value.end:void 0;(Array.isArray(i)?i[i.length-1]:void 0)?.type==="comment"?i?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else e.start.push(this.sourceToken);return;case"space":case"comment":if(e.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(e.start,t.indent)){let s=t.items[t.items.length-2]?.value?.end;if(Array.isArray(s)){Xi(s,e.start),s.push(this.sourceToken),t.items.pop();return}}e.start.push(this.sourceToken)}return;case"anchor":case"tag":if(e.value||this.indent<=t.indent)break;e.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;e.value||Be(e.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):e.start.push(this.sourceToken);return}if(this.indent>t.indent){let i=this.startBlockValue(t);if(i){this.stack.push(i);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){let e=t.items[t.items.length-1];if(this.type==="flow-error-end"){let i;do yield*this.pop(),i=this.peek(1);while(i?.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!e||e.sep?t.items.push({start:[this.sourceToken]}):e.start.push(this.sourceToken);return;case"map-value-ind":!e||e.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):e.sep?e.sep.push(this.sourceToken):Object.assign(e,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!e||e.value?t.items.push({start:[this.sourceToken]}):e.sep?e.sep.push(this.sourceToken):e.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let s=this.flowScalar(this.type);!e||e.value?t.items.push({start:[],key:s,sep:[]}):e.sep?this.stack.push(s):Object.assign(e,{key:s,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}let i=this.startBlockValue(t);i?this.stack.push(i):(yield*this.pop(),yield*this.step())}else{let i=this.peek(2);if(i.type==="block-map"&&(this.type==="map-value-ind"&&i.indent===t.indent||this.type==="newline"&&!i.items[i.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&i.type!=="flow-collection"){let s=Ji(i),r=gt(s);Sr(t);let o=t.end.splice(1,t.end.length);o.push(this.sourceToken);let a={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:r,key:t,sep:o}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let e=Ji(t),i=gt(e);return i.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let e=Ji(t),i=gt(e);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,e){return this.type!=="comment"||this.indent<=e?!1:t.every(i=>i.type==="newline"||i.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function Vo(n){let t=n.prettyErrors!==!1;return{lineCounter:n.lineCounter||t&&new zt||null,prettyErrors:t}}function Xs(n,t={}){let{lineCounter:e,prettyErrors:i}=Vo(t),s=new qt(e?.addNewLine),r=new Vt(t),o=null;for(let a of r.compose(s.parse(n),!0,n.length))if(!o)o=a;else if(o.options.logLevel!=="silent"){o.errors.push(new re(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return i&&e&&(o.errors.forEach(Bs(n,e)),o.warnings.forEach(Bs(n,e))),o}function Qs(n,t,e){let i=null;if(typeof t=="function"||Array.isArray(t)?i=t:e===void 0&&t&&(e=t),typeof e=="string"&&(e=e.length),typeof e=="number"){let s=Math.round(e);e=s<1?void 0:s>8?{indent:8}:{indent:s}}if(n===void 0){let{keepUndefined:s}=e??t??{};if(!s)return}return Z(n)&&!i?n.toString(e):new Te(n,i,e).toString(e)}function Er(n){if(!n||typeof n!="object"||Array.isArray(n))return!1;let t=n;return typeof t.condition!="string"||!t.condition.trim()?!1:!["and","or","not"].includes(t.condition)||Array.isArray(t.conditions)&&t.conditions.every(Er)}function Tr(n,t){return Qs(t?n:n[0])}function Pr(n,t){let e=Xs(n),i=e.errors[0]??e.warnings[0];if(i)throw i;let s=JSON.parse(JSON.stringify(e.toJS(),(o,a)=>{if(typeof a=="number"&&!Number.isFinite(a))throw new Error("Numbers must be finite");return a})),r=t?s:[s];return Array.isArray(r)&&r.every(Er)?r:null}var Qi={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Qe=n=>(...t)=>({_$litDirective$:n,values:t}),Fe=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var{I:zo}=$n,Cr=n=>n;var Or=n=>n.strings===void 0,Nr=()=>document.createComment(""),yt=(n,t,e)=>{let i=n._$AA.parentNode,s=t===void 0?n._$AB:t._$AA;if(e===void 0){let r=i.insertBefore(Nr(),s),o=i.insertBefore(Nr(),s);e=new zo(r,o,n,n.options)}else{let r=e._$AB.nextSibling,o=e._$AM,a=o!==n;if(a){let l;e._$AQ?.(n),e._$AM=n,e._$AP!==void 0&&(l=n._$AU)!==o._$AU&&e._$AP(l)}if(r!==s||a){let l=e._$AA;for(;l!==r;){let c=Cr(l).nextSibling;Cr(i).insertBefore(l,s),l=c}}}return e},Ke=(n,t,e=n)=>(n._$AI(t,e),n),qo={},Zi=(n,t=qo)=>n._$AH=t,Ir=n=>n._$AH,es=n=>{n._$AR(),n._$AA.remove()};var Lr=(n,t,e)=>{let i=new Map;for(let s=t;s<=e;s++)i.set(n[s],s);return i},Zs=Qe(class extends Fe{constructor(n){if(super(n),n.type!==Qi.CHILD)throw Error("repeat() can only be used in text expressions")}dt(n,t,e){let i;e===void 0?e=t:t!==void 0&&(i=t);let s=[],r=[],o=0;for(let a of n)s[o]=i?i(a,o):o,r[o]=e(a,o),o++;return{values:r,keys:s}}render(n,t,e){return this.dt(n,t,e).values}update(n,[t,e,i]){let s=Ir(n),{values:r,keys:o}=this.dt(t,e,i);if(!Array.isArray(s))return this.ut=o,r;let a=this.ut??=[],l=[],c,u,d=0,h=s.length-1,p=0,y=r.length-1;for(;d<=h&&p<=y;)if(s[d]===null)d++;else if(s[h]===null)h--;else if(a[d]===o[p])l[p]=Ke(s[d],r[p]),d++,p++;else if(a[h]===o[y])l[y]=Ke(s[h],r[y]),h--,y--;else if(a[d]===o[y])l[y]=Ke(s[d],r[y]),yt(n,l[y+1],s[d]),d++,y--;else if(a[h]===o[p])l[p]=Ke(s[h],r[p]),yt(n,s[d],s[h]),h--,p++;else if(c===void 0&&(c=Lr(o,p,y),u=Lr(a,d,h)),c.has(a[d]))if(c.has(a[h])){let f=u.get(o[p]),g=f!==void 0?s[f]:null;if(g===null){let v=yt(n,s[d]);Ke(v,r[p]),l[p]=v}else l[p]=Ke(g,r[p]),yt(n,s[d],g),s[f]=null;p++}else es(s[h]),h--;else es(s[d]),d++;for(;p<=y;){let f=yt(n,l[y+1]);Ke(f,r[p]),l[p++]=f}for(;d<=h;){let f=s[d++];f!==null&&es(f)}return this.ut=o,Zi(n,l),ve}});var Yo={en:{x:"Input",y:"Output",add:"Add point",remove:"Delete",save:"Save",discard:"Discard",edit:"Edit curve",conflict:"Changed elsewhere. Discard to reload before saving.",invalid:"Check points: finite numbers, ascending unique inputs within axis limits and outputs within limits.",failed:"Could not save",unavailable:"Input unavailable",wrap:"Wrapping",clamp:"Clamped",dirty:"Unsaved changes",saved:"Saved"},de:{x:"Eingang",y:"Ausgang",add:"Punkt hinzuf\xFCgen",remove:"L\xF6schen",save:"Speichern",discard:"Verwerfen",edit:"Kurve bearbeiten",conflict:"Andernorts ge\xE4ndert. Vor dem Speichern verwerfen und neu laden.",invalid:"Punkte pr\xFCfen: endliche Zahlen, aufsteigende eindeutige Eing\xE4nge und Ausg\xE4nge innerhalb der Grenzen.",failed:"Speichern fehlgeschlagen",unavailable:"Eingang nicht verf\xFCgbar",wrap:"Umlaufend",clamp:"Begrenzt",dirty:"Ungespeicherte \xC4nderungen",saved:"Gespeichert"}},Yt=class extends B{constructor(){super();this.selected=null;this.revision=0;this.base="";this.beforeUnload=e=>{this.dirty&&(e.preventDefault(),e.returnValue="")};this.onPointKeyDown=e=>{if(!this.editable||!this.editing||this.saving||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey)return;let i=e.composedPath(),s=i.some(r=>r instanceof HTMLElement&&(r.matches("input, textarea, select")||r.isContentEditable));if(e.key==="Escape")this.selected=null;else if(!s&&(e.key==="Delete"||e.key==="Backspace")&&this.selected!==null)this.points.length>1&&(this.points=Et(this.points.filter((r,o)=>o!==this.selected))),this.selected=null,this.focus();else if(!s&&e.code==="Space"&&!e.repeat&&!i.some(r=>r instanceof Element&&r.matches("button, a")))this.points.length<48&&this.add();else return;e.preventDefault(),e.stopPropagation()};this.graphOnly=!1,this.offset=0,this.embedded=!1,this.editable=!1,this.language="en",this.points=[],this.editing=!1,this.message="",this.saving=!1}connectedCallback(){super.connectedCallback(),this.tabIndex=0,this.addEventListener("keydown",this.onPointKeyDown),window.addEventListener("beforeunload",this.beforeUnload)}disconnectedCallback(){this.removeEventListener("keydown",this.onPointKeyDown),window.removeEventListener("beforeunload",this.beforeUnload),super.disconnectedCallback()}get text(){return Yo[this.language.startsWith("de")?"de":"en"]}get dirty(){return!this.embedded&&JSON.stringify(this.points)!==this.base}willUpdate(e){this.embedded&&e.has("points")&&this.dispatchEvent(new CustomEvent("numeric-points-changed",{detail:F(this.points)})),!this.embedded&&e.has("data")&&this.data&&(!this.base||!this.dirty)&&!this.saving&&this.reset()}reset(){this.selected=null,this.points=F(this.data.schedule.curve??[]),this.revision=this.data.revision,this.base=JSON.stringify(this.points),this.message=""}confirmLeave(e){return this.dirty?window.confirm(e)?(this.reset(),!0):!1:!0}changed(e,i,s){this.points=this.points.map((r,o)=>o===e?{...r,[i]:s}:r)}get valid(){let e=this.data.config.axis;return this.points.length>=1&&this.points.length<=48&&this.points.every((i,s)=>Number.isFinite(i.x)&&Number.isFinite(i.v)&&i.x>=e.min&&i.x<=e.max&&(!e.wrap||i.x<e.max)&&(s===0||i.x>this.points[s-1].x)&&i.v>=this.data.config.min&&i.v<=this.data.config.max)}async save(){if(!this.valid){this.message=this.text.invalid;return}this.saving=!0;try{let e=await ci(this.hass,this.data.entry_id,this.revision,{...this.data.schedule,curve:this.points});e.ok?(this.revision=e.revision,this.base=JSON.stringify(this.points),this.message=this.text.saved):this.message=e.conflict?this.text.conflict:this.text.invalid}catch{this.message=this.text.failed}finally{this.saving=!1}}add(){let e=this.data.config.axis,i=[e.min-e.step,...this.points.map(o=>o.x),e.max],s,r=0;for(let o=1;o<i.length;o++){let a=e.min+we((i[o-1]+i[o])/2-e.min,e.step);i[o]-i[o-1]>r&&a>=e.min&&a<=e.max&&(!e.wrap||a<e.max)&&!this.points.some(l=>l.x===a)&&(s=a,r=i[o]-i[o-1])}s!==void 0&&(this.points=[...this.points,{x:s,v:this.data.config.min}].sort((o,a)=>o.x-a.x),this.selected=this.points.findIndex(o=>o.x===s))}render(){if(!this.data?.config.axis)return b;let{config:e,state:i}=this.data,s=e.axis,r=!this.editable&&!this.embedded?i.resolved_profiles?.[i.profile_id]:void 0,o=this.points.some(a=>a.anchor||a.partner_of);return m`
      ${this.graphOnly?b:m`<p>${this.text.x}: ${i.input_value==null?"\u2014":Ce(i.input_value,10**-(e.input_decimals??2),this.language)} → ${this.text.y}: ${i.value??"\u2014"} ${e.unit??""}</p>
      <p class="muted">${s.source==="sensor"?s.input_entity:s.source==="day_of_week"?this.language.startsWith("de")?"Wochentag (1 = Mo, 7 = So; Bruchteile = Tageszeit)":"Day of week (1 = Mon, 7 = Sun; fractions = time of day)":s.source} · ${s.min}…${s.max} · ${s.wrap?this.text.wrap:this.text.clamp}</p>`}
      ${i.input_available===!1?m`<p role="status">${this.text.unavailable}</p>`:b}
      <curve-scheduler-curve
        .showLegend=${this.showLegend&&!this.editable&&!this.embedded}
        .offset=${this.offset}
        .axis=${s} .numericPoints=${this.valid?this.points:[]}
        .displayPoints=${r?r.points??[]:void 0}
        .pointPositions=${r?.point_positions}
        .referencePoints=${r&&(o||r.errors.length)?this.points.map(a=>[a.x,a.v]):void 0}
        .mode=${e.interpolation} .min=${e.min} .max=${e.max} .step=${e.step}
        .xLabelStep=${e.x_label_step??0} .yLabelStep=${e.y_label_step??0}
        .unit=${e.unit} .language=${this.language}
        .color=${"var(--plan-color, var(--primary-color))"}
        .editable=${this.editable&&this.editing&&!this.saving} .selected=${this.selected}
        .nowMinute=${i.input_value??null} .nowValue=${i.value}
        .showContinuation=${s.wrap}
        @point-selected=${a=>{this.selected=a.detail.index}}
        @numeric-points-changed=${a=>{a.stopPropagation(),this.points=a.detail.points,this.selected=a.detail.selected}}
      ></curve-scheduler-curve>
      ${this.editable&&!this.embedded?m`<button @click=${()=>{(!this.editing||!this.dirty||window.confirm(this.text.discard))&&(this.editing&&this.reset(),this.editing=!this.editing)}}>${this.text.edit}</button>`:b}
      ${this.editable&&this.editing?m`
        ${s.source==="day_of_week"?gi(this.points,this.selected,this.hass,this.language,a=>{this.points=a}):b}
        ${this.points.map((a,l)=>m`<div class="row" @focusin=${()=>{this.selected=l}}>
          <label>${this.text.x}<input type="number" step=${s.step} min=${s.min} max=${s.max} .value=${String(a.x)} ?disabled=${this.saving} @change=${c=>this.changed(l,"x",Number(c.target.value))}></label>
          <label>${this.text.y}<input type="number" step=${e.step} min=${e.min} max=${e.max} .value=${String(a.v)} ?disabled=${this.saving} @change=${c=>this.changed(l,"v",Number(c.target.value))}></label>
          <button aria-label=${`${this.text.remove} ${l+1}`} ?disabled=${this.saving||this.points.length<=1} @click=${()=>{this.points=Et(this.points.filter((c,u)=>l!==u))}}>${this.text.remove}</button>
        </div>`)}
        <button ?disabled=${this.saving||this.points.length>=48} @click=${this.add}>${this.text.add}</button>
        ${this.embedded?b:m`<button ?disabled=${this.saving} @click=${this.reset}>${this.text.discard}</button>
        <button ?disabled=${this.saving||!this.dirty||!this.valid} @click=${this.save}>${this.text.save}</button>`}
        ${this.dirty?m`<p>${this.text.dirty}</p>`:b}
      `:b}
      <p role="status">${this.message}</p>`}};Yt.properties={showLegend:{type:Boolean},graphOnly:{attribute:!1},offset:{attribute:!1},embedded:{type:Boolean},selected:{state:!0},hass:{attribute:!1},data:{attribute:!1},editable:{type:Boolean},language:{},points:{state:!0},editing:{state:!0},message:{state:!0},saving:{state:!0}},Yt.styles=[ce,V` p { margin: 2px 0; }
    :host { display:block; }
    input { width:100%; box-sizing:border-box; }
    .row { display:flex; justify-content:space-between; gap:8px; align-items:end; margin:8px 0; } label { min-width:0; }
  `];customElements.define("curve-scheduler-numeric-editor",Yt);function Wt(n,t,e){n.splice(e,0,n.splice(t,1)[0])}var en=()=>({condition:"state",entity_id:"",state:""}),Wo=["\xB0C","\xB0F","K","C","F"],Go=[5,15,30,60],Jo=100,Gt=class extends B{constructor(){super();this._calendar=null;this.calendarRequest=0;this.dragPlan=null;this.planDrop=0;this.yamlEdit=null;this.yamlError="";this.t=W("en");this.onBeforeUnload=e=>{this.dirty&&(e.preventDefault(),e.returnValue="")};this.onPointKeyDown=e=>{if(this.config.axis&&this.config.axis.source!=="time_of_day"||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||this._saving||this._tab!=="profiles")return;let i=e.composedPath(),s=i.some(r=>r instanceof HTMLElement&&(r.matches("input, textarea, select")||r.isContentEditable));if(e.key==="Escape")this._selected=null;else if(!s&&(e.key==="Delete"||e.key==="Backspace")&&this._selected!==null)this.deletePoint(this._selected),this.focus();else if(!s&&e.code==="Space"&&!e.repeat&&!i.some(r=>r instanceof HTMLElement&&r.matches("button, a")))this.addPoint();else return;e.preventDefault(),e.stopPropagation()};this.dragActivation=null;this.dragTarget=null;this.reorderAnimation=0;this.language="en",this._undo=[],this._redo=[],this._tab="profiles",this._profileId="",this._selected=null,this._snap=15,this._issues=[],this._message=null,this._saving=!1,this._conflict=!1,this._month="",this._holidays={}}connectedCallback(){super.connectedCallback(),window.addEventListener("beforeunload",this.onBeforeUnload),this.tabIndex=0,this.addEventListener("keydown",this.onPointKeyDown)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("beforeunload",this.onBeforeUnload),this.removeEventListener("keydown",this.onPointKeyDown),clearTimeout(this.messageTimer),clearTimeout(this.dragStartTimer)}willUpdate(e){e.has("language")&&(this.t=W(this.language)),e.has("data")&&this.data&&!this._saving&&(this._draft?(this.data.revision!==this._baseRevision||JSON.stringify(e.get("data")?.config)!==JSON.stringify(this.data.config))&&(this.dirty?this._conflict=!0:this.resetTo(this.data)):this.resetTo(this.data)),(e.has("_draft")||e.has("_month")||e.has("data"))&&(this._calendar=null),this._month||(this._month=`${We(new Date).slice(0,8)}01`)}updated(e){(e.has("_tab")||e.has("_month")||e.has("_draft")||e.has("data"))&&this._tab==="week"&&(this.loadHolidays(this._month),this.loadCalendar()),(e.has("_draft")||e.has("_base"))&&this.dispatchEvent(new CustomEvent("dirty-changed",{detail:{dirty:this.dirty},bubbles:!0,composed:!0}))}resetTo(e){this._base=F(e.schedule),this._base.activations=this._base.activations?.map(s=>({profile:s.profile,...s.delay?{delay:s.delay}:{},conditions:le(s)})),this._draft=F(this._base),this._baseRevision=e.revision,this._undo=[],this._redo=[],this._issues=[],this._conflict=!1,this._profileId in this._draft.profiles||(this._profileId=Object.keys(this._draft.profiles)[0]??"",this._selected=null);let i=this._draft.profiles[this._profileId]?.points??[];this._selected!==null&&this._selected>=i.length&&(this._selected=null)}get dirty(){return this._draft!==void 0&&JSON.stringify(this._draft)!==JSON.stringify(this._base)}change(e){let i=F(this._draft);e(i),i.profile_order&&(i.profile_order=[...i.profile_order.filter(s=>Object.hasOwn(i.profiles,s)),...Object.keys(i.profiles).filter(s=>!i.profile_order.includes(s))]),JSON.stringify(i)!==JSON.stringify(this._draft)&&(this._undo=[...this._undo,this._draft].slice(-Jo),this._redo=[],this._draft=i,this._issues=[])}undo(){let e=this._undo[this._undo.length-1];e&&(this._redo=[...this._redo,this._draft],this._undo=this._undo.slice(0,-1),this._draft=e,this.fixSelection())}redo(){let e=this._redo[this._redo.length-1];e&&(this._undo=[...this._undo,this._draft],this._redo=this._redo.slice(0,-1),this._draft=e,this.fixSelection())}discard(e=!0){e&&this.dirty&&!window.confirm(this.t("editor.confirm_discard"))||(this.resetTo(this.data),this._draft=F(this._base))}fixSelection(){this._profileId in this._draft.profiles||(this._profileId=Object.keys(this._draft.profiles)[0]??"",this._selected=null);let e=this._draft.profiles[this._profileId]?.points.length??0;this._selected!==null&&this._selected>=e&&(this._selected=null)}confirmLeave(){return this.dirty?window.confirm(this.t("editor.confirm_leave"))?(this.discard(!1),!0):!1:!0}showMessage(e,i=4e3){this._message=e,clearTimeout(this.messageTimer),i>0&&(this.messageTimer=setTimeout(()=>this._message=null,i))}async save(){if(this._saving)return;let e=this._draft,i=Ln(e,this.data.config.min,this.data.config.max,this.config.axis);if(i.length){this._issues=i,this.showMessage({kind:"error",text:this.t("editor.fix_errors")},0);return}this._saving=!0;try{let s=await ci(this.hass,this.data.entry_id,this._baseRevision,e);s.ok?(this._base=F(e),this._baseRevision=s.revision,this._draft===e&&(this._undo=[],this._redo=[]),this._issues=[],this._conflict=!1,this.showMessage({kind:"success",text:this.t("editor.saved")})):s.conflict?this._conflict=!0:(this._issues=s.errors,this.showMessage({kind:"error",text:this.t("editor.fix_errors")},0))}catch(s){this.showMessage({kind:"error",text:this.t("card.connection_error",{message:s.message??s})},0)}finally{this._saving=!1}}reloadAfterConflict(){this.resetTo(this.data),this._message=null}get config(){return this.data.config}get profile(){return this._draft.profiles[this._profileId]}valueLabel(){return Wo.includes(this.config.unit??"")?this.t("point.value"):this.t("point.value_generic")}fmt(e){return Ne(e,this.config.step,this.config.unit,this.language)}normalizeValue(e){let{min:i,max:s,step:r}=this.config;return D(we(D(e,i,s),r),i,s)}describeIssue(e){let i=`error.${e.code}`,s={...e.params};typeof s.value=="number"&&(s.value=this.fmt(s.value)),typeof s.min=="number"&&e.code==="value_out_of_range"&&(s.min=this.fmt(s.min),s.max=this.fmt(s.max)),Array.isArray(s.usages)&&(s.usages=this.describeUsages(s.usages));let r=Pn(i)?this.t(i,s):this.t("error.unknown",{code:e.code}),o=/^profiles\.([^.]+)/.exec(e.path),a=o?this._draft.profiles[o[1]]:void 0;return a&&e.code!=="profile_in_use"?`${a.name}: ${r}`:r}describeUsages(e){return e.map(i=>{if(i.startsWith("week."))return this.t(`week.day.${i.slice(5)}`);if(i==="fallback_profile")return this.t("usage.fallback_profile");if(i==="holiday_profile")return this.t("usage.holiday_profile");let s=Number(i.split(".")[1]);return i.startsWith("activations.")?this.t("usage.activation",{number:s+1}):this._draft.exceptions[s]?.note||this.t("usage.exception",{number:s+1})}).join(", ")}issuesFor(e){return this._issues.filter(i=>i.path===e||i.path.startsWith(`${e}.`))}selectProfile(e){this._profileId=e,this._selected=null}addProfile(){if(Object.keys(this._draft.profiles).length>=st)return;let e=this.t("profiles.new_name"),i=new Set(Object.values(this._draft.profiles).map(o=>o.name.toLowerCase()));for(let o=2;i.has(e.toLowerCase());o++)e=`${this.t("profiles.new_name")} ${o}`;let s=bs(this._draft,e),r=this.normalizeValue((this.config.min+this.config.max)/2);this.change(o=>{o.profiles[s]={name:e,color:vs(o),points:[{t:"06:00",v:r}],...this.config.axis&&this.config.axis.source!=="time_of_day"?{curve:[{x:this.config.axis.min,v:r}]}:{}}}),this.selectProfile(s)}duplicateProfile(){let e=this.profile;if(!e||Object.keys(this._draft.profiles).length>=st)return;let i=`${e.name} ${this.t("profiles.copy_suffix")}`.slice(0,Ye),s=new Set(Object.values(this._draft.profiles).map(o=>o.name.toLowerCase()));for(let o=2;s.has(i.toLowerCase());o++)i=`${e.name} ${o}`.slice(0,Ye);let r=bs(this._draft,i);this.change(o=>{o.profiles[r]={...F(e),name:i,color:vs(o)}}),this.selectProfile(r)}deleteProfile(){let e=this.profile;if(!e)return;if(Object.keys(this._draft.profiles).length<=1){this.showMessage({kind:"warning",text:this.t("profiles.last")});return}let i=Mn(this._draft,this._profileId);if(i.length){this.showMessage({kind:"warning",text:this.t("profiles.in_use",{name:e.name,usages:this.describeUsages(i)})},8e3);return}if(!window.confirm(this.t("profiles.confirm_delete",{name:e.name})))return;let s=this._profileId;this.change(r=>{delete r.profiles[s]}),this.selectProfile(Object.keys(this._draft.profiles)[0])}renameProfile(e){let i=this._profileId;this.change(s=>{s.profiles[i].name=e.slice(0,Ye)})}recolorProfile(e){let i=this._profileId;this.change(s=>{s.profiles[i].color=e})}copyCurveFrom(e){let i=this._draft.profiles[e],s=this.profile;if(!i||!s||e===this._profileId||!window.confirm(this.t("profiles.confirm_copy",{target:s.name,source:i.name})))return;let r=this._profileId;this.change(o=>{this.config.axis&&this.config.axis.source!=="time_of_day"?o.profiles[r].curve=F(i.curve??[]):o.profiles[r].points=F(i.points)}),this._selected=null}setPoints(e,i){let s=this._profileId;this.change(r=>{r.profiles[s].points=Et(e)}),this._selected=i}addPoint(){let e=this.profile;if(!e)return;if(e.points.length>=ae){this.showMessage({kind:"warning",text:this.t("point.full",{max:ae})});return}let i=Rn(e.points);if(i===void 0)return;let s=this.renderRoot.querySelector("curve-scheduler-curve"),r=this.normalizeValue(s?.curveValue(i)??(this.config.min+this.config.max)/2),o=F(e.points),a=_s(o,{t:_e(i),v:r});this.setPoints(o,a)}deletePoint(e){let i=this.profile;if(!i)return;if(i.points.length<=1){this.showMessage({kind:"warning",text:this.t("point.min")});return}let s=F(i.points);s.splice(e,1),this.setPoints(s,null)}setPointTime(e,i){let s=this.profile;if(!s||!/^\d{1,2}:\d{2}/.test(i)){this.requestUpdate();return}let r=G(i.slice(0,5));r=Math.round(r/K)*K,r>=1440&&(r=1440-K);let o=_e(r);if(s.points.some((u,d)=>d!==e&&u.t===o)){this.showMessage({kind:"warning",text:this.t("point.taken",{time:o})}),this.requestUpdate();return}let a=F(s.points),[l]=a.splice(e,1),c=_s(a,{...l,t:o});this.setPoints(a,c)}setPointValue(e,i){let s=this.profile;if(!s||Number.isNaN(i)){this.requestUpdate();return}let r=F(s.points);r[e]={...r[e],v:this.normalizeValue(i)},this.setPoints(r,e)}nudgePoint(e,i){let s=this.profile?.points[e];s&&this.setPointValue(e,s.v+i*this.config.step)}activationRects(){return new Map([...this.renderRoot.querySelectorAll(".activation")].map(e=>[Number(e.dataset.index),e.getBoundingClientRect()]))}async animateActivations(e,i=s=>s){let s=++this.reorderAnimation;if(await this.updateComplete,!(s!==this.reorderAnimation||window.matchMedia("(prefers-reduced-motion: reduce)").matches))for(let[r,o]of e){let a=this.renderRoot.querySelector(`.activation[data-index="${i(r)}"]`);if(!a)continue;a.getAnimations?.().forEach(u=>u.cancel());let l=a.getBoundingClientRect(),c=o.top-l.top;c&&a.animate?.([{transform:`translateY(${c}px)`},{transform:"translateY(0)"}],{duration:220,easing:"cubic-bezier(.2,.8,.2,1)"})}}moveActivation(e,i){if(e===i||i<0||i>=(this._draft.activations?.length??0))return;let s=this.activationRects();this.change(r=>{Wt(r.activations,e,i)}),this.animateActivations(s,r=>r===e?i:e<i&&r>e&&r<=i?r-1:e>i&&r>=i&&r<e?r+1:r)}previewActivation(e,i){if(this.dragActivation===null||(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move"),i=Math.max(0,Math.min(i,this._draft.activations.length-1)),i===this.dragTarget))return;let s=this.activationRects();this.dragTarget=i,this.animateActivations(s)}finishActivationDrag(e){clearTimeout(this.dragStartTimer);let i=this.dragActivation,s=this.dragTarget;if(i===null)return;let r=this.activationRects();this.dragActivation=null,this.dragTarget=null,e&&s!==null&&i!==s?(this.change(o=>{Wt(o.activations,i,s)}),this.animateActivations(r,o=>o===i?s:i<s&&o>i&&o<=s?o-1:i>s&&o>=s&&o<i?o+1:o)):this.animateActivations(r)}updateActivation(e,i){this.change(s=>{let r=s.activations[e];s.activations[e]={profile:r.profile,delay:r.delay??0,conditions:le(r),...i}})}today(){return this.data.state.now.slice(0,10)}addException(){let e=this.today(),i=Object.keys(this._draft.profiles).find(s=>/urlaub|holiday|vacation|day_off/i.test(s))??Object.keys(this._draft.profiles)[0];this.change(s=>{s.exceptions.push({from:e,to:pi(e,6),profile:i,note:this.t("holiday.note_default")})})}updateException(e,i,s){this.change(r=>{let o=r.exceptions[e];o[i]=i==="note"?s.slice(0,St):s,i==="from"&&o.to<s&&(o.to=s)})}deleteException(e){this.change(i=>{i.exceptions.splice(e,1)})}removePastExceptions(){let e=this.today();this.change(i=>{i.exceptions=i.exceptions.filter(s=>s.to>=e)})}async loadHolidays(e){if(!this.hass)return;let i=Oe(e),s=We(new Date(i.getFullYear(),i.getMonth()+1,0,12)),r=new Set((this._draft.activations??[]).flatMap(le).flatMap(o=>o.condition==="curve_scheduler_holiday"&&typeof o.source=="string"&&o.source?[o.source]:[]));for(let o of r){let a=`${e}/${o}`;if(!this._holidays[a])try{let l=await An(this.hass,this.data.entry_id,e,s,o);this._holidays={...this._holidays,[a]:new Set(l.holidays)}}catch{this._holidays={...this._holidays,[a]:new Set}}}}shiftMonth(e){let i=Oe(this._month);this._month=We(new Date(i.getFullYear(),i.getMonth()+e,1,12))}profileOptions(e){return xe(this._draft).map(i=>m`<option value=${i} ?selected=${i===e}>${this._draft.profiles[i].name}</option>`)}renderTabs(){return m`<div class="tabs" role="tablist">
      ${[["profiles","editor.tab.profiles"],["week","editor.tab.week"],["exceptions","editor.tab.exceptions"]].map(([i,s])=>m`<button
            role="tab"
            class="tab ${this._tab===i?"active":""}"
            aria-selected=${this._tab===i}
            @click=${()=>this._tab=i}
          >
            ${this.t(s)}
          </button>`)}
    </div>`}movePlan(e,i){let s=[...xe(this._draft)],r=s.indexOf(e);r<0||r===i||i<0||i>=s.length||this.change(o=>{o.fallback_profile??=Object.keys(o.profiles)[0],Wt(s,r,i),o.profile_order=s})}finishPlanDrag(e){clearTimeout(this.dragStartTimer);let i=this.dragPlan;this.dragPlan=null,e&&i!==null&&this.movePlan(i,this.planDrop)}renderProfileChips(){let e=xe(this._draft),i=[...e];this.dragPlan!==null&&Wt(i,e.indexOf(this.dragPlan),this.planDrop);let s=e.indexOf(this._profileId);return m`<div class="plan-row">
      <div class="chips" role="tablist"
        @dragover=${r=>{this.dragPlan!==null&&r.preventDefault()}}
        @drop=${r=>{this.dragPlan!==null&&(r.preventDefault(),this.finishPlanDrag(!0))}}>
        ${Zs(e,r=>r,r=>{let o=this._draft.profiles[r],a=i.indexOf(r);return m`<button
            class="chip ${r===this._profileId?"active":""} ${r===this.dragPlan?"drag-preview":""}"
            role="tab"
            aria-selected=${r===this._profileId}
            style=${`--chip-color: ${o.color}; order: ${a}`}
            draggable=${e.length>1?"true":"false"}
            @click=${()=>this.selectProfile(r)}
            @dragstart=${l=>{clearTimeout(this.dragStartTimer),this.dragStartTimer=setTimeout(()=>{this.planDrop=e.indexOf(r),this.dragPlan=r},0),l.dataTransfer&&(l.dataTransfer.effectAllowed="move",l.dataTransfer.setData("text/plain",r))}}
            @dragover=${l=>{if(this.dragPlan===null||r===this.dragPlan)return;l.preventDefault(),l.dataTransfer&&(l.dataTransfer.dropEffect="move");let c=l.currentTarget.getBoundingClientRect(),u=this.dir==="rtl"?l.clientX<c.left+c.width/2:l.clientX>c.left+c.width/2;this.planDrop=a-+(this.planDrop<a)+Number(u)}}
            @dragend=${()=>this.finishPlanDrag(!1)}
          >
            <span class="swatch" style="background: ${o.color}"></span>${o.name||"\u2026"}
          </button>`})}
        <button class="chip add" style=${`order: ${e.length}`}
          ?disabled=${e.length>=st} @click=${()=>this.addProfile()}>
          + ${this.t("profiles.add")}
        </button>
      </div>
      <div class="plan-order row">
        <button aria-label=${this.text("Move plan left","Plan nach links")}
          ?disabled=${s<=0} @click=${()=>this.movePlan(this._profileId,s-1)}>←</button>
        <button aria-label=${this.text("Move plan right","Plan nach rechts")}
          ?disabled=${s<0||s===e.length-1} @click=${()=>this.movePlan(this._profileId,s+1)}>→</button>
      </div>
    </div>`}renderProfileSettings(e){return m`<div class="profile-settings">
      <label class="field grow">
        ${this.t("profiles.name")}
        <input
          type="text"
          .value=${e.name}
          maxlength=${Ye}
          @change=${i=>this.renameProfile(i.target.value)}
        />
      </label>
      <div class="field">
        <span class="muted">${this.t("profiles.color")}</span>
        <div class="colors" role="radiogroup" aria-label=${this.t("profiles.color")}>
          ${ui.map(i=>m`<button
                class="color ${e.color.toLowerCase()===i?"active":""}"
                role="radio"
                aria-checked=${e.color.toLowerCase()===i}
                aria-label=${i}
                style="background: ${i}"
                @click=${()=>this.recolorProfile(i)}
              ></button>`)}
        </div>
      </div>
      <div class="row">
        <label class="check"><input type="checkbox" class="apply-target"
          .checked=${e.apply_target!==!1}
          @change=${i=>{let s=i.target.checked;this.change(r=>{r.profiles[this._profileId].apply_target=s})}}>${this.t("profiles.apply_target")}</label>
        <label class="check"><input type="checkbox" class="apply-offset"
          .checked=${e.apply_offset!==!1}
          @change=${i=>{let s=i.target.checked;this.change(r=>{r.profiles[this._profileId].apply_offset=s})}}>${this.language.startsWith("de")?"Versatz anwenden":"Apply offset"}</label>
        <button @click=${()=>this.duplicateProfile()}>${this.t("profiles.duplicate")}</button>
        <button class="danger" @click=${()=>this.deleteProfile()}>
          ${this.t("profiles.delete")}
        </button>
      </div>
    </div>`}renderSelectedPoint(e){let i=this._selected;if(i===null||!e.points[i])return b;let s=e.points[i];return m`<div class="selected-point" aria-live="polite">
      <div class="muted">${this.t("point.selected")}</div>
      <div class="row">
        <label class="field">
          ${this.t("point.time")}
          <input
            type="time"
            step="300"
            .value=${s.t}
            @change=${r=>this.setPointTime(i,r.target.value)}
          />
        </label>
        ${this.renderValueInput(i,s)}
        <button class="danger" @click=${()=>this.deletePoint(i)}>
          ${this.t("point.delete")}
        </button>
      </div>
    </div>`}renderPlainValueInput(e,i){return m`<input
      class="value"
      type="text"
      inputmode="decimal"
      aria-label=${this.valueLabel()}
      .value=${Ce(i.v,this.config.step,this.language)}
      @change=${s=>this.setPointValue(e,fs(s.target.value))}
    />`}renderValueInput(e,i,s=!0){let r=m`<div class="stepper">
      <button
        class="icon"
        aria-label=${this.t("point.minus")}
        @click=${()=>this.nudgePoint(e,-1)}
      >
        −
      </button>
      <input
        class="value"
        type="text"
        inputmode="decimal"
        aria-label=${this.valueLabel()}
        .value=${Ce(i.v,this.config.step,this.language)}
        @change=${o=>this.setPointValue(e,fs(o.target.value))}
      />
      <button
        class="icon"
        aria-label=${this.t("point.plus")}
        @click=${()=>this.nudgePoint(e,1)}
      >
        +
      </button>
    </div>`;return s?m`<div class="field">
          <span class="muted">${this.valueLabel()}${this.config.unit?` (${this.config.unit})`:""}</span>
          ${r}
        </div>`:r}renderPointTable(e){return m`<table class="points">
        <caption class="muted">
          ${this.t("point.table")}
        </caption>
        <thead>
          <tr>
            <th>${this.t("point.time")}</th>
            <th>${this.valueLabel()}${this.config.unit?` (${this.config.unit})`:""}</th>
            <th><span class="sr-only">${this.t("point.delete")}</span></th>
          </tr>
        </thead>
        <tbody>
          ${e.points.map((i,s)=>m`<tr
                class=${s===this._selected?"selected":""}
                data-index=${s}
                @focusin=${()=>this._selected=s}
              >
                <td>
                  <input
                    type="time"
                    step="300"
                    aria-label=${this.t("point.time")}
                    .value=${i.t}
                    @change=${r=>this.setPointTime(s,r.target.value)}
                  />
                </td>
                <td>${this.renderPlainValueInput(s,i)}</td>
                <td>
                  <button
                    class="icon flat delete"
                    aria-label=${this.t("point.delete")}
                    title=${this.t("point.delete")}
                    ?disabled=${e.points.length<=1}
                    @click=${()=>this.deletePoint(s)}
                  >
                    🗑
                  </button>
                </td>
              </tr>`)}
        </tbody>
      </table>
      <button
        class="add-point"
        ?disabled=${e.points.length>=ae}
        @click=${()=>this.addPoint()}
      >
        ${this.t("point.add")}
      </button>`}renderProfilesTab(){let e=this.profile;if(!e)return this.renderProfileChips();if(this.config.axis&&this.config.axis.source!=="time_of_day")return m`${this.renderProfileChips()} ${this.renderProfileSettings(e)}
        ${this.issuesFor(`profiles.${this._profileId}`).map(s=>m`<div class="notice error">${this.describeIssue(s)}</div>`)}
        <curve-scheduler-numeric-editor .hass=${this.hass} .data=${this.data} .language=${this.language}
          style=${`--plan-color: ${e.color}`} .saving=${this._saving} .embedded=${!0} .editable=${!0} .editing=${!0} .points=${e.curve??[]}
          @numeric-points-changed=${s=>this.change(r=>{r.profiles[this._profileId].curve=s.detail})}
        ></curve-scheduler-numeric-editor>${this.renderCopyCurve()}`;let i=this.issuesFor(`profiles.${this._profileId}`);return m`
      ${this.renderProfileChips()} ${this.renderProfileSettings(e)}
      ${i.length?m`<div class="notice error">
            ${i.map(s=>m`<div>${this.describeIssue(s)}</div>`)}
          </div>`:b}
      <div class="chart-wrapper">
        <curve-scheduler-curve
          editable
          .points=${e.points}
          .context=${null}
          .mode=${this.config.interpolation}
          .min=${this.config.min}
          .max=${this.config.max}
          .step=${this.config.step}
        .xLabelStep=${this.config.x_label_step??0}
        .yLabelStep=${this.config.y_label_step??0}
          .unit=${this.config.unit}
          .language=${this.language}
          .color=${e.color}
          .snapMinutes=${this._snap}
          .selected=${this._selected}
          @points-changed=${s=>this.setPoints(s.detail.points,s.detail.selected)}
          @point-selected=${s=>this._selected=s.detail.index}
          @curve-notice=${s=>this.showMessage({kind:"warning",text:this.t(s.detail.key,s.detail.params)})}
        ></curve-scheduler-curve>
      </div>
      <div class="row chart-footer">
        <span class="muted grow">${this.t("profiles.hint")}</span>
        <label class="field inline">
          ${this.t("profiles.snap")}
          <select
            @change=${s=>this._snap=Number(s.target.value)}
          >
            ${Go.map(s=>m`<option value=${s} ?selected=${s===this._snap}>
                  ${this.t("profiles.snap_minutes",{minutes:s})}
                </option>`)}
          </select>
        </label>
      </div>
      ${this.renderSelectedPoint(e)}
      ${gi(e.points,this._selected,this.hass,this.language,s=>this.setPoints(s,this._selected))}
      ${this.renderPointTable(e)}
      ${this.renderCopyCurve()}
    `}renderCopyCurve(){let e=Object.entries(this._draft.profiles).filter(([i])=>i!==this._profileId);return m`      ${e.length?m`<div class="row copy">
            <label class="field grow">
              ${this.t("profiles.copy_from")}
              <select id="copy-source">
                ${e.map(([i,s])=>m`<option value=${i}>${s.name}</option>`)}
              </select>
            </label>
            <button
              class="copy-button"
              @click=${()=>this.copyCurveFrom(this.renderRoot.querySelector("#copy-source").value)}
            >
              ${this.t("profiles.copy")}
            </button>
          </div>`:b}`}text(e,i){return this.language.startsWith("de")?i:e}renderWeekTab(){let e=this._draft.activations??[],i=e.map((r,o)=>({entry:r,index:o}));this.dragActivation!==null&&this.dragTarget!==null&&Wt(i,this.dragActivation,this.dragTarget);let s=(r,o)=>this.language.startsWith("de")?o:r;return m`<h3>${this.t("editor.tab.week")}</h3>
      ${(this._draft.activations??[]).some(r=>le(r).some(o=>!fi(o)))?m`<p class="muted">${s("Entity conditions use live states. Calendar predictions use current entity states; future entity states cannot be predicted.","Entit\xE4tsbedingungen verwenden aktuelle Zust\xE4nde. Die Kalendervorschau verwendet aktuelle Entit\xE4tszust\xE4nde; zuk\xFCnftige Zust\xE4nde sind nicht vorhersagbar.")}</p>`:b}
      <p class="muted">${s("All conditions in an entry must match. The first matching entry wins. Exceptions take priority, and the fallback plan applies when no entry matches.","Alle Bedingungen eines Eintrags m\xFCssen zutreffen. Der erste passende Eintrag gilt. Ausnahmen haben Vorrang. Ohne Treffer gilt der R\xFCckfallplan.")}</p>
      <label class="field">${s("Fallback plan","R\xFCckfallplan")}
        <select class="fallback-plan" .value=${this._draft.fallback_profile??Object.keys(this._draft.profiles)[0]}
          @change=${r=>this.change(o=>{o.fallback_profile=r.target.value})}>
          ${this.profileOptions(this._draft.fallback_profile??Object.keys(this._draft.profiles)[0])}
        </select>
      </label>
      <div class="activation-list ${this.dragActivation!==null?"dragging":""}"
        @dragover=${r=>{this.dragActivation!==null&&r.preventDefault()}}
        @drop=${r=>{r.preventDefault(),this.finishActivationDrag(!0)}}>
      ${Zs(e.map((r,o)=>({entry:r,index:o})),r=>r.index,({entry:r,index:o})=>{let a=i.findIndex(l=>l.index===o);return m`
        ${this.renderActivationDropZone(a)}
        <div class="activation ${o===this.dragActivation?"drag-preview":""}" data-index=${o} style=${`order: ${a*2+1}`} draggable="true"
        @dragstart=${l=>{clearTimeout(this.dragStartTimer),this.dragStartTimer=setTimeout(()=>{this.dragActivation=o,this.dragTarget=o},0),l.dataTransfer&&(l.dataTransfer.effectAllowed="move",l.dataTransfer.setData("text/plain",String(o)))}}
        @dragover=${l=>{if(o===this.dragActivation){l.preventDefault();return}let c=l.currentTarget.getBoundingClientRect(),u=a-(this.dragTarget!==null&&this.dragTarget<a?1:0);this.previewActivation(l,u+(l.clientY>c.top+c.height/2?1:0))}}
        @dragend=${()=>this.finishActivationDrag(!1)}>
        <div class="row">
          <label class="field grow">${s("Delay (seconds)","Verz\xF6gerung (Sekunden)")}
            <input type="number" min="0" max=${gs} step="1" .value=${String(r.delay??0)}
              @change=${l=>{let c=l.target;this.updateActivation(o,{delay:c.value===""&&!c.validity.badInput?0:c.valueAsNumber})}}>
          </label>
          <label class="field grow">${s("Target plan","Zielplan")}
            <select class="activation-plan" @change=${l=>this.updateActivation(o,{profile:l.target.value})}>${this.profileOptions(r.profile)}</select>
          </label>
        </div>
        <div class="condition-fields" @dragstart=${l=>l.stopPropagation()}>
          <div class="row">
            <strong>${s("Conditions","Bedingungen")}</strong>
            <button @click=${()=>this.openConditionYaml(le(r),!0,l=>this.updateActivation(o,{conditions:l}))}>${s("Edit conditions as YAML","Bedingungen als YAML bearbeiten")}</button>
          </div>
          ${this.renderConditionList(le(r),l=>this.updateActivation(o,{conditions:l}))}
        </div>
        <div class="row">
          <button aria-label=${s("Move activation up","Aktivierung nach oben")} ?disabled=${o===0} @click=${()=>this.moveActivation(o,o-1)}>↑</button>
          <button aria-label=${s("Move activation down","Aktivierung nach unten")} ?disabled=${o===e.length-1} @click=${()=>this.moveActivation(o,o+1)}>↓</button>
          <button @click=${()=>this.change(l=>{l.activations.splice(o,1)})}>${s("Delete","L\xF6schen")}</button>
        </div>
      </div>`})}
      ${this.renderActivationDropZone(e.length)}
      </div>
      <button ?disabled=${e.length>=200} @click=${()=>this.change(r=>{(r.activations??=[]).push({conditions:[en()],profile:xe(r)[0]})})}>${s("Add activation","Aktivierung hinzuf\xFCgen")}</button>${this.renderMonth()}`}get conditionLabels(){return{state:this.text("Entity state (exact text)","Entit\xE4tszustand (exakter Text)"),numeric_state:this.text("Numeric value","Numerischer Wert"),curve_scheduler_month:this.text("Month of year","Monat"),time:this.text("Time of day","Tageszeit"),curve_scheduler_weekday:this.text("Day of the week","Wochentag"),curve_scheduler_holiday:this.text("Holiday calendar","Feiertagskalender"),and:"AND",or:"OR",not:"NOT"}}renderConditionList(e,i){let s=this.conditionLabels;return m`
      ${e.map((r,o)=>{let a=String(r.condition),l=r.alias??r.entity_id??r.source,c=a==="curve_scheduler_weekday"&&Array.isArray(r.days)?$e.filter(d=>r.days.includes(d)).map(d=>this.t(`week.day.${d}`)).join(", "):l,u=d=>i(e.map((h,p)=>o===p?d:h));return m`<details class="condition-child">
          <summary>${s[a]??a}${typeof c=="string"&&c?` \xB7 ${c}`:""}</summary>
          <div class="condition-fields">
            ${this.renderConditionNode(r,u)}
            <div class="row">
              <button @click=${()=>this.openConditionYaml([r],!1,([d])=>u(d))}>
                ${this.text("Edit as YAML","Als YAML bearbeiten")}
              </button>
              <button @click=${()=>i(e.filter((d,h)=>o!==h))}>
                ${this.text("Remove condition","Bedingung entfernen")}
              </button>
            </div>
          </div>
        </details>`})}
      <div><button @click=${()=>i([...e,en()])}>${this.text("Add condition","Bedingung hinzuf\xFCgen")}</button></div>`}renderConditionNode(e,i){let s=this.text.bind(this),r=c=>i({...e,...c}),o=String(e.condition),a=this.conditionLabels;if(!Object.hasOwn(a,o)||o==="curve_scheduler_weekday"&&e.days!==void 0&&!Array.isArray(e.days)||o==="curve_scheduler_month"&&e.months!==void 0&&!Array.isArray(e.months)||(o==="state"||o==="numeric_state")&&typeof e.entity_id!="string"||o==="state"&&typeof e.state=="object")return m`<p class="muted">${s("Edit this condition in YAML.","Diese Bedingung l\xE4sst sich in YAML bearbeiten.")}</p>`;let l=m`<label class="field">${s("Condition type","Bedingungstyp")}
      <select class="condition-type" .value=${o} @change=${c=>{let u=c.target.value;i(u==="state"?en():u==="numeric_state"?{condition:u,entity_id:e.entity_id??"",above:0}:u==="curve_scheduler_month"?{condition:u,months:[1]}:u==="time"?{condition:u,after:"08:00:00",before:"18:00:00"}:u==="curve_scheduler_weekday"?{condition:u,days:["mon"]}:u==="curve_scheduler_holiday"?{condition:u,source:""}:{condition:u,conditions:["and","or","not"].includes(o)?e.conditions:[e]})}}>
        ${Object.entries(a).map(([c,u])=>m`<option value=${c} ?selected=${o===c}>${u}</option>`)}
      </select>
    </label>`;if(["and","or","not"].includes(o)){let c=Array.isArray(e.conditions)?e.conditions:[];return m`<div class="condition-group condition-fields">${l}
        ${this.renderConditionList(c,u=>r({conditions:u}))}
      </div>`}return o==="curve_scheduler_month"?m`<div class="condition-fields">${l}<div class="row">${Array.from({length:12},(c,u)=>u+1).map(c=>m`<label class="check"><input type="checkbox" .checked=${(e.months??[]).includes(c)} @change=${u=>{let d=new Set(e.months??[]);u.target.checked?d.add(c):d.delete(c),r({months:[...d].sort((h,p)=>h-p)})}}>${new Intl.DateTimeFormat(this.language,{month:"short",timeZone:"UTC"}).format(new Date(Date.UTC(2024,c-1,1)))}</label>`)}</div></div>`:o==="time"?m`<div class="condition-fields">${l}<div class="row">${["after","before"].map(c=>m`<label class="field grow">${s(c==="after"?"After (inclusive)":"Before (exclusive)",c==="after"?"Ab (einschlie\xDFlich)":"Bis (ausschlie\xDFlich)")}<input type="time" step="1" .value=${String(e[c]??"")} @change=${u=>{let d={...e},h=u.target.value;h?d[c]=h:delete d[c],i(d)}}></label>`)}</div><p class="muted">${s("Home Assistant local time. Overnight ranges are supported.","Lokale Home-Assistant-Zeit. Zeitr\xE4ume \xFCber Mitternacht sind m\xF6glich.")}</p></div>`:o==="curve_scheduler_weekday"?m`<div class="condition-fields">${l}<div class="row">${$e.map(c=>m`<label class="check"><input type="checkbox" .checked=${(e.days??[]).includes(c)} @change=${u=>{let d=new Set(e.days??[]);u.target.checked?d.add(c):d.delete(c),r({days:$e.filter(h=>d.has(h))})}}>${this.t(`week.day.${c}`)}</label>`)}</div></div>`:o==="curve_scheduler_holiday"?m`${l}<ha-entity-picker .hass=${this.hass} .value=${e.source??""} .includeDomains=${["calendar","binary_sensor"]} @value-changed=${c=>r({source:c.detail.value??""})}></ha-entity-picker>`:o==="numeric_state"?m`<div class="condition-fields">${l}
      <label class="field">${s("Entity","Entit\xE4t")}<ha-entity-picker .hass=${this.hass} .value=${e.entity_id??""} @value-changed=${c=>r({entity_id:c.detail.value??""})}></ha-entity-picker></label>
      <label class="field">${s("Attribute (optional)","Attribut (optional)")}<input .value=${String(e.attribute??"")} @change=${c=>{let u={...e},d=c.target.value.trim();d?u.attribute=d:delete u.attribute,i(u)}}></label>
      <div class="row">${["above","below"].map(c=>m`<label class="field grow">${s(c==="above"?"Above (exclusive)":"Below (exclusive)",c==="above"?"Gr\xF6\xDFer als (exklusiv)":"Kleiner als (exklusiv)")}
        <input type="number" step="any" .value=${String(e[c]??"")} @change=${u=>{let d={...e},h=u.target.value;h.trim()?d[c]=Number(h):delete d[c],i(d)}}></label>`)}</div>
      <p class="muted">${s("Set at least one bound. Equal values are excluded. Both bounds must match.","Mindestens eine Grenze angeben. Gleiche Werte sind ausgeschlossen. Beide Grenzen m\xFCssen zutreffen.")}</p>
    </div>`:m`<div class="condition-fields" @dragstart=${c=>c.stopPropagation()}>${l}
      <label class="field">${s("Entity","Entit\xE4t")}
        <ha-entity-picker .hass=${this.hass} .value=${e.entity_id??""} allow-custom-entity
          @value-changed=${c=>r({entity_id:c.detail.value??""})}></ha-entity-picker>
      </label>
      <label class="field">${s("Attribute (optional)","Attribut (optional)")}
        <input .value=${String(e.attribute??"")} @change=${c=>{let u={...e},d=c.target.value.trim();d?u.attribute=d:delete u.attribute,i(u)}}>
      </label>
      ${e.attribute?m`<label class="field">${s("Value type","Werttyp")}
        <select .value=${typeof e.state} @change=${c=>{let u=c.target.value;r({state:u==="number"?Number(e.state)||0:u==="boolean"?e.state===!0||e.state==="true":String(e.state??"")})}}><option value="string">${s("Text","Text")}</option><option value="number">${s("Number","Zahl")}</option><option value="boolean">${s("Boolean","Wahrheitswert")}</option></select>
      </label>`:b}
      <label class="field">${s("Expected value","Erwarteter Wert")}
        <input .value=${String(e.state??"")} @change=${c=>{let u=c.target.value;r({state:typeof e.state=="boolean"?u==="true":typeof e.state=="number"?Number(u):u})}}>
      </label>
    </div>`}async openConditionYaml(e,i,s){this.yamlEdit={source:Tr(e,i),list:i,apply:s},this.yamlError="",await this.updateComplete,this.renderRoot.querySelector(".condition-yaml")?.showModal()}applyConditionYaml(){let e=this.yamlEdit,i;try{i=Pr(e.source,e.list)}catch(s){this.yamlError=String(s);return}if(i===null){this.yamlError=e.list?this.text("Enter a YAML list of conditions.","Eine YAML-Liste mit Bedingungen eingeben."):this.text("Enter a YAML mapping with a condition type.","Eine YAML-Zuordnung mit Bedingungstyp eingeben.");return}e.apply(i),this.renderRoot.querySelector(".condition-yaml")?.close(),this.yamlEdit=null}renderConditionYaml(){let e=this.yamlEdit;return e?m`<dialog class="condition-yaml" aria-labelledby="condition-yaml-title" @close=${()=>{this.yamlEdit===e&&(this.yamlEdit=null)}}>
      <h3 id="condition-yaml-title">${e.list?this.text("Conditions YAML","Bedingungen (YAML)"):this.text("Condition YAML","Bedingung (YAML)")}</h3>
      ${customElements.get("ha-code-editor")?m`
        <ha-code-editor mode="yaml" .value=${e.source} disable-fullscreen
          @value-changed=${i=>{e.source=i.detail.value}}
          @editor-save=${()=>this.applyConditionYaml()}></ha-code-editor>
      `:m`
        <textarea aria-labelledby="condition-yaml-title" .value=${e.source} spellcheck="false" autofocus
          @input=${i=>{e.source=i.target.value}}></textarea>
      `}
      ${this.yamlError?m`<p class="notice error" role="alert">${this.yamlError}</p>`:b}
      <div class="row end">
        <form method="dialog"><button>${this.text("Cancel","Abbrechen")}</button></form>
        <button class="primary" @click=${()=>this.applyConditionYaml()}>${this.text("Apply YAML","YAML \xFCbernehmen")}</button>
      </div>
    </dialog>`:b}renderActivationDropZone(e){let i=this.language.startsWith("de")?"Hier ablegen":"Drop here";return m`<div style=${`order: ${e*2}`} class="activation-drop-zone ${this.dragTarget===e?"active":""}"
      @dragenter=${s=>this.previewActivation(s,e)}
      @dragover=${s=>this.previewActivation(s,e)}>${i}</div>`}async loadCalendar(){let e=++this.calendarRequest,i=F(this._draft),s=this._month,r=Oe(s),o=We(new Date(r.getFullYear(),r.getMonth()+1,0,12));try{let a=await this.hass.callWS({type:"curve_scheduler/calendar",entry_id:this.data.entry_id,start:s,end:o,schedule:i});if(e!==this.calendarRequest||s!==this._month||JSON.stringify(i)!==JSON.stringify(this._draft))return;this._calendar=a?.ok?Object.fromEntries(a.days.map(l=>[l.date,l])):null}catch{e===this.calendarRequest&&(this._calendar=null)}}renderMonth(){let e=Oe(this._month),i=e.getFullYear(),s=e.getMonth(),r=new Date(i,s+1,0).getDate(),o=(e.getDay()+6)%7,a=this.today(),l=new Intl.DateTimeFormat(this.language,{month:"long",year:"numeric"}).format(e),c=$e.map((d,h)=>new Intl.DateTimeFormat(this.language,{weekday:"short"}).format(new Date(2024,0,1+h,12))),u=[];for(let d=0;d<o;d++)u.push(m`<div class="cell empty"></div>`);for(let d=1;d<=r;d++){let h=We(new Date(i,s,d,12)),p=this._calendar?.[h],y=this._draft.activations?.some(_=>le(_).some(x=>!fi(x))),f=p?{profileId:p.profile_id,reason:p.reason}:y?{profileId:"",reason:"pending"}:Dn(this._draft,h,(_,x)=>this._holidays[`${this._month}/${x}`]?.has(_)??!1),g=this._draft.profiles[f.profileId],v=f.reason==="holiday"?"\u2605":f.reason==="exception"?"\u2708":"";u.push(m`<div
          class="cell ${h===a?"today":""}"
          style="--cell-color: ${g?.color??"transparent"}"
          title="${h}: ${g?.name??(this.language.startsWith("de")?"Vorschau noch nicht verf\xFCgbar":"Preview not yet available")}"
        >
          <span class="num">${d}</span><span class="mark">${v}</span>
        </div>`)}return m`<div class="month">
      <div class="month-header">
        <button
          class="icon"
          aria-label=${this.t("week.prev_month")}
          @click=${()=>this.shiftMonth(-1)}
        >
          ‹
        </button>
        <strong>${this.t("week.preview")}: ${l}</strong>
        <button
          class="icon"
          aria-label=${this.t("week.next_month")}
          @click=${()=>this.shiftMonth(1)}
        >
          ›
        </button>
      </div>
      ${!this._calendar&&this._draft.activations?.some(d=>le(d).some(h=>!fi(h)))?m`<p class="muted" role="status">${this.language.startsWith("de")?"Kalendervorschau noch nicht verf\xFCgbar. Bedingungen m\xFCssen g\xFCltig sein.":"Calendar preview not yet available. Conditions must be valid."}</p>`:b}
      <div class="calendar">
        ${c.map(d=>m`<div class="cell head">${d}</div>`)} ${u}
      </div>
      <div class="legend">
        ${Object.values(this._draft.profiles).map(d=>m`<span class="row"
              ><span class="swatch" style="background: ${d.color}"></span>${d.name}</span
            >`)}
        <span>★ ${this.t("week.legend_holiday")}</span>
        <span>✈ ${this.t("week.legend_exception")}</span>
      </div>
    </div>`}renderExceptionsTab(){let e=this.today(),i=this._draft.exceptions,s=i.some(r=>r.to<e);return m`
      <h3>${this.t("exceptions.title")}</h3>
      ${i.length===0?m`<div class="muted">${this.t("exceptions.empty")}</div>`:b}
      <div class="exceptions">
        ${i.map((r,o)=>{let a=r.to<e,l=r.from<=e&&e<=r.to,c=this.issuesFor(`exceptions.${o}`),u=this._draft.profiles[r.profile]?.color??"transparent";return m`<div
            class="exception ${a?"past":""}"
            style="--row-color: ${u}"
            data-index=${o}
          >
            <div class="row">
              <label class="field">
                ${this.t("exceptions.from")}
                <input
                  type="date"
                  .value=${r.from}
                  @change=${d=>this.updateException(o,"from",d.target.value)}
                />
              </label>
              <label class="field">
                ${this.t("exceptions.to")}
                <input
                  type="date"
                  .value=${r.to}
                  min=${r.from}
                  @change=${d=>this.updateException(o,"to",d.target.value)}
                />
              </label>
              ${a?m`<span class="badge">${this.t("exceptions.past")}</span>`:b}
              ${l?m`<span class="badge active">${this.t("exceptions.active")}</span>`:b}
            </div>
            <div class="row">
              <label class="field grow">
                ${this.t("exceptions.profile")}
                <select
                  @change=${d=>this.updateException(o,"profile",d.target.value)}
                >
                  ${this.profileOptions(r.profile)}
                </select>
              </label>
              <label class="field grow">
                ${this.t("exceptions.note")}
                <input
                  type="text"
                  maxlength=${St}
                  .value=${r.note??""}
                  @change=${d=>this.updateException(o,"note",d.target.value)}
                />
              </label>
              <button class="danger" @click=${()=>this.deleteException(o)}>
                ${this.t("exceptions.delete")}
              </button>
            </div>
            ${c.length?m`<div class="notice error">
                  ${c.map(d=>m`<div>${this.describeIssue(d)}</div>`)}
                </div>`:b}
          </div>`})}
      </div>
      <div class="row">
        <button class="primary-outline" @click=${()=>this.addException()}>
          ${this.t("exceptions.add")}
        </button>
        ${s?m`<button @click=${()=>this.removePastExceptions()}>
              ${this.t("exceptions.remove_past")}
            </button>`:b}
      </div>
      <label class="check">
        <input
          type="checkbox"
          .checked=${this._draft.auto_cleanup}
          @change=${r=>{let o=r.target.checked;this.change(a=>{a.auto_cleanup=o})}}
        />
        ${this.t("exceptions.auto_cleanup")}
      </label>
    `}renderFooter(){let e=this._issues.filter(i=>!(this._tab==="profiles"&&i.path.startsWith(`profiles.${this._profileId}`))&&!(this._tab==="exceptions"&&i.path.startsWith("exceptions.")));return m`
      ${this._conflict?m`<div class="notice warning row">
            <span class="grow">${this.t("editor.conflict")}</span>
            <button @click=${()=>this.reloadAfterConflict()}>${this.t("editor.reload")}</button>
          </div>`:b}
      ${e.length?m`<div class="notice error">
            ${e.map(i=>m`<div>${this.describeIssue(i)}</div>`)}
          </div>`:b}
      ${this._message?m`<div class="notice ${this._message.kind}" role="status">${this._message.text}</div>`:this.dirty?m`<div class="muted unsaved">${this.t("editor.unsaved")}</div>`:b}
      <div class="footer">
        <button
          class="icon"
          title=${this.t("editor.undo")}
          aria-label=${this.t("editor.undo")}
          ?disabled=${this._undo.length===0}
          @click=${()=>this.undo()}
        >
          ↶
        </button>
        <button
          class="icon"
          title=${this.t("editor.redo")}
          aria-label=${this.t("editor.redo")}
          ?disabled=${this._redo.length===0}
          @click=${()=>this.redo()}
        >
          ↷
        </button>
        <span class="grow"></span>
        <button ?disabled=${!this.dirty||this._saving} @click=${()=>this.discard()}>
          ${this.t("editor.discard")}
        </button>
        <button
          class="primary save"
          ?disabled=${!this.dirty||this._saving}
          @click=${()=>this.save()}
        >
          ${this._saving?this.t("editor.saving"):this.t("editor.save")}
        </button>
      </div>
    `}render(){if(!this._draft)return b;let e;switch(this._tab){case"week":e=this.renderWeekTab();break;case"exceptions":e=this.renderExceptionsTab();break;default:e=this.renderProfilesTab()}let i=(s,r)=>this.language.startsWith("de")?r:s;return m`<div class="row" aria-live="polite">
      <span>${i("Raw curve value","Unver\xE4nderter Kurvenwert")}: ${this.data.state.value??"\u2013"} ${this.config.unit}</span>
      <span>${i("Offset","Versatz")}: ${this.data.state.offset??0} ${this.config.unit}</span>
      <span>${i("Curve value","Kurvenwert")}: ${this.data.state.curve_value??this.data.state.value??"\u2013"} ${this.config.unit}</span>
      ${(this.data.state.offset??0)!==0?m`<button @click=${async()=>{try{await this.hass.callService("curve_scheduler","clear_offset",{config_entry_id:this.data.entry_id})}catch{this.showMessage({kind:"warning",text:i("Could not clear offset. Try again.","Versatz konnte nicht zur\xFCckgesetzt werden. Erneut versuchen.")})}}}>${i("Clear offset","Versatz zur\xFCcksetzen")}</button>`:b}
    </div>${this.renderTabs()}
      <div class="body" role="tabpanel">${e}</div>
      ${this.renderFooter()}${this.renderConditionYaml()}`}};Gt.properties={hass:{attribute:!1},data:{attribute:!1},language:{},_draft:{state:!0},_base:{state:!0},_baseRevision:{state:!0},_undo:{state:!0},_redo:{state:!0},_tab:{state:!0},_profileId:{state:!0},_selected:{state:!0},_snap:{state:!0},_issues:{state:!0},_message:{state:!0},_saving:{state:!0},_conflict:{state:!0},_month:{state:!0},_calendar:{state:!0},_holidays:{state:!0},dragActivation:{state:!0},dragTarget:{state:!0},dragPlan:{state:!0},planDrop:{state:!0},yamlEdit:{state:!0},yamlError:{state:!0}},Gt.styles=[ce,V`
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--zp-gap);
      }
      .condition-fields { display: grid; gap: 10px; min-width: 0; }
      .condition-group, .condition-child { min-width: 0; padding: 12px; border: 1px solid var(--divider-color); border-radius: 10px; }
      .condition-group { border-left: 3px solid var(--primary-color); }
      .condition-child summary { cursor: pointer; }
      .condition-child[open] > summary { margin-bottom: 12px; }
      .condition-yaml { width: min(620px, calc(100% - 32px)); box-sizing: border-box; border: 1px solid var(--divider-color); border-radius: 12px; color: var(--primary-text-color); background: var(--card-background-color, var(--primary-background-color, white)); }
      .condition-yaml::backdrop { background: rgb(0 0 0 / 45%); }
      .condition-yaml textarea { display: block; box-sizing: border-box; width: 100%; min-height: 230px; resize: vertical; font: 14px monospace; color: inherit; background: var(--primary-background-color); }
      .condition-yaml .row { margin-top: 12px; }
      .condition-fields ha-entity-picker { display: block; min-width: 0; width: 100%; }
      h3 {
        margin: 4px 0;
        font-size: 16px;
        font-weight: 500;
      }
      .tabs {
        display: flex;
        border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
        overflow-x: auto;
        scrollbar-width: none;
      }
      .tab {
        flex: 1 1 0;
        min-width: 0;
        padding: 4px 6px;
        line-height: 1.2;
        border: none;
        border-radius: 0;
        background: none;
        border-bottom: 3px solid transparent;
        color: var(--secondary-text-color);
        font-weight: 500;
      }
      .tab.active {
        color: var(--primary-color);
        border-bottom-color: var(--primary-color);
      }
      .body {
        display: flex;
        flex-direction: column;
        gap: var(--zp-gap);
        min-width: 0;
      }
      .plan-row { display: flex; align-items: flex-start; gap: 8px; }
      .plan-order { flex: none; margin-inline-start: auto; }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .chip {
        border-radius: 22px;
        border-width: 2px;
      }
      .chip.active {
        border-color: var(--chip-color);
        background: color-mix(in srgb, var(--chip-color) 18%, transparent);
        font-weight: 500;
      }
      .chip.add {
        border-style: dashed;
      }
      .profile-settings {
        display: flex;
        flex-wrap: wrap;
        gap: var(--zp-gap);
        align-items: flex-end;
      }
      .profile-settings .field.grow {
        min-width: 160px;
      }
      .colors {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .color {
        width: var(--zp-touch);
        height: var(--zp-touch);
        min-width: 0;
        padding: 0;
        border-radius: 50%;
        border: 3px solid transparent;
      }
      .color.active {
        border-color: var(--primary-text-color);
        box-shadow: inset 0 0 0 3px var(--card-background-color, #fff);
      }
      .chart-wrapper {
        margin: 0 -4px;
      }
      .chart-footer select {
        min-width: 100px;
      }
      .field.inline {
        flex-direction: row;
        align-items: center;
        gap: 8px;
      }
      .selected-point {
        padding: 10px;
        border-radius: var(--zp-radius);
        background: rgba(127, 127, 127, 0.08);
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .selected-point .row {
        align-items: flex-end;
      }
      .stepper {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .stepper input.value {
        width: 5.5em;
        text-align: center;
      }
      table.points {
        width: 100%;
        border-collapse: collapse;
      }
      table.points caption {
        text-align: left;
        padding-bottom: 4px;
      }
      table.points th {
        text-align: left;
        font-size: 13px;
        font-weight: 500;
        color: var(--secondary-text-color);
        padding: 4px;
      }
      table.points td {
        padding: 4px;
        border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
      }
      table.points tr.selected td {
        background: rgba(127, 127, 127, 0.1);
      }
      table.points input[type="time"] {
        width: 100%;
        min-width: 6.5em;
      }
      table.points input.value {
        width: 100%;
        min-width: 4em;
        text-align: center;
      }
      table.points th:last-child,
      table.points td:last-child {
        width: var(--zp-touch);
      }
      .add-point {
        align-self: flex-start;
      }
      .copy {
        align-items: flex-end;
      }
      .week {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .week-row {
        display: flex;
        align-items: center;
        gap: 8px;
        padding-left: 10px;
        border-left: 6px solid var(--row-color);
        border-radius: 4px;
      }
      .week-row .day {
        flex: 0 0 8.5em;
      }
      .week-row select {
        flex: 1 1 auto;
        min-width: 0;
      }
      /* Keep native drag sources attached; CSS order provides the live preview. */
      .activation-list { display: flex; flex-direction: column; }
      .activation-drop-zone { display: none; }
      .dragging .activation-drop-zone {
        display: flex; align-items: center; justify-content: center; min-height: 30px;
        margin: 4px 0; border: 2px dashed var(--divider-color); border-radius: 8px;
        color: var(--secondary-text-color); font-size: 13px;
      }
      .dragging .activation-drop-zone.active {
        border-color: var(--primary-color); color: var(--primary-color);
        background: color-mix(in srgb, var(--primary-color) 10%, transparent);
      }
      .drag-preview { opacity: .5; outline: 2px dashed var(--primary-color); }
      .activation { display: flex; flex-direction: column; gap: 12px; border: 1px solid var(--divider-color); border-left: 4px solid var(--primary-color); border-radius: 8px; padding: 12px; margin-bottom: 12px; }
      .week-row.holiday {
        margin-top: 8px;
      }
      .month-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin: 8px 0;
      }
      .calendar {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        gap: 3px;
      }
      .cell {
        min-height: 40px;
        border-radius: 6px;
        background: color-mix(in srgb, var(--cell-color) 35%, transparent);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-size: 13px;
      }
      .cell.head {
        min-height: 24px;
        background: none;
        color: var(--secondary-text-color);
        font-size: 12px;
      }
      .cell.empty {
        background: none;
      }
      .cell.today {
        outline: 2px solid var(--primary-text-color);
      }
      .cell .mark {
        font-size: 11px;
        line-height: 1;
        min-height: 11px;
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 14px;
        margin-top: 8px;
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      .legend .row {
        gap: 4px;
      }
      .exceptions {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .exception {
        padding: 10px;
        border-radius: var(--zp-radius);
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
        border-left: 6px solid var(--row-color);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .exception .row {
        align-items: flex-end;
      }
      .exception.past {
        opacity: 0.55;
      }
      .exception input[type="date"] {
        min-width: 9.5em;
      }
      .badge {
        padding: 2px 8px;
        border-radius: 10px;
        font-size: 12px;
        background: rgba(127, 127, 127, 0.2);
        margin-bottom: 12px;
      }
      .badge.active {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .footer {
        position: sticky;
        bottom: 0;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        padding: 8px 0 4px;
        background: var(--card-background-color, var(--ha-card-background, #fff));
        border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
        z-index: 1;
      }
      @media (max-width: 400px) {
        .week-row .day {
          flex-basis: 6.5em;
        }
        .footer {
          display: grid;
          grid-template-columns: var(--zp-touch) var(--zp-touch) 1fr 1fr;
          gap: 6px;
        }
        .footer .grow {
          display: none;
        }
        .footer button:not(.icon) {
          padding: 0 6px;
        }
      }
      @media (max-width: 340px) {
        .footer {
          grid-template-columns: var(--zp-touch) var(--zp-touch) 1fr;
        }
        .footer .save {
          grid-column: 1 / -1;
        }
      }
    `];customElements.get("curve-scheduler-editor")||customElements.define("curve-scheduler-editor",Gt);var Jt=class extends B{constructor(){super();this.receivedAt=Date.now();this.t=W("en");this.language="en";this._data=null,this._error=null,this._editorOpen=!1,this._holidayForm=null,this._notice=null,this._tick=0}static getConfigElement(){return document.createElement("curve-scheduler-card-editor")}static getStubConfig(){return{view:"compact",allow_edit:!0}}setConfig(e){if(!e)throw new Error("Invalid configuration");let i=this._config?.entry_id!==e.entry_id;this._config={view:"compact",allow_edit:!0,...e},i&&this.resubscribe()}getCardSize(){return this._config?.view==="full"?14:5}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.timer=setInterval(()=>this._tick+=1,3e4),this.hass&&this._config&&this.resubscribe()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.teardown()}willUpdate(e){if(e.has("hass")&&this.hass){let i=it(this.hass);i!==this.language&&(this.language=i,this.t=W(i)),!this.unsubscribe&&this._config&&this.resubscribe()}}async teardown(){let e=this.unsubscribe;if(this.unsubscribe=void 0,this.subscribedEntry=void 0,e)try{await(await e)()}catch{}}async resubscribe(){if(!this.hass||!this._config||!this.isConnected)return;let e=this._config.entry_id;if(!e){try{e=(await tt(this.hass))[0]?.entry_id}catch(s){this._error=this.t("card.connection_error",{message:s.message});return}if(!e){this._error=this.t("card.no_instance");return}}if(e===this.subscribedEntry&&this.unsubscribe)return;await this.teardown(),this.subscribedEntry=e,this._error=null;let i=Sn(this.hass,e,s=>{this._data=s,this.receivedAt=Date.now()});this.unsubscribe=i;try{await i}catch(s){this.unsubscribe=void 0,this.subscribedEntry=void 0;let r=s.code;this._error=r==="not_found"?this.t("card.not_found"):this.t("card.connection_error",{message:s.message??r})}}get editorMode(){return this._config.editor_mode??(this._config.show_edit===!1||this._config.view==="graph"?"hidden":this._config.view==="full"?"always":"button")}get canEdit(){return this.editorMode!=="hidden"&&(this._config.allow_edit!==!1||this.hass?.user?.is_admin===!0)}infoVisible(e){return this._config[e]??this._config.view!=="graph"}get editor(){return this.renderRoot.querySelector("curve-scheduler-editor")}confirmLeave(){return this.editor?this.editor.confirmLeave():this.renderRoot.querySelector("curve-scheduler-numeric-editor")?.confirmLeave(this.t("editor.confirm_leave"))??!0}toggleEditor(){if(this._editorOpen){if(this.editor&&!this.editor.confirmLeave())return;this._editorOpen=!1}else this._editorOpen=!0}nowMinute(e){let i=G(e.state.now.slice(11,16))+Number(e.state.now.slice(17,19))/60,s=(Date.now()-this.receivedAt)/6e4;return Math.min(1440,i+Math.max(0,s))}fmt(e){let i=this._data.config;return Ne(e,i.step,i.unit,this.language)}async changeMode(e){try{await En(this.hass,this._data.entry_id,e==="auto"?null:e)}catch(i){this._notice=i.message}}openHolidayForm(){let e=this._data,i=e.state.now.slice(0,10),s=xe(e.schedule),r=s.find(o=>/urlaub|holiday|vacation|day_off/i.test(o))??s[0];this._holidayForm={from:i,to:pi(i,6),profile:r,note:this.t("holiday.note_default")}}async submitHoliday(){let e=this._holidayForm;if(!e||!e.from)return;let i=e.to&&e.to>=e.from?e.to:e.from;try{await Tn(this.hass,this._data.entry_id,e.from,i,e.profile,e.note),this._holidayForm=null,this._notice=this.t("holiday.added"),setTimeout(()=>this._notice=null,4e3)}catch(s){this._notice=s.message}}renderActivePlan(e){let{state:i,schedule:s,config:r}=e,o=s.profiles[i.profile_id],a=i.timeline.map(w=>w.profile_id),l=[a[0],a[1],a[3],a[4]].map(w=>s.profiles[w]?ys(s.profiles[w]):[]),c=this.nowMinute(e),u=o?ys(o):[],d=i.resolved_profiles,h=d?.[i.profile_id]?.points,p=d?[a[0],a[1],a[3],a[4]].map(w=>d[w]?.points??[]):l,y=r.axis?.source==="day_of_week"?o?.curve?.some(w=>w.anchor||w.partner_of):a.some(w=>s.profiles[w]?.points.some(N=>N.anchor||N.partner_of)),f=i.curve_available===!1&&!!i.curve_errors?.length,g=kt([p[0],p[1],h??u,p[2],p[3]]),v=!f&&g.length?new qe(g,r.interpolation).at(c):null,_=[this.t("today.title",{profile:o?.name??"?"}),this.t("today.now",{value:i.value===null?"\u2014":this.fmt(i.curve_value??i.value)})];i.next_point&&_.push(this.t("today.next",{time:i.next_point.hhmm,value:this.fmt(i.next_point.value)}));let x="";if(i.reason!=="weekday"&&(x=this.t(`today.reason.${i.reason}`),i.reason==="override"&&i.override?.until)){let w=new Date(i.override.until);x+=` \xB7 ${this.t("today.until",{time:new Intl.DateTimeFormat(this.language,{weekday:"short",hour:"2-digit",minute:"2-digit"}).format(w)})}`}let S=i.override?i.override.profile:"auto",A=m`${r.axis&&r.axis.source!=="time_of_day"?m`<curve-scheduler-numeric-editor .showLegend=${this._config.show_legend!==!1} .graphOnly=${!this.infoVisible("show_input")} .data=${{...e,schedule:{...s,curve:o?.curve??[]}}} .language=${this.language} .offset=${o?.apply_offset===!1?0:i.offset??0}></curve-scheduler-numeric-editor>`:m`<curve-scheduler-curve
        .offset=${o?.apply_offset===!1?0:i.offset??0}
        .showLegend=${this._config.show_legend!==!1}
        .pointPositions=${d?.[i.profile_id]?.point_positions}
        .points=${o?.points??[]}
        .displayPoints=${f?[]:h??void 0}
        .referencePoints=${y||f?u:void 0}
        .referenceContext=${l}
        .context=${p}
        .mode=${r.interpolation}
        .min=${r.min}
        .max=${r.max}
        .step=${r.step}
        .xLabelStep=${r.x_label_step??0}
        .yLabelStep=${r.y_label_step??0}
        .unit=${r.unit}
        .language=${this.language}
        .color=${o?.color??"var(--primary-color)"}
        .nowMinute=${c}
        .nowValue=${v}
        .height=${170}
        .showContinuation=${!1}
      ></curve-scheduler-curve>`}`;return m`
      ${this.infoVisible("show_summary")||x&&this.infoVisible("show_reason")?m`<div class="summary">
        ${this.infoVisible("show_summary")?m`<div class="headline">${_.join(" \xB7 ")}</div>`:b}
        ${x&&this.infoVisible("show_reason")?m`<div class="muted">${x}</div>`:b}
      </div>`:b}
      ${this.infoVisible("show_offset")&&(i.offset??0)!==0||this._config.show_clear_offset&&(i.offset??0)!==0?m`<div class="top-offset">
        ${this.infoVisible("show_offset")&&(i.offset??0)!==0?m`<span>${this.language.startsWith("de")?"Versatz":"Offset"}: ${this.fmt(i.offset)}</span>`:b}
        ${this._config.show_clear_offset&&(i.offset??0)!==0?m`<button class="clear-offset" ?disabled=${!(i.offset??0)} @click=${async()=>{try{await this.hass.callService("curve_scheduler","clear_offset",{config_entry_id:e.entry_id})}catch{this._error=this.language.startsWith("de")?"Versatz konnte nicht zur\xFCckgesetzt werden.":"Could not clear offset."}}}>${this.language.startsWith("de")?"Versatz zur\xFCcksetzen":"Clear offset"}</button>`:b}
      </div>`:b}
      ${A}
      ${f?m`<div class="notice error" role="alert">${this.language.startsWith("de")?"Kurve nicht verf\xFCgbar: Ankerpunkte \xFCberschneiden sich. Ankerquellen oder Partnerzuordnung korrigieren.":"Curve unavailable: anchor points collide. Correct the source values or partner assignments."} ${i.curve_errors?.map(w=>`${s.profiles[String(w.params.profile)]?.name??""}: ${this.language.startsWith("de")?"Punkte":"points"} ${Number(w.params.point)+1} / ${Number(w.params.following)+1}`).join("; ")}</div>`:b}
      ${i.enabled?b:m`<div class="notice warning">${this.t("today.disabled")}</div>`}
      ${i.enabled&&o?.apply_target===!1?m`<div class="notice warning">${this.t("today.target_paused")}</div>`:b}
      ${i.enabled&&o?.apply_target!==!1&&r.target&&!i.target_available?m`<div class="notice warning">${this.t("today.unavailable")}</div>`:b}
      ${this._config.show_controls??this._config.view!=="graph"?m`<div class="actions">
        <label class="field mode">
          ${this.t("today.mode")}
          <select
            class="mode-select"
            @change=${w=>this.changeMode(w.target.value)}
          >
            <option value="auto" ?selected=${S==="auto"}>
              ${this.t("today.mode.auto")}
            </option>
            ${xe(s).map(w=>m`<option value=${w} ?selected=${S===w}>${s.profiles[w].name}</option>`)}
          </select>
        </label>
        <button @click=${()=>this._holidayForm?this._holidayForm=null:this.openHolidayForm()}>
          ${this.t("today.add_holiday")}
        </button>
      </div>
      ${this._holidayForm?this.renderHolidayForm(e):b}`:b}
        ${this.editorMode==="button"&&this.canEdit?m`<button class="primary edit" @click=${()=>this.toggleEditor()}>
              ${this._editorOpen?this.t("today.close_editor"):this.t("today.edit")}
            </button>`:b}
      ${this._notice?m`<div class="notice success" role="status">${this._notice}</div>`:b}
    `}renderHolidayForm(e){let i=this._holidayForm,s=r=>o=>{this._holidayForm={...i,[r]:o.target.value}};return m`<div class="holiday-form">
      <strong>${this.t("holiday.title")}</strong>
      <div class="row">
        <label class="field">
          ${this.t("holiday.from")}
          <input type="date" .value=${i.from} @change=${s("from")} />
        </label>
        <label class="field">
          ${this.t("holiday.to")}
          <input type="date" .value=${i.to} min=${i.from} @change=${s("to")} />
        </label>
      </div>
      <div class="row">
        <label class="field grow">
          ${this.t("holiday.profile")}
          <select @change=${s("profile")}>
            ${xe(e.schedule).map(r=>m`<option value=${r} ?selected=${r===i.profile}>${e.schedule.profiles[r].name}</option>`)}
          </select>
        </label>
        <label class="field grow">
          ${this.t("holiday.note")}
          <input type="text" maxlength="100" .value=${i.note} @change=${s("note")} />
        </label>
      </div>
      <div class="row end">
        <button @click=${()=>this._holidayForm=null}>${this.t("holiday.cancel")}</button>
        <button class="primary" @click=${()=>this.submitHoliday()}>${this.t("holiday.save")}</button>
      </div>
    </div>`}render(){if(!this._config)return b;let e=this.infoVisible("show_title")?this._config.title??this._data?.title:null,i;if(this._error)i=m`<div class="notice error">${this._error}</div>`;else if(!this._data)i=m`<div class="muted">${this.t("card.loading")}</div>`;else{let s=this.canEdit&&(this.editorMode==="always"||this._editorOpen);i=m`
        ${this.renderActivePlan(this._data)}
        ${s?m`<curve-scheduler-editor
              .hass=${this.hass}
              .data=${this._data}
              .language=${this.language}
            ></curve-scheduler-editor>`:b}
      `}return m`<ha-card>
      ${e?m`<h1 class="card-header">${e}</h1>`:b}
      <div class="content">${i}</div>
    </ha-card>`}};Jt.properties={hass:{attribute:!1},_config:{state:!0},_data:{state:!0},_error:{state:!0},_editorOpen:{state:!0},_holidayForm:{state:!0},_notice:{state:!0},_tick:{state:!0}},Jt.styles=[ce,V`
      ha-card {
        overflow: visible;
      }
      .card-header {
        margin: 0;
        padding: 16px 16px 0;
        font-size: 20px;
        font-weight: 400;
        line-height: 1.3;
      }
      .content {
        padding: 12px 16px 16px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .summary { margin: 0; }
      .top-offset { display: flex; align-items: center; gap: 8px; font-size: 14px; }
      .clear-offset { margin-left: auto; padding: 4px 10px; min-height: 32px; }
      .headline {
        font-size: 16px;
        font-weight: 500;
        line-height: 1.4;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: flex-end;
      }
      .actions .mode {
        flex: 1 1 140px;
      }
      .actions .mode select {
        width: 100%;
      }
      .holiday-form {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 12px;
        border-radius: var(--zp-radius);
        background: rgba(127, 127, 127, 0.08);
      }
      .row.end {
        justify-content: flex-end;
      }
      curve-scheduler-editor {
        border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
        padding-top: 8px;
      }
    `];customElements.get("curve-scheduler-card")||customElements.define("curve-scheduler-card",Jt);var Xt=class extends B{constructor(){super(),this._instances=null}setConfig(t){this._config=t}willUpdate(t){t.has("hass")&&this.hass&&this._instances===null&&(this._instances=[],tt(this.hass).then(e=>{this._instances=e,!this._config.entry_id&&e.length&&this.update_({entry_id:e[0].entry_id})}).catch(()=>this._instances=[]))}update_(t){let e={...this._config,...t};for(let i of Object.keys(e))(e[i]===""||e[i]===void 0)&&delete e[i];this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this._config)return b;let t=W(it(this.hass)),e=this._instances??[],i=this._config.editor_mode??(this._config.show_edit===!1||this._config.view==="graph"?"hidden":this._config.view==="full"?"always":"button");return m`
      <label class="field">
        ${t("config.instance")}
        <select
          @change=${s=>this.update_({entry_id:s.target.value})}
        >
          ${e.length===0?m`<option value="">${t("card.no_instance")}</option>`:b}
          ${e.map(s=>m`<option
                value=${s.entry_id}
                ?selected=${s.entry_id===this._config.entry_id}
              >
                ${s.title}
              </option>`)}
        </select>
      </label>
      <label class="field">
        ${t("config.title")}
        <input
          type="text"
          .value=${this._config.title??""}
          @change=${s=>this.update_({title:s.target.value})}
        />
      </label>
      <label class="field">${t("config.editor_mode")}
        <select name="editor_mode"
          @change=${s=>this.update_({editor_mode:s.target.value})}>
          <option value="hidden" ?selected=${i==="hidden"}>${t("config.editor.hidden")}</option>
          <option value="button" ?selected=${i==="button"}>${t("config.editor.button")}</option>
          <option value="always" ?selected=${i==="always"}>${t("config.editor.always")}</option>
        </select>
      </label>
      ${["show_controls","show_title","show_summary","show_reason","show_input","show_offset","show_legend","show_clear_offset"].map(s=>m`<label class="check">
        <input type="checkbox" .checked=${this._config[s]??(s==="show_clear_offset"?!1:s==="show_legend"?!0:this._config.view!=="graph")}
          @change=${r=>this.update_({[s]:r.target.checked})}>
        ${t(`config.${s}`)}
      </label>`)}
      <label class="check">
        <input
          type="checkbox"
          .checked=${this._config.allow_edit!==!1}
          @change=${s=>this.update_({allow_edit:s.target.checked})}
        />
        ${t("config.allow_edit")}
      </label>
    `}};Xt.properties={hass:{attribute:!1},_config:{state:!0},_instances:{state:!0}},Xt.styles=[ce,V`
      :host {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
    `];customElements.get("curve-scheduler-card-editor")||customElements.define("curve-scheduler-card-editor",Xt);var Mr=Qe(class extends Fe{constructor(){super(...arguments),this.key=b}render(n,t){return this.key=n,t}update(n,[t,e]){return t!==this.key&&(Zi(n),this.key=t),e}});var Qt=(n,t)=>{let e=n._$AN;if(e===void 0)return!1;for(let i of e)i._$AO?.(t,!1),Qt(i,t);return!0},ts=n=>{let t,e;do{if((t=n._$AM)===void 0)break;e=t._$AN,e.delete(n),n=t}while(e?.size===0)},Dr=n=>{for(let t;t=n._$AM;n=t){let e=t._$AN;if(e===void 0)t._$AN=e=new Set;else if(e.has(n))break;e.add(n),Zo(t)}};function Xo(n){this._$AN!==void 0?(ts(this),this._$AM=n,Dr(this)):this._$AM=n}function Qo(n,t=!1,e=0){let i=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(t)if(Array.isArray(i))for(let r=e;r<i.length;r++)Qt(i[r],!1),ts(i[r]);else i!=null&&(Qt(i,!1),ts(i));else Qt(this,n)}var Zo=n=>{n.type==Qi.CHILD&&(n._$AP??=Qo,n._$AQ??=Xo)},is=class extends Fe{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,i){super._$AT(t,e,i),Dr(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(Qt(this,t),ts(this))}setValue(t){if(Or(this._$Ct))this._$Ct._$AI(t,this);else{let e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}};var Rr=()=>new sn,sn=class{},tn=new WeakMap,Br=Qe(class extends is{render(n){return b}update(n,[t]){let e=t!==this.G;return e&&this.rt(void 0),(e||this.lt!==this.ct)&&(this.G=t,this.ht=n.options?.host,this.rt(this.ct=n.element)),b}rt(n){if(this.G!==void 0)if(this.isConnected||(n=void 0),typeof this.G=="function"){let t=this.ht??globalThis,e=tn.get(t);e===void 0&&(e=new WeakMap,tn.set(t,e)),e.get(this.G)!==void 0&&this.G.call(this.ht,void 0),e.set(this.G,n),n!==void 0&&this.G.call(this.ht,n)}else this.G.value=n}get lt(){return typeof this.G=="function"?tn.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});var Zt=class extends B{constructor(){super();this.card=Rr();this.request=0;this.cloneName=null;this.cloning=!1;this.cloneError="";this.narrow=!1,this.instances=null,this.selected="",this.loading=!1,this.error=""}connectedCallback(){super.connectedCallback(),this.hass&&this.load()}disconnectedCallback(){this.request+=1,this.loading=!1,super.disconnectedCallback()}willUpdate(e){e.has("hass")&&this.hass&&!this.instances&&!this.loading&&!this.error&&this.load()}updated(){this.card.value?.setConfig({type:"custom:curve-scheduler-card",entry_id:this.selected,view:"full",editor_mode:"always"})}async load(){let e=++this.request;this.loading=!0,this.error="";try{let i=await tt(this.hass);if(!this.isConnected||e!==this.request)return;this.instances=i;let s=new URL(window.location.href).searchParams.get("entry_id");this.selected=s??i[0]?.entry_id??""}catch(i){this.isConnected&&e===this.request&&(this.error=String(i))}finally{e===this.request&&(this.loading=!1)}}select(e){let i=e.target;if(i.value===this.selected)return;if(this.card.value&&!this.card.value.confirmLeave()){i.value=this.selected;return}this.cloneName=null,this.cloneError="",this.selected=i.value;let s=new URL(window.location.href);s.searchParams.set("entry_id",this.selected),window.history.replaceState(window.history.state,"",s)}async clone(e){e.preventDefault();let i=this.cloneName?.trim();if(!(!i||this.cloning||!this.hass.user?.is_admin)&&!(this.card.value&&!this.card.value.confirmLeave())){this.cloning=!0,this.cloneError="";try{let s=await kn(this.hass,this.selected,i);if(!this.isConnected)return;this.instances=[...this.instances??[],s],this.selected=s.entry_id,this.cloneName=null;let r=new URL(window.location.href);r.searchParams.set("entry_id",this.selected),window.history.replaceState(window.history.state,"",r)}catch(s){this.cloneError=s?.message??String(s)}finally{this.cloning=!1}}}confirmNavigation(e){this.card.value&&!this.card.value.confirmLeave()&&e.preventDefault()}render(){let e=W(it(this.hass)),i=this.instances?.some(s=>s.entry_id===this.selected);return m`
      <header>
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Curve Scheduler</h1>
      </header>
      <main>
        <div class="toolbar">
          <label class="field grow">
            ${e("panel.instance")}
            <select .value=${this.selected} @change=${this.select} ?disabled=${this.loading||this.cloning||!this.instances?.length}>
              ${this.instances?.map(s=>m`<option value=${s.entry_id} ?selected=${s.entry_id===this.selected}>${s.title}</option>`)}
            </select>
          </label>
          <button ?disabled=${this.loading||this.cloning} @click=${()=>{(!this.card.value||this.card.value.confirmLeave())&&this.load()}}>${e("panel.refresh")}</button>
          ${this.hass?.user?.is_admin?m`
            ${i?m`<button data-action="clone" ?disabled=${this.cloning} @click=${()=>{this.cloneName=`${this.instances?.find(s=>s.entry_id===this.selected)?.title} ${e("panel.copy_suffix")}`.slice(0,100),this.cloneError=""}}>${e("panel.clone")}</button>`:b}
            ${i?m`<a data-action="settings" href="/config/integrations/integration/curve_scheduler" @click=${this.confirmNavigation}>${e("panel.settings")}</a>`:b}
            <a data-action="add" href="/config/integrations/dashboard/add?domain=curve_scheduler" @click=${this.confirmNavigation}>${e("panel.add")}</a>
          `:b}
        </div>
        ${this.cloneName!==null?m`<form class="clone-form" @submit=${this.clone}>
          <label class="field grow">${e("panel.clone_name")}
            <input name="clone-name" required maxlength="100" .value=${this.cloneName} ?disabled=${this.cloning}
              @input=${s=>{this.cloneName=s.target.value}}>
          </label>
          <p class="muted">${e("panel.clone_hint")}</p>
          ${this.cloneError?m`<p role="alert">${e("panel.clone_failed",{message:this.cloneError})}</p>`:b}
          <div class="row"><button type="button" ?disabled=${this.cloning} @click=${()=>{this.cloneName=null}}>${e("panel.clone_cancel")}</button>
          <button type="submit" class="primary" ?disabled=${this.cloning||!this.cloneName.trim()}>${e(this.cloning?"panel.cloning":"panel.clone")}</button></div>
        </form>`:b}
        ${this.error?m`<p role="alert">${e("card.connection_error",{message:this.error})}</p>`:b}
        ${this.loading&&!this.instances?m`<p role="status">${e("card.loading")}</p>`:b}
        ${this.instances?.length===0?m`<p role="status">${e("panel.empty")}</p>`:b}
        ${this.instances?.length&&!i?m`<p role="alert">${e("panel.not_found")}</p>`:b}
        ${i?Mr(this.selected,m`<curve-scheduler-card ${Br(this.card)} .hass=${this.hass} ?inert=${this.cloning}></curve-scheduler-card>`):b}
      </main>
    `}};Zt.properties={hass:{attribute:!1},narrow:{type:Boolean},instances:{state:!0},selected:{state:!0},loading:{state:!0},error:{state:!0},cloneName:{state:!0},cloning:{state:!0},cloneError:{state:!0}},Zt.styles=[ce,V`
    :host { display: block; height: 100%; overflow: auto; color: var(--primary-text-color); background: var(--primary-background-color); }
    header { display: flex; align-items: center; min-height: 56px; padding: 0 16px; background: var(--app-header-background-color, var(--primary-color)); color: var(--app-header-text-color, white); }
    h1 { font-size: 20px; font-weight: 400; margin: 12px 8px; }
    main { max-width: 960px; margin: 0 auto; padding: 16px; }
    .toolbar { display: flex; gap: 12px; align-items: end; flex-wrap: wrap; margin-bottom: 16px; }
    .grow { flex: 1; min-width: 180px; }
    .clone-form { padding: 16px; border: 1px solid var(--divider-color); border-radius: var(--zp-radius); margin-bottom: 16px; }
    a { color: var(--primary-color); padding: 12px 0; }
  `];customElements.define("curve-scheduler-panel",Zt);var ea=(navigator.language??"en").toLowerCase().startsWith("de")?"de":"en",Fr=W(ea);window.customCards=window.customCards??[];window.customCards.some(n=>n.type==="curve-scheduler-card")||window.customCards.push({type:"curve-scheduler-card",name:Fr("card.name"),description:Fr("card.description"),preview:!0});console.info("%c CURVE-SCHEDULER-CARD ","background:#e67e22;color:#fff;border-radius:3px");
