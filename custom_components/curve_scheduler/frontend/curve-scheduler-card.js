/* curve-scheduler-card – built from frontend/src, do not edit */
var we=globalThis,ke=we.ShadowRoot&&(we.ShadyCSS===void 0||we.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Be=Symbol(),ut=new WeakMap,oe=class{constructor(n,e,t){if(this._$cssResult$=!0,t!==Be)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(ke&&n===void 0){let t=e!==void 0&&e.length===1;t&&(n=ut.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),t&&ut.set(e,n))}return n}toString(){return this.cssText}},pt=o=>new oe(typeof o=="string"?o:o+"",void 0,Be),P=(o,...n)=>{let e=o.length===1?o[0]:n.reduce((t,i,s)=>t+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+o[s+1],o[0]);return new oe(e,o,Be)},ft=(o,n)=>{if(ke)o.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let t=document.createElement("style"),i=we.litNonce;i!==void 0&&t.setAttribute("nonce",i),t.textContent=e.cssText,o.appendChild(t)}},We=ke?o=>o:o=>o instanceof CSSStyleSheet?(n=>{let e="";for(let t of n.cssRules)e+=t.cssText;return pt(e)})(o):o;var{is:ni,defineProperty:si,getOwnPropertyDescriptor:ri,getOwnPropertyNames:oi,getOwnPropertySymbols:ai,getPrototypeOf:li}=Object,Pe=globalThis,mt=Pe.trustedTypes,ci=mt?mt.emptyScript:"",di=Pe.reactiveElementPolyfillSupport,ae=(o,n)=>o,je={toAttribute(o,n){switch(n){case Boolean:o=o?ci:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,n){let e=o;switch(n){case Boolean:e=o!==null;break;case Number:e=o===null?null:Number(o);break;case Object:case Array:try{e=JSON.parse(o)}catch{e=null}}return e}},vt=(o,n)=>!ni(o,n),gt={attribute:!0,type:String,converter:je,reflect:!1,useDefault:!1,hasChanged:vt};Symbol.metadata??=Symbol("metadata"),Pe.litPropertyMetadata??=new WeakMap;var N=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=gt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let t=Symbol(),i=this.getPropertyDescriptor(n,t,e);i!==void 0&&si(this.prototype,n,i)}}static getPropertyDescriptor(n,e,t){let{get:i,set:s}=ri(this.prototype,n)??{get(){return this[e]},set(r){this[e]=r}};return{get:i,set(r){let l=i?.call(this);s?.call(this,r),this.requestUpdate(n,l,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??gt}static _$Ei(){if(this.hasOwnProperty(ae("elementProperties")))return;let n=li(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(ae("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ae("properties"))){let e=this.properties,t=[...oi(e),...ai(e)];for(let i of t)this.createProperty(i,e[i])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let i=this._$Eu(e,t);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let t=new Set(n.flat(1/0).reverse());for(let i of t)e.unshift(We(i))}else n!==void 0&&e.push(We(n));return e}static _$Eu(n,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(n.set(t,this[t]),delete this[t]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ft(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,t){this._$AK(n,t)}_$ET(n,e){let t=this.constructor.elementProperties.get(n),i=this.constructor._$Eu(n,t);if(i!==void 0&&t.reflect===!0){let s=(t.converter?.toAttribute!==void 0?t.converter:je).toAttribute(e,t.type);this._$Em=n,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(n,e){let t=this.constructor,i=t._$Eh.get(n);if(i!==void 0&&this._$Em!==i){let s=t.getPropertyOptions(i),r=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:je;this._$Em=i;let l=r.fromAttribute(e,s.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(n,e,t,i=!1,s){if(n!==void 0){let r=this.constructor;if(i===!1&&(s=this[n]),t??=r.getPropertyOptions(n),!((t.hasChanged??vt)(s,e)||t.useDefault&&t.reflect&&s===this._$Ej?.get(n)&&!this.hasAttribute(r._$Eu(n,t))))return;this.C(n,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:t,reflect:i,wrapped:s},r){t&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,r??e??this[n]),s!==!0||r!==void 0)||(this._$AL.has(n)||(this.hasUpdated||t||(e=void 0),this._$AL.set(n,e)),i===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[i,s]of t){let{wrapped:r}=s,l=this[i];r!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,s,l)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw n=!1,this._$EM(),t}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};N.elementStyles=[],N.shadowRootOptions={mode:"open"},N[ae("elementProperties")]=new Map,N[ae("finalized")]=new Map,di?.({ReactiveElement:N}),(Pe.reactiveElementVersions??=[]).push("2.1.2");var qe=globalThis,bt=o=>o,Ee=qe.trustedTypes,_t=Ee?Ee.createPolicy("lit-html",{createHTML:o=>o}):void 0,Xe="$lit$",L=`lit$${Math.random().toFixed(9).slice(2)}$`,Ze="?"+L,hi=`<${Ze}>`,j=document,ce=()=>j.createComment(""),de=o=>o===null||typeof o!="object"&&typeof o!="function",Ye=Array.isArray,Pt=o=>Ye(o)||typeof o?.[Symbol.iterator]=="function",Ge=`[ 	
\f\r]`,le=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,yt=/-->/g,$t=/>/g,B=RegExp(`>|${Ge}(?:([^\\s"'>=/]+)(${Ge}*=${Ge}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),xt=/'/g,wt=/"/g,Et=/^(?:script|style|textarea|title)$/i,Je=o=>(n,...e)=>({_$litType$:o,strings:n,values:e}),h=Je(1),E=Je(2),Xi=Je(3),O=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),kt=new WeakMap,W=j.createTreeWalker(j,129);function At(o,n){if(!Ye(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return _t!==void 0?_t.createHTML(n):n}var St=(o,n)=>{let e=o.length-1,t=[],i,s=n===2?"<svg>":n===3?"<math>":"",r=le;for(let l=0;l<e;l++){let a=o[l],d,u,c=-1,f=0;for(;f<a.length&&(r.lastIndex=f,u=r.exec(a),u!==null);)f=r.lastIndex,r===le?u[1]==="!--"?r=yt:u[1]!==void 0?r=$t:u[2]!==void 0?(Et.test(u[2])&&(i=RegExp("</"+u[2],"g")),r=B):u[3]!==void 0&&(r=B):r===B?u[0]===">"?(r=i??le,c=-1):u[1]===void 0?c=-2:(c=r.lastIndex-u[2].length,d=u[1],r=u[3]===void 0?B:u[3]==='"'?wt:xt):r===wt||r===xt?r=B:r===yt||r===$t?r=le:(r=B,i=void 0);let m=r===B&&o[l+1].startsWith("/>")?" ":"";s+=r===le?a+hi:c>=0?(t.push(d),a.slice(0,c)+Xe+a.slice(c)+L+m):a+L+(c===-2?l:m)}return[At(o,s+(o[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),t]},he=class o{constructor({strings:n,_$litType$:e},t){let i;this.parts=[];let s=0,r=0,l=n.length-1,a=this.parts,[d,u]=St(n,e);if(this.el=o.createElement(d,t),W.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(i=W.nextNode())!==null&&a.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let c of i.getAttributeNames())if(c.endsWith(Xe)){let f=u[r++],m=i.getAttribute(c).split(L),g=/([.?@])?(.*)/.exec(f);a.push({type:1,index:s,name:g[2],strings:m,ctor:g[1]==="."?Se:g[1]==="?"?Te:g[1]==="@"?Ce:q}),i.removeAttribute(c)}else c.startsWith(L)&&(a.push({type:6,index:s}),i.removeAttribute(c));if(Et.test(i.tagName)){let c=i.textContent.split(L),f=c.length-1;if(f>0){i.textContent=Ee?Ee.emptyScript:"";for(let m=0;m<f;m++)i.append(c[m],ce()),W.nextNode(),a.push({type:2,index:++s});i.append(c[f],ce())}}}else if(i.nodeType===8)if(i.data===Ze)a.push({type:2,index:s});else{let c=-1;for(;(c=i.data.indexOf(L,c+1))!==-1;)a.push({type:7,index:s}),c+=L.length-1}s++}}static createElement(n,e){let t=j.createElement("template");return t.innerHTML=n,t}};function G(o,n,e=o,t){if(n===O)return n;let i=t!==void 0?e._$Co?.[t]:e._$Cl,s=de(n)?void 0:n._$litDirective$;return i?.constructor!==s&&(i?._$AO?.(!1),s===void 0?i=void 0:(i=new s(o),i._$AT(o,e,t)),t!==void 0?(e._$Co??=[])[t]=i:e._$Cl=i),i!==void 0&&(n=G(o,i._$AS(o,n.values),i,t)),n}var Ae=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:t}=this._$AD,i=(n?.creationScope??j).importNode(e,!0);W.currentNode=i;let s=W.nextNode(),r=0,l=0,a=t[0];for(;a!==void 0;){if(r===a.index){let d;a.type===2?d=new J(s,s.nextSibling,this,n):a.type===1?d=new a.ctor(s,a.name,a.strings,this,n):a.type===6&&(d=new Me(s,this,n)),this._$AV.push(d),a=t[++l]}r!==a?.index&&(s=W.nextNode(),r++)}return W.currentNode=j,i}p(n){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(n,t,e),e+=t.strings.length-2):t._$AI(n[e])),e++}},J=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,t,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=t,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=G(this,n,e),de(n)?n===p||n==null||n===""?(this._$AH!==p&&this._$AR(),this._$AH=p):n!==this._$AH&&n!==O&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):Pt(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==p&&de(this._$AH)?this._$AA.nextSibling.data=n:this.T(j.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:t}=n,i=typeof t=="number"?this._$AC(n):(t.el===void 0&&(t.el=he.createElement(At(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===i)this._$AH.p(e);else{let s=new Ae(i,this),r=s.u(this.options);s.p(e),this.T(r),this._$AH=s}}_$AC(n){let e=kt.get(n.strings);return e===void 0&&kt.set(n.strings,e=new he(n)),e}k(n){Ye(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,i=0;for(let s of n)i===e.length?e.push(t=new o(this.O(ce()),this.O(ce()),this,this.options)):t=e[i],t._$AI(s),i++;i<e.length&&(this._$AR(t&&t._$AB.nextSibling,i),e.length=i)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let t=bt(n).nextSibling;bt(n).remove(),n=t}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},q=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,t,i,s){this.type=1,this._$AH=p,this._$AN=void 0,this.element=n,this.name=e,this._$AM=i,this.options=s,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=p}_$AI(n,e=this,t,i){let s=this.strings,r=!1;if(s===void 0)n=G(this,n,e,0),r=!de(n)||n!==this._$AH&&n!==O,r&&(this._$AH=n);else{let l=n,a,d;for(n=s[0],a=0;a<s.length-1;a++)d=G(this,l[t+a],e,a),d===O&&(d=this._$AH[a]),r||=!de(d)||d!==this._$AH[a],d===p?n=p:n!==p&&(n+=(d??"")+s[a+1]),this._$AH[a]=d}r&&!i&&this.j(n)}j(n){n===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},Se=class extends q{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===p?void 0:n}},Te=class extends q{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==p)}},Ce=class extends q{constructor(n,e,t,i,s){super(n,e,t,i,s),this.type=5}_$AI(n,e=this){if((n=G(this,n,e,0)??p)===O)return;let t=this._$AH,i=n===p&&t!==p||n.capture!==t.capture||n.once!==t.once||n.passive!==t.passive,s=n!==p&&(t===p||i);i&&this.element.removeEventListener(this.name,this,t),s&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},Me=class{constructor(n,e,t){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(n){G(this,n)}},Tt={M:Xe,P:L,A:Ze,C:1,L:St,R:Ae,D:Pt,V:G,I:J,H:q,N:Te,U:Ce,B:Se,F:Me},ui=qe.litHtmlPolyfillSupport;ui?.(he,J),(qe.litHtmlVersions??=[]).push("3.3.3");var Ct=(o,n,e)=>{let t=e?.renderBefore??n,i=t._$litPart$;if(i===void 0){let s=e?.renderBefore??null;t._$litPart$=i=new J(n.insertBefore(ce(),s),s,void 0,e??{})}return i._$AI(o),i};var Qe=globalThis,x=class extends N{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=Ct(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return O}};x._$litElement$=!0,x.finalized=!0,Qe.litElementHydrateSupport?.({LitElement:x});var pi=Qe.litElementPolyfillSupport;pi?.({LitElement:x});(Qe.litElementVersions??=[]).push("4.2.2");var Q=o=>o.callWS({type:"curve_scheduler/list"}),Mt=(o,n,e)=>o.callWS({type:"curve_scheduler/clone",entry_id:n,name:e});var De=(o,n,e,t)=>o.callWS({type:"curve_scheduler/save",entry_id:n,revision:e,schedule:t}),Dt=(o,n,e)=>o.connection.subscribeMessage(e,{type:"curve_scheduler/subscribe",entry_id:n}),It=(o,n,e)=>e===null?o.callService("curve_scheduler","clear_override",{config_entry_id:n}):o.callService("curve_scheduler","set_override",{config_entry_id:n,profile:e}),Nt=(o,n,e,t,i,s)=>o.callService("curve_scheduler","add_exception",{config_entry_id:n,from:e,to:t,profile:i,note:s});function fi(o){if(!Number.isFinite(o)||o<=0)return 1;let n=o.toFixed(6).replace(/0+$/,"").replace(/\.$/,""),e=n.indexOf(".");return e<0?0:n.length-e-1}function V(o,n,e){let t=fi(n);return new Intl.NumberFormat(e,{minimumFractionDigits:0,maximumFractionDigits:t}).format(o)}function F(o,n,e,t){let i=V(o,n,t);return e?`${i}\xA0${e}`:i}function et(o){let n=o.trim().replace(/\s/g,"").replace(",",".");return n===""||!/^-?\d*(\.\d*)?$/.test(n)?Number.NaN:Number(n)}function tt(o,n,e=5){let t=n-o;if(t<=0)return[o];let i=t/e,s=10**Math.floor(Math.log10(i)),r=[1,2,2.5,5,10].map(d=>d*s),l=r.find(d=>d>=i)??r[r.length-1],a=[];for(let d=Math.ceil(o/l)*l;d<=n+1e-9;d+=l)a.push(Math.round(d*1e6)/1e6);return a}function Ie(o,n,e=0){if(!Number.isFinite(o)||!Number.isFinite(n)||n<=o)return[];if(!(e>0)||!Number.isFinite(e))return tt(o,n);let t=Math.min(101,Math.floor((n-o)/e+1e-9)+1);return Array.from({length:t},(i,s)=>Number((o+s*e).toPrecision(12)))}var Ne={"panel.instance":"Curve","panel.refresh":"Refresh list","panel.add":"Add curve","panel.clone":"Clone curve","panel.copy_suffix":"copy","panel.clone_name":"Clone name","panel.clone_hint":"Copies saved configuration, plans, activations and exceptions. The target is retained; the clone starts disabled with no manual override.","panel.clone_cancel":"Cancel","panel.cloning":"Cloning\u2026","panel.clone_failed":"Could not clone curve: {message}","panel.settings":"Curve settings","panel.empty":"No curves are loaded. Add a Curve Scheduler instance to get started.","panel.not_found":"This curve is not loaded. Choose another curve or refresh the list.","card.name":"Curve Schedule","card.description":"Shows the active plan and lets everyone edit the curves.","card.loading":"Loading\u2026","card.no_instance":"No time profile has been set up yet.","card.not_found":"This time profile no longer exists. Please choose another one in the card settings.","card.connection_error":"Connection problem: {message}","today.title":"Active plan: {profile}","today.now":"now {value}","today.next":"from {time} \u2192 {value}","today.disabled":"Paused \u2013 nothing is sent to the device.","today.target_paused":"This plan leaves the device unchanged. Curve values continue updating.","today.unavailable":"The device is not reachable right now.","today.reason.weekday":"weekly plan","today.reason.condition":"activation condition","today.reason.fallback":"No activation matched \u2014 using the configured fallback plan","today.reason.exception":"exception","today.reason.override":"chosen by hand","today.mode":"Mode","today.mode.auto":"Automatic","today.until":"until {time}","today.add_holiday":"Add exception","today.edit":"Edit","today.close_editor":"Close editor","holiday.title":"Add exception","holiday.from":"From","holiday.to":"To","holiday.profile":"Plan during this time","holiday.note":"Note","holiday.note_default":"Exception","holiday.save":"Add","holiday.cancel":"Cancel","holiday.added":"Exception added.","editor.tab.profiles":"Plans","editor.tab.week":"Activations","editor.tab.exceptions":"Exceptions","editor.save":"Save","editor.discard":"Discard","editor.undo":"Undo","editor.redo":"Redo","editor.saved":"Saved.","editor.saving":"Saving\u2026","editor.unsaved":"You have unsaved changes.","editor.confirm_leave":"You have unsaved changes. Discard them?","editor.confirm_discard":"Discard all changes?","editor.conflict":"Changed in the meantime \u2013 reload?","editor.reload":"Reload","editor.fix_errors":"Please fix the marked problems before saving.","profiles.add":"New plan","profiles.new_name":"New plan","profiles.name":"Name","profiles.color":"Color presets","profiles.custom_color":"Custom color","profiles.apply_target":"Apply target values","profiles.duplicate":"Duplicate","profiles.delete":"Delete plan","profiles.copy_suffix":"(copy)","profiles.confirm_delete":'Delete the plan "{name}"?',"profiles.in_use":'"{name}" cannot be deleted because it is still used: {usages}. Choose another plan there first.',"profiles.last":"The last plan cannot be deleted.","profiles.copy_from":"Copy curve from","profiles.copy":"Copy","profiles.confirm_copy":'Replace all points of "{target}" with those of "{source}"?',"profiles.snap":"Snap to","profiles.snap_minutes":"{minutes} min","profiles.hint":"Tap the line to add a point. Drag points to move them.","profiles.continues":"continues into the next day","point.selected":"Selected point","point.time":"Time","point.value":"Temperature","point.value_generic":"Value","point.delete":"Delete point","point.add":"+ Point","point.minus":"Lower","point.plus":"Higher","point.table":"All points","point.actions":"Actions","point.full":"A plan can have at most {max} points.","point.min":"A plan needs at least one point.","point.taken":"There is already a point at {time}.","week.day.mon":"Monday","week.day.tue":"Tuesday","week.day.wed":"Wednesday","week.day.thu":"Thursday","week.day.fri":"Friday","week.day.sat":"Saturday","week.day.sun":"Sunday","exceptions.title":"Exceptions","exceptions.empty":"No exceptions yet.","exceptions.add":"+ Exception","exceptions.from":"From","exceptions.to":"To","exceptions.profile":"Plan","exceptions.note":"Note","exceptions.delete":"Delete","exceptions.past":"over","exceptions.active":"today","exceptions.remove_past":"Remove past entries","exceptions.auto_cleanup":"Remove past entries automatically","error.too_few_points":"At least {min} point is needed.","error.too_many_points":"At most {max} points are allowed.","error.invalid_time":"The time {time} is not valid.","error.time_not_on_grid":"Times must be on a {grid} minute step ({time}).","error.duplicate_time":"There are two points at {time}.","error.times_not_sorted":"The points are not in time order ({time}).","error.invalid_value":"Please enter a number ({time}).","error.value_out_of_range":"{value} at {time} is outside {min} \u2026 {max}.","error.no_profiles":"At least one plan is needed.","error.too_many_profiles":"At most {max} plans are allowed.","error.invalid_profile_id":"Invalid plan.","error.empty_name":"Please enter a name.","error.name_too_long":"The name is too long (at most {max} characters).","error.reserved_name":'"{name}" cannot be used as a name.',"error.duplicate_name":'The name "{name}" is used twice.',"error.invalid_color":"Please choose a color.","error.unknown_profile":"The chosen plan does not exist.","error.invalid_date":"Please enter a valid date.","error.date_range_reversed":"The end is before the start.","error.note_too_long":"The note is too long (at most {max} characters).","error.too_many_exceptions":"At most {max} exceptions are allowed.","error.profile_in_use":'"{name}" is still used: {usages}.',"error.invalid_format":"Invalid data.","error.invalid_condition":"Check the condition: {detail}","error.invalid_anchor":"Choose a valid datetime source and one local anchor for each partner. Anchors cannot follow other anchors.","error.unknown":"Problem: {code}","usage.holiday_profile":"holidays","usage.fallback_profile":"fallback plan","usage.exception":"exception {number}","usage.activation":"activation {number}","error.invalid_curve":"Check plan points: use 1\u201348 points within the input and output limits.","error.invalid_x":"Use ascending, unique input values within the axis limits.","config.instance":"Time profile","config.view":"View","config.view.compact":"Compact (active plan, editor on demand)","config.editor_mode":"Editor","config.editor.hidden":"Hidden","config.editor.button":"Open with Edit button","config.editor.always":"Always open","config.show_title":"Show title","config.show_summary":"Show plan and current/next value","config.show_reason":"Show plan selection reason","config.show_input":"Show input and axis details","config.show_offset":"Show offset information","config.show_legend":"Show graph legend","config.show_clear_offset":"Show clear offset button at top","config.view.full":"Full (editor always open)","config.view.graph":"Graph only (no controls)","config.show_edit":"Show editor and Edit button","config.show_controls":"Show controls (mode and buttons)","config.allow_edit":"Allow editing for users without admin rights","config.title":"Title (optional)"},mi={"panel.instance":"Kurve","panel.refresh":"Liste aktualisieren","panel.add":"Kurve hinzuf\xFCgen","panel.clone":"Kurve klonen","panel.copy_suffix":"Kopie","panel.clone_name":"Name der Kopie","panel.clone_hint":"Kopiert gespeicherte Einstellungen, Pl\xE4ne, Aktivierungen und Ausnahmen. Das Ziel bleibt erhalten; die Kopie startet deaktiviert und ohne manuelle \xDCbersteuerung.","panel.clone_cancel":"Abbrechen","panel.cloning":"Wird geklont\u2026","panel.clone_failed":"Kurve konnte nicht geklont werden: {message}","panel.settings":"Kurveneinstellungen","panel.empty":"Keine Kurven geladen. Zuerst eine Curve-Scheduler-Instanz hinzuf\xFCgen.","panel.not_found":"Diese Kurve ist nicht geladen. Eine andere w\xE4hlen oder die Liste aktualisieren.","card.name":"Curve Schedule","card.description":"Zeigt den aktiven Plan und l\xE4sst alle die Kurven bearbeiten.","card.loading":"Wird geladen \u2026","card.no_instance":"Es wurde noch kein Zeitprofil eingerichtet.","card.not_found":"Dieses Zeitprofil gibt es nicht mehr. Bitte in den Karteneinstellungen ein anderes w\xE4hlen.","card.connection_error":"Verbindungsproblem: {message}","today.title":"Aktiver Plan: {profile}","today.now":"jetzt {value}","today.next":"ab {time} \u2192 {value}","today.disabled":"Pausiert \u2013 es wird nichts an das Ger\xE4t gesendet.","today.target_paused":"Dieser Plan l\xE4sst das Ger\xE4t unver\xE4ndert. Die Kurvenwerte werden weiter berechnet.","today.unavailable":"Das Ger\xE4t ist gerade nicht erreichbar.","today.reason.weekday":"Aktivierungen","today.reason.condition":"Aktivierungsbedingung","today.reason.fallback":"Keine Aktivierung passt \u2014 R\xFCckfallplan wird verwendet","today.reason.exception":"Ausnahme","today.reason.override":"von Hand gew\xE4hlt","today.mode":"Modus","today.mode.auto":"Automatik","today.until":"bis {time}","today.add_holiday":"Ausnahme hinzuf\xFCgen","today.edit":"Bearbeiten","today.close_editor":"Editor schlie\xDFen","holiday.title":"Ausnahme hinzuf\xFCgen","holiday.from":"Von","holiday.to":"Bis","holiday.profile":"Plan in dieser Zeit","holiday.note":"Notiz","holiday.note_default":"Ausnahme","holiday.save":"Eintragen","holiday.cancel":"Abbrechen","holiday.added":"Ausnahme hinzugef\xFCgt.","editor.tab.profiles":"Pl\xE4ne","editor.tab.week":"Aktivierungen","editor.tab.exceptions":"Ausnahmen","editor.save":"Speichern","editor.discard":"Verwerfen","editor.undo":"R\xFCckg\xE4ngig","editor.redo":"Wiederholen","editor.saved":"Gespeichert.","editor.saving":"Wird gespeichert \u2026","editor.unsaved":"Es gibt ungespeicherte \xC4nderungen.","editor.confirm_leave":"Es gibt ungespeicherte \xC4nderungen. Verwerfen?","editor.confirm_discard":"Alle \xC4nderungen verwerfen?","editor.conflict":"Wurde inzwischen ge\xE4ndert \u2013 neu laden?","editor.reload":"Neu laden","editor.fix_errors":"Bitte vor dem Speichern die markierten Probleme beheben.","profiles.add":"Neuer Plan","profiles.new_name":"Neuer Plan","profiles.name":"Name","profiles.color":"Farbvorgaben","profiles.custom_color":"Eigene Farbe","profiles.apply_target":"Zielwerte anwenden","profiles.duplicate":"Duplizieren","profiles.delete":"Plan l\xF6schen","profiles.copy_suffix":"(Kopie)","profiles.confirm_delete":"Den Plan \u201E{name}\u201C l\xF6schen?","profiles.in_use":"\u201E{name}\u201C kann nicht gel\xF6scht werden, weil er noch verwendet wird: {usages}. Bitte dort zuerst einen anderen Plan w\xE4hlen.","profiles.last":"Der letzte Plan kann nicht gel\xF6scht werden.","profiles.copy_from":"Kurve kopieren von","profiles.copy":"Kopieren","profiles.confirm_copy":"Alle Punkte von \u201E{target}\u201C durch die von \u201E{source}\u201C ersetzen?","profiles.snap":"Einrasten auf","profiles.snap_minutes":"{minutes} Min.","profiles.hint":"Auf die Linie tippen f\xFCgt einen Punkt hinzu. Punkte lassen sich verschieben.","profiles.continues":"geht in den n\xE4chsten Tag \xFCber","point.selected":"Ausgew\xE4hlter Punkt","point.time":"Uhrzeit","point.value":"Temperatur","point.value_generic":"Wert","point.delete":"Punkt l\xF6schen","point.add":"+ Punkt","point.minus":"Niedriger","point.plus":"H\xF6her","point.table":"Alle Punkte","point.actions":"Aktionen","point.full":"Ein Plan kann h\xF6chstens {max} Punkte haben.","point.min":"Ein Plan braucht mindestens einen Punkt.","point.taken":"Um {time} gibt es schon einen Punkt.","week.day.mon":"Montag","week.day.tue":"Dienstag","week.day.wed":"Mittwoch","week.day.thu":"Donnerstag","week.day.fri":"Freitag","week.day.sat":"Samstag","week.day.sun":"Sonntag","exceptions.title":"Ausnahmen","exceptions.empty":"Noch keine Ausnahmen.","exceptions.add":"+ Ausnahme","exceptions.from":"Von","exceptions.to":"Bis","exceptions.profile":"Plan","exceptions.note":"Notiz","exceptions.delete":"L\xF6schen","exceptions.past":"vorbei","exceptions.active":"heute","exceptions.remove_past":"Vergangene entfernen","exceptions.auto_cleanup":"Vergangene automatisch entfernen","error.too_few_points":"Es wird mindestens {min} Punkt ben\xF6tigt.","error.too_many_points":"H\xF6chstens {max} Punkte sind erlaubt.","error.invalid_time":"Die Uhrzeit {time} ist ung\xFCltig.","error.time_not_on_grid":"Uhrzeiten m\xFCssen auf {grid} Minuten genau sein ({time}).","error.duplicate_time":"Um {time} gibt es zwei Punkte.","error.times_not_sorted":"Die Punkte sind nicht nach Uhrzeit sortiert ({time}).","error.invalid_value":"Bitte eine Zahl eingeben ({time}).","error.value_out_of_range":"{value} um {time} liegt au\xDFerhalb von {min} \u2026 {max}.","error.no_profiles":"Mindestens ein Plan wird ben\xF6tigt.","error.too_many_profiles":"H\xF6chstens {max} Pl\xE4ne sind erlaubt.","error.invalid_profile_id":"Ung\xFCltiger Plan.","error.empty_name":"Bitte einen Namen eingeben.","error.name_too_long":"Der Name ist zu lang (h\xF6chstens {max} Zeichen).","error.reserved_name":"\u201E{name}\u201C kann nicht als Name verwendet werden.","error.duplicate_name":"Der Name \u201E{name}\u201C ist doppelt vergeben.","error.invalid_color":"Bitte eine Farbe w\xE4hlen.","error.unknown_profile":"Der gew\xE4hlte Plan existiert nicht.","error.invalid_date":"Bitte ein g\xFCltiges Datum eingeben.","error.date_range_reversed":"Das Ende liegt vor dem Anfang.","error.note_too_long":"Die Notiz ist zu lang (h\xF6chstens {max} Zeichen).","error.too_many_exceptions":"H\xF6chstens {max} Ausnahmen sind erlaubt.","error.profile_in_use":"\u201E{name}\u201C wird noch verwendet: {usages}.","error.invalid_format":"Ung\xFCltige Daten.","error.invalid_anchor":"G\xFCltige Datum-/Zeitquelle und einen lokalen Anker pro Partner w\xE4hlen. Anker d\xFCrfen anderen Ankern nicht folgen.","error.invalid_condition":"Bedingung pr\xFCfen: {detail}","error.unknown":"Problem: {code}","usage.holiday_profile":"Feiertage","usage.fallback_profile":"R\xFCckfallplan","usage.exception":"Ausnahme {number}","usage.activation":"Aktivierung {number}","error.invalid_curve":"Planpunkte pr\xFCfen: 1\u201348 Punkte innerhalb der Ein- und Ausgangsgrenzen verwenden.","error.invalid_x":"Aufsteigende, eindeutige Eingabewerte innerhalb der Achsengrenzen verwenden.","config.instance":"Zeitprofil","config.view":"Ansicht","config.view.compact":"Kompakt (aktiver Plan, Editor bei Bedarf)","config.editor_mode":"Editor","config.editor.hidden":"Ausgeblendet","config.editor.button":"Mit Bearbeiten-Schaltfl\xE4che \xF6ffnen","config.editor.always":"Immer ge\xF6ffnet","config.show_title":"Titel anzeigen","config.show_summary":"Plan und aktuellen/n\xE4chsten Wert anzeigen","config.show_reason":"Grund der Planauswahl anzeigen","config.show_input":"Eingangs- und Achsendetails anzeigen","config.show_offset":"Versatzinformationen anzeigen","config.show_legend":"Kurvenlegende anzeigen","config.show_clear_offset":"Versatz zur\xFCcksetzen oben anzeigen","config.view.full":"Voll (Editor immer offen)","config.view.graph":"Nur Diagramm (ohne Bedienelemente)","config.show_edit":"Editor und Bearbeiten-Schaltfl\xE4che anzeigen","config.show_controls":"Bedienelemente anzeigen (Modus und Schaltfl\xE4chen)","config.allow_edit":"Bearbeiten auch ohne Admin-Rechte erlauben","config.title":"Titel (optional)"},gi={en:Ne,de:mi};function ee(o){return(o?.locale?.language??o?.language??"en").toLowerCase().startsWith("de")?"de":"en"}function A(o){let n=gi[o]??Ne;return(e,t={})=>(n[e]??Ne[e]??e).replace(/\{(\w+)\}/g,(s,r)=>r in t?String(t[r]):`{${r}}`)}function Lt(o){return o in Ne}var vi=["step","linear","smooth","curve"];function S(o){let[n,e]=o.split(":");return Number(n)*60+Number(e)}function R(o){let n=Math.round(o),e=Math.floor(n/60),t=n%60;return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}function ue(o){if(o.length!==5)throw new Error(`expected 5 days, got ${o.length}`);let n=[];return o.forEach((e,t)=>{let i=(t-2)*1440;for(let[s,r]of e)n.push([s+i,r])}),n}function bi(o,n){let e=o.length;if(e<2)return new Array(e).fill(0);let t=[],i=[];for(let r=0;r<e-1;r++)t.push(o[r+1]-o[r]),i.push((n[r+1]-n[r])/t[r]);let s=new Array(e).fill(0);s[0]=i[0],s[e-1]=i[e-2];for(let r=1;r<e-1;r++){let l=i[r-1],a=i[r];if(l===0||a===0||l<0!=a<0){s[r]=0;continue}let d=2*t[r]+t[r-1],u=t[r]+2*t[r-1];s[r]=(d+u)/(d/l+u/a)}return s}function _i(o,n){let e=0,t=o.length-1;if(n<o[0])return-1;if(n>=o[t])return t;for(;t-e>1;){let i=Math.floor((e+t)/2);o[i]<=n?e=i:t=i}return e}var X=class{constructor(n,e){this.mode=e;if(n.length===0)throw new Error("timeline is empty");if(!vi.includes(e))throw new Error(`unknown mode ${String(e)}`);this.xs=n.map(t=>t[0]),this.ys=n.map(t=>t[1]),this.tangents=e==="curve"?bi(this.xs,this.ys):[]}at(n){let{xs:e,ys:t}=this,i=_i(e,n);if(i<0)return t[0];if(i>=e.length-1)return t[t.length-1];let s=e[i],r=e[i+1],l=t[i],a=t[i+1];if(this.mode==="step")return l;let d=r-s,u=(n-s)/d;if(this.mode==="linear")return l+(a-l)*u;if(this.mode==="smooth")return l+(a-l)*(u*u*(3-2*u));let c=u*u,f=c*u,m=2*f-3*c+1,g=f-2*c+u,b=-2*f+3*c,v=f-c;return m*l+g*d*this.tangents[i]+b*a+v*d*this.tangents[i+1]}};function H(o,n){return n<=0?o:Math.round(Math.floor(o/n+.5)*n*1e6)/1e6}function $(o,n,e){return Math.max(n,Math.min(e,o))}var Ot=1,M=48,w=5,te=20,it=200,Z=40,pe=100,zt=["mon","tue","wed","thu","fri","sat","sun"],fe=["#e67e22","#27ae60","#2980b9","#8e44ad","#c0392b","#16a085","#f1c40f","#7f8c8d"];function z(o){return o.profile_order??Object.keys(o.profiles)}var yi=/^([01]\d|2[0-3]):[0-5]\d$/,$i=/^\d{4}-\d{2}-\d{2}$/,xi=/^#[0-9a-fA-F]{6}$/,wi=/^[a-z0-9_]{1,40}$/;function k(o){return JSON.parse(JSON.stringify(o))}function nt(o){return o.points.map(n=>[S(n.t),n.v])}function Rt(o){if(typeof o!="string"||!$i.test(o))return!1;let n=new Date(`${o}T00:00:00Z`);return!Number.isNaN(n.getTime())&&n.toISOString().startsWith(o)}function ki(o,n,e,t){let i=[],s=(a,d,u={})=>i.push({code:a,path:d,params:u});o.length<Ot&&s("too_few_points",n,{min:Ot}),o.length>M&&s("too_many_points",n,{max:M});let r,l=new Set;return o.forEach((a,d)=>{let u=`${n}.${d}`;if(typeof a.t!="string"||!yi.test(a.t)){s("invalid_time",u,{time:String(a.t)});return}let c=S(a.t);c%w&&s("time_not_on_grid",u,{time:a.t,grid:w}),l.has(c)?s("duplicate_time",u,{time:a.t}):r!==void 0&&c<r&&s("times_not_sorted",u,{time:a.t}),l.add(c),r=c,typeof a.v!="number"||Number.isNaN(a.v)?s("invalid_value",u,{time:a.t}):(a.v<e||a.v>t)&&s("value_out_of_range",u,{time:a.t,value:a.v,min:e,max:t})}),i}function Ht(o,n){let e=[],t=new Set,i=new Set(o.filter(s=>s.anchor&&s.id).map(s=>s.id));return o.forEach((s,r)=>{let l=s.id!==void 0&&(typeof s.id!="string"||!s.id||s.id.length>64||t.has(s.id));s.id&&t.add(s.id),(l||s.anchor&&(!s.id||s.partner_of!==void 0||!/^(input_datetime|datetime|sensor)\.[a-z0-9_]+$/.test(s.anchor.entity_id)||!["shortest","direct"].includes(s.anchor.shift_mode??"shortest"))||s.partner_of!==void 0&&!i.has(s.partner_of))&&e.push({code:"invalid_anchor",path:`${n}.${r}`,params:{}})}),e}function Vt(o,n,e,t){let i=[],s=(c,f,m={})=>i.push({code:c,path:f,params:m}),r=o.profiles??{},l=Object.keys(r);l.length===0&&s("no_profiles","profiles"),l.length>te&&s("too_many_profiles","profiles",{max:te});let a=new Set;for(let c of l){let f=r[c],m=`profiles.${c}`;i.push(...Ht(f.points??[],`${m}.points`),...Ht(f.curve??[],`${m}.curve`)),wi.test(c)||s("invalid_profile_id",m);for(let b of["apply_offset","apply_target"])f[b]!==void 0&&typeof f[b]!="boolean"&&s("invalid_format",`${m}.${b}`);let g=typeof f.name=="string"?f.name:"";if(!g.trim())s("empty_name",`${m}.name`);else if(g.length>Z)s("name_too_long",`${m}.name`,{max:Z});else{let b=g.trim().toLowerCase();b==="auto"?s("reserved_name",`${m}.name`,{name:g}):a.has(b)&&s("duplicate_name",`${m}.name`,{name:g}),a.add(b)}if((typeof f.color!="string"||!xi.test(f.color))&&s("invalid_color",`${m}.color`),t&&t.source!=="time_of_day"){let b=f.curve;(!b||b.length<1||b.length>M||b.some((v,_)=>!Number.isFinite(v.x)||!Number.isFinite(v.v)||v.x<t.min||v.x>t.max||t.wrap&&v.x===t.max||_>0&&v.x<=b[_-1].x||v.v<n||v.v>e))&&s("invalid_curve",`${m}.curve`)}else i.push(...ki(f.points??[],`${m}.points`,n,e))}let d=(c,f)=>{(typeof c!="string"||!(c in r))&&s("unknown_profile",f,{profile:String(c)})};if(o.fallback_profile!==void 0&&d(o.fallback_profile,"fallback_profile"),o.profile_order!==void 0&&(o.profile_order.length!==Object.keys(r).length||new Set(o.profile_order).size!==o.profile_order.length||o.profile_order.some(c=>!Object.hasOwn(r,c)))&&s("invalid_format","profile_order"),o.activations)o.activations.length>it&&s("invalid_format","activations"),o.activations.forEach((c,f)=>{d(c.profile,`activations.${f}.profile`),(!Array.isArray(c.conditions)||!c.conditions.length&&!c.migration_review)&&s("invalid_format",`activations.${f}.conditions`)});else{for(let c of zt)d(o.week?.[c],`week.${c}`);d(o.holiday_profile,"holiday_profile")}let u=o.exceptions??[];return u.length>it&&s("too_many_exceptions","exceptions",{max:it}),u.forEach((c,f)=>{let m=`exceptions.${f}`,g=Rt(c.from),b=Rt(c.to);g||s("invalid_date",`${m}.from`),b||s("invalid_date",`${m}.to`),g&&b&&c.to<c.from&&s("date_range_reversed",m),d(c.profile,`${m}.profile`),(c.note??"").length>pe&&s("note_too_long",`${m}.note`,{max:pe})}),i}function Ft(o,n){let e=o.activations?o.activations.flatMap((t,i)=>t.profile===n?[`activations.${i}`]:[]):zt.filter(t=>o.week[t]===n).map(t=>`week.${t}`);return o.fallback_profile===n&&e.push("fallback_profile"),!o.activations&&o.holiday_profile===n&&e.push("holiday_profile"),o.exceptions.forEach((t,i)=>{t.profile===n&&e.push(`exceptions.${i}`)}),e}function Pi(o){let n=o.getFullYear(),e=String(o.getMonth()+1).padStart(2,"0"),t=String(o.getDate()).padStart(2,"0");return`${n}-${e}-${t}`}function Ei(o){let[n,e,t]=o.split("-").map(Number);return new Date(n,e-1,t,12)}function Le(o,n){let e=Ei(o);return e.setDate(e.getDate()+n),Pi(e)}function st(o,n){let e=n.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,30)||"profile",t=e,i=2;for(;t in o.profiles;)t=`${e}_${i++}`;return t}function rt(o){let n=new Set(Object.values(o.profiles).map(e=>e.color.toLowerCase()));return fe.find(e=>!n.has(e))??fe[0]}function ot(o,n){let e=S(n.t),t=o.findIndex(i=>S(i.t)>e);return t<0&&(t=o.length),o.splice(t,0,n),t}function Ut(o){let n=o.map(r=>S(r.t)).sort((r,l)=>r-l);if(n.length===0)return 720;let e,t=0;for(let r=0;r<n.length;r++){let l=n[r],d=(r+1<n.length?n[r+1]:n[0]+1440)-l;d>t&&(t=d,e=l+d/2)}if(e===void 0||t<2*w)return;let i=Math.round(e/15)*15;i>=1440&&(i-=1440);let s=new Set(n);for(let r=0;r<1440;r+=w)for(let l of[1,-1]){let a=((i+l*r)%1440+1440)%1440;if(!s.has(a))return a}}var D=P`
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
  table.points th:last-child,
  table.points td:last-child {
    width: 1%;
  }
  table.points tbody tr {
    cursor: pointer;
  }
  .point-tabs {
    display: flex;
    border-bottom: 1px solid var(--divider-color);
  }
  .point-tabs button {
    border: 0;
    border-radius: 0;
    border-bottom: 2px solid transparent;
    color: var(--secondary-text-color);
    background: transparent;
    font-weight: 500;
  }
  .point-tabs [aria-selected="true"] {
    border-bottom-color: var(--primary-color);
    color: var(--primary-color);
  }
  .anchor-fields {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
    gap: var(--zp-gap);
    padding-block: var(--zp-gap);
    align-items: end;
  }
  .anchor-fields ha-entity-picker {
    display: block;
  }
  .anchor-fields p {
    grid-column: 1 / -1;
    margin: 0;
    font-size: 13px;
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
`;var ne=44,Ai=10,I=14,Si=26,Ti=120,Ci=8,Oe=44,me=class extends x{constructor(){super();this.tapStart=null;this.points=[],this.numericPoints=[],this.axis=null,this.context=null,this.mode="curve",this.min=20,this.max=70,this.step=.5,this.unit=null,this.language="en",this.color="var(--primary-color, #03a9f4)",this.snapMinutes=15,this.xLabelStep=0,this.yLabelStep=0,this.editable=!1,this.nowMinute=null,this.offset=0,this.nowValue=null,this.selected=null,this.height=220,this.showContinuation=!0,this._width=320,this._drag=null}connectedCallback(){super.connectedCallback(),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(e=>{let t=Math.round(e[0]?.contentRect.width??0);t>0&&t!==this._width&&(this._width=t)}),this.resizeObserver.observe(this))}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect()}willUpdate(e){(e.has("points")||e.has("numericPoints")||e.has("axis"))&&this._drag&&!this.editable&&(this._drag=null)}get domainStart(){return this.axis?.min??0}get cycleEnd(){return this.axis?.max??1440}get hasContinuation(){return this.showContinuation&&(!this.axis||this.axis.wrap)}get sourcePoints(){return this.axis?this.numericPoints:this.points}xOf(e){return"x"in e?e.x:S(e.t)}formatX(e){if(this.axis?.source==="day_of_week"){let t=Math.floor(e-1),i=new Intl.DateTimeFormat(this.language,{weekday:"short",timeZone:"UTC"}).format(new Date(Date.UTC(2024,0,1+(t%7+7)%7))),s=Math.round((e-Math.floor(e))*1440);return`${i}${t>=7?" +1":""}${s?` ${R(s)}`:""}`}return this.axis?V(e,this.xLabelStep||this.axis.step,this.language):R(e)}pointAt(e,t){return this.axis?{x:e,v:t}:{t:R(e),v:t}}get domainEnd(){let e=(this.cycleEnd-this.domainStart)*Ti/1440;return this.cycleEnd+(this.hasContinuation?e:0)}get plotWidth(){return Math.max(10,this._width-ne-Ai)}get plotHeight(){return Math.max(10,this.height-I-Si)}xFor(e){return ne+(e-this.domainStart)/(this.domainEnd-this.domainStart)*this.plotWidth}yFor(e){let t=this.max-this.min||1;return I+(1-(e-this.min)/t)*this.plotHeight}minuteAt(e){return this.domainStart+(e-ne)/this.plotWidth*(this.domainEnd-this.domainStart)}valueAt(e){let t=this.max-this.min||1;return this.min+(1-(e-I)/this.plotHeight)*t}get shownPoints(){return this._drag?.points??(this.displayPoints?this.displayPoints.map(([e,t])=>({x:e,v:t})):this.sourcePoints)}timeline(e,t=this.context){if(e.length===0)return null;let i=e.map(l=>[this.xOf(l),l.v]);if(this.axis){if(!this.axis.wrap)return i;let l=this.axis.max-this.axis.min;return[-2,-1,0,1,2].flatMap(a=>i.map(([d,u])=>[d+a*l,u]))}let s=t,r=s?[s[0],s[1],i,s[2],s[3]]:[i,i,i,i,i];return ue(r)}curveValue(e){let t=this.timeline(this.shownPoints);return t?new X(t,this.mode).at(e):null}snapTime(e){if(this.axis)return this.axis.min+H(e-this.axis.min,this.axis.step);let t=Math.max(w,this.snapMinutes||w);return Math.round(e/t)*t}snapValue(e){return $(H($(e,this.min,this.max),this.step),this.min,this.max)}timeLimits(e,t){let i=this.axis?.step??w,s=t>0?this.xOf(e[t-1])+i:this.domainStart,r=t<e.length-1?this.xOf(e[t+1])-i:this.axis?this.axis.max-(this.axis.wrap?i:0):1440-w;return[s,r]}movePoint(e,t,i,s){let[r,l]=this.timeLimits(e,t);if(r>l)return e;let a=$(this.snapTime(i),r,l),d=$(Math.round(a/w)*w,r,l),u=e.map(c=>({...c}));return u[t]={...u[t],...this.pointAt(this.axis?a:d,this.snapValue(s))},u}emitChange(e,t){this.dispatchEvent(new CustomEvent(this.axis?"numeric-points-changed":"points-changed",{detail:{points:e,selected:t},bubbles:!0,composed:!0}))}emitSelect(e){this.dispatchEvent(new CustomEvent("point-selected",{detail:{index:e},bubbles:!0,composed:!0}))}emitNotice(e){this.dispatchEvent(new CustomEvent("curve-notice",{detail:e,bubbles:!0,composed:!0}))}localPosition(e){let t=this.renderRoot.querySelector(".chart")?.getBoundingClientRect();return{x:e.clientX-(t?.left??0),y:e.clientY-(t?.top??0)}}addPointAt(e){if(!this.editable)return;let t=this.snapTime(this.minuteAt(e));if(t<this.domainStart||(this.axis&&!this.axis.wrap?t>this.domainEnd:t>=(this.axis?.max??1440)))return;let i=this.sourcePoints.findIndex(d=>this.xOf(d)===t);if(i>=0){this.emitSelect(i),this.emitNotice({key:"point.taken",params:{time:this.formatX(t)}});return}if(this.sourcePoints.length>=M){this.emitNotice({key:"point.full",params:{max:M}});return}let s=this.curveValue(t),r=this.snapValue(s??(this.min+this.max)/2),l=this.sourcePoints.map(d=>({...d})),a=l.findIndex(d=>this.xOf(d)>t);a<0&&(a=l.length),l.splice(a,0,this.pointAt(t,r)),this.emitChange(l,a)}onChartPointerDown(e){if(!this.editable||e.button>0)return;let{x:t,y:i}=this.localPosition(e);this.tapStart={x:t,y:i,pointerId:e.pointerId}}onChartPointerUp(e){let t=this.tapStart;if(this.tapStart=null,!t||t.pointerId!==e.pointerId||this._drag)return;let{x:i,y:s}=this.localPosition(e);Math.hypot(i-t.x,s-t.y)>Ci||this.addPointAt(i)}onChartPointerCancel(){this.tapStart=null}onHandlePointerDown(e,t){if(!this.editable)return;e.stopPropagation(),e.preventDefault();let i=e.currentTarget;i.setPointerCapture?.(e.pointerId),i.focus?.({preventScroll:!0});let{x:s,y:r}=this.localPosition(e);this._drag={index:t,pointerId:e.pointerId,startX:s,startY:r,moved:!1,points:this.sourcePoints.map(l=>({...l}))},this.emitSelect(t)}onHandlePointerMove(e){let t=this._drag;if(!t||t.pointerId!==e.pointerId)return;e.preventDefault();let{x:i,y:s}=this.localPosition(e);if(!t.moved&&Math.hypot(i-t.startX,s-t.startY)<3)return;let r=this.movePoint(this.sourcePoints,t.index,this.minuteAt(i),this.valueAt(s));this._drag={...t,moved:!0,points:r}}onHandlePointerUp(e){let t=this._drag;if(!t||t.pointerId!==e.pointerId)return;this._drag=null;let i=t.points.some((s,r)=>this.xOf(s)!==this.xOf(this.sourcePoints[r])||s.v!==this.sourcePoints[r].v);t.moved&&i&&this.emitChange(t.points,t.index)}onHandlePointerCancel(){this._drag=null}onHandleKeyDown(e,t){if(!this.editable)return;let i=this.sourcePoints[t],s=this.xOf(i),r=i.v,l=this.axis?.step??Math.max(w,this.snapMinutes);switch(e.key){case"ArrowLeft":s-=l;break;case"ArrowRight":s+=l;break;case"ArrowUp":r+=this.step;break;case"ArrowDown":r-=this.step;break;default:return}e.preventDefault(),this.emitChange(this.movePoint(this.sourcePoints,t,s,r),t)}curvePath(e,t,i,s=!1,r=this.context){let l=this.timeline(e,r);if(!l)return"";let a=new X(l,this.mode),d=Math.max(24,Math.round(this.plotWidth/2)),u=(i-t)/d,c=[],f=null,m=Array.from({length:d+1},(g,b)=>t+b*u);this.axis&&m.push(...l.flatMap(([g])=>[g-(i-t)*1e-9,g]).filter(g=>g>=t&&g<=i));for(let[g,b]of[...new Set(m)].sort((v,_)=>v-_).entries()){let v=$(a.at(b),this.min,this.max),_=s?$(v+this.offset,this.min,this.max):v,T=this.xFor(b).toFixed(1),C=this.yFor(_).toFixed(1);this.mode==="step"&&f!==null&&_!==f&&c.push(`L${T},${this.yFor(f).toFixed(1)}`),c.push(`${g===0?"M":"L"}${T},${C}`),f=_}return c.join("")}renderGrid(){let e=this.yLabelStep>0?Ie(this.min,this.max,this.yLabelStep):tt(this.min,this.max,this.height<180?3:5),t=this._width<420,i=this.axis?.source==="day_of_week"&&!this.xLabelStep&&this.axis.max-this.axis.min<=8?Array.from({length:Math.floor(this.axis.max)-Math.ceil(this.axis.min)+1},(r,l)=>Math.ceil(this.axis.min)+l):this.axis?Ie(this.axis.min,this.axis.max,this.xLabelStep):this.xLabelStep>0?Ie(0,1440,this.xLabelStep):(t?[0,6,12,18,24]:[0,3,6,9,12,15,18,21,24]).map(r=>r*60),s=I+this.plotHeight;return E`
      ${e.map(r=>E`
          <line class="grid" x1=${ne} x2=${this.xFor(this.domainEnd)}
            y1=${this.yFor(r)} y2=${this.yFor(r)}></line>
          <text class="label y" x=${ne-6} y=${this.yFor(r)+4}>${F(r,this.yLabelStep||.1,null,this.language)}</text>`)}
      ${i.map(r=>E`
          <line class="grid" x1=${this.xFor(r)} x2=${this.xFor(r)}
            y1=${I} y2=${s}></line>
          <text class="label x" style=${r===this.domainStart?"text-anchor:start":r===this.cycleEnd?"text-anchor:end":""} x=${this.xFor(r)} y=${s+17}>${this.axis?this.formatX(r):this.xLabelStep>0?R(r):r/60}</text>`)}
      ${this.hasContinuation?E`<rect class="next-day" x=${this.xFor(this.cycleEnd)} y=${I}
              width=${this.xFor(this.domainEnd)-this.xFor(this.cycleEnd)}
              height=${this.plotHeight}></rect>
              <text class="label" x=${this.xFor((this.cycleEnd+this.domainEnd)/2)}
                y=${I+12}>+1</text>`:p}
    `}renderNow(){if(this.nowMinute===null)return p;let e=this.xFor(this.nowMinute);return E`
      <line class="now" x1=${e} x2=${e} y1=${I} y2=${I+this.plotHeight}></line>
      ${this.nowValue!==null?E`<circle class="now-dot" cx=${e} cy=${this.yFor(this.offset!==0?$(H($(H($(this.nowValue,this.min,this.max),this.step)+this.offset,this.min,this.max),this.step),this.min,this.max):$(this.nowValue,this.min,this.max))} r="6"></circle>`:p}
    `}renderHandles(e){let t=this._drag;return e.map((i,s)=>{let r=this.xOf(i),l=this.xFor(r),a=this.yFor($(i.v,this.min,this.max)),d=s===this.selected,u=`${this.formatX(this.xOf(i))} \xB7 ${F(i.v,this.step,this.unit,this.language)}`;return h`
        <div
          class="handle ${d?"selected":""} ${t?.index===s?"dragging":""}"
          style="transform: translate(${l-Oe/2}px, ${a-Oe/2}px)"
          role="slider"
          tabindex=${this.editable?0:-1}
          aria-label=${u}
          aria-valuemin=${this.min}
          aria-valuemax=${this.max}
          aria-valuenow=${i.v}
          aria-valuetext=${u}
          data-index=${s}
          @pointerdown=${c=>this.onHandlePointerDown(c,s)}
          @pointermove=${c=>this.onHandlePointerMove(c)}
          @pointerup=${c=>this.onHandlePointerUp(c)}
          @pointercancel=${()=>this.onHandlePointerCancel()}
          @lostpointercapture=${c=>this.onHandlePointerUp(c)}
          @keydown=${c=>this.onHandleKeyDown(c,s)}
          @click=${c=>{c.stopPropagation(),this.emitSelect(s)}}
        >
          <span class="dot" style="border-color: ${this.color}"></span>
        </div>
      `})}renderTooltip(){let e=this._drag;if(!e?.moved)return p;let t=e.points[e.index],i=$(this.xFor(this.xOf(t)),50,this._width-50),s=this.yFor(t.v),r=s>48;return h`<div
      class="tooltip"
      style="left: ${i}px; top: ${r?s-40:s+26}px"
      role="status"
    >
      ${this.formatX(this.xOf(t))} · ${F(t.v,this.step,this.unit,this.language)}
    </div>`}renderOriginalPoints(){if(!this.referencePoints||this.editable)return p;let e=this.referencePoints,t=this.cycleEnd-this.domainStart;return E`
      ${e.map(([i,s],r)=>{let l=this.pointPositions?.[r];if(!l||!this.displayPoints?.length||Math.abs(l[0]-i)<1e-9)return p;let a=this.sourcePoints[r],d=a?.anchor??this.sourcePoints.find(g=>g.id===a?.partner_of)?.anchor,u=l[0],f=d?.shift_mode!=="direct"&&Math.abs(u-i)>t/2?u>i?[[i,this.domainStart],[this.cycleEnd,u]]:[[i,this.cycleEnd],[this.domainStart,u]]:[[i,u]],m=this.yFor($(s,this.min,this.max));return f.filter(([g,b])=>g!==b).map(([g,b])=>{let v=this.xFor(b),_=v-Math.sign(b-g)*4;return E`<line class="shift-connector" x1=${this.xFor(g)} x2=${v} y1=${m} y2=${m}></line>
            <path class="shift-arrow" d=${`M${_},${m-2.5} L${v},${m} L${_},${m+2.5}`}></path>`})})}
      ${e.map(([i,s])=>E`<circle class="original-marker" cx=${this.xFor(i)} cy=${this.yFor($(s,this.min,this.max))} r="3"></circle>`)}
    `}render(){let e=this.shownPoints,t=this.curvePath(e,this.domainStart,this.cycleEnd),i=this.hasContinuation?this.curvePath(e,this.cycleEnd,this.domainEnd):"";return h`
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
          ${this.referencePoints?E`<path class="curve original-curve" d=${this.curvePath(this.referencePoints.map(([s,r])=>({x:s,v:r})),this.domainStart,this.domainEnd,!1,this.referenceContext??null)} style="stroke: var(--secondary-text-color, #888); opacity: .65"><title>${this.language.startsWith("de")?"Gespeicherte Originalkurve":"Saved original curve"}</title></path>`:p}
          ${this.renderOriginalPoints()}
          <path class="curve" d=${t} style="stroke: ${this.color}"></path>
          ${i?E`<path class="curve continuation" d=${i} style="stroke: ${this.color}"></path>`:p}
          ${this.offset!==0?E`<path class="curve offset-curve" d=${this.curvePath(e,this.domainStart,this.axis?.max??1440,!0)} style=${`stroke: ${this.referencePoints?this.color:"var(--secondary-text-color, #888)"}; stroke-dasharray: 7 4`}><title>${this.language.startsWith("de")?"Kurvenwert mit Versatz":"Curve value with offset"}</title></path>`:p}
          ${this.renderNow()}
          ${this._drag?E`
            <line class="guide" x1=${ne} x2=${this.xFor(this.xOf(e[this._drag.index]))} y1=${this.yFor(e[this._drag.index].v)} y2=${this.yFor(e[this._drag.index].v)}></line>
            <line class="guide" x1=${this.xFor(this.xOf(e[this._drag.index]))} x2=${this.xFor(this.xOf(e[this._drag.index]))} y1=${this.yFor(e[this._drag.index].v)} y2=${I+this.plotHeight}></line>
          `:p}
          ${this.editable?p:e.map(s=>E`<circle class="marker" cx=${this.xFor(this.xOf(s))}
                    cy=${this.yFor($(s.v,this.min,this.max))} r="3"
                    style="fill: ${this.color}"></circle>`)}
        </svg>
        ${this.editable?this.renderHandles(e):p} ${this.renderTooltip()}
      </div>
      ${this.showLegend?h`<div class="legend" role="list" aria-label=${this.language.startsWith("de")?"Kurvenlegende":"Curve legend"}>
        ${this.referencePoints?.length?h`<span role="listitem"><i style="border-color:var(--secondary-text-color, #888);opacity:.65"></i>${this.language.startsWith("de")?"Original":"Raw"}</span>`:p}
        ${e.length?h`<span role="listitem"><i style=${`border-color:${this.color}`}></i>${this.referencePoints?this.language.startsWith("de")?"Verschoben":"Shifted":this.language.startsWith("de")?"Original":"Raw"}</span>`:p}
        ${e.length&&this.offset!==0?h`<span role="listitem"><i style=${`border-color:${this.referencePoints?this.color:"var(--secondary-text-color, #888)"};border-top-style:dashed`}></i>${this.referencePoints?this.language.startsWith("de")?"Verschoben + Versatz":"Shifted + offset":this.language.startsWith("de")?"Original + Versatz":"Raw + offset"}</span>`:p}
      </div>`:p}
    `}};me.properties={offset:{attribute:!1},showLegend:{type:Boolean},points:{attribute:!1},numericPoints:{attribute:!1},displayPoints:{attribute:!1},referencePoints:{attribute:!1},pointPositions:{attribute:!1},referenceContext:{attribute:!1},axis:{attribute:!1},context:{attribute:!1},mode:{},min:{type:Number},max:{type:Number},step:{type:Number},unit:{},language:{},color:{},snapMinutes:{type:Number,attribute:"snap-minutes"},xLabelStep:{type:Number},yLabelStep:{type:Number},editable:{type:Boolean,reflect:!0},nowMinute:{attribute:!1},nowValue:{attribute:!1},selected:{attribute:!1},height:{type:Number},showContinuation:{type:Boolean,attribute:"show-continuation"},_width:{state:!0},_drag:{state:!0}},me.styles=P`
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
      width: ${Oe}px;
      height: ${Oe}px;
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
  `;customElements.get("curve-scheduler-curve")||customElements.define("curve-scheduler-curve",me);function Re(o,n,e,t,i,s,r,l=!0){if(n===null||!o[n])return p;let a=t.startsWith("de"),d=(v,_)=>a?_:v,u=o[n],c=o.flatMap((v,_)=>v.anchor&&v.id&&_!==n?[{id:v.id,index:_}]:[]),f=v=>{let _=o.map(T=>({...T,...T.anchor?{anchor:{...T.anchor}}:{}}));v(_[n],_),i(_)},m=u.anchor?"anchor":u.partner_of?"partner":"fixed",g=l?s:"offset",b=l?["anchoring","offset"]:["offset"];return h`<section class="anchor-controls">
    <div class="point-tabs" role="tablist" aria-label=${d("Point settings","Punkteinstellungen")}>
      ${b.map(v=>h`<button type="button" role="tab" id="${v}-tab"
        aria-selected=${g===v} aria-controls="${v}-panel" @click=${()=>r(v)}>
        ${v==="anchoring"?d("Anchoring","Verankerung"):d("Offset","Versatz")}
      </button>`)}
    </div>
    ${g==="offset"?h`<div class="anchor-fields" id="offset-panel" role="tabpanel" aria-labelledby="offset-tab">
      <label class="check"><input type="checkbox" .checked=${u.reset_offset===!0}
        @change=${v=>f(_=>{_.reset_offset=v.target.checked})}>
        ${d("Reset offset when reaching this point","Versatz beim Erreichen dieses Punkts zur\xFCcksetzen")}
      </label>
    </div>`:h`<div class="anchor-fields" id="anchoring-panel" role="tabpanel" aria-labelledby="anchoring-tab">
    <label class="field">${d("Role","Rolle")} <select aria-label=${d("Point role","Punktrolle")} .value=${m}
      @change=${v=>f((_,T)=>{let C=v.target.value;_.anchor&&T.forEach(re=>{re.partner_of===_.id&&delete re.partner_of}),delete _.anchor,delete _.partner_of,C==="anchor"&&(_.id??=crypto.randomUUID?.()??`point_${Date.now()}_${Math.random().toString(36).slice(2)}`,_.anchor={entity_id:"",shift_mode:"shortest"}),C==="partner"&&c[0]&&(_.partner_of=c[0].id)})}>
      <option value="fixed">${d("Fixed","Fest")}</option><option value="anchor">${d("Anchor","Anker")}</option>
      <option value="partner" ?disabled=${!c.length}>${d("Partner","Partner")}</option>
    </select></label>
    ${u.anchor?h`<label class="field">${d("Datetime source","Datum-/Zeitquelle")}
      <ha-entity-picker .hass=${e} .includeDomains=${["input_datetime","datetime","sensor"]} .value=${u.anchor.entity_id}
        allow-custom-entity @value-changed=${v=>f(_=>{_.anchor.entity_id=v.detail.value??""})}></ha-entity-picker></label>
      <label class="field">${d("Movement","Verschiebung")} <select aria-label=${d("Anchor movement","Ankerverschiebung")} .value=${u.anchor.shift_mode??"shortest"}
        @change=${v=>f(_=>{_.anchor.shift_mode=v.target.value})}>
        <option value="shortest">${d("Shortest around cycle","K\xFCrzester Weg im Zyklus")}</option>
        <option value="direct">${d("Direct difference","Direkte Differenz")}</option></select></label>`:p}
    ${u.partner_of?h`<label class="field">${d("Follow anchor","Anker folgen")} <select aria-label=${d("Partner anchor","Partneranker")} .value=${u.partner_of}
      @change=${v=>f(_=>{_.partner_of=v.target.value})}>
      ${c.map(v=>h`<option value=${v.id}>${d("Point","Punkt")} ${v.index+1}</option>`)}</select></label>`:p}
      ${u.anchor?h`<p class="muted">${d("Partners move with this anchor and become fixed if you remove it.","Partner bewegen sich mit diesem Anker und werden beim Entfernen des Ankers zu festen Punkten.")}</p>`:p}
    </div>`}
  </section>`}function He(o){let n=new Set(o.filter(e=>e.anchor).map(e=>e.id));return o.map(e=>{if(!e.partner_of||n.has(e.partner_of))return e;let t={...e};return delete t.partner_of,t})}var ze={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Y=o=>(...n)=>({_$litDirective$:o,values:n}),U=class{constructor(n){}get _$AU(){return this._$AM._$AU}_$AT(n,e,t){this._$Ct=n,this._$AM=e,this._$Ci=t}_$AS(n,e){return this.update(n,e)}update(n,e){return this.render(...e)}};var{I:Mi}=Tt,Kt=o=>o;var Wt=o=>o.strings===void 0,Bt=()=>document.createComment(""),se=(o,n,e)=>{let t=o._$AA.parentNode,i=n===void 0?o._$AB:n._$AA;if(e===void 0){let s=t.insertBefore(Bt(),i),r=t.insertBefore(Bt(),i);e=new Mi(s,r,o,o.options)}else{let s=e._$AB.nextSibling,r=e._$AM,l=r!==o;if(l){let a;e._$AQ?.(o),e._$AM=o,e._$AP!==void 0&&(a=o._$AU)!==r._$AU&&e._$AP(a)}if(s!==i||l){let a=e._$AA;for(;a!==s;){let d=Kt(a).nextSibling;Kt(t).insertBefore(a,i),a=d}}}return e},K=(o,n,e=o)=>(o._$AI(n,e),o),Di={},Ve=(o,n=Di)=>o._$AH=n,jt=o=>o._$AH,Fe=o=>{o._$AR(),o._$AA.remove()};var Gt=(o,n,e)=>{let t=new Map;for(let i=n;i<=e;i++)t.set(o[i],i);return t},at=Y(class extends U{constructor(o){if(super(o),o.type!==ze.CHILD)throw Error("repeat() can only be used in text expressions")}dt(o,n,e){let t;e===void 0?e=n:n!==void 0&&(t=n);let i=[],s=[],r=0;for(let l of o)i[r]=t?t(l,r):r,s[r]=e(l,r),r++;return{values:s,keys:i}}render(o,n,e){return this.dt(o,n,e).values}update(o,[n,e,t]){let i=jt(o),{values:s,keys:r}=this.dt(n,e,t);if(!Array.isArray(i))return this.ut=r,s;let l=this.ut??=[],a=[],d,u,c=0,f=i.length-1,m=0,g=s.length-1;for(;c<=f&&m<=g;)if(i[c]===null)c++;else if(i[f]===null)f--;else if(l[c]===r[m])a[m]=K(i[c],s[m]),c++,m++;else if(l[f]===r[g])a[g]=K(i[f],s[g]),f--,g--;else if(l[c]===r[g])a[g]=K(i[c],s[g]),se(o,a[g+1],i[c]),c++,g--;else if(l[f]===r[m])a[m]=K(i[f],s[m]),se(o,i[c],i[f]),f--,m++;else if(d===void 0&&(d=Gt(r,m,g),u=Gt(l,c,f)),d.has(l[c]))if(d.has(l[f])){let b=u.get(r[m]),v=b!==void 0?i[b]:null;if(v===null){let _=se(o,i[c]);K(_,s[m]),a[m]=_}else a[m]=K(v,s[m]),se(o,i[c],v),i[b]=null;m++}else Fe(i[f]),f--;else Fe(i[c]),c++;for(;m<=g;){let b=se(o,a[g+1]);K(b,s[m]),a[m++]=b}for(;c<=f;){let b=i[c++];b!==null&&Fe(b)}return this.ut=r,Ve(o,a),O}});var Ii=["ha-selector","ha-selector-condition","ha-automation-condition","ha-automation-condition-row","ha-automation-condition-editor","ha-automation-condition-platform","ha-automation-condition-summary","ha-automation-condition-and","ha-automation-condition-or","ha-automation-condition-not","ha-selector-select"].join(",");function qt(o,n){if(o.querySelector("style[data-curve-scheduler]"))return;let e=document.createElement("style");e.dataset.curveScheduler="",e.textContent=n,o.append(e)}var lt=["mon","tue","wed","thu","fri","sat","sun"],Ni=Array.from({length:12},(o,n)=>String(n+1));function Xt(o,n,e,t){let i=e?lt.indexOf(o):Number(o)-1;if(!Number.isInteger(i)||i<0||i>=(e?7:12))return"";let s=new Intl.DateTimeFormat(n,{...e?{weekday:t}:{month:t},timeZone:"UTC"}).format(e?new Date(Date.UTC(2024,0,i+1)):new Date(Date.UTC(2024,i,1)));return s.charAt(0).toLocaleUpperCase(n)+s.slice(1)}function Li(o,n){let e=o.condition==="curve_scheduler.weekday",t=o.options?.[e?"days":"months"];return Array.isArray(t)?(e?lt:Ni).filter(i=>t.includes(i)).map(i=>Xt(i,n,e,"short")).join(", "):""}function Zt(o,n){let e=0,t=!1,i=new Set,s=new MutationObserver(l);function r(a,d=!1){s.observe(a,{childList:!0,subtree:!0});for(let u of a.querySelectorAll(Ii)){let c=u.shadowRoot;if(!c){let g=u.localName;!customElements.get(g)&&!i.has(g)&&(i.add(g),customElements.whenDefined(g).then(l));continue}let f=u.condition,m=f?f.condition==="curve_scheduler.weekday"||f.condition==="curve_scheduler.month":d;if(m&&u.localName==="ha-automation-condition-platform"&&qt(c,":host .description { display: none; }"),m&&u.localName==="ha-selector-select"){qt(c,`
          .checkbox-list { display: flex; flex-wrap: wrap; column-gap: var(--ha-space-4, 16px); }
          .checkbox-list ha-checkbox { flex: 0 0 auto; white-space: nowrap; }
        `);for(let g of c.querySelectorAll(".checkbox-list ha-checkbox")){let b=g.value;if(b)for(let v of g.childNodes)v.nodeType===Node.TEXT_NODE&&v.textContent?.trim()===b&&(v.textContent=Xt(b,n(),lt.includes(b),"long")||b)}}if(u.localName==="ha-automation-condition-summary"&&f){let g=c.querySelector("h3"),b=g?.querySelector("small[data-curve-scheduler]"),v=m?Li(f,n()):"";if(!v)b?.remove();else if(g){let _=b??document.createElement("small");_.textContent!==v&&(_.textContent=v),b||(_.dataset.curveScheduler="",_.style.color="var(--secondary-text-color)",_.style.fontWeight="normal",g.append(_))}}r(c,m)}}function l(){t||e||(e=requestAnimationFrame(()=>{e=0,s.disconnect(),r(o)}))}return l(),{refresh:l,stop(){t=!0,cancelAnimationFrame(e),s.disconnect()}}}var Oi={en:{x:"Input",y:"Output",add:"Add point",remove:"Delete",save:"Save",discard:"Discard",edit:"Edit curve",conflict:"Changed elsewhere. Discard to reload before saving.",invalid:"Check points: finite numbers, ascending unique inputs within axis limits and outputs within limits.",failed:"Could not save",unavailable:"Input unavailable",wrap:"Wrapping",clamp:"Clamped",dirty:"Unsaved changes",saved:"Saved"},de:{x:"Eingang",y:"Ausgang",add:"Punkt hinzuf\xFCgen",remove:"L\xF6schen",save:"Speichern",discard:"Verwerfen",edit:"Kurve bearbeiten",conflict:"Andernorts ge\xE4ndert. Vor dem Speichern verwerfen und neu laden.",invalid:"Punkte pr\xFCfen: endliche Zahlen, aufsteigende eindeutige Eing\xE4nge und Ausg\xE4nge innerhalb der Grenzen.",failed:"Speichern fehlgeschlagen",unavailable:"Eingang nicht verf\xFCgbar",wrap:"Umlaufend",clamp:"Begrenzt",dirty:"Ungespeicherte \xC4nderungen",saved:"Gespeichert"}},ge=class extends x{constructor(){super();this.selected=null;this.revision=0;this.base="";this.beforeUnload=e=>{this.dirty&&(e.preventDefault(),e.returnValue="")};this.onPointKeyDown=e=>{if(!this.editable||!this.editing||this.saving||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey)return;let t=e.composedPath(),i=t.some(s=>s instanceof HTMLElement&&(s.matches("input, textarea, select")||s.isContentEditable));if(e.key==="Escape")this.selected=null;else if(!i&&(e.key==="Delete"||e.key==="Backspace")&&this.selected!==null)this.deletePoint(this.selected),this.focus();else if(!i&&e.code==="Space"&&!e.repeat&&!t.some(s=>s instanceof Element&&s.matches("button, a")))this.points.length<48&&this.add();else return;e.preventDefault(),e.stopPropagation()};this.pointTab="anchoring",this.graphOnly=!1,this.offset=0,this.embedded=!1,this.editable=!1,this.language="en",this.points=[],this.editing=!1,this.message="",this.saving=!1}connectedCallback(){super.connectedCallback(),this.tabIndex=0,this.addEventListener("keydown",this.onPointKeyDown),window.addEventListener("beforeunload",this.beforeUnload)}disconnectedCallback(){this.removeEventListener("keydown",this.onPointKeyDown),window.removeEventListener("beforeunload",this.beforeUnload),super.disconnectedCallback()}get text(){return Oi[this.language.startsWith("de")?"de":"en"]}get dirty(){return!this.embedded&&JSON.stringify(this.points)!==this.base}willUpdate(e){this.embedded&&e.has("points")&&this.dispatchEvent(new CustomEvent("numeric-points-changed",{detail:k(this.points)})),!this.embedded&&e.has("data")&&this.data&&(!this.base||!this.dirty)&&!this.saving&&this.reset()}reset(){this.selected=null,this.points=k(this.data.schedule.curve??[]),this.revision=this.data.revision,this.base=JSON.stringify(this.points),this.message=""}confirmLeave(e){return this.dirty?window.confirm(e)?(this.reset(),!0):!1:!0}changed(e,t,i){this.points=this.points.map((s,r)=>r===e?{...s,[t]:i}:s)}deletePoint(e){this.points.length<=1||(this.points=He(this.points.filter((t,i)=>i!==e)),this.selected===e?this.selected=null:this.selected!==null&&this.selected>e&&this.selected--)}get valid(){let e=this.data.config.axis;return this.points.length>=1&&this.points.length<=48&&this.points.every((t,i)=>Number.isFinite(t.x)&&Number.isFinite(t.v)&&t.x>=e.min&&t.x<=e.max&&(!e.wrap||t.x<e.max)&&(i===0||t.x>this.points[i-1].x)&&t.v>=this.data.config.min&&t.v<=this.data.config.max)}async save(){if(!this.valid){this.message=this.text.invalid;return}this.saving=!0;try{let e=await De(this.hass,this.data.entry_id,this.revision,{...this.data.schedule,curve:this.points});e.ok?(this.revision=e.revision,this.base=JSON.stringify(this.points),this.message=this.text.saved):this.message=e.conflict?this.text.conflict:this.text.invalid}catch{this.message=this.text.failed}finally{this.saving=!1}}add(){let e=this.data.config.axis,t=[e.min-e.step,...this.points.map(r=>r.x),e.max],i,s=0;for(let r=1;r<t.length;r++){let l=e.min+H((t[r-1]+t[r])/2-e.min,e.step);t[r]-t[r-1]>s&&l>=e.min&&l<=e.max&&(!e.wrap||l<e.max)&&!this.points.some(a=>a.x===l)&&(i=l,s=t[r]-t[r-1])}i!==void 0&&(this.points=[...this.points,{x:i,v:this.data.config.min}].sort((r,l)=>r.x-l.x),this.selected=this.points.findIndex(r=>r.x===i))}render(){if(!this.data?.config.axis)return p;let{config:e,state:t}=this.data,i=e.axis,s=A(this.language),r=!this.editable&&!this.embedded?t.resolved_profiles?.[t.profile_id]:void 0,l=this.points.some(a=>a.anchor||a.partner_of);return h`
      ${this.graphOnly?p:h`<p>${this.text.x}: ${t.input_value==null?"\u2014":V(t.input_value,10**-(e.input_decimals??2),this.language)} → ${this.text.y}: ${t.value??"\u2014"} ${e.unit??""}</p>
      <p class="muted">${i.source==="sensor"?i.input_entity:i.source==="day_of_week"?this.language.startsWith("de")?"Wochentag (1 = Mo, 7 = So; Bruchteile = Tageszeit)":"Day of week (1 = Mon, 7 = Sun; fractions = time of day)":i.source} · ${i.min}…${i.max} · ${i.wrap?this.text.wrap:this.text.clamp}</p>`}
      ${t.input_available===!1?h`<p role="status">${this.text.unavailable}</p>`:p}
      <curve-scheduler-curve
        .showLegend=${this.showLegend&&!this.editable&&!this.embedded}
        .offset=${this.offset}
        .axis=${i} .numericPoints=${this.valid?this.points:[]}
        .displayPoints=${r?r.points??[]:void 0}
        .pointPositions=${r?.point_positions}
        .referencePoints=${r&&(l||r.errors.length)?this.points.map(a=>[a.x,a.v]):void 0}
        .mode=${e.interpolation} .min=${e.min} .max=${e.max} .step=${e.step}
        .xLabelStep=${e.x_label_step??0} .yLabelStep=${e.y_label_step??0}
        .unit=${e.unit} .language=${this.language}
        .color=${"var(--plan-color, var(--primary-color))"}
        .editable=${this.editable&&this.editing&&!this.saving} .selected=${this.selected}
        .nowMinute=${t.input_value??null} .nowValue=${t.value}
        .showContinuation=${i.wrap}
        @point-selected=${a=>{this.selected=a.detail.index}}
        @numeric-points-changed=${a=>{a.stopPropagation(),this.points=a.detail.points,this.selected=a.detail.selected}}
      ></curve-scheduler-curve>
      ${this.editable&&!this.embedded?h`<button @click=${()=>{(!this.editing||!this.dirty||window.confirm(this.text.discard))&&(this.editing&&this.reset(),this.editing=!this.editing)}}>${this.text.edit}</button>`:p}
      ${this.editable&&this.editing?h`
        ${Re(this.points,this.selected,this.hass,this.language,a=>{this.points=a},this.pointTab,a=>{this.pointTab=a},i.source==="day_of_week")}
        <table class="points">
          <caption class="muted">${s("point.table")}</caption>
          <thead><tr>
            <th scope="col">${this.text.x}</th>
            <th scope="col">${this.text.y}${e.unit?` (${e.unit})`:""}</th>
            <th scope="col">${s("point.actions")}</th>
          </tr></thead>
          <tbody>
            ${this.points.map((a,d)=>h`<tr class=${d===this.selected?"selected":""} tabindex="0"
              @click=${u=>{u.target instanceof Element&&u.target.closest("input, button")||(this.selected=this.selected===d?null:d)}}
              @keydown=${u=>{u.target!==u.currentTarget||!["Enter"," "].includes(u.key)||(u.preventDefault(),this.selected=this.selected===d?null:d)}}>
              <td><input aria-label=${this.text.x} type="number" step=${i.step} min=${i.min} max=${i.max} .value=${String(a.x)} ?disabled=${this.saving}
                @focus=${()=>{this.selected=d}} @change=${u=>this.changed(d,"x",Number(u.target.value))}></td>
              <td><input aria-label=${this.text.y} type="number" step=${e.step} min=${e.min} max=${e.max} .value=${String(a.v)} ?disabled=${this.saving}
                @focus=${()=>{this.selected=d}} @change=${u=>this.changed(d,"v",Number(u.target.value))}></td>
              <td>
                <button type="button" class="icon flat delete" aria-label=${`${this.text.remove} ${d+1}`} title=${s("point.delete")}
                  ?disabled=${this.saving||this.points.length<=1} @click=${()=>this.deletePoint(d)}>🗑</button>
              </td>
            </tr>`)}
          </tbody>
        </table>
        <button ?disabled=${this.saving||this.points.length>=48} @click=${this.add}>${this.text.add}</button>
        ${this.embedded?p:h`<button ?disabled=${this.saving} @click=${this.reset}>${this.text.discard}</button>
        <button ?disabled=${this.saving||!this.dirty||!this.valid} @click=${this.save}>${this.text.save}</button>`}
        ${this.dirty?h`<p>${this.text.dirty}</p>`:p}
      `:p}
      <p role="status">${this.message}</p>`}};ge.properties={showLegend:{type:Boolean},graphOnly:{attribute:!1},offset:{attribute:!1},embedded:{type:Boolean},selected:{state:!0},pointTab:{state:!0},hass:{attribute:!1},data:{attribute:!1},editable:{type:Boolean},language:{},points:{state:!0},editing:{state:!0},message:{state:!0},saving:{state:!0}},ge.styles=[D,P` p { margin: 2px 0; }
    :host { display:block; }
    input { width:100%; box-sizing:border-box; }

  `];customElements.define("curve-scheduler-numeric-editor",ge);function ve(o,n,e){o.splice(e,0,o.splice(n,1)[0])}var Ri={condition:{}},Hi=["\xB0C","\xB0F","K","C","F"],zi=[5,15,30,60],Vi=100,be=class extends x{constructor(){super();this.dragPlan=null;this.planDrop=0;this.t=A("en");this.onBeforeUnload=e=>{this.dirty&&(e.preventDefault(),e.returnValue="")};this.onPointKeyDown=e=>{if(this.config.axis&&this.config.axis.source!=="time_of_day"||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||this._saving||this._tab!=="profiles")return;let t=e.composedPath(),i=t.some(s=>s instanceof HTMLElement&&(s.matches("input, textarea, select")||s.isContentEditable));if(e.key==="Escape")this._selected=null;else if(!i&&(e.key==="Delete"||e.key==="Backspace")&&this._selected!==null)this.deletePoint(this._selected),this.focus();else if(!i&&e.code==="Space"&&!e.repeat&&!t.some(s=>s instanceof HTMLElement&&s.matches("button, a")))this.addPoint();else return;e.preventDefault(),e.stopPropagation()};this.dragActivation=null;this.dragTarget=null;this.reorderAnimation=0;this.language="en",this._undo=[],this._redo=[],this._tab="profiles",this._pointTab="anchoring",this._profileId="",this._selected=null,this._snap=15,this._issues=[],this._message=null,this._saving=!1,this._conflict=!1}connectedCallback(){super.connectedCallback(),window.addEventListener("beforeunload",this.onBeforeUnload),this.tabIndex=0,this.addEventListener("keydown",this.onPointKeyDown),this._tab==="week"&&this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("beforeunload",this.onBeforeUnload),this.removeEventListener("keydown",this.onPointKeyDown),clearTimeout(this.messageTimer),clearTimeout(this.dragStartTimer),this.dateConditionLayout?.stop(),this.dateConditionLayout=void 0}willUpdate(e){e.has("language")&&(this.t=A(this.language)),e.has("data")&&this.data&&!this._saving&&(this._draft?(this.data.revision!==this._baseRevision||JSON.stringify(e.get("data")?.config)!==JSON.stringify(this.data.config))&&(this.dirty?this._conflict=!0:this.resetTo(this.data)):this.resetTo(this.data))}updated(e){this._tab==="week"?(this.dateConditionLayout??=Zt(this.shadowRoot,()=>this.language),this.dateConditionLayout.refresh()):this.dateConditionLayout&&(this.dateConditionLayout.stop(),this.dateConditionLayout=void 0),this._tab==="week"&&this.hass&&this.conditionEditorLanguage!==this.language&&(this.conditionEditorLanguage=this.language,this.hass.loadFragmentTranslation?.("config").catch(()=>{this.conditionEditorLanguage=void 0})),(e.has("_draft")||e.has("_base"))&&this.dispatchEvent(new CustomEvent("dirty-changed",{detail:{dirty:this.dirty},bubbles:!0,composed:!0}))}resetTo(e){this._base=k(e.schedule),this._draft=k(this._base),this._baseRevision=e.revision,this._undo=[],this._redo=[],this._issues=[],this._conflict=!1,this._profileId in this._draft.profiles||(this._profileId=Object.keys(this._draft.profiles)[0]??"",this._selected=null);let t=this._draft.profiles[this._profileId]?.points??[];this._selected!==null&&this._selected>=t.length&&(this._selected=null)}get dirty(){return this._draft!==void 0&&JSON.stringify(this._draft)!==JSON.stringify(this._base)}change(e){let t=k(this._draft);e(t),t.profile_order&&(t.profile_order=[...t.profile_order.filter(i=>Object.hasOwn(t.profiles,i)),...Object.keys(t.profiles).filter(i=>!t.profile_order.includes(i))]),JSON.stringify(t)!==JSON.stringify(this._draft)&&(this._undo=[...this._undo,this._draft].slice(-Vi),this._redo=[],this._draft=t,this._issues=[])}undo(){let e=this._undo[this._undo.length-1];e&&(this._redo=[...this._redo,this._draft],this._undo=this._undo.slice(0,-1),this._draft=e,this.fixSelection())}redo(){let e=this._redo[this._redo.length-1];e&&(this._undo=[...this._undo,this._draft],this._redo=this._redo.slice(0,-1),this._draft=e,this.fixSelection())}discard(e=!0){e&&this.dirty&&!window.confirm(this.t("editor.confirm_discard"))||(this.resetTo(this.data),this._draft=k(this._base))}fixSelection(){this._profileId in this._draft.profiles||(this._profileId=Object.keys(this._draft.profiles)[0]??"",this._selected=null);let e=this._draft.profiles[this._profileId]?.points.length??0;this._selected!==null&&this._selected>=e&&(this._selected=null)}confirmLeave(){return this.dirty?window.confirm(this.t("editor.confirm_leave"))?(this.discard(!1),!0):!1:!0}showMessage(e,t=4e3){this._message=e,clearTimeout(this.messageTimer),t>0&&(this.messageTimer=setTimeout(()=>this._message=null,t))}async save(){if(this._saving)return;let e=this._draft,t=Vt(e,this.data.config.min,this.data.config.max,this.config.axis);if(t.length){this._issues=t,this.showMessage({kind:"error",text:this.t("editor.fix_errors")},0);return}this._saving=!0;try{let i=await De(this.hass,this.data.entry_id,this._baseRevision,e);i.ok?(this._base=k(e),this._baseRevision=i.revision,this._draft===e&&(this._undo=[],this._redo=[]),this._issues=[],this._conflict=!1,this.showMessage({kind:"success",text:this.t("editor.saved")})):i.conflict?this._conflict=!0:(this._issues=i.errors,this.showMessage({kind:"error",text:this.t("editor.fix_errors")},0))}catch(i){this.showMessage({kind:"error",text:this.t("card.connection_error",{message:i.message??i})},0)}finally{this._saving=!1}}reloadAfterConflict(){this.resetTo(this.data),this._message=null}get config(){return this.data.config}get profile(){return this._draft.profiles[this._profileId]}valueLabel(){return Hi.includes(this.config.unit??"")?this.t("point.value"):this.t("point.value_generic")}fmt(e){return F(e,this.config.step,this.config.unit,this.language)}normalizeValue(e){let{min:t,max:i,step:s}=this.config;return $(H($(e,t,i),s),t,i)}describeIssue(e){let t=`error.${e.code}`,i={...e.params};typeof i.value=="number"&&(i.value=this.fmt(i.value)),typeof i.min=="number"&&e.code==="value_out_of_range"&&(i.min=this.fmt(i.min),i.max=this.fmt(i.max)),Array.isArray(i.usages)&&(i.usages=this.describeUsages(i.usages));let s=Lt(t)?this.t(t,i):this.t("error.unknown",{code:e.code}),r=/^profiles\.([^.]+)/.exec(e.path),l=r?this._draft.profiles[r[1]]:void 0;return l&&e.code!=="profile_in_use"?`${l.name}: ${s}`:s}describeUsages(e){return e.map(t=>{if(t.startsWith("week."))return this.t(`week.day.${t.slice(5)}`);if(t==="fallback_profile")return this.t("usage.fallback_profile");if(t==="holiday_profile")return this.t("usage.holiday_profile");let i=Number(t.split(".")[1]);return t.startsWith("activations.")?this.t("usage.activation",{number:i+1}):this._draft.exceptions[i]?.note||this.t("usage.exception",{number:i+1})}).join(", ")}issuesFor(e){return this._issues.filter(t=>t.path===e||t.path.startsWith(`${e}.`))}selectProfile(e){this._profileId=e,this._selected=null}addProfile(){if(Object.keys(this._draft.profiles).length>=te)return;let e=this.t("profiles.new_name"),t=new Set(Object.values(this._draft.profiles).map(r=>r.name.toLowerCase()));for(let r=2;t.has(e.toLowerCase());r++)e=`${this.t("profiles.new_name")} ${r}`;let i=st(this._draft,e),s=this.normalizeValue((this.config.min+this.config.max)/2);this.change(r=>{r.profiles[i]={name:e,color:rt(r),points:[{t:"06:00",v:s}],...this.config.axis&&this.config.axis.source!=="time_of_day"?{curve:[{x:this.config.axis.min,v:s}]}:{}}}),this.selectProfile(i)}duplicateProfile(){let e=this.profile;if(!e||Object.keys(this._draft.profiles).length>=te)return;let t=`${e.name} ${this.t("profiles.copy_suffix")}`.slice(0,Z),i=new Set(Object.values(this._draft.profiles).map(r=>r.name.toLowerCase()));for(let r=2;i.has(t.toLowerCase());r++)t=`${e.name} ${r}`.slice(0,Z);let s=st(this._draft,t);this.change(r=>{r.profiles[s]={...k(e),name:t,color:rt(r)}}),this.selectProfile(s)}deleteProfile(){let e=this.profile;if(!e)return;if(Object.keys(this._draft.profiles).length<=1){this.showMessage({kind:"warning",text:this.t("profiles.last")});return}let t=Ft(this._draft,this._profileId);if(t.length){this.showMessage({kind:"warning",text:this.t("profiles.in_use",{name:e.name,usages:this.describeUsages(t)})},8e3);return}if(!window.confirm(this.t("profiles.confirm_delete",{name:e.name})))return;let i=this._profileId;this.change(s=>{delete s.profiles[i]}),this.selectProfile(Object.keys(this._draft.profiles)[0])}renameProfile(e){let t=this._profileId;this.change(i=>{i.profiles[t].name=e.slice(0,Z)})}recolorProfile(e){let t=this._profileId;this.change(i=>{i.profiles[t].color=e})}copyCurveFrom(e){let t=this._draft.profiles[e],i=this.profile;if(!t||!i||e===this._profileId||!window.confirm(this.t("profiles.confirm_copy",{target:i.name,source:t.name})))return;let s=this._profileId;this.change(r=>{this.config.axis&&this.config.axis.source!=="time_of_day"?r.profiles[s].curve=k(t.curve??[]):r.profiles[s].points=k(t.points)}),this._selected=null}setPoints(e,t){let i=this._profileId;this.change(s=>{s.profiles[i].points=He(e)}),this._selected=t}addPoint(){let e=this.profile;if(!e)return;if(e.points.length>=M){this.showMessage({kind:"warning",text:this.t("point.full",{max:M})});return}let t=Ut(e.points);if(t===void 0)return;let i=this.renderRoot.querySelector("curve-scheduler-curve"),s=this.normalizeValue(i?.curveValue(t)??(this.config.min+this.config.max)/2),r=k(e.points),l=ot(r,{t:R(t),v:s});this.setPoints(r,l)}deletePoint(e){let t=this.profile;if(!t)return;if(t.points.length<=1){this.showMessage({kind:"warning",text:this.t("point.min")});return}let i=k(t.points);i.splice(e,1),this.setPoints(i,null)}setPointTime(e,t){let i=this.profile;if(!i||!/^\d{1,2}:\d{2}/.test(t)){this.requestUpdate();return}let s=S(t.slice(0,5));s=Math.round(s/w)*w,s>=1440&&(s=1440-w);let r=R(s);if(i.points.some((u,c)=>c!==e&&u.t===r)){this.showMessage({kind:"warning",text:this.t("point.taken",{time:r})}),this.requestUpdate();return}let l=k(i.points),[a]=l.splice(e,1),d=ot(l,{...a,t:r});this.setPoints(l,d)}setPointValue(e,t){let i=this.profile;if(!i||Number.isNaN(t)){this.requestUpdate();return}let s=k(i.points);s[e]={...s[e],v:this.normalizeValue(t)},this.setPoints(s,e)}nudgePoint(e,t){let i=this.profile?.points[e];i&&this.setPointValue(e,i.v+t*this.config.step)}activationRects(){return new Map([...this.renderRoot.querySelectorAll(".activation")].map(e=>[Number(e.dataset.index),e.getBoundingClientRect()]))}async animateActivations(e,t=i=>i){let i=++this.reorderAnimation;if(await this.updateComplete,!(i!==this.reorderAnimation||window.matchMedia("(prefers-reduced-motion: reduce)").matches))for(let[s,r]of e){let l=this.renderRoot.querySelector(`.activation[data-index="${t(s)}"]`);if(!l)continue;l.getAnimations?.().forEach(u=>u.cancel());let a=l.getBoundingClientRect(),d=r.top-a.top;d&&l.animate?.([{transform:`translateY(${d}px)`},{transform:"translateY(0)"}],{duration:220,easing:"cubic-bezier(.2,.8,.2,1)"})}}moveActivation(e,t){if(e===t||t<0||t>=(this._draft.activations?.length??0))return;let i=this.activationRects();this.change(s=>{ve(s.activations,e,t)}),this.animateActivations(i,s=>s===e?t:e<t&&s>e&&s<=t?s-1:e>t&&s>=t&&s<e?s+1:s)}previewActivation(e,t){if(this.dragActivation===null||(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move"),t=Math.max(0,Math.min(t,this._draft.activations.length-1)),t===this.dragTarget))return;let i=this.activationRects();this.dragTarget=t,this.animateActivations(i)}finishActivationDrag(e){clearTimeout(this.dragStartTimer);let t=this.dragActivation,i=this.dragTarget;if(t===null)return;let s=this.activationRects();this.dragActivation=null,this.dragTarget=null,e&&i!==null&&t!==i?(this.change(r=>{ve(r.activations,t,i)}),this.animateActivations(s,r=>r===t?i:t<i&&r>t&&r<=i?r-1:t>i&&r>=i&&r<t?r+1:r)):this.animateActivations(s)}updateActivation(e,t){this.change(i=>{let s=i.activations[e];i.activations[e]={...s,...t}})}today(){return this.data.state.now.slice(0,10)}addException(){let e=this.today(),t=Object.keys(this._draft.profiles).find(i=>/urlaub|holiday|vacation|day_off/i.test(i))??Object.keys(this._draft.profiles)[0];this.change(i=>{i.exceptions.push({from:e,to:Le(e,6),profile:t,note:this.t("holiday.note_default")})})}updateException(e,t,i){this.change(s=>{let r=s.exceptions[e];r[t]=t==="note"?i.slice(0,pe):i,t==="from"&&r.to<i&&(r.to=i)})}deleteException(e){this.change(t=>{t.exceptions.splice(e,1)})}removePastExceptions(){let e=this.today();this.change(t=>{t.exceptions=t.exceptions.filter(i=>i.to>=e)})}profileOptions(e){return z(this._draft).map(t=>h`<option value=${t} ?selected=${t===e}>${this._draft.profiles[t].name}</option>`)}renderTabs(){return h`<div class="tabs" role="tablist">
      ${[["profiles","editor.tab.profiles"],["week","editor.tab.week"],["exceptions","editor.tab.exceptions"]].map(([t,i])=>h`<button
            role="tab"
            class="tab ${this._tab===t?"active":""}"
            aria-selected=${this._tab===t}
            @click=${()=>this._tab=t}
          >
            ${this.t(i)}
          </button>`)}
    </div>`}movePlan(e,t){let i=[...z(this._draft)],s=i.indexOf(e);s<0||s===t||t<0||t>=i.length||this.change(r=>{r.fallback_profile??=Object.keys(r.profiles)[0],ve(i,s,t),r.profile_order=i})}finishPlanDrag(e){clearTimeout(this.dragStartTimer);let t=this.dragPlan;this.dragPlan=null,e&&t!==null&&this.movePlan(t,this.planDrop)}renderProfileChips(){let e=z(this._draft),t=[...e];this.dragPlan!==null&&ve(t,e.indexOf(this.dragPlan),this.planDrop);let i=e.indexOf(this._profileId);return h`<div class="plan-row">
      <div class="chips" role="tablist"
        @dragover=${s=>{this.dragPlan!==null&&s.preventDefault()}}
        @drop=${s=>{this.dragPlan!==null&&(s.preventDefault(),this.finishPlanDrag(!0))}}>
        ${at(e,s=>s,s=>{let r=this._draft.profiles[s],l=t.indexOf(s);return h`<button
            class="chip ${s===this._profileId?"active":""} ${s===this.dragPlan?"drag-preview":""}"
            role="tab"
            aria-selected=${s===this._profileId}
            style=${`--chip-color: ${r.color}; order: ${l}`}
            draggable=${e.length>1?"true":"false"}
            @click=${()=>this.selectProfile(s)}
            @dragstart=${a=>{clearTimeout(this.dragStartTimer),this.dragStartTimer=setTimeout(()=>{this.planDrop=e.indexOf(s),this.dragPlan=s},0),a.dataTransfer&&(a.dataTransfer.effectAllowed="move",a.dataTransfer.setData("text/plain",s))}}
            @dragover=${a=>{if(this.dragPlan===null||s===this.dragPlan)return;a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="move");let d=a.currentTarget.getBoundingClientRect(),u=this.dir==="rtl"?a.clientX<d.left+d.width/2:a.clientX>d.left+d.width/2;this.planDrop=l-+(this.planDrop<l)+Number(u)}}
            @dragend=${()=>this.finishPlanDrag(!1)}
          >
            <span class="swatch" style="background: ${r.color}"></span>${r.name||"\u2026"}
          </button>`})}
        <button class="chip add" style=${`order: ${e.length}`}
          ?disabled=${e.length>=te} @click=${()=>this.addProfile()}>
          + ${this.t("profiles.add")}
        </button>
      </div>
      <div class="plan-order row">
        <button aria-label=${this.text("Move plan left","Plan nach links")}
          ?disabled=${i<=0} @click=${()=>this.movePlan(this._profileId,i-1)}>←</button>
        <button aria-label=${this.text("Move plan right","Plan nach rechts")}
          ?disabled=${i<0||i===e.length-1} @click=${()=>this.movePlan(this._profileId,i+1)}>→</button>
      </div>
    </div>`}renderProfileSettings(e){let t=fe.includes(e.color.toLowerCase()),i=Number.parseInt(e.color.slice(1),16),s=.299*(i>>16)+.587*(i>>8&255)+.114*(i&255);return h`<div class="profile-settings">
      <label class="field grow">
        ${this.t("profiles.name")}
        <input
          type="text"
          .value=${e.name}
          maxlength=${Z}
          @change=${r=>this.renameProfile(r.target.value)}
        />
      </label>
      <div class="field">
        <span class="muted">${this.t("profiles.color")}</span>
        <div class="color-choices">
        <div class="colors" role="radiogroup" aria-label=${this.t("profiles.color")}>
          ${fe.map(r=>h`<button
                class="color ${e.color.toLowerCase()===r?"active":""}"
                role="radio"
                aria-checked=${e.color.toLowerCase()===r}
                aria-label=${r}
                style="background: ${r}"
                @click=${()=>this.recolorProfile(r)}
              ></button>`)}
        </div>
        <label class="color custom-color" title=${this.t("profiles.custom_color")}
          style=${t?p:`background-color: ${e.color}; color: ${s>145?"#111":"#fff"}`}>
          <ha-icon icon="mdi:palette-outline" aria-hidden="true"></ha-icon>
          <input type="color" .value=${e.color} aria-label=${this.t("profiles.custom_color")}
            @change=${r=>this.recolorProfile(r.target.value)} />
        </label>
        </div>
      </div>
      <div class="row">
        <label class="check"><input type="checkbox" class="apply-target"
          .checked=${e.apply_target!==!1}
          @change=${r=>{let l=r.target.checked;this.change(a=>{a.profiles[this._profileId].apply_target=l})}}>${this.t("profiles.apply_target")}</label>
        <label class="check"><input type="checkbox" class="apply-offset"
          .checked=${e.apply_offset!==!1}
          @change=${r=>{let l=r.target.checked;this.change(a=>{a.profiles[this._profileId].apply_offset=l})}}>${this.language.startsWith("de")?"Versatz anwenden":"Apply offset"}</label>
        <button @click=${()=>this.duplicateProfile()}>${this.t("profiles.duplicate")}</button>
        <button class="danger" @click=${()=>this.deleteProfile()}>
          ${this.t("profiles.delete")}
        </button>
      </div>
    </div>`}renderSelectedPoint(e){let t=this._selected;if(t===null||!e.points[t])return p;let i=e.points[t];return h`<div class="selected-point" aria-live="polite">
      <div class="muted">${this.t("point.selected")}</div>
      <div class="row">
        <label class="field">
          ${this.t("point.time")}
          <input
            type="time"
            step="300"
            .value=${i.t}
            @change=${s=>this.setPointTime(t,s.target.value)}
          />
        </label>
        ${this.renderValueInput(t,i)}
        <button class="danger" @click=${()=>this.deletePoint(t)}>
          ${this.t("point.delete")}
        </button>
      </div>
      ${Re(e.points,t,this.hass,this.language,s=>this.setPoints(s,t),this._pointTab,s=>{this._pointTab=s})}
    </div>`}renderPlainValueInput(e,t){return h`<input
      class="value"
      type="text"
      inputmode="decimal"
      aria-label=${this.valueLabel()}
      .value=${V(t.v,this.config.step,this.language)}
      @change=${i=>this.setPointValue(e,et(i.target.value))}
    />`}renderValueInput(e,t,i=!0){let s=h`<div class="stepper">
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
        .value=${V(t.v,this.config.step,this.language)}
        @change=${r=>this.setPointValue(e,et(r.target.value))}
      />
      <button
        class="icon"
        aria-label=${this.t("point.plus")}
        @click=${()=>this.nudgePoint(e,1)}
      >
        +
      </button>
    </div>`;return i?h`<div class="field">
          <span class="muted">${this.valueLabel()}${this.config.unit?` (${this.config.unit})`:""}</span>
          ${s}
        </div>`:s}renderPointTable(e){return h`<table class="points">
        <caption class="muted">
          ${this.t("point.table")}
        </caption>
        <thead>
          <tr>
            <th>${this.t("point.time")}</th>
            <th>${this.valueLabel()}${this.config.unit?` (${this.config.unit})`:""}</th>
            <th scope="col">${this.t("point.actions")}</th>
          </tr>
        </thead>
        <tbody>
          ${e.points.map((t,i)=>h`<tr
                class=${i===this._selected?"selected":""}
                data-index=${i}
                tabindex="0"
                @click=${s=>{s.target instanceof Element&&s.target.closest("input, button")||(this._selected=this._selected===i?null:i)}}
                @keydown=${s=>{s.target!==s.currentTarget||!["Enter"," "].includes(s.key)||(s.preventDefault(),this._selected=this._selected===i?null:i)}}
                @focusin=${s=>{s.target instanceof HTMLInputElement&&(this._selected=i)}}
              >
                <td>
                  <input
                    type="time"
                    step="300"
                    aria-label=${this.t("point.time")}
                    .value=${t.t}
                    @change=${s=>this.setPointTime(i,s.target.value)}
                  />
                </td>
                <td>${this.renderPlainValueInput(i,t)}</td>
                <td>
                  <button
                    class="icon flat delete"
                    aria-label=${this.t("point.delete")}
                    title=${this.t("point.delete")}
                    ?disabled=${e.points.length<=1}
                    @click=${()=>this.deletePoint(i)}
                  >
                    🗑
                  </button>
                </td>
              </tr>`)}
        </tbody>
      </table>
      <button
        class="add-point"
        ?disabled=${e.points.length>=M}
        @click=${()=>this.addPoint()}
      >
        ${this.t("point.add")}
      </button>`}renderProfilesTab(){let e=this.profile;if(!e)return this.renderProfileChips();if(this.config.axis&&this.config.axis.source!=="time_of_day")return h`${this.renderProfileChips()} ${this.renderProfileSettings(e)}
        ${this.issuesFor(`profiles.${this._profileId}`).map(i=>h`<div class="notice error">${this.describeIssue(i)}</div>`)}
        <curve-scheduler-numeric-editor .hass=${this.hass} .data=${this.data} .language=${this.language}
          style=${`--plan-color: ${e.color}`} .saving=${this._saving} .embedded=${!0} .editable=${!0} .editing=${!0} .points=${e.curve??[]}
          @numeric-points-changed=${i=>this.change(s=>{s.profiles[this._profileId].curve=i.detail})}
        ></curve-scheduler-numeric-editor>${this.renderCopyCurve()}`;let t=this.issuesFor(`profiles.${this._profileId}`);return h`
      ${this.renderProfileChips()} ${this.renderProfileSettings(e)}
      ${t.length?h`<div class="notice error">
            ${t.map(i=>h`<div>${this.describeIssue(i)}</div>`)}
          </div>`:p}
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
          @points-changed=${i=>this.setPoints(i.detail.points,i.detail.selected)}
          @point-selected=${i=>this._selected=i.detail.index}
          @curve-notice=${i=>this.showMessage({kind:"warning",text:this.t(i.detail.key,i.detail.params)})}
        ></curve-scheduler-curve>
      </div>
      <div class="row chart-footer">
        <span class="muted grow">${this.t("profiles.hint")}</span>
        <label class="field inline">
          ${this.t("profiles.snap")}
          <select
            @change=${i=>this._snap=Number(i.target.value)}
          >
            ${zi.map(i=>h`<option value=${i} ?selected=${i===this._snap}>
                  ${this.t("profiles.snap_minutes",{minutes:i})}
                </option>`)}
          </select>
        </label>
      </div>
      ${this.renderSelectedPoint(e)}
      ${this.renderPointTable(e)}
      ${this.renderCopyCurve()}
    `}renderCopyCurve(){let e=Object.entries(this._draft.profiles).filter(([t])=>t!==this._profileId);return h`      ${e.length?h`<div class="row copy">
            <label class="field grow">
              ${this.t("profiles.copy_from")}
              <select id="copy-source">
                ${e.map(([t,i])=>h`<option value=${t}>${i.name}</option>`)}
              </select>
            </label>
            <button
              class="copy-button"
              @click=${()=>this.copyCurveFrom(this.renderRoot.querySelector("#copy-source").value)}
            >
              ${this.t("profiles.copy")}
            </button>
          </div>`:p}`}text(e,t){return this.language.startsWith("de")?t:e}renderWeekTab(){let e=this._draft.activations??[],t=e.map((s,r)=>({entry:s,index:r}));this.dragActivation!==null&&this.dragTarget!==null&&ve(t,this.dragActivation,this.dragTarget);let i=(s,r)=>this.language.startsWith("de")?r:s;return h`<h3>${this.t("editor.tab.week")}</h3>
      <p class="muted">${i("All conditions in an entry must match. The first matching entry wins. Exceptions take priority, and the fallback plan applies when no entry matches.","Alle Bedingungen eines Eintrags m\xFCssen zutreffen. Der erste passende Eintrag gilt. Ausnahmen haben Vorrang. Ohne Treffer gilt der R\xFCckfallplan.")}</p>
      <label class="field">${i("Fallback plan","R\xFCckfallplan")}
        <select class="fallback-plan" .value=${this._draft.fallback_profile??Object.keys(this._draft.profiles)[0]}
          @change=${s=>this.change(r=>{r.fallback_profile=s.target.value})}>
          ${this.profileOptions(this._draft.fallback_profile??Object.keys(this._draft.profiles)[0])}
        </select>
      </label>
      <div class="activation-list ${this.dragActivation!==null?"dragging":""}"
        @dragover=${s=>{this.dragActivation!==null&&s.preventDefault()}}
        @drop=${s=>{s.preventDefault(),this.finishActivationDrag(!0)}}>
      ${at(e.map((s,r)=>({entry:s,index:r})),s=>s.index,({entry:s,index:r})=>{let l=t.findIndex(a=>a.index===r);return h`
        ${this.renderActivationDropZone(l)}
        <div class="activation ${r===this.dragActivation?"drag-preview":""}" data-index=${r} style=${`order: ${l*2+1}`} draggable="true"
        @dragstart=${a=>{clearTimeout(this.dragStartTimer),this.dragStartTimer=setTimeout(()=>{this.dragActivation=r,this.dragTarget=r},0),a.dataTransfer&&(a.dataTransfer.effectAllowed="move",a.dataTransfer.setData("text/plain",String(r)))}}
        @dragover=${a=>{if(r===this.dragActivation){a.preventDefault();return}let d=a.currentTarget.getBoundingClientRect(),u=l-(this.dragTarget!==null&&this.dragTarget<l?1:0);this.previewActivation(a,u+(a.clientY>d.top+d.height/2?1:0))}}
        @dragend=${()=>this.finishActivationDrag(!1)}>
        <div class="row">
          <label class="field grow">${i("Target plan","Zielplan")}
            <select class="activation-plan" @change=${a=>this.updateActivation(r,{profile:a.target.value})}>${this.profileOptions(s.profile)}</select>
          </label>
        </div>
        <div class="condition-fields" @dragstart=${a=>a.stopPropagation()}>
          ${s.migration_review?h`<p role="status">${i("Inactive until reviewed. Replace any removed holiday rules or activation delay, then enable this activation.","Bis zur Pr\xFCfung inaktiv. Entfernte Feiertagsregeln oder Verz\xF6gerungen ersetzen und die Aktivierung wieder einschalten.")}</p>
          <details><summary>${i("Previous settings","Vorherige Einstellungen")}</summary><pre>${JSON.stringify(s.migration_review,null,2)}</pre></details>
          <button ?disabled=${!s.conditions.length} @click=${()=>this.updateActivation(r,{migration_review:void 0})}>${i("Enable after review","Nach Pr\xFCfung aktivieren")}</button>`:p}
          <ha-selector .hass=${this.hass} .selector=${Ri} .value=${s.conditions}
            .name=${`curve-scheduler-${this.data.entry_id}-${r}`}
            @value-changed=${a=>{Array.isArray(a.detail.value)&&this.updateActivation(r,{conditions:a.detail.value})}}></ha-selector>

        </div>
        <div class="row">
          <button aria-label=${i("Move activation up","Aktivierung nach oben")} ?disabled=${r===0} @click=${()=>this.moveActivation(r,r-1)}>↑</button>
          <button aria-label=${i("Move activation down","Aktivierung nach unten")} ?disabled=${r===e.length-1} @click=${()=>this.moveActivation(r,r+1)}>↓</button>
          <button @click=${()=>this.change(a=>{a.activations.splice(r,1)})}>${i("Delete","L\xF6schen")}</button>
        </div>
      </div>`})}
      ${this.renderActivationDropZone(e.length)}
      </div>
      <button ?disabled=${e.length>=200} @click=${()=>this.change(s=>{(s.activations??=[]).push({conditions:[],profile:z(s)[0]})})}>${i("Add activation","Aktivierung hinzuf\xFCgen")}</button>`}renderActivationDropZone(e){let t=this.language.startsWith("de")?"Hier ablegen":"Drop here";return h`<div style=${`order: ${e*2}`} class="activation-drop-zone ${this.dragTarget===e?"active":""}"
      @dragenter=${i=>this.previewActivation(i,e)}
      @dragover=${i=>this.previewActivation(i,e)}>${t}</div>`}renderExceptionsTab(){let e=this.today(),t=this._draft.exceptions,i=t.some(s=>s.to<e);return h`
      <h3>${this.t("exceptions.title")}</h3>
      ${t.length===0?h`<div class="muted">${this.t("exceptions.empty")}</div>`:p}
      <div class="exceptions">
        ${t.map((s,r)=>{let l=s.to<e,a=s.from<=e&&e<=s.to,d=this.issuesFor(`exceptions.${r}`),u=this._draft.profiles[s.profile]?.color??"transparent";return h`<div
            class="exception ${l?"past":""}"
            style="--row-color: ${u}"
            data-index=${r}
          >
            <div class="row">
              <label class="field">
                ${this.t("exceptions.from")}
                <input
                  type="date"
                  .value=${s.from}
                  @change=${c=>this.updateException(r,"from",c.target.value)}
                />
              </label>
              <label class="field">
                ${this.t("exceptions.to")}
                <input
                  type="date"
                  .value=${s.to}
                  min=${s.from}
                  @change=${c=>this.updateException(r,"to",c.target.value)}
                />
              </label>
              ${l?h`<span class="badge">${this.t("exceptions.past")}</span>`:p}
              ${a?h`<span class="badge active">${this.t("exceptions.active")}</span>`:p}
            </div>
            <div class="row">
              <label class="field grow">
                ${this.t("exceptions.profile")}
                <select
                  @change=${c=>this.updateException(r,"profile",c.target.value)}
                >
                  ${this.profileOptions(s.profile)}
                </select>
              </label>
              <label class="field grow">
                ${this.t("exceptions.note")}
                <input
                  type="text"
                  maxlength=${pe}
                  .value=${s.note??""}
                  @change=${c=>this.updateException(r,"note",c.target.value)}
                />
              </label>
              <button class="danger" @click=${()=>this.deleteException(r)}>
                ${this.t("exceptions.delete")}
              </button>
            </div>
            ${d.length?h`<div class="notice error">
                  ${d.map(c=>h`<div>${this.describeIssue(c)}</div>`)}
                </div>`:p}
          </div>`})}
      </div>
      <div class="row">
        <button class="primary-outline" @click=${()=>this.addException()}>
          ${this.t("exceptions.add")}
        </button>
        ${i?h`<button @click=${()=>this.removePastExceptions()}>
              ${this.t("exceptions.remove_past")}
            </button>`:p}
      </div>
      <label class="check">
        <input
          type="checkbox"
          .checked=${this._draft.auto_cleanup}
          @change=${s=>{let r=s.target.checked;this.change(l=>{l.auto_cleanup=r})}}
        />
        ${this.t("exceptions.auto_cleanup")}
      </label>
    `}renderFooter(){let e=this._issues.filter(t=>!(this._tab==="profiles"&&t.path.startsWith(`profiles.${this._profileId}`))&&!(this._tab==="exceptions"&&t.path.startsWith("exceptions.")));return h`
      ${this._conflict?h`<div class="notice warning row">
            <span class="grow">${this.t("editor.conflict")}</span>
            <button @click=${()=>this.reloadAfterConflict()}>${this.t("editor.reload")}</button>
          </div>`:p}
      ${e.length?h`<div class="notice error">
            ${e.map(t=>h`<div>${this.describeIssue(t)}</div>`)}
          </div>`:p}
      ${this._message?h`<div class="notice ${this._message.kind}" role="status">${this._message.text}</div>`:this.dirty?h`<div class="muted unsaved">${this.t("editor.unsaved")}</div>`:p}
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
    `}render(){if(!this._draft)return p;let e;switch(this._tab){case"week":e=this.renderWeekTab();break;case"exceptions":e=this.renderExceptionsTab();break;default:e=this.renderProfilesTab()}let t=(i,s)=>this.language.startsWith("de")?s:i;return h`<div class="row" aria-live="polite">
      <span>${t("Raw curve value","Unver\xE4nderter Kurvenwert")}: ${this.data.state.value??"\u2013"} ${this.config.unit}</span>
      <span>${t("Offset","Versatz")}: ${this.data.state.offset??0} ${this.config.unit}</span>
      <span>${t("Curve value","Kurvenwert")}: ${this.data.state.curve_value??this.data.state.value??"\u2013"} ${this.config.unit}</span>
      ${(this.data.state.offset??0)!==0?h`<button @click=${async()=>{try{await this.hass.callService("curve_scheduler","clear_offset",{config_entry_id:this.data.entry_id})}catch{this.showMessage({kind:"warning",text:t("Could not clear offset. Try again.","Versatz konnte nicht zur\xFCckgesetzt werden. Erneut versuchen.")})}}}>${t("Clear offset","Versatz zur\xFCcksetzen")}</button>`:p}
    </div>${this.renderTabs()}
      <div class="body" role="tabpanel">${e}</div>
      ${this.renderFooter()}`}};be.properties={hass:{attribute:!1},data:{attribute:!1},language:{},_draft:{state:!0},_base:{state:!0},_baseRevision:{state:!0},_undo:{state:!0},_redo:{state:!0},_tab:{state:!0},_profileId:{state:!0},_selected:{state:!0},_pointTab:{state:!0},_snap:{state:!0},_issues:{state:!0},_message:{state:!0},_saving:{state:!0},_conflict:{state:!0},dragActivation:{state:!0},dragTarget:{state:!0},dragPlan:{state:!0},planDrop:{state:!0}},be.styles=[D,P`
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--zp-gap);
      }
      .condition-fields { display: grid; gap: 10px; min-width: 0; }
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
      .color-choices {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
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
      .custom-color {
        box-sizing: border-box;
        position: relative;
        display: grid;
        place-items: center;
        border: 1px solid var(--divider-color);
        color: var(--primary-text-color);
      }
      .custom-color:focus-within {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
      .custom-color input {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        opacity: 0;
        cursor: pointer;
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
      table.points input[type="time"] {
        width: 100%;
        min-width: 6.5em;
      }
      table.points input.value {
        width: 100%;
        min-width: 4em;
        text-align: center;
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
    `];customElements.get("curve-scheduler-editor")||customElements.define("curve-scheduler-editor",be);var _e=class extends x{constructor(){super();this.receivedAt=Date.now();this.t=A("en");this.language="en";this._data=null,this._error=null,this._editorOpen=!1,this._holidayForm=null,this._notice=null,this._tick=0}static getConfigElement(){return document.createElement("curve-scheduler-card-editor")}static getStubConfig(){return{view:"compact",allow_edit:!0}}setConfig(e){if(!e)throw new Error("Invalid configuration");let t=this._config?.entry_id!==e.entry_id;this._config={view:"compact",allow_edit:!0,...e},t&&this.resubscribe()}getCardSize(){return this._config?.view==="full"?14:5}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this.timer=setInterval(()=>this._tick+=1,3e4),this.hass&&this._config&&this.resubscribe()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.teardown()}willUpdate(e){if(e.has("hass")&&this.hass){let t=ee(this.hass);t!==this.language&&(this.language=t,this.t=A(t)),!this.unsubscribe&&this._config&&this.resubscribe()}}async teardown(){let e=this.unsubscribe;if(this.unsubscribe=void 0,this.subscribedEntry=void 0,e)try{await(await e)()}catch{}}async resubscribe(){if(!this.hass||!this._config||!this.isConnected)return;let e=this._config.entry_id;if(!e){try{e=(await Q(this.hass))[0]?.entry_id}catch(i){this._error=this.t("card.connection_error",{message:i.message});return}if(!e){this._error=this.t("card.no_instance");return}}if(e===this.subscribedEntry&&this.unsubscribe)return;await this.teardown(),this.subscribedEntry=e,this._error=null;let t=Dt(this.hass,e,i=>{this._data=i,this.receivedAt=Date.now()});this.unsubscribe=t;try{await t}catch(i){this.unsubscribe=void 0,this.subscribedEntry=void 0;let s=i.code;this._error=s==="not_found"?this.t("card.not_found"):this.t("card.connection_error",{message:i.message??s})}}get editorMode(){return this._config.editor_mode??(this._config.show_edit===!1||this._config.view==="graph"?"hidden":this._config.view==="full"?"always":"button")}get canEdit(){return this.editorMode!=="hidden"&&(this._config.allow_edit!==!1||this.hass?.user?.is_admin===!0)}infoVisible(e){return this._config[e]??this._config.view!=="graph"}get editor(){return this.renderRoot.querySelector("curve-scheduler-editor")}confirmLeave(){return this.editor?this.editor.confirmLeave():this.renderRoot.querySelector("curve-scheduler-numeric-editor")?.confirmLeave(this.t("editor.confirm_leave"))??!0}toggleEditor(){if(this._editorOpen){if(this.editor&&!this.editor.confirmLeave())return;this._editorOpen=!1}else this._editorOpen=!0}nowMinute(e){let t=S(e.state.now.slice(11,16))+Number(e.state.now.slice(17,19))/60,i=(Date.now()-this.receivedAt)/6e4;return Math.min(1440,t+Math.max(0,i))}fmt(e){let t=this._data.config;return F(e,t.step,t.unit,this.language)}async changeMode(e){try{await It(this.hass,this._data.entry_id,e==="auto"?null:e)}catch(t){this._notice=t.message}}openHolidayForm(){let e=this._data,t=e.state.now.slice(0,10),i=z(e.schedule),s=i.find(r=>/urlaub|holiday|vacation|day_off/i.test(r))??i[0];this._holidayForm={from:t,to:Le(t,6),profile:s,note:this.t("holiday.note_default")}}async submitHoliday(){let e=this._holidayForm;if(!e||!e.from)return;let t=e.to&&e.to>=e.from?e.to:e.from;try{await Nt(this.hass,this._data.entry_id,e.from,t,e.profile,e.note),this._holidayForm=null,this._notice=this.t("holiday.added"),setTimeout(()=>this._notice=null,4e3)}catch(i){this._notice=i.message}}renderActivePlan(e){let{state:t,schedule:i,config:s}=e,r=i.profiles[t.profile_id],l=t.timeline.map(y=>y.profile_id),a=[l[0],l[1],l[3],l[4]].map(y=>i.profiles[y]?nt(i.profiles[y]):[]),d=this.nowMinute(e),u=r?nt(r):[],c=t.resolved_profiles,f=c?.[t.profile_id]?.points,m=c?[l[0],l[1],l[3],l[4]].map(y=>c[y]?.points??[]):a,g=s.axis?.source==="day_of_week"?r?.curve?.some(y=>y.anchor||y.partner_of):l.some(y=>i.profiles[y]?.points.some(ht=>ht.anchor||ht.partner_of)),b=t.curve_available===!1&&!!t.curve_errors?.length,v=ue([m[0],m[1],f??u,m[2],m[3]]),_=!b&&v.length?new X(v,s.interpolation).at(d):null,T=[this.t("today.title",{profile:r?.name??"?"}),this.t("today.now",{value:t.value===null?"\u2014":this.fmt(t.curve_value??t.value)})];t.next_point&&T.push(this.t("today.next",{time:t.next_point.hhmm,value:this.fmt(t.next_point.value)}));let C="";if(t.reason!=="weekday"&&(C=this.t(`today.reason.${t.reason}`),t.reason==="override"&&t.override?.until)){let y=new Date(t.override.until);C+=` \xB7 ${this.t("today.until",{time:new Intl.DateTimeFormat(this.language,{weekday:"short",hour:"2-digit",minute:"2-digit"}).format(y)})}`}let re=t.override?t.override.profile:"auto",ii=h`${s.axis&&s.axis.source!=="time_of_day"?h`<curve-scheduler-numeric-editor .showLegend=${this._config.show_legend!==!1} .graphOnly=${!this.infoVisible("show_input")} .data=${{...e,schedule:{...i,curve:r?.curve??[]}}} .language=${this.language} .offset=${r?.apply_offset===!1?0:t.offset??0}></curve-scheduler-numeric-editor>`:h`<curve-scheduler-curve
        .offset=${r?.apply_offset===!1?0:t.offset??0}
        .showLegend=${this._config.show_legend!==!1}
        .pointPositions=${c?.[t.profile_id]?.point_positions}
        .points=${r?.points??[]}
        .displayPoints=${b?[]:f??void 0}
        .referencePoints=${g||b?u:void 0}
        .referenceContext=${a}
        .context=${m}
        .mode=${s.interpolation}
        .min=${s.min}
        .max=${s.max}
        .step=${s.step}
        .xLabelStep=${s.x_label_step??0}
        .yLabelStep=${s.y_label_step??0}
        .unit=${s.unit}
        .language=${this.language}
        .color=${r?.color??"var(--primary-color)"}
        .nowMinute=${d}
        .nowValue=${_}
        .height=${170}
        .showContinuation=${!1}
      ></curve-scheduler-curve>`}`;return h`
      ${this.infoVisible("show_summary")||C&&this.infoVisible("show_reason")?h`<div class="summary">
        ${this.infoVisible("show_summary")?h`<div class="headline">${T.join(" \xB7 ")}</div>`:p}
        ${C&&this.infoVisible("show_reason")?h`<div class="muted">${C}</div>`:p}
      </div>`:p}
      ${this.infoVisible("show_offset")&&(t.offset??0)!==0||this._config.show_clear_offset&&(t.offset??0)!==0?h`<div class="top-offset">
        ${this.infoVisible("show_offset")&&(t.offset??0)!==0?h`<span>${this.language.startsWith("de")?"Versatz":"Offset"}: ${this.fmt(t.offset)}</span>`:p}
        ${this._config.show_clear_offset&&(t.offset??0)!==0?h`<button class="clear-offset" ?disabled=${!(t.offset??0)} @click=${async()=>{try{await this.hass.callService("curve_scheduler","clear_offset",{config_entry_id:e.entry_id})}catch{this._error=this.language.startsWith("de")?"Versatz konnte nicht zur\xFCckgesetzt werden.":"Could not clear offset."}}}>${this.language.startsWith("de")?"Versatz zur\xFCcksetzen":"Clear offset"}</button>`:p}
      </div>`:p}
      ${ii}
      ${b?h`<div class="notice error" role="alert">${this.language.startsWith("de")?"Kurve nicht verf\xFCgbar: Ankerpunkte \xFCberschneiden sich. Ankerquellen oder Partnerzuordnung korrigieren.":"Curve unavailable: anchor points collide. Correct the source values or partner assignments."} ${t.curve_errors?.map(y=>`${i.profiles[String(y.params.profile)]?.name??""}: ${this.language.startsWith("de")?"Punkte":"points"} ${Number(y.params.point)+1} / ${Number(y.params.following)+1}`).join("; ")}</div>`:p}
      ${t.enabled?p:h`<div class="notice warning">${this.t("today.disabled")}</div>`}
      ${t.enabled&&r?.apply_target===!1?h`<div class="notice warning">${this.t("today.target_paused")}</div>`:p}
      ${t.enabled&&r?.apply_target!==!1&&s.target&&!t.target_available?h`<div class="notice warning">${this.t("today.unavailable")}</div>`:p}
      ${this._config.show_controls??this._config.view!=="graph"?h`<div class="actions">
        <label class="field mode">
          ${this.t("today.mode")}
          <select
            class="mode-select"
            @change=${y=>this.changeMode(y.target.value)}
          >
            <option value="auto" ?selected=${re==="auto"}>
              ${this.t("today.mode.auto")}
            </option>
            ${z(i).map(y=>h`<option value=${y} ?selected=${re===y}>${i.profiles[y].name}</option>`)}
          </select>
        </label>
        <button @click=${()=>this._holidayForm?this._holidayForm=null:this.openHolidayForm()}>
          ${this.t("today.add_holiday")}
        </button>
      </div>
      ${this._holidayForm?this.renderHolidayForm(e):p}`:p}
        ${this.editorMode==="button"&&this.canEdit?h`<button class="primary edit" @click=${()=>this.toggleEditor()}>
              ${this._editorOpen?this.t("today.close_editor"):this.t("today.edit")}
            </button>`:p}
      ${this._notice?h`<div class="notice success" role="status">${this._notice}</div>`:p}
    `}renderHolidayForm(e){let t=this._holidayForm,i=s=>r=>{this._holidayForm={...t,[s]:r.target.value}};return h`<div class="holiday-form">
      <strong>${this.t("holiday.title")}</strong>
      <div class="row">
        <label class="field">
          ${this.t("holiday.from")}
          <input type="date" .value=${t.from} @change=${i("from")} />
        </label>
        <label class="field">
          ${this.t("holiday.to")}
          <input type="date" .value=${t.to} min=${t.from} @change=${i("to")} />
        </label>
      </div>
      <div class="row">
        <label class="field grow">
          ${this.t("holiday.profile")}
          <select @change=${i("profile")}>
            ${z(e.schedule).map(s=>h`<option value=${s} ?selected=${s===t.profile}>${e.schedule.profiles[s].name}</option>`)}
          </select>
        </label>
        <label class="field grow">
          ${this.t("holiday.note")}
          <input type="text" maxlength="100" .value=${t.note} @change=${i("note")} />
        </label>
      </div>
      <div class="row end">
        <button @click=${()=>this._holidayForm=null}>${this.t("holiday.cancel")}</button>
        <button class="primary" @click=${()=>this.submitHoliday()}>${this.t("holiday.save")}</button>
      </div>
    </div>`}render(){if(!this._config)return p;let e=this.infoVisible("show_title")?this._config.title??this._data?.title:null,t;if(this._error)t=h`<div class="notice error">${this._error}</div>`;else if(!this._data)t=h`<div class="muted">${this.t("card.loading")}</div>`;else{let i=this.canEdit&&(this.editorMode==="always"||this._editorOpen);t=h`
        ${this.renderActivePlan(this._data)}
        ${i?h`<curve-scheduler-editor
              .hass=${this.hass}
              .data=${this._data}
              .language=${this.language}
            ></curve-scheduler-editor>`:p}
      `}return h`<ha-card>
      ${e?h`<h1 class="card-header">${e}</h1>`:p}
      <div class="content">${t}</div>
    </ha-card>`}};_e.properties={hass:{attribute:!1},_config:{state:!0},_data:{state:!0},_error:{state:!0},_editorOpen:{state:!0},_holidayForm:{state:!0},_notice:{state:!0},_tick:{state:!0}},_e.styles=[D,P`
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
    `];customElements.get("curve-scheduler-card")||customElements.define("curve-scheduler-card",_e);var ye=class extends x{constructor(){super(),this._instances=null}setConfig(n){this._config=n}willUpdate(n){n.has("hass")&&this.hass&&this._instances===null&&(this._instances=[],Q(this.hass).then(e=>{this._instances=e,!this._config.entry_id&&e.length&&this.update_({entry_id:e[0].entry_id})}).catch(()=>this._instances=[]))}update_(n){let e={...this._config,...n};for(let t of Object.keys(e))(e[t]===""||e[t]===void 0)&&delete e[t];this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this._config)return p;let n=A(ee(this.hass)),e=this._instances??[],t=this._config.editor_mode??(this._config.show_edit===!1||this._config.view==="graph"?"hidden":this._config.view==="full"?"always":"button");return h`
      <label class="field">
        ${n("config.instance")}
        <select
          @change=${i=>this.update_({entry_id:i.target.value})}
        >
          ${e.length===0?h`<option value="">${n("card.no_instance")}</option>`:p}
          ${e.map(i=>h`<option
                value=${i.entry_id}
                ?selected=${i.entry_id===this._config.entry_id}
              >
                ${i.title}
              </option>`)}
        </select>
      </label>
      <label class="field">
        ${n("config.title")}
        <input
          type="text"
          .value=${this._config.title??""}
          @change=${i=>this.update_({title:i.target.value})}
        />
      </label>
      <label class="field">${n("config.editor_mode")}
        <select name="editor_mode"
          @change=${i=>this.update_({editor_mode:i.target.value})}>
          <option value="hidden" ?selected=${t==="hidden"}>${n("config.editor.hidden")}</option>
          <option value="button" ?selected=${t==="button"}>${n("config.editor.button")}</option>
          <option value="always" ?selected=${t==="always"}>${n("config.editor.always")}</option>
        </select>
      </label>
      ${["show_controls","show_title","show_summary","show_reason","show_input","show_offset","show_legend","show_clear_offset"].map(i=>h`<label class="check">
        <input type="checkbox" .checked=${this._config[i]??(i==="show_clear_offset"?!1:i==="show_legend"?!0:this._config.view!=="graph")}
          @change=${s=>this.update_({[i]:s.target.checked})}>
        ${n(`config.${i}`)}
      </label>`)}
      <label class="check">
        <input
          type="checkbox"
          .checked=${this._config.allow_edit!==!1}
          @change=${i=>this.update_({allow_edit:i.target.checked})}
        />
        ${n("config.allow_edit")}
      </label>
    `}};ye.properties={hass:{attribute:!1},_config:{state:!0},_instances:{state:!0}},ye.styles=[D,P`
      :host {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
    `];customElements.get("curve-scheduler-card-editor")||customElements.define("curve-scheduler-card-editor",ye);var Yt=Y(class extends U{constructor(){super(...arguments),this.key=p}render(o,n){return this.key=o,n}update(o,[n,e]){return n!==this.key&&(Ve(o),this.key=n),e}});var $e=(o,n)=>{let e=o._$AN;if(e===void 0)return!1;for(let t of e)t._$AO?.(n,!1),$e(t,n);return!0},Ue=o=>{let n,e;do{if((n=o._$AM)===void 0)break;e=n._$AN,e.delete(o),o=n}while(e?.size===0)},Jt=o=>{for(let n;n=o._$AM;o=n){let e=n._$AN;if(e===void 0)n._$AN=e=new Set;else if(e.has(o))break;e.add(o),Ki(n)}};function Fi(o){this._$AN!==void 0?(Ue(this),this._$AM=o,Jt(this)):this._$AM=o}function Ui(o,n=!1,e=0){let t=this._$AH,i=this._$AN;if(i!==void 0&&i.size!==0)if(n)if(Array.isArray(t))for(let s=e;s<t.length;s++)$e(t[s],!1),Ue(t[s]);else t!=null&&($e(t,!1),Ue(t));else $e(this,o)}var Ki=o=>{o.type==ze.CHILD&&(o._$AP??=Ui,o._$AQ??=Fi)},Ke=class extends U{constructor(){super(...arguments),this._$AN=void 0}_$AT(n,e,t){super._$AT(n,e,t),Jt(this),this.isConnected=n._$AU}_$AO(n,e=!0){n!==this.isConnected&&(this.isConnected=n,n?this.reconnected?.():this.disconnected?.()),e&&($e(this,n),Ue(this))}setValue(n){if(Wt(this._$Ct))this._$Ct._$AI(n,this);else{let e=[...this._$Ct._$AH];e[this._$Ci]=n,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}};var Qt=()=>new dt,dt=class{},ct=new WeakMap,ei=Y(class extends Ke{render(o){return p}update(o,[n]){let e=n!==this.G;return e&&this.rt(void 0),(e||this.lt!==this.ct)&&(this.G=n,this.ht=o.options?.host,this.rt(this.ct=o.element)),p}rt(o){if(this.G!==void 0)if(this.isConnected||(o=void 0),typeof this.G=="function"){let n=this.ht??globalThis,e=ct.get(n);e===void 0&&(e=new WeakMap,ct.set(n,e)),e.get(this.G)!==void 0&&this.G.call(this.ht,void 0),e.set(this.G,o),o!==void 0&&this.G.call(this.ht,o)}else this.G.value=o}get lt(){return typeof this.G=="function"?ct.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});var xe=class extends x{constructor(){super();this.card=Qt();this.request=0;this.cloneName=null;this.cloning=!1;this.cloneError="";this.narrow=!1,this.instances=null,this.selected="",this.loading=!1,this.error=""}connectedCallback(){super.connectedCallback(),this.hass&&this.load()}disconnectedCallback(){this.request+=1,this.loading=!1,super.disconnectedCallback()}willUpdate(e){e.has("hass")&&this.hass&&!this.instances&&!this.loading&&!this.error&&this.load()}updated(){this.card.value?.setConfig({type:"custom:curve-scheduler-card",entry_id:this.selected,view:"full",editor_mode:"always"})}async load(){let e=++this.request;this.loading=!0,this.error="";try{let t=await Q(this.hass);if(!this.isConnected||e!==this.request)return;this.instances=t;let i=new URL(window.location.href).searchParams.get("entry_id");this.selected=i??t[0]?.entry_id??""}catch(t){this.isConnected&&e===this.request&&(this.error=String(t))}finally{e===this.request&&(this.loading=!1)}}select(e){let t=e.target;if(t.value===this.selected)return;if(this.card.value&&!this.card.value.confirmLeave()){t.value=this.selected;return}this.cloneName=null,this.cloneError="",this.selected=t.value;let i=new URL(window.location.href);i.searchParams.set("entry_id",this.selected),window.history.replaceState(window.history.state,"",i)}async clone(e){e.preventDefault();let t=this.cloneName?.trim();if(!(!t||this.cloning||!this.hass.user?.is_admin)&&!(this.card.value&&!this.card.value.confirmLeave())){this.cloning=!0,this.cloneError="";try{let i=await Mt(this.hass,this.selected,t);if(!this.isConnected)return;this.instances=[...this.instances??[],i],this.selected=i.entry_id,this.cloneName=null;let s=new URL(window.location.href);s.searchParams.set("entry_id",this.selected),window.history.replaceState(window.history.state,"",s)}catch(i){this.cloneError=i?.message??String(i)}finally{this.cloning=!1}}}confirmNavigation(e){this.card.value&&!this.card.value.confirmLeave()&&e.preventDefault()}render(){let e=A(ee(this.hass)),t=this.instances?.some(i=>i.entry_id===this.selected);return h`
      <header>
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Curve Scheduler</h1>
      </header>
      <main>
        <div class="toolbar">
          <label class="field grow">
            ${e("panel.instance")}
            <select .value=${this.selected} @change=${this.select} ?disabled=${this.loading||this.cloning||!this.instances?.length}>
              ${this.instances?.map(i=>h`<option value=${i.entry_id} ?selected=${i.entry_id===this.selected}>${i.title}</option>`)}
            </select>
          </label>
          <button ?disabled=${this.loading||this.cloning} @click=${()=>{(!this.card.value||this.card.value.confirmLeave())&&this.load()}}>${e("panel.refresh")}</button>
          ${this.hass?.user?.is_admin?h`
            ${t?h`<button data-action="clone" ?disabled=${this.cloning} @click=${()=>{this.cloneName=`${this.instances?.find(i=>i.entry_id===this.selected)?.title} ${e("panel.copy_suffix")}`.slice(0,100),this.cloneError=""}}>${e("panel.clone")}</button>`:p}
            ${t?h`<a data-action="settings" href="/config/integrations/integration/curve_scheduler" @click=${this.confirmNavigation}>${e("panel.settings")}</a>`:p}
            <a data-action="add" href="/config/integrations/dashboard/add?domain=curve_scheduler" @click=${this.confirmNavigation}>${e("panel.add")}</a>
          `:p}
        </div>
        ${this.cloneName!==null?h`<form class="clone-form" @submit=${this.clone}>
          <label class="field grow">${e("panel.clone_name")}
            <input name="clone-name" required maxlength="100" .value=${this.cloneName} ?disabled=${this.cloning}
              @input=${i=>{this.cloneName=i.target.value}}>
          </label>
          <p class="muted">${e("panel.clone_hint")}</p>
          ${this.cloneError?h`<p role="alert">${e("panel.clone_failed",{message:this.cloneError})}</p>`:p}
          <div class="row"><button type="button" ?disabled=${this.cloning} @click=${()=>{this.cloneName=null}}>${e("panel.clone_cancel")}</button>
          <button type="submit" class="primary" ?disabled=${this.cloning||!this.cloneName.trim()}>${e(this.cloning?"panel.cloning":"panel.clone")}</button></div>
        </form>`:p}
        ${this.error?h`<p role="alert">${e("card.connection_error",{message:this.error})}</p>`:p}
        ${this.loading&&!this.instances?h`<p role="status">${e("card.loading")}</p>`:p}
        ${this.instances?.length===0?h`<p role="status">${e("panel.empty")}</p>`:p}
        ${this.instances?.length&&!t?h`<p role="alert">${e("panel.not_found")}</p>`:p}
        ${t?Yt(this.selected,h`<curve-scheduler-card ${ei(this.card)} .hass=${this.hass} ?inert=${this.cloning}></curve-scheduler-card>`):p}
      </main>
    `}};xe.properties={hass:{attribute:!1},narrow:{type:Boolean},instances:{state:!0},selected:{state:!0},loading:{state:!0},error:{state:!0},cloneName:{state:!0},cloning:{state:!0},cloneError:{state:!0}},xe.styles=[D,P`
    :host { display: block; height: 100%; overflow: auto; color: var(--primary-text-color); background: var(--primary-background-color); }
    header { display: flex; align-items: center; min-height: 56px; padding: 0 16px; background: var(--app-header-background-color, var(--primary-color)); color: var(--app-header-text-color, white); }
    h1 { font-size: 20px; font-weight: 400; margin: 12px 8px; }
    main { max-width: 960px; margin: 0 auto; padding: 16px; }
    .toolbar { display: flex; gap: 12px; align-items: end; flex-wrap: wrap; margin-bottom: 16px; }
    .grow { flex: 1; min-width: 180px; }
    .clone-form { padding: 16px; border: 1px solid var(--divider-color); border-radius: var(--zp-radius); margin-bottom: 16px; }
    a { color: var(--primary-color); padding: 12px 0; }
  `];customElements.define("curve-scheduler-panel",xe);var Bi=(navigator.language??"en").toLowerCase().startsWith("de")?"de":"en",ti=A(Bi);window.customCards=window.customCards??[];window.customCards.some(o=>o.type==="curve-scheduler-card")||window.customCards.push({type:"curve-scheduler-card",name:ti("card.name"),description:ti("card.description"),preview:!0});console.info("%c CURVE-SCHEDULER-CARD ","background:#e67e22;color:#fff;border-radius:3px");
