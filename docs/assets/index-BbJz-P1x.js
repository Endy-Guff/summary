import{r as Xh,a as Jh,u as _p,b as Xt,g as Yh,c as Wu,d as Rp,L as sl,e as Qh,O as Ph,N as qo,R as Zh,f as cl,H as Kh}from"./vendor-clhZfQkx.js";import{r as Fh,_ as Wh,m as Op}from"./markdown-D2wUVTDR.js";import{e as $h}from"./search-t_7AcMTv.js";(function(){const v=document.createElement("link").relList;if(v&&v.supports&&v.supports("modulepreload"))return;for(const T of document.querySelectorAll('link[rel="modulepreload"]'))o(T);new MutationObserver(T=>{for(const R of T)if(R.type==="childList")for(const x of R.addedNodes)x.tagName==="LINK"&&x.rel==="modulepreload"&&o(x)}).observe(document,{childList:!0,subtree:!0});function E(T){const R={};return T.integrity&&(R.integrity=T.integrity),T.referrerPolicy&&(R.referrerPolicy=T.referrerPolicy),T.crossOrigin==="use-credentials"?R.credentials="include":T.crossOrigin==="anonymous"?R.credentials="omit":R.credentials="same-origin",R}function o(T){if(T.ep)return;T.ep=!0;const R=E(T);fetch(T.href,R)}})();var jo={exports:{}},ii={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sp;function nS(){if(Sp)return ii;Sp=1;var r=Symbol.for("react.transitional.element"),v=Symbol.for("react.fragment");function E(o,T,R){var x=null;if(R!==void 0&&(x=""+R),T.key!==void 0&&(x=""+T.key),"key"in T){R={};for(var U in T)U!=="key"&&(R[U]=T[U])}else R=T;return T=R.ref,{$$typeof:r,type:o,key:x,ref:T!==void 0?T:null,props:R}}return ii.Fragment=v,ii.jsx=E,ii.jsxs=E,ii}var vp;function eS(){return vp||(vp=1,jo.exports=nS()),jo.exports}var C=eS(),ko={exports:{}},ui={},Io={exports:{}},Go={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yp;function tS(){return yp||(yp=1,(function(r){function v(_,H){var O=_.length;_.push(H);n:for(;0<O;){var G=O-1>>>1,q=_[G];if(0<T(q,H))_[G]=H,_[O]=q,O=G;else break n}}function E(_){return _.length===0?null:_[0]}function o(_){if(_.length===0)return null;var H=_[0],O=_.pop();if(O!==H){_[0]=O;n:for(var G=0,q=_.length,xn=q>>>1;G<xn;){var Wn=2*(G+1)-1,Le=_[Wn],ze=Wn+1,ga=_[ze];if(0>T(Le,O))ze<q&&0>T(ga,Le)?(_[G]=ga,_[ze]=O,G=ze):(_[G]=Le,_[Wn]=O,G=Wn);else if(ze<q&&0>T(ga,O))_[G]=ga,_[ze]=O,G=ze;else break n}}return H}function T(_,H){var O=_.sortIndex-H.sortIndex;return O!==0?O:_.id-H.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var R=performance;r.unstable_now=function(){return R.now()}}else{var x=Date,U=x.now();r.unstable_now=function(){return x.now()-U}}var F=[],nn=[],On=1,k=null,w=3,bn=!1,En=!1,dn=!1,P=!1,wn=typeof setTimeout=="function"?setTimeout:null,hn=typeof clearTimeout=="function"?clearTimeout:null,Vn=typeof setImmediate<"u"?setImmediate:null;function Xn(_){for(var H=E(nn);H!==null;){if(H.callback===null)o(nn);else if(H.startTime<=_)o(nn),H.sortIndex=H.expirationTime,v(F,H);else break;H=E(nn)}}function mn(_){if(dn=!1,Xn(_),!En)if(E(F)!==null)En=!0,un||(un=!0,se());else{var H=E(nn);H!==null&&An(mn,H.startTime-_)}}var un=!1,I=-1,be=5,Mn=-1;function Ee(){return P?!0:!(r.unstable_now()-Mn<be)}function Fn(){if(P=!1,un){var _=r.unstable_now();Mn=_;var H=!0;try{n:{En=!1,dn&&(dn=!1,hn(I),I=-1),bn=!0;var O=w;try{e:{for(Xn(_),k=E(F);k!==null&&!(k.expirationTime>_&&Ee());){var G=k.callback;if(typeof G=="function"){k.callback=null,w=k.priorityLevel;var q=G(k.expirationTime<=_);if(_=r.unstable_now(),typeof q=="function"){k.callback=q,Xn(_),H=!0;break e}k===E(F)&&o(F),Xn(_)}else o(F);k=E(F)}if(k!==null)H=!0;else{var xn=E(nn);xn!==null&&An(mn,xn.startTime-_),H=!1}}break n}finally{k=null,w=O,bn=!1}H=void 0}}finally{H?se():un=!1}}}var se;if(typeof Vn=="function")se=function(){Vn(Fn)};else if(typeof MessageChannel<"u"){var ke=new MessageChannel,pt=ke.port2;ke.port1.onmessage=Fn,se=function(){pt.postMessage(null)}}else se=function(){wn(Fn,0)};function An(_,H){I=wn(function(){_(r.unstable_now())},H)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(_){_.callback=null},r.unstable_forceFrameRate=function(_){0>_||125<_?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):be=0<_?Math.floor(1e3/_):5},r.unstable_getCurrentPriorityLevel=function(){return w},r.unstable_next=function(_){switch(w){case 1:case 2:case 3:var H=3;break;default:H=w}var O=w;w=H;try{return _()}finally{w=O}},r.unstable_requestPaint=function(){P=!0},r.unstable_runWithPriority=function(_,H){switch(_){case 1:case 2:case 3:case 4:case 5:break;default:_=3}var O=w;w=_;try{return H()}finally{w=O}},r.unstable_scheduleCallback=function(_,H,O){var G=r.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?G+O:G):O=G,_){case 1:var q=-1;break;case 2:q=250;break;case 5:q=1073741823;break;case 4:q=1e4;break;default:q=5e3}return q=O+q,_={id:On++,callback:H,priorityLevel:_,startTime:O,expirationTime:q,sortIndex:-1},O>G?(_.sortIndex=O,v(nn,_),E(F)===null&&_===E(nn)&&(dn?(hn(I),I=-1):dn=!0,An(mn,O-G))):(_.sortIndex=q,v(F,_),En||bn||(En=!0,un||(un=!0,se()))),_},r.unstable_shouldYield=Ee,r.unstable_wrapCallback=function(_){var H=w;return function(){var O=w;w=H;try{return _.apply(this,arguments)}finally{w=O}}}})(Go)),Go}var bp;function aS(){return bp||(bp=1,Io.exports=tS()),Io.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ep;function lS(){if(Ep)return ui;Ep=1;var r=aS(),v=Xh(),E=Jh();function o(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function T(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function R(n){for(var e=n,t=e;t&&!t.alternate;)e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;for(;e.return;)e=e.return;return e.tag===3?n:null}function x(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function U(n){if(n.tag===31){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function F(n){if(R(n)!==n)throw Error(o(188))}function nn(n){var e=n.alternate;if(!e){if(e=R(n),e===null)throw Error(o(188));return e!==n?null:n}for(var t=n,a=e;;){var l=t.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){t=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===t)return F(l),n;if(i===a)return F(l),e;i=i.sibling}throw Error(o(188))}if(t.return!==a.return)t=l,a=i;else{for(var u=!1,c=l.child;c;){if(c===t){u=!0,t=l,a=i;break}if(c===a){u=!0,a=l,t=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===t){u=!0,t=i,a=l;break}if(c===a){u=!0,a=i,t=l;break}c=c.sibling}if(!u)throw Error(o(189))}}if(t.alternate!==a)throw Error(o(190))}if(t.tag!==3)throw Error(o(188));return t.stateNode.current===t?n:e}function On(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n;for(n=n.child;n!==null;){if(e=On(n),e!==null)return e;n=n.sibling}return null}function k(n,e,t,a,l,i){for(;n!==null;){if((n.tag===5||n.tag===27||n.tag===6)&&t(n,a,l,i)||(n.tag!==22||n.memoizedState===null)&&(e||n.tag!==5&&n.tag!==27)&&k(n.child,e,t,a,l,i))return!0;n=n.sibling}return!1}function w(n){for(n=n.return;n!==null;){if(n.tag===3||n.tag===5||n.tag===27)return n;n=n.return}return null}function bn(n){var e=!1;for(n=n.return;n!==null&&(n.tag===4&&(e=!0),!(n.tag===3||n.tag===5||n.tag===27));)n=n.return;return e}function En(n){var e=[null,null],t=w(n);return t===null||dn(e,n,t.child,{foundSelf:!1}),e}function dn(n,e,t,a){for(;t!==null;){if(t===e)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return n[1]=t,!0;n[0]=t}else if((t.tag!==22||t.memoizedState===null)&&dn(n,e,t.child,a))return!0;t=t.sibling}return!1}function P(n){switch(n.tag){case 5:case 27:case 6:return n.stateNode;case 3:return n.stateNode.containerInfo;default:throw Error(o(559))}}var wn=null,hn=null;function Vn(n,e,t){return n===t?!0:n===e?(wn=n,!0):!1}function Xn(n,e,t){return n===t?(hn=n,!1):n===e?(hn!==null&&(wn=n),!0):!1}function mn(n){if(n===null)return null;do n=n===null?null:n.return;while(n&&n.tag!==5&&n.tag!==27&&n.tag!==3);return n||null}function un(n,e,t){for(var a=0,l=n;l;l=t(l))a++;l=0;for(var i=e;i;i=t(i))l++;for(;0<a-l;)n=t(n),a--;for(;0<l-a;)e=t(e),l--;for(;a--;){if(n===e||e!==null&&n===e.alternate)return n;n=t(n),e=t(e)}return null}var I=Object.assign,be=Symbol.for("react.element"),Mn=Symbol.for("react.transitional.element"),Ee=Symbol.for("react.portal"),Fn=Symbol.for("react.fragment"),se=Symbol.for("react.strict_mode"),ke=Symbol.for("react.profiler"),pt=Symbol.for("react.consumer"),An=Symbol.for("react.context"),_=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),O=Symbol.for("react.suspense_list"),G=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),xn=Symbol.for("react.activity"),Wn=Symbol.for("react.legacy_hidden"),Le=Symbol.for("react.memo_cache_sentinel"),ze=Symbol.for("react.view_transition"),ga=Symbol.for("react.recoverable"),Jo=Symbol.iterator;function ol(n){return n===null||typeof n!="object"?null:(n=Jo&&n[Jo]||n["@@iterator"],typeof n=="function"?n:null)}var Qp=Symbol.for("react.client.reference");function ec(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===Qp?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Fn:return"Fragment";case ke:return"Profiler";case se:return"StrictMode";case H:return"Suspense";case O:return"SuspenseList";case xn:return"Activity";case ze:return"ViewTransition"}if(typeof n=="object")switch(n.$$typeof){case Ee:return"Portal";case An:return n.displayName||"Context";case pt:return(n._context.displayName||"Context")+".Consumer";case _:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case G:return e=n.displayName||null,e!==null?e:ec(n.type)||"Memo";case q:e=n._payload,n=n._init;try{return ec(n(e))}catch{}}return null}var rl=Array.isArray,D=v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W=E.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Jt={pending:!1,data:null,method:null,action:null},tc=[],ha=-1;function Ie(n){return{current:n}}function Hn(n){0>ha||(n.current=tc[ha],tc[ha]=null,ha--)}function on(n,e){ha++,tc[ha]=n.current,n.current=e}var Ge=Ie(null),fl=Ie(null),gt=Ie(null),ci=Ie(null);function si(n,e){switch(on(gt,e),on(fl,n),on(Ge,null),e.nodeType){case 9:case 11:n=(n=e.documentElement)&&(n=n.namespaceURI)?Rm(n):0;break;default:if(n=e.tagName,e=e.namespaceURI)e=Rm(e),n=Om(e,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}Hn(Ge),on(Ge,n)}function Sa(){Hn(Ge),Hn(fl),Hn(gt)}function ac(n){var e=n.memoizedState;e!==null&&(ll._currentValue=e.memoizedState,on(ci,n)),e=Ge.current;var t=Om(e,n.type);e!==t&&(on(fl,n),on(Ge,t))}function oi(n){fl.current===n&&(Hn(Ge),Hn(fl)),ci.current===n&&(Hn(ci),ll._currentValue=Jt)}var lc,Yo;function ht(n){if(lc===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);lc=e&&e[1]||"",Yo=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+lc+n+Yo}var ic=!1;function uc(n,e){if(!n||ic)return"";ic=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var b=function(){throw Error()};if(Object.defineProperty(b.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(b,[])}catch(N){var d=N}Reflect.construct(n,[],b)}else{try{b.call()}catch(N){d=N}b=!1;try{var h=Object.getOwnPropertyDescriptor(n.prototype,"props");Object.defineProperty(n.prototype,"props",{configurable:!0,set:function(){throw Error()}}),b=!0,new n}finally{b&&(h!==void 0?Object.defineProperty(n.prototype,"props",h):delete n.prototype.props)}}}else{try{throw Error()}catch(N){d=N}(b=n())&&typeof b.catch=="function"&&b.catch(function(){})}}catch(N){if(N&&d&&typeof N.stack=="string")return[N.stack,d.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var s=u.split(`
`),p=c.split(`
`);for(l=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;l<p.length&&!p[l].includes("DetermineComponentFrameRoot");)l++;if(a===s.length||l===p.length)for(a=s.length-1,l=p.length-1;1<=a&&0<=l&&s[a]!==p[l];)l--;for(;1<=a&&0<=l;a--,l--)if(s[a]!==p[l]){if(a!==1||l!==1)do if(a--,l--,0>l||s[a]!==p[l]){var S=`
`+s[a].replace(" at new "," at ");return n.displayName&&S.includes("<anonymous>")&&(S=S.replace("<anonymous>",n.displayName)),S}while(1<=a&&0<=l);break}}}finally{ic=!1,Error.prepareStackTrace=t}return(t=n?n.displayName||n.name:"")?ht(t):""}function Pp(n,e){switch(n.tag){case 26:case 27:case 5:return ht(n.type);case 16:return ht("Lazy");case 13:return n.child!==e&&e!==null?ht("Suspense Fallback"):ht("Suspense");case 19:return ht("SuspenseList");case 0:case 15:return uc(n.type,!1);case 11:return uc(n.type.render,!1);case 1:return uc(n.type,!0);case 31:return ht("Activity");case 30:return ht("ViewTransition");default:return""}}function Qo(n){try{var e="",t=null;do e+=Pp(n,t),t=n,n=n.return;while(n);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var cc=Object.prototype.hasOwnProperty,sc=r.unstable_scheduleCallback,oc=r.unstable_cancelCallback,Zp=r.unstable_shouldYield,Kp=r.unstable_requestPaint,oe=r.unstable_now,Fp=r.unstable_getCurrentPriorityLevel,Po=r.unstable_ImmediatePriority,Zo=r.unstable_UserBlockingPriority,ri=r.unstable_NormalPriority,Wp=r.unstable_LowPriority,Ko=r.unstable_IdlePriority,$p=r.log,n0=r.unstable_setDisableYieldValue,dl=null,re=null;function St(n){if(typeof $p=="function"&&n0(n),re&&typeof re.setStrictMode=="function")try{re.setStrictMode(dl,n)}catch{}}var fe=Math.clz32?Math.clz32:a0,e0=Math.log,t0=Math.LN2;function a0(n){return n>>>=0,n===0?32:31-(e0(n)/t0|0)|0}var fi=256,di=262144,mi=4194304;function Yt(n){var e=n&42;if(e!==0)return e;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&-n;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function pi(n,e,t){var a=n.pendingLanes;if(a===0)return 0;var l=0,i=n.suspendedLanes,u=n.pingedLanes;n=n.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?l=Yt(a):(u&=c,u!==0?l=Yt(u):t||(t=c&~n,t!==0&&(l=Yt(t))))):(c=a&~i,c!==0?l=Yt(c):u!==0?l=Yt(u):t||(t=a&~n,t!==0&&(l=Yt(t)))),l===0?0:e!==0&&e!==l&&(e&i)===0&&(i=l&-l,t=e&-e,i>=t||i===32&&(t&4194048)!==0)?e:l}function ml(n,e){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&e)===0}function Fo(n,e){(e&8)!==0&&(e|=e&32);var t=n.entangledLanes;if(t!==0)for(n=n.entanglements,t&=e;0<t;){var a=31-fe(t),l=1<<a;e|=n[a],t&=~l}return e}function l0(n,e){switch(n){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wo(){var n=mi;return mi<<=1,(mi&62914560)===0&&(mi=4194304),n}function rc(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function pl(n,e){n.pendingLanes|=e,e!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function i0(n,e,t,a,l,i){var u=n.pendingLanes;n.pendingLanes=t,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=t,n.entangledLanes&=t,n.errorRecoveryDisabledLanes&=t,n.shellSuspendCounter=0;var c=n.entanglements,s=n.expirationTimes,p=n.hiddenUpdates;for(t=u&~t;0<t;){var S=31-fe(t),b=1<<S;c[S]=0,s[S]=-1;var d=p[S];if(d!==null)for(p[S]=null,S=0;S<d.length;S++){var h=d[S];h!==null&&(h.lane&=-536870913)}t&=~b}a!==0&&$o(n,a,0),i!==0&&l===0&&n.tag!==0&&(n.suspendedLanes|=i&~(u&~e))}function $o(n,e,t){n.pendingLanes|=e,n.suspendedLanes&=~e;var a=31-fe(e);n.entangledLanes|=e,n.entanglements[a]=n.entanglements[a]|1073741824|t&261930}function nr(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var a=31-fe(t),l=1<<a;l&e|n[a]&e&&(n[a]|=e),t&=~l}}function er(n,e){var t=e&-e;return t=(t&42)!==0?1:fc(t),(t&(n.suspendedLanes|e))!==0?0:t}function fc(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function dc(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function tr(){var n=W.p;return n!==0?n:(n=window.event,n===void 0?32:rp(n.type))}function ar(n,e){var t=W.p;try{return W.p=n,e()}finally{W.p=t}}var $e=Math.random().toString(36).slice(2),Bn="__reactFiber$"+$e,$n="__reactProps$"+$e,va="__reactContainer$"+$e,lr="__reactEvents$"+$e,u0="__reactListeners$"+$e,c0="__reactHandles$"+$e,ir="__reactResources$"+$e,gl="__reactMarker$"+$e,gi="__reactLoad$"+$e;function hi(n){delete n[Bn],delete n[$n],delete n[u0],delete n[c0]}function Qt(n){var e;if(e=n[Bn])return e;for(var t=n.parentNode;t;){if(e=t[va]||t[Bn]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Xm(n);n!==null;){if(t=n[Bn])return t;n=Xm(n)}return e}n=t,t=n.parentNode}return null}function ya(n){if(n=n[Bn]||n[va]){var e=n.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return n}return null}function hl(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n.stateNode;throw Error(o(33))}function ba(n){var e=n[ir];return e||(e=n[ir]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ln(n){n[gl]=!0}function ur(n){n[gi]=void 0}var cr=new Set,sr={};function Pt(n,e){Ea(n,e),Ea(n+"Capture",e)}function Ea(n,e){for(sr[n]=e,n=0;n<e.length;n++)cr.add(e[n])}var s0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),or={},rr={};function o0(n){return cc.call(rr,n)?!0:cc.call(or,n)?!1:s0.test(n)?rr[n]=!0:(or[n]=!0,!1)}var K=!1;function fr(){var n=K;return K=!1,n}function Si(n,e,t){if(o0(e))if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":n.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){n.removeAttribute(e);return}}n.setAttribute(e,t)}}function vi(n,e,t){if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(e);return}n.setAttribute(e,t)}}function nt(n,e,t,a){if(a===null)n.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(t);return}n.setAttributeNS(e,t,a)}}function de(n){switch(typeof n){case"bigint":case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function dr(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function r0(n,e,t){var a=Object.getOwnPropertyDescriptor(n.constructor.prototype,e);if(!n.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,i=a.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return l.call(this)},set:function(u){t=""+u,i.call(this,u)}}),Object.defineProperty(n,e,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(u){t=""+u},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function mc(n){if(!n._valueTracker){var e=dr(n)?"checked":"value";n._valueTracker=r0(n,e,""+n[e])}}function mr(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),a="";return n&&(a=dr(n)?n.checked?"true":"false":n.value),n=a,n!==t?(e.setValue(n),!0):!1}var f0=/[\n"\\]/g;function Te(n){return n.replace(f0,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function pc(n,e,t,a,l,i,u,c){n.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?n.type=u:n.removeAttribute("type"),e!=null?u==="number"?(e===0&&n.value===""||n.value!=e)&&(n.value=""+de(e)):n.value!==""+de(e)&&(n.value=""+de(e)):u!=="submit"&&u!=="reset"||n.removeAttribute("value"),e!=null?u==="number"&&n.value==e?gc(n,de(n.value)):gc(n,de(e)):t!=null?gc(n,de(t)):a!=null&&n.removeAttribute("value"),l==null&&i!=null&&(n.defaultChecked=!!i),l!=null&&(n.checked=l&&typeof l!="function"&&typeof l!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?n.name=""+de(c):n.removeAttribute("name")}function pr(n,e,t,a,l,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(n.type=i),e!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){mc(n);return}t=t!=null?""+de(t):"",e=e!=null?""+de(e):t,c||e===n.value||(n.value=e),n.defaultValue=e}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,n.checked=c?n.checked:!!a,n.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(n.name=u),mc(n)}function gc(n,e){n.defaultValue!==""+e&&(n.defaultValue=""+e)}function Ta(n,e,t,a){if(n=n.options,e){e={};for(var l=0;l<t.length;l++)e["$"+t[l]]=!0;for(t=0;t<n.length;t++)l=e.hasOwnProperty("$"+n[t].value),n[t].selected!==l&&(n[t].selected=l),l&&a&&(n[t].defaultSelected=!0)}else{for(t=""+de(t),e=null,l=0;l<n.length;l++){if(n[l].value===t){n[l].selected=!0,a&&(n[l].defaultSelected=!0);return}e!==null||n[l].disabled||(e=n[l])}e!==null&&(e.selected=!0)}}function gr(n,e,t){if(e!=null&&(e=""+de(e),e!==n.value&&(n.value=e),t==null)){n.defaultValue!==e&&(n.defaultValue=e);return}n.defaultValue=t!=null?""+de(t):""}function hr(n,e,t,a){if(e==null){if(a!=null){if(t!=null)throw Error(o(92));if(rl(a)){if(1<a.length)throw Error(o(93));a=a[0]}t=a}t==null&&(t=""),e=t}t=de(e),n.defaultValue=t,a=n.textContent,a===t&&a!==""&&a!==null&&(n.value=a),mc(n)}function Ca(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var d0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Sr(n,e,t){var a=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?n.setProperty(e,""):e==="float"?n.cssFloat="":n[e]="":a?n.setProperty(e,t):typeof t!="number"||t===0||d0.has(e)?e==="float"?n.cssFloat=t:n[e]=(""+t).trim():n[e]=t+"px"}function vr(n,e,t){if(e!=null&&typeof e!="object")throw Error(o(62));if(n=n.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?n.setProperty(a,""):a==="float"?n.cssFloat="":n[a]="",K=!0);for(var l in e)a=e[l],e.hasOwnProperty(l)&&t[l]!==a&&(Sr(n,l,a),K=!0)}else for(var i in e)e.hasOwnProperty(i)&&Sr(n,i,e[i])}function hc(n){if(n.indexOf("-")===-1)return!1;switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var m0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),p0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function yi(n){return p0.test(""+n)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":n}function qe(){}var Sc=null;function vc(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Na=null,_a=null;function yr(n){var e=ya(n);if(e&&(n=e.stateNode)){var t=n[$n]||null;n:switch(n=e.stateNode,e.type){case"input":if(pc(n,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Te(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var a=t[e];if(a!==n&&a.form===n.form){var l=a[$n]||null;if(!l)throw Error(o(90));pc(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<t.length;e++)a=t[e],a.form===n.form&&mr(a)}break n;case"textarea":gr(n,t.value,t.defaultValue);break n;case"select":e=t.value,e!=null&&Ta(n,!!t.multiple,e,!1)}}}var yc=!1;function br(n,e,t){if(yc)return n(e,t);yc=!0;try{var a=n(e);return a}finally{if(yc=!1,(Na!==null||_a!==null)&&(yu(),Na&&(e=Na,n=_a,_a=Na=null,yr(e),n)))for(e=0;e<n.length;e++)yr(n[e])}}function Sl(n,e){var t=n.stateNode;if(t===null)return null;var a=t[$n]||null;if(a===null)return null;t=a[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(n=n.type,a=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!a;break n;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(o(231,e,typeof t));return t}var et=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bc=!1;if(et)try{var vl={};Object.defineProperty(vl,"passive",{get:function(){bc=!0}}),window.addEventListener("test",vl,vl),window.removeEventListener("test",vl,vl)}catch{bc=!1}var vt=null,Ec=null,bi=null;function Er(){if(bi)return bi;var n,e=Ec,t=e.length,a,l="value"in vt?vt.value:vt.textContent,i=l.length;for(n=0;n<t&&e[n]===l[n];n++);var u=t-n;for(a=1;a<=u&&e[t-a]===l[i-a];a++);return bi=l.slice(n,1<a?1-a:void 0)}function Ei(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Ti(){return!0}function Tr(){return!1}function Yn(n){function e(t,a,l,i,u){this._reactName=t,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in n)n.hasOwnProperty(c)&&(t=n[c],this[c]=t?t(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ti:Tr,this.isPropagationStopped=Tr,this}return I(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ti)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ti)},persist:function(){},isPersistent:Ti}),e}var yt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ci=Yn(yt),yl=I({},yt,{view:0,detail:0}),g0=Yn(yl),Tc,Cc,bl,Ni=I({},yl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_c,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==bl&&(bl&&n.type==="mousemove"?(Tc=n.screenX-bl.screenX,Cc=n.screenY-bl.screenY):Cc=Tc=0,bl=n),Tc)},movementY:function(n){return"movementY"in n?n.movementY:Cc}}),Cr=Yn(Ni),h0=I({},Ni,{dataTransfer:0}),S0=Yn(h0),v0=I({},yl,{relatedTarget:0}),Nc=Yn(v0),y0=I({},yt,{animationName:0,elapsedTime:0,pseudoElement:0}),b0=Yn(y0),E0=I({},yt,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),T0=Yn(E0),C0=I({},yt,{data:0}),Nr=Yn(C0),N0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},R0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function O0(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=R0[n])?!!e[n]:!1}function _c(){return O0}var M0=I({},yl,{key:function(n){if(n.key){var e=N0[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Ei(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?_0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_c,charCode:function(n){return n.type==="keypress"?Ei(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ei(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),A0=Yn(M0),x0=I({},Ni,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_r=Yn(x0),L0=I({},yt,{submitter:0}),z0=Yn(L0),D0=I({},yl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_c}),U0=Yn(D0),w0=I({},yt,{propertyName:0,elapsedTime:0,pseudoElement:0}),H0=Yn(w0),B0=I({},Ni,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),j0=Yn(B0),k0=I({},yt,{newState:0,oldState:0,source:0}),I0=Yn(k0),G0=[9,13,27,32],Rc=et&&"CompositionEvent"in window,El=null;et&&"documentMode"in document&&(El=document.documentMode);var q0=et&&"TextEvent"in window&&!El,Rr=et&&(!Rc||El&&8<El&&11>=El),Or=" ",Mr=!1;function Ar(n,e){switch(n){case"keyup":return G0.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xr(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ra=!1;function V0(n,e){switch(n){case"compositionend":return xr(e);case"keypress":return e.which!==32?null:(Mr=!0,Or);case"textInput":return n=e.data,n===Or&&Mr?null:n;default:return null}}function X0(n,e){if(Ra)return n==="compositionend"||!Rc&&Ar(n,e)?(n=Er(),bi=Ec=vt=null,Ra=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Rr&&e.locale!=="ko"?null:e.data;default:return null}}var J0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lr(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!J0[n.type]:e==="textarea"}function zr(n,e,t,a){Na?_a?_a.push(a):_a=[a]:Na=a,e=_u(e,"onChange"),0<e.length&&(t=new Ci("onChange","change",null,t,a),n.push({event:t,listeners:e}))}var Tl=null,Cl=null;function Y0(n){bm(n,0)}function _i(n){var e=hl(n);if(mr(e))return n}function Dr(n,e){if(n==="change")return e}var Ur=!1;if(et){var Oc;if(et){var Mc="oninput"in document;if(!Mc){var wr=document.createElement("div");wr.setAttribute("oninput","return;"),Mc=typeof wr.oninput=="function"}Oc=Mc}else Oc=!1;Ur=Oc&&(!document.documentMode||9<document.documentMode)}function Hr(){Tl&&(Tl.detachEvent("onpropertychange",Br),Cl=Tl=null)}function Br(n){if(n.propertyName==="value"&&_i(Cl)){var e=[];zr(e,Cl,n,vc(n)),br(Y0,e)}}function Q0(n,e,t){n==="focusin"?(Hr(),Tl=e,Cl=t,Tl.attachEvent("onpropertychange",Br)):n==="focusout"&&Hr()}function P0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return _i(Cl)}function Z0(n,e){if(n==="click")return _i(e)}function K0(n,e){if(n==="input"||n==="change")return _i(e)}function F0(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var me=typeof Object.is=="function"?Object.is:F0;function Nl(n,e){if(me(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),a=Object.keys(e);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var l=t[a];if(!cc.call(e,l)||!me(n[l],e[l]))return!1}return!0}function Ac(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function jr(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function kr(n,e){var t=jr(n);n=0;for(var a;t;){if(t.nodeType===3){if(a=n+t.textContent.length,n<=e&&a>=e)return{node:t,offset:e-n};n=a}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=jr(t)}}function Ir(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Ir(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Gr(n){n=n!=null&&n.ownerDocument!=null&&n.ownerDocument.defaultView!=null?n.ownerDocument.defaultView:window;for(var e=Ac(n.document);e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Ac(n.document)}return e}function xc(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}var W0=et&&"documentMode"in document&&11>=document.documentMode,Oa=null,Lc=null,_l=null,zc=!1;function qr(n,e,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;zc||Oa==null||Oa!==Ac(a)||(a=Oa,"selectionStart"in a&&xc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),_l&&Nl(_l,a)||(_l=a,a=_u(Lc,"onSelect"),0<a.length&&(e=new Ci("onSelect","select",null,e,t),n.push({event:e,listeners:a}),e.target=Oa)))}function Zt(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Ma={animationend:Zt("Animation","AnimationEnd"),animationiteration:Zt("Animation","AnimationIteration"),animationstart:Zt("Animation","AnimationStart"),transitionrun:Zt("Transition","TransitionRun"),transitionstart:Zt("Transition","TransitionStart"),transitioncancel:Zt("Transition","TransitionCancel"),transitionend:Zt("Transition","TransitionEnd")},Dc={},Vr={};et&&(Vr=document.createElement("div").style,"AnimationEvent"in window||(delete Ma.animationend.animation,delete Ma.animationiteration.animation,delete Ma.animationstart.animation),"TransitionEvent"in window||delete Ma.transitionend.transition);function Kt(n){if(Dc[n])return Dc[n];if(!Ma[n])return n;var e=Ma[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Vr)return Dc[n]=e[t];return n}var Xr=Kt("animationend"),Jr=Kt("animationiteration"),Yr=Kt("animationstart"),$0=Kt("transitionrun"),ng=Kt("transitionstart"),eg=Kt("transitioncancel"),Qr=Kt("transitionend"),Pr=new Map,Uc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Uc.push("scrollEnd");function De(n,e){Pr.set(n,e),Pt(e,[n])}var tg=0;function tt(n,e){if(n.name!=null&&n.name!=="auto")return n.name;if(e.autoName!==null)return e.autoName;n=Be.identifierPrefix;var t=tg++;return n="_"+n+"t_"+t.toString(32)+"_",e.autoName=n}function Zr(n){if(n==null||typeof n=="string")return n;var e=null,t=Pa;if(t!==null)for(var a=0;a<t.length;a++){var l=n[t[a]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??n.default}function at(n,e){return n=Zr(n),e=Zr(e),e==null?n==="auto"?null:n:e==="auto"?null:e}var Ri=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},Ce=[],Aa=0,wc=0;function Oi(){for(var n=Aa,e=wc=Aa=0;e<n;){var t=Ce[e];Ce[e++]=null;var a=Ce[e];Ce[e++]=null;var l=Ce[e];Ce[e++]=null;var i=Ce[e];if(Ce[e++]=null,a!==null&&l!==null){var u=a.pending;u===null?l.next=l:(l.next=u.next,u.next=l),a.pending=l}i!==0&&Kr(t,l,i)}}function Mi(n,e,t,a){Ce[Aa++]=n,Ce[Aa++]=e,Ce[Aa++]=t,Ce[Aa++]=a,wc|=a,n.lanes|=a,n=n.alternate,n!==null&&(n.lanes|=a)}function Hc(n,e,t,a){return Mi(n,e,t,a),Ai(n)}function Ft(n,e){return Mi(n,null,null,e),Ai(n)}function Kr(n,e,t){n.lanes|=t;var a=n.alternate;a!==null&&(a.lanes|=t);for(var l=!1,i=n.return;i!==null;)i.childLanes|=t,a=i.alternate,a!==null&&(a.childLanes|=t),i.tag===22&&(n=i.stateNode,n===null||n._visibility&1||(l=!0)),n=i,i=i.return;return n.tag===3?(i=n.stateNode,l&&e!==null&&(l=31-fe(t),n=i.hiddenUpdates,a=n[l],a===null?n[l]=[e]:a.push(e),e.lane=t|536870912),i):null}function Ai(n){if(50<Ql)throw Ql=0,vu=null,Error(o(185));for(var e=n.return;e!==null;)n=e,e=n.return;return n.tag===3?n.stateNode:null}var xa={};function ag(n,e,t,a){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ne(n,e,t,a){return new ag(n,e,t,a)}function Bc(n){return n=n.prototype,!(!n||!n.isReactComponent)}function lt(n,e){var t=n.alternate;return t===null?(t=ne(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&1206910976,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t.refCleanup=n.refCleanup,t}function Fr(n,e){n.flags&=1206910978;var t=n.alternate;return t===null?(n.childLanes=0,n.lanes=e,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,n.type=t.type,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n}function xi(n,e,t,a,l,i){var u=0;if(a=n,typeof a=="function")Bc(a)&&(u=1);else if(typeof a=="string")u=Lh(n,t,Ge.current)?26:n==="html"||n==="head"||n==="body"?27:5;else n:switch(a){case xn:return n=ne(31,t,e,l),n.elementType=xn,n.lanes=i,n;case Fn:return Wt(t.children,l,i,e);case se:u=8,l|=24;break;case ke:return n=ne(12,t,e,l|2),n.elementType=ke,n.lanes=i,n;case H:return n=ne(13,t,e,l),n.elementType=H,n.lanes=i,n;case O:return n=ne(19,t,e,l),n.elementType=O,n.lanes=i,n;case Wn:case ze:return n=l|32,n=ne(30,t,e,n),n.elementType=ze,n.lanes=i,n.stateNode={autoName:null,paired:null,clones:null,ref:null},n;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case An:u=10;break n;case pt:u=9;break n;case _:u=11;break n;case G:u=14;break n;case q:u=16,a=null;break n}u=29,t=Error(o(130,n===null?"null":typeof n,"")),a=null}return e=ne(u,t,e,l),e.elementType=n,e.type=a,e.lanes=i,e}function Wt(n,e,t,a){return n=ne(7,n,a,e),n.lanes=t,n}function jc(n,e,t){return n=ne(6,n,null,e),n.lanes=t,n}function Wr(n){var e=ne(18,null,null,0);return e.stateNode=n,e}function kc(n,e,t){return e=ne(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}var $r=new WeakMap;function Ne(n,e){if(typeof n=="object"&&n!==null){var t=$r.get(n);return t!==void 0?t:(e={value:n,source:e,stack:Qo(e)},$r.set(n,e),e)}return{value:n,source:e,stack:Qo(e)}}var La=[],za=0,Li=null,Rl=0,_e=[],Re=0,bt=null,Ve=1,Xe="";function it(n,e){La[za++]=Rl,La[za++]=Li,Li=n,Rl=e}function nf(n,e,t){_e[Re++]=Ve,_e[Re++]=Xe,_e[Re++]=bt,bt=n;var a=Ve;n=Xe;var l=32-fe(a)-1;a&=~(1<<l),t+=1;var i=32-fe(e)+l;if(30<i){var u=l-l%5;i=(a&(1<<u)-1).toString(32),a>>=u,l-=u,Ve=1<<32-fe(e)+l|t<<l|a,Xe=i+n}else Ve=1<<i|t<<l|a,Xe=n}function zi(n){n.return!==null&&(it(n,1),nf(n,1,0))}function Ic(n){for(;n===Li;)Li=La[--za],La[za]=null,Rl=La[--za],La[za]=null;for(;n===bt;)bt=_e[--Re],_e[Re]=null,Xe=_e[--Re],_e[Re]=null,Ve=_e[--Re],_e[Re]=null}function ef(n,e){_e[Re++]=Ve,_e[Re++]=Xe,_e[Re++]=bt,Ve=e.id,Xe=e.overflow,bt=n}var zn=null,rn=null,V=!1,Et=null,Oe=!1,Gc=Error(o(519));function Tt(n){var e=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ol(Ne(e,n)),Gc}function tf(n){var e=n.stateNode,t=n.type,a=n.memoizedProps;switch(e[Bn]=n,e[$n]=a,t){case"dialog":J("cancel",e),J("close",e);break;case"iframe":case"object":case"embed":J("load",e);break;case"video":case"audio":for(t=0;t<Zl.length;t++)J(Zl[t],e);break;case"source":J("error",e);break;case"img":case"image":case"link":J("error",e),J("load",e);break;case"details":J("toggle",e);break;case"input":J("invalid",e),pr(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":J("invalid",e);break;case"textarea":J("invalid",e),hr(e,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||a.suppressHydrationWarning===!0||Nm(e.textContent,t)?(a.popover!=null&&(J("beforetoggle",e),J("toggle",e)),a.onScroll!=null&&J("scroll",e),a.onScrollEnd!=null&&J("scrollend",e),a.onClick!=null&&(e.onclick=qe),e=!0):e=!1,e||Tt(n,!0)}function Di(n){for(zn=n.return;zn;)switch(zn.tag){case 5:case 31:case 13:Oe=!1;return;case 27:case 3:Oe=!0;return;default:zn=zn.return}}function Da(n){if(n!==zn)return!1;if(!V)return Di(n),V=!0,!1;var e=n.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=n.type,t=!(t!=="form"&&t!=="button")||vo(n.type,n.memoizedProps)),t=!t),t&&rn&&Tt(n),Di(n),e===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(317));rn=Vm(n)}else if(e===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(317));rn=Vm(n)}else e===27?(e=rn,jt(n.type)?(n=Oo,Oo=null,rn=n):rn=e):rn=zn?Ae(n.stateNode.nextSibling):null;return!0}function $t(){rn=zn=null,V=!1}function qc(){var n=Et;return n!==null&&(ae===null?ae=n:ae.push.apply(ae,n),Et=null),n}function Ol(n){Et===null?Et=[n]:Et.push(n)}var Vc=Ie(null),na=null,ut=null;function Ct(n,e,t){on(Vc,e._currentValue),e._currentValue=t}function ct(n){n._currentValue=Vc.current,Hn(Vc)}function Ui(n,e,t){for(;n!==null;){var a=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),n===t)break;n=n.return}}function Xc(n,e,t,a){var l=n.child;for(l!==null&&(l.return=n);l!==null;){var i=l.dependencies;if(i!==null){var u=l.child;i=i.firstContext;n:for(;i!==null;){var c=i;i=l;for(var s=0;s<e.length;s++)if(c.context===e[s]){i.lanes|=t,c=i.alternate,c!==null&&(c.lanes|=t),Ui(i.return,t,n),a||(u=null);break n}i=c.next}}else if(l.tag===18){if(u=l.return,u===null)throw Error(o(341));u.lanes|=t,i=u.alternate,i!==null&&(i.lanes|=t),Ui(u,t,n),u=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=t,u=l.alternate,u!==null&&(u.lanes|=t),Ui(l.return,t,n),u=l.child,u=u!==null?u.sibling:null):u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===n){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}}function ea(n,e,t,a){n=null;for(var l=e,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var u=l.alternate;if(u===null)throw Error(o(387));if(u=u.memoizedProps,u!==null){var c=l.type;me(l.pendingProps.value,u.value)||(n!==null?n.push(c):n=[c])}}else if(l===ci.current){if(u=l.alternate,u===null)throw Error(o(387));u.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(n!==null?n.push(ll):n=[ll])}l=l.return}return n!==null&&Xc(e,n,t,a),e.flags|=262144,n!==null}function wi(n){for(n=n.firstContext;n!==null;){if(!me(n.context._currentValue,n.memoizedValue))return!0;n=n.next}return!1}function ta(n){na=n,ut=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function jn(n){return af(na,n)}function Hi(n,e){return na===null&&ta(n),af(n,e)}function af(n,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},ut===null){if(n===null)throw Error(o(308));ut=e,n.dependencies={lanes:0,firstContext:e},n.flags|=524288}else ut=ut.next=e;return t}var lg=typeof AbortController<"u"?AbortController:function(){var n=[],e=this.signal={aborted:!1,addEventListener:function(t,a){n.push(a)}};this.abort=function(){e.aborted=!0,n.forEach(function(t){return t()})}},ig=r.unstable_scheduleCallback,ug=r.unstable_NormalPriority,Tn={$$typeof:An,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Jc(){return{controller:new lg,data:new Map,refCount:0}}function Ml(n){n.refCount--,n.refCount===0&&ig(ug,function(){n.controller.abort()})}function lf(n,e){if((n.pendingLanes&4194048)!==0){var t=n.transitionTypes;for(t===null&&(t=n.transitionTypes=[]),n=0;n<e.length;n++){var a=e[n];t.indexOf(a)===-1&&t.push(a)}}}var Al=null;function cg(n){var e=n.transitionTypes;return n.transitionTypes=null,e}var xl=null,Yc=0,aa=0,Ua=null;function sg(n,e){if(xl===null){var t=xl=[];Yc=0,aa=so(),Ua={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Yc++,e.then(uf,uf),e}function uf(){if(--Yc===0&&(Al=null,xl!==null)){Ua!==null&&(Ua.status="fulfilled");var n=xl;xl=null,aa=0,Ua=null;for(var e=0;e<n.length;e++)(0,n[e])()}}function og(n,e){var t=[],a={status:"pending",value:null,reason:null,then:function(l){t.push(l)}};return n.then(function(){a.status="fulfilled",a.value=e;for(var l=0;l<t.length;l++)(0,t[l])(e)},function(l){for(a.status="rejected",a.reason=l,l=0;l<t.length;l++)(0,t[l])(void 0)}),a}var cf=D.S;D.S=function(n,e){if($d=oe(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&sg(n,e),Al!==null)for(var t=Wa;t!==null;)lf(t,Al),t=t.next;if(t=n.types,t!==null){for(var a=Wa;a!==null;)lf(a,t),a=a.next;if(aa!==0){a=Al,a===null&&(a=Al=[]);for(var l=0;l<t.length;l++){var i=t[l];a.indexOf(i)===-1&&a.push(i)}}}cf!==null&&cf(n,e)};var la=Ie(null);function Qc(){var n=la.current;return n!==null?n:sn.pooledCache}function Bi(n,e){e===null?on(la,la.current):on(la,e.pool)}function sf(){var n=Qc();return n===null?null:{parent:Tn._currentValue,pool:n}}var wa=Error(o(460)),Pc=Error(o(474)),ji=Error(o(542)),ki={then:function(){}};function of(n){return n=n.status,n==="fulfilled"||n==="rejected"}function rf(n,e,t){switch(t=n[t],t===void 0?n.push(e):t!==e&&(e.then(qe,qe),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,df(n),n===void 0&&!("reason"in e)?Error(o(600)):n;default:if(typeof e.status=="string")e.then(qe,qe);else{if(n=sn,n!==null&&100<n.shellSuspendCounter)throw Error(o(482));n=e,n.status="pending",n.then(function(a){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=a}},function(a){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,df(n),n}throw ua=e,wa}}function ia(n){try{var e=n._init;return e(n._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(ua=t,wa):t}}var ua=null;function ff(){if(ua===null)throw Error(o(459));var n=ua;return ua=null,n}function df(n){if(n===wa||n===ji)throw Error(o(483))}var Ha=null,Ll=0;function Ii(n){var e=Ll;return Ll+=1,Ha===null&&(Ha=[]),rf(Ha,n,e)}function Nt(n,e){e=e.props.ref,n.ref=e!==void 0?e:null}function Gi(n,e){throw e.$$typeof===be?Error(o(525)):(n=Object.prototype.toString.call(e),Error(o(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)))}function mf(n){function e(m,f){if(n){var g=m.deletions;g===null?(m.deletions=[f],m.flags|=16):g.push(f)}}function t(m,f){if(!n)return null;for(;f!==null;)e(m,f),f=f.sibling;return null}function a(m){for(var f=new Map;m!==null;)m.key===null?f.set(m.index,m):f.set(m.key,m),m=m.sibling;return f}function l(m,f){return m=lt(m,f),m.index=0,m.sibling=null,m}function i(m,f,g){return m.index=g,n?(g=m.alternate,g!==null?(g=g.index,g<f?(m.flags|=2,f):g):(m.flags|=134217730,f)):(m.flags|=1048576,f)}function u(m){return n&&m.alternate===null&&(m.flags|=134217730),m}function c(m,f,g,y){return f===null||f.tag!==6?(f=jc(g,m.mode,y),f.return=m,f):(f=l(f,g),f.return=m,f)}function s(m,f,g,y){var M=g.type;return M===Fn?(m=S(m,f,g.props.children,y,g.key),Nt(m,g),m):f!==null&&(f.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===q&&ia(M)===f.type)?(f=l(f,g.props),Nt(f,g),f.return=m,f):(f=xi(g.type,g.key,g.props,null,m.mode,y),Nt(f,g),f.return=m,f)}function p(m,f,g,y){return f===null||f.tag!==4||f.stateNode.containerInfo!==g.containerInfo||f.stateNode.implementation!==g.implementation?(f=kc(g,m.mode,y),f.return=m,f):(f=l(f,g.children||[]),f.return=m,f)}function S(m,f,g,y,M){return f===null||f.tag!==7?(f=Wt(g,m.mode,y,M),f.return=m,f):(f=l(f,g),f.return=m,f)}function b(m,f,g){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=jc(""+f,m.mode,g),f.return=m,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Mn:return g=xi(f.type,f.key,f.props,null,m.mode,g),Nt(g,f),g.return=m,g;case Ee:return f=kc(f,m.mode,g),f.return=m,f;case q:return f=ia(f),b(m,f,g)}if(rl(f)||ol(f))return f=Wt(f,m.mode,g,null),f.return=m,f;if(typeof f.then=="function")return b(m,Ii(f),g);if(f.$$typeof===An)return b(m,Hi(m,f),g);Gi(m,f)}return null}function d(m,f,g,y){var M=f!==null?f.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return M!==null?null:c(m,f,""+g,y);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Mn:return g.key===M?s(m,f,g,y):null;case Ee:return g.key===M?p(m,f,g,y):null;case q:return g=ia(g),d(m,f,g,y)}if(rl(g)||ol(g))return M!==null?null:S(m,f,g,y,null);if(typeof g.then=="function")return d(m,f,Ii(g),y);if(g.$$typeof===An)return d(m,f,Hi(m,g),y);Gi(m,g)}return null}function h(m,f,g,y,M){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return m=m.get(g)||null,c(f,m,""+y,M);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Mn:return m=m.get(y.key===null?g:y.key)||null,s(f,m,y,M);case Ee:return m=m.get(y.key===null?g:y.key)||null,p(f,m,y,M);case q:return y=ia(y),h(m,f,g,y,M)}if(rl(y)||ol(y))return m=m.get(g)||null,S(f,m,y,M,null);if(typeof y.then=="function")return h(m,f,g,Ii(y),M);if(y.$$typeof===An)return h(m,f,g,Hi(f,y),M);Gi(f,y)}return null}function N(m,f,g,y){for(var M=null,Q=null,L=f,z=f=0,_n=null;L!==null&&z<g.length;z++){L.index>z?(_n=L,L=null):_n=L.sibling;var Z=d(m,L,g[z],y);if(Z===null){L===null&&(L=_n);break}n&&L&&Z.alternate===null&&e(m,L),f=i(Z,f,z),Q===null?M=Z:Q.sibling=Z,Q=Z,L=_n}if(z===g.length)return t(m,L),V&&it(m,z),M;if(L===null){for(;z<g.length;z++)L=b(m,g[z],y),L!==null&&(f=i(L,f,z),Q===null?M=L:Q.sibling=L,Q=L);return V&&it(m,z),M}for(L=a(L);z<g.length;z++)_n=h(L,m,z,g[z],y),_n!==null&&(n&&(Z=_n.alternate,Z!==null&&L.delete(Z.key===null?z:Z.key)),f=i(_n,f,z),Q===null?M=_n:Q.sibling=_n,Q=_n);return n&&L.forEach(function(Vt){return e(m,Vt)}),V&&it(m,z),M}function A(m,f,g,y){if(g==null)throw Error(o(151));for(var M=null,Q=null,L=f,z=f=0,_n=null,Z=g.next();L!==null&&!Z.done;z++,Z=g.next()){L.index>z?(_n=L,L=null):_n=L.sibling;var Vt=d(m,L,Z.value,y);if(Vt===null){L===null&&(L=_n);break}n&&L&&Vt.alternate===null&&e(m,L),f=i(Vt,f,z),Q===null?M=Vt:Q.sibling=Vt,Q=Vt,L=_n}if(Z.done)return t(m,L),V&&it(m,z),M;if(L===null){for(;!Z.done;z++,Z=g.next())Z=b(m,Z.value,y),Z!==null&&(f=i(Z,f,z),Q===null?M=Z:Q.sibling=Z,Q=Z);return V&&it(m,z),M}for(L=a(L);!Z.done;z++,Z=g.next())Z=h(L,m,z,Z.value,y),Z!==null&&(n&&(_n=Z.alternate,_n!==null&&L.delete(_n.key===null?z:_n.key)),f=i(Z,f,z),Q===null?M=Z:Q.sibling=Z,Q=Z);return n&&L.forEach(function(Vh){return e(m,Vh)}),V&&it(m,z),M}function j(m,f,g,y){if(typeof g=="object"&&g!==null&&g.type===Fn&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Mn:n:{for(var M=g.key;f!==null;){if(f.key===M){if(M=g.type,M===Fn){if(f.tag===7){t(m,f.sibling),y=l(f,g.props.children),Nt(y,g),y.return=m,m=y;break n}}else if(f.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===q&&ia(M)===f.type){t(m,f.sibling),y=l(f,g.props),Nt(y,g),y.return=m,m=y;break n}t(m,f);break}else e(m,f);f=f.sibling}g.type===Fn?(y=Wt(g.props.children,m.mode,y,g.key),Nt(y,g),y.return=m,m=y):(y=xi(g.type,g.key,g.props,null,m.mode,y),Nt(y,g),y.return=m,m=y)}return u(m);case Ee:n:{for(M=g.key;f!==null;){if(f.key===M)if(f.tag===4&&f.stateNode.containerInfo===g.containerInfo&&f.stateNode.implementation===g.implementation){t(m,f.sibling),y=l(f,g.children||[]),y.return=m,m=y;break n}else{t(m,f);break}else e(m,f);f=f.sibling}y=kc(g,m.mode,y),y.return=m,m=y}return u(m);case q:return g=ia(g),j(m,f,g,y)}if(rl(g))return N(m,f,g,y);if(ol(g)){if(M=ol(g),typeof M!="function")throw Error(o(150));return g=M.call(g),A(m,f,g,y)}if(typeof g.then=="function")return j(m,f,Ii(g),y);if(g.$$typeof===An)return j(m,f,Hi(m,g),y);Gi(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,f!==null&&f.tag===6?(t(m,f.sibling),y=l(f,g),y.return=m,m=y):(t(m,f),y=jc(g,m.mode,y),y.return=m,m=y),u(m)):t(m,f)}return function(m,f,g,y){try{Ll=0;var M=j(m,f,g,y);return Ha=null,M}catch(L){if(L===wa||L===ji)throw L;var Q=ne(29,L,null,m.mode);return Q.lanes=y,Q.return=m,Q}finally{}}}var ca=mf(!0),pf=mf(!1),_t=!1;function Zc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Kc(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function Rt(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function Ot(n,e,t){var a=n.updateQueue;if(a===null)return null;if(a=a.shared,($&2)!==0){var l=a.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),a.pending=e,e=Ai(n),Kr(n,null,t),e}return Mi(n,a,e,t),Ai(n)}function zl(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var a=e.lanes;a&=n.pendingLanes,t|=a,e.lanes=t,nr(n,t)}}function Fc(n,e){var t=n.updateQueue,a=n.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var l=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var u={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?l=i=u:i=i.next=u,t=t.next}while(t!==null);i===null?l=i=e:i=i.next=e}else l=i=e;t={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}var Wc=!1;function Dl(){if(Wc){var n=Ua;if(n!==null)throw n}}function Ul(n,e,t,a){Wc=!1;var l=n.updateQueue;_t=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var s=c,p=s.next;s.next=null,u===null?i=p:u.next=p,u=s;var S=n.alternate;S!==null&&(S=S.updateQueue,c=S.lastBaseUpdate,c!==u&&(c===null?S.firstBaseUpdate=p:c.next=p,S.lastBaseUpdate=s))}if(i!==null){var b=l.baseState;u=0,S=p=s=null,c=i;do{var d=c.lane&-536870913,h=d!==c.lane;if(h?(Y&d)===d:(a&d)===d){d!==0&&d===aa&&(Wc=!0),S!==null&&(S=S.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});n:{var N=n,A=c;d=e;var j=t;switch(A.tag){case 1:if(N=A.payload,typeof N=="function"){b=N.call(j,b,d);break n}b=N;break n;case 3:N.flags=N.flags&-65537|128;case 0:if(N=A.payload,d=typeof N=="function"?N.call(j,b,d):N,d==null)break n;b=I({},b,d);break n;case 2:_t=!0}}d=c.callback,d!==null&&(n.flags|=64,h&&(n.flags|=8192),h=l.callbacks,h===null?l.callbacks=[d]:h.push(d))}else h={lane:d,tag:c.tag,payload:c.payload,callback:c.callback,next:null},S===null?(p=S=h,s=b):S=S.next=h,u|=d;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;h=c,c=h.next,h.next=null,l.lastBaseUpdate=h,l.shared.pending=null}}while(!0);S===null&&(s=b),l.baseState=s,l.firstBaseUpdate=p,l.lastBaseUpdate=S,i===null&&(l.shared.lanes=0),Ut|=u,n.lanes=u,n.memoizedState=b}}function gf(n,e){if(typeof n!="function")throw Error(o(191,n));n.call(e)}function hf(n,e){var t=n.callbacks;if(t!==null)for(n.callbacks=null,n=0;n<t.length;n++)gf(t[n],e)}var Mt=Ie(null),qi=Ie(0);function Sf(n,e){n=dt,on(qi,n),on(Mt,e),dt=n|e.baseLanes}function $c(){on(qi,dt),on(Mt,Mt.current)}function ns(){dt=qi.current,Hn(Mt),Hn(qi)}var kn=Ie(null),Jn=null;function At(n){var e=n.alternate;on(In,In.current&1),on(kn,n),Jn===null&&(e===null||Mt.current!==null||e.memoizedState!==null)&&(Jn=n)}function es(n){on(In,In.current),on(kn,n),Jn===null&&(Jn=n)}function vf(n){n.tag===22?(on(In,In.current),on(kn,n),Jn===null&&(Jn=n)):xt()}function xt(){on(In,In.current),on(kn,kn.current)}function pe(n){Hn(kn),Jn===n&&(Jn=null),Hn(In)}var In=Ie(0);function wl(n,e){on(kn,kn.current),on(In,e)}function ts(n){Hn(In),Hn(kn),Jn===n&&(Jn=null)}function Vi(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||_o(t)||Ro(t)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var st=0,B=null,cn=null,Cn=null,Xi=!1,Ba=!1,sa=!1,Ji=0,Hl=0,ja=null,rg=0;function Sn(){throw Error(o(321))}function as(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!me(n[t],e[t]))return!1;return!0}function ls(n,e,t,a,l,i){return st=i,B=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,D.H=n===null||n.memoizedState===null?ed:td,sa=!1,i=t(a,l),sa=!1,Ba&&(i=bf(e,t,a,l)),yf(n),i}function yf(n){D.H=Wi;var e=cn!==null&&cn.next!==null;if(st=0,Cn=cn=B=null,Xi=!1,Hl=0,ja=null,e)throw Error(o(300));n===null||Nn||(n=n.dependencies,n!==null&&wi(n)&&(Nn=!0))}function bf(n,e,t,a){B=n;var l=0;do{if(Ba&&(ja=null),Hl=0,Ba=!1,25<=l)throw Error(o(301));if(l+=1,Cn=cn=null,n.updateQueue!=null){var i=n.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}D.H=vg,i=e(t,a)}while(Ba);return i}function fg(){var n=D.H,e=n.useState()[0];return e=typeof e.then=="function"?Bl(e):e,n=n.useState()[0],(cn!==null?cn.memoizedState:null)!==n&&(B.flags|=1024),e}function is(){var n=Ji!==0;return Ji=0,n}function us(n,e,t){e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~t}function cs(n){if(Xi){for(n=n.memoizedState;n!==null;){var e=n.queue;e!==null&&(e.pending=null),n=n.next}Xi=!1}st=0,Cn=cn=B=null,Ba=!1,Hl=Ji=0,ja=null}function Qn(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Cn===null?B.memoizedState=Cn=n:Cn=Cn.next=n,Cn}function yn(){if(cn===null){var n=B.alternate;n=n!==null?n.memoizedState:null}else n=cn.next;var e=Cn===null?B.memoizedState:Cn.next;if(e!==null)Cn=e,cn=n;else{if(n===null)throw B.alternate===null?Error(o(467)):Error(o(310));cn=n,n={memoizedState:cn.memoizedState,baseState:cn.baseState,baseQueue:cn.baseQueue,queue:cn.queue,next:null},Cn===null?B.memoizedState=Cn=n:Cn=Cn.next=n}return Cn}function Yi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Bl(n){var e=Hl;return Hl+=1,ja===null&&(ja=[]),n=rf(ja,n,e),e=B,(Cn===null?e.memoizedState:Cn.next)===null&&(e=e.alternate,D.H=e===null||e.memoizedState===null?ed:td),n}function Qi(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return Bl(n);if(n.$$typeof===ga)return;if(n.$$typeof===An)return jn(n)}throw Error(o(438,String(n)))}function ss(n){var e=null,t=B.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var a=B.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=Yi(),B.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(n),a=0;a<n;a++)t[a]=Le;return e.index++,t}function ot(n,e){return typeof e=="function"?e(n):e}function Pi(n){var e=yn();return os(e,cn,n)}function os(n,e,t){var a=n.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=t;var l=n.baseQueue,i=a.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}e.baseQueue=l=i,a.pending=null}if(i=n.baseState,l===null)n.memoizedState=i;else{e=l.next;var c=u=null,s=null,p=e,S=!1;do{var b=p.lane&-536870913;if(b!==p.lane?(Y&b)===b:(st&b)===b){var d=p.revertLane;if(d===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),b===aa&&(S=!0);else if((st&d)===d){p=p.next,d===aa&&(S=!0);continue}else b={lane:0,revertLane:p.revertLane,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},s===null?(c=s=b,u=i):s=s.next=b,B.lanes|=d,Ut|=d;b=p.action,sa&&t(i,b),i=p.hasEagerState?p.eagerState:t(i,b)}else d={lane:b,revertLane:p.revertLane,gesture:p.gesture,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},s===null?(c=s=d,u=i):s=s.next=d,B.lanes|=b,Ut|=b;p=p.next}while(p!==null&&p!==e);if(s===null?u=i:s.next=c,!me(i,n.memoizedState)&&(Nn=!0,S&&(t=Ua,t!==null)))throw t;n.memoizedState=i,n.baseState=u,n.baseQueue=s,a.lastRenderedState=i}return l===null&&(a.lanes=0),[n.memoizedState,a.dispatch]}function rs(n){var e=yn(),t=e.queue;if(t===null)throw Error(o(311));t.lastRenderedReducer=n;var a=t.dispatch,l=t.pending,i=e.memoizedState;if(l!==null){t.pending=null;var u=l=l.next;do i=n(i,u.action),u=u.next;while(u!==l);me(i,e.memoizedState)||(Nn=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),t.lastRenderedState=i}return[i,a]}function Ef(n,e,t){var a=B,l=yn(),i=V;if(i){if(t===void 0)throw Error(o(407));t=t()}else t=e();var u=!me((cn||l).memoizedState,t);if(u&&(l.memoizedState=t,Nn=!0),l=l.queue,ms(Nf.bind(null,a,l,n),[n]),n=l.getSnapshot!==e||u||Cn!==null&&(Cn.memoizedState.tag&1)!==0,ka(n?9:8,{destroy:void 0},Cf.bind(null,a,l,t,e),null),n){if(a.flags|=2048,sn===null)throw Error(o(349));i||(st&127)!==0||Tf(a,e,t)}return t}function Tf(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=B.updateQueue,e===null?(e=Yi(),B.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Cf(n,e,t,a){e.value=t,e.getSnapshot=a,_f(e)&&Rf(n)}function Nf(n,e,t){return t(function(){_f(e)&&Rf(n)})}function _f(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!me(n,t)}catch{return!0}}function Rf(n){var e=Ft(n,2);e!==null&&le(e,n,2)}function fs(n){var e=Qn();if(typeof n=="function"){var t=n;if(n=t(),sa){St(!0);try{t()}finally{St(!1)}}}return e.memoizedState=e.baseState=n,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ot,lastRenderedState:n},e}function Of(n,e,t,a){return n.baseState=t,os(n,cn,typeof a=="function"?a:ot)}function dg(n,e,t,a,l){if(Fi(n))throw Error(o(485));if(n=e.action,n!==null){var i={payload:l,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};D.T!==null?t(!0):i.isTransition=!1,a(i),t=e.pending,t===null?(i.next=e.pending=i,Mf(e,i)):(i.next=t.next,e.pending=t.next=i)}}function Mf(n,e){var t=e.action,a=e.payload,l=n.state;if(e.isTransition){var i=D.T,u={};u.types=i!==null?i.types:null,D.T=u;try{var c=t(l,a),s=D.S;s!==null&&s(u,c),Af(n,e,c)}catch(p){ds(n,e,p)}finally{i!==null&&u.types!==null&&(i.types=u.types),D.T=i}}else try{i=t(l,a),Af(n,e,i)}catch(p){ds(n,e,p)}}function Af(n,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){xf(n,e,a)},function(a){return ds(n,e,a)}):xf(n,e,t)}function xf(n,e,t){e.status="fulfilled",e.value=t,Lf(e),n.state=t,e=n.pending,e!==null&&(t=e.next,t===e?n.pending=null:(t=t.next,e.next=t,Mf(n,t)))}function ds(n,e,t){var a=n.pending;if(n.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=t,Lf(e),e=e.next;while(e!==a)}n.action=null}function Lf(n){n=n.listeners;for(var e=0;e<n.length;e++)(0,n[e])()}function zf(n,e){return e}function Df(n,e){if(V){var t=sn.formState;if(t!==null){n:{var a=B;if(V){if(rn){e:{for(var l=rn,i=Oe;l.nodeType!==8;){if(!i){l=null;break e}if(l=Ae(l.nextSibling),l===null){l=null;break e}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){rn=Ae(l.nextSibling),a=l.data==="F!";break n}}Tt(a)}a=!1}a&&(e=t[0])}}return t=Qn(),t.memoizedState=t.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zf,lastRenderedState:e},t.queue=a,t=Wf.bind(null,B,a),a.dispatch=t,a=fs(!1),i=vs.bind(null,B,!1,a.queue),a=Qn(),l={state:e,dispatch:null,action:n,pending:null},a.queue=l,t=dg.bind(null,B,l,i,t),l.dispatch=t,a.memoizedState=n,[e,t,!1]}function Uf(n){var e=yn();return wf(e,cn,n)}function wf(n,e,t){if(e=os(n,e,zf)[0],n=Pi(ot)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=Bl(e)}catch(u){throw u===wa?ji:u}else a=e;e=yn();var l=e.queue,i=l.dispatch;return t!==e.memoizedState&&(B.flags|=2048,ka(9,{destroy:void 0},mg.bind(null,l,t),null)),[a,i,n]}function mg(n,e){n.action=e}function Hf(n){var e=yn(),t=cn;if(t!==null)return wf(e,t,n);yn(),e=e.memoizedState,t=yn();var a=t.queue.dispatch;return t.memoizedState=n,[e,a,!1]}function ka(n,e,t,a){return n={tag:n,create:t,deps:a,inst:e,next:null},e=B.updateQueue,e===null&&(e=Yi(),B.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=n.next=n:(a=t.next,t.next=n,n.next=a,e.lastEffect=n),n}function Bf(){return yn().memoizedState}function Zi(n,e,t,a){var l=Qn();B.flags|=n,l.memoizedState=ka(1|e,{destroy:void 0},t,a===void 0?null:a)}function Ki(n,e,t,a){var l=yn();a=a===void 0?null:a;var i=l.memoizedState.inst;cn!==null&&a!==null&&as(a,cn.memoizedState.deps)?l.memoizedState=ka(e,i,t,a):(B.flags|=n,l.memoizedState=ka(1|e,i,t,a))}function jf(n,e){Zi(8390656,8,n,e)}function ms(n,e){Ki(2048,8,n,e)}function pg(n){B.flags|=4;var e=B.updateQueue;if(e===null)e=Yi(),B.updateQueue=e,e.events=[n];else{var t=e.events;t===null?e.events=[n]:t.push(n)}}function kf(n){var e=yn().memoizedState;return pg({ref:e,nextImpl:n}),function(){if(($&2)!==0)throw Error(o(440));return e.impl.apply(void 0,arguments)}}function If(n,e){return Ki(4,2,n,e)}function Gf(n,e){return Ki(4,4,n,e)}function qf(n,e){if(typeof e=="function"){n=n();var t=e(n);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Vf(n,e,t){t=t!=null?t.concat([n]):null,Ki(4,4,qf.bind(null,e,n),t)}function ps(){}function Xf(n,e){var t=yn();e=e===void 0?null:e;var a=t.memoizedState;return e!==null&&as(e,a[1])?a[0]:(t.memoizedState=[n,e],n)}function Jf(n,e){var t=yn();e=e===void 0?null:e;var a=t.memoizedState;if(e!==null&&as(e,a[1]))return a[0];if(a=n(),sa){St(!0);try{n()}finally{St(!1)}}return t.memoizedState=[a,e],a}function gs(n,e,t){return t===void 0||(st&1073741824)!==0&&(Y&261930)===0?n.memoizedState=e:(n.memoizedState=t,n=em(),B.lanes|=n,Ut|=n,t)}function Yf(n,e,t,a){return me(t,e)?t:Mt.current!==null?(n=gs(n,t,a),me(n,e)||(Nn=!0),n):(st&106)===0||(st&1073741824)!==0&&(Y&261930)===0?(Nn=!0,n.memoizedState=t):(n=em(),B.lanes|=n,Ut|=n,e)}function Qf(n,e,t,a,l){var i=W.p;W.p=i!==0&&8>i?i:8;var u=D.T,c={};c.types=u!==null?u.types:null,D.T=c,vs(n,!1,e,t);try{var s=l(),p=D.S;if(p!==null&&p(c,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var S=og(s,a);jl(n,e,S,ve(n))}else jl(n,e,a,ve(n))}catch(b){jl(n,e,{then:function(){},status:"rejected",reason:b},ve())}finally{W.p=i,u!==null&&c.types!==null&&(u.types=c.types),D.T=u}}function gg(){}function hs(n,e,t,a){if(n.tag!==5)throw Error(o(476));var l=Pf(n).queue;Qf(n,l,e,Jt,t===null?gg:function(){return Zf(n),t(a)})}function Pf(n){var e=n.memoizedState;if(e!==null)return e;e={memoizedState:Jt,baseState:Jt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ot,lastRenderedState:Jt},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ot,lastRenderedState:t},next:null},n.memoizedState=e,n=n.alternate,n!==null&&(n.memoizedState=e),e}function Zf(n){var e=Pf(n);e.next===null&&(e=n.alternate.memoizedState),jl(n,e.next.queue,{},ve())}function Ss(){return jn(ll)}function Kf(){return yn().memoizedState}function Ff(){return yn().memoizedState}function hg(n){for(var e=n.return;e!==null;){switch(e.tag){case 24:case 3:var t=ve();n=Rt(t);var a=Ot(e,n,t);a!==null&&(le(a,e,t),zl(a,e,t)),e={cache:Jc()},n.payload=e;return}e=e.return}}function Sg(n,e,t){var a=ve();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Fi(n)?$f(e,t):(t=Hc(n,e,t,a),t!==null&&(le(t,n,a),nd(t,e,a)))}function Wf(n,e,t){var a=ve();jl(n,e,t,a)}function jl(n,e,t,a){var l={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Fi(n))$f(e,l);else{var i=n.alternate;if(n.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var u=e.lastRenderedState,c=i(u,t);if(l.hasEagerState=!0,l.eagerState=c,me(c,u))return Mi(n,e,l,0),sn===null&&Oi(),!1}catch{}finally{}if(t=Hc(n,e,l,a),t!==null)return le(t,n,a),nd(t,e,a),!0}return!1}function vs(n,e,t,a){if(a={lane:2,revertLane:so(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Fi(n)){if(e)throw Error(o(479))}else e=Hc(n,t,a,2),e!==null&&le(e,n,2)}function Fi(n){var e=n.alternate;return n===B||e!==null&&e===B}function $f(n,e){Ba=Xi=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function nd(n,e,t){if((t&4194048)!==0){var a=e.lanes;a&=n.pendingLanes,t|=a,e.lanes=t,nr(n,t)}}var Wi={readContext:jn,use:Qi,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useLayoutEffect:Sn,useInsertionEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useSyncExternalStore:Sn,useId:Sn,useHostTransitionStatus:Sn,useFormState:Sn,useActionState:Sn,useOptimistic:Sn,useMemoCache:Sn,useCacheRefresh:Sn,useEffectEvent:Sn},ed={readContext:jn,use:Qi,useCallback:function(n,e){return Qn().memoizedState=[n,e===void 0?null:e],n},useContext:jn,useEffect:jf,useImperativeHandle:function(n,e,t){t=t!=null?t.concat([n]):null,Zi(4194308,4,qf.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Zi(4194308,4,n,e)},useInsertionEffect:function(n,e){Zi(4,2,n,e)},useMemo:function(n,e){var t=Qn();e=e===void 0?null:e;var a=n();if(sa){St(!0);try{n()}finally{St(!1)}}return t.memoizedState=[a,e],a},useReducer:function(n,e,t){var a=Qn();if(t!==void 0){var l=t(e);if(sa){St(!0);try{t(e)}finally{St(!1)}}}else l=e;return a.memoizedState=a.baseState=l,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:l},a.queue=n,n=n.dispatch=Sg.bind(null,B,n),[a.memoizedState,n]},useRef:function(n){var e=Qn();return n={current:n},e.memoizedState=n},useState:function(n){n=fs(n);var e=n.queue,t=Wf.bind(null,B,e);return e.dispatch=t,[n.memoizedState,t]},useDebugValue:ps,useDeferredValue:function(n,e){var t=Qn();return gs(t,n,e)},useTransition:function(){var n=fs(!1);return n=Qf.bind(null,B,n.queue,!0,!1),Qn().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,e,t){var a=B,l=Qn();if(V){if(t===void 0)throw Error(o(407));t=t()}else{if(t=e(),sn===null)throw Error(o(349));(Y&127)!==0||Tf(a,e,t)}l.memoizedState=t;var i={value:t,getSnapshot:e};return l.queue=i,jf(Nf.bind(null,a,i,n),[n]),a.flags|=2048,ka(9,{destroy:void 0},Cf.bind(null,a,i,t,e),null),t},useId:function(){var n=Qn(),e=sn.identifierPrefix;if(V){var t=Xe,a=Ve;t=(a&~(1<<32-fe(a)-1)).toString(32)+t,e="_"+e+"R_"+t,t=Ji++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=rg++,e="_"+e+"r_"+t.toString(32)+"_";return n.memoizedState=e},useHostTransitionStatus:Ss,useFormState:Df,useActionState:Df,useOptimistic:function(n){var e=Qn();e.memoizedState=e.baseState=n;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=vs.bind(null,B,!0,t),t.dispatch=e,[n,e]},useMemoCache:ss,useCacheRefresh:function(){return Qn().memoizedState=hg.bind(null,B)},useEffectEvent:function(n){var e=Qn(),t={impl:n};return e.memoizedState=t,function(){if(($&2)!==0)throw Error(o(440));return t.impl.apply(void 0,arguments)}}},td={readContext:jn,use:Qi,useCallback:Xf,useContext:jn,useEffect:ms,useImperativeHandle:Vf,useInsertionEffect:If,useLayoutEffect:Gf,useMemo:Jf,useReducer:Pi,useRef:Bf,useState:function(){return Pi(ot)},useDebugValue:ps,useDeferredValue:function(n,e){var t=yn();return Yf(t,cn.memoizedState,n,e)},useTransition:function(){var n=Pi(ot)[0],e=yn().memoizedState;return[typeof n=="boolean"?n:Bl(n),e]},useSyncExternalStore:Ef,useId:Kf,useHostTransitionStatus:Ss,useFormState:Uf,useActionState:Uf,useOptimistic:function(n,e){var t=yn();return Of(t,cn,n,e)},useMemoCache:ss,useCacheRefresh:Ff,useEffectEvent:kf},vg={readContext:jn,use:Qi,useCallback:Xf,useContext:jn,useEffect:ms,useImperativeHandle:Vf,useInsertionEffect:If,useLayoutEffect:Gf,useMemo:Jf,useReducer:rs,useRef:Bf,useState:function(){return rs(ot)},useDebugValue:ps,useDeferredValue:function(n,e){var t=yn();return cn===null?gs(t,n,e):Yf(t,cn.memoizedState,n,e)},useTransition:function(){var n=rs(ot)[0],e=yn().memoizedState;return[typeof n=="boolean"?n:Bl(n),e]},useSyncExternalStore:Ef,useId:Kf,useHostTransitionStatus:Ss,useFormState:Hf,useActionState:Hf,useOptimistic:function(n,e){var t=yn();return cn!==null?Of(t,cn,n,e):(t.baseState=n,[n,t.queue.dispatch])},useMemoCache:ss,useCacheRefresh:Ff,useEffectEvent:kf};function ys(n,e,t,a){e=n.memoizedState,t=t(a,e),t=t==null?e:I({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var bs={enqueueSetState:function(n,e,t){n=n._reactInternals;var a=ve(),l=Rt(a);l.payload=e,t!=null&&(l.callback=t),e=Ot(n,l,a),e!==null&&(le(e,n,a),zl(e,n,a))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var a=ve(),l=Rt(a);l.tag=1,l.payload=e,t!=null&&(l.callback=t),e=Ot(n,l,a),e!==null&&(le(e,n,a),zl(e,n,a))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=ve(),a=Rt(t);a.tag=2,e!=null&&(a.callback=e),e=Ot(n,a,t),e!==null&&(le(e,n,t),zl(e,n,t))}};function ad(n,e,t,a,l,i,u){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(a,i,u):e.prototype&&e.prototype.isPureReactComponent?!Nl(t,a)||!Nl(l,i):!0}function ld(n,e,t,a){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,a),e.state!==n&&bs.enqueueReplaceState(e,e.state,null)}function oa(n,e){var t=e;if("ref"in e){t={};for(var a in e)a!=="ref"&&(t[a]=e[a])}if(n=n.defaultProps){t===e&&(t=I({},t));for(var l in n)t[l]===void 0&&(t[l]=n[l])}return t}function id(n){Ri(n)}function ud(n){console.error(n)}function cd(n){Ri(n)}function $i(n,e){try{var t=n.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function sd(n,e,t){try{var a=n.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Es(n,e,t){return t=Rt(t),t.tag=3,t.payload={element:null},t.callback=function(){$i(n,e)},t}function od(n){return n=Rt(n),n.tag=3,n}function rd(n,e,t,a){var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;n.payload=function(){return l(i)},n.callback=function(){sd(e,t,a)}}var u=t.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(n.callback=function(){sd(e,t,a),typeof l!="function"&&(wt===null?wt=new Set([this]):wt.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function yg(n,e,t,a,l){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=t.alternate,e!==null&&ea(e,t,l,!0),t=kn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Jn===null?bu():t.alternate===null&&vn===0&&(vn=3),t.flags&=-257,t.flags|=65536,t.lanes=l,a===ki?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([a]):e.add(a),io(n,a,l)),!1;case 22:return t.flags|=65536,a===ki?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([a]):t.add(a)),io(n,a,l)),!1}throw Error(o(435,t.tag))}return io(n,a,l),bu(),!1}if(V)return e=kn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,a!==Gc&&(n=Error(o(422),{cause:a}),Ol(Ne(n,t)))):(a!==Gc&&(e=Error(o(423),{cause:a}),Ol(Ne(e,t))),n=n.current.alternate,n.flags|=65536,l&=-l,n.lanes|=l,a=Ne(a,t),l=Es(n.stateNode,a,l),Fc(n,l),vn!==4&&(vn=2)),!1;var i=Error(o(520),{cause:a});if(i=Ne(i,t),Yl===null?Yl=[i]:Yl.push(i),vn!==4&&(vn=2),e===null)return!0;a=Ne(a,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,n=l&-l,t.lanes|=n,n=Es(t.stateNode,a,n),Fc(t,n),!1;case 1:if(e=t.type,i=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(wt===null||!wt.has(i))))return t.flags|=65536,l&=-l,t.lanes|=l,l=od(l),rd(l,n,t,a),Fc(t,l),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Ts=Error(o(461)),Nn=!1;function Rn(n,e,t,a){e.child=n===null?pf(e,null,t,a):ca(e,n.child,t,a)}function fd(n,e,t,a,l){t=t.render;var i=e.ref;if("ref"in a){var u={};for(var c in a)c!=="ref"&&(u[c]=a[c])}else u=a;return ta(e),a=ls(n,e,t,u,i,l),c=is(),n!==null&&!Nn?(us(n,e,l),rt(n,e,l)):(V&&c&&zi(e),e.flags|=1,Rn(n,e,a,l),e.child)}function dd(n,e,t,a,l){if(n===null){var i=t.type;return typeof i=="function"&&!Bc(i)&&i.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=i,md(n,e,i,a,l)):(n=xi(t.type,null,a,e,e.mode,l),n.ref=e.ref,n.return=e,e.child=n)}if(i=n.child,!xs(n,l)){var u=i.memoizedProps;if(t=t.compare,t=t!==null?t:Nl,t(u,a)&&n.ref===e.ref)return rt(n,e,l)}return e.flags|=1,n=lt(i,a),n.ref=e.ref,n.return=e,e.child=n}function md(n,e,t,a,l){if(n!==null){var i=n.memoizedProps;if(Nl(i,a)&&n.ref===e.ref)if(Nn=!1,e.pendingProps=a=i,xs(n,l))(n.flags&131072)!==0&&(Nn=!0);else return e.lanes=n.lanes,rt(n,e,l)}return Cs(n,e,t,a,l)}function pd(n,e,t,a){var l=a.children,i=n!==null?n.memoizedState:null;if(n===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|t:t,n!==null){for(a=e.child=n.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~i}else a=0,e.child=null;return gd(n,e,i,t,a)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},n!==null&&Bi(e,i!==null?i.cachePool:null),i!==null?Sf(e,i):$c(),vf(e);else return a=e.lanes=536870912,gd(n,e,i!==null?i.baseLanes|t:t,t,a)}else i!==null?(Bi(e,i.cachePool),Sf(e,i),xt(),e.memoizedState=null):(n!==null&&Bi(e,null),$c(),xt());return Rn(n,e,l,t),e.child}function kl(n,e){return n!==null&&n.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function gd(n,e,t,a,l){var i=Qc();return i=i===null?null:{parent:Tn._currentValue,pool:i},e.memoizedState={baseLanes:t,cachePool:i},n!==null&&Bi(e,null),$c(),vf(e),n!==null&&ea(n,e,a,!0),e.childLanes=l,null}function nu(n,e){return e=eu({mode:e.mode,children:e.children},n.mode),e.ref=n.ref,n.child=e,e.return=n,e}function hd(n,e,t){return ca(e,n.child,null,t),n=nu(e,e.pendingProps),n.flags|=2,pe(e),e.memoizedState=null,n}function bg(n,e,t){var a=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,n===null){if(V){if(a.mode==="hidden")return n=nu(e,a),e.lanes=536870912,n.memoizedState={baseLanes:0,cachePool:null},kl(null,n);if(es(e),(n=rn)?(n=qm(n,Oe),n=n!==null&&n.data==="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:bt!==null?{id:Ve,overflow:Xe}:null,retryLane:536870912,hydrationErrors:null},t=Wr(n),t.return=e,e.child=t,zn=e,rn=null)):n=null,n===null)throw Tt(e);return e.lanes=536870912,null}return nu(e,a)}var i=n.memoizedState;if(i!==null){var u=i.dehydrated;if(es(e),l)if(e.flags&256)e.flags&=-257,e=hd(n,e,t);else if(e.memoizedState!==null)e.child=n.child,e.flags|=128,e=null;else throw Error(o(558));else if(Nn||ea(n,e,t,!1),l=(t&n.childLanes)!==0,Nn||l){if(Mt.current===null){if(a=sn,a!==null&&(u=er(a,t),u!==0&&u!==i.retryLane))throw i.retryLane=u,Ft(n,u),le(a,n,u),Ts;bu()}e=hd(n,e,t)}else n=i.treeContext,rn=Ae(u.nextSibling),zn=e,V=!0,Et=null,Oe=!1,n!==null&&ef(e,n),e=nu(e,a),e.flags|=134221824;return e}return n=lt(n.child,{mode:a.mode,children:a.children}),n.ref=e.ref,e.child=n,n.return=e,n}function Ia(n,e){var t=e.ref;if(t===null)n!==null&&n.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(o(284));(n===null||n.ref!==t)&&(e.flags|=4194816)}}function Cs(n,e,t,a,l){return ta(e),t=ls(n,e,t,a,void 0,l),a=is(),n!==null&&!Nn?(us(n,e,l),rt(n,e,l)):(V&&a&&zi(e),e.flags|=1,Rn(n,e,t,l),e.child)}function Sd(n,e,t,a,l,i){return ta(e),e.updateQueue=null,t=bf(e,a,t,l),yf(n),a=is(),n!==null&&!Nn?(us(n,e,i),rt(n,e,i)):(V&&a&&zi(e),e.flags|=1,Rn(n,e,t,i),e.child)}function vd(n,e,t,a,l){if(ta(e),e.stateNode===null){var i=xa,u=t.contextType;typeof u=="object"&&u!==null&&(i=jn(u)),i=new t(a,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=bs,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=a,i.state=e.memoizedState,i.refs={},Zc(e),u=t.contextType,i.context=typeof u=="object"&&u!==null?jn(u):xa,i.state=e.memoizedState,u=t.getDerivedStateFromProps,typeof u=="function"&&(ys(e,t,u,a),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&bs.enqueueReplaceState(i,i.state,null),Ul(e,a,i,l),Dl(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(n===null){i=e.stateNode;var c=e.memoizedProps,s=oa(t,c);i.props=s;var p=i.context,S=t.contextType;u=xa,typeof S=="object"&&S!==null&&(u=jn(S));var b=t.getDerivedStateFromProps;S=typeof b=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=e.pendingProps!==c,S||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||p!==u)&&ld(e,i,a,u),_t=!1;var d=e.memoizedState;i.state=d,Ul(e,a,i,l),Dl(),p=e.memoizedState,c||d!==p||_t?(typeof b=="function"&&(ys(e,t,b,a),p=e.memoizedState),(s=_t||ad(e,t,s,a,d,p,u))?(S||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=p),i.props=a,i.state=p,i.context=u,a=s):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{i=e.stateNode,Kc(n,e),u=e.memoizedProps,S=oa(t,u),i.props=S,b=e.pendingProps,d=i.context,p=t.contextType,s=xa,typeof p=="object"&&p!==null&&(s=jn(p)),c=t.getDerivedStateFromProps,(p=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==b||d!==s)&&ld(e,i,a,s),_t=!1,d=e.memoizedState,i.state=d,Ul(e,a,i,l),Dl();var h=e.memoizedState;u!==b||d!==h||_t||n!==null&&n.dependencies!==null&&wi(n.dependencies)?(typeof c=="function"&&(ys(e,t,c,a),h=e.memoizedState),(S=_t||ad(e,t,S,a,d,h,s)||n!==null&&n.dependencies!==null&&wi(n.dependencies))?(p||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,h,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,h,s)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=h),i.props=a,i.state=h,i.context=s,a=S):(typeof i.componentDidUpdate!="function"||u===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),a=!1)}return i=a,Ia(n,e),a=(e.flags&128)!==0,i||a?(i=e.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,n!==null&&a?(e.child=ca(e,n.child,null,l),e.child=ca(e,null,t,l)):Rn(n,e,t,l),e.memoizedState=i.state,n=e.child):n=rt(n,e,l),n}function yd(n,e,t,a){return $t(),e.flags|=256,Rn(n,e,t,a),e.child}var Ns={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _s(n){return{baseLanes:n,cachePool:sf()}}function Rs(n,e,t){return n=n!==null?n.childLanes&~t:0,e&&(n|=Se),n}function bd(n,e,t){var a=e.pendingProps,l=!1,i=(e.flags&128)!==0,u;if((u=i)||(u=n!==null&&n.memoizedState===null?!1:(In.current&2)!==0),u&&(l=!0,e.flags&=-129),u=(e.flags&32)!==0,e.flags&=-33,n===null){if(V){if(l?At(e):xt(),(n=rn)?(n=qm(n,Oe),n=n!==null&&n.data!=="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:bt!==null?{id:Ve,overflow:Xe}:null,retryLane:536870912,hydrationErrors:null},t=Wr(n),t.return=e,e.child=t,zn=e,rn=null)):n=null,n===null)throw Tt(e);return Ro(n)?e.lanes=32:e.lanes=536870912,null}return i=a.children,a=a.fallback,l?(xt(),l=e.mode,i=eu({mode:"hidden",children:i},l),a=Wt(a,l,t,null),i.return=e,a.return=e,i.sibling=a,e.child=i,a=e.child,a.memoizedState=_s(t),a.childLanes=Rs(n,u,t),e.memoizedState=Ns,kl(null,a)):(At(e),Os(e,i))}var c=n.memoizedState;if(c!==null){var s=c.dehydrated;if(s!==null)return Eg(n,e,i,u,a,s,c,t)}return l?(xt(),l=a.fallback,i=e.mode,c=n.child,s=c.sibling,a=lt(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,s!==null?l=lt(s,l):(l=Wt(l,i,t,null),l.flags|=2),l.return=e,a.return=e,a.sibling=l,e.child=a,kl(null,a),a=e.child,l=n.child.memoizedState,l===null?l=_s(t):(i=l.cachePool,i!==null?(c=Tn._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=sf(),l={baseLanes:l.baseLanes|t,cachePool:i}),a.memoizedState=l,a.childLanes=Rs(n,u,t),e.memoizedState=Ns,kl(n.child,a)):(At(e),t=n.child,n=t.sibling,t=lt(t,{mode:"visible",children:a.children}),t.return=e,t.sibling=null,n!==null&&(u=e.deletions,u===null?(e.deletions=[n],e.flags|=16):u.push(n)),e.child=t,e.memoizedState=null,t)}function Os(n,e){return e=eu({mode:"visible",children:e},n.mode),e.return=n,n.child=e}function eu(n,e){return n=ne(22,n,null,e),n.lanes=0,n}function tu(n,e,t){return ca(e,n.child,null,t),n=Os(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function Eg(n,e,t,a,l,i,u,c){if(t)return e.flags&256?(At(e),e.flags&=-257,tu(n,e,c)):e.memoizedState!==null?(xt(),e.child=n.child,e.flags|=128,null):(xt(),i=l.fallback,u=e.mode,l=eu({mode:"visible",children:l.children},u),i=Wt(i,u,c,null),i.flags|=2,l.return=e,i.return=e,l.sibling=i,e.child=l,ca(e,n.child,null,c),l=e.child,l.memoizedState=_s(c),l.childLanes=Rs(n,a,c),e.memoizedState=Ns,kl(null,l));if(At(e),Ro(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(l=Error(o(419)),l.stack="",l.digest=a,Ol({value:l,source:null,stack:null})),tu(n,e,c)}if(Nn||ea(n,e,c,!1),a=(c&n.childLanes)!==0,Nn||a){if(Mt.current!==null)return tu(n,e,c);if(a=sn,a!==null&&(l=er(a,c),l!==0&&l!==u.retryLane))throw u.retryLane=l,Ft(n,l),le(a,n,l),Ts;return _o(i)||bu(),tu(n,e,c)}return _o(i)?(e.flags|=192,e.child=n.child,null):(n=u.treeContext,rn=Ae(i.nextSibling),zn=e,V=!0,Et=null,Oe=!1,n!==null&&ef(e,n),e=Os(e,l.children),e.flags|=134221824,e)}function Ed(n,e,t){n.lanes|=e;var a=n.alternate;a!==null&&(a.lanes|=e),Ui(n.return,e,t)}function Td(n){for(var e=null;n!==null;){var t=n.alternate;t!==null&&Vi(t)===null&&(e=n),n=n.sibling}return e}function au(n,e,t,a,l,i){var u=n.memoizedState;u===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:l,treeForkCount:i}:(u.isBackwards=e,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=t,u.tailMode=l,u.treeForkCount=i)}function Ms(n){var e=n.child;for(n.child=null;e!==null;){var t=e.sibling;e.sibling=n.child,n.child=e,e=t}}function As(n,e,t){var a=e.pendingProps,l=a.revealOrder,i=a.tail;a=a.children;var u=In.current;if(e.flags&128)return wl(e,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,e.flags|=128):u&=1,wl(e,u),l==="backwards"&&n!==null?(Ms(n),Rn(n,e,a,t),Ms(n)):Rn(n,e,a,t),a=V?Rl:0,!c&&n!==null&&(n.flags&128)!==0)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Ed(n,t,e);else if(n.tag===19)Ed(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(l){case"backwards":t=Td(e.child),t===null?(l=e.child,e.child=null):(l=t.sibling,t.sibling=null,Ms(e)),au(e,!0,l,null,i,a);break;case"unstable_legacy-backwards":for(t=null,l=e.child,e.child=null;l!==null;){if(n=l.alternate,n!==null&&Vi(n)===null){e.child=l;break}n=l.sibling,l.sibling=t,t=l,l=n}au(e,!0,t,null,i,a);break;case"together":au(e,!1,null,null,void 0,a);break;case"independent":e.memoizedState=null;break;default:t=Td(e.child),t===null?(l=e.child,e.child=null):(l=t.sibling,t.sibling=null),au(e,!1,l,t,i,a)}return e.child}function Cd(n,e,t){var a=e.pendingProps;return Ct(e,e.type,a.value),Rn(n,e,a.children,t),e.child}function rt(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ut|=e.lanes,(t&e.childLanes)===0)if(n!==null){if(ea(n,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(n!==null&&e.child!==n.child)throw Error(o(153));if(e.child!==null){for(n=e.child,t=lt(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=lt(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function xs(n,e){return(n.lanes&e)!==0?!0:(n=n.dependencies,!!(n!==null&&wi(n)))}function Tg(n,e,t){switch(e.tag){case 3:si(e,e.stateNode.containerInfo),Ct(e,Tn,n.memoizedState.cache),$t();break;case 27:case 5:ac(e);break;case 4:si(e,e.stateNode.containerInfo);break;case 10:Ct(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,es(e),null;break;case 13:var a=e.memoizedState;if(a!==null){if(a.dehydrated!==null)return At(e),e.flags|=128,null;a=ea(n,e,t,!1);var l=e.child.childLanes;return a||(t&l)!==0?bd(n,e,t):(At(e),n=rt(n,e,t),n!==null?n.sibling:null)}At(e);break;case 19:if(e.flags&128)return As(n,e,t);if(l=(n.flags&128)!==0,a=(t&e.childLanes)!==0,a||(ea(n,e,t,!1),a=(t&e.childLanes)!==0),l){if(a)return As(n,e,t);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),wl(e,In.current),a)break;return null;case 22:return e.lanes=0,pd(n,e,t,e.pendingProps);case 24:Ct(e,Tn,n.memoizedState.cache)}return rt(n,e,t)}function Nd(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps)Nn=!0;else{if(!xs(n,t)&&(e.flags&128)===0)return Nn=!1,Tg(n,e,t);Nn=(n.flags&131072)!==0}else Nn=!1,V&&(e.flags&1048576)!==0&&nf(e,Rl,e.index);switch(e.lanes=0,e.tag){case 16:n:{var a=e.pendingProps;if(n=ia(e.elementType),e.type=n,typeof n=="function")Bc(n)?(a=oa(n,a),e.tag=1,e=vd(null,e,n,a,t)):(e.tag=0,e=Cs(null,e,n,a,t));else{if(n!=null){var l=n.$$typeof;if(l===_){e.tag=11,e=fd(null,e,n,a,t);break n}else if(l===G){e.tag=14,e=dd(null,e,n,a,t);break n}else if(l===An){e.tag=10,e.type=n,e=Cd(null,e,t);break n}}throw e=ec(n)||n,Error(o(306,e,""))}}return e;case 0:return Cs(n,e,e.type,e.pendingProps,t);case 1:return a=e.type,l=oa(a,e.pendingProps),vd(n,e,a,l,t);case 3:n:{if(si(e,e.stateNode.containerInfo),n===null)throw Error(o(387));a=e.pendingProps;var i=e.memoizedState;l=i.element,Kc(n,e),Ul(e,a,null,t);var u=e.memoizedState;if(a=u.cache,Ct(e,Tn,a),a!==i.cache&&Xc(e,[Tn],t,!0),Dl(),a=u.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:u.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=yd(n,e,a,t);break n}else if(a!==l){l=Ne(Error(o(424)),e),Ol(l),e=yd(n,e,a,t);break n}else{switch(n=e.stateNode.containerInfo,n.nodeType){case 9:n=n.body;break;default:n=n.nodeName==="HTML"?n.ownerDocument.body:n}for(rn=Ae(n.firstChild),zn=e,V=!0,Et=null,Oe=!0,t=pf(e,null,a,t),e.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if($t(),a===l){e=rt(n,e,t);break n}Rn(n,e,a,t)}e=e.child}return e;case 26:return Ia(n,e),n===null?(t=Zm(e.type,null,e.pendingProps,null))?e.memoizedState=t:V||(e.stateNode=Mm(e.type,e.pendingProps,gt.current,e)):e.memoizedState=Zm(e.type,n.memoizedProps,e.pendingProps,n.memoizedState),null;case 27:return ac(e),n===null&&V&&(a=e.stateNode=Jm(e.type,e.pendingProps,gt.current),zn=e,Oe=!0,l=rn,jt(e.type)?(Oo=l,rn=Ae(a.firstChild)):rn=l),Rn(n,e,e.pendingProps.children,t),Ia(n,e),n===null&&(e.flags|=4194304),e.child;case 5:return n===null&&V&&((l=a=rn)&&(a=hh(a,e.type,e.pendingProps,Oe),a!==null?(e.stateNode=a,zn=e,rn=Ae(a.firstChild),Oe=!1,l=!0):l=!1),l||Tt(e)),ac(e),l=e.type,i=e.pendingProps,u=n!==null?n.memoizedProps:null,a=i.children,vo(l,i)?a=null:u!==null&&vo(l,u)&&(e.flags|=32),e.memoizedState!==null&&(l=ls(n,e,fg,null,null,t),ll._currentValue=l),Ia(n,e),Rn(n,e,a,t),e.child;case 6:return n===null&&V&&((n=t=rn)&&(t=Sh(t,e.pendingProps,Oe),t!==null?(e.stateNode=t,zn=e,rn=null,n=!0):n=!1),n||Tt(e)),null;case 13:return bd(n,e,t);case 4:return si(e,e.stateNode.containerInfo),a=e.pendingProps,n===null?e.child=ca(e,null,a,t):Rn(n,e,a,t),e.child;case 11:return fd(n,e,e.type,e.pendingProps,t);case 7:return a=e.pendingProps,Ia(n,e),Rn(n,e,a,t),e.child;case 8:return Rn(n,e,e.pendingProps.children,t),e.child;case 12:return Rn(n,e,e.pendingProps.children,t),e.child;case 10:return Cd(n,e,t);case 9:return l=e.type._context,a=e.pendingProps.children,ta(e),l=jn(l),a=a(l),e.flags|=1,Rn(n,e,a,t),e.child;case 14:return dd(n,e,e.type,e.pendingProps,t);case 15:return md(n,e,e.type,e.pendingProps,t);case 19:return As(n,e,t);case 31:return bg(n,e,t);case 22:return pd(n,e,t,e.pendingProps);case 24:return ta(e),a=jn(Tn),n===null?(l=Qc(),l===null&&(l=sn,i=Jc(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=t),l=i),e.memoizedState={parent:a,cache:l},Zc(e),Ct(e,Tn,l)):((n.lanes&t)!==0&&(Kc(n,e),Ul(e,null,null,t),Dl()),l=n.memoizedState,i=e.memoizedState,l.parent!==a?(l={parent:a,cache:a},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Ct(e,Tn,a)):(a=i.cache,Ct(e,Tn,a),a!==l.cache&&Xc(e,[Tn],t,!0))),Rn(n,e,e.pendingProps.children,t),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=e.pendingProps,a.name!=null&&a.name!=="auto"?e.flags|=n===null?18882560:18874368:V&&zi(e),n!==null&&n.memoizedProps.name!==a.name?e.flags|=4194816:Ia(n,e),Rn(n,e,a.children,t),e.child;case 29:throw e.pendingProps}throw Error(o(156,e.tag))}function ft(n){n.flags|=4}function Ls(n,e,t,a,l){var i;if((i=(n.mode&32)!==0)&&(i=t===null?$m(e,a):$m(e,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),i){if(n.flags|=16777216,(l&335544128)===l)if(n.stateNode.complete)n.flags|=8192;else if(im())n.flags|=8192;else throw ua=ki,Pc}else n.flags&=-16777217}function _d(n,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)n.flags&=-16777217;else if(n.flags|=16777216,!np(e))if(im())n.flags|=8192;else throw ua=ki,Pc}function lu(n,e){e!==null&&(n.flags|=4),n.flags&16384&&(e=n.tag!==22?Wo():536870912,n.lanes|=e,Ja|=e)}function Il(n,e){if(!V)switch(n.tailMode){case"visible":break;case"collapsed":for(var t=n.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:a.sibling=null;break;default:for(e=n.tail,t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null}}function fn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,a=0;if(e)for(var l=n.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=n,l=l.sibling;else for(l=n.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=n,l=l.sibling;return n.subtreeFlags|=a,n.childLanes=t,e}function Cg(n,e,t){var a=e.pendingProps;switch(Ic(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fn(e),null;case 1:return fn(e),null;case 3:return t=e.stateNode,a=null,n!==null&&(a=n.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),ct(Tn),Sa(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(n===null||n.child===null)&&(Da(e)?ft(e):n===null||n.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,qc())),fn(e),null;case 26:var l=e.type,i=e.memoizedState;return n===null?(ft(e),i!==null?(fn(e),_d(e,i)):(fn(e),Ls(e,l,null,a,t))):i?i!==n.memoizedState?(ft(e),fn(e),_d(e,i)):(fn(e),e.flags&=-16777217):(n=n.memoizedProps,n!==a&&ft(e),fn(e),Ls(e,l,n,a,t)),null;case 27:if(oi(e),t=gt.current,l=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==a&&ft(e);else{if(!a){if(e.stateNode===null)throw Error(o(166));return fn(e),e.subtreeFlags&=-33554433,null}n=Ge.current,Da(e)?tf(e):(n=Jm(l,a,t),e.stateNode=n,ft(e))}return fn(e),e.subtreeFlags&=-33554433,null;case 5:if(oi(e),l=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==a&&ft(e);else{if(!a){if(e.stateNode===null)throw Error(o(166));return fn(e),e.subtreeFlags&=-33554433,null}if(i=Ge.current,Da(e))tf(e);else{var u=Fl(gt.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?u.createElement("select",{is:a.is}):u.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?u.createElement(l,{is:a.is}):u.createElement(l)}}i[Bn]=e,i[$n]=a;n:for(u=e.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break n;for(;u.sibling===null;){if(u.return===null||u.return===e)break n;u=u.return}u.sibling.return=u.return,u=u.sibling}e.stateNode=i;n:switch(qn(i,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break n;case"img":a=!0;break n;default:a=!1}a&&ft(e)}}return fn(e),e.subtreeFlags&=-33554433,Ls(e,e.type,n===null?null:n.memoizedProps,e.pendingProps,t),null;case 6:if(n&&e.stateNode!=null)n.memoizedProps!==a&&ft(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(o(166));if(n=gt.current,Da(e)){if(n=e.stateNode,t=e.memoizedProps,a=null,l=zn,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}n[Bn]=e,n=!!(n.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||Nm(n.nodeValue,t)),n||Tt(e,!0)}else n=Fl(n).createTextNode(a),n[Bn]=e,e.stateNode=n}return fn(e),null;case 31:if(t=e.memoizedState,n===null||n.memoizedState!==null){if(a=Da(e),t!==null){if(n===null){if(!a)throw Error(o(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(557));n[Bn]=e}else $t(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;fn(e),n=!1}else t=qc(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=t),n=!0;if(!n)return e.flags&256?(pe(e),e):(pe(e),null);if((e.flags&128)!==0)throw Error(o(558))}return fn(e),null;case 13:if(a=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(l=Da(e),a!==null&&a.dehydrated!==null){if(n===null){if(!l)throw Error(o(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(o(317));l[Bn]=e}else $t(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;fn(e),l=!1}else l=qc(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(pe(e),e):(pe(e),null)}return pe(e),(e.flags&128)!==0?(e.lanes=t,e):(t=a!==null,n=n!==null&&n.memoizedState!==null,t&&(a=e.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)),t!==n&&t&&(e.child.flags|=8192),lu(e,e.updateQueue),fn(e),null);case 4:return Sa(),n===null&&mo(e.stateNode.containerInfo),e.flags|=67108864,fn(e),null;case 10:return ct(e.type),fn(e),null;case 19:if(ts(e),a=e.memoizedState,a===null)return fn(e),null;if(l=(e.flags&128)!==0,i=a.rendering,i===null)if(l)Il(a,!1);else{if(vn!==0||n!==null&&(n.flags&128)!==0)for(n=e.child;n!==null;){if(i=Vi(n),i!==null){for(e.flags|=128,Il(a,!1),n=i.updateQueue,e.updateQueue=n,lu(e,n),e.subtreeFlags=0,n=t,t=e.child;t!==null;)Fr(t,n),t=t.sibling;return wl(e,In.current&1|2),V&&it(e,a.treeForkCount),e.child}n=n.sibling}a.tail!==null&&oe()>hu&&(e.flags|=128,l=!0,Il(a,!1),e.lanes=4194304)}else{if(!l)if(n=Vi(i),n!==null){if(e.flags|=128,l=!0,n=n.updateQueue,e.updateQueue=n,lu(e,n),Il(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!V)return fn(e),null}else 2*oe()-a.renderingStartTime>hu&&t!==536870912&&(e.flags|=128,l=!0,Il(a,!1),e.lanes=4194304);a.isBackwards?(i.sibling=e.child,e.child=i):(n=a.last,n!==null?n.sibling=i:e.child=i,a.last=i)}if(a.tail!==null){n=a.tail;n:{for(t=n;t!==null;){if(t.alternate!==null){t=!1;break n}t=t.sibling}t=!0}return a.rendering=n,a.tail=n.sibling,a.renderingStartTime=oe(),n.sibling=null,i=In.current,i=l?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||V?wl(e,i):(t=i,on(kn,e),on(In,t),Jn===null&&(Jn=e)),V&&it(e,a.treeForkCount),n}return fn(e),null;case 22:case 23:return pe(e),ns(),a=e.memoizedState!==null,n!==null?n.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(t&536870912)!==0&&(e.flags&128)===0&&(fn(e),e.subtreeFlags&6&&(e.flags|=8192)):fn(e),t=e.updateQueue,t!==null&&lu(e,t.retryQueue),t=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(e.flags|=2048),n!==null&&Hn(la),null;case 24:return t=null,n!==null&&(t=n.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),ct(Tn),fn(e),null;case 25:return null;case 30:return e.flags|=33554432,fn(e),null}throw Error(o(156,e.tag))}function Ng(n,e){switch(Ic(e),e.tag){case 1:return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ct(Tn),Sa(),n=e.flags,(n&65536)!==0&&(n&128)===0?(e.flags=n&-65537|128,e):null;case 26:case 27:case 5:return oi(e),null;case 31:if(e.memoizedState!==null){if(pe(e),e.alternate===null)throw Error(o(340));$t()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 13:if(pe(e),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(o(340));$t()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return ts(e),n=e.flags,n&65536?(e.flags=n&-65537|128,n=e.memoizedState,n!==null&&(n.rendering=null,n.tail=null),e.flags|=4,e):null;case 4:return Sa(),null;case 10:return ct(e.type),null;case 22:case 23:return pe(e),ns(),n!==null&&Hn(la),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 24:return ct(Tn),null;case 25:return null;default:return null}}function Rd(n,e){switch(Ic(e),e.tag){case 3:ct(Tn),Sa();break;case 26:case 27:case 5:oi(e);break;case 4:Sa();break;case 31:e.memoizedState!==null&&pe(e);break;case 13:pe(e);break;case 19:ts(e);break;case 10:ct(e.type);break;case 22:case 23:pe(e),ns(),n!==null&&Hn(la);break;case 24:ct(Tn)}}function Gl(n,e){try{var t=e.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var l=a.next;t=l;do{if((t.tag&n)===n){a=void 0;var i=t.create,u=t.inst;a=i(),u.destroy=a}t=t.next}while(t!==l)}}catch(c){an(e,e.return,c)}}function Lt(n,e,t){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&n)===n){var u=a.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,l=e;var s=t,p=c;try{p()}catch(S){an(l,s,S)}}}a=a.next}while(a!==i)}}catch(S){an(e,e.return,S)}}function Od(n){var e=n.updateQueue;if(e!==null){var t=n.stateNode;try{hf(e,t)}catch(a){an(n,n.return,a)}}}function Md(n,e,t){t.props=oa(n.type,n.memoizedProps),t.state=n.memoizedState;try{t.componentWillUnmount()}catch(a){an(n,e,a)}}function Je(n,e){try{var t=n.ref;if(t!==null){switch(n.tag){case 26:case 27:case 5:var a=n.stateNode;break;case 30:var l=n.stateNode,i=tt(n.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=wm(i)),a=l.ref;break;case 7:if(n.stateNode===null){var u=new ye(n);k(n.child,!1,ph,u,void 0,void 0),n.stateNode=u}a=n.stateNode;break;default:a=n.stateNode}typeof t=="function"?n.refCleanup=t(a):t.current=a}}catch(c){an(n,e,c)}}function Gn(n,e){var t=n.ref,a=n.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(l){an(n,e,l)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(l){an(n,e,l)}else t.current=null}function iu(n,e){if((n.tag===5||n.tag===27||n.tag===6)&&n.alternate===null&&e!==null)for(var t=0;t<e.length;t++)Gm(n.stateNode,e[t])}function Ad(n){for(var e=n.return;e!==null&&(Ds(e)&&Gm(n.stateNode,e.stateNode),!zs(e));)e=e.return}function ql(n){for(var e=n.return;e!==null&&(Ds(e)&&gh(n.stateNode,e.stateNode),!zs(e));)e=e.return}function zs(n){return n.tag===5||n.tag===3||n.tag===27}function Ds(n){return n&&n.tag===7&&n.stateNode!==null}function Us(n){var e=n.type,t=n.memoizedProps,a=n.stateNode;try{n:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break n;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(l){an(n,n.return,l)}}function ws(n,e,t){try{var a=n.stateNode;Kg(a,n.type,t,e),a[$n]=e}catch(l){an(n,n.return,l)}}function xd(n){return n.tag===5||n.tag===3||n.tag===26||n.tag===27&&jt(n.type)||n.tag===4}function Hs(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||xd(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.tag===27&&jt(n.type)||n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Bs(n,e,t,a){var l=n.tag;if(l===5||l===6)l=n.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(l,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(l),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=qe)),iu(n,a),K=!0;else if(l!==4&&(l===27&&(iu(n,a),a=null,jt(n.type)&&(t=n.stateNode,e=null)),n=n.child,n!==null))for(Bs(n,e,t,a),n=n.sibling;n!==null;)Bs(n,e,t,a),n=n.sibling}function uu(n,e,t,a){var l=n.tag;if(l===5||l===6)l=n.stateNode,e?t.insertBefore(l,e):t.appendChild(l),iu(n,a),K=!0;else if(l!==4&&(l===27&&(iu(n,a),a=null,jt(n.type)&&(t=n.stateNode)),n=n.child,n!==null))for(uu(n,e,t,a),n=n.sibling;n!==null;)uu(n,e,t,a),n=n.sibling}function Ld(n){var e=n.stateNode,t=n.memoizedProps;try{for(var a=n.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);qn(e,a,t),e[Bn]=n,e[$n]=t}catch(i){an(n,n.return,i)}}var cu=!1,ge=null;function zd(n){(n.tag===30||(n.subtreeFlags&33554432)!==0)&&(cu=!0)}var Ye=null;function Dd(){var n=Ye;return Ye=null,n}var ee=0;function Ga(n,e,t,a,l){return ee=0,Ud(n.child,e,t,a,l)}function Ud(n,e,t,a,l){for(var i=!1;n!==null;){if(n.tag===5){var u=n.stateNode;if(a!==null){var c=Eo(u);a.push(c),c.view&&(i=!0)}else i||Eo(u).view&&(i=!0);cu=!0,Dm(u,ee===0?e:e+"_"+ee,t),ee++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&l||Ud(n.child,e,t,a,l)&&(i=!0));n=n.sibling}return i}function Qe(n,e){for(;n!==null;)n.tag===5?Um(n.stateNode,n.memoizedProps):(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&e||Qe(n.child,e)),n=n.sibling}function su(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if((n.tag!==22||n.memoizedState===null)&&(su(n),n.tag===30&&(n.flags&18874368)!==0&&n.stateNode.paired)){var e=n.memoizedProps;if(e.name==null||e.name==="auto")throw Error(o(544));var t=e.name;e=at(e.default,e.share),e!=="none"&&(Ga(n,t,e,null,!1)||Qe(n.child,!1))}n=n.sibling}}function js(n,e){if(n.tag===30){var t=n.stateNode,a=n.memoizedProps,l=tt(a,t),i=at(a.default,t.paired?a.share:a.enter);i!=="none"?Ga(n,l,i,null,!1)?(su(n),t.paired||e||Za(n,a.onEnter)):Qe(n.child,!1):su(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)js(n,e),n=n.sibling;else su(n)}function ks(n){if(ge!==null&&ge.size!==0){var e=ge;if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var t=n.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var l=e.get(a);if(l!==void 0){var i=at(t.default,t.share);if(i!=="none"&&(Ga(n,a,i,null,!1)?(i=n.stateNode,l.paired=i,i.paired=l,Za(n,t.onShare)):Qe(n.child,!1)),e.delete(a),e.size===0)break}}}ks(n)}n=n.sibling}}}function Is(n){if(n.tag===30){var e=n.memoizedProps,t=tt(e,n.stateNode),a=ge!==null?ge.get(t):void 0,l=at(e.default,a!==void 0?e.share:e.exit);l!=="none"&&(Ga(n,t,l,null,!1)?a!==void 0?(l=n.stateNode,a.paired=l,l.paired=a,ge.delete(t),Za(n,e.onShare)):Za(n,e.onExit):Qe(n.child,!1)),ge!==null&&ks(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)Is(n),n=n.sibling;else ge!==null&&ks(n)}function wd(n){for(n=n.child;n!==null;){if(n.tag===30){var e=n.memoizedProps,t=tt(e,n.stateNode);e=at(e.default,e.update),n.flags&=-5,e!=="none"&&Ga(n,t,e,n.memoizedState=[],!1)}else(n.subtreeFlags&33554432)!==0&&wd(n);n=n.sibling}}function Gs(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var e=n.stateNode;e.paired!==null&&(e.paired=null,Qe(n.child,!1))}Gs(n)}n=n.sibling}}function ou(n){if(n.tag===30)n.stateNode.paired=null,Qe(n.child,!1),Gs(n);else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)ou(n),n=n.sibling;else Gs(n)}function Hd(n){for(n=n.child;n!==null;)n.tag===30?Qe(n.child,!1):(n.subtreeFlags&33554432)!==0&&Hd(n),n=n.sibling}function qs(n,e,t,a,l,i,u){for(var c=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(i!==null&&ee<i.length){var p=i[ee],S=Eo(s);(p.view||S.view)&&(c=!0);var b;if(b=(n.flags&4)===0)if(S.clip)b=!0;else{b=p.rect;var d=S.rect;b=b.y!==d.y||b.x!==d.x||b.height!==d.height||b.width!==d.width}b&&(n.flags|=4),S.abs?S=!p.abs:(p=p.rect,S=S.rect,S=p.height!==S.height||p.width!==S.width),S&&(n.flags|=32)}else n.flags|=32;(n.flags&4)!==0&&Dm(s,ee===0?t:t+"_"+ee,l),c&&(n.flags&4)!==0||(Ye===null&&(Ye=[]),Ye.push(s,ee===0?a:a+"_"+ee,e.memoizedProps)),ee++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u?n.flags|=e.flags&32:qs(n,e.child,t,a,l,i,u)&&(c=!0));e=e.sibling}return c}function Bd(n,e){for(n=n.child;n!==null;){if(n.tag===30){var t=n.memoizedProps,a=n.stateNode,l=tt(t,a),i=at(t.default,t.update),u;u=n.memoizedState,n.memoizedState=null,a=n;var c=n.child;ee=0,l=qs(a,c,l,l,i,u,!1),(n.flags&4)!==0&&l&&Za(n,t.onUpdate)}else(n.subtreeFlags&33554432)!==0&&Bd(n);n=n.sibling}}var Dn=!1,en=!1,Pe=!1,Vs=!1,jd=typeof WeakSet=="function"?WeakSet:Set,Un=null,Ze=!1,Vl=!1,ru=!1,Xs=!1;function _g(n,e,t){if(n=n.containerInfo,ho=il,n=Gr(n),xc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else n:{a=(a=n.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var i=l.anchorOffset,u=l.focusNode;l=l.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break n}var c=0,s=-1,p=-1,S=0,b=0,d=n,h=null;e:for(;;){for(var N;d!==a||i!==0&&d.nodeType!==3||(s=c+i),d!==u||l!==0&&d.nodeType!==3||(p=c+l),d.nodeType===3&&(c+=d.nodeValue.length),(N=d.firstChild)!==null;)h=d,d=N;for(;;){if(d===n)break e;if(h===a&&++S===i&&(s=c),h===u&&++b===l&&(p=c),(N=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=N}a=s===-1||p===-1?null:{start:s,end:p}}else a=null}a=a||{start:0,end:0}}else a=null;for(So={focusedElem:n,selectionRange:a},il=!1,t=(t&335544064)===t,Un=e,e=t?9270:1024;Un!==null;){if(n=Un,t&&(a=n.deletions,a!==null))for(i=0;i<a.length;i++)t&&Is(a[i]);if(n.alternate===null&&(n.flags&2)!==0)t&&zd(n),fu(t);else{if(n.tag===22){if(a=n.alternate,n.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Is(a),fu(t);continue}else if(a!==null&&a.memoizedState!==null){t&&zd(n),fu(t);continue}}a=n.child,(n.subtreeFlags&e)!==0&&a!==null?(a.return=n,Un=a):(t&&wd(n),fu(t))}}ge=null}function fu(n){for(;Un!==null;){var e=Un,t=n,a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){t=void 0,l=a.memoizedProps,a=a.memoizedState;var i=e.stateNode;try{var u=oa(e.type,l);t=i.getSnapshotBeforeUpdate(u,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(c){an(e,e.return,c)}}break;case 3:if((l&1024)!==0){if(a=e.stateNode.containerInfo,t=a.nodeType,t===9)No(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":No(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=tt(a.memoizedProps,a.stateNode),l=e.memoizedProps,l=at(l.default,l.update),l!=="none"&&Ga(a,t,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(o(163))}if(a=e.sibling,a!==null){a.return=e.return,Un=a;break}Un=e.return}}function kd(n,e,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ke(n,t),a&4&&Gl(5,t);break;case 1:if(Ke(n,t),a&4)if(n=t.stateNode,e===null)try{n.componentDidMount()}catch(u){an(t,t.return,u)}else{var l=oa(t.type,e.memoizedProps);e=e.memoizedState;try{n.componentDidUpdate(l,e,n.__reactInternalSnapshotBeforeUpdate)}catch(u){an(t,t.return,u)}}a&64&&Od(t),a&512&&Je(t,t.return);break;case 3:if(Ke(n,t),a&64&&(n=t.updateQueue,n!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{hf(n,e)}catch(u){an(t,t.return,u)}}break;case 27:e===null&&a&4&&Ld(t);case 26:case 5:Ke(n,t),e===null&&a&4&&Us(t),a&512&&Je(t,t.return);break;case 12:Ke(n,t);break;case 31:Ke(n,t),a&4&&Vd(n,t);break;case 13:Ke(n,t),a&4&&Xd(n,t),a&64&&(n=t.memoizedState,n!==null&&(n=n.dehydrated,n!==null&&(t=Bg.bind(null,t),vh(n,t))));break;case 22:if(a=t.memoizedState!==null||Dn,!a){var i=e!==null&&e.memoizedState!==null||en;e=Dn,l=en,Dn=a,(en=i)&&!l?(a=2,(t.subtreeFlags&8772)!==0&&(a|=1),He(n,t,a)):Ke(n,t),Dn=e,en=l}break;case 30:Ke(n,t),a&512&&Je(t,t.return);break;case 7:a&512&&Je(t,t.return);default:Ke(n,t)}}function Js(n,e){for(n=n.child;n!==null;)Id(n,e),n=n.sibling}function Id(n,e){switch(n.tag){case 5:case 26:try{var t=n.stateNode;if(e){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=n.stateNode,i=n.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(s){an(n,n.return,s)}Ys(n,e);break;case 6:try{n.stateNode.nodeValue=e?"":n.memoizedProps,K=!0}catch(s){an(n,n.return,s)}break;case 18:try{var c=n.stateNode;e?zm(c,!0):zm(n.stateNode,!1)}catch(s){an(n,n.return,s)}break;case 22:case 23:n.memoizedState===null&&Js(n,e);break;default:Js(n,e)}}function Ys(n,e){if(n.subtreeFlags&67108864)for(n=n.child;n!==null;){n:{var t=n,a=e;switch(t.tag){case 4:Id(t,a);break n;case 22:t.memoizedState===null&&Ys(t,a);break n;default:Ys(t,a)}}n=n.sibling}}function Gd(n){var e=n.alternate;e!==null&&(n.alternate=null,Gd(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&hi(e)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}var pn=null,te=!1;function Ue(n,e,t){for(t=t.child;t!==null;)qd(n,e,t),t=t.sibling}function qd(n,e,t){if(re&&typeof re.onCommitFiberUnmount=="function")try{re.onCommitFiberUnmount(dl,t)}catch{}switch(t.tag){case 26:en||Gn(t,e),Ue(n,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!en&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:en||Gn(t,e),ql(t);var a=pn,l=te;jt(t.type)&&(pn=t.stateNode,te=!1),Ue(n,e,t),Ym(t.stateNode,t.type,t.memoizedProps),pn=a,te=l;break;case 5:en||Gn(t,e),ql(t);case 6:if(t.tag===6&&ql(t),a=pn,l=te,pn=null,Ue(n,e,t),pn=a,te=l,pn!==null)if(te)try{(pn.nodeType===9?pn.body:pn.nodeName==="HTML"?pn.ownerDocument.body:pn).removeChild(t.stateNode),K=!0}catch(i){an(t,e,i)}else try{pn.removeChild(t.stateNode),K=!0}catch(i){an(t,e,i)}break;case 18:pn!==null&&(te?(n=pn,Lm(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.stateNode),ul(n)):Lm(pn,t.stateNode));break;case 4:a=pn,l=te,pn=t.stateNode.containerInfo,te=!0,Ue(n,e,t),pn=a,te=l;break;case 0:case 11:case 14:case 15:Lt(2,t,e),en||Lt(4,t,e),Ue(n,e,t);break;case 1:en||(Gn(t,e),a=t.stateNode,typeof a.componentWillUnmount=="function"&&Md(t,e,a)),Ue(n,e,t);break;case 21:Ue(n,e,t);break;case 22:en=(a=en)||t.memoizedState!==null,Ue(n,e,t),en=a;break;case 30:Gn(t,e),Ue(n,e,t);break;case 7:en||Gn(t,e),Ue(n,e,t);break;default:Ue(n,e,t)}}function Vd(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{ul(n)}catch(t){an(e,e.return,t)}}}function Xd(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{ul(n)}catch(t){an(e,e.return,t)}}function Rg(n){switch(n.tag){case 31:case 13:case 19:var e=n.stateNode;return e===null&&(e=n.stateNode=new jd),e;case 22:return n=n.stateNode,e=n._retryCache,e===null&&(e=n._retryCache=new jd),e;default:throw Error(o(435,n.tag))}}function du(n,e){var t=Rg(n);e.forEach(function(a){if(!t.has(a)){t.add(a);var l=jg.bind(null,n,a);a.then(l,l)}})}function Pn(n,e,t){var a=e.deletions;if(a!==null)for(var l=0;l<a.length;l++){var i=a[l],u=n,c=e,s=c;n:for(;s!==null;){switch(s.tag){case 27:if(jt(s.type)){pn=s.stateNode,te=!1;break n}break;case 5:pn=s.stateNode,te=!1;break n;case 3:case 4:pn=s.stateNode.containerInfo,te=!0;break n}s=s.return}if(pn===null)throw Error(o(160));qd(u,c,i),pn=null,te=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Jd(e,n,t),e=e.sibling}var we=null;function Jd(n,e,t){var a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=n.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var u=a[i];u.ref.impl=u.nextImpl}Pn(e,n,t),Zn(n),l&4&&(Lt(3,n,n.return),Gl(3,n),Lt(5,n,n.return));break;case 1:Pn(e,n,t),Zn(n),l&512&&(en||a===null||Gn(a,a.return)),l&64&&Dn&&(n=n.updateQueue,n!==null&&(e=n.callbacks,e!==null&&(t=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=t===null?e:t.concat(e))));break;case 26:if(i=we,Pn(e,n,t),Zn(n),l&512&&(en||a===null||Gn(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,t=n.memoizedState,a===null)if(t===null)if(n.stateNode===null)if(Dn)n.stateNode=Mm(n.type,n.memoizedProps,e.containerInfo,n);else{n:{e=n.type,t=n.memoizedProps,l=i.ownerDocument||i;e:switch(e){case"title":a=l.getElementsByTagName("title")[0],(!a||a[gl]||a[Bn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(e),l.head.insertBefore(a,l.querySelector("head > title"))),qn(a,e,t),a[Bn]=n,Ln(a),e=a;break n;case"link":if(i=Wm("link","href",l).get(e+(t.href||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(u,1);break e}}a=l.createElement(e),qn(a,e,t),l.head.appendChild(a);break;case"meta":if(i=Wm("meta","content",l).get(e+(t.content||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(u,1);break e}}a=l.createElement(e),qn(a,e,t),l.head.appendChild(a);break;default:throw Error(o(468,e))}a[Bn]=n,Ln(a),e=a}n.stateNode=e}else Dn||Lo(i,n.type,n.stateNode);else n.stateNode=Fm(i,t,n.memoizedProps);else l!==t?(l===null?(e=a.stateNode,e===null||en||e.parentNode.removeChild(e)):l.count--,t===null?Dn||Lo(i,n.type,n.stateNode):Fm(i,t,n.memoizedProps)):t===null&&n.stateNode!==null&&ws(n,n.memoizedProps,a.memoizedProps);break;case 27:Pn(e,n,t),Zn(n),l&512&&(en||a===null||Gn(a,a.return)),a!==null&&l&4&&ws(n,n.memoizedProps,a.memoizedProps);break;case 5:if(i=Pe,Pe=!1,Pn(e,n,t),Pe=i,Zn(n),l&512&&(en||a===null||Gn(a,a.return)),n.flags&32){e=n.stateNode;try{Ca(e,""),K=!0}catch(S){an(n,n.return,S)}}l&4&&n.stateNode!=null&&(e=n.memoizedProps,ws(n,e,a!==null?a.memoizedProps:e)),l&1024&&(Vs=!0);break;case 6:if(Pn(e,n,t),Zn(n),l&4){if(n.stateNode===null)throw Error(o(162));e=n.memoizedProps,t=n.stateNode;try{t.nodeValue=e,K=!0}catch(S){an(n,n.return,S)}}break;case 3:if(K=!1,Ou=null,i=we,we=Wl(e.containerInfo),Pn(e,n,t),we=i,Zn(n),l&4&&a!==null&&a.memoizedState.isDehydrated)try{ul(e.containerInfo)}catch(S){an(n,n.return,S)}Vs&&(Vs=!1,Yd(n)),K=!1;break;case 4:l=Pe,Pe=Dn,a=fr(),i=we,we=Wl(n.stateNode.containerInfo),Pn(e,n,t),Zn(n),we=i,K&&Vl&&(ru=!0),K=a,Pe=l;break;case 12:Pn(e,n,t),Zn(n);break;case 31:Pn(e,n,t),Zn(n),l&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,du(n,e)));break;case 13:Pn(e,n,t),Zn(n),n.child.flags&8192&&n.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(gu=oe()),l&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,du(n,e)));break;case 22:i=n.memoizedState!==null,u=a!==null&&a.memoizedState!==null;var c=Dn,s=en,p=Pe;Dn=c||i,Pe=p||i,en=s||u,Pn(e,n,t),en=s,Pe=p,Dn=c,Zn(n),l&8192&&(e=n.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,!i||a===null||u||Dn||en||(e=u||en,t=Dn,a=en,Dn=i||Dn,en=e,zt(n,2),Dn=t,en=a),!i&&Pe||Js(n,i)),l&4&&(e=n.updateQueue,e!==null&&(t=e.retryQueue,t!==null&&(e.retryQueue=null,du(n,t))));break;case 19:Pn(e,n,t),Zn(n),l&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,du(n,e)));break;case 30:l&512&&(en||a===null||Gn(a,a.return)),l=fr(),i=Vl,u=(t&335544064)===t,c=n.memoizedProps,Vl=u&&at(c.default,c.update)!=="none",Pn(e,n,t),Zn(n),u&&a!==null&&K&&(n.flags|=4),Vl=i,K=l;break;case 21:break;case 7:l&512&&(en||a===null||Gn(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=n);default:Pn(e,n,t),Zn(n)}}function Zn(n){var e=n.flags;if(e&2){try{for(var t,a=n.return;a!==null;){if(xd(a)){t=a;break}a=a.return}a=null;for(var l=n.return;l!==null;){if(Ds(l)){var i=l.stateNode;a===null?a=[i]:a.push(i)}if(zs(l))break;l=l.return}var u=a;if(t==null)throw Error(o(160));switch(t.tag){case 27:var c=t.stateNode,s=Hs(n);uu(n,s,c,u);break;case 5:var p=t.stateNode;t.flags&32&&(Ca(p,""),t.flags&=-33);var S=Hs(n);uu(n,S,p,u);break;case 3:case 4:var b=t.stateNode.containerInfo,d=Hs(n);Bs(n,d,b,u);break;default:throw Error(o(161))}}catch(h){an(n,n.return,h)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function Yd(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var e=n;Yd(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,il=!0,e.reset(),il=!1),n=n.sibling}}function qa(n,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)Qd(e,n),e=e.sibling;else Bd(e)}function Qd(n,e){var t=n.alternate;if(t===null)js(n,!1);else switch(n.tag){case 3:if(Xs=Ze=!1,Dd(),qa(e,n),!Ze&&!ru){if(n=Ye,n!==null)for(var a=0;a<n.length;a+=3){t=n[a];var l=n[a+1];Um(t,n[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}n=e.containerInfo,n=n.nodeType===9?n.documentElement:n.ownerDocument.documentElement,n!==null&&n.style.viewTransitionName===""&&(n.style.viewTransitionName="none",n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),n.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Xs=!0}Ye=null;break;case 5:qa(e,n);break;case 4:a=Ze,Ze=!1,qa(e,n),Ze&&(ru=!0),Ze=a;break;case 22:n.memoizedState===null&&(t.memoizedState!==null?js(n,!1):qa(e,n));break;case 30:a=Ze,l=Dd(),Ze=!1,qa(e,n),Ze&&(n.flags|=4);var i=n.memoizedProps,u=n.stateNode;e=tt(i,u),u=tt(t.memoizedProps,u);var c=at(i.default,i.update);c==="none"?e=!1:(i=t.memoizedState,t.memoizedState=null,t=n.child,ee=0,e=qs(n,t,e,u,c,i,!0),ee!==(i===null?0:i.length)&&(n.flags|=32)),(n.flags&4)!==0&&e?(Za(n,n.memoizedProps.onUpdate),Ye=l):l!==null&&(l.push.apply(l,Ye),Ye=l),Ze=(n.flags&32)!==0?!0:a;break;default:qa(e,n)}}function Ke(n,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)kd(n,e.alternate,e),e=e.sibling}function zt(n,e){for(n=n.child;n!==null;){var t=n,a=e;switch(t.tag){case 0:case 11:case 14:case 15:Lt(4,t,t.return),zt(t,a);break;case 1:Gn(t,t.return);var l=t.stateNode;typeof l.componentWillUnmount=="function"&&Md(t,t.return,l),zt(t,a);break;case 27:(a&2)!==0&&Ym(t.stateNode,t.type,t.memoizedProps);case 5:Gn(t,t.return),t.tag!==5&&t.tag!==27||ql(t),zt(t,a);break;case 6:ql(t);break;case 26:Gn(t,t.return),l=t.stateNode,t.memoizedState!==null||l===null||en||l.parentNode.removeChild(l),zt(t,a);break;case 22:t.memoizedState===null&&zt(t,a);break;case 30:Gn(t,t.return),zt(t,a);break;case 7:Gn(t,t.return);default:zt(t,a)}n=n.sibling}}function He(n,e,t){for(t=(e.subtreeFlags&8772)!==0?t:t&-2,e=e.child;e!==null;){var a=e.alternate,l=n,i=e,u=i.flags,c=(t&1)!==0;switch(i.tag){case 0:case 11:case 15:He(l,i,t),Gl(4,i);break;case 1:if(He(l,i,t),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(S){an(a,a.return,S)}if(a=i,l=a.updateQueue,l!==null){var s=a.stateNode;try{var p=l.shared.hiddenCallbacks;if(p!==null)for(l.shared.hiddenCallbacks=null,l=0;l<p.length;l++)gf(p[l],s)}catch(S){an(a,a.return,S)}}c&&u&64&&Od(i),Je(i,i.return);break;case 27:(t&2)!==0&&Ld(i);case 5:i.tag!==5&&i.tag!==27||Ad(i),He(l,i,t),c&&a===null&&u&4&&Us(i),Je(i,i.return);break;case 6:Ad(i);break;case 26:s=i.stateNode,i.memoizedState!==null||s===null||Dn||Lo(Wl(s.ownerDocument),i.type,s),He(l,i,t),c&&a===null&&u&4&&Us(i),Je(i,i.return);break;case 12:He(l,i,t);break;case 31:He(l,i,t),c&&u&4&&Vd(l,i);break;case 13:He(l,i,t),c&&u&4&&Xd(l,i);break;case 22:i.memoizedState===null&&He(l,i,t),Je(i,i.return);break;case 30:He(l,i,t),Je(i,i.return);break;case 7:Je(i,i.return);default:He(l,i,t)}e=e.sibling}}function Qs(n,e){var t=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(n!=null&&n.refCount++,t!=null&&Ml(t))}function Ps(n,e){n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&Ml(n))}function Me(n,e,t,a){var l=(t&335544064)===t;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)Pd(n,e,t,a),e=e.sibling;else l&&Hd(e)}function Pd(n,e,t,a){var l=(t&335544064)===t;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&ou(e);var i=e.flags;switch(e.tag){case 0:case 11:case 15:Me(n,e,t,a),i&2048&&Gl(9,e);break;case 1:Me(n,e,t,a);break;case 3:Me(n,e,t,a),l&&Xs&&(n=n.containerInfo,n=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,n.style.viewTransitionName==="root"&&(n.style.viewTransitionName=""),n=n.ownerDocument.documentElement,n!==null&&n.style.viewTransitionName==="none"&&(n.style.viewTransitionName="")),i&2048&&(i=null,e.alternate!==null&&(i=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==i&&(e.refCount++,i!=null&&Ml(i)));break;case 12:if(i&2048){Me(n,e,t,a),i=e.stateNode;try{var u=e.memoizedProps,c=u.id,s=u.onPostCommit;typeof s=="function"&&s(c,e.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(p){an(e,e.return,p)}}else Me(n,e,t,a);break;case 31:Me(n,e,t,a);break;case 13:Me(n,e,t,a);break;case 23:break;case 22:u=e.stateNode,c=e.alternate,e.memoizedState!==null?(l&&c!==null&&c.memoizedState===null&&ou(c),u._visibility&2?Me(n,e,t,a):Xl(n,e)):(l&&c!==null&&c.memoizedState!==null&&ou(e),u._visibility&2?Me(n,e,t,a):(u._visibility|=2,Va(n,e,t,a,(e.subtreeFlags&10256)!==0||!1))),i&2048&&Qs(c,e);break;case 24:Me(n,e,t,a),i&2048&&Ps(e.alternate,e);break;case 30:l&&(i=e.alternate,i!==null&&(Qe(i.child,!0),Qe(e.child,!0))),Me(n,e,t,a);break;default:Me(n,e,t,a)}}function Va(n,e,t,a,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=n,u=e,c=t,s=a,p=u.flags;switch(u.tag){case 0:case 11:case 15:Va(i,u,c,s,l),Gl(8,u);break;case 23:break;case 22:var S=u.stateNode;u.memoizedState!==null?S._visibility&2?Va(i,u,c,s,l):Xl(i,u):(S._visibility|=2,Va(i,u,c,s,l)),l&&p&2048&&Qs(u.alternate,u);break;case 24:Va(i,u,c,s,l),l&&p&2048&&Ps(u.alternate,u);break;default:Va(i,u,c,s,l)}e=e.sibling}}function Xl(n,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=n,a=e,l=a.flags;switch(a.tag){case 22:Xl(t,a),l&2048&&Qs(a.alternate,a);break;case 24:Xl(t,a),l&2048&&Ps(a.alternate,a);break;default:Xl(t,a)}e=e.sibling}}var ra=8192;function fa(n,e,t){if(n.subtreeFlags&ra)for(n=n.child;n!==null;)Zd(n,e,t),n=n.sibling}function Zd(n,e,t){switch(n.tag){case 26:fa(n,e,t),n.flags&ra&&(n.memoizedState!==null?zh(t,we,n.memoizedState,n.memoizedProps):(n=n.stateNode,(e&335544128)===e&&tp(t,n)));break;case 5:fa(n,e,t),n.flags&ra&&(n=n.stateNode,(e&335544128)===e&&tp(t,n));break;case 3:case 4:var a=we;we=Wl(n.stateNode.containerInfo),fa(n,e,t),we=a;break;case 22:n.memoizedState===null&&(a=n.alternate,a!==null&&a.memoizedState!==null?(a=ra,ra=16777216,fa(n,e,t),ra=a):fa(n,e,t));break;case 30:if((n.flags&ra)!==0&&(a=n.memoizedProps.name,a!=null&&a!=="auto")){var l=n.stateNode;l.paired=null,ge===null&&(ge=new Map),ge.set(a,l)}fa(n,e,t);break;default:fa(n,e,t)}}function Kd(n){var e=n.alternate;if(e!==null&&(n=e.child,n!==null)){e.child=null;do e=n.sibling,n.sibling=null,n=e;while(n!==null)}}function Jl(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var a=e[t];Un=a,Wd(a,n)}Kd(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Fd(n),n=n.sibling}function Fd(n){switch(n.tag){case 0:case 11:case 15:Jl(n),n.flags&2048&&Lt(9,n,n.return);break;case 3:Jl(n);break;case 12:Jl(n);break;case 22:var e=n.stateNode;n.memoizedState!==null&&e._visibility&2&&(n.return===null||n.return.tag!==13)?(e._visibility&=-3,mu(n)):Jl(n);break;default:Jl(n)}}function mu(n){var e=n.deletions;if((n.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var a=e[t];Un=a,Wd(a,n)}Kd(n)}for(n=n.child;n!==null;){switch(e=n,e.tag){case 0:case 11:case 15:Lt(8,e,e.return),mu(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,mu(e));break;default:mu(e)}n=n.sibling}}function Wd(n,e){for(;Un!==null;){var t=Un;switch(t.tag){case 0:case 11:case 15:Lt(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ml(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,Un=a;else n:for(t=n;Un!==null;){a=Un;var l=a.sibling,i=a.return;if(Gd(a),a===t){Un=null;break n}if(l!==null){l.return=i,Un=l;break n}Un=i}}}var Og={getCacheForType:function(n){var e=jn(Tn),t=e.data.get(n);return t===void 0&&(t=n(),e.data.set(n,t)),t},cacheSignal:function(){return jn(Tn).controller.signal}},Mg=typeof WeakMap=="function"?WeakMap:Map,$=0,sn=null,X=null,Y=0,tn=0,he=null,Dt=!1,Xa=!1,Zs=!1,dt=0,vn=0,Ut=0,da=0,pu=0,Se=0,Ja=0,Yl=null,ae=null,Ks=!1,gu=0,$d=0,hu=1/0,Su=null,wt=null,gn=0,Be=null,ma=null,Fe=0,Fs=0,Ws=null,nm=null,Ya=null,Qa=null,Pa=null,Ql=0,vu=null;function ve(){return($&2)!==0&&Y!==0?Y&-Y:D.T!==null?so():tr()}function em(){if(Se===0)if((Y&536870912)===0||V){var n=di;di<<=1,(di&3932160)===0&&(di=262144),Se=n}else Se=536870912;return n=kn.current,n!==null&&(n.flags|=32),Se}function Za(n,e){if(e!=null){var t=n.stateNode,a=t.ref;a===null&&(a=t.ref=wm(tt(n.memoizedProps,t))),Qa===null&&(Qa=[]),Qa.push(e.bind(null,a))}}function le(n,e,t){(n===sn&&(tn===2||tn===9)||n.cancelPendingCommit!==null)&&(Ka(n,0),Ht(n,Y,Se,!1)),pl(n,t),(($&2)===0||n!==sn)&&(n===sn&&(($&2)===0&&(da|=t),vn===4&&Ht(n,Y,Se,!1)),We(n))}function tm(n,e,t){if(($&6)!==0)throw Error(o(327));var a=!t&&(e&127)===0&&(e&n.expiredLanes)===0||ml(n,e),l=a?Lg(n,e):no(n,e,!0),i=a;do{if(l===0){Xa&&!a&&Ht(n,e,0,!1);break}else{if(t=n.current.alternate,i&&!Ag(t)){l=no(n,e,!1),i=!1;continue}if(l===2){if(i=e,n.errorRecoveryDisabledLanes&i)var u=0;else u=n.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){e=u;n:{var c=n;l=Yl;var s=c.current.memoizedState.isDehydrated;if(s&&(Ka(c,u).flags|=256),u=no(c,u,!1),u!==2&&u!==6){if(Zs&&!s){c.errorRecoveryDisabledLanes|=i,da|=i,l=4;break n}i=ae,ae=l,i!==null&&(ae===null?ae=i:ae.push.apply(ae,i))}l=u}if(i=!1,l!==2)continue}}if(l===1){Ka(n,0),Ht(n,e,0,!0);break}n:{switch(a=n,i=l,i){case 0:case 1:throw Error(o(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Ht(a,e,Se,!Dt);break n;case 2:ae=null;break;case 3:case 5:break;default:throw Error(o(329))}if((e&62914560)===e&&(l=gu+300-oe(),10<l)){if(Ht(a,e,Se,!Dt),pi(a,0,!0)!==0)break n;Fe=e,a.timeoutHandle=bo(am.bind(null,a,t,ae,Su,Ks,e,Se,da,Ja,Dt,i,"Throttled",-0,0),l);break n}am(a,t,ae,Su,Ks,e,Se,da,Ja,Dt,i,null,-0,0)}}break}while(!0);We(n)}function am(n,e,t,a,l,i,u,c,s,p,S,b,d,h){n.timeoutHandle=-1;var N=e.subtreeFlags,A=(i&335544064)===i;if(b=null,(A||N&8192||(N&16785408)===16785408)&&(b={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qe},ge=null,Zd(e,i,b),A&&(N=b,A=n.containerInfo,A=(A.nodeType===9?A:A.ownerDocument).__reactViewTransition,A!=null&&(N.count++,N.waitingForViewTransition=!0,N=ei.bind(N),A.finished.then(N,N))),N=(i&62914560)===i?gu-oe():(i&4194048)===i?$d-oe():0,N=Dh(b,N),N!==null)){Fe=i,n.cancelPendingCommit=N(fm.bind(null,n,e,i,t,a,l,u,c,s,p,S,b,null,d,h)),Ht(n,i,u,!p);return}fm(n,e,i,t,a,l,u,c,s,p,S,b)}function Ag(n){for(var e=n;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var l=t[a],i=l.getSnapshot;l=l.value;try{if(!me(i(),l))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ht(n,e,t,a){e=Fo(n,e),e&=~pu,e&=~da,n.suspendedLanes|=e,n.pingedLanes&=~e,a&&(n.warmLanes|=e),a=n.expirationTimes;for(var l=e;0<l;){var i=31-fe(l),u=1<<i;a[i]=-1,l&=~u}t!==0&&$o(n,t,e)}function yu(){return($&6)===0?(Pl(0),!1):!0}function $s(){if(X!==null){if(tn===0)var n=X.return;else n=X,ut=na=null,cs(n),Ha=null,Ll=0,n=X;for(;n!==null;)Rd(n.alternate,n),n=n.return;X=null}}function Ka(n,e){var t=n.timeoutHandle;return t!==-1&&(n.timeoutHandle=-1,$g(t)),t=n.cancelPendingCommit,t!==null&&(n.cancelPendingCommit=null,t()),Fe=0,$s(),sn=n,X=t=lt(n.current,null),Y=e,tn=0,he=null,Dt=!1,Xa=ml(n,e),Zs=!1,Ja=Se=pu=da=Ut=vn=0,ae=Yl=null,Ks=!1,dt=Fo(n,e),Oi(),t}function lm(n,e){B=null,D.H=Wi,e===wa||e===ji?(e=ff(),tn=3):e===Pc?(e=ff(),tn=4):tn=e===Ts?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,he=e,X===null&&(vn=1,$i(n,Ne(e,n.current)))}function im(){var n=kn.current;return n===null?!0:(Y&4194048)===Y?Jn===null:(Y&62914560)===Y||(Y&536870912)!==0?n===Jn:!1}function um(){var n=D.H;return D.H=Wi,n===null?Wi:n}function cm(){var n=D.A;return D.A=Og,n}function bu(){vn=4,Dt||(Y&4194048)!==Y&&kn.current!==null||(Xa=!0),(Ut&134217727)===0&&(da&134217727)===0||sn===null||Ht(sn,Y,Se,!1)}function no(n,e,t){var a=$;$|=2;var l=um(),i=cm();(sn!==n||Y!==e)&&(Su=null,Ka(n,e)),e=!1;var u=vn;n:do try{if(tn!==0&&X!==null){var c=X,s=he;switch(tn){case 8:$s(),u=6;break n;case 3:case 2:case 9:case 6:kn.current===null&&(e=!0);var p=tn;if(tn=0,he=null,Fa(n,c,s,p),t&&Xa){u=0;break n}break;default:p=tn,tn=0,he=null,Fa(n,c,s,p)}}xg(),u=vn;break}catch(S){lm(n,S)}while(!0);return e&&n.shellSuspendCounter++,ut=na=null,$=a,D.H=l,D.A=i,X===null&&(sn=null,Y=0,Oi()),u}function xg(){for(;X!==null;)sm(X)}function Lg(n,e){var t=$;$|=2;var a=um(),l=cm();sn!==n||Y!==e?(Su=null,hu=oe()+500,Ka(n,e)):Xa=ml(n,e);n:do try{if(tn!==0&&X!==null){e=X;var i=he;e:switch(tn){case 1:tn=0,he=null,Fa(n,e,i,1);break;case 2:case 9:if(of(i)){tn=0,he=null,om(e);break}e=function(){tn!==2&&tn!==9||sn!==n||(tn=7),We(n)},i.then(e,e);break n;case 3:tn=7;break n;case 4:tn=5;break n;case 7:of(i)?(tn=0,he=null,om(e)):(tn=0,he=null,Fa(n,e,i,7));break;case 5:var u=null;switch(X.tag){case 26:u=X.memoizedState;case 5:case 27:var c=X;if(u?np(u):c.stateNode.complete){tn=0,he=null;var s=c.sibling;if(s!==null)X=s;else{var p=c.return;p!==null?(X=p,Eu(p)):X=null}break e}}tn=0,he=null,Fa(n,e,i,5);break;case 6:tn=0,he=null,Fa(n,e,i,6);break;case 8:$s(),vn=6;break n;default:throw Error(o(462))}}zg();break}catch(S){lm(n,S)}while(!0);return ut=na=null,D.H=a,D.A=l,$=t,X!==null?0:(sn=null,Y=0,Oi(),vn)}function zg(){for(;X!==null&&!Zp();)sm(X)}function sm(n){var e=Nd(n.alternate,n,dt);n.memoizedProps=n.pendingProps,e===null?Eu(n):X=e}function om(n){var e=n,t=e.alternate;switch(e.tag){case 15:case 0:e=Sd(t,e,e.pendingProps,e.type,void 0,Y);break;case 11:e=Sd(t,e,e.pendingProps,e.type.render,e.ref,Y);break;case 5:cs(e);var a=e;a===zn&&(V?(Di(a),a.tag===5&&a.stateNode!=null&&(rn=a.stateNode)):(Di(a),V=!0));default:Rd(t,e),e=X=Fr(e,dt),e=Nd(t,e,dt)}n.memoizedProps=n.pendingProps,e===null?Eu(n):X=e}function Fa(n,e,t,a){ut=na=null,cs(e),Ha=null,Ll=0;var l=e.return;try{if(yg(n,l,e,t,Y)){vn=1,$i(n,Ne(t,n.current)),X=null;return}}catch(i){if(l!==null)throw X=l,i;vn=1,$i(n,Ne(t,n.current)),X=null;return}e.flags&32768?(V||a===1?n=!0:Xa||(Y&536870912)!==0?n=!1:(Dt=n=!0,(a===2||a===9||a===3||a===6)&&(a=kn.current,a!==null&&a.tag===13&&(a.flags|=16384))),rm(e,n)):Eu(e)}function Eu(n){var e=n;do{if((e.flags&32768)!==0){rm(e,Dt);return}n=e.return;var t=Cg(e.alternate,e,dt);if(t!==null){X=t;return}if(e=e.sibling,e!==null){X=e;return}X=e=n}while(e!==null);vn===0&&(vn=5)}function rm(n,e){do{var t=Ng(n.alternate,n);if(t!==null){t.flags&=32767,X=t;return}if(t=n.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(n=n.sibling,n!==null)){X=n;return}X=n=t}while(n!==null);vn=6,X=null}function fm(n,e,t,a,l,i,u,c,s,p,S,b){n.cancelPendingCommit=null;do Tu();while(gn!==0);if(($&6)!==0)throw Error(o(327));if(e!==null){if(e===n.current)throw Error(o(177));n===sn&&(X=sn=null,Y=0),ma=e,Be=n,Fe=t,Ws=l,nm=a,Dg(n,e,t,u,c,s,b)}}function Dg(n,e,t,a,l,i,u){var c=e.lanes|e.childLanes;if(Fs=c,c|=wc,i0(n,t,c,a,l,i),Qa=null,(t&335544064)===t?(Pa=cg(n),a=10262):(Pa=null,a=10256),(e.subtreeFlags&a)!==0||(e.flags&a)!==0?(n.callbackNode=null,n.callbackPriority=0,kg(ri,function(){return lo(),null})):(n.callbackNode=null,n.callbackPriority=0),cu=!1,a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=D.T,D.T=null,l=W.p,W.p=2,i=$,$|=4;try{_g(n,e,t)}finally{$=i,W.p=l,D.T=a}}gn=1,cu?Ya=ih(u,n.containerInfo,Pa,eo,to,wg,ao,lo,Ug):(eo(),to(),ao())}function Ug(n){if(gn!==0){var e=Be.onRecoverableError;e(n,{componentStack:null})}}function wg(){gn===3&&(gn=0,Qd(ma,Be),gn=4)}function eo(){if(gn===1){gn=0;var n=Be,e=ma,t=Fe,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=D.T,D.T=null;var l=W.p;W.p=2;var i=$;$|=4;try{Vl=ru=!1,Jd(e,n,t),t=So;var u=Gr(n.containerInfo),c=t.focusedElem,s=t.selectionRange;if(u!==c&&c&&c.ownerDocument&&Ir(c.ownerDocument.documentElement,c)){if(s!==null&&xc(c)){var p=s.start,S=s.end;if(S===void 0&&(S=p),"selectionStart"in c)c.selectionStart=p,c.selectionEnd=Math.min(S,c.value.length);else{var b=c.ownerDocument||document,d=b&&b.defaultView||window;if(d.getSelection){var h=d.getSelection(),N=c.textContent.length,A=Math.min(s.start,N),j=s.end===void 0?A:Math.min(s.end,N);!h.extend&&A>j&&(u=j,j=A,A=u);var m=kr(c,A),f=kr(c,j);if(m&&f&&(h.rangeCount!==1||h.anchorNode!==m.node||h.anchorOffset!==m.offset||h.focusNode!==f.node||h.focusOffset!==f.offset)){var g=b.createRange();g.setStart(m.node,m.offset),h.removeAllRanges(),A>j?(h.addRange(g),h.extend(f.node,f.offset)):(g.setEnd(f.node,f.offset),h.addRange(g))}}}}for(b=[],h=c;h=h.parentNode;)h.nodeType===1&&b.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<b.length;c++){var y=b[c];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}il=!!ho,So=ho=null}finally{$=i,W.p=l,D.T=a}}n.current=e,gn=2}}function to(){if(gn===2){gn=0;var n=Be,e=ma,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=D.T,D.T=null;var a=W.p;W.p=2;var l=$;$|=4;try{kd(n,e.alternate,e)}finally{$=l,W.p=a,D.T=t}}gn=3}}function ao(){if(gn===4||gn===3){gn=0;var n=Ya;Ya=null,Kp();var e=Be,t=ma,a=Fe,l=nm,i=(a&335544064)===a?10262:10256;if((t.subtreeFlags&i)!==0||(t.flags&i)!==0?gn=5:(gn=0,ma=Be=null,dm(e,e.pendingLanes)),i=e.pendingLanes,i===0&&(wt=null),dc(a),t=t.stateNode,re&&typeof re.onCommitFiberRoot=="function")try{re.onCommitFiberRoot(dl,t,void 0,(t.current.flags&128)===128)}catch{}if(l!==null){t=D.T,i=W.p,W.p=2,D.T=null;try{for(var u=e.onRecoverableError,c=0;c<l.length;c++){var s=l[c];u(s.value,{componentStack:s.stack})}}finally{D.T=t,W.p=i}}if(l=Qa,u=Pa,Pa=null,l!==null&&(Qa=null,u===null&&(u=[]),n!==null))for(s=0;s<l.length;s++)t=(0,l[s])(u),t!==void 0&&n.finished.finally(t);(Fe&3)!==0&&Tu(),We(e),i=e.pendingLanes,(a&261930)!==0&&(i&42)!==0?e===vu?Ql++:(Ql=0,vu=e):(Ql=0,vu=null),Pl(0)}}function dm(n,e){(n.pooledCacheLanes&=e)===0&&(e=n.pooledCache,e!=null&&(n.pooledCache=null,Ml(e)))}function Tu(){return Ya!==null&&(Ya.skipTransition(),Ya=null),eo(),to(),ao(),lo()}function lo(){if(gn!==5)return!1;var n=Be,e=Fs;Fs=0;var t=dc(Fe),a=D.T,l=W.p;try{W.p=32>t?32:t,D.T=null,t=Ws,Ws=null;var i=Be,u=Fe;if(gn=0,ma=Be=null,Fe=0,($&6)!==0)throw Error(o(331));var c=$;if($|=4,Fd(i.current),Pd(i,i.current,u,t),$=c,Pl(0,!1),re&&typeof re.onPostCommitFiberRoot=="function")try{re.onPostCommitFiberRoot(dl,i)}catch{}return!0}finally{W.p=l,D.T=a,dm(n,e)}}function mm(n,e,t){e=Ne(t,e),e=Es(n.stateNode,e,2),n=Ot(n,e,2),n!==null&&(pl(n,2),We(n))}function an(n,e,t){if(n.tag===3)mm(n,n,t);else for(;e!==null;){if(e.tag===3){mm(e,n,t);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(wt===null||!wt.has(a))){n=Ne(t,n),t=od(2),a=Ot(e,t,2),a!==null&&(rd(t,a,e,n),pl(a,2),We(a));break}}e=e.return}}function io(n,e,t){var a=n.pingCache;if(a===null){a=n.pingCache=new Mg;var l=new Set;a.set(e,l)}else l=a.get(e),l===void 0&&(l=new Set,a.set(e,l));l.has(t)||(Zs=!0,l.add(t),n=Hg.bind(null,n,e,t),e.then(n,n))}function Hg(n,e,t){var a=n.pingCache;a!==null&&a.delete(e),n.pingedLanes|=n.suspendedLanes&t,n.warmLanes&=~t,sn===n&&(Y&t)===t&&((vn===4||vn===3&&(Y&62914560)===Y&&300>oe()-gu)&&($&2)===0?Ka(n,0):pu|=t,Ja===Y&&(Ja=0)),We(n)}function pm(n,e){e===0&&(e=Wo()),n=Ft(n,e),n!==null&&(pl(n,e),We(n))}function Bg(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),pm(n,t)}function jg(n,e){var t=0;switch(n.tag){case 31:case 13:var a=n.stateNode,l=n.memoizedState;l!==null&&(t=l.retryLane);break;case 19:a=n.stateNode;break;case 22:a=n.stateNode._retryCache;break;default:throw Error(o(314))}a!==null&&a.delete(e),pm(n,t)}function kg(n,e){return sc(n,e)}var Wa=null,$a=null,uo=!1,Cu=!1,co=!1,Bt=0;function We(n){n!==$a&&n.next===null&&($a===null?Wa=$a=n:$a=$a.next=n),Cu=!0,uo||(uo=!0,Gg())}function Pl(n,e){if(!co&&Cu){co=!0;do for(var t=!1,a=Wa;a!==null;){if(n!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var u=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-fe(42|n)+1)-1,i&=l&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,vm(a,i))}else i=Y,i=pi(a,a===sn?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||ml(a,i)||(t=!0,vm(a,i));a=a.next}while(t);co=!1}}function Ig(){gm()}function gm(){Cu=uo=!1;var n=0;Bt!==0&&Wg()&&(n=Bt);for(var e=oe(),t=null,a=Wa;a!==null;){var l=a.next,i=hm(a,e);i===0?(a.next=null,t===null?Wa=l:t.next=l,l===null&&($a=t)):(t=a,(n!==0||(i&3)!==0)&&(Cu=!0)),a=l}gn!==0&&gn!==5||Pl(n),Bt!==0&&(Bt=0)}function hm(n,e){for(var t=n.suspendedLanes,a=n.pingedLanes,l=n.expirationTimes,i=n.pendingLanes&-62914561;0<i;){var u=31-fe(i),c=1<<u,s=l[u];s===-1?((c&t)===0||(c&a)!==0)&&(l[u]=l0(c,e)):s<=e&&(n.expiredLanes|=c),i&=~c}if(e=sn,t=Y,t=pi(n,n===e?t:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),a=n.callbackNode,t===0||n===e&&(tn===2||tn===9)||n.cancelPendingCommit!==null)return a!==null&&a!==null&&oc(a),n.callbackNode=null,n.callbackPriority=0;if((t&3)===0||ml(n,t)){if(e=t&-t,e===n.callbackPriority)return e;switch(a!==null&&oc(a),dc(t)){case 2:case 8:t=Zo;break;case 32:t=ri;break;case 268435456:t=Ko;break;default:t=ri}return a=Sm.bind(null,n),t=sc(t,a),n.callbackPriority=e,n.callbackNode=t,e}return a!==null&&a!==null&&oc(a),n.callbackPriority=2,n.callbackNode=null,2}function Sm(n,e){if(gn!==0&&gn!==5)return n.callbackNode=null,n.callbackPriority=0,null;var t=n.callbackNode;if(Tu()&&n.callbackNode!==t)return null;var a=Y;return a=pi(n,n===sn?a:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),a===0?null:(tm(n,a,e),hm(n,oe()),n.callbackNode!=null&&n.callbackNode===t?Sm.bind(null,n):null)}function vm(n,e){if(Tu())return null;tm(n,e,!0)}function Gg(){nh(function(){($&6)!==0?sc(Po,Ig):gm()})}function so(){if(Bt===0){var n=aa;n===0&&(n=fi,fi<<=1,(fi&261888)===0&&(fi=256)),Bt=n}return Bt}function ym(n){return n==null||typeof n=="symbol"||typeof n=="boolean"?null:typeof n=="function"?n:yi(n)}function qg(n,e,t,a,l){if(e==="submit"&&t&&t.stateNode===l){var i=ym((l[$n]||null).action),u=a.submitter;u&&(e=(e=u[$n]||null)?ym(e.formAction):u.getAttribute("formAction"),e!==null&&(i=e,u=null));var c=new Ci("action","action",null,a,l);n.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Bt!==0){var s=new FormData(l,u);hs(t,{pending:!0,data:s,method:l.method,action:i},null,s)}}else typeof i=="function"&&(c.preventDefault(),s=new FormData(l,u),hs(t,{pending:!0,data:s,method:l.method,action:i},i,s))},currentTarget:l}]})}}for(var oo=0;oo<Uc.length;oo++){var ro=Uc[oo],Vg=ro.toLowerCase(),Xg=ro[0].toUpperCase()+ro.slice(1);De(Vg,"on"+Xg)}De(Xr,"onAnimationEnd"),De(Jr,"onAnimationIteration"),De(Yr,"onAnimationStart"),De("dblclick","onDoubleClick"),De("focusin","onFocus"),De("focusout","onBlur"),De($0,"onTransitionRun"),De(ng,"onTransitionStart"),De(eg,"onTransitionCancel"),De(Qr,"onTransitionEnd"),Ea("onMouseEnter",["mouseout","mouseover"]),Ea("onMouseLeave",["mouseout","mouseover"]),Ea("onPointerEnter",["pointerout","pointerover"]),Ea("onPointerLeave",["pointerout","pointerover"]),Pt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Pt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Pt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Pt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Pt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Pt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Jg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zl));function bm(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var a=n[t],l=a.event;a=a.listeners;n:{var i=void 0;if(e)for(var u=a.length-1;0<=u;u--){var c=a[u],s=c.instance,p=c.currentTarget;if(c=c.listener,s!==i&&l.isPropagationStopped())break n;i=c,l.currentTarget=p;try{i(l)}catch(S){Ri(S)}l.currentTarget=null,i=s}else for(u=0;u<a.length;u++){if(c=a[u],s=c.instance,p=c.currentTarget,c=c.listener,s!==i&&l.isPropagationStopped())break n;i=c,l.currentTarget=p;try{i(l)}catch(S){Ri(S)}l.currentTarget=null,i=s}}}}function J(n,e){var t=e[lr];t===void 0&&(t=e[lr]=new Set);var a=n+"__bubble";t.has(a)||(Em(e,n,2,!1),t.add(a))}function fo(n,e,t){var a=0;e&&(a|=4),Em(t,n,a,e)}var Nu="_reactListening"+Math.random().toString(36).slice(2);function mo(n){if(!n[Nu]){n[Nu]=!0,cr.forEach(function(t){t!=="selectionchange"&&(Jg.has(t)||fo(t,!1,n),fo(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Nu]||(e[Nu]=!0,fo("selectionchange",!1,e))}}function Em(n,e,t,a){switch(rp(e)){case 2:var l=Bh;break;case 8:l=jh;break;default:l=Do}t=l.bind(null,e,t,n),l=void 0,!bc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),a?l!==void 0?n.addEventListener(e,t,{capture:!0,passive:l}):n.addEventListener(e,t,!0):l!==void 0?n.addEventListener(e,t,{passive:l}):n.addEventListener(e,t,!1)}function po(n,e,t,a,l){var i=a;if((e&1)===0&&(e&2)===0&&a!==null)n:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var c=a.stateNode.containerInfo;if(c===l)break;if(u===4)for(u=a.return;u!==null;){var s=u.tag;if((s===3||s===4)&&u.stateNode.containerInfo===l)return;u=u.return}for(;c!==null;){if(u=Qt(c),u===null)return;if(s=u.tag,s===5||s===6||s===26||s===27){a=i=u;continue n}c=c.parentNode}}a=a.return}br(function(){var p=i,S=vc(t),b=[];n:{var d=Pr.get(n);if(d!==void 0){var h=Ci,N=n;switch(n){case"keypress":if(Ei(t)===0)break n;case"keydown":case"keyup":h=A0;break;case"focusin":N="focus",h=Nc;break;case"focusout":N="blur",h=Nc;break;case"beforeblur":case"afterblur":h=Nc;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Cr;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=S0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=U0;break;case Xr:case Jr:case Yr:h=b0;break;case Qr:h=H0;break;case"scroll":case"scrollend":h=g0;break;case"wheel":h=j0;break;case"copy":case"cut":case"paste":h=T0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=_r;break;case"submit":h=z0;break;case"toggle":case"beforetoggle":h=I0}var A=(e&4)!==0,j=!A&&(n==="scroll"||n==="scrollend"),m=A?d!==null?d+"Capture":null:d;A=[];for(var f=p,g;f!==null;){var y=f;if(g=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||g===null||m===null||(y=Sl(f,m),y!=null&&A.push(Kl(f,y,g))),j)break;f=f.return}0<A.length&&(d=new h(d,N,null,t,S),b.push({event:d,listeners:A}))}}if((e&7)===0){n:{if(h=n==="mouseover"||n==="pointerover",d=n==="mouseout"||n==="pointerout",h&&t!==Sc&&(N=t.relatedTarget||t.fromElement)&&(Qt(N)||N[va]))break n;(d||h)&&(N=S.window===S?S:(h=S.ownerDocument)?h.defaultView||h.parentWindow:window,d?(h=t.relatedTarget||t.toElement,d=p,h=h?Qt(h):null,h!==null&&(j=R(h),A=h.tag,h!==j||A!==5&&A!==27&&A!==6)&&(h=null)):(d=null,h=p),d!==h&&(A=Cr,y="onMouseLeave",m="onMouseEnter",f="mouse",(n==="pointerout"||n==="pointerover")&&(A=_r,y="onPointerLeave",m="onPointerEnter",f="pointer"),j=d==null?N:hl(d),g=h==null?N:hl(h),N=new A(y,f+"leave",d,t,S),N.target=j,N.relatedTarget=g,y=null,Qt(S)===p&&(A=new A(m,f+"enter",h,t,S),A.target=g,A.relatedTarget=j,y=A),j=y,A=d&&h?un(d,h,Yg):null,d!==null&&Tm(b,N,d,A,!1),h!==null&&j!==null&&Tm(b,j,h,A,!0)))}n:{if(d=p?hl(p):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var M=Dr;else if(Lr(d))if(Ur)M=K0;else{M=P0;var Q=Q0}else h=d.nodeName,!h||h.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?p&&hc(p.elementType)&&(M=Dr):M=Z0;if(M&&(M=M(n,p))){zr(b,M,t,S);break n}Q&&Q(n,d,p)}switch(Q=p?hl(p):window,n){case"focusin":(Lr(Q)||Q.contentEditable==="true")&&(Oa=Q,Lc=p,_l=null);break;case"focusout":_l=Lc=Oa=null;break;case"mousedown":zc=!0;break;case"contextmenu":case"mouseup":case"dragend":zc=!1,qr(b,t,S);break;case"selectionchange":if(W0)break;case"keydown":case"keyup":qr(b,t,S)}var L;if(Rc)n:{switch(n){case"compositionstart":var z="onCompositionStart";break n;case"compositionend":z="onCompositionEnd";break n;case"compositionupdate":z="onCompositionUpdate";break n}z=void 0}else Ra?Ar(n,t)&&(z="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(z="onCompositionStart");z&&(Rr&&t.locale!=="ko"&&(Ra||z!=="onCompositionStart"?z==="onCompositionEnd"&&Ra&&(L=Er()):(vt=S,Ec="value"in vt?vt.value:vt.textContent,Ra=!0)),Q=_u(p,z),0<Q.length&&(z=new Nr(z,n,null,t,S),b.push({event:z,listeners:Q}),L?z.data=L:(L=xr(t),L!==null&&(z.data=L)))),(L=q0?V0(n,t):X0(n,t))&&(z=_u(p,"onBeforeInput"),0<z.length&&(Q=new Nr("onBeforeInput","beforeinput",null,t,S),b.push({event:Q,listeners:z}),Q.data=L)),qg(b,n,p,t,S)}bm(b,e)})}function Kl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function _u(n,e){for(var t=e+"Capture",a=[];n!==null;){var l=n,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Sl(n,t),l!=null&&a.unshift(Kl(n,l,i)),l=Sl(n,e),l!=null&&a.push(Kl(n,l,i))),n.tag===3)return a;n=n.return}return[]}function Yg(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5&&n.tag!==27);return n||null}function Tm(n,e,t,a,l){for(var i=e._reactName,u=[];t!==null&&t!==a;){var c=t,s=c.alternate,p=c.stateNode;if(c=c.tag,s!==null&&s===a)break;c!==5&&c!==26&&c!==27||p===null||(s=p,l?(p=Sl(t,i),p!=null&&u.unshift(Kl(t,p,s))):l||(p=Sl(t,i),p!=null&&u.push(Kl(t,p,s)))),t=t.return}u.length!==0&&n.push({event:e,listeners:u})}var Qg=/\r\n?/g,Pg=/\u0000|\uFFFD/g;function Cm(n){return(typeof n=="string"?n:""+n).replace(Qg,`
`).replace(Pg,"")}function Nm(n,e){return e=Cm(e),Cm(n)===e}function ln(n,e,t,a,l,i){switch(t){case"children":if(typeof a=="string")e==="body"||e==="textarea"&&a===""||Ca(n,a);else if(typeof a=="number"||typeof a=="bigint")e!=="body"&&Ca(n,""+a);else return;break;case"className":vi(n,"class",a);break;case"tabIndex":vi(n,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":vi(n,t,a);break;case"style":vr(n,a,i);return;case"data":if(e!=="object"){vi(n,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||t!=="href")){n.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){n.removeAttribute(t);break}a=yi(a),n.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){n.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(e!=="input"&&ln(n,e,"name",l.name,l,null),ln(n,e,"formEncType",l.formEncType,l,null),ln(n,e,"formMethod",l.formMethod,l,null),ln(n,e,"formTarget",l.formTarget,l,null)):(ln(n,e,"encType",l.encType,l,null),ln(n,e,"method",l.method,l,null),ln(n,e,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){n.removeAttribute(t);break}a=yi(a),n.setAttribute(t,a);break;case"onClick":a!=null&&(n.onclick=qe);return;case"onScroll":a!=null&&J("scroll",n);return;case"onScrollEnd":a!=null&&J("scrollend",n);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(o(60));(i!=null?i.__html:void 0)!==t&&(n.innerHTML=t)}}break;case"multiple":n.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":n.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){n.removeAttribute("xlink:href");break}t=yi(a),n.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,a):n.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,""):n.removeAttribute(t);break;case"capture":case"download":a===!0?n.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,a):n.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?n.setAttribute(t,a):n.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?n.removeAttribute(t):n.setAttribute(t,a);break;case"popover":J("beforetoggle",n),J("toggle",n),Si(n,"popover",a);break;case"xlinkActuate":nt(n,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":nt(n,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":nt(n,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":nt(n,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":nt(n,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":nt(n,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":nt(n,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":nt(n,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":nt(n,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Si(n,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=m0.get(t)||t,Si(n,t,a);else return}K=!0}function go(n,e,t,a,l,i){switch(t){case"style":vr(n,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(o(60));(i!=null?i.__html:void 0)!==t&&(n.innerHTML=t)}}break;case"children":if(typeof a=="string")Ca(n,a);else if(typeof a=="number"||typeof a=="bigint")Ca(n,""+a);else return;break;case"onScroll":a!=null&&J("scroll",n);return;case"onScrollEnd":a!=null&&J("scrollend",n);return;case"onClick":a!=null&&(n.onclick=qe);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!sr.hasOwnProperty(t))n:{if(t[0]==="o"&&t[1]==="n"&&(l=t.endsWith("Capture"),i=t.slice(2,l?t.length-7:void 0),e=n[$n]||null,e=e!=null?e[t]:null,typeof e=="function"&&n.removeEventListener(i,e,l),typeof a=="function")){typeof e!="function"&&e!==null&&(t in n?n[t]=null:n.hasAttribute(t)&&n.removeAttribute(t)),n.addEventListener(i,a,l);break n}K=!0,t in n?n[t]=a:a===!0?n.setAttribute(t,""):Si(n,t,a)}return}K=!0}function qn(n,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":J("error",n),J("load",n);var a=!1,l=!1,i;for(i in t)if(t.hasOwnProperty(i)){var u=t[i];if(u!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,e));default:ln(n,e,i,u,t,null)}}l&&ln(n,e,"srcSet",t.srcSet,t,null),a&&ln(n,e,"src",t.src,t,null);return;case"input":J("invalid",n);var c=i=u=l=null,s=null,p=null;for(a in t)if(t.hasOwnProperty(a)){var S=t[a];if(S!=null)switch(a){case"name":l=S;break;case"type":u=S;break;case"checked":s=S;break;case"defaultChecked":p=S;break;case"value":i=S;break;case"defaultValue":c=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(o(137,e));break;default:ln(n,e,a,S,t,null)}}pr(n,i,c,s,p,u,l,!1);return;case"select":J("invalid",n),a=u=i=null;for(l in t)if(t.hasOwnProperty(l)&&(c=t[l],c!=null))switch(l){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":a=c;default:ln(n,e,l,c,t,null)}e=i,t=u,n.multiple=!!a,e!=null?Ta(n,!!a,e,!1):t!=null&&Ta(n,!!a,t,!0);return;case"textarea":J("invalid",n),i=l=a=null;for(u in t)if(t.hasOwnProperty(u)&&(c=t[u],c!=null))switch(u){case"value":a=c;break;case"defaultValue":l=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(o(91));break;default:ln(n,e,u,c,t,null)}hr(n,a,l,i);return;case"option":for(s in t)if(t.hasOwnProperty(s)&&(a=t[s],a!=null))switch(s){case"selected":n.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:ln(n,e,s,a,t,null)}return;case"dialog":J("beforetoggle",n),J("toggle",n),J("cancel",n),J("close",n);break;case"iframe":case"object":J("load",n);break;case"video":case"audio":for(a=0;a<Zl.length;a++)J(Zl[a],n);break;case"image":J("error",n),J("load",n);break;case"details":J("toggle",n);break;case"embed":case"source":case"link":J("error",n),J("load",n);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(p in t)if(t.hasOwnProperty(p)&&(a=t[p],a!=null))switch(p){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,e));default:ln(n,e,p,a,t,null)}return;default:if(hc(e)){for(S in t)t.hasOwnProperty(S)&&(a=t[S],a!==void 0&&go(n,e,S,a,t,void 0));return}}for(c in t)t.hasOwnProperty(c)&&(a=t[c],a!=null&&ln(n,e,c,a,t,null))}var Zg={};function Kg(n,e,t,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,u=null,c=null,s=null,p=null,S=null;for(h in t){var b=t[h];if(t.hasOwnProperty(h)&&b!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":s=b;default:a.hasOwnProperty(h)||ln(n,e,h,null,a,b)}}for(var d in a){var h=a[d];if(b=t[d],a.hasOwnProperty(d)&&(h!=null||b!=null))switch(d){case"type":h!==b&&(K=!0),i=h;break;case"name":h!==b&&(K=!0),l=h;break;case"checked":h!==b&&(K=!0),p=h;break;case"defaultChecked":h!==b&&(K=!0),S=h;break;case"value":h!==b&&(K=!0),u=h;break;case"defaultValue":h!==b&&(K=!0),c=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(o(137,e));break;default:h!==b&&ln(n,e,d,h,a,b)}}pc(n,u,c,s,p,S,i,l);return;case"select":h=u=c=d=null;for(i in t)if(s=t[i],t.hasOwnProperty(i)&&s!=null)switch(i){case"value":break;case"multiple":h=s;default:a.hasOwnProperty(i)||ln(n,e,i,null,a,s)}for(l in a)if(i=a[l],s=t[l],a.hasOwnProperty(l)&&(i!=null||s!=null))switch(l){case"value":i!==s&&(K=!0),d=i;break;case"defaultValue":i!==s&&(K=!0),c=i;break;case"multiple":i!==s&&(K=!0),u=i;default:i!==s&&ln(n,e,l,i,a,s)}e=c,t=u,a=h,d!=null?Ta(n,!!t,d,!1):!!a!=!!t&&(e!=null?Ta(n,!!t,e,!0):Ta(n,!!t,t?[]:"",!1));return;case"textarea":h=d=null;for(c in t)if(l=t[c],t.hasOwnProperty(c)&&l!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:ln(n,e,c,null,a,l)}for(u in a)if(l=a[u],i=t[u],a.hasOwnProperty(u)&&(l!=null||i!=null))switch(u){case"value":l!==i&&(K=!0),d=l;break;case"defaultValue":l!==i&&(K=!0),h=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(o(91));break;default:l!==i&&ln(n,e,u,l,a,i)}gr(n,d,h);return;case"option":for(var N in t)if(d=t[N],t.hasOwnProperty(N)&&d!=null&&!a.hasOwnProperty(N))switch(N){case"selected":n.selected=!1;break;default:ln(n,e,N,null,a,d)}for(s in a)if(d=a[s],h=t[s],a.hasOwnProperty(s)&&d!==h&&(d!=null||h!=null))switch(s){case"selected":d!==h&&(K=!0),n.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:ln(n,e,s,d,a,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var A in t)d=t[A],t.hasOwnProperty(A)&&d!=null&&!a.hasOwnProperty(A)&&ln(n,e,A,null,a,d);for(p in a)if(d=a[p],h=t[p],a.hasOwnProperty(p)&&d!==h&&(d!=null||h!=null))switch(p){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(o(137,e));break;default:ln(n,e,p,d,a,h)}return;default:if(hc(e)){for(var j in t)d=t[j],t.hasOwnProperty(j)&&d!==void 0&&!a.hasOwnProperty(j)&&go(n,e,j,void 0,a,d);for(S in a)d=a[S],h=t[S],!a.hasOwnProperty(S)||d===h||d===void 0&&h===void 0||go(n,e,S,d,a,h);return}}for(var m in t)d=t[m],t.hasOwnProperty(m)&&d!=null&&!a.hasOwnProperty(m)&&ln(n,e,m,null,a,d);for(b in a)d=a[b],h=t[b],!a.hasOwnProperty(b)||d===h||d==null&&h==null||ln(n,e,b,d,a,h)}function _m(n){switch(n){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Fg(){if(typeof performance.getEntriesByType=="function"){for(var n=0,e=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var l=t[a],i=l.transferSize,u=l.initiatorType,c=l.duration;if(i&&c&&_m(u)){for(u=0,c=l.responseEnd,a+=1;a<t.length;a++){var s=t[a],p=s.startTime;if(p>c)break;var S=s.transferSize,b=s.initiatorType;S&&_m(b)&&(s=s.responseEnd,u+=S*(s<c?1:(c-p)/(s-p)))}if(--a,e+=8*(i+u)/(l.duration/1e3),n++,10<n)break}}if(0<n)return e/n/1e6}return navigator.connection&&(n=navigator.connection.downlink,typeof n=="number")?n:5}var ho=null,So=null;function Fl(n){return n.nodeType===9?n:n.ownerDocument}function Rm(n){switch(n){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Om(n,e){if(n===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return n===1&&e==="foreignObject"?0:n}function Mm(n,e,t,a){return t=Fl(t).createElement(n),t[Bn]=a,t[$n]=e,qn(t,n,e),Ln(t),t}function vo(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var yo=null;function Wg(){var n=window.event;return n&&n.type==="popstate"?n===yo?!1:(yo=n,!0):(yo=null,!1)}var bo=typeof setTimeout=="function"?setTimeout:void 0,$g=typeof clearTimeout=="function"?clearTimeout:void 0,Am=typeof Promise=="function"?Promise:void 0,xm=typeof requestAnimationFrame=="function"?requestAnimationFrame:bo,nh=typeof queueMicrotask=="function"?queueMicrotask:typeof Am<"u"?function(n){return Am.resolve(null).then(n).catch(eh)}:bo;function eh(n){setTimeout(function(){throw n})}function jt(n){return n==="head"}function Lm(n,e){var t=e,a=0;do{var l=t.nextSibling;if(n.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"||t==="/&"){if(a===0){n.removeChild(l),ul(e);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")Mo(n.ownerDocument.documentElement);else if(t==="head"){t=n.ownerDocument.head,Mo(t);for(var i=t.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[gl]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=u}}else t==="body"&&Mo(n.ownerDocument.body);t=l}while(t);ul(e)}function zm(n,e){var t=n;n=0;do{var a=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(n===0)break;n--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||n++;t=a}while(t)}function Dm(n,e,t){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,n.style.viewTransitionName=e,t!=null&&(n.style.viewTransitionClass=t),t=getComputedStyle(n),t.display==="inline"){if(e=n.getClientRects(),e.length===1)var a=1;else for(var l=a=0;l<e.length;l++){var i=e[l];0<i.width&&0<i.height&&a++}a===1&&(n=n.style,n.display=e.length===1?"inline-block":"block",n.marginTop="-"+t.paddingTop,n.marginBottom="-"+t.paddingBottom)}}function Um(n,e){n=n.style,e=e.style;var t=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;n.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,n.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),n.display==="inline-block"&&(e==null?n.display=n.margin="":(t=e.display,n.display=t==null||typeof t=="boolean"?"":t,t=e.margin,t!=null?n.margin=t:(t=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],n.marginTop=t==null||typeof t=="boolean"?"":t,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],n.marginBottom=e==null||typeof e=="boolean"?"":e)))}function th(n,e,t){return t=t.ownerDocument.defaultView,{rect:n,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=n.bottom&&0<=n.right&&n.top<=t.innerHeight&&n.left<=t.innerWidth}}function Eo(n){var e=n.getBoundingClientRect(),t=getComputedStyle(n);return th(e,t,n)}function ah(n){return n.documentElement.clientHeight}function lh(n){this.addEventListener("load",n),this.addEventListener("error",n)}function ih(n,e,t,a,l,i,u,c,s){var p=e.nodeType===9?e:e.ownerDocument;try{var S=p.startViewTransition({update:function(){var d=p.defaultView,h=d.navigation&&d.navigation.transition,N=p.fonts.status;a();var A=[];if(N==="loaded"&&(ah(p),p.fonts.status==="loading"&&A.push(p.fonts.ready)),N=A.length,n!==null)for(var j=n.suspenseyImages,m=0,f=0;f<j.length;f++){var g=j[f];if(!g.complete){var y=g.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<d.innerHeight&&y.left<d.innerWidth){if(m+=ep(g),m>Mu){A.length=N;break}g=new Promise(lh.bind(g)),A.push(g)}}}if(0<A.length)return d=Promise.race([Promise.all(A),new Promise(function(M){return setTimeout(M,500)})]).then(l,l),(h?Promise.allSettled([h.finished,d]):d).then(i,i);if(l(),h)return h.finished.then(i,i);i()},types:t});p.__reactViewTransition=S;var b=[];return S.ready.then(function(){for(var d=p.documentElement.getAnimations({subtree:!0}),h=0;h<d.length;h++){var N=d[h],A=N.effect,j=A.pseudoElement;if(j!=null&&j.startsWith("::view-transition")){b.push(N),N=A.getKeyframes();for(var m=j=void 0,f=!0,g=0;g<N.length;g++){var y=N[g],M=y.width;if(j===void 0)j=M;else if(j!==M){f=!1;break}if(M=y.height,m===void 0)m=M;else if(m!==M){f=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}f&&j!==void 0&&m!==void 0&&(A.setKeyframes(N),f=getComputedStyle(A.target,A.pseudoElement),f.width!==j||f.height!==m)&&(f=N[0],f.width=j,f.height=m,f=N[N.length-1],f.width=j,f.height=m,A.setKeyframes(N))}}u()},function(d){p.__reactViewTransition===S&&(p.__reactViewTransition=null);try{if(typeof d=="object"&&d!==null)switch(d.name){case"InvalidStateError":(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null)}d!==null&&s(d)}finally{a(),l(),u()}}),S.finished.finally(function(){for(var d=0;d<b.length;d++)b[d].cancel();p.__reactViewTransition===S&&(p.__reactViewTransition=null),c()}),S}catch{return a(),l(),u(),null}}function pa(n,e){this._scope=document.documentElement,this._selector="::view-transition-"+n+"("+e+")"}pa.prototype.animate=function(n,e){return e=typeof e=="number"?{duration:e}:I({},e),e.pseudoElement=this._selector,this._scope.animate(n,e)},pa.prototype.getAnimations=function(){for(var n=this._scope,e=this._selector,t=n.getAnimations({subtree:!0}),a=[],l=0;l<t.length;l++){var i=t[l].effect;i!==null&&i.target===n&&i.pseudoElement===e&&a.push(t[l])}return a},pa.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function wm(n){return{name:n,group:new pa("group",n),imagePair:new pa("image-pair",n),old:new pa("old",n),new:new pa("new",n)}}function ye(n){this._fragmentFiber=n,this._observers=this._eventListeners=null}ye.prototype.addEventListener=function(n,e,t){var a=null,l=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Bm(i,n,e,t)===-1){var u=this,c=e;t!=null&&typeof t!="boolean"&&t.once===!0&&(c=function(s){u.removeEventListener(n,e,t),typeof e=="function"?e.call(this,s):e.handleEvent(s)}),a!==null&&(l=u.removeEventListener.bind(u,n,e,t),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=nl(t),i.push({type:n,listener:e,optionsOrUseCapture:t,attachedListener:c,cleanup:l}),k(this._fragmentFiber.child,!1,uh,n,c,a)}this._eventListeners=i}};function uh(n,e,t,a){return P(n).addEventListener(e,t,a),!1}ye.prototype.removeEventListener=function(n,e,t){var a=this._eventListeners;if(a!==null&&(e=Bm(a,n,e,t),e!==-1)){var l=a[e];t=l.attachedListener;var i=l.cleanup;l=nl(l.optionsOrUseCapture),k(this._fragmentFiber.child,!1,ch,n,t,l),a.splice(e,1),i!==null&&i()}};function ch(n,e,t,a){return P(n).removeEventListener(e,t,a),!1}function nl(n){return n!=null&&typeof n!="boolean"&&(n.once===!0||n.signal instanceof AbortSignal)?{capture:n.capture,passive:n.passive}:n}function Hm(n){return n==null?"c=0":typeof n=="boolean"?"c="+(n?"1":"0"):"c="+(n.capture?"1":"0")}function Bm(n,e,t,a){if(n.length===0)return-1;a=Hm(a);for(var l=0;l<n.length;l++){var i=n[l];if(i.type===e&&i.listener===t&&Hm(i.optionsOrUseCapture)===a)return l}return-1}ye.prototype.dispatchEvent=function(n){var e=w(this._fragmentFiber);if(e===null)return!0;e=P(e);var t=this._eventListeners;if(t!==null&&0<t.length||!n.bubbles){var a=e.nodeType===9?e.createComment(""):document.createTextNode("");if(t)for(var l=0;l<t.length;l++){var i=t[l];a.addEventListener(i.type,i.attachedListener,nl(i.optionsOrUseCapture))}if(e.appendChild(a),n=a.dispatchEvent(n),t)for(l=0;l<t.length;l++)i=t[l],a.removeEventListener(i.type,i.attachedListener,nl(i.optionsOrUseCapture));return e.removeChild(a),n}return e.dispatchEvent(n)},ye.prototype.focus=function(n){k(this._fragmentFiber.child,!0,jm,n,void 0,void 0)};function jm(n,e){return n.tag===6?!1:(n=P(n),yh(n,e))}ye.prototype.focusLast=function(n){var e=[];k(this._fragmentFiber.child,!0,To,e,void 0,void 0);for(var t=e.length-1;0<=t&&!jm(e[t],n);t--);};function To(n,e){return e.push(n),!1}ye.prototype.blur=function(){var n=w(this._fragmentFiber);n!==null&&(n=P(n),n=Fl(n).activeElement,n!==null&&k(this._fragmentFiber.child,!1,sh,n,void 0,void 0))};function sh(n,e){return n.tag===6?!1:(n=P(n),n===e||n.contains(e)?(e.blur(),!0):!1)}ye.prototype.observeUsing=function(n){this._observers===null&&(this._observers=new Set),this._observers.add(n),k(this._fragmentFiber.child,!1,oh,n,void 0,void 0)};function oh(n,e){return n.tag===6||(n=P(n),e.observe(n)),!1}ye.prototype.unobserveUsing=function(n){var e=this._observers;if(e!==null&&e.has(n)){e.delete(n),k(this._fragmentFiber.child,!1,rh,n,void 0,void 0);for(var t=e=0;t<je.length;t++){var a=je[t];a.fragmentInstance===this&&a.observer===n?n.unobserve(a.instance):je[e++]=a}je.length=e}};function rh(n,e){return n.tag===6||(n=P(n),e.unobserve(n)),!1}var je=[],Co=!1;function fh(n,e,t){je.push({fragmentInstance:n,observer:e,instance:t}),Co||(Co=!0,bh(function(){Co=!1;var a=je;je=[];for(var l=0;l<a.length;l++){var i=a[l];i.observer.unobserve(i.instance)}}))}ye.prototype.getClientRects=function(){var n=[];return k(this._fragmentFiber.child,!1,dh,n,void 0,void 0),n};function dh(n,e){if(n.tag===6){n=n.stateNode;var t=n.ownerDocument.createRange();t.selectNodeContents(n),e.push.apply(e,t.getClientRects())}else n=P(n),e.push.apply(e,n.getClientRects());return!1}ye.prototype.getRootNode=function(n){var e=w(this._fragmentFiber);return e===null?this:P(e).getRootNode(n)},ye.prototype.compareDocumentPosition=function(n){var e=w(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];k(this._fragmentFiber.child,!1,To,t,void 0,void 0);var a=P(e);if(t.length===0){if(t=a,bn(this._fragmentFiber)){n:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break n}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(t=e)}e=this._fragmentFiber;var l=a=t.compareDocumentPosition(n);return t===n?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=En(e)[1],t===null?l=Node.DOCUMENT_POSITION_PRECEDING:(n=P(t).compareDocumentPosition(n),l=n===0||n&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=P(t[0]),l=P(t[t.length-1]);var i=bn(this._fragmentFiber)?e.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=e.compareDocumentPosition(n),c=l.compareDocumentPosition(n),s=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,e=a&&e===n||i&&l===n||s||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&e===n||!i&&l===n?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||mh(e,this._fragmentFiber,t[0],t[t.length-1],n)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function mh(n,e,t,a,l){var i=Qt(l);if(n&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!i)n:{for(;i!==null;){if(i.tag===7&&(i===e||i.alternate===e)){t=!0;break n}i=i.return}t=!1}return t}if(n&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;n:{for(i=e,e=w(e);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==e&&i.alternate!==e)){i=!0;break n}i=i.return}i=!1}return i}return n&Node.DOCUMENT_POSITION_PRECEDING?((e=!!i)&&!(e=i===t)&&(e=un(t,i,mn),e===null?e=!1:(k(e,!0,Vn,i,t),i=wn,wn=null,e=i!==null)),e):n&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!i)&&!(e=i===a)&&(e=un(a,i,mn),e===null?e=!1:(k(e,!0,Xn,i,a),i=wn,hn=wn=null,e=i!==null)),e):!1}function km(n,e){var t=n.ownerDocument.createRange();t.selectNodeContents(n),n=t.getBoundingClientRect(),window.scrollTo(window.scrollX+n.left,e?window.scrollY+n.top:window.scrollY+n.bottom-window.innerHeight)}ye.prototype.scrollIntoView=function(n){if(typeof n=="object")throw Error(o(566));var e=[];k(this._fragmentFiber.child,!1,To,e,void 0,void 0);var t=n!==!1;if(e.length===0){var a=En(this._fragmentFiber);if(a=t?a[1]||a[0]||w(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){n=P(a),km(n,t);return}if(a=P(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(n);return}a.scrollIntoView(n)}}for(a=t?e.length-1:0;a!==(t?-1:e.length);){var l=e[a];l.tag===6?(l=P(l),km(l,t)):P(l).scrollIntoView(n),a+=t?-1:1}};function ph(n,e){return n=P(n),Im(n,e),!1}function Im(n,e){n.reactFragments==null&&(n.reactFragments=new Set),n.reactFragments.add(e)}function Gm(n,e){var t=e._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];n.addEventListener(l.type,l.attachedListener,nl(l.optionsOrUseCapture))}n.nodeType!==3&&(t=e._observers,t!==null&&t.forEach(function(i){for(var u=0,c=0;c<je.length;c++){var s=je[c];(s.fragmentInstance!==e||s.observer!==i||s.instance!==n)&&(je[u++]=s)}je.length=u,i.observe(n)}),Im(n,e))}function gh(n,e){var t=e._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];n.removeEventListener(l.type,l.attachedListener,nl(l.optionsOrUseCapture))}n.nodeType!==3&&(t=e._observers,t!==null&&t.forEach(function(i){typeof i.rootMargin=="string"?fh(e,i,n):i.unobserve(n)}),n.reactFragments!=null&&n.reactFragments.delete(e))}function No(n){var e=n.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":No(t),hi(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}n.removeChild(t)}}function hh(n,e,t,a){for(;n.nodeType===1;){var l=t;if(n.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(n.nodeName!=="INPUT"||n.type!=="hidden"))break}else if(a){if(!n[gl])switch(e){case"meta":if(!n.hasAttribute("itemprop"))break;return n;case"link":if(i=n.getAttribute("rel"),i==="stylesheet"&&n.hasAttribute("data-precedence"))break;if(i!==l.rel||n.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||n.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||n.getAttribute("title")!==(l.title==null?null:l.title))break;return n;case"style":if(n.hasAttribute("data-precedence"))break;return n;case"script":if(i=n.getAttribute("src"),(i!==(l.src==null?null:l.src)||n.getAttribute("type")!==(l.type==null?null:l.type)||n.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&n.hasAttribute("async")&&!n.hasAttribute("itemprop"))break;return n;default:return n}}else if(e==="input"&&n.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&n.getAttribute("name")===i)return n}else return n;if(n=Ae(n.nextSibling),n===null)break}return null}function Sh(n,e,t){if(e==="")return null;for(;n.nodeType!==3;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!t||(n=Ae(n.nextSibling),n===null))return null;return n}function qm(n,e){for(;n.nodeType!==8;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!e||(n=Ae(n.nextSibling),n===null))return null;return n}function _o(n){return n.data==="$?"||n.data==="$~"}function Ro(n){return n.data==="$!"||n.data==="$?"&&n.ownerDocument.readyState!=="loading"}function vh(n,e){var t=n.ownerDocument;if(n.data==="$~")n._reactRetry=e;else if(n.data!=="$?"||t.readyState!=="loading")e();else{var a=function(){e(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),n._reactRetry=a}}function Ae(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return n}var Oo=null;function Vm(n){n=n.nextSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"||t==="/&"){if(e===0)return Ae(n.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}n=n.nextSibling}return null}function Xm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return n;e--}else t!=="/$"&&t!=="/&"||e++}n=n.previousSibling}return null}function yh(n,e){function t(){a=!0}if(n.ownerDocument.activeElement===n)return!0;var a=!1;try{n.ownerDocument.addEventListener("focus",t,!0),(n.focus||HTMLElement.prototype.focus).call(n,e)}finally{n.ownerDocument.removeEventListener("focus",t,!0)}return a}function bh(n){xm(function(){xm(function(e){return n(e)})})}function Jm(n,e,t){switch(e=Fl(t),n){case"html":if(n=e.documentElement,!n)throw Error(o(452));return n;case"head":if(n=e.head,!n)throw Error(o(453));return n;case"body":if(n=e.body,!n)throw Error(o(454));return n;default:throw Error(o(451))}}function Ym(n,e,t){for(var a in t){var l=t[a];t.hasOwnProperty(a)&&l!=null&&ln(n,e,a,null,Zg,l)}t.dangerouslySetInnerHTML!=null&&(n.textContent=""),n.onclick===qe&&(n.onclick=null),hi(n)}function Mo(n){for(var e=n.attributes;e.length;)n.removeAttributeNode(e[0]);hi(n)}var xe=new Map,Qm=new Set;function Wl(n){if(typeof n.getRootNode=="function"){var e=n.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return n.nodeType===9?n:n.ownerDocument}var mt=W.d;W.d={f:Eh,r:Th,D:Ch,C:Nh,L:_h,m:Rh,X:Mh,S:Oh,M:Ah};function Eh(){var n=mt.f(),e=yu();return n||e}function Th(n){var e=ya(n);e!==null&&e.tag===5&&e.type==="form"?Zf(e):mt.r(n)}var el=typeof document>"u"?null:document;function Pm(n,e,t){var a=el;if(a&&typeof e=="string"&&e){var l=Te(e);l='link[rel="'+n+'"][href="'+l+'"]',typeof t=="string"&&(l+='[crossorigin="'+t+'"]'),Qm.has(l)||(Qm.add(l),n={rel:n,crossOrigin:t,href:e},a.querySelector(l)===null&&(e=a.createElement("link"),qn(e,"link",n),Ln(e),a.head.appendChild(e)))}}function Ch(n){mt.D(n),Pm("dns-prefetch",n,null)}function Nh(n,e){mt.C(n,e),Pm("preconnect",n,e)}function _h(n,e,t){mt.L(n,e,t);var a=el;if(a&&n&&e){var l='link[rel="preload"][as="'+Te(e)+'"]';e==="image"&&t&&t.imageSrcSet?(l+='[imagesrcset="'+Te(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(l+='[imagesizes="'+Te(t.imageSizes)+'"]')):l+='[href="'+Te(n)+'"]';var i=l;switch(e){case"style":i=tl(n);break;case"script":i=al(n)}if(!(xe.has(i)||(n=I({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:n,as:e},t),xe.set(i,n),a.querySelector(l)!==null||e==="style"&&a.querySelector($l(i))||e==="script"&&a.querySelector(ni(i))))){var u=a.createElement("link");qn(u,"link",n),e==="style"&&(u[gi]=!0,u.onload=u.onerror=function(){ur(u)}),Ln(u),a.head.appendChild(u)}}}function Rh(n,e){mt.m(n,e);var t=el;if(t&&n){var a=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Te(a)+'"][href="'+Te(n)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=al(n)}if(!xe.has(i)&&(n=I({rel:"modulepreload",href:n},e),xe.set(i,n),t.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(ni(i)))return}a=t.createElement("link"),qn(a,"link",n),Ln(a),t.head.appendChild(a)}}}function Oh(n,e,t){mt.S(n,e,t);var a=el;if(a&&n){var l=ba(a).hoistableStyles,i=tl(n);e=e||"default";var u=l.get(i);if(!u){var c={loading:0,preload:null};if(u=a.querySelector($l(i)))c.loading=5;else{n=I({rel:"stylesheet",href:n,"data-precedence":e},t),(t=xe.get(i))&&Ao(n,t);var s=u=a.createElement("link");Ln(s),qn(s,"link",n),s._p=new Promise(function(p,S){s.onload=p,s.onerror=S}),s.addEventListener("load",function(){c.loading|=1}),s.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Ru(u,e,a)}u={type:"stylesheet",instance:u,count:1,state:c},l.set(i,u)}}}function Mh(n,e){mt.X(n,e);var t=el;if(t&&n){var a=ba(t).hoistableScripts,l=al(n),i=a.get(l);i||(i=t.querySelector(ni(l)),i||(n=I({src:n,async:!0},e),(e=xe.get(l))&&xo(n,e),i=t.createElement("script"),Ln(i),qn(i,"link",n),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function Ah(n,e){mt.M(n,e);var t=el;if(t&&n){var a=ba(t).hoistableScripts,l=al(n),i=a.get(l);i||(i=t.querySelector(ni(l)),i||(n=I({src:n,async:!0,type:"module"},e),(e=xe.get(l))&&xo(n,e),i=t.createElement("script"),Ln(i),qn(i,"link",n),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function Zm(n,e,t,a){var l=(l=gt.current)?Wl(l):null;if(!l)throw Error(o(446));switch(n){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=tl(t.href),e=ba(l).hoistableStyles,a=e.get(t),a||(a={type:"style",instance:null,count:0,state:null},e.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){n=tl(t.href);var i=ba(l).hoistableStyles,u=i.get(n);if(u||(l=l.ownerDocument||l,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(n,u),(i=l.querySelector($l(n)))?i._p||(u.instance=i,u.state.loading=5):(i=xe.get(n),i||(i={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},xe.set(n,i)),xh(l,n,i,u.state))),e&&a===null)throw Error(o(528,""));return u}if(e&&a!==null)throw Error(o(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(t=al(t),e=ba(l).hoistableScripts,a=e.get(t),a||(a={type:"script",instance:null,count:0,state:null},e.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,n))}}function tl(n){return'href="'+Te(n)+'"'}function $l(n){return'link[rel="stylesheet"]['+n+"]"}function Km(n){return I({},n,{"data-precedence":n.precedence,precedence:null})}function xh(n,e,t,a){if(e=n.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[gi]!==!0){a.loading=1;return}}else e=n.createElement("link"),e[gi]=!0,e.onload=e.onerror=ur.bind(null,e),qn(e,"link",t),Ln(e),n.head.appendChild(e);a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2})}function al(n){return'[src="'+Te(n)+'"]'}function ni(n){return"script[async]"+n}function Fm(n,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var a=n.querySelector('style[data-href~="'+Te(t.href)+'"]');if(a)return e.instance=a,Ln(a),a;var l=I({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(n.ownerDocument||n).createElement("style"),Ln(a),qn(a,"style",l),Ru(a,t.precedence,n),e.instance=a;case"stylesheet":l=tl(t.href);var i=n.querySelector($l(l));if(i)return e.state.loading|=4,e.instance=i,Ln(i),i;a=Km(t),(l=xe.get(l))&&Ao(a,l),i=(n.ownerDocument||n).createElement("link"),Ln(i);var u=i;return u._p=new Promise(function(c,s){u.onload=c,u.onerror=s}),qn(i,"link",a),e.state.loading|=4,Ru(i,t.precedence,n),e.instance=i;case"script":return i=al(t.src),(l=n.querySelector(ni(i)))?(e.instance=l,Ln(l),l):(a=t,(l=xe.get(i))&&(a=I({},t),xo(a,l)),n=n.ownerDocument||n,l=n.createElement("script"),Ln(l),qn(l,"link",a),n.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(o(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,Ru(a,t.precedence,n));return e.instance}function Ru(n,e,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,u=0;u<a.length;u++){var c=a[u];if(c.dataset.precedence===e)i=c;else if(i!==l)break}i?i.parentNode.insertBefore(n,i.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(n,e.firstChild))}function Ao(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.title==null&&(n.title=e.title)}function xo(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.integrity==null&&(n.integrity=e.integrity)}var Ou=null;function Wm(n,e,t){if(Ou===null){var a=new Map,l=Ou=new Map;l.set(t,a)}else l=Ou,a=l.get(t),a||(a=new Map,l.set(t,a));if(a.has(n))return a;for(a.set(n,null),t=t.getElementsByTagName(n),l=0;l<t.length;l++){var i=t[l];if(!(i[gl]||i[Bn]||n==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(e)||"";u=n+u;var c=a.get(u);c?c.push(i):a.set(u,[i])}}return a}function Lo(n,e,t){n=n.ownerDocument||n,n.head.insertBefore(t,e==="title"?n.querySelector("head > title"):null)}function Lh(n,e,t){if(t===1||e.itemProp!=null)return!1;switch(n){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return n=e.disabled,typeof e.precedence=="string"&&n==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function $m(n,e){return n==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function np(n){return!(n.type==="stylesheet"&&(n.state.loading&3)===0)}function ep(n){return(n.width||100)*(n.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function tp(n,e){typeof e.decode=="function"&&(n.imgCount++,e.complete||(n.imgBytes+=ep(e),n.suspenseyImages.push(e)),n=Uh.bind(n),e.decode().then(n,n))}function zh(n,e,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=tl(a.href),i=e.querySelector($l(l));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=ei.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=i,Ln(i);return}i=e.ownerDocument||e,a=Km(a),(l=xe.get(l))&&Ao(a,l),i=i.createElement("link"),Ln(i);var u=i;u._p=new Promise(function(c,s){u.onload=c,u.onerror=s}),qn(i,"link",a),t.instance=i}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(n.count++,t=ei.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}var Mu=0;function Dh(n,e){return n.stylesheets&&n.count===0&&xu(n,n.stylesheets),0<n.count||0<n.imgCount?function(t){var a=setTimeout(function(){if(n.stylesheets&&xu(n,n.stylesheets),n.unsuspend){var i=n.unsuspend;n.unsuspend=null,i()}},6e4+e);0<n.imgBytes&&Mu===0&&(Mu=62500*Fg());var l=setTimeout(function(){if(n.waitingForImages=!1,n.count===0&&(n.stylesheets&&xu(n,n.stylesheets),n.unsuspend)){var i=n.unsuspend;n.unsuspend=null,i()}},(n.imgBytes>Mu?50:800)+e);return n.unsuspend=t,function(){n.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function ap(n){if(n.count===0&&(n.imgCount===0||!n.waitingForImages)){if(n.stylesheets)xu(n,n.stylesheets);else if(n.unsuspend){var e=n.unsuspend;n.unsuspend=null,e()}}}function ei(){this.count--,ap(this)}function Uh(){this.imgCount--,ap(this)}var Au=null;function xu(n,e){n.stylesheets=null,n.unsuspend!==null&&(n.count++,Au=new Map,e.forEach(wh,n),Au=null,ei.call(n))}function wh(n,e){if(!(e.state.loading&4)){var t=Au.get(n);if(t)var a=t.get(null);else{t=new Map,Au.set(n,t);for(var l=n.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var u=l[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(t.set(u.dataset.precedence,u),a=u)}a&&t.set(null,a)}l=e.instance,u=l.getAttribute("data-precedence"),i=t.get(u)||a,i===a&&t.set(null,l),t.set(u,l),this.count++,a=ei.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(n=n.nodeType===9?n.head:n,n.insertBefore(l,n.firstChild)),e.state.loading|=4}}var ll={$$typeof:An,Provider:null,Consumer:null,_currentValue:Jt,_currentValue2:Jt,_threadCount:0};function Hh(n,e,t,a,l,i,u,c,s){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=rc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rc(0),this.hiddenUpdates=rc(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function lp(n,e,t,a,l,i,u,c,s,p,S,b){return n=new Hh(n,e,t,u,s,p,S,b,c),e=1,i===!0&&(e|=24),i=ne(3,null,null,e),n.current=i,i.stateNode=n,e=Jc(),e.refCount++,n.pooledCache=e,e.refCount++,i.memoizedState={element:a,isDehydrated:t,cache:e},Zc(i),n}function ip(n){return n?(n=xa,n):xa}function up(n,e,t,a,l,i){l=ip(l),a.context===null?a.context=l:a.pendingContext=l,a=Rt(e),a.payload={element:t},i=i===void 0?null:i,i!==null&&(a.callback=i),t=Ot(n,a,e),t!==null&&(le(t,n,e),zl(t,n,e))}function cp(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function zo(n,e){cp(n,e),(n=n.alternate)&&cp(n,e)}function sp(n){if(n.tag===13||n.tag===31){var e=Ft(n,67108864);e!==null&&le(e,n,67108864),zo(n,67108864)}}function op(n){if(n.tag===13||n.tag===31){var e=ve();e=fc(e);var t=Ft(n,e);t!==null&&le(t,n,e),zo(n,e)}}var il=!0;function Bh(n,e,t,a){var l=D.T;D.T=null;var i=W.p;try{W.p=2,Do(n,e,t,a)}finally{W.p=i,D.T=l}}function jh(n,e,t,a){var l=D.T;D.T=null;var i=W.p;try{W.p=8,Do(n,e,t,a)}finally{W.p=i,D.T=l}}function Do(n,e,t,a){if(il){var l=Uo(a);if(l===null)po(n,e,a,Lu,t),fp(n,a);else if(Ih(l,n,e,t,a))a.stopPropagation();else if(fp(n,a),e&4&&-1<kh.indexOf(n)){for(;l!==null;){var i=ya(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Yt(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var s=1<<31-fe(u);c.entanglements[1]|=s,u&=~s}We(i),($&6)===0&&(hu=oe()+500,Pl(0))}}break;case 31:case 13:c=Ft(i,2),c!==null&&le(c,i,2),yu(),zo(i,2)}if(i=Uo(a),i===null&&po(n,e,a,Lu,t),i===l)break;l=i}l!==null&&a.stopPropagation()}else po(n,e,a,null,t)}}function Uo(n){return n=vc(n),wo(n)}var Lu=null;function wo(n){if(Lu=null,n=Qt(n),n!==null){var e=R(n);if(e===null)n=null;else{var t=e.tag;if(t===13){if(n=x(e),n!==null)return n;n=null}else if(t===31){if(n=U(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null)}}return Lu=n,null}function rp(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Fp()){case Po:return 2;case Zo:return 8;case ri:case Wp:return 32;case Ko:return 268435456;default:return 32}default:return 32}}var Ho=!1,kt=null,It=null,Gt=null,ti=new Map,ai=new Map,qt=[],kh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function fp(n,e){switch(n){case"focusin":case"focusout":kt=null;break;case"dragenter":case"dragleave":It=null;break;case"mouseover":case"mouseout":Gt=null;break;case"pointerover":case"pointerout":ti.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ai.delete(e.pointerId)}}function li(n,e,t,a,l,i){return n===null||n.nativeEvent!==i?(n={blockedOn:e,domEventName:t,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},e!==null&&(e=ya(e),e!==null&&sp(e)),n):(n.eventSystemFlags|=a,e=n.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),n)}function Ih(n,e,t,a,l){switch(e){case"focusin":return kt=li(kt,n,e,t,a,l),!0;case"dragenter":return It=li(It,n,e,t,a,l),!0;case"mouseover":return Gt=li(Gt,n,e,t,a,l),!0;case"pointerover":var i=l.pointerId;return ti.set(i,li(ti.get(i)||null,n,e,t,a,l)),!0;case"gotpointercapture":return i=l.pointerId,ai.set(i,li(ai.get(i)||null,n,e,t,a,l)),!0}return!1}function dp(n){var e=Qt(n.target);if(e!==null){var t=R(e);if(t!==null){if(e=t.tag,e===13){if(e=x(t),e!==null){n.blockedOn=e,ar(n.priority,function(){op(t)});return}}else if(e===31){if(e=U(t),e!==null){n.blockedOn=e,ar(n.priority,function(){op(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function zu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Uo(n.nativeEvent);if(t===null){t=n.nativeEvent;var a=new t.constructor(t.type,t);Sc=a,t.target.dispatchEvent(a),Sc=null}else return e=ya(t),e!==null&&sp(e),n.blockedOn=t,!1;e.shift()}return!0}function mp(n,e,t){zu(n)&&t.delete(e)}function Gh(){Ho=!1,kt!==null&&zu(kt)&&(kt=null),It!==null&&zu(It)&&(It=null),Gt!==null&&zu(Gt)&&(Gt=null),ti.forEach(mp),ai.forEach(mp)}function Du(n,e){n.blockedOn===e&&(n.blockedOn=null,Ho||(Ho=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Gh)))}var Uu=null;function pp(n){Uu!==n&&(Uu=n,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Uu===n&&(Uu=null);for(var e=0;e<n.length;e+=3){var t=n[e],a=n[e+1],l=n[e+2];if(typeof a!="function"){if(wo(a||t)===null)continue;break}var i=ya(t);i!==null&&(n.splice(e,3),e-=3,hs(i,{pending:!0,data:l,method:t.method,action:a},a,l))}}))}function ul(n){function e(s){return Du(s,n)}kt!==null&&Du(kt,n),It!==null&&Du(It,n),Gt!==null&&Du(Gt,n),ti.forEach(e),ai.forEach(e);for(var t=0;t<qt.length;t++){var a=qt[t];a.blockedOn===n&&(a.blockedOn=null)}for(;0<qt.length&&(t=qt[0],t.blockedOn===null);)dp(t),t.blockedOn===null&&qt.shift();if(t=(n.ownerDocument||n).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var l=t[a],i=t[a+1],u=l[$n]||null;if(typeof i=="function")u||pp(t);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(l=i,u=i[$n]||null)c=u.formAction;else if(wo(l)!==null)continue}else c=u.action;typeof c=="function"?t[a+1]=c:(t.splice(a,3),a-=3),pp(t)}}}function gp(){function n(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return l=u})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",n),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",n),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Bo(n){this._internalRoot=n}wu.prototype.render=Bo.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(o(409));var t=e.current,a=ve();up(t,a,n,e,null,null)},wu.prototype.unmount=Bo.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;up(n.current,2,null,n,null,null),yu(),e[va]=null}};function wu(n){this._internalRoot=n}wu.prototype.unstable_scheduleHydration=function(n){if(n){var e=tr();n={blockedOn:null,target:n,priority:e};for(var t=0;t<qt.length&&e!==0&&e<qt[t].priority;t++);qt.splice(t,0,n),t===0&&dp(n)}};var hp=v.version;if(hp!=="19.3.0")throw Error(o(527,hp,"19.3.0"));W.findDOMNode=function(n){var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(o(188)):(n=Object.keys(n).join(","),Error(o(268,n)));return n=nn(e),n=n!==null?On(n):null,n=n===null?null:n.stateNode,n};var qh={bundleType:0,version:"19.3.0",rendererPackageName:"react-dom",currentDispatcherRef:D,reconcilerVersion:"19.3.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hu.isDisabled&&Hu.supportsFiber)try{dl=Hu.inject(qh),re=Hu}catch{}}return ui.createRoot=function(n,e){if(!T(n))throw Error(o(299));var t=!1,a="",l=id,i=ud,u=cd;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(u=e.onRecoverableError)),e=lp(n,1,!1,null,null,t,a,null,l,i,u,gp),n[va]=e.current,mo(n),new Bo(e)},ui.hydrateRoot=function(n,e,t){if(!T(n))throw Error(o(299));var a=!1,l="",i=id,u=ud,c=cd,s=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError),t.formState!==void 0&&(s=t.formState)),e=lp(n,1,!0,e,t??null,a,l,s,i,u,c,gp),e.context=ip(null),t=e.current,a=ve(),a=fc(a),l=Rt(a),l.callback=null,Ot(t,l,a),t=a,e.current.lanes=t,pl(e,t),We(e),n[va]=e.current,mo(n),new wu(e)},ui.version="19.3.0",ui}var Tp;function iS(){if(Tp)return ko.exports;Tp=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(v){console.error(v)}}return r(),ko.exports=lS(),ko.exports}var uS=iS();function cS({onSearch:r}){const[v]=_p(),[E,o]=Xt.useState(v.get("q")??"");function T(R){R.preventDefault();const x=E.trim();x&&r(x)}return C.jsxs("form",{className:"search-bar",onSubmit:T,role:"search",children:[C.jsx("input",{className:"search-input",type:"search",placeholder:"Поиск по конспектам...",value:E,onChange:R=>o(R.target.value),"aria-label":"Поиск"}),C.jsx("button",{className:"search-btn",type:"submit","aria-label":"Найти",children:C.jsx(sS,{})})]})}function sS(){return C.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[C.jsx("circle",{cx:"11",cy:"11",r:"8"}),C.jsx("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]})}const Bu="# Конспект по веб-безопасности для Senior Frontend\n## XSS · CSRF · CSP\n\n> Три темы, которые связаны между собой сильнее, чем кажется: XSS ломает почти любую защиту (включая CSRF-токены), CSP — это защита в глубину именно от XSS, а CSRF живёт на границе того, как браузер отправляет куки. Разбираем каждую по схеме: **что это → как влияет → как делают → как защищаться**.\n\n---\n\n# 1. XSS (Cross-Site Scripting)\n\n## 1.1 Что это\n\nXSS — это инъекция, при которой атакующий заставляет **браузер жертвы** выполнить чужой JavaScript в контексте доверенного сайта (в его origin). Ключевое: код исполняется от имени сайта, а значит имеет доступ ко всему, к чему имеет доступ сайт — куки (не HttpOnly), `localStorage`, DOM, токены, возможность делать запросы к API с куками пользователя.\n\nКорень проблемы всегда один: **данные, которыми управляет злоумышленник, попадают в исполняемый контекст без корректного экранирования/санитизации.**\n\n## 1.2 Типы XSS\n\n### Reflected (отражённый)\n\nPayload приходит в запросе (обычно query-параметр) и сразу «отражается» в HTML-ответе без экранирования.\n\n```\nhttps://site.com/search?q=<script>steal()<\/script>\n```\n\nСервер вставляет `q` в страницу как есть → скрипт исполняется. Одноразовый: жертву нужно заманить по ссылке (фишинг, реклама). Не сохраняется.\n\n### Stored / Persistent (хранимый)\n\nPayload сохраняется на сервере (комментарий, имя профиля, сообщение в чате, поле в БД) и отдаётся **всем**, кто откроет страницу. Опаснее всего: не нужна специальная ссылка, поражает всех посетителей, может превратиться в самораспространяющегося червя (как знаменитый Samy в MySpace).\n\n**Blind XSS** — подвид хранимого: payload срабатывает не там, где введён, а в другом интерфейсе (например, в админке, куда попадают заявки поддержки). Атакующий не видит результат сразу.\n\n### DOM-based\n\nУязвимость целиком в **клиентском коде**. Сервер может вообще не участвовать — небезопасные данные из «источника» (source) попадают в опасный «сток» (sink) прямо в JS.\n\n```js\n// source: location.hash → sink: innerHTML\ndocument.getElementById('out').innerHTML = decodeURIComponent(location.hash.slice(1));\n// site.com/page#<img src=x onerror=alert(document.cookie)>\n```\n\nОсобенность: payload часто в `#hash`, который **не отправляется на сервер**, поэтому серверный WAF/логи его не видят.\n\n### Mutation XSS (mXSS)\n\nБраузер при парсинге «мутирует» HTML, и то, что казалось безопасным после санитизации, после реинсёрта в DOM превращается в исполняемый код. Классическая головная боль для санитайзеров — поэтому не пишут свои, а берут проверенный DOMPurify.\n\n## 1.3 Sources и Sinks (must-know для DOM XSS)\n\n**Источники (управляемые атакующим данные):**\n`location` (`href`, `search`, `hash`, `pathname`), `document.URL`, `document.referrer`, `window.name`, `postMessage` data, данные из `localStorage`/`sessionStorage`, ответы API, `document.cookie`.\n\n**Опасные стоки (куда нельзя лить недоверенное):**\n\n| Сток | Почему опасен |\n|------|---------------|\n| `element.innerHTML` / `outerHTML` | Парсит и исполняет HTML |\n| `document.write` / `writeln` | То же |\n| `eval`, `Function()` | Исполняет строку как код |\n| `setTimeout`/`setInterval` со **строкой** | Скрытый eval |\n| `element.insertAdjacentHTML` | Парсит HTML |\n| `location = ...`, `location.href = ...` | `javascript:` URI |\n| `a.href`, `iframe.src` = `javascript:...` | Исполнение по клику |\n| `element.setAttribute('onclick', ...)` | Инлайн-обработчик |\n| `jQuery.html()`, `$(userInput)` | Обёртки над innerHTML |\n| Angular/Vue/React escape-hatches | см. ниже |\n\n## 1.4 На что влияет (impact)\n\n- **Кража сессии** — `document.cookie` → отправка на сервер атакующего → захват аккаунта (если куки не HttpOnly).\n- **Кража токенов** из `localStorage`/`sessionStorage` (одна из причин, почему хранить JWT в localStorage спорно).\n- **Обход CSRF-защиты** — XSS выполняется в origin сайта, читает CSRF-токен из DOM и делает «легитимный» запрос.\n- **Keylogging и фишинг** — подмена формы логина, перехват ввода.\n- **Действия от имени пользователя** — перевод денег, смена пароля/почты, публикация.\n- **Дефейс, редирект, майнинг, распространение (worm).**\n- Полный **захват клиентской сессии** — по сути злоумышленник управляет вкладкой пользователя.\n\n## 1.5 Как защищаться (по приоритету)\n\n**1) Контекстно-зависимое экранирование вывода.** Экранирование зависит от того, куда вставляются данные:\n\n- HTML-контекст: `<`, `>`, `&`, `\"`, `'` → HTML-entities.\n- Контекст атрибута: обязательно кавычки + экранирование.\n- JS-контекст: нельзя просто вставлять в `<script>` — нужен JSON-энкодинг/экранирование.\n- URL-контекст: `encodeURIComponent`, плюс валидация схемы (запрет `javascript:`).\n- CSS-контекст: свои правила экранирования.\n\nОдно универсальное экранирование не работает — контекст решает всё.\n\n**2) Использовать авто-экранирование фреймворков и не ломать его.**\n\n- **React**: `{value}` в JSX экранируется автоматически. Дыра — `dangerouslySetInnerHTML`. Также опасны `href={userUrl}` (может быть `javascript:`) и рендер в `ref`-манипуляциях через `innerHTML`.\n- **Vue**: `{{ }}` экранирует. Дыра — `v-html`. Опасны динамические `:href`.\n- **Angular**: по умолчанию экранирует и имеет встроенный sanitizer. Дыры — `[innerHTML]` с обходом, `bypassSecurityTrustHtml/Url/Script/ResourceUrl`.\n\nПравило: любой escape-hatch (`dangerouslySetInnerHTML`, `v-html`, `bypassSecurityTrust*`) — это место, где **обязательна** санитизация.\n\n**3) Санитизация HTML там, где реально нужен HTML от пользователя (комментарии, WYSIWYG).**\n\n```js\nimport DOMPurify from 'dompurify';\nel.innerHTML = DOMPurify.sanitize(userHtml);\n```\n\nНикогда не писать свой санитайзер и regex-«очистку» — mXSS и обходы съедят его.\n\n**4) Избегать опасных стоков.** Вместо `innerHTML` — `textContent`. Вместо `setTimeout(\"code\")` — `setTimeout(fn)`. Никогда `eval`/`new Function` на пользовательских данных.\n\n**5) Валидация ввода по allowlist** (не blacklist) — как дополнительный слой, но **не как основная защита** (основная — экранирование вывода).\n\n**6) HttpOnly-куки** — JS не может прочитать такую куку, значит XSS не украдёт сессию через `document.cookie`. Плюс `Secure` и `SameSite`.\n\n**7) Trusted Types** (Chrome/Edge) — политика, запрещающая передавать в опасные стоки обычные строки; только объекты, прошедшие через политику. Радикально убивает DOM-XSS.\n\n```\nContent-Security-Policy: require-trusted-types-for 'script';\n```\n\n**8) CSP как защита в глубину** — см. раздел 3. Если экранирование где-то пропустили, строгий CSP не даст инлайн-скрипту исполниться.\n\n---\n\n# 2. CSRF (Cross-Site Request Forgery)\n\n## 2.1 Что это\n\nCSRF заставляет **аутентифицированного** пользователя выполнить нежелательное **изменяющее состояние** действие на сайте, где он залогинен, без его ведома. Атака эксплуатирует то, что **браузер автоматически прикладывает куки** к запросу на сайт — независимо от того, с какой страницы этот запрос инициирован.\n\nКлючевое отличие от XSS: при CSRF атакующий **не** исполняет свой код на сайте и **не читает ответ** (мешает Same-Origin Policy). Он лишь «вслепую» отправляет запрос, полагаясь на куки жертвы.\n\n## 2.2 Предусловия для успешной CSRF\n\n1. Действие меняет состояние (перевод, смена пароля/почты, покупка).\n2. Аутентификация основана на **куках** (или Basic-auth), которые браузер шлёт автоматически.\n3. В запросе нет непредсказуемых параметров, которые атакующий не может угадать (то есть нет CSRF-токена).\n\nЕсли хоть одно не выполнено — классический CSRF не проходит.\n\n## 2.3 Как делают\n\n**GET (если действие меняет состояние через GET — грубая ошибка бэкенда):**\n\n```html\n<img src=\"https://bank.com/transfer?to=attacker&amount=10000\">\n```\n\nПросто загрузка «картинки» отправляет запрос с куками жертвы.\n\n**POST через авто-сабмит формы:**\n\n```html\n<form action=\"https://bank.com/transfer\" method=\"POST\" id=\"f\">\n  <input type=\"hidden\" name=\"to\" value=\"attacker\">\n  <input type=\"hidden\" name=\"amount\" value=\"10000\">\n</form>\n<script>document.getElementById('f').submit();<\/script>\n```\n\nЖертва заходит на страницу атакующего — форма сабмитится сама, браузер приложил куки `bank.com`.\n\nВажно: обычная HTML-форма может слать только `application/x-www-form-urlencoded`, `multipart/form-data`, `text/plain`. Чтобы отправить `application/json`, нужен `fetch`/XHR, а это уже упирается в CORS и preflight — что само по себе становится защитой (см. ниже).\n\n## 2.4 На что влияет\n\nЛюбое изменяющее действие: смена email/пароля (→ захват аккаунта), перевод средств, оформление заказа, изменение настроек приватности, добавление админа. Прочитать данные атакующий обычно не может (SOP не отдаёт ответ), поэтому CSRF — это про **действия**, а не про **утечку**.\n\n## 2.5 Как защищаться\n\n**1) SameSite-куки (современная база).**\n\n```\nSet-Cookie: session=...; SameSite=Lax; Secure; HttpOnly\n```\n\n- `Strict` — кука не шлётся ни при каких кросс-сайт запросах (даже переход по ссылке). Максимальная защита, но ломает UX (перешёл по ссылке из письма — не залогинен).\n- `Lax` — кука шлётся при top-level навигации GET-ом, но не при кросс-сайт POST/`img`/`fetch`. Хороший баланс, сейчас это **дефолт** в Chrome. Убивает большинство CSRF из коробки.\n- `None` — шлётся всегда (обязательно с `Secure`). Нужно для намеренно кросс-сайтовых сценариев.\n\nSameSite=Lax по умолчанию закрыл огромный пласт CSRF, **но не заменяет токены полностью** (edge-кейсы, старые браузеры, GET-эндпоинты, method override).\n\n**2) CSRF-токены (Synchronizer Token Pattern).**\nСервер генерирует непредсказуемый токен, привязанный к сессии, кладёт его в форму/страницу; клиент шлёт его обратно (в поле формы или заголовке); сервер сверяет. Атакующий не может узнать/угадать токен и не может прочитать его из чужого origin (SOP). Золотой стандарт для форм.\n\n**3) Double-Submit Cookie.**\nТокен кладётся и в куку, и в тело/заголовок запроса; сервер сверяет их равенство. Не требует хранения на сервере (stateless). Нюанс: уязвим, если атакующий может установить куку на поддомен — поэтому используют подписанные/`__Host-` куки.\n\n**4) Проверка заголовков Origin / Referer.**\nСервер проверяет, что запрос пришёл со своего origin. Дёшево и эффективно как доп. слой; минус — Referer иногда режется прокси/настройками приватности, поэтому не единственная защита.\n\n**5) Custom-заголовок для JSON API + CORS.**\nSPA, которая шлёт `X-Requested-With` или свой заголовок через `fetch`, автоматически защищена: кросс-сайтовый запрос с кастомным заголовком требует CORS-preflight, который сервер атакующего не пройдёт. Плюс JSON-эндпоинты нельзя вызвать простой HTML-формой.\n\n**6) GET никогда не меняет состояние.** Все изменяющие операции — POST/PUT/PATCH/DELETE. Это архитектурная гигиена, закрывающая `<img>`-вектор.\n\n**7) Ре-аутентификация / step-up** для критичных действий (смена пароля, перевод) — запросить текущий пароль или 2FA.\n\n## 2.6 CSRF ⟷ XSS\n\nЕсли на сайте есть XSS, **CSRF-токены не помогают**: злоумышленный скрипт исполняется в origin, читает токен из DOM и делает валидный запрос. Поэтому XSS — приоритет №1; без него CSRF-защита имеет смысл.\n\n---\n\n# 3. CSP (Content Security Policy)\n\n## 3.1 Что это\n\nCSP — механизм защиты в глубину: HTTP-заголовок (или `<meta>`), который говорит браузеру, **откуда** разрешено грузить и исполнять ресурсы (скрипты, стили, картинки, шрифты, фреймы, соединения). Главная ценность — **резко снижает ущерб от XSS**: даже если инъекция прошла, строгий CSP не даст исполниться инлайн-скрипту или загрузиться скрипту с чужого домена.\n\nЗадаётся заголовком:\n\n```\nContent-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'none'\n```\n\n`<meta http-equiv>` тоже работает, но заголовок предпочтительнее (умеет `frame-ancestors`, `report-to`, применяется раньше).\n\n## 3.2 Основные директивы\n\n| Директива | Контролирует |\n|-----------|-------------|\n| `default-src` | Фолбэк для всех `*-src`, если не заданы явно |\n| `script-src` | Откуда грузятся/исполняются скрипты (ядро защиты от XSS) |\n| `style-src` | Стили |\n| `img-src` | Картинки |\n| `connect-src` | `fetch`/XHR/WebSocket/`sendBeacon` |\n| `font-src` | Шрифты |\n| `frame-src` | Что можно вставлять во фреймы |\n| `frame-ancestors` | Кто может встроить **нас** во фрейм (анти-clickjacking, заменяет `X-Frame-Options`) |\n| `base-uri` | Ограничивает `<base>` (защита от подмены относительных URL) |\n| `form-action` | Куда можно сабмитить формы |\n| `object-src` | `<object>`/`<embed>` (лучше `'none'`) |\n| `report-to` / `report-uri` | Куда слать отчёты о нарушениях |\n\n## 3.3 Источники (значения)\n\n- `'self'` — свой origin.\n- `'none'` — ничего.\n- `'unsafe-inline'` — разрешает инлайн-скрипты/стили и `onclick`. **Убивает смысл CSP против XSS** — избегать.\n- `'unsafe-eval'` — разрешает `eval`/`new Function`. Избегать.\n- `https://cdn.example.com` — host-allowlist (хрупко: если на CDN есть JSONP/gadget — обход).\n- `'nonce-<random>'` — одноразовое случайное значение на каждый ответ; исполняются только скрипты с этим `nonce`.\n- `'sha256-<hash>'` — разрешить конкретный инлайн-скрипт по хешу.\n- `'strict-dynamic'` — доверять скриптам, которые загрузил уже доверенный (по nonce/hash) скрипт; при этом host-allowlist игнорируется. Основа современного «строгого» CSP.\n\n## 3.4 Nonce-based CSP (рекомендуемый подход)\n\n```\nContent-Security-Policy:\n  script-src 'nonce-r4nd0m' 'strict-dynamic';\n  object-src 'none';\n  base-uri 'none';\n```\n\n```html\n<script nonce=\"r4nd0m\" src=\"/app.js\"><\/script>\n```\n\nПлюсы: не нужен `'unsafe-inline'`, не нужен хрупкий allowlist доменов, `'strict-dynamic'` корректно разрешает динамически подгружаемые чанки. Nonce **обязан** быть криптослучайным и **новым на каждый ответ** — иначе бесполезен.\n\n## 3.5 Частые ошибки и обходы\n\n- **`'unsafe-inline'` в `script-src`** — сводит защиту от XSS к нулю.\n- **Слишком широкий allowlist** (`https:`, `*`, крупные CDN с JSONP) — атакующий находит на разрешённом домене endpoint, отдающий подконтрольный JS.\n- **Забыли `object-src 'none'` и `base-uri`** — векторы обхода через `<object>`/`<base>`.\n- **Nonce переиспользуется** между запросами — предсказуем.\n- **Только `<meta>`** — нет `frame-ancestors`/reporting.\n- CSP не защищает от логических дыр, CSRF, утечки данных — это узкий инструмент против инъекции ресурсов, а не серебряная пуля.\n\n## 3.6 Внедрение без боли\n\n1. Начать с **Report-Only** — ничего не блокирует, только шлёт отчёты:\n   ```\n   Content-Security-Policy-Report-Only: script-src 'nonce-...' 'strict-dynamic'; report-to csp-endpoint\n   ```\n2. Собрать нарушения, вычистить инлайны и внешние источники.\n3. Переключить на боевой `Content-Security-Policy`.\n4. Держать `report-to` включённым и в проде для мониторинга.\n\n## 3.7 Clickjacking (бонус, тесно связан с CSP)\n\nАтака, где ваш сайт грузят в невидимый iframe поверх «наживки», и жертва кликает по вашим кнопкам вслепую. Защита:\n\n```\nContent-Security-Policy: frame-ancestors 'none';   # или 'self'\nX-Frame-Options: DENY                               # легаси, для старых браузеров\n```\n\n---\n\n# 4. Как всё связано (карта в голове senior)\n\n- **XSS** — исполнение чужого кода в вашем origin. Самая опасная: ломает и SameSite, и CSRF-токены (код-то «свой»).\n- **CSP** — не предотвращает инъекцию, а **ограничивает ущерб** от XSS: инлайн/чужой скрипт не исполнится. Защита в глубину, не замена экранированию.\n- **CSRF** — про автоматическую отправку кук браузером. Лечится **SameSite + токенами**, но при наличии XSS теряет смысл.\n- **HttpOnly** отделяет куки от JS → XSS не украдёт сессию. **Secure** → только по HTTPS. **SameSite** → анти-CSRF.\n- Правильный порядок приоритетов: **сначала убить XSS** (экранирование + фреймворк + DOMPurify + CSP + Trusted Types), потом **закрыть CSRF** (SameSite + токены), потом **clickjacking** (frame-ancestors).\n\n---\n\n# 5. Быстрые чек-листы\n\n## XSS\n\n- [ ] Вывод экранируется контекстно (HTML/attr/JS/URL/CSS).\n- [ ] Авто-экранирование фреймворка не отключено без нужды.\n- [ ] Каждый `dangerouslySetInnerHTML`/`v-html`/`bypassSecurityTrust*` санитизирован DOMPurify.\n- [ ] Нет `eval`, `new Function`, `setTimeout(\"string\")`, недоверенного в `innerHTML`.\n- [ ] URL валидируются (нет `javascript:`).\n- [ ] Куки `HttpOnly; Secure; SameSite`.\n- [ ] Внедрён строгий CSP (nonce + strict-dynamic).\n- [ ] (Опц.) Trusted Types включены.\n\n## CSRF\n\n- [ ] Куки сессии `SameSite=Lax/Strict`.\n- [ ] CSRF-токен на всех изменяющих формах.\n- [ ] GET не меняет состояние.\n- [ ] JSON API + кастомный заголовок / проверка Origin.\n- [ ] Ре-аутентификация на критичных действиях.\n\n## CSP\n\n- [ ] `script-src` без `'unsafe-inline'`/`'unsafe-eval'`.\n- [ ] `nonce` криптослучайный и новый на каждый ответ.\n- [ ] `object-src 'none'`, `base-uri 'none'`, `frame-ancestors`.\n- [ ] Начали с `Report-Only`, включён `report-to`.\n\n---\n\n# 6. Что могут спросить на собеседовании\n\n- Разница между Reflected / Stored / DOM-based XSS и почему DOM-XSS не видит сервер.\n- Что такое source→sink и назвать 5 опасных стоков.\n- Почему CSRF-токен бесполезен при наличии XSS.\n- Как `SameSite=Lax` меняет модель угроз CSRF и почему он не отменяет токены.\n- Почему `'unsafe-inline'` обнуляет CSP и как заменить его на nonce + `'strict-dynamic'`.\n- Чем `frame-ancestors` лучше `X-Frame-Options`.\n- Где хранить JWT: localStorage vs HttpOnly-cookie — плюсы/минусы (XSS vs CSRF trade-off).\n- Что делает Trusted Types и от чего конкретно защищает.",ju="# Site, Same-site, Origin, Referer, Top-level navigation\n\n> Эти слова путаются, потому что они разной природы. Два из них — **способы описать адрес** (origin, site), один — **сравнение двух адресов** (same-site / same-origin), один — **заголовок запроса** (Referer), и один — **тип перехода** (top-level navigation). Сами по себе они ничего не хранят: хранится только cookie с атрибутом `SameSite`, а он как раз опирается на все остальные понятия.\n>\n> Аналогия: **origin** — точный номер квартиры, **site** — весь дом. Соседи по дому — same-site, но не same-origin.\n\n---\n\n## Сводная таблица\n\n| Понятие | Что это по природе | Кто задаёт | Хранится? | Зачем нужно |\n| --- | --- | --- | --- | --- |\n| **Origin** | Понятие + заголовок `Origin` | Вычисляет браузер из URL; заголовок ставит браузер, JS подделать не может | Нет | Граница безопасности: Same-Origin Policy, CORS, localStorage, postMessage |\n| **Site** | Понятие (более крупная граница) | Вычисляет браузер из URL по Public Suffix List | Нет | Основа для правил cookie (SameSite) |\n| **Same-site / cross-site** | Результат сравнения двух адресов | Браузер; виден в заголовке `Sec-Fetch-Site` | Нет, но влияет на хранимое | Решает, отправлять ли cookie |\n| **SameSite** | Атрибут cookie | Сервер в `Set-Cookie` | **Да**, в браузере вместе с cookie | Защита от CSRF |\n| **Referer** | Заголовок запроса | Браузер; сайт регулирует через `Referrer-Policy` | Нет | Откуда пришёл пользователь: аналитика, логи, слабая проверка CSRF |\n| **Top-level navigation** | Тип перехода (событие) | Действие пользователя или скрипта | Нет | Исключение в правилах `SameSite=Lax` |\n\n---\n\n## Origin\n\n**Origin = схема + хост + порт.** Все три должны совпасть.\n\n`https://app.example.com:443` — это один origin.\n\n- `https://app.example.com` и `http://app.example.com` — разные (схема).\n- `https://app.example.com` и `https://api.example.com` — разные (хост).\n- `https://example.com` и `https://example.com:8080` — разные (порт).\n\n**Где применяется:** Same-Origin Policy — скрипт с одного origin не может читать ответы и данные другого. CORS — способ сервера разрешить это явно. localStorage, IndexedDB, доступ к DOM iframe — всё разделено по origin.\n\n**Заголовок `Origin`:** браузер сам добавляет его в CORS-запросы и в POST. В нём только `схема://хост:порт`, без пути. Сервер смотрит на него и решает, кому отвечать.\n\n## Site\n\n**Site = схема + «регистрируемый домен»** (eTLD+1, то есть домен, который можно купить).\n\nДля `https://app.shop.example.com` site — это `https://example.com`. Поддомены и порт не важны.\n\n- `https://a.example.com` и `https://b.example.com` — **один site**.\n- `https://example.com` и `https://example.org` — разные.\n- `http://example.com` и `https://example.com` — разные (современные браузеры учитывают схему, «schemeful same-site»).\n\n**Подвох:** «покупаемость» определяет Public Suffix List. В нём есть `github.io`, `co.uk` и т.п. Поэтому `alice.github.io` и `bob.github.io` — **разные** sites, хотя выглядят как поддомены одного.\n\n## Same-site и same-origin: сравнение двух адресов\n\nЭто не адрес, а **ответ на вопрос «свои или чужие?»** про две страницы/запрос.\n\n| Откуда → куда | Same-origin? | Same-site? |\n| --- | --- | --- |\n| `https://example.com` → `https://example.com/api` | ✅ | ✅ |\n| `https://app.example.com` → `https://api.example.com` | ❌ | ✅ |\n| `https://example.com` → `https://evil.com` | ❌ | ❌ |\n| `https://alice.github.io` → `https://bob.github.io` | ❌ | ❌ |\n\nПравило: **same-origin всегда same-site, но не наоборот.**\n\nБраузер сообщает результат серверу в заголовке `Sec-Fetch-Site`: `same-origin`, `same-site`, `cross-site` или `none` (пользователь сам ввёл адрес / открыл закладку).\n\n## Атрибут cookie SameSite\n\nСервер пишет: `Set-Cookie: session=abc; SameSite=Lax; Secure`. Браузер сохраняет cookie вместе с этим правилом и при каждом запросе проверяет: запрос same-site или cross-site?\n\n- **Strict** — cookie только в same-site запросах. Даже по ссылке с чужого сайта придёте «не залогиненным».\n- **Lax** (по умолчанию, если не указано) — в same-site запросах **и** в cross-site *top-level navigation* методом GET. В фоновые cross-site запросы (iframe, fetch, картинки, POST-формы) не отправляется.\n- **None** — отправлять всегда; обязателен `Secure`. Нужно для виджетов, встраиваемых на чужие сайты.\n\nЗачем: CSRF — когда чужой сайт заставляет браузер отправить запрос к вашему сайту с вашими cookie.\n\n## Top-level navigation\n\n**Переход, при котором меняется адрес в адресной строке главной вкладки.** Клик по ссылке, ввод URL, отправка формы, `window.location = ...`.\n\n**Не** top-level: загрузка в iframe, `fetch`/XHR, `<img>`, `<script>` — это подзапросы, адресная строка не меняется.\n\nЗаголовки, по которым это видно на сервере: `Sec-Fetch-Mode: navigate` и `Sec-Fetch-Dest: document`.\n\n**Почему важно:** это то самое исключение в `SameSite=Lax`. Пример: вы на `google.com`, кликаете ссылку на `shop.com` — это cross-site, но top-level GET, поэтому cookie `shop.com` с Lax отправится и вы будете залогинены. А если `evil.com` в скрытом iframe или через fetch дёрнет `shop.com` — cookie не уйдёт.\n\n## Referer\n\n**Заголовок запроса с адресом страницы, с которой пришёл запрос.** Пишется с ошибкой — `Referer` (историческая опечатка в спецификации), а политика — правильно: `Referrer-Policy`.\n\n- Ставит **браузер**, не сервер и не cookie.\n- Сколько в нём будет, решает сайт-источник через `Referrer-Policy`. По умолчанию (`strict-origin-when-cross-origin`): внутри своего origin — полный URL, на чужой origin — только origin, с HTTPS на HTTP — ничего.\n- Применяется: аналитика («пришли из поиска»), логи, защита от хотлинкинга, иногда как дополнительная проверка от CSRF.\n- Ненадёжен: может отсутствовать (политика `no-referrer`, расширения, прокси), поэтому строить безопасность только на нём нельзя.\n\n**Referer vs Origin:** Referer — «откуда именно, с какой страницы» (может быть с путём), для аналитики. Origin — «с какого источника», без пути, для решений о безопасности (CORS) и отправляется надёжнее.\n\n## Как всё связано — одной цепочкой\n\n1. Пользователь кликает ссылку на `evil.com`, ведущую на `shop.com` → это **top-level navigation**.\n2. Браузер сравнивает **site** источника и цели → **cross-site** (пишет в `Sec-Fetch-Site`).\n3. Смотрит на хранимые cookie `shop.com` и их атрибут **SameSite** → Lax + top-level GET = cookie отправляется.\n4. В запрос добавляет **Referer** (`https://evil.com/`, урезанный до origin) и, если нужно, **Origin**.\n5. Сервер `shop.com` по этим заголовкам может решить, доверять ли запросу.\n\n## Шпаргалка\n\n**Origin** — точный адрес (схема+хост+порт), граница для JS. **Site** — домен целиком, граница для cookie. **Same-site** — сравнение двух адресов. **SameSite** — хранимый атрибут cookie от сервера. **Top-level navigation** — переход в адресной строке, лазейка для Lax. **Referer** — заголовок «откуда пришли», ставит браузер.",ku="# Event Loop и Thread Pool в Node.js — конспект\n\n## 1. Общая картина: из чего состоит Node.js\n\nГлавная мысль: ваш JavaScript выполняется в одном потоке, но сам процесс Node.js многопоточный. Event loop — это цикл в главном потоке, который решает, какой колбэк выполнить следующим. Thread pool — это набор фоновых потоков, куда уходит работа, которую ОС не умеет делать асинхронно.\n\nNode.js состоит из нескольких слоёв:\n\n| Слой | Что делает | Язык |\n| --- | --- | --- |\n| Ваш код и npm-пакеты | Бизнес-логика | JS |\n| Стандартная библиотека Node (`fs`, `net`, `http`, `crypto`…) | JS-обёртки над нативными функциями | JS |\n| Биндинги (C++ bindings) | Мост между JS и C/C++ | C++ |\n| V8 | Компилирует и выполняет JS, управляет heap и GC, держит очередь микрозадач Promise | C++ |\n| libuv | Event loop, асинхронный I/O, таймеры, thread pool, сигналы, дочерние процессы | C |\n| Прочее: llhttp, OpenSSL, zlib, c-ares, ICU | Парсинг HTTP, криптография, сжатие, DNS, интернационализация | C/C++ |\n\nКлючевое разделение ролей:\n\n- **V8 не знает ничего про I/O, таймеры и event loop.** Он только выполняет JS. `setTimeout` — это не часть языка JavaScript, это API, которое предоставляет Node (через libuv).\n- **libuv — это и есть event loop.** Он ждёт событий от ОС, запускает таймеры и раздаёт работу thread pool.\n- **Node склеивает их:** когда libuv сообщает «данные пришли», Node вызывает в V8 ваш JS-колбэк.\n\nСколько потоков на самом деле в процессе Node (можно проверить через `top -H -p <pid>` или Activity Monitor):\n\n- 1 главный поток — event loop + выполнение вашего JS;\n- 4 потока thread pool libuv по умолчанию (создаются лениво, при первой задаче);\n- несколько потоков V8 — фоновая сборка мусора, фоновая компиляция (оптимизирующий компилятор);\n- служебные потоки Node (например, для инспектора/платформы).\n\nОтсюда фраза «Node однопоточный» верна только про выполнение JS: в один момент времени в одном изоляте выполняется ровно одна функция JS, и никто её не прервёт, пока она не вернёт управление.\n\n## 2. Базовые понятия: стек, heap, очереди\n\nEvent loop берёт следующий колбэк из очереди только тогда, когда стек вызовов пуст. Это правило «run-to-completion» объясняет почти всё поведение Node.\n\n- **Call stack (стек вызовов)** — где выполняется текущий синхронный код. Пока в стеке что-то есть, event loop стоит и ждёт.\n- **Heap (куча)** — память под объекты, замыкания, буферы JS. Управляется сборщиком мусора V8. (`Buffer` хранит данные вне JS-heap, но управляется оттуда же.)\n- **Очереди макрозадач** — у libuv нет одной общей очереди: у каждой фазы своя (таймеры в min-heap по времени, I/O-колбэки, `setImmediate`, close-колбэки).\n- **Очереди микрозадач** — две штуки: очередь `process.nextTick` (принадлежит Node) и очередь микрозадач V8 (Promise, `queueMicrotask`).\n\n### Что значит «асинхронный» вызов\n\nКогда вы вызываете `fs.readFile(path, cb)`:\n\n1. JS-функция вызывает C++-биндинг, тот передаёт задачу в libuv.\n2. libuv отдаёт чтение файла в thread pool (для файлов) или регистрирует сокет в epoll/kqueue/IOCP (для сети).\n3. `readFile` сразу возвращается, стек раскручивается, ваш код идёт дальше.\n4. Когда операция завершилась, libuv в нужной фазе цикла вызывает внутренний колбэк Node, а тот — ваш `cb` (уже в главном потоке).\n5. После каждого такого колбэка Node опустошает очереди микрозадач.\n\n### Когда процесс завершается\n\nЦикл крутится, пока есть «живые» (ref'нутые) хэндлы и запросы: активные таймеры, открытые серверы и сокеты, незавершённые операции fs/dns и т.д. Когда их нет — цикл выходит, срабатывает событие `beforeExit`, затем `exit`.\n\n- `timer.unref()` / `server.unref()` / `socket.unref()` — «не держи процесс ради меня».\n- `ref()` — вернуть обратно.\n- Неразрешённый Promise сам по себе процесс **не держит**: если ничего больше не ждёт, процесс просто завершится.\n\n## 3. Фазы event loop\n\nОдна итерация цикла («тик» libuv) проходит шесть фаз по кругу, и у каждой фазы своя очередь колбэков. Между любыми двумя колбэками Node опустошает микрозадачи ([раздел 4](#4-микрозадачи-nexttick-promise-queuemicrotask)).\n\n| # | Фаза | Что выполняется | Кто туда попадает |\n| --- | --- | --- | --- |\n| 1 | **timers** | Колбэки таймеров, чьё время наступило | `setTimeout`, `setInterval` |\n| 2 | **pending callbacks** | I/O-колбэки, отложенные с прошлой итерации | Некоторые системные ошибки (например, `ECONNREFUSED` на TCP) |\n| 3 | **idle, prepare** | Внутренние нужды Node/libuv | Не ваш код |\n| 4 | **poll** | Ждём новых I/O-событий и выполняем их колбэки | Почти всё: сокеты, ответы thread pool (fs, dns.lookup, crypto, zlib) |\n| 5 | **check** | Колбэки `setImmediate` | `setImmediate` |\n| 6 | **close callbacks** | Колбэки закрытия | `socket.on('close')`, `handle.close()` |\n\n### timers\n\n- Таймеры хранятся в min-heap, отсортированы по времени срабатывания.\n- Задержка — это **минимум**, а не гарантия. `setTimeout(fn, 100)` выполнится не раньше чем через 100 мс, но может позже, если цикл занят.\n- `setTimeout(fn, 0)` на самом деле `setTimeout(fn, 1)`: Node приводит 0 (и всё больше 2³¹−1 или не число) к 1 мс.\n- libuv кэширует «текущее время» в начале итерации (`uv_now`), поэтому таймеры сравниваются с ним, а не с реальным временем на каждом шаге.\n\n### poll — самая важная фаза\n\nЗдесь цикл проводит большую часть жизни. Порядок такой:\n\n1. Вычисляется таймаут ожидания:\n   - есть колбэки `setImmediate` или закрывающиеся хэндлы → таймаут 0 (не ждём);\n   - иначе есть таймеры → ждём до ближайшего таймера;\n   - иначе есть активные хэндлы → ждём бесконечно (процесс «спит», CPU ≈ 0%);\n   - нет ничего живого → цикл завершается.\n2. Вызов `epoll_wait` / `kevent` / `GetQueuedCompletionStatus` с этим таймаутом — поток блокируется в ядре до события.\n3. Для каждого готового события выполняется колбэк (в том числе колбэки завершённых задач thread pool — пул будит цикл через внутренний `uv_async`).\n4. Если есть `setImmediate` — переходим в check; иначе по таймауту переходим дальше и возвращаемся к таймерам.\n\nИменно здесь объясняется, почему «спящий» Node-сервер не грузит CPU: он висит в системном вызове ожидания.\n\n### check\n\nВыполняются **все** колбэки `setImmediate`, накопленные к началу фазы. Если внутри колбэка вызвать новый `setImmediate`, он попадёт на **следующую** итерацию — так `setImmediate` не может застопорить цикл (в отличие от `nextTick`).\n\n### close callbacks\n\nСобытия `'close'`, если хэндл закрыт резко (`socket.destroy()`). Обычное закрытие может отдать `'close'` через `process.nextTick`.\n\n### Нюанс про новые версии libuv\n\nВ libuv 1.45+ (Node 20 и новее) обработку таймеров перенесли в конец итерации — сразу после close callbacks (плюс один запуск таймеров перед входом в цикл). По кругу порядок фаз тот же: timers → pending → idle/prepare → poll → check → close → timers… Меняется лишь то, где формально «начинается» итерация. Классическая схема из документации Node по-прежнему верна для понимания.\n\n### Схема одной итерации\n\n```text\n   ┌───────────────────────────┐\n┌─>│          timers           │  setTimeout / setInterval\n│  └─────────────┬─────────────┘\n│  ┌─────────────┴─────────────┐\n│  │     pending callbacks     │  отложенные I/O-ошибки\n│  └─────────────┬─────────────┘\n│  ┌─────────────┴─────────────┐\n│  │       idle, prepare       │  внутреннее\n│  └─────────────┬─────────────┘      ┌───────────────┐\n│  ┌─────────────┴─────────────┐      │   incoming:   │\n│  │           poll            │<─────┤  connections, │\n│  └─────────────┬─────────────┘      │   data, etc.  │\n│  ┌─────────────┴─────────────┐      └───────────────┘\n│  │           check           │  setImmediate\n│  └─────────────┬─────────────┘\n│  ┌─────────────┴─────────────┐\n└──┤      close callbacks      │  'close'\n   └───────────────────────────┘\n   (после КАЖДОГО колбэка: nextTick-очередь, затем Promise-микрозадачи)\n```\n\n## 4. Микрозадачи: nextTick, Promise, queueMicrotask\n\nМикрозадачи — это не фаза event loop, а «вставка» между колбэками: как только текущий колбэк закончился и стек пуст, Node полностью опустошает сначала очередь `nextTick`, затем очередь Promise, и повторяет, пока обе не опустеют.\n\n| Механизм | Чья очередь | Приоритет | Типичное применение |\n| --- | --- | --- | --- |\n| `process.nextTick(fn)` | Node | Самый высокий | Отложить на «сразу после текущей операции», выдать событие после того, как пользователь успел подписаться |\n| `Promise.then` / `await` | V8 | После всех nextTick | Обычный асинхронный код |\n| `queueMicrotask(fn)` | V8 (та же, что Promise) | Как Promise | Стандартный (как в браузере) способ поставить микрозадачу |\n\n### Алгоритм опустошения\n\n```text\nпосле каждого макро-колбэка:\n  повторять:\n    пока nextTick-очередь не пуста → выполнить следующий nextTick\n    опустошить Promise-очередь V8 целиком\n        (новые Promise-микрозадачи выполняются в этом же проходе;\n         новые nextTick ждут следующего круга)\n  пока обе очереди не пусты\n```\n\nВажные следствия:\n\n- **С Node 11** микрозадачи выполняются после **каждого** отдельного колбэка `setTimeout`/`setImmediate`, а не после всей фазы — как в браузере. В Node ≤10 было иначе, поэтому старые статьи иногда показывают другой вывод.\n- **Рекурсивный `nextTick` вешает цикл.** `function f(){ process.nextTick(f) }` никогда не даст циклу дойти до I/O — сервер перестанет отвечать. Бесконечная цепочка Promise делает то же самое. Рекурсивный `setImmediate` безопасен: каждый новый уходит на следующую итерацию.\n- `await` внутри async-функции — это синтаксический сахар над `.then`: всё после `await` — это микрозадача.\n\n### Подвох: CommonJS vs ES-модули\n\n```js\nPromise.resolve().then(() => console.log('promise'));\nprocess.nextTick(() => console.log('nextTick'));\n```\n\n- В CommonJS-файле (`.js`/`.cjs`): `nextTick`, затем `promise`.\n- В ES-модуле (`.mjs` или `\"type\": \"module\"`): `promise`, затем `nextTick`. Модуль выполняется как часть асинхронной загрузки, и V8 опустошает свою очередь микрозадач раньше, чем Node доходит до очереди `nextTick`.\n\nВывод: не стройте логику на порядке между `nextTick` и Promise. Документация Node сама советует предпочитать `queueMicrotask` вместо `process.nextTick` для нового кода.\n\n## 5. Порядок выполнения на примерах\n\nОбщее правило: синхронный код → `nextTick` → Promise/`queueMicrotask` → фазы цикла (таймеры, poll, `setImmediate`…). Все примеры ниже — CommonJS.\n\n### Пример 1. Всё вместе\n\n```js\nconsole.log('1 sync');\nsetTimeout(() => console.log('timeout'), 0);\nsetImmediate(() => console.log('immediate'));\nPromise.resolve().then(() => console.log('4 promise'));\nprocess.nextTick(() => console.log('3 nextTick'));\nqueueMicrotask(() => console.log('5 microtask'));\nconsole.log('2 sync');\n```\n\nВывод: `1 sync`, `2 sync`, `3 nextTick`, `4 promise`, `5 microtask`, а затем `timeout` и `immediate` — **в любом порядке**.\n\n### Пример 2. Почему timeout vs immediate непредсказуем в главном модуле\n\n`setTimeout(fn, 0)` — это 1 мс. Если с момента запуска таймера до входа в фазу timers прошло ≥ 1 мс (зависит от загрузки машины), таймер уже «созрел» и выполнится первым. Если меньше — цикл пройдёт timers впустую, дойдёт до check, и первым будет `setImmediate`.\n\n### Пример 3. Внутри I/O-колбэка порядок гарантирован\n\n```js\nconst fs = require('fs');\nfs.readFile(__filename, () => {\n  setTimeout(() => console.log('timeout'), 0);\n  setImmediate(() => console.log('immediate'));\n});\n```\n\nВсегда: `immediate`, затем `timeout`. Колбэк выполняется в фазе poll, следующая фаза — check, а до таймеров цикл доберётся только на следующем круге.\n\n### Пример 4. Микрозадачи между таймерами\n\n```js\nsetTimeout(() => {\n  console.log('t1');\n  Promise.resolve().then(() => console.log('p1'));\n}, 0);\nsetTimeout(() => console.log('t2'), 0);\n```\n\nNode 11+: `t1`, `p1`, `t2` — микрозадачи выполняются после каждого колбэка таймера.\n\n### Пример 5. async/await\n\n```js\nasync function a() {\n  console.log('a1');\n  await null;\n  console.log('a2');\n}\nconsole.log('s1');\na();\nconsole.log('s2');\n```\n\nВывод: `s1`, `a1`, `s2`, `a2`. Тело async-функции до первого `await` выполняется синхронно; остаток — микрозадача.\n\n### Пример 6. nextTick внутри Promise\n\n```js\nPromise.resolve().then(() => {\n  console.log('p1');\n  process.nextTick(() => console.log('tick'));\n}).then(() => console.log('p2'));\n```\n\nВывод: `p1`, `p2`, `tick`. Очередь Promise принадлежит V8, и V8 опустошает её целиком, включая `p2`, добавленный по ходу. Только потом Node возвращается к очереди `nextTick`.\n\n### Когда что использовать\n\n| Нужно | Используйте |\n| --- | --- |\n| Выполнить «сразу после текущего синхронного кода», до любого I/O | `queueMicrotask` (или `process.nextTick`) |\n| Отдать управление циклу, дать обработаться I/O, разбить длинную работу на куски | `setImmediate` |\n| Выполнить через время | `setTimeout` / `setInterval` |\n| Промисифицированная задержка | `await setTimeout(ms)` из `node:timers/promises` |\n\n## 6. Thread pool libuv\n\nThread pool — это 4 фоновых потока (по умолчанию), которые выполняют операции, не имеющие нормального асинхронного API в ОС, или тяжёлые для CPU. Пул один на весь процесс и общий для главного потока и всех `worker_threads`.\n\n### Как устроен\n\n1. Главный поток кладёт задачу (`uv_work_t`) в общую FIFO-очередь пула.\n2. Свободный поток пула берёт задачу и выполняет её **блокирующе** (например, обычный `read()`).\n3. Результат кладётся в очередь завершённых, поток пула «будит» event loop через `uv_async_send`.\n4. В фазе poll главный поток выполняет колбэк завершения, и Node вызывает ваш JS-колбэк / разрешает Promise.\n\nПотоки создаются лениво — при первой задаче. Ваш JS в пуле **никогда** не выполняется: там работает только нативный C/C++ код.\n\n### Что идёт в пул, а что нет\n\n| Идёт в thread pool | НЕ идёт в thread pool |\n| --- | --- |\n| Почти все асинхронные `fs.*` и `fs/promises` (read, write, stat, open, readdir…) | Сеть: `net`, `http`, `https`, `tls`, TCP/UDP, `fetch` — через epoll/kqueue/IOCP |\n| `dns.lookup()` — его использует `http.get`, `net.connect` и т.д. по умолчанию | `dns.resolve*()` / `dns.promises.Resolver` — c-ares, работает через сокеты |\n| `crypto`: `pbkdf2`, `scrypt`, `randomBytes`/`randomFill` (асинхронные), `generateKeyPair`, `hkdf`, часть `crypto.subtle` | Таймеры, `setImmediate`, Promise |\n| `zlib` асинхронные (`gzip`, `deflate`, `brotliCompress`…) | `child_process`, пайпы, TTY, сигналы |\n| Нативные аддоны через `napi_create_async_work` | `fs.watch` (inotify / FSEvents / ReadDirectoryChangesW) |\n\nСинхронные версии (`fs.readFileSync`, `crypto.pbkdf2Sync`, `zlib.gzipSync`) идут **не в пул, а блокируют главный поток**.\n\n### Размер пула: UV_THREADPOOL_SIZE\n\n- По умолчанию 4, максимум 1024 (в старых libuv — 128).\n- Задаётся переменной окружения **до** первой задачи пулу. Надёжно — при запуске: `UV_THREADPOOL_SIZE=16 node app.js`.\n- Присваивание `process.env.UV_THREADPOOL_SIZE = 16` в самом начале кода обычно работает на Linux/macOS, но на Windows не срабатывает — не полагайтесь на это.\n- Узнать число ядер: `os.availableParallelism()` (Node 18.14+) или `os.cpus().length`.\n\nКак выбирать:\n\n- CPU-задачи (crypto, zlib) — больше потоков, чем ядер, не ускорит, а добавит переключений контекста.\n- Дисковый I/O и `dns.lookup` в основном ждут, поэтому их пул можно делать больше ядер (8–64), если они упираются в очередь.\n- Каждый поток — это память под стек и переключения; ставьте значение по замерам, а не «на всякий случай 128».\n\n### Эксперимент: увидеть пул своими глазами\n\n```js\nconst crypto = require('crypto');\nconst start = Date.now();\nfor (let i = 1; i <= 6; i++) {\n  crypto.pbkdf2('secret', 'salt', 300_000, 64, 'sha512', () => {\n    console.log(`hash ${i}: ${Date.now() - start} ms`);\n  });\n}\n```\n\nС размером пула 4 первые четыре хэша завершатся почти одновременно (за время T), а 5-й и 6-й — примерно за 2T: они ждали свободного потока. Запустите с `UV_THREADPOOL_SIZE=6` — все шесть закончат примерно одновременно (если ядер хватает).\n\n### Типичные проблемы\n\n- **Голодание пула (starvation).** Очередь общая и FIFO. Медленные операции (файлы на сетевом диске, тяжёлый `scrypt`, сотни `dns.lookup` при медленном DNS) занимают все 4 потока, и даже быстрый `fs.stat` ждёт в очереди.\n- **DNS как скрытое узкое место.** Каждый исходящий HTTP-запрос к домену по умолчанию делает `dns.lookup` через пул. Под нагрузкой это ограничивает исходящие запросы. Лечение: keep-alive (`http.Agent({ keepAlive: true })`, в Node 19+ включён по умолчанию для глобального агента), кэш DNS, `dns.resolve` вместо `lookup` там, где допустимо.\n- **Огромный `fs.readFile`** читает файл кусками, но занимает поток надолго. Для больших файлов лучше `fs.createReadStream`.\n\n### io_uring (Linux)\n\nlibuv 1.45+ умеет выполнять часть файловых операций через io_uring, минуя пул. В Node это было отключено по умолчанию из-за проблем безопасности (включается переменной `UV_USE_IO_URING=1`). На практике считайте, что файловые операции идут через thread pool.\n\n## 7. Сетевой I/O: почему 10 000 соединений не требуют 10 000 потоков\n\nСеть в Node не использует thread pool: главный поток регистрирует все сокеты в механизме уведомлений ядра и одним системным вызовом ждёт событий сразу по всем. Это и есть причина, по которой Node хорошо держит тысячи одновременных соединений.\n\n| ОС | Механизм | Модель |\n| --- | --- | --- |\n| Linux | epoll | Готовность: «в сокете есть данные, читай» |\n| macOS, FreeBSD | kqueue | Готовность |\n| Windows | IOCP | Завершение: «операция уже выполнена, вот результат» |\n| SunOS | event ports | Готовность |\n\nКак проходит HTTP-запрос к серверу:\n\n1. `server.listen()` — серверный сокет регистрируется в epoll.\n2. Пришло подключение → фаза poll получает событие, libuv делает `accept()`, Node создаёт `net.Socket`.\n3. Пришли данные → событие готовности, неблокирующий `read()`, llhttp парсит байты, Node вызывает ваш обработчик `(req, res)`.\n4. `res.end()` → неблокирующий `write()`; если буфер ядра полон, libuv подписывается на «можно писать» и допишет позже.\n\n### Сравнение двух путей\n\n|  | Сеть (ОС) | Thread pool |\n| --- | --- | --- |\n| Ограничение параллельности | Практически нет (лимиты файловых дескрипторов, `ulimit -n`) | Размер пула (4 по умолчанию) |\n| Где ждём | В ядре, один вызов на все сокеты | Каждый поток блокируется на своей операции |\n| Почему так | Для сокетов у ОС есть неблокирующий API | Для обычных файлов и `getaddrinfo` портабельного асинхронного API нет |\n\nПочему файлы не через epoll: для обычных файлов epoll всегда отвечает «готово», а чтение с диска всё равно блокирует. Поэтому libuv просто выполняет блокирующий вызов в отдельном потоке.\n\n## 8. Блокировка event loop: причины, симптомы, диагностика\n\nЛюбой синхронный код дольше нескольких миллисекунд останавливает весь процесс: пока он выполняется, не обрабатываются ни запросы, ни таймеры, ни ответы thread pool. Это главная причина «Node тормозит».\n\n### Типичные причины\n\n- Синхронные API в обработчиках запросов: `readFileSync`, `execSync`, `pbkdf2Sync`, `zlib.*Sync`.\n- `JSON.parse` / `JSON.stringify` больших объектов (десятки МБ — это сотни миллисекунд).\n- Тяжёлые вычисления: циклы по миллионам элементов, сортировка огромных массивов, обработка изображений на чистом JS.\n- Катастрофический backtracking в регулярных выражениях (ReDoS), например `/(a+)+$/` на длинной строке.\n- Бесконечные цепочки `nextTick` / Promise ([раздел 4](#4-микрозадачи-nexttick-promise-queuemicrotask)).\n- Долгие паузы сборщика мусора из-за огромного heap.\n\n### Симптомы\n\n- Растёт задержка всех запросов сразу, а не только «тяжёлых».\n- Таймеры срабатывают с большим опозданием.\n- Падают health-check'и, хотя CPU у процесса ~100% на одном ядре.\n\n### Как измерять\n\n```js\nconst { monitorEventLoopDelay, performance } = require('node:perf_hooks');\n\nconst h = monitorEventLoopDelay({ resolution: 20 });\nh.enable();\n\nlet last = performance.eventLoopUtilization();\nsetInterval(() => {\n  const elu = performance.eventLoopUtilization(last);\n  last = performance.eventLoopUtilization();\n  console.log({\n    p99_ms: h.percentile(99) / 1e6,   // задержка цикла, нс → мс\n    max_ms: h.max / 1e6,\n    utilization: elu.utilization.toFixed(2), // 0..1, доля времени «занят»\n  });\n  h.reset();\n}, 5000).unref();\n```\n\n- **Event loop delay (лаг)** — насколько опаздывает цикл. Ориентир: p99 в единицы-десятки мс — нормально, сотни мс — проблема.\n- **Event loop utilization (ELU)** — доля времени, когда цикл не простаивает в poll. Близко к 1 — цикл перегружен, пора масштабировать или выносить работу.\n\n### Инструменты поиска виновника\n\n| Инструмент | Что даёт |\n| --- | --- |\n| `node --cpu-prof app.js` | Профиль CPU (`.cpuprofile`), открывается в Chrome DevTools |\n| `node --inspect` + Chrome DevTools | Живой профайлер, heap snapshots |\n| `node --trace-sync-io` | Предупреждения о синхронных I/O после первого тика |\n| `node --prof` + `--prof-process` | Низкоуровневый профиль V8 |\n| Flame graph (0x, clinic.js flame) | Где проводится время |\n| APM-системы | Лаг и ELU в продакшене |\n\n## 9. Управление: как не блокировать цикл и использовать все ядра\n\nВыбор инструмента зависит от того, что за работа: I/O отдаём циклу и пулу, тяжёлый JS-CPU — в worker_threads, а масштаб на все ядра — через несколько процессов.\n\n| Инструмент | Что это | Когда использовать |\n| --- | --- | --- |\n| Разбиение на куски (`setImmediate`) | Та же нить, работа порциями | Умеренные вычисления, когда нельзя выносить в отдельный поток |\n| `worker_threads` | Отдельный поток со своим V8-изолятом и своим event loop | CPU-тяжёлый JS: парсинг, обработка изображений, ML-инференс на JS |\n| `child_process` (`spawn`, `fork`, `exec`) | Отдельный процесс ОС | Внешние программы, изоляция падений, другой язык |\n| `cluster` / PM2 / несколько контейнеров | N процессов Node, слушающих один порт | Масштабирование HTTP-сервера на все ядра |\n| `UV_THREADPOOL_SIZE` | Размер пула libuv | Много fs / crypto / zlib / `dns.lookup` упирается в очередь пула |\n\n### Разбиение длинной задачи\n\n```js\nasync function processAll(items) {\n  const CHUNK = 1000;\n  for (let i = 0; i < items.length; i += CHUNK) {\n    for (const item of items.slice(i, i + CHUNK)) heavy(item);\n    await new Promise(setImmediate); // отдаём цикл I/O между кусками\n  }\n}\n```\n\nИменно `setImmediate`, а не `Promise.resolve()` или `nextTick`: микрозадачи не отдают управление I/O, цикл так и останется заблокированным.\n\n### worker_threads — минимальный пример\n\n```js\n// main.js\nconst { Worker } = require('node:worker_threads');\nfunction runTask(data) {\n  return new Promise((resolve, reject) => {\n    const w = new Worker('./worker.js', { workerData: data });\n    w.once('message', resolve);\n    w.once('error', reject);\n  });\n}\n\n// worker.js\nconst { parentPort, workerData } = require('node:worker_threads');\nparentPort.postMessage(heavyCompute(workerData));\n```\n\nЧто важно знать:\n\n- У каждого воркера свой изолят, heap, event loop и очереди микрозадач. Глобальные переменные не общие.\n- Данные передаются копированием (structured clone). Без копирования — передать `ArrayBuffer` через transfer list или делить `SharedArrayBuffer` (синхронизация через `Atomics`).\n- Создание воркера стоит десятки миллисекунд и память: **держите пул воркеров**, а не создавайте по воркеру на запрос (готовая библиотека — `piscina`).\n- Thread pool libuv общий для всех воркеров процесса.\n- Для I/O воркеры не нужны — асинхронный I/O и так не блокирует главный поток.\n\n### cluster\n\n```js\nconst cluster = require('node:cluster');\nconst os = require('node:os');\nif (cluster.isPrimary) {\n  for (let i = 0; i < os.availableParallelism(); i++) cluster.fork();\n  cluster.on('exit', () => cluster.fork()); // перезапуск упавших\n} else {\n  require('./server'); // каждый процесс слушает один и тот же порт\n}\n```\n\nУ каждого процесса свой event loop и свой thread pool (4 потока на процесс). В контейнерах (Kubernetes) часто проще запускать по одному процессу на контейнер и масштабировать репликами.\n\n### Лучшие практики\n\n1. Никаких `*Sync`-методов в коде, который обслуживает запросы (в старте приложения — можно).\n2. Большие данные — потоками (`stream.pipeline`), а не целиком в память; соблюдайте backpressure.\n3. Ограничивайте конкурентность: не запускайте 10 000 `fs`-операций или запросов одновременно (`p-limit` или пачки).\n4. Проверяйте регулярные выражения на ReDoS, ограничивайте размер входных данных (тело запроса, JSON).\n5. Мониторьте event loop delay и ELU в продакшене.\n6. Ставьте таймауты и отменяйте лишнюю работу (`AbortController`, `signal` в `fetch`, `fs`, `timers/promises`).\n7. Используйте keep-alive для исходящих HTTP, чтобы снизить нагрузку на `dns.lookup` и пул.\n8. Не используйте `nextTick` для «отдачи управления» — для этого `setImmediate`.\n\n## 10. Шпаргалка и самопроверка\n\n### Десять фактов, которые нужно помнить\n\n1. JS выполняется в одном потоке; процесс Node — многопоточный.\n2. Event loop — это libuv; V8 только выполняет JS.\n3. Фазы по кругу: timers → pending → idle/prepare → poll → check → close.\n4. После каждого колбэка: все `nextTick`, затем все Promise-микрозадачи.\n5. `setTimeout(fn, 0)` = 1 мс и «не раньше чем», а не «ровно через».\n6. Внутри I/O-колбэка `setImmediate` всегда раньше `setTimeout(…, 0)`.\n7. Сеть — через epoll/kqueue/IOCP, без пула и почти без лимита параллельности.\n8. Thread pool (4 потока, `UV_THREADPOOL_SIZE`): fs, `dns.lookup`, crypto (pbkdf2, scrypt…), zlib.\n9. Любой долгий синхронный код блокирует всё; CPU-работу — в `worker_threads`.\n10. Метрики здоровья: event loop delay и event loop utilization.\n\n### Вопросы для самопроверки\n\n1. Почему сервер на Node держит 10 000 соединений, а `fs.readFile` по 10 файлам параллельно выполняется «по 4»?\n2. В каком порядке выведутся `setTimeout 0`, `setImmediate`, `nextTick`, `Promise.then` в главном CommonJS-модуле, и какие два из них могут поменяться местами?\n3. Почему рекурсивный `process.nextTick` вешает сервер, а рекурсивный `setImmediate` — нет?\n4. Исходящие HTTP-запросы к API стали медленными под нагрузкой, CPU низкий. Какую роль может играть thread pool и что сделать?\n5. Когда увеличение `UV_THREADPOOL_SIZE` не поможет, а когда поможет?\n6. Чем `worker_threads` отличается от `cluster`, и что из них общее у потоков одного процесса?\n7. Почему для разбиения долгой работы нужен `setImmediate`, а `await Promise.resolve()` не подходит?\n8. Почему в ES-модуле Promise может выполниться раньше `nextTick`?\n\n### Официальные материалы для углубления\n\n- [The Node.js Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick) — официальное описание фаз.\n- [Don't Block the Event Loop (or the Worker Pool)](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) — руководство по блокировкам и пулу.\n- [libuv: Design overview](https://docs.libuv.org/en/v1.x/design.html) — как устроен цикл внутри.\n- [libuv: Thread pool work scheduling](https://docs.libuv.org/en/v1.x/threadpool.html) — пул и `UV_THREADPOOL_SIZE`.\n- [worker_threads](https://nodejs.org/api/worker_threads.html) и [perf_hooks](https://nodejs.org/api/perf_hooks.html) в документации Node.",Iu=`# Streams в Node.js — конспект

## 1. Что такое стрим и зачем он нужен

**Стрим (поток)** — это способ обрабатывать данные **по частям (чанкам)**, по мере их поступления, а не загружать всё целиком в память. Модуль: \`node:stream\`.

Аналогия: видео на YouTube. Ты не ждёшь, пока скачается весь фильм, — смотришь сразу, а данные подгружаются кусками.

**Проблема без стримов:**

\`\`\`js
const fs = require('fs');

// Весь файл целиком загружается в оперативную память
fs.readFile('video.mp4', (err, data) => {
  res.end(data);
});
\`\`\`

Если файл весит 2 ГБ, то 2 ГБ попадут в память. 100 пользователей одновременно — сервер упадёт. Плюс клиент ничего не получит, пока файл не прочитается полностью.

**То же самое со стримом:**

\`\`\`js
fs.createReadStream('video.mp4').pipe(res);
\`\`\`

Файл читается кусками (по умолчанию по 64 КБ), каждый кусок сразу уходит клиенту. В памяти одновременно лежит лишь небольшой буфер.

**Зачем использовать стримы:**

- **Экономия памяти** — можно обработать файл в 10 ГБ на сервере с 512 МБ RAM.
- **Скорость отклика (time to first byte)** — обработка начинается с первого чанка, не дожидаясь конца.
- **Композиция** — стримы соединяются в цепочки, как трубы: прочитать → сжать → зашифровать → записать.

Важно: стримы в Node.js — это наследники \`EventEmitter\`, то есть они общаются с тобой через события (\`data\`, \`end\`, \`error\` и т.д.).

## 2. Ключевые понятия

| Понятие | Что это |
| --- | --- |
| **Chunk (чанк)** | Один кусок данных, который проходит через стрим за раз. По умолчанию это \`Buffer\`. |
| **Buffer** | Объект Node.js для сырых байтов (бинарные данные). В консоли выглядит как \`<Buffer 48 65 6c 6c 6f>\`. Превратить в строку: \`chunk.toString()\` или указать \`encoding: 'utf8'\`. |
| **Внутренний буфер** | У каждого стрима есть «очередь», где временно лежат чанки, которые ещё не забрали (Readable) или ещё не записали (Writable). |
| **highWaterMark** | Лимит размера буфера, после которого стрим говорит «хватит, подожди». Для \`fs.createReadStream\` — 64 КБ, для обычных стримов — 16 КБ, в objectMode — 16 объектов. Это не жёсткий потолок, а порог-сигнал. |
| **Backpressure** | «Обратное давление»: механизм, который тормозит быстрый источник, если получатель не успевает. |

### Backpressure подробнее

Ситуация: читаем с быстрого SSD, а отдаём клиенту с медленным интернетом. Если никто не тормозит чтение, неотправленные данные накапливаются в памяти — и мы вернулись к исходной проблеме.

Как это решается:

1. \`writable.write(chunk)\` возвращает \`true\` / \`false\`.
2. \`false\` значит «мой буфер переполнен (достиг highWaterMark), перестань писать».
3. Источник ставится на паузу.
4. Когда буфер опустеет, Writable вызывает событие \`drain\` — можно продолжать.

\`\`\`js
readable.on('data', (chunk) => {
  const ok = writable.write(chunk);
  if (!ok) {
    readable.pause();                              // стоп, получатель не успевает
    writable.once('drain', () => readable.resume()); // освободился — продолжаем
  }
});
\`\`\`

Хорошая новость: вручную это писать почти никогда не нужно — \`pipe()\` и \`pipeline()\` делают ровно это за тебя ([раздел 5](#5-pipe-и-pipeline)). Но понимать механизм надо: это частый вопрос на собеседованиях.

## 3. Четыре вида стримов

| Вид | Что делает | Примеры из Node.js |
| --- | --- | --- |
| **Readable** | Источник: из него **читают** | \`fs.createReadStream\`, \`req\` (входящий HTTP-запрос на сервере), \`process.stdin\` |
| **Writable** | Приёмник: в него **пишут** | \`fs.createWriteStream\`, \`res\` (HTTP-ответ), \`process.stdout\` |
| **Duplex** | И читает, и пишет; две **независимые** стороны | TCP-сокет (\`net.Socket\`), WebSocket |
| **Transform** | Duplex, где выход **зависит от входа**: принимает данные, меняет, отдаёт дальше | \`zlib.createGzip()\`, \`crypto.createCipheriv()\` |

Разница Duplex и Transform: в сокете то, что ты пишешь, и то, что читаешь, — разные данные (ты отправляешь своё, собеседник своё). В Transform то, что выходит, — это переработанное то, что вошло.

### Readable — читаем файл

\`\`\`js
const fs = require('fs');

const stream = fs.createReadStream('big.txt', {
  encoding: 'utf8',        // чанки будут строками, а не Buffer
  highWaterMark: 16 * 1024 // размер чанка 16 КБ
});

stream.on('data', (chunk) => console.log('Получен чанк:', chunk.length));
stream.on('end', () => console.log('Файл прочитан'));
stream.on('error', (err) => console.error(err));
\`\`\`

### Writable — пишем в файл

\`\`\`js
const out = fs.createWriteStream('log.txt');

out.write('первая строка\\n');
out.write('вторая строка\\n');
out.end('последняя строка\\n'); // end() = «больше ничего не будет»

out.on('finish', () => console.log('Всё записано'));
\`\`\`

После \`end()\` вызывать \`write()\` нельзя — будет ошибка \`write after end\`.

### Transform — сжимаем файл

\`\`\`js
const zlib = require('zlib');

fs.createReadStream('big.txt')
  .pipe(zlib.createGzip())               // Transform: вход — текст, выход — сжатые байты
  .pipe(fs.createWriteStream('big.txt.gz'));
\`\`\`

## 4. События и режимы

### Два режима Readable

- **Paused (на паузе)** — режим по умолчанию сразу после создания. Данные лежат в буфере, пока ты сам не заберёшь их через \`stream.read()\`.
- **Flowing (текущий)** — данные сами «текут» и приходят в обработчик события \`data\`.

Переключение в flowing: подписаться на \`'data'\`, вызвать \`.resume()\` или \`.pipe()\`. Обратно в paused: \`.pause()\`.

Ловушка: если в flowing-режиме никто не слушает \`data\`, данные теряются. Поэтому не смешивай несколько способов чтения (\`data\` + \`read()\` + \`pipe\` одновременно) — выбери один.

### События Readable

| Событие | Когда срабатывает |
| --- | --- |
| \`data\` | Пришёл очередной чанк |
| \`end\` | Данные закончились, всё прочитано |
| \`readable\` | В буфере есть данные, можно вызывать \`read()\` (для paused-режима) |
| \`error\` | Произошла ошибка (например, файла нет) |
| \`close\` | Стрим и его ресурсы (файловый дескриптор) закрыты |

### События Writable

| Событие | Когда срабатывает |
| --- | --- |
| \`drain\` | Буфер опустел после \`write() === false\`, можно писать дальше |
| \`finish\` | Вызван \`end()\` и все данные записаны |
| \`error\` | Ошибка записи |
| \`close\` | Ресурсы закрыты |
| \`pipe\` / \`unpipe\` | К стриму подключили / отключили Readable |

Запомнить: у Readable конец — это \`end\`, у Writable — \`finish\`. И **всегда вешай обработчик \`error\`**: необработанная ошибка в стриме роняет весь процесс Node.js.

## 5. pipe() и pipeline()

### pipe()

\`readable.pipe(writable)\` — соединяет источник с приёмником «трубой». За тебя он:

- слушает \`data\` и вызывает \`write()\`;
- сам управляет backpressure (\`pause\` / \`drain\` / \`resume\`);
- по окончании вызывает \`writable.end()\`.

\`pipe()\` возвращает **тот стрим, который ему передали**, поэтому вызовы можно строить цепочкой (середина цепочки — Transform или Duplex):

\`\`\`js
fs.createReadStream('input.txt')
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream('input.txt.gz'));
\`\`\`

**Главная проблема pipe — ошибки.** Ошибки НЕ передаются по цепочке. Если упадёт средний стрим, остальные не закроются — утечка памяти и файловых дескрипторов. Придётся вешать \`.on('error')\` на **каждый** стрим вручную.

### pipeline() — современный и рекомендуемый способ

\`pipeline()\` делает то же, что цепочка \`pipe\`, но:

- ловит ошибку в **любом** звене в одном месте;
- при ошибке корректно закрывает (destroy) **все** стримы цепочки;
- есть версия на промисах — удобно с \`async/await\`.

\`\`\`js
const { pipeline } = require('stream/promises');
const fs = require('fs');
const zlib = require('zlib');

async function compress() {
  try {
    await pipeline(
      fs.createReadStream('input.txt'),
      zlib.createGzip(),
      fs.createWriteStream('input.txt.gz')
    );
    console.log('Готово');
  } catch (err) {
    console.error('Ошибка в цепочке:', err);
  }
}
\`\`\`

Вариант с коллбеком: \`const { pipeline } = require('stream')\` и последним аргументом \`(err) => { ... }\`.

**Правило:** \`pipe()\` — для быстрых экспериментов и простого \`stream.pipe(res)\`; в реальном коде с несколькими звеньями — \`pipeline()\`.

### finished()

Если нужно просто узнать, что стрим завершился (успешно или с ошибкой): \`await finished(stream)\` из \`stream/promises\`.

## 6. Свои стримы, for await и objectMode

Свой стрим создаётся через классы \`Readable\`, \`Writable\`, \`Transform\` из \`node:stream\`. Нужно реализовать один метод с подчёркиванием (или передать его в опциях без \`_\`):

| Класс | Метод | Что в нём делать |
| --- | --- | --- |
| Readable | \`_read()\` | Отдать данные через \`this.push(chunk)\`; \`this.push(null)\` = конец |
| Writable | \`_write(chunk, encoding, callback)\` | Обработать чанк и вызвать \`callback()\` (или \`callback(err)\`) |
| Transform | \`_transform(chunk, encoding, callback)\` | Преобразовать и вызвать \`callback(null, result)\` или \`this.push(result)\` |

### Readable из массива

\`\`\`js
const { Readable } = require('stream');

// Самый простой способ — из любого итерируемого
const stream = Readable.from(['a', 'b', 'c']);

// Или вручную
let i = 0;
const counter = new Readable({
  read() {
    i++;
    if (i > 5) this.push(null);   // данных больше нет
    else this.push(String(i));
  }
});
\`\`\`

### Transform: всё в верхний регистр

\`\`\`js
const { Transform, pipeline } = require('stream');

const upper = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  }
});

pipeline(process.stdin, upper, process.stdout, (err) => {
  if (err) console.error(err);
});
\`\`\`

### Writable: счётчик байтов

\`\`\`js
const { Writable } = require('stream');

let total = 0;
const counter = new Writable({
  write(chunk, encoding, callback) {
    total += chunk.length;
    callback(); // обязательно! иначе следующий чанк не придёт
  }
});
\`\`\`

### for await — читать стрим без событий

Readable — это асинхронный итератор, поэтому его можно перебирать циклом. Backpressure соблюдается автоматически: следующий чанк не придёт, пока тело цикла не закончится.

\`\`\`js
async function readFile() {
  const stream = fs.createReadStream('big.txt', { encoding: 'utf8' });
  for await (const chunk of stream) {
    console.log(chunk.length);
  }
  console.log('Готово');
}
\`\`\`

Ошибки ловятся обычным \`try/catch\`.

### objectMode

По умолчанию стрим принимает только \`Buffer\` или строки. С \`objectMode: true\` чанком может быть **любой JS-объект** (кроме \`null\`). Полезно, когда обрабатываешь записи из БД или строки CSV как объекты. \`Readable.from()\` включает objectMode сам.

\`\`\`js
const toJSON = new Transform({
  objectMode: true,
  transform(user, enc, cb) {
    cb(null, JSON.stringify(user) + '\\n');
  }
});
\`\`\`

## 7. На практике + шпаргалка

### Где стримы встречаются в фулстеке

- **HTTP-сервер**: \`req\` — Readable (тело запроса приходит чанками), \`res\` — Writable. Когда ты пишешь \`res.write()\` / \`res.end()\`, ты уже работаешь со стримом.
- **Отдача файлов и видео**: \`fs.createReadStream(path).pipe(res)\` вместо \`readFile\`.
- **Загрузка файлов** на сервер (multer, busboy внутри работают на стримах) и в S3.
- **Обработка больших CSV / логов** построчно (модуль \`readline\` поверх Readable).
- **Сжатие ответов** (\`zlib\`) и шифрование (\`crypto\`).
- **Экспорт из БД**: курсор MongoDB / PostgreSQL отдаёт записи стримом → Transform в CSV → ответ клиенту.
- **Стриминг ответа AI/LLM** и SSR в React (\`renderToPipeableStream\`).

### Пример: раздача файла сервером

\`\`\`js
const http = require('http');
const fs = require('fs');
const { pipeline } = require('stream');

http.createServer((req, res) => {
  res.setHeader('Content-Type', 'video/mp4');
  pipeline(fs.createReadStream('video.mp4'), res, (err) => {
    if (err) console.error('Ошибка отдачи:', err.message);
  });
}).listen(3000);
\`\`\`

### Когда стримы НЕ нужны

Маленький конфиг или JSON на пару КБ — проще \`fs.readFile\`. Стримы оправданы, когда данных много, они приходят постепенно или их размер заранее неизвестен.

### Шпаргалка

| Хочу | Использую |
| --- | --- |
| Прочитать большой файл | \`fs.createReadStream(path)\` |
| Записать файл по частям | \`fs.createWriteStream(path)\` + \`write()\` / \`end()\` |
| Соединить стримы с обработкой ошибок | \`pipeline()\` из \`stream/promises\` |
| Изменить данные на лету | \`new Transform({ transform() {...} })\` |
| Перебрать чанки в async-коде | \`for await (const chunk of stream)\` |
| Сделать стрим из массива / генератора | \`Readable.from(iterable)\` |
| Передавать объекты, а не байты | \`objectMode: true\` |
| Понять, что писать больше нельзя | \`write()\` вернул \`false\` → ждать \`drain\` |

### Вопросы для самопроверки

- [ ] Чем стрим лучше \`readFile\` для файла в 2 ГБ?
- [ ] Чем Duplex отличается от Transform?
- [ ] Что такое backpressure и какие методы/события в нём участвуют?
- [ ] Почему \`pipeline()\` надёжнее, чем цепочка \`.pipe()\`?
- [ ] В чём разница между событиями \`end\` и \`finish\`?`,Gu="# CPU-bound операции в Node.js: Worker Threads, Child Process, процесс vs поток\n\n> Конспект для изучающего бэкенд на Node.js / NestJS, без воды — только то, что нужно для работы и собеседований: [процесс vs поток](#1-процесс-vs-поток-база), [I/O-bound vs CPU-bound](#2-io-bound-vs-cpu-bound-и-почему-в-nodejs-это-боль), [инструменты решения](#3-инструменты-для-решения-cpu-bound-в-nodejs), [сравнение Worker Threads и Child Process](#4-сравнение-worker-threads-vs-child-process), [продакшн-подход в NestJS](#5-как-это-реально-решают-в-nestjs-продакшн-подход) и [частые ловушки](#6-частые-ловушки-на-чём-обычно-обжигаются).\n\n---\n\n## 1. Процесс vs Поток (база)\n\nПрежде чем говорить про Node.js, нужно развести два понятия из операционной системы.\n\n- **Процесс (Process)** — запущенная программа в изоляции. ОС выделяет ей **свою отдельную память** (RAM), свои переменные окружения и ресурсы.\n- **Поток (Thread)** — единица выполнения **внутри процесса**. В одном процессе может быть много потоков, и они **делят общую память** этого процесса.\n\n> **Аналогия:** Процесс — это отдельная квартира со своей кухней и холодильником. Потоки — это люди, живущие в одной квартире: они делят общий холодильник, им легко обмениваться вещами, но если кто-то случайно устроит пожар (критическая ошибка памяти), пострадает вся квартира.\n\n| Критерий | Процесс (Process) | Поток (Thread) |\n| :--- | :--- | :--- |\n| **Память** | Своя изолированная | Общая в рамках процесса |\n| **Запуск и «вес»** | Тяжёлый (много RAM, дольше стартует) | Лёгкий (мало RAM, быстро стартует) |\n| **Обмен данными** | Медленнее (через IPC — копирование/сериализация) | Быстрее (общая память, `SharedArrayBuffer`) |\n| **Если упал** | Другие процессы продолжают жить | Может уронить весь процесс (в Node.js воркер обычно ловится, но риск выше) |\n\n**Параллелизм:** Если у сервера 8 ядер CPU, то по-настоящему *одновременно* (параллельно) могут выполняться 8 потоков или процессов — по одному на ядро.\n\n---\n\n## 2. I/O-bound vs CPU-bound и почему в Node.js это боль\n\n### Два типа операций\n\n1. **I/O-bound (ввод-вывод)** — программа в основном **ждёт** ответа извне: запрос в БД, HTTP-запрос к другому сервису, чтение файла с диска, работа с Redis. Процессор в это время почти не нагружен.\n2. **CPU-bound (вычислительные)** — программа активно **грузит процессор**: шифрование/хеширование паролей (`bcrypt`, `argon2`), обработка картинок/видео, генерация больших PDF/Excel, сжатие архивов, парсинг огромного JSON, сложные вычисления или кривые регулярки (ReDoS).\n\n### В чём проблема Node.js?\n\nВесь твой JavaScript-код в Node.js выполняется в **одном главном потоке (Main Thread)**, которым крутит **Event Loop**.\n\n- **С I/O-bound всё отлично:** ты отправил запрос в БД → Event Loop не ждёт, а пошёл обслуживать следующего пользователя → пришёл ответ из БД → Event Loop обработал колбэк. Тысячи пользователей обслуживаются одновременно одним потоком.\n- **С CPU-bound всё плохо:** пока в главном потоке крутится тяжёлый цикл на 3 секунды, **Event Loop полностью заморожен**. Сервер не отвечает никому: ни новым HTTP-запросам, ни healthcheck'ам, ни таймерам. Все клиенты «висят».\n\n> **Важный миф:** `async / await` и `Promise` **НЕ делают** CPU-bound задачу неблокирующей! Если внутри `async`-функции крутится цикл на миллион итераций, он всё равно заблокирует главный поток.\n\n> **Мини-заметка про libuv:** Внутри Node.js уже есть скрытый пул из 4 фоновых потоков (в библиотеке `libuv`). Node.js сам использует его для части встроенных операций (`fs`, `dns`, `zlib`, `crypto`). Но **твой собственный JS-код** туда не попадает — для него нужны инструменты ниже.\n\n---\n\n## 3. Инструменты для решения CPU-bound в Node.js\n\n### А. Worker Threads (`node:worker_threads`)\n\nПозволяют запустить **дополнительный поток** с JS-кодом внутри **того же** процесса Node.js.\n\n- **Как устроен:** у каждого воркера свой движок V8 и свой Event Loop, но они живут в одном процессе.\n- **Как общаются:** через сообщения (`postMessage` / `on('message')`) — данные при этом копируются. Для больших бинарных данных можно передавать память без копирования (`Transferable` или `SharedArrayBuffer`).\n- **Зачем нужен:** вынести тяжёлые **JS/WASM-вычисления** из главного потока (парсинг, генерация отчётов, криптография, работа с картинками через JS-библиотеки), чтобы главный Event Loop спокойно продолжал принимать HTTP-запросы.\n- **Важное правило:** не создавай `new Worker()` на каждый HTTP-запрос — это дорого. На практике используют **пул воркеров** (Worker Pool), например библиотеку **`piscina`**: создаётся фиксированное число потоков (обычно по числу ядер CPU), и задачи раздаются им по очереди.\n\n### Б. Child Process (`node:child_process`) — то, что часто называют «Shell process»\n\nВ Node.js это называется **дочерний процесс**. Модуль `child_process` позволяет запустить **отдельный процесс ОС** — как другой Node.js-скрипт, так и вообще любую программу или shell-команду (Python-скрипт, `ffmpeg`, `git`, `imagemagick` и т.д.).\n\nУ него 4 основных метода (разница в том, запускается ли системная оболочка `shell` и как возвращается результат):\n\n1. **`spawn`** — запускает команду **без shell** (по умолчанию), отдаёт результат потоком (**stream**). Лучший выбор для долгих задач и больших объёмов вывода (например, конвертация видео через `ffmpeg`).\n2. **`exec`** — запускает команду **внутри shell** (`/bin/sh`), копит весь вывод в буфер памяти и отдаёт целиком в конце. Удобно для коротких shell-команд с пайпами (`ls -la | grep ...`), но опасно для больших выводов (переполнит буфер) и требует аккуратности с пользовательским вводом (риск Command Injection).\n3. **`execFile`** — как `exec` (результат в буфере), но **без shell** (быстрее и безопаснее).\n4. **`fork`** — специальный вариант `spawn` для запуска **другого Node.js-файла** с готовым каналом связи (IPC) для обмена JS-объектами.\n\n**Зачем нужен:**\n\n1. Когда нужно вызвать **не-JS инструмент** (CLI-утилиту, Python/ML-скрипт, бинарник на C++/Go/Rust).\n2. Когда нужна **жёсткая изоляция** (если дочерний процесс упадёт или утечёт по памяти — основной сервер не пострадает, и процесс можно просто прибить).\n\n### В. Два слова про Cluster (чтобы не путать)\n\nМодуль **`node:cluster`** (или утилита **PM2** в кластер-режиме) под капотом использует `child_process.fork`, чтобы запустить **несколько копий твоего HTTP-сервера** на одном порту (по копии на каждое ядро CPU).\n\n- **Cluster ≠ решение одной тяжёлой CPU-задачи.** Он нужен, чтобы утилизировать все ядра под **большой поток обычных запросов**. Если на 4-ядерном сервере прилетит 4 тяжёлых запроса — они всё равно повесят все 4 процесса кластера.\n\n---\n\n## 4. Сравнение: Worker Threads vs Child Process\n\n| Характеристика | Worker Threads | Child Process |\n| :--- | :--- | :--- |\n| **Что создаётся** | Поток внутри процесса Node.js | Отдельный процесс ОС |\n| **Потребление RAM** | Меньше (~несколько МБ на тред) | Больше (от ~30 МБ на новый Node-процесс) |\n| **Скорость старта** | Быстрее | Медленнее |\n| **Что можно запускать** | Только JS / WebAssembly | Что угодно (JS, Python, Go, `ffmpeg`, bash) |\n| **Изоляция** | Частичная (один процесс) | Полная (разные процессы ОС) |\n| **Общая память** | Да (`SharedArrayBuffer`) | Нет (только копирование через IPC / stdout) |\n| **Идеальный кейс** | Тяжёлые вычисления на JS | Внешние утилиты / CLI / полная изоляция |\n\n**Простое правило выбора:**\n\n- Нужно быстро перемолоть данные **на JavaScript** → **Worker Threads** (через пул, например `piscina`).\n- Нужно дёрнуть **внешнюю программу / shell-команду** или нужна полная изоляция → **Child Process** (`spawn` / `execFile`).\n\n---\n\n## 5. Как это реально решают в NestJS (продакшн-подход)\n\nВ реальном бэкенде на NestJS есть 4 уровня решения CPU-bound задач — от простого к взрослому:\n\n1. **Проверить, нет ли асинхронной / нативной версии.**\n   Например, вместо синхронного `crypto.pbkdf2Sync` использовать `crypto.pbkdf2` (он сам уйдёт в пул потоков `libuv`). Вместо JS-библиотеки для картинок — `sharp` (внутри C++ и свой пул потоков).\n\n2. **Нужен ответ прямо в этом HTTP-запросе (задача на 50–500 мс)** → **Worker Threads + пул (`piscina`)**.\n   Вызываешь воркер из NestJS-сервиса через `await piscina.run(data)`. Event Loop не блокируется, клиент получает ответ в том же запросе.\n\n3. **Задача долгая (секунды/минуты: генерация отчёта, рендер видео, импорт 100к строк)** → **Очередь задач (`@nestjs/bullmq` + Redis)**.\n   *Это самый частый и правильный паттерн в NestJS.*\n   HTTP-контроллер просто кладёт задачу в очередь и сразу отвечает клиенту `202 Accepted` («принято в работу»). Отдельный воркер-процесс (или отдельный контейнер) спокойно забирает задачу из Redis и считает её, вообще не мешая API.\n\n4. **Очень тяжёлая и регулярная нагрузка (ML, видео, сложная математика)** → **отдельный микросервис** на более подходящем языке (Go, Rust, Python/C++), с которым NestJS общается по HTTP / gRPC / очереди.\n\n---\n\n## 6. Частые ловушки (на чём обычно обжигаются)\n\n- **Неочевидный CPU-bound:** `JSON.parse()` / `JSON.stringify()` объекта на 50 МБ, сортировка огромного массива, кривое регулярное выражение — всё это синхронно вешает весь сервер.\n- **Передача огромных данных в воркер:** отправка гигантского JS-объекта через `postMessage` сама по себе грузит CPU на сериализацию (structured clone). Для больших буферов используй `Transferable` (`ArrayBuffer`).\n- **Больше потоков ≠ быстрее:** если у сервера 4 ядра, запуск 50 воркеров сделает только **хуже** — ОС потратит кучу времени на переключение между потоками (context switching). Оптимум для CPU-задач ≈ количество ядер CPU (`os.availableParallelism()`).\n- **`exec` + ввод пользователя = дыра в безопасности:** никогда не подставляй данные из запроса в строку для ``exec(`convert ${userInput}`)`` — туда легко допишут `; rm -rf /`. Используй `spawn` / `execFile` с массивом аргументов: `spawn('convert', [userInput])`.",qu=`# V8: JIT-компиляция, hidden classes, деоптимизация

> Конспект для Node.js-разработчика, без воды — только то, что нужно, чтобы писать предсказуемо быстрый код и не бояться слов «деопт» и «мономорфизм»: [зачем это существует](#1-контекст-почему-это-вообще-существует), [конвейер V8: Ignition → TurboFan](#2-конвейер-исполнения-от-байткода-до-turbofan), [JIT и спекулятивные оптимизации](#3-jit-спекулятивная-оптимизация), [inline caches](#4-inline-caches-ic-мост-между-jit-и-hidden-classes), [hidden classes](#5-hidden-classes-внутри-v8-map-ещё-называют-shapes), [element kinds массивов](#6-массивы-element-kinds), [деоптимизация](#7-deoptimization-деопт), [чек-лист](#8-чек-лист-для-повседневного-кода), [инструменты](#9-инструменты) и [FAQ уровня собеседования](#10-мини-faq-уровень-собеседования).

---

## 1. Контекст: почему это вообще существует

- **V8** — движок JavaScript от Google. Исполняет код в Node.js, Chrome, Edge, Electron.
- JS — динамический язык: у переменных нет статических типов, объекты можно менять на лету, прототипы переопределять.
- Поэтому V8 не может заранее скомпилировать быстрый машинный код (как C/Rust) — на момент компиляции неизвестно, **какие типы придут**.
- Решение V8: **JIT (Just-In-Time)** — компиляция *во время выполнения*, на основе фактов о том, как код реально работает.

> **Ментальная модель всего конспекта:** один и тот же код V8 исполняет по-разному. Холодный — медленно и универсально. Горячий — быстро, но «заточен» под конкретные формы данных, со страховкой (деоптом) на случай, если данные изменятся.

---

## 2. Конвейер исполнения: от байткода до TurboFan

V8 — многоуровневый (tiered). Код «поднимается» по уровням по мере разогрева:

\`\`\`
исходник → парсер → байткод
                        │
                        ▼
              Ignition (интерпретатор)──── собирает статистику (feedback)
                        │  стало горячо
                        ▼
              Sparkplug (baseline, 1:1)
                        │  ещё горячее
                        ▼
              Maglev (средний тир)
                        │  совсем горячо
                        ▼
              TurboFan (топ-оптимизатор)
                        │
             нарушение допущения
                        ▼
              DEOPT → обратно в Ignition (исполнение продолжается)
\`\`\`

| Тир | Что делает | Скорость кода | Стоимость компиляции |
|---|---|---|---|
| **Ignition** | интерпретирует байткод | медленно | мгновенная |
| **Sparkplug** | байткод → машинный код 1:1, без оптимизаций (Node 16+) | быстрее | очень дёшево |
| **Maglev** | быстрый оптимизирующий тир, умеренные оптимизации (Node 22+, в зависимости от версии включён по умолчанию, флаг \`--maglev\`) | быстро | дёшево |
| **TurboFan** | тяжёлая спекулятивная оптимизация | максимально | дорого |

Примечания:

- **Feedback vector** — у каждой функции; на каждую «интересную» операцию (чтение свойства, вызов, \`+\`, сравнение) — слот со статистикой: *какие формы/типы здесь встречались*. Этой статистикой пользуются все верхние тиры.
- **Когда подниматься по тирам:** счётчик «горячести» (interrupt budget) уменьшается с каждым исполненным байткодом / итерацией цикла. Кончился → тир-ап. Точные пороги меняются от версии к версии; порядок — сотни/тысячи вызовов.
- **OSR (On-Stack Replacement)**: если горячим стал *цикл внутри функции*, V8 подменяет кадр стека на оптимизированную версию прямо посреди выполнения цикла, не дожидаясь следующего вызова функции. Поэтому «прогрев» внутри одного вызова тоже работает.
- В свежих версиях V8 топовый тир эволюционирует (TurboFan постепенно сменяется системой Turbolev — фронтенд Maglev + Turboshaft), но концептуально ничего не меняется: tiers + спекуляции + деопт.

---

## 3. JIT: спекулятивная оптимизация

Ключевое слово — **спекулятивная**. V8 не знает типов заранее, поэтому *предполагает* их на основе feedback и страхуется проверками.

\`\`\`js
function add(a, b) { return a + b; }

add(1, 2);    // 1 млн раз → feedback: «всегда маленькие целые (Smi)»
              // → TurboFan: машинное целочисленное сложение + guard «аргументы — Smi»

add('a', 'b'); // нарушает допущение → деопт (см. раздел 6)
\`\`\`

- Оптимизированный код = **быстрый путь для замеченного сценария + встроенные проверки (guards)** для всех остальных.
- **Инлайнинг** — важнейшая оптимизация: маленькие горячие функции встраиваются прямо в тело вызывающей (убираются накладные расходы вызова, открываются дальнейшие оптимизации). Лучше всего работает, когда вызов **мономорфен** — точно известно, какая функция вызывается.
- Следствие: производительность JS **прогревается**. Первый запуск — всегда интерпретация. Мерить без прогрева — бессмысленно.
- Для Node: долгоживущий сервер обычно успевает прогреться; у коротких CLI/скриптов верхние тиры могут не успеть включиться (потому и появился Maglev — он дешевле TurboFan).

---

## 4. Inline Caches (IC) — мост между JIT и hidden classes

На каждое место в коде, где читается свойство (\`obj.x\`), V8 заводит кэш:

> «в прошлый раз у объекта была форма M — тогда \`x\` лежит по смещению N. Проверяю map: совпала — беру по смещению».

| Состояние IC | Сколько форм видели | Что происходит |
|---|---|---|
| uninitialized | 0 | generic lookup (первый вызов) |
| **monomorphic** | 1 | одна проверка + смещение — **идеал** |
| polymorphic | 2–4 | перебор форм по цепочке |
| megamorphic | 5+ | generic stub cache (хеш-поиск) — почти как без IC |

Важно:

- «Полиморфизм» здесь — про **формы объектов**, а не про ООП.
- Megamorphic-сайт на горячем пути = «сюда прилетают объекты всевозможных форм» — сайт не спасти, нужно выносить из горячего кода или унифицировать формы.

---

## 5. Hidden Classes (внутри V8 — Map; ещё называют shapes)

### Проблема
Наивный объект JS — словарь «имя → значение». Каждый \`obj.x\` — хеш-поиск. Медленно.

### Решение
- V8 описывает **форму** объекта: какие свойства, в каком порядке добавлены, по каким смещениям лежат. Это и есть **hidden class** (внутреннее имя — Map, не путать с JS \`Map\`).
- Объект хранит указатель на свою map + значения полей. Доступ: сверить map → взять поле по смещению (как структура в C).
- **Transition chain**: добавление свойства порождает переход на новую map. Объекты с одинаковой «историей создания» **делят одни и те же map**.

\`\`\`js
// порядок добавления свойств = путь по дереву переходов
const a = {}; a.x = 1; a.y = 2;  // {} → {x} → {x,y}
const b = {}; b.x = 3; b.y = 4;  // идёт по ТЕМ ЖЕ переходам → та же map
const c = {}; c.y = 5; c.x = 6;  // другой порядок → ДРУГИЕ map

// a и b — одна форма (IC на .x мономорфный)
// c — уже другая форма (IC станет полиморфным)
\`\`\`

- Hidden class описывает не только набор имён: у каждого поля есть **представление** (Smi / Double / Tagged). Если в поле, где всегда было целое, однажды появится double или строка — это тоже смена формы (map «обобщается»).

### Фабрика стабильных форм: конструктор/класс

\`\`\`js
class User {
  constructor(name, age) {
    this.name = name;   // поле 0
    this.age = age;     // поле 1
    this.meta = null;   // «будущее» поле объявляем сразу, а не когда понадобится
  }
}
// все экземпляры — одна форма; IC на таких объектах мономорфные
\`\`\`

### Что ломает формы (анти-паттерны)

1. **Свойства добавляются «по мере надобности» в разном порядке** — зоопарк форм.
2. **\`delete obj.x\`** — форма меняется; объект часто переводится в **dictionary mode** («slow properties»: доступ через хеш-таблицу).
3. **Смена типа значения поля** (целое → double → строка) — обобщение карты.
4. **Изменение прототипа** (\`Object.setPrototypeOf\`, \`obj.__proto__ = ...\`) — инвалидация всех IC по цепочке.
5. **Слишком много динамически добавленных свойств** — V8 уходит в dictionary mode.

---

## 6. Массивы: element kinds

У массивов своя «форма» — вид элементов (element kind). Переходы **односторонние**: от специализированного к общему, назад не возвращаются.

\`\`\`
PACKED_SMI → PACKED_DOUBLE → PACKED → HOLEY_* → DICTIONARY
\`\`\`

| Kind | Пример | Комментарий |
|---|---|---|
| PACKED_SMI | \`[1, 2, 3]\` | целые без дырок — самый быстрый |
| PACKED_DOUBLE | \`[1.5, 2.5]\` | все элементы — double |
| PACKED | \`[1, 'a', {}]\` | общий tagged-вид |
| HOLEY_* | \`[1, , 3]\` | есть «дырки» — доступ требует проверки на hole |
| DICTIONARY | \`a[100000] = 1\` | хеш-таблица вместо плотного массива |

\`\`\`js
const a = [1, 2, 3];   // PACKED_SMI
a.push(1.5);           // → PACKED_DOUBLE (весь массив переезжает в double!)
a.push('x');           // → PACKED (tagged)
a[10] = 1;             // → HOLEY (появились дырки)
delete a[0];           // тоже HOLEY
// назад — никак: только пересоздать массив
\`\`\`

Практика: в горячих массивах не смешивать типы, не делать «дырок», не использовать гигантские разрежённые индексы.

---

## 7. Deoptimization (деопт)

**Деопт** — штатный откат оптимизированной функции обратно в Ignition. V8 построила код под допущение → допущение нарушено → безопасно продолжаем в байткоде (состояние восстанавливается, данные не теряются, ошибки нет).

### Виды

- **eager** — мгновенно в точке нарушения проверки (самый частый);
- **lazy** — код помечен невалидным, деопт при возврате/следующем вызове (типичный пример: изменение прототипа);
- **soft** — «мягкий» откат, функция позже оптимизируется заново.

### Типичные причины (по частоте в реальной жизни)

1. **wrong map** — «у объекта не та форма» (самая частая);
2. смена представления (Smi → double, число → строка);
3. изменение прототипа;
4. \`Insufficient type feedback\` — оптимизация случилась раньше, чем накопилась статистика (например, редкий тип пришёл в непрогретый код);
5. массив с дыркой/словарём на горячем пути;
6. экзотика: \`with\`, \`debugger\` и т.п.

### Bailout ≠ deopt

- **Bailout** — компилятор ещё *на этапе компиляции* отказался (например, слишком полиморфный callsite) → функция просто не оптимизируется.
- **Deopt** — откат уже оптимизированного кода во время выполнения.

### Цена и deopt loop

- Цена деопта: сам откат + повторная компиляция + работа в медленном коде до переоптимизации. На горячем пути = **латентные спайки**.
- **Deopt loop**: оптимизация → деопт → снова оптимизация → ... После серии повторных деоптов V8 может вообще перестать пытаться оптимизировать функцию. Это худший сценарий.

### Как наблюдать

\`\`\`bash
node --trace-opt --trace-deopt server.js
# искать строки вида:
# [marking ... for optimization to TURBOFAN ...]  — начали оптимизировать
# [bailout (kind: eager, reason: WrongMap) ...]   — деопт и причина
\`\`\`

---

## 8. Чек-лист для повседневного кода

**Объекты**
1. Все свойства объявлять в конструкторе, всегда в одном порядке. «Будущие» поля — сразу со значением \`null\`/\`undefined\`.
2. Не использовать \`delete\` на горячих объектах → \`obj.field = null\` или пересоздание объекта.
3. Не вешать «временные» поля на чужие объекты (строки из БД/ORM, объекты из библиотек, DOM) — это ломает их форму.
4. Не менять прототипы в рантайме.

**Функции**
5. Горячие функции — мономорфные: аргументы одной формы и стабильных типов.
6. Не подсовывать на горячий callsite другие типы «иногда» (число → вдруг строка).
7. \`with\` — никогда. Прямой \`eval\` — по возможности нет (отравляет scope: все переменные уходят в context slots).

**Массивы**
8. Без «дырок» (\`a[i] = x\` за пределами length, \`delete a[i]\`, \`new Array(n)\` без заполнения).
9. Без смешения типов и гигантских разрежённых индексов на горячем пути.

**Измерения**
10. Бенчмарки — с прогревом + смотреть \`--trace-deopt\`.
11. Профилирование: \`node --cpu-prof app.js\` (\`.cpuprofile\` открыть в Chrome DevTools), \`node --inspect\` + вкладка Performance.

---

## 9. Инструменты

| Задача | Инструмент |
|---|---|
| увидеть оптимизации/деопты | \`node --trace-opt --trace-deopt app.js\` |
| карта объекта (hidden class) | \`node --allow-natives-syntax\` + \`%DebugPrint(obj)\` |
| объект быстрый или dictionary-mode | \`%HasFastProperties(obj)\` |
| принудительная оптимизация в эксперименте | \`%OptimizeFunctionOnNextCall(fn)\` |
| статус оптимизации функции | \`%GetOptimizationStatus(fn)\` |
| профиль CPU | \`node --cpu-prof app.js\` |
| глубокая отладка форм | \`node --trace-maps\` (шумно) |

⚠️ Синтаксис \`%...\` (\`--allow-natives-syntax\`) — только для отладочных экспериментов, не для продакшена.

---

## 10. Мини-FAQ (уровень собеседования)

**Q: Почему V8 не компилирует всё сразу в быстрый машинный код?**
Типы неизвестны до выполнения. Код «на все случаи» получается огромным и в итоге медленнее узкоспециализированного. JIT специализирует под реальные случаи, а от незнакомых — страховка деоптом.

**Q: Что происходит при первом вызове функции?**
Парсинг → байткод → исполнение в Ignition с параллельным сбором feedback.

**Q: Почему \`{a:1, b:2}\` и \`{b:2, a:1}\` для V8 — разные объекты?**
Разный порядок свойств = разные пути по дереву переходов = разные hidden classes → полиморфные IC там, где эти объекты пересекаются.

**Q: Функцию миллион раз звали с числами, потом один раз со строкой — что будет?**
Eager-деопт: состояние восстановится, выполнение продолжится в Ignition. Позже функция, возможно, переоптимизируется под более общий случай. Если «один раз» случается регулярно — deopt loop.

**Q: Чем плох \`delete obj.x\`?**
Меняет форму объекта и часто переводит его в dictionary mode (доступ через хеш-таблицу). Замена: присвоить \`null\` или создать новый объект без поля.

**Q: Деопт — это ошибка?**
Нет, штатный механизм корректности. Проблема — только когда деопты повторяются в горячем коде.

**Q: Что совсем мешает оптимизации?**
\`with\`, мегаморфные горячие сайты, недостаток feedback. \`try/catch\` и \`for...in\`, мешавшие исторически, в современных V8 оптимизируются нормально.

**Q: Почему первый прогон бенчмарка всегда медленный?**
Код ещё в Ignition/Sparkplug; оптимизация включается только после накопления «горячести» (плюс OSR для циклов).

---

## 11. Ментальная модель — итог в 5 пунктах

1. Код исполняется по-разному в зависимости от «горячести» — от интерпретации до глубоко оптимизированного машинного кода.
2. Оптимизации — **спекулятивные**: строятся на статистике (feedback) и на формах объектов.
3. Форма объекта (**hidden class**) — ключ ко всему: IC, доступ к полям по смещению, инлайнинг.
4. Смена формы или типа на горячем пути → **деопт** → просадка; повторяющиеся деопты → функция может остаться неоптимизированной.
5. Задача разработчика: **держать формы стабильными, а горячий код — мономорфным**. Тогда V8 работает на полную.

---

## 12. Куда копать глубже

- [v8.dev/blog](https://v8.dev/blog) — посты *Fast properties in V8*, *Elements kinds in V8*, *Maglev*, *Turbolev* (официально и подробно)
- [mrale.ph](https://mrale.ph) — классические разборы IC и hidden classes (Vyacheslav Egorov)
- [Node.js 22 announcement](https://nodejs.org/en/blog/announcements/v22-release-announce) — про включение Maglev в Node (нюанс: в 22.9 его отключали по умолчанию из-за бага, [issue](https://github.com/nodejs/node/issues/50690))
- [v8.dev/blog/maglev](https://v8.dev/blog/maglev) — как устроен средний тир
- Доклады Franziska Hinkelmann «V8 internals for JavaScript developers» (JSConf) — лучшее вводное видео по теме
`,Vu=`# Сборщик мусора в Node.js и утечки памяти — учебный конспект

> **Как читать.** Части 0–2 — как устроена память и сам GC (фундамент: без него всё остальное — магия). Части 3–5 — где живут паузы и как устроены утечки. Части 6–7 — источники утечек и слабые ссылки. Часть 8 — те же кейсы на примерах из реальных NestJS-проектов. Дальше — цена, грабли, практикум на 20 минут и план заучивания. Проходи по порядку; на блоках «Проверь себя» останавливайся и отвечай вслух, прежде чем открывать ответ. Листинги с цифрами — **реальные**, сняты на Node v22.17.0 (macOS), файлы для запуска лежат в папке [practicum/](practicum/); фрагменты кода в частях 6 и 8 — иллюстративные упрощения, узнаваемые из ревью.

---

## Часть 0. Фундамент: кто и кем управляет

### Стек и куча: две зоны памяти

Память любого Node-процесса делится на зоны, и для нашей темы важны две:

- **Стек (stack)** — быстрая маленькая зона для «текущей работы». Каждый вызов функции кладёт туда *кадр*: аргументы, локальные переменные, адрес возврата. Ты вернулся из функции — кадр снялся автоматически. Порядок строгий: кто положил последним, тот снимается первым (LIFO). Числа, \`true/false\`, короткие-lived ссылки на объекты — здесь.
- **Куча (heap)** — большая зона для «всего остального»: объекты, массивы, замыкания, всё, что живёт дольше одного вызова функции. **Никто не убирает кучу автоматически по правилам** — этим и занимается сборщик мусора.

Аналогия — мастерская:

\`\`\`
СТЕК = рабочий стол                КУЧА = склад с коробками
─────────────────────              ──────────────────────
то, что в руках прямо сейчас       всё, что переживает текущую задачу
убрал со стола → порядок           коробка живёт, пока числится в журнале
восстановился сам                  (журнал = ссылки, о нём ниже)
\`\`\`

Весь этот конспект — про склад и про то, кто его убирает.

### Что такое сборщик мусора

**Сборщик мусора (garbage collector, GC)** — механизм среды исполнения, который автоматически находит объекты, до которых **невозможно дотянуться по ссылкам** от известных «отправных точек», и возвращает занимаемую ими память.

«Отправные точки» называются **корнями (root set)**: глобальный объект, локальные переменные всех активных функций (то, что сейчас на стеке), встроенные структуры V8. Объект **достижим**, если от корней до него можно дойти по цепочке ссылок: \`глобальная карта → request → user → orders[] → order\`. Недостижимое — мусор. Всегда.

### Что из определения следует (и что из-за этого ломается в головах)

1. **GC судит по достижимости, а не по полезности.** Он не умеет читать мысли и не знает, что ты «уже закончил» с объектом. Пока есть ссылка — объект жив. Это главное правило всей темы.
2. **Проверить достижимость = обойти весь граф ссылок.** Это дорого: миллионы объектов, запутанные связи. Поэтому GC не запускается «после каждого присваивания» — он работает по расписанию и по мере исчерпания памяти. Отсюда все алгоритмы дальше — компромиссы «сколько обойти / насколько часто / сколько остановить программу».
3. **Момент освобождения недетерминирован.** Объект перестал быть нужен тебе в 12:00 — освобождён, возможно, в 12:47, а возможно только при нехватке памяти. На код, который завязан на момент смерти объекта (\`FinalizationRegistry\` об этом ниже), полагаться нельзя.
4. **Стек убирается сам (по LIFO), куча — только по воле GC.** Поэтому весь разговор про утечки и паузы — это разговор про кучу.

### Контраст: до GC и после

| | C/C++ (вручную) | Node.js / V8 (GC) |
|---|---|---|
| Кто освобождает | ты: \`free()\` / \`delete\` | GC, автоматически |
| Освободил дважды / рано | use-after-free, краш | невозможно |
| Забыл освободить | классическая утечка | утечка **другой природы**: не «забыл освободить», а «держишь ссылку» |
| Момент освобождения | точно известен | когда решит GC |
| Цена | кропотливость, падения | **паузы** на сборку, накладные расходы CPU и памяти |

### Мантра темы

> **GC собирает недостижимое, а не ненужное.**
> Ссылка на объект — это приказ «оставить». Утечка памяти в Node.js — это почти никогда не поломка сборщика. Это чья-то забытая ссылка, которая держит объект (и весь его граф) живым.

Запомни эту мантру — она повторится ещё минимум дважды, и после части 5 ты будешь видеть её в каждом баг-репорте «Node съел 8 ГБ RAM».

### Проверь себя

1. Функция создала объект и вернулась. Объект лежит в куче. Почему он не умер в момент возврата из функции?
2. Почему GC не может освобождать память «точно в момент, когда объект стал не нужен»?
3. В C утечка — «забыл вызвать \`free()\`». Переформулируй, что такое утечка в Node.js.

<details><summary>Ответы</summary>

1. Потому что в куче нет правила LIFO: смерть функции убирает её кадр со *стека* (ссылки), но сам объект не трогает. Если перед возвратом ссылку на объект отдали наружу (записали в другую структуру) — объект достижим и живёт дальше. Если нет — он стал недостижимым, и его уберёт GC, но позже, по своему расписанию.
2. «Стал не нужен» — это про *твои намерения*, их не измерить. Измерима только достижимость: обход графа от корней. Обход всего графа — дорого, поэтому GC и не запускается на каждое действие, а копит работу.
3. Это достижимый, но уже не нужный граф объектов, который держит чья-то живая ссылка: забыли \`removeListener\` / \`clearInterval\`, положили в вечный кэш, замыкание захватило большой объект. «Забыл ссылку» вместо «забыл free».

</details>

---

## Часть 1. Куча V8: новые, старые и большие

### 1.1. Интуиция

Склад из части 0 — не одна гора коробок. У хорошей мастерской есть зоны: **полка одноразовых коробок** (получил доставку — сразу выкинул), **стеллаж долгосрочного хранения** и **площадка для габаритов** (перевезти холодильник в переработку — не трогая всё вокруг). Куча V8 устроена именно так, и это не абстракция, а физические области памяти с разными правилами уборки.

### 1.2. Как устроено внутри

\`\`\`
                    V8 heap (куча)
┌──────────────────────────────────────────────────┐
│ new space — «молодое поколение»                  │   свежие объекты;
│  ┌────────────────┐      ┌────────────────┐      │   убирается часто и дёшево
│  │ semi-space     │ ◄──► │ semi-space     │      │   (Scavenge, часть 3);
│  │   «from»       │      │   «to»         │      │   место под аллокации
│  └────────────────┘      └────────────────┘      │   отводится «бампером»
├──────────────────────────────────────────────────┤   (см. ниже)
│ old space — «старое поколение»                   │   объекты, пережившие
│                                                  │   пару уборок; убирается
│                                                  │   редко (Mark-Compact,
│                                                  │   часть 2); ЕЁ лимит
│                                                  │   задаёт
│                                                  │   --max-old-space-size
├──────────────────────────────────────────────────┤
│ large object space                               │   габариты: крупные
│                                                  │   объекты живут сразу
│                                                  │   тут и НЕ КОПИРУЮТСЯ
│                                                  │   при уборках
├──────────────────────────────────────────────────┤
│ code space — скомпилированный JIT-код            │
└──────────────────────────────────────────────────┘
\`\`\`

**Аллокация — бампер-поинтер.** Свежий объект в new space занимает место так: есть указатель «следующее свободное место», объект кладётся ровно туда, указатель сдвигается. Никакого поиска свободного места — поэтому создать объект в JS почти бесплатно (наносекунды). За это платим: когда new space кончается, нужна её уборка.

**Зачем зоны две, а не одна — это главный вопрос части 3.** Короткий ответ: у молодых и старых объектов разная судьба и разная цена уборки, поэтому и правила разные.

**Про габариты — наблюдение с этой машины.** Я выделил строку на 64 МБ (\`'x'.repeat(64*1024*1024)\`) и спросил V8, куда она легла:

\`\`\`
delta heapUsed: 64.0 MB
delta rss:      64.0 MB
spaces: ... new_large_object_space=64 ...
\`\`\`

Крупный объект обошёл и new space, и old space и лёг сразу в отдельное пространство (\`new_large_object_space\` — «large object space для молодых»). Порог — порядка сотен килобайт (зависит от версии V8). Последствие: такие объекты не копируются при уборках (перекладывать 64 МБ ради экономии — дороже, чем оставить), и их смерть — забота только Major GC.

**Память за пределами кучи.** У Node есть ещё «внешняя» память — \`external\`/\`arrayBuffers\` в метриках: содержимое \`Buffer.alloc(...)\` и \`ArrayBuffer\` живёт в C++ памяти *вне* V8-кучи. Сам обёрточный объект \`Buffer\` — на куче и крошечный, а его мегабайты — мимо. Это любимая ловушка в метриках (часть «Грабли»): \`heapUsed\` почти не растёт, а процесс жиреет.

**Лимит кучи.** Old space имеет потолок: по умолчанию ~4 ГБ на 64-битных свежих Node (на этой машине \`v8.getHeapStatistics().heap_size_limit\` = 4144 МБ; в старых версиях было ~1.5–2 ГБ). Меняется флагом \`node --max-old-space-size=2048\` (в мегабайтах). Куча упёрлась в потолок — процесс падает: \`FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory\` (подробнее — в части «Цена»).

### 1.3. Что из этого следует на практике

- **\`--max-old-space-size\` — это только про old space.** Таймеры, кэши, долгоживущие структуры — там; именно его ты настраиваешь, когда «Node выедает память».
- **\`Buffer\` не считается против лимита кучи** — но считается против памяти контейнера. Съесть 3 ГБ буферами можно и на маленькой куче.
- **Крупные объекты сразу становятся «взрослыми»** — сколько бы раз их ни «подметали», они лежат в своей зоне и ждут только полной уборки. Единичный кэш-объект на 100 МБ, который ты держишь «на минутку», — уже нагрузка уровня old space.

### Проверь себя

1. Почему создание объекта в JS быстрее, чем «найти свободное место» — в чём трюк new space?
2. Метрики: \`heapUsed\` 200 МБ, а \`rss\` 500 МБ. Назови три честных объяснения, куда делись 300 МБ.
3. Что не так с фразой «настраиваю \`--max-old-space-size\`, чтобы влезли большие Buffer'ы»?

<details><summary>Ответы</summary>

1. Бампер-аллокация: указатель «следующее свободное место» просто сдвигается на размер объекта. Поиск свободного места не нужен; ценой становится периодическая уборка new space, когда место кончается.
2. (а) \`external\`/\`arrayBuffers\` — содержимое \`Buffer\`/\`ArrayBuffer\` живёт вне V8-кучи; (б) JIT-код, стеки потоков, сам рантайм; (в) страницы, которые malloc/V8 получили у ОС и не спешат возвращать после освобождения (rss — про процесс целиком, «resident» — что физически в RAM).
3. Лимит относится к old space V8-кучи, а данные \`Buffer\` — внешняя память. Большие буферы рано или поздно упрутся в лимит контейнера/машины, а не в \`--max-old-space-size\`.

</details>

---

## Часть 2. Основной алгоритм: Mark-Sweep-Compact

### 2.1. Интуиция

Как понять, какие коробки на складе можно вывезти? Пройтись и посмотреть на каждую? Склад огромный. Правильный способ — **инвентаризация по журналу**: журнал ссылается на коробки, коробки — на другие коробки. Кладовщик стартует от входа (корней), идёт по журналу и **помечает** всё, до чего дотягивается. Обход закончился — на складе два сорта коробок: помеченные (живые) и непомеченные (мусор). Теперь их можно **вывезти**.

Это и есть **Mark-Sweep**: «пометить → вымести». А со временем появляется третья фаза — **Compact** (уплотнение), про неё ниже.

### 2.2. Как работает внутри

Шаг за шагом, на конкретной картинке:

\`\`\`
Корни (root set)
 ├── глобальный объект / module.exports
 ├── локальные переменные активных функций (стек)
 └── внутренние структуры V8

     корни
      ├─► user ──► orders[] ──► order#42      достижимое: МАРКИРУЕМ ✔
      │                │
      │                └─► payment
      └─► cache ──► entry                       тоже достижимое ✔

     reportDraft ──► rows[]                      недостижимое ✘
     (последняя ссылка умерла вместе            nobody references it:
      с локальной переменной                    выметем
      функции, которая давно вернулась)
\`\`\`

1. **Mark.** GC останавливает JS, берёт корни, обходит весь граф по ссылкам и вешает на каждый достижимый объект бит «живой». Стоимость = размер **живого** графа (мёртвые не обходятся — их никто и не касается).
2. **Sweep.** Проход по куче: всё непомеченное — в свободные списки, память можно использовать повторно. Мёртвые объекты вывозят поодиночке, из середины рядов:
   \`\`\`
   до sweep:   [A ✔][мусор ✘][B ✔][мусор ✘][C ✔]
   после:      [A ✔]  дыра    [B ✔]  дыра    [C ✔]
   \`\`\`
3. **Compact.** Дыры — это **фрагментация**: суммарно место есть, а крупный объект положить некуда. Поэтому периодически GC **сдвигает живые объекты вплотную**, попутно переписывая все ссылки на них (все, кто ссылался на \`B\`, должны узнать его новый адрес). Это самая дорогая часть:
   \`\`\`
   до compact:   [A ✔]  дыра  [B ✔]  дыра  [C ✔]
   после:         [A][B][C][ ————— свободно одним куском ————— ]
   \`\`\`

**Stop-the-world.** Фазы выше нельзя честно делать, пока JS-код работает: он в этот же момент двигает коробки и правит журнал (меняет ссылки), и инвентаризация мгновенно устаревает. Поэтому на время работы GC V8 **останавливает исполнение JS**. Это и есть «пауза»: сервер просто не отвечает на запросы эти миллисекунды. Ключевой факт: **длительность паузы зависит от размера живого графа, а не от размера кучи**: куча на 4 ГБ с живыми 300 МБ убирается быстрее, чем куча на 1 ГБ, забитая живьём.

### 2.3. Где это ломается (и что V8 сделал дальше)

- **Один полный обход графа — это ок для маленьких куч и дорого для больших.** На куче с гигабайтами живых данных честный Mark-Sweep — это паузы, измеряемые десятками и сотнями миллисекунд. Для HTTP-сервера это таймауты и подскочивший p99 латентности.
- Решение №1: **разделить объекты по «смертности»** — не тратить полный обход на объекты, которые и так почти все мертвы → **поколения**, часть 3.
- Решение №2: **размазать работу по времени и вынести в фон** — не останавливать мир надолго → **Orinoco**, часть 4.
- Решение №3 для фрагментации — компакт в old space делается не каждый раз, а по мере надобности.

### Проверь себя

1. Почему пауза Mark-Sweep зависит от живых данных, а не от размера кучи? Что из этого следует для «кучи 4 ГБ»?
2. Что плохого в том, что sweep просто выметает мусор поодиночке, без compact? Приведи конкретный сценарий отказа.
3. Почему sweep нельзя делать, пока исполняется JS-код, — назови механизм, а не «так сложилось».

<details><summary>Ответы</summary>

1. Обход маркирует только достижимый граф; мёртвые объекты GC не касается до sweep, а sweep — это линейный проход по памяти (быстрый). Значит, «большая куча» сама по себе не страшна — страшен большой живой набор. Отсюда же главное следствие: растущий живой набор (утечка!) делает каждую сборку дороже — увидим это на реальных цифрах в части 3.
2. Фрагментация: свободно суммарно 512 МБ дырками по 4 КБ, а объект на 8 МБ положить некуда. Аллокация «бампером» невозможна, крупные объекты выделяются с боем; в old space это кончается «allocation failure» и внеочередной тяжёлой сборкой.
3. JS в это время меняет ссылки (присваивания, записи в массивы) — граф «журнал» редактируют во время инвентаризации. Можно пометить объект живым, до которого только что стало невозможно дотянуться (мусор спасётся), и наоборот. Поэтому фазы, работающие с точным графом, требуют остановки — либо спец. механизмов-компромиссов (write barrier, часть 4).

</details>

---

## Часть 3. Поколения: Minor GC и Major GC

### 3.1. Интуиция

Посмотри на мусор вокруг любой квартиры: чеки, коробки от доставки, билеты — **одноразовые**. Холодильник и инструменты — **долгоживущие**. Опыт быта подсказывает: одноразовое выгоднее выбрасывать часто и не глядя (сгрёб всё лишнее с рабочего стола раз в день), а долгосрочное инвентаризировать редко и тщательно.

С объектами в JS так же — и это не догадка, а **эмпирический закон**: в типичной программе большинство объектов умирают почти сразу после рождения (промежуточные строки, объекты запроса, массивы в цикле). Это называется **гипотезой о слабости поколений** (weak generational hypothesis), и на ней стоят все современные сборщики.

### 3.2. Как работает внутри

**Minor GC (Scavenge)** — уборка new space. Если Mark-Sweep спрашивает «что мёртво?», Scavenge спрашивает наоборот: «**что живо?**» — и делает ровно одно действие:

\`\`\`
semi-space «from»:                       Scavenge (Cheney, «копирующий»):
[req#1 ✔][req#2 ✘][req#3 ✘][req#4 ✔][req#5 ✘]
        │  обходим ТОЛЬКО живых (от корней)
        ▼
semi-space «to»:   [req#1][req#4]        → полу-пространства меняются ролями
                                         → мёртвые req#2,3,5 НЕ ОБХОДИЛИСЬ ВООБЩЕ
\`\`\`

1. New space — это два равных полу-пространства («from» и «to»). Аллокации идут бампером в «from».
2. «From» заполнился (в реальной трассе это видно как \`allocation failure\` — не ошибка, а триггер уборки!). Живые объекты **копируются** подряд в «to», уплотнённо. Ссылки на них обновляются.
3. Полу-пространства меняются ролями. Мёртвые объекты не стоили ни копейки: **стоимость уборки пропорциональна живому, а не мусору**. Если выжило 2% — Scavenge почти бесплатна.

Объект, который пережил две очистки (или «to» переполнился), **повышается (promotion)** — переезжает в old space: раз дважды выжил, похоже, долгоживущий.

**Major GC (Mark-Compact)** — уборка old space (плюс накопившиеся габариты): честный Mark-Sweep-Compact из части 2, только с умными фазами из части 4.

Контраст двух уборок:

| | Minor GC (Scavenge) | Major GC (Mark-Compact) |
|---|---|---|
| Зона | new space | old space + габариты |
| Метод | копирование живого в соседнее полу-пространство | пометить → вымести → уплотнить |
| Стоимость пропорциональна | живому (обычно копейки) | живому (на большой куче — заметно) |
| Как часто | раз в секунды и чаще | реже, по мере роста old space |
| Пауза | доли–единицы мс | единицы мс сейчас (Orinoco); исторически десятки–сотни |

**Реальные цифры** с этой машины — трасса \`node --trace-gc leak.js\` (утечка из практикума, live-набор растёт):

\`\`\`
108 ms:   Scavenge 3.8  (5.4)  -> 3.7  (6.4)  MB ... 0.29 / 0.00 ms  allocation failure
518 ms:   Scavenge 7.7  (12.7) -> 7.7  (16.7) MB ... 0.46 / 0.00 ms  allocation failure
2761 ms:  Scavenge 30.2 (48.4) -> 30.1 (64.4) MB ... 1.75 / 0.00 ms allocation failure
15408 ms: Scavenge 154.3 (192.3)-> 154.3 (192.3)MB ... 2.75 / 0.00 ms allocation failure
\`\`\`

Читай правую часть: пауза растёт 0.29 → 2.75 мс по мере того, как утечка раздувает **живой** набор. И заметь: \`154.3 -> 154.3\` — уборка освободила ноль, потому что всё достижимо. GC честно работает — собирать нечего. Мантра в действии.

### 3.3. Когда поколения помогают, а когда — нет

- **Помогают**, когда объекты правда одноразовые: обработали HTTP-запрос — почти всё умерло молодым, Scavenge выметает за доли миллисекунды.
- **Не помогают**, когда программа держит данные долго: долгоживущие кэши копятся в old space, и вся нагрузка ложится на Major GC — редкий, но тяжёлый. Это не «утечка», это архитектурный выбор (иногда осознанный).
- **Важно**: сам *факт* частых Scavenge — не проблема. Проблема — **растущая пауза каждой из них**: она означает, что выживших становится всё больше. Первое, что видно в трассе у «текущего» кода, — рост паузы Scavenge.

### Проверь себя

1. Почему Scavenge платит за живое, а не за мёртвое? Каким местом алгоритма это обеспечено?
2. За что Scavenge платит памятью? (Подсказка: два полу-пространства.)
3. Приложение хранит в old space растущую историю заказов. Что с частотой и ценой GC по мере роста истории, даже если утечки нет?

<details><summary>Ответы</summary>

1. Копирующим методом: живые объекты копируются в «to», после чего полу-пространства меняются ролями — мёртвые не обходятся и не трогаются, они просто «забываются» разом. Стоимость обхода = живой граф.
2. Ёмкостью: в любой момент половина new space — «to» — в основном пуста и ждёт. Куча платит ×2 за скорость уборки. Плюс цена копирования: объекты, которые выживают, приходится перекладывать (поэтому «дважды выживших» повышают в old space — перекладывать их вечно дороже).
3. Живой набор old space растёт → каждая Major-сборка дороже (обход больше) и случается чаще (old space быстрее упирается в лимит между сборками). Это и есть «плата за долгую память» — отдельно от любых утечек.

</details>

---

## Часть 4. Orinoco: как V8 прячет паузы

### 4.1. Интуиция

Оставим склад: его нельзя закрывать на инвентаризацию. Решения из жизни:

- **Инкрементально**: описывать по 15 минут в день, между заказами.
- **Конкурентно**: второй кладовщик описывает полки в фоне, пока первый обслуживает клиентов.
- **Параллельно**: когда уж пришлось остановиться — позвать нескольких кладовщиков на время паузы.

Проблема фонового кладовщика очевидна: клиенты в это время двигают коробки, и журнал меняется. Значит, нужно правило: **«сдвинул коробку — доложи об этом кладовщику»**. Это и есть write barrier.

### 4.2. Как работает внутри

**Трёхцветная разметка (tri-color marking).** Каждому объекту во время Major GC присваивается цвет:

- **белый** — ещё не найден (кандидат в мусор);
- **серый** — найден, но его дети не осмотрены (в очереди на осмотр);
- **чёрный** — осмотрен со всеми детьми (точно живой).

Разметка — это цикл: «взять серый из очереди → покрасить чёрным → покрасить его белых детей серыми». Закончилась очередь — остались чёрные (живые) и белые (мусор).

**Три режима V8 (проект Orinoco), поверх трёхцветной схемы:**

- **Incremental.** Разметка мелкими шагами вклинивается между тактами JS на главном потоке. Пауза дробится.
- **Concurrent.** Основную разметку делает отдельный поток, пока JS работает. Отсюда и write barrier: JS обязан докладывать об изменениях ссылок (иначе можно навсегда пропустить белый объект, до которого только что проложили путь от чёрного — мусор «спасётся»). Техническая деталь для собеседования: новые объекты, аллоцированные во время разметки, сразу красятся чёрным (*black allocation*) — их и не нужно обходить.
- **Parallel.** То, что всё-таки делается на паузе (финальные фазы), делают несколько потоков сразу — короче пауза за счёт ядер.

**Реальное доказательство**, что это работает — из той же трассы (куча ~263 МБ):

\`\`\`
26476 ms: Mark-Compact 263.3 (304.7) -> 263.1 (304.0) MB, pooled: 1 MB, 3.00 / 0.00 ms
          (+ 4.7 ms in 0 steps since start of marking, biggest step 0.0 ms,
           walltime since start of marking 9 ms) ... finalize incremental marking via task; GC in old space requested
\`\`\`

Читай так: полная сборка кучи в 263 МБ: **остановила мир на 3.0 мс** (исторически, до Orinoco, на таком объёме ждали десятки-сотни мс), а сама разметка заняла 9 мс walltime, но размазалась фоном. Освобождено снова почти ничего (263.3 → 263.1) — потому что это трасса утечки: всё достижимо. GC-инженерия работает идеально; с ссылками у тебя в коде — всё хуже (мантра, привет).

### 4.3. Когда это важно и когда всё ещё больно

- **Важно** для всего latency-чувствительного: HTTP/gRPC-серверы, вебсокеты. p99 «скакнул», а в логах тишина? Смотри GC-паузы (\`--trace-gc\`).
- **Всё ещё больно**, когда куча огромная **и** живого много: даже размазанная разметка где-то финиширует; пауза финальных фаз растёт с живым графом. Решение на уровне архитектуры: меньше живого (не держать гигантские кэши), а не «настроить GC».
- **Что НЕ делать**: «помочь GC» вручную (звать сборку принудительно). GC сам знает расписание; ручные вызовы лишь добавляют паузы. В тестах — можно (\`--expose-gc\`, практикум), в проде — нет.

### Проверь себя

1. Зачем три цвета, а не просто «жив/мёртв»? Что позволяет серый?
2. Сформулируй задачу write barrier своими словами — какую катастрофу он предотвращает?
3. Из трассы выше: почему пауза 3 мс — при том, что разметка шла 9 мс?

<details><summary>Ответы</summary>

1. Серый — это «найден, но дети не осмотрены»: он превращает разметку в прерываемый процесс с очередью работы. Можно остановиться в любой момент и продолжить позже (incremental/concurrent), не потеряв достижимость: остановился — просто доделай серых.
2. Катастрофу «мусор спасся»: JS-поток кладёт ссылку на белый объект внутрь уже чёрного (осмотренного, к которому GC не вернётся). Без доклада GC так и не увидит этого пути — «мёртвый» объект останется живым навсегда. Write barrier заставляет мутатора докладывать о таких записях — объект серится обратно.
3. Потому что это Orinoco: основная разметка (9 мс работы) шла инкрементально/конкурентно ДО паузы; на stop-the-world остались только короткие финальные фазы. 3 мс — это они.

</details>

---

## Часть 5. Утечка памяти: как «утечка» выглядит там, где нет \`free()\`

### 5.1. Интуиция

У тебя кладовка. Ты складываешь туда коробки «на всякий случай» и не подписываешь. Сосед зовёт это «утечкой». Но физически ничего не течёт: всё лежит на полках и учтено. Просто ты **держишь**.

Вот и весь секрет: в C утечка — это *память, за которую больше никто не отвечает*. В Node.js «утечка» — это память, за которую отвечает **твоя же забытая ссылка**. GC безупречен: он не выбрасывает ничего достижимого. Он не телепат: «мне это больше не нужно» — не измеримо.

> **Мантра, второй раз.** Утечка памяти в Node.js = **достижимое, но ненужное**. Не «GC сломался», а «кто-то держит». Поиск утечки — это всегда поиск ссылок-хозяев, а не борьба со сборщиком.

### 5.2. Как это выглядит: пила с ползущим дном

Память живого Node-процесса в норме выглядит как **пила**: аллокации растут → GC срезает → растут → срезает. Дно пилы — **живой набор** (live set): то, что физически не может быть собрано, потому что всё достижимо.

\`\`\`
норма: пила с ровным дном                    утечка: дно ползёт вверх

МБ                                          МБ
12 |    /▲\\   /▲\\   /▲\\                    120|                          /▲\\
   |   /   \\ /   \\ /   \\                      |        /▲\\    /▲\\    /▲\\
 6 |  /     V     V     V                     |    /▲\\ /  \\  /  \\  /  \\
   | /       GC    GC   GC                    |   /  V    \\/    \\/    \\
 0 |/________________________________     40|__/                        ...
    0s    10s   20s   30s                  | /     GC освобождает ~0:
                                            |/       всё достижимо!
                                             0s          60s        120s
\`\`\`

Диагностический критерий — не «память выросла» (после деплоя кэш прогревается — это норма), а **дно пилы монотонно ползёт вверх между сборками**, бесконечно. Реальный пример с этой машины — \`node leak.js\` (практикум, часть 6.1): 13 МБ → 102 МБ за 10 секунд, и ни одна сборка не может вернуть ничего.

### 5.3. Чем опасна утечка (если процесс не падает сразу)

- **OOM.** Дно дорастает до лимита кучи (\`FATAL ERROR: Reached heap limit…\`) — процесс падает целиком. На сервере без внешнего супервизора — это downtime.
- **Деградация латентности раньше падения.** Помнишь рост пауз Scavenge из части 3 (0.29 → 2.75 мс)? Чем больше живое, тем дороже каждая уборка. Утечка убивает p99 задолго до того, как убьёт процесс.
- **Соседям не хватает.** Контейнер/под, в котором живёт твой процесс, имеет лимит на **весь** процесс (rss). Дорасти можно не до лимита кучи, а до лимита контейнера — и ОС убьёт твой процесс первой (см. «Цена»).

### Проверь себя

1. Коллега: «У нас в Grafana память выросла с 300 до 600 МБ за сутки — у нас утечка!» Какие два вопроса ты задашь, прежде чем согласиться?
2. Почему утечка убивает p99 латентности **до** того, как уронит процесс? Назови механизм из части 3.
3. Что освободит Major GC в текущем коде — и что останется? (Спойлер: части 3 и 4 уже показали цифры.)

<details><summary>Ответы</summary>

1. (а) Это дно пилы или пик после прогрева/ночного бэкапа? Смотреть надо тренд «heapUsed сразу после полной сборки», а не «heapUsed вообще». (б) Что за метрика — rss, heapUsed или external? Рост rss при ровном heapUsed — это Buffers/external или мусор страниц, а не утечка кучи.
2. Стоимость каждой сборки пропорциональна живому графу: паузы Scavenge растут по мере утечки (0.29 → 2.75 мс на 3.8 → 154 МБ живого в нашем эксперименте), Major-сборки тоже. Больше живого → дольше каждая остановка мира → подрастает хвост латентности.
3. Почти ничего: \`Mark-Compact 263.3 → 263.1 МБ\`. Живой набор достижим — мантра: собирать нечего, чини ссылки.

</details>

---

## Часть 6. Шесть источников утечек в Node.js

У всех историй один скелет: **долгоживущий объект (глобальная шина, таймер, кэш, синглтон) → ссылка → граф мусора**. Различается только «кто держатель». Умей узнавать держателя в коде — и ты умеешь чинить утечки. (NestJS-версии всех этих историй — в части 8.)

### 6.1. Слушатели событий, добавляемые на каждый запрос ⚠️ классика собеседований

\`\`\`js
// сервер: на КАЖДЫЙ запрос подписываемся на общий emitter
app.get('/report', (req, res) => {
  bus.on('report:done', () => res.end('done')); // ← утечка
  startReport();
});
\`\`\`

**Механизм.** \`bus\` — глобальный, живёт вечно → его список слушателей живёт вечно → каждый добавленный колбэк живёт вечно → замыкание держит \`res\`, \`res\` держит соединение и контекст запроса. 1000 запросов = 1000 вечных колбэков с мёртвыми запросами внутри.

**Node подсказывает сам.** Уже на 11-м слушателе одного события:

\`\`\`
(node:23064) MaxListenersExceededWarning: Possible EventEmitter memory leak
detected. 11 report:done listeners added to [EventEmitter]. MaxListeners is 10.
\`\`\`

Это не «настройка неправильная» — это детектор твоего паттерна. Завышать лимит через \`setMaxListeners(1000)\` = замести пыль под ковёр.

**Решение.** Подписываться на общий объект **один раз** на старте; в запросе — не подписываться, а \`await\`/promise (см. [fix.js](practicum/fix.js)); если всё же подписался — \`bus.once(...)\` или \`bus.off(...)\` в \`finally\`. Контраст на реальном прогоне: [leak.js](practicum/leak.js) — 13 → 102 МБ за 10 c, fix.js — ровно 4 МБ.

### 6.2. \`setInterval\` без \`clearInterval\`

\`\`\`js
function watch(job) {
  const timer = setInterval(() => check(job), 1000); // ← забыли вернуть/очистить
}
\`\`\`

**Механизм.** Таймер зарегистрирован в глобальном реестре event loop'а → держит колбэк → колбэк-замыкание держит \`job\` (и всё, что захватило). Плюс это ещё и логическая утечка: таймер мешает процессу выйти. Частный гость в тестах, когда тест-раннер зависает с «открытым хэндлом».

**Решение.** \`clearInterval\` в \`finally\`/на конце жизненного цикла задачи; в тестах — явная очистка в \`afterEach\` (именно «висящие» таймеры — частая причина зависших тест-раннеров).

### 6.3. Кэш без предела и выселения

\`\`\`js
const cache = new Map(); // модульная «шпаргалка»
function getUser(id) {
  if (!cache.has(id)) cache.set(id, loadUser(id));
  return cache.get(id);
}
\`\`\`

**Механизм.** Модульный скоуп живёт вечно; \`Map\` держит ключи и значения; ключи — все пользователи за всё время. Это не баг, это **неограниченное долгоживущее состояние**: с точки зрения GC всё достижимо и «правильно».

**Решение.** Явная политика: LRU (\`lru-cache\` с \`max\`), TTL, пересчёт. Бюджет памяти — это архитектурное решение, а не настройка GC. Хочешь «пока жив ключ — жив кэш»? Это не \`Map\`, это \`WeakMap\` — часть 7.

### 6.4. Замыкание, живущее дольше задачи

\`\`\`js
const handlers = {};            // долгоживущий реестр конфигурации
function onInit(cfg, bigData) {
  handlers['init'] = () => cfg.format(bigData); // захватили bigData навсегда
}
\`\`\`

**Механизм.** Любая функция в JS несёт с собой контекст всего, что захватила. Долгоживущая ссылка на функцию = долгоживущая ссылка на весь захваченный граф. Сама по себе структура маленькая — а держит гигабайты. Это самый «невидимый» вид утечки: в снапшоте виноват не \`handlers\`, а \`(closure)\`.

**Решение.** Захватывать минимальное (\`bigData.id\`, не \`bigData\`); не хранить колбэки «на всякий случай»; в снапшотах искать именно \`(closure)\` + раскрывать Retainers.

### 6.5. «Логи» и истории в глобальных коллекциях

\`\`\`js
const history = [];                       // модульный массив
app.use((req, res, next) => {
  history.push({ url: req.url, body: req.body, at: Date.now() }); // «для отладки»
  next();
});
\`\`\`

**Механизм.** То же, что кэш (6.3), но с маркетингом «это же логи». Неограниченный рост: каждый входящий запрос навсегда достижим из \`history\`.

**Решение.** Ограничение (кольцевой буфер/обрезка), либо настоящее логирование в файл/транспорт — там памятью рулит не твой процесс.

### 6.6. Замороженные promises

\`\`\`js
const inflight = new Map();
function rpc(id) {
  return new Promise((resolve) => { inflight.set(id, resolve); }); // resolve не вызовется никогда
}
\`\`\`

**Механизм.** Pending-promise хранит свои реакции (\`.then\`-колбэки) и всё, что они захватили; \`inflight\` держит ключи и resolve-функции. Если сервер так и не ответил (или ответ потерялся) — граф зависает достижимым навсегда.

**Решение.** Таймауты на всё асинхронное (\`Promise.race\` с таймером; аккуратно чистить таймер!), удаление из \`inflight\` в \`finally\`.

*Для полноты (спрашивают на собеседованиях, к бэкенду неприменимо): в браузере к этому добавляются «detached DOM nodes» — узлы, снятые с экрана, но удерживаемые ссылками из JS.*

### Проверь себя: найди держателя

1. В 6.1 назови цепочку «кто держит кого» от глобального объекта до мёртвого \`res\` — по памяти, как в снапшоте.
2. Почему \`setMaxListeners(1000)\` не лечит, а маскирует?
3. Кэш из 6.3 растёт, но OOM не случается уже год. Назови две причины, почему всё равно это надо чинить.

<details><summary>Ответы</summary>

1. \`global\` → \`bus\` (EventEmitter) → \`_events['report:done']\` → массив функций → замыкание \`() => res.end('done')\` → контекст → \`res\` → соединение. Практический смысл: в heap-снапшоте эта цепочка читается в панели Retainers снизу вверх.
2. Утечка — не «много слушателей», а «слушатели накапливаются навсегда». Больший лимит лишь отодвигает warning: память течёт так же, сигнал пропадает. Лечит \`off/once\`-дисциплина, не цифра.
3. (а) Деградация латентности: живой набор растёт → каждая сборка дороже (часть 3) → p99 ползёт. (б) Сетка вызовов изменилась (трафик ×10, новый клиент) — и «безобидный» кэш внезапно доезжает до OOM за ночь.

</details>

---

## Часть 7. Слабые ссылки: WeakMap, WeakSet, WeakRef, FinalizationRegistry

### 7.1. Интуиция

WeakMap — это **записка с номером телефона**: позвонишь, если человек окажется на месте. Записка не обязывает его сидеть у телефона и ждать тебя. Обычный \`Map\` — это трудовой договор: пока ключ в штате, объект обязан быть живым и на месте.

### 7.2. Как работает внутри

**WeakMap/WeakSet** держат ключи **слабо**: запись не считается ссылкой на пути «от корней». Остаётся единственный держатель ключа — кто-то другой; когда он ушёл, ключ собран, а вместе с ним тихо исчезла и запись. Формально это называется *ephemeron*: «значение живо, только пока жив ключ». Даже если значение ссылается на ключ — оба всё равно собираются.

Следствия, которые спрашивают на собеседованиях:

- **Почему нельзя итерировать WeakMap / узнать размер?** Потому что содержимое — функция того, что GC собрал «по дороге», а это происходит в любой момент. Точный список физически не существует; итерация потребовала бы *сильного* удержания всех ключей — и WeakMap перестал бы быть слабым.
- **Почему ключ — только объект** (в свежих версиях ещё и «незарегистрированные» символы)? Слабая ссылка — это договорённость с GC об *идентичности* объекта: «когда умрёт вот это конкретный \`user\`, удали запись». У строки \`'42'\` нет конкретного объекта-носителя, смерть которого можно отследить.
- **WeakRef** — прямая слабая ссылка: \`ref.deref()\` вернёт объект, если он ещё жив, или \`undefined\`. **FinalizationRegistry** — колбэк «объект собран»… когда-нибудь. Может быть, через минуту. Может, никогда (если GC не запустится). **Любая логика на «обязательно вызовется» — ошибка**: порядок и сам факт не гарантированы. Это инструменты для кэшей и метаданных, не для бизнес-событий.

### 7.3. Когда использовать / когда нет

- **Да:** «пока жив \`user\` — держи его статистику» (\`WeakMap<User, Stats>\`); реестры по объектам чужого жизненного цикла; кэш вычислений, где потерять запись — не страшно.
- **Нет:** кэш, который обязан попадать (\`getById\` из WeakMap не вытащит объект, на который больше никто не ссылается — записи умирают вместе с ключом). Тебе нужен LRU с политикой (6.3), а не WeakMap.
- **Нет:** логика на \`FinalizationRegistry\` («освободи внешний ресурс, когда собран объект») — освобождай ресурс явно (\`try/finally\`, \`close()\`), а колбэк используй как подстраховку с логом.

### Проверь себя

1. \`const m = new WeakMap(); m.set(user, bigCache);\` — когда умрёт \`bigCache\`?
2. Почему WeakMap не может быть честным HTTP-кэшем «id → ответ»?
3. Коллега вешает логику на \`FinalizationRegistry\`: «закрываем файл, когда Node соберёт наш wrapper». Что ему ответить?

<details><summary>Ответы</summary>

1. Когда соберут \`user\`. Пока \`user\` жив, ephemeron-запись ведёт себя как обычная ссылка: \`bigCache\` удерживается, даже если его больше никто не держит. Умер \`user\` → запись исчезла; если других держателей у \`bigCache\` нет, его соберёт ближайшая сборка. WeakMap не даёт значению умереть раньше ключа — и не удерживает его после смерти ключа.
2. Ключи WeakMap — только объекты (не строки-id), и записи умирают, как только на объект-ключ не остаётся внешних ссылок. HTTP-кэш по \`id\` требует жить *вопреки* этому: пока не истечёт TTL/лимит. Это \`Map\`+LRU+TTL.
3. «Иногда — значит никогда»: колбэк недетерминирован, может не вызваться до конца процесса (если GC не решит собрать). Внешние ресурсы (файлы, соединения) надо закрывать явно по окончании работы, а \`FinalizationRegistry\` держать как диагностическую страховку.

</details>

---

## Часть 8. NestJS: как те же утечки выглядят в реальном проекте

### 8.1. Почему в NestJS утекается особенно легко

NestJS не добавляет новых механизмов утечек — он делает беспощадно простым создание **долгоживущих держателей** из части 6:

1. **Провайдеры — синглтоны по умолчанию.** \`@Injectable()\`-сервис создаётся один раз при старте и живёт столько же, сколько приложение. Каждое его поле — готовый «стеллаж долгосрочного хранения» из части 1. В чистом Node глобальная переменная хотя бы заметна глазами; поле сервиса в классе на 400 строк — нет.
2. **Декораторы прячут жизненный цикл.** \`@OnEvent\`, \`@Cron\`, \`@WebSocketGateway\` регистрируются неявно, при старте — вне потока запросов. Пока подписка/таймер один — всё честно. Утечка начинается, когда их создаёт **код запроса**, а завершение их жизненного цикла никем не написано.
3. **Данные запроса регулярно проходят сквозь синглтоны.** \`req\`, \`user\`, \`file\`, результаты запросов к БД — в руках сервисов. Один раз положил такое в поле — и граф запроса стал достижим из корней навсегда (мантра, привет).

Скелет везде тот же: **синглтон → ссылка → граф мусора**. Ниже — шесть кейсов, которые чаще всего всплывают в ревью реальных Nest-проектов. «Кто держит» описан так, как ты увидишь его в панели Retainers — снизу вверх.

### 8.2. Кейс 1: поле-накопитель в singleton-сервисе (классика №1)

\`\`\`ts
@Injectable()
export class ReportsService {
  // сервис — синглтон → поле живёт столько же, сколько приложение
  private readonly drafts = new Map<number, Report>();

  async start(userId: number) {
    const draft = await this.buildDraft(userId);
    this.drafts.set(userId, draft);   // ← положили и никогда не удалили
    return draft;
  }
}
\`\`\`

**Механизм.** \`module\` → \`ReportsService\` → \`drafts: Map\` → \`Report\` → всё, что он держит: позиции, строки, результаты запросов. Каждый вызов \`start()\` навсегда добавляет запись. Через месяц в Map — сотни отчётов, и каждая Major-сборка честно обходит их все (часть 3): растёт и память, и паузы.

**Фикс.** Состояние с жизненным циклом запроса — в локальных переменных метода или в БД/Redis; если Map оправдан — обязательно код удаления (\`finally\`, delete по завершению) и/или политика (TTL/LRU, 6.3).

> В Nest есть и официальный путь «без накопления» — \`Scope.REQUEST\`: провайдер пересоздаётся на каждый запрос. Но request-скоп заражает всю цепочку внедрения (каждый, кто получает сервис на вход, тоже становится request-скопом) и замедляет инстанцирование. Для состояния одного вызова достаточно локальной переменной метода.

**Проверка на ревью:** у каждой коллекции в поле singleton-сервиса должен быть код, который из неё **удаляет**. Нет удаления — это не кэш, это течь.

### 8.3. Кейс 2: \`emitter.on()\` внутри хендлера

Это 6.1, пересобранный на \`EventEmitter2\` из \`@nestjs/event-emitter\`:

\`\`\`ts
@Controller('reports')
export class ReportsController {
  constructor(private readonly bus: EventEmitter2, ...) {}

  @Post()
  create(@Body() dto: CreateReportDto, @Req() req) {
    this.bus.on(\`report.done.\${dto.id}\`, () => this.notify(req.user)); // ← подписка на каждый POST
    return this.reports.run(dto);
  }
}
\`\`\`

**Механизм.** Модуль события — один на всё приложение → его список листенеров вечен → каждый колбэк замыкает \`req\` → пользователя, токены, контекст. Подлость в сравнении с чистым Node: \`MaxListenersExceededWarning\` может **не сработать** — лимит-то считается на каждое имя события, а имена у тебя разные (\`report.done.42\`, \`report.done.43\`…). По каждому событию один листенер, а суммарно — миллион.

**Фикс.** Декларативный \`@OnEvent('report.done')\` — регистрируется один раз при старте (EventSubscribersLoader), данные приходят payload'ом, а не замыканием; для «запрос-ответ» события вообще не подходят — там \`await\`. Императивный \`on\` — только \`once()\` или парный \`off()\` в \`finally\`.

### 8.4. Кейс 3: динамические cron'ы через SchedulerRegistry

6.2 в мире Nest — «админский» endpoint, создающий наблюдателей:

\`\`\`ts
@Post('orders/:id/watch')
watch(@Param('id') id: string) {
  const job = new CronJob('*/30 * * * * *', () => this.checkOrder(id));
  this.scheduler.addCronJob(\`watch-\${id}\`, job); // имя уникальное → копится
  job.start();
  // deleteCronJob нигде не вызывается
}
\`\`\`

**Механизм.** Реестр планировщика — глобальный Map → \`CronJob\` → замыкание держит \`id\` и весь захваченный контекст (\`this\`, сервисы, соединения). 10 000 «watch» = 10 000 вечных задач, каждая ещё и **тикает каждые 30 секунд** — утекает не только память, но и CPU.

**Фикс.** \`scheduler.deleteCronJob(name)\` при завершении наблюдения. Но чаще правильнее **один** статический \`@Cron('*/30 * * * * *')\`, который читает из БД список активных наблюдений: состояние живёт в БД, а не в замыканиях, и «удалить наблюдение» — это просто UPDATE.

### 8.5. Кейс 4: WebSocket/SSE-шлюз со своим реестром клиентов

\`\`\`ts
@WebSocketGateway()
export class UpdatesGateway implements OnGatewayConnection {
  private readonly clients = new Map<string, Socket>();

  handleConnection(client: Socket) { this.clients.set(client.id, client); }
  // OnGatewayDisconnect не реализован: после disconnect сокет остаётся в Map
}
\`\`\`

**Механизм.** Gateway — тоже синглтон → \`clients\` вечен → мёртвые сокеты копятся, держа handshake-данные, комнаты, авторизационный контекст. Симптом в графике: rss медленно и ровно ползёт вверх, шаг — «одно соединение».

**Фикс.** \`OnGatewayDisconnect\` + \`delete\`. А лучше — не вести свой реестр вообще: \`server.sockets.sockets\` у socket.io уже существует. Тот же скелет у SSE и RxJS-потоков: подписался на соединение — отписывайся на disconnect (\`takeUntil(disconnected$)\`), иначе подписка держит response-объект (снова 6.1, просто язык другой).

### 8.6. Кейс 5: файлы из Multer, «забронированные» синглтоном

\`\`\`ts
@Injectable()
export class AnalyzerService {
  readonly queue: Express.Multer.File[] = []; // синглтон-хранилище

  push(file: Express.Multer.File) { this.queue.push(file); }
}

@Controller('upload')
export class UploadController {
  @Post()
  @UseInterceptors(FileInterceptor('file')) // multer по умолчанию держит файл В ПАМЯТИ
  upload(@UploadedFile() file: Express.Multer.File) {
    this.analyzer.push(file); // buffer файла осел в очереди навсегда
  }
}
\`\`\`

**Механизм.** Содержимое \`file.buffer\` — external-память (часть 1). В метриках это ровно «грабли» №4: \`heapUsed\` почти ровный, \`rss\` растёт. В heap-снапшоте видна только крошечная обёртка — мегабайты файла в ней не видны; зато Retainers честно показывают цепочку \`buffer → file → queue → AnalyzerService → module\`.

**Фикс.** Файлы — сразу стримом в хранилище (S3/диск); очередь тяжёлой обработки — в BullMQ/Redis (данные лежат в Redis, а не в памяти процесса), а не \`Buffer[]\` в сервисе.

### 8.7. Кейс 6: кэш с высокой кардинальностью ключей

6.3 в мире Nest: \`CacheModule\` без внешнего стора — это Map в памяти процесса. Сам по себе он не течёт, пока ключей мало и есть TTL. Ловушка — **кардинальность ключей**:

\`\`\`ts
@Injectable()
export class UserCacheInterceptor extends CacheInterceptor {
  trackBy(req): string {
    return \`catalog:\${req.user.id}\`; // ← свой ключ на КАЖДОГО пользователя
  }
}
\`\`\`

Ключ на каждого юзера × TTL не задан (или задан в часах) × месяцы аптайма = кэш размером с базу пользователей, в памяти, в каждом поде. После каждого деплоя Map пустой — на dev-стенде никто не заметит, а в проде растёт неделями.

**Фикс.** Кэш — это всегда осознанный бюджет: max-размер/LRU + TTL; в проде с несколькими инстансами — Redis: общий на поды и не в памяти процесса. Вопрос на ревью тот же, что в 6.3: «сколько это ест в худшем случае?» Нет ответа — это течь из кейса 1, а не кэш.

### 8.8. Как проверять в Nest-процессе

Инструменты истины те же; флаги Node передаются через \`NODE_OPTIONS\` (Nest CLI их не режет):

\`\`\`bash
NODE_OPTIONS="--trace-gc" npm run start:dev   # трасса сборок у Nest-процесса
NODE_OPTIONS="--inspect" npm run start:dev     # снапшоты: chrome://inspect → Memory
\`\`\`

В Retainers цепочки длиннее, чем в чистом Node (DI-обёртки, модули), но читаются так же — снизу вверх; держатель почти всегда модульный синглтон. И первое, что стоит вывести на график по метрикам Nest-процесса: \`heapUsed\` после сборок (дно пилы, часть 5) и рядом \`external\`/\`rss\` — так сразу видно профиль кейса 5.

### Проверь себя

1. Почему \`@OnEvent\` не течёт, а \`emitter.on()\` внутри хендлера — течёт? Ответь механизмом, а не правилом.
2. Nest-процесс: \`heapUsed\` стоит на 200 МБ, \`rss\` растёт на ~5 МБ с каждым загруженным файлом. Что проверяешь первым и почему heap-снапшот тут почти бесполезен?
3. На ревью — singleton-сервис с полем \`private readonly cache = new Map()\`. Какие два вопроса задашь автору?

<details><summary>Ответы</summary>

1. \`@OnEvent\` регистрируется один раз, при старте, сканированием декораторов: одна подписка живёт вечно — и это нормально, она не накапливается. \`emitter.on()\` в хендлере исполняется **на каждый запрос**, и подписки копятся. А разные имена событий (\`report.done.42\`, \`report.done.43\`) прячут масштаб: лимит слушателей считается на каждое имя, warning не срабатывает.
2. Это профиль кейса 5: содержимое \`Buffer\` — external-память, \`heapUsed\` её не видит. Первым делом — очередь файлов/буферов в полях singleton-сервисов и метрики \`external\`/\`arrayBuffers\`. Heap-снапшот почти бесполезен, потому что мегабайты лежат вне V8-кучи: снапшот покажет крошечные обёртки.
3. (а) Кто и когда делает \`delete\`? (б) Каков бюджет в худшем случае — кардинальность ключей × размер записи, и есть ли TTL/max? Нет ответов — это кейс 1 или 6, а не «кэш».

</details>

---

## Часть. Цена: за что платим

Всё выше — про то, что GC умный. Теперь честно: за что платит программа, доверившая ему память.

1. **Паузы.** Даже с Orinoco — единицы миллисекунд. На большом живом графе пауза растёт: она пропорциональна живому, не кучи. Плата за большой живой набор: **выше хвост латентности (p99+)**.
2. **CPU на сам GC.** Обходы графа, копирование, write barrier — всё это такты процессора. На нагруженном Node-сервере GC обычно съедает единицы процентов CPU, при утечке — десятки: видно по участившимся строкам в \`--trace-gc\`.
3. **Память на память.** Два полу-пространства new space (одно в основном пустует), метаданные разметки, свободные списки. Плюс V8 не спешит возвращать страницы ОС: \`rss\` после сборки может остаться выше — это **не** утечка, это кэш страниц у аллокатора.
4. **Настройка лимита.** \`--max-old-space-size\` (МБ) — это выбор между двумя рогами вилки:

| Рог | Что происходит |
|---|---|
| Лимит маленький | частые Major-сборки → CPU и латентность страдают; при упоре — падение по heap OOM |
| Лимит большой | редкие сборки, больше «гуляет» память → риск упереться в лимит **контейнера** раньше, чем в лимит кучи |

**Два вида OOM — различай их с порога** (на собеседовании и в проде это классика):

| | JS heap OOM | Контейнерный OOM |
|---|---|---|
| Кто жаловался | сам V8 | ядро ОС (OOM killer) |
| Симптом | \`FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory\` | процесс убит молча; в docker: \`OOMKilled\`, в k8s: reason \`OOMKilled\` |
| Код возврата | ~134 (SIGABRT) | ~137 (128+9, SIGKILL) |
| Что росло | \`heapUsed\` | **весь** процесс: rss (буферы, стеки, рантайм) |
| Что чинить | искать утечку/уменьшать живой набор; временно \`--max-old-space-size\` | лимит буферов/стримов, \`--max-old-space-size\` **ниже** лимита контейнера (пример: контейнер 512 МБ → куча ~400 МБ) |

> **Мантра, третий раз.** Во всех строках этой таблицы виноват не сборщик. Это программа держит больше, чем планировал архитектор. GC собирает недостижимое, а не ненужное.

---

## Часть. Грабли: как ошибаются новички

1. **«GC же соберёт».** Не соберёт — если жива хоть одна ссылка (часть 6). Вопрос при ревью кода всегда один: «кто держит и когда отпустит?»
2. **«Память растёт = утечка».** Рабочий набор после старта прогревается — это норма. Утечка — когда **дно пилы** (heapUsed после полной сборки) ползёт вверх бесконечно. Один график без GC-контекста не диагноз.
3. **Игнорирование \`MaxListenersExceededWarning\`.** Это не шум — это встроенный детектор утечки 6.1, сработавший на твоём коде.
4. **Не та метрика.** \`heapUsed\` ровный, а \`rss\` растёт → смотри \`external\`/\`arrayBuffers\` (Buffer'ы, стримы), не ищи утечку кучи heap-снапшотами — там пусто.
5. **«RSS не упал после сборки — течёт!»** Аллокатор держит страницы (пул malloc), V8 не спешит возвращать их ОС. Смотри тренд \`heapUsed\`, а не мгновенный \`rss\`.
6. **«Поможем GC» ручными сборками в проде.** \`--expose-gc\` и \`global.gc()\` — инструмент замеров (практикум), не «оптимизация»: принудительные сборки добавляют паузы и не чинят ссылки.
7. **WeakMap как «решение утечек».** WeakMap — не LRU и не «сборщик мусора для кэша»: записи умирают с ключом, а не по политике (часть 7).
8. **Демо-утечки из константных строк.** Курьёз с этой машины: 157 итераций \`'x'.repeat(256 * 1024)\` удерживались в массиве, а \`heapUsed\` вырос на ~0.1 МБ — V8 в горячем цикле **схлопнул повторяющиеся константные строки в один объект**. Урок двоякий: (а) не строй учебные демо на константах — используй живые данные (\`new Array(65536).fill(42)\`, как в практикуме); (б) V8 умнее, чем кажется, — но твоя прод-утечка всё равно течёт, просто не по этой причине.

---

## Часть. Как проверить самому: инструменты истины

Инструмент истины этой темы — **метрики памяти + трасса GC + heap-снапшоты**. Ими не рождаются: их осваивают. Декодеры ниже.

### \`process.memoryUsage()\` — что значат поля

\`\`\`js
const m = process.memoryUsage();
// { rss, heapTotal, heapUsed, external, arrayBuffers }
\`\`\`

| Метрика | Что это | На что указывает рост |
|---|---|---|
| \`heapUsed\` | занятая часть V8-кучи (все пространства) | живой набор + мусор до ближайшей сборки. Тревожный признак — растущее **дно пилы** от сборки к сборке → утечка (части 5–6) |
| \`heapTotal\` | вся отведённая V8-куча | V8 расширил/не сжал кучу; сам по себе шум |
| \`rss\` | весь процесс в RAM: куча + буферы + стеки + код | рост при ровном \`heapUsed\` → external-память (Buffer'ы) или страницы у malloc |
| \`external\` | C++-память, привязанная к JS-объектам | Buffer'ы/ArrayBuffer без учёта их V8-кучи |
| \`arrayBuffers\` | часть external: именно ArrayBuffer-хранилища | стримы, работа с файлами/сетью через Buffer |

Правило чтения: **сравнивай \`heapUsed\` сразу после полной сборки** (замер — только так; см. практикум, \`--expose-gc\`), а \`rss\` — как «сколько съел контейнер».

### \`node --trace-gc\` — трасса сборок

Реальная строка (формат немного различается между версиями Node):

\`\`\`
[23093:0x130008000]    26476 ms: Mark-Compact 263.3 (304.7) -> 263.1 (304.0) MB, pooled: 1 MB, 3.00 / 0.00 ms  (+ 4.7 ms in 0 steps since start of marking, biggest step 0.0 ms, walltime since start of marking 9 ms) (average mu = 1.000, current mu = 1.000) finalize incremental marking via task; GC in old space requested
\`\`\`

| Фрагмент | Что значит |
|---|---|
| \`Scavenge\` / \`Mark-Compact\` | Minor (new space) / Major (old space) сборка — часть 3 |
| \`263.3 (304.7) -> 263.1 (304.0) MB\` | heapUsed (heapTotal) **до → после**. Почти не изменилось = всё живое… либо всё достижимо (утечка!) |
| \`3.00 / 0.00 ms\` | первое число — длительность паузы (stop-the-world) в мс; для латентности смотри именно его |
| \`allocation failure\` (у Scavenge) | триггер: new space кончился — **не ошибка**, штатная причина Minor GC |
| \`GC in old space requested\` | триггер Major: рост old space |
| \`finalize incremental marking via task\`, \`N steps\`, \`walltime ... ms\` | работа Orinoco: разметка шла инкрементально/фоном, на паузе — только финал (часть 4) |

Что должно насторожить в трассе: пауза растёт от строки к строке; \`до → после\` всё время почти \`X -> X\`; Major-сборки становятся частыми. Это три симптома одного: **растёт живой набор**.

### Heap-снапшоты: «кто держит» — в Chrome DevTools

Метод — **три снапшота**:

1. \`node --inspect server.js\` → в Chrome открыть \`chrome://inspect\` → *Open dedicated DevTools for Node* → вкладка **Memory**.
2. Снапшот №1 (база). Погонять подозрительную нагрузку (например, 1000 запросов).
3. Снапшот №2. Нажать **🪣 Collect garbage** (принудительная сборка) — снапшот №3.
4. Открыть №3, переключить представление с *Summary* на **Comparison** (или «Objects allocated between 1 and 2»): всё, что осталось живым **после** принудительной сборки и **между** снапшотами, — кандидаты в утечку.

Декодер полей снапшота:

| Вижу | Что это | Как читать |
|---|---|---|
| \`Constructor\` = \`Object\`, \`Array\`, имя класса/функции | тип объекта | сортируй по **Retained Size**, ищи растущие в Comparison |
| \`(closure)\` | замыкания | утечка 6.4: маленькая запись держит большой контекст — раскрывай Retainers |
| \`(system)\` | внутренности V8 | обычно шум; тревожься только при гигантском росте |
| \`Shallow Size\` | сам объект, без детей | «сколько весит коробка» |
| **\`Retained Size\`** | освободилось бы, умри этот объект | **главная колонка**: «сколько держит этот держатель». Сортируй по ней |
| \`Distance\` | длина пути от корней | маленькая (1–3) = объект почти у корней: глобали/синглтоны — типичные держатели |
| **Retainers** (панель справа) | цепочка «кто держит кого» | читается **снизу вверх**: \`payload\` → \`request\` → \`onDone\` → \`listeners\` → \`bus\` → глобальный скоуп. Это и есть анатомия утечки из части 6.1 |

Смежные инструменты: **Allocation sampling** (кто *аллоцирует* — по стекам вызовов; ищем «кто создаёт», когда снапшот говорит «кто держит»); в проде — \`--trace-gc\` под нагрузкой и метрики \`process.memoryUsage()\` в мониторинг.

---

## Часть. Практикум (~20 минут)

Файлы лежат в [practicum/](practicum/). Нужен только Node (любая современная версия). Цифры у тебя будут другие (машина/версия), но **характер** вывода — тот же.

### Эксперимент 1. Утечка своими глазами (5 минут)

[leak.js](practicum/leak.js) — «сервер», подписывающийся на общий emitter на каждый запрос ([fix.js](practicum/fix.js) — тот же сценарий, но слушатель один):

\`\`\`bash
node leak.js      # ~30 секунд, потом сам выйдет; можно остановить Ctrl+C
\`\`\`

Что увидим (реальный вывод, Node 22, 10 секунд):

\`\`\`
MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 report:done listeners added ...
heapUsed:      13.0 MB   rss:      46.9 MB
heapUsed:      23.0 MB   rss:      57.9 MB
heapUsed:      32.5 MB   rss:      68.8 MB
...
heapUsed:     101.6 MB   rss:     140.3 MB
\`\`\`

Контраст — \`node fix.js\`: \`heapUsed\` стоит на 4.0 МБ. **Что понять:** десятикратная разница — не «GC устал», а одна лишняя вечная ссылка на запрос (механизм 6.1). Warning в первой строке — детектор той же проблемы.

### Эксперимент 2. Читаем трассу GC (5 минут)

\`\`\`bash
node --trace-gc leak.js
\`\`\`

Что увидим: \`Scavenge ... 3.8 (5.4) -> 3.7 (6.4) MB ... 0.29 ms ... allocation failure\` — и по мере роста утечки паузы растут (0.29 → 2.75 мс), а строки \`Mark-Compact 263.3 → 263.1 MB\` показывают: **полная сборка почти ничего не освобождает**. **Что понять:** GC безупречен и бессилен — всё достижимо (мантра); деградация пауз — ранний симптом утечки (часть 5.3).

### Эксперимент 3. Живой набор = heapUsed после полной сборки (5 минут)

[measure.js](practicum/measure.js) — держим ~50 МБ, отпускаем, принудительно собираем:

\`\`\`bash
node --expose-gc measure.js
\`\`\`

Реальный вывод:

\`\`\`
старт                  heapUsed:     3.1 MB | rss:    35.5 MB
после аллокаций        heapUsed:    53.3 MB | rss:    90.9 MB
после release + gc()   heapUsed:     3.8 MB | rss:    40.0 MB
\`\`\`

**Что понять:** (а) честный замер — только после \`global.gc()\`; без него цифры скачут на мусоре; (б) после \`release\` память вернулась — потому что ссылки умерли; в \`leak.js\` они не умирают, и в этом вся разница; (в) \`--expose-gc\` — для замеров, не для прода.

### Эксперимент 4. Снапшоты: найти держателя (10 минут, нужен Chrome)

1. \`node --inspect leak.js\` → \`chrome://inspect\` → DevTools → Memory.
2. Снапшот → подождать 20–30 с → Снапшот → 🪣 (принудительная сборка) → Снапшот.
3. В третьем снапшоте: сортировка по **Retained Size**, представление Comparison — увидишь растущие \`Object\`/\`(closure)\`; открой **Retainers** и прочитай снизу вверх цепочку: \`payload\` → \`request\` → \`onDone\` → \`listeners\` → \`bus\`. Это цепочка из части 6.1, найденная руками.

**Что понять:** снапшот не говорит «у тебя утечка» — он отвечает на вопрос «кто держит», а диагноз всегда один и тот же: живая ссылка на ненужное.

---

## Часть. Как это учить

**Три прохода.**
1. Сейчас — весь конспект подряд, с выполнением «Проверь себя» вслух (закрывай \`<details>\` ответом).
2. Через 1–2 дня — только «Проверь себя» + шпаргалка; где запнулся — перечитай только ту часть.
3. Через неделю — практикум целиком: трасса, снапшоты, Retainers — руками закрепляется то, что чтение не удерживает.

**Anki.** Каждый блок «Проверь себя» — готовая карточка. Могу собрать из этого конспекта колоду (\`.txt\` для импорта) — скажи, сделаю (скилл \`anki-tech-cards\`).

**Что реально спрашивают на собеседованиях** (по нарастанию):

- Чем стек отличается от кучи; что такое root set и достижимость. → части 0–2
- Какие сборщики в V8: Scavenge vs Mark-Compact; гипотеза о поколениях; что такое promotion. → часть 3
- Что такое stop-the-world; как Orinoco снижает паузы (incremental/concurrent/parallel, write barrier, три цвета). → часть 4
- Метрики памяти: rss vs heapUsed vs external; что такое \`--max-old-space-size\`; чем heap OOM отличается от OOMKilled. → части 1, «Цена»
- Как найти утечку в Node.js — расскажи метод трёх снапшотов и что такое Retained Size. → часть «Как проверить»
- Как замыкание/таймер/EventEmitter вызывают утечку; чем WeakMap отличается от Map и почему он не итерируемый. → части 6–7
- NestJS: почему singleton-провайдер — идеальный держатель; чем \`@OnEvent\` безопаснее \`emitter.on()\` в хендлере; почему утечка буферов из Multer не видна в heap-снапшоте. → часть 8

---

## Шпаргалка

| Вопрос | Короткий ответ | Часть |
|---|---|---|
| Когда объект умрёт? | Когда на него не останется пути по ссылкам от корней — и GC дойдёт до очередной сборки | 0, 2 |
| Почему пауза GC длинная? | Пропорциональна **живому** графу, не размеру кучи | 2, 4 |
| Зачем два поколения? | Большинство объектов умирает молодыми: young чистим часто и дёшево (копированием), old — редко и тщательно | 3 |
| Почему Minor такой быстрый? | Копирует только живое; мёртвых даже не обходит | 3 |
| Что делает Orinoco? | Размазывает Major-GC: incremental + concurrent + parallel → паузы в единицы мс | 4 |
| Утечка — это что? | Достижимое, но ненужное: забытая ссылка, не поломка GC | 5 |
| Топ-3 источника утечек? | Слушатель на общий emitter per-request; \`setInterval\` без clear; кэш/«логи» без предела | 6 |
| WeakMap когда? | «Метаданные, пока жив объект-ключ»; не итерируется, ключ — только объект | 7 |
| heapUsed растёт вечно — что это? | Смотри дно пилы после полной сборки; расти между сборками — норма | 5, «Как проверить» |
| heapUsed ровный, rss растёт? | external-память: Buffer'ы, стримы — heap-снапшот тут бесполезен | 1, «Грабли» |
| FATAL ERROR Reached heap limit? | Живой набор дорос до лимита кучи: ищи ссылку-держателя; \`--max-old-space-size\` — временное обезболивание | «Цена» |
| OOMKilled / 137? | Контейнер убил по rss: буферы или куча больше лимита контейнера — ставь лимит кучи ниже лимита контейнера | «Цена» |
| Утечка в Nest.js — где искать первым делом? | Поля singleton-сервисов (Map/массивы без удаления), \`emitter.on()\` в хендлерах, \`SchedulerRegistry\` без \`deleteCronJob\`, реестры соединений в gateway'ях, \`file.buffer\` в очередях | 8 |

## TL;DR

1. **Мантра: GC собирает недостижимое, а не ненужное.** Утечка в Node.js — это не «утекло», это «держишь»: живая ссылка на ненужный граф.
2. Куча V8 — зоны: new space (мелкие свежие), old space (долгоживущие; её лимит = \`--max-old-space-size\`), large object space (габариты), плюс внешняя память Buffer'ов, на которую лимит кучи не действует.
3. Поколения существуют, потому что большинство объектов умирает молодыми: Scavenge копирует только живое (пауза — доли мс), пережил две уборки — переезжает в old space.
4. Major GC — Mark-Sweep-Compact: пометить достижимое от корней, вымести, уплотнить. Пауза пропорциональна живому графу, не куче.
5. Orinoco прячет паузы: разметка инкрементальна и конкурентна (write barrier + три цвета), финал — параллельно. На куче 263 МБ пауза полной сборки — 3 мс (реально).
6. Диагноз утечки — дно пилы ползёт вверх, Major-сборки освобождают \`X -> X\`. Лечение — всегда найти держателя: три снапшота + Retainers; типовые держатели — emitter-слушатели, таймеры, кэши без лимита, замыкания.
7. **Утечка — не сбой GC, это твоя ссылка.** Чини ссылки, а не «настраивай сборщик» — и различай heap OOM (134) от контейнерного OOMKilled (137).

---

## Глоссарий

- **Куча (heap)** — зона памяти для объектов, живущих дольше вызова функции; убирается GC.
- **Стек (stack)** — зона кадров вызовов; освобождается автоматически (LIFO).
- **Корни (root set)** — отправные точки GC: глобалы, активные локальные переменные, структуры V8.
- **Достижимость (reachability)** — существование пути от корней до объекта по ссылкам; единственный критерий «живости».
- **New/old space, semi-space** — зоны V8-кучи: молодые объекты и два равных полу-пространства для копирующей уборки.
- **Promotion** — перевод объекта из new space в old space после выживания.
- **Scavenge (Minor GC)** — копирующая сборка new space; платит за живое.
- **Mark-Sweep-Compact (Major GC)** — разметка достижимого, выметание недостижимого, уплотнение от фрагментации.
- **Stop-the-world (пауза)** — остановка JS на время фаз GC.
- **Orinoco; incremental/concurrent/parallel** — режимы V8: по шагам между тактами JS / фоновым потоком / несколькими потоками на паузе.
- **Write barrier** — обязанность JS докладывать GC об изменении ссылок во время фоновой разметки.
- **Три цвета (tri-color)** — белый (не найден), серый (дети не осмотрены), чёрный (готово).
- **Живой набор (live set)** — heapUsed сразу после полной сборки; его рост между сборками — симптом утечки.
- **Shallow/Retained Size** — вес самого объекта / сколько памяти освободилось бы с его смертью.
- **Retainers** — цепочка «кто держит» в heap-снапшоте.
- **Ephemeron** — семантика WeakMap: запись жива, пока жив ключ.
- **OOM (heap/контейнерный)** — \`FATAL ERROR ... JavaScript heap out of memory\` (лимит V8-кучи) vs \`OOMKilled\` (лимит памяти процесса у ОС).
`,Xu=`# Индексы в БД — полный учебный конспект

> **Как читать:** каждая часть построена по схеме
> **Интуиция → Как работает внутри → Когда использовать → Когда НЕ использовать → Проверь себя.**
>
> Части 1–5 — виды индексов **по структуре** (B-tree, Hash, GIN, GiST, BRIN).
> Части 6–7 — виды **по логике** (кластерный, составной, покрывающий, частичный…).

---

## Часть 0. Фундамент

### 0.1. Что такое индекс — и что из этого следует

**Индекс — это отдельная структура данных, в которой СУБД хранит копию значений колонки в отсортированном/специальном виде + указатели на строки таблицы.**

Из определения следуют 4 вещи, которые надо прочувствовать:

1. **Отдельная структура** — таблица и индекс живут независимо. Индекс можно создать и удалить, данные не изменятся.
2. **Копия** — значения колонок дублируются → индекс занимает место на диске.
3. **СУБД обновляет его сама** — на каждый INSERT/UPDATE/DELETE она обязана поправить все индексы → запись замедляется.
4. **Результат запроса не меняется** — индекс влияет только на скорость. Удали все индексы — запросы вернут то же самое, только медленнее.

**Аналогия:** предметный указатель в конце учебника: «слово → страница». Без него слово «транзакция» ищется перелистыванием всех 800 страниц. С ним — открыл и готово.

### 0.2. Зачем: O(n) → O(log n)

Без индекса БД делает **Full Table Scan** (в PostgreSQL — Seq Scan): читает *каждую* строку и проверяет условие.

| Строк | Full scan | B-tree индекс |
|---|---|---|
| 10 000 | 10 000 проверок | ~14 шагов |
| 10 000 000 | 10 000 000 проверок | ~23 шага |
| 1 000 000 000 | 1 млрд проверок | ~30 шагов |

Индекс ускоряет: \`WHERE\`, \`JOIN\`, \`ORDER BY\` / \`GROUP BY\`, \`MIN()\` / \`MAX()\`, проверку уникальности.

### 0.3. Главный трейд-офф (запомни как мантру)

> **Индекс — это предоплата: ты замедляешь КАЖДУЮ запись, чтобы ускорить НЕКОТОРЫЕ чтения.**

Весь навык работы с индексами — понимать, когда сделка выгодна:
- «читаем часто, пишем редко» (каталог, лента, профили) → индексируем щедро;
- «пишем потоком, читаем редко» (логи, метрики, события) → индексируем минимально и осознанно.

---

## Часть 1. B-tree — индекс по умолчанию

**Это 90%+ всех индексов в мире.** Когда пишешь просто \`CREATE INDEX\` — получится он.

### 1.1. Интуиция

Бинарный поиск по отсортированному массиву — «угадай число за 7 попыток». Но данные лежат на диске, а диск читает большими кусками (страницами по 8 КБ). Поэтому сортированное «хранилище» нарезали на страницы и связали в дерево: каждая страница — узел с сотнями ключей и ссылками на следующие страницы.

### 1.2. Как устроен

\`\`\`
корень           [ 35 | 70 ]                    ← узел = страница диска
                ↙      |       ↘
уровень 2   [10|20|30] [40|50|60] [80|90]      ← в узле — отсортированные ключи
              ...  ...   ...                   «куда идти дальше»
листья:     сами значения + указатели на строки таблицы
            ⇄ ⇄ ⇄  листья сцеплены в двусвязный список
\`\`\`

- В **листьях** — значения ключа + указатель на строку (в PostgreSQL — \`ctid\`, то есть «страница №, слот №»; в MySQL InnoDB — PK строки).
- Узел широкий (сотни ключей на страницу), поэтому дерево **неглубокое**: 3–4 уровня хватает на десятки миллионов строк. 300 ключей на страницу → 300³ = 27 млн листьев на 3 уровнях.
- Все листья на одной глубине (дерево **сбалансированное**) → время поиска стабильное, не зависит от данных.

### 1.3. Пошаговый пример: \`WHERE id = 42\`

1. Корень \`[35 | 70]\`: 42 ≥ 35 и 42 < 70 → идём в среднего ребёнка.
2. Узел \`[40 | 50 | 60]\`: 42 ≥ 40 и 42 < 50 → идём в лист между 40 и 50.
3. В листе находим 42 → читаем указатель на строку → прыжок в таблицу → готово.

**3 чтения страниц вместо всей таблицы.** При этом корень и верхние уровни почти всегда уже в кэше RAM.

### 1.4. Почему диапазоны и ORDER BY «бесплатны»

Листья сцеплены в список, и всё отсортировано — отсюда:

- \`BETWEEN 42 AND 47\`: нашли 42 в листе → просто идём по цепочке листов вправо: 43, 44… 47. Без возвратов наверх.
- \`ORDER BY id\`: данные уже в порядке → БД не сортирует ничего.
- \`MIN()\` / \`MAX()\`: это просто самый левый / правый лист.
- \`LIKE 'abc%'\`: строки лежат лексикографически → все начинающиеся на \`abc\` — это сплошной диапазон \`[abc, abd)\`. А вот \`LIKE '%abc'\` — диапазона нет: начало строк разное, порядок не помогает.

### 1.5. Что происходит при вставке (page split)

Страница переполнилась → СУБД раскалывает её на две (пополам), а родителю добавляет новый ключ-разделитель. Высота дерева растёт редко и на один уровень сразу для всех листьев — поэтому баланс не нарушается.

### 1.6. Умеет / не умеет

| Умеет | Не умеет |
|---|---|
| \`=\`, \`<\`, \`>\`, \`BETWEEN\`, \`IN\` | \`LIKE '%abc'\` / \`'%abc%'\` (решение — pg_trgm, часть 4) |
| \`ORDER BY\`, \`MIN\`, \`MAX\` | поиск *внутри* JSON / массивов (решение — GIN, часть 3) |
| \`LIKE 'abc%'\` (префикс) | гео-данные, диапазоны-интервалы (решение — GiST, часть 4) |
| уникальность (\`UNIQUE\`, \`PK\`) | нечеткий поиск («похожие слова») |

### 1.7. Когда использовать

Всегда, если нет специальной причины выбрать другое. Сомневаешься — B-tree.

### 1.8. Проверь себя

1. Почему узлы B-tree широкие, а дерево неглубокое? (подсказка: как диск читает данные?)
2. Почему \`LIKE 'abc%'\` использует индекс, а \`LIKE '%abc'\` — нет?
3. Что делает СУБД, когда листовая страница переполняется?

<details>
<summary>Ответы</summary>

1. Диск читает страницами по 8 КБ — за одно чтение выгодно получить максимум информации. Поэтому в один узел пакуют сотни ключей → 3–4 уровня хватает на миллионы строк.
2. В индексе строки отсортированы с начала: все на \`abc\` идут подряд → это диапазон. У \`%abc\` начало произвольное → подходящие строки размазаны по всему индексу.
3. Раскалывает её пополам (page split) и добавляет разделитель в родителя. Дерево остаётся сбалансированным.

</details>

---

## Часть 2. Hash-индекс

### 2.1. Интуиция

B-tree ищет перебором «влево-вправо» по отсортированным данным. Hash говорит: **«не ищи — вычисли номер ячейки и загляни туда»**.

\`\`\`
номер ячейки = hash(ключ) % количество_ячеек
\`\`\`

Как почтовые ячейки в подъезде: знаешь № квартиры → сразу знаешь ячейку. Никакого просмотра.

### 2.2. Как работает

\`\`\`
hash('ivan@mail.com') → 7 381 294 → 7 381 294 % 8 = корзина 6

Корзина 6:  [ 'ivan@mail.com' → строка 102 ]
            [ 'olga@x.com'    → строка 99  ]   ← коллизия: цепочка внутри корзины
\`\`\`

1. По ключу вычисляем hash → сразу узнаём корзину.
2. Внутри корзины короткий список (коллизии неизбежны: разные ключи → тот же номер корзины).
3. Достаём указатель на строку → прыжок в таблицу.

Поиск — **O(1)** в среднем: даже быстрее, чем O(log n) у B-tree.

### 2.3. Почему ТОЛЬКО равенство \`=\`

Hash **уничтожает порядок**: hash(42) и hash(43) попадают в совершенно разные корзины. Соседние по значению ключи не «рядом». Следствия:

- \`BETWEEN 42 AND 47\` → придётся проверить **все** корзины → индекс бессмыслен.
- \`ORDER BY\` невозможен — данные не упорядочены.
- \`LIKE\`, диапазоны, сравнения — всё мимо.

### 2.4. Где встречается на практике

- **PostgreSQL:** \`CREATE INDEX ... USING hash\` — создаётся вручную, нужен редко (B-tree по равенству почти так же быстр, но универсальнее).
- **MySQL InnoDB: adaptive hash index** — СУБД **сама**, автоматически строит hash-таблицу в памяти поверх B-tree для «горячих» страниц. Ничего делать не надо — просто знай, что это существует.
- **Hash Join / Hash Aggregate** в планировщике — та же идея, но это временная структура в памяти на время запроса, а не хранимый индекс.

### 2.5. Когда использовать осознанно

- Точный поиск по **очень длинным ключам** (URL, токены, хэши): сравнивать строки по 500 символов дорого, а hash всегда короткий.
- Чаще всего — не использовать: B-tree закрывает 99% случаев.

### 2.6. Проверь себя

1. Почему hash-индекс не умеет \`BETWEEN\` и \`ORDER BY\`?
2. Что такое коллизия и как индекс с ней справляется?

<details>
<summary>Ответы</summary>

1. Hash перемешивает значения: близкие по значению ключи попадают в случайные корзины. Порядок теряется, значит диапазоны и сортировка невозможны.
2. Два разных ключа дают один номер корзины. Внутри корзины записи лежат коротким списком, который просто просматривают.

</details>

---

## Часть 3. GIN — инвертированный индекс

### 3.1. Интуиция

Обычный индекс отвечает на вопрос **«строка → какие у неё значения»**.
Инвертированный переворачивает стрелку: **«значение → в каких строках оно встречается»**.

Это указатель в конце книги: «слово "транзакция" — страницы 42, 87, 130». Именно так работают поисковые движки.

### 3.2. Как работает

Таблица \`articles\` с колонкой \`tags\` (массив):

\`\`\`
id | tags
1  | {node, sql}
2  | {node, docker}
3  | {go, sql}
4  | {node, go}
\`\`\`

GIN строит **разбор всех значений и список строк**:

\`\`\`
'docker' → [2]
'go'     → [3, 4]
'node'   → [1, 2, 4]
'sql'    → [1, 3]
\`\`\`

Запрос \`WHERE tags @> ARRAY['node']\`:
- **С GIN:** смотрим 'node' → сразу \`[1, 2, 4]\`. Готово.
- **Без GIN:** разобрать массив в КАЖДОЙ строке таблицы и проверить каждую.

### 3.3. Где применяется

**1. Массивы** (\`text[]\`, \`int[]\`): операторы \`@>\` (содержит), \`&&\` (пересекается).

**2. JSONB** — главная рабочая лошадка GIN:
\`\`\`sql
WHERE payload @> '{"city": "Москва", "premium": true}'
\`\`\`
GIN разбирает jsonb на пути и значения (\`city → Москва\`, \`premium → true\`, …) и индексирует каждое. Поиск «внутри документа» становится мгновенным.

**3. Полнотекстовый поиск:**
\`\`\`sql
-- tsvector — «слова документа» (лексемы), без предлогов/окончаний
WHERE tsv @@ to_tsquery('индекс & база')
\`\`\`
GIN хранит лексемы → строки. Так работает «поиск как в Яндексе» внутри PostgreSQL.

**4. Триграммы (pg_trgm)** — разбивает слово на тройки букв («индекс» → инд, нде, дек, ксе) и строит GIN по ним → ускоряет даже \`LIKE '%abc%'\`.

### 3.4. Цена

- **Вставка дорогая**: один jsonb с 30 ключами → 30 записей в индексе; массив из 10 тегов → 10 записей.
- Индекс **большой**.
- Зато поиск очень быстрый.

→ Идеален для «**читаем часто, пишем редко**» (каталоги, статьи, документы).

### 3.5. Когда использовать

- jsonb-колонка, по которой ищут по содержимому;
- поиск по тегам/массивам;
- полнотекстовый поиск;
- \`LIKE '%...%'\` через pg_trgm.

### 3.6. Проверь себя

1. Что именно «перевёрнуто» в инвертированном индексе по сравнению с обычным?
2. Почему GIN ускоряет поиск, но тормозит вставку?

<details>
<summary>Ответы</summary>

1. Направление «строка → значение» становится «значение → список строк». Как указатель книги: не «на странице 42 какие слова», а «слово встречается на страницах 42, 87».
2. Одна строка может породить много записей в индексе (каждый элемент массива / каждый ключ jsonb / каждое слово) — всё это надо записать при INSERT/UPDATE.

</details>

---

## Часть 4. GiST

### 4.1. Интуиция

B-tree требует, чтобы данные можно было сравнить: «меньше или больше?». А как сравнить два круга? Два интервала дат? «Больше» не подходит.

**GiST** (Generalized Search Tree) — это не готовый индекс, а **рамка/конструктор**: каждый тип данных приносит свои операции — «пересекается?», «лежит внутри?», «насколько близко?». Дерево одно и то же, логика сравнения — плагин.

### 4.2. Как работает (на геометрии)

Каждый узел хранит не ключ, а **охватывающий прямоугольник** (bounding box) — минимальный прямоугольник, в который влезает всё поддерево:

\`\`\`
Ищем: объекты, пересекающие область X.

Область X не пересекает охват левого поддерева?
   → выкидываем ВСЁ левое поддерево одной проверкой.
Пересекает охват правого?
   → спускаемся глубже и проверяем детей.
\`\`\`

Одна дешёвая проверка отсекает огромное поддерево — тот же принцип «разделяй и властвуй», что у B-tree, но для «нечисловых» данных.

### 4.3. Где применяется

**1. Гео-данные (PostGIS):** «найти все точки в радиусе 1 км», «все районы, пересекающие полигон».

**2. Диапазоны** (\`daterange\`, \`int4range\`, \`tstzrange\`):
\`\`\`sql
CREATE TABLE vacation (
  employee_id int,
  period daterange,
  EXCLUDE USING gist (period WITH &&)   -- СУБД запретит пересекающиеся отпуска!
);
\`\`\`

**3. Ближайшие соседи (KNN):** «10 ближайших кафе»:
\`\`\`sql
SELECT * FROM places
ORDER BY location <-> $point   -- «расстояние до», GiST умеет сортировать по нему
LIMIT 10;
\`\`\`

**4. pg_trgm** — нечеткий поиск: «похожие на …» строки, поиск с опечатками.

### 4.4. GIN vs GiST (частый вопрос)

| | GIN | GiST |
|---|---|---|
| Поиск | быстрее | медленнее |
| Вставка/обновление | медленнее | быстрее |
| Гео, диапазоны, KNN | не умеет | умеет |
| Полнотекст | стандартный выбор | если данные часто обновляются |

### 4.5. Проверь себя

1. Почему B-tree не подходит для «точки в радиусе 1 км»?
2. Таблица с полнотекстовым поиском активно обновляется — GIN или GiST?

<details>
<summary>Ответы</summary>

1. У точки/круга нет «больше/меньше» — B-tree не по чему сортировать. GiST заменяет сравнение на «пересекается/рядом».
2. GiST: обновления дешевле, а поиск чуть медленнее — приемлемая плата для write-heavy данных.

</details>

---

## Часть 5. BRIN

### 5.1. Интуиция

Не индексировать каждую строку — просто помнить **«диапазон значений на каждом участке таблицы»**.

Как таблички на этажах торгового центра: «2 этаж — магазины 20–39». Ищешь магазин №33 → сразу идёшь на 2 этаж, не обходя весь ТЦ. Грубая навигация вместо точной — зато почти ничего не стоит.

### 5.2. Как работает

PostgreSQL хранит таблицу страницами по 8 КБ. BRIN (Block Range INdex) разбивает страницы на группы (по умолчанию 128 страниц) и запоминает **min и max** значения колонки в каждой группе:

\`\`\`
Страницы   1–128:  created_at от 2026-01-01 до 2026-01-14
Страницы 129–256:  created_at от 2026-01-14 до 2026-01-27
Страницы 257–384:  created_at от 2026-01-27 до 2026-02-09
...

Запрос: WHERE created_at BETWEEN '2026-03-01' AND '2026-03-02'
→ подходит только ~9-я группа страниц → читаем только её.
\`\`\`

### 5.3. Цена и главное ограничение

- **Размер — килобайты** вместо гигабайт. Индекс на миллиард строк — десятки КБ. B-tree на те же данные — гигабайты.
- Точность грубая: внутри группы строки всё равно перебираем (но это уже маленький объём).
- ⚠️ **Работает только если физический порядок строк коррелирует со значением.** Логи с \`created_at\` — идеально: новые записи всегда в конце таблицы, и диапазоны не перекрываются. Если данные перемешаны (random) — каждая группа покрывает весь диапазон → индекс бесполезен.

### 5.4. Когда использовать

- Огромные append-only таблицы: **логи, события, метрики** (сотни миллионов — миллиарды строк).
- Фильтрация по времени / монотонному id.
- Когда B-tree слишком велик или слишком долго строится.

### 5.5. Проверь себя

1. Почему BRIN в тысячи раз меньше B-tree?
2. В таблицу логов пишут из 5 сервисов вразнобой — \`created_at\` сильно перемешан. Поможет ли BRIN?

<details>
<summary>Ответы</summary>

1. BRIN хранит 2 числа (min/max) на 128 страниц (≈1 МБ данных), а не запись на каждую строку.
2. Скорее нет: у каждой группы min/max почти на весь диапазон → запросу «подходит» почти всё → отсекать нечего.

</details>

---

## Часть 6. Кластерный vs некластерный

Это различие **архитектур** между MySQL и PostgreSQL, и оно объясняет несколько «магических» правил из интернетов.

### 6.1. Некластерный (PostgreSQL)

Таблица — «куча» (heap): строки лежат в порядке вставки. Индексы — отдельные деревья, в листьях — указатель на место в куче:

\`\`\`
email-индекс:  'a@x.com' → (страница 42, слот 3)

Поиск: 1 прыжок — сразу из индекса в таблицу.
\`\`\`

### 6.2. Кластерный (MySQL / InnoDB)

Таблица **сама является B+деревом по primary key**: строки физически лежат в листьях этого дерева в порядке PK.
Все остальные индексы в листьях хранят не указатель, а **PK строки**:

\`\`\`
email-индекс:  'a@x.com' → PK = 17

Поиск по email:
  (1) спуск по email-дереву      → узнали PK = 17
  (2) спуск по PK-дереву         → достали строку
\`\`\`

**Два прыжка** (это называют lookup / «обратный заход»).

### 6.3. Следствия для практики

1. **В MySQL PK должен быть коротким.** Он «вшит» в каждый вторичный индекс таблицы. \`INT\` — 4 байта, \`UUID\` — 36 байт: замени PK и все индексы раздуются в ~9 раз.
2. **PK лучше монотонный** (\`AUTO_INCREMENT\`): новые строки всегда попадают в правый край дерева — дешёвая вставка. Random UUID разбрасывает вставки по всему дереву → постоянные page split → медленные INSERT'ы. (Если UUID очень нужен — бери UUIDv7 или ULID: они монотонные.)
3. Бонус кластерности: строки с близкими PK лежат **физически рядом** → диапазоны и \`ORDER BY pk LIMIT\` читают последовательные страницы диска — это быстро.
4. В PostgreSQL PK — обычный некластерный индекс, поэтому UUID там не так больно (но место в индексах всё равно ест).

### 6.4. Проверь себя

1. Сколько «прыжков» делает запрос по вторичному индексу в InnoDB и почему?
2. Почему random UUID как PK убивает производительность INSERT в InnoDB?

<details>
<summary>Ответы</summary>

1. Два: вторичный индекс даёт только PK → надо ещё раз спуститься по кластерному дереву за строкой.
2. Строку надо вставить в середину дерева в случайном месте → постоянные раскалывания заполненных страниц и лишние чтения. Монотонный ключ — просто «дописать в хвост».

</details>

---

## Часть 7. Логические разновидности (всё это — поверх B-tree)

### 7.1. Составной (composite)

Индекс по нескольким колонкам — это **не** «два индекса сразу». Это **сортировка сначала по первой колонке, внутри неё — по второй** и т.д.

\`\`\`
Отсортировано по (last_name, first_name):

(Иванов, Алексей)  ←┐
(Иванов, Борис)     │  Ивановы идут сплошным блоком
(Иванов, Яна)      ←┘
(Петров, Анна)
(Петров, Мария)
(Сидоров, Иван)
\`\`\`

- \`WHERE last_name = 'Иванов'\` → сплошной блок → индекс работает ✔
- \`WHERE last_name = ? AND first_name = ?\` → блок внутри блока → работает ✔
- \`WHERE first_name = 'Анна'\` → «Анны» размазаны по всей таблице → **бесполезен** ✘

**Правило левого префикса:** составной индекс работает, только если условия затрагивают колонки **с начала индекса и без пропусков**.

**Правило «равенства вперёд, диапазон — в конец»:**

\`\`\`sql
-- Частый запрос: WHERE user_id = ? AND created_at > ?
CREATE INDEX ... (user_id, created_at);   -- ✔
CREATE INDEX ... (created_at, user_id);    -- ✘
\`\`\`

Почему: при \`(user_id, created_at)\` ты попадаешь в сплошной блок одного юзера, внутри которого даты уже отсортированы → вырезаешь диапазон внутри блока. При \`(created_at, user_id)\` диапазон дат идёт через **всех** юзеров вперемешку, и user_id приходится проверять у каждой встреченной записи.

### 7.2. Покрывающий (covering)

Если **все нужные запросу колонки уже есть в индексе** — БД вообще не ходит в таблицу:
- PostgreSQL: \`Index Only Scan\`
- MySQL: в плане видно \`Using index\`

\`\`\`sql
SELECT email, created_at FROM users WHERE email = 'x@y.com';

CREATE INDEX ... ON users(email) INCLUDE (created_at);  -- PG ≥ 11
-- (в MySQL — просто добавить колонку в конец составного индекса)
\`\`\`

Это **самый быстрый вид чтения**: таблица не трогается вообще. Минус: чем толще индекс, тем дороже обновлять.

### 7.3. Частичный (partial)

Индексируем не все строки, а подмножество:

\`\`\`sql
CREATE INDEX ... ON orders(user_id) WHERE status = 'paid';
\`\`\`

10 млн заказов, из них платных 3% → индекс в ~30 раз меньше (→ целиком влезает в кэш), а INSERT неплатных заказов вообще не трогает индекс. Планировщик подхватит его, когда \`WHERE\` запроса включает условие индекса.

### 7.4. По выражению (expression / functional)

Функция над колонкой ломает обычный индекс. Решение — индексировать **результат функции**:

\`\`\`sql
CREATE INDEX ... ON users(LOWER(email));

-- работает:    WHERE LOWER(email) = LOWER($1)
-- НЕ работает:  WHERE email = $1          ← выражение обязано совпадать точно
\`\`\`

### 7.5. Уникальный

\`UNIQUE\` и \`PRIMARY KEY\` — это тоже индексы (создаются автоматически). Уникальность проверяется через поиск по индексу перед записью.
\`NULL\` не равен \`NULL\`, поэтому в PostgreSQL/MySQL уникальный индекс допускает несколько NULL.

### 7.6. Foreign Key

⚠️ В PostgreSQL при создании \`REFERENCES\` индекс на колонку-FK **НЕ создаётся автоматически** (в MySQL — создаётся). Забытый индекс на FK = медленные \`JOIN\` и \`ON DELETE\`. Добавляй руками.

### 7.7. Проверь себя

1. Индекс \`(created_at, user_id)\` — воспользуется ли им запрос \`WHERE user_id = 42\`?
2. Запрос \`WHERE user_id = 42 AND created_at > X\`: в каком порядке создавать индекс?
3. Что такое Index Only Scan и при каких условиях он возможен?

<details>
<summary>Ответы</summary>

1. Нет: user_id — вторая колонка, левого префикса нет.
2. \`(user_id, created_at)\`: равенство — вперёд, диапазон — в конец.
3. Ответ целиком достаётся из индекса, таблица не читается. Нужны все колонки запроса (SELECT + WHERE + ORDER BY) в индексе.

</details>

---

## Часть 8. Цена: за что платим

Каждый INSERT/UPDATE/DELETE обязан обновить **все** индексы таблицы:

- Таблица с 5 индексами → каждый INSERT пишет: 1 страница таблицы + до 5 страниц индексов, разбросанных по диску.
- UPDATE индексированной колонки = удалить + вставить запись в каждом затронутом индексе.
- Индексы занимают место (иногда больше самой таблицы).
- Старые версии записей «разбухают» → периодическое обслуживание (\`REINDEX\`).
- Планировщик может выбрать full scan — и часто это правильно (см. ниже).

> **Плохой индекс хуже отсутствия индекса:** замедляет запись, ест диск и ничего не даёт взамен.

---

## Часть 9. Грабли: когда индекс НЕ работает

1. **Функция над колонкой:**
   \`\`\`sql
   WHERE LOWER(email) = ...      -- обычный индекс по email бесполезен
   -- решение: индекс по выражению (7.4) или WHERE email = LOWER($1) на стороне приложения
   \`\`\`
2. **\`LIKE\` с подстановкой в начале:** \`LIKE '%abc'\` — мимо (см. 1.4). Решение: pg_trgm + GIN/GiST.
3. **Несовпадение типов** (MySQL): колонка-строка сравнивается с числом \`WHERE code = 123\` → неявное приведение → индекс не используется.
4. **Низкая селективность:** колонка \`is_active\` (2 значения). Если условие возвращает 50% строк — full scan честно дешевле, и планировщик прав. **Индекс имеет смысл, когда возвращается маленькая доля таблицы.**
5. **Нарушение левого префикса:** \`WHERE first_name = ?\` при индексе \`(last_name, first_name)\` — мимо (7.1).
6. **Устаревшая статистика:** планировщик решает «индекс или scan» по статистике. После массовых вставок запускай \`ANALYZE\` (PostgreSQL).

---

## Часть 10. EXPLAIN — как проверить самому

Не угадывай — смотри план:

\`\`\`sql
EXPLAIN ANALYZE SELECT * FROM users WHERE email = 'a@b.com';
\`\`\`

Декодер узлов плана:

| Узел | Что значит |
|---|---|
| \`Seq Scan\` | полное чтение таблицы. Плохо, если возвращается мало строк |
| \`Index Scan\` | индекс → прыжок в таблицу за каждой строкой |
| \`Index Only Scan\` | только индекс, таблица не читается (покрывающий) |
| \`Bitmap Index Scan\` → \`Bitmap Heap Scan\` | «сначала соберём карту подходящих строк, потом прочитаем страницы пачкой». Хорош, когда строк через индекс много, но не «всё» |
| \`Sort\` | сортировка — часто можно убрать индексом под ORDER BY |
| \`Nested Loop\` (с Seq Scan внутри) | JOIN без индекса на ключе соединения — красный флаг |

Также смотри оценку \`rows=\` (сколько строк ожидает планировщик) и при \`ANALYZE\` — фактическое время.

---

## Часть 11. Практикум — 15 минут на живой базе

Прочитанное без этого — «стеклянное» знание. Подними PostgreSQL и почувствуй разницу:

\`\`\`bash
docker run --name pg-learn -e POSTGRES_PASSWORD=pg -p 5432:5432 -d postgres:16
docker exec -it pg-learn psql -U postgres
\`\`\`

\`\`\`sql
-- 1 млн «заказов»
CREATE TABLE orders AS
SELECT g AS id,
       (random() * 99_999)::int AS user_id,
       now() - (g || ' seconds')::interval AS created_at
FROM generate_series(1, 1_000_000) AS g;

VACUUM ANALYZE orders;

-- ЭКСПЕРИМЕНТ 1: точный поиск без/с индексом
EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 555;   -- Seq Scan, ~50-100ms
CREATE INDEX idx_orders_user ON orders(user_id);
EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 555;   -- Index Scan, <1ms

-- ЭКСПЕРИМЕНТ 2: составной индекс
EXPLAIN ANALYZE SELECT * FROM orders
WHERE user_id = 555 AND created_at > now() - interval '1 day';  -- использует idx из эксп.1
CREATE INDEX idx_orders_user_created ON orders(user_id, created_at);
EXPLAIN ANALYZE SELECT * FROM orders
WHERE user_id = 555 AND created_at > now() - interval '1 day';  -- теперь точнее

-- ЭКСПЕРИМЕНТ 3: функция над колонкой (грабля №1)
EXPLAIN ANALYZE SELECT * FROM orders WHERE abs(user_id) = 555;  -- Seq Scan! индекс не работает

-- Посмотреть, какие индексы есть у таблицы:
SELECT indexname, indexdef FROM pg_indexes WHERE tablename = 'orders';
\`\`\`

---

## Часть 12. Как это учить

1. **Проход 1 (сейчас):** прочитай части 0–7, закрывая ответы «Проверь себя» и отвечая своими словами.
2. **Практикум (15 минут, часть 11):** пропусти через свои руки хотя бы эксперименты 1 и 3 — разница в 100 раз запоминается лучше любых таблиц.
3. **Проход 2 (через 1–2 дня):** части 8–10 — цена, грабли, EXPLAIN. Это закрепление.
4. **Повторение:** вопросы из «Проверь себя» идеально превращаются в Anki-карточки (могу сгенерировать — скажи).
5. На собеседовании на джуна спрашивают почти всегда одно и то же: **зачем индексы, почему замедляется запись, правило левого префикса, почему \`LIKE '%…'\` не работает**. Эти 4 пункта — must know.

---

## Шпаргалка (сводная — только ПОСЛЕ разбора выше)

| Индекс | Умеет | Не умеет | Типовое применение |
|---|---|---|---|
| **B-tree** | \`=\`, \`<\`, \`>\`, \`BETWEEN\`, \`ORDER BY\`, \`LIKE 'abc%'\` | \`%abc\`, внутри json/массивов | всё по умолчанию |
| **Hash** | только \`=\` | диапазоны, сортировку | длинные ключи, точный поиск |
| **GIN** | \`@>\`, \`&&\`, полнотекст, внутри jsonb/массивов | дешёвую вставку | jsonb, теги, поиск по тексту |
| **GiST** | гео, диапазоны, KNN, похожесть строк | скорость поиска как GIN | PostGIS, \`EXCLUDE\`, pg_trgm на write-heavy |
| **BRIN** | отсечение диапазонов, микроскопический размер | точность, перемешанные данные | логи/события по времени |
| Составной | несколько условий подряд | запрос не с первой колонки | \`WHERE a = ? AND b > ?\` |
| Покрывающий | вообще не читать таблицу | тонет при лишних колонках | горячие точечные запросы |
| Частичный | маленький и быстрый | только для своего подмножества | «активные» записи |
| По выражению | \`WHERE f(col) = ?\` | запрос без той же функции | \`LOWER(email)\` |

---

## TL;DR

1. Индекс = отдельная отсортированная копия данных для быстрого поиска; меняет O(n) на O(log n), не меняет результат.
2. B-tree — рабочая лошадка (равенства, диапазоны, сортировка, префиксный LIKE). Hash — только \`=\`. GIN — «значение → строки» для json/массивов/текста. GiST — гео/диапазоны/похожесть. BRIN — min/max по блокам для гигантских логов.
3. Плата: каждая запись дорожает, место на диске, правильный порядок колонок в составном индексе.
4. MySQL — кластерный PK (короткий и монотонный!), два прыжка по вторичному индексу; PG — куча и один прыжок, индекс на FK создаём руками.
5. Индекс не работает: функция над колонкой, \`LIKE '%…'\`, низкая селективность, нарушение левого префикса.
6. Правда — только в \`EXPLAIN ANALYZE\`. Не верь — проверяй.
`,Ju=`# Конспект: SQL-запросы с нуля

> Для того, кто разбирает существующую базу данных и хочет научиться писать запросы.
> Все примеры — на учебных таблицах \`users\` (пользователи) и \`orders\` (заказы).

---

## 1. Как устроена база данных

База данных (БД) — это набор **таблиц**. Таблица похожа на лист Excel:

- **столбцы (колонки)** — какие данные хранятся (например: \`id\`, \`name\`, \`email\`)
- **строки (записи)** — конкретные объекты (одна строка = один пользователь)

Пример таблицы \`users\`:

| id | name  | email             | age | city     |
|----|-------|-------------------|-----|----------|
| 1  | Анна  | anna@mail.ru      | 25  | Москва   |
| 2  | Борис | boris@gmail.com   | 34  | Казань   |
| 3  | Вика  | vika@yandex.ru    | 28  | Москва   |

**SQL** (Structured Query Language) — язык, на котором «разговаривают» с базой: просят показать данные, добавить, изменить, удалить.

Важно: SQL — это *декларативный* язык. Ты пишешь **ЧТО хочешь получить**, а не КАК это получить. БД сама решает, как найти данные.

---

## 2. Сначала изучаем структуру чужой БД

Когда открываешь незнакомую базу, действуй по шагам:

**Список всех таблиц в базе:**

\`\`\`sql
-- MySQL
SHOW TABLES;

-- PostgreSQL
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';

-- PostgreSQL (в консоли psql)
\\dt
\`\`\`

**Структура конкретной таблицы** (какие в ней столбцы и типы):

\`\`\`sql
-- MySQL
DESCRIBE users;

-- PostgreSQL (в консоли psql)
\\d users

-- Универсально (и MySQL, и PostgreSQL)
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'users';
\`\`\`

**Первые 10 строк, чтобы понять, что за данные лежат:**

\`\`\`sql
SELECT * FROM users LIMIT 10;
\`\`\`

С этого начинается разбор любой незнакомой таблицы: структура → первые строки → дальше уже осознанные запросы.

---

## 3. SELECT — главный запрос

\`SELECT\` = «покажи данные». Это 90% работы с БД.

### 3.1. Базовый синтаксис

\`\`\`sql
SELECT столбцы FROM таблица;
\`\`\`

Все строки, все столбцы (\`*\` = «всё»):

\`\`\`sql
SELECT * FROM users;
\`\`\`

Только нужные столбцы (порядок = как перечислишь):

\`\`\`sql
SELECT name, city FROM users;
\`\`\`

Переименовать столбец в результате (\`AS\` — псевдоним, необязательное слово):

\`\`\`sql
SELECT name AS имя, city AS город FROM users;
\`\`\`

### 3.2. Уникальные значения — DISTINCT

Показать города без повторов:

\`\`\`sql
SELECT DISTINCT city FROM users;
-- результат: Москва, Казань (один раз каждый)
\`\`\`

### 3.3. Ограничить количество строк — LIMIT

\`\`\`sql
SELECT * FROM users LIMIT 10;      -- первые 10 строк
\`\`\`

> Привычка писать \`LIMIT\` при изучении чужой БД спасёт тебя от ситуации, когда таблица с миллионом строк «подвешивает» твой инструмент.

---

## 4. WHERE — фильтрация строк

\`WHERE\` = «только те строки, где выполняется условие».

\`\`\`sql
SELECT * FROM users WHERE city = 'Москва';
\`\`\`

| Оператор | Значение | Пример |
|----------|----------|--------|
| \`=\` | равно | \`age = 25\` |
| \`<>\` или \`!=\` | не равно | \`city <> 'Москва'\` |
| \`>\` \`<\` \`>=\` \`<=\` | сравнение | \`age > 25\` |
| \`AND\` | и (оба условия) | \`age > 20 AND city = 'Москва'\` |
| \`OR\` | или (хотя бы одно) | \`city = 'Москва' OR city = 'Казань'\` |
| \`NOT\` | отрицание | \`NOT (age > 25)\` |

\`\`\`sql
SELECT * FROM users
WHERE age >= 25 AND city = 'Москва';
\`\`\`

### 4.1. Специальные условия

**IN** — значение из списка (короче, чем цепочка OR):

\`\`\`sql
SELECT * FROM users WHERE city IN ('Москва', 'Казань');
-- эквивалент: WHERE city = 'Москва' OR city = 'Казань'
\`\`\`

**BETWEEN** — диапазон (границы включаются):

\`\`\`sql
SELECT * FROM users WHERE age BETWEEN 25 AND 30;
-- эквивалент: WHERE age >= 25 AND age <= 30
\`\`\`

**LIKE** — поиск по шаблону (для текста):
- \`%\` — любое количество любых символов (в т.ч. ноль)
- \`_\` — ровно один любой символ

\`\`\`sql
SELECT * FROM users WHERE email LIKE '%gmail%';   -- содержит "gmail" где угодно
SELECT * FROM users WHERE name LIKE 'А%';        -- начинается на "А"
\`\`\`

**IS NULL / IS NOT NULL** — проверка на пустое значение.

> ⚠️ Для NULL нельзя писать \`= NULL\` — такое сравнение всегда «неизвестно». Только \`IS NULL\`!

\`\`\`sql
SELECT * FROM users WHERE city IS NULL;         -- город не указан
SELECT * FROM users WHERE city IS NOT NULL;     -- город указан
\`\`\`

### 4.2. Порядок логики

\`AND\` сильнее \`OR\` (как умножение сильнее сложения). Скобки — твой друг:

\`\`\`sql
WHERE (city = 'Москва' OR city = 'Казань') AND age > 25
\`\`\`

---

## 5. ORDER BY — сортировка

\`\`\`sql
SELECT * FROM users ORDER BY age;          -- по возрастанию (ASC — по умолчанию)
SELECT * FROM users ORDER BY age DESC;     -- по убыванию
SELECT * FROM users ORDER BY city, age DESC;  -- сначала по городу, внутри — по возрасту
\`\`\`

Можно комбинировать с WHERE (и это обычная практика):

\`\`\`sql
SELECT name, age FROM users
WHERE city = 'Москва'
ORDER BY age DESC
LIMIT 5;    -- 5 старших москвичей
\`\`\`

---

## 6. Агрегатные функции — считаем итоги

Функция принимает много строк → возвращает одно число:

| Функция | Что делает |
|---------|------------|
| \`COUNT(*)\` | количество строк |
| \`COUNT(city)\` | количество НЕпустых значений в столбце |
| \`SUM(x)\` | сумма |
| \`AVG(x)\` | среднее |
| \`MIN(x)\` / \`MAX(x)\` | минимум / максимум |

\`\`\`sql
SELECT COUNT(*) FROM users;         -- сколько всего пользователей
SELECT AVG(age) FROM users;         -- средний возраст
SELECT MAX(age) FROM users;         -- самый старший
\`\`\`

### 6.1. GROUP BY — итоги по группам

«Сколько пользователей в каждом городе?» — разбей строки на группы и посчитай каждую:

\`\`\`sql
SELECT city, COUNT(*) AS total
FROM users
GROUP BY city;
\`\`\`

| city   | total |
|--------|-------|
| Москва | 2     |
| Казань | 1     |

Логика: \`GROUP BY city\` сгруппировал строки по городу, \`COUNT(*)\` посчитал строки внутри каждой группы.

### 6.2. HAVING — фильтр ПОСЛЕ группировки

- [\`WHERE\`](#4-where-фильтрация-строк) фильтрует **строки до** группировки
- \`HAVING\` фильтрует **готовые группы** (обычно по агрегату)

\`\`\`sql
SELECT city, COUNT(*) AS total
FROM users
GROUP BY city
HAVING COUNT(*) > 1;    -- только города, где больше 1 пользователя
\`\`\`

---

## 7. JOIN — соединение таблиц

В нормальной БД данные разнесены по таблицам, и связаны они через **ключи**:

- **первичный ключ (primary key)** — уникальный ID строки (обычно \`id\`)
- **внешний ключ (foreign key)** — столбец, который указывает на \`id\` в другой таблице

Пример: таблица \`orders\` (заказы):

| id | user_id | amount |
|----|---------|--------|
| 1  | 1       | 500    |
| 2  | 1       | 1200   |
| 3  | 2       | 300    |

Здесь \`orders.user_id\` → \`users.id\`: «заказ принадлежит такому-то пользователю».

### 7.1. INNER JOIN — только совпадения

\`\`\`sql
SELECT users.name, orders.amount
FROM orders
INNER JOIN users ON orders.user_id = users.id;
\`\`\`

Результат: строки, где нашлась пара в обеих таблицах. Если у пользователя нет заказов — он в результат **не попадёт**.

### 7.2. LEFT JOIN — все строки слева

\`\`\`sql
SELECT users.name, orders.amount
FROM users
LEFT JOIN orders ON users.id = orders.user_id;
\`\`\`

Результат: **ВСЕ пользователи**; у кого нет заказов — \`amount\` будет \`NULL\`.

Это самый частый JOIN на практике.

### 7.3. Кратко о остальных

- \`RIGHT JOIN\` — все строки правой таблицы (зеркально LEFT)
- \`FULL JOIN\` — все строки из обеих таблиц (без пары — NULL)

### 7.4. Псевдонимы таблиц — короткие имена

\`\`\`sql
SELECT u.name, o.amount
FROM users u
LEFT JOIN orders o ON u.id = o.user_id;
\`\`\`

\`u\` и \`o\` — псевдонимы (\`users AS u\`, слово \`AS\` обычно опускают). Так JOIN'ы пишут почти всегда.

---

## 8. Полезное: вычисления в SELECT и NULL

Арифметика прямо в запросе:

\`\`\`sql
SELECT name, age, age * 365 AS days FROM users;
\`\`\`

Условное значение — \`CASE\` (switch/if внутри SQL):

\`\`\`sql
SELECT name,
       CASE
         WHEN age < 30 THEN 'молодой'
         ELSE 'взрослый'
       END AS группа
FROM users;
\`\`\`

Работа с NULL: \`NULL\` — «неизвестно/пусто», и любые вычисления с ним дают NULL. Есть удобные функции:

\`\`\`sql
COALESCE(city, 'город не указан')   -- подставь значение, если NULL (все БД)
IFNULL(city, '—')                   -- то же в MySQL
\`\`\`

---

## 9. Изменение данных: INSERT, UPDATE, DELETE

> ⚠️ **Сначала тренируйся на тестовой базе или транзакциях.** Эти запросы меняют данные, и «назад» без бэкапа не откатить.

### 9.1. INSERT — добавить строку

\`\`\`sql
INSERT INTO users (name, email, age, city)
VALUES ('Гоша', 'gosha@mail.ru', 30, 'Тверь');
\`\`\`

### 9.2. UPDATE — изменить строки

\`\`\`sql
UPDATE users
SET city = 'Сочи'
WHERE id = 2;
\`\`\`

> 🚨 **UPDATE без WHERE изменит ВСЕ строки таблицы.** Всегда сначала проверь: напиши \`SELECT * FROM users WHERE ...\` с тем же условием, посмотри, что затронется, и только потом запускай UPDATE с этим условием.

### 9.3. DELETE — удалить строки

\`\`\`sql
DELETE FROM users WHERE id = 5;
\`\`\`

> 🚨 **DELETE без WHERE удалит ВСЕ строки таблицы.** То же правило: сначала SELECT с этим WHERE.

### 9.4. Страховка — транзакция (если БД поддерживает)

\`\`\`sql
BEGIN;                                -- начало
UPDATE users SET city = 'Сочи' WHERE id = 2;
SELECT * FROM users WHERE id = 2;    -- проверяем
COMMIT;                               -- всё хорошо → фиксируем
-- или ROLLBACK;                       -- что-то не так → откатили изменения
\`\`\`

---

## 10. Порядок написания vs порядок выполнения

Важно понимать: SQL **пишется** в одном порядке, а **выполняется** логически в другом.

| Порядок написания | Логический порядок выполнения |
|---|---|
| 1. \`SELECT\` | 1. \`FROM\` (берём таблицу) |
| 2. \`FROM\` | 2. \`JOIN\` (склеиваем) |
| 3. \`JOIN ... ON\` | 3. \`WHERE\` (фильтруем строки) |
| 4. \`WHERE\` | 4. \`GROUP BY\` (группируем) |
| 5. \`GROUP BY\` | 5. \`HAVING\` (фильтруем группы) |
| 6. \`HAVING\` | 6. \`SELECT\` (выбираем столбцы/считаем) |
| 7. \`ORDER BY\` | 7. \`ORDER BY\` (сортируем) |
| 8. \`LIMIT\` | 8. \`LIMIT\` (обрезаем) |

Отсюда объяснение частой ошибки новичка:

\`\`\`sql
-- ❌ НЕЛЬЗЯ использовать псевдоним из SELECT в WHERE:
SELECT name, age * 365 AS days FROM users WHERE days > 10000;  -- ошибка!
-- ✅ WHERE выполняется ДО SELECT, поэтому:
SELECT name, age * 365 AS days FROM users WHERE age * 365 > 10000;
\`\`\`

(А вот в \`ORDER BY\` псевдоним использовать **можно** — сортировка выполняется после SELECT.)

---

## 11. Шаблон построения любого запроса

Когда нужно что-то достать из БД, отвечай себе на 4 вопроса и подставляй секции:

1. **Откуда данные?** → \`FROM\` (+ \`JOIN\`, если несколько таблиц)
2. **Какие строки нужны?** → \`WHERE\`
3. **Нужны ли итоги по группам?** → \`GROUP BY\` + \`HAVING\`
4. **Как показать?** → \`SELECT\`, \`ORDER BY\`, \`LIMIT\`

Пример: «10 самых крупных заказов Анны»:

\`\`\`sql
SELECT o.id, o.amount, u.name          -- 4. что показываем
FROM orders o                          -- 1. откуда
JOIN users u ON u.id = o.user_id       -- 1. присоединяем пользователей
WHERE u.name = 'Анна'                  -- 2. какие строки
ORDER BY o.amount DESC                 -- 4. сортировка
LIMIT 10;                              -- 4. топ-10
\`\`\`

---

## 12. Типичные ошибки новичка

| Ошибка | Как правильно |
|---|---|
| \`WHERE city = NULL\` | \`WHERE city IS NULL\` |
| \`UPDATE/DELETE\` без \`WHERE\` | Сначала SELECT с тем же условием, потом менять |
| \`SELECT *\` на огромной таблице | Всегда \`LIMIT\` при изучении |
| Псевдоним из SELECT внутри WHERE | Повтори выражение или используй подзапрос (почему — см. [порядок выполнения](#10-порядок-написания-vs-порядок-выполнения)) |
| Кавычки: числа без, строки — с одинарными | \`age = 25\`, \`name = 'Анна'\` |
| Забыл, что [LEFT JOIN](#72-left-join-все-строки-слева) даёт NULL там, где пары нет | Проверяй через \`IS NULL\`, если нужно «у кого нет пары» |

Классический приём «найти, у чего НЕТ пары» (анти-JOIN):

\`\`\`sql
-- пользователи без заказов:
SELECT u.name
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.id IS NULL;
\`\`\`

---

## 13. Что учить дальше

1. **Подзапросы** — SELECT внутри SELECT:
   \`\`\`sql
   SELECT name FROM users
   WHERE id IN (SELECT user_id FROM orders WHERE amount > 1000);
   \`\`\`
   (\`IN\` — из раздела [«Специальные условия»](#41-специальные-условия))
2. **Индексы** — почему одни запросы быстрые, а другие тормозят. Разобрано в конспекте [«Индексы в базах данных»](#/backend/databases/db-indexes).
3. **Схема данных (ERD)** — как таблицы связаны; попроси у команды схему БД, это ускорит разбор в разы.
4. **EXPLAIN** — команда, показывающая, как БД выполнит твой запрос.
5. Диалекты: PostgreSQL и MySQL чуть различаются (функции, \`LIMIT\`), но 95% консппекта одинаково работает везде.

---

## 14. Шпаргалка

\`\`\`sql
-- показать всё
SELECT * FROM users;

-- фильтр + сортировка + лимит
SELECT name, age FROM users
WHERE age BETWEEN 20 AND 30 AND city IN ('Москва', 'Казань')
ORDER BY age DESC
LIMIT 10;

-- уникальные значения
SELECT DISTINCT city FROM users;

-- группировка с подсчётом
SELECT city, COUNT(*) AS total, AVG(age) AS avg_age
FROM users
GROUP BY city
HAVING COUNT(*) > 1
ORDER BY total DESC;

-- соединение таблиц
SELECT u.name, o.amount
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.amount > 500;

-- добавить / изменить / удалить
INSERT INTO users (name, age) VALUES ('Гоша', 30);
UPDATE users SET age = 31 WHERE name = 'Гоша';
DELETE FROM users WHERE id = 5;

-- посмотреть структуру (MySQL)
SHOW TABLES;
DESCRIBE users;
\`\`\`
`,Yu=`# Проценты: полный конспект

> Одна формула на все задачи: **Часть = Целое × p/100**. Всё остальное — это та же формула с разным неизвестным. Раздел 3 разбирает [13 типовых кейсов](#3-все-типовые-кейсы), раздел 4 — ловушки, раздел 5 — быстрый устный счёт.

---

## 1. Главная идея: одна формула на всё

Процент — это сотая часть. 1% = 1/100 = 0,01. «15%» — то же самое, что 0,15.

**Шаг ноль в любой задаче: переведи процент в число — раздели на 100.**

| Проценты | Как число |
| --- | --- |
| 1% | 0,01 |
| 5% | 0,05 |
| 15% | 0,15 |
| 50% | 0,5 |
| 100% | 1 |
| 120% | 1,2 |

Все задачи на проценты — это одна формула, в которой неизвестна то одна, то другая переменная:

> **Часть = Целое × (p / 100)**

Целое — это база, то, что принято за 100%. Из этой формулы получаются ещё две:

> **Целое = Часть ÷ (p / 100)** &nbsp;&nbsp;&nbsp; **p = (Часть ÷ Целое) × 100%**

Запоминать три формулы не нужно — достаточно первой и присказки из раздела 2.

## 2. Присказка и алгоритм на любой случай

Выучи две фразы — и решишь 95% задач.

**Присказка 1: «Целое знаю — умножаю. Целое ищу — делю».**

- Известно, от чего считаем (база) → умножаем базу на процент-число.
- База неизвестна, а известна часть → делим часть на процент-число.

**Присказка 2: «Что сравниваю — делю на то, с чем сравниваю»** (и умножаю на 100).

Это для вопросов «сколько процентов составляет…» и «на сколько процентов изменилось…». Сверху — то, о чём спрашивают, снизу — база.

**Как найти базу (то, что = 100%).** Она стоит после слов:

- «**от**» — 20% **от** зарплаты → база = зарплата;
- «**чем**» — на 10% больше, **чем** в прошлом году → база = прошлый год;
- «**было**», «**исходная**», «**старая**» — цена выросла с 80 до 100 → база = 80.

**Алгоритм из 4 шагов:**

1. Найди базу — что принимаем за 100%.
2. Переведи процент в число: \`p ÷ 100\`. Если «увеличить на p%» — бери \`1 + p/100\`, если «уменьшить на p%» — \`1 − p/100\`.
3. Пойми, что ищешь: часть, базу или процент.
4. Примени присказку: база известна → умножай; база неизвестна → дели; ищешь процент → \`что ÷ с чем × 100\`.

**Универсальный запасной способ — пропорция «крестиком».** Если запутался, всегда работает:

\`\`\`
База  →  100%
Часть →  x%
\`\`\`

Перемножаешь по диагонали известные числа и делишь на оставшееся:

> **x = Часть × 100 ÷ База**

Пример: 240 → 100%, 36 → x%: \`x = 36 × 100 ÷ 240 = 15%\`.

## 3. Все типовые кейсы

Каждый кейс — это та же формула «Часть = Целое × p/100», просто с разным неизвестным.

### Кейс 1. Найти процент от числа

*«Сколько будет 15% от 240?»* База известна → **умножаю**.

> \`240 × 0,15 = 36\`

### Кейс 2. Найти число по его проценту

*«36 — это 15% от какого числа?»* База неизвестна → **делю**.

> \`36 ÷ 0,15 = 240\`

### Кейс 3. Сколько процентов одно число составляет от другого

*«Какой процент составляет 36 от 240?»* «Что ÷ с чем × 100».

> \`(36 ÷ 240) × 100 = 15%\`

### Кейс 4. Увеличить число на p%

*«Цена 200, подняли на 15%. Сколько стало?»* Было 100%, стало 115% → умножаю на 1,15.

> \`200 × 1,15 = 230\`

### Кейс 5. Уменьшить число на p%

*«Цена 200, скидка 15%. Сколько платить?»* Было 100%, осталось 85% → умножаю на 0,85.

> \`200 × 0,85 = 170\`

Можно и в два шага (200 − 30 = 170), но через множитель быстрее и меньше ошибок.

### Кейс 6. На сколько процентов изменилось (рост или падение)

*«Было 80, стало 100. На сколько процентов выросло?»* База — то, что **было**.

> \`(стало − было) ÷ было × 100% = (100 − 80) ÷ 80 × 100% = 25%\`

Обратно: было 100, стало 80 → \`(80 − 100) ÷ 100 = −20%\`. Те же числа, но другой процент, потому что другая база. Минус в ответе означает падение.

### Кейс 7. На сколько процентов A больше / меньше B

*«Петя получает 60, Вася 50. На сколько процентов Петя получает больше Васи?»* База — то, что после «**чем**» (Вася).

> \`(60 − 50) ÷ 50 × 100% = 20%\`

А «на сколько Вася получает меньше Пети?» — база теперь Петя: \`10 ÷ 60 × 100 ≈ 16,7%\`.

### Кейс 8. Найти исходное число после изменения (обратная задача)

*«После скидки 20% товар стоит 400. Какой была цена?»* Исходная цена неизвестна → **делю** на множитель.

> \`400 ÷ 0,8 = 500\`

С ростом то же: *«После наценки 25% цена 1000. Сколько было?»* → \`1000 ÷ 1,25 = 800\`.

Жизненный пример: хочу на руки 43 500 при налоге 13%. Сколько должно быть до налога?
\`43 500 ÷ 0,87 = 50 000\`.

### Кейс 9. Несколько изменений подряд

Проценты подряд **не складываются — множители перемножаются.**

- «Цену подняли на 10%, потом снизили на 10%»: \`1,1 × 0,9 = 0,99\` → цена стала на 1% **ниже**, а не прежней.
- «Скидка 20%, а потом ещё 10% по карте»: \`0,8 × 0,9 = 0,72\` → итоговая скидка 28%, а не 30%.

### Кейс 10. Сложные проценты (вклады, кредиты, инфляция)

Каждый год процент начисляется на уже увеличенную сумму — это кейс 9, повторённый n раз.

> **S = S₀ × (1 + p/100)ⁿ**

*«100 000 под 10% годовых на 3 года»*: \`100 000 × 1,1³ = 100 000 × 1,331 = 133 100\`.
Если бы проценты были простые (каждый год 10% от начальной суммы), вышло бы 130 000.

### Кейс 11. Выделить налог (НДС) или процент, уже сидящий в сумме

*«Сумма 1200 уже включает налог 20%. Сколько налога?»* В сумме 120%, налог из них — 20%.

> **Налог = Сумма × p ÷ (100 + p)** = \`1200 × 20 ÷ 120 = 200\`

Сумма без налога: \`1200 ÷ 1,2 = 1000\` (это кейс 8). Частая ошибка: \`1200 × 0,2 = 240\` — так нельзя, база тут 1000, а не 1200.

### Кейс 12. Процентные пункты против процентов

*«Ставка выросла с 10% до 12%»*. Это рост на **2 процентных пункта** (простая разница), но на **20%** (\`2 ÷ 10 × 100\`, кейс 6). В новостях и банках путают постоянно — смотри, какое слово стоит.

### Кейс 13. Концентрация, доля в смеси

*«В 200 г раствора 15% соли. Сколько соли?»* Кейс 1: \`200 × 0,15 = 30 г\`.
Если долить 100 г воды, соли останется 30 г, а раствора станет 300 г → \`30 ÷ 300 × 100 = 10%\` (кейс 3).

## 4. Ловушки и частые ошибки

Почти все ошибки — это **неправильно выбранная база**. Перед расчётом всегда спроси себя: «от чего считаю?»

| Ловушка | Неправильно | Правильно |
| --- | --- | --- |
| Вернуть цену после скидки 20% (цена 400) | 400 + 20% = 480 | 400 ÷ 0,8 = 500 |
| +10%, потом −10% | Вернулись к началу | 1,1 × 0,9 = 0,99 → −1% |
| Скидки 20% и 10% подряд | Итого 30% | 0,8 × 0,9 = 0,72 → 28% |
| Рост с 80 до 100 | 20% (делим на 100) | 20 ÷ 80 = 25% (делим на «было») |
| Налог 20% внутри суммы 1200 | 1200 × 0,2 = 240 | 1200 × 20 ÷ 120 = 200 |
| Ставка с 10% до 12% | Выросла на 2% | На 2 п.п., или на 20% |
| Упало на 50%, потом выросло на 50% | Вернулось | 0,5 × 1,5 = 0,75 → −25% |

Проверка здравым смыслом: если цена упала, а потом вернулась к исходной, процент роста всегда **больше** процента падения (упало на 20% → чтобы вернуться, нужно +25%; упало на 50% → нужно +100%).

## 5. Быстрый счёт в уме

**Опорные точки — посчитай их, а дальше собирай нужный процент как из кубиков:**

- **10%** — сдвинь запятую на один знак влево: 10% от 370 = 37.
- **1%** — сдвинь на два знака: 1% от 370 = 3,7.
- **5%** — половина от 10%: 5% от 370 = 18,5.
- **50%** — половина, **25%** — четверть, **20%** — пятая часть.

**Собираем из кубиков:**

- 15% = 10% + 5%. От 60: 6 + 3 = **9**.
- 35% = 3 × 10% + 5%. От 60: 18 + 3 = **21**.
- 18% = 20% − 2%. От 250: 50 − 5 = **45**.
- 99% = 100% − 1%. От 400: 400 − 4 = **396**.

**Фокус с перестановкой:** x% от y = y% от x. Выбирай вариант, который легче:

- 8% от 50 = 50% от 8 = **4**.
- 4% от 75 = 75% от 4 = **3**.
- 16% от 25 = 25% от 16 = **4**.

**Полезные дроби — знай наизусть:**

| Процент | Дробь | Как считать |
| --- | --- | --- |
| 50% | 1/2 | разделить на 2 |
| 33⅓% | 1/3 | разделить на 3 |
| 25% | 1/4 | разделить на 4 |
| 20% | 1/5 | разделить на 5 |
| 12,5% | 1/8 | разделить на 8 |
| 10% | 1/10 | запятая на 1 знак |
| 1% | 1/100 | запятая на 2 знака |
| 75% | 3/4 | число минус четверть |
| 150% | 3/2 | число плюс половина |
| 200% | 2 | умножить на 2 |

## 6. Шпаргалка: всё на одном экране

Главное: **процент ÷ 100 = число. Целое знаю — умножаю, целое ищу — делю. Процент ищу — «что ÷ с чем × 100».**

| Что спрашивают | Формула | Пример |
| --- | --- | --- |
| p% от числа | Число × p/100 | 15% от 240 = 240 × 0,15 = 36 |
| Число, если его p% = A | A ÷ (p/100) | 36 — это 15% → 36 ÷ 0,15 = 240 |
| Сколько % A от B | A ÷ B × 100 | 36 от 240 → 15% |
| Увеличить на p% | Число × (1 + p/100) | 200 + 15% = 200 × 1,15 = 230 |
| Уменьшить на p% | Число × (1 − p/100) | 200 − 15% = 200 × 0,85 = 170 |
| На сколько % изменилось | (стало − было) ÷ было × 100 | 80 → 100: +25% |
| На сколько % A больше B | (A − B) ÷ B × 100 | 60 и 50: +20% |
| Что было до изменения | Стало ÷ (1 ± p/100) | 400 после −20% → 500 |
| Несколько изменений | Перемножить множители | +10%, −10% → 0,99 |
| Сложные проценты | S₀ × (1 + p/100)ⁿ | 100 000, 10%, 3 года → 133 100 |
| Налог внутри суммы | Сумма × p ÷ (100 + p) | 1200 с налогом 20% → 200 |

## 7. Тренировка

Реши сам, потом сверься с ответами. В скобках — ссылка на кейс из [раздела 3](#3-все-типовые-кейсы).

1. Сколько будет 30% от 450? ([кейс 1](#кейс-1-найти-процент-от-числа))
2. Сколько будет 12% от 25? Попробуй фокус с перестановкой. ([кейс 1](#кейс-1-найти-процент-от-числа))
3. 45 — это 9% от какого числа? ([кейс 2](#кейс-2-найти-число-по-его-проценту))
4. Какой процент составляет 18 от 72? ([кейс 3](#кейс-3-сколько-процентов-одно-число-составляет-от-другого))
5. Цена 1500, её подняли на 12%. Новая цена? ([кейс 4](#кейс-4-увеличить-число-на-p))
6. Цена 2400, скидка 35%. Сколько платить? ([кейс 5](#кейс-5-уменьшить-число-на-p))
7. Подписчиков было 250, стало 320. На сколько процентов выросло? ([кейс 6](#кейс-6-на-сколько-процентов-изменилось-рост-или-падение))
8. Курс упал со 120 до 90. На сколько процентов? ([кейс 6](#кейс-6-на-сколько-процентов-изменилось-рост-или-падение))
9. После повышения на 15% зарплата стала 69 000. Какой она была? ([кейс 8](#кейс-8-найти-исходное-число-после-изменения-обратная-задача))
10. Скидка 30%, а потом ещё 20%. Какая итоговая скидка? ([кейс 9](#кейс-9-несколько-изменений-подряд))
11. 50 000 под 8% годовых со сложными процентами на 2 года. Сколько будет? ([кейс 10](#кейс-10-сложные-проценты-вклады-кредиты-инфляция))
12. Чек 2420 включает налог 21%. Сколько в нём налога? ([кейс 11](#кейс-11-выделить-налог-ндс-или-процент-уже-сидящий-в-сумме))
13. У A 80, у B 64. На сколько процентов A больше B? А B меньше A? ([кейс 7](#кейс-7-на-сколько-процентов-a-больше--меньше-b))
14. Акция упала на 40%. На сколько процентов она должна вырасти, чтобы вернуться? ([кейс 8](#кейс-8-найти-исходное-число-после-изменения-обратная-задача), [кейс 9](#кейс-9-несколько-изменений-подряд))

### Ответы

1. \`450 × 0,3 = 135\`
2. \`25% от 12 = 3\`
3. \`45 ÷ 0,09 = 500\`
4. \`18 ÷ 72 × 100 = 25%\`
5. \`1500 × 1,12 = 1680\`
6. \`2400 × 0,65 = 1560\`
7. \`70 ÷ 250 × 100 = 28%\`
8. \`−30 ÷ 120 × 100 = −25%\`
9. \`69 000 ÷ 1,15 = 60 000\`
10. \`0,7 × 0,8 = 0,56\` → скидка **44%**, а не 50%
11. \`50 000 × 1,08² = 50 000 × 1,1664 = 58 320\`
12. \`2420 × 21 ÷ 121 = 420\` (без налога 2000)
13. A больше B на \`16 ÷ 64 = 25%\`; B меньше A на \`16 ÷ 80 = 20%\`
14. Осталось 0,6 от цены → \`1 ÷ 0,6 ≈ 1,667\` → рост на **≈66,7%**`,Qu=`# Web Vitals — конспект для senior frontend (React / Next.js)

## 1. Что такое Web Vitals

Web Vitals — это набор метрик от Google, которые измеряют, насколько **реальному пользователю** удобно на странице. Не «как быстро отработал сервер», а «как быстро человек увидел контент, смог кликнуть и не промахнулся из-за прыгающей вёрстки».

**Core Web Vitals (CWV)** — это три главные метрики из этого набора. Именно их Google использует как сигнал ранжирования в поиске:

| Метрика | Что измеряет | Простыми словами | Good | Needs improvement | Poor |
| --- | --- | --- | --- | --- | --- |
| **LCP** (Largest Contentful Paint) | Загрузку | Когда показался самый большой кусок контента | ≤ 2.5 с | 2.5–4 с | > 4 с |
| **INP** (Interaction to Next Paint) | Отзывчивость | Как быстро страница реагирует на клик/тап/клавишу | ≤ 200 мс | 200–500 мс | > 500 мс |
| **CLS** (Cumulative Layout Shift) | Визуальную стабильность | Насколько сильно прыгает вёрстка | ≤ 0.1 | 0.1–0.25 | > 0.25 |

Пороги не менялись с момента, когда INP заменил FID в марте 2024 ([web.dev через evelan.de](https://evelan.de/en/blog/core-web-vitals-optimize)). В интернете встречаются статьи про «LCP ужесточили до 2.0 с» — официально это не так, ориентируйся на web.dev.

### Важная деталь: 75-й перцентиль

Оценка считается не по среднему, а по **75-му перцентилю (p75)** реальных визитов. Это значит: страница «зелёная», только если **3 из 4 пользователей** получили хорошее значение. Мобилки и десктоп оцениваются отдельно.

Зачем это senior-у: если у тебя быстрый MacBook и офисный Wi‑Fi — ты видишь лучшие 10%. А p75 обычно определяют пользователи на среднем Android и мобильной сети.

### Страница проходит CWV, только если все три метрики зелёные

Если хоть одна метрика в «poor» или «needs improvement», страница в целом не проходит оценку. Поэтому нельзя «вытянуть» плохой CLS хорошим LCP.

---

## 2. Как измерять: lab vs field

Это первое, что должен понимать senior: **есть два типа данных, и они часто не совпадают**.

- **Field data (полевые, RUM)** — данные от реальных пользователей. Именно по ним Google ранжирует. Источник Google — **CrUX** (Chrome User Experience Report): анонимные данные из Chrome за последние 28 дней.
- **Lab data (лабораторные)** — один прогон в контролируемых условиях (Lighthouse, DevTools). Удобно для отладки и CI, но это «синтетика», а не правда о пользователях.

Типичная ситуация: Lighthouse показывает 98 баллов, а в Search Console страница «poor». Причины: у реальных юзеров слабее устройства и сеть, они кликают по странице (а Lighthouse — нет), у них другие кеши, A/B-тесты, баннеры, залогиненное состояние.

**INP почти невозможно честно измерить в лабе**, потому что он про реальные взаимодействия. В лабе вместо него смотрят **TBT** (Total Blocking Time) — это прокси-метрика.

### Инструменты

| Инструмент | Тип данных | Для чего использовать |
| --- | --- | --- |
| PageSpeed Insights | Field (CrUX) + Lab | Быстро глянуть URL: сверху реальные данные, снизу Lighthouse |
| Search Console → Core Web Vitals | Field (CrUX) | Видеть группы страниц-проблем по всему сайту |
| CrUX Dashboard / CrUX API / BigQuery | Field | Историю и тренды, сравнение с конкурентами |
| Lighthouse (DevTools, CLI, CI) | Lab | Отладка, регрессии в CI |
| DevTools → Performance panel | Lab + живые метрики | Главный инструмент отладки: показывает LCP-элемент, сдвиги, long tasks, INP по твоим кликам |
| Библиотека \`web-vitals\` | Field (свой RUM) | Собирать метрики со своих пользователей с детализацией |
| Vercel Speed Insights, Sentry, Datadog RUM и т.п. | Field | Готовый RUM без своей инфраструктуры |

Важно знать про браузеры: CrUX — это только Chrome. LCP и INP долго были только в Chromium; с конца 2025 года они стали частью Baseline, то есть доступны и в других основных браузерах ([roastweb.com](https://roastweb.com/blog/core-web-vitals-explained-2026)). Но Google всё равно ранжирует по CrUX.

### Совет по DevTools

В Performance panel включай **CPU throttling 4x–6x** и сетевой троттлинг. Без этого на мощном ноутбуке ты не увидишь проблем, которые есть у p75 пользователей.

---

## 3. LCP — Largest Contentful Paint

**Что это:** время от начала навигации до момента, когда отрисовался **самый большой видимый элемент** в первом экране. Цель — ≤ 2.5 с на p75.

**Какие элементы могут быть LCP:** \`<img>\`, \`<image>\` внутри SVG, постер \`<video>\`, элемент с \`background-image\` через CSS, крупный блок текста (\`<h1>\`, \`<p>\`). В 70%+ случаев на реальных сайтах LCP — это картинка (hero-баннер, фото товара).

LCP-элемент может меняться по ходу загрузки: сначала заголовок, потом подгрузилась картинка побольше — теперь она LCP. Метрика фиксируется на первом взаимодействии пользователя (клик, скролл).

### Главная идея: разложи LCP на 4 фазы

Не гадай, а смотри, какая фаза «толстая». Библиотека \`web-vitals/attribution\` и DevTools показывают это прямо.

| Фаза | Что происходит | Ориентир от LCP | Если эта фаза большая — что править |
| --- | --- | --- | --- |
| **1. TTFB** | Ждём первый байт HTML от сервера | ~40% | Сервер, кеш, CDN, редиректы (см. ниже) |
| **2. Resource load delay** | HTML пришёл, но браузер ещё **не начал** качать LCP-картинку | < 10% | Браузер поздно узнал о картинке → preload, priority, убрать lazy, не грузить через JS |
| **3. Resource load duration** | Картинка качается | ~40% | Картинка слишком тяжёлая → сжать, AVIF/WebP, правильный размер, CDN |
| **4. Element render delay** | Картинка скачана, но **не отрисована** | < 10% | Блокирующие CSS/JS, элемент рендерится только после гидрации, A/B-скрипт прячет страницу |

Самая частая проблема на практике — **фаза 2 (load delay)**, а не тяжесть картинки. Браузер просто поздно узнаёт, что её надо качать.

### Что править: TTFB (фаза 1)

- Отдавать HTML из кеша/CDN: статическая генерация (SSG), ISR, кеширование fetch и страниц в Next.js.
- Убрать цепочки редиректов (\`http → https → www → /ru/\`). Каждый редирект — это лишний round trip.
- Не делать медленные запросы к БД/API последовательно (waterfall на сервере) — делать параллельно через \`Promise.all\`.
- Использовать стриминг: отдать «оболочку» страницы сразу, медленные части — через \`<Suspense>\`.
- Серверы/edge ближе к пользователю.

### Что править: load delay (фаза 2)

- **LCP-картинка должна быть в HTML**, а не появляться после выполнения JS (клиентский fetch, клиентский рендер карусели).
- **Никогда не ставь \`loading="lazy"\` на LCP-картинку.** Это частая ошибка: lazy откладывает загрузку.
- \`fetchpriority="high"\` на LCP-картинку. В Next.js: \`<Image priority />\` (в новых версиях — \`preload\` / \`fetchPriority="high"\`, смотри доку своей версии).
- Если картинка в CSS \`background-image\` — браузер узнает о ней поздно. Лучше переделать на \`<img>\` или добавить \`<link rel="preload" as="image">\`.
- \`preconnect\` к домену с картинками, если это сторонний CDN.

### Что править: load duration (фаза 3)

- Современные форматы: AVIF / WebP (\`next/image\` делает это сам).
- Правильный размер под экран: \`srcset\` + \`sizes\`. В \`next/image\` обязательно указывай \`sizes\`, иначе на мобилке может скачаться огромная картинка.
- Сжатие (quality 70–80 обычно не отличить глазами).
- Меньше конкуренции за сеть: не грузить в первом экране кучу других картинок и шрифтов с высоким приоритетом.

### Что править: render delay (фаза 4)

- Уменьшить render-blocking CSS: критический CSS инлайнить, остальное грузить позже. Тяжёлые глобальные CSS-файлы — зло.
- Синхронные скрипты в \`<head>\` блокируют рендер. Сторонние скрипты — через \`next/script\` со стратегией \`afterInteractive\` или \`lazyOnload\`.
- **A/B-тест и anti-flicker скрипты** (прячут страницу через \`opacity: 0\`, пока не загрузится эксперимент) — классический убийца LCP.
- Если LCP-элемент рендерится только на клиенте (\`'use client'\` + \`useEffect\` + \`useState\`), то он появится только после загрузки и выполнения JS. Рендери его на сервере.
- Текстовый LCP: шрифт с \`font-display: block\` может держать текст невидимым. Используй \`next/font\` (по умолчанию \`swap\`).

### Пример: hero-картинка в Next.js

\`\`\`tsx
import Image from 'next/image';

export default function Hero() {
  return (
    <Image
      src="/hero.jpg"
      alt=""
      width={1200}
      height={600}
      priority                 // preload + высокий приоритет, без lazy
      sizes="(max-width: 768px) 100vw, 1200px"
    />
  );
}
\`\`\`

---

## 4. INP — Interaction to Next Paint

**Что это:** сколько проходит от действия пользователя (клик, тап, нажатие клавиши) до момента, когда браузер **нарисовал следующий кадр** с реакцией на это действие. Цель — ≤ 200 мс на p75.

INP смотрит на **все взаимодействия за всё время жизни страницы** и берёт почти самое худшее (на страницах с большим числом взаимодействий выкидывает выбросы: примерно 1 худшее на каждые 50). Скролл и hover не считаются — только клики, тапы и клавиатура.

**Почему заменил FID:** FID мерил только задержку **первого** взаимодействия и только время до старта обработчика. INP честнее: он учитывает все клики и полное время до отрисовки. FID официально заменён INP в марте 2024 года.

INP — самая частая проблема у React-приложений, потому что React-приложения много работают в главном потоке.

### Главная идея: главный поток (main thread)

В браузере JS, вычисление стилей, layout и отрисовка идут в **одном главном потоке**. Пока там выполняется задача, браузер не может обработать клик и не может нарисовать кадр.

**Long task** — задача длиннее 50 мс. Чем больше long tasks, тем хуже INP.

### 3 фазы INP

| Фаза | Что происходит | Типичная причина | Что править |
| --- | --- | --- | --- |
| **1. Input delay** | Клик произошёл, но главный поток занят чем-то другим | Гидрация, сторонние скрипты, таймеры, аналитика, тяжёлый код на загрузке | Меньше JS на старте, разбивать длинные задачи, откладывать третьи стороны |
| **2. Processing time** | Выполняются твои обработчики событий | Тяжёлый \`onClick\`/\`onChange\`, большой ререндер React, синхронные вычисления | Делать меньше в обработчике, оптимизировать ререндеры, уступать поток |
| **3. Presentation delay** | Обработчики отработали, браузер считает стили, layout и рисует | Огромный DOM, сложный CSS, layout thrashing, рендер тысяч элементов | Уменьшить DOM, виртуализация, \`content-visibility\` |

### Что править: общие приёмы

- **Уступай главный поток (yield).** Сначала сделай визуальную реакцию, а тяжёлую работу — в следующей задаче:

\`\`\`ts
async function handleClick() {
  setIsOpen(true);               // быстрая визуальная реакция
  await scheduler.yield?.()      // отдать поток браузеру, чтобы он нарисовал кадр
    ?? new Promise(r => setTimeout(r, 0));
  sendAnalytics();               // тяжёлое и неважное — потом
}
\`\`\`

- **Не делай тяжёлых синхронных вычислений в обработчике.** Фильтрация 10 000 элементов, парсинг JSON, сортировки — мемоизировать, делать заранее или вынести в Web Worker.
- **Аналитику и логирование — вне критического пути.** Отправка событий в обработчике клика часто занимает удивительно много времени.
- **Избегай layout thrashing:** не читай \`offsetHeight\`/\`getBoundingClientRect\` сразу после записи стилей в цикле.
- **Уменьшай размер DOM.** Больше ~1500 узлов — уже повод задуматься. Длинные списки — виртуализация (\`@tanstack/react-virtual\`, \`react-window\`).
- **\`content-visibility: auto\`** для больших блоков ниже первого экрана — браузер не рендерит их, пока они не видны.

### Что править: React-специфика

- **\`useTransition\` / \`startTransition\`** — пометить тяжёлое обновление как не срочное. React сначала отрисует срочное (например, ввод в инпут), а тяжёлый список обновит, когда будет время, и прервёт работу при новом вводе.
- **\`useDeferredValue\`** — то же самое для значения: инпут обновляется сразу, а тяжёлый список — с отложенным значением.

\`\`\`tsx
const [query, setQuery] = useState('');
const deferredQuery = useDeferredValue(query);

return (
  <>
    <input value={query} onChange={e => setQuery(e.target.value)} />
    <HeavyList query={deferredQuery} />  {/* обёрнут в memo */}
  </>
);
\`\`\`

- **Уменьшай область ререндера:** состояние держи как можно ниже по дереву; не клади часто меняющееся значение в контекст, на который подписано всё приложение. Используй селекторы в стейт-менеджерах (Zustand, Redux) вместо подписки на весь стор.
- **\`memo\`, \`useMemo\`, \`useCallback\`** — там, где профайлер показывает лишние ререндеры. React Compiler (если подключён) делает это автоматически.
- **Гидрация** — главный источник input delay в Next.js. Пока гидрируется большое дерево, клики ждут. Решение: меньше клиентских компонентов (см. раздел про Next.js), Suspense-границы (React гидрирует их по частям и в первую очередь ту часть, по которой кликнули).
- **Не используй контролируемые инпуты с тяжёлым ререндером на каждый символ.** Либо дебаунс, либо \`useDeferredValue\`, либо неконтролируемый инпут.

### Как найти виновника

1. DevTools → Performance → запиши, покликай по странице с CPU throttling 4x.
2. Найди взаимодействие на треке Interactions и посмотри, какая фаза длинная.
3. React DevTools Profiler → «Highlight updates» и запись коммита: кто ререндерится и сколько.
4. В проде — \`web-vitals/attribution\` + **LoAF** (Long Animation Frames API): показывает, какой скрипт и какая функция заняли кадр.

---

## 5. CLS — Cumulative Layout Shift

**Что это:** насколько сильно **неожиданно** сдвигаются видимые элементы на странице. Классика: хочешь нажать «Отмена», сверху подгрузился баннер — и ты нажал «Купить». Цель — ≤ 0.1 на p75. Это безразмерное число, не секунды.

### Как считается (на пальцах)

Один сдвиг = **impact fraction × distance fraction**:

- impact fraction — какую долю экрана затронули сдвинувшиеся элементы;
- distance fraction — на какую долю экрана они сдвинулись.

Пример: блок занимает половину экрана и сдвинулся на 1/4 экрана → область 0.75 (половина + путь), сдвиг 0.25 → 0.75 × 0.25 ≈ 0.19. Это уже «needs improvement» от одного сдвига.

**Session windows:** сдвиги группируются в «окна» (сдвиги с паузами < 1 с, окно не длиннее 5 с). CLS = сумма сдвигов в **самом плохом окне**. Поэтому долгоживущие SPA не накапливают CLS бесконечно.

**Что НЕ считается сдвигом:** изменения в течение 500 мс после клика/тапа/нажатия клавиши (пользователь сам вызвал, это ожидаемо). А вот скролл и hover — не считаются «ожиданием», сдвиги после них засчитываются.

Важно: CLS считается **за всю жизнь страницы**, не только при загрузке. Lighthouse видит только загрузку, поэтому в лабе CLS часто лучше, чем в поле.

### Причины и что править

| Причина | Что происходит | Как править |
| --- | --- | --- |
| Картинки/видео без размеров | Браузер не знает высоту, пока не скачал | \`width\`/\`height\` или CSS \`aspect-ratio\`. \`next/image\` требует размеры или \`fill\` с родителем фиксированного размера |
| Реклама, embed, iframe | Слот подгружается и раздвигает контент | Зарезервировать место: \`min-height\` под самый частый размер слота |
| Контент, вставляемый через JS сверху | Баннеры cookies, промо-плашки, «скачайте приложение» | Не вставлять над существующим контентом; использовать оверлей (\`position: fixed\`) или резервировать место |
| Веб-шрифты | Фоллбэк-шрифт другого размера → текст «перепрыгивает» при подмене | \`next/font\`: сам подбирает \`size-adjust\` для фоллбэка, хостит шрифт локально |
| Клиентская загрузка данных | Скелетон высотой 20px, а пришёл блок 400px | Скелетоны того же размера, что и контент |
| Различие SSR и клиента | На сервере рендерится одно, после гидрации — другое (например, по \`window.innerWidth\`) | Адаптивность через CSS media queries, а не через JS; одинаковый первый рендер |
| Анимации через \`top\`/\`left\`/\`height\` | Двигают layout | Анимировать только \`transform\` и \`opacity\` — они не вызывают сдвигов |

### Next.js / SPA особенности

- **bfcache** (back/forward cache): если страница восстанавливается из bfcache, она появляется мгновенно и без сдвигов. Не ломай его: не используй \`unload\`, не ставь \`Cache-Control: no-store\` без нужды.
- \`loading.tsx\` и Suspense-фоллбэки должны быть того же размера, что и итоговый контент.
- Блоки «зависящие от авторизации» (шапка с аватаром) — резервировать место, пока сессия неизвестна.

### Как найти виновника

- DevTools → Performance → трек **Layout shifts**: показывает, какой элемент сдвинулся.
- \`web-vitals/attribution\` в проде: даёт селектор элемента с самым большим сдвигом (\`largestShiftTarget\`).

---

## 6. Вспомогательные метрики

Они не входят в Core Web Vitals и напрямую на ранжирование не влияют, но помогают **найти причину** плохих CWV. Думай о них как о «диагностике».

| Метрика | Что измеряет | Good | На что влияет / зачем смотреть |
| --- | --- | --- | --- |
| **TTFB** (Time to First Byte) | Время до первого байта HTML (включая DNS, TLS, редиректы, сервер) | ≤ 0.8 с | Первая фаза LCP. Плохой TTFB = плохой LCP почти гарантированно |
| **FCP** (First Contentful Paint) | Когда отрисовался **первый** любой контент (текст, картинка) | ≤ 1.8 с | Если FCP плохой — проблема в TTFB или render-blocking ресурсах. Если FCP хороший, а LCP плохой — проблема конкретно в LCP-элементе |
| **TBT** (Total Blocking Time) | Сумма «лишнего» времени long tasks (всё, что > 50 мс) между FCP и TTI | ≤ 200 мс (лаб) | Лабораторный прокси для INP. Высокий TBT → скорее всего плохой INP |
| **Speed Index** | Как быстро визуально заполняется экран | ≤ 3.4 с (лаб) | Только Lighthouse, для общей картины |
| **FID** (First Input Delay) | Задержка первого взаимодействия | — | **Устарела**, заменена INP в 2024. Если видишь в старых дашбордах — переходи на INP |

### Lighthouse Performance Score

Это не CWV, а взвешенная оценка лабораторных метрик (TBT, LCP, CLS, FCP, Speed Index). Цифра «95 баллов» хороша для CI и регрессий, но **не равна прохождению CWV**. Бизнесу и SEO важны полевые p75, а не скор Lighthouse.

### Long Animation Frames (LoAF)

Новый браузерный API (замена Long Tasks API). Показывает кадры дольше 50 мс и **какие скрипты** в них выполнялись: URL файла, функцию, тип вызова. Это главный инструмент для поиска причин плохого INP в проде. Библиотека \`web-vitals/attribution\` уже использует LoAF и отдаёт эти данные в INP-атрибуции.

---

## 7. Мониторинг в продакшене

CrUX даёт данные с задержкой (окно 28 дней) и без деталей «почему». Senior должен настроить **свой RUM** (Real User Monitoring): собирать метрики с реальных пользователей с атрибуцией — какой элемент, какой скрипт, какая фаза.

### Вариант 1: \`useReportWebVitals\` в Next.js

\`\`\`tsx
// app/_components/web-vitals.tsx
'use client';
import { useReportWebVitals } from 'next/web-vitals';

export function WebVitals() {
  useReportWebVitals((metric) => {
    const body = JSON.stringify({
      name: metric.name,        // LCP, INP, CLS, FCP, TTFB
      value: metric.value,
      rating: metric.rating,    // good | needs-improvement | poor
      id: metric.id,
      page: location.pathname,
    });
    // sendBeacon не теряет данные при закрытии вкладки
    navigator.sendBeacon?.('/api/vitals', body) ||
      fetch('/api/vitals', { body, method: 'POST', keepalive: true });
  });
  return null;
}
\`\`\`

Подключается один раз в \`app/layout.tsx\`.

### Вариант 2: библиотека \`web-vitals\` с атрибуцией

Для диагностики нужна сборка \`web-vitals/attribution\` — она отдаёт причины:

\`\`\`ts
import { onLCP, onINP, onCLS } from 'web-vitals/attribution';

onLCP(({ value, attribution }) => {
  // attribution.target — селектор LCP-элемента
  // attribution.timeToFirstByte, resourceLoadDelay,
  // resourceLoadDuration, elementRenderDelay — 4 фазы
});

onINP(({ value, attribution }) => {
  // attribution.interactionTarget — по чему кликнули
  // inputDelay, processingDuration, presentationDelay — 3 фазы
  // longAnimationFrameEntries — какие скрипты виноваты (LoAF)
});

onCLS(({ value, attribution }) => {
  // attribution.largestShiftTarget — что сдвинулось
});
\`\`\`

### Что важно при сборе

- **Агрегируй по p75**, а не по среднему — так же, как Google.
- **Разделяй по типу устройства** (mobile/desktop), по **шаблону страницы** (route: \`/product/[id]\`, а не каждый URL) и по типу соединения.
- **Отправляй метрики через \`sendBeacon\`** или \`fetch\` с \`keepalive\` — INP и CLS финализируются, когда страница уходит в фон.
- **Учитывай soft navigations:** в SPA-переходах (клиентский роутинг Next.js) классические LCP/CLS считаются только для первой загрузки страницы. INP и CLS копятся на всю сессию до ухода со страницы. Это нормально, но учитывай при анализе.
- Готовые решения: Vercel Speed Insights, Sentry Performance, Datadog RUM, SpeedCurve, DebugBear. Свой вариант — эндпоинт + ClickHouse/BigQuery + дашборд.

### Performance budgets и CI

- **Lighthouse CI** в пайплайне: падать, если TBT, LCP или CLS хуже порога на ключевых страницах.
- **Бюджет на размер бандла:** \`@next/bundle-analyzer\` для анализа, \`size-limit\` или проверка в CI на JS первой загрузки.
- **Цели с запасом:** ставь внутренние цели строже порогов Google, например LCP < 2.0 с, INP < 150 мс, CLS < 0.05, и алерты при приближении к порогу ([digitalapplied.com](https://www.digitalapplied.com/blog/core-web-vitals-2026-inp-lcp-cls-optimization-guide)).
- **Алерты на регрессии в RUM** после каждого релиза — лаб в CI ловит не всё.

---

## 8. React / Next.js: что влияет на метрики

Главное правило: **чем меньше JS уходит в браузер и чем раньше пользователь получает HTML, тем лучше все три метрики**.

### Server Components (App Router)

- Серверные компоненты **не отправляют свой JS в браузер** и не гидрируются. Меньше JS → меньше гидрация → лучше INP и render delay в LCP.
- \`'use client'\` ставь **как можно ниже по дереву**: не на всю страницу, а на кнопку/форму/виджет. Ошибка: \`'use client'\` в \`layout.tsx\` или в корневом компоненте страницы — всё дерево под ним становится клиентским.
- Тяжёлые библиотеки (markdown-парсеры, форматирование дат, подсветка кода) используй в серверных компонентах — они не попадут в бандл.

### Стриминг и Suspense

- Оборачивай медленные части в \`<Suspense>\` (или используй \`loading.tsx\`): HTML с быстрой частью уходит сразу → лучше TTFB/FCP, а LCP-элемент не ждёт медленный API.
- **Но:** LCP-элемент не должен быть внутри медленной Suspense-границы, иначе он появится только когда придут данные.
- Suspense-границы позволяют React **гидрировать по частям** (selective hydration) и в приоритете гидрировать ту часть, по которой кликнули → лучше INP.

### Загрузка данных

- Избегай waterfall-запросов: параллельно через \`Promise.all\`, начинай запросы как можно выше по дереву.
- Кеширование и статика: SSG/ISR, кеш \`fetch\`, \`revalidate\`, кеш-директивы (в новых версиях Next.js — \`'use cache'\`). Кешированная страница из CDN = маленький TTFB.
- Клиентский fetch для контента первого экрана — плохо для LCP: контент появится только после JS + запроса. Данные для первого экрана получай на сервере.

### Code splitting

- \`next/dynamic\` для тяжёлых компонентов, которые не нужны сразу: модалки, графики, редакторы, карты.

\`\`\`tsx
import dynamic from 'next/dynamic';
const Chart = dynamic(() => import('./Chart'), {
  ssr: false, // в App Router — только внутри 'use client' компонента
  loading: () => <div style={{ height: 300 }} />, // резерв места против CLS
});
\`\`\`

- Импортируй точечно: \`import debounce from 'lodash/debounce'\`, а не весь lodash. Проверяй бандл через \`@next/bundle-analyzer\`.
- Следи за «бочками» (barrel files, \`index.ts\` с реэкспортом всего) — они могут тянуть лишнее. В Next.js есть \`optimizePackageImports\`.

### Встроенные компоненты Next.js

| Компонент | Какая метрика | Что даёт |
| --- | --- | --- |
| \`next/image\` | LCP, CLS | Форматы AVIF/WebP, \`srcset\`, lazy по умолчанию, \`priority\` для LCP, обязательные размеры против CLS |
| \`next/font\` | CLS, LCP | Self-hosting шрифтов (без запроса к Google Fonts), \`size-adjust\` фоллбэка, \`display: swap\` |
| \`next/script\` | INP, LCP | Стратегии \`beforeInteractive\` / \`afterInteractive\` / \`lazyOnload\` / \`worker\` для сторонних скриптов |
| \`next/link\` | Навигации | Префетч страниц в зоне видимости → мгновенные переходы |

### Сторонние скрипты

Аналитика, чаты поддержки, пиксели рекламы, A/B-тесты, тег-менеджеры часто дают **больше половины проблем с INP**.

- Проведи аудит: что реально нужно, что можно удалить.
- Грузи через \`next/script\` с \`lazyOnload\` всё, что не критично.
- Чат поддержки — подгружать по клику на «фасад» (картинка-кнопка), а не на старте.
- Partytown (\`strategy="worker"\`) — выносит скрипты в Web Worker, но экспериментально, проверяй совместимость.

### Гидрация и ошибки гидрации

- Hydration mismatch заставляет React перерендерить часть дерева на клиенте → лишняя работа (хуже INP) и возможные сдвиги (хуже CLS). Исправляй все предупреждения о гидрации.
- Не рендери разное на сервере и клиенте через \`typeof window\`. Для клиент-онли контента — \`useEffect\` или \`dynamic(..., { ssr: false })\` с резервом места.

---

## 9. Senior-уровень: контекст, мифы, процесс

### Влияние на SEO — честно

- CWV — **подтверждённый сигнал ранжирования**, но не главный. Релевантный контент важнее. CWV работают скорее как «тай-брейкер» между похожими по качеству страницами.
- Google берёт данные из CrUX. Если у страницы мало трафика, данных по ней нет — тогда используется оценка по группе похожих страниц или по всему origin.
- Улучшения видны в Search Console только через ~28 дней (окно CrUX). Не жди эффекта на следующий день после релиза.

### Бизнес-аргументы

Для менеджмента CWV важны не из-за SEO, а из-за **конверсии**: быстрее загрузка и отзывчивость → меньше отказов, выше конверсия. Лучший аргумент — свои данные: свяжи RUM-метрики с бизнес-метриками (конверсия, отказы) по сегментам «быстрые vs медленные сессии». Кейсы других компаний можно найти на [web.dev в разделе Case studies](https://web.dev/case-studies/).

### Частые мифы и ошибки

| Миф / ошибка | Как на самом деле |
| --- | --- |
| «У нас Lighthouse 95, значит всё ок» | Ранжирование и UX — по полевым данным p75. Лаб ≠ поле |
| «Проверил на своём MacBook — быстро» | Тестируй с CPU throttling и на реальном среднем Android |
| «Поставим lazy на все картинки» | Lazy на LCP-картинке ухудшает LCP |
| «Обернём всё в \`useMemo\` и \`memo\`» | Мемоизация без профилирования — шум. Сначала Profiler, потом точечные фиксы |
| «SPA-переходы улучшат LCP» | Классический LCP считается только на первой (hard) загрузке. Переходы улучшают UX, но не этот LCP |
| «CLS — это только при загрузке» | CLS считается за всю жизнь страницы, включая скролл и ленивую подгрузку |
| «Средние значения в норме» | Важен p75 и хвост; среднее прячет медленных пользователей |
| «Пофиксили — забыли» | Без мониторинга и бюджетов метрики деградируют с каждым релизом |

### Как вести работу над перфомансом в команде

1. **Измерь** — настрой RUM с атрибуцией, сегментацию по шаблонам страниц и устройствам.
2. **Приоритизируй** — начни с шаблонов с наибольшим трафиком и худшими p75 (листинг, карточка товара, главная). Чинить шаблон выгоднее, чем отдельные страницы.
3. **Найди фазу** — для LCP одну из 4 фаз, для INP одну из 3, для CLS конкретный элемент. Не чини вслепую.
4. **Исправь и проверь в лабе**, затем **подтверди в RUM** через 1–2 недели.
5. **Защити результат** — бюджеты в CI, алерты в RUM, правила в код-ревью (например: «новый сторонний скрипт — только через ревью перформанса»).
6. **Обучай команду** — короткие гайды: как правильно вставить картинку, когда \`'use client'\`, как подключать сторонние скрипты.

Типичный порядок по сложности: CLS обычно чинится быстрее всего (часто CSS), LCP — инфраструктура и картинки, INP — самый трудный, требует профилирования JS.

---

## 10. Чеклист для повторения

### Основы

- [ ] Три Core Web Vitals: **LCP ≤ 2.5 с**, **INP ≤ 200 мс**, **CLS ≤ 0.1**
- [ ] Оценка по **p75** реальных пользователей, отдельно mobile и desktop; должны пройти все три
- [ ] Field (CrUX, RUM) — правда для SEO и UX; lab (Lighthouse) — для отладки и CI
- [ ] INP заменил FID в марте 2024; в лабе вместо INP смотрим TBT

### LCP

- [ ] Знаю LCP-элемент каждого ключевого шаблона
- [ ] Разложил LCP на 4 фазы: TTFB → load delay → load duration → render delay
- [ ] LCP-картинка есть в исходном HTML, без \`lazy\`, с \`priority\` / \`fetchpriority="high"\`
- [ ] Картинки в AVIF/WebP, с \`sizes\`, правильного размера
- [ ] HTML из кеша/CDN (SSG/ISR), нет цепочек редиректов, нет waterfall-запросов на сервере
- [ ] Нет anti-flicker скриптов и блокирующего JS/CSS в \`<head>\`

### INP

- [ ] Знаю 3 фазы: input delay → processing → presentation delay
- [ ] Минимум \`'use client'\`, клиентские компоненты как можно ниже по дереву
- [ ] Тяжёлые обновления через \`useTransition\` / \`useDeferredValue\`
- [ ] В обработчиках: сначала визуальная реакция, потом \`yield\`, потом тяжёлая работа
- [ ] Нет лишних ререндеров (проверено в React Profiler), часто меняющееся состояние не в глобальном контексте
- [ ] Длинные списки виртуализированы, DOM небольшой
- [ ] Сторонние скрипты отложены (\`lazyOnload\`) или загружаются по клику

### CLS

- [ ] У всех картинок, видео, iframe есть размеры или \`aspect-ratio\`
- [ ] Место под рекламу, баннеры, динамические блоки зарезервировано
- [ ] Шрифты через \`next/font\`
- [ ] Скелетоны и \`loading.tsx\` того же размера, что контент
- [ ] Анимации только через \`transform\` / \`opacity\`
- [ ] Нет различий SSR и клиента (адаптив через CSS, нет hydration mismatch)

### Процесс

- [ ] RUM с атрибуцией (\`web-vitals/attribution\` или \`useReportWebVitals\`), агрегирую по p75 и шаблонам
- [ ] Lighthouse CI + бюджет на бандл в пайплайне
- [ ] Внутренние цели строже порогов Google (LCP < 2.0 с, INP < 150 мс, CLS < 0.05)
- [ ] Алерты на регрессии после релизов
- [ ] Порядок работы: измерить → найти фазу → исправить → проверить в лабе → подтвердить в поле → защитить бюджетом

### Источники

- [web.dev — Web Vitals](https://web.dev/articles/vitals) (официальные определения и пороги)
- [web.dev — Optimize LCP](https://web.dev/articles/optimize-lcp) (4 фазы LCP подробно)
- [web.dev — Optimize INP](https://web.dev/articles/optimize-inp) (3 фазы INP подробно)
- [web.dev — Optimize CLS](https://web.dev/articles/optimize-cls) (все причины сдвигов)
- [evelan.de — пороги и дата перехода на INP](https://evelan.de/en/blog/core-web-vitals-optimize)
- [roastweb.com — Baseline для LCP/INP](https://roastweb.com/blog/core-web-vitals-explained-2026)
- [digitalapplied.com — цели с запасом и алерты](https://www.digitalapplied.com/blog/core-web-vitals-2026-inp-lcp-cls-optimization-guide)`,Pu="# Стратегии рендеринга фронтенда и Next.js: конспект\n\n## 1. Базовые понятия\n\nЛюбая стратегия рендеринга отвечает на три вопроса: **где** превращаем компоненты в HTML (сервер, CI на этапе сборки, браузер), **когда** (на build, на каждый запрос, по таймеру/событию) и **сколько JS** потом нужно браузеру, чтобы страница ожила.\n\n**Рендеринг** — превращение дерева компонентов в HTML-строку (на сервере) или в DOM-узлы (в браузере).\n\n**Гидратация** — React в браузере заново выполняет компоненты, сверяет результат с уже пришедшим HTML и навешивает обработчики событий. HTML не пересоздаётся, но **весь JS этих компонентов должен быть скачан и выполнен**. Отсюда главный вывод: «отрендерено на сервере» не значит «не попало в бандл».\n\n**Бандл** — JS, который браузер скачивает. Делится на чанки: фреймворк (React, роутер), общий код, код конкретной страницы, лениво подгружаемые чанки.\n\n**Payload данных** — данные, которые сервер передаёт клиенту для гидратации. В Pages Router это JSON в `<script id=\"__NEXT_DATA__\">`, в App Router — RSC payload (поток `self.__next_f.push(...)` в HTML и `.rsc`/`?_rsc=` запросы при навигации).\n\n**Метрики, на которые влияет выбор стратегии:**\n\n| Метрика | Что измеряет | Что её портит |\n| --- | --- | --- |\n| TTFB | Время до первого байта ответа | Тяжёлый SSR, медленные запросы к БД на каждый запрос |\n| FCP / LCP | Когда видно первое / главное содержимое | CSR (пустой HTML), блокирующий JS, поздняя загрузка данных |\n| TBT / INP | Отзывчивость, блокировка главного потока | Большой бандл, долгая гидратация |\n| CLS | Прыжки вёрстки | Контент, который подгружается на клиенте без зарезервированного места |\n| SEO / шаринг | Видят ли боты и превью контент | Контент, которого нет в исходном HTML |\n\n**Ключевая модель:** у каждой страницы есть «стоимость HTML» (кто и когда его делает) и «стоимость интерактивности» (сколько JS нужно гидратировать). Стратегии рендеринга двигают первую, React Server Components и острова — вторую.\n\n## 2. Стратегии рендеринга\n\nВсе стратегии — это комбинации «где и когда строится HTML» и «сколько JS гидратируется». Ниже — каждая по схеме: как работает → что приходит браузеру → когда брать.\n\n### 2.1 CSR — Client-Side Rendering\n\nСервер отдаёт почти пустой HTML (`<div id=\"root\"></div>`) и JS-бандл. Браузер скачивает JS, запрашивает данные (fetch к API), рендерит DOM.\n\n- **Приходит:** пустая оболочка + весь JS приложения; данные — отдельными запросами после загрузки JS.\n- **Плюсы:** простая инфраструктура (статический хостинг/CDN), дешёвый сервер, богатая интерактивность, быстрые переходы после первой загрузки.\n- **Минусы:** плохой LCP (водопад: HTML → JS → данные → рендер), SEO и превью ссылок зависят от выполнения JS, большой бандл.\n- **Когда:** закрытые за логином дашборды, админки, редакторы, SaaS-приложения, где SEO не нужно.\n\n### 2.2 SSR — Server-Side Rendering (на каждый запрос)\n\nНа каждый запрос сервер получает данные, рендерит HTML и отдаёт его вместе с данными для гидратации и JS.\n\n- **Приходит:** полный HTML + данные (JSON/RSC payload) + JS для гидратации.\n- **Плюсы:** актуальные и персональные данные (cookies, заголовки, гео), хорошее SEO, быстрый FCP.\n- **Минусы:** TTFB зависит от самого медленного запроса данных, нагрузка на сервер, сложнее кэшировать на CDN; гидратация всё равно стоит JS.\n- **Когда:** персонализированные страницы, поиск с фильтрами в URL, страницы, данные которых меняются каждую секунду и важны для SEO.\n\n### 2.3 SSG — Static Site Generation\n\nHTML генерируется один раз на этапе сборки (`next build`) и раздаётся с CDN как файл.\n\n- **Приходит:** готовый HTML + данные для гидратации (тот же JSON/RSC payload, но сгенерированный при сборке) + JS.\n- **Плюсы:** минимальный TTFB, дёшево, отказоустойчиво, отличное SEO.\n- **Минусы:** данные устаревают до следующей сборки, долгие сборки при тысячах страниц, нет персонализации в HTML.\n- **Когда:** лендинги, документация, блог, маркетинг, справочники.\n- **Важно:** SSG не означает «без JS». Компоненты с хуками рендерятся при сборке в HTML со начальным состоянием (`useState(initial)`), а потом гидратируются. `useEffect` на сервере не выполняется.\n\n### 2.4 ISR — Incremental Static Regeneration\n\nSSG + фоновая перегенерация. Страница отдаётся из кэша; по истечении `revalidate` секунд первый пришедший получает старую версию, а сервер в фоне строит новую (stale-while-revalidate). Есть и on-demand ревалидация: `revalidatePath` / `revalidateTag` / `res.revalidate()` по вебхуку из CMS.\n\n- **Приходит:** то же, что у SSG.\n- **Плюсы:** скорость SSG + относительная свежесть, не надо пересобирать весь сайт, можно генерировать страницы по требованию.\n- **Минусы:** нужен сервер (не работает в `output: 'export'`), кто-то увидит устаревшую версию, сложнее отладка кэша.\n- **Когда:** каталоги товаров, новости, карточки, контент из CMS.\n\n### 2.5 Streaming SSR\n\nСервер начинает отдавать HTML сразу (шапку, оболочку), а медленные части досылает в том же ответе по мере готовности. В React это `<Suspense>`: сначала приходит fallback, потом скрытый HTML-кусок + маленький скрипт, который ставит его на место. Плюс **селективная гидратация**: React гидратирует готовые куски независимо и в первую очередь тот, с которым взаимодействует пользователь.\n\n- **Плюсы:** TTFB и FCP не ждут самый медленный запрос.\n- **Минусы:** HTTP-статус и заголовки уходят до окончания рендера (ошибка внутри Suspense не превратит ответ в 500), нужно продумывать fallback-ы.\n- **В Next.js:** App Router ([`loading.tsx` и `<Suspense>`](#67-стриминг-и-loadingtsx)). Pages Router стриминг не поддерживает.\n\n### 2.6 Островная архитектура (Islands) и частичная гидратация\n\nСтраница — статический HTML, а интерактивные куски («острова») гидратируются по отдельности, часто лениво (при видимости, при idle). Код неинтерактивных частей в браузер **не попадает вообще**.\n\n- **Где:** Astro (`client:load`, `client:visible`), Fresh, Eleventy + is-land.\n- **Аналог в Next.js:** App Router: Server Components — «море», Client Components (`'use client'`) — «острова». Отличие: в Next навигация всё равно клиентская, и острова гидратируются вместе, без директив вида `client:visible`.\n\n### 2.7 Resumability\n\nВместо гидратации фреймворк сериализует состояние и обработчики в HTML и подгружает код конкретного обработчика только при событии. Почти нулевой JS на старте. Пример — Qwik. Next.js так не делает, но полезно знать как противоположный полюс.\n\n### 2.8 PPR — Partial Prerendering\n\nОдна страница = статическая оболочка, сгенерированная при сборке (отдаётся с CDN мгновенно) + «динамические дыры» в `<Suspense>`, которые досылаются стримингом в **том же ответе**. Это и есть «большая часть SSG, маленькая часть SSR» на уровне фреймворка. В Next.js 16 PPR — основа модели Cache Components (флаг `cacheComponents: true`), отдельный `experimental.ppr` убран.\n\n### 2.9 Edge-рендеринг\n\nНе отдельная стратегия, а **место** выполнения SSR/middleware: на узлах CDN близко к пользователю. Меньше латентность, но ограниченный рантайм (нет части Node API), и если база данных в одном регионе — выигрыш съедается запросами к ней. Cache Components / `use cache` требуют Node-рантайма.\n\n### 2.10 Prerender / SPA с пререндером, static export\n\n`output: 'export'` в Next.js — чистый SSG без сервера: только HTML/CSS/JS-файлы. Не работает: ISR, SSR, middleware/proxy, Server Actions, кэш, `cookies()`. Подходит для хостинга на S3/GitHub Pages.\n\n### Сводная таблица\n\n| Стратегия | Когда строится HTML | Свежесть данных | TTFB | SEO | Нагрузка на сервер | Нужен сервер |\n| --- | --- | --- | --- | --- | --- | --- |\n| CSR | В браузере | Всегда свежие | Низкий, но контента нет | Слабо | Минимальная | Нет |\n| SSR | На каждый запрос | Свежие, персональные | Высокий/средний | Отлично | Высокая | Да |\n| Streaming SSR | На запрос, частями | Свежие | Низкий | Отлично | Высокая | Да |\n| SSG | При сборке | До следующей сборки | Минимальный | Отлично | Нет | Нет |\n| ISR | При сборке + в фоне | Задержка = revalidate | Минимальный | Отлично | Низкая | Да |\n| PPR | Оболочка при сборке, дыры на запрос | Оболочка кэш, дыры свежие | Минимальный | Отлично | Средняя | Да |\n| Islands | При сборке/запросе, JS точечно | Зависит | Низкий | Отлично | Низкая | Опционально |\n\n## 3. Схема выбора стратегии\n\nСтратегию выбирают **для каждой страницы (а в App Router — для каждого куска страницы)**, а не для всего проекта. Первый проход — четыре вопроса о HTML; второй — отдельный вопрос о том, сколько JS гидратировать.\n\n[дерево выбора стратегии: 4 вопроса, 6 исходов]\n\nИдите сверху вниз: если контент не нужен в HTML — CSR; общий для всех — выбор по частоте изменений; персональный — по тому, вся ли страница зависит от пользователя.\n\n### Критерии и в какую сторону они толкают\n\n| Критерий | Толкает к статике (SSG/ISR/PPR-оболочка) | Толкает к динамике (SSR/стриминг) | Толкает к клиенту (CSR/острова) |\n| --- | --- | --- | --- |\n| SEO и превью ссылок | Важны | Важны и данные свежие | Не важны (за логином) |\n| Персонализация | Нет или в маленьком блоке | Вся страница зависит от cookies/сессии | Персональные данные не нужны в HTML |\n| Частота изменений данных | При деплое, минуты–часы | Каждый запрос, секунды | Реалтайм после загрузки (WebSocket) |\n| Число страниц | Сотни/тысячи — ISR + генерация по требованию | Бесконечно (поиск, фильтры) | Не важно |\n| Требования к TTFB/LCP | Жёсткие — CDN | Допустимо ожидание данных | LCP не критичен |\n| Стоимость инфраструктуры | Минимальная (CDN) | Сервер на каждый запрос | Статический хостинг |\n| Где лежат данные | Доступны при сборке | Только в момент запроса (cookies, гео) | Только в браузере (localStorage, геолокация) |\n| Интерактивность | Мало → Server Components | — | Много → Client Components |\n\n### Второй проход: сколько JS\n\n- По умолчанию — Server Components; `'use client'` только на интерактивных листьях (кнопки, формы, вкладки).\n- Код, который трогает `window` при импорте или не нужен для SEO и первого экрана, — `dynamic(..., { ssr: false })`.\n- Тяжёлое, но редкое (модалки, редакторы) — [`next/dynamic`](#8-nextdynamic-ssr-truefalse-и-типичные-ловушки) по условию.\n- Реалтайм-обновления (чат, котировки) — Client Component поверх серверного первого рендера.\n\n### Правила при сомнениях\n\n1. Начинайте со статики и уходите в динамику только ради конкретного требования.\n2. Если динамика нужна в одном блоке — не делайте динамической всю страницу ([раздел 4](#4-комбинации-стратегий-на-одной-странице)).\n3. Не путайте свежесть с динамикой: «обновляется раз в 5 минут» — это ISR, а не SSR.\n\n## 4. Комбинации стратегий на одной странице\n\nГлавный вопрос комбинаций — **гранулярность**: на каком уровне фреймворк позволяет выбирать стратегию. Pages Router — одна стратегия на страницу; App Router до Cache Components — на маршрут (сегмент) с кэшем на уровне fetch; App Router с Cache Components (Next.js 16) — на уровне компонента.\n\n| Окружение | Гранулярность | Как сделать «почти всё SSG, кусок динамики» |\n| --- | --- | --- |\n| Pages Router | Страница: либо `getStaticProps`, либо `getServerSideProps` | SSG/ISR-страница + динамика через клиентский fetch или `dynamic(..., { ssr: false })` |\n| App Router (Next 13–15, без PPR) | Маршрут: одно `cookies()` делает весь маршрут динамическим | Вынести динамику в Client Component с fetch на клиенте или в отдельный route handler |\n| App Router + Cache Components (Next 16) | Компонент: статическая оболочка + дыры в `<Suspense>` | PPR из коробки: динамика в Suspense, кэшируемое — `'use cache'` |\n\n### Паттерн A: статическая страница + клиентский островок (работает везде)\n\nСтраница — SSG/ISR, общая для всех. Персональный кусок (корзина, «Привет, Иван», избранное) — Client Component, который после гидратации делает запрос к API (SWR / TanStack Query).\n\n- **В HTML:** контент + скелетон на месте персонального блока.\n- **Цена:** дополнительный запрос после загрузки JS, мелькание скелетона, CLS если не зарезервировать место.\n- **Когда:** персональные данные не нужны для SEO, а страница должна оставаться кэшируемой на CDN.\n\n### Паттерн B: PPR — статическая оболочка + серверные дыры (Next.js 16)\n\n```tsx\n// next.config.ts → cacheComponents: true\nexport default function ProductPage({ params }) {\n  return (\n    <>\n      <ProductInfo params={params} />   {/* 'use cache' → в статической оболочке */}\n      <Suspense fallback={<CartSkeleton />}>\n        <Cart />                         {/* читает cookies() → дыра, рендер на запрос */}\n      </Suspense>\n    </>\n  )\n}\n```\n\n- **В ответе:** сначала с CDN мгновенно уходит оболочка с фолбэками, затем в **том же HTTP-ответе** досылается HTML корзины + её RSC payload.\n- **Отличие от паттерна A:** нет второго круга «загрузился JS → пошёл fetch», данные подтягиваются на сервере, рядом с БД, а Server Component корзины не добавляет JS.\n- Правило [Cache Components](#66-cache-components-nextjs-16): всё, что читает рантайм-данные (`cookies()`, `headers()`, `searchParams`, некэшированный fetch) и не обёрнуто в `<Suspense>`, — ошибка сборки. Это заставляет явно размечать границу «статика/динамика».\n\n### Паттерн C: streaming SSR с Suspense\n\nВся страница динамическая, но медленные куски обёрнуты в `<Suspense>`. От PPR отличается тем, что оболочка тоже рендерится на каждый запрос (не с CDN). Хорошо для страниц, где почти всё персональное.\n\n### Паттерн D: персонализация через middleware/proxy + статические варианты\n\nЗаранее генерируются варианты страницы (локали, A/B-ветки, регионы) как SSG. `middleware.ts` (в Next 16 — `proxy.ts`) смотрит cookie/гео и делает rewrite на нужный вариант. Персонализация без SSR, всё отдаётся с CDN. Годится, когда вариантов мало.\n\n### Паттерн E: разная свежесть внутри статики\n\nВ App Router у каждого fetch/кэшируемой функции своя `revalidate`/`cacheLife`. Например, описание товара — `cacheLife('days')`, цена — `cacheLife('minutes')`. Без Cache Components действует правило: у маршрута итоговое `revalidate` = минимальное из всех fetch и сегментов.\n\n### Паттерн F: статическая страница + мутации\n\nСтраница SSG/ISR, а изменения (форма, лайк, отзыв) — через Server Action или API-роут, после которых вызывается `revalidatePath`/`revalidateTag` (или `updateTag` в Next 16, если пользователь должен сразу увидеть свои изменения).\n\n### Паттерн G: SSR/SSG-страница + клиент-онли компонент\n\nКарты, графики, редакторы, всё, что трогает `window` при импорте, — через `dynamic(() => import('./Map'), { ssr: false })`. Остальная страница рендерится на сервере, на месте компонента в HTML — только `loading`. Подробно — в [разделе 8](#8-nextdynamic-ssr-truefalse-и-типичные-ловушки).\n\n### Как не «отравить» статическую страницу\n\n- Одно обращение к `cookies()`/`headers()` в layout делает динамическим **каждый** маршрут под ним (без Cache Components).\n- `fetch(..., { cache: 'no-store' })` или `export const dynamic = 'force-dynamic'` — то же самое.\n- Чтение `searchParams` в странице — динамика. Если параметр нужен только клиенту, читайте его в Client Component через `useSearchParams()` внутри `<Suspense>`.\n- Проверка: вывод `next build` показывает значок у каждого маршрута (○ static, ● SSG с generateStaticParams/getStaticProps, ƒ dynamic, ◐ partial prerender).\n\n## 5. Next.js Pages Router\n\nВ Pages Router твоя интуиция верна: **каждый компонент страницы рендерится на сервере в HTML (при сборке или на запрос), а затем весь его JS скачивается и гидратируется в браузере** — в том числе компоненты без хуков и без интерактивности. Понятия Server Component здесь нет: в терминах App Router всё в Pages Router — «клиентские компоненты, которые ещё и SSR-ятся».\n\n### 5.1 Функции данных и стратегии\n\n| Что экспортирует страница | Стратегия | Когда выполняется |\n| --- | --- | --- |\n| Ничего (нет функций данных) | Automatic Static Optimization: SSG без данных | HTML при `next build` |\n| `getStaticProps` | SSG | При сборке (в dev — на каждый запрос) |\n| `getStaticProps` + `revalidate: N` | ISR | При сборке + в фоне не чаще раза в N с |\n| `getStaticPaths` + `getStaticProps` | SSG динамических путей `[slug]` | При сборке для перечисленных путей, остальные — по `fallback` |\n| `getServerSideProps` | SSR | На каждый запрос |\n| `getInitialProps` (устаревшее) | SSR | Первый запрос — сервер; клиентская навигация — **в браузере** (код попадает в бандл) |\n\nОдна страница = одна стратегия: нельзя совместить `getStaticProps` и `getServerSideProps`. Динамику внутри SSG-страницы делают только на клиенте ([раздел 4](#4-комбинации-стратегий-на-одной-странице), паттерн A).\n\n### 5.2 Что приходит при первом запросе\n\n```html\n<html>\n  <body>\n    <div id=\"__next\">…полный HTML страницы…</div>\n    <script id=\"__NEXT_DATA__\" type=\"application/json\">\n      {\"props\":{\"pageProps\":{…}},\"page\":\"/blog/[slug]\",\"query\":{…},\"buildId\":\"…\",\"isFallback\":false}\n    <\/script>\n    <script src=\"/_next/static/chunks/webpack-….js\"><\/script>\n    <script src=\"/_next/static/chunks/framework-….js\"><\/script>   <!-- React, ReactDOM -->\n    <script src=\"/_next/static/chunks/main-….js\"><\/script>        <!-- роутер Next -->\n    <script src=\"/_next/static/chunks/pages/_app-….js\"><\/script>\n    <script src=\"/_next/static/chunks/pages/blog/[slug]-….js\"><\/script>\n  </body>\n</html>\n```\n\n1. **HTML** — полная разметка всех компонентов, включая клиентские с хуками (в начальном состоянии).\n2. **`__NEXT_DATA__`** — props из `getStaticProps`/`getServerSideProps`, сериализованные в JSON. Они нужны, чтобы при гидратации React получил тот же результат, что и на сервере. Всё, что вернёте в props, — **в HTML и видно всем**, поэтому не возвращайте лишние поля (раздувают HTML и утечка данных).\n3. **JS** — код **всех** компонентов страницы + `_app`. Не попадают в бандл: `getStaticProps`, `getServerSideProps`, `getStaticPaths` и модули, импортированные только ими (Next вырезает их на этапе компиляции), а также `_document` и API-роуты.\n\n### 5.3 Клиентская навигация (next/link)\n\nПри переходе HTML не запрашивается. Next скачивает JS-чанк страницы (обычно уже предзагружен при появлении ссылки во viewport) и JSON с props: `/_next/data/<buildId>/blog/hello.json`. Для SSG этот JSON — статический файл; для `getServerSideProps` — **запрос на сервер при каждом переходе**.\n\n### 5.4 Что происходит с хуками при SSG/SSR\n\n- `useState(initial)` — на сервере рендерится с `initial`, в HTML попадает это значение.\n- `useEffect` / `useLayoutEffect` — на сервере не выполняются; срабатывают после гидратации. Поэтому fetch в `useEffect` = данные **не попадут** в HTML.\n- `useRouter().query` на статической странице без `getStaticProps`/`getServerSideProps` при первом рендере пуст (`router.isReady === false`), заполняется после гидратации.\n- Код, который на верхнем уровне компонента читает `window`, `localStorage`, `Date.now()`, `Math.random()`, даёт разный результат на сервере и клиенте → **hydration mismatch**.\n\n### 5.5 getStaticPaths и fallback\n\n| `fallback` | Неизвестный путь при запросе | Что видит пользователь | Когда использовать |\n| --- | --- | --- | --- |\n| `false` | 404 | 404 | Все пути известны при сборке, их немного |\n| `true` | Сразу отдаётся «фолбэк-версия» страницы, генерация идёт в фоне | Сначала `router.isFallback === true` и пустые props (нужен скелетон), потом подгружается JSON и страница перерисовывается; следующие запросы получают готовый HTML | Очень много страниц, важна мгновенная отдача |\n| `'blocking'` | Сервер рендерит страницу как SSR и ждёт | Сразу готовый HTML (без скелетона); результат кэшируется как статический | Много страниц, важно SEO и нет желания делать фолбэк-UI |\n\nНюанс `fallback: true`: компонент должен уметь рендериться без props (`if (router.isFallback) return <Skeleton/>`). Для поисковых ботов Next обычно отдаёт уже отрендеренную страницу, как при `'blocking'`. В App Router аналог — `dynamicParams` (`true` ≈ blocking, `false` ≈ 404).\n\n### 5.6 Оптимизация бандла в Pages Router\n\n- Тяжёлую обработку (парсинг markdown, форматирование, фильтрация) переносите в `getStaticProps`: тогда библиотека остаётся на сервере, в клиент уходят только готовые данные.\n- Тяжёлые редко используемые компоненты — через `next/dynamic` (выносятся в отдельный чанк).\n- Анализ — `@next/bundle-analyzer`.\n\n## 6. Next.js App Router\n\nКороткий ответ на главный вопрос: **в App Router Client Components (`'use client'`) тоже рендерятся на сервере в HTML (при сборке или на запрос) и потом гидратируются — ровно как в Pages Router.** Новое — Server Components: они тоже дают HTML, но их JS **никогда не попадает в браузер** и они не гидратируются. `'use client'` значит «этот компонент нужен ещё и в браузере», а не «рендерить только в браузере».\n\n### 6.1 Два вида компонентов\n\n|  | Server Component (по умолчанию) | Client Component (`'use client'`) |\n| --- | --- | --- |\n| Где выполняется | Только на сервере (при сборке или на запрос) | На сервере (пререндер в HTML) **и** в браузере |\n| Есть ли в HTML первого запроса | Да | Да (с начальным состоянием) |\n| JS в бандле | Нет | Да |\n| Гидратация | Нет | Да |\n| Хуки состояния/эффекты, обработчики событий, `window` | Нельзя | Можно |\n| async/await, доступ к БД, секреты, fs | Можно | Нельзя (секреты утекут) |\n| Как попадает в браузер | Как готовый результат в RSC payload | Как ссылка на модуль в payload + JS-чанк |\n\n### 6.2 Граница `'use client'`\n\n- Директива ставит **границу**: файл с ней и всё, что он импортирует, попадает в клиентский граф модулей и в бандл.\n- Server Component может импортировать и рендерить Client Component. Client Component **не может импортировать** Server Component — но может получить его как `children` или проп (композиция). Тогда серверная часть останется серверной:\n\n```tsx\n// layout.tsx (server)\n<ClientTabs>            {/* клиентский, в бандле */}\n  <ServerArticle />     {/* серверный, в бандл не попадёт, приходит готовым в payload */}\n</ClientTabs>\n```\n\n- Пропсы, передаваемые с сервера в Client Component, должны сериализоваться (JSON + Date, Map, Set, Promise, JSX). Функции нельзя, кроме Server Actions. Все эти пропсы оказываются в RSC payload внутри HTML — то же правило «не передавать лишнего», что и с `__NEXT_DATA__`.\n- Ставьте `'use client'` как можно ниже по дереву (на кнопке, а не на всей странице) — это напрямую уменьшает бандл.\n- Пакеты `server-only` / `client-only` превращают случайный импорт не в ту среду в ошибку сборки.\n\n### 6.3 Конвейер первого запроса\n\n1. **RSC-рендер.** Сервер выполняет Server Components (с await данных). Результат — RSC payload: сериализованное дерево, где серверные компоненты уже «развёрнуты» в обычные элементы (`div`, текст), а на месте клиентских стоят ссылки «модуль X из чанка Y, вот его пропсы».\n2. **SSR в HTML.** Из payload + кода клиентских компонентов React рендерит HTML. Здесь клиентские компоненты выполняются на сервере с начальным состоянием.\n3. **Отправка.** В ответе: HTML, тот же payload, встроенный строками `self.__next_f.push([1,\"…\"])`, и `<script>` только для чанков **клиентских** компонентов этого маршрута + рантайма React/роутера.\n4. **В браузере.** HTML показан сразу. React читает payload, восстанавливает дерево и гидратирует только клиентские компоненты. Серверные части просто «принимаются» как есть.\n\nПобочный эффект: текст серверных компонентов приходит **дважды** — в HTML и в payload. Это цена за то, что клиентский роутер может обновлять дерево без перезагрузки. Крупный статический контент всё равно обычно дешевле, чем JS, который бы его рендерил.\n\n### 6.4 Клиентская навигация\n\n`<Link>` запрашивает не HTML и не JSON-props, а **RSC payload** нового маршрута (запрос с заголовком `RSC: 1` / параметром `?_rsc=`). Приходят только изменившиеся сегменты: общие layout не перерендериваются и сохраняют состояние. Плюс докачиваются JS-чанки новых клиентских компонентов, если их ещё нет. Payload хранится в клиентском Router Cache; ссылки во viewport предзагружаются (для динамических маршрутов — до ближайшего `loading.tsx`).\n\n### 6.5 Статический и динамический рендеринг (Next.js 13–15, без Cache Components)\n\nМаршрут **статический по умолчанию** и пререндерится при `next build` в HTML + `.rsc`-файл (Full Route Cache). Он становится **динамическим** (рендер на каждый запрос), если где-то в дереве:\n\n- вызывается `cookies()`, `headers()`, `connection()`, `draftMode()`;\n- читаются `searchParams` страницы;\n- `fetch` с `cache: 'no-store'` (в Next 15 fetch по умолчанию не кэшируется, но маршрут остаётся статическим, пока нет динамических API);\n- `export const dynamic = 'force-dynamic'` или `revalidate = 0`.\n\nАналоги Pages Router: `generateStaticParams` ≈ `getStaticPaths`; `export const revalidate = 60` или `fetch(url, { next: { revalidate: 60 } })` ≈ ISR; `dynamicParams` ≈ `fallback`; `revalidatePath`/`revalidateTag` ≈ on-demand ISR. Функции `getStaticProps`/`getServerSideProps` в App Router нет — данные читаются прямо в async Server Components.\n\n### 6.6 Cache Components (Next.js 16)\n\nС флагом `cacheComponents: true` логика переворачивается: данные **динамические по умолчанию**, кэширование явное, гранулярность — компонент.\n\n- **Статическое автоматически:** синхронный код, импорты, вычисления без рантайм-данных — попадает в статическую оболочку при сборке.\n- **Кэшируемое:** `'use cache'` на файле, компоненте или функции. Время жизни — `cacheLife('minutes' | 'hours' | 'days' | …)`, теги — `cacheTag()`. Внутри `'use cache'` нельзя читать `cookies()`/`headers()`/`searchParams` — их передают аргументами. Есть варианты `'use cache: remote'` и `'use cache: private'`.\n- **Динамическое:** всё, что читает рантайм-данные, обязано быть внутри `<Suspense>` — это «дыры» PPR, которые стримятся в том же ответе.\n- **Инвалидация:** `revalidateTag(tag, profile)` — фоново (stale-while-revalidate), `updateTag(tag)` — сразу, чтобы пользователь в том же запросе увидел свои изменения (только в Server Actions).\n- `unstable_cache` и `experimental.ppr` заменены; сегментные конфиги вроде `dynamic`/`revalidate` заменяются `'use cache'` + `cacheLife`. Не работает в Edge-рантайме и при `output: 'export'`.\n\n### 6.7 Стриминг и loading.tsx\n\n`loading.tsx` автоматически оборачивает страницу сегмента в `<Suspense>`. Внутри можно ставить свои `<Suspense>`. Порядок в ответе: сначала оболочка + fallback-и, потом по мере готовности — куски HTML с инструкцией вставить их на место и соответствующие строки payload. Клиентские компоненты внутри каждого куска гидратируются независимо (селективная гидратация).\n\n### 6.8 Хуки в App Router при SSG и SSR\n\nВ Client Component всё как в Pages Router: на сервере рендер с начальным `useState`, `useEffect` — только в браузере, обращение к `window` при рендере — mismatch. `useSearchParams()` на статическом маршруте заставляет компонент до ближайшего `<Suspense>` рендериться только на клиенте (без Suspense вся страница уйдёт в клиентский рендеринг до этой границы, а `next build` выдаст ошибку/предупреждение). В Server Component хуков состояния и эффектов нет вообще.\n\n## 7. Pages vs App: что приходит в первом запросе\n\nГлавное различие: в Pages Router в браузер уходит JS **каждого** компонента страницы; в App Router — только компонентов за границей `'use client'`. HTML в обоих случаях полный, если данные получены на сервере.\n\n### 7.1 Компонент × режим: HTML, JS, данные\n\n| Роутер | Компонент и режим | В HTML первого ответа | JS в бандле | Данные для гидратации | Гидратируется |\n| --- | --- | --- | --- | --- | --- |\n| Pages | Любой компонент на SSG/ISR-странице | Да, сгенерирован при сборке | Да | `__NEXT_DATA__` (props из `getStaticProps`) | Да |\n| Pages | Любой компонент на SSR-странице | Да, на каждый запрос | Да | `__NEXT_DATA__` (props из `getServerSideProps`) | Да |\n| Pages | Компонент с `useState`/`useEffect` | Да, начальное состояние; результат эффекта — нет | Да | — | Да |\n| Pages / App | `dynamic(..., { ssr: true })` (по умолчанию) | Да | Да, отдельным чанком, грузится сразу | Как у родителя | Да |\n| Pages / App | `dynamic(..., { ssr: false })` | Нет, только `loading` | Да, отдельный чанк, рендер в браузере | — | Нет, монтируется на клиенте |\n| App | Server Component на статическом маршруте | Да, при сборке | **Нет** | Его результат лежит в RSC payload | Нет |\n| App | Server Component на динамическом маршруте | Да, на каждый запрос | Нет | RSC payload | Нет |\n| App | Server Component в `<Suspense>` (PPR-дыра / стриминг) | Сначала fallback, затем досылается в том же ответе | Нет | RSC payload, по частям | Нет |\n| App | Client Component на статическом маршруте | Да, при сборке, начальное состояние | Да | Ссылка на модуль + сериализованные пропсы в RSC payload | Да |\n| App | Client Component с fetch в `useEffect` | Только начальное состояние/скелетон | Да | Запрос к API после гидратации | Да |\n| App | Client Component с `useSearchParams()` на статическом маршруте | Fallback ближайшего `<Suspense>` | Да | — | Рендерится на клиенте до границы |\n| App | Server Component, переданный как `children` в Client Component | Да | Нет | RSC payload | Нет (клиентская обёртка — да) |\n\n### 7.2 Роутеры целиком\n\n| Аспект | Pages Router | App Router |\n| --- | --- | --- |\n| Компоненты по умолчанию | Все в бандле и гидратируются | Server Components: без JS и гидратации |\n| Где получают данные | `getStaticProps` / `getServerSideProps` на уровне страницы | async Server Components где угодно в дереве |\n| Как данные доходят до клиента | JSON в `__NEXT_DATA__` | RSC payload в `self.__next_f` |\n| Навигация запрашивает | JS-чанк + `/_next/data/…json` | RSC payload только изменившихся сегментов |\n| Layout при навигации | `_app` общий, вложенных layout нет | Вложенные layout сохраняют состояние |\n| Гранулярность стратегии | Страница | Маршрут (Next 13–15) / компонент (Next 16 + Cache Components) |\n| Стриминг и Suspense на сервере | Нет | Да (`loading.tsx`, `<Suspense>`) |\n| Мутации | API-роуты | Server Actions + route handlers |\n| Типичный размер JS | Растёт со всей страницей | Растёт только с клиентскими компонентами |\n\n### 7.3 Пример на одной странице блога\n\nСтатья (markdown → HTML) + кнопка «лайк» + блок комментариев.\n\n- **Pages + SSG:** HTML всей страницы; в бандле — статья, кнопка, комментарии и, если markdown парсится в компоненте, сам парсер; markdown-текст дублируется в `__NEXT_DATA__`.\n- **App + SSG:** HTML всей страницы; в бандле — только `LikeButton` и `Comments` (`'use client'`); статья и парсер остаются на сервере, результат статьи — в RSC payload.\n\n## 8. next/dynamic, ssr: true/false и типичные ловушки\n\n`next/dynamic` — это `React.lazy` + `Suspense` + поддержка SSR и предзагрузки чанков. Он решает **одну** задачу — вынос кода в отдельный чанк; флаг `ssr` решает **вторую** — рендерить ли компонент на сервере.\n\n### 8.1 ssr: true (по умолчанию)\n\n```tsx\nconst Reviews = dynamic(() => import('./Reviews'), { loading: () => <Skeleton /> })\n```\n\n- Компонент **рендерится на сервере** и есть в HTML.\n- Его код вынесен в отдельный чанк, но Next знает, что он понадобится для гидратации, и подключает этот чанк сразу. Экономии на первой загрузке почти нет.\n- Выигрыш появляется, когда компонент рендерится **по условию** (модалка, вкладка, админ-панель): пока условие ложно, чанк не качается.\n\n### 8.2 ssr: false\n\n```tsx\n'use client' // в App Router обязательно: в Server Component ssr:false запрещён\nconst Map = dynamic(() => import('./Map'), { ssr: false, loading: () => <div style={{ height: 400 }} /> })\n```\n\n- На сервере на месте компонента рендерится только `loading` (или ничего).\n- В браузере после гидратации качается чанк и компонент монтируется — никакой гидратации, значит, и никакого mismatch.\n- **Когда:** библиотеки, которые трогают `window`/`document` при импорте (Leaflet, некоторые графики и редакторы), UI, зависящий от `localStorage`/размеров окна, тяжёлые виджеты ниже первого экрана.\n- **Цена:** содержимого нет в HTML (SEO), задержка появления, CLS, если `loading` не держит размер.\n\n### 8.3 Нюансы в App Router\n\n- `dynamic()` для **Server Component** не делит его код (он и так не идёт в браузер) — лениво грузятся только клиентские компоненты внутри него.\n- Именованный экспорт: `dynamic(() => import('./charts').then(m => m.LineChart))`.\n- Подгрузка по действию: рендерить dynamic-компонент только после клика или делать `await import('lib')` прямо в обработчике.\n- Альтернативы `ssr: false` для мелочей: флаг `mounted` через `useEffect`, `useSyncExternalStore` с серверным снапшотом, `suppressHydrationWarning` для одного элемента (например, времени).\n\n### 8.4 Ловушки\n\n- **«`'use client'` = CSR».** Нет: такой компонент пререндерится на сервере и гидратируется. Только-клиентский рендер — это `ssr: false`, `useEffect` или `useSearchParams` без серверного значения.\n- **Hydration mismatch.** Причины: `window`/`localStorage` в рендере, `Date.now()`/`Math.random()`, форматирование дат по локали/часовому поясу, `typeof window !== 'undefined'` в JSX, невалидная вложенность (`<p><div>`), расширения браузера.\n- **`'use client'` слишком высоко** (на странице или layout) — весь подграф уходит в бандл. Опускайте границу к интерактивным листьям; провайдеры контекста — отдельный клиентский файл, `children` остаются серверными.\n- **Огромные пропсы в Client Component** — сериализуются в payload (и в HTML). Передавайте только нужные поля.\n- **Секреты.** Импорт серверного модуля в клиентский файл тянет его в бандл. Используйте `server-only`; переменные окружения без `NEXT_PUBLIC_` в браузере — `undefined`.\n- **Отравление статики.** `cookies()`/`headers()` в корневом layout делает динамическими все маршруты (без Cache Components).\n- **SEO-контент через fetch в `useEffect`** — его нет в HTML. Получайте на сервере.\n- **`getServerSideProps` для редко меняющихся данных** — платите SSR на каждый запрос там, где хватило бы ISR.\n- **`fallback: true` без обработки `router.isFallback`** — падение на пустых props.\n- **Barrel-файлы и большие UI-библиотеки** раздувают клиентские чанки; помогает `optimizePackageImports` и прямые импорты.\n\n## 9. Шпаргалка и самопроверка\n\n### Пять правил, которые объясняют почти всё\n\n1. Стратегия решает, **кто и когда делает HTML**; RSC и острова решают, **сколько JS гидратировать**. Это две независимые оси.\n2. Всё, что рендерится на сервере и при этом нужно в браузере, приходит **дважды**: как HTML и как данные для гидратации (`__NEXT_DATA__` или RSC payload).\n3. В Pages Router бандл = все компоненты страницы. В App Router бандл = только то, что за `'use client'`.\n4. `'use client'` ≠ клиентский рендеринг. Без SSR компонент рендерится только при `ssr: false` или если данные берутся в эффекте/из браузерных API.\n5. Одно динамическое чтение (`cookies`, `headers`, `searchParams`, no-store) без Suspense делает динамическим весь маршрут; в Next 16 его нужно обернуть в `<Suspense>`, и тогда оно становится PPR-дырой.\n\n### Соответствие API\n\n| Задача | Pages Router | App Router (Next 13–15) | App Router + Cache Components (Next 16) |\n| --- | --- | --- | --- |\n| SSG | `getStaticProps` | Статический маршрут по умолчанию | Статическая оболочка / `'use cache'` |\n| Динамические пути | `getStaticPaths` | `generateStaticParams` | `generateStaticParams` |\n| Неизвестные пути | `fallback` | `dynamicParams` | `dynamicParams` |\n| ISR | `revalidate` в `getStaticProps` | `export const revalidate`, `next.revalidate` в fetch | `cacheLife(...)` |\n| On-demand ISR | `res.revalidate(path)` | `revalidatePath`, `revalidateTag` | `revalidateTag(tag, profile)`, `updateTag` |\n| SSR | `getServerSideProps` | `cookies()`/`headers()`/`force-dynamic` | Рантайм-данные внутри `<Suspense>` |\n| Стриминг | Нет | `loading.tsx`, `<Suspense>` | `loading.tsx`, `<Suspense>` |\n| Только клиент | `dynamic(..., { ssr: false })` | То же, только из Client Component | То же |\n\n### Вопросы для самопроверки\n\n- [ ] Страница на SSG содержит компонент со `useState(0)` и `useEffect`, который ставит 5. Что будет в HTML и что увидит пользователь?\n- [ ] Почему в App Router текст статьи присутствует и в HTML, и в `self.__next_f.push`? Зачем это нужно?\n- [ ] Client Component получил Server Component через `children`. Попадёт ли код серверного компонента в бандл?\n- [ ] В корневом layout добавили `cookies()` для темы. Что стало со всеми статическими страницами и как это исправить тремя способами?\n- [ ] Чем `fallback: true` отличается от `'blocking'` для пользователя и для поискового бота?\n- [ ] Чем PPR отличается от паттерна «SSG + fetch в `useEffect`» по числу сетевых кругов и по JS?\n- [ ] Даёт ли `dynamic(() => import('./X'))` без `ssr: false` экономию на первой загрузке? Когда даёт?\n- [ ] Почему `ssr: false` нельзя использовать прямо в Server Component и как обойти?",Zu="# Webpack: чанки, рантайм, реестр модулей и синглтоны\n\n## 1. Общая картина: модуль, чанк, рантайм\n\nWebpack берёт сотни твоих файлов, нумерует каждый как модуль и раскладывает модули по нескольким файлам-чанкам. В браузере маленький рантайм знает, где какой чанк лежит, и выполняет модули по требованию.\n\n**Четыре базовых понятия:**\n\n| Понятие | Что это простыми словами | Пример |\n| --- | --- | --- |\n| Модуль | Один исходный файл после сборки: функция-обёртка с кодом файла и числовым id | `src/store.js` → модуль `777` |\n| Чанк | Файл, который реально скачивает браузер; «посылка» с одним или несколькими модулями | `static/chunks/482.a1b2c3.js` |\n| Бандл | Всё, что получилось после сборки, вместе | папка `.next/static` |\n| Рантайм | Маленький кусок кода webpack, который грузит чанки и выполняет модули | `webpack-[hash].js` |\n\nГлавная мысль: **модуль и чанк — разные вещи**. Модуль — единица кода, чанк — единица загрузки по сети. Один модуль может лежать в одном чанке, а в одном чанке — сотня модулей.\n\n**Из чего состоит клиентская сборка Next.js (webpack):**\n\n| Файл в `.next/static/chunks` | Что внутри | Когда грузится |\n| --- | --- | --- |\n| `webpack-[hash].js` | Рантайм: таблица чанков, реестр и кэш модулей, функции загрузки | Первым, на каждой странице |\n| `framework-[hash].js` | React, react-dom, scheduler | Сразу; меняется редко, долго живёт в кэше браузера |\n| `main-[hash].js` / `main-app-[hash].js` | Код самого Next: роутер, гидрация | Сразу |\n| `pages/...` или `app/.../page-[hash].js` | Код конкретного роута | При заходе на роут |\n| `[число или хеш].js` | Общие чанки (splitChunks) и чанки динамических импортов | По необходимости |\n\nВ папке `.next/` рядом лежат **манифесты** — JSON-файлы, которые сборка пишет для сервера:\n\n- `build-manifest.json` / `app-build-manifest.json` — какие чанки нужны какой странице; по нему сервер вставляет `<script>` в HTML.\n- `react-loadable-manifest.json` — какие чанки стоят за каждым `next/dynamic`; нужен для SSR.\n\nМанифесты читает сервер. Браузер ими не пользуется: всё нужное ему уже вшито в рантайм.\n\n## 2. Во что превращается import()\n\nПри сборке `import('./Heavy')` заменяется на два числа: **какой чанк скачать** и **какой модуль из него выполнить**. Путей к файлам в твоём коде после сборки нет.\n\nИсходник:\n\n```js\nconst Heavy = dynamic(() => import('./Heavy'))\n```\n\nПосле сборки (упрощённо):\n\n```js\nconst Heavy = dynamic(() =>\n  __webpack_require__.e(482)               // 482 = chunkId: какой файл скачать\n    .then(() => __webpack_require__(9123)) // 9123 = moduleId: что выполнить\n)\n```\n\nПуть к файлу вычисляется уже в браузере из двух кусков рантайма:\n\n```js\n__webpack_require__.p = \"/_next/\"                       // publicPath — корень всех ассетов\n__webpack_require__.u = (chunkId) =>                     // таблица «id → имя файла»\n  \"static/chunks/\" + chunkId + \".\" + { 482: \"a1b2c3\", 517: \"d4e5f6\" }[chunkId] + \".js\"\n\n// итог: /_next/static/chunks/482.a1b2c3.js\n```\n\nЧто важно запомнить:\n\n- Таблица «id → файл» **статичная**: её пишет сборка, в ней сразу есть ВСЕ чанки приложения, и на клиенте она не меняется.\n- Хеш в имени (`a1b2c3`) зависит от содержимого. Поменял код → новое имя файла → браузер скачает заново. Не поменял → возьмёт из кэша.\n- Рантайм меняется при каждом изменении любого чанка (ведь в нём таблица хешей). Поэтому он вынесен в отдельный маленький файл — чтобы не ломать кэш больших чанков.\n- Обычный статический `import x from './x'` превращается просто в `__webpack_require__(id)` без `.e()`: модуль уже лежит в том же или заранее загруженном чанке.\n\n## 3. Что происходит, когда условие становится true\n\nПока условие ложно, ничего не грузится. Когда оно стало истинным, срабатывает цепочка из семи шагов.\n\n```jsx\n{isOpen && <Heavy />}\n```\n\n1. **React рендерит `<Heavy />`.** На самом деле это обёртка `next/dynamic` (внутри `React.lazy` + `Suspense`). Обёртка вызывает твой лоадер `() => import('./Heavy')`, а пока ждёт — показывает fallback (`loading`).\n2. **Вызывается `__webpack_require__.e(482)`.** Он смотрит в `installedChunks[482]`:\n   - `0` — чанк уже загружен → сразу к шагу 6;\n   - промис — чанк уже грузится → вернуть тот же промис (второго запроса не будет);\n   - `undefined` — никто ещё не грузил → дальше.\n3. **Рантайм строит URL** через `.p + .u(482)` и записывает в `installedChunks[482]` промис «идёт загрузка».\n4. **В `<head>` добавляется `<script src=\"/_next/static/chunks/482.a1b2c3.js\">`.** Если у чанка есть CSS — ещё `<link rel=\"stylesheet\">`. Если чанку нужны другие незагруженные чанки, они грузятся параллельно через `Promise.all`.\n5. **Файл скачался и выполнился.** Он ничего не запускает, а только «сдаёт посылку» рантайму (формат ниже). Рантайм кладёт фабрики модулей в реестр `__webpack_require__.m`, ставит `installedChunks[482] = 0` и резолвит промис.\n6. **Вызывается `__webpack_require__(9123)`.** Он проверяет кэш `__webpack_require__.c`; модуля там нет, поэтому выполняет фабрику и кладёт её `exports` в кэш.\n7. **React получает компонент.** `lazy` резолвится, Suspense убирает fallback, на экране появляется настоящий `Heavy`.\n\nЕсли чанк уже загружен (`0`), рантайм сразу идёт к `require`; иначе скачивает файл (или ждёт уже идущую загрузку), регистрирует модули и только потом выполняет нужный.\n\nТак выглядит сам файл чанка:\n\n```js\n(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([\n  [482],                                  // id чанков в этом файле\n  {\n    9123: (module, exports, require) => { /* код Heavy.jsx */ },\n    9124: (module, exports, require) => { /* его зависимость */ }\n  }\n])\n```\n\nРантайм заранее подменил `push` у этого массива своей функцией (`webpackJsonpCallback`). Поэтому «положить в массив» на самом деле означает «зарегистрировать модули в рантайме». Имя `webpackChunk_N_E` — это имя глобального массива в Next.js; его можно набрать в консоли и увидеть все пришедшие чанки.\n\n## 4. Реестр модулей и кэш\n\nВ рантайме три хранилища, и они отвечают на три разных вопроса. Путать их — самая частая ошибка в понимании.\n\n| Хранилище | Ключ | Что лежит | Отвечает на вопрос |\n| --- | --- | --- | --- |\n| `installedChunks` | chunkId | `0` / промис / нет записи | «Этот ФАЙЛ уже скачан?» |\n| `__webpack_require__.m` (реестр) | moduleId | Фабрика модуля — его код, ещё НЕ выполненный | «Код этого модуля у нас есть?» |\n| `__webpack_require__.c` (кэш) | moduleId | `module.exports` — результат выполнения | «Модуль уже ВЫПОЛНЯЛСЯ? Вот его результат» |\n\nРазница между реестром и кэшем — как между рецептом и готовым блюдом. Рецепт (фабрика) попадает в реестр, когда пришёл чанк. Блюдо (exports) попадает в кэш, когда кто-то впервые сделал `require`. Готовится блюдо один раз.\n\nУпрощённый код `__webpack_require__` — его стоит запомнить, он объясняет всё про синглтоны:\n\n```js\nfunction __webpack_require__(moduleId) {\n  const cached = __webpack_require__.c[moduleId]\n  if (cached) return cached.exports              // уже выполняли → тот же объект\n\n  const module = { exports: {} }\n  __webpack_require__.c[moduleId] = module       // кладём в кэш ДО выполнения\n  __webpack_require__.m[moduleId](module, module.exports, __webpack_require__)\n  return module.exports\n}\n```\n\nПочему модуль кладётся в кэш до выполнения: так работают циклические импорты. Если A импортирует B, а B — A, то B получит недостроенный A из кэша, а не уйдёт в бесконечную рекурсию. Отсюда баги вида «импорт равен undefined» при циклах.\n\nИ ещё два факта:\n\n- На одной странице в Next.js **один рантайм → один реестр → один кэш** (настройка `runtimeChunk: 'single'`). Все чанки, которые придут, регистрируются в него же.\n- При клиентской навигации между страницами рантайм не перезагружается, поэтому кэш модулей (и все синглтоны в нём) живёт до полной перезагрузки вкладки.\n\n## 5. splitChunks: как модули раскладываются по чанкам\n\nРешение «какой модуль в каком чанке» webpack принимает при сборке, глядя на граф импортов. В браузере это уже не меняется.\n\n**Откуда берутся чанки:**\n\n1. **Точки входа** — каждая страница или роут даёт свой чанк.\n2. **Динамический `import()`** — всё, что достижимо только через него, уезжает в отдельный чанк. Это «точка разреза».\n3. **splitChunks** — второй проход: выносит из чанков общие модули в отдельные файлы.\n\n**Что делает splitChunks.** Допустим, `zustand` нужен и чанку страницы, и ленивому чанку модалки. Без splitChunks его код лежал бы в обоих файлах и скачивался дважды. splitChunks видит общий модуль и выносит его в отдельный чанк, который затем подгружают оба потребителя. Если общий модуль уже есть в чанке-родителе (который гарантированно загружен), webpack просто не кладёт его в ленивый чанк.\n\nПравила решения (суть): модуль используется в нескольких чанках (`minChunks`), вынесенный кусок не слишком маленький (`minSize`), и странице не придётся качать слишком много файлов параллельно (`maxInitialRequests`, `maxAsyncRequests`). Next.js поставляется со своими правилами (группы `framework`, крупные библиотеки отдельно), и менять их обычно не нужно.\n\n**Дубль кода в файлах ≠ дубль инстанса.** Иногда один модуль всё же оказывается в двух чанках (например, из-за `minSize`). Это лишние байты, но не лишний инстанс: у обеих копий один moduleId, а `__webpack_require__` выполнит модуль один раз (раздел 4).\n\n**Управляющие комментарии** в самом `import()`:\n\n| Комментарий | Что делает |\n| --- | --- |\n| `/* webpackChunkName: \"editor\" */` | Даёт чанку читаемое имя (удобно в Network и анализаторе) |\n| `/* webpackPrefetch: true */` | `<link rel=\"prefetch\">`: скачать в простое, на будущее |\n| `/* webpackPreload: true */` | `<link rel=\"preload\">`: скачать сразу, параллельно с родителем |\n\nВ Next.js больше всего префетчем занимается `<Link>`: он заранее подгружает чанки страниц, на которые ведут видимые ссылки.\n\n## 6. Как webpack резолвит импорт и откуда берётся moduleId\n\n**moduleId привязан к пути файла на диске, а не к имени пакета.** Это главное в разделе и ключ ко всем проблемам с дублями: два разных файла = два разных модуля, даже если в коде оба импорта выглядят как `from 'zustand'`.\n\n**Шаг 1. Резолв: строка импорта → абсолютный путь файла.** Для `import { create } from 'zustand'` в файле `src/features/cart/store.ts` webpack делает то же, что Node:\n\n1. Ищет папку `node_modules/zustand`, начиная с директории импортирующего файла и поднимаясь вверх до корня. **Первая найденная — победила.**\n2. Читает её `package.json` и выбирает файл-вход. Сначала смотрит поле `exports` с условиями (`import`, `require`, `browser`, `react-server`, `default`), если его нет — поля `browser`, `module`, `main`.\n3. Получает абсолютный путь, например `/project/node_modules/zustand/esm/index.mjs`.\n\nНа резолв также влияют `resolve.alias` (и `paths` из tsconfig) и симлинки (`resolve.symlinks`, важно для `npm link` и монорепо).\n\n**Шаг 2. Путь → moduleId.** Каждый уникальный абсолютный путь (точнее, путь + лоадеры + «слой») становится одним модулем и получает id. В продакшене id — короткие числа или хеши (`moduleIds: 'deterministic'`), в dev — читаемые пути (`'named'`). Настройка `deterministic` делает id стабильными между сборками: если модуль не изменился, его id — и хеш чанка — не меняются, и кэш браузера живёт.\n\n**Что из этого следует:**\n\n| Ситуация | Абсолютные пути | Модулей |\n| --- | --- | --- |\n| Два файла импортируют `zustand`, в `node_modules` одна версия | один | 1 |\n| Пакет `A` требует `zustand@4`, твой код — `zustand@5` | `node_modules/zustand` и `node_modules/A/node_modules/zustand` | 2 |\n| Один файл делает `import`, другой (или чужая библиотека) — `require`, и в `exports` разные файлы | `.../esm/index.mjs` и `.../index.js` | 2 |\n| Пакет подключён через `npm link`, у него свой `node_modules/react` | `app/node_modules/react` и `lib/node_modules/react` | 2 |\n\nВо всех случаях «2» рантайм честно считает их разными модулями, выполнит каждый отдельно, и каждый создаст своё состояние.\n\n## 7. Синглтоны: почему store один на все чанки\n\nМодуль выполняется один раз на рантайм, поэтому всё, что создано на верхнем уровне модуля, — синглтон для всех чанков страницы. Никакого особого механизма для этого нет: работает кэш из раздела 4.\n\n**Пример.**\n\n```js\n// src/store.js  → после сборки модуль 777\nimport { create } from 'zustand'\nexport const useCart = create(() => ({ items: [] }))   // создаётся при выполнении модуля\n```\n\n1. Шапка из основного чанка импортирует `useCart` → `require(777)` → в кэше пусто → модуль выполняется → store создан → `c[777]` заполнен.\n2. Через минуту приезжает ленивый чанк корзины. Внутри него тот же `require(777)` (id совпадает, потому что это тот же файл и та же сборка).\n3. В `c[777]` уже лежит модуль → возвращается тот же `useCart`. Новый store не создаётся, шапка и корзина видят одни данные.\n\nТо же самое происходит с самой библиотекой: `zustand`, `react`, `react-redux` тоже модули со своими id, и их внутреннее состояние тоже одно на страницу.\n\n**Два вида «единственности» — не путать:**\n\n| Где создаётся store | Сколько инстансов | От чего зависит |\n| --- | --- | --- |\n| На верхнем уровне модуля (`export const store = createStore()`) | Один на рантайм | От кэша модулей webpack |\n| Внутри компонента / Provider (`useRef(createStore())`) | Один на каждое монтирование Provider | От дерева React; чанки ни при чём |\n\nВо втором случае компонент из ленивого чанка увидит store, только если отрендерен внутри нужного Provider. А сам `Context` тоже создаётся на уровне модуля (`createContext`), так что на него распространяются все проблемы дублей из следующего раздела.\n\n**Условия, при которых синглтон работает** (все три должны выполняться):\n\n1. Один рантайм (одна сборка, один `webpack-*.js` на странице).\n2. Все импорты резолвятся в один и тот же файл на диске.\n3. Один и тот же «слой» сборки (в Next есть серверный, RSC и клиентский, см. раздел 9).\n\n## 8. Дублирование библиотек: причины, симптомы, лечение\n\nДубль библиотеки — это когда один и тот же пакет попал в сборку **из двух разных файлов на диске** и получил два moduleId. Итог: лишние килобайты и, что хуже, два независимых состояния.\n\n**Причины**\n\n| Причина | Как возникает |\n| --- | --- |\n| Несовместимые версии | Пакет требует `^4`, ты ставишь `^5`; пакетный менеджер кладёт вторую копию во вложенный `node_modules` |\n| Библиотека положила зависимость в `dependencies` вместо `peerDependencies` | У неё своя копия `react` или store-библиотеки, даже если версии близки |\n| Dual package hazard | В пакете есть отдельные CJS- и ESM-файлы; один потребитель делает `require`, другой `import` → два файла |\n| `npm link` / монорепо | Локальный пакет тянет зависимости из своего `node_modules`, а не из приложения |\n| Разные пути импорта внутри пакета | `import 'lib'` и `import 'lib/dist/index.js'` могут оказаться разными файлами |\n| Несколько сборок на одной странице | Микрофронтенды, виджеты: у каждой свой рантайм и свой кэш, и даже одинаковые файлы не объединяются |\n\n**Симптомы — как понять, что дело в дубле:**\n\n- Два компонента подписаны на «один» store, но не видят изменений друг друга.\n- `useContext` возвращает значение по умолчанию, хотя Provider стоит выше (два разных `createContext`). У react-redux это ошибка «could not find react-redux context value».\n- Ошибка React «Invalid hook call» — классика двух копий `react`.\n- `instanceof` возвращает `false` для объекта «того же» класса (например, две копии `graphql` или `dayjs`-плагинов).\n- Плагины/настройки библиотеки «не применились»: их зарегистрировали в одной копии, а используется другая (i18n, dayjs, axios-интерсепторы).\n- Бандл внезапно вырос, и в анализаторе видна библиотека дважды.\n\n**Как проверить:**\n\n1. `npm ls zustand` (или `pnpm why zustand`, `yarn why zustand`) — сколько версий и кто их тянет.\n2. `@next/bundle-analyzer` — поискать библиотеку на карте: два прямоугольника с разными путями = дубль.\n3. В dev-сборке модули названы путями — можно поискать имя пакета в Sources в DevTools.\n4. Быстрый тест в коде: добавить временно `console.log('store module executed')` на верхний уровень модуля. Два лога = два модуля.\n\n**Как чинить:**\n\n- Выровнять версии и схлопнуть дерево: `npm dedupe`, а если не помогает — `overrides` (npm), `resolutions` (yarn), `pnpm.overrides`.\n- В своих библиотеках класть `react`, store-библиотеки и подобное в `peerDependencies`, не в `dependencies`.\n- В крайнем случае принудительно направить все импорты в один файл через `resolve.alias` в `next.config` (сработает, только если версии совместимы).\n- Для dual package hazard — импортировать единообразно и не ходить в `lib/dist/...` напрямую; авторы хороших библиотек делают CJS-версию тонкой обёрткой над одним файлом со состоянием.\n- Для микрофронтендов — Module Federation с `shared: { react: { singleton: true } }`: тогда рантаймы договариваются и берут одну копию.\n- Критичный глобальный синглтон можно защитить вручную: хранить его в `globalThis.__myStore ??= createStore()`. Это костыль, но он переживает и дубли, и HMR. На сервере так делать с данными пользователя нельзя (раздел 9).\n\n## 9. Особенности Next.js\n\nВ Next.js один и тот же код собирается несколько раз для разных мест исполнения, и в каждом месте свой кэш модулей. Отсюда большинство сюрпризов с состоянием.\n\n**Три места, три кэша**\n\n| Слой | Где выполняется | Сколько живёт кэш модулей |\n| --- | --- | --- |\n| Server Components (RSC) | На сервере, с условием импорта `react-server` | Пока жив процесс сервера — **общий для всех запросов** |\n| SSR клиентских компонентов | На сервере, обычный React | Тоже общий для всех запросов |\n| Браузер | У пользователя | До перезагрузки вкладки |\n\nИз таблицы следует три важных вывода:\n\n1. **Store в серверном компоненте и store в `'use client'`-компоненте — разные объекты.** Передать данные с сервера на клиент можно только через props (они сериализуются в RSC-payload) и дальше гидратировать клиентский store этими данными.\n2. **Синглтон на уровне модуля на сервере опасен.** Если `export const store = createStore()` выполнился на сервере и кто-то положил туда данные пользователя, следующий запрос другого пользователя их увидит. Правильно: создавать store на каждый запрос внутри клиентского Provider:\n\n```jsx\n'use client'\nexport function StoreProvider({ initial, children }) {\n  const ref = useRef(null)\n  if (!ref.current) ref.current = makeStore(initial)  // на сервере — новый на каждый запрос,\n  return <Ctx.Provider value={ref.current}>{children}</Ctx.Provider>  // в браузере — один\n}\n```\n\nЭто рекомендуемый паттерн в документации Redux Toolkit и Zustand для App Router.\n\n3. **На клиенте всё как описано выше**: один рантайм, один кэш, ленивые чанки пользуются уже созданными модулями.\n\n**`next/dynamic` и SSR**\n\n- `ssr: true` (по умолчанию). Если на сервере условие истинно, компонент попадёт в HTML, а сервер сразу подключит его чанки (Pages Router — по `react-loadable-manifest`, App Router — через список чанков клиентского компонента в RSC-payload). Тогда гидрация пройдёт без мигания. Если условие ложно — чанк подгрузится на клиенте по схеме из раздела 3.\n- `ssr: false`. Компонент не рендерится на сервере вообще. Годится для кода, которому нужен `window` (карты, редакторы). В App Router допустимо только внутри клиентского компонента.\n- В App Router серверный компонент, который условно рендерит клиентский, уже даёт частичное разделение: ссылка на клиентский компонент и список его чанков попадают в payload, только если он отрендерен.\n\n**ChunkLoadError после деплоя**\n\nСценарий: у пользователя открыта вкладка со старым рантаймом. В его таблице записан `482.a1b2c3.js`, а после деплоя на сервере лежит уже `482.f9e8d7.js`. Он открывает модалку → 404 → `ChunkLoadError` → белый экран, если ошибку никто не поймал.\n\nЧто делают:\n\n- error boundary вокруг ленивых компонентов (`error.tsx` в App Router), которая при `ChunkLoadError` предлагает обновить страницу или делает это сама (один раз, чтобы не зациклиться);\n- хранят ассеты прошлых деплоев ещё какое-то время (CDN, или скев-протекция у хостинга, например у Vercel).\n\n**Turbopack**\n\nВ Next.js 16 Turbopack стал сборщиком по умолчанию; webpack включается флагом `--webpack`. Внутренние имена другие (глобальный объект `TURBOPACK` вместо `webpackChunk_N_E`, списки файлов чанков лежат прямо в месте динамического импорта), но модель та же: реестр модулей, одно выполнение на рантайм, загрузка по вызову `import()`. Всё про синглтоны и дубли справедливо и для него.\n\n## 10. Вопросы для самопроверки\n\nПопробуй ответить вслух, потом сверься с кратким ответом. В скобках — раздел, где подробнее.\n\n### Теория\n\n- [ ] **Чем модуль отличается от чанка?** Модуль — единица кода (один файл исходника, свой id). Чанк — единица загрузки, файл с набором модулей. (1)\n- [ ] **Во что превращается `import('./X')`?** В `__webpack_require__.e(chunkId).then(() => __webpack_require__(moduleId))`. Путь к файлу вычисляется в рантайме по таблице. (2)\n- [ ] **Где браузер берёт путь к чанку? Меняется ли эта таблица?** Из функции `__webpack_require__.u` в `webpack-*.js`. Таблица статичная, в ней все чанки; меняется только `installedChunks`. (2, 4)\n- [ ] **Что будет, если два компонента одновременно запросят один и тот же чанк?** Второй получит тот же промис из `installedChunks`; запрос будет один. (3)\n- [ ] **Что делает файл чанка, когда выполняется?** Только регистрирует фабрики модулей через `webpackChunk_N_E.push`. Код модулей не запускается, пока кто-то не сделает `require`. (3)\n- [ ] **Разница между `__webpack_require__.m` и `__webpack_require__.c`?** `m` — реестр фабрик (код, не выполнен). `c` — кэш результатов (`exports` выполненных модулей). (4)\n- [ ] **Почему рантайм вынесен в отдельный файл?** В нём таблица хешей всех чанков, он меняется при любом деплое. Отдельно он не ломает кэш больших чанков; и один рантайм = один кэш модулей. (2, 4)\n- [ ] **От чего зависит moduleId?** От абсолютного пути файла после резолва (и слоя сборки), а не от строки в `import`. (6)\n\n### Синглтоны и дубли\n\n- [ ] **Ленивый чанк импортирует store, который уже использует основной бандл. Будет новый инстанс?** Нет. Тот же moduleId → попадание в `c` → тот же объект. (7)\n- [ ] **А если код библиотеки физически лежит в двух чанках?** Всё равно один инстанс: id одинаковый, выполнение одно. Проблема только в лишних байтах. (5)\n- [ ] **Два компонента видят разное состояние «одного» store. Какие версии?** Две версии пакета; CJS/ESM-дубль; `npm link`; store создаётся внутри компонента и есть два Provider; один компонент серверный, другой клиентский; разные сборки на странице. (7, 8, 9)\n- [ ] **Как доказать, что библиотека дублируется?** `npm ls <pkg>`, bundle analyzer, `console.log` на верхнем уровне модуля (два лога = два модуля). (8)\n- [ ] **Откуда «Invalid hook call»?** Чаще всего — две копии `react` в сборке (библиотека с `react` в `dependencies` или `npm link`). (8)\n- [ ] **Чем `dependencies` отличается от `peerDependencies` в контексте дублей?** `dependencies` может положить собственную копию; `peerDependencies` говорит «используй копию приложения». (8)\n\n### Next.js и практика\n\n- [ ] **Почему нельзя делать `export const store = createStore()` для данных пользователя?** На сервере кэш модулей общий для всех запросов → данные утекут к другим пользователям. Нужен store на запрос через Provider + `useRef`. (9)\n- [ ] **После деплоя у части пользователей белый экран. Почему?** Старый рантайм просит чанк с старым хешем, его уже нет → `ChunkLoadError`. Лечится error boundary + перезагрузка или хранением старых ассетов. (9)\n- [ ] **Когда `next/dynamic` вреден?** Когда компонент нужен на первом экране (лишний запрос и мигание, хуже LCP) или когда нарезано слишком мелко (много мелких запросов). Полезен для тяжёлого и редкого: модалки, редакторы, графики, карты.\n- [ ] **Чем отличается `ssr: true` от `ssr: false`?** `true` — компонент в HTML, его чанки подключены сервером заранее. `false` — только на клиенте, для кода с `window`. (9)\n- [ ] **Бандл 2 МБ, LCP плохой. План?** Bundle analyzer → найти тяжёлое и дубли → убрать дубли → тяжёлое и редкое в `dynamic` → перенести что можно в Server Components → заменить тяжёлые библиотеки → проверить tree-shaking (barrel-файлы, `optimizePackageImports`) → замерить Web Vitals до и после.\n- [ ] **Как в браузере увидеть, что чанк грузится лениво?** Network → фильтр JS → переключить условие → появляется новый `chunks/xxx.js`. В консоли `self.webpackChunk_N_E` покажет все зарегистрированные чанки.",Ku=`# Zero & First Conditionals, Future Time Clauses

> Два самых частых «если» в английском: [Zero Conditional](#1-zero-conditional-нулевое-условное) — для общих истин и законов, [First Conditional](#2-first-conditional-первое-условное) — для реального будущего, плюс [союзы времени](#3-future-time-clauses-придаточные-времени) с главным правилом «после них — не \`will\`». В конце — [общие детали](#4-общие-правила-и-важные-детали), [шпаргалка](#5-короткая-шпаргалка) и [мини-проверка](#6-мини-проверка-себя).

---

## 1. Zero Conditional (Нулевое условное)

**Когда используется:** общие истины, научные факты, законы природы, привычки, правила и инструкции — то, что верно **всегда** или **регулярно**.

**Формула:**

> **If + Present** (Simple / Continuous / Perfect), **Present** (Simple / Continuous / Perfect) *(или модальный глагол \`can / must / should\`, или императив)*

**Примеры:**

- *Present Simple + Present Simple:* **If** you **heat** ice, it **melts**. *(Если нагреть лёд, он тает.)*
- *Present Continuous + Present Simple:* **If** I **'m driving**, I **don't answer** the phone. *(Если я за рулём, я не отвечаю на звонки.)*
- *Present Perfect + Present / Modal:* **If** you **haven't been** to Rome, you **haven't seen** the Colosseum. / **If** you **'ve finished** your work, you **can go** home.
- *Инструкция (императив):* **If** the red light **flashes**, **press** reset. *(Если мигает красная лампочка, нажми сброс.)*

**Нюанс:** в Zero Conditional союз **if** почти всегда можно заменить на **when** без потери смысла:

- ***When** you heat ice, it melts.*

---

## 2. First Conditional (Первое условное)

**Когда используется:** реальные, вполне возможные ситуации в **будущем** и их конкретный результат.

**Формула:**

> **If + Present** (Simple / Continuous / Perfect), **Future** (\`will\`, \`be going to\`, Future Continuous / Future Perfect) / **модальный глагол** (\`might\`, \`may\`, \`can\`, \`should\`) / **Imperative**

### Варианты в части с \`if\` (условие)

- **Present Simple** *(самый частый вариант)*:
  **If** the photos **are** good, I**'ll send** them to you.
- **Present Continuous** *(действие происходит сейчас или запланировано)*:
  **If** it**'s** still **raining** at 5, we**'ll take** a taxi.
  **If** you**'re going** to the shop, **buy** some milk, please.
- **Present Perfect** *(подчёркивает, что действие уже завершится к нужному моменту)*:
  **If** you**'ve finished** dinner, I**'ll ask** for the bill.

### Варианты в главной части (результат)

- **\`will\`** *(решение, обещание, прогноз)*: If you study hard, you**'ll pass**.
- **\`be going to\`** *(план, очевидный исход)*: If we don't hurry, we**'re going to miss** the train.
- **Future Continuous / Future Perfect**: If you come at 8, I**'ll be cooking** dinner. / If we leave now, we**'ll have arrived** by noon.
- **Модальные глаголы** *(снижают уверенность или дают совет)*: If it rains, we **might stay** at home. / If you feel sick, you **should see** a doctor.
- **Imperative** *(просьба, совет, приказ)*: If you see Tom, **tell** him to call me.

### Zero vs First Conditional — в чём разница?

| Zero Conditional (вообще, всегда) | First Conditional (конкретная ситуация в будущем) |
|---|---|
| If I **drink** coffee late, I **can't** sleep. *(Так со мной бывает всегда.)* | If I **drink** this coffee now, I **won't be able** to sleep tonight. *(Речь про сегодняшний вечер.)* |

---

## 3. Future Time Clauses (Придаточные времени)

**Когда используется:** когда мы говорим о **будущих** действиях и планах, но вместо \`if\` используем союзы времени или уточнённого условия.

**Формула:**

> **Союз + Present** (Simple / Continuous / Perfect), **Future / Modal / Imperative**

> **Главное правило:** после этих союзов **НЕ используется \`will\`** (и \`going to\`), даже если на русский фраза переводится будущим временем.
>
> - ❌ *I'll call you when I **will arrive**.*
> - ✅ *I'll call you when I **arrive**.*

### Основные союзы и их ловушки

| Союз | Перевод | Пример | Важный нюанс |
|---|---|---|---|
| **when** | когда | I'll text you **when** I get home. | В отличие от \`if\`, говорящий **уверен**, что событие произойдёт. |
| **as soon as** | как только | I'll be ready **as soon as** I've had a cup of coffee. | Подчёркивает, что второе действие начнётся **сразу же**. |
| **until / till** | до тех пор, пока [не] | Wait here **until** I come back. | ⚠️ **Без отрицания!** В русском «пока *не*», в английском \`not\` не нужен (\`❌ until I don't come back\`). |
| **before** | до того как | Turn off the lights **before** you leave. | — |
| **after** | после того как | We'll go out **after** the rain stops / has stopped. | Часто сочетается с Present Perfect для акцента на завершённости. |
| **while** | пока, в то время как | I'll cook **while** you set the table. | Часто с Present Continuous, если действие длительное (*while you're sleeping*). |
| **once** | как только, стоит только | **Once** you finish the report, send it to me. | Близок по смыслу к \`as soon as\` / \`after\`. |
| **unless** | если не (\`if ... not\`) | We'll cancel the trip **unless** the weather improves. | ⚠️ **Без отрицания!** \`unless\` уже содержит «не» (\`❌ unless the weather doesn't improve\`). |
| **in case** | на случай, если | Take an umbrella **in case** it rains. | ⚠️ Означает действие **заранее**, для подстраховки (см. ниже). |

### Частая путаница: \`if\` vs \`in case\`

- **Take an umbrella \`in case\` it rains.** — *Возьми зонт на случай дождя.* (Берёшь его **сейчас, заранее**, чтобы быть готовым.)
- **I'll open my umbrella \`if\` it rains.** — *Я открою зонт, если пойдёт дождь.* (Действие произойдёт **только после** условия.)

### Частая путаница: \`if\` vs \`when\`

- **I'll call you \`if\` I finish early.** — *Если* закончу пораньше (может и не успею).
- **I'll call you \`when\` I finish.** — *Когда* закончу (точно закончу, вопрос только во времени).

---

## 4. Общие правила и важные детали

### 1. Пунктуация (запятая)

Части предложения можно менять местами:

- Придаточное **в начале** → запятая **нужна**:
  *If it rains**,** we'll stay home.* / *As soon as I get home**,** I'll call you.*
- Придаточное **в конце** → запятая **не нужна**:
  *We'll stay home if it rains.* / *I'll call you as soon as I get home.*

### 2. Зачем нужен Present Perfect после \`if / when / as soon as / after\`?

Он подчёркивает, что первое действие должно **полностью завершиться** до начала второго:

- *I'll be ready as soon as I**'ve had** a cup of coffee.* *(Сначала полностью допью кофе, потом буду готов.)*
- *Come over after you**'ve finished** your homework.*

В разговорной речи часто допустим и Present Simple (*as soon as I have a cup of coffee*), но Present Perfect делает последовательность событий точнее.

### 3. Когда \`will\` после \`if\` всё-таки встречается? *(уровень B2+)*

Иногда носители ставят \`will\` после \`if\`, но это **не** будущее время, а:

- **Вежливая просьба** *(если вы будете так любезны)*: *If you'll wait a moment, I'll check.*
- **Упрямство / настойчивость**: *If you **will** go to bed at 3 a.m., no wonder you're tired.*

Для тестов и базового правила ориентируйтесь на стандарт: **после \`if\` и союзов времени — Present**.

---

## 5. Короткая шпаргалка

| Конструкция | Смысл | Придаточная часть | Главная часть |
|---|---|---|---|
| **Zero Conditional** | Факты, привычки, всегда | \`If / When\` + Present | Present / Modal / Imperative |
| **First Conditional** | Реальное будущее | \`If\` + Present | \`will\` / \`going to\` / Modal / Imperative |
| **Future Time Clauses** | Будущее по времени / подстраховка | \`when, as soon as, until, before, after, unless, in case\` + **Present** | \`will\` / \`going to\` / Modal / Imperative |

---

## 6. Мини-проверка себя

Найди и исправь 5 типичных ошибок:

1. *I'll text you as soon as I will get to the airport.*
2. *Don't leave until I won't tell you.*
3. *We'll be late unless we don't leave now.*
4. *I'll buy some extra food if my parents will visit us.*
5. *Take a jacket if it gets cold later.* *(смысл: возьми с собой заранее на всякий случай)*

<details>
<summary>Ответы</summary>

1. *I'll text you as soon as I **get** to the airport.* (после \`as soon as\` нет \`will\`)
2. *Don't leave until I **tell** you.* (после \`until\` — Present и без отрицания)
3. *We'll be late unless we **leave** now.* (\`unless\` уже означает «если не», двойное отрицание не нужно)
4. *I'll buy some extra food **in case** my parents **visit** us.* (покупаем заранее + без \`will\`; если имелось в виду просто условие — *if my parents visit us*)
5. *Take a jacket **in case** it gets cold later.* (действие заранее для подстраховки → \`in case\`)

</details>`;var oS=Fh();const Kn=Yh(oS),Cp="[A-Za-z$_][0-9A-Za-z$_]*",rS=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],fS=["true","false","null","undefined","NaN","Infinity"],Mp=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],Ap=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],xp=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],dS=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","self","global"],mS=[].concat(xp,Mp,Ap);function Vo(r){const v=r.regex,E=(O,{after:G})=>{const q="</"+O[0].slice(1);return O.input.indexOf(q,G)!==-1},o=Cp,T={begin:"<>",end:"</>"},R=/<[A-Za-z0-9\\._:-]+\s*\/>/,x={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(O,G)=>{const q=O[0].length+O.index,xn=O.input[q];if(xn==="<"||xn===","){G.ignoreMatch();return}xn===">"&&(E(O,{after:q})||G.ignoreMatch());let Wn;const Le=O.input.substring(q);if(Wn=Le.match(/^\s*=/)){G.ignoreMatch();return}if((Wn=Le.match(/^\s+extends\s+/))&&Wn.index===0){G.ignoreMatch();return}}},U={$pattern:Cp,keyword:rS,literal:fS,built_in:mS,"variable.language":dS},F="[0-9](_?[0-9])*",nn=`\\.(${F})`,On="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",k={className:"number",variants:[{begin:`(\\b(${On})((${nn})|\\.)?|(${nn}))[eE][+-]?(${F})\\b`},{begin:`\\b(${On})\\b((${nn})\\b|\\.)?|(${nn})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},w={className:"subst",begin:"\\$\\{",end:"\\}",keywords:U,contains:[]},bn={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[r.BACKSLASH_ESCAPE,w],subLanguage:"xml"}},En={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[r.BACKSLASH_ESCAPE,w],subLanguage:"css"}},dn={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[r.BACKSLASH_ESCAPE,w],subLanguage:"graphql"}},P={className:"string",begin:"`",end:"`",contains:[r.BACKSLASH_ESCAPE,w]},hn={className:"comment",variants:[r.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:o+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),r.C_BLOCK_COMMENT_MODE,r.C_LINE_COMMENT_MODE]},Vn=[r.APOS_STRING_MODE,r.QUOTE_STRING_MODE,bn,En,dn,P,{match:/\$\d+/},k];w.contains=Vn.concat({begin:/\{/,end:/\}/,keywords:U,contains:["self"].concat(Vn)});const Xn=[].concat(hn,w.contains),mn=Xn.concat([{begin:/(\s*)\(/,end:/\)/,keywords:U,contains:["self"].concat(Xn)}]),un={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:U,contains:mn},I={variants:[{match:[/class/,/\s+/,o,/\s+/,/extends/,/\s+/,v.concat(o,"(",v.concat(/\./,o),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,o],scope:{1:"keyword",3:"title.class"}}]},be={relevance:0,match:v.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:"title.class",keywords:{_:[...Mp,...Ap]}},Mn={label:"use_strict",className:"meta",relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},Ee={variants:[{match:[/function/,/\s+/,o,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[un],illegal:/%/},Fn={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function se(O){return v.concat("(?!",O.join("|"),")")}const ke={match:v.concat(/\b/,se([...xp,"super","import","await"].map(O=>`${O}\\s*\\(`)),o,v.lookahead(/\s*\(/)),className:"title.function",relevance:0},pt={begin:v.concat(/\./,v.lookahead(v.concat(o,/(?![0-9A-Za-z$_(])/))),end:o,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},An={match:[/get|set/,/\s+/,o,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},un]},_="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+r.UNDERSCORE_IDENT_RE+")\\s*=>",H={match:[/const|var|let/,/\s+/,o,/\s*/,/=\s*/,/(async\s*)?/,v.lookahead(_)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[un]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:U,exports:{PARAMS_CONTAINS:mn,CLASS_REFERENCE:be},illegal:/#(?![$_A-Za-z])/,contains:[r.SHEBANG({label:"shebang",binary:"node",relevance:5}),Mn,r.APOS_STRING_MODE,r.QUOTE_STRING_MODE,bn,En,dn,P,hn,{match:/\$\d+/},k,be,{scope:"attr",match:o+v.lookahead(":"),relevance:0},H,{begin:"("+r.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",keywords:"return throw case",relevance:0,contains:[hn,r.REGEXP_MODE,{className:"function",begin:_,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:r.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:U,contains:mn}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:T.begin,end:T.end},{match:R},{begin:x.begin,"on:begin":x.isTrulyOpeningTag,end:x.end}],subLanguage:"xml",contains:[{begin:x.begin,end:x.end,skip:!0,contains:["self"]}]}]},Ee,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+r.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[un,r.inherit(r.TITLE_MODE,{begin:o,className:"title.function"})]},{match:/\.\.\./,relevance:0},pt,{match:"\\$"+o,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[un]},ke,Fn,I,An,{match:/\$[(.]/}]}}const Fu="[A-Za-z$_][0-9A-Za-z$_]*",Lp=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],zp=["true","false","null","undefined","NaN","Infinity"],Dp=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],Up=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],wp=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],Hp=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","self","global"],Bp=[].concat(wp,Dp,Up);function pS(r){const v=r.regex,E=(O,{after:G})=>{const q="</"+O[0].slice(1);return O.input.indexOf(q,G)!==-1},o=Fu,T={begin:"<>",end:"</>"},R=/<[A-Za-z0-9\\._:-]+\s*\/>/,x={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(O,G)=>{const q=O[0].length+O.index,xn=O.input[q];if(xn==="<"||xn===","){G.ignoreMatch();return}xn===">"&&(E(O,{after:q})||G.ignoreMatch());let Wn;const Le=O.input.substring(q);if(Wn=Le.match(/^\s*=/)){G.ignoreMatch();return}if((Wn=Le.match(/^\s+extends\s+/))&&Wn.index===0){G.ignoreMatch();return}}},U={$pattern:Fu,keyword:Lp,literal:zp,built_in:Bp,"variable.language":Hp},F="[0-9](_?[0-9])*",nn=`\\.(${F})`,On="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",k={className:"number",variants:[{begin:`(\\b(${On})((${nn})|\\.)?|(${nn}))[eE][+-]?(${F})\\b`},{begin:`\\b(${On})\\b((${nn})\\b|\\.)?|(${nn})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},w={className:"subst",begin:"\\$\\{",end:"\\}",keywords:U,contains:[]},bn={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[r.BACKSLASH_ESCAPE,w],subLanguage:"xml"}},En={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[r.BACKSLASH_ESCAPE,w],subLanguage:"css"}},dn={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[r.BACKSLASH_ESCAPE,w],subLanguage:"graphql"}},P={className:"string",begin:"`",end:"`",contains:[r.BACKSLASH_ESCAPE,w]},hn={className:"comment",variants:[r.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:o+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),r.C_BLOCK_COMMENT_MODE,r.C_LINE_COMMENT_MODE]},Vn=[r.APOS_STRING_MODE,r.QUOTE_STRING_MODE,bn,En,dn,P,{match:/\$\d+/},k];w.contains=Vn.concat({begin:/\{/,end:/\}/,keywords:U,contains:["self"].concat(Vn)});const Xn=[].concat(hn,w.contains),mn=Xn.concat([{begin:/(\s*)\(/,end:/\)/,keywords:U,contains:["self"].concat(Xn)}]),un={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:U,contains:mn},I={variants:[{match:[/class/,/\s+/,o,/\s+/,/extends/,/\s+/,v.concat(o,"(",v.concat(/\./,o),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,o],scope:{1:"keyword",3:"title.class"}}]},be={relevance:0,match:v.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:"title.class",keywords:{_:[...Dp,...Up]}},Mn={label:"use_strict",className:"meta",relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},Ee={variants:[{match:[/function/,/\s+/,o,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[un],illegal:/%/},Fn={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function se(O){return v.concat("(?!",O.join("|"),")")}const ke={match:v.concat(/\b/,se([...wp,"super","import","await"].map(O=>`${O}\\s*\\(`)),o,v.lookahead(/\s*\(/)),className:"title.function",relevance:0},pt={begin:v.concat(/\./,v.lookahead(v.concat(o,/(?![0-9A-Za-z$_(])/))),end:o,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},An={match:[/get|set/,/\s+/,o,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},un]},_="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+r.UNDERSCORE_IDENT_RE+")\\s*=>",H={match:[/const|var|let/,/\s+/,o,/\s*/,/=\s*/,/(async\s*)?/,v.lookahead(_)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[un]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:U,exports:{PARAMS_CONTAINS:mn,CLASS_REFERENCE:be},illegal:/#(?![$_A-Za-z])/,contains:[r.SHEBANG({label:"shebang",binary:"node",relevance:5}),Mn,r.APOS_STRING_MODE,r.QUOTE_STRING_MODE,bn,En,dn,P,hn,{match:/\$\d+/},k,be,{scope:"attr",match:o+v.lookahead(":"),relevance:0},H,{begin:"("+r.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",keywords:"return throw case",relevance:0,contains:[hn,r.REGEXP_MODE,{className:"function",begin:_,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:r.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:U,contains:mn}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:T.begin,end:T.end},{match:R},{begin:x.begin,"on:begin":x.isTrulyOpeningTag,end:x.end}],subLanguage:"xml",contains:[{begin:x.begin,end:x.end,skip:!0,contains:["self"]}]}]},Ee,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+r.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[un,r.inherit(r.TITLE_MODE,{begin:o,className:"title.function"})]},{match:/\.\.\./,relevance:0},pt,{match:"\\$"+o,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[un]},ke,Fn,I,An,{match:/\$[(.]/}]}}function jp(r){const v=r.regex,E=pS(r),o=Fu,T=["any","void","number","boolean","string","object","never","symbol","bigint","unknown"],R={begin:[/namespace/,/\s+/,r.IDENT_RE],beginScope:{1:"keyword",3:"title.class"}},x={beginKeywords:"interface",end:/\{/,excludeEnd:!0,keywords:{keyword:"interface extends",built_in:T},contains:[E.exports.CLASS_REFERENCE]},U={className:"meta",relevance:10,begin:/^\s*['"]use strict['"]/},F=["type","interface","public","private","protected","implements","declare","abstract","readonly","enum","override","satisfies"],nn={$pattern:Fu,keyword:Lp.concat(F),literal:zp,built_in:Bp.concat(T),"variable.language":Hp},On={className:"meta",begin:"@"+o},k=(dn,P,wn)=>{const hn=dn.contains.findIndex(Vn=>Vn.label===P);if(hn===-1)throw new Error("can not find mode to replace");dn.contains.splice(hn,1,wn)};Object.assign(E.keywords,nn),E.exports.PARAMS_CONTAINS.push(On);const w=E.contains.find(dn=>dn.scope==="attr"),bn=Object.assign({},w,{match:v.concat(o,v.lookahead(/\s*\?:/))});E.exports.PARAMS_CONTAINS.push([E.exports.CLASS_REFERENCE,w,bn]),E.contains=E.contains.concat([On,R,x,bn]),k(E,"shebang",r.SHEBANG()),k(E,"use_strict",U);const En=E.contains.find(dn=>dn.label==="func.def");return En.relevance=0,Object.assign(E,{name:"TypeScript",aliases:["ts","tsx","mts","cts"]}),E}function kp(r){const v=r.regex,E=v.concat(/[\p{L}_]/u,v.optional(/[\p{L}0-9_.-]*:/u),/[\p{L}0-9_.-]*/u),o=/[\p{L}0-9._:-]+/u,T={className:"symbol",begin:/&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/},R={begin:/\s/,contains:[{className:"keyword",begin:/#?[a-z_][a-z1-9_-]+/,illegal:/\n/}]},x=r.inherit(R,{begin:/\(/,end:/\)/}),U=r.inherit(r.APOS_STRING_MODE,{className:"string"}),F=r.inherit(r.QUOTE_STRING_MODE,{className:"string"}),nn={endsWithParent:!0,illegal:/</,relevance:0,contains:[{className:"attr",begin:o,relevance:0},{begin:/=\s*/,relevance:0,contains:[{className:"string",endsParent:!0,variants:[{begin:/"/,end:/"/,contains:[T]},{begin:/'/,end:/'/,contains:[T]},{begin:/[^\s"'=<>`]+/}]}]}]};return{name:"HTML, XML",aliases:["html","xhtml","rss","atom","xjb","xsd","xsl","plist","wsf","svg"],case_insensitive:!0,unicodeRegex:!0,contains:[{className:"meta",begin:/<![a-z]/,end:/>/,relevance:10,contains:[R,F,U,x,{begin:/\[/,end:/\]/,contains:[{className:"meta",begin:/<![a-z]/,end:/>/,contains:[R,x,F,U]}]}]},r.COMMENT(/<!--/,/-->/,{relevance:10}),{begin:/<!\[CDATA\[/,end:/\]\]>/,relevance:10},T,{className:"meta",end:/\?>/,variants:[{begin:/<\?xml/,relevance:10,contains:[F]},{begin:/<\?[a-z][a-z0-9]+/}]},{className:"tag",begin:/<style(?=\s|>)/,end:/>/,keywords:{name:"style"},contains:[nn],starts:{end:/<\/style>/,returnEnd:!0,subLanguage:"css"}},{className:"tag",begin:/<script(?=\s|>)/,end:/>/,keywords:{name:"script"},contains:[nn],starts:{end:/<\/script>/,returnEnd:!0,subLanguage:"javascript"}},{className:"tag",begin:/<>|<\/>/},{className:"tag",begin:v.concat(/</,v.lookahead(v.concat(E,v.either(/\/>/,/>/,/\s/)))),end:/\/?>/,contains:[{className:"name",begin:E,relevance:0,starts:nn}]},{className:"tag",begin:v.concat(/<\//,v.lookahead(v.concat(E,/>/))),contains:[{className:"name",begin:E,relevance:0},{begin:/>/,relevance:0,endsParent:!0}]}]}}const gS=r=>({IMPORTANT:{scope:"meta",begin:"!important"},BLOCK_COMMENT:r.C_BLOCK_COMMENT_MODE,HEXCOLOR:{scope:"number",begin:/#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/},UNICODE_RANGE:{scope:"number",begin:/\b[Uu]\+[0-9A-Fa-f][0-9A-Fa-f?]{0,5}(-[0-9A-Fa-f][0-9A-Fa-f]{0,5})?/},FUNCTION_DISPATCH:{className:"built_in",begin:/[\w-]+(?=\()/},ATTRIBUTE_SELECTOR_MODE:{scope:"selector-attr",begin:/\[/,end:/\]/,illegal:"$",contains:[r.APOS_STRING_MODE,r.QUOTE_STRING_MODE]},CSS_NUMBER_MODE:{scope:"number",begin:r.NUMBER_RE+"(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",relevance:0},CSS_VARIABLE:{className:"attr",begin:/--[A-Za-z_][A-Za-z0-9_-]*/}}),hS=["a","abbr","address","article","aside","audio","b","blockquote","body","button","canvas","caption","cite","code","dd","del","details","dfn","div","dl","dt","em","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","html","i","iframe","img","input","ins","kbd","label","legend","li","main","mark","menu","nav","object","ol","optgroup","option","p","picture","q","quote","samp","section","select","source","span","strong","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","ul","var","video"],SS=["defs","g","marker","mask","pattern","svg","switch","symbol","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feFlood","feGaussianBlur","feImage","feMerge","feMorphology","feOffset","feSpecularLighting","feTile","feTurbulence","linearGradient","radialGradient","stop","circle","ellipse","image","line","path","polygon","polyline","rect","text","use","textPath","tspan","foreignObject","clipPath"],vS=[...hS,...SS],yS=["any-hover","any-pointer","aspect-ratio","color","color-gamut","color-index","device-aspect-ratio","device-height","device-width","display-mode","forced-colors","grid","height","hover","inverted-colors","monochrome","orientation","overflow-block","overflow-inline","pointer","prefers-color-scheme","prefers-contrast","prefers-reduced-motion","prefers-reduced-transparency","resolution","scan","scripting","update","width","min-width","max-width","min-height","max-height"].sort().reverse(),bS=["active","any-link","blank","checked","current","default","defined","dir","disabled","drop","empty","enabled","first","first-child","first-of-type","fullscreen","future","focus","focus-visible","focus-within","has","host","host-context","hover","indeterminate","in-range","invalid","is","lang","last-child","last-of-type","left","link","local-link","not","nth-child","nth-col","nth-last-child","nth-last-col","nth-last-of-type","nth-of-type","only-child","only-of-type","optional","out-of-range","past","placeholder-shown","read-only","read-write","required","right","root","scope","target","target-within","user-invalid","valid","visited","where"].sort().reverse(),ES=["after","backdrop","before","cue","cue-region","first-letter","first-line","grammar-error","marker","part","placeholder","selection","slotted","spelling-error"].sort().reverse(),TS=["accent-color","align-content","align-items","align-self","alignment-baseline","all","anchor-name","animation","animation-composition","animation-delay","animation-direction","animation-duration","animation-fill-mode","animation-iteration-count","animation-name","animation-play-state","animation-range","animation-range-end","animation-range-start","animation-timeline","animation-timing-function","appearance","aspect-ratio","backdrop-filter","backface-visibility","background","background-attachment","background-blend-mode","background-clip","background-color","background-image","background-origin","background-position","background-position-x","background-position-y","background-repeat","background-size","baseline-shift","block-size","border","border-block","border-block-color","border-block-end","border-block-end-color","border-block-end-style","border-block-end-width","border-block-start","border-block-start-color","border-block-start-style","border-block-start-width","border-block-style","border-block-width","border-bottom","border-bottom-color","border-bottom-left-radius","border-bottom-right-radius","border-bottom-style","border-bottom-width","border-collapse","border-color","border-end-end-radius","border-end-start-radius","border-image","border-image-outset","border-image-repeat","border-image-slice","border-image-source","border-image-width","border-inline","border-inline-color","border-inline-end","border-inline-end-color","border-inline-end-style","border-inline-end-width","border-inline-start","border-inline-start-color","border-inline-start-style","border-inline-start-width","border-inline-style","border-inline-width","border-left","border-left-color","border-left-style","border-left-width","border-radius","border-right","border-right-color","border-right-style","border-right-width","border-spacing","border-start-end-radius","border-start-start-radius","border-style","border-top","border-top-color","border-top-left-radius","border-top-right-radius","border-top-style","border-top-width","border-width","bottom","box-align","box-decoration-break","box-direction","box-flex","box-flex-group","box-lines","box-ordinal-group","box-orient","box-pack","box-shadow","box-sizing","break-after","break-before","break-inside","caption-side","caret-color","clear","clip","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","color-scheme","column-count","column-fill","column-gap","column-rule","column-rule-color","column-rule-style","column-rule-width","column-span","column-width","columns","contain","contain-intrinsic-block-size","contain-intrinsic-height","contain-intrinsic-inline-size","contain-intrinsic-size","contain-intrinsic-width","container","container-name","container-type","content","content-visibility","corner-bottom-left-shape","corner-bottom-right-shape","corner-shape","corner-top-left-shape","corner-top-right-shape","counter-increment","counter-reset","counter-set","cue","cue-after","cue-before","cursor","cx","cy","direction","display","dominant-baseline","empty-cells","enable-background","field-sizing","fill","fill-opacity","fill-rule","filter","flex","flex-basis","flex-direction","flex-flow","flex-grow","flex-shrink","flex-wrap","float","flood-color","flood-opacity","flow","font","font-display","font-family","font-feature-settings","font-kerning","font-language-override","font-optical-sizing","font-palette","font-size","font-size-adjust","font-smooth","font-smoothing","font-stretch","font-style","font-synthesis","font-synthesis-position","font-synthesis-small-caps","font-synthesis-style","font-synthesis-weight","font-variant","font-variant-alternates","font-variant-caps","font-variant-east-asian","font-variant-emoji","font-variant-ligatures","font-variant-numeric","font-variant-position","font-variation-settings","font-weight","forced-color-adjust","gap","glyph-orientation-horizontal","glyph-orientation-vertical","grid","grid-area","grid-auto-columns","grid-auto-flow","grid-auto-rows","grid-column","grid-column-end","grid-column-start","grid-gap","grid-row","grid-row-end","grid-row-start","grid-template","grid-template-areas","grid-template-columns","grid-template-rows","hanging-punctuation","height","hyphenate-character","hyphenate-limit-chars","hyphens","icon","image-orientation","image-rendering","image-resolution","ime-mode","initial-letter","initial-letter-align","inline-size","inset","inset-area","inset-block","inset-block-end","inset-block-start","inset-inline","inset-inline-end","inset-inline-start","isolation","justify-content","justify-items","justify-self","kerning","left","letter-spacing","lighting-color","line-break","line-height","line-height-step","list-style","list-style-image","list-style-position","list-style-type","margin","margin-block","margin-block-end","margin-block-start","margin-bottom","margin-inline","margin-inline-end","margin-inline-start","margin-left","margin-right","margin-top","margin-trim","marker","marker-end","marker-mid","marker-start","marks","mask","mask-border","mask-border-mode","mask-border-outset","mask-border-repeat","mask-border-slice","mask-border-source","mask-border-width","mask-clip","mask-composite","mask-image","mask-mode","mask-origin","mask-position","mask-repeat","mask-size","mask-type","masonry-auto-flow","math-depth","math-shift","math-style","max-block-size","max-height","max-inline-size","max-width","min-block-size","min-height","min-inline-size","min-width","mix-blend-mode","nav-down","nav-index","nav-left","nav-right","nav-up","none","normal","object-fit","object-position","offset","offset-anchor","offset-distance","offset-path","offset-position","offset-rotate","opacity","order","orphans","outline","outline-color","outline-offset","outline-style","outline-width","overflow","overflow-anchor","overflow-block","overflow-clip-margin","overflow-inline","overflow-wrap","overflow-x","overflow-y","overlay","overscroll-behavior","overscroll-behavior-block","overscroll-behavior-inline","overscroll-behavior-x","overscroll-behavior-y","padding","padding-block","padding-block-end","padding-block-start","padding-bottom","padding-inline","padding-inline-end","padding-inline-start","padding-left","padding-right","padding-top","page","page-break-after","page-break-before","page-break-inside","paint-order","pause","pause-after","pause-before","perspective","perspective-origin","place-content","place-items","place-self","pointer-events","position","position-anchor","position-visibility","print-color-adjust","quotes","r","resize","rest","rest-after","rest-before","right","rotate","row-gap","ruby-align","ruby-position","scale","scroll-behavior","scroll-margin","scroll-margin-block","scroll-margin-block-end","scroll-margin-block-start","scroll-margin-bottom","scroll-margin-inline","scroll-margin-inline-end","scroll-margin-inline-start","scroll-margin-left","scroll-margin-right","scroll-margin-top","scroll-padding","scroll-padding-block","scroll-padding-block-end","scroll-padding-block-start","scroll-padding-bottom","scroll-padding-inline","scroll-padding-inline-end","scroll-padding-inline-start","scroll-padding-left","scroll-padding-right","scroll-padding-top","scroll-snap-align","scroll-snap-stop","scroll-snap-type","scroll-timeline","scroll-timeline-axis","scroll-timeline-name","scrollbar-color","scrollbar-gutter","scrollbar-width","shape-image-threshold","shape-margin","shape-outside","shape-rendering","speak","speak-as","src","stop-color","stop-opacity","stroke","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke-width","tab-size","table-layout","text-align","text-align-all","text-align-last","text-anchor","text-combine-upright","text-decoration","text-decoration-color","text-decoration-line","text-decoration-skip","text-decoration-skip-ink","text-decoration-style","text-decoration-thickness","text-emphasis","text-emphasis-color","text-emphasis-position","text-emphasis-style","text-indent","text-justify","text-orientation","text-overflow","text-rendering","text-shadow","text-size-adjust","text-transform","text-underline-offset","text-underline-position","text-wrap","text-wrap-mode","text-wrap-style","timeline-scope","top","touch-action","transform","transform-box","transform-origin","transform-style","transition","transition-behavior","transition-delay","transition-duration","transition-property","transition-timing-function","translate","unicode-bidi","unicode-range","user-modify","user-select","vector-effect","vertical-align","view-timeline","view-timeline-axis","view-timeline-inset","view-timeline-name","view-transition-name","visibility","voice-balance","voice-duration","voice-family","voice-pitch","voice-range","voice-rate","voice-stress","voice-volume","white-space","white-space-collapse","widows","width","will-change","word-break","word-spacing","word-wrap","writing-mode","x","y","z-index","zoom"].sort().reverse();function CS(r){const v=r.regex,E=gS(r),o={begin:/-(webkit|moz|ms|o)-(?=[a-z])/},T="and or not only",R=/@-?\w[\w]*(-\w+)*/,x="[a-zA-Z-][a-zA-Z0-9_-]*",U=[r.APOS_STRING_MODE,r.QUOTE_STRING_MODE];return{name:"CSS",case_insensitive:!0,illegal:/[=|'\$]/,keywords:{keyframePosition:"from to"},classNameAliases:{keyframePosition:"selector-tag"},contains:[E.BLOCK_COMMENT,o,E.CSS_NUMBER_MODE,{className:"selector-id",begin:/#[A-Za-z0-9_-]+/,relevance:0},{className:"selector-class",begin:"\\."+x,relevance:0},E.ATTRIBUTE_SELECTOR_MODE,{className:"selector-pseudo",variants:[{begin:":("+bS.join("|")+")"},{begin:":(:)?("+ES.join("|")+")"}]},E.CSS_VARIABLE,{className:"attribute",begin:"\\b("+TS.join("|")+")\\b"},{begin:/:/,end:/[;}{]/,contains:[E.BLOCK_COMMENT,E.HEXCOLOR,E.IMPORTANT,E.CSS_NUMBER_MODE,E.UNICODE_RANGE,...U,{begin:/(url|data-uri)\(/,end:/\)/,relevance:0,keywords:{built_in:"url data-uri"},contains:[...U,{className:"string",begin:/[^)]/,endsWithParent:!0,excludeEnd:!0}]},E.FUNCTION_DISPATCH]},{begin:v.lookahead(/@/),end:"[{;]",relevance:0,illegal:/:/,contains:[{className:"keyword",begin:R},{begin:/\s/,endsWithParent:!0,excludeEnd:!0,relevance:0,keywords:{$pattern:/[a-z-]+/,keyword:T,attribute:yS.join(" ")},contains:[{begin:/[a-z-]+(?=:)/,className:"attribute"},...U,E.CSS_NUMBER_MODE]}]},{className:"selector-tag",begin:"\\b("+vS.join("|")+")\\b"}]}}function Ip(r){const v=r.regex,E={},o={begin:/\$\{/,end:/\}/,contains:["self",{begin:/:-/,contains:[E]}]};Object.assign(E,{className:"variable",variants:[{begin:v.concat(/\$[\w\d#@][\w\d_]*/,"(?![\\w\\d])(?![$])")},o]});const T={className:"subst",begin:/\$\(/,end:/\)/,contains:[r.BACKSLASH_ESCAPE]},R=r.inherit(r.COMMENT(),{match:[/(^|\s)/,/#.*$/],scope:{2:"comment"}}),x={begin:/<<-?\s*(?=\w+)/,starts:{contains:[r.END_SAME_AS_BEGIN({begin:/(\w+)/,end:/(\w+)/,className:"string"})]}},U={className:"string",begin:/"/,end:/"/,contains:[r.BACKSLASH_ESCAPE,E,T]};T.contains.push(U);const F={match:/\\"/},nn={className:"string",begin:/'/,end:/'/},On={match:/\\'/},k={begin:/\$?\(\(/,end:/\)\)/,contains:[{begin:/\d+#[0-9a-f]+/,className:"number"},r.NUMBER_MODE,E]},w=["fish","bash","zsh","sh","csh","ksh","tcsh","dash","scsh"],bn=r.SHEBANG({binary:`(${w.join("|")})`,relevance:10}),En={className:"function",begin:/\w[\w\d_]*\s*\(\s*\)\s*\{/,returnBegin:!0,contains:[r.inherit(r.TITLE_MODE,{begin:/\w[\w\d_]*/})],relevance:0},dn=["if","then","else","elif","fi","time","for","while","until","in","do","done","case","esac","coproc","function","select"],P=["true","false"],wn={match:/(\/[a-z._-]+)+/},hn=["break","cd","continue","eval","exec","exit","export","getopts","hash","pwd","readonly","return","shift","test","times","trap","umask","unset"],Vn=["alias","bind","builtin","caller","command","declare","echo","enable","help","let","local","logout","mapfile","printf","read","readarray","source","sudo","type","typeset","ulimit","unalias"],Xn=["autoload","bg","bindkey","bye","cap","chdir","clone","comparguments","compcall","compctl","compdescribe","compfiles","compgroups","compquote","comptags","comptry","compvalues","dirs","disable","disown","echotc","echoti","emulate","fc","fg","float","functions","getcap","getln","history","integer","jobs","kill","limit","log","noglob","popd","print","pushd","pushln","rehash","sched","setcap","setopt","stat","suspend","ttyctl","unfunction","unhash","unlimit","unsetopt","vared","wait","whence","where","which","zcompile","zformat","zftp","zle","zmodload","zparseopts","zprof","zpty","zregexparse","zsocket","zstyle","ztcp"],mn=["chcon","chgrp","chown","chmod","cp","dd","df","dir","dircolors","ln","ls","mkdir","mkfifo","mknod","mktemp","mv","realpath","rm","rmdir","shred","sync","touch","truncate","vdir","b2sum","base32","base64","cat","cksum","comm","csplit","cut","expand","fmt","fold","head","join","md5sum","nl","numfmt","od","paste","ptx","pr","sha1sum","sha224sum","sha256sum","sha384sum","sha512sum","shuf","sort","split","sum","tac","tail","tr","tsort","unexpand","uniq","wc","arch","basename","chroot","date","dirname","du","echo","env","expr","factor","groups","hostid","id","link","logname","nice","nohup","nproc","pathchk","pinky","printenv","printf","pwd","readlink","runcon","seq","sleep","stat","stdbuf","stty","tee","test","timeout","tty","uname","unlink","uptime","users","who","whoami","yes"];return{name:"Bash",aliases:["sh","zsh"],keywords:{$pattern:/\b[a-z][a-z0-9._-]+\b/,keyword:dn,literal:P,built_in:[...hn,...Vn,"set","shopt",...Xn,...mn]},contains:[bn,r.SHEBANG(),En,k,R,x,wn,U,F,nn,On,E]}}const NS="([-+]?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)|NaN|[-+]?Infinity",_S={scope:"number",match:NS,relevance:0};function RS(r){const v={className:"attr",begin:/(("(\\.|[^\\"\r\n])*")|('(\\.|[^\\'\r\n])*'))(?=\s*:)/,relevance:1.01},E={match:/[{}[\],:]/,className:"punctuation",relevance:0},o=["true","false","null"],T={scope:"literal",beginKeywords:o.join(" ")};return{name:"JSON",aliases:["jsonc","json5"],keywords:{literal:o},contains:[v,E,r.APOS_STRING_MODE,r.QUOTE_STRING_MODE,T,_S,r.C_LINE_COMMENT_MODE,r.C_BLOCK_COMMENT_MODE],illegal:"\\S"}}function OS(r){const v=r.regex,E=r.COMMENT("--","$"),o={scope:"string",variants:[{begin:/'/,end:/'/,contains:[{match:/''/}]}]},T={begin:/"/,end:/"/,contains:[{match:/""/}]},R=["true","false","unknown"],x=["double precision","large object","with timezone","without timezone"],U=["bigint","binary","blob","boolean","char","character","clob","date","dec","decfloat","decimal","float","int","integer","interval","nchar","nclob","national","numeric","real","row","smallint","time","timestamp","varchar","varying","varbinary"],F=["add","asc","collation","desc","final","first","last","view"],nn=["abs","acos","all","allocate","alter","and","any","are","array","array_agg","array_max_cardinality","as","asensitive","asin","asymmetric","at","atan","atomic","authorization","avg","begin","begin_frame","begin_partition","between","bigint","binary","blob","boolean","both","by","call","called","cardinality","cascaded","case","cast","ceil","ceiling","char","char_length","character","character_length","check","classifier","clob","close","coalesce","collate","collect","column","commit","condition","connect","constraint","contains","convert","copy","corr","corresponding","cos","cosh","count","covar_pop","covar_samp","create","cross","cube","cume_dist","current","current_catalog","current_date","current_default_transform_group","current_path","current_role","current_row","current_schema","current_time","current_timestamp","current_path","current_role","current_transform_group_for_type","current_user","cursor","cycle","date","day","deallocate","dec","decimal","decfloat","declare","default","define","delete","dense_rank","deref","describe","deterministic","disconnect","distinct","double","drop","dynamic","each","element","else","empty","end","end_frame","end_partition","end-exec","equals","escape","every","except","exec","execute","exists","exp","external","extract","false","fetch","filter","first_value","float","floor","for","foreign","frame_row","free","from","full","function","fusion","get","global","grant","group","grouping","groups","having","hold","hour","identity","in","indicator","initial","inner","inout","insensitive","insert","int","integer","intersect","intersection","interval","into","is","join","json_array","json_arrayagg","json_exists","json_object","json_objectagg","json_query","json_table","json_table_primitive","json_value","lag","language","large","last_value","lateral","lead","leading","left","like","like_regex","listagg","ln","local","localtime","localtimestamp","log","log10","lower","match","match_number","match_recognize","matches","max","member","merge","method","min","minute","mod","modifies","module","month","multiset","national","natural","nchar","nclob","new","no","none","normalize","not","nth_value","ntile","null","nullif","numeric","octet_length","occurrences_regex","of","offset","old","omit","on","one","only","open","or","order","out","outer","over","overlaps","overlay","parameter","partition","pattern","per","percent","percent_rank","percentile_cont","percentile_disc","period","portion","position","position_regex","power","precedes","precision","prepare","primary","procedure","ptf","range","rank","reads","real","recursive","ref","references","referencing","regr_avgx","regr_avgy","regr_count","regr_intercept","regr_r2","regr_slope","regr_sxx","regr_sxy","regr_syy","release","result","return","returns","revoke","right","rollback","rollup","row","row_number","rows","running","savepoint","scope","scroll","search","second","seek","select","sensitive","session_user","set","show","similar","sin","sinh","skip","smallint","some","specific","specifictype","sql","sqlexception","sqlstate","sqlwarning","sqrt","start","static","stddev_pop","stddev_samp","submultiset","subset","substring","substring_regex","succeeds","sum","symmetric","system","system_time","system_user","table","tablesample","tan","tanh","then","time","timestamp","timezone_hour","timezone_minute","to","trailing","translate","translate_regex","translation","treat","trigger","trim","trim_array","true","truncate","uescape","union","unique","unknown","unnest","update","upper","user","using","value","values","value_of","var_pop","var_samp","varbinary","varchar","varying","versioning","when","whenever","where","width_bucket","window","with","within","without","year"],On=["abs","acos","array_agg","asin","atan","avg","cast","ceil","ceiling","coalesce","corr","cos","cosh","count","covar_pop","covar_samp","cume_dist","dense_rank","deref","element","exp","extract","first_value","floor","json_array","json_arrayagg","json_exists","json_object","json_objectagg","json_query","json_table","json_table_primitive","json_value","lag","last_value","lead","listagg","ln","log","log10","lower","max","min","mod","nth_value","ntile","nullif","percent_rank","percentile_cont","percentile_disc","position","position_regex","power","rank","regr_avgx","regr_avgy","regr_count","regr_intercept","regr_r2","regr_slope","regr_sxx","regr_sxy","regr_syy","row_number","sin","sinh","sqrt","stddev_pop","stddev_samp","substring","substring_regex","sum","tan","tanh","translate","translate_regex","treat","trim","trim_array","unnest","upper","value_of","var_pop","var_samp","width_bucket"],k=["current_catalog","current_date","current_default_transform_group","current_path","current_role","current_schema","current_transform_group_for_type","current_user","session_user","system_time","system_user","current_time","localtime","current_timestamp","localtimestamp"],w=["create table","insert into","primary key","foreign key","not null","alter table","add constraint","grouping sets","on overflow","character set","respect nulls","ignore nulls","nulls first","nulls last","depth first","breadth first"],bn=On,En=[...nn,...F].filter(mn=>!On.includes(mn)),dn={scope:"variable",match:/@[a-z0-9][a-z0-9_]*/},P={scope:"operator",match:/[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?/,relevance:0},wn={match:v.concat(/\b/,v.either(...bn),/\s*\(/),relevance:0,keywords:{built_in:bn}};function hn(mn){return v.concat(/\b/,v.either(...mn.map(un=>un.replace(/\s+/,"\\s+"))),/\b/)}const Vn={scope:"keyword",match:hn(w),relevance:0};function Xn(mn,{exceptions:un,when:I}={}){const be=I;return un=un||[],mn.map(Mn=>Mn.match(/\|\d+$/)||un.includes(Mn)?Mn:be(Mn)?`${Mn}|0`:Mn)}return{name:"SQL",case_insensitive:!0,illegal:/[{}]|<\//,keywords:{$pattern:/\b[\w\.]+/,keyword:Xn(En,{when:mn=>mn.length<3}),literal:R,type:U,built_in:k},contains:[{scope:"type",match:hn(x)},Vn,wn,dn,o,T,r.C_NUMBER_MODE,r.C_BLOCK_COMMENT_MODE,E,P]}}Kn.registerLanguage("javascript",Vo);Kn.registerLanguage("js",Vo);Kn.registerLanguage("typescript",jp);Kn.registerLanguage("ts",jp);Kn.registerLanguage("html",kp);Kn.registerLanguage("xml",kp);Kn.registerLanguage("css",CS);Kn.registerLanguage("bash",Ip);Kn.registerLanguage("sh",Ip);Kn.registerLanguage("json",RS);Kn.registerLanguage("sql",OS);Kn.registerLanguage("jsx",Vo);function Gp(r){return r.replace(/<[^>]+>/g,"").toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu,"").replace(/\s+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"").substring(0,60)}const Xo=new Wh;Xo.heading=function({text:r,depth:v}){const E=Gp(r),o=r.replace(/<[^>]+>/g,"");return`<h${v} id="${E}">${o}</h${v}>
`};Xo.code=function({text:r,lang:v}){const E=v&&Kn.getLanguage(v)?v:"plaintext",o=E==="plaintext"?Kn.highlight(r,{language:"bash"}).value:Kn.highlight(r,{language:E}).value;return`<pre>${v?`<span class="code-lang">${v}</span>`:""}<code class="hljs language-${E}">${o}</code></pre>
`};Op.use({renderer:Xo});function ie(r){return Op(r)}function ue(r){const v=[],E=r.split(`
`);for(const o of E){const T=o.match(/^(#{1,3})\s+(.+)/);if(T){const R=T[1].length,x=T[2].trim(),U=Gp(x);U&&v.push({level:R,text:x,id:U})}}return v}function ce(r){return r.replace(/```[\s\S]*?```/g," ").replace(/`[^`]+`/g," ").replace(/^#{1,6}\s+/gm,"").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1").replace(/[|#>*_\-[\]]/g," ").replace(/\s+/g," ").trim()}const qp=[{id:"frontend",label:"Frontend",description:"Клиентская разработка: React, JavaScript, TypeScript, браузерные API, безопасность",icon:"◈",topics:[{id:"security",label:"Безопасность",description:"XSS, CSRF, CSP, CORS и другие аспекты веб-безопасности"},{id:"performance",label:"Производительность",description:"Web Vitals, LCP, INP, CLS, оптимизация React и Next.js"},{id:"rendering",label:"Рендеринг",description:"Стратегии рендеринга: CSR, SSR, SSG, ISR, PPR, Server Components, Next.js Pages и App Router"},{id:"bundling",label:"Сборка",description:"Webpack, чанки, рантайм, code splitting, tree shaking, бандл-оптимизация"}]},{id:"backend",label:"Backend",description:"Серверная разработка: Node.js, базы данных, REST, архитектура",icon:"◉",topics:[{id:"nodejs",label:"Node.js",description:"Event loop, thread pool, асинхронность, worker_threads, V8, JIT, сборщик мусора, память, утечки"},{id:"databases",label:"Базы данных",description:"Индексы, B+tree, PostgreSQL, MySQL, EXPLAIN, оптимизация запросов"}]},{id:"english",label:"Английский",description:"Грамматика: условные предложения, союзы времени, времена, типичные ловушки",icon:"✎",topics:[{id:"grammar",label:"Грамматика",description:"Conditionals, future time clauses, союзы времени и их ловушки"}]},{id:"math",label:"Математика",description:"Проценты, арифметика, алгебра — базовые математические концепции",icon:"∑",topics:[{id:"percentages",label:"Проценты",description:"Формулы, типовые кейсы, ловушки и быстрый устный счёт"}]}],$u=[{id:"site-samesite-origin",title:"Site, Same-site, Origin, Referer, Top-level navigation",description:"Чем отличаются origin и site, как работает SameSite у cookie, что такое top-level navigation и зачем нужен Referer",categoryId:"frontend",topicId:"security",tags:["origin","site","same-site","samesite","cookie","referer","cors","csrf","top-level navigation","sec-fetch-site","браузер","безопасность","etld","public suffix list"],rawMd:ju,html:ie(ju),searchText:ce(ju),headings:ue(ju)},{id:"xss-csrf-csp",title:"XSS · CSRF · CSP",description:"Три ключевые темы веб-безопасности: как работают атаки, чем опасны и как защищаться",categoryId:"frontend",topicId:"security",tags:["xss","csrf","csp","безопасность","атаки","браузер","cookies","dom"],rawMd:Bu,html:ie(Bu),searchText:ce(Bu),headings:ue(Bu)},{id:"web-vitals",title:"Web Vitals",description:"LCP, INP, CLS — Core Web Vitals для senior frontend. Как измерять, что чинить, мониторинг в проде",categoryId:"frontend",topicId:"performance",tags:["web vitals","cwv","lcp","inp","cls","производительность","react","next.js","lighthouse","rum","crux"],rawMd:Qu,html:ie(Qu),searchText:ce(Qu),headings:ue(Qu)},{id:"rendering-nextjs",title:"Стратегии рендеринга и Next.js",description:"CSR, SSR, SSG, ISR, PPR, Streaming, Server Components. Pages Router vs App Router. next/dynamic. Ловушки гидратации",categoryId:"frontend",topicId:"rendering",tags:["ssr","ssg","isr","ppr","csr","streaming","server components","next.js","app router","pages router","гидратация","рендеринг","next/dynamic","cache components"],rawMd:Pu,html:ie(Pu),searchText:ce(Pu),headings:ue(Pu)},{id:"event-loop-thread-pool",title:"Event Loop и Thread Pool в Node.js",description:"Как устроен event loop, фазы libuv, микрозадачи, thread pool, сетевой I/O, блокировки, worker_threads",categoryId:"backend",topicId:"nodejs",tags:["event loop","thread pool","libuv","node.js","nodejs","микрозадачи","nexttick","promise","setimmediate","settimeout","worker_threads","async","асинхронность","производительность"],rawMd:ku,html:ie(ku),searchText:ce(ku),headings:ue(ku)},{id:"streams",title:"Streams в Node.js",description:"Readable, Writable, Transform, Duplex. Backpressure, pipe, pipeline, for await, objectMode",categoryId:"backend",topicId:"nodejs",tags:["streams","стримы","node.js","nodejs","readable","writable","transform","duplex","pipe","pipeline","backpressure","buffer","chunk","objectmode","for await","fs"],rawMd:Iu,html:ie(Iu),searchText:ce(Iu),headings:ue(Iu)},{id:"cpu-bound-nodejs",title:"CPU-bound в Node.js: Worker Threads и Child Process",description:"Процесс vs поток, I/O-bound vs CPU-bound, worker_threads, child_process, cluster, пул воркеров piscina, продакшн-паттерны в NestJS",categoryId:"backend",topicId:"nodejs",tags:["cpu-bound","worker threads","worker_threads","child process","child_process","node.js","nodejs","процесс","поток","process","thread","пул","piscina","spawn","exec","execfile","fork","cluster","sharedarraybuffer","очередь задач","bullmq","nestjs","производительность"],rawMd:Gu,html:ie(Gu),searchText:ce(Gu),headings:ue(Gu)},{id:"v8-jit-hidden-classes",title:"V8: JIT-компиляция, hidden classes, деоптимизация",description:"Тиры V8 (Ignition, Sparkplug, Maglev, TurboFan), inline caches, hidden classes, element kinds массивов, деопт и чек-лист быстрого кода",categoryId:"backend",topicId:"nodejs",tags:["v8","jit","turbofan","maglev","ignition","sparkplug","hidden classes","map","shapes","деоптимизация","deopt","деопт","inline caches","ic","мономорфизм","полиморфизм","мегаморфизм","element kinds","feedback","osr","инлайнинг","node.js","nodejs","движок","оптимизация","производительность","dictionary mode"],rawMd:qu,html:ie(qu),searchText:ce(qu),headings:ue(qu)},{id:"nodejs-gc-and-memory-leaks",title:"Сборщик мусора в Node.js и утечки памяти",description:"Куча V8 и её зоны, Scavenge и Mark-Compact, Orinoco и паузы GC, источники утечек, WeakMap/WeakRef, диагностика: --trace-gc, heap-снапшоты, Retainers, кейсы NestJS",categoryId:"backend",topicId:"nodejs",tags:["gc","сборщик мусора","garbage collector","утечки памяти","memory leaks","v8","heap","куча","new space","old space","scavenge","mark-compact","orinoco","stop-the-world","write barrier","tri-color","промоушн","promotion","live set","weakmap","weakset","weakref","finalizationregistry","ephemeron","eventemitter","maxlistenersexceededwarning","setinterval","cleartimeout","замыкание","closure","кэш","lru","ttl","oom","oomkilled","rss","heapused","external","arraybuffers","trace-gc","max-old-space-size","heap snapshot","снапшот","retainers","retained size","shallow size","nestjs","singleton","onevent","schedulerregistry","websocket gateway","multer","node.js","nodejs","память","производительность"],rawMd:Vu,html:ie(Vu),searchText:ce(Vu),headings:ue(Vu)},{id:"db-indexes",title:"Индексы в базах данных",description:"B+tree, кластерный vs некластерный, составные и покрывающие индексы, когда индекс не работает, EXPLAIN",categoryId:"backend",topicId:"databases",tags:["базы данных","database","db","индексы","index","indexes","b-tree","b+tree","postgres","postgresql","mysql","innodb","sql","explain","seq scan","index scan","join","unique","primary key","внешний ключ","foreign key","gin","gist","brin","covering index","селективность","оптимизация","prisma","typeorm"],rawMd:Xu,html:ie(Xu),searchText:ce(Xu),headings:ue(Xu)},{id:"sql-konspekt",title:"SQL-запросы с нуля",description:"SELECT, WHERE, ORDER BY, GROUP BY, JOIN, INSERT/UPDATE/DELETE. Как разобрать чужую БД, порядок выполнения запроса и типичные ошибки новичка",categoryId:"backend",topicId:"databases",tags:["sql","select","where","join","left join","inner join","group by","having","order by","limit","distinct","агрегатные функции","count","avg","подзапросы","insert","update","delete","транзакции","commit","rollback","null","coalesce","case","primary key","foreign key","postgres","postgresql","mysql","базы данных","для новичков","шпаргалка"],rawMd:Ju,html:ie(Ju),searchText:ce(Ju),headings:ue(Ju)},{id:"webpack-chunks-runtime",title:"Webpack: чанки, рантайм, реестр модулей и синглтоны",description:"Модули vs чанки, рантайм и кэш, splitChunks, синглтоны, дублирование библиотек, особенности Next.js",categoryId:"frontend",topicId:"bundling",tags:["webpack","chunks","чанки","рантайм","runtime","module","модуль","splitchunks","code splitting","синглтон","singleton","дубли","next.js","dynamic import","lazy","bundle","бандл","tree shaking","turbopack","module federation"],rawMd:Zu,html:ie(Zu),searchText:ce(Zu),headings:ue(Zu)},{id:"protsenty",title:"Проценты",description:"Одна формула на все задачи. 13 типовых кейсов, ловушки с базой, быстрый устный счёт",categoryId:"math",topicId:"percentages",tags:["проценты","процент","формула","нндс","налог","скидка","сложные проценты","арифметика","математика","кейсы"],rawMd:Yu,html:ie(Yu),searchText:ce(Yu),headings:ue(Yu)},{id:"conditionals-and-future-time-clauses",title:"Zero & First Conditionals, Future Time Clauses",description:"Нулевое и первое условное, союзы времени для будущего (when, as soon as, until, unless, in case) и правило «после них — не will»",categoryId:"english",topicId:"grammar",tags:["английский","english","грамматика","grammar","conditional","conditionals","zero conditional","first conditional","if","when","unless","in case","as soon as","until","before","after","once","future time clauses","will","present simple","present perfect"],rawMd:Ku,html:ie(Ku),searchText:ce(Ku),headings:ue(Ku)}];function nc(r){return qp.find(v=>v.id===r)}function Vp(r,v){var E;return(E=nc(r))==null?void 0:E.topics.find(o=>o.id===v)}function Xp(r,v){return $u.filter(E=>E.categoryId===r&&E.topicId===v)}function Jp(r,v,E){return $u.find(o=>o.categoryId===r&&o.topicId===v&&o.id===E)}function MS(){const{categoryId:r,topicId:v,noteId:E}=Wu(),T=Rp().pathname==="/search",R=[{label:"Главная",to:"/"}];if(T)R.push({label:"Поиск"});else{if(r){const x=nc(r);x&&R.push({label:x.label,to:v?`/${r}`:void 0})}if(r&&v){const x=Vp(r,v);x&&R.push({label:x.label,to:E?`/${r}/${v}`:void 0})}if(r&&v&&E){const x=Jp(r,v,E);x&&R.push({label:x.title})}}return C.jsx("nav",{className:"breadcrumbs","aria-label":"Навигация",children:R.map((x,U)=>C.jsxs("span",{className:"breadcrumb-item",children:[U>0&&C.jsx("span",{className:"breadcrumb-sep",children:"/"}),x.to?C.jsx(sl,{to:x.to,className:"breadcrumb-link",children:x.label}):C.jsx("span",{className:"breadcrumb-current",children:x.label})]},U))})}function AS(){const r=Qh(),E=Rp().pathname==="/";return C.jsxs("div",{className:"app",children:[C.jsxs("header",{className:"header",children:[C.jsx(sl,{to:"/",className:"logo",children:"Конспекты"}),C.jsx(cS,{onSearch:o=>r(`/search?q=${encodeURIComponent(o)}`)})]}),C.jsxs("div",{className:"container",children:[!E&&C.jsx(MS,{}),C.jsx(Ph,{})]})]})}function xS(){return C.jsxs("div",{className:"home",children:[C.jsx("h1",{className:"page-title",children:"Конспекты"}),C.jsx("p",{className:"page-subtitle",children:"Структурированные заметки по Frontend и Backend разработке"}),C.jsx("div",{className:"category-grid",children:qp.map(r=>{const v=$u.filter(o=>o.categoryId===r.id).length,E=r.topics.length>0;return C.jsxs(sl,{to:E?`/${r.id}`:"#",className:`category-card ${E?"":"category-card--empty"}`,children:[C.jsx("span",{className:"category-icon",children:r.icon}),C.jsxs("div",{className:"category-body",children:[C.jsx("div",{className:"category-label",children:r.label}),C.jsx("div",{className:"category-desc",children:r.description}),C.jsx("div",{className:"category-meta",children:E?`${r.topics.length} ${Np(r.topics.length,"раздел","раздела","разделов")} · ${v} ${Np(v,"конспект","конспекта","конспектов")}`:"Скоро"})]})]},r.id)})})]})}function Np(r,v,E,o){const T=r%10,R=r%100;return R>=11&&R<=19?o:T===1?v:T>=2&&T<=4?E:o}function LS(){const{categoryId:r}=Wu(),v=nc(r);return v?C.jsxs("div",{className:"page",children:[C.jsx("h1",{className:"page-title",children:v.label}),C.jsx("p",{className:"page-subtitle",children:v.description}),v.topics.length===0?C.jsx("p",{className:"empty-state",children:"Разделы ещё не добавлены"}):C.jsx("div",{className:"topic-grid",children:v.topics.map(E=>{const o=Xp(v.id,E.id).length;return C.jsxs(sl,{to:`/${v.id}/${E.id}`,className:"topic-card",children:[C.jsx("div",{className:"topic-label",children:E.label}),C.jsx("div",{className:"topic-desc",children:E.description}),C.jsxs("div",{className:"topic-count",children:[o," конспект",o!==1?"а":""]})]},E.id)})})]}):C.jsx(qo,{to:"/",replace:!0})}function Yp({note:r,highlightText:v}){const E=`/${r.categoryId}/${r.topicId}/${r.id}`,o=v?zS(r.searchText,v):r.description;return C.jsxs(sl,{to:E,className:"note-card",children:[C.jsx("div",{className:"note-card-title",children:r.title}),C.jsx("div",{className:"note-card-desc",children:o}),C.jsx("div",{className:"note-card-tags",children:r.tags.slice(0,5).map(T=>C.jsx("span",{className:"tag",children:T},T))})]})}function zS(r,v,E=140){const o=r.toLowerCase().indexOf(v.toLowerCase());if(o===-1)return r.substring(0,E)+"...";const T=Math.max(0,o-40),R=Math.min(r.length,o+v.length+80);return(T>0?"...":"")+r.substring(T,R)+(R<r.length?"...":"")}function DS(){const{categoryId:r,topicId:v}=Wu(),E=nc(r),o=Vp(r,v);if(!E||!o)return C.jsx(qo,{to:"/",replace:!0});const T=Xp(r,v);return C.jsxs("div",{className:"page",children:[C.jsx("h1",{className:"page-title",children:o.label}),C.jsx("p",{className:"page-subtitle",children:o.description}),T.length===0?C.jsx("p",{className:"empty-state",children:"Конспекты ещё не добавлены"}):C.jsx("div",{className:"notes-list",children:T.map(R=>C.jsx(Yp,{note:R},R.id))})]})}function US({headings:r,activeId:v}){const E=r.filter(T=>T.level<=2);if(E.length===0)return null;function o(T){const R=document.getElementById(T);R&&R.scrollIntoView({behavior:"smooth",block:"start"})}return C.jsxs("nav",{className:"toc","aria-label":"Содержание",children:[C.jsx("div",{className:"toc-title",children:"Содержание"}),C.jsx("ul",{className:"toc-list",children:E.map(T=>C.jsx("li",{className:`toc-item toc-level-${T.level}`,children:C.jsx("button",{className:`toc-link ${v===T.id?"toc-link--active":""}`,onClick:()=>o(T.id),children:T.text})},T.id))})]})}function wS(){const{categoryId:r,topicId:v,noteId:E}=Wu(),o=Jp(r,v,E);return o?C.jsxs("div",{className:"note-page",children:[C.jsx(US,{headings:o.headings}),C.jsx(HS,{html:o.html})]}):C.jsx(qo,{to:"/",replace:!0})}function HS({html:r}){const v=Xt.useRef(null),[,E]=Xt.useState(!1);return Xt.useEffect(()=>{E(!0)},[]),Xt.useEffect(()=>{const o=v.current;if(!o)return;function T(R){const x=R.target.closest("a");if(!x)return;const U=x.getAttribute("href")??"";if(!U.startsWith("#")||U.startsWith("#/"))return;R.preventDefault();const F=document.getElementById(U.slice(1));F&&F.scrollIntoView({behavior:"smooth",block:"start"})}return o.addEventListener("click",T),()=>o.removeEventListener("click",T)},[r]),Xt.useEffect(()=>{window.location.hash.slice(1),window.scrollTo({top:0})},[r]),C.jsx("article",{ref:v,className:"note-body",dangerouslySetInnerHTML:{__html:r}})}const BS=new $h($u,{keys:[{name:"title",weight:.4},{name:"description",weight:.2},{name:"tags",weight:.15},{name:"searchText",weight:.25}],threshold:.4,includeScore:!0,minMatchCharLength:2});function jS(){const[r]=_p(),v=r.get("q")??"",E=Xt.useMemo(()=>v.trim()?BS.search(v).map(o=>o.item):[],[v]);return C.jsxs("div",{className:"page",children:[C.jsx("h1",{className:"page-title",children:v?`Поиск: «${v}»`:"Поиск"}),v&&C.jsx("p",{className:"page-subtitle",children:E.length>0?`Найдено: ${E.length}`:"Ничего не найдено"}),E.length>0&&C.jsx("div",{className:"notes-list",children:E.map(o=>C.jsx(Yp,{note:o,highlightText:v},o.id))}),v&&E.length===0&&C.jsx("div",{className:"empty-state",children:C.jsxs("p",{children:["Попробуй другой запрос или ",C.jsx(sl,{to:"/",children:"вернись на главную"})]})})]})}function kS(){return C.jsx(Zh,{children:C.jsxs(cl,{path:"/",element:C.jsx(AS,{}),children:[C.jsx(cl,{index:!0,element:C.jsx(xS,{})}),C.jsx(cl,{path:"search",element:C.jsx(jS,{})}),C.jsx(cl,{path:":categoryId",element:C.jsx(LS,{})}),C.jsx(cl,{path:":categoryId/:topicId",element:C.jsx(DS,{})}),C.jsx(cl,{path:":categoryId/:topicId/:noteId",element:C.jsx(wS,{})})]})})}uS.createRoot(document.getElementById("root")).render(C.jsx(Xt.StrictMode,{children:C.jsx(Kh,{children:C.jsx(kS,{})})}));
