const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/UfIANDPC.js","assets/DXl_9_mk.js","assets/BESU66rn.css","assets/QMZoY3GN.css","assets/DoGp54DJ.js","assets/BvL_7zt_.css"])))=>i.map(i=>d[i]);
function KS(e,t){for(var n=0;n<t.length;n++){const a=t[n];if(typeof a!="string"&&!Array.isArray(a)){for(const s in a)if(s!=="default"&&!(s in e)){const l=Object.getOwnPropertyDescriptor(a,s);l&&Object.defineProperty(e,s,l.get?l:{enumerable:!0,get:()=>a[s]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function n(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function a(s){if(s.ep)return;s.ep=!0;const l=n(s);fetch(s.href,l)}})();var w$=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function w4(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Vh={exports:{}},Lo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gb;function YS(){if(Gb)return Lo;Gb=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,s,l){var u=null;if(l!==void 0&&(u=""+l),s.key!==void 0&&(u=""+s.key),"key"in s){l={};for(var f in s)f!=="key"&&(l[f]=s[f])}else l=s;return s=l.ref,{$$typeof:e,type:a,key:u,ref:s!==void 0?s:null,props:l}}return Lo.Fragment=t,Lo.jsx=n,Lo.jsxs=n,Lo}var Wb;function XS(){return Wb||(Wb=1,Vh.exports=YS()),Vh.exports}var b=XS(),_h={exports:{}},zo={},Ph={exports:{}},Bh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kb;function ZS(){return Kb||(Kb=1,function(e){function t(O,P){var B=O.length;O.push(P);e:for(;0<B;){var ne=B-1>>>1,z=O[ne];if(0<s(z,P))O[ne]=P,O[B]=z,B=ne;else break e}}function n(O){return O.length===0?null:O[0]}function a(O){if(O.length===0)return null;var P=O[0],B=O.pop();if(B!==P){O[0]=B;e:for(var ne=0,z=O.length,Z=z>>>1;ne<Z;){var oe=2*(ne+1)-1,se=O[oe],ce=oe+1,J=O[ce];if(0>s(se,B))ce<z&&0>s(J,se)?(O[ne]=J,O[ce]=B,ne=ce):(O[ne]=se,O[oe]=B,ne=oe);else if(ce<z&&0>s(J,B))O[ne]=J,O[ce]=B,ne=ce;else break e}}return P}function s(O,P){var B=O.sortIndex-P.sortIndex;return B!==0?B:O.id-P.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();e.unstable_now=function(){return u.now()-f}}var d=[],h=[],m=1,g=null,v=3,x=!1,w=!1,k=!1,T=!1,C=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,j=typeof setImmediate<"u"?setImmediate:null;function D(O){for(var P=n(h);P!==null;){if(P.callback===null)a(h);else if(P.startTime<=O)a(h),P.sortIndex=P.expirationTime,t(d,P);else break;P=n(h)}}function R(O){if(k=!1,D(O),!w)if(n(d)!==null)w=!0,_||(_=!0,X());else{var P=n(h);P!==null&&ee(R,P.startTime-O)}}var _=!1,N=-1,L=5,W=-1;function F(){return T?!0:!(e.unstable_now()-W<L)}function $(){if(T=!1,_){var O=e.unstable_now();W=O;var P=!0;try{e:{w=!1,k&&(k=!1,A(N),N=-1),x=!0;var B=v;try{t:{for(D(O),g=n(d);g!==null&&!(g.expirationTime>O&&F());){var ne=g.callback;if(typeof ne=="function"){g.callback=null,v=g.priorityLevel;var z=ne(g.expirationTime<=O);if(O=e.unstable_now(),typeof z=="function"){g.callback=z,D(O),P=!0;break t}g===n(d)&&a(d),D(O)}else a(d);g=n(d)}if(g!==null)P=!0;else{var Z=n(h);Z!==null&&ee(R,Z.startTime-O),P=!1}}break e}finally{g=null,v=B,x=!1}P=void 0}}finally{P?X():_=!1}}}var X;if(typeof j=="function")X=function(){j($)};else if(typeof MessageChannel<"u"){var te=new MessageChannel,U=te.port2;te.port1.onmessage=$,X=function(){U.postMessage(null)}}else X=function(){C($,0)};function ee(O,P){N=C(function(){O(e.unstable_now())},P)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(O){O.callback=null},e.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<O?Math.floor(1e3/O):5},e.unstable_getCurrentPriorityLevel=function(){return v},e.unstable_next=function(O){switch(v){case 1:case 2:case 3:var P=3;break;default:P=v}var B=v;v=P;try{return O()}finally{v=B}},e.unstable_requestPaint=function(){T=!0},e.unstable_runWithPriority=function(O,P){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var B=v;v=O;try{return P()}finally{v=B}},e.unstable_scheduleCallback=function(O,P,B){var ne=e.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?ne+B:ne):B=ne,O){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=B+z,O={id:m++,callback:P,priorityLevel:O,startTime:B,expirationTime:z,sortIndex:-1},B>ne?(O.sortIndex=B,t(h,O),n(d)===null&&O===n(h)&&(k?(A(N),N=-1):k=!0,ee(R,B-ne))):(O.sortIndex=z,t(d,O),w||x||(w=!0,_||(_=!0,X()))),O},e.unstable_shouldYield=F,e.unstable_wrapCallback=function(O){var P=v;return function(){var B=v;v=P;try{return O.apply(this,arguments)}finally{v=B}}}}(Bh)),Bh}var Yb;function QS(){return Yb||(Yb=1,Ph.exports=ZS()),Ph.exports}var Ih={exports:{}},Te={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xb;function JS(){if(Xb)return Te;Xb=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),l=Symbol.for("react.consumer"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.iterator;function v(z){return z===null||typeof z!="object"?null:(z=g&&z[g]||z["@@iterator"],typeof z=="function"?z:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,k={};function T(z,Z,oe){this.props=z,this.context=Z,this.refs=k,this.updater=oe||x}T.prototype.isReactComponent={},T.prototype.setState=function(z,Z){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,Z,"setState")},T.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function C(){}C.prototype=T.prototype;function A(z,Z,oe){this.props=z,this.context=Z,this.refs=k,this.updater=oe||x}var j=A.prototype=new C;j.constructor=A,w(j,T.prototype),j.isPureReactComponent=!0;var D=Array.isArray,R={H:null,A:null,T:null,S:null,V:null},_=Object.prototype.hasOwnProperty;function N(z,Z,oe,se,ce,J){return oe=J.ref,{$$typeof:e,type:z,key:Z,ref:oe!==void 0?oe:null,props:J}}function L(z,Z){return N(z.type,Z,void 0,void 0,void 0,z.props)}function W(z){return typeof z=="object"&&z!==null&&z.$$typeof===e}function F(z){var Z={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(oe){return Z[oe]})}var $=/\/+/g;function X(z,Z){return typeof z=="object"&&z!==null&&z.key!=null?F(""+z.key):Z.toString(36)}function te(){}function U(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(te,te):(z.status="pending",z.then(function(Z){z.status==="pending"&&(z.status="fulfilled",z.value=Z)},function(Z){z.status==="pending"&&(z.status="rejected",z.reason=Z)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function ee(z,Z,oe,se,ce){var J=typeof z;(J==="undefined"||J==="boolean")&&(z=null);var me=!1;if(z===null)me=!0;else switch(J){case"bigint":case"string":case"number":me=!0;break;case"object":switch(z.$$typeof){case e:case t:me=!0;break;case m:return me=z._init,ee(me(z._payload),Z,oe,se,ce)}}if(me)return ce=ce(z),me=se===""?"."+X(z,0):se,D(ce)?(oe="",me!=null&&(oe=me.replace($,"$&/")+"/"),ee(ce,Z,oe,"",function(de){return de})):ce!=null&&(W(ce)&&(ce=L(ce,oe+(ce.key==null||z&&z.key===ce.key?"":(""+ce.key).replace($,"$&/")+"/")+me)),Z.push(ce)),1;me=0;var ve=se===""?".":se+":";if(D(z))for(var Ce=0;Ce<z.length;Ce++)se=z[Ce],J=ve+X(se,Ce),me+=ee(se,Z,oe,J,ce);else if(Ce=v(z),typeof Ce=="function")for(z=Ce.call(z),Ce=0;!(se=z.next()).done;)se=se.value,J=ve+X(se,Ce++),me+=ee(se,Z,oe,J,ce);else if(J==="object"){if(typeof z.then=="function")return ee(U(z),Z,oe,se,ce);throw Z=String(z),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return me}function O(z,Z,oe){if(z==null)return z;var se=[],ce=0;return ee(z,se,"","",function(J){return Z.call(oe,J,ce++)}),se}function P(z){if(z._status===-1){var Z=z._result;Z=Z(),Z.then(function(oe){(z._status===0||z._status===-1)&&(z._status=1,z._result=oe)},function(oe){(z._status===0||z._status===-1)&&(z._status=2,z._result=oe)}),z._status===-1&&(z._status=0,z._result=Z)}if(z._status===1)return z._result.default;throw z._result}var B=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)};function ne(){}return Te.Children={map:O,forEach:function(z,Z,oe){O(z,function(){Z.apply(this,arguments)},oe)},count:function(z){var Z=0;return O(z,function(){Z++}),Z},toArray:function(z){return O(z,function(Z){return Z})||[]},only:function(z){if(!W(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},Te.Component=T,Te.Fragment=n,Te.Profiler=s,Te.PureComponent=A,Te.StrictMode=a,Te.Suspense=d,Te.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=R,Te.__COMPILER_RUNTIME={__proto__:null,c:function(z){return R.H.useMemoCache(z)}},Te.cache=function(z){return function(){return z.apply(null,arguments)}},Te.cloneElement=function(z,Z,oe){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var se=w({},z.props),ce=z.key,J=void 0;if(Z!=null)for(me in Z.ref!==void 0&&(J=void 0),Z.key!==void 0&&(ce=""+Z.key),Z)!_.call(Z,me)||me==="key"||me==="__self"||me==="__source"||me==="ref"&&Z.ref===void 0||(se[me]=Z[me]);var me=arguments.length-2;if(me===1)se.children=oe;else if(1<me){for(var ve=Array(me),Ce=0;Ce<me;Ce++)ve[Ce]=arguments[Ce+2];se.children=ve}return N(z.type,ce,void 0,void 0,J,se)},Te.createContext=function(z){return z={$$typeof:u,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:l,_context:z},z},Te.createElement=function(z,Z,oe){var se,ce={},J=null;if(Z!=null)for(se in Z.key!==void 0&&(J=""+Z.key),Z)_.call(Z,se)&&se!=="key"&&se!=="__self"&&se!=="__source"&&(ce[se]=Z[se]);var me=arguments.length-2;if(me===1)ce.children=oe;else if(1<me){for(var ve=Array(me),Ce=0;Ce<me;Ce++)ve[Ce]=arguments[Ce+2];ce.children=ve}if(z&&z.defaultProps)for(se in me=z.defaultProps,me)ce[se]===void 0&&(ce[se]=me[se]);return N(z,J,void 0,void 0,null,ce)},Te.createRef=function(){return{current:null}},Te.forwardRef=function(z){return{$$typeof:f,render:z}},Te.isValidElement=W,Te.lazy=function(z){return{$$typeof:m,_payload:{_status:-1,_result:z},_init:P}},Te.memo=function(z,Z){return{$$typeof:h,type:z,compare:Z===void 0?null:Z}},Te.startTransition=function(z){var Z=R.T,oe={};R.T=oe;try{var se=z(),ce=R.S;ce!==null&&ce(oe,se),typeof se=="object"&&se!==null&&typeof se.then=="function"&&se.then(ne,B)}catch(J){B(J)}finally{R.T=Z}},Te.unstable_useCacheRefresh=function(){return R.H.useCacheRefresh()},Te.use=function(z){return R.H.use(z)},Te.useActionState=function(z,Z,oe){return R.H.useActionState(z,Z,oe)},Te.useCallback=function(z,Z){return R.H.useCallback(z,Z)},Te.useContext=function(z){return R.H.useContext(z)},Te.useDebugValue=function(){},Te.useDeferredValue=function(z,Z){return R.H.useDeferredValue(z,Z)},Te.useEffect=function(z,Z,oe){var se=R.H;if(typeof oe=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return se.useEffect(z,Z)},Te.useId=function(){return R.H.useId()},Te.useImperativeHandle=function(z,Z,oe){return R.H.useImperativeHandle(z,Z,oe)},Te.useInsertionEffect=function(z,Z){return R.H.useInsertionEffect(z,Z)},Te.useLayoutEffect=function(z,Z){return R.H.useLayoutEffect(z,Z)},Te.useMemo=function(z,Z){return R.H.useMemo(z,Z)},Te.useOptimistic=function(z,Z){return R.H.useOptimistic(z,Z)},Te.useReducer=function(z,Z,oe){return R.H.useReducer(z,Z,oe)},Te.useRef=function(z){return R.H.useRef(z)},Te.useState=function(z){return R.H.useState(z)},Te.useSyncExternalStore=function(z,Z,oe){return R.H.useSyncExternalStore(z,Z,oe)},Te.useTransition=function(){return R.H.useTransition()},Te.version="19.1.1",Te}var Zb;function $m(){return Zb||(Zb=1,Ih.exports=JS()),Ih.exports}var $h={exports:{}},Wt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qb;function e9(){if(Qb)return Wt;Qb=1;var e=$m();function t(d){var h="https://react.dev/errors/"+d;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var m=2;m<arguments.length;m++)h+="&args[]="+encodeURIComponent(arguments[m])}return"Minified React error #"+d+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},s=Symbol.for("react.portal");function l(d,h,m){var g=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:s,key:g==null?null:""+g,children:d,containerInfo:h,implementation:m}}var u=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function f(d,h){if(d==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Wt.createPortal=function(d,h){var m=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(t(299));return l(d,h,null,m)},Wt.flushSync=function(d){var h=u.T,m=a.p;try{if(u.T=null,a.p=2,d)return d()}finally{u.T=h,a.p=m,a.d.f()}},Wt.preconnect=function(d,h){typeof d=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,a.d.C(d,h))},Wt.prefetchDNS=function(d){typeof d=="string"&&a.d.D(d)},Wt.preinit=function(d,h){if(typeof d=="string"&&h&&typeof h.as=="string"){var m=h.as,g=f(m,h.crossOrigin),v=typeof h.integrity=="string"?h.integrity:void 0,x=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;m==="style"?a.d.S(d,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:g,integrity:v,fetchPriority:x}):m==="script"&&a.d.X(d,{crossOrigin:g,integrity:v,fetchPriority:x,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Wt.preinitModule=function(d,h){if(typeof d=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var m=f(h.as,h.crossOrigin);a.d.M(d,{crossOrigin:m,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&a.d.M(d)},Wt.preload=function(d,h){if(typeof d=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var m=h.as,g=f(m,h.crossOrigin);a.d.L(d,m,{crossOrigin:g,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Wt.preloadModule=function(d,h){if(typeof d=="string")if(h){var m=f(h.as,h.crossOrigin);a.d.m(d,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:m,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else a.d.m(d)},Wt.requestFormReset=function(d){a.d.r(d)},Wt.unstable_batchedUpdates=function(d,h){return d(h)},Wt.useFormState=function(d,h,m){return u.H.useFormState(d,h,m)},Wt.useFormStatus=function(){return u.H.useHostTransitionStatus()},Wt.version="19.1.1",Wt}var Jb;function S4(){if(Jb)return $h.exports;Jb=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(t){console.error(t)}}return e(),$h.exports=e9(),$h.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ey;function t9(){if(ey)return zo;ey=1;var e=QS(),t=$m(),n=S4();function a(i){var r="https://react.dev/errors/"+i;if(1<arguments.length){r+="?args[]="+encodeURIComponent(arguments[1]);for(var o=2;o<arguments.length;o++)r+="&args[]="+encodeURIComponent(arguments[o])}return"Minified React error #"+i+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function l(i){var r=i,o=i;if(i.alternate)for(;r.return;)r=r.return;else{i=r;do r=i,(r.flags&4098)!==0&&(o=r.return),i=r.return;while(i)}return r.tag===3?o:null}function u(i){if(i.tag===13){var r=i.memoizedState;if(r===null&&(i=i.alternate,i!==null&&(r=i.memoizedState)),r!==null)return r.dehydrated}return null}function f(i){if(l(i)!==i)throw Error(a(188))}function d(i){var r=i.alternate;if(!r){if(r=l(i),r===null)throw Error(a(188));return r!==i?null:i}for(var o=i,c=r;;){var p=o.return;if(p===null)break;var y=p.alternate;if(y===null){if(c=p.return,c!==null){o=c;continue}break}if(p.child===y.child){for(y=p.child;y;){if(y===o)return f(p),i;if(y===c)return f(p),r;y=y.sibling}throw Error(a(188))}if(o.return!==c.return)o=p,c=y;else{for(var S=!1,M=p.child;M;){if(M===o){S=!0,o=p,c=y;break}if(M===c){S=!0,c=p,o=y;break}M=M.sibling}if(!S){for(M=y.child;M;){if(M===o){S=!0,o=y,c=p;break}if(M===c){S=!0,c=y,o=p;break}M=M.sibling}if(!S)throw Error(a(189))}}if(o.alternate!==c)throw Error(a(190))}if(o.tag!==3)throw Error(a(188));return o.stateNode.current===o?i:r}function h(i){var r=i.tag;if(r===5||r===26||r===27||r===6)return i;for(i=i.child;i!==null;){if(r=h(i),r!==null)return r;i=i.sibling}return null}var m=Object.assign,g=Symbol.for("react.element"),v=Symbol.for("react.transitional.element"),x=Symbol.for("react.portal"),w=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),T=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),A=Symbol.for("react.consumer"),j=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),R=Symbol.for("react.suspense"),_=Symbol.for("react.suspense_list"),N=Symbol.for("react.memo"),L=Symbol.for("react.lazy"),W=Symbol.for("react.activity"),F=Symbol.for("react.memo_cache_sentinel"),$=Symbol.iterator;function X(i){return i===null||typeof i!="object"?null:(i=$&&i[$]||i["@@iterator"],typeof i=="function"?i:null)}var te=Symbol.for("react.client.reference");function U(i){if(i==null)return null;if(typeof i=="function")return i.$$typeof===te?null:i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case w:return"Fragment";case T:return"Profiler";case k:return"StrictMode";case R:return"Suspense";case _:return"SuspenseList";case W:return"Activity"}if(typeof i=="object")switch(i.$$typeof){case x:return"Portal";case j:return(i.displayName||"Context")+".Provider";case A:return(i._context.displayName||"Context")+".Consumer";case D:var r=i.render;return i=i.displayName,i||(i=r.displayName||r.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case N:return r=i.displayName||null,r!==null?r:U(i.type)||"Memo";case L:r=i._payload,i=i._init;try{return U(i(r))}catch{}}return null}var ee=Array.isArray,O=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B={pending:!1,data:null,method:null,action:null},ne=[],z=-1;function Z(i){return{current:i}}function oe(i){0>z||(i.current=ne[z],ne[z]=null,z--)}function se(i,r){z++,ne[z]=i.current,i.current=r}var ce=Z(null),J=Z(null),me=Z(null),ve=Z(null);function Ce(i,r){switch(se(me,r),se(J,i),se(ce,null),r.nodeType){case 9:case 11:i=(i=r.documentElement)&&(i=i.namespaceURI)?xb(i):0;break;default:if(i=r.tagName,r=r.namespaceURI)r=xb(r),i=wb(r,i);else switch(i){case"svg":i=1;break;case"math":i=2;break;default:i=0}}oe(ce),se(ce,i)}function de(){oe(ce),oe(J),oe(me)}function Se(i){i.memoizedState!==null&&se(ve,i);var r=ce.current,o=wb(r,i.type);r!==o&&(se(J,i),se(ce,o))}function ze(i){J.current===i&&(oe(ce),oe(J)),ve.current===i&&(oe(ve),Co._currentValue=B)}var ot=Object.prototype.hasOwnProperty,Bn=e.unstable_scheduleCallback,xe=e.unstable_cancelCallback,Re=e.unstable_shouldYield,rt=e.unstable_requestPaint,Je=e.unstable_now,In=e.unstable_getCurrentPriorityLevel,En=e.unstable_ImmediatePriority,$n=e.unstable_UserBlockingPriority,Ee=e.unstable_NormalPriority,lt=e.unstable_LowPriority,dn=e.unstable_IdlePriority,Ca=e.log,Ui=e.unstable_setDisableYieldValue,Ma=null,Xt=null;function ai(i){if(typeof Ca=="function"&&Ui(i),Xt&&typeof Xt.setStrictMode=="function")try{Xt.setStrictMode(Ma,i)}catch{}}var fn=Math.clz32?Math.clz32:Dw,Lw=Math.log,zw=Math.LN2;function Dw(i){return i>>>=0,i===0?32:31-(Lw(i)/zw|0)|0}var zl=256,Dl=4194304;function ja(i){var r=i&42;if(r!==0)return r;switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return i&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return i}}function Nl(i,r,o){var c=i.pendingLanes;if(c===0)return 0;var p=0,y=i.suspendedLanes,S=i.pingedLanes;i=i.warmLanes;var M=c&134217727;return M!==0?(c=M&~y,c!==0?p=ja(c):(S&=M,S!==0?p=ja(S):o||(o=M&~i,o!==0&&(p=ja(o))))):(M=c&~y,M!==0?p=ja(M):S!==0?p=ja(S):o||(o=c&~i,o!==0&&(p=ja(o)))),p===0?0:r!==0&&r!==p&&(r&y)===0&&(y=p&-p,o=r&-r,y>=o||y===32&&(o&4194048)!==0)?r:p}function Ns(i,r){return(i.pendingLanes&~(i.suspendedLanes&~i.pingedLanes)&r)===0}function Nw(i,r){switch(i){case 1:case 2:case 4:case 8:case 64:return r+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function i0(){var i=zl;return zl<<=1,(zl&4194048)===0&&(zl=256),i}function a0(){var i=Dl;return Dl<<=1,(Dl&62914560)===0&&(Dl=4194304),i}function Ed(i){for(var r=[],o=0;31>o;o++)r.push(i);return r}function Vs(i,r){i.pendingLanes|=r,r!==268435456&&(i.suspendedLanes=0,i.pingedLanes=0,i.warmLanes=0)}function Vw(i,r,o,c,p,y){var S=i.pendingLanes;i.pendingLanes=o,i.suspendedLanes=0,i.pingedLanes=0,i.warmLanes=0,i.expiredLanes&=o,i.entangledLanes&=o,i.errorRecoveryDisabledLanes&=o,i.shellSuspendCounter=0;var M=i.entanglements,V=i.expirationTimes,G=i.hiddenUpdates;for(o=S&~o;0<o;){var ie=31-fn(o),re=1<<ie;M[ie]=0,V[ie]=-1;var Y=G[ie];if(Y!==null)for(G[ie]=null,ie=0;ie<Y.length;ie++){var Q=Y[ie];Q!==null&&(Q.lane&=-536870913)}o&=~re}c!==0&&r0(i,c,0),y!==0&&p===0&&i.tag!==0&&(i.suspendedLanes|=y&~(S&~r))}function r0(i,r,o){i.pendingLanes|=r,i.suspendedLanes&=~r;var c=31-fn(r);i.entangledLanes|=r,i.entanglements[c]=i.entanglements[c]|1073741824|o&4194090}function s0(i,r){var o=i.entangledLanes|=r;for(i=i.entanglements;o;){var c=31-fn(o),p=1<<c;p&r|i[c]&r&&(i[c]|=r),o&=~p}}function Td(i){switch(i){case 2:i=1;break;case 8:i=4;break;case 32:i=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:i=128;break;case 268435456:i=134217728;break;default:i=0}return i}function Ad(i){return i&=-i,2<i?8<i?(i&134217727)!==0?32:268435456:8:2}function o0(){var i=P.p;return i!==0?i:(i=window.event,i===void 0?32:Ib(i.type))}function _w(i,r){var o=P.p;try{return P.p=i,r()}finally{P.p=o}}var Hi=Math.random().toString(36).slice(2),qt="__reactFiber$"+Hi,tn="__reactProps$"+Hi,ur="__reactContainer$"+Hi,Cd="__reactEvents$"+Hi,Pw="__reactListeners$"+Hi,Bw="__reactHandles$"+Hi,l0="__reactResources$"+Hi,_s="__reactMarker$"+Hi;function Md(i){delete i[qt],delete i[tn],delete i[Cd],delete i[Pw],delete i[Bw]}function dr(i){var r=i[qt];if(r)return r;for(var o=i.parentNode;o;){if(r=o[ur]||o[qt]){if(o=r.alternate,r.child!==null||o!==null&&o.child!==null)for(i=Tb(i);i!==null;){if(o=i[qt])return o;i=Tb(i)}return r}i=o,o=i.parentNode}return null}function fr(i){if(i=i[qt]||i[ur]){var r=i.tag;if(r===5||r===6||r===13||r===26||r===27||r===3)return i}return null}function Ps(i){var r=i.tag;if(r===5||r===26||r===27||r===6)return i.stateNode;throw Error(a(33))}function hr(i){var r=i[l0];return r||(r=i[l0]={hoistableStyles:new Map,hoistableScripts:new Map}),r}function Rt(i){i[_s]=!0}var c0=new Set,u0={};function Ra(i,r){pr(i,r),pr(i+"Capture",r)}function pr(i,r){for(u0[i]=r,i=0;i<r.length;i++)c0.add(r[i])}var Iw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),d0={},f0={};function $w(i){return ot.call(f0,i)?!0:ot.call(d0,i)?!1:Iw.test(i)?f0[i]=!0:(d0[i]=!0,!1)}function Vl(i,r,o){if($w(r))if(o===null)i.removeAttribute(r);else{switch(typeof o){case"undefined":case"function":case"symbol":i.removeAttribute(r);return;case"boolean":var c=r.toLowerCase().slice(0,5);if(c!=="data-"&&c!=="aria-"){i.removeAttribute(r);return}}i.setAttribute(r,""+o)}}function _l(i,r,o){if(o===null)i.removeAttribute(r);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":i.removeAttribute(r);return}i.setAttribute(r,""+o)}}function vi(i,r,o,c){if(c===null)i.removeAttribute(o);else{switch(typeof c){case"undefined":case"function":case"symbol":case"boolean":i.removeAttribute(o);return}i.setAttributeNS(r,o,""+c)}}var jd,h0;function mr(i){if(jd===void 0)try{throw Error()}catch(o){var r=o.stack.trim().match(/\n( *(at )?)/);jd=r&&r[1]||"",h0=-1<o.stack.indexOf(`
    at`)?" (<anonymous>)":-1<o.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jd+i+h0}var Rd=!1;function Od(i,r){if(!i||Rd)return"";Rd=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(r){var re=function(){throw Error()};if(Object.defineProperty(re.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(re,[])}catch(Q){var Y=Q}Reflect.construct(i,[],re)}else{try{re.call()}catch(Q){Y=Q}i.call(re.prototype)}}else{try{throw Error()}catch(Q){Y=Q}(re=i())&&typeof re.catch=="function"&&re.catch(function(){})}}catch(Q){if(Q&&Y&&typeof Q.stack=="string")return[Q.stack,Y.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var p=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");p&&p.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var y=c.DetermineComponentFrameRoot(),S=y[0],M=y[1];if(S&&M){var V=S.split(`
`),G=M.split(`
`);for(p=c=0;c<V.length&&!V[c].includes("DetermineComponentFrameRoot");)c++;for(;p<G.length&&!G[p].includes("DetermineComponentFrameRoot");)p++;if(c===V.length||p===G.length)for(c=V.length-1,p=G.length-1;1<=c&&0<=p&&V[c]!==G[p];)p--;for(;1<=c&&0<=p;c--,p--)if(V[c]!==G[p]){if(c!==1||p!==1)do if(c--,p--,0>p||V[c]!==G[p]){var ie=`
`+V[c].replace(" at new "," at ");return i.displayName&&ie.includes("<anonymous>")&&(ie=ie.replace("<anonymous>",i.displayName)),ie}while(1<=c&&0<=p);break}}}finally{Rd=!1,Error.prepareStackTrace=o}return(o=i?i.displayName||i.name:"")?mr(o):""}function Uw(i){switch(i.tag){case 26:case 27:case 5:return mr(i.type);case 16:return mr("Lazy");case 13:return mr("Suspense");case 19:return mr("SuspenseList");case 0:case 15:return Od(i.type,!1);case 11:return Od(i.type.render,!1);case 1:return Od(i.type,!0);case 31:return mr("Activity");default:return""}}function p0(i){try{var r="";do r+=Uw(i),i=i.return;while(i);return r}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}function Tn(i){switch(typeof i){case"bigint":case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function m0(i){var r=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function Hw(i){var r=m0(i)?"checked":"value",o=Object.getOwnPropertyDescriptor(i.constructor.prototype,r),c=""+i[r];if(!i.hasOwnProperty(r)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var p=o.get,y=o.set;return Object.defineProperty(i,r,{configurable:!0,get:function(){return p.call(this)},set:function(S){c=""+S,y.call(this,S)}}),Object.defineProperty(i,r,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(S){c=""+S},stopTracking:function(){i._valueTracker=null,delete i[r]}}}}function Pl(i){i._valueTracker||(i._valueTracker=Hw(i))}function g0(i){if(!i)return!1;var r=i._valueTracker;if(!r)return!0;var o=r.getValue(),c="";return i&&(c=m0(i)?i.checked?"true":"false":i.value),i=c,i!==o?(r.setValue(i),!0):!1}function Bl(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}var Fw=/[\n"\\]/g;function An(i){return i.replace(Fw,function(r){return"\\"+r.charCodeAt(0).toString(16)+" "})}function Ld(i,r,o,c,p,y,S,M){i.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?i.type=S:i.removeAttribute("type"),r!=null?S==="number"?(r===0&&i.value===""||i.value!=r)&&(i.value=""+Tn(r)):i.value!==""+Tn(r)&&(i.value=""+Tn(r)):S!=="submit"&&S!=="reset"||i.removeAttribute("value"),r!=null?zd(i,S,Tn(r)):o!=null?zd(i,S,Tn(o)):c!=null&&i.removeAttribute("value"),p==null&&y!=null&&(i.defaultChecked=!!y),p!=null&&(i.checked=p&&typeof p!="function"&&typeof p!="symbol"),M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?i.name=""+Tn(M):i.removeAttribute("name")}function b0(i,r,o,c,p,y,S,M){if(y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(i.type=y),r!=null||o!=null){if(!(y!=="submit"&&y!=="reset"||r!=null))return;o=o!=null?""+Tn(o):"",r=r!=null?""+Tn(r):o,M||r===i.value||(i.value=r),i.defaultValue=r}c=c??p,c=typeof c!="function"&&typeof c!="symbol"&&!!c,i.checked=M?i.checked:!!c,i.defaultChecked=!!c,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(i.name=S)}function zd(i,r,o){r==="number"&&Bl(i.ownerDocument)===i||i.defaultValue===""+o||(i.defaultValue=""+o)}function gr(i,r,o,c){if(i=i.options,r){r={};for(var p=0;p<o.length;p++)r["$"+o[p]]=!0;for(o=0;o<i.length;o++)p=r.hasOwnProperty("$"+i[o].value),i[o].selected!==p&&(i[o].selected=p),p&&c&&(i[o].defaultSelected=!0)}else{for(o=""+Tn(o),r=null,p=0;p<i.length;p++){if(i[p].value===o){i[p].selected=!0,c&&(i[p].defaultSelected=!0);return}r!==null||i[p].disabled||(r=i[p])}r!==null&&(r.selected=!0)}}function y0(i,r,o){if(r!=null&&(r=""+Tn(r),r!==i.value&&(i.value=r),o==null)){i.defaultValue!==r&&(i.defaultValue=r);return}i.defaultValue=o!=null?""+Tn(o):""}function v0(i,r,o,c){if(r==null){if(c!=null){if(o!=null)throw Error(a(92));if(ee(c)){if(1<c.length)throw Error(a(93));c=c[0]}o=c}o==null&&(o=""),r=o}o=Tn(r),i.defaultValue=o,c=i.textContent,c===o&&c!==""&&c!==null&&(i.value=c)}function br(i,r){if(r){var o=i.firstChild;if(o&&o===i.lastChild&&o.nodeType===3){o.nodeValue=r;return}}i.textContent=r}var qw=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function x0(i,r,o){var c=r.indexOf("--")===0;o==null||typeof o=="boolean"||o===""?c?i.setProperty(r,""):r==="float"?i.cssFloat="":i[r]="":c?i.setProperty(r,o):typeof o!="number"||o===0||qw.has(r)?r==="float"?i.cssFloat=o:i[r]=(""+o).trim():i[r]=o+"px"}function w0(i,r,o){if(r!=null&&typeof r!="object")throw Error(a(62));if(i=i.style,o!=null){for(var c in o)!o.hasOwnProperty(c)||r!=null&&r.hasOwnProperty(c)||(c.indexOf("--")===0?i.setProperty(c,""):c==="float"?i.cssFloat="":i[c]="");for(var p in r)c=r[p],r.hasOwnProperty(p)&&o[p]!==c&&x0(i,p,c)}else for(var y in r)r.hasOwnProperty(y)&&x0(i,y,r[y])}function Dd(i){if(i.indexOf("-")===-1)return!1;switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gw=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ww=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Il(i){return Ww.test(""+i)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":i}var Nd=null;function Vd(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var yr=null,vr=null;function S0(i){var r=fr(i);if(r&&(i=r.stateNode)){var o=i[tn]||null;e:switch(i=r.stateNode,r.type){case"input":if(Ld(i,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name),r=o.name,o.type==="radio"&&r!=null){for(o=i;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll('input[name="'+An(""+r)+'"][type="radio"]'),r=0;r<o.length;r++){var c=o[r];if(c!==i&&c.form===i.form){var p=c[tn]||null;if(!p)throw Error(a(90));Ld(c,p.value,p.defaultValue,p.defaultValue,p.checked,p.defaultChecked,p.type,p.name)}}for(r=0;r<o.length;r++)c=o[r],c.form===i.form&&g0(c)}break e;case"textarea":y0(i,o.value,o.defaultValue);break e;case"select":r=o.value,r!=null&&gr(i,!!o.multiple,r,!1)}}}var _d=!1;function k0(i,r,o){if(_d)return i(r,o);_d=!0;try{var c=i(r);return c}finally{if(_d=!1,(yr!==null||vr!==null)&&(Tc(),yr&&(r=yr,i=vr,vr=yr=null,S0(r),i)))for(r=0;r<i.length;r++)S0(i[r])}}function Bs(i,r){var o=i.stateNode;if(o===null)return null;var c=o[tn]||null;if(c===null)return null;o=c[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(i=i.type,c=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!c;break e;default:i=!1}if(i)return null;if(o&&typeof o!="function")throw Error(a(231,r,typeof o));return o}var xi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Pd=!1;if(xi)try{var Is={};Object.defineProperty(Is,"passive",{get:function(){Pd=!0}}),window.addEventListener("test",Is,Is),window.removeEventListener("test",Is,Is)}catch{Pd=!1}var Fi=null,Bd=null,$l=null;function E0(){if($l)return $l;var i,r=Bd,o=r.length,c,p="value"in Fi?Fi.value:Fi.textContent,y=p.length;for(i=0;i<o&&r[i]===p[i];i++);var S=o-i;for(c=1;c<=S&&r[o-c]===p[y-c];c++);return $l=p.slice(i,1<c?1-c:void 0)}function Ul(i){var r=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&r===13&&(i=13)):i=r,i===10&&(i=13),32<=i||i===13?i:0}function Hl(){return!0}function T0(){return!1}function nn(i){function r(o,c,p,y,S){this._reactName=o,this._targetInst=p,this.type=c,this.nativeEvent=y,this.target=S,this.currentTarget=null;for(var M in i)i.hasOwnProperty(M)&&(o=i[M],this[M]=o?o(y):y[M]);return this.isDefaultPrevented=(y.defaultPrevented!=null?y.defaultPrevented:y.returnValue===!1)?Hl:T0,this.isPropagationStopped=T0,this}return m(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),r}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fl=nn(Oa),$s=m({},Oa,{view:0,detail:0}),Kw=nn($s),Id,$d,Us,ql=m({},$s,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hd,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Us&&(Us&&i.type==="mousemove"?(Id=i.screenX-Us.screenX,$d=i.screenY-Us.screenY):$d=Id=0,Us=i),Id)},movementY:function(i){return"movementY"in i?i.movementY:$d}}),A0=nn(ql),Yw=m({},ql,{dataTransfer:0}),Xw=nn(Yw),Zw=m({},$s,{relatedTarget:0}),Ud=nn(Zw),Qw=m({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),Jw=nn(Qw),e8=m({},Oa,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),t8=nn(e8),n8=m({},Oa,{data:0}),C0=nn(n8),i8={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},a8={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},r8={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function s8(i){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(i):(i=r8[i])?!!r[i]:!1}function Hd(){return s8}var o8=m({},$s,{key:function(i){if(i.key){var r=i8[i.key]||i.key;if(r!=="Unidentified")return r}return i.type==="keypress"?(i=Ul(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?a8[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hd,charCode:function(i){return i.type==="keypress"?Ul(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?Ul(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),l8=nn(o8),c8=m({},ql,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),M0=nn(c8),u8=m({},$s,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hd}),d8=nn(u8),f8=m({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),h8=nn(f8),p8=m({},ql,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),m8=nn(p8),g8=m({},Oa,{newState:0,oldState:0}),b8=nn(g8),y8=[9,13,27,32],Fd=xi&&"CompositionEvent"in window,Hs=null;xi&&"documentMode"in document&&(Hs=document.documentMode);var v8=xi&&"TextEvent"in window&&!Hs,j0=xi&&(!Fd||Hs&&8<Hs&&11>=Hs),R0=" ",O0=!1;function L0(i,r){switch(i){case"keyup":return y8.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function z0(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var xr=!1;function x8(i,r){switch(i){case"compositionend":return z0(r);case"keypress":return r.which!==32?null:(O0=!0,R0);case"textInput":return i=r.data,i===R0&&O0?null:i;default:return null}}function w8(i,r){if(xr)return i==="compositionend"||!Fd&&L0(i,r)?(i=E0(),$l=Bd=Fi=null,xr=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return j0&&r.locale!=="ko"?null:r.data;default:return null}}var S8={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function D0(i){var r=i&&i.nodeName&&i.nodeName.toLowerCase();return r==="input"?!!S8[i.type]:r==="textarea"}function N0(i,r,o,c){yr?vr?vr.push(c):vr=[c]:yr=c,r=Oc(r,"onChange"),0<r.length&&(o=new Fl("onChange","change",null,o,c),i.push({event:o,listeners:r}))}var Fs=null,qs=null;function k8(i){mb(i,0)}function Gl(i){var r=Ps(i);if(g0(r))return i}function V0(i,r){if(i==="change")return r}var _0=!1;if(xi){var qd;if(xi){var Gd="oninput"in document;if(!Gd){var P0=document.createElement("div");P0.setAttribute("oninput","return;"),Gd=typeof P0.oninput=="function"}qd=Gd}else qd=!1;_0=qd&&(!document.documentMode||9<document.documentMode)}function B0(){Fs&&(Fs.detachEvent("onpropertychange",I0),qs=Fs=null)}function I0(i){if(i.propertyName==="value"&&Gl(qs)){var r=[];N0(r,qs,i,Vd(i)),k0(k8,r)}}function E8(i,r,o){i==="focusin"?(B0(),Fs=r,qs=o,Fs.attachEvent("onpropertychange",I0)):i==="focusout"&&B0()}function T8(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return Gl(qs)}function A8(i,r){if(i==="click")return Gl(r)}function C8(i,r){if(i==="input"||i==="change")return Gl(r)}function M8(i,r){return i===r&&(i!==0||1/i===1/r)||i!==i&&r!==r}var hn=typeof Object.is=="function"?Object.is:M8;function Gs(i,r){if(hn(i,r))return!0;if(typeof i!="object"||i===null||typeof r!="object"||r===null)return!1;var o=Object.keys(i),c=Object.keys(r);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var p=o[c];if(!ot.call(r,p)||!hn(i[p],r[p]))return!1}return!0}function $0(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function U0(i,r){var o=$0(i);i=0;for(var c;o;){if(o.nodeType===3){if(c=i+o.textContent.length,i<=r&&c>=r)return{node:o,offset:r-i};i=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=$0(o)}}function H0(i,r){return i&&r?i===r?!0:i&&i.nodeType===3?!1:r&&r.nodeType===3?H0(i,r.parentNode):"contains"in i?i.contains(r):i.compareDocumentPosition?!!(i.compareDocumentPosition(r)&16):!1:!1}function F0(i){i=i!=null&&i.ownerDocument!=null&&i.ownerDocument.defaultView!=null?i.ownerDocument.defaultView:window;for(var r=Bl(i.document);r instanceof i.HTMLIFrameElement;){try{var o=typeof r.contentWindow.location.href=="string"}catch{o=!1}if(o)i=r.contentWindow;else break;r=Bl(i.document)}return r}function Wd(i){var r=i&&i.nodeName&&i.nodeName.toLowerCase();return r&&(r==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||r==="textarea"||i.contentEditable==="true")}var j8=xi&&"documentMode"in document&&11>=document.documentMode,wr=null,Kd=null,Ws=null,Yd=!1;function q0(i,r,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Yd||wr==null||wr!==Bl(c)||(c=wr,"selectionStart"in c&&Wd(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ws&&Gs(Ws,c)||(Ws=c,c=Oc(Kd,"onSelect"),0<c.length&&(r=new Fl("onSelect","select",null,r,o),i.push({event:r,listeners:c}),r.target=wr)))}function La(i,r){var o={};return o[i.toLowerCase()]=r.toLowerCase(),o["Webkit"+i]="webkit"+r,o["Moz"+i]="moz"+r,o}var Sr={animationend:La("Animation","AnimationEnd"),animationiteration:La("Animation","AnimationIteration"),animationstart:La("Animation","AnimationStart"),transitionrun:La("Transition","TransitionRun"),transitionstart:La("Transition","TransitionStart"),transitioncancel:La("Transition","TransitionCancel"),transitionend:La("Transition","TransitionEnd")},Xd={},G0={};xi&&(G0=document.createElement("div").style,"AnimationEvent"in window||(delete Sr.animationend.animation,delete Sr.animationiteration.animation,delete Sr.animationstart.animation),"TransitionEvent"in window||delete Sr.transitionend.transition);function za(i){if(Xd[i])return Xd[i];if(!Sr[i])return i;var r=Sr[i],o;for(o in r)if(r.hasOwnProperty(o)&&o in G0)return Xd[i]=r[o];return i}var W0=za("animationend"),K0=za("animationiteration"),Y0=za("animationstart"),R8=za("transitionrun"),O8=za("transitionstart"),L8=za("transitioncancel"),X0=za("transitionend"),Z0=new Map,Zd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Zd.push("scrollEnd");function Un(i,r){Z0.set(i,r),Ra(r,[i])}var Q0=new WeakMap;function Cn(i,r){if(typeof i=="object"&&i!==null){var o=Q0.get(i);return o!==void 0?o:(r={value:i,source:r,stack:p0(r)},Q0.set(i,r),r)}return{value:i,source:r,stack:p0(r)}}var Mn=[],kr=0,Qd=0;function Wl(){for(var i=kr,r=Qd=kr=0;r<i;){var o=Mn[r];Mn[r++]=null;var c=Mn[r];Mn[r++]=null;var p=Mn[r];Mn[r++]=null;var y=Mn[r];if(Mn[r++]=null,c!==null&&p!==null){var S=c.pending;S===null?p.next=p:(p.next=S.next,S.next=p),c.pending=p}y!==0&&J0(o,p,y)}}function Kl(i,r,o,c){Mn[kr++]=i,Mn[kr++]=r,Mn[kr++]=o,Mn[kr++]=c,Qd|=c,i.lanes|=c,i=i.alternate,i!==null&&(i.lanes|=c)}function Jd(i,r,o,c){return Kl(i,r,o,c),Yl(i)}function Er(i,r){return Kl(i,null,null,r),Yl(i)}function J0(i,r,o){i.lanes|=o;var c=i.alternate;c!==null&&(c.lanes|=o);for(var p=!1,y=i.return;y!==null;)y.childLanes|=o,c=y.alternate,c!==null&&(c.childLanes|=o),y.tag===22&&(i=y.stateNode,i===null||i._visibility&1||(p=!0)),i=y,y=y.return;return i.tag===3?(y=i.stateNode,p&&r!==null&&(p=31-fn(o),i=y.hiddenUpdates,c=i[p],c===null?i[p]=[r]:c.push(r),r.lane=o|536870912),y):null}function Yl(i){if(50<vo)throw vo=0,sh=null,Error(a(185));for(var r=i.return;r!==null;)i=r,r=i.return;return i.tag===3?i.stateNode:null}var Tr={};function z8(i,r,o,c){this.tag=i,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pn(i,r,o,c){return new z8(i,r,o,c)}function ef(i){return i=i.prototype,!(!i||!i.isReactComponent)}function wi(i,r){var o=i.alternate;return o===null?(o=pn(i.tag,r,i.key,i.mode),o.elementType=i.elementType,o.type=i.type,o.stateNode=i.stateNode,o.alternate=i,i.alternate=o):(o.pendingProps=r,o.type=i.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=i.flags&65011712,o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,r=i.dependencies,o.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},o.sibling=i.sibling,o.index=i.index,o.ref=i.ref,o.refCleanup=i.refCleanup,o}function e1(i,r){i.flags&=65011714;var o=i.alternate;return o===null?(i.childLanes=0,i.lanes=r,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,r=o.dependencies,i.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext}),i}function Xl(i,r,o,c,p,y){var S=0;if(c=i,typeof i=="function")ef(i)&&(S=1);else if(typeof i=="string")S=NS(i,o,ce.current)?26:i==="html"||i==="head"||i==="body"?27:5;else e:switch(i){case W:return i=pn(31,o,r,p),i.elementType=W,i.lanes=y,i;case w:return Da(o.children,p,y,r);case k:S=8,p|=24;break;case T:return i=pn(12,o,r,p|2),i.elementType=T,i.lanes=y,i;case R:return i=pn(13,o,r,p),i.elementType=R,i.lanes=y,i;case _:return i=pn(19,o,r,p),i.elementType=_,i.lanes=y,i;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case C:case j:S=10;break e;case A:S=9;break e;case D:S=11;break e;case N:S=14;break e;case L:S=16,c=null;break e}S=29,o=Error(a(130,i===null?"null":typeof i,"")),c=null}return r=pn(S,o,r,p),r.elementType=i,r.type=c,r.lanes=y,r}function Da(i,r,o,c){return i=pn(7,i,c,r),i.lanes=o,i}function tf(i,r,o){return i=pn(6,i,null,r),i.lanes=o,i}function nf(i,r,o){return r=pn(4,i.children!==null?i.children:[],i.key,r),r.lanes=o,r.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},r}var Ar=[],Cr=0,Zl=null,Ql=0,jn=[],Rn=0,Na=null,Si=1,ki="";function Va(i,r){Ar[Cr++]=Ql,Ar[Cr++]=Zl,Zl=i,Ql=r}function t1(i,r,o){jn[Rn++]=Si,jn[Rn++]=ki,jn[Rn++]=Na,Na=i;var c=Si;i=ki;var p=32-fn(c)-1;c&=~(1<<p),o+=1;var y=32-fn(r)+p;if(30<y){var S=p-p%5;y=(c&(1<<S)-1).toString(32),c>>=S,p-=S,Si=1<<32-fn(r)+p|o<<p|c,ki=y+i}else Si=1<<y|o<<p|c,ki=i}function af(i){i.return!==null&&(Va(i,1),t1(i,1,0))}function rf(i){for(;i===Zl;)Zl=Ar[--Cr],Ar[Cr]=null,Ql=Ar[--Cr],Ar[Cr]=null;for(;i===Na;)Na=jn[--Rn],jn[Rn]=null,ki=jn[--Rn],jn[Rn]=null,Si=jn[--Rn],jn[Rn]=null}var Zt=null,ct=null,Pe=!1,_a=null,ri=!1,sf=Error(a(519));function Pa(i){var r=Error(a(418,""));throw Xs(Cn(r,i)),sf}function n1(i){var r=i.stateNode,o=i.type,c=i.memoizedProps;switch(r[qt]=i,r[tn]=c,o){case"dialog":Le("cancel",r),Le("close",r);break;case"iframe":case"object":case"embed":Le("load",r);break;case"video":case"audio":for(o=0;o<wo.length;o++)Le(wo[o],r);break;case"source":Le("error",r);break;case"img":case"image":case"link":Le("error",r),Le("load",r);break;case"details":Le("toggle",r);break;case"input":Le("invalid",r),b0(r,c.value,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name,!0),Pl(r);break;case"select":Le("invalid",r);break;case"textarea":Le("invalid",r),v0(r,c.value,c.defaultValue,c.children),Pl(r)}o=c.children,typeof o!="string"&&typeof o!="number"&&typeof o!="bigint"||r.textContent===""+o||c.suppressHydrationWarning===!0||vb(r.textContent,o)?(c.popover!=null&&(Le("beforetoggle",r),Le("toggle",r)),c.onScroll!=null&&Le("scroll",r),c.onScrollEnd!=null&&Le("scrollend",r),c.onClick!=null&&(r.onclick=Lc),r=!0):r=!1,r||Pa(i)}function i1(i){for(Zt=i.return;Zt;)switch(Zt.tag){case 5:case 13:ri=!1;return;case 27:case 3:ri=!0;return;default:Zt=Zt.return}}function Ks(i){if(i!==Zt)return!1;if(!Pe)return i1(i),Pe=!0,!1;var r=i.tag,o;if((o=r!==3&&r!==27)&&((o=r===5)&&(o=i.type,o=!(o!=="form"&&o!=="button")||Sh(i.type,i.memoizedProps)),o=!o),o&&ct&&Pa(i),i1(i),r===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(a(317));e:{for(i=i.nextSibling,r=0;i;){if(i.nodeType===8)if(o=i.data,o==="/$"){if(r===0){ct=Fn(i.nextSibling);break e}r--}else o!=="$"&&o!=="$!"&&o!=="$?"||r++;i=i.nextSibling}ct=null}}else r===27?(r=ct,sa(i.type)?(i=Ah,Ah=null,ct=i):ct=r):ct=Zt?Fn(i.stateNode.nextSibling):null;return!0}function Ys(){ct=Zt=null,Pe=!1}function a1(){var i=_a;return i!==null&&(sn===null?sn=i:sn.push.apply(sn,i),_a=null),i}function Xs(i){_a===null?_a=[i]:_a.push(i)}var of=Z(null),Ba=null,Ei=null;function qi(i,r,o){se(of,r._currentValue),r._currentValue=o}function Ti(i){i._currentValue=of.current,oe(of)}function lf(i,r,o){for(;i!==null;){var c=i.alternate;if((i.childLanes&r)!==r?(i.childLanes|=r,c!==null&&(c.childLanes|=r)):c!==null&&(c.childLanes&r)!==r&&(c.childLanes|=r),i===o)break;i=i.return}}function cf(i,r,o,c){var p=i.child;for(p!==null&&(p.return=i);p!==null;){var y=p.dependencies;if(y!==null){var S=p.child;y=y.firstContext;e:for(;y!==null;){var M=y;y=p;for(var V=0;V<r.length;V++)if(M.context===r[V]){y.lanes|=o,M=y.alternate,M!==null&&(M.lanes|=o),lf(y.return,o,i),c||(S=null);break e}y=M.next}}else if(p.tag===18){if(S=p.return,S===null)throw Error(a(341));S.lanes|=o,y=S.alternate,y!==null&&(y.lanes|=o),lf(S,o,i),S=null}else S=p.child;if(S!==null)S.return=p;else for(S=p;S!==null;){if(S===i){S=null;break}if(p=S.sibling,p!==null){p.return=S.return,S=p;break}S=S.return}p=S}}function Zs(i,r,o,c){i=null;for(var p=r,y=!1;p!==null;){if(!y){if((p.flags&524288)!==0)y=!0;else if((p.flags&262144)!==0)break}if(p.tag===10){var S=p.alternate;if(S===null)throw Error(a(387));if(S=S.memoizedProps,S!==null){var M=p.type;hn(p.pendingProps.value,S.value)||(i!==null?i.push(M):i=[M])}}else if(p===ve.current){if(S=p.alternate,S===null)throw Error(a(387));S.memoizedState.memoizedState!==p.memoizedState.memoizedState&&(i!==null?i.push(Co):i=[Co])}p=p.return}i!==null&&cf(r,i,o,c),r.flags|=262144}function Jl(i){for(i=i.firstContext;i!==null;){if(!hn(i.context._currentValue,i.memoizedValue))return!0;i=i.next}return!1}function Ia(i){Ba=i,Ei=null,i=i.dependencies,i!==null&&(i.firstContext=null)}function Gt(i){return r1(Ba,i)}function ec(i,r){return Ba===null&&Ia(i),r1(i,r)}function r1(i,r){var o=r._currentValue;if(r={context:r,memoizedValue:o,next:null},Ei===null){if(i===null)throw Error(a(308));Ei=r,i.dependencies={lanes:0,firstContext:r},i.flags|=524288}else Ei=Ei.next=r;return o}var D8=typeof AbortController<"u"?AbortController:function(){var i=[],r=this.signal={aborted:!1,addEventListener:function(o,c){i.push(c)}};this.abort=function(){r.aborted=!0,i.forEach(function(o){return o()})}},N8=e.unstable_scheduleCallback,V8=e.unstable_NormalPriority,Et={$$typeof:j,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function uf(){return{controller:new D8,data:new Map,refCount:0}}function Qs(i){i.refCount--,i.refCount===0&&N8(V8,function(){i.controller.abort()})}var Js=null,df=0,Mr=0,jr=null;function _8(i,r){if(Js===null){var o=Js=[];df=0,Mr=hh(),jr={status:"pending",value:void 0,then:function(c){o.push(c)}}}return df++,r.then(s1,s1),r}function s1(){if(--df===0&&Js!==null){jr!==null&&(jr.status="fulfilled");var i=Js;Js=null,Mr=0,jr=null;for(var r=0;r<i.length;r++)(0,i[r])()}}function P8(i,r){var o=[],c={status:"pending",value:null,reason:null,then:function(p){o.push(p)}};return i.then(function(){c.status="fulfilled",c.value=r;for(var p=0;p<o.length;p++)(0,o[p])(r)},function(p){for(c.status="rejected",c.reason=p,p=0;p<o.length;p++)(0,o[p])(void 0)}),c}var o1=O.S;O.S=function(i,r){typeof r=="object"&&r!==null&&typeof r.then=="function"&&_8(i,r),o1!==null&&o1(i,r)};var $a=Z(null);function ff(){var i=$a.current;return i!==null?i:Qe.pooledCache}function tc(i,r){r===null?se($a,$a.current):se($a,r.pool)}function l1(){var i=ff();return i===null?null:{parent:Et._currentValue,pool:i}}var eo=Error(a(460)),c1=Error(a(474)),nc=Error(a(542)),hf={then:function(){}};function u1(i){return i=i.status,i==="fulfilled"||i==="rejected"}function ic(){}function d1(i,r,o){switch(o=i[o],o===void 0?i.push(r):o!==r&&(r.then(ic,ic),r=o),r.status){case"fulfilled":return r.value;case"rejected":throw i=r.reason,h1(i),i;default:if(typeof r.status=="string")r.then(ic,ic);else{if(i=Qe,i!==null&&100<i.shellSuspendCounter)throw Error(a(482));i=r,i.status="pending",i.then(function(c){if(r.status==="pending"){var p=r;p.status="fulfilled",p.value=c}},function(c){if(r.status==="pending"){var p=r;p.status="rejected",p.reason=c}})}switch(r.status){case"fulfilled":return r.value;case"rejected":throw i=r.reason,h1(i),i}throw to=r,eo}}var to=null;function f1(){if(to===null)throw Error(a(459));var i=to;return to=null,i}function h1(i){if(i===eo||i===nc)throw Error(a(483))}var Gi=!1;function pf(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mf(i,r){i=i.updateQueue,r.updateQueue===i&&(r.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,callbacks:null})}function Wi(i){return{lane:i,tag:0,payload:null,callback:null,next:null}}function Ki(i,r,o){var c=i.updateQueue;if(c===null)return null;if(c=c.shared,(He&2)!==0){var p=c.pending;return p===null?r.next=r:(r.next=p.next,p.next=r),c.pending=r,r=Yl(i),J0(i,null,o),r}return Kl(i,c,r,o),Yl(i)}function no(i,r,o){if(r=r.updateQueue,r!==null&&(r=r.shared,(o&4194048)!==0)){var c=r.lanes;c&=i.pendingLanes,o|=c,r.lanes=o,s0(i,o)}}function gf(i,r){var o=i.updateQueue,c=i.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var p=null,y=null;if(o=o.firstBaseUpdate,o!==null){do{var S={lane:o.lane,tag:o.tag,payload:o.payload,callback:null,next:null};y===null?p=y=S:y=y.next=S,o=o.next}while(o!==null);y===null?p=y=r:y=y.next=r}else p=y=r;o={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:y,shared:c.shared,callbacks:c.callbacks},i.updateQueue=o;return}i=o.lastBaseUpdate,i===null?o.firstBaseUpdate=r:i.next=r,o.lastBaseUpdate=r}var bf=!1;function io(){if(bf){var i=jr;if(i!==null)throw i}}function ao(i,r,o,c){bf=!1;var p=i.updateQueue;Gi=!1;var y=p.firstBaseUpdate,S=p.lastBaseUpdate,M=p.shared.pending;if(M!==null){p.shared.pending=null;var V=M,G=V.next;V.next=null,S===null?y=G:S.next=G,S=V;var ie=i.alternate;ie!==null&&(ie=ie.updateQueue,M=ie.lastBaseUpdate,M!==S&&(M===null?ie.firstBaseUpdate=G:M.next=G,ie.lastBaseUpdate=V))}if(y!==null){var re=p.baseState;S=0,ie=G=V=null,M=y;do{var Y=M.lane&-536870913,Q=Y!==M.lane;if(Q?(De&Y)===Y:(c&Y)===Y){Y!==0&&Y===Mr&&(bf=!0),ie!==null&&(ie=ie.next={lane:0,tag:M.tag,payload:M.payload,callback:null,next:null});e:{var we=i,be=M;Y=r;var Ke=o;switch(be.tag){case 1:if(we=be.payload,typeof we=="function"){re=we.call(Ke,re,Y);break e}re=we;break e;case 3:we.flags=we.flags&-65537|128;case 0:if(we=be.payload,Y=typeof we=="function"?we.call(Ke,re,Y):we,Y==null)break e;re=m({},re,Y);break e;case 2:Gi=!0}}Y=M.callback,Y!==null&&(i.flags|=64,Q&&(i.flags|=8192),Q=p.callbacks,Q===null?p.callbacks=[Y]:Q.push(Y))}else Q={lane:Y,tag:M.tag,payload:M.payload,callback:M.callback,next:null},ie===null?(G=ie=Q,V=re):ie=ie.next=Q,S|=Y;if(M=M.next,M===null){if(M=p.shared.pending,M===null)break;Q=M,M=Q.next,Q.next=null,p.lastBaseUpdate=Q,p.shared.pending=null}}while(!0);ie===null&&(V=re),p.baseState=V,p.firstBaseUpdate=G,p.lastBaseUpdate=ie,y===null&&(p.shared.lanes=0),na|=S,i.lanes=S,i.memoizedState=re}}function p1(i,r){if(typeof i!="function")throw Error(a(191,i));i.call(r)}function m1(i,r){var o=i.callbacks;if(o!==null)for(i.callbacks=null,i=0;i<o.length;i++)p1(o[i],r)}var Rr=Z(null),ac=Z(0);function g1(i,r){i=Li,se(ac,i),se(Rr,r),Li=i|r.baseLanes}function yf(){se(ac,Li),se(Rr,Rr.current)}function vf(){Li=ac.current,oe(Rr),oe(ac)}var Yi=0,Me=null,Ge=null,yt=null,rc=!1,Or=!1,Ua=!1,sc=0,ro=0,Lr=null,B8=0;function pt(){throw Error(a(321))}function xf(i,r){if(r===null)return!1;for(var o=0;o<r.length&&o<i.length;o++)if(!hn(i[o],r[o]))return!1;return!0}function wf(i,r,o,c,p,y){return Yi=y,Me=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,O.H=i===null||i.memoizedState===null?J1:e2,Ua=!1,y=o(c,p),Ua=!1,Or&&(y=y1(r,o,c,p)),b1(i),y}function b1(i){O.H=fc;var r=Ge!==null&&Ge.next!==null;if(Yi=0,yt=Ge=Me=null,rc=!1,ro=0,Lr=null,r)throw Error(a(300));i===null||Ot||(i=i.dependencies,i!==null&&Jl(i)&&(Ot=!0))}function y1(i,r,o,c){Me=i;var p=0;do{if(Or&&(Lr=null),ro=0,Or=!1,25<=p)throw Error(a(301));if(p+=1,yt=Ge=null,i.updateQueue!=null){var y=i.updateQueue;y.lastEffect=null,y.events=null,y.stores=null,y.memoCache!=null&&(y.memoCache.index=0)}O.H=G8,y=r(o,c)}while(Or);return y}function I8(){var i=O.H,r=i.useState()[0];return r=typeof r.then=="function"?so(r):r,i=i.useState()[0],(Ge!==null?Ge.memoizedState:null)!==i&&(Me.flags|=1024),r}function Sf(){var i=sc!==0;return sc=0,i}function kf(i,r,o){r.updateQueue=i.updateQueue,r.flags&=-2053,i.lanes&=~o}function Ef(i){if(rc){for(i=i.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}rc=!1}Yi=0,yt=Ge=Me=null,Or=!1,ro=sc=0,Lr=null}function an(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return yt===null?Me.memoizedState=yt=i:yt=yt.next=i,yt}function vt(){if(Ge===null){var i=Me.alternate;i=i!==null?i.memoizedState:null}else i=Ge.next;var r=yt===null?Me.memoizedState:yt.next;if(r!==null)yt=r,Ge=i;else{if(i===null)throw Me.alternate===null?Error(a(467)):Error(a(310));Ge=i,i={memoizedState:Ge.memoizedState,baseState:Ge.baseState,baseQueue:Ge.baseQueue,queue:Ge.queue,next:null},yt===null?Me.memoizedState=yt=i:yt=yt.next=i}return yt}function Tf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function so(i){var r=ro;return ro+=1,Lr===null&&(Lr=[]),i=d1(Lr,i,r),r=Me,(yt===null?r.memoizedState:yt.next)===null&&(r=r.alternate,O.H=r===null||r.memoizedState===null?J1:e2),i}function oc(i){if(i!==null&&typeof i=="object"){if(typeof i.then=="function")return so(i);if(i.$$typeof===j)return Gt(i)}throw Error(a(438,String(i)))}function Af(i){var r=null,o=Me.updateQueue;if(o!==null&&(r=o.memoCache),r==null){var c=Me.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(r={data:c.data.map(function(p){return p.slice()}),index:0})))}if(r==null&&(r={data:[],index:0}),o===null&&(o=Tf(),Me.updateQueue=o),o.memoCache=r,o=r.data[r.index],o===void 0)for(o=r.data[r.index]=Array(i),c=0;c<i;c++)o[c]=F;return r.index++,o}function Ai(i,r){return typeof r=="function"?r(i):r}function lc(i){var r=vt();return Cf(r,Ge,i)}function Cf(i,r,o){var c=i.queue;if(c===null)throw Error(a(311));c.lastRenderedReducer=o;var p=i.baseQueue,y=c.pending;if(y!==null){if(p!==null){var S=p.next;p.next=y.next,y.next=S}r.baseQueue=p=y,c.pending=null}if(y=i.baseState,p===null)i.memoizedState=y;else{r=p.next;var M=S=null,V=null,G=r,ie=!1;do{var re=G.lane&-536870913;if(re!==G.lane?(De&re)===re:(Yi&re)===re){var Y=G.revertLane;if(Y===0)V!==null&&(V=V.next={lane:0,revertLane:0,action:G.action,hasEagerState:G.hasEagerState,eagerState:G.eagerState,next:null}),re===Mr&&(ie=!0);else if((Yi&Y)===Y){G=G.next,Y===Mr&&(ie=!0);continue}else re={lane:0,revertLane:G.revertLane,action:G.action,hasEagerState:G.hasEagerState,eagerState:G.eagerState,next:null},V===null?(M=V=re,S=y):V=V.next=re,Me.lanes|=Y,na|=Y;re=G.action,Ua&&o(y,re),y=G.hasEagerState?G.eagerState:o(y,re)}else Y={lane:re,revertLane:G.revertLane,action:G.action,hasEagerState:G.hasEagerState,eagerState:G.eagerState,next:null},V===null?(M=V=Y,S=y):V=V.next=Y,Me.lanes|=re,na|=re;G=G.next}while(G!==null&&G!==r);if(V===null?S=y:V.next=M,!hn(y,i.memoizedState)&&(Ot=!0,ie&&(o=jr,o!==null)))throw o;i.memoizedState=y,i.baseState=S,i.baseQueue=V,c.lastRenderedState=y}return p===null&&(c.lanes=0),[i.memoizedState,c.dispatch]}function Mf(i){var r=vt(),o=r.queue;if(o===null)throw Error(a(311));o.lastRenderedReducer=i;var c=o.dispatch,p=o.pending,y=r.memoizedState;if(p!==null){o.pending=null;var S=p=p.next;do y=i(y,S.action),S=S.next;while(S!==p);hn(y,r.memoizedState)||(Ot=!0),r.memoizedState=y,r.baseQueue===null&&(r.baseState=y),o.lastRenderedState=y}return[y,c]}function v1(i,r,o){var c=Me,p=vt(),y=Pe;if(y){if(o===void 0)throw Error(a(407));o=o()}else o=r();var S=!hn((Ge||p).memoizedState,o);S&&(p.memoizedState=o,Ot=!0),p=p.queue;var M=S1.bind(null,c,p,i);if(oo(2048,8,M,[i]),p.getSnapshot!==r||S||yt!==null&&yt.memoizedState.tag&1){if(c.flags|=2048,zr(9,cc(),w1.bind(null,c,p,o,r),null),Qe===null)throw Error(a(349));y||(Yi&124)!==0||x1(c,r,o)}return o}function x1(i,r,o){i.flags|=16384,i={getSnapshot:r,value:o},r=Me.updateQueue,r===null?(r=Tf(),Me.updateQueue=r,r.stores=[i]):(o=r.stores,o===null?r.stores=[i]:o.push(i))}function w1(i,r,o,c){r.value=o,r.getSnapshot=c,k1(r)&&E1(i)}function S1(i,r,o){return o(function(){k1(r)&&E1(i)})}function k1(i){var r=i.getSnapshot;i=i.value;try{var o=r();return!hn(i,o)}catch{return!0}}function E1(i){var r=Er(i,2);r!==null&&vn(r,i,2)}function jf(i){var r=an();if(typeof i=="function"){var o=i;if(i=o(),Ua){ai(!0);try{o()}finally{ai(!1)}}}return r.memoizedState=r.baseState=i,r.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ai,lastRenderedState:i},r}function T1(i,r,o,c){return i.baseState=o,Cf(i,Ge,typeof c=="function"?c:Ai)}function $8(i,r,o,c,p){if(dc(i))throw Error(a(485));if(i=r.action,i!==null){var y={payload:p,action:i,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){y.listeners.push(S)}};O.T!==null?o(!0):y.isTransition=!1,c(y),o=r.pending,o===null?(y.next=r.pending=y,A1(r,y)):(y.next=o.next,r.pending=o.next=y)}}function A1(i,r){var o=r.action,c=r.payload,p=i.state;if(r.isTransition){var y=O.T,S={};O.T=S;try{var M=o(p,c),V=O.S;V!==null&&V(S,M),C1(i,r,M)}catch(G){Rf(i,r,G)}finally{O.T=y}}else try{y=o(p,c),C1(i,r,y)}catch(G){Rf(i,r,G)}}function C1(i,r,o){o!==null&&typeof o=="object"&&typeof o.then=="function"?o.then(function(c){M1(i,r,c)},function(c){return Rf(i,r,c)}):M1(i,r,o)}function M1(i,r,o){r.status="fulfilled",r.value=o,j1(r),i.state=o,r=i.pending,r!==null&&(o=r.next,o===r?i.pending=null:(o=o.next,r.next=o,A1(i,o)))}function Rf(i,r,o){var c=i.pending;if(i.pending=null,c!==null){c=c.next;do r.status="rejected",r.reason=o,j1(r),r=r.next;while(r!==c)}i.action=null}function j1(i){i=i.listeners;for(var r=0;r<i.length;r++)(0,i[r])()}function R1(i,r){return r}function O1(i,r){if(Pe){var o=Qe.formState;if(o!==null){e:{var c=Me;if(Pe){if(ct){t:{for(var p=ct,y=ri;p.nodeType!==8;){if(!y){p=null;break t}if(p=Fn(p.nextSibling),p===null){p=null;break t}}y=p.data,p=y==="F!"||y==="F"?p:null}if(p){ct=Fn(p.nextSibling),c=p.data==="F!";break e}}Pa(c)}c=!1}c&&(r=o[0])}}return o=an(),o.memoizedState=o.baseState=r,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:R1,lastRenderedState:r},o.queue=c,o=X1.bind(null,Me,c),c.dispatch=o,c=jf(!1),y=Nf.bind(null,Me,!1,c.queue),c=an(),p={state:r,dispatch:null,action:i,pending:null},c.queue=p,o=$8.bind(null,Me,p,y,o),p.dispatch=o,c.memoizedState=i,[r,o,!1]}function L1(i){var r=vt();return z1(r,Ge,i)}function z1(i,r,o){if(r=Cf(i,r,R1)[0],i=lc(Ai)[0],typeof r=="object"&&r!==null&&typeof r.then=="function")try{var c=so(r)}catch(S){throw S===eo?nc:S}else c=r;r=vt();var p=r.queue,y=p.dispatch;return o!==r.memoizedState&&(Me.flags|=2048,zr(9,cc(),U8.bind(null,p,o),null)),[c,y,i]}function U8(i,r){i.action=r}function D1(i){var r=vt(),o=Ge;if(o!==null)return z1(r,o,i);vt(),r=r.memoizedState,o=vt();var c=o.queue.dispatch;return o.memoizedState=i,[r,c,!1]}function zr(i,r,o,c){return i={tag:i,create:o,deps:c,inst:r,next:null},r=Me.updateQueue,r===null&&(r=Tf(),Me.updateQueue=r),o=r.lastEffect,o===null?r.lastEffect=i.next=i:(c=o.next,o.next=i,i.next=c,r.lastEffect=i),i}function cc(){return{destroy:void 0,resource:void 0}}function N1(){return vt().memoizedState}function uc(i,r,o,c){var p=an();c=c===void 0?null:c,Me.flags|=i,p.memoizedState=zr(1|r,cc(),o,c)}function oo(i,r,o,c){var p=vt();c=c===void 0?null:c;var y=p.memoizedState.inst;Ge!==null&&c!==null&&xf(c,Ge.memoizedState.deps)?p.memoizedState=zr(r,y,o,c):(Me.flags|=i,p.memoizedState=zr(1|r,y,o,c))}function V1(i,r){uc(8390656,8,i,r)}function _1(i,r){oo(2048,8,i,r)}function P1(i,r){return oo(4,2,i,r)}function B1(i,r){return oo(4,4,i,r)}function I1(i,r){if(typeof r=="function"){i=i();var o=r(i);return function(){typeof o=="function"?o():r(null)}}if(r!=null)return i=i(),r.current=i,function(){r.current=null}}function $1(i,r,o){o=o!=null?o.concat([i]):null,oo(4,4,I1.bind(null,r,i),o)}function Of(){}function U1(i,r){var o=vt();r=r===void 0?null:r;var c=o.memoizedState;return r!==null&&xf(r,c[1])?c[0]:(o.memoizedState=[i,r],i)}function H1(i,r){var o=vt();r=r===void 0?null:r;var c=o.memoizedState;if(r!==null&&xf(r,c[1]))return c[0];if(c=i(),Ua){ai(!0);try{i()}finally{ai(!1)}}return o.memoizedState=[c,r],c}function Lf(i,r,o){return o===void 0||(Yi&1073741824)!==0?i.memoizedState=r:(i.memoizedState=o,i=G2(),Me.lanes|=i,na|=i,o)}function F1(i,r,o,c){return hn(o,r)?o:Rr.current!==null?(i=Lf(i,o,c),hn(i,r)||(Ot=!0),i):(Yi&42)===0?(Ot=!0,i.memoizedState=o):(i=G2(),Me.lanes|=i,na|=i,r)}function q1(i,r,o,c,p){var y=P.p;P.p=y!==0&&8>y?y:8;var S=O.T,M={};O.T=M,Nf(i,!1,r,o);try{var V=p(),G=O.S;if(G!==null&&G(M,V),V!==null&&typeof V=="object"&&typeof V.then=="function"){var ie=P8(V,c);lo(i,r,ie,yn(i))}else lo(i,r,c,yn(i))}catch(re){lo(i,r,{then:function(){},status:"rejected",reason:re},yn())}finally{P.p=y,O.T=S}}function H8(){}function zf(i,r,o,c){if(i.tag!==5)throw Error(a(476));var p=G1(i).queue;q1(i,p,r,B,o===null?H8:function(){return W1(i),o(c)})}function G1(i){var r=i.memoizedState;if(r!==null)return r;r={memoizedState:B,baseState:B,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ai,lastRenderedState:B},next:null};var o={};return r.next={memoizedState:o,baseState:o,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ai,lastRenderedState:o},next:null},i.memoizedState=r,i=i.alternate,i!==null&&(i.memoizedState=r),r}function W1(i){var r=G1(i).next.queue;lo(i,r,{},yn())}function Df(){return Gt(Co)}function K1(){return vt().memoizedState}function Y1(){return vt().memoizedState}function F8(i){for(var r=i.return;r!==null;){switch(r.tag){case 24:case 3:var o=yn();i=Wi(o);var c=Ki(r,i,o);c!==null&&(vn(c,r,o),no(c,r,o)),r={cache:uf()},i.payload=r;return}r=r.return}}function q8(i,r,o){var c=yn();o={lane:c,revertLane:0,action:o,hasEagerState:!1,eagerState:null,next:null},dc(i)?Z1(r,o):(o=Jd(i,r,o,c),o!==null&&(vn(o,i,c),Q1(o,r,c)))}function X1(i,r,o){var c=yn();lo(i,r,o,c)}function lo(i,r,o,c){var p={lane:c,revertLane:0,action:o,hasEagerState:!1,eagerState:null,next:null};if(dc(i))Z1(r,p);else{var y=i.alternate;if(i.lanes===0&&(y===null||y.lanes===0)&&(y=r.lastRenderedReducer,y!==null))try{var S=r.lastRenderedState,M=y(S,o);if(p.hasEagerState=!0,p.eagerState=M,hn(M,S))return Kl(i,r,p,0),Qe===null&&Wl(),!1}catch{}finally{}if(o=Jd(i,r,p,c),o!==null)return vn(o,i,c),Q1(o,r,c),!0}return!1}function Nf(i,r,o,c){if(c={lane:2,revertLane:hh(),action:c,hasEagerState:!1,eagerState:null,next:null},dc(i)){if(r)throw Error(a(479))}else r=Jd(i,o,c,2),r!==null&&vn(r,i,2)}function dc(i){var r=i.alternate;return i===Me||r!==null&&r===Me}function Z1(i,r){Or=rc=!0;var o=i.pending;o===null?r.next=r:(r.next=o.next,o.next=r),i.pending=r}function Q1(i,r,o){if((o&4194048)!==0){var c=r.lanes;c&=i.pendingLanes,o|=c,r.lanes=o,s0(i,o)}}var fc={readContext:Gt,use:oc,useCallback:pt,useContext:pt,useEffect:pt,useImperativeHandle:pt,useLayoutEffect:pt,useInsertionEffect:pt,useMemo:pt,useReducer:pt,useRef:pt,useState:pt,useDebugValue:pt,useDeferredValue:pt,useTransition:pt,useSyncExternalStore:pt,useId:pt,useHostTransitionStatus:pt,useFormState:pt,useActionState:pt,useOptimistic:pt,useMemoCache:pt,useCacheRefresh:pt},J1={readContext:Gt,use:oc,useCallback:function(i,r){return an().memoizedState=[i,r===void 0?null:r],i},useContext:Gt,useEffect:V1,useImperativeHandle:function(i,r,o){o=o!=null?o.concat([i]):null,uc(4194308,4,I1.bind(null,r,i),o)},useLayoutEffect:function(i,r){return uc(4194308,4,i,r)},useInsertionEffect:function(i,r){uc(4,2,i,r)},useMemo:function(i,r){var o=an();r=r===void 0?null:r;var c=i();if(Ua){ai(!0);try{i()}finally{ai(!1)}}return o.memoizedState=[c,r],c},useReducer:function(i,r,o){var c=an();if(o!==void 0){var p=o(r);if(Ua){ai(!0);try{o(r)}finally{ai(!1)}}}else p=r;return c.memoizedState=c.baseState=p,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:p},c.queue=i,i=i.dispatch=q8.bind(null,Me,i),[c.memoizedState,i]},useRef:function(i){var r=an();return i={current:i},r.memoizedState=i},useState:function(i){i=jf(i);var r=i.queue,o=X1.bind(null,Me,r);return r.dispatch=o,[i.memoizedState,o]},useDebugValue:Of,useDeferredValue:function(i,r){var o=an();return Lf(o,i,r)},useTransition:function(){var i=jf(!1);return i=q1.bind(null,Me,i.queue,!0,!1),an().memoizedState=i,[!1,i]},useSyncExternalStore:function(i,r,o){var c=Me,p=an();if(Pe){if(o===void 0)throw Error(a(407));o=o()}else{if(o=r(),Qe===null)throw Error(a(349));(De&124)!==0||x1(c,r,o)}p.memoizedState=o;var y={value:o,getSnapshot:r};return p.queue=y,V1(S1.bind(null,c,y,i),[i]),c.flags|=2048,zr(9,cc(),w1.bind(null,c,y,o,r),null),o},useId:function(){var i=an(),r=Qe.identifierPrefix;if(Pe){var o=ki,c=Si;o=(c&~(1<<32-fn(c)-1)).toString(32)+o,r="«"+r+"R"+o,o=sc++,0<o&&(r+="H"+o.toString(32)),r+="»"}else o=B8++,r="«"+r+"r"+o.toString(32)+"»";return i.memoizedState=r},useHostTransitionStatus:Df,useFormState:O1,useActionState:O1,useOptimistic:function(i){var r=an();r.memoizedState=r.baseState=i;var o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return r.queue=o,r=Nf.bind(null,Me,!0,o),o.dispatch=r,[i,r]},useMemoCache:Af,useCacheRefresh:function(){return an().memoizedState=F8.bind(null,Me)}},e2={readContext:Gt,use:oc,useCallback:U1,useContext:Gt,useEffect:_1,useImperativeHandle:$1,useInsertionEffect:P1,useLayoutEffect:B1,useMemo:H1,useReducer:lc,useRef:N1,useState:function(){return lc(Ai)},useDebugValue:Of,useDeferredValue:function(i,r){var o=vt();return F1(o,Ge.memoizedState,i,r)},useTransition:function(){var i=lc(Ai)[0],r=vt().memoizedState;return[typeof i=="boolean"?i:so(i),r]},useSyncExternalStore:v1,useId:K1,useHostTransitionStatus:Df,useFormState:L1,useActionState:L1,useOptimistic:function(i,r){var o=vt();return T1(o,Ge,i,r)},useMemoCache:Af,useCacheRefresh:Y1},G8={readContext:Gt,use:oc,useCallback:U1,useContext:Gt,useEffect:_1,useImperativeHandle:$1,useInsertionEffect:P1,useLayoutEffect:B1,useMemo:H1,useReducer:Mf,useRef:N1,useState:function(){return Mf(Ai)},useDebugValue:Of,useDeferredValue:function(i,r){var o=vt();return Ge===null?Lf(o,i,r):F1(o,Ge.memoizedState,i,r)},useTransition:function(){var i=Mf(Ai)[0],r=vt().memoizedState;return[typeof i=="boolean"?i:so(i),r]},useSyncExternalStore:v1,useId:K1,useHostTransitionStatus:Df,useFormState:D1,useActionState:D1,useOptimistic:function(i,r){var o=vt();return Ge!==null?T1(o,Ge,i,r):(o.baseState=i,[i,o.queue.dispatch])},useMemoCache:Af,useCacheRefresh:Y1},Dr=null,co=0;function hc(i){var r=co;return co+=1,Dr===null&&(Dr=[]),d1(Dr,i,r)}function uo(i,r){r=r.props.ref,i.ref=r!==void 0?r:null}function pc(i,r){throw r.$$typeof===g?Error(a(525)):(i=Object.prototype.toString.call(r),Error(a(31,i==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":i)))}function t2(i){var r=i._init;return r(i._payload)}function n2(i){function r(H,I){if(i){var q=H.deletions;q===null?(H.deletions=[I],H.flags|=16):q.push(I)}}function o(H,I){if(!i)return null;for(;I!==null;)r(H,I),I=I.sibling;return null}function c(H){for(var I=new Map;H!==null;)H.key!==null?I.set(H.key,H):I.set(H.index,H),H=H.sibling;return I}function p(H,I){return H=wi(H,I),H.index=0,H.sibling=null,H}function y(H,I,q){return H.index=q,i?(q=H.alternate,q!==null?(q=q.index,q<I?(H.flags|=67108866,I):q):(H.flags|=67108866,I)):(H.flags|=1048576,I)}function S(H){return i&&H.alternate===null&&(H.flags|=67108866),H}function M(H,I,q,ae){return I===null||I.tag!==6?(I=tf(q,H.mode,ae),I.return=H,I):(I=p(I,q),I.return=H,I)}function V(H,I,q,ae){var he=q.type;return he===w?ie(H,I,q.props.children,ae,q.key):I!==null&&(I.elementType===he||typeof he=="object"&&he!==null&&he.$$typeof===L&&t2(he)===I.type)?(I=p(I,q.props),uo(I,q),I.return=H,I):(I=Xl(q.type,q.key,q.props,null,H.mode,ae),uo(I,q),I.return=H,I)}function G(H,I,q,ae){return I===null||I.tag!==4||I.stateNode.containerInfo!==q.containerInfo||I.stateNode.implementation!==q.implementation?(I=nf(q,H.mode,ae),I.return=H,I):(I=p(I,q.children||[]),I.return=H,I)}function ie(H,I,q,ae,he){return I===null||I.tag!==7?(I=Da(q,H.mode,ae,he),I.return=H,I):(I=p(I,q),I.return=H,I)}function re(H,I,q){if(typeof I=="string"&&I!==""||typeof I=="number"||typeof I=="bigint")return I=tf(""+I,H.mode,q),I.return=H,I;if(typeof I=="object"&&I!==null){switch(I.$$typeof){case v:return q=Xl(I.type,I.key,I.props,null,H.mode,q),uo(q,I),q.return=H,q;case x:return I=nf(I,H.mode,q),I.return=H,I;case L:var ae=I._init;return I=ae(I._payload),re(H,I,q)}if(ee(I)||X(I))return I=Da(I,H.mode,q,null),I.return=H,I;if(typeof I.then=="function")return re(H,hc(I),q);if(I.$$typeof===j)return re(H,ec(H,I),q);pc(H,I)}return null}function Y(H,I,q,ae){var he=I!==null?I.key:null;if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return he!==null?null:M(H,I,""+q,ae);if(typeof q=="object"&&q!==null){switch(q.$$typeof){case v:return q.key===he?V(H,I,q,ae):null;case x:return q.key===he?G(H,I,q,ae):null;case L:return he=q._init,q=he(q._payload),Y(H,I,q,ae)}if(ee(q)||X(q))return he!==null?null:ie(H,I,q,ae,null);if(typeof q.then=="function")return Y(H,I,hc(q),ae);if(q.$$typeof===j)return Y(H,I,ec(H,q),ae);pc(H,q)}return null}function Q(H,I,q,ae,he){if(typeof ae=="string"&&ae!==""||typeof ae=="number"||typeof ae=="bigint")return H=H.get(q)||null,M(I,H,""+ae,he);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case v:return H=H.get(ae.key===null?q:ae.key)||null,V(I,H,ae,he);case x:return H=H.get(ae.key===null?q:ae.key)||null,G(I,H,ae,he);case L:var je=ae._init;return ae=je(ae._payload),Q(H,I,q,ae,he)}if(ee(ae)||X(ae))return H=H.get(q)||null,ie(I,H,ae,he,null);if(typeof ae.then=="function")return Q(H,I,q,hc(ae),he);if(ae.$$typeof===j)return Q(H,I,q,ec(I,ae),he);pc(I,ae)}return null}function we(H,I,q,ae){for(var he=null,je=null,ge=I,ye=I=0,zt=null;ge!==null&&ye<q.length;ye++){ge.index>ye?(zt=ge,ge=null):zt=ge.sibling;var _e=Y(H,ge,q[ye],ae);if(_e===null){ge===null&&(ge=zt);break}i&&ge&&_e.alternate===null&&r(H,ge),I=y(_e,I,ye),je===null?he=_e:je.sibling=_e,je=_e,ge=zt}if(ye===q.length)return o(H,ge),Pe&&Va(H,ye),he;if(ge===null){for(;ye<q.length;ye++)ge=re(H,q[ye],ae),ge!==null&&(I=y(ge,I,ye),je===null?he=ge:je.sibling=ge,je=ge);return Pe&&Va(H,ye),he}for(ge=c(ge);ye<q.length;ye++)zt=Q(ge,H,ye,q[ye],ae),zt!==null&&(i&&zt.alternate!==null&&ge.delete(zt.key===null?ye:zt.key),I=y(zt,I,ye),je===null?he=zt:je.sibling=zt,je=zt);return i&&ge.forEach(function(da){return r(H,da)}),Pe&&Va(H,ye),he}function be(H,I,q,ae){if(q==null)throw Error(a(151));for(var he=null,je=null,ge=I,ye=I=0,zt=null,_e=q.next();ge!==null&&!_e.done;ye++,_e=q.next()){ge.index>ye?(zt=ge,ge=null):zt=ge.sibling;var da=Y(H,ge,_e.value,ae);if(da===null){ge===null&&(ge=zt);break}i&&ge&&da.alternate===null&&r(H,ge),I=y(da,I,ye),je===null?he=da:je.sibling=da,je=da,ge=zt}if(_e.done)return o(H,ge),Pe&&Va(H,ye),he;if(ge===null){for(;!_e.done;ye++,_e=q.next())_e=re(H,_e.value,ae),_e!==null&&(I=y(_e,I,ye),je===null?he=_e:je.sibling=_e,je=_e);return Pe&&Va(H,ye),he}for(ge=c(ge);!_e.done;ye++,_e=q.next())_e=Q(ge,H,ye,_e.value,ae),_e!==null&&(i&&_e.alternate!==null&&ge.delete(_e.key===null?ye:_e.key),I=y(_e,I,ye),je===null?he=_e:je.sibling=_e,je=_e);return i&&ge.forEach(function(WS){return r(H,WS)}),Pe&&Va(H,ye),he}function Ke(H,I,q,ae){if(typeof q=="object"&&q!==null&&q.type===w&&q.key===null&&(q=q.props.children),typeof q=="object"&&q!==null){switch(q.$$typeof){case v:e:{for(var he=q.key;I!==null;){if(I.key===he){if(he=q.type,he===w){if(I.tag===7){o(H,I.sibling),ae=p(I,q.props.children),ae.return=H,H=ae;break e}}else if(I.elementType===he||typeof he=="object"&&he!==null&&he.$$typeof===L&&t2(he)===I.type){o(H,I.sibling),ae=p(I,q.props),uo(ae,q),ae.return=H,H=ae;break e}o(H,I);break}else r(H,I);I=I.sibling}q.type===w?(ae=Da(q.props.children,H.mode,ae,q.key),ae.return=H,H=ae):(ae=Xl(q.type,q.key,q.props,null,H.mode,ae),uo(ae,q),ae.return=H,H=ae)}return S(H);case x:e:{for(he=q.key;I!==null;){if(I.key===he)if(I.tag===4&&I.stateNode.containerInfo===q.containerInfo&&I.stateNode.implementation===q.implementation){o(H,I.sibling),ae=p(I,q.children||[]),ae.return=H,H=ae;break e}else{o(H,I);break}else r(H,I);I=I.sibling}ae=nf(q,H.mode,ae),ae.return=H,H=ae}return S(H);case L:return he=q._init,q=he(q._payload),Ke(H,I,q,ae)}if(ee(q))return we(H,I,q,ae);if(X(q)){if(he=X(q),typeof he!="function")throw Error(a(150));return q=he.call(q),be(H,I,q,ae)}if(typeof q.then=="function")return Ke(H,I,hc(q),ae);if(q.$$typeof===j)return Ke(H,I,ec(H,q),ae);pc(H,q)}return typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint"?(q=""+q,I!==null&&I.tag===6?(o(H,I.sibling),ae=p(I,q),ae.return=H,H=ae):(o(H,I),ae=tf(q,H.mode,ae),ae.return=H,H=ae),S(H)):o(H,I)}return function(H,I,q,ae){try{co=0;var he=Ke(H,I,q,ae);return Dr=null,he}catch(ge){if(ge===eo||ge===nc)throw ge;var je=pn(29,ge,null,H.mode);return je.lanes=ae,je.return=H,je}finally{}}}var Nr=n2(!0),i2=n2(!1),On=Z(null),si=null;function Xi(i){var r=i.alternate;se(Tt,Tt.current&1),se(On,i),si===null&&(r===null||Rr.current!==null||r.memoizedState!==null)&&(si=i)}function a2(i){if(i.tag===22){if(se(Tt,Tt.current),se(On,i),si===null){var r=i.alternate;r!==null&&r.memoizedState!==null&&(si=i)}}else Zi()}function Zi(){se(Tt,Tt.current),se(On,On.current)}function Ci(i){oe(On),si===i&&(si=null),oe(Tt)}var Tt=Z(0);function mc(i){for(var r=i;r!==null;){if(r.tag===13){var o=r.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||Th(o)))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break;for(;r.sibling===null;){if(r.return===null||r.return===i)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}function Vf(i,r,o,c){r=i.memoizedState,o=o(c,r),o=o==null?r:m({},r,o),i.memoizedState=o,i.lanes===0&&(i.updateQueue.baseState=o)}var _f={enqueueSetState:function(i,r,o){i=i._reactInternals;var c=yn(),p=Wi(c);p.payload=r,o!=null&&(p.callback=o),r=Ki(i,p,c),r!==null&&(vn(r,i,c),no(r,i,c))},enqueueReplaceState:function(i,r,o){i=i._reactInternals;var c=yn(),p=Wi(c);p.tag=1,p.payload=r,o!=null&&(p.callback=o),r=Ki(i,p,c),r!==null&&(vn(r,i,c),no(r,i,c))},enqueueForceUpdate:function(i,r){i=i._reactInternals;var o=yn(),c=Wi(o);c.tag=2,r!=null&&(c.callback=r),r=Ki(i,c,o),r!==null&&(vn(r,i,o),no(r,i,o))}};function r2(i,r,o,c,p,y,S){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(c,y,S):r.prototype&&r.prototype.isPureReactComponent?!Gs(o,c)||!Gs(p,y):!0}function s2(i,r,o,c){i=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(o,c),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(o,c),r.state!==i&&_f.enqueueReplaceState(r,r.state,null)}function Ha(i,r){var o=r;if("ref"in r){o={};for(var c in r)c!=="ref"&&(o[c]=r[c])}if(i=i.defaultProps){o===r&&(o=m({},o));for(var p in i)o[p]===void 0&&(o[p]=i[p])}return o}var gc=typeof reportError=="function"?reportError:function(i){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var r=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof i=="object"&&i!==null&&typeof i.message=="string"?String(i.message):String(i),error:i});if(!window.dispatchEvent(r))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",i);return}console.error(i)};function o2(i){gc(i)}function l2(i){console.error(i)}function c2(i){gc(i)}function bc(i,r){try{var o=i.onUncaughtError;o(r.value,{componentStack:r.stack})}catch(c){setTimeout(function(){throw c})}}function u2(i,r,o){try{var c=i.onCaughtError;c(o.value,{componentStack:o.stack,errorBoundary:r.tag===1?r.stateNode:null})}catch(p){setTimeout(function(){throw p})}}function Pf(i,r,o){return o=Wi(o),o.tag=3,o.payload={element:null},o.callback=function(){bc(i,r)},o}function d2(i){return i=Wi(i),i.tag=3,i}function f2(i,r,o,c){var p=o.type.getDerivedStateFromError;if(typeof p=="function"){var y=c.value;i.payload=function(){return p(y)},i.callback=function(){u2(r,o,c)}}var S=o.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(i.callback=function(){u2(r,o,c),typeof p!="function"&&(ia===null?ia=new Set([this]):ia.add(this));var M=c.stack;this.componentDidCatch(c.value,{componentStack:M!==null?M:""})})}function W8(i,r,o,c,p){if(o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(r=o.alternate,r!==null&&Zs(r,o,p,!0),o=On.current,o!==null){switch(o.tag){case 13:return si===null?lh():o.alternate===null&&ut===0&&(ut=3),o.flags&=-257,o.flags|=65536,o.lanes=p,c===hf?o.flags|=16384:(r=o.updateQueue,r===null?o.updateQueue=new Set([c]):r.add(c),uh(i,c,p)),!1;case 22:return o.flags|=65536,c===hf?o.flags|=16384:(r=o.updateQueue,r===null?(r={transitions:null,markerInstances:null,retryQueue:new Set([c])},o.updateQueue=r):(o=r.retryQueue,o===null?r.retryQueue=new Set([c]):o.add(c)),uh(i,c,p)),!1}throw Error(a(435,o.tag))}return uh(i,c,p),lh(),!1}if(Pe)return r=On.current,r!==null?((r.flags&65536)===0&&(r.flags|=256),r.flags|=65536,r.lanes=p,c!==sf&&(i=Error(a(422),{cause:c}),Xs(Cn(i,o)))):(c!==sf&&(r=Error(a(423),{cause:c}),Xs(Cn(r,o))),i=i.current.alternate,i.flags|=65536,p&=-p,i.lanes|=p,c=Cn(c,o),p=Pf(i.stateNode,c,p),gf(i,p),ut!==4&&(ut=2)),!1;var y=Error(a(520),{cause:c});if(y=Cn(y,o),yo===null?yo=[y]:yo.push(y),ut!==4&&(ut=2),r===null)return!0;c=Cn(c,o),o=r;do{switch(o.tag){case 3:return o.flags|=65536,i=p&-p,o.lanes|=i,i=Pf(o.stateNode,c,i),gf(o,i),!1;case 1:if(r=o.type,y=o.stateNode,(o.flags&128)===0&&(typeof r.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(ia===null||!ia.has(y))))return o.flags|=65536,p&=-p,o.lanes|=p,p=d2(p),f2(p,i,o,c),gf(o,p),!1}o=o.return}while(o!==null);return!1}var h2=Error(a(461)),Ot=!1;function _t(i,r,o,c){r.child=i===null?i2(r,null,o,c):Nr(r,i.child,o,c)}function p2(i,r,o,c,p){o=o.render;var y=r.ref;if("ref"in c){var S={};for(var M in c)M!=="ref"&&(S[M]=c[M])}else S=c;return Ia(r),c=wf(i,r,o,S,y,p),M=Sf(),i!==null&&!Ot?(kf(i,r,p),Mi(i,r,p)):(Pe&&M&&af(r),r.flags|=1,_t(i,r,c,p),r.child)}function m2(i,r,o,c,p){if(i===null){var y=o.type;return typeof y=="function"&&!ef(y)&&y.defaultProps===void 0&&o.compare===null?(r.tag=15,r.type=y,g2(i,r,y,c,p)):(i=Xl(o.type,null,c,r,r.mode,p),i.ref=r.ref,i.return=r,r.child=i)}if(y=i.child,!Gf(i,p)){var S=y.memoizedProps;if(o=o.compare,o=o!==null?o:Gs,o(S,c)&&i.ref===r.ref)return Mi(i,r,p)}return r.flags|=1,i=wi(y,c),i.ref=r.ref,i.return=r,r.child=i}function g2(i,r,o,c,p){if(i!==null){var y=i.memoizedProps;if(Gs(y,c)&&i.ref===r.ref)if(Ot=!1,r.pendingProps=c=y,Gf(i,p))(i.flags&131072)!==0&&(Ot=!0);else return r.lanes=i.lanes,Mi(i,r,p)}return Bf(i,r,o,c,p)}function b2(i,r,o){var c=r.pendingProps,p=c.children,y=i!==null?i.memoizedState:null;if(c.mode==="hidden"){if((r.flags&128)!==0){if(c=y!==null?y.baseLanes|o:o,i!==null){for(p=r.child=i.child,y=0;p!==null;)y=y|p.lanes|p.childLanes,p=p.sibling;r.childLanes=y&~c}else r.childLanes=0,r.child=null;return y2(i,r,c,o)}if((o&536870912)!==0)r.memoizedState={baseLanes:0,cachePool:null},i!==null&&tc(r,y!==null?y.cachePool:null),y!==null?g1(r,y):yf(),a2(r);else return r.lanes=r.childLanes=536870912,y2(i,r,y!==null?y.baseLanes|o:o,o)}else y!==null?(tc(r,y.cachePool),g1(r,y),Zi(),r.memoizedState=null):(i!==null&&tc(r,null),yf(),Zi());return _t(i,r,p,o),r.child}function y2(i,r,o,c){var p=ff();return p=p===null?null:{parent:Et._currentValue,pool:p},r.memoizedState={baseLanes:o,cachePool:p},i!==null&&tc(r,null),yf(),a2(r),i!==null&&Zs(i,r,c,!0),null}function yc(i,r){var o=r.ref;if(o===null)i!==null&&i.ref!==null&&(r.flags|=4194816);else{if(typeof o!="function"&&typeof o!="object")throw Error(a(284));(i===null||i.ref!==o)&&(r.flags|=4194816)}}function Bf(i,r,o,c,p){return Ia(r),o=wf(i,r,o,c,void 0,p),c=Sf(),i!==null&&!Ot?(kf(i,r,p),Mi(i,r,p)):(Pe&&c&&af(r),r.flags|=1,_t(i,r,o,p),r.child)}function v2(i,r,o,c,p,y){return Ia(r),r.updateQueue=null,o=y1(r,c,o,p),b1(i),c=Sf(),i!==null&&!Ot?(kf(i,r,y),Mi(i,r,y)):(Pe&&c&&af(r),r.flags|=1,_t(i,r,o,y),r.child)}function x2(i,r,o,c,p){if(Ia(r),r.stateNode===null){var y=Tr,S=o.contextType;typeof S=="object"&&S!==null&&(y=Gt(S)),y=new o(c,y),r.memoizedState=y.state!==null&&y.state!==void 0?y.state:null,y.updater=_f,r.stateNode=y,y._reactInternals=r,y=r.stateNode,y.props=c,y.state=r.memoizedState,y.refs={},pf(r),S=o.contextType,y.context=typeof S=="object"&&S!==null?Gt(S):Tr,y.state=r.memoizedState,S=o.getDerivedStateFromProps,typeof S=="function"&&(Vf(r,o,S,c),y.state=r.memoizedState),typeof o.getDerivedStateFromProps=="function"||typeof y.getSnapshotBeforeUpdate=="function"||typeof y.UNSAFE_componentWillMount!="function"&&typeof y.componentWillMount!="function"||(S=y.state,typeof y.componentWillMount=="function"&&y.componentWillMount(),typeof y.UNSAFE_componentWillMount=="function"&&y.UNSAFE_componentWillMount(),S!==y.state&&_f.enqueueReplaceState(y,y.state,null),ao(r,c,y,p),io(),y.state=r.memoizedState),typeof y.componentDidMount=="function"&&(r.flags|=4194308),c=!0}else if(i===null){y=r.stateNode;var M=r.memoizedProps,V=Ha(o,M);y.props=V;var G=y.context,ie=o.contextType;S=Tr,typeof ie=="object"&&ie!==null&&(S=Gt(ie));var re=o.getDerivedStateFromProps;ie=typeof re=="function"||typeof y.getSnapshotBeforeUpdate=="function",M=r.pendingProps!==M,ie||typeof y.UNSAFE_componentWillReceiveProps!="function"&&typeof y.componentWillReceiveProps!="function"||(M||G!==S)&&s2(r,y,c,S),Gi=!1;var Y=r.memoizedState;y.state=Y,ao(r,c,y,p),io(),G=r.memoizedState,M||Y!==G||Gi?(typeof re=="function"&&(Vf(r,o,re,c),G=r.memoizedState),(V=Gi||r2(r,o,V,c,Y,G,S))?(ie||typeof y.UNSAFE_componentWillMount!="function"&&typeof y.componentWillMount!="function"||(typeof y.componentWillMount=="function"&&y.componentWillMount(),typeof y.UNSAFE_componentWillMount=="function"&&y.UNSAFE_componentWillMount()),typeof y.componentDidMount=="function"&&(r.flags|=4194308)):(typeof y.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=c,r.memoizedState=G),y.props=c,y.state=G,y.context=S,c=V):(typeof y.componentDidMount=="function"&&(r.flags|=4194308),c=!1)}else{y=r.stateNode,mf(i,r),S=r.memoizedProps,ie=Ha(o,S),y.props=ie,re=r.pendingProps,Y=y.context,G=o.contextType,V=Tr,typeof G=="object"&&G!==null&&(V=Gt(G)),M=o.getDerivedStateFromProps,(G=typeof M=="function"||typeof y.getSnapshotBeforeUpdate=="function")||typeof y.UNSAFE_componentWillReceiveProps!="function"&&typeof y.componentWillReceiveProps!="function"||(S!==re||Y!==V)&&s2(r,y,c,V),Gi=!1,Y=r.memoizedState,y.state=Y,ao(r,c,y,p),io();var Q=r.memoizedState;S!==re||Y!==Q||Gi||i!==null&&i.dependencies!==null&&Jl(i.dependencies)?(typeof M=="function"&&(Vf(r,o,M,c),Q=r.memoizedState),(ie=Gi||r2(r,o,ie,c,Y,Q,V)||i!==null&&i.dependencies!==null&&Jl(i.dependencies))?(G||typeof y.UNSAFE_componentWillUpdate!="function"&&typeof y.componentWillUpdate!="function"||(typeof y.componentWillUpdate=="function"&&y.componentWillUpdate(c,Q,V),typeof y.UNSAFE_componentWillUpdate=="function"&&y.UNSAFE_componentWillUpdate(c,Q,V)),typeof y.componentDidUpdate=="function"&&(r.flags|=4),typeof y.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof y.componentDidUpdate!="function"||S===i.memoizedProps&&Y===i.memoizedState||(r.flags|=4),typeof y.getSnapshotBeforeUpdate!="function"||S===i.memoizedProps&&Y===i.memoizedState||(r.flags|=1024),r.memoizedProps=c,r.memoizedState=Q),y.props=c,y.state=Q,y.context=V,c=ie):(typeof y.componentDidUpdate!="function"||S===i.memoizedProps&&Y===i.memoizedState||(r.flags|=4),typeof y.getSnapshotBeforeUpdate!="function"||S===i.memoizedProps&&Y===i.memoizedState||(r.flags|=1024),c=!1)}return y=c,yc(i,r),c=(r.flags&128)!==0,y||c?(y=r.stateNode,o=c&&typeof o.getDerivedStateFromError!="function"?null:y.render(),r.flags|=1,i!==null&&c?(r.child=Nr(r,i.child,null,p),r.child=Nr(r,null,o,p)):_t(i,r,o,p),r.memoizedState=y.state,i=r.child):i=Mi(i,r,p),i}function w2(i,r,o,c){return Ys(),r.flags|=256,_t(i,r,o,c),r.child}var If={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $f(i){return{baseLanes:i,cachePool:l1()}}function Uf(i,r,o){return i=i!==null?i.childLanes&~o:0,r&&(i|=Ln),i}function S2(i,r,o){var c=r.pendingProps,p=!1,y=(r.flags&128)!==0,S;if((S=y)||(S=i!==null&&i.memoizedState===null?!1:(Tt.current&2)!==0),S&&(p=!0,r.flags&=-129),S=(r.flags&32)!==0,r.flags&=-33,i===null){if(Pe){if(p?Xi(r):Zi(),Pe){var M=ct,V;if(V=M){e:{for(V=M,M=ri;V.nodeType!==8;){if(!M){M=null;break e}if(V=Fn(V.nextSibling),V===null){M=null;break e}}M=V}M!==null?(r.memoizedState={dehydrated:M,treeContext:Na!==null?{id:Si,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},V=pn(18,null,null,0),V.stateNode=M,V.return=r,r.child=V,Zt=r,ct=null,V=!0):V=!1}V||Pa(r)}if(M=r.memoizedState,M!==null&&(M=M.dehydrated,M!==null))return Th(M)?r.lanes=32:r.lanes=536870912,null;Ci(r)}return M=c.children,c=c.fallback,p?(Zi(),p=r.mode,M=vc({mode:"hidden",children:M},p),c=Da(c,p,o,null),M.return=r,c.return=r,M.sibling=c,r.child=M,p=r.child,p.memoizedState=$f(o),p.childLanes=Uf(i,S,o),r.memoizedState=If,c):(Xi(r),Hf(r,M))}if(V=i.memoizedState,V!==null&&(M=V.dehydrated,M!==null)){if(y)r.flags&256?(Xi(r),r.flags&=-257,r=Ff(i,r,o)):r.memoizedState!==null?(Zi(),r.child=i.child,r.flags|=128,r=null):(Zi(),p=c.fallback,M=r.mode,c=vc({mode:"visible",children:c.children},M),p=Da(p,M,o,null),p.flags|=2,c.return=r,p.return=r,c.sibling=p,r.child=c,Nr(r,i.child,null,o),c=r.child,c.memoizedState=$f(o),c.childLanes=Uf(i,S,o),r.memoizedState=If,r=p);else if(Xi(r),Th(M)){if(S=M.nextSibling&&M.nextSibling.dataset,S)var G=S.dgst;S=G,c=Error(a(419)),c.stack="",c.digest=S,Xs({value:c,source:null,stack:null}),r=Ff(i,r,o)}else if(Ot||Zs(i,r,o,!1),S=(o&i.childLanes)!==0,Ot||S){if(S=Qe,S!==null&&(c=o&-o,c=(c&42)!==0?1:Td(c),c=(c&(S.suspendedLanes|o))!==0?0:c,c!==0&&c!==V.retryLane))throw V.retryLane=c,Er(i,c),vn(S,i,c),h2;M.data==="$?"||lh(),r=Ff(i,r,o)}else M.data==="$?"?(r.flags|=192,r.child=i.child,r=null):(i=V.treeContext,ct=Fn(M.nextSibling),Zt=r,Pe=!0,_a=null,ri=!1,i!==null&&(jn[Rn++]=Si,jn[Rn++]=ki,jn[Rn++]=Na,Si=i.id,ki=i.overflow,Na=r),r=Hf(r,c.children),r.flags|=4096);return r}return p?(Zi(),p=c.fallback,M=r.mode,V=i.child,G=V.sibling,c=wi(V,{mode:"hidden",children:c.children}),c.subtreeFlags=V.subtreeFlags&65011712,G!==null?p=wi(G,p):(p=Da(p,M,o,null),p.flags|=2),p.return=r,c.return=r,c.sibling=p,r.child=c,c=p,p=r.child,M=i.child.memoizedState,M===null?M=$f(o):(V=M.cachePool,V!==null?(G=Et._currentValue,V=V.parent!==G?{parent:G,pool:G}:V):V=l1(),M={baseLanes:M.baseLanes|o,cachePool:V}),p.memoizedState=M,p.childLanes=Uf(i,S,o),r.memoizedState=If,c):(Xi(r),o=i.child,i=o.sibling,o=wi(o,{mode:"visible",children:c.children}),o.return=r,o.sibling=null,i!==null&&(S=r.deletions,S===null?(r.deletions=[i],r.flags|=16):S.push(i)),r.child=o,r.memoizedState=null,o)}function Hf(i,r){return r=vc({mode:"visible",children:r},i.mode),r.return=i,i.child=r}function vc(i,r){return i=pn(22,i,null,r),i.lanes=0,i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},i}function Ff(i,r,o){return Nr(r,i.child,null,o),i=Hf(r,r.pendingProps.children),i.flags|=2,r.memoizedState=null,i}function k2(i,r,o){i.lanes|=r;var c=i.alternate;c!==null&&(c.lanes|=r),lf(i.return,r,o)}function qf(i,r,o,c,p){var y=i.memoizedState;y===null?i.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:p}:(y.isBackwards=r,y.rendering=null,y.renderingStartTime=0,y.last=c,y.tail=o,y.tailMode=p)}function E2(i,r,o){var c=r.pendingProps,p=c.revealOrder,y=c.tail;if(_t(i,r,c.children,o),c=Tt.current,(c&2)!==0)c=c&1|2,r.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=r.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&k2(i,o,r);else if(i.tag===19)k2(i,o,r);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break e;for(;i.sibling===null;){if(i.return===null||i.return===r)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}c&=1}switch(se(Tt,c),p){case"forwards":for(o=r.child,p=null;o!==null;)i=o.alternate,i!==null&&mc(i)===null&&(p=o),o=o.sibling;o=p,o===null?(p=r.child,r.child=null):(p=o.sibling,o.sibling=null),qf(r,!1,p,o,y);break;case"backwards":for(o=null,p=r.child,r.child=null;p!==null;){if(i=p.alternate,i!==null&&mc(i)===null){r.child=p;break}i=p.sibling,p.sibling=o,o=p,p=i}qf(r,!0,o,null,y);break;case"together":qf(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function Mi(i,r,o){if(i!==null&&(r.dependencies=i.dependencies),na|=r.lanes,(o&r.childLanes)===0)if(i!==null){if(Zs(i,r,o,!1),(o&r.childLanes)===0)return null}else return null;if(i!==null&&r.child!==i.child)throw Error(a(153));if(r.child!==null){for(i=r.child,o=wi(i,i.pendingProps),r.child=o,o.return=r;i.sibling!==null;)i=i.sibling,o=o.sibling=wi(i,i.pendingProps),o.return=r;o.sibling=null}return r.child}function Gf(i,r){return(i.lanes&r)!==0?!0:(i=i.dependencies,!!(i!==null&&Jl(i)))}function K8(i,r,o){switch(r.tag){case 3:Ce(r,r.stateNode.containerInfo),qi(r,Et,i.memoizedState.cache),Ys();break;case 27:case 5:Se(r);break;case 4:Ce(r,r.stateNode.containerInfo);break;case 10:qi(r,r.type,r.memoizedProps.value);break;case 13:var c=r.memoizedState;if(c!==null)return c.dehydrated!==null?(Xi(r),r.flags|=128,null):(o&r.child.childLanes)!==0?S2(i,r,o):(Xi(r),i=Mi(i,r,o),i!==null?i.sibling:null);Xi(r);break;case 19:var p=(i.flags&128)!==0;if(c=(o&r.childLanes)!==0,c||(Zs(i,r,o,!1),c=(o&r.childLanes)!==0),p){if(c)return E2(i,r,o);r.flags|=128}if(p=r.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),se(Tt,Tt.current),c)break;return null;case 22:case 23:return r.lanes=0,b2(i,r,o);case 24:qi(r,Et,i.memoizedState.cache)}return Mi(i,r,o)}function T2(i,r,o){if(i!==null)if(i.memoizedProps!==r.pendingProps)Ot=!0;else{if(!Gf(i,o)&&(r.flags&128)===0)return Ot=!1,K8(i,r,o);Ot=(i.flags&131072)!==0}else Ot=!1,Pe&&(r.flags&1048576)!==0&&t1(r,Ql,r.index);switch(r.lanes=0,r.tag){case 16:e:{i=r.pendingProps;var c=r.elementType,p=c._init;if(c=p(c._payload),r.type=c,typeof c=="function")ef(c)?(i=Ha(c,i),r.tag=1,r=x2(null,r,c,i,o)):(r.tag=0,r=Bf(null,r,c,i,o));else{if(c!=null){if(p=c.$$typeof,p===D){r.tag=11,r=p2(null,r,c,i,o);break e}else if(p===N){r.tag=14,r=m2(null,r,c,i,o);break e}}throw r=U(c)||c,Error(a(306,r,""))}}return r;case 0:return Bf(i,r,r.type,r.pendingProps,o);case 1:return c=r.type,p=Ha(c,r.pendingProps),x2(i,r,c,p,o);case 3:e:{if(Ce(r,r.stateNode.containerInfo),i===null)throw Error(a(387));c=r.pendingProps;var y=r.memoizedState;p=y.element,mf(i,r),ao(r,c,null,o);var S=r.memoizedState;if(c=S.cache,qi(r,Et,c),c!==y.cache&&cf(r,[Et],o,!0),io(),c=S.element,y.isDehydrated)if(y={element:c,isDehydrated:!1,cache:S.cache},r.updateQueue.baseState=y,r.memoizedState=y,r.flags&256){r=w2(i,r,c,o);break e}else if(c!==p){p=Cn(Error(a(424)),r),Xs(p),r=w2(i,r,c,o);break e}else{switch(i=r.stateNode.containerInfo,i.nodeType){case 9:i=i.body;break;default:i=i.nodeName==="HTML"?i.ownerDocument.body:i}for(ct=Fn(i.firstChild),Zt=r,Pe=!0,_a=null,ri=!0,o=i2(r,null,c,o),r.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling}else{if(Ys(),c===p){r=Mi(i,r,o);break e}_t(i,r,c,o)}r=r.child}return r;case 26:return yc(i,r),i===null?(o=jb(r.type,null,r.pendingProps,null))?r.memoizedState=o:Pe||(o=r.type,i=r.pendingProps,c=zc(me.current).createElement(o),c[qt]=r,c[tn]=i,Bt(c,o,i),Rt(c),r.stateNode=c):r.memoizedState=jb(r.type,i.memoizedProps,r.pendingProps,i.memoizedState),null;case 27:return Se(r),i===null&&Pe&&(c=r.stateNode=Ab(r.type,r.pendingProps,me.current),Zt=r,ri=!0,p=ct,sa(r.type)?(Ah=p,ct=Fn(c.firstChild)):ct=p),_t(i,r,r.pendingProps.children,o),yc(i,r),i===null&&(r.flags|=4194304),r.child;case 5:return i===null&&Pe&&((p=c=ct)&&(c=SS(c,r.type,r.pendingProps,ri),c!==null?(r.stateNode=c,Zt=r,ct=Fn(c.firstChild),ri=!1,p=!0):p=!1),p||Pa(r)),Se(r),p=r.type,y=r.pendingProps,S=i!==null?i.memoizedProps:null,c=y.children,Sh(p,y)?c=null:S!==null&&Sh(p,S)&&(r.flags|=32),r.memoizedState!==null&&(p=wf(i,r,I8,null,null,o),Co._currentValue=p),yc(i,r),_t(i,r,c,o),r.child;case 6:return i===null&&Pe&&((i=o=ct)&&(o=kS(o,r.pendingProps,ri),o!==null?(r.stateNode=o,Zt=r,ct=null,i=!0):i=!1),i||Pa(r)),null;case 13:return S2(i,r,o);case 4:return Ce(r,r.stateNode.containerInfo),c=r.pendingProps,i===null?r.child=Nr(r,null,c,o):_t(i,r,c,o),r.child;case 11:return p2(i,r,r.type,r.pendingProps,o);case 7:return _t(i,r,r.pendingProps,o),r.child;case 8:return _t(i,r,r.pendingProps.children,o),r.child;case 12:return _t(i,r,r.pendingProps.children,o),r.child;case 10:return c=r.pendingProps,qi(r,r.type,c.value),_t(i,r,c.children,o),r.child;case 9:return p=r.type._context,c=r.pendingProps.children,Ia(r),p=Gt(p),c=c(p),r.flags|=1,_t(i,r,c,o),r.child;case 14:return m2(i,r,r.type,r.pendingProps,o);case 15:return g2(i,r,r.type,r.pendingProps,o);case 19:return E2(i,r,o);case 31:return c=r.pendingProps,o=r.mode,c={mode:c.mode,children:c.children},i===null?(o=vc(c,o),o.ref=r.ref,r.child=o,o.return=r,r=o):(o=wi(i.child,c),o.ref=r.ref,r.child=o,o.return=r,r=o),r;case 22:return b2(i,r,o);case 24:return Ia(r),c=Gt(Et),i===null?(p=ff(),p===null&&(p=Qe,y=uf(),p.pooledCache=y,y.refCount++,y!==null&&(p.pooledCacheLanes|=o),p=y),r.memoizedState={parent:c,cache:p},pf(r),qi(r,Et,p)):((i.lanes&o)!==0&&(mf(i,r),ao(r,null,null,o),io()),p=i.memoizedState,y=r.memoizedState,p.parent!==c?(p={parent:c,cache:c},r.memoizedState=p,r.lanes===0&&(r.memoizedState=r.updateQueue.baseState=p),qi(r,Et,c)):(c=y.cache,qi(r,Et,c),c!==p.cache&&cf(r,[Et],o,!0))),_t(i,r,r.pendingProps.children,o),r.child;case 29:throw r.pendingProps}throw Error(a(156,r.tag))}function ji(i){i.flags|=4}function A2(i,r){if(r.type!=="stylesheet"||(r.state.loading&4)!==0)i.flags&=-16777217;else if(i.flags|=16777216,!Db(r)){if(r=On.current,r!==null&&((De&4194048)===De?si!==null:(De&62914560)!==De&&(De&536870912)===0||r!==si))throw to=hf,c1;i.flags|=8192}}function xc(i,r){r!==null&&(i.flags|=4),i.flags&16384&&(r=i.tag!==22?a0():536870912,i.lanes|=r,Br|=r)}function fo(i,r){if(!Pe)switch(i.tailMode){case"hidden":r=i.tail;for(var o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?i.tail=null:o.sibling=null;break;case"collapsed":o=i.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?r||i.tail===null?i.tail=null:i.tail.sibling=null:c.sibling=null}}function st(i){var r=i.alternate!==null&&i.alternate.child===i.child,o=0,c=0;if(r)for(var p=i.child;p!==null;)o|=p.lanes|p.childLanes,c|=p.subtreeFlags&65011712,c|=p.flags&65011712,p.return=i,p=p.sibling;else for(p=i.child;p!==null;)o|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=i,p=p.sibling;return i.subtreeFlags|=c,i.childLanes=o,r}function Y8(i,r,o){var c=r.pendingProps;switch(rf(r),r.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return st(r),null;case 1:return st(r),null;case 3:return o=r.stateNode,c=null,i!==null&&(c=i.memoizedState.cache),r.memoizedState.cache!==c&&(r.flags|=2048),Ti(Et),de(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(i===null||i.child===null)&&(Ks(r)?ji(r):i===null||i.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,a1())),st(r),null;case 26:return o=r.memoizedState,i===null?(ji(r),o!==null?(st(r),A2(r,o)):(st(r),r.flags&=-16777217)):o?o!==i.memoizedState?(ji(r),st(r),A2(r,o)):(st(r),r.flags&=-16777217):(i.memoizedProps!==c&&ji(r),st(r),r.flags&=-16777217),null;case 27:ze(r),o=me.current;var p=r.type;if(i!==null&&r.stateNode!=null)i.memoizedProps!==c&&ji(r);else{if(!c){if(r.stateNode===null)throw Error(a(166));return st(r),null}i=ce.current,Ks(r)?n1(r):(i=Ab(p,c,o),r.stateNode=i,ji(r))}return st(r),null;case 5:if(ze(r),o=r.type,i!==null&&r.stateNode!=null)i.memoizedProps!==c&&ji(r);else{if(!c){if(r.stateNode===null)throw Error(a(166));return st(r),null}if(i=ce.current,Ks(r))n1(r);else{switch(p=zc(me.current),i){case 1:i=p.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:i=p.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":i=p.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":i=p.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":i=p.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof c.is=="string"?p.createElement("select",{is:c.is}):p.createElement("select"),c.multiple?i.multiple=!0:c.size&&(i.size=c.size);break;default:i=typeof c.is=="string"?p.createElement(o,{is:c.is}):p.createElement(o)}}i[qt]=r,i[tn]=c;e:for(p=r.child;p!==null;){if(p.tag===5||p.tag===6)i.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===r)break e;for(;p.sibling===null;){if(p.return===null||p.return===r)break e;p=p.return}p.sibling.return=p.return,p=p.sibling}r.stateNode=i;e:switch(Bt(i,o,c),o){case"button":case"input":case"select":case"textarea":i=!!c.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&ji(r)}}return st(r),r.flags&=-16777217,null;case 6:if(i&&r.stateNode!=null)i.memoizedProps!==c&&ji(r);else{if(typeof c!="string"&&r.stateNode===null)throw Error(a(166));if(i=me.current,Ks(r)){if(i=r.stateNode,o=r.memoizedProps,c=null,p=Zt,p!==null)switch(p.tag){case 27:case 5:c=p.memoizedProps}i[qt]=r,i=!!(i.nodeValue===o||c!==null&&c.suppressHydrationWarning===!0||vb(i.nodeValue,o)),i||Pa(r)}else i=zc(i).createTextNode(c),i[qt]=r,r.stateNode=i}return st(r),null;case 13:if(c=r.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(p=Ks(r),c!==null&&c.dehydrated!==null){if(i===null){if(!p)throw Error(a(318));if(p=r.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(a(317));p[qt]=r}else Ys(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;st(r),p=!1}else p=a1(),i!==null&&i.memoizedState!==null&&(i.memoizedState.hydrationErrors=p),p=!0;if(!p)return r.flags&256?(Ci(r),r):(Ci(r),null)}if(Ci(r),(r.flags&128)!==0)return r.lanes=o,r;if(o=c!==null,i=i!==null&&i.memoizedState!==null,o){c=r.child,p=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(p=c.alternate.memoizedState.cachePool.pool);var y=null;c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(y=c.memoizedState.cachePool.pool),y!==p&&(c.flags|=2048)}return o!==i&&o&&(r.child.flags|=8192),xc(r,r.updateQueue),st(r),null;case 4:return de(),i===null&&bh(r.stateNode.containerInfo),st(r),null;case 10:return Ti(r.type),st(r),null;case 19:if(oe(Tt),p=r.memoizedState,p===null)return st(r),null;if(c=(r.flags&128)!==0,y=p.rendering,y===null)if(c)fo(p,!1);else{if(ut!==0||i!==null&&(i.flags&128)!==0)for(i=r.child;i!==null;){if(y=mc(i),y!==null){for(r.flags|=128,fo(p,!1),i=y.updateQueue,r.updateQueue=i,xc(r,i),r.subtreeFlags=0,i=o,o=r.child;o!==null;)e1(o,i),o=o.sibling;return se(Tt,Tt.current&1|2),r.child}i=i.sibling}p.tail!==null&&Je()>kc&&(r.flags|=128,c=!0,fo(p,!1),r.lanes=4194304)}else{if(!c)if(i=mc(y),i!==null){if(r.flags|=128,c=!0,i=i.updateQueue,r.updateQueue=i,xc(r,i),fo(p,!0),p.tail===null&&p.tailMode==="hidden"&&!y.alternate&&!Pe)return st(r),null}else 2*Je()-p.renderingStartTime>kc&&o!==536870912&&(r.flags|=128,c=!0,fo(p,!1),r.lanes=4194304);p.isBackwards?(y.sibling=r.child,r.child=y):(i=p.last,i!==null?i.sibling=y:r.child=y,p.last=y)}return p.tail!==null?(r=p.tail,p.rendering=r,p.tail=r.sibling,p.renderingStartTime=Je(),r.sibling=null,i=Tt.current,se(Tt,c?i&1|2:i&1),r):(st(r),null);case 22:case 23:return Ci(r),vf(),c=r.memoizedState!==null,i!==null?i.memoizedState!==null!==c&&(r.flags|=8192):c&&(r.flags|=8192),c?(o&536870912)!==0&&(r.flags&128)===0&&(st(r),r.subtreeFlags&6&&(r.flags|=8192)):st(r),o=r.updateQueue,o!==null&&xc(r,o.retryQueue),o=null,i!==null&&i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(o=i.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==o&&(r.flags|=2048),i!==null&&oe($a),null;case 24:return o=null,i!==null&&(o=i.memoizedState.cache),r.memoizedState.cache!==o&&(r.flags|=2048),Ti(Et),st(r),null;case 25:return null;case 30:return null}throw Error(a(156,r.tag))}function X8(i,r){switch(rf(r),r.tag){case 1:return i=r.flags,i&65536?(r.flags=i&-65537|128,r):null;case 3:return Ti(Et),de(),i=r.flags,(i&65536)!==0&&(i&128)===0?(r.flags=i&-65537|128,r):null;case 26:case 27:case 5:return ze(r),null;case 13:if(Ci(r),i=r.memoizedState,i!==null&&i.dehydrated!==null){if(r.alternate===null)throw Error(a(340));Ys()}return i=r.flags,i&65536?(r.flags=i&-65537|128,r):null;case 19:return oe(Tt),null;case 4:return de(),null;case 10:return Ti(r.type),null;case 22:case 23:return Ci(r),vf(),i!==null&&oe($a),i=r.flags,i&65536?(r.flags=i&-65537|128,r):null;case 24:return Ti(Et),null;case 25:return null;default:return null}}function C2(i,r){switch(rf(r),r.tag){case 3:Ti(Et),de();break;case 26:case 27:case 5:ze(r);break;case 4:de();break;case 13:Ci(r);break;case 19:oe(Tt);break;case 10:Ti(r.type);break;case 22:case 23:Ci(r),vf(),i!==null&&oe($a);break;case 24:Ti(Et)}}function ho(i,r){try{var o=r.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var p=c.next;o=p;do{if((o.tag&i)===i){c=void 0;var y=o.create,S=o.inst;c=y(),S.destroy=c}o=o.next}while(o!==p)}}catch(M){Xe(r,r.return,M)}}function Qi(i,r,o){try{var c=r.updateQueue,p=c!==null?c.lastEffect:null;if(p!==null){var y=p.next;c=y;do{if((c.tag&i)===i){var S=c.inst,M=S.destroy;if(M!==void 0){S.destroy=void 0,p=r;var V=o,G=M;try{G()}catch(ie){Xe(p,V,ie)}}}c=c.next}while(c!==y)}}catch(ie){Xe(r,r.return,ie)}}function M2(i){var r=i.updateQueue;if(r!==null){var o=i.stateNode;try{m1(r,o)}catch(c){Xe(i,i.return,c)}}}function j2(i,r,o){o.props=Ha(i.type,i.memoizedProps),o.state=i.memoizedState;try{o.componentWillUnmount()}catch(c){Xe(i,r,c)}}function po(i,r){try{var o=i.ref;if(o!==null){switch(i.tag){case 26:case 27:case 5:var c=i.stateNode;break;case 30:c=i.stateNode;break;default:c=i.stateNode}typeof o=="function"?i.refCleanup=o(c):o.current=c}}catch(p){Xe(i,r,p)}}function oi(i,r){var o=i.ref,c=i.refCleanup;if(o!==null)if(typeof c=="function")try{c()}catch(p){Xe(i,r,p)}finally{i.refCleanup=null,i=i.alternate,i!=null&&(i.refCleanup=null)}else if(typeof o=="function")try{o(null)}catch(p){Xe(i,r,p)}else o.current=null}function R2(i){var r=i.type,o=i.memoizedProps,c=i.stateNode;try{e:switch(r){case"button":case"input":case"select":case"textarea":o.autoFocus&&c.focus();break e;case"img":o.src?c.src=o.src:o.srcSet&&(c.srcset=o.srcSet)}}catch(p){Xe(i,i.return,p)}}function Wf(i,r,o){try{var c=i.stateNode;bS(c,i.type,o,r),c[tn]=r}catch(p){Xe(i,i.return,p)}}function O2(i){return i.tag===5||i.tag===3||i.tag===26||i.tag===27&&sa(i.type)||i.tag===4}function Kf(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||O2(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.tag===27&&sa(i.type)||i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function Yf(i,r,o){var c=i.tag;if(c===5||c===6)i=i.stateNode,r?(o.nodeType===9?o.body:o.nodeName==="HTML"?o.ownerDocument.body:o).insertBefore(i,r):(r=o.nodeType===9?o.body:o.nodeName==="HTML"?o.ownerDocument.body:o,r.appendChild(i),o=o._reactRootContainer,o!=null||r.onclick!==null||(r.onclick=Lc));else if(c!==4&&(c===27&&sa(i.type)&&(o=i.stateNode,r=null),i=i.child,i!==null))for(Yf(i,r,o),i=i.sibling;i!==null;)Yf(i,r,o),i=i.sibling}function wc(i,r,o){var c=i.tag;if(c===5||c===6)i=i.stateNode,r?o.insertBefore(i,r):o.appendChild(i);else if(c!==4&&(c===27&&sa(i.type)&&(o=i.stateNode),i=i.child,i!==null))for(wc(i,r,o),i=i.sibling;i!==null;)wc(i,r,o),i=i.sibling}function L2(i){var r=i.stateNode,o=i.memoizedProps;try{for(var c=i.type,p=r.attributes;p.length;)r.removeAttributeNode(p[0]);Bt(r,c,o),r[qt]=i,r[tn]=o}catch(y){Xe(i,i.return,y)}}var Ri=!1,mt=!1,Xf=!1,z2=typeof WeakSet=="function"?WeakSet:Set,Lt=null;function Z8(i,r){if(i=i.containerInfo,xh=Bc,i=F0(i),Wd(i)){if("selectionStart"in i)var o={start:i.selectionStart,end:i.selectionEnd};else e:{o=(o=i.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var p=c.anchorOffset,y=c.focusNode;c=c.focusOffset;try{o.nodeType,y.nodeType}catch{o=null;break e}var S=0,M=-1,V=-1,G=0,ie=0,re=i,Y=null;t:for(;;){for(var Q;re!==o||p!==0&&re.nodeType!==3||(M=S+p),re!==y||c!==0&&re.nodeType!==3||(V=S+c),re.nodeType===3&&(S+=re.nodeValue.length),(Q=re.firstChild)!==null;)Y=re,re=Q;for(;;){if(re===i)break t;if(Y===o&&++G===p&&(M=S),Y===y&&++ie===c&&(V=S),(Q=re.nextSibling)!==null)break;re=Y,Y=re.parentNode}re=Q}o=M===-1||V===-1?null:{start:M,end:V}}else o=null}o=o||{start:0,end:0}}else o=null;for(wh={focusedElem:i,selectionRange:o},Bc=!1,Lt=r;Lt!==null;)if(r=Lt,i=r.child,(r.subtreeFlags&1024)!==0&&i!==null)i.return=r,Lt=i;else for(;Lt!==null;){switch(r=Lt,y=r.alternate,i=r.flags,r.tag){case 0:break;case 11:case 15:break;case 1:if((i&1024)!==0&&y!==null){i=void 0,o=r,p=y.memoizedProps,y=y.memoizedState,c=o.stateNode;try{var we=Ha(o.type,p,o.elementType===o.type);i=c.getSnapshotBeforeUpdate(we,y),c.__reactInternalSnapshotBeforeUpdate=i}catch(be){Xe(o,o.return,be)}}break;case 3:if((i&1024)!==0){if(i=r.stateNode.containerInfo,o=i.nodeType,o===9)Eh(i);else if(o===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Eh(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((i&1024)!==0)throw Error(a(163))}if(i=r.sibling,i!==null){i.return=r.return,Lt=i;break}Lt=r.return}}function D2(i,r,o){var c=o.flags;switch(o.tag){case 0:case 11:case 15:Ji(i,o),c&4&&ho(5,o);break;case 1:if(Ji(i,o),c&4)if(i=o.stateNode,r===null)try{i.componentDidMount()}catch(S){Xe(o,o.return,S)}else{var p=Ha(o.type,r.memoizedProps);r=r.memoizedState;try{i.componentDidUpdate(p,r,i.__reactInternalSnapshotBeforeUpdate)}catch(S){Xe(o,o.return,S)}}c&64&&M2(o),c&512&&po(o,o.return);break;case 3:if(Ji(i,o),c&64&&(i=o.updateQueue,i!==null)){if(r=null,o.child!==null)switch(o.child.tag){case 27:case 5:r=o.child.stateNode;break;case 1:r=o.child.stateNode}try{m1(i,r)}catch(S){Xe(o,o.return,S)}}break;case 27:r===null&&c&4&&L2(o);case 26:case 5:Ji(i,o),r===null&&c&4&&R2(o),c&512&&po(o,o.return);break;case 12:Ji(i,o);break;case 13:Ji(i,o),c&4&&_2(i,o),c&64&&(i=o.memoizedState,i!==null&&(i=i.dehydrated,i!==null&&(o=sS.bind(null,o),ES(i,o))));break;case 22:if(c=o.memoizedState!==null||Ri,!c){r=r!==null&&r.memoizedState!==null||mt,p=Ri;var y=mt;Ri=c,(mt=r)&&!y?ea(i,o,(o.subtreeFlags&8772)!==0):Ji(i,o),Ri=p,mt=y}break;case 30:break;default:Ji(i,o)}}function N2(i){var r=i.alternate;r!==null&&(i.alternate=null,N2(r)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(r=i.stateNode,r!==null&&Md(r)),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}var nt=null,rn=!1;function Oi(i,r,o){for(o=o.child;o!==null;)V2(i,r,o),o=o.sibling}function V2(i,r,o){if(Xt&&typeof Xt.onCommitFiberUnmount=="function")try{Xt.onCommitFiberUnmount(Ma,o)}catch{}switch(o.tag){case 26:mt||oi(o,r),Oi(i,r,o),o.memoizedState?o.memoizedState.count--:o.stateNode&&(o=o.stateNode,o.parentNode.removeChild(o));break;case 27:mt||oi(o,r);var c=nt,p=rn;sa(o.type)&&(nt=o.stateNode,rn=!1),Oi(i,r,o),ko(o.stateNode),nt=c,rn=p;break;case 5:mt||oi(o,r);case 6:if(c=nt,p=rn,nt=null,Oi(i,r,o),nt=c,rn=p,nt!==null)if(rn)try{(nt.nodeType===9?nt.body:nt.nodeName==="HTML"?nt.ownerDocument.body:nt).removeChild(o.stateNode)}catch(y){Xe(o,r,y)}else try{nt.removeChild(o.stateNode)}catch(y){Xe(o,r,y)}break;case 18:nt!==null&&(rn?(i=nt,Eb(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,o.stateNode),Oo(i)):Eb(nt,o.stateNode));break;case 4:c=nt,p=rn,nt=o.stateNode.containerInfo,rn=!0,Oi(i,r,o),nt=c,rn=p;break;case 0:case 11:case 14:case 15:mt||Qi(2,o,r),mt||Qi(4,o,r),Oi(i,r,o);break;case 1:mt||(oi(o,r),c=o.stateNode,typeof c.componentWillUnmount=="function"&&j2(o,r,c)),Oi(i,r,o);break;case 21:Oi(i,r,o);break;case 22:mt=(c=mt)||o.memoizedState!==null,Oi(i,r,o),mt=c;break;default:Oi(i,r,o)}}function _2(i,r){if(r.memoizedState===null&&(i=r.alternate,i!==null&&(i=i.memoizedState,i!==null&&(i=i.dehydrated,i!==null))))try{Oo(i)}catch(o){Xe(r,r.return,o)}}function Q8(i){switch(i.tag){case 13:case 19:var r=i.stateNode;return r===null&&(r=i.stateNode=new z2),r;case 22:return i=i.stateNode,r=i._retryCache,r===null&&(r=i._retryCache=new z2),r;default:throw Error(a(435,i.tag))}}function Zf(i,r){var o=Q8(i);r.forEach(function(c){var p=oS.bind(null,i,c);o.has(c)||(o.add(c),c.then(p,p))})}function mn(i,r){var o=r.deletions;if(o!==null)for(var c=0;c<o.length;c++){var p=o[c],y=i,S=r,M=S;e:for(;M!==null;){switch(M.tag){case 27:if(sa(M.type)){nt=M.stateNode,rn=!1;break e}break;case 5:nt=M.stateNode,rn=!1;break e;case 3:case 4:nt=M.stateNode.containerInfo,rn=!0;break e}M=M.return}if(nt===null)throw Error(a(160));V2(y,S,p),nt=null,rn=!1,y=p.alternate,y!==null&&(y.return=null),p.return=null}if(r.subtreeFlags&13878)for(r=r.child;r!==null;)P2(r,i),r=r.sibling}var Hn=null;function P2(i,r){var o=i.alternate,c=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:mn(r,i),gn(i),c&4&&(Qi(3,i,i.return),ho(3,i),Qi(5,i,i.return));break;case 1:mn(r,i),gn(i),c&512&&(mt||o===null||oi(o,o.return)),c&64&&Ri&&(i=i.updateQueue,i!==null&&(c=i.callbacks,c!==null&&(o=i.shared.hiddenCallbacks,i.shared.hiddenCallbacks=o===null?c:o.concat(c))));break;case 26:var p=Hn;if(mn(r,i),gn(i),c&512&&(mt||o===null||oi(o,o.return)),c&4){var y=o!==null?o.memoizedState:null;if(c=i.memoizedState,o===null)if(c===null)if(i.stateNode===null){e:{c=i.type,o=i.memoizedProps,p=p.ownerDocument||p;t:switch(c){case"title":y=p.getElementsByTagName("title")[0],(!y||y[_s]||y[qt]||y.namespaceURI==="http://www.w3.org/2000/svg"||y.hasAttribute("itemprop"))&&(y=p.createElement(c),p.head.insertBefore(y,p.querySelector("head > title"))),Bt(y,c,o),y[qt]=i,Rt(y),c=y;break e;case"link":var S=Lb("link","href",p).get(c+(o.href||""));if(S){for(var M=0;M<S.length;M++)if(y=S[M],y.getAttribute("href")===(o.href==null||o.href===""?null:o.href)&&y.getAttribute("rel")===(o.rel==null?null:o.rel)&&y.getAttribute("title")===(o.title==null?null:o.title)&&y.getAttribute("crossorigin")===(o.crossOrigin==null?null:o.crossOrigin)){S.splice(M,1);break t}}y=p.createElement(c),Bt(y,c,o),p.head.appendChild(y);break;case"meta":if(S=Lb("meta","content",p).get(c+(o.content||""))){for(M=0;M<S.length;M++)if(y=S[M],y.getAttribute("content")===(o.content==null?null:""+o.content)&&y.getAttribute("name")===(o.name==null?null:o.name)&&y.getAttribute("property")===(o.property==null?null:o.property)&&y.getAttribute("http-equiv")===(o.httpEquiv==null?null:o.httpEquiv)&&y.getAttribute("charset")===(o.charSet==null?null:o.charSet)){S.splice(M,1);break t}}y=p.createElement(c),Bt(y,c,o),p.head.appendChild(y);break;default:throw Error(a(468,c))}y[qt]=i,Rt(y),c=y}i.stateNode=c}else zb(p,i.type,i.stateNode);else i.stateNode=Ob(p,c,i.memoizedProps);else y!==c?(y===null?o.stateNode!==null&&(o=o.stateNode,o.parentNode.removeChild(o)):y.count--,c===null?zb(p,i.type,i.stateNode):Ob(p,c,i.memoizedProps)):c===null&&i.stateNode!==null&&Wf(i,i.memoizedProps,o.memoizedProps)}break;case 27:mn(r,i),gn(i),c&512&&(mt||o===null||oi(o,o.return)),o!==null&&c&4&&Wf(i,i.memoizedProps,o.memoizedProps);break;case 5:if(mn(r,i),gn(i),c&512&&(mt||o===null||oi(o,o.return)),i.flags&32){p=i.stateNode;try{br(p,"")}catch(Q){Xe(i,i.return,Q)}}c&4&&i.stateNode!=null&&(p=i.memoizedProps,Wf(i,p,o!==null?o.memoizedProps:p)),c&1024&&(Xf=!0);break;case 6:if(mn(r,i),gn(i),c&4){if(i.stateNode===null)throw Error(a(162));c=i.memoizedProps,o=i.stateNode;try{o.nodeValue=c}catch(Q){Xe(i,i.return,Q)}}break;case 3:if(Vc=null,p=Hn,Hn=Dc(r.containerInfo),mn(r,i),Hn=p,gn(i),c&4&&o!==null&&o.memoizedState.isDehydrated)try{Oo(r.containerInfo)}catch(Q){Xe(i,i.return,Q)}Xf&&(Xf=!1,B2(i));break;case 4:c=Hn,Hn=Dc(i.stateNode.containerInfo),mn(r,i),gn(i),Hn=c;break;case 12:mn(r,i),gn(i);break;case 13:mn(r,i),gn(i),i.child.flags&8192&&i.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(ih=Je()),c&4&&(c=i.updateQueue,c!==null&&(i.updateQueue=null,Zf(i,c)));break;case 22:p=i.memoizedState!==null;var V=o!==null&&o.memoizedState!==null,G=Ri,ie=mt;if(Ri=G||p,mt=ie||V,mn(r,i),mt=ie,Ri=G,gn(i),c&8192)e:for(r=i.stateNode,r._visibility=p?r._visibility&-2:r._visibility|1,p&&(o===null||V||Ri||mt||Fa(i)),o=null,r=i;;){if(r.tag===5||r.tag===26){if(o===null){V=o=r;try{if(y=V.stateNode,p)S=y.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{M=V.stateNode;var re=V.memoizedProps.style,Y=re!=null&&re.hasOwnProperty("display")?re.display:null;M.style.display=Y==null||typeof Y=="boolean"?"":(""+Y).trim()}}catch(Q){Xe(V,V.return,Q)}}}else if(r.tag===6){if(o===null){V=r;try{V.stateNode.nodeValue=p?"":V.memoizedProps}catch(Q){Xe(V,V.return,Q)}}}else if((r.tag!==22&&r.tag!==23||r.memoizedState===null||r===i)&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break e;for(;r.sibling===null;){if(r.return===null||r.return===i)break e;o===r&&(o=null),r=r.return}o===r&&(o=null),r.sibling.return=r.return,r=r.sibling}c&4&&(c=i.updateQueue,c!==null&&(o=c.retryQueue,o!==null&&(c.retryQueue=null,Zf(i,o))));break;case 19:mn(r,i),gn(i),c&4&&(c=i.updateQueue,c!==null&&(i.updateQueue=null,Zf(i,c)));break;case 30:break;case 21:break;default:mn(r,i),gn(i)}}function gn(i){var r=i.flags;if(r&2){try{for(var o,c=i.return;c!==null;){if(O2(c)){o=c;break}c=c.return}if(o==null)throw Error(a(160));switch(o.tag){case 27:var p=o.stateNode,y=Kf(i);wc(i,y,p);break;case 5:var S=o.stateNode;o.flags&32&&(br(S,""),o.flags&=-33);var M=Kf(i);wc(i,M,S);break;case 3:case 4:var V=o.stateNode.containerInfo,G=Kf(i);Yf(i,G,V);break;default:throw Error(a(161))}}catch(ie){Xe(i,i.return,ie)}i.flags&=-3}r&4096&&(i.flags&=-4097)}function B2(i){if(i.subtreeFlags&1024)for(i=i.child;i!==null;){var r=i;B2(r),r.tag===5&&r.flags&1024&&r.stateNode.reset(),i=i.sibling}}function Ji(i,r){if(r.subtreeFlags&8772)for(r=r.child;r!==null;)D2(i,r.alternate,r),r=r.sibling}function Fa(i){for(i=i.child;i!==null;){var r=i;switch(r.tag){case 0:case 11:case 14:case 15:Qi(4,r,r.return),Fa(r);break;case 1:oi(r,r.return);var o=r.stateNode;typeof o.componentWillUnmount=="function"&&j2(r,r.return,o),Fa(r);break;case 27:ko(r.stateNode);case 26:case 5:oi(r,r.return),Fa(r);break;case 22:r.memoizedState===null&&Fa(r);break;case 30:Fa(r);break;default:Fa(r)}i=i.sibling}}function ea(i,r,o){for(o=o&&(r.subtreeFlags&8772)!==0,r=r.child;r!==null;){var c=r.alternate,p=i,y=r,S=y.flags;switch(y.tag){case 0:case 11:case 15:ea(p,y,o),ho(4,y);break;case 1:if(ea(p,y,o),c=y,p=c.stateNode,typeof p.componentDidMount=="function")try{p.componentDidMount()}catch(G){Xe(c,c.return,G)}if(c=y,p=c.updateQueue,p!==null){var M=c.stateNode;try{var V=p.shared.hiddenCallbacks;if(V!==null)for(p.shared.hiddenCallbacks=null,p=0;p<V.length;p++)p1(V[p],M)}catch(G){Xe(c,c.return,G)}}o&&S&64&&M2(y),po(y,y.return);break;case 27:L2(y);case 26:case 5:ea(p,y,o),o&&c===null&&S&4&&R2(y),po(y,y.return);break;case 12:ea(p,y,o);break;case 13:ea(p,y,o),o&&S&4&&_2(p,y);break;case 22:y.memoizedState===null&&ea(p,y,o),po(y,y.return);break;case 30:break;default:ea(p,y,o)}r=r.sibling}}function Qf(i,r){var o=null;i!==null&&i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(o=i.memoizedState.cachePool.pool),i=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(i=r.memoizedState.cachePool.pool),i!==o&&(i!=null&&i.refCount++,o!=null&&Qs(o))}function Jf(i,r){i=null,r.alternate!==null&&(i=r.alternate.memoizedState.cache),r=r.memoizedState.cache,r!==i&&(r.refCount++,i!=null&&Qs(i))}function li(i,r,o,c){if(r.subtreeFlags&10256)for(r=r.child;r!==null;)I2(i,r,o,c),r=r.sibling}function I2(i,r,o,c){var p=r.flags;switch(r.tag){case 0:case 11:case 15:li(i,r,o,c),p&2048&&ho(9,r);break;case 1:li(i,r,o,c);break;case 3:li(i,r,o,c),p&2048&&(i=null,r.alternate!==null&&(i=r.alternate.memoizedState.cache),r=r.memoizedState.cache,r!==i&&(r.refCount++,i!=null&&Qs(i)));break;case 12:if(p&2048){li(i,r,o,c),i=r.stateNode;try{var y=r.memoizedProps,S=y.id,M=y.onPostCommit;typeof M=="function"&&M(S,r.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(V){Xe(r,r.return,V)}}else li(i,r,o,c);break;case 13:li(i,r,o,c);break;case 23:break;case 22:y=r.stateNode,S=r.alternate,r.memoizedState!==null?y._visibility&2?li(i,r,o,c):mo(i,r):y._visibility&2?li(i,r,o,c):(y._visibility|=2,Vr(i,r,o,c,(r.subtreeFlags&10256)!==0)),p&2048&&Qf(S,r);break;case 24:li(i,r,o,c),p&2048&&Jf(r.alternate,r);break;default:li(i,r,o,c)}}function Vr(i,r,o,c,p){for(p=p&&(r.subtreeFlags&10256)!==0,r=r.child;r!==null;){var y=i,S=r,M=o,V=c,G=S.flags;switch(S.tag){case 0:case 11:case 15:Vr(y,S,M,V,p),ho(8,S);break;case 23:break;case 22:var ie=S.stateNode;S.memoizedState!==null?ie._visibility&2?Vr(y,S,M,V,p):mo(y,S):(ie._visibility|=2,Vr(y,S,M,V,p)),p&&G&2048&&Qf(S.alternate,S);break;case 24:Vr(y,S,M,V,p),p&&G&2048&&Jf(S.alternate,S);break;default:Vr(y,S,M,V,p)}r=r.sibling}}function mo(i,r){if(r.subtreeFlags&10256)for(r=r.child;r!==null;){var o=i,c=r,p=c.flags;switch(c.tag){case 22:mo(o,c),p&2048&&Qf(c.alternate,c);break;case 24:mo(o,c),p&2048&&Jf(c.alternate,c);break;default:mo(o,c)}r=r.sibling}}var go=8192;function _r(i){if(i.subtreeFlags&go)for(i=i.child;i!==null;)$2(i),i=i.sibling}function $2(i){switch(i.tag){case 26:_r(i),i.flags&go&&i.memoizedState!==null&&_S(Hn,i.memoizedState,i.memoizedProps);break;case 5:_r(i);break;case 3:case 4:var r=Hn;Hn=Dc(i.stateNode.containerInfo),_r(i),Hn=r;break;case 22:i.memoizedState===null&&(r=i.alternate,r!==null&&r.memoizedState!==null?(r=go,go=16777216,_r(i),go=r):_r(i));break;default:_r(i)}}function U2(i){var r=i.alternate;if(r!==null&&(i=r.child,i!==null)){r.child=null;do r=i.sibling,i.sibling=null,i=r;while(i!==null)}}function bo(i){var r=i.deletions;if((i.flags&16)!==0){if(r!==null)for(var o=0;o<r.length;o++){var c=r[o];Lt=c,F2(c,i)}U2(i)}if(i.subtreeFlags&10256)for(i=i.child;i!==null;)H2(i),i=i.sibling}function H2(i){switch(i.tag){case 0:case 11:case 15:bo(i),i.flags&2048&&Qi(9,i,i.return);break;case 3:bo(i);break;case 12:bo(i);break;case 22:var r=i.stateNode;i.memoizedState!==null&&r._visibility&2&&(i.return===null||i.return.tag!==13)?(r._visibility&=-3,Sc(i)):bo(i);break;default:bo(i)}}function Sc(i){var r=i.deletions;if((i.flags&16)!==0){if(r!==null)for(var o=0;o<r.length;o++){var c=r[o];Lt=c,F2(c,i)}U2(i)}for(i=i.child;i!==null;){switch(r=i,r.tag){case 0:case 11:case 15:Qi(8,r,r.return),Sc(r);break;case 22:o=r.stateNode,o._visibility&2&&(o._visibility&=-3,Sc(r));break;default:Sc(r)}i=i.sibling}}function F2(i,r){for(;Lt!==null;){var o=Lt;switch(o.tag){case 0:case 11:case 15:Qi(8,o,r);break;case 23:case 22:if(o.memoizedState!==null&&o.memoizedState.cachePool!==null){var c=o.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:Qs(o.memoizedState.cache)}if(c=o.child,c!==null)c.return=o,Lt=c;else e:for(o=i;Lt!==null;){c=Lt;var p=c.sibling,y=c.return;if(N2(c),c===o){Lt=null;break e}if(p!==null){p.return=y,Lt=p;break e}Lt=y}}}var J8={getCacheForType:function(i){var r=Gt(Et),o=r.data.get(i);return o===void 0&&(o=i(),r.data.set(i,o)),o}},eS=typeof WeakMap=="function"?WeakMap:Map,He=0,Qe=null,Oe=null,De=0,Fe=0,bn=null,ta=!1,Pr=!1,eh=!1,Li=0,ut=0,na=0,qa=0,th=0,Ln=0,Br=0,yo=null,sn=null,nh=!1,ih=0,kc=1/0,Ec=null,ia=null,Pt=0,aa=null,Ir=null,$r=0,ah=0,rh=null,q2=null,vo=0,sh=null;function yn(){if((He&2)!==0&&De!==0)return De&-De;if(O.T!==null){var i=Mr;return i!==0?i:hh()}return o0()}function G2(){Ln===0&&(Ln=(De&536870912)===0||Pe?i0():536870912);var i=On.current;return i!==null&&(i.flags|=32),Ln}function vn(i,r,o){(i===Qe&&(Fe===2||Fe===9)||i.cancelPendingCommit!==null)&&(Ur(i,0),ra(i,De,Ln,!1)),Vs(i,o),((He&2)===0||i!==Qe)&&(i===Qe&&((He&2)===0&&(qa|=o),ut===4&&ra(i,De,Ln,!1)),ci(i))}function W2(i,r,o){if((He&6)!==0)throw Error(a(327));var c=!o&&(r&124)===0&&(r&i.expiredLanes)===0||Ns(i,r),p=c?iS(i,r):ch(i,r,!0),y=c;do{if(p===0){Pr&&!c&&ra(i,r,0,!1);break}else{if(o=i.current.alternate,y&&!tS(o)){p=ch(i,r,!1),y=!1;continue}if(p===2){if(y=r,i.errorRecoveryDisabledLanes&y)var S=0;else S=i.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){r=S;e:{var M=i;p=yo;var V=M.current.memoizedState.isDehydrated;if(V&&(Ur(M,S).flags|=256),S=ch(M,S,!1),S!==2){if(eh&&!V){M.errorRecoveryDisabledLanes|=y,qa|=y,p=4;break e}y=sn,sn=p,y!==null&&(sn===null?sn=y:sn.push.apply(sn,y))}p=S}if(y=!1,p!==2)continue}}if(p===1){Ur(i,0),ra(i,r,0,!0);break}e:{switch(c=i,y=p,y){case 0:case 1:throw Error(a(345));case 4:if((r&4194048)!==r)break;case 6:ra(c,r,Ln,!ta);break e;case 2:sn=null;break;case 3:case 5:break;default:throw Error(a(329))}if((r&62914560)===r&&(p=ih+300-Je(),10<p)){if(ra(c,r,Ln,!ta),Nl(c,0,!0)!==0)break e;c.timeoutHandle=Sb(K2.bind(null,c,o,sn,Ec,nh,r,Ln,qa,Br,ta,y,2,-0,0),p);break e}K2(c,o,sn,Ec,nh,r,Ln,qa,Br,ta,y,0,-0,0)}}break}while(!0);ci(i)}function K2(i,r,o,c,p,y,S,M,V,G,ie,re,Y,Q){if(i.timeoutHandle=-1,re=r.subtreeFlags,(re&8192||(re&16785408)===16785408)&&(Ao={stylesheets:null,count:0,unsuspend:VS},$2(r),re=PS(),re!==null)){i.cancelPendingCommit=re(tb.bind(null,i,r,y,o,c,p,S,M,V,ie,1,Y,Q)),ra(i,y,S,!G);return}tb(i,r,y,o,c,p,S,M,V)}function tS(i){for(var r=i;;){var o=r.tag;if((o===0||o===11||o===15)&&r.flags&16384&&(o=r.updateQueue,o!==null&&(o=o.stores,o!==null)))for(var c=0;c<o.length;c++){var p=o[c],y=p.getSnapshot;p=p.value;try{if(!hn(y(),p))return!1}catch{return!1}}if(o=r.child,r.subtreeFlags&16384&&o!==null)o.return=r,r=o;else{if(r===i)break;for(;r.sibling===null;){if(r.return===null||r.return===i)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function ra(i,r,o,c){r&=~th,r&=~qa,i.suspendedLanes|=r,i.pingedLanes&=~r,c&&(i.warmLanes|=r),c=i.expirationTimes;for(var p=r;0<p;){var y=31-fn(p),S=1<<y;c[y]=-1,p&=~S}o!==0&&r0(i,o,r)}function Tc(){return(He&6)===0?(xo(0),!1):!0}function oh(){if(Oe!==null){if(Fe===0)var i=Oe.return;else i=Oe,Ei=Ba=null,Ef(i),Dr=null,co=0,i=Oe;for(;i!==null;)C2(i.alternate,i),i=i.return;Oe=null}}function Ur(i,r){var o=i.timeoutHandle;o!==-1&&(i.timeoutHandle=-1,vS(o)),o=i.cancelPendingCommit,o!==null&&(i.cancelPendingCommit=null,o()),oh(),Qe=i,Oe=o=wi(i.current,null),De=r,Fe=0,bn=null,ta=!1,Pr=Ns(i,r),eh=!1,Br=Ln=th=qa=na=ut=0,sn=yo=null,nh=!1,(r&8)!==0&&(r|=r&32);var c=i.entangledLanes;if(c!==0)for(i=i.entanglements,c&=r;0<c;){var p=31-fn(c),y=1<<p;r|=i[p],c&=~y}return Li=r,Wl(),o}function Y2(i,r){Me=null,O.H=fc,r===eo||r===nc?(r=f1(),Fe=3):r===c1?(r=f1(),Fe=4):Fe=r===h2?8:r!==null&&typeof r=="object"&&typeof r.then=="function"?6:1,bn=r,Oe===null&&(ut=1,bc(i,Cn(r,i.current)))}function X2(){var i=O.H;return O.H=fc,i===null?fc:i}function Z2(){var i=O.A;return O.A=J8,i}function lh(){ut=4,ta||(De&4194048)!==De&&On.current!==null||(Pr=!0),(na&134217727)===0&&(qa&134217727)===0||Qe===null||ra(Qe,De,Ln,!1)}function ch(i,r,o){var c=He;He|=2;var p=X2(),y=Z2();(Qe!==i||De!==r)&&(Ec=null,Ur(i,r)),r=!1;var S=ut;e:do try{if(Fe!==0&&Oe!==null){var M=Oe,V=bn;switch(Fe){case 8:oh(),S=6;break e;case 3:case 2:case 9:case 6:On.current===null&&(r=!0);var G=Fe;if(Fe=0,bn=null,Hr(i,M,V,G),o&&Pr){S=0;break e}break;default:G=Fe,Fe=0,bn=null,Hr(i,M,V,G)}}nS(),S=ut;break}catch(ie){Y2(i,ie)}while(!0);return r&&i.shellSuspendCounter++,Ei=Ba=null,He=c,O.H=p,O.A=y,Oe===null&&(Qe=null,De=0,Wl()),S}function nS(){for(;Oe!==null;)Q2(Oe)}function iS(i,r){var o=He;He|=2;var c=X2(),p=Z2();Qe!==i||De!==r?(Ec=null,kc=Je()+500,Ur(i,r)):Pr=Ns(i,r);e:do try{if(Fe!==0&&Oe!==null){r=Oe;var y=bn;t:switch(Fe){case 1:Fe=0,bn=null,Hr(i,r,y,1);break;case 2:case 9:if(u1(y)){Fe=0,bn=null,J2(r);break}r=function(){Fe!==2&&Fe!==9||Qe!==i||(Fe=7),ci(i)},y.then(r,r);break e;case 3:Fe=7;break e;case 4:Fe=5;break e;case 7:u1(y)?(Fe=0,bn=null,J2(r)):(Fe=0,bn=null,Hr(i,r,y,7));break;case 5:var S=null;switch(Oe.tag){case 26:S=Oe.memoizedState;case 5:case 27:var M=Oe;if(!S||Db(S)){Fe=0,bn=null;var V=M.sibling;if(V!==null)Oe=V;else{var G=M.return;G!==null?(Oe=G,Ac(G)):Oe=null}break t}}Fe=0,bn=null,Hr(i,r,y,5);break;case 6:Fe=0,bn=null,Hr(i,r,y,6);break;case 8:oh(),ut=6;break e;default:throw Error(a(462))}}aS();break}catch(ie){Y2(i,ie)}while(!0);return Ei=Ba=null,O.H=c,O.A=p,He=o,Oe!==null?0:(Qe=null,De=0,Wl(),ut)}function aS(){for(;Oe!==null&&!Re();)Q2(Oe)}function Q2(i){var r=T2(i.alternate,i,Li);i.memoizedProps=i.pendingProps,r===null?Ac(i):Oe=r}function J2(i){var r=i,o=r.alternate;switch(r.tag){case 15:case 0:r=v2(o,r,r.pendingProps,r.type,void 0,De);break;case 11:r=v2(o,r,r.pendingProps,r.type.render,r.ref,De);break;case 5:Ef(r);default:C2(o,r),r=Oe=e1(r,Li),r=T2(o,r,Li)}i.memoizedProps=i.pendingProps,r===null?Ac(i):Oe=r}function Hr(i,r,o,c){Ei=Ba=null,Ef(r),Dr=null,co=0;var p=r.return;try{if(W8(i,p,r,o,De)){ut=1,bc(i,Cn(o,i.current)),Oe=null;return}}catch(y){if(p!==null)throw Oe=p,y;ut=1,bc(i,Cn(o,i.current)),Oe=null;return}r.flags&32768?(Pe||c===1?i=!0:Pr||(De&536870912)!==0?i=!1:(ta=i=!0,(c===2||c===9||c===3||c===6)&&(c=On.current,c!==null&&c.tag===13&&(c.flags|=16384))),eb(r,i)):Ac(r)}function Ac(i){var r=i;do{if((r.flags&32768)!==0){eb(r,ta);return}i=r.return;var o=Y8(r.alternate,r,Li);if(o!==null){Oe=o;return}if(r=r.sibling,r!==null){Oe=r;return}Oe=r=i}while(r!==null);ut===0&&(ut=5)}function eb(i,r){do{var o=X8(i.alternate,i);if(o!==null){o.flags&=32767,Oe=o;return}if(o=i.return,o!==null&&(o.flags|=32768,o.subtreeFlags=0,o.deletions=null),!r&&(i=i.sibling,i!==null)){Oe=i;return}Oe=i=o}while(i!==null);ut=6,Oe=null}function tb(i,r,o,c,p,y,S,M,V){i.cancelPendingCommit=null;do Cc();while(Pt!==0);if((He&6)!==0)throw Error(a(327));if(r!==null){if(r===i.current)throw Error(a(177));if(y=r.lanes|r.childLanes,y|=Qd,Vw(i,o,y,S,M,V),i===Qe&&(Oe=Qe=null,De=0),Ir=r,aa=i,$r=o,ah=y,rh=p,q2=c,(r.subtreeFlags&10256)!==0||(r.flags&10256)!==0?(i.callbackNode=null,i.callbackPriority=0,lS(Ee,function(){return sb(),null})):(i.callbackNode=null,i.callbackPriority=0),c=(r.flags&13878)!==0,(r.subtreeFlags&13878)!==0||c){c=O.T,O.T=null,p=P.p,P.p=2,S=He,He|=4;try{Z8(i,r,o)}finally{He=S,P.p=p,O.T=c}}Pt=1,nb(),ib(),ab()}}function nb(){if(Pt===1){Pt=0;var i=aa,r=Ir,o=(r.flags&13878)!==0;if((r.subtreeFlags&13878)!==0||o){o=O.T,O.T=null;var c=P.p;P.p=2;var p=He;He|=4;try{P2(r,i);var y=wh,S=F0(i.containerInfo),M=y.focusedElem,V=y.selectionRange;if(S!==M&&M&&M.ownerDocument&&H0(M.ownerDocument.documentElement,M)){if(V!==null&&Wd(M)){var G=V.start,ie=V.end;if(ie===void 0&&(ie=G),"selectionStart"in M)M.selectionStart=G,M.selectionEnd=Math.min(ie,M.value.length);else{var re=M.ownerDocument||document,Y=re&&re.defaultView||window;if(Y.getSelection){var Q=Y.getSelection(),we=M.textContent.length,be=Math.min(V.start,we),Ke=V.end===void 0?be:Math.min(V.end,we);!Q.extend&&be>Ke&&(S=Ke,Ke=be,be=S);var H=U0(M,be),I=U0(M,Ke);if(H&&I&&(Q.rangeCount!==1||Q.anchorNode!==H.node||Q.anchorOffset!==H.offset||Q.focusNode!==I.node||Q.focusOffset!==I.offset)){var q=re.createRange();q.setStart(H.node,H.offset),Q.removeAllRanges(),be>Ke?(Q.addRange(q),Q.extend(I.node,I.offset)):(q.setEnd(I.node,I.offset),Q.addRange(q))}}}}for(re=[],Q=M;Q=Q.parentNode;)Q.nodeType===1&&re.push({element:Q,left:Q.scrollLeft,top:Q.scrollTop});for(typeof M.focus=="function"&&M.focus(),M=0;M<re.length;M++){var ae=re[M];ae.element.scrollLeft=ae.left,ae.element.scrollTop=ae.top}}Bc=!!xh,wh=xh=null}finally{He=p,P.p=c,O.T=o}}i.current=r,Pt=2}}function ib(){if(Pt===2){Pt=0;var i=aa,r=Ir,o=(r.flags&8772)!==0;if((r.subtreeFlags&8772)!==0||o){o=O.T,O.T=null;var c=P.p;P.p=2;var p=He;He|=4;try{D2(i,r.alternate,r)}finally{He=p,P.p=c,O.T=o}}Pt=3}}function ab(){if(Pt===4||Pt===3){Pt=0,rt();var i=aa,r=Ir,o=$r,c=q2;(r.subtreeFlags&10256)!==0||(r.flags&10256)!==0?Pt=5:(Pt=0,Ir=aa=null,rb(i,i.pendingLanes));var p=i.pendingLanes;if(p===0&&(ia=null),Ad(o),r=r.stateNode,Xt&&typeof Xt.onCommitFiberRoot=="function")try{Xt.onCommitFiberRoot(Ma,r,void 0,(r.current.flags&128)===128)}catch{}if(c!==null){r=O.T,p=P.p,P.p=2,O.T=null;try{for(var y=i.onRecoverableError,S=0;S<c.length;S++){var M=c[S];y(M.value,{componentStack:M.stack})}}finally{O.T=r,P.p=p}}($r&3)!==0&&Cc(),ci(i),p=i.pendingLanes,(o&4194090)!==0&&(p&42)!==0?i===sh?vo++:(vo=0,sh=i):vo=0,xo(0)}}function rb(i,r){(i.pooledCacheLanes&=r)===0&&(r=i.pooledCache,r!=null&&(i.pooledCache=null,Qs(r)))}function Cc(i){return nb(),ib(),ab(),sb()}function sb(){if(Pt!==5)return!1;var i=aa,r=ah;ah=0;var o=Ad($r),c=O.T,p=P.p;try{P.p=32>o?32:o,O.T=null,o=rh,rh=null;var y=aa,S=$r;if(Pt=0,Ir=aa=null,$r=0,(He&6)!==0)throw Error(a(331));var M=He;if(He|=4,H2(y.current),I2(y,y.current,S,o),He=M,xo(0,!1),Xt&&typeof Xt.onPostCommitFiberRoot=="function")try{Xt.onPostCommitFiberRoot(Ma,y)}catch{}return!0}finally{P.p=p,O.T=c,rb(i,r)}}function ob(i,r,o){r=Cn(o,r),r=Pf(i.stateNode,r,2),i=Ki(i,r,2),i!==null&&(Vs(i,2),ci(i))}function Xe(i,r,o){if(i.tag===3)ob(i,i,o);else for(;r!==null;){if(r.tag===3){ob(r,i,o);break}else if(r.tag===1){var c=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(ia===null||!ia.has(c))){i=Cn(o,i),o=d2(2),c=Ki(r,o,2),c!==null&&(f2(o,c,r,i),Vs(c,2),ci(c));break}}r=r.return}}function uh(i,r,o){var c=i.pingCache;if(c===null){c=i.pingCache=new eS;var p=new Set;c.set(r,p)}else p=c.get(r),p===void 0&&(p=new Set,c.set(r,p));p.has(o)||(eh=!0,p.add(o),i=rS.bind(null,i,r,o),r.then(i,i))}function rS(i,r,o){var c=i.pingCache;c!==null&&c.delete(r),i.pingedLanes|=i.suspendedLanes&o,i.warmLanes&=~o,Qe===i&&(De&o)===o&&(ut===4||ut===3&&(De&62914560)===De&&300>Je()-ih?(He&2)===0&&Ur(i,0):th|=o,Br===De&&(Br=0)),ci(i)}function lb(i,r){r===0&&(r=a0()),i=Er(i,r),i!==null&&(Vs(i,r),ci(i))}function sS(i){var r=i.memoizedState,o=0;r!==null&&(o=r.retryLane),lb(i,o)}function oS(i,r){var o=0;switch(i.tag){case 13:var c=i.stateNode,p=i.memoizedState;p!==null&&(o=p.retryLane);break;case 19:c=i.stateNode;break;case 22:c=i.stateNode._retryCache;break;default:throw Error(a(314))}c!==null&&c.delete(r),lb(i,o)}function lS(i,r){return Bn(i,r)}var Mc=null,Fr=null,dh=!1,jc=!1,fh=!1,Ga=0;function ci(i){i!==Fr&&i.next===null&&(Fr===null?Mc=Fr=i:Fr=Fr.next=i),jc=!0,dh||(dh=!0,uS())}function xo(i,r){if(!fh&&jc){fh=!0;do for(var o=!1,c=Mc;c!==null;){if(i!==0){var p=c.pendingLanes;if(p===0)var y=0;else{var S=c.suspendedLanes,M=c.pingedLanes;y=(1<<31-fn(42|i)+1)-1,y&=p&~(S&~M),y=y&201326741?y&201326741|1:y?y|2:0}y!==0&&(o=!0,fb(c,y))}else y=De,y=Nl(c,c===Qe?y:0,c.cancelPendingCommit!==null||c.timeoutHandle!==-1),(y&3)===0||Ns(c,y)||(o=!0,fb(c,y));c=c.next}while(o);fh=!1}}function cS(){cb()}function cb(){jc=dh=!1;var i=0;Ga!==0&&(yS()&&(i=Ga),Ga=0);for(var r=Je(),o=null,c=Mc;c!==null;){var p=c.next,y=ub(c,r);y===0?(c.next=null,o===null?Mc=p:o.next=p,p===null&&(Fr=o)):(o=c,(i!==0||(y&3)!==0)&&(jc=!0)),c=p}xo(i)}function ub(i,r){for(var o=i.suspendedLanes,c=i.pingedLanes,p=i.expirationTimes,y=i.pendingLanes&-62914561;0<y;){var S=31-fn(y),M=1<<S,V=p[S];V===-1?((M&o)===0||(M&c)!==0)&&(p[S]=Nw(M,r)):V<=r&&(i.expiredLanes|=M),y&=~M}if(r=Qe,o=De,o=Nl(i,i===r?o:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),c=i.callbackNode,o===0||i===r&&(Fe===2||Fe===9)||i.cancelPendingCommit!==null)return c!==null&&c!==null&&xe(c),i.callbackNode=null,i.callbackPriority=0;if((o&3)===0||Ns(i,o)){if(r=o&-o,r===i.callbackPriority)return r;switch(c!==null&&xe(c),Ad(o)){case 2:case 8:o=$n;break;case 32:o=Ee;break;case 268435456:o=dn;break;default:o=Ee}return c=db.bind(null,i),o=Bn(o,c),i.callbackPriority=r,i.callbackNode=o,r}return c!==null&&c!==null&&xe(c),i.callbackPriority=2,i.callbackNode=null,2}function db(i,r){if(Pt!==0&&Pt!==5)return i.callbackNode=null,i.callbackPriority=0,null;var o=i.callbackNode;if(Cc()&&i.callbackNode!==o)return null;var c=De;return c=Nl(i,i===Qe?c:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),c===0?null:(W2(i,c,r),ub(i,Je()),i.callbackNode!=null&&i.callbackNode===o?db.bind(null,i):null)}function fb(i,r){if(Cc())return null;W2(i,r,!0)}function uS(){xS(function(){(He&6)!==0?Bn(En,cS):cb()})}function hh(){return Ga===0&&(Ga=i0()),Ga}function hb(i){return i==null||typeof i=="symbol"||typeof i=="boolean"?null:typeof i=="function"?i:Il(""+i)}function pb(i,r){var o=r.ownerDocument.createElement("input");return o.name=r.name,o.value=r.value,i.id&&o.setAttribute("form",i.id),r.parentNode.insertBefore(o,r),i=new FormData(i),o.parentNode.removeChild(o),i}function dS(i,r,o,c,p){if(r==="submit"&&o&&o.stateNode===p){var y=hb((p[tn]||null).action),S=c.submitter;S&&(r=(r=S[tn]||null)?hb(r.formAction):S.getAttribute("formAction"),r!==null&&(y=r,S=null));var M=new Fl("action","action",null,c,p);i.push({event:M,listeners:[{instance:null,listener:function(){if(c.defaultPrevented){if(Ga!==0){var V=S?pb(p,S):new FormData(p);zf(o,{pending:!0,data:V,method:p.method,action:y},null,V)}}else typeof y=="function"&&(M.preventDefault(),V=S?pb(p,S):new FormData(p),zf(o,{pending:!0,data:V,method:p.method,action:y},y,V))},currentTarget:p}]})}}for(var ph=0;ph<Zd.length;ph++){var mh=Zd[ph],fS=mh.toLowerCase(),hS=mh[0].toUpperCase()+mh.slice(1);Un(fS,"on"+hS)}Un(W0,"onAnimationEnd"),Un(K0,"onAnimationIteration"),Un(Y0,"onAnimationStart"),Un("dblclick","onDoubleClick"),Un("focusin","onFocus"),Un("focusout","onBlur"),Un(R8,"onTransitionRun"),Un(O8,"onTransitionStart"),Un(L8,"onTransitionCancel"),Un(X0,"onTransitionEnd"),pr("onMouseEnter",["mouseout","mouseover"]),pr("onMouseLeave",["mouseout","mouseover"]),pr("onPointerEnter",["pointerout","pointerover"]),pr("onPointerLeave",["pointerout","pointerover"]),Ra("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ra("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ra("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ra("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ra("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ra("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),pS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wo));function mb(i,r){r=(r&4)!==0;for(var o=0;o<i.length;o++){var c=i[o],p=c.event;c=c.listeners;e:{var y=void 0;if(r)for(var S=c.length-1;0<=S;S--){var M=c[S],V=M.instance,G=M.currentTarget;if(M=M.listener,V!==y&&p.isPropagationStopped())break e;y=M,p.currentTarget=G;try{y(p)}catch(ie){gc(ie)}p.currentTarget=null,y=V}else for(S=0;S<c.length;S++){if(M=c[S],V=M.instance,G=M.currentTarget,M=M.listener,V!==y&&p.isPropagationStopped())break e;y=M,p.currentTarget=G;try{y(p)}catch(ie){gc(ie)}p.currentTarget=null,y=V}}}}function Le(i,r){var o=r[Cd];o===void 0&&(o=r[Cd]=new Set);var c=i+"__bubble";o.has(c)||(gb(r,i,2,!1),o.add(c))}function gh(i,r,o){var c=0;r&&(c|=4),gb(o,i,c,r)}var Rc="_reactListening"+Math.random().toString(36).slice(2);function bh(i){if(!i[Rc]){i[Rc]=!0,c0.forEach(function(o){o!=="selectionchange"&&(pS.has(o)||gh(o,!1,i),gh(o,!0,i))});var r=i.nodeType===9?i:i.ownerDocument;r===null||r[Rc]||(r[Rc]=!0,gh("selectionchange",!1,r))}}function gb(i,r,o,c){switch(Ib(r)){case 2:var p=$S;break;case 8:p=US;break;default:p=Oh}o=p.bind(null,r,o,i),p=void 0,!Pd||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(p=!0),c?p!==void 0?i.addEventListener(r,o,{capture:!0,passive:p}):i.addEventListener(r,o,!0):p!==void 0?i.addEventListener(r,o,{passive:p}):i.addEventListener(r,o,!1)}function yh(i,r,o,c,p){var y=c;if((r&1)===0&&(r&2)===0&&c!==null)e:for(;;){if(c===null)return;var S=c.tag;if(S===3||S===4){var M=c.stateNode.containerInfo;if(M===p)break;if(S===4)for(S=c.return;S!==null;){var V=S.tag;if((V===3||V===4)&&S.stateNode.containerInfo===p)return;S=S.return}for(;M!==null;){if(S=dr(M),S===null)return;if(V=S.tag,V===5||V===6||V===26||V===27){c=y=S;continue e}M=M.parentNode}}c=c.return}k0(function(){var G=y,ie=Vd(o),re=[];e:{var Y=Z0.get(i);if(Y!==void 0){var Q=Fl,we=i;switch(i){case"keypress":if(Ul(o)===0)break e;case"keydown":case"keyup":Q=l8;break;case"focusin":we="focus",Q=Ud;break;case"focusout":we="blur",Q=Ud;break;case"beforeblur":case"afterblur":Q=Ud;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Q=A0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Q=Xw;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Q=d8;break;case W0:case K0:case Y0:Q=Jw;break;case X0:Q=h8;break;case"scroll":case"scrollend":Q=Kw;break;case"wheel":Q=m8;break;case"copy":case"cut":case"paste":Q=t8;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Q=M0;break;case"toggle":case"beforetoggle":Q=b8}var be=(r&4)!==0,Ke=!be&&(i==="scroll"||i==="scrollend"),H=be?Y!==null?Y+"Capture":null:Y;be=[];for(var I=G,q;I!==null;){var ae=I;if(q=ae.stateNode,ae=ae.tag,ae!==5&&ae!==26&&ae!==27||q===null||H===null||(ae=Bs(I,H),ae!=null&&be.push(So(I,ae,q))),Ke)break;I=I.return}0<be.length&&(Y=new Q(Y,we,null,o,ie),re.push({event:Y,listeners:be}))}}if((r&7)===0){e:{if(Y=i==="mouseover"||i==="pointerover",Q=i==="mouseout"||i==="pointerout",Y&&o!==Nd&&(we=o.relatedTarget||o.fromElement)&&(dr(we)||we[ur]))break e;if((Q||Y)&&(Y=ie.window===ie?ie:(Y=ie.ownerDocument)?Y.defaultView||Y.parentWindow:window,Q?(we=o.relatedTarget||o.toElement,Q=G,we=we?dr(we):null,we!==null&&(Ke=l(we),be=we.tag,we!==Ke||be!==5&&be!==27&&be!==6)&&(we=null)):(Q=null,we=G),Q!==we)){if(be=A0,ae="onMouseLeave",H="onMouseEnter",I="mouse",(i==="pointerout"||i==="pointerover")&&(be=M0,ae="onPointerLeave",H="onPointerEnter",I="pointer"),Ke=Q==null?Y:Ps(Q),q=we==null?Y:Ps(we),Y=new be(ae,I+"leave",Q,o,ie),Y.target=Ke,Y.relatedTarget=q,ae=null,dr(ie)===G&&(be=new be(H,I+"enter",we,o,ie),be.target=q,be.relatedTarget=Ke,ae=be),Ke=ae,Q&&we)t:{for(be=Q,H=we,I=0,q=be;q;q=qr(q))I++;for(q=0,ae=H;ae;ae=qr(ae))q++;for(;0<I-q;)be=qr(be),I--;for(;0<q-I;)H=qr(H),q--;for(;I--;){if(be===H||H!==null&&be===H.alternate)break t;be=qr(be),H=qr(H)}be=null}else be=null;Q!==null&&bb(re,Y,Q,be,!1),we!==null&&Ke!==null&&bb(re,Ke,we,be,!0)}}e:{if(Y=G?Ps(G):window,Q=Y.nodeName&&Y.nodeName.toLowerCase(),Q==="select"||Q==="input"&&Y.type==="file")var he=V0;else if(D0(Y))if(_0)he=C8;else{he=T8;var je=E8}else Q=Y.nodeName,!Q||Q.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?G&&Dd(G.elementType)&&(he=V0):he=A8;if(he&&(he=he(i,G))){N0(re,he,o,ie);break e}je&&je(i,Y,G),i==="focusout"&&G&&Y.type==="number"&&G.memoizedProps.value!=null&&zd(Y,"number",Y.value)}switch(je=G?Ps(G):window,i){case"focusin":(D0(je)||je.contentEditable==="true")&&(wr=je,Kd=G,Ws=null);break;case"focusout":Ws=Kd=wr=null;break;case"mousedown":Yd=!0;break;case"contextmenu":case"mouseup":case"dragend":Yd=!1,q0(re,o,ie);break;case"selectionchange":if(j8)break;case"keydown":case"keyup":q0(re,o,ie)}var ge;if(Fd)e:{switch(i){case"compositionstart":var ye="onCompositionStart";break e;case"compositionend":ye="onCompositionEnd";break e;case"compositionupdate":ye="onCompositionUpdate";break e}ye=void 0}else xr?L0(i,o)&&(ye="onCompositionEnd"):i==="keydown"&&o.keyCode===229&&(ye="onCompositionStart");ye&&(j0&&o.locale!=="ko"&&(xr||ye!=="onCompositionStart"?ye==="onCompositionEnd"&&xr&&(ge=E0()):(Fi=ie,Bd="value"in Fi?Fi.value:Fi.textContent,xr=!0)),je=Oc(G,ye),0<je.length&&(ye=new C0(ye,i,null,o,ie),re.push({event:ye,listeners:je}),ge?ye.data=ge:(ge=z0(o),ge!==null&&(ye.data=ge)))),(ge=v8?x8(i,o):w8(i,o))&&(ye=Oc(G,"onBeforeInput"),0<ye.length&&(je=new C0("onBeforeInput","beforeinput",null,o,ie),re.push({event:je,listeners:ye}),je.data=ge)),dS(re,i,G,o,ie)}mb(re,r)})}function So(i,r,o){return{instance:i,listener:r,currentTarget:o}}function Oc(i,r){for(var o=r+"Capture",c=[];i!==null;){var p=i,y=p.stateNode;if(p=p.tag,p!==5&&p!==26&&p!==27||y===null||(p=Bs(i,o),p!=null&&c.unshift(So(i,p,y)),p=Bs(i,r),p!=null&&c.push(So(i,p,y))),i.tag===3)return c;i=i.return}return[]}function qr(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5&&i.tag!==27);return i||null}function bb(i,r,o,c,p){for(var y=r._reactName,S=[];o!==null&&o!==c;){var M=o,V=M.alternate,G=M.stateNode;if(M=M.tag,V!==null&&V===c)break;M!==5&&M!==26&&M!==27||G===null||(V=G,p?(G=Bs(o,y),G!=null&&S.unshift(So(o,G,V))):p||(G=Bs(o,y),G!=null&&S.push(So(o,G,V)))),o=o.return}S.length!==0&&i.push({event:r,listeners:S})}var mS=/\r\n?/g,gS=/\u0000|\uFFFD/g;function yb(i){return(typeof i=="string"?i:""+i).replace(mS,`
`).replace(gS,"")}function vb(i,r){return r=yb(r),yb(i)===r}function Lc(){}function We(i,r,o,c,p,y){switch(o){case"children":typeof c=="string"?r==="body"||r==="textarea"&&c===""||br(i,c):(typeof c=="number"||typeof c=="bigint")&&r!=="body"&&br(i,""+c);break;case"className":_l(i,"class",c);break;case"tabIndex":_l(i,"tabindex",c);break;case"dir":case"role":case"viewBox":case"width":case"height":_l(i,o,c);break;case"style":w0(i,c,y);break;case"data":if(r!=="object"){_l(i,"data",c);break}case"src":case"href":if(c===""&&(r!=="a"||o!=="href")){i.removeAttribute(o);break}if(c==null||typeof c=="function"||typeof c=="symbol"||typeof c=="boolean"){i.removeAttribute(o);break}c=Il(""+c),i.setAttribute(o,c);break;case"action":case"formAction":if(typeof c=="function"){i.setAttribute(o,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof y=="function"&&(o==="formAction"?(r!=="input"&&We(i,r,"name",p.name,p,null),We(i,r,"formEncType",p.formEncType,p,null),We(i,r,"formMethod",p.formMethod,p,null),We(i,r,"formTarget",p.formTarget,p,null)):(We(i,r,"encType",p.encType,p,null),We(i,r,"method",p.method,p,null),We(i,r,"target",p.target,p,null)));if(c==null||typeof c=="symbol"||typeof c=="boolean"){i.removeAttribute(o);break}c=Il(""+c),i.setAttribute(o,c);break;case"onClick":c!=null&&(i.onclick=Lc);break;case"onScroll":c!=null&&Le("scroll",i);break;case"onScrollEnd":c!=null&&Le("scrollend",i);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(a(61));if(o=c.__html,o!=null){if(p.children!=null)throw Error(a(60));i.innerHTML=o}}break;case"multiple":i.multiple=c&&typeof c!="function"&&typeof c!="symbol";break;case"muted":i.muted=c&&typeof c!="function"&&typeof c!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(c==null||typeof c=="function"||typeof c=="boolean"||typeof c=="symbol"){i.removeAttribute("xlink:href");break}o=Il(""+c),i.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",o);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":c!=null&&typeof c!="function"&&typeof c!="symbol"?i.setAttribute(o,""+c):i.removeAttribute(o);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":c&&typeof c!="function"&&typeof c!="symbol"?i.setAttribute(o,""):i.removeAttribute(o);break;case"capture":case"download":c===!0?i.setAttribute(o,""):c!==!1&&c!=null&&typeof c!="function"&&typeof c!="symbol"?i.setAttribute(o,c):i.removeAttribute(o);break;case"cols":case"rows":case"size":case"span":c!=null&&typeof c!="function"&&typeof c!="symbol"&&!isNaN(c)&&1<=c?i.setAttribute(o,c):i.removeAttribute(o);break;case"rowSpan":case"start":c==null||typeof c=="function"||typeof c=="symbol"||isNaN(c)?i.removeAttribute(o):i.setAttribute(o,c);break;case"popover":Le("beforetoggle",i),Le("toggle",i),Vl(i,"popover",c);break;case"xlinkActuate":vi(i,"http://www.w3.org/1999/xlink","xlink:actuate",c);break;case"xlinkArcrole":vi(i,"http://www.w3.org/1999/xlink","xlink:arcrole",c);break;case"xlinkRole":vi(i,"http://www.w3.org/1999/xlink","xlink:role",c);break;case"xlinkShow":vi(i,"http://www.w3.org/1999/xlink","xlink:show",c);break;case"xlinkTitle":vi(i,"http://www.w3.org/1999/xlink","xlink:title",c);break;case"xlinkType":vi(i,"http://www.w3.org/1999/xlink","xlink:type",c);break;case"xmlBase":vi(i,"http://www.w3.org/XML/1998/namespace","xml:base",c);break;case"xmlLang":vi(i,"http://www.w3.org/XML/1998/namespace","xml:lang",c);break;case"xmlSpace":vi(i,"http://www.w3.org/XML/1998/namespace","xml:space",c);break;case"is":Vl(i,"is",c);break;case"innerText":case"textContent":break;default:(!(2<o.length)||o[0]!=="o"&&o[0]!=="O"||o[1]!=="n"&&o[1]!=="N")&&(o=Gw.get(o)||o,Vl(i,o,c))}}function vh(i,r,o,c,p,y){switch(o){case"style":w0(i,c,y);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(a(61));if(o=c.__html,o!=null){if(p.children!=null)throw Error(a(60));i.innerHTML=o}}break;case"children":typeof c=="string"?br(i,c):(typeof c=="number"||typeof c=="bigint")&&br(i,""+c);break;case"onScroll":c!=null&&Le("scroll",i);break;case"onScrollEnd":c!=null&&Le("scrollend",i);break;case"onClick":c!=null&&(i.onclick=Lc);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!u0.hasOwnProperty(o))e:{if(o[0]==="o"&&o[1]==="n"&&(p=o.endsWith("Capture"),r=o.slice(2,p?o.length-7:void 0),y=i[tn]||null,y=y!=null?y[o]:null,typeof y=="function"&&i.removeEventListener(r,y,p),typeof c=="function")){typeof y!="function"&&y!==null&&(o in i?i[o]=null:i.hasAttribute(o)&&i.removeAttribute(o)),i.addEventListener(r,c,p);break e}o in i?i[o]=c:c===!0?i.setAttribute(o,""):Vl(i,o,c)}}}function Bt(i,r,o){switch(r){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Le("error",i),Le("load",i);var c=!1,p=!1,y;for(y in o)if(o.hasOwnProperty(y)){var S=o[y];if(S!=null)switch(y){case"src":c=!0;break;case"srcSet":p=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,r));default:We(i,r,y,S,o,null)}}p&&We(i,r,"srcSet",o.srcSet,o,null),c&&We(i,r,"src",o.src,o,null);return;case"input":Le("invalid",i);var M=y=S=p=null,V=null,G=null;for(c in o)if(o.hasOwnProperty(c)){var ie=o[c];if(ie!=null)switch(c){case"name":p=ie;break;case"type":S=ie;break;case"checked":V=ie;break;case"defaultChecked":G=ie;break;case"value":y=ie;break;case"defaultValue":M=ie;break;case"children":case"dangerouslySetInnerHTML":if(ie!=null)throw Error(a(137,r));break;default:We(i,r,c,ie,o,null)}}b0(i,y,M,V,G,S,p,!1),Pl(i);return;case"select":Le("invalid",i),c=S=y=null;for(p in o)if(o.hasOwnProperty(p)&&(M=o[p],M!=null))switch(p){case"value":y=M;break;case"defaultValue":S=M;break;case"multiple":c=M;default:We(i,r,p,M,o,null)}r=y,o=S,i.multiple=!!c,r!=null?gr(i,!!c,r,!1):o!=null&&gr(i,!!c,o,!0);return;case"textarea":Le("invalid",i),y=p=c=null;for(S in o)if(o.hasOwnProperty(S)&&(M=o[S],M!=null))switch(S){case"value":c=M;break;case"defaultValue":p=M;break;case"children":y=M;break;case"dangerouslySetInnerHTML":if(M!=null)throw Error(a(91));break;default:We(i,r,S,M,o,null)}v0(i,c,p,y),Pl(i);return;case"option":for(V in o)if(o.hasOwnProperty(V)&&(c=o[V],c!=null))switch(V){case"selected":i.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:We(i,r,V,c,o,null)}return;case"dialog":Le("beforetoggle",i),Le("toggle",i),Le("cancel",i),Le("close",i);break;case"iframe":case"object":Le("load",i);break;case"video":case"audio":for(c=0;c<wo.length;c++)Le(wo[c],i);break;case"image":Le("error",i),Le("load",i);break;case"details":Le("toggle",i);break;case"embed":case"source":case"link":Le("error",i),Le("load",i);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(G in o)if(o.hasOwnProperty(G)&&(c=o[G],c!=null))switch(G){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,r));default:We(i,r,G,c,o,null)}return;default:if(Dd(r)){for(ie in o)o.hasOwnProperty(ie)&&(c=o[ie],c!==void 0&&vh(i,r,ie,c,o,void 0));return}}for(M in o)o.hasOwnProperty(M)&&(c=o[M],c!=null&&We(i,r,M,c,o,null))}function bS(i,r,o,c){switch(r){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var p=null,y=null,S=null,M=null,V=null,G=null,ie=null;for(Q in o){var re=o[Q];if(o.hasOwnProperty(Q)&&re!=null)switch(Q){case"checked":break;case"value":break;case"defaultValue":V=re;default:c.hasOwnProperty(Q)||We(i,r,Q,null,c,re)}}for(var Y in c){var Q=c[Y];if(re=o[Y],c.hasOwnProperty(Y)&&(Q!=null||re!=null))switch(Y){case"type":y=Q;break;case"name":p=Q;break;case"checked":G=Q;break;case"defaultChecked":ie=Q;break;case"value":S=Q;break;case"defaultValue":M=Q;break;case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(a(137,r));break;default:Q!==re&&We(i,r,Y,Q,c,re)}}Ld(i,S,M,V,G,ie,y,p);return;case"select":Q=S=M=Y=null;for(y in o)if(V=o[y],o.hasOwnProperty(y)&&V!=null)switch(y){case"value":break;case"multiple":Q=V;default:c.hasOwnProperty(y)||We(i,r,y,null,c,V)}for(p in c)if(y=c[p],V=o[p],c.hasOwnProperty(p)&&(y!=null||V!=null))switch(p){case"value":Y=y;break;case"defaultValue":M=y;break;case"multiple":S=y;default:y!==V&&We(i,r,p,y,c,V)}r=M,o=S,c=Q,Y!=null?gr(i,!!o,Y,!1):!!c!=!!o&&(r!=null?gr(i,!!o,r,!0):gr(i,!!o,o?[]:"",!1));return;case"textarea":Q=Y=null;for(M in o)if(p=o[M],o.hasOwnProperty(M)&&p!=null&&!c.hasOwnProperty(M))switch(M){case"value":break;case"children":break;default:We(i,r,M,null,c,p)}for(S in c)if(p=c[S],y=o[S],c.hasOwnProperty(S)&&(p!=null||y!=null))switch(S){case"value":Y=p;break;case"defaultValue":Q=p;break;case"children":break;case"dangerouslySetInnerHTML":if(p!=null)throw Error(a(91));break;default:p!==y&&We(i,r,S,p,c,y)}y0(i,Y,Q);return;case"option":for(var we in o)if(Y=o[we],o.hasOwnProperty(we)&&Y!=null&&!c.hasOwnProperty(we))switch(we){case"selected":i.selected=!1;break;default:We(i,r,we,null,c,Y)}for(V in c)if(Y=c[V],Q=o[V],c.hasOwnProperty(V)&&Y!==Q&&(Y!=null||Q!=null))switch(V){case"selected":i.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:We(i,r,V,Y,c,Q)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var be in o)Y=o[be],o.hasOwnProperty(be)&&Y!=null&&!c.hasOwnProperty(be)&&We(i,r,be,null,c,Y);for(G in c)if(Y=c[G],Q=o[G],c.hasOwnProperty(G)&&Y!==Q&&(Y!=null||Q!=null))switch(G){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(a(137,r));break;default:We(i,r,G,Y,c,Q)}return;default:if(Dd(r)){for(var Ke in o)Y=o[Ke],o.hasOwnProperty(Ke)&&Y!==void 0&&!c.hasOwnProperty(Ke)&&vh(i,r,Ke,void 0,c,Y);for(ie in c)Y=c[ie],Q=o[ie],!c.hasOwnProperty(ie)||Y===Q||Y===void 0&&Q===void 0||vh(i,r,ie,Y,c,Q);return}}for(var H in o)Y=o[H],o.hasOwnProperty(H)&&Y!=null&&!c.hasOwnProperty(H)&&We(i,r,H,null,c,Y);for(re in c)Y=c[re],Q=o[re],!c.hasOwnProperty(re)||Y===Q||Y==null&&Q==null||We(i,r,re,Y,c,Q)}var xh=null,wh=null;function zc(i){return i.nodeType===9?i:i.ownerDocument}function xb(i){switch(i){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function wb(i,r){if(i===0)switch(r){case"svg":return 1;case"math":return 2;default:return 0}return i===1&&r==="foreignObject"?0:i}function Sh(i,r){return i==="textarea"||i==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.children=="bigint"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var kh=null;function yS(){var i=window.event;return i&&i.type==="popstate"?i===kh?!1:(kh=i,!0):(kh=null,!1)}var Sb=typeof setTimeout=="function"?setTimeout:void 0,vS=typeof clearTimeout=="function"?clearTimeout:void 0,kb=typeof Promise=="function"?Promise:void 0,xS=typeof queueMicrotask=="function"?queueMicrotask:typeof kb<"u"?function(i){return kb.resolve(null).then(i).catch(wS)}:Sb;function wS(i){setTimeout(function(){throw i})}function sa(i){return i==="head"}function Eb(i,r){var o=r,c=0,p=0;do{var y=o.nextSibling;if(i.removeChild(o),y&&y.nodeType===8)if(o=y.data,o==="/$"){if(0<c&&8>c){o=c;var S=i.ownerDocument;if(o&1&&ko(S.documentElement),o&2&&ko(S.body),o&4)for(o=S.head,ko(o),S=o.firstChild;S;){var M=S.nextSibling,V=S.nodeName;S[_s]||V==="SCRIPT"||V==="STYLE"||V==="LINK"&&S.rel.toLowerCase()==="stylesheet"||o.removeChild(S),S=M}}if(p===0){i.removeChild(y),Oo(r);return}p--}else o==="$"||o==="$?"||o==="$!"?p++:c=o.charCodeAt(0)-48;else c=0;o=y}while(o);Oo(r)}function Eh(i){var r=i.firstChild;for(r&&r.nodeType===10&&(r=r.nextSibling);r;){var o=r;switch(r=r.nextSibling,o.nodeName){case"HTML":case"HEAD":case"BODY":Eh(o),Md(o);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(o.rel.toLowerCase()==="stylesheet")continue}i.removeChild(o)}}function SS(i,r,o,c){for(;i.nodeType===1;){var p=o;if(i.nodeName.toLowerCase()!==r.toLowerCase()){if(!c&&(i.nodeName!=="INPUT"||i.type!=="hidden"))break}else if(c){if(!i[_s])switch(r){case"meta":if(!i.hasAttribute("itemprop"))break;return i;case"link":if(y=i.getAttribute("rel"),y==="stylesheet"&&i.hasAttribute("data-precedence"))break;if(y!==p.rel||i.getAttribute("href")!==(p.href==null||p.href===""?null:p.href)||i.getAttribute("crossorigin")!==(p.crossOrigin==null?null:p.crossOrigin)||i.getAttribute("title")!==(p.title==null?null:p.title))break;return i;case"style":if(i.hasAttribute("data-precedence"))break;return i;case"script":if(y=i.getAttribute("src"),(y!==(p.src==null?null:p.src)||i.getAttribute("type")!==(p.type==null?null:p.type)||i.getAttribute("crossorigin")!==(p.crossOrigin==null?null:p.crossOrigin))&&y&&i.hasAttribute("async")&&!i.hasAttribute("itemprop"))break;return i;default:return i}}else if(r==="input"&&i.type==="hidden"){var y=p.name==null?null:""+p.name;if(p.type==="hidden"&&i.getAttribute("name")===y)return i}else return i;if(i=Fn(i.nextSibling),i===null)break}return null}function kS(i,r,o){if(r==="")return null;for(;i.nodeType!==3;)if((i.nodeType!==1||i.nodeName!=="INPUT"||i.type!=="hidden")&&!o||(i=Fn(i.nextSibling),i===null))return null;return i}function Th(i){return i.data==="$!"||i.data==="$?"&&i.ownerDocument.readyState==="complete"}function ES(i,r){var o=i.ownerDocument;if(i.data!=="$?"||o.readyState==="complete")r();else{var c=function(){r(),o.removeEventListener("DOMContentLoaded",c)};o.addEventListener("DOMContentLoaded",c),i._reactRetry=c}}function Fn(i){for(;i!=null;i=i.nextSibling){var r=i.nodeType;if(r===1||r===3)break;if(r===8){if(r=i.data,r==="$"||r==="$!"||r==="$?"||r==="F!"||r==="F")break;if(r==="/$")return null}}return i}var Ah=null;function Tb(i){i=i.previousSibling;for(var r=0;i;){if(i.nodeType===8){var o=i.data;if(o==="$"||o==="$!"||o==="$?"){if(r===0)return i;r--}else o==="/$"&&r++}i=i.previousSibling}return null}function Ab(i,r,o){switch(r=zc(o),i){case"html":if(i=r.documentElement,!i)throw Error(a(452));return i;case"head":if(i=r.head,!i)throw Error(a(453));return i;case"body":if(i=r.body,!i)throw Error(a(454));return i;default:throw Error(a(451))}}function ko(i){for(var r=i.attributes;r.length;)i.removeAttributeNode(r[0]);Md(i)}var zn=new Map,Cb=new Set;function Dc(i){return typeof i.getRootNode=="function"?i.getRootNode():i.nodeType===9?i:i.ownerDocument}var zi=P.d;P.d={f:TS,r:AS,D:CS,C:MS,L:jS,m:RS,X:LS,S:OS,M:zS};function TS(){var i=zi.f(),r=Tc();return i||r}function AS(i){var r=fr(i);r!==null&&r.tag===5&&r.type==="form"?W1(r):zi.r(i)}var Gr=typeof document>"u"?null:document;function Mb(i,r,o){var c=Gr;if(c&&typeof r=="string"&&r){var p=An(r);p='link[rel="'+i+'"][href="'+p+'"]',typeof o=="string"&&(p+='[crossorigin="'+o+'"]'),Cb.has(p)||(Cb.add(p),i={rel:i,crossOrigin:o,href:r},c.querySelector(p)===null&&(r=c.createElement("link"),Bt(r,"link",i),Rt(r),c.head.appendChild(r)))}}function CS(i){zi.D(i),Mb("dns-prefetch",i,null)}function MS(i,r){zi.C(i,r),Mb("preconnect",i,r)}function jS(i,r,o){zi.L(i,r,o);var c=Gr;if(c&&i&&r){var p='link[rel="preload"][as="'+An(r)+'"]';r==="image"&&o&&o.imageSrcSet?(p+='[imagesrcset="'+An(o.imageSrcSet)+'"]',typeof o.imageSizes=="string"&&(p+='[imagesizes="'+An(o.imageSizes)+'"]')):p+='[href="'+An(i)+'"]';var y=p;switch(r){case"style":y=Wr(i);break;case"script":y=Kr(i)}zn.has(y)||(i=m({rel:"preload",href:r==="image"&&o&&o.imageSrcSet?void 0:i,as:r},o),zn.set(y,i),c.querySelector(p)!==null||r==="style"&&c.querySelector(Eo(y))||r==="script"&&c.querySelector(To(y))||(r=c.createElement("link"),Bt(r,"link",i),Rt(r),c.head.appendChild(r)))}}function RS(i,r){zi.m(i,r);var o=Gr;if(o&&i){var c=r&&typeof r.as=="string"?r.as:"script",p='link[rel="modulepreload"][as="'+An(c)+'"][href="'+An(i)+'"]',y=p;switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":y=Kr(i)}if(!zn.has(y)&&(i=m({rel:"modulepreload",href:i},r),zn.set(y,i),o.querySelector(p)===null)){switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(o.querySelector(To(y)))return}c=o.createElement("link"),Bt(c,"link",i),Rt(c),o.head.appendChild(c)}}}function OS(i,r,o){zi.S(i,r,o);var c=Gr;if(c&&i){var p=hr(c).hoistableStyles,y=Wr(i);r=r||"default";var S=p.get(y);if(!S){var M={loading:0,preload:null};if(S=c.querySelector(Eo(y)))M.loading=5;else{i=m({rel:"stylesheet",href:i,"data-precedence":r},o),(o=zn.get(y))&&Ch(i,o);var V=S=c.createElement("link");Rt(V),Bt(V,"link",i),V._p=new Promise(function(G,ie){V.onload=G,V.onerror=ie}),V.addEventListener("load",function(){M.loading|=1}),V.addEventListener("error",function(){M.loading|=2}),M.loading|=4,Nc(S,r,c)}S={type:"stylesheet",instance:S,count:1,state:M},p.set(y,S)}}}function LS(i,r){zi.X(i,r);var o=Gr;if(o&&i){var c=hr(o).hoistableScripts,p=Kr(i),y=c.get(p);y||(y=o.querySelector(To(p)),y||(i=m({src:i,async:!0},r),(r=zn.get(p))&&Mh(i,r),y=o.createElement("script"),Rt(y),Bt(y,"link",i),o.head.appendChild(y)),y={type:"script",instance:y,count:1,state:null},c.set(p,y))}}function zS(i,r){zi.M(i,r);var o=Gr;if(o&&i){var c=hr(o).hoistableScripts,p=Kr(i),y=c.get(p);y||(y=o.querySelector(To(p)),y||(i=m({src:i,async:!0,type:"module"},r),(r=zn.get(p))&&Mh(i,r),y=o.createElement("script"),Rt(y),Bt(y,"link",i),o.head.appendChild(y)),y={type:"script",instance:y,count:1,state:null},c.set(p,y))}}function jb(i,r,o,c){var p=(p=me.current)?Dc(p):null;if(!p)throw Error(a(446));switch(i){case"meta":case"title":return null;case"style":return typeof o.precedence=="string"&&typeof o.href=="string"?(r=Wr(o.href),o=hr(p).hoistableStyles,c=o.get(r),c||(c={type:"style",instance:null,count:0,state:null},o.set(r,c)),c):{type:"void",instance:null,count:0,state:null};case"link":if(o.rel==="stylesheet"&&typeof o.href=="string"&&typeof o.precedence=="string"){i=Wr(o.href);var y=hr(p).hoistableStyles,S=y.get(i);if(S||(p=p.ownerDocument||p,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},y.set(i,S),(y=p.querySelector(Eo(i)))&&!y._p&&(S.instance=y,S.state.loading=5),zn.has(i)||(o={rel:"preload",as:"style",href:o.href,crossOrigin:o.crossOrigin,integrity:o.integrity,media:o.media,hrefLang:o.hrefLang,referrerPolicy:o.referrerPolicy},zn.set(i,o),y||DS(p,i,o,S.state))),r&&c===null)throw Error(a(528,""));return S}if(r&&c!==null)throw Error(a(529,""));return null;case"script":return r=o.async,o=o.src,typeof o=="string"&&r&&typeof r!="function"&&typeof r!="symbol"?(r=Kr(o),o=hr(p).hoistableScripts,c=o.get(r),c||(c={type:"script",instance:null,count:0,state:null},o.set(r,c)),c):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,i))}}function Wr(i){return'href="'+An(i)+'"'}function Eo(i){return'link[rel="stylesheet"]['+i+"]"}function Rb(i){return m({},i,{"data-precedence":i.precedence,precedence:null})}function DS(i,r,o,c){i.querySelector('link[rel="preload"][as="style"]['+r+"]")?c.loading=1:(r=i.createElement("link"),c.preload=r,r.addEventListener("load",function(){return c.loading|=1}),r.addEventListener("error",function(){return c.loading|=2}),Bt(r,"link",o),Rt(r),i.head.appendChild(r))}function Kr(i){return'[src="'+An(i)+'"]'}function To(i){return"script[async]"+i}function Ob(i,r,o){if(r.count++,r.instance===null)switch(r.type){case"style":var c=i.querySelector('style[data-href~="'+An(o.href)+'"]');if(c)return r.instance=c,Rt(c),c;var p=m({},o,{"data-href":o.href,"data-precedence":o.precedence,href:null,precedence:null});return c=(i.ownerDocument||i).createElement("style"),Rt(c),Bt(c,"style",p),Nc(c,o.precedence,i),r.instance=c;case"stylesheet":p=Wr(o.href);var y=i.querySelector(Eo(p));if(y)return r.state.loading|=4,r.instance=y,Rt(y),y;c=Rb(o),(p=zn.get(p))&&Ch(c,p),y=(i.ownerDocument||i).createElement("link"),Rt(y);var S=y;return S._p=new Promise(function(M,V){S.onload=M,S.onerror=V}),Bt(y,"link",c),r.state.loading|=4,Nc(y,o.precedence,i),r.instance=y;case"script":return y=Kr(o.src),(p=i.querySelector(To(y)))?(r.instance=p,Rt(p),p):(c=o,(p=zn.get(y))&&(c=m({},o),Mh(c,p)),i=i.ownerDocument||i,p=i.createElement("script"),Rt(p),Bt(p,"link",c),i.head.appendChild(p),r.instance=p);case"void":return null;default:throw Error(a(443,r.type))}else r.type==="stylesheet"&&(r.state.loading&4)===0&&(c=r.instance,r.state.loading|=4,Nc(c,o.precedence,i));return r.instance}function Nc(i,r,o){for(var c=o.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),p=c.length?c[c.length-1]:null,y=p,S=0;S<c.length;S++){var M=c[S];if(M.dataset.precedence===r)y=M;else if(y!==p)break}y?y.parentNode.insertBefore(i,y.nextSibling):(r=o.nodeType===9?o.head:o,r.insertBefore(i,r.firstChild))}function Ch(i,r){i.crossOrigin==null&&(i.crossOrigin=r.crossOrigin),i.referrerPolicy==null&&(i.referrerPolicy=r.referrerPolicy),i.title==null&&(i.title=r.title)}function Mh(i,r){i.crossOrigin==null&&(i.crossOrigin=r.crossOrigin),i.referrerPolicy==null&&(i.referrerPolicy=r.referrerPolicy),i.integrity==null&&(i.integrity=r.integrity)}var Vc=null;function Lb(i,r,o){if(Vc===null){var c=new Map,p=Vc=new Map;p.set(o,c)}else p=Vc,c=p.get(o),c||(c=new Map,p.set(o,c));if(c.has(i))return c;for(c.set(i,null),o=o.getElementsByTagName(i),p=0;p<o.length;p++){var y=o[p];if(!(y[_s]||y[qt]||i==="link"&&y.getAttribute("rel")==="stylesheet")&&y.namespaceURI!=="http://www.w3.org/2000/svg"){var S=y.getAttribute(r)||"";S=i+S;var M=c.get(S);M?M.push(y):c.set(S,[y])}}return c}function zb(i,r,o){i=i.ownerDocument||i,i.head.insertBefore(o,r==="title"?i.querySelector("head > title"):null)}function NS(i,r,o){if(o===1||r.itemProp!=null)return!1;switch(i){case"meta":case"title":return!0;case"style":if(typeof r.precedence!="string"||typeof r.href!="string"||r.href==="")break;return!0;case"link":if(typeof r.rel!="string"||typeof r.href!="string"||r.href===""||r.onLoad||r.onError)break;switch(r.rel){case"stylesheet":return i=r.disabled,typeof r.precedence=="string"&&i==null;default:return!0}case"script":if(r.async&&typeof r.async!="function"&&typeof r.async!="symbol"&&!r.onLoad&&!r.onError&&r.src&&typeof r.src=="string")return!0}return!1}function Db(i){return!(i.type==="stylesheet"&&(i.state.loading&3)===0)}var Ao=null;function VS(){}function _S(i,r,o){if(Ao===null)throw Error(a(475));var c=Ao;if(r.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var p=Wr(o.href),y=i.querySelector(Eo(p));if(y){i=y._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(c.count++,c=_c.bind(c),i.then(c,c)),r.state.loading|=4,r.instance=y,Rt(y);return}y=i.ownerDocument||i,o=Rb(o),(p=zn.get(p))&&Ch(o,p),y=y.createElement("link"),Rt(y);var S=y;S._p=new Promise(function(M,V){S.onload=M,S.onerror=V}),Bt(y,"link",o),r.instance=y}c.stylesheets===null&&(c.stylesheets=new Map),c.stylesheets.set(r,i),(i=r.state.preload)&&(r.state.loading&3)===0&&(c.count++,r=_c.bind(c),i.addEventListener("load",r),i.addEventListener("error",r))}}function PS(){if(Ao===null)throw Error(a(475));var i=Ao;return i.stylesheets&&i.count===0&&jh(i,i.stylesheets),0<i.count?function(r){var o=setTimeout(function(){if(i.stylesheets&&jh(i,i.stylesheets),i.unsuspend){var c=i.unsuspend;i.unsuspend=null,c()}},6e4);return i.unsuspend=r,function(){i.unsuspend=null,clearTimeout(o)}}:null}function _c(){if(this.count--,this.count===0){if(this.stylesheets)jh(this,this.stylesheets);else if(this.unsuspend){var i=this.unsuspend;this.unsuspend=null,i()}}}var Pc=null;function jh(i,r){i.stylesheets=null,i.unsuspend!==null&&(i.count++,Pc=new Map,r.forEach(BS,i),Pc=null,_c.call(i))}function BS(i,r){if(!(r.state.loading&4)){var o=Pc.get(i);if(o)var c=o.get(null);else{o=new Map,Pc.set(i,o);for(var p=i.querySelectorAll("link[data-precedence],style[data-precedence]"),y=0;y<p.length;y++){var S=p[y];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(o.set(S.dataset.precedence,S),c=S)}c&&o.set(null,c)}p=r.instance,S=p.getAttribute("data-precedence"),y=o.get(S)||c,y===c&&o.set(null,p),o.set(S,p),this.count++,c=_c.bind(this),p.addEventListener("load",c),p.addEventListener("error",c),y?y.parentNode.insertBefore(p,y.nextSibling):(i=i.nodeType===9?i.head:i,i.insertBefore(p,i.firstChild)),r.state.loading|=4}}var Co={$$typeof:j,Provider:null,Consumer:null,_currentValue:B,_currentValue2:B,_threadCount:0};function IS(i,r,o,c,p,y,S,M){this.tag=1,this.containerInfo=i,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ed(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ed(0),this.hiddenUpdates=Ed(null),this.identifierPrefix=c,this.onUncaughtError=p,this.onCaughtError=y,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=M,this.incompleteTransitions=new Map}function Nb(i,r,o,c,p,y,S,M,V,G,ie,re){return i=new IS(i,r,o,S,M,V,G,re),r=1,y===!0&&(r|=24),y=pn(3,null,null,r),i.current=y,y.stateNode=i,r=uf(),r.refCount++,i.pooledCache=r,r.refCount++,y.memoizedState={element:c,isDehydrated:o,cache:r},pf(y),i}function Vb(i){return i?(i=Tr,i):Tr}function _b(i,r,o,c,p,y){p=Vb(p),c.context===null?c.context=p:c.pendingContext=p,c=Wi(r),c.payload={element:o},y=y===void 0?null:y,y!==null&&(c.callback=y),o=Ki(i,c,r),o!==null&&(vn(o,i,r),no(o,i,r))}function Pb(i,r){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var o=i.retryLane;i.retryLane=o!==0&&o<r?o:r}}function Rh(i,r){Pb(i,r),(i=i.alternate)&&Pb(i,r)}function Bb(i){if(i.tag===13){var r=Er(i,67108864);r!==null&&vn(r,i,67108864),Rh(i,67108864)}}var Bc=!0;function $S(i,r,o,c){var p=O.T;O.T=null;var y=P.p;try{P.p=2,Oh(i,r,o,c)}finally{P.p=y,O.T=p}}function US(i,r,o,c){var p=O.T;O.T=null;var y=P.p;try{P.p=8,Oh(i,r,o,c)}finally{P.p=y,O.T=p}}function Oh(i,r,o,c){if(Bc){var p=Lh(c);if(p===null)yh(i,r,c,Ic,o),$b(i,c);else if(FS(p,i,r,o,c))c.stopPropagation();else if($b(i,c),r&4&&-1<HS.indexOf(i)){for(;p!==null;){var y=fr(p);if(y!==null)switch(y.tag){case 3:if(y=y.stateNode,y.current.memoizedState.isDehydrated){var S=ja(y.pendingLanes);if(S!==0){var M=y;for(M.pendingLanes|=2,M.entangledLanes|=2;S;){var V=1<<31-fn(S);M.entanglements[1]|=V,S&=~V}ci(y),(He&6)===0&&(kc=Je()+500,xo(0))}}break;case 13:M=Er(y,2),M!==null&&vn(M,y,2),Tc(),Rh(y,2)}if(y=Lh(c),y===null&&yh(i,r,c,Ic,o),y===p)break;p=y}p!==null&&c.stopPropagation()}else yh(i,r,c,null,o)}}function Lh(i){return i=Vd(i),zh(i)}var Ic=null;function zh(i){if(Ic=null,i=dr(i),i!==null){var r=l(i);if(r===null)i=null;else{var o=r.tag;if(o===13){if(i=u(r),i!==null)return i;i=null}else if(o===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;i=null}else r!==i&&(i=null)}}return Ic=i,null}function Ib(i){switch(i){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(In()){case En:return 2;case $n:return 8;case Ee:case lt:return 32;case dn:return 268435456;default:return 32}default:return 32}}var Dh=!1,oa=null,la=null,ca=null,Mo=new Map,jo=new Map,ua=[],HS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function $b(i,r){switch(i){case"focusin":case"focusout":oa=null;break;case"dragenter":case"dragleave":la=null;break;case"mouseover":case"mouseout":ca=null;break;case"pointerover":case"pointerout":Mo.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":jo.delete(r.pointerId)}}function Ro(i,r,o,c,p,y){return i===null||i.nativeEvent!==y?(i={blockedOn:r,domEventName:o,eventSystemFlags:c,nativeEvent:y,targetContainers:[p]},r!==null&&(r=fr(r),r!==null&&Bb(r)),i):(i.eventSystemFlags|=c,r=i.targetContainers,p!==null&&r.indexOf(p)===-1&&r.push(p),i)}function FS(i,r,o,c,p){switch(r){case"focusin":return oa=Ro(oa,i,r,o,c,p),!0;case"dragenter":return la=Ro(la,i,r,o,c,p),!0;case"mouseover":return ca=Ro(ca,i,r,o,c,p),!0;case"pointerover":var y=p.pointerId;return Mo.set(y,Ro(Mo.get(y)||null,i,r,o,c,p)),!0;case"gotpointercapture":return y=p.pointerId,jo.set(y,Ro(jo.get(y)||null,i,r,o,c,p)),!0}return!1}function Ub(i){var r=dr(i.target);if(r!==null){var o=l(r);if(o!==null){if(r=o.tag,r===13){if(r=u(o),r!==null){i.blockedOn=r,_w(i.priority,function(){if(o.tag===13){var c=yn();c=Td(c);var p=Er(o,c);p!==null&&vn(p,o,c),Rh(o,c)}});return}}else if(r===3&&o.stateNode.current.memoizedState.isDehydrated){i.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}i.blockedOn=null}function $c(i){if(i.blockedOn!==null)return!1;for(var r=i.targetContainers;0<r.length;){var o=Lh(i.nativeEvent);if(o===null){o=i.nativeEvent;var c=new o.constructor(o.type,o);Nd=c,o.target.dispatchEvent(c),Nd=null}else return r=fr(o),r!==null&&Bb(r),i.blockedOn=o,!1;r.shift()}return!0}function Hb(i,r,o){$c(i)&&o.delete(r)}function qS(){Dh=!1,oa!==null&&$c(oa)&&(oa=null),la!==null&&$c(la)&&(la=null),ca!==null&&$c(ca)&&(ca=null),Mo.forEach(Hb),jo.forEach(Hb)}function Uc(i,r){i.blockedOn===r&&(i.blockedOn=null,Dh||(Dh=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,qS)))}var Hc=null;function Fb(i){Hc!==i&&(Hc=i,e.unstable_scheduleCallback(e.unstable_NormalPriority,function(){Hc===i&&(Hc=null);for(var r=0;r<i.length;r+=3){var o=i[r],c=i[r+1],p=i[r+2];if(typeof c!="function"){if(zh(c||o)===null)continue;break}var y=fr(o);y!==null&&(i.splice(r,3),r-=3,zf(y,{pending:!0,data:p,method:o.method,action:c},c,p))}}))}function Oo(i){function r(V){return Uc(V,i)}oa!==null&&Uc(oa,i),la!==null&&Uc(la,i),ca!==null&&Uc(ca,i),Mo.forEach(r),jo.forEach(r);for(var o=0;o<ua.length;o++){var c=ua[o];c.blockedOn===i&&(c.blockedOn=null)}for(;0<ua.length&&(o=ua[0],o.blockedOn===null);)Ub(o),o.blockedOn===null&&ua.shift();if(o=(i.ownerDocument||i).$$reactFormReplay,o!=null)for(c=0;c<o.length;c+=3){var p=o[c],y=o[c+1],S=p[tn]||null;if(typeof y=="function")S||Fb(o);else if(S){var M=null;if(y&&y.hasAttribute("formAction")){if(p=y,S=y[tn]||null)M=S.formAction;else if(zh(p)!==null)continue}else M=S.action;typeof M=="function"?o[c+1]=M:(o.splice(c,3),c-=3),Fb(o)}}}function Nh(i){this._internalRoot=i}Fc.prototype.render=Nh.prototype.render=function(i){var r=this._internalRoot;if(r===null)throw Error(a(409));var o=r.current,c=yn();_b(o,c,i,r,null,null)},Fc.prototype.unmount=Nh.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var r=i.containerInfo;_b(i.current,2,null,i,null,null),Tc(),r[ur]=null}};function Fc(i){this._internalRoot=i}Fc.prototype.unstable_scheduleHydration=function(i){if(i){var r=o0();i={blockedOn:null,target:i,priority:r};for(var o=0;o<ua.length&&r!==0&&r<ua[o].priority;o++);ua.splice(o,0,i),o===0&&Ub(i)}};var qb=t.version;if(qb!=="19.1.1")throw Error(a(527,qb,"19.1.1"));P.findDOMNode=function(i){var r=i._reactInternals;if(r===void 0)throw typeof i.render=="function"?Error(a(188)):(i=Object.keys(i).join(","),Error(a(268,i)));return i=d(r),i=i!==null?h(i):null,i=i===null?null:i.stateNode,i};var GS={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var qc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!qc.isDisabled&&qc.supportsFiber)try{Ma=qc.inject(GS),Xt=qc}catch{}}return zo.createRoot=function(i,r){if(!s(i))throw Error(a(299));var o=!1,c="",p=o2,y=l2,S=c2,M=null;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(c=r.identifierPrefix),r.onUncaughtError!==void 0&&(p=r.onUncaughtError),r.onCaughtError!==void 0&&(y=r.onCaughtError),r.onRecoverableError!==void 0&&(S=r.onRecoverableError),r.unstable_transitionCallbacks!==void 0&&(M=r.unstable_transitionCallbacks)),r=Nb(i,1,!1,null,null,o,c,p,y,S,M,null),i[ur]=r.current,bh(i),new Nh(r)},zo.hydrateRoot=function(i,r,o){if(!s(i))throw Error(a(299));var c=!1,p="",y=o2,S=l2,M=c2,V=null,G=null;return o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(p=o.identifierPrefix),o.onUncaughtError!==void 0&&(y=o.onUncaughtError),o.onCaughtError!==void 0&&(S=o.onCaughtError),o.onRecoverableError!==void 0&&(M=o.onRecoverableError),o.unstable_transitionCallbacks!==void 0&&(V=o.unstable_transitionCallbacks),o.formState!==void 0&&(G=o.formState)),r=Nb(i,1,!0,r,o??null,c,p,y,S,M,V,G),r.context=Vb(null),o=r.current,c=yn(),c=Td(c),p=Wi(c),p.callback=null,Ki(o,p,c),o=c,r.current.lanes=o,Vs(r,o),ci(r),i[ur]=r.current,bh(i),new Fc(r)},zo.version="19.1.1",zo}var ty;function n9(){if(ty)return _h.exports;ty=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(t){console.error(t)}}return e(),_h.exports=t9(),_h.exports}var i9=n9();const a9=w4(i9);var E=$m();const Ne=w4(E),ny=KS({__proto__:null,default:Ne},[E]);/**
 * react-router v7.18.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Um=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,k4=/^[\\/]{2}/;function r9(e,t){return t+e.replace(/\\/g,"/")}var iy="popstate";function ay(e){return typeof e=="object"&&e!=null&&"pathname"in e&&"search"in e&&"hash"in e&&"state"in e&&"key"in e}function s9(e={}){function t(a,s){var h;let l=(h=s.state)==null?void 0:h.masked,{pathname:u,search:f,hash:d}=l||a.location;return $p("",{pathname:u,search:f,hash:d},s.state&&s.state.usr||null,s.state&&s.state.key||"default",l?{pathname:a.location.pathname,search:a.location.search,hash:a.location.hash}:void 0)}function n(a,s){return typeof s=="string"?s:rl(s)}return l9(t,n,null,e)}function at(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Jn(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function o9(){return Math.random().toString(36).substring(2,10)}function ry(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function $p(e,t,n=null,a,s){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof t=="string"?ks(t):t,state:n,key:t&&t.key||a||o9(),mask:s}}function rl({pathname:e="/",search:t="",hash:n=""}){return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function ks(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let a=e.indexOf("?");a>=0&&(t.search=e.substring(a),e=e.substring(0,a)),e&&(t.pathname=e)}return t}function l9(e,t,n,a={}){let{window:s=document.defaultView,v5Compat:l=!1}=a,u=s.history,f="POP",d=null,h=m();h==null&&(h=0,u.replaceState({...u.state,idx:h},""));function m(){return(u.state||{idx:null}).idx}function g(){f="POP";let T=m(),C=T==null?null:T-h;h=T,d&&d({action:f,location:k.location,delta:C})}function v(T,C){f="PUSH";let A=ay(T)?T:$p(k.location,T,C);h=m()+1;let j=ry(A,h),D=k.createHref(A.mask||A);try{u.pushState(j,"",D)}catch(R){if(R instanceof DOMException&&R.name==="DataCloneError")throw R;s.location.assign(D)}l&&d&&d({action:f,location:k.location,delta:1})}function x(T,C){f="REPLACE";let A=ay(T)?T:$p(k.location,T,C);h=m();let j=ry(A,h),D=k.createHref(A.mask||A);u.replaceState(j,"",D),l&&d&&d({action:f,location:k.location,delta:0})}function w(T){return c9(s,T)}let k={get action(){return f},get location(){return e(s,u)},listen(T){if(d)throw new Error("A history only accepts one active listener");return s.addEventListener(iy,g),d=T,()=>{s.removeEventListener(iy,g),d=null}},createHref(T){return t(s,T)},createURL:w,encodeLocation(T){let C=w(T);return{pathname:C.pathname,search:C.search,hash:C.hash}},push:v,replace:x,go(T){return u.go(T)}};return k}function c9(e,t,n=!1){let a="http://localhost";e&&(a=e.location.origin!=="null"?e.location.origin:e.location.href),at(a,"No window.location.(origin|href) available to create URL");let s=typeof t=="string"?t:rl(t);return s=s.replace(/ $/,"%20"),!n&&k4.test(s)&&(s=a+s),new URL(s,a)}function E4(e,t,n="/"){return u9(e,t,n,!1)}function u9(e,t,n,a,s){let l=typeof t=="string"?ks(t):t,u=Bi(l.pathname||"/",n);if(u==null)return null;let f=d9(e),d=null,h=S9(u);for(let m=0;d==null&&m<f.length;++m)d=w9(f[m],h,a);return d}function d9(e){let t=T4(e);return f9(t),t}function T4(e,t=[],n=[],a="",s=!1){let l=(u,f,d=s,h)=>{let m={relativePath:h===void 0?u.path||"":h,caseSensitive:u.caseSensitive===!0,childrenIndex:f,route:u};if(m.relativePath.startsWith("/")){if(!m.relativePath.startsWith(a)&&d)return;at(m.relativePath.startsWith(a),`Absolute route path "${m.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),m.relativePath=m.relativePath.slice(a.length)}let g=Xn([a,m.relativePath]),v=n.concat(m);u.children&&u.children.length>0&&(at(u.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),T4(u.children,t,v,g,d)),!(u.path==null&&!u.index)&&t.push({path:g,score:v9(g,u.index),routesMeta:v.map((x,w)=>{let[k,T]=M4(x.relativePath,x.caseSensitive,w===v.length-1);return{...x,matcher:k,compiledParams:T}})})};return e.forEach((u,f)=>{var d;if(u.path===""||!((d=u.path)!=null&&d.includes("?")))l(u,f);else for(let h of A4(u.path))l(u,f,!0,h)}),t}function A4(e){let t=e.split("/");if(t.length===0)return[];let[n,...a]=t,s=n.endsWith("?"),l=n.replace(/\?$/,"");if(a.length===0)return s?[l,""]:[l];let u=A4(a.join("/")),f=[];return f.push(...u.map(d=>d===""?l:[l,d].join("/"))),s&&f.push(...u),f.map(d=>e.startsWith("/")&&d===""?"/":d)}function f9(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:x9(t.routesMeta.map(a=>a.childrenIndex),n.routesMeta.map(a=>a.childrenIndex)))}var h9=/^:[\w-]+$/,p9=3,m9=2,g9=1,b9=10,y9=-2,sy=e=>e==="*";function v9(e,t){let n=e.split("/"),a=n.length;return n.some(sy)&&(a+=y9),t&&(a+=m9),n.filter(s=>!sy(s)).reduce((s,l)=>s+(h9.test(l)?p9:l===""?g9:b9),a)}function x9(e,t){return e.length===t.length&&e.slice(0,-1).every((a,s)=>a===t[s])?e[e.length-1]-t[t.length-1]:0}function w9(e,t,n=!1){let{routesMeta:a}=e,s={},l="/",u=[];for(let f=0;f<a.length;++f){let d=a[f],h=f===a.length-1,m=l==="/"?t:t.slice(l.length)||"/",g={path:d.relativePath,caseSensitive:d.caseSensitive,end:h},v=d.matcher&&d.compiledParams?C4(g,m,d.matcher,d.compiledParams):Mu(g,m),x=d.route;if(!v&&h&&n&&!a[a.length-1].route.index&&(v=Mu({path:d.relativePath,caseSensitive:d.caseSensitive,end:!1},m)),!v)return null;Object.assign(s,v.params),u.push({params:s,pathname:Xn([l,v.pathname]),pathnameBase:T9(Xn([l,v.pathnameBase])),route:x}),v.pathnameBase!=="/"&&(l=Xn([l,v.pathnameBase]))}return u}function Mu(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,a]=M4(e.path,e.caseSensitive,e.end);return C4(e,t,n,a)}function C4(e,t,n,a){let s=t.match(n);if(!s)return null;let l=s[0],u=l.replace(/(.)\/+$/,"$1"),f=s.slice(1);return{params:a.reduce((h,{paramName:m,isOptional:g},v)=>{if(m==="*"){let w=f[v]||"";u=l.slice(0,l.length-w.length).replace(/(.)\/+$/,"$1")}const x=f[v];return g&&!x?h[m]=void 0:h[m]=(x||"").replace(/%2F/g,"/"),h},{}),pathname:l,pathnameBase:u,pattern:e}}function M4(e,t=!1,n=!0){Jn(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let a=[],s="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,f,d,h,m)=>{if(a.push({paramName:f,isOptional:d!=null}),d){let g=m.charAt(h+u.length);return g&&g!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return e.endsWith("*")?(a.push({paramName:"*"}),s+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?s+="\\/*$":e!==""&&e!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,t?void 0:"i"),a]}function S9(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Jn(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Bi(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,a=e.charAt(n);return a&&a!=="/"?null:e.slice(n)||"/"}function k9(e,t="/"){let{pathname:n,search:a="",hash:s=""}=typeof e=="string"?ks(e):e,l;return n?(n=j4(n),n.startsWith("/")?l=oy(n.substring(1),"/"):l=oy(n,t)):l=t,{pathname:l,search:A9(a),hash:C9(s)}}function oy(e,t){let n=ju(t).split("/");return e.split("/").forEach(s=>{s===".."?n.length>1&&n.pop():s!=="."&&n.push(s)}),n.length>1?n.join("/"):"/"}function Uh(e,t,n,a){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function E9(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function Hm(e){let t=E9(e);return t.map((n,a)=>a===t.length-1?n.pathname:n.pathnameBase)}function Ju(e,t,n,a=!1){let s;typeof e=="string"?s=ks(e):(s={...e},at(!s.pathname||!s.pathname.includes("?"),Uh("?","pathname","search",s)),at(!s.pathname||!s.pathname.includes("#"),Uh("#","pathname","hash",s)),at(!s.search||!s.search.includes("#"),Uh("#","search","hash",s)));let l=e===""||s.pathname==="",u=l?"/":s.pathname,f;if(u==null)f=n;else{let g=t.length-1;if(!a&&u.startsWith("..")){let v=u.split("/");for(;v[0]==="..";)v.shift(),g-=1;s.pathname=v.join("/")}f=g>=0?t[g]:"/"}let d=k9(s,f),h=u&&u!=="/"&&u.endsWith("/"),m=(l||u===".")&&n.endsWith("/");return!d.pathname.endsWith("/")&&(h||m)&&(d.pathname+="/"),d}var j4=e=>e.replace(/[\\/]{2,}/g,"/"),Xn=e=>j4(e.join("/")),ju=e=>e.replace(/\/+$/,""),T9=e=>ju(e).replace(/^\/*/,"/"),A9=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,C9=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e,M9=class{constructor(e,t,n,a=!1){this.status=e,this.statusText=t||"",this.internal=a,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function j9(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}function R9(e){let t=e.map(n=>n.route.path).filter(Boolean);return Xn(t)||"/"}var R4=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function O4(e,t){let n=e;if(typeof n!="string"||!Um.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let a=n,s=!1;if(R4)try{let l=new URL(window.location.href),u=k4.test(n)?new URL(r9(n,l.protocol)):new URL(n),f=Bi(u.pathname,t);u.origin===l.origin&&f!=null?n=f+u.search+u.hash:s=!0}catch{Jn(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:a,isExternal:s,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var L4=["POST","PUT","PATCH","DELETE"];new Set(L4);var O9=["GET",...L4];new Set(O9);var L9=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function z9(e){try{return L9.includes(new URL(e).protocol)}catch{return!1}}var Es=E.createContext(null);Es.displayName="DataRouter";var ed=E.createContext(null);ed.displayName="DataRouterState";var z4=E.createContext(!1);function D9(){return E.useContext(z4)}var D4=E.createContext({isTransitioning:!1});D4.displayName="ViewTransition";var N9=E.createContext(new Map);N9.displayName="Fetchers";var V9=E.createContext(null);V9.displayName="Await";var Sn=E.createContext(null);Sn.displayName="Navigation";var xl=E.createContext(null);xl.displayName="Location";var ii=E.createContext({outlet:null,matches:[],isDataRoute:!1});ii.displayName="Route";var Fm=E.createContext(null);Fm.displayName="RouteError";var N4="REACT_ROUTER_ERROR",_9="REDIRECT",P9="ROUTE_ERROR_RESPONSE";function B9(e){if(e.startsWith(`${N4}:${_9}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t=="object"&&t&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.location=="string"&&typeof t.reloadDocument=="boolean"&&typeof t.replace=="boolean")return t}catch{}}function I9(e){if(e.startsWith(`${N4}:${P9}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t=="object"&&t&&typeof t.status=="number"&&typeof t.statusText=="string")return new M9(t.status,t.statusText,t.data)}catch{}}function $9(e,{relative:t}={}){at(Ts(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:a}=E.useContext(Sn),{hash:s,pathname:l,search:u}=wl(e,{relative:t}),f=l;return n!=="/"&&(f=l==="/"?n:Xn([n,l])),a.createHref({pathname:f,search:u,hash:s})}function Ts(){return E.useContext(xl)!=null}function kn(){return at(Ts(),"useLocation() may be used only in the context of a <Router> component."),E.useContext(xl).location}var V4="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function _4(e){E.useContext(Sn).static||E.useLayoutEffect(e)}function P4(){let{isDataRoute:e}=E.useContext(ii);return e?n7():U9()}function U9(){at(Ts(),"useNavigate() may be used only in the context of a <Router> component.");let e=E.useContext(Es),{basename:t,navigator:n}=E.useContext(Sn),{matches:a}=E.useContext(ii),{pathname:s}=kn(),l=JSON.stringify(Hm(a)),u=E.useRef(!1);return _4(()=>{u.current=!0}),E.useCallback((d,h={})=>{if(Jn(u.current,V4),!u.current)return;if(typeof d=="number"){n.go(d);return}let m=Ju(d,JSON.parse(l),s,h.relative==="path");e==null&&t!=="/"&&(m.pathname=m.pathname==="/"?t:Xn([t,m.pathname])),(h.replace?n.replace:n.push)(m,h.state,h)},[t,n,l,s,e])}var H9=E.createContext(null);function F9(e){let t=E.useContext(ii).outlet;return E.useMemo(()=>t&&E.createElement(H9.Provider,{value:e},t),[t,e])}function wl(e,{relative:t}={}){let{matches:n}=E.useContext(ii),{pathname:a}=kn(),s=JSON.stringify(Hm(n));return E.useMemo(()=>Ju(e,JSON.parse(s),a,t==="path"),[e,s,a,t])}function q9(e,t){return B4(e,t)}function B4(e,t,n){var T;at(Ts(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:a}=E.useContext(Sn),{matches:s}=E.useContext(ii),l=s[s.length-1],u=l?l.params:{},f=l?l.pathname:"/",d=l?l.pathnameBase:"/",h=l&&l.route;{let C=h&&h.path||"";$4(f,!h||C.endsWith("*")||C.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${f}" (under <Route path="${C}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${C}"> to <Route path="${C==="/"?"*":`${C}/*`}">.`)}let m=kn(),g;if(t){let C=typeof t=="string"?ks(t):t;at(d==="/"||((T=C.pathname)==null?void 0:T.startsWith(d)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${d}" but pathname "${C.pathname}" was given in the \`location\` prop.`),g=C}else g=m;let v=g.pathname||"/",x=v;if(d!=="/"){let C=d.replace(/^\//,"").split("/");x="/"+v.replace(/^\//,"").split("/").slice(C.length).join("/")}let w=n&&n.state.matches.length?n.state.matches.map(C=>Object.assign(C,{route:n.manifest[C.route.id]||C.route})):E4(e,{pathname:x});Jn(h||w!=null,`No routes matched location "${g.pathname}${g.search}${g.hash}" `),Jn(w==null||w[w.length-1].route.element!==void 0||w[w.length-1].route.Component!==void 0||w[w.length-1].route.lazy!==void 0,`Matched leaf route at location "${g.pathname}${g.search}${g.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let k=X9(w&&w.map(C=>Object.assign({},C,{params:Object.assign({},u,C.params),pathname:Xn([d,a.encodeLocation?a.encodeLocation(C.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:C.pathname]),pathnameBase:C.pathnameBase==="/"?d:Xn([d,a.encodeLocation?a.encodeLocation(C.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:C.pathnameBase])})),s,n);return t&&k?E.createElement(xl.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...g},navigationType:"POP"}},k):k}function G9(){let e=t7(),t=j9(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,a="rgba(200,200,200, 0.5)",s={padding:"0.5rem",backgroundColor:a},l={padding:"2px 4px",backgroundColor:a},u=null;return console.error("Error handled by React Router default ErrorBoundary:",e),u=E.createElement(E.Fragment,null,E.createElement("p",null,"💿 Hey developer 👋"),E.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",E.createElement("code",{style:l},"ErrorBoundary")," or"," ",E.createElement("code",{style:l},"errorElement")," prop on your route.")),E.createElement(E.Fragment,null,E.createElement("h2",null,"Unexpected Application Error!"),E.createElement("h3",{style:{fontStyle:"italic"}},t),n?E.createElement("pre",{style:s},n):null,u)}var W9=E.createElement(G9,null),I4=class extends E.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error("React Router caught the following error during render",e)}render(){let e=this.state.error;if(this.context&&typeof e=="object"&&e&&"digest"in e&&typeof e.digest=="string"){const n=I9(e.digest);n&&(e=n)}let t=e!==void 0?E.createElement(ii.Provider,{value:this.props.routeContext},E.createElement(Fm.Provider,{value:e,children:this.props.component})):this.props.children;return this.context?E.createElement(K9,{error:e},t):t}};I4.contextType=z4;var Hh=new WeakMap;function K9({children:e,error:t}){let{basename:n}=E.useContext(Sn);if(typeof t=="object"&&t&&"digest"in t&&typeof t.digest=="string"){let a=B9(t.digest);if(a){let s=Hh.get(t);if(s)throw s;let l=O4(a.location,n),u=l.absoluteURL||l.to;if(z9(u))throw new Error("Invalid redirect location");if(R4&&!Hh.get(t))if(l.isExternal||a.reloadDocument)window.location.href=u;else{const f=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(l.to,{replace:a.replace}));throw Hh.set(t,f),f}return E.createElement("meta",{httpEquiv:"refresh",content:`0;url=${u}`})}}return e}function Y9({routeContext:e,match:t,children:n}){let a=E.useContext(Es);return a&&a.static&&a.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=t.route.id),E.createElement(ii.Provider,{value:e},n)}function X9(e,t=[],n){let a=n==null?void 0:n.state;if(e==null){if(!a)return null;if(a.errors)e=a.matches;else if(t.length===0&&!a.initialized&&a.matches.length>0)e=a.matches;else return null}let s=e,l=a==null?void 0:a.errors;if(l!=null){let m=s.findIndex(g=>g.route.id&&(l==null?void 0:l[g.route.id])!==void 0);at(m>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(l).join(",")}`),s=s.slice(0,Math.min(s.length,m+1))}let u=!1,f=-1;if(n&&a){u=a.renderFallback;for(let m=0;m<s.length;m++){let g=s[m];if((g.route.HydrateFallback||g.route.hydrateFallbackElement)&&(f=m),g.route.id){let{loaderData:v,errors:x}=a,w=g.route.loader&&!v.hasOwnProperty(g.route.id)&&(!x||x[g.route.id]===void 0);if(g.route.lazy||w){n.isStatic&&(u=!0),f>=0?s=s.slice(0,f+1):s=[s[0]];break}}}}let d=n==null?void 0:n.onError,h=a&&d?(m,g)=>{var v,x;d(m,{location:a.location,params:((x=(v=a.matches)==null?void 0:v[0])==null?void 0:x.params)??{},pattern:R9(a.matches),errorInfo:g})}:void 0;return s.reduceRight((m,g,v)=>{let x,w=!1,k=null,T=null;a&&(x=l&&g.route.id?l[g.route.id]:void 0,k=g.route.errorElement||W9,u&&(f<0&&v===0?($4("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),w=!0,T=null):f===v&&(w=!0,T=g.route.hydrateFallbackElement||null)));let C=t.concat(s.slice(0,v+1)),A=()=>{let j;return x?j=k:w?j=T:g.route.Component?j=E.createElement(g.route.Component,null):g.route.element?j=g.route.element:j=m,E.createElement(Y9,{match:g,routeContext:{outlet:m,matches:C,isDataRoute:a!=null},children:j})};return a&&(g.route.ErrorBoundary||g.route.errorElement||v===0)?E.createElement(I4,{location:a.location,revalidation:a.revalidation,component:k,error:x,children:A(),routeContext:{outlet:null,matches:C,isDataRoute:!0},onError:h}):A()},null)}function qm(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Z9(e){let t=E.useContext(Es);return at(t,qm(e)),t}function Q9(e){let t=E.useContext(ed);return at(t,qm(e)),t}function J9(e){let t=E.useContext(ii);return at(t,qm(e)),t}function Gm(e){let t=J9(e),n=t.matches[t.matches.length-1];return at(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function e7(){return Gm("useRouteId")}function t7(){var a;let e=E.useContext(Fm),t=Q9("useRouteError"),n=Gm("useRouteError");return e!==void 0?e:(a=t.errors)==null?void 0:a[n]}function n7(){let{router:e}=Z9("useNavigate"),t=Gm("useNavigate"),n=E.useRef(!1);return _4(()=>{n.current=!0}),E.useCallback(async(s,l={})=>{Jn(n.current,V4),n.current&&(typeof s=="number"?await e.navigate(s):await e.navigate(s,{fromRouteId:t,...l}))},[e,t])}var ly={};function $4(e,t,n){!t&&!ly[e]&&(ly[e]=!0,Jn(!1,n))}E.memo(i7);function i7({routes:e,manifest:t,future:n,state:a,isStatic:s,onError:l}){return B4(e,void 0,{manifest:t,state:a,isStatic:s,onError:l})}function a7({to:e,replace:t,state:n,relative:a}){at(Ts(),"<Navigate> may be used only in the context of a <Router> component.");let{static:s}=E.useContext(Sn);Jn(!s,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:l}=E.useContext(ii),{pathname:u}=kn(),f=P4(),d=Ju(e,Hm(l),u,a==="path"),h=JSON.stringify(d);return E.useEffect(()=>{f(JSON.parse(h),{replace:t,state:n,relative:a})},[f,h,a,t,n]),null}function r7(e){return F9(e.context)}function Ze(e){at(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function s7({basename:e="/",children:t=null,location:n,navigationType:a="POP",navigator:s,static:l=!1,useTransitions:u}){at(!Ts(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let f=e.replace(/^\/*/,"/"),d=E.useMemo(()=>({basename:f,navigator:s,static:l,useTransitions:u,future:{}}),[f,s,l,u]);typeof n=="string"&&(n=ks(n));let{pathname:h="/",search:m="",hash:g="",state:v=null,key:x="default",mask:w}=n,k=E.useMemo(()=>{let T=Bi(h,f);return T==null?null:{location:{pathname:T,search:m,hash:g,state:v,key:x,mask:w},navigationType:a}},[f,h,m,g,v,x,a,w]);return Jn(k!=null,`<Router basename="${f}"> is not able to match the URL "${h}${m}${g}" because it does not start with the basename, so the <Router> won't render anything.`),k==null?null:E.createElement(Sn.Provider,{value:d},E.createElement(xl.Provider,{children:t,value:k}))}function o7({children:e,location:t}){return q9(Up(e),t)}function Up(e,t=[]){let n=[];return E.Children.forEach(e,(a,s)=>{if(!E.isValidElement(a))return;let l=[...t,s];if(a.type===E.Fragment){n.push.apply(n,Up(a.props.children,l));return}at(a.type===Ze,`[${typeof a.type=="string"?a.type:a.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),at(!a.props.index||!a.props.children,"An index route cannot have child routes.");let u={id:a.props.id||l.join("-"),caseSensitive:a.props.caseSensitive,element:a.props.element,Component:a.props.Component,index:a.props.index,path:a.props.path,middleware:a.props.middleware,loader:a.props.loader,action:a.props.action,hydrateFallbackElement:a.props.hydrateFallbackElement,HydrateFallback:a.props.HydrateFallback,errorElement:a.props.errorElement,ErrorBoundary:a.props.ErrorBoundary,hasErrorBoundary:a.props.hasErrorBoundary===!0||a.props.ErrorBoundary!=null||a.props.errorElement!=null,shouldRevalidate:a.props.shouldRevalidate,handle:a.props.handle,lazy:a.props.lazy};a.props.children&&(u.children=Up(a.props.children,l)),n.push(u)}),n}var lu="get",cu="application/x-www-form-urlencoded";function td(e){return typeof HTMLElement<"u"&&e instanceof HTMLElement}function l7(e){return td(e)&&e.tagName.toLowerCase()==="button"}function c7(e){return td(e)&&e.tagName.toLowerCase()==="form"}function u7(e){return td(e)&&e.tagName.toLowerCase()==="input"}function d7(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function f7(e,t){return e.button===0&&(!t||t==="_self")&&!d7(e)}var Gc=null;function h7(){if(Gc===null)try{new FormData(document.createElement("form"),0),Gc=!1}catch{Gc=!0}return Gc}var p7=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Fh(e){return e!=null&&!p7.has(e)?(Jn(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${cu}"`),null):e}function m7(e,t){let n,a,s,l,u;if(c7(e)){let f=e.getAttribute("action");a=f?Bi(f,t):null,n=e.getAttribute("method")||lu,s=Fh(e.getAttribute("enctype"))||cu,l=new FormData(e)}else if(l7(e)||u7(e)&&(e.type==="submit"||e.type==="image")){let f=e.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let d=e.getAttribute("formaction")||f.getAttribute("action");if(a=d?Bi(d,t):null,n=e.getAttribute("formmethod")||f.getAttribute("method")||lu,s=Fh(e.getAttribute("formenctype"))||Fh(f.getAttribute("enctype"))||cu,l=new FormData(f,e),!h7()){let{name:h,type:m,value:g}=e;if(m==="image"){let v=h?`${h}.`:"";l.append(`${v}x`,"0"),l.append(`${v}y`,"0")}else h&&l.append(h,g)}}else{if(td(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=lu,a=null,s=cu,u=e}return l&&s==="text/plain"&&(u=l,l=void 0),{action:a,method:n.toLowerCase(),encType:s,formData:l,body:u}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Wm(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function U4(e,t,n,a){let s=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return n?s.pathname.endsWith("/")?s.pathname=`${s.pathname}_.${a}`:s.pathname=`${s.pathname}.${a}`:s.pathname==="/"?s.pathname=`_root.${a}`:t&&Bi(s.pathname,t)==="/"?s.pathname=`${ju(t)}/_root.${a}`:s.pathname=`${ju(s.pathname)}.${a}`,s}async function g7(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(n){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(n),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function b7(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function y7(e,t,n){let a=await Promise.all(e.map(async s=>{let l=t.routes[s.route.id];if(l){let u=await g7(l,n);return u.links?u.links():[]}return[]}));return S7(a.flat(1).filter(b7).filter(s=>s.rel==="stylesheet"||s.rel==="preload").map(s=>s.rel==="stylesheet"?{...s,rel:"prefetch",as:"style"}:{...s,rel:"prefetch"}))}function cy(e,t,n,a,s,l){let u=(d,h)=>n[h]?d.route.id!==n[h].route.id:!0,f=(d,h)=>{var m;return n[h].pathname!==d.pathname||((m=n[h].route.path)==null?void 0:m.endsWith("*"))&&n[h].params["*"]!==d.params["*"]};return l==="assets"?t.filter((d,h)=>u(d,h)||f(d,h)):l==="data"?t.filter((d,h)=>{var g;let m=a.routes[d.route.id];if(!m||!m.hasLoader)return!1;if(u(d,h)||f(d,h))return!0;if(d.route.shouldRevalidate){let v=d.route.shouldRevalidate({currentUrl:new URL(s.pathname+s.search+s.hash,window.origin),currentParams:((g=n[0])==null?void 0:g.params)||{},nextUrl:new URL(e,window.origin),nextParams:d.params,defaultShouldRevalidate:!0});if(typeof v=="boolean")return v}return!0}):[]}function v7(e,t,{includeHydrateFallback:n}={}){return x7(e.map(a=>{let s=t.routes[a.route.id];if(!s)return[];let l=[s.module];return s.clientActionModule&&(l=l.concat(s.clientActionModule)),s.clientLoaderModule&&(l=l.concat(s.clientLoaderModule)),n&&s.hydrateFallbackModule&&(l=l.concat(s.hydrateFallbackModule)),s.imports&&(l=l.concat(s.imports)),l}).flat(1))}function x7(e){return[...new Set(e)]}function w7(e){let t={},n=Object.keys(e).sort();for(let a of n)t[a]=e[a];return t}function S7(e,t){let n=new Set;return new Set(t),e.reduce((a,s)=>{let l=JSON.stringify(w7(s));return n.has(l)||(n.add(l),a.push({key:l,link:s})),a},[])}function Km(){let e=E.useContext(Es);return Wm(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function k7(){let e=E.useContext(ed);return Wm(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var Ym=E.createContext(void 0);Ym.displayName="FrameworkContext";function nd(){let e=E.useContext(Ym);return Wm(e,"You must render this element inside a <HydratedRouter> element"),e}function E7(e,t){let n=E.useContext(Ym),[a,s]=E.useState(!1),[l,u]=E.useState(!1),{onFocus:f,onBlur:d,onMouseEnter:h,onMouseLeave:m,onTouchStart:g}=t,v=E.useRef(null);E.useEffect(()=>{if(e==="render"&&u(!0),e==="viewport"){let k=C=>{C.forEach(A=>{u(A.isIntersecting)})},T=new IntersectionObserver(k,{threshold:.5});return v.current&&T.observe(v.current),()=>{T.disconnect()}}},[e]),E.useEffect(()=>{if(a){let k=setTimeout(()=>{u(!0)},100);return()=>{clearTimeout(k)}}},[a]);let x=()=>{s(!0)},w=()=>{s(!1),u(!1)};return n?e!=="intent"?[l,v,{}]:[l,v,{onFocus:Do(f,x),onBlur:Do(d,w),onMouseEnter:Do(h,x),onMouseLeave:Do(m,w),onTouchStart:Do(g,x)}]:[!1,v,{}]}function Do(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function T7({page:e,...t}){let n=D9(),{nonce:a}=nd(),{router:s}=Km(),l=E.useMemo(()=>E4(s.routes,e,s.basename),[s.routes,e,s.basename]);return l?(t.nonce==null&&a&&(t={...t,nonce:a}),n?E.createElement(C7,{page:e,matches:l,...t}):E.createElement(M7,{page:e,matches:l,...t})):null}function A7(e){let{manifest:t,routeModules:n}=nd(),[a,s]=E.useState([]);return E.useEffect(()=>{let l=!1;return y7(e,t,n).then(u=>{l||s(u)}),()=>{l=!0}},[e,t,n]),a}function C7({page:e,matches:t,...n}){let a=kn(),{future:s}=nd(),{basename:l}=Km(),u=E.useMemo(()=>{if(e===a.pathname+a.search+a.hash)return[];let f=U4(e,l,s.v8_trailingSlashAwareDataRequests,"rsc"),d=!1,h=[];for(let m of t)typeof m.route.shouldRevalidate=="function"?d=!0:h.push(m.route.id);return d&&h.length>0&&f.searchParams.set("_routes",h.join(",")),[f.pathname+f.search]},[l,s.v8_trailingSlashAwareDataRequests,e,a,t]);return E.createElement(E.Fragment,null,u.map(f=>E.createElement("link",{key:f,rel:"prefetch",as:"fetch",href:f,...n})))}function M7({page:e,matches:t,...n}){let a=kn(),{future:s,manifest:l,routeModules:u}=nd(),{basename:f}=Km(),{loaderData:d,matches:h}=k7(),m=E.useMemo(()=>cy(e,t,h,l,a,"data"),[e,t,h,l,a]),g=E.useMemo(()=>cy(e,t,h,l,a,"assets"),[e,t,h,l,a]),v=E.useMemo(()=>{if(e===a.pathname+a.search+a.hash)return[];let k=new Set,T=!1;if(t.forEach(A=>{var D;let j=l.routes[A.route.id];!j||!j.hasLoader||(!m.some(R=>R.route.id===A.route.id)&&A.route.id in d&&((D=u[A.route.id])!=null&&D.shouldRevalidate)||j.hasClientLoader?T=!0:k.add(A.route.id))}),k.size===0)return[];let C=U4(e,f,s.v8_trailingSlashAwareDataRequests,"data");return T&&k.size>0&&C.searchParams.set("_routes",t.filter(A=>k.has(A.route.id)).map(A=>A.route.id).join(",")),[C.pathname+C.search]},[f,s.v8_trailingSlashAwareDataRequests,d,a,l,m,t,e,u]),x=E.useMemo(()=>v7(g,l),[g,l]),w=A7(g);return E.createElement(E.Fragment,null,v.map(k=>E.createElement("link",{key:k,rel:"prefetch",as:"fetch",href:k,...n})),x.map(k=>E.createElement("link",{key:k,rel:"modulepreload",href:k,...n})),w.map(({key:k,link:T})=>E.createElement("link",{key:k,nonce:n.nonce,...T,crossOrigin:T.crossOrigin??n.crossOrigin})))}function j7(...e){return t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})}}var R7=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{R7&&(window.__reactRouterVersion="7.18.0")}catch{}function O7({basename:e,children:t,useTransitions:n,window:a}){let s=E.useRef();s.current==null&&(s.current=s9({window:a,v5Compat:!0}));let l=s.current,[u,f]=E.useState({action:l.action,location:l.location}),d=E.useCallback(h=>{n===!1?f(h):E.startTransition(()=>f(h))},[n]);return E.useLayoutEffect(()=>l.listen(d),[l,d]),E.createElement(s7,{basename:e,children:t,location:u.location,navigationType:u.action,navigator:l,useTransitions:n})}var Xm=E.forwardRef(function({onClick:t,discover:n="render",prefetch:a="none",relative:s,reloadDocument:l,replace:u,mask:f,state:d,target:h,to:m,preventScrollReset:g,viewTransition:v,defaultShouldRevalidate:x,...w},k){let{basename:T,navigator:C,useTransitions:A}=E.useContext(Sn),j=typeof m=="string"&&Um.test(m),D=O4(m,T);m=D.to;let R=$9(m,{relative:s}),_=kn(),N=null;if(f){let ee=Ju(f,[],_.mask?_.mask.pathname:"/",!0);T!=="/"&&(ee.pathname=ee.pathname==="/"?T:Xn([T,ee.pathname])),N=C.createHref(ee)}let[L,W,F]=E7(a,w),$=D7(m,{replace:u,mask:f,state:d,target:h,preventScrollReset:g,relative:s,viewTransition:v,defaultShouldRevalidate:x,useTransitions:A});function X(ee){t&&t(ee),ee.defaultPrevented||$(ee)}let te=!(D.isExternal||l),U=E.createElement("a",{...w,...F,href:(te?N:void 0)||D.absoluteURL||R,onClick:te?X:t,ref:j7(k,W),target:h,"data-discover":!j&&n==="render"?"true":void 0});return L&&!j?E.createElement(E.Fragment,null,U,E.createElement(T7,{page:R})):U});Xm.displayName="Link";var ei=E.forwardRef(function({"aria-current":t="page",caseSensitive:n=!1,className:a="",end:s=!1,style:l,to:u,viewTransition:f,children:d,...h},m){let g=wl(u,{relative:h.relative}),v=kn(),x=E.useContext(ed),{navigator:w,basename:k}=E.useContext(Sn),T=x!=null&&B7(g)&&f===!0,C=w.encodeLocation?w.encodeLocation(g).pathname:g.pathname,A=v.pathname,j=x&&x.navigation&&x.navigation.location?x.navigation.location.pathname:null;n||(A=A.toLowerCase(),j=j?j.toLowerCase():null,C=C.toLowerCase()),j&&k&&(j=Bi(j,k)||j);const D=C!=="/"&&C.endsWith("/")?C.length-1:C.length;let R=A===C||!s&&A.startsWith(C)&&A.charAt(D)==="/",_=j!=null&&(j===C||!s&&j.startsWith(C)&&j.charAt(C.length)==="/"),N={isActive:R,isPending:_,isTransitioning:T},L=R?t:void 0,W;typeof a=="function"?W=a(N):W=[a,R?"active":null,_?"pending":null,T?"transitioning":null].filter(Boolean).join(" ");let F=typeof l=="function"?l(N):l;return E.createElement(Xm,{...h,"aria-current":L,className:W,ref:m,style:F,to:u,viewTransition:f},typeof d=="function"?d(N):d)});ei.displayName="NavLink";var L7=E.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:a,replace:s,state:l,method:u=lu,action:f,onSubmit:d,relative:h,preventScrollReset:m,viewTransition:g,defaultShouldRevalidate:v,...x},w)=>{let{useTransitions:k}=E.useContext(Sn),T=_7(),C=P7(f,{relative:h}),A=u.toLowerCase()==="get"?"get":"post",j=typeof f=="string"&&Um.test(f),D=R=>{if(d&&d(R),R.defaultPrevented)return;R.preventDefault();let _=R.nativeEvent.submitter,N=(_==null?void 0:_.getAttribute("formmethod"))||u,L=()=>T(_||R.currentTarget,{fetcherKey:t,method:N,navigate:n,replace:s,state:l,relative:h,preventScrollReset:m,viewTransition:g,defaultShouldRevalidate:v});k&&n!==!1?E.startTransition(()=>L()):L()};return E.createElement("form",{ref:w,method:A,action:C,onSubmit:a?d:D,...x,"data-discover":!j&&e==="render"?"true":void 0})});L7.displayName="Form";function z7(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function H4(e){let t=E.useContext(Es);return at(t,z7(e)),t}function D7(e,{target:t,replace:n,mask:a,state:s,preventScrollReset:l,relative:u,viewTransition:f,defaultShouldRevalidate:d,useTransitions:h}={}){let m=P4(),g=kn(),v=wl(e,{relative:u});return E.useCallback(x=>{if(f7(x,t)){x.preventDefault();let w=n!==void 0?n:rl(g)===rl(v),k=()=>m(e,{replace:w,mask:a,state:s,preventScrollReset:l,relative:u,viewTransition:f,defaultShouldRevalidate:d});h?E.startTransition(()=>k()):k()}},[g,m,v,n,a,s,t,e,l,u,f,d,h])}var N7=0,V7=()=>`__${String(++N7)}__`;function _7(){let{router:e}=H4("useSubmit"),{basename:t}=E.useContext(Sn),n=e7(),a=e.fetch,s=e.navigate;return E.useCallback(async(l,u={})=>{let{action:f,method:d,encType:h,formData:m,body:g}=m7(l,t);if(u.navigate===!1){let v=u.fetcherKey||V7();await a(v,n,u.action||f,{defaultShouldRevalidate:u.defaultShouldRevalidate,preventScrollReset:u.preventScrollReset,formData:m,body:g,formMethod:u.method||d,formEncType:u.encType||h,flushSync:u.flushSync})}else await s(u.action||f,{defaultShouldRevalidate:u.defaultShouldRevalidate,preventScrollReset:u.preventScrollReset,formData:m,body:g,formMethod:u.method||d,formEncType:u.encType||h,replace:u.replace,state:u.state,fromRouteId:n,flushSync:u.flushSync,viewTransition:u.viewTransition})},[a,s,t,n])}function P7(e,{relative:t}={}){let{basename:n}=E.useContext(Sn),a=E.useContext(ii);at(a,"useFormAction must be used inside a RouteContext");let[s]=a.matches.slice(-1),l={...wl(e||".",{relative:t})},u=kn();if(e==null){l.search=u.search;let f=new URLSearchParams(l.search),d=f.getAll("index");if(d.some(m=>m==="")){f.delete("index"),d.filter(g=>g).forEach(g=>f.append("index",g));let m=f.toString();l.search=m?`?${m}`:""}}return(!e||e===".")&&s.route.index&&(l.search=l.search?l.search.replace(/^\?/,"?index&"):"?index"),n!=="/"&&(l.pathname=l.pathname==="/"?n:Xn([n,l.pathname])),rl(l)}function B7(e,{relative:t}={}){let n=E.useContext(D4);at(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:a}=H4("useViewTransitionState"),s=wl(e,{relative:t});if(!n.isTransitioning)return!1;let l=Bi(n.currentLocation.pathname,a)||n.currentLocation.pathname,u=Bi(n.nextLocation.pathname,a)||n.nextLocation.pathname;return Mu(s.pathname,u)!=null||Mu(s.pathname,l)!=null}var Hp=S4();function I7(e){if(e.sheet)return e.sheet;for(var t=0;t<document.styleSheets.length;t++)if(document.styleSheets[t].ownerNode===e)return document.styleSheets[t]}function $7(e){var t=document.createElement("style");return t.setAttribute("data-emotion",e.key),e.nonce!==void 0&&t.setAttribute("nonce",e.nonce),t.appendChild(document.createTextNode("")),t.setAttribute("data-s",""),t}var U7=function(){function e(n){var a=this;this._insertTag=function(s){var l;a.tags.length===0?a.insertionPoint?l=a.insertionPoint.nextSibling:a.prepend?l=a.container.firstChild:l=a.before:l=a.tags[a.tags.length-1].nextSibling,a.container.insertBefore(s,l),a.tags.push(s)},this.isSpeedy=n.speedy===void 0?!0:n.speedy,this.tags=[],this.ctr=0,this.nonce=n.nonce,this.key=n.key,this.container=n.container,this.prepend=n.prepend,this.insertionPoint=n.insertionPoint,this.before=null}var t=e.prototype;return t.hydrate=function(a){a.forEach(this._insertTag)},t.insert=function(a){this.ctr%(this.isSpeedy?65e3:1)===0&&this._insertTag($7(this));var s=this.tags[this.tags.length-1];if(this.isSpeedy){var l=I7(s);try{l.insertRule(a,l.cssRules.length)}catch{}}else s.appendChild(document.createTextNode(a));this.ctr++},t.flush=function(){this.tags.forEach(function(a){var s;return(s=a.parentNode)==null?void 0:s.removeChild(a)}),this.tags=[],this.ctr=0},e}(),Kt="-ms-",Ru="-moz-",Be="-webkit-",F4="comm",Zm="rule",Qm="decl",H7="@import",q4="@keyframes",F7="@layer",q7=Math.abs,id=String.fromCharCode,G7=Object.assign;function W7(e,t){return Ut(e,0)^45?(((t<<2^Ut(e,0))<<2^Ut(e,1))<<2^Ut(e,2))<<2^Ut(e,3):0}function G4(e){return e.trim()}function K7(e,t){return(e=t.exec(e))?e[0]:e}function $e(e,t,n){return e.replace(t,n)}function Fp(e,t){return e.indexOf(t)}function Ut(e,t){return e.charCodeAt(t)|0}function sl(e,t,n){return e.slice(t,n)}function hi(e){return e.length}function Jm(e){return e.length}function Wc(e,t){return t.push(e),e}function Y7(e,t){return e.map(t).join("")}var ad=1,ms=1,W4=0,un=0,St=0,As="";function rd(e,t,n,a,s,l,u){return{value:e,root:t,parent:n,type:a,props:s,children:l,line:ad,column:ms,length:u,return:""}}function No(e,t){return G7(rd("",null,null,"",null,null,0),e,{length:-e.length},t)}function X7(){return St}function Z7(){return St=un>0?Ut(As,--un):0,ms--,St===10&&(ms=1,ad--),St}function wn(){return St=un<W4?Ut(As,un++):0,ms++,St===10&&(ms=1,ad++),St}function bi(){return Ut(As,un)}function uu(){return un}function Sl(e,t){return sl(As,e,t)}function ol(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function K4(e){return ad=ms=1,W4=hi(As=e),un=0,[]}function Y4(e){return As="",e}function du(e){return G4(Sl(un-1,qp(e===91?e+2:e===40?e+1:e)))}function Q7(e){for(;(St=bi())&&St<33;)wn();return ol(e)>2||ol(St)>3?"":" "}function J7(e,t){for(;--t&&wn()&&!(St<48||St>102||St>57&&St<65||St>70&&St<97););return Sl(e,uu()+(t<6&&bi()==32&&wn()==32))}function qp(e){for(;wn();)switch(St){case e:return un;case 34:case 39:e!==34&&e!==39&&qp(St);break;case 40:e===41&&qp(e);break;case 92:wn();break}return un}function ek(e,t){for(;wn()&&e+St!==57;)if(e+St===84&&bi()===47)break;return"/*"+Sl(t,un-1)+"*"+id(e===47?e:wn())}function tk(e){for(;!ol(bi());)wn();return Sl(e,un)}function nk(e){return Y4(fu("",null,null,null,[""],e=K4(e),0,[0],e))}function fu(e,t,n,a,s,l,u,f,d){for(var h=0,m=0,g=u,v=0,x=0,w=0,k=1,T=1,C=1,A=0,j="",D=s,R=l,_=a,N=j;T;)switch(w=A,A=wn()){case 40:if(w!=108&&Ut(N,g-1)==58){Fp(N+=$e(du(A),"&","&\f"),"&\f")!=-1&&(C=-1);break}case 34:case 39:case 91:N+=du(A);break;case 9:case 10:case 13:case 32:N+=Q7(w);break;case 92:N+=J7(uu()-1,7);continue;case 47:switch(bi()){case 42:case 47:Wc(ik(ek(wn(),uu()),t,n),d);break;default:N+="/"}break;case 123*k:f[h++]=hi(N)*C;case 125*k:case 59:case 0:switch(A){case 0:case 125:T=0;case 59+m:C==-1&&(N=$e(N,/\f/g,"")),x>0&&hi(N)-g&&Wc(x>32?dy(N+";",a,n,g-1):dy($e(N," ","")+";",a,n,g-2),d);break;case 59:N+=";";default:if(Wc(_=uy(N,t,n,h,m,s,f,j,D=[],R=[],g),l),A===123)if(m===0)fu(N,t,_,_,D,l,g,f,R);else switch(v===99&&Ut(N,3)===110?100:v){case 100:case 108:case 109:case 115:fu(e,_,_,a&&Wc(uy(e,_,_,0,0,s,f,j,s,D=[],g),R),s,R,g,f,a?D:R);break;default:fu(N,_,_,_,[""],R,0,f,R)}}h=m=x=0,k=C=1,j=N="",g=u;break;case 58:g=1+hi(N),x=w;default:if(k<1){if(A==123)--k;else if(A==125&&k++==0&&Z7()==125)continue}switch(N+=id(A),A*k){case 38:C=m>0?1:(N+="\f",-1);break;case 44:f[h++]=(hi(N)-1)*C,C=1;break;case 64:bi()===45&&(N+=du(wn())),v=bi(),m=g=hi(j=N+=tk(uu())),A++;break;case 45:w===45&&hi(N)==2&&(k=0)}}return l}function uy(e,t,n,a,s,l,u,f,d,h,m){for(var g=s-1,v=s===0?l:[""],x=Jm(v),w=0,k=0,T=0;w<a;++w)for(var C=0,A=sl(e,g+1,g=q7(k=u[w])),j=e;C<x;++C)(j=G4(k>0?v[C]+" "+A:$e(A,/&\f/g,v[C])))&&(d[T++]=j);return rd(e,t,n,s===0?Zm:f,d,h,m)}function ik(e,t,n){return rd(e,t,n,F4,id(X7()),sl(e,2,-2),0)}function dy(e,t,n,a){return rd(e,t,n,Qm,sl(e,0,a),sl(e,a+1,-1),a)}function fs(e,t){for(var n="",a=Jm(e),s=0;s<a;s++)n+=t(e[s],s,e,t)||"";return n}function ak(e,t,n,a){switch(e.type){case F7:if(e.children.length)break;case H7:case Qm:return e.return=e.return||e.value;case F4:return"";case q4:return e.return=e.value+"{"+fs(e.children,a)+"}";case Zm:e.value=e.props.join(",")}return hi(n=fs(e.children,a))?e.return=e.value+"{"+n+"}":""}function rk(e){var t=Jm(e);return function(n,a,s,l){for(var u="",f=0;f<t;f++)u+=e[f](n,a,s,l)||"";return u}}function sk(e){return function(t){t.root||(t=t.return)&&e(t)}}function ok(e){var t=Object.create(null);return function(n){return t[n]===void 0&&(t[n]=e(n)),t[n]}}var lk=function(t,n,a){for(var s=0,l=0;s=l,l=bi(),s===38&&l===12&&(n[a]=1),!ol(l);)wn();return Sl(t,un)},ck=function(t,n){var a=-1,s=44;do switch(ol(s)){case 0:s===38&&bi()===12&&(n[a]=1),t[a]+=lk(un-1,n,a);break;case 2:t[a]+=du(s);break;case 4:if(s===44){t[++a]=bi()===58?"&\f":"",n[a]=t[a].length;break}default:t[a]+=id(s)}while(s=wn());return t},uk=function(t,n){return Y4(ck(K4(t),n))},fy=new WeakMap,dk=function(t){if(!(t.type!=="rule"||!t.parent||t.length<1)){for(var n=t.value,a=t.parent,s=t.column===a.column&&t.line===a.line;a.type!=="rule";)if(a=a.parent,!a)return;if(!(t.props.length===1&&n.charCodeAt(0)!==58&&!fy.get(a))&&!s){fy.set(t,!0);for(var l=[],u=uk(n,l),f=a.props,d=0,h=0;d<u.length;d++)for(var m=0;m<f.length;m++,h++)t.props[h]=l[d]?u[d].replace(/&\f/g,f[m]):f[m]+" "+u[d]}}},fk=function(t){if(t.type==="decl"){var n=t.value;n.charCodeAt(0)===108&&n.charCodeAt(2)===98&&(t.return="",t.value="")}};function X4(e,t){switch(W7(e,t)){case 5103:return Be+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return Be+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Be+e+Ru+e+Kt+e+e;case 6828:case 4268:return Be+e+Kt+e+e;case 6165:return Be+e+Kt+"flex-"+e+e;case 5187:return Be+e+$e(e,/(\w+).+(:[^]+)/,Be+"box-$1$2"+Kt+"flex-$1$2")+e;case 5443:return Be+e+Kt+"flex-item-"+$e(e,/flex-|-self/,"")+e;case 4675:return Be+e+Kt+"flex-line-pack"+$e(e,/align-content|flex-|-self/,"")+e;case 5548:return Be+e+Kt+$e(e,"shrink","negative")+e;case 5292:return Be+e+Kt+$e(e,"basis","preferred-size")+e;case 6060:return Be+"box-"+$e(e,"-grow","")+Be+e+Kt+$e(e,"grow","positive")+e;case 4554:return Be+$e(e,/([^-])(transform)/g,"$1"+Be+"$2")+e;case 6187:return $e($e($e(e,/(zoom-|grab)/,Be+"$1"),/(image-set)/,Be+"$1"),e,"")+e;case 5495:case 3959:return $e(e,/(image-set\([^]*)/,Be+"$1$`$1");case 4968:return $e($e(e,/(.+:)(flex-)?(.*)/,Be+"box-pack:$3"+Kt+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+Be+e+e;case 4095:case 3583:case 4068:case 2532:return $e(e,/(.+)-inline(.+)/,Be+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(hi(e)-1-t>6)switch(Ut(e,t+1)){case 109:if(Ut(e,t+4)!==45)break;case 102:return $e(e,/(.+:)(.+)-([^]+)/,"$1"+Be+"$2-$3$1"+Ru+(Ut(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~Fp(e,"stretch")?X4($e(e,"stretch","fill-available"),t)+e:e}break;case 4949:if(Ut(e,t+1)!==115)break;case 6444:switch(Ut(e,hi(e)-3-(~Fp(e,"!important")&&10))){case 107:return $e(e,":",":"+Be)+e;case 101:return $e(e,/(.+:)([^;!]+)(;|!.+)?/,"$1"+Be+(Ut(e,14)===45?"inline-":"")+"box$3$1"+Be+"$2$3$1"+Kt+"$2box$3")+e}break;case 5936:switch(Ut(e,t+11)){case 114:return Be+e+Kt+$e(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return Be+e+Kt+$e(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return Be+e+Kt+$e(e,/[svh]\w+-[tblr]{2}/,"lr")+e}return Be+e+Kt+e+e}return e}var hk=function(t,n,a,s){if(t.length>-1&&!t.return)switch(t.type){case Qm:t.return=X4(t.value,t.length);break;case q4:return fs([No(t,{value:$e(t.value,"@","@"+Be)})],s);case Zm:if(t.length)return Y7(t.props,function(l){switch(K7(l,/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":return fs([No(t,{props:[$e(l,/:(read-\w+)/,":"+Ru+"$1")]})],s);case"::placeholder":return fs([No(t,{props:[$e(l,/:(plac\w+)/,":"+Be+"input-$1")]}),No(t,{props:[$e(l,/:(plac\w+)/,":"+Ru+"$1")]}),No(t,{props:[$e(l,/:(plac\w+)/,Kt+"input-$1")]})],s)}return""})}},pk=[hk],mk=function(t){var n=t.key;if(n==="css"){var a=document.querySelectorAll("style[data-emotion]:not([data-s])");Array.prototype.forEach.call(a,function(k){var T=k.getAttribute("data-emotion");T.indexOf(" ")!==-1&&(document.head.appendChild(k),k.setAttribute("data-s",""))})}var s=t.stylisPlugins||pk,l={},u,f=[];u=t.container||document.head,Array.prototype.forEach.call(document.querySelectorAll('style[data-emotion^="'+n+' "]'),function(k){for(var T=k.getAttribute("data-emotion").split(" "),C=1;C<T.length;C++)l[T[C]]=!0;f.push(k)});var d,h=[dk,fk];{var m,g=[ak,sk(function(k){m.insert(k)})],v=rk(h.concat(s,g)),x=function(T){return fs(nk(T),v)};d=function(T,C,A,j){m=A,x(T?T+"{"+C.styles+"}":C.styles),j&&(w.inserted[C.name]=!0)}}var w={key:n,sheet:new U7({key:n,container:u,nonce:t.nonce,speedy:t.speedy,prepend:t.prepend,insertionPoint:t.insertionPoint}),nonce:t.nonce,inserted:l,registered:{},insert:d};return w.sheet.hydrate(f),w},qh={exports:{}},Ue={};/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hy;function gk(){if(hy)return Ue;hy=1;var e=typeof Symbol=="function"&&Symbol.for,t=e?Symbol.for("react.element"):60103,n=e?Symbol.for("react.portal"):60106,a=e?Symbol.for("react.fragment"):60107,s=e?Symbol.for("react.strict_mode"):60108,l=e?Symbol.for("react.profiler"):60114,u=e?Symbol.for("react.provider"):60109,f=e?Symbol.for("react.context"):60110,d=e?Symbol.for("react.async_mode"):60111,h=e?Symbol.for("react.concurrent_mode"):60111,m=e?Symbol.for("react.forward_ref"):60112,g=e?Symbol.for("react.suspense"):60113,v=e?Symbol.for("react.suspense_list"):60120,x=e?Symbol.for("react.memo"):60115,w=e?Symbol.for("react.lazy"):60116,k=e?Symbol.for("react.block"):60121,T=e?Symbol.for("react.fundamental"):60117,C=e?Symbol.for("react.responder"):60118,A=e?Symbol.for("react.scope"):60119;function j(R){if(typeof R=="object"&&R!==null){var _=R.$$typeof;switch(_){case t:switch(R=R.type,R){case d:case h:case a:case l:case s:case g:return R;default:switch(R=R&&R.$$typeof,R){case f:case m:case w:case x:case u:return R;default:return _}}case n:return _}}}function D(R){return j(R)===h}return Ue.AsyncMode=d,Ue.ConcurrentMode=h,Ue.ContextConsumer=f,Ue.ContextProvider=u,Ue.Element=t,Ue.ForwardRef=m,Ue.Fragment=a,Ue.Lazy=w,Ue.Memo=x,Ue.Portal=n,Ue.Profiler=l,Ue.StrictMode=s,Ue.Suspense=g,Ue.isAsyncMode=function(R){return D(R)||j(R)===d},Ue.isConcurrentMode=D,Ue.isContextConsumer=function(R){return j(R)===f},Ue.isContextProvider=function(R){return j(R)===u},Ue.isElement=function(R){return typeof R=="object"&&R!==null&&R.$$typeof===t},Ue.isForwardRef=function(R){return j(R)===m},Ue.isFragment=function(R){return j(R)===a},Ue.isLazy=function(R){return j(R)===w},Ue.isMemo=function(R){return j(R)===x},Ue.isPortal=function(R){return j(R)===n},Ue.isProfiler=function(R){return j(R)===l},Ue.isStrictMode=function(R){return j(R)===s},Ue.isSuspense=function(R){return j(R)===g},Ue.isValidElementType=function(R){return typeof R=="string"||typeof R=="function"||R===a||R===h||R===l||R===s||R===g||R===v||typeof R=="object"&&R!==null&&(R.$$typeof===w||R.$$typeof===x||R.$$typeof===u||R.$$typeof===f||R.$$typeof===m||R.$$typeof===T||R.$$typeof===C||R.$$typeof===A||R.$$typeof===k)},Ue.typeOf=j,Ue}var py;function bk(){return py||(py=1,qh.exports=gk()),qh.exports}var Gh,my;function yk(){if(my)return Gh;my=1;var e=bk(),t={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},n={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},a={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},s={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},l={};l[e.ForwardRef]=a,l[e.Memo]=s;function u(w){return e.isMemo(w)?s:l[w.$$typeof]||t}var f=Object.defineProperty,d=Object.getOwnPropertyNames,h=Object.getOwnPropertySymbols,m=Object.getOwnPropertyDescriptor,g=Object.getPrototypeOf,v=Object.prototype;function x(w,k,T){if(typeof k!="string"){if(v){var C=g(k);C&&C!==v&&x(w,C,T)}var A=d(k);h&&(A=A.concat(h(k)));for(var j=u(w),D=u(k),R=0;R<A.length;++R){var _=A[R];if(!n[_]&&!(T&&T[_])&&!(D&&D[_])&&!(j&&j[_])){var N=m(k,_);try{f(w,_,N)}catch{}}}}return w}return Gh=x,Gh}yk();var vk=!0;function xk(e,t,n){var a="";return n.split(" ").forEach(function(s){e[s]!==void 0?t.push(e[s]+";"):s&&(a+=s+" ")}),a}var Z4=function(t,n,a){var s=t.key+"-"+n.name;(a===!1||vk===!1)&&t.registered[s]===void 0&&(t.registered[s]=n.styles)},Q4=function(t,n,a){Z4(t,n,a);var s=t.key+"-"+n.name;if(t.inserted[n.name]===void 0){var l=n;do t.insert(n===l?"."+s:"",l,t.sheet,!0),l=l.next;while(l!==void 0)}};function wk(e){for(var t=0,n,a=0,s=e.length;s>=4;++a,s-=4)n=e.charCodeAt(a)&255|(e.charCodeAt(++a)&255)<<8|(e.charCodeAt(++a)&255)<<16|(e.charCodeAt(++a)&255)<<24,n=(n&65535)*1540483477+((n>>>16)*59797<<16),n^=n>>>24,t=(n&65535)*1540483477+((n>>>16)*59797<<16)^(t&65535)*1540483477+((t>>>16)*59797<<16);switch(s){case 3:t^=(e.charCodeAt(a+2)&255)<<16;case 2:t^=(e.charCodeAt(a+1)&255)<<8;case 1:t^=e.charCodeAt(a)&255,t=(t&65535)*1540483477+((t>>>16)*59797<<16)}return t^=t>>>13,t=(t&65535)*1540483477+((t>>>16)*59797<<16),((t^t>>>15)>>>0).toString(36)}var Sk={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},kk=/[A-Z]|^ms/g,Ek=/_EMO_([^_]+?)_([^]*?)_EMO_/g,J4=function(t){return t.charCodeAt(1)===45},gy=function(t){return t!=null&&typeof t!="boolean"},Wh=ok(function(e){return J4(e)?e:e.replace(kk,"-$&").toLowerCase()}),by=function(t,n){switch(t){case"animation":case"animationName":if(typeof n=="string")return n.replace(Ek,function(a,s,l){return pi={name:s,styles:l,next:pi},s})}return Sk[t]!==1&&!J4(t)&&typeof n=="number"&&n!==0?n+"px":n};function ll(e,t,n){if(n==null)return"";var a=n;if(a.__emotion_styles!==void 0)return a;switch(typeof n){case"boolean":return"";case"object":{var s=n;if(s.anim===1)return pi={name:s.name,styles:s.styles,next:pi},s.name;var l=n;if(l.styles!==void 0){var u=l.next;if(u!==void 0)for(;u!==void 0;)pi={name:u.name,styles:u.styles,next:pi},u=u.next;var f=l.styles+";";return f}return Tk(e,t,n)}case"function":{if(e!==void 0){var d=pi,h=n(e);return pi=d,ll(e,t,h)}break}}var m=n;return m}function Tk(e,t,n){var a="";if(Array.isArray(n))for(var s=0;s<n.length;s++)a+=ll(e,t,n[s])+";";else for(var l in n){var u=n[l];if(typeof u!="object"){var f=u;gy(f)&&(a+=Wh(l)+":"+by(l,f)+";")}else if(Array.isArray(u)&&typeof u[0]=="string"&&t==null)for(var d=0;d<u.length;d++)gy(u[d])&&(a+=Wh(l)+":"+by(l,u[d])+";");else{var h=ll(e,t,u);switch(l){case"animation":case"animationName":{a+=Wh(l)+":"+h+";";break}default:a+=l+"{"+h+"}"}}}return a}var yy=/label:\s*([^\s;{]+)\s*(;|$)/g,pi;function eg(e,t,n){if(e.length===1&&typeof e[0]=="object"&&e[0]!==null&&e[0].styles!==void 0)return e[0];var a=!0,s="";pi=void 0;var l=e[0];if(l==null||l.raw===void 0)a=!1,s+=ll(n,t,l);else{var u=l;s+=u[0]}for(var f=1;f<e.length;f++)if(s+=ll(n,t,e[f]),a){var d=l;s+=d[f]}yy.lastIndex=0;for(var h="",m;(m=yy.exec(s))!==null;)h+="-"+m[1];var g=wk(s)+h;return{name:g,styles:s,next:pi}}var Ak=function(t){return t()},e5=ny.useInsertionEffect?ny.useInsertionEffect:!1,Ck=e5||Ak,vy=e5||E.useLayoutEffect,t5=E.createContext(typeof HTMLElement<"u"?mk({key:"css"}):null);t5.Provider;var n5=function(t){return E.forwardRef(function(n,a){var s=E.useContext(t5);return t(n,s,a)})},i5=E.createContext({}),tg={}.hasOwnProperty,Gp="__EMOTION_TYPE_PLEASE_DO_NOT_USE__",Mk=function(t,n){var a={};for(var s in n)tg.call(n,s)&&(a[s]=n[s]);return a[Gp]=t,a},jk=function(t){var n=t.cache,a=t.serialized,s=t.isStringTag;return Z4(n,a,s),Ck(function(){return Q4(n,a,s)}),null},Rk=n5(function(e,t,n){var a=e.css;typeof a=="string"&&t.registered[a]!==void 0&&(a=t.registered[a]);var s=e[Gp],l=[a],u="";typeof e.className=="string"?u=xk(t.registered,l,e.className):e.className!=null&&(u=e.className+" ");var f=eg(l,void 0,E.useContext(i5));u+=t.key+"-"+f.name;var d={};for(var h in e)tg.call(e,h)&&h!=="css"&&h!==Gp&&(d[h]=e[h]);return d.className=u,n&&(d.ref=n),E.createElement(E.Fragment,null,E.createElement(jk,{cache:t,serialized:f,isStringTag:typeof s=="string"}),E.createElement(s,d))}),Ok=Rk,xy=function(t,n){var a=arguments;if(n==null||!tg.call(n,"css"))return E.createElement.apply(void 0,a);var s=a.length,l=new Array(s);l[0]=Ok,l[1]=Mk(t,n);for(var u=2;u<s;u++)l[u]=a[u];return E.createElement.apply(null,l)};(function(e){var t;t||(t=e.JSX||(e.JSX={}))})(xy||(xy={}));var Lk=n5(function(e,t){var n=e.styles,a=eg([n],void 0,E.useContext(i5)),s=E.useRef();return vy(function(){var l=t.key+"-global",u=new t.sheet.constructor({key:l,nonce:t.sheet.nonce,container:t.sheet.container,speedy:t.sheet.isSpeedy}),f=!1,d=document.querySelector('style[data-emotion="'+l+" "+a.name+'"]');return t.sheet.tags.length&&(u.before=t.sheet.tags[0]),d!==null&&(f=!0,d.setAttribute("data-emotion",l),u.hydrate([d])),s.current=[u,f],function(){u.flush()}},[t]),vy(function(){var l=s.current,u=l[0],f=l[1];if(f){l[1]=!1;return}if(a.next!==void 0&&Q4(t,a.next,!0),u.tags.length){var d=u.tags[u.tags.length-1].nextElementSibling;u.before=d,u.flush()}t.insert("",a,u,!1)},[t,a.name]),null});function zk(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return eg(t)}const Dk="/assets/BCrLS6HJ.ttf",Nk="/assets/C6X8vKEc.ttf",Vk="/assets/D2CONTwO.ttf",_k="/assets/BPx6xqqj.ttf",Pk=zk`
  /* ========== FONTS ========== */
  @font-face {
    font-family: "Geist";
    src: url(${Dk}) format("truetype");
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: "Geist";
    src: url(${Nk}) format("truetype");
    font-weight: 500;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: "Bebas Neue";
    src: url(${Vk}) format("truetype");
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: "Inter";
    src: url(${_k}) format("truetype");
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }

  /* ========== TOKENS (під твою космічну золоту картинку) ========== */
  :root {
    color-scheme: dark;
    /* Primitive -> semantic Obsidian design tokens */
    --obsidian-950: #030304;
    --obsidian-900: #070708;
    --obsidian-850: #0a090c;
    --obsidian-800: #111015;
    --obsidian-700: #18161d;
    --gold-950: #3f270b;
    --gold-800: #765019;
    --gold-700: #94651f;
    --gold-500: #d6a542;
    --gold-400: #e7c364;
    --gold-300: #f1d277;
    --gold-highlight: #fff2bd;
    --obsidian-surface: rgba(9, 8, 11, 0.9);
    --obsidian-surface-hover: rgba(16, 14, 18, 0.94);
    --obsidian-border: rgba(214, 165, 66, 0.24);
    --obsidian-border-hot: rgba(241, 210, 119, 0.58);
    --obsidian-reflection: rgba(255, 242, 189, 0.12);
    --champagne-text: #eee2c7;
    --muted-gold-text: #bcae91;
    --danger-gold-red: #d17a5f;
    --obsidian-blur: 18px;
    --obsidian-shadow-sm: 0 10px 28px rgba(0, 0, 0, 0.34);
    --obsidian-shadow-md: 0 22px 58px rgba(0, 0, 0, 0.48);
    --obsidian-shadow-lg: 0 36px 96px rgba(0, 0, 0, 0.62);
    --gold-glow-sm: 0 0 18px rgba(214, 165, 66, 0.16);
    --gold-glow-md: 0 0 34px rgba(214, 165, 66, 0.24);
    --gold-metal: linear-gradient(110deg, #765019 0%, #b9822c 18%, #f0cc72 38%, #fff2bd 48%, #d8a23c 59%, #8b5c18 82%, #e6c15d 100%);
    --gold-metal-soft: linear-gradient(110deg, #80602a, #e1bd68 38%, #fff0b0 50%, #b9822c 72%, #e6c15d);
    --focus-ring: 0 0 0 3px rgba(241, 210, 119, 0.28);
    --motion-fast: 180ms;
    --motion-normal: 300ms;
    --motion-slow: 620ms;
    --motion-ambient: 16s;
    --ease-obsidian: cubic-bezier(0.22, 1, 0.36, 1);

    /* Services-derived semantic typography */
    --type-display-xl: clamp(3rem, 8vw, 5.25rem);
    --type-display-l: clamp(2.5rem, 6.5vw, 4.25rem);
    --type-h1: clamp(2.25rem, 5.6vw, 4rem);
    --type-h2: clamp(1.85rem, 4.2vw, 3rem);
    --type-h3: clamp(1.25rem, 2.2vw, 1.65rem);
    --type-body-lg: clamp(1rem, 1.6vw, 1.2rem);
    --type-body: 1rem;
    --type-small: 0.8125rem;
    --type-meta: 0.75rem;
    --leading-display: 0.96;
    --leading-heading: 1.08;
    --leading-body: 1.62;
    /* Base */
    --bg: var(--obsidian-950);
    --bg-2: var(--obsidian-850);

    --text: var(--champagne-text);
    --muted: var(--muted-gold-text);
    --faint: rgba(255, 255, 255, 0.45);

    /* Gold / Ember accents */
    --gold-1: #b8860b;
    --gold-2: #f6d365;
    --gold-3: #d4af37;
    --ember: #ffb14a;
    --ember-2: #ff7a1a;

    /* Ukrainian blue (sparingly) */
    --blue: #2563eb;

    /* Surfaces */
    --glass: rgba(10, 10, 16, 0.56);
    --glass-2: rgba(10, 10, 16, 0.38);
    --border: rgba(246, 211, 101, 0.16); /* золота рамка */
    --border-2: rgba(255, 255, 255, 0.08);

    /* Shadows */
    --shadow: 0 18px 60px rgba(0, 0, 0, 0.55);
    --glow-gold: 0 0 26px rgba(246, 211, 101, 0.22);
    --glow-ember: 0 0 30px rgba(255, 177, 74, 0.18);

    /* Fonts */
    --font-family: "Geist", "Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
    --second-family: "Geist", "Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
    --third-family: "Bebas Neue", "Geist", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;

    /* Safe-area */
    --safe-area-inset-top: env(safe-area-inset-top, 0px);
    --safe-area-inset-bottom: env(safe-area-inset-bottom, 0px);
    --safe-area-inset-left: env(safe-area-inset-left, 0px);
    --safe-area-inset-right: env(safe-area-inset-right, 0px);
  }

  /* ========== RESET / BASE ========== */
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
    word-wrap: break-word;
  }

  html {
    height: -webkit-fill-available;
    scroll-behavior: smooth;
    overflow-x: hidden;
    -webkit-text-size-adjust: 100%;
    -moz-text-size-adjust: 100%;
    text-size-adjust: 100%;
  }

  body {
    font-family: var(--font-family);
    color: var(--text);
    min-height: 100vh;
    min-height: -webkit-fill-available;
    overflow-x: hidden;

    /* Якщо ти НЕ ставиш фон через ParticlesBackground wrapper,
       розкоментуй і використовуй фон прямо тут: */
    /* background:
      radial-gradient(900px 420px at 80% 18%, rgba(255, 177, 74, 0.14), transparent 60%),
      radial-gradient(900px 420px at 20% 86%, rgba(246, 211, 101, 0.10), transparent 58%),
      linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%),
      url("/bg-space.png");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed; */

    background:
      radial-gradient(ellipse at 78% 4%, rgba(128, 76, 29, 0.13), transparent 36%),
      radial-gradient(ellipse at 12% 66%, rgba(55, 42, 70, 0.12), transparent 42%),
      linear-gradient(145deg, var(--obsidian-950), var(--obsidian-850) 52%, #050406);
    background-attachment: fixed;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;

    padding: var(--safe-area-inset-top) var(--safe-area-inset-right)
      var(--safe-area-inset-bottom) var(--safe-area-inset-left);
  }

  /* Легкий “космічний” оверлей для читабельності + теплі підсвіти */
  body::before {
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    background:
      linear-gradient(117deg, transparent 0 42%, rgba(241, 210, 119, 0.018) 44%, transparent 47%),
      radial-gradient(700px 320px at 78% 22%, rgba(183, 116, 41, 0.08), transparent 60%),
      radial-gradient(900px 600px at 50% 50%, transparent, rgba(0, 0, 0, 0.52));
  }

  #root,
  main,
  .container {
    position: relative;
    z-index: 1;
    width: 100%;
    overflow-x: clip;
  }

  #root { position: relative; z-index: 1; }
  body.modal-open {
    overflow: hidden;
    position: fixed;
    width: 100%;
    height: 100%;
  }

  /* ========== TYPO ========== */
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: var(--second-family);
    font-weight: 700;
    letter-spacing: 0;
    color: var(--text);
  }

  h1 {
    font-size: var(--type-h1);
    line-height: var(--leading-display);
    letter-spacing: -0.035em;
    text-wrap: balance;
  }

  h2 {
    font-size: var(--type-h2);
    line-height: var(--leading-heading);
    letter-spacing: -0.025em;
    text-wrap: balance;
  }

  h3 {
    font-size: var(--type-h3);
    line-height: 1.16;
  }

  .type-display-xl { font-size: var(--type-display-xl); line-height: .92; letter-spacing: -.045em; }
  .type-display-l { font-size: var(--type-display-l); line-height: var(--leading-display); letter-spacing: -.04em; }
  .type-eyebrow { color: var(--gold-400); font-size: var(--type-meta); font-weight: 700; letter-spacing: .18em; text-transform: uppercase; }
  .type-body-lg { font-size: var(--type-body-lg); line-height: var(--leading-body); }
  .type-meta { font-size: var(--type-meta); letter-spacing: .08em; text-transform: uppercase; }
  .text-cream { color: var(--champagne-text); }

  .text-gold,
  .premium-heading em,
  .premium-heading strong {
    color: transparent;
    background: var(--gold-metal);
    background-clip: text;
    -webkit-background-clip: text;
    font-style: normal;
  }

  @keyframes vsGoldSweep {
    0% { transform: translate3d(-115%, 0, 0); }
    100% { transform: translate3d(115%, 0, 0); }
  }

  /* Клас для золотого заголовку (коли треба прям “преміум”) */
  .gold-gradient {
    background: var(--gold-metal);
    background-size: 180% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    filter: drop-shadow(0 8px 26px rgba(246, 211, 101, 0.12));
  }

  p,
  span,
  li {
    color: var(--text);
  }

  /* ========== LINKS / BUTTONS ========== */
  a {
    text-decoration: none;
    color: rgba(246, 211, 101, 0.92); /* золото */
    transition: color 200ms ease, filter 200ms ease;
  }
  a:hover {
    color: var(--gold-300);
    filter: drop-shadow(0 0 12px rgba(214, 165, 66, 0.2));
  }

  :focus-visible {
    outline: 1px solid var(--gold-300);
    outline-offset: 3px;
  }

  button {
    cursor: pointer;
    appearance: none;
    background: transparent;
    border: 0;
    border-radius: 0;
    transition: transform 220ms ease, filter 220ms ease, opacity 220ms ease;
  }
  button:active {
    transform: translateY(1px);
  }

  /* ========== MEDIA / FORMS ========== */
  img {
    display: block;
    max-width: 100%;
    height: auto;
    object-fit: cover;
    -webkit-user-drag: none;
  }

  ul,
  li {
    list-style: none;
  }

  input,
  textarea,
  button,
  select {
    font: inherit;
    font-size: 16px;
    color: var(--text);
    border-radius: 0;
    appearance: none;
    -webkit-appearance: none;
  }

  input,
  textarea {
    background: var(--glass-2);
    border: 1px solid var(--border-2);
    outline: none;
  }
  input:focus,
  textarea:focus {
    border-color: var(--border);
    box-shadow: var(--glow-gold);
  }

  ::selection {
    background: rgba(246, 211, 101, 0.24);
    color: var(--text);
  }

  /* Якщо хочеш показувати скролбар мінімально красиво */
  /* body::-webkit-scrollbar { width: 10px; }
  body::-webkit-scrollbar-thumb { background: rgba(246,211,101,0.18); border-radius: 10px; }
  body::-webkit-scrollbar-track { background: rgba(0,0,0,0.25); } */

  @supports (-webkit-touch-callout: none) {
    body {
      height: -webkit-fill-available;
    }
  }

  /* Зменшуємо рух для користувачів, які обрали reduced motion у системі. */
  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }
  }
`,Bk="modulepreload",Ik=function(e){return"/"+e},wy={},bt=function(t,n,a){let s=Promise.resolve();if(n&&n.length>0){let u=function(h){return Promise.all(h.map(m=>Promise.resolve(m).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};document.getElementsByTagName("link");const f=document.querySelector("meta[property=csp-nonce]"),d=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));s=u(n.map(h=>{if(h=Ik(h),h in wy)return;wy[h]=!0;const m=h.endsWith(".css"),g=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${g}`))return;const v=document.createElement("link");if(v.rel=m?"stylesheet":Bk,m||(v.as="script"),v.crossOrigin="",v.href=h,d&&v.setAttribute("nonce",d),document.head.appendChild(v),m)return new Promise((x,w)=>{v.addEventListener("load",x),v.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${h}`)))})}))}function l(u){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=u,window.dispatchEvent(f),!f.defaultPrevented)throw u}return s.then(u=>{for(const f of u||[])f.status==="rejected"&&l(f.reason);return t().catch(l)})},ng=E.createContext({});function Sa(e){const t=E.useRef(null);return t.current===null&&(t.current=e()),t.current}const $k=typeof window<"u",kl=$k?E.useLayoutEffect:E.useEffect,sd=E.createContext(null);function ig(e,t){e.indexOf(t)===-1&&e.push(t)}function gs(e,t){const n=e.indexOf(t);n>-1&&e.splice(n,1)}const ti=(e,t,n)=>n>t?t:n<e?e:n;let od=()=>{};const ka={},a5=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),r5=e=>typeof e=="object"&&e!==null,s5=e=>/^0[^.\s]+$/u.test(e);function o5(e){let t;return()=>(t===void 0&&(t=e()),t)}const on=e=>e,El=(...e)=>e.reduce((t,n)=>a=>n(t(a))),sr=(e,t,n)=>{const a=t-e;return a?(n-e)/a:1};class ag{constructor(){this.subscriptions=[]}add(t){return ig(this.subscriptions,t),()=>gs(this.subscriptions,t)}notify(t,n,a){const s=this.subscriptions.length;if(s)if(s===1)this.subscriptions[0](t,n,a);else for(let l=0;l<s;l++){const u=this.subscriptions[l];u&&u(t,n,a)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const ln=e=>e*1e3,Nn=e=>e/1e3,rg=(e,t)=>t?e*(1e3/t):0,Uk=(e,t,n)=>{const a=t-e;return((n-e)%a+a)%a+e},l5=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e,Hk=1e-7,Fk=12;function qk(e,t,n,a,s){let l,u,f=0;do u=t+(n-t)/2,l=l5(u,a,s)-e,l>0?n=u:t=u;while(Math.abs(l)>Hk&&++f<Fk);return u}function Tl(e,t,n,a){if(e===t&&n===a)return on;const s=l=>qk(l,0,1,e,n);return l=>l===0||l===1?l:l5(s(l),t,a)}const c5=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,sg=e=>t=>1-e(1-t),ld=Tl(.33,1.53,.69,.99),og=sg(ld),u5=c5(og),d5=e=>e>=1?1:(e*=2)<1?.5*og(e):.5*(2-Math.pow(2,-10*(e-1))),lg=e=>1-Math.sin(Math.acos(e)),f5=sg(lg),h5=c5(lg),Gk=Tl(.42,0,1,1),$i=Tl(0,0,.58,1),cg=Tl(.42,0,.58,1),p5=e=>Array.isArray(e)&&typeof e[0]!="number";function m5(e,t){return p5(e)?e[Uk(0,e.length,t)]:e}const g5=e=>Array.isArray(e)&&typeof e[0]=="number",Wk={linear:on,easeIn:Gk,easeInOut:cg,easeOut:$i,circIn:lg,circInOut:h5,circOut:f5,backIn:og,backInOut:u5,backOut:ld,anticipate:d5},Kk=e=>typeof e=="string",Sy=e=>{if(g5(e)){od(e.length===4);const[t,n,a,s]=e;return Tl(t,n,a,s)}else if(Kk(e))return Wk[e];return e},Kc=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function Yk(e){let t=new Set,n=new Set,a=!1,s=!1;const l=new WeakSet;let u={delta:0,timestamp:0,isProcessing:!1};function f(h){l.has(h)&&(d.schedule(h),e()),h(u)}const d={schedule:(h,m=!1,g=!1)=>{const x=g&&a?t:n;return m&&l.add(h),x.add(h),h},cancel:h=>{n.delete(h),l.delete(h)},process:h=>{if(u=h,a){s=!0;return}a=!0;const m=t;t=n,n=m,t.forEach(f),t.clear(),a=!1,s&&(s=!1,d.process(h))}};return d}const Xk=40;function b5(e,t){let n=!1,a=!0;const s={delta:0,timestamp:0,isProcessing:!1},l=()=>n=!0,u=Kc.reduce((j,D)=>(j[D]=Yk(l),j),{}),{setup:f,read:d,resolveKeyframes:h,preUpdate:m,update:g,preRender:v,render:x,postRender:w}=u,k=()=>{const j=ka.useManualTiming,D=j?s.timestamp:performance.now();n=!1,j||(s.delta=a?1e3/60:Math.max(Math.min(D-s.timestamp,Xk),1)),s.timestamp=D,s.isProcessing=!0,f.process(s),d.process(s),h.process(s),m.process(s),g.process(s),v.process(s),x.process(s),w.process(s),s.isProcessing=!1,n&&t&&(a=!1,e(k))},T=()=>{n=!0,a=!0,s.isProcessing||e(k)};return{schedule:Kc.reduce((j,D)=>{const R=u[D];return j[D]=(_,N=!1,L=!1)=>(n||T(),R.schedule(_,N,L)),j},{}),cancel:j=>{for(let D=0;D<Kc.length;D++)u[Kc[D]].cancel(j)},state:s,steps:u}}const{schedule:Ve,cancel:_n,state:Nt,steps:Kh}=b5(typeof requestAnimationFrame<"u"?requestAnimationFrame:on,!0);let hu;function Zk(){hu=void 0}const Jt={now:()=>(hu===void 0&&Jt.set(Nt.isProcessing||ka.useManualTiming?Nt.timestamp:performance.now()),hu),set:e=>{hu=e,queueMicrotask(Zk)}},y5=e=>t=>typeof t=="string"&&t.startsWith(e),v5=y5("--"),Qk=y5("var(--"),ug=e=>Qk(e)?Jk.test(e.split("/*")[0].trim()):!1,Jk=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function ky(e){return typeof e!="string"?!1:e.split("/*")[0].includes("var(--")}const Cs={test:e=>typeof e=="number",parse:parseFloat,transform:e=>e},cl={...Cs,transform:e=>ti(0,1,e)},Yc={...Cs,default:1},Ko=e=>Math.round(e*1e5)/1e5,dg=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function eE(e){return e==null}const tE=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,fg=(e,t)=>n=>!!(typeof n=="string"&&tE.test(n)&&n.startsWith(e)||t&&!eE(n)&&Object.prototype.hasOwnProperty.call(n,t)),x5=(e,t,n)=>a=>{if(typeof a!="string")return a;const[s,l,u,f]=a.match(dg);return{[e]:parseFloat(s),[t]:parseFloat(l),[n]:parseFloat(u),alpha:f!==void 0?parseFloat(f):1}},nE=e=>ti(0,255,e),Yh={...Cs,transform:e=>Math.round(nE(e))},Ja={test:fg("rgb","red"),parse:x5("red","green","blue"),transform:({red:e,green:t,blue:n,alpha:a=1})=>"rgba("+Yh.transform(e)+", "+Yh.transform(t)+", "+Yh.transform(n)+", "+Ko(cl.transform(a))+")"};function iE(e){let t="",n="",a="",s="";return e.length>5?(t=e.substring(1,3),n=e.substring(3,5),a=e.substring(5,7),s=e.substring(7,9)):(t=e.substring(1,2),n=e.substring(2,3),a=e.substring(3,4),s=e.substring(4,5),t+=t,n+=n,a+=a,s+=s),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(a,16),alpha:s?parseInt(s,16)/255:1}}const Wp={test:fg("#"),parse:iE,transform:Ja.transform},Al=e=>({test:t=>typeof t=="string"&&t.endsWith(e)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${t}${e}`}),Ni=Al("deg"),yi=Al("%"),pe=Al("px"),aE=Al("vh"),rE=Al("vw"),Ey={...yi,parse:e=>yi.parse(e)/100,transform:e=>yi.transform(e*100)},ls={test:fg("hsl","hue"),parse:x5("hue","saturation","lightness"),transform:({hue:e,saturation:t,lightness:n,alpha:a=1})=>"hsla("+Math.round(e)+", "+yi.transform(Ko(t))+", "+yi.transform(Ko(n))+", "+Ko(cl.transform(a))+")"},wt={test:e=>Ja.test(e)||Wp.test(e)||ls.test(e),parse:e=>Ja.test(e)?Ja.parse(e):ls.test(e)?ls.parse(e):Wp.parse(e),transform:e=>typeof e=="string"?e:e.hasOwnProperty("red")?Ja.transform(e):ls.transform(e),getAnimatableNone:e=>{const t=wt.parse(e);return t.alpha=0,wt.transform(t)}},sE=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function oE(e){var t,n;return isNaN(e)&&typeof e=="string"&&(((t=e.match(dg))==null?void 0:t.length)||0)+(((n=e.match(sE))==null?void 0:n.length)||0)>0}const w5="number",S5="color",lE="var",cE="var(",Ty="${}",uE=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function bs(e){const t=e.toString(),n=[],a={color:[],number:[],var:[]},s=[];let l=0;const f=t.replace(uE,d=>(wt.test(d)?(a.color.push(l),s.push(S5),n.push(wt.parse(d))):d.startsWith(cE)?(a.var.push(l),s.push(lE),n.push(d)):(a.number.push(l),s.push(w5),n.push(parseFloat(d))),++l,Ty)).split(Ty);return{values:n,split:f,indexes:a,types:s}}function dE(e){return bs(e).values}function k5({split:e,types:t}){const n=e.length;return a=>{let s="";for(let l=0;l<n;l++)if(s+=e[l],a[l]!==void 0){const u=t[l];u===w5?s+=Ko(a[l]):u===S5?s+=wt.transform(a[l]):s+=a[l]}return s}}function fE(e){return k5(bs(e))}const hE=e=>typeof e=="number"?0:wt.test(e)?wt.getAnimatableNone(e):e,pE=(e,t)=>typeof e=="number"?t!=null&&t.trim().endsWith("/")?e:0:hE(e);function mE(e){const t=bs(e);return k5(t)(t.values.map((a,s)=>pE(a,t.split[s])))}const Zn={test:oE,parse:dE,createTransformer:fE,getAnimatableNone:mE};function Xh(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function gE({hue:e,saturation:t,lightness:n,alpha:a}){e/=360,t/=100,n/=100;let s=0,l=0,u=0;if(!t)s=l=u=n;else{const f=n<.5?n*(1+t):n+t-n*t,d=2*n-f;s=Xh(d,f,e+1/3),l=Xh(d,f,e),u=Xh(d,f,e-1/3)}return{red:Math.round(s*255),green:Math.round(l*255),blue:Math.round(u*255),alpha:a}}function Ou(e,t){return n=>n>0?t:e}const Ye=(e,t,n)=>e+(t-e)*n,Zh=(e,t,n)=>{const a=e*e,s=n*(t*t-a)+a;return s<0?0:Math.sqrt(s)},bE=[Wp,Ja,ls],yE=e=>bE.find(t=>t.test(e));function Ay(e){const t=yE(e);if(!t)return!1;let n=t.parse(e);return t===ls&&(n=gE(n)),n}const Cy=(e,t)=>{const n=Ay(e),a=Ay(t);if(!n||!a)return Ou(e,t);const s={...n};return l=>(s.red=Zh(n.red,a.red,l),s.green=Zh(n.green,a.green,l),s.blue=Zh(n.blue,a.blue,l),s.alpha=Ye(n.alpha,a.alpha,l),Ja.transform(s))},Kp=new Set(["none","hidden"]);function vE(e,t){return Kp.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}function xE(e,t){return n=>Ye(e,t,n)}function hg(e){return typeof e=="number"?xE:typeof e=="string"?ug(e)?Ou:wt.test(e)?Cy:kE:Array.isArray(e)?E5:typeof e=="object"?wt.test(e)?Cy:wE:Ou}function E5(e,t){const n=[...e],a=n.length,s=e.map((l,u)=>hg(l)(l,t[u]));return l=>{for(let u=0;u<a;u++)n[u]=s[u](l);return n}}function wE(e,t){const n={...e,...t},a={};for(const s in n)e[s]!==void 0&&t[s]!==void 0&&(a[s]=hg(e[s])(e[s],t[s]));return s=>{for(const l in a)n[l]=a[l](s);return n}}function SE(e,t){const n=[],a={color:0,var:0,number:0};for(let s=0;s<t.values.length;s++){const l=t.types[s],u=e.indexes[l][a[l]],f=e.values[u]??0;n[s]=f,a[l]++}return n}const kE=(e,t)=>{const n=Zn.createTransformer(t),a=bs(e),s=bs(t);return a.indexes.var.length===s.indexes.var.length&&a.indexes.color.length===s.indexes.color.length&&a.indexes.number.length>=s.indexes.number.length?Kp.has(e)&&!s.values.length||Kp.has(t)&&!a.values.length?vE(e,t):El(E5(SE(a,s),s.values),n):Ou(e,t)};function T5(e,t,n){return typeof e=="number"&&typeof t=="number"&&typeof n=="number"?Ye(e,t,n):hg(e)(e,t)}const EE=e=>{const t=({timestamp:n})=>e(n);return{start:(n=!0)=>Ve.update(t,n),stop:()=>_n(t),now:()=>Nt.isProcessing?Nt.timestamp:Jt.now()}},A5=(e,t,n=10)=>{let a="";const s=Math.max(Math.round(t/n),2);for(let l=0;l<s;l++)a+=Math.round(e(l/(s-1))*1e4)/1e4+", ";return`linear(${a.substring(0,a.length-2)})`},Lu=2e4;function pg(e){let t=0;const n=50;let a=e.next(t);for(;!a.done&&t<Lu;)t+=n,a=e.next(t);return t>=Lu?1/0:t}function C5(e,t=100,n){const a=n({...e,keyframes:[0,t]}),s=Math.min(pg(a),Lu);return{type:"keyframes",ease:l=>a.next(s*l).value/t,duration:Nn(s)}}const ft={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function Yp(e,t){return e*Math.sqrt(1-t*t)}const TE=12;function AE(e,t,n){let a=n;for(let s=1;s<TE;s++)a=a-e(a)/t(a);return a}const Qh=.001;function CE({duration:e=ft.duration,bounce:t=ft.bounce,velocity:n=ft.velocity,mass:a=ft.mass}){let s,l,u=1-t;u=ti(ft.minDamping,ft.maxDamping,u),e=ti(ft.minDuration,ft.maxDuration,Nn(e)),u<1?(s=h=>{const m=h*u,g=m*e,v=m-n,x=Yp(h,u),w=Math.exp(-g);return Qh-v/x*w},l=h=>{const g=h*u*e,v=g*n+n,x=Math.pow(u,2)*Math.pow(h,2)*e,w=Math.exp(-g),k=Yp(Math.pow(h,2),u);return(-s(h)+Qh>0?-1:1)*((v-x)*w)/k}):(s=h=>{const m=Math.exp(-h*e),g=(h-n)*e+1;return-Qh+m*g},l=h=>{const m=Math.exp(-h*e),g=(n-h)*(e*e);return m*g});const f=5/e,d=AE(s,l,f);if(e=ln(e),isNaN(d))return{stiffness:ft.stiffness,damping:ft.damping,duration:e};{const h=Math.pow(d,2)*a;return{stiffness:h,damping:u*2*Math.sqrt(a*h),duration:e}}}const ME=["duration","bounce"],jE=["stiffness","damping","mass"];function My(e,t){return t.some(n=>e[n]!==void 0)}function RE(e){let t={velocity:ft.velocity,stiffness:ft.stiffness,damping:ft.damping,mass:ft.mass,isResolvedFromDuration:!1,...e};if(!My(e,jE)&&My(e,ME))if(t.velocity=0,e.visualDuration){const n=e.visualDuration,a=2*Math.PI/(n*1.2),s=a*a,l=2*ti(.05,1,1-(e.bounce||0))*Math.sqrt(s);t={...t,mass:ft.mass,stiffness:s,damping:l}}else{const n=CE({...e,velocity:0});t={...t,...n,mass:ft.mass},t.isResolvedFromDuration=!0}return t}function ul(e=ft.visualDuration,t=ft.bounce){const n=typeof e!="object"?{visualDuration:e,keyframes:[0,1],bounce:t}:e;let{restSpeed:a,restDelta:s}=n;const l=n.keyframes[0],u=n.keyframes[n.keyframes.length-1],f={done:!1,value:l},{stiffness:d,damping:h,mass:m,duration:g,velocity:v,isResolvedFromDuration:x}=RE({...n,velocity:-Nn(n.velocity||0)}),w=v||0,k=h/(2*Math.sqrt(d*m)),T=u-l,C=Nn(Math.sqrt(d/m)),A=Math.abs(T)<5;a||(a=A?ft.restSpeed.granular:ft.restSpeed.default),s||(s=A?ft.restDelta.granular:ft.restDelta.default);let j,D,R,_,N,L;if(k<1)R=Yp(C,k),_=(w+k*C*T)/R,j=F=>{const $=Math.exp(-k*C*F);return u-$*(_*Math.sin(R*F)+T*Math.cos(R*F))},N=k*C*_+T*R,L=k*C*T-_*R,D=F=>Math.exp(-k*C*F)*(N*Math.sin(R*F)+L*Math.cos(R*F));else if(k===1){j=$=>u-Math.exp(-C*$)*(T+(w+C*T)*$);const F=w+C*T;D=$=>Math.exp(-C*$)*(C*F*$-w)}else{const F=C*Math.sqrt(k*k-1);j=U=>{const ee=Math.exp(-k*C*U),O=Math.min(F*U,300);return u-ee*((w+k*C*T)*Math.sinh(O)+F*T*Math.cosh(O))/F};const $=(w+k*C*T)/F,X=k*C*$-T*F,te=k*C*T-$*F;D=U=>{const ee=Math.exp(-k*C*U),O=Math.min(F*U,300);return ee*(X*Math.sinh(O)+te*Math.cosh(O))}}const W={calculatedDuration:x&&g||null,velocity:F=>ln(D(F)),next:F=>{if(!x&&k<1){const X=Math.exp(-k*C*F),te=Math.sin(R*F),U=Math.cos(R*F),ee=u-X*(_*te+T*U),O=ln(X*(N*te+L*U));return f.done=Math.abs(O)<=a&&Math.abs(u-ee)<=s,f.value=f.done?u:ee,f}const $=j(F);if(x)f.done=F>=g;else{const X=ln(D(F));f.done=Math.abs(X)<=a&&Math.abs(u-$)<=s}return f.value=f.done?u:$,f},toString:()=>{const F=Math.min(pg(W),Lu),$=A5(X=>W.next(F*X).value,F,30);return F+"ms "+$},toTransition:()=>{}};return W}ul.applyToOptions=e=>{const t=C5(e,100,ul);return e.ease=t.ease,e.duration=ln(t.duration),e.type="keyframes",e};const OE=5;function M5(e,t,n){const a=Math.max(t-OE,0);return rg(n-e(a),t-a)}function Xp({keyframes:e,velocity:t=0,power:n=.8,timeConstant:a=325,bounceDamping:s=10,bounceStiffness:l=500,modifyTarget:u,min:f,max:d,restDelta:h=.5,restSpeed:m}){const g=e[0],v={done:!1,value:g},x=L=>f!==void 0&&L<f||d!==void 0&&L>d,w=L=>f===void 0?d:d===void 0||Math.abs(f-L)<Math.abs(d-L)?f:d;let k=n*t;const T=g+k,C=u===void 0?T:u(T);C!==T&&(k=C-g);const A=L=>-k*Math.exp(-L/a),j=L=>C+A(L),D=L=>{const W=A(L),F=j(L);v.done=Math.abs(W)<=h,v.value=v.done?C:F};let R,_;const N=L=>{x(v.value)&&(R=L,_=ul({keyframes:[v.value,w(v.value)],velocity:M5(j,L,v.value),damping:s,stiffness:l,restDelta:h,restSpeed:m}))};return N(0),{calculatedDuration:null,next:L=>{let W=!1;return!_&&R===void 0&&(W=!0,D(L),N(L)),R!==void 0&&L>=R?_.next(L-R):(!W&&D(L),v)}}}function LE(e,t,n){const a=[],s=n||ka.mix||T5,l=e.length-1;for(let u=0;u<l;u++){let f=s(e[u],e[u+1]);if(t){const d=Array.isArray(t)?t[u]||on:t;f=El(d,f)}a.push(f)}return a}function mg(e,t,{clamp:n=!0,ease:a,mixer:s}={}){const l=e.length;if(od(l===t.length),l===1)return()=>t[0];if(l===2&&t[0]===t[1])return()=>t[1];const u=e[0]===e[1];e[0]>e[l-1]&&(e=[...e].reverse(),t=[...t].reverse());const f=LE(t,a,s),d=f.length,h=m=>{if(u&&m<e[0])return t[0];let g=0;if(d>1)for(;g<e.length-2&&!(m<e[g+1]);g++);const v=sr(e[g],e[g+1],m);return f[g](v)};return n?m=>h(ti(e[0],e[l-1],m)):h}function j5(e,t){const n=e[e.length-1];for(let a=1;a<=t;a++){const s=sr(0,t,a);e.push(Ye(n,1,s))}}function gg(e){const t=[0];return j5(t,e.length-1),t}function zE(e,t){return e.map(n=>n*t)}function DE(e,t){return e.map(()=>t||cg).splice(0,e.length-1)}function Yo({duration:e=300,keyframes:t,times:n,ease:a="easeInOut"}){const s=p5(a)?a.map(Sy):Sy(a),l={done:!1,value:t[0]},u=zE(n&&n.length===t.length?n:gg(t),e),f=mg(u,t,{ease:Array.isArray(s)?s:DE(t,s)});return{calculatedDuration:e,next:d=>(l.value=f(d),l.done=d>=e,l)}}const NE=e=>e!==null;function cd(e,{repeat:t,repeatType:n="loop"},a,s=1){const l=e.filter(NE),f=s<0||t&&n!=="loop"&&t%2===1?0:l.length-1;return!f||a===void 0?l[f]:a}const VE={decay:Xp,inertia:Xp,tween:Yo,keyframes:Yo,spring:ul};function R5(e){typeof e.type=="string"&&(e.type=VE[e.type])}class bg{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(t=>{this.resolve=t})}notifyFinished(){this.resolve()}then(t,n){return this.finished.then(t,n)}}const _E=e=>e/100;class dl extends bg{constructor(t){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var a,s;const{motionValue:n}=this.options;n&&n.updatedAt!==Jt.now()&&this.tick(Jt.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(s=(a=this.options).onStop)==null||s.call(a))},this.options=t,this.initAnimation(),this.play(),t.autoplay===!1&&this.pause()}initAnimation(){const{options:t}=this;R5(t);const{type:n=Yo,repeat:a=0,repeatDelay:s=0,repeatType:l,velocity:u=0}=t;let{keyframes:f}=t;const d=n||Yo;d!==Yo&&typeof f[0]!="number"&&(this.mixKeyframes=El(_E,T5(f[0],f[1])),f=[0,100]);const h=d({...t,keyframes:f});l==="mirror"&&(this.mirroredGenerator=d({...t,keyframes:[...f].reverse(),velocity:-u})),h.calculatedDuration===null&&(h.calculatedDuration=pg(h));const{calculatedDuration:m}=h;this.calculatedDuration=m,this.resolvedDuration=m+s,this.totalDuration=this.resolvedDuration*(a+1)-s,this.generator=h}updateTime(t){const n=Math.round(t-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=n}tick(t,n=!1){const{generator:a,totalDuration:s,mixKeyframes:l,mirroredGenerator:u,resolvedDuration:f,calculatedDuration:d}=this;if(this.startTime===null)return a.next(0);const{delay:h=0,keyframes:m,repeat:g,repeatType:v,repeatDelay:x,type:w,onUpdate:k,finalKeyframe:T}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,t):this.speed<0&&(this.startTime=Math.min(t-s/this.speed,this.startTime)),n?this.currentTime=t:this.updateTime(t);const C=this.currentTime-h*(this.playbackSpeed>=0?1:-1),A=this.playbackSpeed>=0?C<0:C>s;this.currentTime=Math.max(C,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=s);let j=this.currentTime,D=a;if(g){const L=Math.min(this.currentTime,s)/f;let W=Math.floor(L),F=L%1;!F&&L>=1&&(F=1),F===1&&W--,W=Math.min(W,g+1),!!(W%2)&&(v==="reverse"?(F=1-F,x&&(F-=x/f)):v==="mirror"&&(D=u)),j=ti(0,1,F)*f}let R;A?(this.delayState.value=m[0],R=this.delayState):R=D.next(j),l&&!A&&(R.value=l(R.value));let{done:_}=R;!A&&d!==null&&(_=this.playbackSpeed>=0?this.currentTime>=s:this.currentTime<=0);const N=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&_);return N&&w!==Xp&&(R.value=cd(m,this.options,T,this.speed)),k&&k(R.value),N&&this.finish(),R}then(t,n){return this.finished.then(t,n)}get duration(){return Nn(this.calculatedDuration)}get iterationDuration(){const{delay:t=0}=this.options||{};return this.duration+Nn(t)}get time(){return Nn(this.currentTime)}set time(t){t=ln(t),this.currentTime=t,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=t:this.driver&&(this.startTime=this.driver.now()-t/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=t,this.tick(t))}getGeneratorVelocity(){const t=this.currentTime;if(t<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(t);const n=this.generator.next(t).value;return M5(a=>this.generator.next(a).value,t,n)}get speed(){return this.playbackSpeed}set speed(t){const n=this.playbackSpeed!==t;n&&this.driver&&this.updateTime(Jt.now()),this.playbackSpeed=t,n&&this.driver&&(this.time=Nn(this.currentTime))}play(){var s,l;if(this.isStopped)return;const{driver:t=EE,startTime:n}=this.options;this.driver||(this.driver=t(u=>this.tick(u))),(l=(s=this.options).onPlay)==null||l.call(s);const a=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=a):this.holdTime!==null?this.startTime=a-this.holdTime:this.startTime||(this.startTime=n??a),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Jt.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var t,n;this.notifyFinished(),this.teardown(),this.state="finished",(n=(t=this.options).onComplete)==null||n.call(t)}cancel(){var t,n;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(n=(t=this.options).onCancel)==null||n.call(t)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(t){return this.startTime=0,this.tick(t,!0)}attachTimeline(t){var n;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(n=this.driver)==null||n.stop(),t.observe(this)}}function PE(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}const er=e=>e*180/Math.PI,Zp=e=>{const t=er(Math.atan2(e[1],e[0]));return Qp(t)},BE={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:Zp,rotateZ:Zp,skewX:e=>er(Math.atan(e[1])),skewY:e=>er(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},Qp=e=>(e=e%360,e<0&&(e+=360),e),jy=Zp,Ry=e=>Math.sqrt(e[0]*e[0]+e[1]*e[1]),Oy=e=>Math.sqrt(e[4]*e[4]+e[5]*e[5]),IE={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Ry,scaleY:Oy,scale:e=>(Ry(e)+Oy(e))/2,rotateX:e=>Qp(er(Math.atan2(e[6],e[5]))),rotateY:e=>Qp(er(Math.atan2(-e[2],e[0]))),rotateZ:jy,rotate:jy,skewX:e=>er(Math.atan(e[4])),skewY:e=>er(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function Jp(e){return e.includes("scale")?1:0}function em(e,t){if(!e||e==="none")return Jp(t);const n=e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let a,s;if(n)a=IE,s=n;else{const f=e.match(/^matrix\(([-\d.e\s,]+)\)$/u);a=BE,s=f}if(!s)return Jp(t);const l=a[t],u=s[1].split(",").map(UE);return typeof l=="function"?l(u):u[l]}const $E=(e,t)=>{const{transform:n="none"}=getComputedStyle(e);return em(n,t)};function UE(e){return parseFloat(e.trim())}const Ms=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],js=new Set([...Ms,"pathRotation"]),Ly=e=>e===Cs||e===pe,HE=new Set(["x","y","z"]),FE=Ms.filter(e=>!HE.has(e));function qE(e){const t=[];return FE.forEach(n=>{const a=e.getValue(n);a!==void 0&&(t.push([n,a.get()]),a.set(n.startsWith("scale")?1:0))}),t}const ya={width:({x:e},{paddingLeft:t="0",paddingRight:n="0",boxSizing:a})=>{const s=e.max-e.min;return a==="border-box"?s:s-parseFloat(t)-parseFloat(n)},height:({y:e},{paddingTop:t="0",paddingBottom:n="0",boxSizing:a})=>{const s=e.max-e.min;return a==="border-box"?s:s-parseFloat(t)-parseFloat(n)},top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:(e,{transform:t})=>em(t,"x"),y:(e,{transform:t})=>em(t,"y")};ya.translateX=ya.x;ya.translateY=ya.y;const tr=new Set;let tm=!1,nm=!1,im=!1;function O5(){if(nm){const e=Array.from(tr).filter(a=>a.needsMeasurement),t=new Set(e.map(a=>a.element)),n=new Map;t.forEach(a=>{const s=qE(a);s.length&&(n.set(a,s),a.render())}),e.forEach(a=>a.measureInitialState()),t.forEach(a=>{a.render();const s=n.get(a);s&&s.forEach(([l,u])=>{var f;(f=a.getValue(l))==null||f.set(u)})}),e.forEach(a=>a.measureEndState()),e.forEach(a=>{a.suspendedScrollY!==void 0&&window.scrollTo(0,a.suspendedScrollY)})}nm=!1,tm=!1,tr.forEach(e=>e.complete(im)),tr.clear()}function L5(){tr.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(nm=!0)})}function GE(){im=!0,L5(),O5(),im=!1}class yg{constructor(t,n,a,s,l,u=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...t],this.onComplete=n,this.name=a,this.motionValue=s,this.element=l,this.isAsync=u}scheduleResolve(){this.state="scheduled",this.isAsync?(tr.add(this),tm||(tm=!0,Ve.read(L5),Ve.resolveKeyframes(O5))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:t,name:n,element:a,motionValue:s}=this;if(t[0]===null){const l=s==null?void 0:s.get(),u=t[t.length-1];if(l!==void 0)t[0]=l;else if(a&&n){const f=a.readValue(n,u);f!=null&&(t[0]=f)}t[0]===void 0&&(t[0]=u),s&&l===void 0&&s.set(t[0])}PE(t)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(t=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,t),tr.delete(this)}cancel(){this.state==="scheduled"&&(tr.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const WE=e=>e.startsWith("--");function z5(e,t,n){WE(t)?e.style.setProperty(t,n):e.style[t]=n}const KE={};function vg(e,t){const n=o5(e);return()=>KE[t]??n()}const xg=vg(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),D5=vg(()=>window.ViewTimeline!==void 0,"viewTimeline"),N5=vg(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),Uo=([e,t,n,a])=>`cubic-bezier(${e}, ${t}, ${n}, ${a})`,zy={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Uo([0,.65,.55,1]),circOut:Uo([.55,0,1,.45]),backIn:Uo([.31,.01,.66,-.59]),backOut:Uo([.33,1.53,.69,.99])};function V5(e,t){if(e)return typeof e=="function"?N5()?A5(e,t):"ease-out":g5(e)?Uo(e):Array.isArray(e)?e.map(n=>V5(n,t)||zy.easeOut):zy[e]}function YE(e,t,n,{delay:a=0,duration:s=300,repeat:l=0,repeatType:u="loop",ease:f="easeOut",times:d}={},h=void 0){const m={[t]:n};d&&(m.offset=d);const g=V5(f,s);Array.isArray(g)&&(m.easing=g);const v={delay:a,duration:s,easing:Array.isArray(g)?"linear":g,fill:"both",iterations:l+1,direction:u==="reverse"?"alternate":"normal"};return h&&(v.pseudoElement=h),e.animate(m,v)}function wg(e){return typeof e=="function"&&"applyToOptions"in e}function XE({type:e,...t}){return wg(e)&&N5()?e.applyToOptions(t):(t.duration??(t.duration=300),t.ease??(t.ease="easeOut"),t)}class _5 extends bg{constructor(t){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!t)return;const{element:n,name:a,keyframes:s,pseudoElement:l,allowFlatten:u=!1,finalKeyframe:f,onComplete:d}=t;this.isPseudoElement=!!l,this.allowFlatten=u,this.options=t,od(typeof t.type!="string");const h=XE(t);this.animation=YE(n,a,s,h,l),h.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!l){const m=cd(s,this.options,f,this.speed);this.updateMotionValue&&this.updateMotionValue(m),z5(n,a,m),this.animation.cancel()}d==null||d(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var t,n;(n=(t=this.animation).finish)==null||n.call(t)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:t}=this;t==="idle"||t==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var n,a,s;const t=(n=this.options)==null?void 0:n.element;!this.isPseudoElement&&(t!=null&&t.isConnected)&&((s=(a=this.animation).commitStyles)==null||s.call(a))}get duration(){var n,a;const t=((a=(n=this.animation.effect)==null?void 0:n.getComputedTiming)==null?void 0:a.call(n).duration)||0;return Nn(Number(t))}get iterationDuration(){const{delay:t=0}=this.options||{};return this.duration+Nn(t)}get time(){return Nn(Number(this.animation.currentTime)||0)}set time(t){const n=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=ln(t),n&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(t){t<0&&(this.finishedTime=null),this.animation.playbackRate=t}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(t){this.manualStartTime=this.animation.startTime=t}attachTimeline({timeline:t,rangeStart:n,rangeEnd:a,observe:s}){var l;return this.allowFlatten&&((l=this.animation.effect)==null||l.updateTiming({easing:"linear"})),this.animation.onfinish=null,t&&xg()?(this.animation.timeline=t,n&&(this.animation.rangeStart=n),a&&(this.animation.rangeEnd=a),on):s(this)}}const P5={anticipate:d5,backInOut:u5,circInOut:h5};function ZE(e){return e in P5}function QE(e){typeof e.ease=="string"&&ZE(e.ease)&&(e.ease=P5[e.ease])}const Jh=10;class JE extends _5{constructor(t){QE(t),R5(t),super(t),t.startTime!==void 0&&t.autoplay!==!1&&(this.startTime=t.startTime),this.options=t}updateMotionValue(t){const{motionValue:n,onUpdate:a,onComplete:s,element:l,...u}=this.options;if(!n)return;if(t!==void 0){n.set(t);return}const f=new dl({...u,autoplay:!1}),d=Math.max(Jh,Jt.now()-this.startTime),h=ti(0,Jh,d-Jh),m=f.sample(d).value,{name:g}=this.options;l&&g&&z5(l,g,m),n.setWithVelocity(f.sample(Math.max(0,d-h)).value,m,h),f.stop()}}const Dy=(e,t)=>t==="zIndex"?!1:!!(typeof e=="number"||Array.isArray(e)||typeof e=="string"&&(Zn.test(e)||e==="0")&&!e.startsWith("url("));function eT(e){const t=e[0];if(e.length===1)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}function tT(e,t,n,a){const s=e[0];if(s===null)return!1;if(t==="display"||t==="visibility")return!0;const l=e[e.length-1],u=Dy(s,t),f=Dy(l,t);return!u||!f?!1:eT(e)||(n==="spring"||wg(n))&&a}function am(e){e.duration=0,e.type="keyframes"}const B5=new Set(["opacity","clipPath","filter","transform","backgroundColor"]),nT=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function iT(e){for(let t=0;t<e.length;t++)if(typeof e[t]=="string"&&nT.test(e[t]))return!0;return!1}const aT=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),rT=o5(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function sT(e){var g;const{motionValue:t,name:n,repeatDelay:a,repeatType:s,damping:l,type:u,keyframes:f}=e,d=(g=t==null?void 0:t.owner)==null?void 0:g.current;if(!(d instanceof HTMLElement)&&!(d instanceof SVGElement))return!1;const{onUpdate:h,transformTemplate:m}=t.owner.getProps();return rT()&&n&&(B5.has(n)||aT.has(n)&&iT(f))&&(n!=="transform"||!m)&&!h&&!a&&s!=="mirror"&&l!==0&&u!=="inertia"}const oT=40;class lT extends bg{constructor({autoplay:t=!0,delay:n=0,type:a="keyframes",repeat:s=0,repeatDelay:l=0,repeatType:u="loop",keyframes:f,name:d,motionValue:h,element:m,...g}){var w;super(),this.stop=()=>{var k,T;this._animation&&(this._animation.stop(),(k=this.stopTimeline)==null||k.call(this)),(T=this.keyframeResolver)==null||T.cancel()},this.createdAt=Jt.now();const v={autoplay:t,delay:n,type:a,repeat:s,repeatDelay:l,repeatType:u,name:d,motionValue:h,element:m,...g},x=(m==null?void 0:m.KeyframeResolver)||yg;this.keyframeResolver=new x(f,(k,T,C)=>this.onKeyframesResolved(k,T,v,!C),d,h,m),(w=this.keyframeResolver)==null||w.scheduleResolve()}onKeyframesResolved(t,n,a,s){var C,A;this.keyframeResolver=void 0;const{name:l,type:u,velocity:f,delay:d,isHandoff:h,onUpdate:m}=a;this.resolvedAt=Jt.now();let g=!0;tT(t,l,u,f)||(g=!1,(ka.instantAnimations||!d)&&(m==null||m(cd(t,a,n))),t[0]=t[t.length-1],am(a),a.repeat=0);const x={startTime:s?this.resolvedAt?this.resolvedAt-this.createdAt>oT?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:n,...a,keyframes:t},w=g&&!h&&sT(x),k=(A=(C=x.motionValue)==null?void 0:C.owner)==null?void 0:A.current;let T;if(w)try{T=new JE({...x,element:k})}catch{T=new dl(x)}else T=new dl(x);T.finished.then(()=>{this.notifyFinished()}).catch(on),this.pendingTimeline&&(this.stopTimeline=T.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=T}get finished(){return this._animation?this.animation.finished:this._finished}then(t,n){return this.finished.finally(t).then(()=>{})}get animation(){var t;return this._animation||((t=this.keyframeResolver)==null||t.resume(),GE()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(t){this.animation.time=t}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(t){this.animation.speed=t}get startTime(){return this.animation.startTime}attachTimeline(t){return this._animation?this.stopTimeline=this.animation.attachTimeline(t):this.pendingTimeline=t,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var t;this._animation&&this.animation.cancel(),(t=this.keyframeResolver)==null||t.cancel()}}class cT{constructor(t){this.stop=()=>this.runAll("stop"),this.animations=t.filter(Boolean)}get finished(){return Promise.all(this.animations.map(t=>t.finished))}getAll(t){return this.animations[0][t]}setAll(t,n){for(let a=0;a<this.animations.length;a++)this.animations[a][t]=n}attachTimeline(t){const n=this.animations.map(a=>a.attachTimeline(t));return()=>{n.forEach((a,s)=>{a&&a(),this.animations[s].stop()})}}get time(){return this.getAll("time")}set time(t){this.setAll("time",t)}get speed(){return this.getAll("speed")}set speed(t){this.setAll("speed",t)}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return Ny(this.animations,"duration")}get iterationDuration(){return Ny(this.animations,"iterationDuration")}runAll(t){this.animations.forEach(n=>n[t]())}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}function Ny(e,t){let n=0;for(let a=0;a<e.length;a++){const s=e[a][t];s!==null&&s>n&&(n=s)}return n}class uT extends cT{then(t,n){return this.finished.finally(t).then(()=>{})}}function I5(e,t,n,a=0,s=1){const l=Array.from(e).sort((h,m)=>h.sortNodePosition(m)).indexOf(t),u=e.size,f=(u-1)*a;return typeof n=="function"?n(l,u):s===1?l*a:f-l*a}const Vy=30,dT=e=>!isNaN(parseFloat(e)),Xo={current:void 0};class fT{constructor(t,n={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=a=>{var l;const s=Jt.now();if(this.updatedAt!==s&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(a),this.current!==this.prev&&((l=this.events.change)==null||l.notify(this.current),this.dependents))for(const u of this.dependents)u.dirty()},this.hasAnimated=!1,this.setCurrent(t),this.owner=n.owner}setCurrent(t){this.current=t,this.updatedAt=Jt.now(),this.canTrackVelocity===null&&t!==void 0&&(this.canTrackVelocity=dT(this.current))}setPrevFrameValue(t=this.current){this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt}onChange(t){return this.on("change",t)}on(t,n){this.events[t]||(this.events[t]=new ag);const a=this.events[t].add(n);return t==="change"?()=>{a(),Ve.read(()=>{this.events.change.getSize()||this.stop()})}:a}clearListeners(){for(const t in this.events)this.events[t].clear()}attach(t,n){this.passiveEffect=t,this.stopPassiveEffect=n}set(t){this.passiveEffect?this.passiveEffect(t,this.updateAndNotify):this.updateAndNotify(t)}setWithVelocity(t,n,a){this.set(n),this.prev=void 0,this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt-a}jump(t,n=!0){this.updateAndNotify(t),this.prev=t,this.prevUpdatedAt=this.prevFrameValue=void 0,n&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var t;(t=this.events.change)==null||t.notify(this.current)}addDependent(t){this.dependents||(this.dependents=new Set),this.dependents.add(t)}removeDependent(t){this.dependents&&this.dependents.delete(t)}get(){return Xo.current&&Xo.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){const t=Jt.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||t-this.updatedAt>Vy)return 0;const n=Math.min(this.updatedAt-this.prevUpdatedAt,Vy);return rg(parseFloat(this.current)-parseFloat(this.prevFrameValue),n)}start(t){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.animation=t(n),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var t,n;(t=this.dependents)==null||t.clear(),(n=this.events.destroy)==null||n.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Vn(e,t){return new fT(e,t)}function $5(e,t){if(e!=null&&e.inherit&&t){const{inherit:n,...a}=e;return{...t,...a}}return e}function Sg(e,t){const n=(e==null?void 0:e[t])??(e==null?void 0:e.default)??e;return n!==e?$5(n,e):n}const hT={type:"spring",stiffness:500,damping:25,restSpeed:10},pT=e=>({type:"spring",stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),mT={type:"keyframes",duration:.8},gT={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},bT=(e,{keyframes:t})=>t.length>2?mT:js.has(e)?e.startsWith("scale")?pT(t[1]):hT:gT,yT=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function vT(e){for(const t in e)if(!yT.has(t))return!0;return!1}const kg=(e,t,n,a={},s,l)=>u=>{const f=Sg(a,e)||{},d=f.delay||a.delay||0;let{elapsed:h=0}=a;h=h-ln(d);const m={keyframes:Array.isArray(n)?n:[null,n],ease:"easeOut",velocity:t.getVelocity(),...f,delay:-h,onUpdate:v=>{t.set(v),f.onUpdate&&f.onUpdate(v)},onComplete:()=>{u(),f.onComplete&&f.onComplete()},name:e,motionValue:t,element:l?void 0:s};vT(f)||Object.assign(m,bT(e,m)),m.duration&&(m.duration=ln(m.duration)),m.repeatDelay&&(m.repeatDelay=ln(m.repeatDelay)),m.from!==void 0&&(m.keyframes[0]=m.from);let g=!1;if((m.type===!1||m.duration===0&&!m.repeatDelay)&&(am(m),m.delay===0&&(g=!0)),(ka.instantAnimations||ka.skipAnimations||s!=null&&s.shouldSkipAnimations||f.skipAnimations)&&(g=!0,am(m),m.delay=0),m.allowFlatten=!f.type&&!f.ease,g&&!l&&t.get()!==void 0){const v=cd(m.keyframes,f);if(v!==void 0){Ve.update(()=>{m.onUpdate(v),m.onComplete()});return}}return f.isSync?new dl(m):new lT(m)},xT=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function wT(e){const t=xT.exec(e);if(!t)return[,];const[,n,a,s]=t;return[`--${n??a}`,s]}function U5(e,t,n=1){const[a,s]=wT(e);if(!a)return;const l=window.getComputedStyle(t).getPropertyValue(a);if(l){const u=l.trim();return a5(u)?parseFloat(u):u}return ug(s)?U5(s,t,n+1):s}function _y(e){const t=[{},{}];return e==null||e.values.forEach((n,a)=>{t[0][a]=n.get(),t[1][a]=n.getVelocity()}),t}function Eg(e,t,n,a){if(typeof t=="function"){const[s,l]=_y(a);t=t(n!==void 0?n:e.custom,s,l)}if(typeof t=="string"&&(t=e.variants&&e.variants[t]),typeof t=="function"){const[s,l]=_y(a);t=t(n!==void 0?n:e.custom,s,l)}return t}function nr(e,t,n){const a=e.getProps();return Eg(a,t,n!==void 0?n:a.custom,e)}const H5=new Set(["width","height","top","left","right","bottom",...Ms]),rm=e=>Array.isArray(e);function ST(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,Vn(n))}function kT(e){return rm(e)?e[e.length-1]||0:e}function ET(e,t){const n=nr(e,t);let{transitionEnd:a={},transition:s={},...l}=n||{};l={...l,...a};for(const u in l){const f=kT(l[u]);ST(e,u,f)}}const gt=e=>!!(e&&e.getVelocity);function TT(e){return!!(gt(e)&&e.add)}function sm(e,t){const n=e.getValue("willChange");if(TT(n))return n.add(t);if(!n&&ka.WillChange){const a=new ka.WillChange("auto");e.addValue("willChange",a),a.add(t)}}function Tg(e){return e.replace(/([A-Z])/g,t=>`-${t.toLowerCase()}`)}const AT="framerAppearId",F5="data-"+Tg(AT);function q5(e){return e.props[F5]}function CT({protectedKeys:e,needsAnimating:t},n){const a=e.hasOwnProperty(n)&&t[n]!==!0;return t[n]=!1,a}function Ag(e,t,{delay:n=0,transitionOverride:a,type:s}={}){let{transition:l,transitionEnd:u,...f}=t;const d=e.getDefaultTransition();l=l?$5(l,d):d;const h=l==null?void 0:l.reduceMotion,m=l==null?void 0:l.skipAnimations;a&&(l=a);const g=[],v=s&&e.animationState&&e.animationState.getState()[s],x=l==null?void 0:l.path;x&&x.animateVisualElement(e,f,l,n,g);for(const w in f){const k=e.getValue(w,e.latestValues[w]??null),T=f[w];if(T===void 0||v&&CT(v,w))continue;const C={delay:n,...Sg(l||{},w)};m&&(C.skipAnimations=!0);const A=k.get();if(A!==void 0&&!k.isAnimating()&&!Array.isArray(T)&&T===A&&!C.velocity){Ve.update(()=>k.set(T));continue}let j=!1;if(window.MotionHandoffAnimation){const _=q5(e);if(_){const N=window.MotionHandoffAnimation(_,w,Ve);N!==null&&(C.startTime=N,j=!0)}}sm(e,w);const D=h??e.shouldReduceMotion;k.start(kg(w,k,T,D&&H5.has(w)?{type:!1}:C,e,j));const R=k.animation;R&&g.push(R)}if(u){const w=()=>Ve.update(()=>{u&&ET(e,u)});g.length?Promise.all(g).then(w):w()}return g}function om(e,t,n={}){var d;const a=nr(e,t,n.type==="exit"?(d=e.presenceContext)==null?void 0:d.custom:void 0);let{transition:s=e.getDefaultTransition()||{}}=a||{};n.transitionOverride&&(s=n.transitionOverride);const l=a?()=>Promise.all(Ag(e,a,n)):()=>Promise.resolve(),u=e.variantChildren&&e.variantChildren.size?(h=0)=>{const{delayChildren:m=0,staggerChildren:g,staggerDirection:v}=s;return MT(e,t,h,m,g,v,n)}:()=>Promise.resolve(),{when:f}=s;if(f){const[h,m]=f==="beforeChildren"?[l,u]:[u,l];return h().then(()=>m())}else return Promise.all([l(),u(n.delay)])}function MT(e,t,n=0,a=0,s=0,l=1,u){const f=[];for(const d of e.variantChildren)d.notify("AnimationStart",t),f.push(om(d,t,{...u,delay:n+(typeof a=="function"?0:a)+I5(e.variantChildren,d,a,s,l)}).then(()=>d.notify("AnimationComplete",t)));return Promise.all(f)}function jT(e,t,n={}){e.notify("AnimationStart",t);let a;if(Array.isArray(t)){const s=t.map(l=>om(e,l,n));a=Promise.all(s)}else if(typeof t=="string")a=om(e,t,n);else{const s=typeof t=="function"?nr(e,t,n.custom):t;a=Promise.all(Ag(e,s,n))}return a.then(()=>{e.notify("AnimationComplete",t)})}const RT={test:e=>e==="auto",parse:e=>e},G5=e=>t=>t.test(e),W5=[Cs,pe,yi,Ni,rE,aE,RT],Py=e=>W5.find(G5(e));function OT(e){return typeof e=="number"?e===0:e!==null?e==="none"||e==="0"||s5(e):!0}const LT=new Set(["brightness","contrast","saturate","opacity"]);function zT(e){const[t,n]=e.slice(0,-1).split("(");if(t==="drop-shadow")return e;const[a]=n.match(dg)||[];if(!a)return e;const s=n.replace(a,"");let l=LT.has(t)?1:0;return a!==n&&(l*=100),t+"("+l+s+")"}const DT=/\b([a-z-]*)\(.*?\)/gu,lm={...Zn,getAnimatableNone:e=>{const t=e.match(DT);return t?t.map(zT).join(" "):e}},cm={...Zn,getAnimatableNone:e=>{const t=Zn.parse(e);return Zn.createTransformer(e)(t.map(a=>typeof a=="number"?0:typeof a=="object"?{...a,alpha:1}:a))}},By={...Cs,transform:Math.round},NT={rotate:Ni,pathRotation:Ni,rotateX:Ni,rotateY:Ni,rotateZ:Ni,scale:Yc,scaleX:Yc,scaleY:Yc,scaleZ:Yc,skew:Ni,skewX:Ni,skewY:Ni,distance:pe,translateX:pe,translateY:pe,translateZ:pe,x:pe,y:pe,z:pe,perspective:pe,transformPerspective:pe,opacity:cl,originX:Ey,originY:Ey,originZ:pe},zu={borderWidth:pe,borderTopWidth:pe,borderRightWidth:pe,borderBottomWidth:pe,borderLeftWidth:pe,borderRadius:pe,borderTopLeftRadius:pe,borderTopRightRadius:pe,borderBottomRightRadius:pe,borderBottomLeftRadius:pe,width:pe,maxWidth:pe,height:pe,maxHeight:pe,top:pe,right:pe,bottom:pe,left:pe,inset:pe,insetBlock:pe,insetBlockStart:pe,insetBlockEnd:pe,insetInline:pe,insetInlineStart:pe,insetInlineEnd:pe,padding:pe,paddingTop:pe,paddingRight:pe,paddingBottom:pe,paddingLeft:pe,paddingBlock:pe,paddingBlockStart:pe,paddingBlockEnd:pe,paddingInline:pe,paddingInlineStart:pe,paddingInlineEnd:pe,margin:pe,marginTop:pe,marginRight:pe,marginBottom:pe,marginLeft:pe,marginBlock:pe,marginBlockStart:pe,marginBlockEnd:pe,marginInline:pe,marginInlineStart:pe,marginInlineEnd:pe,fontSize:pe,backgroundPositionX:pe,backgroundPositionY:pe,...NT,zIndex:By,fillOpacity:cl,strokeOpacity:cl,numOctaves:By},VT={...zu,color:wt,backgroundColor:wt,outlineColor:wt,fill:wt,stroke:wt,borderColor:wt,borderTopColor:wt,borderRightColor:wt,borderBottomColor:wt,borderLeftColor:wt,filter:lm,WebkitFilter:lm,mask:cm,WebkitMask:cm},K5=e=>VT[e],_T=new Set([lm,cm]);function Y5(e,t){let n=K5(e);return _T.has(n)||(n=Zn),n.getAnimatableNone?n.getAnimatableNone(t):void 0}const PT=new Set(["auto","none","0"]);function BT(e,t,n){let a=0,s;for(;a<e.length&&!s;){const l=e[a];typeof l=="string"&&!PT.has(l)&&bs(l).values.length&&(s=e[a]),a++}if(s&&n)for(const l of t)e[l]=Y5(n,s)}class IT extends yg{constructor(t,n,a,s,l){super(t,n,a,s,l,!0)}readKeyframes(){const{unresolvedKeyframes:t,element:n,name:a}=this;if(!n||!n.current)return;super.readKeyframes();for(let m=0;m<t.length;m++){let g=t[m];if(typeof g=="string"&&(g=g.trim(),ug(g))){const v=U5(g,n.current);v!==void 0&&(t[m]=v),m===t.length-1&&(this.finalKeyframe=g)}}if(this.resolveNoneKeyframes(),!H5.has(a)||t.length!==2)return;const[s,l]=t,u=Py(s),f=Py(l),d=ky(s),h=ky(l);if(d!==h&&ya[a]){this.needsMeasurement=!0;return}if(u!==f)if(Ly(u)&&Ly(f))for(let m=0;m<t.length;m++){const g=t[m];typeof g=="string"&&(t[m]=parseFloat(g))}else ya[a]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:t,name:n}=this,a=[];for(let s=0;s<t.length;s++)(t[s]===null||OT(t[s]))&&a.push(s);a.length&&BT(t,a,n)}measureInitialState(){const{element:t,unresolvedKeyframes:n,name:a}=this;if(!t||!t.current)return;a==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=ya[a](t.measureViewportBox(),window.getComputedStyle(t.current)),n[0]=this.measuredOrigin;const s=n[n.length-1];s!==void 0&&t.getValue(a,s).jump(s,!1)}measureEndState(){var f;const{element:t,name:n,unresolvedKeyframes:a}=this;if(!t||!t.current)return;const s=t.getValue(n);s&&s.jump(this.measuredOrigin,!1);const l=a.length-1,u=a[l];a[l]=ya[n](t.measureViewportBox(),window.getComputedStyle(t.current)),u!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=u),(f=this.removedTransforms)!=null&&f.length&&this.removedTransforms.forEach(([d,h])=>{t.getValue(d).set(h)}),this.resolveNoneKeyframes()}}const Cg=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function Mg(e,t,n){if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e=="string"){let a=document;t&&(a=t.current);const s=(n==null?void 0:n[e])??a.querySelectorAll(e);return s?Array.from(s):[]}return Array.from(e).filter(a=>a!=null)}const um=(e,t)=>t&&typeof e=="number"?t.transform(e):e;function Zo(e){return r5(e)&&"offsetHeight"in e&&!("ownerSVGElement"in e)}const{schedule:ys,cancel:X5}=b5(queueMicrotask,!1),Wn={x:!1,y:!1};function Z5(){return Wn.x||Wn.y}function $T(e){return e==="x"||e==="y"?Wn[e]?null:(Wn[e]=!0,()=>{Wn[e]=!1}):Wn.x||Wn.y?null:(Wn.x=Wn.y=!0,()=>{Wn.x=Wn.y=!1})}function Q5(e,t){const n=Mg(e),a=new AbortController,s={passive:!0,...t,signal:a.signal};return[n,s,()=>a.abort()]}function UT(e){return!(e.pointerType==="touch"||Z5())}function HT(e,t,n={}){const[a,s,l]=Q5(e,n);return a.forEach(u=>{let f=!1,d=!1,h;const m=()=>{u.removeEventListener("pointerleave",w)},g=T=>{h&&(h(T),h=void 0),m()},v=T=>{f=!1,window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",v),d&&(d=!1,g(T))},x=()=>{f=!0,window.addEventListener("pointerup",v,s),window.addEventListener("pointercancel",v,s)},w=T=>{if(T.pointerType!=="touch"){if(f){d=!0;return}g(T)}},k=T=>{if(!UT(T))return;d=!1;const C=t(u,T);typeof C=="function"&&(h=C,u.addEventListener("pointerleave",w,s))};u.addEventListener("pointerenter",k,s),u.addEventListener("pointerdown",x,s)}),l}const J5=(e,t)=>t?e===t?!0:J5(e,t.parentElement):!1,jg=e=>e.pointerType==="mouse"?typeof e.button!="number"||e.button<=0:e.isPrimary!==!1,FT=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function qT(e){return FT.has(e.tagName)||e.isContentEditable===!0}const GT=new Set(["INPUT","SELECT","TEXTAREA"]);function WT(e){return GT.has(e.tagName)||e.isContentEditable===!0}const pu=new WeakSet;function Iy(e){return t=>{t.key==="Enter"&&e(t)}}function ep(e,t){e.dispatchEvent(new PointerEvent("pointer"+t,{isPrimary:!0,bubbles:!0}))}const KT=(e,t)=>{const n=e.currentTarget;if(!n)return;const a=Iy(()=>{if(pu.has(n))return;ep(n,"down");const s=Iy(()=>{ep(n,"up")}),l=()=>ep(n,"cancel");n.addEventListener("keyup",s,t),n.addEventListener("blur",l,t)});n.addEventListener("keydown",a,t),n.addEventListener("blur",()=>n.removeEventListener("keydown",a),t)};function $y(e){return jg(e)&&!Z5()}const Uy=new WeakSet;function YT(e,t,n={}){const[a,s,l]=Q5(e,n),u=f=>{const d=f.currentTarget;if(!$y(f)||Uy.has(f))return;pu.add(d),n.stopPropagation&&Uy.add(f);const h=t(d,f),m={...s,capture:!0},g=(w,k)=>{window.removeEventListener("pointerup",v,m),window.removeEventListener("pointercancel",x,m),pu.has(d)&&pu.delete(d),$y(w)&&typeof h=="function"&&h(w,{success:k})},v=w=>{g(w,d===window||d===document||n.useGlobalTarget||J5(d,w.target))},x=w=>{g(w,!1)};window.addEventListener("pointerup",v,m),window.addEventListener("pointercancel",x,m)};return a.forEach(f=>{(n.useGlobalTarget?window:f).addEventListener("pointerdown",u,s),Zo(f)&&(f.addEventListener("focus",h=>KT(h,s)),!qT(f)&&!f.hasAttribute("tabindex")&&(f.tabIndex=0))}),l}function ud(e){return r5(e)&&"ownerSVGElement"in e}const mu=new WeakMap;let ma;const e6=(e,t,n)=>(a,s)=>s&&s[0]?s[0][e+"Size"]:ud(a)&&"getBBox"in a?a.getBBox()[t]:a[n],XT=e6("inline","width","offsetWidth"),ZT=e6("block","height","offsetHeight");function QT({target:e,borderBoxSize:t}){var n;(n=mu.get(e))==null||n.forEach(a=>{a(e,{get width(){return XT(e,t)},get height(){return ZT(e,t)}})})}function JT(e){e.forEach(QT)}function eA(){typeof ResizeObserver>"u"||(ma=new ResizeObserver(JT))}function tA(e,t){ma||eA();const n=Mg(e);return n.forEach(a=>{let s=mu.get(a);s||(s=new Set,mu.set(a,s)),s.add(t),ma==null||ma.observe(a)}),()=>{n.forEach(a=>{const s=mu.get(a);s==null||s.delete(t),s!=null&&s.size||ma==null||ma.unobserve(a)})}}const gu=new Set;let cs;function nA(){cs=()=>{const e={get width(){return window.innerWidth},get height(){return window.innerHeight}};gu.forEach(t=>t(e))},window.addEventListener("resize",cs)}function iA(e){return gu.add(e),cs||nA(),()=>{gu.delete(e),!gu.size&&typeof cs=="function"&&(window.removeEventListener("resize",cs),cs=void 0)}}function dm(e,t){return typeof e=="function"?iA(e):tA(e,t)}function t6(e,t){let n;const a=()=>{const{currentTime:s}=t,u=(s===null?0:s.value)/100;n!==u&&e(u),n=u};return Ve.preUpdate(a,!0),()=>_n(a)}function n6(e){return ud(e)&&e.tagName==="svg"}function aA(...e){const t=!Array.isArray(e[0]),n=t?0:-1,a=e[0+n],s=e[1+n],l=e[2+n],u=e[3+n],f=mg(s,l,u);return t?f(a):f}function rA(e,t,n={}){const a=e.get();let s=null,l=a,u;const f=typeof a=="string"?a.replace(/[\d.-]/g,""):void 0,d=()=>{s&&(s.stop(),s=null),e.animation=void 0},h=()=>{const g=Hy(e.get()),v=Hy(l);if(g===v){d();return}const x=s?s.getGeneratorVelocity():e.getVelocity();d(),s=new dl({keyframes:[g,v],velocity:x,type:"spring",restDelta:.001,restSpeed:.01,...n,onUpdate:u})},m=()=>{var g;h(),e.animation=s??void 0,(g=e.events.animationStart)==null||g.notify(),s==null||s.then(()=>{var v;e.animation=void 0,(v=e.events.animationComplete)==null||v.notify()})};if(e.attach((g,v)=>{l=g,u=x=>v(tp(x,f)),Ve.postRender(m)},d),gt(t)){let g=n.skipInitialAnimation===!0;const v=t.on("change",w=>{g?(g=!1,e.jump(tp(w,f),!1)):e.set(tp(w,f))}),x=e.on("destroy",v);return()=>{v(),x()}}return d}function tp(e,t){return t?e+t:e}function Hy(e){return typeof e=="number"?e:parseFloat(e)}const sA=[...W5,wt,Zn],oA=e=>sA.find(G5(e)),Fy=()=>({translate:0,scale:1,origin:0,originPoint:0}),us=()=>({x:Fy(),y:Fy()}),qy=()=>({min:0,max:0}),xt=()=>({x:qy(),y:qy()}),fl=new WeakMap;function dd(e){return e!==null&&typeof e=="object"&&typeof e.start=="function"}function hl(e){return typeof e=="string"||Array.isArray(e)}const Rg=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],Og=["initial",...Rg];function fd(e){return dd(e.animate)||Og.some(t=>hl(e[t]))}function i6(e){return!!(fd(e)||e.variants)}function lA(e,t,n){for(const a in t){const s=t[a],l=n[a];if(gt(s))e.addValue(a,s);else if(gt(l))e.addValue(a,Vn(s,{owner:e}));else if(l!==s)if(e.hasValue(a)){const u=e.getValue(a);u.liveStyle===!0?u.jump(s):u.hasAnimated||u.set(s)}else{const u=e.getStaticValue(a);e.addValue(a,Vn(u!==void 0?u:s,{owner:e}))}}for(const a in n)t[a]===void 0&&e.removeValue(a);return t}const Du={current:null},Lg={current:!1},cA=typeof window<"u";function a6(){if(Lg.current=!0,!!cA)if(window.matchMedia){const e=window.matchMedia("(prefers-reduced-motion)"),t=()=>Du.current=e.matches;e.addEventListener("change",t),t()}else Du.current=!1}const Gy=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let Nu={};function r6(e){Nu=e}function uA(){return Nu}class s6{scrapeMotionValuesFromProps(t,n,a){return{}}constructor({parent:t,props:n,presenceContext:a,reducedMotionConfig:s,skipAnimations:l,blockInitialAnimation:u,visualState:f},d={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=yg,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const x=Jt.now();this.renderScheduledAt<x&&(this.renderScheduledAt=x,Ve.render(this.render,!1,!0))};const{latestValues:h,renderState:m}=f;this.latestValues=h,this.baseTarget={...h},this.initialValues=n.initial?{...h}:{},this.renderState=m,this.parent=t,this.props=n,this.presenceContext=a,this.depth=t?t.depth+1:0,this.reducedMotionConfig=s,this.skipAnimationsConfig=l,this.options=d,this.blockInitialAnimation=!!u,this.isControllingVariants=fd(n),this.isVariantNode=i6(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(t&&t.current);const{willChange:g,...v}=this.scrapeMotionValuesFromProps(n,{},this);for(const x in v){const w=v[x];h[x]!==void 0&&gt(w)&&w.set(h[x])}}mount(t){var n,a;if(this.hasBeenMounted)for(const s in this.initialValues)(n=this.values.get(s))==null||n.jump(this.initialValues[s]),this.latestValues[s]=this.initialValues[s];this.current=t,fl.set(t,this),this.projection&&!this.projection.instance&&this.projection.mount(t),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((s,l)=>this.bindToMotionValue(l,s)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(Lg.current||a6(),this.shouldReduceMotion=Du.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(a=this.parent)==null||a.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var t;this.projection&&this.projection.unmount(),_n(this.notifyUpdate),_n(this.render),this.valueSubscriptions.forEach(n=>n()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),(t=this.parent)==null||t.removeChild(this);for(const n in this.events)this.events[n].clear();for(const n in this.features){const a=this.features[n];a&&(a.unmount(),a.isMounted=!1)}this.current=null}addChild(t){this.children.add(t),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(t)}removeChild(t){this.children.delete(t),this.enteringChildren&&this.enteringChildren.delete(t)}bindToMotionValue(t,n){if(this.valueSubscriptions.has(t)&&this.valueSubscriptions.get(t)(),n.accelerate&&B5.has(t)&&this.current instanceof HTMLElement){const{factory:u,keyframes:f,times:d,ease:h,duration:m}=n.accelerate,g=new _5({element:this.current,name:t,keyframes:f,times:d,ease:h,duration:ln(m)}),v=u(g);this.valueSubscriptions.set(t,()=>{v(),g.cancel()});return}const a=js.has(t);a&&this.onBindTransform&&this.onBindTransform();const s=n.on("change",u=>{this.latestValues[t]=u,this.props.onUpdate&&Ve.preRender(this.notifyUpdate),a&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let l;typeof window<"u"&&window.MotionCheckAppearSync&&(l=window.MotionCheckAppearSync(this,t,n)),this.valueSubscriptions.set(t,()=>{s(),l&&l()})}sortNodePosition(t){return!this.current||!this.sortInstanceNodePosition||this.type!==t.type?0:this.sortInstanceNodePosition(this.current,t.current)}updateFeatures(){let t="animation";for(t in Nu){const n=Nu[t];if(!n)continue;const{isEnabled:a,Feature:s}=n;if(!this.features[t]&&s&&a(this.props)&&(this.features[t]=new s(this)),this.features[t]){const l=this.features[t];l.isMounted?l.update():(l.mount(),l.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):xt()}getStaticValue(t){return this.latestValues[t]}setStaticValue(t,n){this.latestValues[t]=n}update(t,n){(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=t,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let a=0;a<Gy.length;a++){const s=Gy[a];this.propEventSubscriptions[s]&&(this.propEventSubscriptions[s](),delete this.propEventSubscriptions[s]);const l="on"+s,u=t[l];u&&(this.propEventSubscriptions[s]=this.on(s,u))}this.prevMotionValues=lA(this,this.scrapeMotionValuesFromProps(t,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(t){return this.props.variants?this.props.variants[t]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(t){const n=this.getClosestVariantNode();if(n)return n.variantChildren&&n.variantChildren.add(t),()=>n.variantChildren.delete(t)}addValue(t,n){const a=this.values.get(t);n!==a&&(a&&this.removeValue(t),this.bindToMotionValue(t,n),this.values.set(t,n),this.latestValues[t]=n.get())}removeValue(t){this.values.delete(t);const n=this.valueSubscriptions.get(t);n&&(n(),this.valueSubscriptions.delete(t)),delete this.latestValues[t],this.removeValueFromRenderState(t,this.renderState)}hasValue(t){return this.values.has(t)}getValue(t,n){if(this.props.values&&this.props.values[t])return this.props.values[t];let a=this.values.get(t);return a===void 0&&n!==void 0&&(a=Vn(n===null?void 0:n,{owner:this}),this.addValue(t,a)),a}readValue(t,n){let a=this.latestValues[t]!==void 0||!this.current?this.latestValues[t]:this.getBaseTargetFromProps(this.props,t)??this.readValueFromInstance(this.current,t,this.options);return a!=null&&(typeof a=="string"&&(a5(a)||s5(a))?a=parseFloat(a):!oA(a)&&Zn.test(n)&&(a=Y5(t,n)),this.setBaseTarget(t,gt(a)?a.get():a)),gt(a)?a.get():a}setBaseTarget(t,n){this.baseTarget[t]=n}getBaseTarget(t){var l;const{initial:n}=this.props;let a;if(typeof n=="string"||typeof n=="object"){const u=Eg(this.props,n,(l=this.presenceContext)==null?void 0:l.custom);u&&(a=u[t])}if(n&&a!==void 0)return a;const s=this.getBaseTargetFromProps(this.props,t);return s!==void 0&&!gt(s)?s:this.initialValues[t]!==void 0&&a===void 0?void 0:this.baseTarget[t]}on(t,n){return this.events[t]||(this.events[t]=new ag),this.events[t].add(n)}notify(t,...n){this.events[t]&&this.events[t].notify(...n)}scheduleRenderMicrotask(){ys.render(this.render)}}class o6 extends s6{constructor(){super(...arguments),this.KeyframeResolver=IT}sortInstanceNodePosition(t,n){return t.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(t,n){const a=t.style;return a?a[n]:void 0}removeValueFromRenderState(t,{vars:n,style:a}){delete n[t],delete a[t]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:t}=this.props;gt(t)&&(this.childSubscription=t.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}}class Aa{constructor(t){this.isMounted=!1,this.node=t}update(){}}function l6({top:e,left:t,right:n,bottom:a}){return{x:{min:t,max:n},y:{min:e,max:a}}}function dA({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}function fA(e,t){if(!t)return e;const n=t({x:e.left,y:e.top}),a=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:a.y,right:a.x}}function np(e){return e===void 0||e===1}function fm({scale:e,scaleX:t,scaleY:n}){return!np(e)||!np(t)||!np(n)}function Xa(e){return fm(e)||c6(e)||e.z||e.rotate||e.rotateX||e.rotateY||e.skewX||e.skewY}function c6(e){return Wy(e.x)||Wy(e.y)}function Wy(e){return e&&e!=="0%"}function Vu(e,t,n){const a=e-n,s=t*a;return n+s}function Ky(e,t,n,a,s){return s!==void 0&&(e=Vu(e,s,a)),Vu(e,n,a)+t}function hm(e,t=0,n=1,a,s){e.min=Ky(e.min,t,n,a,s),e.max=Ky(e.max,t,n,a,s)}function u6(e,{x:t,y:n}){hm(e.x,t.translate,t.scale,t.originPoint),hm(e.y,n.translate,n.scale,n.originPoint)}const Yy=.999999999999,Xy=1.0000000000001;function hA(e,t,n,a=!1){var f;const s=n.length;if(!s)return;t.x=t.y=1;let l,u;for(let d=0;d<s;d++){l=n[d],u=l.projectionDelta;const{visualElement:h}=l.options;h&&h.props.style&&h.props.style.display==="contents"||(a&&l.options.layoutScroll&&l.scroll&&l!==l.root&&(mi(e.x,-l.scroll.offset.x),mi(e.y,-l.scroll.offset.y)),u&&(t.x*=u.x.scale,t.y*=u.y.scale,u6(e,u)),a&&Xa(l.latestValues)&&bu(e,l.latestValues,(f=l.layout)==null?void 0:f.layoutBox))}t.x<Xy&&t.x>Yy&&(t.x=1),t.y<Xy&&t.y>Yy&&(t.y=1)}function mi(e,t){e.min+=t,e.max+=t}function Zy(e,t,n,a,s=.5){const l=Ye(e.min,e.max,s);hm(e,t,n,l,a)}function Qy(e,t){return typeof e=="string"?parseFloat(e)/100*(t.max-t.min):e}function bu(e,t,n){const a=n??e;Zy(e.x,Qy(t.x,a.x),t.scaleX,t.scale,t.originX),Zy(e.y,Qy(t.y,a.y),t.scaleY,t.scale,t.originY)}function d6(e,t){return l6(fA(e.getBoundingClientRect(),t))}function pA(e,t,n){const a=d6(e,n),{scroll:s}=t;return s&&(mi(a.x,s.offset.x),mi(a.y,s.offset.y)),a}const mA={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},gA=Ms.length;function bA(e,t,n){let a="",s=!0;for(let u=0;u<gA;u++){const f=Ms[u],d=e[f];if(d===void 0)continue;let h=!0;if(typeof d=="number")h=d===(f.startsWith("scale")?1:0);else{const m=parseFloat(d);h=f.startsWith("scale")?m===1:m===0}if(!h||n){const m=um(d,zu[f]);if(!h){s=!1;const g=mA[f]||f;a+=`${g}(${m}) `}n&&(t[f]=m)}}const l=e.pathRotation;return l&&(s=!1,a+=`rotate(${um(l,zu.pathRotation)}) `),a=a.trim(),n?a=n(t,s?"":a):s&&(a="none"),a}function zg(e,t,n){const{style:a,vars:s,transformOrigin:l}=e;let u=!1,f=!1;for(const d in t){const h=t[d];if(js.has(d)){u=!0;continue}else if(v5(d)){s[d]=h;continue}else{const m=um(h,zu[d]);d.startsWith("origin")?(f=!0,l[d]=m):a[d]=m}}if(t.transform||(u||n?a.transform=bA(t,e.transform,n):a.transform&&(a.transform="none")),f){const{originX:d="50%",originY:h="50%",originZ:m=0}=l;a.transformOrigin=`${d} ${h} ${m}`}}function f6(e,{style:t,vars:n},a,s){const l=e.style;let u;for(u in t)l[u]=t[u];s==null||s.applyProjectionStyles(l,a);for(u in n)l.setProperty(u,n[u])}function Jy(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}const Vo={correct:(e,t)=>{if(!t.target)return e;if(typeof e=="string")if(pe.test(e))e=parseFloat(e);else return e;const n=Jy(e,t.target.x),a=Jy(e,t.target.y);return`${n}% ${a}%`}},yA={correct:(e,{treeScale:t,projectionDelta:n})=>{const a=e,s=Zn.parse(e);if(s.length>5)return a;const l=Zn.createTransformer(e),u=typeof s[0]!="number"?1:0,f=n.x.scale*t.x,d=n.y.scale*t.y;s[0+u]/=f,s[1+u]/=d;const h=Ye(f,d,.5);return typeof s[2+u]=="number"&&(s[2+u]/=h),typeof s[3+u]=="number"&&(s[3+u]/=h),l(s)}},pm={borderRadius:{...Vo,applyTo:[...Cg]},borderTopLeftRadius:Vo,borderTopRightRadius:Vo,borderBottomLeftRadius:Vo,borderBottomRightRadius:Vo,boxShadow:yA};function h6(e,{layout:t,layoutId:n}){return js.has(e)||e.startsWith("origin")||(t||n!==void 0)&&(!!pm[e]||e==="opacity")}function Dg(e,t,n){var u;const a=e.style,s=t==null?void 0:t.style,l={};if(!a)return l;for(const f in a)(gt(a[f])||s&&gt(s[f])||h6(f,e)||((u=n==null?void 0:n.getValue(f))==null?void 0:u.liveStyle)!==void 0)&&(l[f]=a[f]);return l}function vA(e){return window.getComputedStyle(e)}class p6 extends o6{constructor(){super(...arguments),this.type="html",this.renderInstance=f6}mount(t){od(!!t.style),super.mount(t)}readValueFromInstance(t,n){var a;if(js.has(n))return(a=this.projection)!=null&&a.isProjecting?Jp(n):$E(t,n);{const s=vA(t),l=(v5(n)?s.getPropertyValue(n):s[n])||0;return typeof l=="string"?l.trim():l}}measureInstanceViewportBox(t,{transformPagePoint:n}){return d6(t,n)}build(t,n,a){zg(t,n,a.transformTemplate)}scrapeMotionValuesFromProps(t,n,a){return Dg(t,n,a)}}function xA(e,t){return e in t}class wA extends s6{constructor(){super(...arguments),this.type="object"}readValueFromInstance(t,n){if(xA(n,t)){const a=t[n];if(typeof a=="string"||typeof a=="number")return a}}getBaseTargetFromProps(){}removeValueFromRenderState(t,n){delete n.output[t]}measureInstanceViewportBox(){return xt()}build(t,n){Object.assign(t.output,n)}renderInstance(t,{output:n}){Object.assign(t,n)}sortInstanceNodePosition(){return 0}}const SA={offset:"stroke-dashoffset",array:"stroke-dasharray"},kA={offset:"strokeDashoffset",array:"strokeDasharray"};function EA(e,t,n=1,a=0,s=!0){e.pathLength=1;const l=s?SA:kA;e[l.offset]=`${-a}`,e[l.array]=`${t} ${n}`}const TA=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function m6(e,{attrX:t,attrY:n,attrScale:a,pathLength:s,pathSpacing:l=1,pathOffset:u=0,...f},d,h,m){if(zg(e,f,h),d){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};const{attrs:g,style:v}=e;g.transform&&(v.transform=g.transform,delete g.transform),(v.transform||g.transformOrigin)&&(v.transformOrigin=g.transformOrigin??"50% 50%",delete g.transformOrigin),v.transform&&(v.transformBox=(m==null?void 0:m.transformBox)??"fill-box",delete g.transformBox);for(const x of TA)g[x]!==void 0&&(v[x]=g[x],delete g[x]);t!==void 0&&(g.x=t),n!==void 0&&(g.y=n),a!==void 0&&(g.scale=a),s!==void 0&&EA(g,s,l,u,!1)}const g6=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),b6=e=>typeof e=="string"&&e.toLowerCase()==="svg";function AA(e,t,n,a){f6(e,t,void 0,a);for(const s in t.attrs)e.setAttribute(g6.has(s)?s:Tg(s),t.attrs[s])}function y6(e,t,n){const a=Dg(e,t,n);for(const s in e)if(gt(e[s])||gt(t[s])){const l=Ms.indexOf(s)!==-1?"attr"+s.charAt(0).toUpperCase()+s.substring(1):s;a[l]=e[s]}return a}class v6 extends o6{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=xt}getBaseTargetFromProps(t,n){return t[n]}readValueFromInstance(t,n){if(js.has(n)){const a=K5(n);return a&&a.default||0}return n=g6.has(n)?n:Tg(n),t.getAttribute(n)}scrapeMotionValuesFromProps(t,n,a){return y6(t,n,a)}build(t,n,a){m6(t,n,this.isSVGTag,a.transformTemplate,a.style)}renderInstance(t,n,a,s){AA(t,n,a,s)}mount(t){this.isSVGTag=b6(t.tagName),super.mount(t)}}const CA=Og.length;function x6(e){if(!e)return;if(!e.isControllingVariants){const n=e.parent?x6(e.parent)||{}:{};return e.props.initial!==void 0&&(n.initial=e.props.initial),n}const t={};for(let n=0;n<CA;n++){const a=Og[n],s=e.props[a];(hl(s)||s===!1)&&(t[a]=s)}return t}function w6(e,t){if(!Array.isArray(t))return!1;const n=t.length;if(n!==e.length)return!1;for(let a=0;a<n;a++)if(t[a]!==e[a])return!1;return!0}const MA=[...Rg].reverse(),jA=Rg.length;function RA(e){return t=>Promise.all(t.map(({animation:n,options:a})=>jT(e,n,a)))}function OA(e){let t=RA(e),n=ev(),a=!0,s=!1;const l=h=>(m,g)=>{var x;const v=nr(e,g,h==="exit"?(x=e.presenceContext)==null?void 0:x.custom:void 0);if(v){const{transition:w,transitionEnd:k,...T}=v;m={...m,...T,...k}}return m};function u(h){t=h(e)}function f(h){const{props:m}=e,g=x6(e.parent)||{},v=[],x=new Set;let w={},k=1/0;for(let C=0;C<jA;C++){const A=MA[C],j=n[A],D=m[A]!==void 0?m[A]:g[A],R=hl(D),_=A===h?j.isActive:null;_===!1&&(k=C);let N=D===g[A]&&D!==m[A]&&R;if(N&&(a||s)&&e.manuallyAnimateOnMount&&(N=!1),j.protectedKeys={...w},!j.isActive&&_===null||!D&&!j.prevProp||dd(D)||typeof D=="boolean")continue;if(A==="exit"&&j.isActive&&_!==!0){j.prevResolvedValues&&(w={...w,...j.prevResolvedValues});continue}const L=LA(j.prevProp,D);let W=L||A===h&&j.isActive&&!N&&R||C>k&&R,F=!1;const $=Array.isArray(D)?D:[D];let X=$.reduce(l(A),{});_===!1&&(X={});const{prevResolvedValues:te={}}=j,U={...te,...X},ee=B=>{W=!0,x.has(B)&&(F=!0,x.delete(B)),j.needsAnimating[B]=!0;const ne=e.getValue(B);ne&&(ne.liveStyle=!1)};for(const B in U){const ne=X[B],z=te[B];if(w.hasOwnProperty(B))continue;let Z=!1;rm(ne)&&rm(z)?Z=!w6(ne,z)||L:Z=ne!==z,Z?ne!=null?ee(B):x.add(B):ne!==void 0&&x.has(B)?ee(B):j.protectedKeys[B]=!0}j.prevProp=D,j.prevResolvedValues=X,j.isActive&&(w={...w,...X}),(a||s)&&e.blockInitialAnimation&&(W=!1);const O=N&&L;W&&(!O||F)&&v.push(...$.map(B=>{const ne={type:A};if(typeof B=="string"&&(a||s)&&!O&&e.manuallyAnimateOnMount&&e.parent){const{parent:z}=e,Z=nr(z,B);if(z.enteringChildren&&Z){const{delayChildren:oe}=Z.transition||{};ne.delay=I5(z.enteringChildren,e,oe)}}return{animation:B,options:ne}}))}if(x.size){const C={};if(typeof m.initial!="boolean"){const A=nr(e,Array.isArray(m.initial)?m.initial[0]:m.initial);A&&A.transition&&(C.transition=A.transition)}x.forEach(A=>{const j=e.getBaseTarget(A),D=e.getValue(A);D&&(D.liveStyle=!0),C[A]=j??null}),v.push({animation:C})}let T=!!v.length;return a&&(m.initial===!1||m.initial===m.animate)&&!e.manuallyAnimateOnMount&&(T=!1),a=!1,s=!1,T?t(v):Promise.resolve()}function d(h,m){var v;if(n[h].isActive===m)return Promise.resolve();(v=e.variantChildren)==null||v.forEach(x=>{var w;return(w=x.animationState)==null?void 0:w.setActive(h,m)}),n[h].isActive=m;const g=f(h);for(const x in n)n[x].protectedKeys={};return g}return{animateChanges:f,setActive:d,setAnimateFunction:u,getState:()=>n,reset:()=>{n=ev(),s=!0}}}function LA(e,t){return typeof t=="string"?t!==e:Array.isArray(t)?!w6(t,e):!1}function Wa(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function ev(){return{animate:Wa(!0),whileInView:Wa(),whileHover:Wa(),whileTap:Wa(),whileDrag:Wa(),whileFocus:Wa(),exit:Wa()}}function mm(e,t){e.min=t.min,e.max=t.max}function qn(e,t){mm(e.x,t.x),mm(e.y,t.y)}function tv(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}const S6=1e-4,zA=1-S6,DA=1+S6,k6=.01,NA=0-k6,VA=0+k6;function en(e){return e.max-e.min}function _A(e,t,n){return Math.abs(e-t)<=n}function nv(e,t,n,a=.5){e.origin=a,e.originPoint=Ye(t.min,t.max,e.origin),e.scale=en(n)/en(t),e.translate=Ye(n.min,n.max,e.origin)-e.originPoint,(e.scale>=zA&&e.scale<=DA||isNaN(e.scale))&&(e.scale=1),(e.translate>=NA&&e.translate<=VA||isNaN(e.translate))&&(e.translate=0)}function Qo(e,t,n,a){nv(e.x,t.x,n.x,a?a.originX:void 0),nv(e.y,t.y,n.y,a?a.originY:void 0)}function iv(e,t,n,a=0){const s=a?Ye(n.min,n.max,a):n.min;e.min=s+t.min,e.max=e.min+en(t)}function PA(e,t,n,a){iv(e.x,t.x,n.x,a==null?void 0:a.x),iv(e.y,t.y,n.y,a==null?void 0:a.y)}function av(e,t,n,a=0){const s=a?Ye(n.min,n.max,a):n.min;e.min=t.min-s,e.max=e.min+en(t)}function _u(e,t,n,a){av(e.x,t.x,n.x,a==null?void 0:a.x),av(e.y,t.y,n.y,a==null?void 0:a.y)}function rv(e,t,n,a,s){return e-=t,e=Vu(e,1/n,a),s!==void 0&&(e=Vu(e,1/s,a)),e}function BA(e,t=0,n=1,a=.5,s,l=e,u=e){if(yi.test(t)&&(t=parseFloat(t),t=Ye(u.min,u.max,t/100)-u.min),typeof t!="number")return;let f=Ye(l.min,l.max,a);e===l&&(f-=t),e.min=rv(e.min,t,n,f,s),e.max=rv(e.max,t,n,f,s)}function sv(e,t,[n,a,s],l,u){BA(e,t[n],t[a],t[s],t.scale,l,u)}const IA=["x","scaleX","originX"],$A=["y","scaleY","originY"];function ov(e,t,n,a){sv(e.x,t,IA,n?n.x:void 0,a?a.x:void 0),sv(e.y,t,$A,n?n.y:void 0,a?a.y:void 0)}function lv(e){return e.translate===0&&e.scale===1}function E6(e){return lv(e.x)&&lv(e.y)}function cv(e,t){return e.min===t.min&&e.max===t.max}function UA(e,t){return cv(e.x,t.x)&&cv(e.y,t.y)}function uv(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function T6(e,t){return uv(e.x,t.x)&&uv(e.y,t.y)}function dv(e){return en(e.x)/en(e.y)}function fv(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}function fi(e){return[e("x"),e("y")]}function HA(e,t,n){let a="";const s=e.x.translate/t.x,l=e.y.translate/t.y,u=(n==null?void 0:n.z)||0;if((s||l||u)&&(a=`translate3d(${s}px, ${l}px, ${u}px) `),(t.x!==1||t.y!==1)&&(a+=`scale(${1/t.x}, ${1/t.y}) `),n){const{transformPerspective:h,rotate:m,pathRotation:g,rotateX:v,rotateY:x,skewX:w,skewY:k}=n;h&&(a=`perspective(${h}px) ${a}`),m&&(a+=`rotate(${m}deg) `),g&&(a+=`rotate(${g}deg) `),v&&(a+=`rotateX(${v}deg) `),x&&(a+=`rotateY(${x}deg) `),w&&(a+=`skewX(${w}deg) `),k&&(a+=`skewY(${k}deg) `)}const f=e.x.scale*t.x,d=e.y.scale*t.y;return(f!==1||d!==1)&&(a+=`scale(${f}, ${d})`),a||"none"}const FA=Cg.length,hv=e=>typeof e=="string"?parseFloat(e):e,pv=e=>typeof e=="number"||pe.test(e);function qA(e,t,n,a,s,l){s?(e.opacity=Ye(0,n.opacity??1,GA(a)),e.opacityExit=Ye(t.opacity??1,0,WA(a))):l&&(e.opacity=Ye(t.opacity??1,n.opacity??1,a));for(let u=0;u<FA;u++){const f=Cg[u];let d=mv(t,f),h=mv(n,f);if(d===void 0&&h===void 0)continue;d||(d=0),h||(h=0),d===0||h===0||pv(d)===pv(h)?(e[f]=Math.max(Ye(hv(d),hv(h),a),0),(yi.test(h)||yi.test(d))&&(e[f]+="%")):e[f]=h}(t.rotate||n.rotate)&&(e.rotate=Ye(t.rotate||0,n.rotate||0,a))}function mv(e,t){return e[t]!==void 0?e[t]:e.borderRadius}const GA=A6(0,.5,f5),WA=A6(.5,.95,on);function A6(e,t,n){return a=>a<e?0:a>t?1:n(sr(e,t,a))}function C6(e,t,n){const a=gt(e)?e:Vn(e);return a.start(kg("",a,t,n)),a.animation}function pl(e,t,n,a={passive:!0}){return e.addEventListener(t,n,a),()=>e.removeEventListener(t,n,a)}const KA=(e,t)=>e.depth-t.depth;class YA{constructor(){this.children=[],this.isDirty=!1}add(t){ig(this.children,t),this.isDirty=!0}remove(t){gs(this.children,t),this.isDirty=!0}forEach(t){this.isDirty&&this.children.sort(KA),this.isDirty=!1,this.children.forEach(t)}}function XA(e,t){const n=Jt.now(),a=({timestamp:s})=>{const l=s-n;l>=t&&(_n(a),e(l-t))};return Ve.setup(a,!0),()=>_n(a)}function yu(e){return gt(e)?e.get():e}class ZA{constructor(){this.members=[]}add(t){ig(this.members,t);for(let n=this.members.length-1;n>=0;n--){const a=this.members[n];if(a===t||a===this.lead||a===this.prevLead)continue;const s=a.instance;(!s||s.isConnected===!1)&&!a.snapshot&&(gs(this.members,a),a.unmount())}t.scheduleRender()}remove(t){if(gs(this.members,t),t===this.prevLead&&(this.prevLead=void 0),t===this.lead){const n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(t){var n;for(let a=this.members.indexOf(t)-1;a>=0;a--){const s=this.members[a];if(s.isPresent!==!1&&((n=s.instance)==null?void 0:n.isConnected)!==!1)return this.promote(s),!0}return!1}promote(t,n){var s;const a=this.lead;if(t!==a&&(this.prevLead=a,this.lead=t,t.show(),a)){a.updateSnapshot(),t.scheduleRender();const{layoutDependency:l}=a.options,{layoutDependency:u}=t.options;(l===void 0||l!==u)&&(t.resumeFrom=a,n&&(a.preserveOpacity=!0),a.snapshot&&(t.snapshot=a.snapshot,t.snapshot.latestValues=a.animationValues||a.latestValues),(s=t.root)!=null&&s.isUpdating&&(t.isLayoutDirty=!0)),t.options.crossfade===!1&&a.hide()}}exitAnimationComplete(){this.members.forEach(t=>{var n,a,s,l,u;(a=(n=t.options).onExitComplete)==null||a.call(n),(u=(s=t.resumingFrom)==null?void 0:(l=s.options).onExitComplete)==null||u.call(l)})}scheduleRender(){this.members.forEach(t=>t.instance&&t.scheduleRender(!1))}removeLeadSnapshot(){var t;(t=this.lead)!=null&&t.snapshot&&(this.lead.snapshot=void 0)}}const vu={hasAnimatedSinceResize:!0,hasEverUpdated:!1},ip=["","X","Y","Z"],QA=1e3;let JA=0;function ap(e,t,n,a){const{latestValues:s}=t;s[e]&&(n[e]=s[e],t.setStaticValue(e,0),a&&(a[e]=0))}function M6(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;const{visualElement:t}=e.options;if(!t)return;const n=q5(t);if(window.MotionHasOptimisedAnimation(n,"transform")){const{layout:s,layoutId:l}=e.options;window.MotionCancelOptimisedAnimation(n,"transform",Ve,!(s||l))}const{parent:a}=e;a&&!a.hasCheckedOptimisedAppear&&M6(a)}function j6({attachResizeListener:e,defaultParent:t,measureScroll:n,checkIsScrollRoot:a,resetTransform:s}){return class{constructor(u={},f=t==null?void 0:t()){this.id=JA++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(nC),this.nodes.forEach(lC),this.nodes.forEach(cC),this.nodes.forEach(iC)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=f?f.root||f:this,this.path=f?[...f.path,f]:[],this.parent=f,this.depth=f?f.depth+1:0;for(let d=0;d<this.path.length;d++)this.path[d].shouldResetTransform=!0;this.root===this&&(this.nodes=new YA)}addEventListener(u,f){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new ag),this.eventHandlers.get(u).add(f)}notifyListeners(u,...f){const d=this.eventHandlers.get(u);d&&d.notify(...f)}hasListeners(u){return this.eventHandlers.has(u)}mount(u){if(this.instance)return;this.isSVG=ud(u)&&!n6(u),this.instance=u;const{layoutId:f,layout:d,visualElement:h}=this.options;if(h&&!h.current&&h.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(d||f)&&(this.isLayoutDirty=!0),e){let m,g=0;const v=()=>this.root.updateBlockedByResize=!1;Ve.read(()=>{g=window.innerWidth}),e(u,()=>{const x=window.innerWidth;x!==g&&(g=x,this.root.updateBlockedByResize=!0,m&&m(),m=XA(v,250),vu.hasAnimatedSinceResize&&(vu.hasAnimatedSinceResize=!1,this.nodes.forEach(yv)))})}f&&this.root.registerSharedNode(f,this),this.options.animate!==!1&&h&&(f||d)&&this.addEventListener("didUpdate",({delta:m,hasLayoutChanged:g,hasRelativeLayoutChanged:v,layout:x})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const w=this.options.transition||h.getDefaultTransition()||pC,{onLayoutAnimationStart:k,onLayoutAnimationComplete:T}=h.getProps(),C=!this.targetLayout||!T6(this.targetLayout,x),A=!g&&v;if(this.options.layoutRoot||this.resumeFrom||A||g&&(C||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const j={...Sg(w,"layout"),onPlay:k,onComplete:T};(h.shouldReduceMotion||this.options.layoutRoot)&&(j.delay=0,j.type=!1),this.startAnimation(j),this.setAnimationOrigin(m,A,j.path)}else g||yv(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=x})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),_n(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(uC),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&M6(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let m=0;m<this.path.length;m++){const g=this.path[m];g.shouldResetTransform=!0,(typeof g.latestValues.x=="string"||typeof g.latestValues.y=="string")&&(g.isLayoutDirty=!0),g.updateScroll("snapshot"),g.options.layoutRoot&&g.willUpdate(!1)}const{layoutId:f,layout:d}=this.options;if(f===void 0&&!d)return;const h=this.getTransformTemplate();this.prevTransformTemplateValue=h?h(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const d=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),d&&this.nodes.forEach(rC),this.nodes.forEach(gv);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(bv);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(sC),this.nodes.forEach(oC),this.nodes.forEach(eC),this.nodes.forEach(tC)):this.nodes.forEach(bv),this.clearAllSnapshots();const f=Jt.now();Nt.delta=ti(0,1e3/60,f-Nt.timestamp),Nt.timestamp=f,Nt.isProcessing=!0,Kh.update.process(Nt),Kh.preRender.process(Nt),Kh.render.process(Nt),Nt.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,ys.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(aC),this.sharedNodes.forEach(dC)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Ve.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){Ve.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!en(this.snapshot.measuredBox.x)&&!en(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let d=0;d<this.path.length;d++)this.path[d].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=xt()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:f}=this.options;f&&f.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let f=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(f=!1),f&&this.instance){const d=a(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:d,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:d}}}resetTransform(){if(!s)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,f=this.projectionDelta&&!E6(this.projectionDelta),d=this.getTransformTemplate(),h=d?d(this.latestValues,""):void 0,m=h!==this.prevTransformTemplateValue;u&&this.instance&&(f||Xa(this.latestValues)||m)&&(s(this.instance,h),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const f=this.measurePageBox();let d=this.removeElementScroll(f);return u&&(d=this.removeTransform(d)),mC(d),{animationId:this.root.animationId,measuredBox:f,layoutBox:d,latestValues:{},source:this.id}}measurePageBox(){var h;const{visualElement:u}=this.options;if(!u)return xt();const f=u.measureViewportBox();if(!(((h=this.scroll)==null?void 0:h.wasRoot)||this.path.some(gC))){const{scroll:m}=this.root;m&&(mi(f.x,m.offset.x),mi(f.y,m.offset.y))}return f}removeElementScroll(u){var d;const f=xt();if(qn(f,u),(d=this.scroll)!=null&&d.wasRoot)return f;for(let h=0;h<this.path.length;h++){const m=this.path[h],{scroll:g,options:v}=m;m!==this.root&&g&&v.layoutScroll&&(g.wasRoot&&qn(f,u),mi(f.x,g.offset.x),mi(f.y,g.offset.y))}return f}applyTransform(u,f=!1,d){var m,g;const h=d||xt();qn(h,u);for(let v=0;v<this.path.length;v++){const x=this.path[v];!f&&x.options.layoutScroll&&x.scroll&&x!==x.root&&(mi(h.x,-x.scroll.offset.x),mi(h.y,-x.scroll.offset.y)),Xa(x.latestValues)&&bu(h,x.latestValues,(m=x.layout)==null?void 0:m.layoutBox)}return Xa(this.latestValues)&&bu(h,this.latestValues,(g=this.layout)==null?void 0:g.layoutBox),h}removeTransform(u){var d;const f=xt();qn(f,u);for(let h=0;h<this.path.length;h++){const m=this.path[h];if(!Xa(m.latestValues))continue;let g;m.instance&&(fm(m.latestValues)&&m.updateSnapshot(),g=xt(),qn(g,m.measurePageBox())),ov(f,m.latestValues,(d=m.snapshot)==null?void 0:d.layoutBox,g)}return Xa(this.latestValues)&&ov(f,this.latestValues),f}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Nt.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var x;const f=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=f.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=f.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=f.isSharedProjectionDirty);const d=!!this.resumingFrom||this!==f;if(!(u||d&&this.isSharedProjectionDirty||this.isProjectionDirty||(x=this.parent)!=null&&x.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:m,layoutId:g}=this.options;if(!this.layout||!(m||g))return;this.resolvedRelativeTargetAt=Nt.timestamp;const v=this.getClosestProjectingParent();v&&this.linkedParentVersion!==v.layoutVersion&&!v.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&v&&v.layout?this.createRelativeTarget(v,this.layout.layoutBox,v.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=xt(),this.targetWithTransforms=xt()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),PA(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):qn(this.target,this.layout.layoutBox),u6(this.target,this.targetDelta)):qn(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&v&&!!v.resumingFrom==!!this.resumingFrom&&!v.options.layoutScroll&&v.target&&this.animationProgress!==1?this.createRelativeTarget(v,this.target,v.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||fm(this.parent.latestValues)||c6(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(u,f,d){this.relativeParent=u,this.linkedParentVersion=u.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=xt(),this.relativeTargetOrigin=xt(),_u(this.relativeTargetOrigin,f,d,this.options.layoutAnchor||void 0),qn(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var w;const u=this.getLead(),f=!!this.resumingFrom||this!==u;let d=!0;if((this.isProjectionDirty||(w=this.parent)!=null&&w.isProjectionDirty)&&(d=!1),f&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(d=!1),this.resolvedRelativeTargetAt===Nt.timestamp&&(d=!1),d)return;const{layout:h,layoutId:m}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(h||m))return;qn(this.layoutCorrected,this.layout.layoutBox);const g=this.treeScale.x,v=this.treeScale.y;hA(this.layoutCorrected,this.treeScale,this.path,f),u.layout&&!u.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(u.target=u.layout.layoutBox,u.targetWithTransforms=xt());const{target:x}=u;if(!x){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(tv(this.prevProjectionDelta.x,this.projectionDelta.x),tv(this.prevProjectionDelta.y,this.projectionDelta.y)),Qo(this.projectionDelta,this.layoutCorrected,x,this.latestValues),(this.treeScale.x!==g||this.treeScale.y!==v||!fv(this.projectionDelta.x,this.prevProjectionDelta.x)||!fv(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",x))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var f;if((f=this.options.visualElement)==null||f.scheduleRender(),u){const d=this.getStack();d&&d.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=us(),this.projectionDelta=us(),this.projectionDeltaWithTransform=us()}setAnimationOrigin(u,f=!1,d){const h=this.snapshot,m=h?h.latestValues:{},g={...this.latestValues},v=us();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!f;const x=xt(),w=h?h.source:void 0,k=this.layout?this.layout.source:void 0,T=w!==k,C=this.getStack(),A=!C||C.members.length<=1,j=!!(T&&!A&&this.options.crossfade===!0&&!this.path.some(hC));this.animationProgress=0;let D;const R=d==null?void 0:d.interpolateProjection(u);this.mixTargetDelta=_=>{const N=_/1e3,L=R==null?void 0:R(N);L?(v.x.translate=L.x,v.x.scale=Ye(u.x.scale,1,N),v.x.origin=u.x.origin,v.x.originPoint=u.x.originPoint,v.y.translate=L.y,v.y.scale=Ye(u.y.scale,1,N),v.y.origin=u.y.origin,v.y.originPoint=u.y.originPoint):(vv(v.x,u.x,N),vv(v.y,u.y,N)),this.setTargetDelta(v),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(_u(x,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),fC(this.relativeTarget,this.relativeTargetOrigin,x,N),D&&UA(this.relativeTarget,D)&&(this.isProjectionDirty=!1),D||(D=xt()),qn(D,this.relativeTarget)),T&&(this.animationValues=g,qA(g,m,this.latestValues,N,j,A)),L&&L.rotate!==void 0&&(this.animationValues||(this.animationValues=g),this.animationValues.pathRotation=L.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=N},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){var f,d,h;this.notifyListeners("animationStart"),(f=this.currentAnimation)==null||f.stop(),(h=(d=this.resumingFrom)==null?void 0:d.currentAnimation)==null||h.stop(),this.pendingAnimation&&(_n(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Ve.update(()=>{vu.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=Vn(0)),this.motionValue.jump(0,!1),this.currentAnimation=C6(this.motionValue,[0,1e3],{...u,velocity:0,isSync:!0,onUpdate:m=>{this.mixTargetDelta(m),u.onUpdate&&u.onUpdate(m)},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(QA),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:f,target:d,layout:h,latestValues:m}=u;if(!(!f||!d||!h)){if(this!==u&&this.layout&&h&&R6(this.options.animationType,this.layout.layoutBox,h.layoutBox)){d=this.target||xt();const g=en(this.layout.layoutBox.x);d.x.min=u.target.x.min,d.x.max=d.x.min+g;const v=en(this.layout.layoutBox.y);d.y.min=u.target.y.min,d.y.max=d.y.min+v}qn(f,d),bu(f,m),Qo(this.projectionDeltaWithTransform,this.layoutCorrected,f,m)}}registerSharedNode(u,f){this.sharedNodes.has(u)||this.sharedNodes.set(u,new ZA),this.sharedNodes.get(u).add(f);const h=f.options.initialPromotionConfig;f.promote({transition:h?h.transition:void 0,preserveFollowOpacity:h&&h.shouldPreserveFollowOpacity?h.shouldPreserveFollowOpacity(f):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var f;const{layoutId:u}=this.options;return u?((f=this.getStack())==null?void 0:f.lead)||this:this}getPrevLead(){var f;const{layoutId:u}=this.options;return u?(f=this.getStack())==null?void 0:f.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:f,preserveFollowOpacity:d}={}){const h=this.getStack();h&&h.promote(this,d),u&&(this.projectionDelta=void 0,this.needsReset=!0),f&&this.setOptions({transition:f})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let f=!1;const{latestValues:d}=u;if((d.z||d.rotate||d.rotateX||d.rotateY||d.rotateZ||d.skewX||d.skewY)&&(f=!0),!f)return;const h={};d.z&&ap("z",u,h,this.animationValues);for(let m=0;m<ip.length;m++)ap(`rotate${ip[m]}`,u,h,this.animationValues),ap(`skew${ip[m]}`,u,h,this.animationValues);u.render();for(const m in h)u.setStaticValue(m,h[m]),this.animationValues&&(this.animationValues[m]=h[m]);u.scheduleRender()}applyProjectionStyles(u,f){if(!this.instance||this.isSVG)return;if(!this.isVisible){u.visibility="hidden";return}const d=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,u.visibility="",u.opacity="",u.pointerEvents=yu(f==null?void 0:f.pointerEvents)||"",u.transform=d?d(this.latestValues,""):"none";return}const h=this.getLead();if(!this.projectionDelta||!this.layout||!h.target){this.options.layoutId&&(u.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,u.pointerEvents=yu(f==null?void 0:f.pointerEvents)||""),this.hasProjected&&!Xa(this.latestValues)&&(u.transform=d?d({},""):"none",this.hasProjected=!1);return}u.visibility="";const m=h.animationValues||h.latestValues;this.applyTransformsToTarget();let g=HA(this.projectionDeltaWithTransform,this.treeScale,m);d&&(g=d(m,g)),u.transform=g;const{x:v,y:x}=this.projectionDelta;u.transformOrigin=`${v.origin*100}% ${x.origin*100}% 0`,h.animationValues?u.opacity=h===this?m.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:m.opacityExit:u.opacity=h===this?m.opacity!==void 0?m.opacity:"":m.opacityExit!==void 0?m.opacityExit:0;for(const w in pm){if(m[w]===void 0)continue;const{correct:k,applyTo:T,isCSSVariable:C}=pm[w],A=g==="none"?m[w]:k(m[w],h);if(T){const j=T.length;for(let D=0;D<j;D++)u[T[D]]=A}else C?this.options.visualElement.renderState.vars[w]=A:u[w]=A}this.options.layoutId&&(u.pointerEvents=h===this?yu(f==null?void 0:f.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var f;return(f=u.currentAnimation)==null?void 0:f.stop()}),this.root.nodes.forEach(gv),this.root.sharedNodes.clear()}}}function eC(e){e.updateLayout()}function tC(e){var n;const t=((n=e.resumeFrom)==null?void 0:n.snapshot)||e.snapshot;if(e.isLead()&&e.layout&&t&&e.hasListeners("didUpdate")){const{layoutBox:a,measuredBox:s}=e.layout,{animationType:l}=e.options,u=t.source!==e.layout.source;if(l==="size")fi(g=>{const v=u?t.measuredBox[g]:t.layoutBox[g],x=en(v);v.min=a[g].min,v.max=v.min+x});else if(l==="x"||l==="y"){const g=l==="x"?"y":"x";mm(u?t.measuredBox[g]:t.layoutBox[g],a[g])}else R6(l,t.layoutBox,a)&&fi(g=>{const v=u?t.measuredBox[g]:t.layoutBox[g],x=en(a[g]);v.max=v.min+x,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[g].max=e.relativeTarget[g].min+x)});const f=us();Qo(f,a,t.layoutBox);const d=us();u?Qo(d,e.applyTransform(s,!0),t.measuredBox):Qo(d,a,t.layoutBox);const h=!E6(f);let m=!1;if(!e.resumeFrom){const g=e.getClosestProjectingParent();if(g&&!g.resumeFrom){const{snapshot:v,layout:x}=g;if(v&&x){const w=e.options.layoutAnchor||void 0,k=xt();_u(k,t.layoutBox,v.layoutBox,w);const T=xt();_u(T,a,x.layoutBox,w),T6(k,T)||(m=!0),g.options.layoutRoot&&(e.relativeTarget=T,e.relativeTargetOrigin=k,e.relativeParent=g)}}}e.notifyListeners("didUpdate",{layout:a,snapshot:t,delta:d,layoutDelta:f,hasLayoutChanged:h,hasRelativeLayoutChanged:m})}else if(e.isLead()){const{onExitComplete:a}=e.options;a&&a()}e.options.transition=void 0}function nC(e){e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||(e.isSharedProjectionDirty=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty)),e.isTransformDirty||(e.isTransformDirty=e.parent.isTransformDirty))}function iC(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function aC(e){e.clearSnapshot()}function gv(e){e.clearMeasurements()}function rC(e){e.isLayoutDirty=!0,e.updateLayout()}function bv(e){e.isLayoutDirty=!1}function sC(e){e.isAnimationBlocked&&e.layout&&!e.isLayoutDirty&&(e.snapshot=e.layout,e.isLayoutDirty=!0)}function oC(e){const{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify("BeforeLayoutMeasure"),e.resetTransform()}function yv(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function lC(e){e.resolveTargetDelta()}function cC(e){e.calcProjection()}function uC(e){e.resetSkewAndRotation()}function dC(e){e.removeLeadSnapshot()}function vv(e,t,n){e.translate=Ye(t.translate,0,n),e.scale=Ye(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint}function xv(e,t,n,a){e.min=Ye(t.min,n.min,a),e.max=Ye(t.max,n.max,a)}function fC(e,t,n,a){xv(e.x,t.x,n.x,a),xv(e.y,t.y,n.y,a)}function hC(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}const pC={duration:.45,ease:[.4,0,.1,1]},wv=e=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),Sv=wv("applewebkit/")&&!wv("chrome/")?Math.round:on;function kv(e){e.min=Sv(e.min),e.max=Sv(e.max)}function mC(e){kv(e.x),kv(e.y)}function R6(e,t,n){return e==="position"||e==="preserve-aspect"&&!_A(dv(t),dv(n),.2)}function gC(e){var t;return e!==e.root&&((t=e.scroll)==null?void 0:t.wasRoot)}const bC=j6({attachResizeListener:(e,t)=>pl(e,"resize",t),measureScroll:()=>{var e,t;return{x:document.documentElement.scrollLeft||((e=document.body)==null?void 0:e.scrollLeft)||0,y:document.documentElement.scrollTop||((t=document.body)==null?void 0:t.scrollTop)||0}},checkIsScrollRoot:()=>!0}),rp={current:void 0},O6=j6({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!rp.current){const e=new bC({});e.mount(window),e.setOptions({layoutScroll:!0}),rp.current=e}return rp.current},resetTransform:(e,t)=>{e.style.transform=t!==void 0?t:"none"},checkIsScrollRoot:e=>window.getComputedStyle(e).position==="fixed"}),Cl=E.createContext({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"});function Ev(e,t){if(typeof e=="function")return e(t);e!=null&&(e.current=t)}function yC(...e){return t=>{let n=!1;const a=e.map(s=>{const l=Ev(s,t);return!n&&typeof l=="function"&&(n=!0),l});if(n)return()=>{for(let s=0;s<a.length;s++){const l=a[s];typeof l=="function"?l():Ev(e[s],null)}}}}function vC(...e){return E.useCallback(yC(...e),e)}class xC extends E.Component{getSnapshotBeforeUpdate(t){const n=this.props.childRef.current;if(Zo(n)&&t.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const a=n.offsetParent,s=Zo(a)&&a.offsetWidth||0,l=Zo(a)&&a.offsetHeight||0,u=getComputedStyle(n),f=this.props.sizeRef.current;f.height=parseFloat(u.height),f.width=parseFloat(u.width),f.top=n.offsetTop,f.left=n.offsetLeft,f.right=s-f.width-f.left,f.bottom=l-f.height-f.top,f.direction=u.direction}return null}componentDidUpdate(){}render(){return this.props.children}}function wC({children:e,isPresent:t,anchorX:n,anchorY:a,root:s,pop:l}){var v;const u=E.useId(),f=E.useRef(null),d=E.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:h}=E.useContext(Cl),m=l!==!1?((v=e.props)==null?void 0:v.ref)??(e==null?void 0:e.ref):void 0,g=vC(f,m);return E.useInsertionEffect(()=>{const{width:x,height:w,top:k,left:T,right:C,bottom:A,direction:j}=d.current;if(t||l===!1||!f.current||!x||!w)return;const D=j==="rtl",R=n==="left"?D?`right: ${C}`:`left: ${T}`:D?`left: ${T}`:`right: ${C}`,_=a==="bottom"?`bottom: ${A}`:`top: ${k}`;f.current.dataset.motionPopId=u;const N=document.createElement("style");h&&(N.nonce=h);const L=s??document.head;return L.appendChild(N),N.sheet&&N.sheet.insertRule(`
          [data-motion-pop-id="${u}"] {
            position: absolute !important;
            width: ${x}px !important;
            height: ${w}px !important;
            ${R}px !important;
            ${_}px !important;
          }
        `),()=>{var W;(W=f.current)==null||W.removeAttribute("data-motion-pop-id"),L.contains(N)&&L.removeChild(N)}},[t]),b.jsx(xC,{isPresent:t,childRef:f,sizeRef:d,pop:l,children:l===!1?e:E.cloneElement(e,{ref:g})})}const SC=({children:e,initial:t,isPresent:n,onExitComplete:a,custom:s,presenceAffectsLayout:l,mode:u,anchorX:f,anchorY:d,root:h})=>{const m=Sa(kC),g=E.useId(),v=E.useRef(n),x=E.useRef(a);kl(()=>{v.current=n,x.current=a});let w=!0,k=E.useMemo(()=>(w=!1,{id:g,initial:t,isPresent:n,custom:s,onExitComplete:T=>{m.set(T,!0);for(const C of m.values())if(!C)return;a&&a()},register:T=>(m.set(T,!1),()=>{var C;m.delete(T),!v.current&&!m.size&&((C=x.current)==null||C.call(x))})}),[n,m,a]);return l&&w&&(k={...k}),E.useMemo(()=>{m.forEach((T,C)=>m.set(C,!1))},[n]),E.useEffect(()=>{!n&&!m.size&&a&&a()},[n]),e=b.jsx(wC,{pop:u==="popLayout",isPresent:n,anchorX:f,anchorY:d,root:h,children:e}),b.jsx(sd.Provider,{value:k,children:e})};function kC(){return new Map}function L6(e=!0){const t=E.useContext(sd);if(t===null)return[!0,null];const{isPresent:n,onExitComplete:a,register:s}=t,l=E.useId();E.useEffect(()=>{if(e)return s(l)},[e]);const u=E.useCallback(()=>e&&a&&a(l),[l,a,e]);return!n&&a?[!1,u]:[!0]}const Xc=e=>e.key||"";function Tv(e){const t=[];return E.Children.forEach(e,n=>{E.isValidElement(n)&&t.push(n)}),t}const Ml=({children:e,custom:t,initial:n=!0,onExitComplete:a,presenceAffectsLayout:s=!0,mode:l="sync",propagate:u=!1,anchorX:f="left",anchorY:d="top",root:h})=>{const[m,g]=L6(u),v=E.useMemo(()=>Tv(e),[e]),x=u&&!m?[]:v.map(Xc),w=E.useRef(!0),k=E.useRef(v),T=Sa(()=>new Map),C=E.useRef(new Set),[A,j]=E.useState(v),[D,R]=E.useState(v);kl(()=>{w.current=!1,k.current=v;for(let L=0;L<D.length;L++){const W=Xc(D[L]);x.includes(W)?(T.delete(W),C.current.delete(W)):T.get(W)!==!0&&T.set(W,!1)}},[D,x.length,x.join("-")]);const _=[];if(v!==A){let L=[...v];for(let W=0;W<D.length;W++){const F=D[W],$=Xc(F);x.includes($)||(L.splice(W,0,F),_.push(F))}return l==="wait"&&_.length&&(L=_),R(Tv(L)),j(v),null}const{forceRender:N}=E.useContext(ng);return b.jsx(b.Fragment,{children:D.map(L=>{const W=Xc(L),F=u&&!m?!1:v===D||x.includes(W),$=()=>{if(C.current.has(W))return;if(T.has(W))C.current.add(W),T.set(W,!0);else return;let X=!0;T.forEach(te=>{te||(X=!1)}),X&&(N==null||N(),R(k.current),u&&(g==null||g()),a&&a())};return b.jsx(SC,{isPresent:F,initial:!w.current||n?void 0:!1,custom:t,presenceAffectsLayout:s,mode:l,root:h,onExitComplete:F?void 0:$,anchorX:f,anchorY:d,children:L},W)})})},z6=E.createContext({strict:!1}),Av={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let Cv=!1;function EC(){if(Cv)return;const e={};for(const t in Av)e[t]={isEnabled:n=>Av[t].some(a=>!!n[a])};r6(e),Cv=!0}function D6(){return EC(),uA()}function TC(e){const t=D6();for(const n in e)t[n]={...t[n],...e[n]};r6(t)}const AC=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Pu(e){return e.startsWith("while")||e.startsWith("drag")&&e!=="draggable"||e.startsWith("layout")||e.startsWith("onTap")||e.startsWith("onPan")||e.startsWith("onLayout")||AC.has(e)}let N6=e=>!Pu(e);function CC(e){typeof e=="function"&&(N6=t=>t.startsWith("on")?!Pu(t):e(t))}try{CC(require("@emotion/is-prop-valid").default)}catch{}function MC(e,t,n){const a={};for(const s in e)s==="values"&&typeof e.values=="object"||gt(e[s])||(N6(s)||n===!0&&Pu(s)||!t&&!Pu(s)||e.draggable&&s.startsWith("onDrag"))&&(a[s]=e[s]);return a}const hd=E.createContext({});function jC(e,t){if(fd(e)){const{initial:n,animate:a}=e;return{initial:n===!1||hl(n)?n:void 0,animate:hl(a)?a:void 0}}return e.inherit!==!1?t:{}}function RC(e){const{initial:t,animate:n}=jC(e,E.useContext(hd));return E.useMemo(()=>({initial:t,animate:n}),[Mv(t),Mv(n)])}function Mv(e){return Array.isArray(e)?e.join(" "):e}const Ng=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function V6(e,t,n){for(const a in t)!gt(t[a])&&!h6(a,n)&&(e[a]=t[a])}function OC({transformTemplate:e},t){return E.useMemo(()=>{const n=Ng();return zg(n,t,e),Object.assign({},n.vars,n.style)},[t])}function LC(e,t){const n=e.style||{},a={};return V6(a,n,e),Object.assign(a,OC(e,t)),a}function zC(e,t){const n={},a=LC(e,t);return e.drag&&e.dragListener!==!1&&(n.draggable=!1,a.userSelect=a.WebkitUserSelect=a.WebkitTouchCallout="none",a.touchAction=e.drag===!0?"none":`pan-${e.drag==="x"?"y":"x"}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(n.tabIndex=0),n.style=a,n}const _6=()=>({...Ng(),attrs:{}});function DC(e,t,n,a){const s=E.useMemo(()=>{const l=_6();return m6(l,t,b6(a),e.transformTemplate,e.style),{...l.attrs,style:{...l.style}}},[t]);if(e.style){const l={};V6(l,e.style,e),s.style={...l,...s.style}}return s}const NC=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Vg(e){return typeof e!="string"||e.includes("-")?!1:!!(NC.indexOf(e)>-1||/[A-Z]/u.test(e))}function VC(e,t,n,{latestValues:a},s,l=!1,u){const d=(u??Vg(e)?DC:zC)(t,a,s,e),h=MC(t,typeof e=="string",l),m=e!==E.Fragment?{...h,...d,ref:n}:{},{children:g}=t,v=E.useMemo(()=>gt(g)?g.get():g,[g]);return E.createElement(e,{...m,children:v})}function _C({scrapeMotionValuesFromProps:e,createRenderState:t},n,a,s){return{latestValues:PC(n,a,s,e),renderState:t()}}function PC(e,t,n,a){const s={},l=a(e,{});for(const v in l)s[v]=yu(l[v]);let{initial:u,animate:f}=e;const d=fd(e),h=i6(e);t&&h&&!d&&e.inherit!==!1&&(u===void 0&&(u=t.initial),f===void 0&&(f=t.animate));let m=n?n.initial===!1:!1;m=m||u===!1;const g=m?f:u;if(g&&typeof g!="boolean"&&!dd(g)){const v=Array.isArray(g)?g:[g];for(let x=0;x<v.length;x++){const w=Eg(e,v[x]);if(w){const{transitionEnd:k,transition:T,...C}=w;for(const A in C){let j=C[A];if(Array.isArray(j)){const D=m?j.length-1:0;j=j[D]}j!==null&&(s[A]=j)}for(const A in k)s[A]=k[A]}}}return s}const P6=e=>(t,n)=>{const a=E.useContext(hd),s=E.useContext(sd),l=()=>_C(e,t,a,s);return n?l():Sa(l)},BC=P6({scrapeMotionValuesFromProps:Dg,createRenderState:Ng}),IC=P6({scrapeMotionValuesFromProps:y6,createRenderState:_6}),$C=Symbol.for("motionComponentSymbol");function UC(e,t,n){const a=E.useRef(n);E.useInsertionEffect(()=>{a.current=n});const s=E.useRef(null);return E.useCallback(l=>{var f;l&&((f=e.onMount)==null||f.call(e,l)),t&&(l?t.mount(l):t.unmount());const u=a.current;if(typeof u=="function")if(l){const d=u(l);typeof d=="function"&&(s.current=d)}else s.current?(s.current(),s.current=null):u(l);else u&&(u.current=l)},[t])}const B6=E.createContext({});function os(e){return e&&typeof e=="object"&&Object.prototype.hasOwnProperty.call(e,"current")}function HC(e,t,n,a,s,l){var j,D;const{visualElement:u}=E.useContext(hd),f=E.useContext(z6),d=E.useContext(sd),h=E.useContext(Cl),m=h.reducedMotion,g=h.skipAnimations,v=E.useRef(null),x=E.useRef(!1);a=a||f.renderer,!v.current&&a&&(v.current=a(e,{visualState:t,parent:u,props:n,presenceContext:d,blockInitialAnimation:d?d.initial===!1:!1,reducedMotionConfig:m,skipAnimations:g,isSVG:l}),x.current&&v.current&&(v.current.manuallyAnimateOnMount=!0));const w=v.current,k=E.useContext(B6);w&&!w.projection&&s&&(w.type==="html"||w.type==="svg")&&FC(v.current,n,s,k);const T=E.useRef(!1);E.useInsertionEffect(()=>{w&&T.current&&w.update(n,d)});const C=n[F5],A=E.useRef(!!C&&typeof window<"u"&&!((j=window.MotionHandoffIsComplete)!=null&&j.call(window,C))&&((D=window.MotionHasOptimisedAnimation)==null?void 0:D.call(window,C)));return kl(()=>{x.current=!0,w&&(T.current=!0,window.MotionIsMounted=!0,w.updateFeatures(),w.scheduleRenderMicrotask(),A.current&&w.animationState&&w.animationState.animateChanges())}),E.useEffect(()=>{w&&(!A.current&&w.animationState&&w.animationState.animateChanges(),A.current&&(queueMicrotask(()=>{var R;(R=window.MotionHandoffMarkAsComplete)==null||R.call(window,C)}),A.current=!1),w.enteringChildren=void 0)}),w}function FC(e,t,n,a){const{layoutId:s,layout:l,drag:u,dragConstraints:f,layoutScroll:d,layoutRoot:h,layoutAnchor:m,layoutCrossfade:g}=t;e.projection=new n(e.latestValues,t["data-framer-portal-id"]?void 0:I6(e.parent)),e.projection.setOptions({layoutId:s,layout:l,alwaysMeasureLayout:!!u||f&&os(f),visualElement:e,animationType:typeof l=="string"?l:"both",initialPromotionConfig:a,crossfade:g,layoutScroll:d,layoutRoot:h,layoutAnchor:m})}function I6(e){if(e)return e.options.allowProjection!==!1?e.projection:I6(e.parent)}function sp(e,{forwardMotionProps:t=!1,type:n}={},a,s){a&&TC(a);const l=n?n==="svg":Vg(e),u=l?IC:BC;function f(h,m){let g;const v={...E.useContext(Cl),...h,layoutId:qC(h)},{isStatic:x}=v,w=RC(h),k=u(h,x);if(!x&&typeof window<"u"){GC();const T=WC(v);g=T.MeasureLayout,w.visualElement=HC(e,k,v,s,T.ProjectionNode,l)}return b.jsxs(hd.Provider,{value:w,children:[g&&w.visualElement?b.jsx(g,{visualElement:w.visualElement,...v}):null,VC(e,h,UC(k,w.visualElement,m),k,x,t,l)]})}f.displayName=`motion.${typeof e=="string"?e:`create(${e.displayName??e.name??""})`}`;const d=E.forwardRef(f);return d[$C]=e,d}function qC({layoutId:e}){const t=E.useContext(ng).id;return t&&e!==void 0?t+"-"+e:e}function GC(e,t){E.useContext(z6).strict}function WC(e){const t=D6(),{drag:n,layout:a}=t;if(!n&&!a)return{};const s={...n,...a};return{MeasureLayout:n!=null&&n.isEnabled(e)||a!=null&&a.isEnabled(e)?s.MeasureLayout:void 0,ProjectionNode:s.ProjectionNode}}function KC(e,t){if(typeof Proxy>"u")return sp;const n=new Map,a=(l,u)=>sp(l,u,e,t),s=(l,u)=>a(l,u);return new Proxy(s,{get:(l,u)=>u==="create"?a:(n.has(u)||n.set(u,sp(u,void 0,e,t)),n.get(u))})}const YC=(e,t)=>t.isSVG??Vg(e)?new v6(t):new p6(t,{allowProjection:e!==E.Fragment});class XC extends Aa{constructor(t){super(t),t.animationState||(t.animationState=OA(t))}updateAnimationControlsSubscription(){const{animate:t}=this.node.getProps();dd(t)&&(this.unmountControls=t.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:t}=this.node.getProps(),{animate:n}=this.node.prevProps||{};t!==n&&this.updateAnimationControlsSubscription()}unmount(){var t;this.node.animationState.reset(),(t=this.unmountControls)==null||t.call(this)}}let ZC=0;class QC extends Aa{constructor(){super(...arguments),this.id=ZC++,this.isExitComplete=!1}update(){var l;if(!this.node.presenceContext)return;const{isPresent:t,onExitComplete:n}=this.node.presenceContext,{isPresent:a}=this.node.prevPresenceContext||{};if(!this.node.animationState||t===a)return;if(t&&a===!1){if(this.isExitComplete){const{initial:u,custom:f}=this.node.getProps();if(typeof u=="string"||typeof u=="object"&&u!==null&&!Array.isArray(u)){const d=nr(this.node,u,f);if(d){const{transition:h,transitionEnd:m,...g}=d;for(const v in g)(l=this.node.getValue(v))==null||l.jump(g[v])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const s=this.node.animationState.setActive("exit",!t);n&&!t&&s.then(()=>{this.isExitComplete=!0,n(this.id)})}mount(){const{register:t,onExitComplete:n}=this.node.presenceContext||{};n&&n(this.id),t&&(this.unmount=t(this.id))}unmount(){}}const JC={animation:{Feature:XC},exit:{Feature:QC}};function jl(e){return{point:{x:e.pageX,y:e.pageY}}}const eM=e=>t=>jg(t)&&e(t,jl(t));function Jo(e,t,n,a){return pl(e,t,eM(n),a)}const $6=({current:e})=>e?e.ownerDocument.defaultView:null,jv=(e,t)=>Math.abs(e-t);function tM(e,t){const n=jv(e.x,t.x),a=jv(e.y,t.y);return Math.sqrt(n**2+a**2)}const Rv=new Set(["auto","scroll"]);class U6{constructor(t,n,{transformPagePoint:a,contextWindow:s=window,dragSnapToOrigin:l=!1,distanceThreshold:u=3,element:f}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=w=>{this.handleScroll(w.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=Zc(this.lastRawMoveEventInfo,this.transformPagePoint));const w=op(this.lastMoveEventInfo,this.history),k=this.startEvent!==null,T=tM(w.offset,{x:0,y:0})>=this.distanceThreshold;if(!k&&!T)return;const{point:C}=w,{timestamp:A}=Nt;this.history.push({...C,timestamp:A});const{onStart:j,onMove:D}=this.handlers;k||(j&&j(this.lastMoveEvent,w),this.startEvent=this.lastMoveEvent),D&&D(this.lastMoveEvent,w)},this.handlePointerMove=(w,k)=>{this.lastMoveEvent=w,this.lastRawMoveEventInfo=k,this.lastMoveEventInfo=Zc(k,this.transformPagePoint),Ve.update(this.updatePoint,!0)},this.handlePointerUp=(w,k)=>{this.end();const{onEnd:T,onSessionEnd:C,resumeAnimation:A}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&A&&A(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const j=op(w.type==="pointercancel"?this.lastMoveEventInfo:Zc(k,this.transformPagePoint),this.history);this.startEvent&&T&&T(w,j),C&&C(w,j)},!jg(t))return;this.dragSnapToOrigin=l,this.handlers=n,this.transformPagePoint=a,this.distanceThreshold=u,this.contextWindow=s||window;const d=jl(t),h=Zc(d,this.transformPagePoint),{point:m}=h,{timestamp:g}=Nt;this.history=[{...m,timestamp:g}];const{onSessionStart:v}=n;v&&v(t,op(h,this.history));const x={passive:!0,capture:!0};this.removeListeners=El(Jo(this.contextWindow,"pointermove",this.handlePointerMove,x),Jo(this.contextWindow,"pointerup",this.handlePointerUp,x),Jo(this.contextWindow,"pointercancel",this.handlePointerUp,x)),f&&this.startScrollTracking(f)}startScrollTracking(t){let n=t.parentElement;for(;n;){const a=getComputedStyle(n);(Rv.has(a.overflowX)||Rv.has(a.overflowY))&&this.scrollPositions.set(n,{x:n.scrollLeft,y:n.scrollTop}),n=n.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(t){const n=this.scrollPositions.get(t);if(!n)return;const a=t===window,s=a?{x:window.scrollX,y:window.scrollY}:{x:t.scrollLeft,y:t.scrollTop},l={x:s.x-n.x,y:s.y-n.y};l.x===0&&l.y===0||(a?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=l.x,this.lastMoveEventInfo.point.y+=l.y):this.history.length>0&&(this.history[0].x-=l.x,this.history[0].y-=l.y),this.scrollPositions.set(t,s),Ve.update(this.updatePoint,!0))}updateHandlers(t){this.handlers=t}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),_n(this.updatePoint)}}function Zc(e,t){return t?{point:t(e.point)}:e}function Ov(e,t){return{x:e.x-t.x,y:e.y-t.y}}function op({point:e},t){return{point:e,delta:Ov(e,H6(t)),offset:Ov(e,nM(t)),velocity:iM(t,.1)}}function nM(e){return e[0]}function H6(e){return e[e.length-1]}function iM(e,t){if(e.length<2)return{x:0,y:0};let n=e.length-1,a=null;const s=H6(e);for(;n>=0&&(a=e[n],!(s.timestamp-a.timestamp>ln(t)));)n--;if(!a)return{x:0,y:0};a===e[0]&&e.length>2&&s.timestamp-a.timestamp>ln(t)*2&&(a=e[1]);const l=Nn(s.timestamp-a.timestamp);if(l===0)return{x:0,y:0};const u={x:(s.x-a.x)/l,y:(s.y-a.y)/l};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}function aM(e,{min:t,max:n},a){return t!==void 0&&e<t?e=a?Ye(t,e,a.min):Math.max(e,t):n!==void 0&&e>n&&(e=a?Ye(n,e,a.max):Math.min(e,n)),e}function Lv(e,t,n){return{min:t!==void 0?e.min+t:void 0,max:n!==void 0?e.max+n-(e.max-e.min):void 0}}function rM(e,{top:t,left:n,bottom:a,right:s}){return{x:Lv(e.x,n,s),y:Lv(e.y,t,a)}}function zv(e,t){let n=t.min-e.min,a=t.max-e.max;return t.max-t.min<e.max-e.min&&([n,a]=[a,n]),{min:n,max:a}}function sM(e,t){return{x:zv(e.x,t.x),y:zv(e.y,t.y)}}function oM(e,t){let n=.5;const a=en(e),s=en(t);return s>a?n=sr(t.min,t.max-a,e.min):a>s&&(n=sr(e.min,e.max-s,t.min)),ti(0,1,n)}function lM(e,t){const n={};return t.min!==void 0&&(n.min=t.min-e.min),t.max!==void 0&&(n.max=t.max-e.min),n}const gm=.35;function cM(e=gm){return e===!1?e=0:e===!0&&(e=gm),{x:Dv(e,"left","right"),y:Dv(e,"top","bottom")}}function Dv(e,t,n){return{min:Nv(e,t),max:Nv(e,n)}}function Nv(e,t){return typeof e=="number"?e:e[t]||0}const uM=new WeakMap;class dM{constructor(t){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=xt(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=t}start(t,{snapToCursor:n=!1,distanceThreshold:a}={}){const{presenceContext:s}=this.visualElement;if(s&&s.isPresent===!1)return;const l=g=>{n&&this.snapToCursor(jl(g).point),this.stopAnimation()},u=(g,v)=>{const{drag:x,dragPropagation:w,onDragStart:k}=this.getProps();if(x&&!w&&(this.openDragLock&&this.openDragLock(),this.openDragLock=$T(x),!this.openDragLock))return;this.latestPointerEvent=g,this.latestPanInfo=v,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),fi(C=>{let A=this.getAxisMotionValue(C).get()||0;if(yi.test(A)){const{projection:j}=this.visualElement;if(j&&j.layout){const D=j.layout.layoutBox[C];D&&(A=en(D)*(parseFloat(A)/100))}}this.originPoint[C]=A}),k&&Ve.update(()=>k(g,v),!1,!0),sm(this.visualElement,"transform");const{animationState:T}=this.visualElement;T&&T.setActive("whileDrag",!0)},f=(g,v)=>{this.latestPointerEvent=g,this.latestPanInfo=v;const{dragPropagation:x,dragDirectionLock:w,onDirectionLock:k,onDrag:T}=this.getProps();if(!x&&!this.openDragLock)return;const{offset:C}=v;if(w&&this.currentDirection===null){this.currentDirection=hM(C),this.currentDirection!==null&&k&&k(this.currentDirection);return}this.updateAxis("x",v.point,C),this.updateAxis("y",v.point,C),this.visualElement.render(),T&&Ve.update(()=>T(g,v),!1,!0)},d=(g,v)=>{this.latestPointerEvent=g,this.latestPanInfo=v,this.stop(g,v),this.latestPointerEvent=null,this.latestPanInfo=null},h=()=>{const{dragSnapToOrigin:g}=this.getProps();(g||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:m}=this.getProps();this.panSession=new U6(t,{onSessionStart:l,onStart:u,onMove:f,onSessionEnd:d,resumeAnimation:h},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:m,distanceThreshold:a,contextWindow:$6(this.visualElement),element:this.visualElement.current})}stop(t,n){const a=t||this.latestPointerEvent,s=n||this.latestPanInfo,l=this.isDragging;if(this.cancel(),!l||!s||!a)return;const{velocity:u}=s;this.startAnimation(u);const{onDragEnd:f}=this.getProps();f&&Ve.postRender(()=>f(a,s))}cancel(){this.isDragging=!1;const{projection:t,animationState:n}=this.visualElement;t&&(t.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:a}=this.getProps();!a&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),n&&n.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(t,n,a){const{drag:s}=this.getProps();if(!a||!Qc(t,s,this.currentDirection))return;const l=this.getAxisMotionValue(t);let u=this.originPoint[t]+a[t];this.constraints&&this.constraints[t]&&(u=aM(u,this.constraints[t],this.elastic[t])),l.set(u)}resolveConstraints(){var l;const{dragConstraints:t,dragElastic:n}=this.getProps(),a=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(l=this.visualElement.projection)==null?void 0:l.layout,s=this.constraints;t&&os(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&a?this.constraints=rM(a.layoutBox,t):this.constraints=!1,this.elastic=cM(n),s!==this.constraints&&!os(t)&&a&&this.constraints&&!this.hasMutatedConstraints&&fi(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=lM(a.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:t,onMeasureDragConstraints:n}=this.getProps();if(!t||!os(t))return!1;const a=t.current,{projection:s}=this.visualElement;if(!s||!s.layout)return!1;s.root&&(s.root.scroll=void 0,s.root.updateScroll());const l=pA(a,s.root,this.visualElement.getTransformPagePoint());let u=sM(s.layout.layoutBox,l);if(n){const f=n(dA(u));this.hasMutatedConstraints=!!f,f&&(u=l6(f))}return u}startAnimation(t){const{drag:n,dragMomentum:a,dragElastic:s,dragTransition:l,dragSnapToOrigin:u,onDragTransitionEnd:f}=this.getProps(),d=this.constraints||{},h=fi(m=>{if(!Qc(m,n,this.currentDirection))return;let g=d&&d[m]||{};(u===!0||u===m)&&(g={min:0,max:0});const v=s?200:1e6,x=s?40:1e7,w={type:"inertia",velocity:a?t[m]:0,bounceStiffness:v,bounceDamping:x,timeConstant:750,restDelta:1,restSpeed:10,...l,...g};return this.startAxisValueAnimation(m,w)});return Promise.all(h).then(f)}startAxisValueAnimation(t,n){const a=this.getAxisMotionValue(t);return sm(this.visualElement,t),a.start(kg(t,a,0,n,this.visualElement,!1))}stopAnimation(){fi(t=>this.getAxisMotionValue(t).stop())}getAxisMotionValue(t){const n=`_drag${t.toUpperCase()}`,s=this.visualElement.getProps()[n];return s||this.visualElement.getValue(t,this.visualElement.latestValues[t]??0)}snapToCursor(t){fi(n=>{const{drag:a}=this.getProps();if(!Qc(n,a,this.currentDirection))return;const{projection:s}=this.visualElement,l=this.getAxisMotionValue(n);if(s&&s.layout){const{min:u,max:f}=s.layout.layoutBox[n],d=l.get()||0;l.set(t[n]-Ye(u,f,.5)+d)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:t,dragConstraints:n}=this.getProps(),{projection:a}=this.visualElement;if(!os(n)||!a||!this.constraints)return;this.stopAnimation();const s={x:0,y:0};fi(u=>{const f=this.getAxisMotionValue(u);if(f&&this.constraints!==!1){const d=f.get();s[u]=oM({min:d,max:d},this.constraints[u])}});const{transformTemplate:l}=this.visualElement.getProps();this.visualElement.current.style.transform=l?l({},""):"none",a.root&&a.root.updateScroll(),a.updateLayout(),this.constraints=!1,this.resolveConstraints(),fi(u=>{if(!Qc(u,t,null))return;const f=this.getAxisMotionValue(u),{min:d,max:h}=this.constraints[u];f.set(Ye(d,h,s[u]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;uM.set(this.visualElement,this);const t=this.visualElement.current,n=Jo(t,"pointerdown",h=>{const{drag:m,dragListener:g=!0}=this.getProps(),v=h.target,x=v!==t&&WT(v);m&&g&&!x&&this.start(h)});let a;const s=()=>{const{dragConstraints:h}=this.getProps();os(h)&&h.current&&(this.constraints=this.resolveRefConstraints(),a||(a=fM(t,h.current,()=>this.scalePositionWithinConstraints())))},{projection:l}=this.visualElement,u=l.addEventListener("measure",s);l&&!l.layout&&(l.root&&l.root.updateScroll(),l.updateLayout()),Ve.read(s);const f=pl(window,"resize",()=>this.scalePositionWithinConstraints()),d=l.addEventListener("didUpdate",({delta:h,hasLayoutChanged:m})=>{this.isDragging&&m&&(fi(g=>{const v=this.getAxisMotionValue(g);v&&(this.originPoint[g]+=h[g].translate,v.set(v.get()+h[g].translate))}),this.visualElement.render())});return()=>{f(),n(),u(),d&&d(),a&&a()}}getProps(){const t=this.visualElement.getProps(),{drag:n=!1,dragDirectionLock:a=!1,dragPropagation:s=!1,dragConstraints:l=!1,dragElastic:u=gm,dragMomentum:f=!0}=t;return{...t,drag:n,dragDirectionLock:a,dragPropagation:s,dragConstraints:l,dragElastic:u,dragMomentum:f}}}function Vv(e){let t=!0;return()=>{if(t){t=!1;return}e()}}function fM(e,t,n){const a=dm(e,Vv(n)),s=dm(t,Vv(n));return()=>{a(),s()}}function Qc(e,t,n){return(t===!0||t===e)&&(n===null||n===e)}function hM(e,t=10){let n=null;return Math.abs(e.y)>t?n="y":Math.abs(e.x)>t&&(n="x"),n}class pM extends Aa{constructor(t){super(t),this.removeGroupControls=on,this.removeListeners=on,this.controls=new dM(t)}mount(){const{dragControls:t}=this.node.getProps();t&&(this.removeGroupControls=t.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||on}update(){const{dragControls:t}=this.node.getProps(),{dragControls:n}=this.node.prevProps||{};t!==n&&(this.removeGroupControls(),t&&(this.removeGroupControls=t.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const lp=e=>(t,n)=>{e&&Ve.update(()=>e(t,n),!1,!0)};class mM extends Aa{constructor(){super(...arguments),this.removePointerDownListener=on}onPointerDown(t){this.session=new U6(t,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:$6(this.node)})}createPanHandlers(){const{onPanSessionStart:t,onPanStart:n,onPan:a,onPanEnd:s}=this.node.getProps();return{onSessionStart:lp(t),onStart:lp(n),onMove:lp(a),onEnd:(l,u)=>{delete this.session,s&&Ve.postRender(()=>s(l,u))}}}mount(){this.removePointerDownListener=Jo(this.node.current,"pointerdown",t=>this.onPointerDown(t))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let cp=!1;class gM extends E.Component{componentDidMount(){const{visualElement:t,layoutGroup:n,switchLayoutGroup:a,layoutId:s}=this.props,{projection:l}=t;l&&(n.group&&n.group.add(l),a&&a.register&&s&&a.register(l),cp&&l.root.didUpdate(),l.addEventListener("animationComplete",()=>{this.safeToRemove()}),l.setOptions({...l.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),vu.hasEverUpdated=!0}getSnapshotBeforeUpdate(t){const{layoutDependency:n,visualElement:a,drag:s,isPresent:l}=this.props,{projection:u}=a;return u&&(u.isPresent=l,t.layoutDependency!==n&&u.setOptions({...u.options,layoutDependency:n}),cp=!0,s||t.layoutDependency!==n||n===void 0||t.isPresent!==l?u.willUpdate():this.safeToRemove(),t.isPresent!==l&&(l?u.promote():u.relegate()||Ve.postRender(()=>{const f=u.getStack();(!f||!f.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:t,layoutAnchor:n}=this.props,{projection:a}=t;a&&(a.options.layoutAnchor=n,a.root.didUpdate(),ys.postRender(()=>{!a.currentAnimation&&a.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:t,layoutGroup:n,switchLayoutGroup:a}=this.props,{projection:s}=t;cp=!0,s&&(s.scheduleCheckAfterUnmount(),n&&n.group&&n.group.remove(s),a&&a.deregister&&a.deregister(s))}safeToRemove(){const{safeToRemove:t}=this.props;t&&t()}render(){return null}}function F6(e){const[t,n]=L6(),a=E.useContext(ng);return b.jsx(gM,{...e,layoutGroup:a,switchLayoutGroup:E.useContext(B6),isPresent:t,safeToRemove:n})}const bM={pan:{Feature:mM},drag:{Feature:pM,ProjectionNode:O6,MeasureLayout:F6}};function _v(e,t,n){const{props:a}=e;e.animationState&&a.whileHover&&e.animationState.setActive("whileHover",n==="Start");const s="onHover"+n,l=a[s];l&&Ve.postRender(()=>l(t,jl(t)))}class yM extends Aa{mount(){const{current:t}=this.node;t&&(this.unmount=HT(t,(n,a)=>(_v(this.node,a,"Start"),s=>_v(this.node,s,"End"))))}unmount(){}}class vM extends Aa{constructor(){super(...arguments),this.isActive=!1}onFocus(){let t=!1;try{t=this.node.current.matches(":focus-visible")}catch{t=!0}!t||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=El(pl(this.node.current,"focus",()=>this.onFocus()),pl(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Pv(e,t,n){const{props:a}=e;if(e.current instanceof HTMLButtonElement&&e.current.disabled)return;e.animationState&&a.whileTap&&e.animationState.setActive("whileTap",n==="Start");const s="onTap"+(n==="End"?"":n),l=a[s];l&&Ve.postRender(()=>l(t,jl(t)))}class xM extends Aa{mount(){const{current:t}=this.node;if(!t)return;const{globalTapTarget:n,propagate:a}=this.node.props;this.unmount=YT(t,(s,l)=>(Pv(this.node,l,"Start"),(u,{success:f})=>Pv(this.node,u,f?"End":"Cancel")),{useGlobalTarget:n,stopPropagation:(a==null?void 0:a.tap)===!1})}unmount(){}}const bm=new WeakMap,up=new WeakMap,wM=e=>{const t=bm.get(e.target);t&&t(e)},SM=e=>{e.forEach(wM)};function kM({root:e,...t}){const n=e||document;up.has(n)||up.set(n,{});const a=up.get(n),s=JSON.stringify(t);return a[s]||(a[s]=new IntersectionObserver(SM,{root:e,...t})),a[s]}function EM(e,t,n){const a=kM(t);return bm.set(e,n),a.observe(e),()=>{bm.delete(e),a.unobserve(e)}}const TM={some:0,all:1};class AM extends Aa{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var d;(d=this.stopObserver)==null||d.call(this);const{viewport:t={}}=this.node.getProps(),{root:n,margin:a,amount:s="some",once:l}=t,u={root:n?n.current:void 0,rootMargin:a,threshold:typeof s=="number"?s:TM[s]},f=h=>{const{isIntersecting:m}=h;if(this.isInView===m||(this.isInView=m,l&&!m&&this.hasEnteredView))return;m&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",m);const{onViewportEnter:g,onViewportLeave:v}=this.node.getProps(),x=m?g:v;x&&x(h)};this.stopObserver=EM(this.node.current,u,f)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:t,prevProps:n}=this.node;["amount","margin","root"].some(CM(t,n))&&this.startObserver()}unmount(){var t;(t=this.stopObserver)==null||t.call(this),this.hasEnteredView=!1,this.isInView=!1}}function CM({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}const MM={inView:{Feature:AM},tap:{Feature:xM},focus:{Feature:vM},hover:{Feature:yM}},jM={layout:{ProjectionNode:O6,MeasureLayout:F6}},RM={...JC,...MM,...bM,...jM},fe=KC(RM,YC);function Bu(e){return typeof window>"u"?!1:e?D5():xg()}const OM=50,Bv=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),LM=()=>({time:0,x:Bv(),y:Bv()}),zM={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function Iv(e,t,n,a){const s=n[t],{length:l,position:u}=zM[t],f=s.current,d=n.time;s.current=Math.abs(e[`scroll${u}`]),s.scrollLength=e[`scroll${l}`]-e[`client${l}`],s.offset.length=0,s.offset[0]=0,s.offset[1]=s.scrollLength,s.progress=sr(0,s.scrollLength,s.current);const h=a-d;s.velocity=h>OM?0:rg(s.current-f,h)}function DM(e,t,n){Iv(e,"x",t,n),Iv(e,"y",t,n),t.time=n}function NM(e,t){const n={x:0,y:0};let a=e;for(;a&&a!==t;)if(Zo(a))n.x+=a.offsetLeft,n.y+=a.offsetTop,a=a.offsetParent;else if(a.tagName==="svg"){const s=a.getBoundingClientRect();a=a.parentElement;const l=a.getBoundingClientRect();n.x+=s.left-l.left,n.y+=s.top-l.top}else if(a instanceof SVGGraphicsElement){const{x:s,y:l}=a.getBBox();n.x+=s,n.y+=l;let u=null,f=a.parentNode;for(;!u;)f.tagName==="svg"&&(u=f),f=a.parentNode;a=u}else break;return n}const ym={start:0,center:.5,end:1};function $v(e,t,n=0){let a=0;if(e in ym&&(e=ym[e]),typeof e=="string"){const s=parseFloat(e);e.endsWith("px")?a=s:e.endsWith("%")?e=s/100:e.endsWith("vw")?a=s/100*document.documentElement.clientWidth:e.endsWith("vh")?a=s/100*document.documentElement.clientHeight:e=s}return typeof e=="number"&&(a=t*e),n+a}const VM=[0,0];function _M(e,t,n,a){let s=Array.isArray(e)?e:VM,l=0,u=0;return typeof e=="number"?s=[e,e]:typeof e=="string"&&(e=e.trim(),e.includes(" ")?s=e.split(" "):s=[e,ym[e]?e:"0"]),l=$v(s[0],n,a),u=$v(s[1],t),l-u}const Ho={Enter:[[0,1],[1,1]],Exit:[[0,0],[1,0]],Any:[[1,0],[0,1]],All:[[0,0],[1,1]]},PM={x:0,y:0};function BM(e){return"getBBox"in e&&e.tagName!=="svg"?e.getBBox():{width:e.clientWidth,height:e.clientHeight}}function IM(e,t,n){const{offset:a=Ho.All}=n,{target:s=e,axis:l="y"}=n,u=l==="y"?"height":"width",f=s!==e?NM(s,e):PM,d=s===e?{width:e.scrollWidth,height:e.scrollHeight}:BM(s),h={width:e.clientWidth,height:e.clientHeight};t[l].offset.length=0;let m=!t[l].interpolate;const g=a.length;for(let v=0;v<g;v++){const x=_M(a[v],h[u],d[u],f[l]);!m&&x!==t[l].interpolatorOffsets[v]&&(m=!0),t[l].offset[v]=x}m&&(t[l].interpolate=mg(t[l].offset,gg(a),{clamp:!1}),t[l].interpolatorOffsets=[...t[l].offset]),t[l].progress=ti(0,1,t[l].interpolate(t[l].current))}function $M(e,t=e,n){if(n.x.targetOffset=0,n.y.targetOffset=0,t!==e){let a=t;for(;a&&a!==e;)n.x.targetOffset+=a.offsetLeft,n.y.targetOffset+=a.offsetTop,a=a.offsetParent}n.x.targetLength=t===e?t.scrollWidth:t.clientWidth,n.y.targetLength=t===e?t.scrollHeight:t.clientHeight,n.x.containerLength=e.clientWidth,n.y.containerLength=e.clientHeight}function UM(e,t,n,a={}){return{measure:s=>{$M(e,a.target,n),DM(e,n,s),(a.offset||a.target)&&IM(e,n,a)},notify:()=>t(n)}}const Yr=new WeakMap,Uv=new WeakMap,dp=new WeakMap,Hv=new WeakMap,Jc=new WeakMap,Fv=e=>e===document.scrollingElement?window:e;function q6(e,{container:t=document.scrollingElement,trackContentSize:n=!1,...a}={}){if(!t)return on;let s=dp.get(t);s||(s=new Set,dp.set(t,s));const l=LM(),u=UM(t,e,l,a);if(s.add(u),!Yr.has(t)){const d=()=>{for(const v of s)v.measure(Nt.timestamp);Ve.preUpdate(h)},h=()=>{for(const v of s)v.notify()},m=()=>Ve.read(d);Yr.set(t,m);const g=Fv(t);window.addEventListener("resize",m),t!==document.documentElement&&Uv.set(t,dm(t,m)),g.addEventListener("scroll",m),m()}if(n&&!Jc.has(t)){const d=Yr.get(t),h={width:t.scrollWidth,height:t.scrollHeight};Hv.set(t,h);const m=()=>{const v=t.scrollWidth,x=t.scrollHeight;(h.width!==v||h.height!==x)&&(d(),h.width=v,h.height=x)},g=Ve.read(m,!0);Jc.set(t,g)}const f=Yr.get(t);return Ve.read(f,!1,!0),()=>{var g;_n(f);const d=dp.get(t);if(!d||(d.delete(u),d.size))return;const h=Yr.get(t);Yr.delete(t),h&&(Fv(t).removeEventListener("scroll",h),(g=Uv.get(t))==null||g(),window.removeEventListener("resize",h));const m=Jc.get(t);m&&(_n(m),Jc.delete(t)),Hv.delete(t)}}const HM=[[Ho.Enter,"entry"],[Ho.Exit,"exit"],[Ho.Any,"cover"],[Ho.All,"contain"]],qv={start:0,end:1};function FM(e){const t=e.trim().split(/\s+/);if(t.length!==2)return;const n=qv[t[0]],a=qv[t[1]];if(!(n===void 0||a===void 0))return[n,a]}function qM(e){if(e.length!==2)return;const t=[];for(const n of e)if(Array.isArray(n))t.push(n);else if(typeof n=="string"){const a=FM(n);if(!a)return;t.push(a)}else return;return t}function GM(e,t){const n=qM(e);if(!n)return!1;for(let a=0;a<2;a++){const s=n[a],l=t[a];if(s[0]!==l[0]||s[1]!==l[1])return!1}return!0}function _g(e){if(!e)return{rangeStart:"contain 0%",rangeEnd:"contain 100%"};for(const[t,n]of HM)if(GM(e,t))return{rangeStart:`${n} 0%`,rangeEnd:`${n} 100%`}}const Gv=new Map;function Wv(e){const t={value:0},n=q6(a=>{t.value=a[e.axis].progress*100},e);return{currentTime:t,cancel:n}}function G6({source:e,container:t,...n}){const{axis:a}=n;e&&(t=e);let s=Gv.get(t);s||(s=new Map,Gv.set(t,s));const l=n.target??"self";let u=s.get(l);u||(u={},s.set(l,u));const f=a+(n.offset??[]).join(",");return u[f]||(n.target&&Bu(n.target)?_g(n.offset)?u[f]=new ViewTimeline({subject:n.target,axis:a}):u[f]=Wv({container:t,...n}):Bu()?u[f]=new ScrollTimeline({source:t,axis:a}):u[f]=Wv({container:t,...n})),u[f]}function WM(e,t){const n=G6(t),a=t.target?_g(t.offset):void 0,s=t.target?Bu(t.target)&&!!a:Bu();return e.attachTimeline({timeline:s?n:void 0,...a&&s&&{rangeStart:a.rangeStart,rangeEnd:a.rangeEnd},observe:l=>(l.pause(),t6(u=>{l.time=l.iterationDuration*u},n))})}function KM(e){return e&&(e.target||e.offset)}function YM(e){return e.length===2}function XM(e,t){return YM(e)||KM(t)?q6(n=>{e(n[t.axis].progress,n)},t):t6(e,G6(t))}function W6(e,{axis:t="y",container:n=document.scrollingElement,...a}={}){if(!n)return on;const s={axis:t,container:n,...a};return typeof e=="function"?XM(e,s):WM(e,s)}const ZM=()=>({scrollX:Vn(0),scrollY:Vn(0),scrollXProgress:Vn(0),scrollYProgress:Vn(0)}),ds=e=>e?!e.current:!1;function Kv(e,t,n,a){return{factory:s=>{let l;const u=()=>{if(ds(n)||ds(a)){ys.read(u);return}l=W6(s,{...t,axis:e,container:(n==null?void 0:n.current)||void 0,target:(a==null?void 0:a.current)||void 0})};return ys.read(u),()=>{X5(u),l==null||l()}},times:[0,1],keyframes:[0,1],ease:s=>s,duration:1}}function QM(e,t){return typeof window>"u"?!1:e?D5()&&!!_g(t):xg()}function JM({container:e,target:t,...n}={}){const a=Sa(ZM);QM(t,n.offset)&&(a.scrollXProgress.accelerate=Kv("x",n,e,t),a.scrollYProgress.accelerate=Kv("y",n,e,t));const s=E.useRef(null),l=E.useRef(!1),u=E.useCallback(()=>(s.current=W6((f,{x:d,y:h})=>{a.scrollX.set(d.current),a.scrollXProgress.set(d.progress),a.scrollY.set(h.current),a.scrollYProgress.set(h.progress)},{...n,container:(e==null?void 0:e.current)||void 0,target:(t==null?void 0:t.current)||void 0}),()=>{var f;(f=s.current)==null||f.call(s)}),[e,t,JSON.stringify(n.offset)]);return kl(()=>{if(l.current=!1,ds(e)||ds(t)){l.current=!0;return}else return u()},[u]),E.useEffect(()=>{if(!l.current)return;let f;const d=()=>{const h=ds(e),m=ds(t);!h&&!m&&(f=u())};return ys.read(d),()=>{X5(d),f==null||f()}},[u]),a}function Yt(e){const t=Sa(()=>Vn(e)),{isStatic:n}=E.useContext(Cl);if(n){const[,a]=E.useState(e);E.useEffect(()=>t.on("change",a),[])}return t}function K6(e,t){const n=Yt(t()),a=()=>n.set(t());return a(),kl(()=>{const s=()=>Ve.preRender(a,!1,!0),l=e.map(u=>u.on("change",s));return()=>{l.forEach(u=>u()),_n(a)}}),n}function ej(e){Xo.current=[],e();const t=K6(Xo.current,e);return Xo.current=void 0,t}function tt(e,t,n,a){if(typeof e=="function")return ej(e);if(n!==void 0&&!Array.isArray(n)&&typeof t!="function")return tj(e,t,n,a);const u=typeof t=="function"?t:aA(t,n,a),f=Array.isArray(e)?Yv(e,u):Yv([e],([h])=>u(h)),d=Array.isArray(e)?void 0:e.accelerate;return d&&!d.isTransformed&&typeof t!="function"&&Array.isArray(n)&&(a==null?void 0:a.clamp)!==!1&&(f.accelerate={...d,times:t,keyframes:n,isTransformed:!0}),f}function Yv(e,t){const n=Sa(()=>[]);return K6(e,()=>{n.length=0;const a=e.length;for(let s=0;s<a;s++)n[s]=e[s].get();return t(n)})}function tj(e,t,n,a){const s=Sa(()=>Object.keys(n)),l=Sa(()=>({}));for(const u of s)l[u]=tt(e,t,n[u],a);return l}function nj(e,t={}){const{isStatic:n}=E.useContext(Cl),a=()=>gt(e)?e.get():e;if(n)return tt(a);const s=Yt(a());return E.useInsertionEffect(()=>rA(s,e,t),[s,JSON.stringify(t)]),s}function Kn(e,t={}){return nj(e,{type:"spring",...t})}function Pg(){!Lg.current&&a6();const[e]=E.useState(Du.current);return e}function Bg(e){return typeof e=="object"&&!Array.isArray(e)}function Y6(e,t,n,a){return e==null?[]:typeof e=="string"&&Bg(t)?Mg(e,n,a):e instanceof NodeList?Array.from(e):Array.isArray(e)?e.filter(s=>s!=null):[e]}function ij(e,t,n){return e*(t+1)+n*t}function Xv(e,t,n,a){return typeof t=="number"?t:t.startsWith("-")||t.startsWith("+")?Math.max(0,e+parseFloat(t)):t==="<"?n:t.startsWith("<")?Math.max(0,n+parseFloat(t.slice(1))):a.get(t)??e}function aj(e,t,n){for(let a=0;a<e.length;a++){const s=e[a];s.at>t&&s.at<n&&(gs(e,s),a--)}}function rj(e,t,n,a,s,l){aj(e,s,l);for(let u=0;u<t.length;u++)e.push({value:t[u],at:Ye(s,l,a[u]),easing:m5(n,u)})}function sj(e,t,n=0){const a=t+1+t*n;for(let s=0;s<e.length;s++)e[s]=e[s]/a}function oj(e,t){return e.at===t.at?e.value===null?1:t.value===null?-1:0:e.at-t.at}const lj="easeInOut",cj=20;function uj(e,{defaultTransition:t={},...n}={},a,s){const l=t.duration||.3,u=new Map,f=new Map,d={},h=new Map;let m=0,g=0,v=0;for(let x=0;x<e.length;x++){const w=e[x];if(typeof w=="string"){h.set(w,g);continue}else if(!Array.isArray(w)){h.set(w.name,Xv(g,w.at,m,h));continue}let[k,T,C={}]=w;C.at!==void 0&&(g=Xv(g,C.at,m,h));let A=0;const j=(D,R,_,N=0,L=0)=>{const W=dj(D),{delay:F=0,times:$=gg(W),type:X=t.type||"keyframes",repeat:te,repeatType:U,repeatDelay:ee=0,...O}=R;let{ease:P=t.ease||"easeOut",duration:B}=R;const ne=typeof F=="function"?F(N,L):F,z=W.length,Z=wg(X)?X:s==null?void 0:s[X||"keyframes"];if(z<=2&&Z){let J=100;if(z===2&&pj(W)){const Ce=W[1]-W[0];J=Math.abs(Ce)}const me={...t,...O};B!==void 0&&(me.duration=ln(B));const ve=C5(me,J,Z);P=ve.ease,B=ve.duration}B??(B=l);const oe=g+ne;$.length===1&&$[0]===0&&($[1]=1);const se=$.length-W.length;if(se>0&&j5($,se),W.length===1&&W.unshift(null),te&&te<cj){const J=B>0?ee/B:0;B=ij(B,te,ee);const me=[...W],ve=[...$];P=Array.isArray(P)?[...P]:[P];const Ce=[...P],de=U==="reverse"||U==="mirror";let Se=me,ze=Ce;de&&(Se=[...me].reverse(),U==="reverse"&&(ze=[...Ce].reverse().map(ot=>typeof ot=="function"?sg(ot):ot)));for(let ot=0;ot<te;ot++){const Bn=de&&ot%2===0,xe=Bn?Se:me,Re=Bn?ze:Ce,rt=(ot+1)*(1+J);J>0&&(W.push(W[W.length-1]),$.push(rt),P.push("linear")),W.push(...xe);for(let Je=0;Je<xe.length;Je++)$.push(ve[Je]+rt),P.push(Je===0?"linear":m5(Re,Je-1))}sj($,te,J)}const ce=oe+B;rj(_,W,P,$,oe,ce),A=Math.max(ne+B,A),v=Math.max(ce,v)};if(gt(k)){const D=Zv(k,f);j(T,C,Qv("default",D))}else{const D=Y6(k,T,a,d),R=D.length;for(let _=0;_<R;_++){T=T,C=C;const N=D[_],L=Zv(N,f);for(const W in T)j(T[W],fj(C,W),Qv(W,L),_,R)}}m=g,g+=A}return f.forEach((x,w)=>{for(const k in x){const T=x[k];T.sort(oj);const C=[],A=[],j=[];for(let N=0;N<T.length;N++){const{at:L,value:W,easing:F}=T[N];C.push(W),A.push(sr(0,v,L)),j.push(F||"easeOut")}A[0]!==0&&(A.unshift(0),C.unshift(C[0]),j.unshift(lj)),A[A.length-1]!==1&&(A.push(1),C.push(null)),u.has(w)||u.set(w,{keyframes:{},transition:{}});const D=u.get(w);D.keyframes[k]=C;const{type:R,..._}=t;D.transition[k]={..._,duration:v,ease:j,times:A,...n}}}),u}function Zv(e,t){return!t.has(e)&&t.set(e,{}),t.get(e)}function Qv(e,t){return t[e]||(t[e]=[]),t[e]}function dj(e){return Array.isArray(e)?e:[e]}function fj(e,t){return e&&e[t]?{...e,...e[t]}:{...e}}const hj=e=>typeof e=="number",pj=e=>e.every(hj);function mj(e){const t={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},n=ud(e)&&!n6(e)?new v6(t):new p6(t);n.mount(e),fl.set(e,n)}function gj(e){const t={presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}},n=new wA(t);n.mount(e),fl.set(e,n)}function bj(e,t){return gt(e)||typeof e=="number"||typeof e=="string"&&!Bg(t)}function X6(e,t,n,a){const s=[];if(bj(e,t))s.push(C6(e,Bg(t)&&t.default||t,n&&(n.default||n)));else{if(e==null)return s;const l=Y6(e,t,a),u=l.length;for(let f=0;f<u;f++){const d=l[f],h=d instanceof Element?mj:gj;fl.has(d)||h(d);const m=fl.get(d),g={...n};"delay"in g&&typeof g.delay=="function"&&(g.delay=g.delay(f,u)),s.push(...Ag(m,{...t,transition:g},{}))}}return s}function yj(e,t,n){const a=[],s=e.map(u=>{if(Array.isArray(u)&&typeof u[0]=="function"){const f=u[0],d=Vn(0);return d.on("change",f),u.length===1?[d,[0,1]]:u.length===2?[d,[0,1],u[1]]:[d,u[1],u[2]]}return u});return uj(s,t,n,{spring:ul}).forEach(({keyframes:u,transition:f},d)=>{a.push(...X6(d,u,f))}),a}function vj(e){return Array.isArray(e)&&e.some(Array.isArray)}function xj(e={}){const{scope:t,reduceMotion:n,skipAnimations:a}=e;function s(l,u,f){let d=[],h;const m={};if(n!==void 0&&(m.reduceMotion=n),a!==void 0&&(m.skipAnimations=a),vj(l)){const{onComplete:v,...x}=u||{};typeof v=="function"&&(h=v),d=yj(l,{...m,...x},t)}else{const{onComplete:v,...x}=f||{};typeof v=="function"&&(h=v),d=X6(l,u,{...m,...x},t)}const g=new uT(d);return h&&g.finished.then(h),t&&(t.animations.push(g),g.finished.then(()=>{gs(t.animations,g)})),g}return s}const wj=xj(),Sj="cookie_consent_v2",Z6="vs_utm_attribution",Jv="vs_analytics_event_ids",kj=["utm_source","utm_medium","utm_campaign","utm_content","utm_term"];let ex="",el={};const Ej=()=>{try{const e=window.localStorage.getItem(Sj);return e?JSON.parse(e):null}catch{return null}},Tj=()=>["vs-web-studio.de","www.vs-web-studio.de"].includes(window.location.hostname),pd=()=>{var e;return!!((e=Ej())!=null&&e.statistics)},Ig=()=>{const e=new URLSearchParams(window.location.search),t=Object.fromEntries(kj.flatMap(n=>{var s;const a=(s=e.get(n))==null?void 0:s.trim().slice(0,200);return a?[[n,a]]:[]}));Object.keys(t).length&&(el=t),pd()&&Object.keys(el).length&&window.sessionStorage.setItem(Z6,JSON.stringify(el))},Aj=()=>{if(!pd())return{};try{const e=window.sessionStorage.getItem(Z6);return e?JSON.parse(e):el}catch{return el}},$g=()=>(Ig(),!1),Cj=e=>{try{const t=JSON.parse(window.sessionStorage.getItem(Jv)||"[]");return t.includes(e)?!1:(window.sessionStorage.setItem(Jv,JSON.stringify([...t.slice(-49),e])),!0)}catch{return!0}},Rl=(e,t={},n)=>{var a;return n&&!Cj(n)||!pd()?!1:Tj()?$g()?((a=window.gtag)==null||a.call(window,"event",e,{...t,...n?{event_id:n}:{}}),!0):!1:!0},tx=e=>{const t=new URL(e,window.location.origin).toString();if(t===ex)return!1;const n=Rl("page_view",{page_location:t,page_title:document.title});return n&&(ex=t),n},Mj=()=>{pd()&&(Ig(),$g())},jj=e=>{const t=e.toLowerCase();return t.startsWith("tel:")?"click_phone":t.startsWith("mailto:")?"click_email":t.includes("wa.me/")||t.includes("whatsapp.com/")?"click_whatsapp":null},Rj=()=>{const e=kn();return E.useEffect(()=>{Ig(),$g();const t=()=>{Mj(),tx(`${window.location.pathname}${window.location.search}`)},n=a=>{var u;const s=(u=a.target)==null?void 0:u.closest("a[href]");if(!s)return;const l=jj(s.href);l&&Rl(l,{page_location:window.location.href})};return window.addEventListener("cookie-consent-changed",t),document.addEventListener("click",n),()=>{window.removeEventListener("cookie-consent-changed",t),document.removeEventListener("click",n)}},[]),E.useEffect(()=>{const t=window.requestAnimationFrame(()=>tx(`${e.pathname}${e.search}`));return()=>window.cancelAnimationFrame(t)},[e.pathname,e.search]),null};var Q6={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},nx=Ne.createContext&&Ne.createContext(Q6),Oj=["attr","size","title"];function Lj(e,t){if(e==null)return{};var n=zj(e,t),a,s;if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(s=0;s<l.length;s++)a=l[s],!(t.indexOf(a)>=0)&&Object.prototype.propertyIsEnumerable.call(e,a)&&(n[a]=e[a])}return n}function zj(e,t){if(e==null)return{};var n={};for(var a in e)if(Object.prototype.hasOwnProperty.call(e,a)){if(t.indexOf(a)>=0)continue;n[a]=e[a]}return n}function Iu(){return Iu=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Iu.apply(this,arguments)}function ix(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(s){return Object.getOwnPropertyDescriptor(e,s).enumerable})),n.push.apply(n,a)}return n}function $u(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?ix(Object(n),!0).forEach(function(a){Dj(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ix(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Dj(e,t,n){return t=Nj(t),t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Nj(e){var t=Vj(e,"string");return typeof t=="symbol"?t:t+""}function Vj(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function J6(e){return e&&e.map((t,n)=>Ne.createElement(t.tag,$u({key:n},t.attr),J6(t.child)))}function ue(e){return t=>Ne.createElement(_j,Iu({attr:$u({},e.attr)},t),J6(e.child))}function _j(e){var t=n=>{var{attr:a,size:s,title:l}=e,u=Lj(e,Oj),f=s||n.size||"1em",d;return n.className&&(d=n.className),e.className&&(d=(d?d+" ":"")+e.className),Ne.createElement("svg",Iu({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},n.attr,a,u,{className:d,style:$u($u({color:e.color||n.color},n.style),e.style),height:f,width:f,xmlns:"http://www.w3.org/2000/svg"}),l&&Ne.createElement("title",null,l),e.children)};return nx!==void 0?Ne.createElement(nx.Consumer,null,n=>t(n)):t(Q6)}function Pj(e){return ue({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"},child:[]}]})(e)}function k$(e){return ue({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"},child:[]}]})(e)}function di(e){return ue({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"},child:[]}]})(e)}function Bj(e){return ue({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"},child:[]}]})(e)}function Ij(e){return ue({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"},child:[]}]})(e)}function fp(e){return ue({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M413.1 222.5l22.2 22.2c9.4 9.4 9.4 24.6 0 33.9L241 473c-9.4 9.4-24.6 9.4-33.9 0L12.7 278.6c-9.4-9.4-9.4-24.6 0-33.9l22.2-22.2c9.5-9.5 25-9.3 34.3.4L184 343.4V56c0-13.3 10.7-24 24-24h32c13.3 0 24 10.7 24 24v287.4l114.8-120.5c9.3-9.8 24.8-10 34.3-.4z"},child:[]}]})(e)}function E$(e){return ue({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M257.5 445.1l-22.2 22.2c-9.4 9.4-24.6 9.4-33.9 0L7 273c-9.4-9.4-9.4-24.6 0-33.9L201.4 44.7c9.4-9.4 24.6-9.4 33.9 0l22.2 22.2c9.5 9.5 9.3 25-.4 34.3L136.6 216H424c13.3 0 24 10.7 24 24v32c0 13.3-10.7 24-24 24H136.6l120.5 114.8c9.8 9.3 10 24.8.4 34.3z"},child:[]}]})(e)}function wa(e){return ue({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z"},child:[]}]})(e)}function T$(e){return ue({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M34.9 289.5l-22.2-22.2c-9.4-9.4-9.4-24.6 0-33.9L207 39c9.4-9.4 24.6-9.4 33.9 0l194.3 194.3c9.4 9.4 9.4 24.6 0 33.9L413 289.4c-9.5 9.5-25 9.3-34.3-.4L264 168.6V456c0 13.3-10.7 24-24 24h-32c-13.3 0-24-10.7-24-24V168.6L69.2 289.1c-9.3 9.8-24.8 10-34.3.4z"},child:[]}]})(e)}function $j(e){return ue({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M256 336h-.02c0-16.18 1.34-8.73-85.05-181.51-17.65-35.29-68.19-35.36-85.87 0C-2.06 328.75.02 320.33.02 336H0c0 44.18 57.31 80 128 80s128-35.82 128-80zM128 176l72 144H56l72-144zm511.98 160c0-16.18 1.34-8.73-85.05-181.51-17.65-35.29-68.19-35.36-85.87 0-87.12 174.26-85.04 165.84-85.04 181.51H384c0 44.18 57.31 80 128 80s128-35.82 128-80h-.02zM440 320l72-144 72 144H440zm88 128H352V153.25c23.51-10.29 41.16-31.48 46.39-57.25H528c8.84 0 16-7.16 16-16V48c0-8.84-7.16-16-16-16H383.64C369.04 12.68 346.09 0 320 0s-49.04 12.68-63.64 32H112c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h129.61c5.23 25.76 22.87 46.96 46.39 57.25V448H112c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h416c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16z"},child:[]}]})(e)}function e3(e){return ue({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M296 160H180.6l42.6-129.8C227.2 15 215.7 0 200 0H56C44 0 33.8 8.9 32.2 20.8l-32 240C-1.7 275.2 9.5 288 24 288h118.7L96.6 482.5c-3.6 15.2 8 29.5 23.3 29.5 8.4 0 16.4-4.4 20.8-12l176-304c9.3-15.9-2.2-36-20.7-36z"},child:[]}]})(e)}function Uj(e){return ue({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M256.47 216.77l86.73 109.18s-16.6 102.36-76.57 150.12C206.66 523.85 0 510.19 0 510.19s3.8-23.14 11-55.43l94.62-112.17c3.97-4.7-.87-11.62-6.65-9.5l-60.4 22.09c14.44-41.66 32.72-80.04 54.6-97.47 59.97-47.76 163.3-40.94 163.3-40.94zM636.53 31.03l-19.86-25c-5.49-6.9-15.52-8.05-22.41-2.56l-232.48 177.8-34.14-42.97c-5.09-6.41-15.14-5.21-18.59 2.21l-25.33 54.55 86.73 109.18 58.8-12.45c8-1.69 11.42-11.2 6.34-17.6l-34.09-42.92 232.48-177.8c6.89-5.48 8.04-15.53 2.55-22.44z"},child:[]}]})(e)}function Hj(e){return ue({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M436 480h-20V24c0-13.255-10.745-24-24-24H56C42.745 0 32 10.745 32 24v456H12c-6.627 0-12 5.373-12 12v20h448v-20c0-6.627-5.373-12-12-12zM128 76c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12V76zm0 96c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40zm52 148h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12zm76 160h-64v-84c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v84zm64-172c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40zm0-96c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40zm0-96c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12V76c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40z"},child:[]}]})(e)}function Fj(e){return ue({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M576 240c0-23.63-12.95-44.04-32-55.12V32.01C544 23.26 537.02 0 512 0c-7.12 0-14.19 2.38-19.98 7.02l-85.03 68.03C364.28 109.19 310.66 128 256 128H64c-35.35 0-64 28.65-64 64v96c0 35.35 28.65 64 64 64h33.7c-1.39 10.48-2.18 21.14-2.18 32 0 39.77 9.26 77.35 25.56 110.94 5.19 10.69 16.52 17.06 28.4 17.06h74.28c26.05 0 41.69-29.84 25.9-50.56-16.4-21.52-26.15-48.36-26.15-77.44 0-11.11 1.62-21.79 4.41-32H256c54.66 0 108.28 18.81 150.98 52.95l85.03 68.03a32.023 32.023 0 0 0 19.98 7.02c24.92 0 32-22.78 32-32V295.13C563.05 284.04 576 263.63 576 240zm-96 141.42l-33.05-26.44C392.95 311.78 325.12 288 256 288v-96c69.12 0 136.95-23.78 190.95-66.98L480 98.58v282.84z"},child:[]}]})(e)}function t3(e){return ue({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M248 8C111.03 8 0 119.03 0 256s111.03 248 248 248 248-111.03 248-248S384.97 8 248 8zm0 432c-101.69 0-184-82.29-184-184 0-101.69 82.29-184 184-184 101.69 0 184 82.29 184 184 0 101.69-82.29 184-184 184zm0-312c-70.69 0-128 57.31-128 128s57.31 128 128 128 128-57.31 128-128-57.31-128-128-128zm0 192c-35.29 0-64-28.71-64-64s28.71-64 64-64 64 28.71 64 64-28.71 64-64 64z"},child:[]}]})(e)}function A$(e){return ue({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M0 464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V192H0v272zm320-196c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM192 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM64 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zM400 64h-48V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H160V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H48C21.5 64 0 85.5 0 112v48h448v-48c0-26.5-21.5-48-48-48z"},child:[]}]})(e)}function qj(e){return ue({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M436 160H12c-6.627 0-12-5.373-12-12v-36c0-26.51 21.49-48 48-48h48V12c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v52h128V12c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v52h48c26.51 0 48 21.49 48 48v36c0 6.627-5.373 12-12 12zM12 192h424c6.627 0 12 5.373 12 12v260c0 26.51-21.49 48-48 48H48c-26.51 0-48-21.49-48-48V204c0-6.627 5.373-12 12-12zm333.296 95.947l-28.169-28.398c-4.667-4.705-12.265-4.736-16.97-.068L194.12 364.665l-45.98-46.352c-4.667-4.705-12.266-4.736-16.971-.068l-28.397 28.17c-4.705 4.667-4.736 12.265-.068 16.97l82.601 83.269c4.667 4.705 12.265 4.736 16.97.068l142.953-141.805c4.705-4.667 4.736-12.265.068-16.97z"},child:[]}]})(e)}function Gj(e){return ue({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M208 352c-2.39 0-4.78.35-7.06 1.09C187.98 357.3 174.35 360 160 360c-14.35 0-27.98-2.7-40.95-6.91-2.28-.74-4.66-1.09-7.05-1.09C49.94 352-.33 402.48 0 464.62.14 490.88 21.73 512 48 512h224c26.27 0 47.86-21.12 48-47.38.33-62.14-49.94-112.62-112-112.62zm-48-32c53.02 0 96-42.98 96-96s-42.98-96-96-96-96 42.98-96 96 42.98 96 96 96zM592 0H208c-26.47 0-48 22.25-48 49.59V96c23.42 0 45.1 6.78 64 17.8V64h352v288h-64v-64H384v64h-76.24c19.1 16.69 33.12 38.73 39.69 64H592c26.47 0 48-22.25 48-49.59V49.59C640 22.25 618.47 0 592 0z"},child:[]}]})(e)}function Wj(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M496 384H64V80c0-8.84-7.16-16-16-16H16C7.16 64 0 71.16 0 80v336c0 17.67 14.33 32 32 32h464c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16zM464 96H345.94c-21.38 0-32.09 25.85-16.97 40.97l32.4 32.4L288 242.75l-73.37-73.37c-12.5-12.5-32.76-12.5-45.25 0l-68.69 68.69c-6.25 6.25-6.25 16.38 0 22.63l22.62 22.62c6.25 6.25 16.38 6.25 22.63 0L192 237.25l73.37 73.37c12.5 12.5 32.76 12.5 45.25 0l96-96 32.4 32.4c15.12 15.12 40.97 4.41 40.97-16.97V112c.01-8.84-7.15-16-15.99-16z"},child:[]}]})(e)}function ax(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"},child:[]}]})(e)}function Kj(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"},child:[]}]})(e)}function Yj(e){return ue({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M34.52 239.03L228.87 44.69c9.37-9.37 24.57-9.37 33.94 0l22.67 22.67c9.36 9.36 9.37 24.52.04 33.9L131.49 256l154.02 154.75c9.34 9.38 9.32 24.54-.04 33.9l-22.67 22.67c-9.37 9.37-24.57 9.37-33.94 0L34.52 272.97c-9.37-9.37-9.37-24.57 0-33.94z"},child:[]}]})(e)}function Xj(e){return ue({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"},child:[]}]})(e)}function Zj(e){return ue({attr:{viewBox:"0 0 384 512"},child:[{tag:"path",attr:{d:"M336 64h-80c0-35.3-28.7-64-64-64s-64 28.7-64 64H48C21.5 64 0 85.5 0 112v352c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48zM96 424c-13.3 0-24-10.7-24-24s10.7-24 24-24 24 10.7 24 24-10.7 24-24 24zm0-96c-13.3 0-24-10.7-24-24s10.7-24 24-24 24 10.7 24 24-10.7 24-24 24zm0-96c-13.3 0-24-10.7-24-24s10.7-24 24-24 24 10.7 24 24-10.7 24-24 24zm96-192c13.3 0 24 10.7 24 24s-10.7 24-24 24-24-10.7-24-24 10.7-24 24-24zm128 368c0 4.4-3.6 8-8 8H168c-4.4 0-8-3.6-8-8v-16c0-4.4 3.6-8 8-8h144c4.4 0 8 3.6 8 8v16zm0-96c0 4.4-3.6 8-8 8H168c-4.4 0-8-3.6-8-8v-16c0-4.4 3.6-8 8-8h144c4.4 0 8 3.6 8 8v16zm0-96c0 4.4-3.6 8-8 8H168c-4.4 0-8-3.6-8-8v-16c0-4.4 3.6-8 8-8h144c4.4 0 8 3.6 8 8v16z"},child:[]}]})(e)}function Qj(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256,8C119,8,8,119,8,256S119,504,256,504,504,393,504,256,393,8,256,8Zm92.49,313h0l-20,25a16,16,0,0,1-22.49,2.5h0l-67-49.72a40,40,0,0,1-15-31.23V112a16,16,0,0,1,16-16h32a16,16,0,0,1,16,16V256l58,42.5A16,16,0,0,1,348.49,321Z"},child:[]}]})(e)}function Jj(e){return ue({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M278.9 511.5l-61-17.7c-6.4-1.8-10-8.5-8.2-14.9L346.2 8.7c1.8-6.4 8.5-10 14.9-8.2l61 17.7c6.4 1.8 10 8.5 8.2 14.9L293.8 503.3c-1.9 6.4-8.5 10.1-14.9 8.2zm-114-112.2l43.5-46.4c4.6-4.9 4.3-12.7-.8-17.2L117 256l90.6-79.7c5.1-4.5 5.5-12.3.8-17.2l-43.5-46.4c-4.5-4.8-12.1-5.1-17-.5L3.8 247.2c-5.1 4.7-5.1 12.8 0 17.5l144.1 135.1c4.9 4.6 12.5 4.4 17-.5zm327.2.6l144.1-135.1c5.1-4.7 5.1-12.8 0-17.5L492.1 112.1c-4.8-4.5-12.4-4.3-17 .5L431.6 159c-4.6 4.9-4.3 12.7.8 17.2L523 256l-90.6 79.7c-5.1 4.5-5.5 12.3-.8 17.2l43.5 46.4c4.5 4.9 12.1 5.1 17 .6z"},child:[]}]})(e)}function rx(e){return ue({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M512.1 191l-8.2 14.3c-3 5.3-9.4 7.5-15.1 5.4-11.8-4.4-22.6-10.7-32.1-18.6-4.6-3.8-5.8-10.5-2.8-15.7l8.2-14.3c-6.9-8-12.3-17.3-15.9-27.4h-16.5c-6 0-11.2-4.3-12.2-10.3-2-12-2.1-24.6 0-37.1 1-6 6.2-10.4 12.2-10.4h16.5c3.6-10.1 9-19.4 15.9-27.4l-8.2-14.3c-3-5.2-1.9-11.9 2.8-15.7 9.5-7.9 20.4-14.2 32.1-18.6 5.7-2.1 12.1.1 15.1 5.4l8.2 14.3c10.5-1.9 21.2-1.9 31.7 0L552 6.3c3-5.3 9.4-7.5 15.1-5.4 11.8 4.4 22.6 10.7 32.1 18.6 4.6 3.8 5.8 10.5 2.8 15.7l-8.2 14.3c6.9 8 12.3 17.3 15.9 27.4h16.5c6 0 11.2 4.3 12.2 10.3 2 12 2.1 24.6 0 37.1-1 6-6.2 10.4-12.2 10.4h-16.5c-3.6 10.1-9 19.4-15.9 27.4l8.2 14.3c3 5.2 1.9 11.9-2.8 15.7-9.5 7.9-20.4 14.2-32.1 18.6-5.7 2.1-12.1-.1-15.1-5.4l-8.2-14.3c-10.4 1.9-21.2 1.9-31.7 0zm-10.5-58.8c38.5 29.6 82.4-14.3 52.8-52.8-38.5-29.7-82.4 14.3-52.8 52.8zM386.3 286.1l33.7 16.8c10.1 5.8 14.5 18.1 10.5 29.1-8.9 24.2-26.4 46.4-42.6 65.8-7.4 8.9-20.2 11.1-30.3 5.3l-29.1-16.8c-16 13.7-34.6 24.6-54.9 31.7v33.6c0 11.6-8.3 21.6-19.7 23.6-24.6 4.2-50.4 4.4-75.9 0-11.5-2-20-11.9-20-23.6V418c-20.3-7.2-38.9-18-54.9-31.7L74 403c-10 5.8-22.9 3.6-30.3-5.3-16.2-19.4-33.3-41.6-42.2-65.7-4-10.9.4-23.2 10.5-29.1l33.3-16.8c-3.9-20.9-3.9-42.4 0-63.4L12 205.8c-10.1-5.8-14.6-18.1-10.5-29 8.9-24.2 26-46.4 42.2-65.8 7.4-8.9 20.2-11.1 30.3-5.3l29.1 16.8c16-13.7 34.6-24.6 54.9-31.7V57.1c0-11.5 8.2-21.5 19.6-23.5 24.6-4.2 50.5-4.4 76-.1 11.5 2 20 11.9 20 23.6v33.6c20.3 7.2 38.9 18 54.9 31.7l29.1-16.8c10-5.8 22.9-3.6 30.3 5.3 16.2 19.4 33.2 41.6 42.1 65.8 4 10.9.1 23.2-10 29.1l-33.7 16.8c3.9 21 3.9 42.5 0 63.5zm-117.6 21.1c59.2-77-28.7-164.9-105.7-105.7-59.2 77 28.7 164.9 105.7 105.7zm243.4 182.7l-8.2 14.3c-3 5.3-9.4 7.5-15.1 5.4-11.8-4.4-22.6-10.7-32.1-18.6-4.6-3.8-5.8-10.5-2.8-15.7l8.2-14.3c-6.9-8-12.3-17.3-15.9-27.4h-16.5c-6 0-11.2-4.3-12.2-10.3-2-12-2.1-24.6 0-37.1 1-6 6.2-10.4 12.2-10.4h16.5c3.6-10.1 9-19.4 15.9-27.4l-8.2-14.3c-3-5.2-1.9-11.9 2.8-15.7 9.5-7.9 20.4-14.2 32.1-18.6 5.7-2.1 12.1.1 15.1 5.4l8.2 14.3c10.5-1.9 21.2-1.9 31.7 0l8.2-14.3c3-5.3 9.4-7.5 15.1-5.4 11.8 4.4 22.6 10.7 32.1 18.6 4.6 3.8 5.8 10.5 2.8 15.7l-8.2 14.3c6.9 8 12.3 17.3 15.9 27.4h16.5c6 0 11.2 4.3 12.2 10.3 2 12 2.1 24.6 0 37.1-1 6-6.2 10.4-12.2 10.4h-16.5c-3.6 10.1-9 19.4-15.9 27.4l8.2 14.3c3 5.2 1.9 11.9-2.8 15.7-9.5 7.9-20.4 14.2-32.1 18.6-5.7 2.1-12.1-.1-15.1-5.4l-8.2-14.3c-10.4 1.9-21.2 1.9-31.7 0zM501.6 431c38.5 29.6 82.4-14.3 52.8-52.8-38.5-29.6-82.4 14.3-52.8 52.8z"},child:[]}]})(e)}function C$(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256 32C114.6 32 0 125.1 0 240c0 49.6 21.4 95 57 130.7C44.5 421.1 2.7 466 2.2 466.5c-2.2 2.3-2.8 5.7-1.5 8.7S4.8 480 8 480c66.3 0 116-31.8 140.6-51.4 32.7 12.3 69 19.4 107.4 19.4 141.4 0 256-93.1 256-208S397.4 32 256 32zM128 272c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32z"},child:[]}]})(e)}function M$(e){return ue({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M416 192c0-88.4-93.1-160-208-160S0 103.6 0 192c0 34.3 14.1 65.9 38 92-13.4 30.2-35.5 54.2-35.8 54.5-2.2 2.3-2.8 5.7-1.5 8.7S4.8 352 8 352c36.6 0 66.9-12.3 88.7-25 32.2 15.7 70.3 25 111.3 25 114.9 0 208-71.6 208-160zm122 220c23.9-26 38-57.7 38-92 0-66.9-53.5-124.2-129.3-148.1.9 6.6 1.3 13.3 1.3 20.1 0 105.9-107.7 192-240 192-10.8 0-21.3-.8-31.7-1.9C207.8 439.6 281.8 480 368 480c41 0 79.1-9.2 111.3-25 21.8 12.7 52.1 25 88.7 25 3.2 0 6.1-1.9 7.3-4.8 1.3-2.9.7-6.3-1.5-8.7-.3-.3-22.4-24.2-35.8-54.5z"},child:[]}]})(e)}function j$(e){return ue({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M448 73.143v45.714C448 159.143 347.667 192 224 192S0 159.143 0 118.857V73.143C0 32.857 100.333 0 224 0s224 32.857 224 73.143zM448 176v102.857C448 319.143 347.667 352 224 352S0 319.143 0 278.857V176c48.125 33.143 136.208 48.572 224 48.572S399.874 209.143 448 176zm0 160v102.857C448 479.143 347.667 512 224 512S0 479.143 0 438.857V336c48.125 33.143 136.208 48.572 224 48.572S399.874 369.143 448 336z"},child:[]}]})(e)}function eR(e){return ue({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M104 96H56c-13.3 0-24 10.7-24 24v104H8c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h24v104c0 13.3 10.7 24 24 24h48c13.3 0 24-10.7 24-24V120c0-13.3-10.7-24-24-24zm528 128h-24V120c0-13.3-10.7-24-24-24h-48c-13.3 0-24 10.7-24 24v272c0 13.3 10.7 24 24 24h48c13.3 0 24-10.7 24-24V288h24c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zM456 32h-48c-13.3 0-24 10.7-24 24v168H256V56c0-13.3-10.7-24-24-24h-48c-13.3 0-24 10.7-24 24v400c0 13.3 10.7 24 24 24h48c13.3 0 24-10.7 24-24V288h128v168c0 13.3 10.7 24 24 24h48c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24z"},child:[]}]})(e)}function tR(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M328 256c0 39.8-32.2 72-72 72s-72-32.2-72-72 32.2-72 72-72 72 32.2 72 72zm104-72c-39.8 0-72 32.2-72 72s32.2 72 72 72 72-32.2 72-72-32.2-72-72-72zm-352 0c-39.8 0-72 32.2-72 72s32.2 72 72 72 72-32.2 72-72-32.2-72-72-72z"},child:[]}]})(e)}function nR(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M176 216h160c8.84 0 16-7.16 16-16v-16c0-8.84-7.16-16-16-16H176c-8.84 0-16 7.16-16 16v16c0 8.84 7.16 16 16 16zm-16 80c0 8.84 7.16 16 16 16h160c8.84 0 16-7.16 16-16v-16c0-8.84-7.16-16-16-16H176c-8.84 0-16 7.16-16 16v16zm96 121.13c-16.42 0-32.84-5.06-46.86-15.19L0 250.86V464c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V250.86L302.86 401.94c-14.02 10.12-30.44 15.19-46.86 15.19zm237.61-254.18c-8.85-6.94-17.24-13.47-29.61-22.81V96c0-26.51-21.49-48-48-48h-77.55c-3.04-2.2-5.87-4.26-9.04-6.56C312.6 29.17 279.2-.35 256 0c-23.2-.35-56.59 29.17-73.41 41.44-3.17 2.3-6 4.36-9.04 6.56H96c-26.51 0-48 21.49-48 48v44.14c-12.37 9.33-20.76 15.87-29.61 22.81A47.995 47.995 0 0 0 0 200.72v10.65l96 69.35V96h320v184.72l96-69.35v-10.65c0-14.74-6.78-28.67-18.39-37.77z"},child:[]}]})(e)}function iR(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"},child:[]}]})(e)}function n3(e){return ue({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M310.706 413.765c-1.314-6.63-7.835-10.872-14.424-9.369-10.692 2.439-27.422 5.413-45.426 5.413-56.763 0-101.929-34.79-121.461-85.449h113.689a12 12 0 0 0 11.708-9.369l6.373-28.36c1.686-7.502-4.019-14.631-11.708-14.631H115.22c-1.21-14.328-1.414-28.287.137-42.245H261.95a12 12 0 0 0 11.723-9.434l6.512-29.755c1.638-7.484-4.061-14.566-11.723-14.566H130.184c20.633-44.991 62.69-75.03 117.619-75.03 14.486 0 28.564 2.25 37.851 4.145 6.216 1.268 12.347-2.498 14.002-8.623l11.991-44.368c1.822-6.741-2.465-13.616-9.326-14.917C290.217 34.912 270.71 32 249.635 32 152.451 32 74.03 92.252 45.075 176H12c-6.627 0-12 5.373-12 12v29.755c0 6.627 5.373 12 12 12h21.569c-1.009 13.607-1.181 29.287-.181 42.245H12c-6.627 0-12 5.373-12 12v28.36c0 6.627 5.373 12 12 12h30.114C67.139 414.692 145.264 480 249.635 480c26.301 0 48.562-4.544 61.101-7.788 6.167-1.595 10.027-7.708 8.788-13.957l-8.818-44.49z"},child:[]}]})(e)}function aR(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M432,320H400a16,16,0,0,0-16,16V448H64V128H208a16,16,0,0,0,16-16V80a16,16,0,0,0-16-16H48A48,48,0,0,0,0,112V464a48,48,0,0,0,48,48H400a48,48,0,0,0,48-48V336A16,16,0,0,0,432,320ZM488,0h-128c-21.37,0-32.05,25.91-17,41l35.73,35.73L135,320.37a24,24,0,0,0,0,34L157.67,377a24,24,0,0,0,34,0L435.28,133.32,471,169c15,15,41,4.5,41-17V24A24,24,0,0,0,488,0Z"},child:[]}]})(e)}function R$(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M487.976 0H24.028C2.71 0-8.047 25.866 7.058 40.971L192 225.941V432c0 7.831 3.821 15.17 10.237 19.662l80 55.98C298.02 518.69 320 507.493 320 487.98V225.941l184.947-184.97C520.021 25.896 509.338 0 487.976 0z"},child:[]}]})(e)}function rR(e){return ue({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M572.694 292.093L500.27 416.248A63.997 63.997 0 0 1 444.989 448H45.025c-18.523 0-30.064-20.093-20.731-36.093l72.424-124.155A64 64 0 0 1 152 256h399.964c18.523 0 30.064 20.093 20.73 36.093zM152 224h328v-48c0-26.51-21.49-48-48-48H272l-64-64H48C21.49 64 0 85.49 0 112v278.046l69.077-118.418C86.214 242.25 117.989 224 152 224z"},child:[]}]})(e)}function sR(e){return ue({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M336.5 160C322 70.7 287.8 8 248 8s-74 62.7-88.5 152h177zM152 256c0 22.2 1.2 43.5 3.3 64h185.3c2.1-20.5 3.3-41.8 3.3-64s-1.2-43.5-3.3-64H155.3c-2.1 20.5-3.3 41.8-3.3 64zm324.7-96c-28.6-67.9-86.5-120.4-158-141.6 24.4 33.8 41.2 84.7 50 141.6h108zM177.2 18.4C105.8 39.6 47.8 92.1 19.3 160h108c8.7-56.9 25.5-107.8 49.9-141.6zM487.4 192H372.7c2.1 21 3.3 42.5 3.3 64s-1.2 43-3.3 64h114.6c5.5-20.5 8.6-41.8 8.6-64s-3.1-43.5-8.5-64zM120 256c0-21.5 1.2-43 3.3-64H8.6C3.2 212.5 0 233.8 0 256s3.2 43.5 8.6 64h114.6c-2-21-3.2-42.5-3.2-64zm39.5 96c14.5 89.3 48.7 152 88.5 152s74-62.7 88.5-152h-177zm159.3 141.6c71.4-21.2 129.4-73.7 158-141.6h-108c-8.8 56.9-25.6 107.8-50 141.6zM19.3 352c28.6 67.9 86.5 120.4 158 141.6-24.4-33.8-41.2-84.7-50-141.6h-108z"},child:[]}]})(e)}function oR(e){return ue({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M622.34 153.2L343.4 67.5c-15.2-4.67-31.6-4.67-46.79 0L17.66 153.2c-23.54 7.23-23.54 38.36 0 45.59l48.63 14.94c-10.67 13.19-17.23 29.28-17.88 46.9C38.78 266.15 32 276.11 32 288c0 10.78 5.68 19.85 13.86 25.65L20.33 428.53C18.11 438.52 25.71 448 35.94 448h56.11c10.24 0 17.84-9.48 15.62-19.47L82.14 313.65C90.32 307.85 96 298.78 96 288c0-11.57-6.47-21.25-15.66-26.87.76-15.02 8.44-28.3 20.69-36.72L296.6 284.5c9.06 2.78 26.44 6.25 46.79 0l278.95-85.7c23.55-7.24 23.55-38.36 0-45.6zM352.79 315.09c-28.53 8.76-52.84 3.92-65.59 0l-145.02-44.55L128 384c0 35.35 85.96 64 192 64s192-28.65 192-64l-14.18-113.47-145.03 44.56z"},child:[]}]})(e)}function i3(e){return ue({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M571.31 193.94l-22.63-22.63c-6.25-6.25-16.38-6.25-22.63 0l-11.31 11.31-28.9-28.9c5.63-21.31.36-44.9-16.35-61.61l-45.25-45.25c-62.48-62.48-163.79-62.48-226.28 0l90.51 45.25v18.75c0 16.97 6.74 33.25 18.75 45.25l49.14 49.14c16.71 16.71 40.3 21.98 61.61 16.35l28.9 28.9-11.31 11.31c-6.25 6.25-6.25 16.38 0 22.63l22.63 22.63c6.25 6.25 16.38 6.25 22.63 0l90.51-90.51c6.23-6.24 6.23-16.37-.02-22.62zm-286.72-15.2c-3.7-3.7-6.84-7.79-9.85-11.95L19.64 404.96c-25.57 23.88-26.26 64.19-1.53 88.93s65.05 24.05 88.93-1.53l238.13-255.07c-3.96-2.91-7.9-5.87-11.44-9.41l-49.14-49.14z"},child:[]}]})(e)}function lR(e){return ue({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M488 192H336v56c0 39.7-32.3 72-72 72s-72-32.3-72-72V126.4l-64.9 39C107.8 176.9 96 197.8 96 220.2v47.3l-80 46.2C.7 322.5-4.6 342.1 4.3 357.4l80 138.6c8.8 15.3 28.4 20.5 43.7 11.7L231.4 448H368c35.3 0 64-28.7 64-64h16c17.7 0 32-14.3 32-32v-64h8c13.3 0 24-10.7 24-24v-48c0-13.3-10.7-24-24-24zm147.7-37.4L555.7 16C546.9.7 527.3-4.5 512 4.3L408.6 64H306.4c-12 0-23.7 3.4-33.9 9.7L239 94.6c-9.4 5.8-15 16.1-15 27.1V248c0 22.1 17.9 40 40 40s40-17.9 40-40v-88h184c30.9 0 56 25.1 56 56v28.5l80-46.2c15.3-8.9 20.5-28.4 11.7-43.7z"},child:[]}]})(e)}function cR(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M192 208c0-17.67-14.33-32-32-32h-16c-35.35 0-64 28.65-64 64v48c0 35.35 28.65 64 64 64h16c17.67 0 32-14.33 32-32V208zm176 144c35.35 0 64-28.65 64-64v-48c0-35.35-28.65-64-64-64h-16c-17.67 0-32 14.33-32 32v112c0 17.67 14.33 32 32 32h16zM256 0C113.18 0 4.58 118.83 0 256v16c0 8.84 7.16 16 16 16h16c8.84 0 16-7.16 16-16v-16c0-114.69 93.31-208 208-208s208 93.31 208 208h-.12c.08 2.43.12 165.72.12 165.72 0 23.35-18.93 42.28-42.28 42.28H320c0-26.51-21.49-48-48-48h-32c-26.51 0-48 21.49-48 48s21.49 48 48 48h181.72c49.86 0 90.28-40.42 90.28-90.28V256C507.42 118.83 398.82 0 256 0z"},child:[]}]})(e)}function uR(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M462.3 62.6C407.5 15.9 326 24.3 275.7 76.2L256 96.5l-19.7-20.3C186.1 24.3 104.5 15.9 49.7 62.6c-62.8 53.6-66.1 149.8-9.9 207.9l193.5 199.8c12.5 12.9 32.8 12.9 45.3 0l193.5-199.8c56.3-58.1 53-154.3-9.8-207.9z"},child:[]}]})(e)}function a3(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M320.2 243.8l-49.7 99.4c-6 12.1-23.4 11.7-28.9-.6l-56.9-126.3-30 71.7H60.6l182.5 186.5c7.1 7.3 18.6 7.3 25.7 0L451.4 288H342.3l-22.1-44.2zM473.7 73.9l-2.4-2.5c-51.5-52.6-135.8-52.6-187.4 0L256 100l-27.9-28.5c-51.5-52.7-135.9-52.7-187.4 0l-2.4 2.4C-10.4 123.7-12.5 203 31 256h102.4l35.9-86.2c5.4-12.9 23.6-13.2 29.4-.4l58.2 129.3 49-97.9c5.9-11.8 22.7-11.8 28.6 0l27.6 55.2H481c43.5-53 41.4-132.3-7.3-182.1z"},child:[]}]})(e)}function dR(e){return ue({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M280.37 148.26L96 300.11V464a16 16 0 0 0 16 16l112.06-.29a16 16 0 0 0 15.92-16V368a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v95.64a16 16 0 0 0 16 16.05L464 480a16 16 0 0 0 16-16V300L295.67 148.26a12.19 12.19 0 0 0-15.3 0zM571.6 251.47L488 182.56V44.05a12 12 0 0 0-12-12h-56a12 12 0 0 0-12 12v72.61L318.47 43a48 48 0 0 0-61 0L4.34 251.47a12 12 0 0 0-1.6 16.9l25.5 31A12 12 0 0 0 45.15 301l235.22-193.74a12.19 12.19 0 0 1 15.3 0L530.9 301a12 12 0 0 0 16.9-1.6l25.5-31a12 12 0 0 0-1.7-16.93z"},child:[]}]})(e)}function fR(e){return ue({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M480 416v16c0 26.51-21.49 48-48 48H48c-26.51 0-48-21.49-48-48V176c0-26.51 21.49-48 48-48h16v208c0 44.112 35.888 80 80 80h336zm96-80V80c0-26.51-21.49-48-48-48H144c-26.51 0-48 21.49-48 48v256c0 26.51 21.49 48 48 48h384c26.51 0 48-21.49 48-48zM256 128c0 26.51-21.49 48-48 48s-48-21.49-48-48 21.49-48 48-48 48 21.49 48 48zm-96 144l55.515-55.515c4.686-4.686 12.284-4.686 16.971 0L272 256l135.515-135.515c4.686-4.686 12.284-4.686 16.971 0L512 208v112H160v-48z"},child:[]}]})(e)}function hR(e){return ue({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M567.938 243.908L462.25 85.374A48.003 48.003 0 0 0 422.311 64H153.689a48 48 0 0 0-39.938 21.374L8.062 243.908A47.994 47.994 0 0 0 0 270.533V400c0 26.51 21.49 48 48 48h480c26.51 0 48-21.49 48-48V270.533a47.994 47.994 0 0 0-8.062-26.625zM162.252 128h251.497l85.333 128H376l-32 64H232l-32-64H76.918l85.334-128z"},child:[]}]})(e)}function r3(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M475.115 163.781L336 252.309v-68.28c0-18.916-20.931-30.399-36.885-20.248L160 252.309V56c0-13.255-10.745-24-24-24H24C10.745 32 0 42.745 0 56v400c0 13.255 10.745 24 24 24h464c13.255 0 24-10.745 24-24V184.029c0-18.917-20.931-30.399-36.885-20.248z"},child:[]}]})(e)}function s3(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256 8C119.043 8 8 119.083 8 256c0 136.997 111.043 248 248 248s248-111.003 248-248C504 119.083 392.957 8 256 8zm0 110c23.196 0 42 18.804 42 42s-18.804 42-42 42-42-18.804-42-42 18.804-42 42-42zm56 254c0 6.627-5.373 12-12 12h-88c-6.627 0-12-5.373-12-12v-24c0-6.627 5.373-12 12-12h12v-64h-12c-6.627 0-12-5.373-12-12v-24c0-6.627 5.373-12 12-12h64c6.627 0 12 5.373 12 12v100h12c6.627 0 12 5.373 12 12v24z"},child:[]}]})(e)}function O$(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M12.41 148.02l232.94 105.67c6.8 3.09 14.49 3.09 21.29 0l232.94-105.67c16.55-7.51 16.55-32.52 0-40.03L266.65 2.31a25.607 25.607 0 0 0-21.29 0L12.41 107.98c-16.55 7.51-16.55 32.53 0 40.04zm487.18 88.28l-58.09-26.33-161.64 73.27c-7.56 3.43-15.59 5.17-23.86 5.17s-16.29-1.74-23.86-5.17L70.51 209.97l-58.1 26.33c-16.55 7.5-16.55 32.5 0 40l232.94 105.59c6.8 3.08 14.49 3.08 21.29 0L499.59 276.3c16.55-7.5 16.55-32.5 0-40zm0 127.8l-57.87-26.23-161.86 73.37c-7.56 3.43-15.59 5.17-23.86 5.17s-16.29-1.74-23.86-5.17L70.29 337.87 12.41 364.1c-16.55 7.5-16.55 32.5 0 40l232.94 105.59c6.8 3.08 14.49 3.08 21.29 0L499.59 404.1c16.55-7.5 16.55-32.5 0-40z"},child:[]}]})(e)}function pR(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm173.696 119.559l-63.399 63.399c-10.987-18.559-26.67-34.252-45.255-45.255l63.399-63.399a218.396 218.396 0 0 1 45.255 45.255zM256 352c-53.019 0-96-42.981-96-96s42.981-96 96-96 96 42.981 96 96-42.981 96-96 96zM127.559 82.304l63.399 63.399c-18.559 10.987-34.252 26.67-45.255 45.255l-63.399-63.399a218.372 218.372 0 0 1 45.255-45.255zM82.304 384.441l63.399-63.399c10.987 18.559 26.67 34.252 45.255 45.255l-63.399 63.399a218.396 218.396 0 0 1-45.255-45.255zm302.137 45.255l-63.399-63.399c18.559-10.987 34.252-26.67 45.255-45.255l63.399 63.399a218.403 218.403 0 0 1-45.255 45.255z"},child:[]}]})(e)}function mR(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M224 96l16-32 32-16-32-16-16-32-16 32-32 16 32 16 16 32zM80 160l26.66-53.33L160 80l-53.34-26.67L80 0 53.34 53.33 0 80l53.34 26.67L80 160zm352 128l-26.66 53.33L352 368l53.34 26.67L432 448l26.66-53.33L512 368l-53.34-26.67L432 288zm70.62-193.77L417.77 9.38C411.53 3.12 403.34 0 395.15 0c-8.19 0-16.38 3.12-22.63 9.38L9.38 372.52c-12.5 12.5-12.5 32.76 0 45.25l84.85 84.85c6.25 6.25 14.44 9.37 22.62 9.37 8.19 0 16.38-3.12 22.63-9.37l363.14-363.15c12.5-12.48 12.5-32.75 0-45.24zM359.45 203.46l-50.91-50.91 86.6-86.6 50.91 50.91-86.6 86.6z"},child:[]}]})(e)}function gR(e){return ue({attr:{viewBox:"0 0 384 512"},child:[{tag:"path",attr:{d:"M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z"},child:[]}]})(e)}function L$(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M470.38 1.51L150.41 96A32 32 0 0 0 128 126.51v261.41A139 139 0 0 0 96 384c-53 0-96 28.66-96 64s43 64 96 64 96-28.66 96-64V214.32l256-75v184.61a138.4 138.4 0 0 0-32-3.93c-53 0-96 28.66-96 64s43 64 96 64 96-28.65 96-64V32a32 32 0 0 0-41.62-30.49z"},child:[]}]})(e)}function bR(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"},child:[]}]})(e)}function yR(e){return ue({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z"},child:[]}]})(e)}function vR(e){return ue({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M32,224H64V416H32A31.96166,31.96166,0,0,1,0,384V256A31.96166,31.96166,0,0,1,32,224Zm512-48V448a64.06328,64.06328,0,0,1-64,64H160a64.06328,64.06328,0,0,1-64-64V176a79.974,79.974,0,0,1,80-80H288V32a32,32,0,0,1,64,0V96H464A79.974,79.974,0,0,1,544,176ZM264,256a40,40,0,1,0-40,40A39.997,39.997,0,0,0,264,256Zm-8,128H192v32h64Zm96,0H288v32h64ZM456,256a40,40,0,1,0-40,40A39.997,39.997,0,0,0,456,256Zm-8,128H384v32h64ZM640,256V384a31.96166,31.96166,0,0,1-32,32H576V224h32A31.96166,31.96166,0,0,1,640,256Z"},child:[]}]})(e)}function xR(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M416 320h-96c-17.6 0-32-14.4-32-32s14.4-32 32-32h96s96-107 96-160-43-96-96-96-96 43-96 96c0 25.5 22.2 63.4 45.3 96H320c-52.9 0-96 43.1-96 96s43.1 96 96 96h96c17.6 0 32 14.4 32 32s-14.4 32-32 32H185.5c-16 24.8-33.8 47.7-47.3 64H416c52.9 0 96-43.1 96-96s-43.1-96-96-96zm0-256c17.7 0 32 14.3 32 32s-14.3 32-32 32-32-14.3-32-32 14.3-32 32-32zM96 256c-53 0-96 43-96 96s96 160 96 160 96-107 96-160-43-96-96-96zm0 128c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32z"},child:[]}]})(e)}function Ug(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z"},child:[]}]})(e)}function wR(e){return ue({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M352 320c-22.608 0-43.387 7.819-59.79 20.895l-102.486-64.054a96.551 96.551 0 0 0 0-41.683l102.486-64.054C308.613 184.181 329.392 192 352 192c53.019 0 96-42.981 96-96S405.019 0 352 0s-96 42.981-96 96c0 7.158.79 14.13 2.276 20.841L155.79 180.895C139.387 167.819 118.608 160 96 160c-53.019 0-96 42.981-96 96s42.981 96 96 96c22.608 0 43.387-7.819 59.79-20.895l102.486 64.054A96.301 96.301 0 0 0 256 416c0 53.019 42.981 96 96 96s96-42.981 96-96-42.981-96-96-96z"},child:[]}]})(e)}function z$(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M466.5 83.7l-192-80a48.15 48.15 0 0 0-36.9 0l-192 80C27.7 91.1 16 108.6 16 128c0 198.5 114.5 335.7 221.5 380.3 11.8 4.9 25.1 4.9 36.9 0C360.1 472.6 496 349.3 496 128c0-19.4-11.7-36.9-29.5-44.3zM256.1 446.3l-.1-381 175.9 73.3c-3.3 151.4-82.1 261.1-175.8 307.7z"},child:[]}]})(e)}function SR(e){return ue({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M568.25 192c-29.04.13-135.01 6.16-213.84 83-33.12 29.63-53.36 63.3-66.41 94.86-13.05-31.56-33.29-65.23-66.41-94.86-78.83-76.84-184.8-82.87-213.84-83-4.41-.02-7.79 3.4-7.75 7.82.23 27.92 7.14 126.14 88.77 199.3C172.79 480.94 256 480 288 480s115.19.95 199.23-80.88c81.64-73.17 88.54-171.38 88.77-199.3.04-4.42-3.34-7.84-7.75-7.82zM287.98 302.6c12.82-18.85 27.6-35.78 44.09-50.52 19.09-18.61 39.58-33.3 60.26-45.18-16.44-70.5-51.72-133.05-96.73-172.22-4.11-3.58-11.02-3.58-15.14 0-44.99 39.14-80.27 101.63-96.74 172.07 20.37 11.7 40.5 26.14 59.22 44.39a282.768 282.768 0 0 1 45.04 51.46z"},child:[]}]})(e)}function kR(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M139.61 35.5a12 12 0 0 0-17 0L58.93 98.81l-22.7-22.12a12 12 0 0 0-17 0L3.53 92.41a12 12 0 0 0 0 17l47.59 47.4a12.78 12.78 0 0 0 17.61 0l15.59-15.62L156.52 69a12.09 12.09 0 0 0 .09-17zm0 159.19a12 12 0 0 0-17 0l-63.68 63.72-22.7-22.1a12 12 0 0 0-17 0L3.53 252a12 12 0 0 0 0 17L51 316.5a12.77 12.77 0 0 0 17.6 0l15.7-15.69 72.2-72.22a12 12 0 0 0 .09-16.9zM64 368c-26.49 0-48.59 21.5-48.59 48S37.53 464 64 464a48 48 0 0 0 0-96zm432 16H208a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h288a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16zm0-320H208a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h288a16 16 0 0 0 16-16V80a16 16 0 0 0-16-16zm0 160H208a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h288a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16z"},child:[]}]})(e)}function o3(e){return ue({attr:{viewBox:"0 0 352 512"},child:[{tag:"path",attr:{d:"M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"},child:[]}]})(e)}function D$(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M501.1 395.7L384 278.6c-23.1-23.1-57.6-27.6-85.4-13.9L192 158.1V96L64 0 0 64l96 128h62.1l106.6 106.6c-13.6 27.8-9.2 62.3 13.9 85.4l117.1 117.1c14.6 14.6 38.2 14.6 52.7 0l52.7-52.7c14.5-14.6 14.5-38.2 0-52.7zM331.7 225c28.3 0 54.9 11 74.9 31l19.4 19.4c15.8-6.9 30.8-16.5 43.8-29.5 37.1-37.1 49.7-89.3 37.9-136.7-2.2-9-13.5-12.1-20.1-5.5l-74.4 74.4-67.9-11.3L334 98.9l74.4-74.4c6.6-6.6 3.4-17.9-5.7-20.2-47.4-11.7-99.6.9-136.6 37.9-28.5 28.5-41.9 66.1-41.2 103.6l82.1 82.1c8.1-1.9 16.5-2.9 24.7-2.9zm-103.9 82l-56.7-56.7L18.7 402.8c-25 25-25 65.5 0 90.5s65.5 25 90.5 0l123.6-123.6c-7.6-19.9-9.9-41.6-5-62.7zM64 472c-13.2 0-24-10.8-24-24 0-13.3 10.7-24 24-24s24 10.7 24 24c0 13.2-10.7 24-24 24z"},child:[]}]})(e)}function ER(e){return ue({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M624 352h-16V243.9c0-12.7-5.1-24.9-14.1-33.9L494 110.1c-9-9-21.2-14.1-33.9-14.1H416V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48v320c0 26.5 21.5 48 48 48h16c0 53 43 96 96 96s96-43 96-96h128c0 53 43 96 96 96s96-43 96-96h48c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16zM160 464c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm320 0c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm80-208H416V144h44.1l99.9 99.9V256z"},child:[]}]})(e)}function N$(e){return ue({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z"},child:[]}]})(e)}function V$(e){return ue({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M96 224c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm448 0c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm32 32h-64c-17.6 0-33.5 7.1-45.1 18.6 40.3 22.1 68.9 62 75.1 109.4h66c17.7 0 32-14.3 32-32v-32c0-35.3-28.7-64-64-64zm-256 0c61.9 0 112-50.1 112-112S381.9 32 320 32 208 82.1 208 144s50.1 112 112 112zm76.8 32h-8.3c-20.8 10-43.9 16-68.5 16s-47.6-6-68.5-16h-8.3C179.6 288 128 339.6 128 403.2V432c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48v-28.8c0-63.6-51.6-115.2-115.2-115.2zm-223.7-13.4C161.5 263.1 145.6 256 128 256H64c-35.3 0-64 28.7-64 64v32c0 17.7 14.3 32 32 32h65.9c6.3-47.4 34.9-87.3 75.2-109.4z"},child:[]}]})(e)}function TR(e){return ue({attr:{viewBox:"0 0 416 512"},child:[{tag:"path",attr:{d:"M207.9 15.2c.8 4.7 16.1 94.5 16.1 128.8 0 52.3-27.8 89.6-68.9 104.6L168 486.7c.7 13.7-10.2 25.3-24 25.3H80c-13.7 0-24.7-11.5-24-25.3l12.9-238.1C27.7 233.6 0 196.2 0 144 0 109.6 15.3 19.9 16.1 15.2 19.3-5.1 61.4-5.4 64 16.3v141.2c1.3 3.4 15.1 3.2 16 0 1.4-25.3 7.9-139.2 8-141.8 3.3-20.8 44.7-20.8 47.9 0 .2 2.7 6.6 116.5 8 141.8.9 3.2 14.8 3.4 16 0V16.3c2.6-21.6 44.8-21.4 48-1.1zm119.2 285.7l-15 185.1c-1.2 14 9.9 26 23.9 26h56c13.3 0 24-10.7 24-24V24c0-13.2-10.7-24-24-24-82.5 0-221.4 178.5-64.9 300.9z"},child:[]}]})(e)}function AR(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M215.03 71.05L126.06 160H24c-13.26 0-24 10.74-24 24v144c0 13.25 10.74 24 24 24h102.06l88.97 88.95c15.03 15.03 40.97 4.47 40.97-16.97V88.02c0-21.46-25.96-31.98-40.97-16.97zM461.64 256l45.64-45.64c6.3-6.3 6.3-16.52 0-22.82l-22.82-22.82c-6.3-6.3-16.52-6.3-22.82 0L416 210.36l-45.64-45.64c-6.3-6.3-16.52-6.3-22.82 0l-22.82 22.82c-6.3 6.3-6.3 16.52 0 22.82L370.36 256l-45.63 45.63c-6.3 6.3-6.3 16.52 0 22.82l22.82 22.82c6.3 6.3 16.52 6.3 22.82 0L416 301.64l45.64 45.64c6.3 6.3 16.52 6.3 22.82 0l22.82-22.82c6.3-6.3 6.3-16.52 0-22.82L461.64 256z"},child:[]}]})(e)}function sx(e){return ue({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M215.03 71.05L126.06 160H24c-13.26 0-24 10.74-24 24v144c0 13.25 10.74 24 24 24h102.06l88.97 88.95c15.03 15.03 40.97 4.47 40.97-16.97V88.02c0-21.46-25.96-31.98-40.97-16.97zm233.32-51.08c-11.17-7.33-26.18-4.24-33.51 6.95-7.34 11.17-4.22 26.18 6.95 33.51 66.27 43.49 105.82 116.6 105.82 195.58 0 78.98-39.55 152.09-105.82 195.58-11.17 7.32-14.29 22.34-6.95 33.5 7.04 10.71 21.93 14.56 33.51 6.95C528.27 439.58 576 351.33 576 256S528.27 72.43 448.35 19.97zM480 256c0-63.53-32.06-121.94-85.77-156.24-11.19-7.14-26.03-3.82-33.12 7.46s-3.78 26.21 7.41 33.36C408.27 165.97 432 209.11 432 256s-23.73 90.03-63.48 115.42c-11.19 7.14-14.5 22.07-7.41 33.36 6.51 10.36 21.12 15.14 33.12 7.46C447.94 377.94 480 319.54 480 256zm-141.77-76.87c-11.58-6.33-26.19-2.16-32.61 9.45-6.39 11.61-2.16 26.2 9.45 32.61C327.98 228.28 336 241.63 336 256c0 14.38-8.02 27.72-20.92 34.81-11.61 6.41-15.84 21-9.45 32.61 6.43 11.66 21.05 15.8 32.61 9.45 28.23-15.55 45.77-45 45.77-76.88s-17.54-61.32-45.78-76.86z"},child:[]}]})(e)}function _$(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200zm61.8-104.4l-84.9-61.7c-3.1-2.3-4.9-5.9-4.9-9.7V116c0-6.6 5.4-12 12-12h32c6.6 0 12 5.4 12 12v141.7l66.8 48.6c5.4 3.9 6.5 11.4 2.6 16.8L334.6 349c-3.9 5.3-11.4 6.5-16.8 2.6z"},child:[]}]})(e)}function CR(e){return ue({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256 32C114.6 32 0 125.1 0 240c0 47.6 19.9 91.2 52.9 126.3C38 405.7 7 439.1 6.5 439.5c-6.6 7-8.4 17.2-4.6 26S14.4 480 24 480c61.5 0 110-25.7 139.1-46.3C192 442.8 223.2 448 256 448c141.4 0 256-93.1 256-208S397.4 32 256 32zm0 368c-26.7 0-53.1-4.1-78.4-12.1l-22.7-7.2-19.5 13.8c-14.3 10.1-33.9 21.4-57.5 29 7.3-12.1 14.4-25.7 19.9-40.2l10.6-28.1-20.6-21.8C69.7 314.1 48 282.2 48 240c0-88.2 93.3-160 208-160s208 71.8 208 160-93.3 160-208 160z"},child:[]}]})(e)}var et="-ms-",tl="-moz-",Ie="-webkit-",l3="comm",md="rule",Hg="decl",MR="@import",jR="@namespace",c3="@keyframes",RR="@layer",u3=Math.abs,Fg=String.fromCharCode,vm=Object.assign;function OR(e,t){return Mt(e,0)^45?(((t<<2^Mt(e,0))<<2^Mt(e,1))<<2^Mt(e,2))<<2^Mt(e,3):0}function d3(e){return e.trim()}function _i(e,t){return(e=t.exec(e))?e[0]:e}function Ae(e,t,n){return e.replace(t,n)}function xu(e,t,n){return e.indexOf(t,n)}function Mt(e,t){return e.charCodeAt(t)|0}function or(e,t,n){return e.slice(t,n)}function Yn(e){return e.length}function f3(e){return e.length}function Fo(e,t){return t.push(e),e}function LR(e,t){return e.map(t).join("")}function ox(e,t){return e.filter(function(n){return!_i(n,t)})}var gd=1,vs=1,h3=0,Pn=0,kt=0,Rs="";function bd(e,t,n,a,s,l,u,f){return{value:e,root:t,parent:n,type:a,props:s,children:l,line:gd,column:vs,length:u,return:"",siblings:f}}function ga(e,t){return vm(bd("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function Xr(e){for(;e.root;)e=ga(e.root,{children:[e]});Fo(e,e.siblings)}function zR(){return kt}function DR(){return kt=Pn>0?Mt(Rs,--Pn):0,vs--,kt===10&&(vs=1,gd--),kt}function Qn(){return kt=Pn<h3?Mt(Rs,Pn++):0,vs++,kt===10&&(vs=1,gd++),kt}function va(){return Mt(Rs,Pn)}function wu(){return Pn}function yd(e,t){return or(Rs,e,t)}function ml(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function NR(e){return gd=vs=1,h3=Yn(Rs=e),Pn=0,[]}function VR(e){return Rs="",e}function hp(e){return d3(yd(Pn-1,xm(e===91?e+2:e===40?e+1:e)))}function _R(e){for(;(kt=va())&&kt<33;)Qn();return ml(e)>2||ml(kt)>3?"":" "}function PR(e,t){for(;--t&&Qn()&&!(kt<48||kt>102||kt>57&&kt<65||kt>70&&kt<97););return yd(e,wu()+(t<6&&va()==32&&Qn()==32))}function xm(e){for(;Qn();)switch(kt){case e:return Pn;case 34:case 39:e!==34&&e!==39&&xm(kt);break;case 40:e===41&&xm(e);break;case 92:Qn();break}return Pn}function BR(e,t){for(;Qn()&&e+kt!==57;)if(e+kt===84&&va()===47)break;return"/*"+yd(t,Pn-1)+"*"+Fg(e===47?e:Qn())}function IR(e){for(;!ml(va());)Qn();return yd(e,Pn)}function $R(e){return VR(Su("",null,null,null,[""],e=NR(e),0,[0],e))}function Su(e,t,n,a,s,l,u,f,d){for(var h=0,m=0,g=u,v=0,x=0,w=0,k=1,T=1,C=1,A=0,j="",D=s,R=l,_=a,N=j;T;)switch(w=A,A=Qn()){case 40:if(w!=108&&Mt(N,g-1)==58){xu(N+=Ae(hp(A),"&","&\f"),"&\f",u3(h?f[h-1]:0))!=-1&&(C=-1);break}case 34:case 39:case 91:N+=hp(A);break;case 9:case 10:case 13:case 32:N+=_R(w);break;case 92:N+=PR(wu()-1,7);continue;case 47:switch(va()){case 42:case 47:Fo(UR(BR(Qn(),wu()),t,n,d),d),(ml(w||1)==5||ml(va()||1)==5)&&Yn(N)&&or(N,-1,void 0)!==" "&&(N+=" ");break;default:N+="/"}break;case 123*k:f[h++]=Yn(N)*C;case 125*k:case 59:case 0:switch(A){case 0:case 125:T=0;case 59+m:C==-1&&(N=Ae(N,/\f/g,"")),x>0&&(Yn(N)-g||k===0&&w===47)&&Fo(x>32?cx(N+";",a,n,g-1,d):cx(Ae(N," ","")+";",a,n,g-2,d),d);break;case 59:N+=";";default:if(Fo(_=lx(N,t,n,h,m,s,f,j,D=[],R=[],g,l),l),A===123)if(m===0)Su(N,t,_,_,D,l,g,f,R);else{switch(v){case 99:if(Mt(N,3)===110)break;case 108:if(Mt(N,2)===97)break;default:m=0;case 100:case 109:case 115:}m?Su(e,_,_,a&&Fo(lx(e,_,_,0,0,s,f,j,s,D=[],g,R),R),s,R,g,f,a?D:R):Su(N,_,_,_,[""],R,0,f,R)}}h=m=x=0,k=C=1,j=N="",g=u;break;case 58:g=1+Yn(N),x=w;default:if(k<1){if(A==123)--k;else if(A==125&&k++==0&&DR()==125)continue}switch(N+=Fg(A),A*k){case 38:C=m>0?1:(N+="\f",-1);break;case 44:f[h++]=(Yn(N)-1)*C,C=1;break;case 64:va()===45&&(N+=hp(Qn())),v=va(),m=g=Yn(j=N+=IR(wu())),A++;break;case 45:w===45&&Yn(N)==2&&(k=0)}}return l}function lx(e,t,n,a,s,l,u,f,d,h,m,g){for(var v=s-1,x=s===0?l:[""],w=f3(x),k=0,T=0,C=0;k<a;++k)for(var A=0,j=or(e,v+1,v=u3(T=u[k])),D=e;A<w;++A)(D=d3(T>0?x[A]+" "+j:Ae(j,/&\f/g,x[A])))&&(d[C++]=D);return bd(e,t,n,s===0?md:f,d,h,m,g)}function UR(e,t,n,a){return bd(e,t,n,l3,Fg(zR()),or(e,2,-2),0,a)}function cx(e,t,n,a,s){return bd(e,t,n,Hg,or(e,0,a),or(e,a+1,-1),a,s)}function p3(e,t,n){switch(OR(e,t)){case 5103:return Ie+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Ie+e+e;case 4855:return Ie+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return tl+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Ie+e+tl+e+et+e+e;case 5936:switch(Mt(e,t+11)){case 114:return Ie+e+et+Ae(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return Ie+e+et+Ae(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return Ie+e+et+Ae(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return Ie+e+et+e+e;case 6165:return Ie+e+et+"flex-"+e+e;case 5187:return Ie+e+Ae(e,/(\w+).+(:[^]+)/,Ie+"box-$1$2"+et+"flex-$1$2")+e;case 5443:return Ie+e+et+"flex-item-"+Ae(e,/flex-|-self/g,"")+(_i(e,/flex-|baseline/)?"":et+"grid-row-"+Ae(e,/flex-|-self/g,""))+e;case 4675:return Ie+e+et+"flex-line-pack"+Ae(e,/align-content|flex-|-self/g,"")+e;case 5548:return Ie+e+et+Ae(e,"shrink","negative")+e;case 5292:return Ie+e+et+Ae(e,"basis","preferred-size")+e;case 6060:return Ie+"box-"+Ae(e,"-grow","")+Ie+e+et+Ae(e,"grow","positive")+e;case 4554:return Ie+Ae(e,/([^-])(transform)/g,"$1"+Ie+"$2")+e;case 6187:return Ae(Ae(Ae(e,/(zoom-|grab)/,Ie+"$1"),/(image-set)/,Ie+"$1"),e,"")+e;case 5495:case 3959:return Ae(e,/(image-set\([^]*)/,Ie+"$1$`$1");case 4968:return Ae(Ae(e,/(.+:)(flex-)?(.*)/,Ie+"box-pack:$3"+et+"flex-pack:$3"),/space-between/,"justify")+Ie+e+e;case 4200:if(!_i(e,/flex-|baseline/))return et+"grid-column-align"+or(e,t)+e;break;case 2592:case 3360:return et+Ae(e,"template-","")+e;case 4384:case 3616:return n&&n.some(function(a,s){return t=s,_i(a.props,/grid-\w+-end/)})?~xu(e+(n=n[t].value),"span",0)?e:et+Ae(e,"-start","")+e+et+"grid-row-span:"+(~xu(n,"span",0)?_i(n,/\d+/):+_i(n,/\d+/)-+_i(e,/\d+/))+";":et+Ae(e,"-start","")+e;case 4896:case 4128:return n&&n.some(function(a){return _i(a.props,/grid-\w+-start/)})?e:et+Ae(Ae(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Ae(e,/(.+)-inline(.+)/,Ie+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Yn(e)-1-t>6)switch(Mt(e,t+1)){case 109:if(Mt(e,t+4)!==45)break;case 102:return Ae(e,/(.+:)(.+)-([^]+)/,"$1"+Ie+"$2-$3$1"+tl+(Mt(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~xu(e,"stretch",0)?p3(Ae(e,"stretch","fill-available"),t,n)+e:e}break;case 5152:case 5920:return Ae(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(a,s,l,u,f,d,h){return et+s+":"+l+h+(u?et+s+"-span:"+(f?d:+d-+l)+h:"")+e});case 4949:if(Mt(e,t+6)===121)return Ae(e,":",":"+Ie)+e;break;case 6444:switch(Mt(e,Mt(e,14)===45?18:11)){case 120:return Ae(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Ie+(Mt(e,14)===45?"inline-":"")+"box$3$1"+Ie+"$2$3$1"+et+"$2box$3")+e;case 100:return Ae(e,":",":"+et)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ae(e,"scroll-","scroll-snap-")+e}return e}function Uu(e,t){for(var n="",a=0;a<e.length;a++)n+=t(e[a],a,e,t)||"";return n}function HR(e,t,n,a){switch(e.type){case RR:if(e.children.length)break;case MR:case jR:case Hg:return e.return=e.return||e.value;case l3:return"";case c3:return e.return=e.value+"{"+Uu(e.children,a)+"}";case md:if(!Yn(e.value=e.props.join(",")))return""}return Yn(n=Uu(e.children,a))?e.return=e.value+"{"+n+"}":""}function FR(e){var t=f3(e);return function(n,a,s,l){for(var u="",f=0;f<t;f++)u+=e[f](n,a,s,l)||"";return u}}function qR(e){return function(t){t.root||(t=t.return)&&e(t)}}function GR(e,t,n,a){if(e.length>-1&&!e.return)switch(e.type){case Hg:e.return=p3(e.value,e.length,n);return;case c3:return Uu([ga(e,{value:Ae(e.value,"@","@"+Ie)})],a);case md:if(e.length)return LR(n=e.props,function(s){switch(_i(s,a=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Xr(ga(e,{props:[Ae(s,/:(read-\w+)/,":"+tl+"$1")]})),Xr(ga(e,{props:[s]})),vm(e,{props:ox(n,a)});break;case"::placeholder":Xr(ga(e,{props:[Ae(s,/:(plac\w+)/,":"+Ie+"input-$1")]})),Xr(ga(e,{props:[Ae(s,/:(plac\w+)/,":"+tl+"$1")]})),Xr(ga(e,{props:[Ae(s,/:(plac\w+)/,et+"input-$1")]})),Xr(ga(e,{props:[s]})),vm(e,{props:ox(n,a)});break}return""})}}var hs={},pp,mp;const xs=typeof process<"u"&&hs!==void 0&&(hs.REACT_APP_SC_ATTR||hs.SC_ATTR)||"data-styled",m3="active",g3="data-styled-version",vd="6.4.3",qg=`/*!sc*/
`,nl=typeof window<"u"&&typeof document<"u";function ux(e){if(typeof process<"u"&&hs!==void 0){const t=hs[e];if(t!==void 0&&t!=="")return t!=="false"}}const WR=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(mp=(pp=ux("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&pp!==void 0?pp:ux("SC_DISABLE_SPEEDY"))!==null&&mp!==void 0?mp:typeof process<"u"&&hs!==void 0&&!1),b3="sc-keyframes-";function Ol(e,...t){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(", ")}`:""}`)}let ku=new Map,Hu=new Map,Eu=1;const qo=e=>{if(ku.has(e))return ku.get(e);for(;Hu.has(Eu);)Eu++;const t=Eu++;return ku.set(e,t),Hu.set(t,e),t},KR=e=>Hu.get(e),YR=(e,t)=>{Eu=t+1,ku.set(e,t),Hu.set(t,e)},Gg=Object.freeze([]),ws=Object.freeze({});function XR(e,t,n=ws){return e.theme!==n.theme&&e.theme||t||n.theme}const ZR=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,QR=/(^-|-$)/g;function y3(e){return e.replace(ZR,"-").replace(QR,"")}const JR=/(a)(d)/gi,dx=e=>String.fromCharCode(e+(e>25?39:97));function Wg(e){let t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=dx(t%52)+n;return(dx(t%52)+n).replace(JR,"$1-$2")}const wm=5381,ir=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},v3=e=>ir(wm,e);function x3(e){return Wg(v3(e)>>>0)}function eO(e){return e.displayName||e.name||"Component"}function Sm(e){return typeof e=="string"&&!0}function tO(e){return Sm(e)?`styled.${e}`:`Styled(${eO(e)})`}const w3=Symbol.for("react.memo"),nO=Symbol.for("react.forward_ref"),iO={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},aO={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},S3={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},rO={[nO]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[w3]:S3};function fx(e){return("type"in(t=e)&&t.type.$$typeof)===w3?S3:"$$typeof"in e?rO[e.$$typeof]:iO;var t}const sO=Object.defineProperty,oO=Object.getOwnPropertyNames,lO=Object.getOwnPropertySymbols,cO=Object.getOwnPropertyDescriptor,uO=Object.getPrototypeOf,dO=Object.prototype;function k3(e,t,n){if(typeof t!="string"){const a=uO(t);a&&a!==dO&&k3(e,a,n);const s=oO(t).concat(lO(t)),l=fx(e),u=fx(t);for(let f=0;f<s.length;++f){const d=s[f];if(!(d in aO||n&&n[d]||u&&d in u||l&&d in l)){const h=cO(t,d);try{sO(e,d,h)}catch{}}}}return e}function xd(e){return typeof e=="function"}const fO=Symbol.for("react.forward_ref");function E3(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===fO&&"styledComponentId"in e}function Go(e,t){return e&&t?e+" "+t:e||t||""}function km(e,t){return e.join("")}function gl(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Em(e,t,n=!1){if(!n&&!gl(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let a=0;a<t.length;a++)e[a]=Em(e[a],t[a]);else if(gl(t))for(const a in t)e[a]=Em(e[a],t[a]);return e}function Kg(e,t){Object.defineProperty(e,"toString",{value:t})}const hO=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){const s=this.groupSizes,l=s.length;let u=l;for(;e>=u;)if(u<<=1,u<0)throw Ol(16,`${e}`);this.groupSizes=new Uint32Array(u),this.groupSizes.set(s),this.length=u;for(let f=l;f<u;f++)this.groupSizes[f]=0}let n=this.indexOfGroup(e+1),a=0;for(let s=0,l=t.length;s<l;s++)this.tag.insertRule(n,t[s])&&(this.groupSizes[e]++,n++,a++);a>0&&this._cGroup>e&&(this._cIndex+=a)}clearGroup(e){if(e<this.length){const t=this.groupSizes[e],n=this.indexOfGroup(e),a=n+t;this.groupSizes[e]=0;for(let s=n;s<a;s++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t="";if(e>=this.length||this.groupSizes[e]===0)return t;const n=this.groupSizes[e],a=this.indexOfGroup(e),s=a+n;for(let l=a;l<s;l++)t+=this.tag.getRule(l)+qg;return t}},pO=`style[${xs}][${g3}="${vd}"]`,mO=new RegExp(`^${xs}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),hx=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Tm=e=>{if(!e)return document;if(hx(e))return e;if("getRootNode"in e){const t=e.getRootNode();if(hx(t))return t}return document},gO=(e,t,n)=>{const a=n.split(",");let s;for(let l=0,u=a.length;l<u;l++)(s=a[l])&&e.registerName(t,s)},bO=(e,t)=>{var n;const a=((n=t.textContent)!==null&&n!==void 0?n:"").split(qg),s=[];for(let l=0,u=a.length;l<u;l++){const f=a[l].trim();if(!f)continue;const d=f.match(mO);if(d){const h=0|parseInt(d[1],10),m=d[2];h!==0&&(YR(m,h),gO(e,m,d[3]),e.getTag().insertRules(h,s)),s.length=0}else s.push(f)}},gp=e=>{const t=Tm(e.options.target).querySelectorAll(pO);for(let n=0,a=t.length;n<a;n++){const s=t[n];s&&s.getAttribute(xs)!==m3&&(bO(e,s),s.parentNode&&s.parentNode.removeChild(s))}};let _o=!1;function yO(){if(_o!==!1)return _o;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return _o=e.nonce||e.getAttribute("content")||void 0;const t=document.head.querySelector('meta[name="sc-nonce"]');if(t)return _o=t.getAttribute("content")||void 0}return _o=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const T3=(e,t)=>{const n=document.head,a=e||n,s=document.createElement("style"),l=(d=>{const h=Array.from(d.querySelectorAll(`style[${xs}]`));return h[h.length-1]})(a),u=l!==void 0?l.nextSibling:null;s.setAttribute(xs,m3),s.setAttribute(g3,vd);const f=t||yO();return f&&s.setAttribute("nonce",f),a.insertBefore(s,u),s},vO=class{constructor(e,t){this.element=T3(e,t),this.element.appendChild(document.createTextNode("")),this.sheet=(n=>{var a;if(n.sheet)return n.sheet;const s=(a=n.getRootNode().styleSheets)!==null&&a!==void 0?a:document.styleSheets;for(let l=0,u=s.length;l<u;l++){const f=s[l];if(f.ownerNode===n)return f}throw Ol(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:""}},xO=class{constructor(e,t){this.element=T3(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){const n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let px=nl;const wO={isServer:!nl,useCSSOMInjection:!WR};class wd{static registerId(t){return qo(t)}constructor(t=ws,n={},a){this.options=Object.assign(Object.assign({},wO),t),this.gs=n,this.keyframeIds=new Set,this.names=new Map(a),this.server=!!t.isServer,!this.server&&nl&&px&&(px=!1,gp(this)),Kg(this,()=>(s=>{const l=s.getTag(),{length:u}=l;let f="";for(let d=0;d<u;d++){const h=KR(d);if(h===void 0)continue;const m=s.names.get(h);if(m===void 0||!m.size)continue;const g=l.getGroup(d);if(g.length===0)continue;const v=xs+".g"+d+'[id="'+h+'"]';let x="";for(const w of m)w.length>0&&(x+=w+",");f+=g+v+'{content:"'+x+'"}'+qg}return f})(this))}rehydrate(){!this.server&&nl&&gp(this)}reconstructWithOptions(t,n=!0){const a=new wd(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return a.keyframeIds=new Set(this.keyframeIds),!this.server&&nl&&t.target!==this.options.target&&Tm(this.options.target)!==Tm(t.target)&&gp(a),a}allocateGSInstance(t){return this.gs[t]=(this.gs[t]||0)+1}getTag(){return this.tag||(this.tag=(t=(({useCSSOMInjection:n,target:a,nonce:s})=>n?new vO(a,s):new xO(a,s))(this.options),new hO(t)));var t}hasNameForId(t,n){var a,s;return(s=(a=this.names.get(t))===null||a===void 0?void 0:a.has(n))!==null&&s!==void 0&&s}registerName(t,n){qo(t),t.startsWith(b3)&&this.keyframeIds.add(t);const a=this.names.get(t);a?a.add(n):this.names.set(t,new Set([n]))}insertRules(t,n,a){this.registerName(t,n),this.getTag().insertRules(qo(t),a)}clearNames(t){this.names.has(t)&&this.names.get(t).clear()}clearRules(t){this.getTag().clearGroup(qo(t)),this.clearNames(t)}clearTag(){this.tag=void 0}}const A3=new WeakSet,SO={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function kO(e,t){return t==null||typeof t=="boolean"||t===""?"":typeof t!="number"||t===0||e in SO||e.startsWith("--")?String(t).trim():t+"px"}const Za=47;function mx(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t="";for(let n=0;n<e.length;n++){const a=e.charCodeAt(n);t+=a>=65&&a<=90?"-"+String.fromCharCode(a+32):e[n]}return t.startsWith("ms-")?"-"+t:t}const C3=Symbol.for("sc-keyframes");function EO(e){return typeof e=="object"&&e!==null&&C3 in e}function M3(e){return xd(e)&&!(e.prototype&&e.prototype.isReactComponent)}const j3=e=>e==null||e===!1||e==="",TO=Symbol.for("react.client.reference");function gx(e){return e.$$typeof===TO}function R3(e,t){for(const n in e){const a=e[n];e.hasOwnProperty(n)&&!j3(a)&&(Array.isArray(a)&&A3.has(a)||xd(a)?t.push(mx(n)+":",a,";"):gl(a)?(t.push(n+" {"),R3(a,t),t.push("}")):t.push(mx(n)+": "+kO(n,a)+";"))}}function ar(e,t,n,a,s=[]){if(j3(e))return s;const l=typeof e;if(l==="string")return s.push(e),s;if(l==="function"){if(gx(e))return s;if(M3(e)&&t){const u=e(t);return ar(u,t,n,a,s)}return s.push(e),s}if(Array.isArray(e)){for(let u=0;u<e.length;u++)ar(e[u],t,n,a,s);return s}return E3(e)?(s.push(`.${e.styledComponentId}`),s):EO(e)?(n?(e.inject(n,a),s.push(e.getName(a))):s.push(e),s):gx(e)?s:gl(e)?e.toString!==Object.prototype.toString?(s.push(e.toString()),s):(R3(e,s),s):(s.push(e.toString()),s)}const AO=v3(vd);class CO{constructor(t,n,a){this.rules=t,this.componentId=n,this.baseHash=ir(AO,n),this.baseStyle=a,wd.registerId(n)}generateAndInjectStyles(t,n,a){let s=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,n,a):"";{let l="";for(let u=0;u<this.rules.length;u++){const f=this.rules[u];if(typeof f=="string")l+=f;else if(f)if(M3(f)){const d=f(t);typeof d=="string"?l+=d:d!=null&&d!==!1&&(l+=km(ar(d,t,n,a)))}else l+=km(ar(f,t,n,a))}if(l){this.dynamicNameCache||(this.dynamicNameCache=new Map);const u=a.hash?a.hash+l:l;let f=this.dynamicNameCache.get(u);if(!f){if(f=Wg(ir(ir(this.baseHash,a.hash),l)>>>0),this.dynamicNameCache.size>=200){const d=this.dynamicNameCache.keys().next().value;d!==void 0&&this.dynamicNameCache.delete(d)}this.dynamicNameCache.set(u,f)}if(!n.hasNameForId(this.componentId,f)){const d=a(l,"."+f,void 0,this.componentId);n.insertRules(this.componentId,f,d)}s=Go(s,f)}}return s}}const MO=/&/g;function O3(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function bp(e){const t=e.length;let n="",a=0,s=0,l=0,u=!1,f=!1;for(let d=0;d<t;d++){const h=e.charCodeAt(d);if(l!==0||u||h!==Za||e.charCodeAt(d+1)!==42)if(u)h===42&&e.charCodeAt(d+1)===Za&&(u=!1,d++);else if(h!==34&&h!==39||O3(e,d)){if(l===0)if(h===123)s++;else if(h===125){if(s--,s<0){f=!0;let m=d+1;for(;m<t;){const g=e.charCodeAt(m);if(g===59||g===10)break;m++}m<t&&e.charCodeAt(m)===59&&m++,s=0,d=m-1,a=m;continue}s===0&&(n+=e.substring(a,d+1),a=d+1)}else h===59&&s===0&&(n+=e.substring(a,d+1),a=d+1)}else l===0?l=h:l===h&&(l=0);else u=!0,d++}return f||s!==0||l!==0?(a<t&&s===0&&l===0&&(n+=e.substring(a)),n):e}function L3(e,t){const n=t+" ",a=","+n;for(let s=0;s<e.length;s++){const l=e[s];if(l.type==="rule"){l.value=(n+l.value).replaceAll(",",a);const u=l.props,f=[];for(let d=0;d<u.length;d++)f[d]=n+u[d];l.props=f}Array.isArray(l.children)&&l.type!=="@keyframes"&&L3(l.children,t)}return e}function jO({options:e=ws,plugins:t=Gg}=ws){let n,a,s;const l=(v,x,w)=>w.startsWith(a)&&w.endsWith(a)&&w.replaceAll(a,"").length>0?`.${n}`:v,u=t.slice();u.push(v=>{v.type===md&&v.value.includes("&")&&(s||(s=new RegExp(`\\${a}\\b`,"g")),v.props[0]=v.props[0].replace(MO,a).replace(s,l))}),e.prefix&&u.push(GR),u.push(HR);let f=[];const d=FR(u.concat(qR(v=>f.push(v)))),h=(v,x="",w="",k="&")=>{n=k,a=x,s=void 0;const T=function(A){const j=A.indexOf("//")!==-1,D=A.indexOf("}")!==-1;if(!j&&!D)return A;if(!j)return bp(A);const R=A.length;let _="",N=0,L=0,W=0,F=0,$=0,X=!1;for(;L<R;){const te=A.charCodeAt(L);if(te!==34&&te!==39||O3(A,L))if(W===0)if(te===Za&&L+1<R&&A.charCodeAt(L+1)===42){for(L+=2;L+1<R&&(A.charCodeAt(L)!==42||A.charCodeAt(L+1)!==Za);)L++;L+=2}else if(te!==40)if(te!==41)if(F>0)L++;else if(te===42&&L+1<R&&A.charCodeAt(L+1)===Za)_+=A.substring(N,L),L+=2,N=L,X=!0;else if(te===Za&&L+1<R&&A.charCodeAt(L+1)===Za){for(_+=A.substring(N,L);L<R&&A.charCodeAt(L)!==10;)L++;N=L,X=!0}else te===123?$++:te===125&&$--,L++;else F>0&&F--,L++;else F++,L++;else L++;else W===0?W=te:W===te&&(W=0),L++}return X?(N<R&&(_+=A.substring(N)),$===0?_:bp(_)):$===0?A:bp(A)}(v);let C=$R(w||x?w+" "+x+" { "+T+" }":T);return e.namespace&&(C=L3(C,e.namespace)),f=[],Uu(C,d),f},m=e;let g=wm;for(let v=0;v<t.length;v++)t[v].name||Ol(15),g=ir(g,t[v].name);return m!=null&&m.namespace&&(g=ir(g,m.namespace)),m!=null&&m.prefix&&(g=ir(g,"p")),h.hash=g!==wm?g.toString():"",h}const RO=new wd,Am=jO(),z3=Ne.createContext({shouldForwardProp:void 0,styleSheet:RO,stylis:Am,stylisPlugins:void 0});z3.Consumer;function OO(){return Ne.useContext(z3)}const D3=Ne.createContext(void 0);D3.Consumer;const bx=Object.prototype.hasOwnProperty,yp={};function LO(e,t){const n=typeof e!="string"?"sc":y3(e);yp[n]=(yp[n]||0)+1;const a=n+"-"+x3(vd+n+yp[n]);return t?t+"-"+a:a}function zO(e,t,n){const a=E3(e),s=e,l=!Sm(e),{attrs:u=Gg,componentId:f=LO(t.displayName,t.parentComponentId),displayName:d=tO(e)}=t,h=t.displayName&&t.componentId?y3(t.displayName)+"-"+t.componentId:t.componentId||f,m=a&&s.attrs?s.attrs.concat(u).filter(Boolean):u;let{shouldForwardProp:g}=t;if(a&&s.shouldForwardProp){const k=s.shouldForwardProp;if(t.shouldForwardProp){const T=t.shouldForwardProp;g=(C,A)=>k(C,A)&&T(C,A)}else g=k}const v=new CO(n,h,a?s.componentStyle:void 0);function x(k,T){return function(C,A,j){const{attrs:D,componentStyle:R,defaultProps:_,foldedComponentIds:N,styledComponentId:L,target:W}=C,F=Ne.useContext(D3),$=OO(),X=C.shouldForwardProp||$.shouldForwardProp,te=XR(A,F,_)||ws;let U,ee;{const ne=Ne.useRef(null),z=ne.current;if(z!==null&&z[1]===te&&z[2]===$.styleSheet&&z[3]===$.stylis&&z[7]===R&&function(Z,oe,se){const ce=Z,J=oe;let me=0;for(const ve in J)if(bx.call(J,ve)&&(me++,ce[ve]!==J[ve]))return!1;return me===se}(z[0],A,z[4]))U=z[5],ee=z[6];else{U=function(oe,se,ce){const J=Object.assign(Object.assign({},se),{className:void 0,theme:ce}),me=oe.length>1;for(let ve=0;ve<oe.length;ve++){const Ce=oe[ve],de=xd(Ce)?Ce(me?Object.assign({},J):J):Ce;for(const Se in de)Se==="className"?J.className=Go(J.className,de[Se]):Se==="style"?J.style=Object.assign(Object.assign({},J.style),de[Se]):Se in se&&se[Se]===void 0||(J[Se]=de[Se])}return"className"in se&&typeof se.className=="string"&&(J.className=Go(J.className,se.className)),J}(D,A,te),ee=function(oe,se,ce,J){return oe.generateAndInjectStyles(se,ce,J)}(R,U,$.styleSheet,$.stylis);let Z=0;for(const oe in A)bx.call(A,oe)&&Z++;ne.current=[A,te,$.styleSheet,$.stylis,Z,U,ee,R]}}const O=U.as||W,P=function(ne,z,Z,oe){const se={};for(const ce in ne)ne[ce]===void 0||ce[0]==="$"||ce==="as"||ce==="theme"&&ne.theme===Z||(ce==="forwardedAs"?se.as=ne.forwardedAs:oe&&!oe(ce,z)||(se[ce]=ne[ce]));return se}(U,O,te,X);let B=Go(N,L);return ee&&(B+=" "+ee),U.className&&(B+=" "+U.className),P[Sm(O)&&O.includes("-")?"class":"className"]=B,j&&(P.ref=j),E.createElement(O,P)}(w,k,T)}x.displayName=d;let w=Ne.forwardRef(x);return w.attrs=m,w.componentStyle=v,w.displayName=d,w.shouldForwardProp=g,w.foldedComponentIds=a?Go(s.foldedComponentIds,s.styledComponentId):"",w.styledComponentId=h,w.target=a?s.target:e,Object.defineProperty(w,"defaultProps",{get(){return this._foldedDefaultProps},set(k){this._foldedDefaultProps=a?function(T,...C){for(const A of C)Em(T,A,!0);return T}({},s.defaultProps,k):k}}),Kg(w,()=>`.${w.styledComponentId}`),l&&k3(w,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),w}var DO=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function yx(e,t){const n=[e[0]];for(let a=0,s=t.length;a<s;a+=1)n.push(t[a],e[a+1]);return n}const vx=e=>(A3.add(e),e);function Os(e,...t){if(xd(e)||gl(e))return vx(ar(yx(Gg,[e,...t])));const n=e;return t.length===0&&n.length===1&&typeof n[0]=="string"?ar(n):vx(ar(yx(n,t)))}function Cm(e,t,n=ws){if(!t)throw Ol(1,t);const a=(s,...l)=>e(t,n,Os(s,...l));return a.attrs=s=>Cm(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,s).filter(Boolean)})),a.withConfig=s=>Cm(e,t,Object.assign(Object.assign({},n),s)),a}const N3=e=>Cm(zO,e),K=N3;DO.forEach(e=>{K[e]=N3(e)});var V3;class NO{constructor(t,n){this[V3]=!0,this.inject=(a,s=Am)=>{const l=this.getName(s);if(!a.hasNameForId(this.id,l)){const u=s(this.rules,l,"@keyframes");a.insertRules(this.id,l,u)}},this.name=t,this.id=b3+t,this.rules=n,qo(this.id),Kg(this,()=>{throw Ol(12,String(this.name))})}getName(t=Am){return t.hash?this.name+Wg(+t.hash>>>0):this.name}}function _3(e,...t){const n=km(Os(e,...t)),a=x3(n);return new NO(a,n)}V3=C3;const xx="vs-assistant-avatar-greeted",VO={idle:"VS assistant is ready",curious:"VS assistant is paying attention",greeting:"VS assistant welcomes you",reading:"VS assistant is reading",thinking:"VS assistant is thinking",typing:"VS assistant is preparing an answer",answering:"VS assistant has answered",success:"VS assistant confirms success",celebrating:"VS assistant is celebrating",error:"VS assistant needs another try",sleeping:"VS assistant is resting",listening:"Emma is listening",speaking:"Emma is speaking"},wx=[{x:0,y:0},{x:-.8,y:.15},{x:.8,y:-.1},{x:.3,y:-.6},{x:-.5,y:.55},{x:.2,y:.15},{x:-.9,y:-.3},{x:.9,y:.3}],_O=(e,t)=>{const n=Pg(),a=Yt(0),s=Yt(0);return E.useEffect(()=>{const l=!["idle","curious","greeting"].includes(e);if(n||t||l){a.set(0),s.set(0);return}const u=()=>{const h=wx[Math.floor(Math.random()*wx.length)];a.set(h.x),s.set(h.y)};u();let f;const d=()=>{f=window.setTimeout(()=>{u(),d()},2800+Math.random()*2700)};return d(),()=>window.clearTimeout(f)},[a,s,t,n,e]),{gazeX:a,gazeY:s}},Tu=(e,t,n)=>Math.min(Math.max(e,t),n),Sx=e=>{const t=Tu(e,0,1);return t*t*(3-2*t)},Mm=(e=540)=>{const t=E.useRef(null),n=E.useRef(null),a=E.useRef({x:0,y:0}),s=E.useRef(!1),l=Yt(0),u=Yt(0),f=Yt(0),d=Kn(l,{stiffness:320,damping:28,mass:.6}),h=Kn(u,{stiffness:320,damping:28,mass:.6}),m=Kn(f,{stiffness:260,damping:28,mass:.55}),[g,v]=E.useState(!1),[x]=E.useState(()=>typeof window<"u"&&window.matchMedia("(pointer: coarse)").matches),w=E.useCallback(()=>{l.set(0),u.set(0),f.set(0),s.current&&(s.current=!1,v(!1))},[f,l,u]);return E.useEffect(()=>{if(typeof window>"u")return;if(x){w();return}const k=()=>{n.current=null;const A=t.current;if(!A)return;const j=A.getBoundingClientRect(),D=j.left+j.width/2,R=j.top+j.height/2,_=a.current.x-D,N=a.current.y-R,L=Math.hypot(_,N),W=Tu(1-L/e,0,1),F=Math.max(8,Math.min(j.width,j.height)*.12),$=Sx((L-F)/Math.max(32,Math.min(j.width,j.height)*.72)),X=Sx((W-.08)/.72),te=$*X,U=L>.001?_/L:0,ee=L>.001?N/L:0;l.set(Tu(U*te,-1,1)),u.set(Tu(ee*te,-1,1)),f.set(W);const O=W>.08;O!==s.current&&(s.current=O,v(O))},T=A=>{a.current={x:A.clientX,y:A.clientY},n.current===null&&(n.current=window.requestAnimationFrame(k))},C=()=>{document.hidden&&w()};return window.addEventListener("pointermove",T,{passive:!0}),document.addEventListener("visibilitychange",C),()=>{window.removeEventListener("pointermove",T),document.removeEventListener("visibilitychange",C),n.current!==null&&window.cancelAnimationFrame(n.current)}},[e,x,f,l,u,w]),{ref:t,x:d,y:h,proximity:m,isNear:g,isCoarse:x}},PO=["idle","greeting","curious"],BO=(e,t,n)=>{const a=Pg(),s=Yt(0),l=Yt(0),u=Yt(0),f=Yt(0),d=Yt(0),h=Yt(0),m=Yt(0),g=Yt(0);return E.useEffect(()=>{let v=!1,x=0,w=0;const k=[],T=[],C=X=>new Promise(te=>{const U=window.setTimeout(te,X);k.push(U)}),A=(X,te,U=.45)=>{const ee=wj(X,te,{duration:U,ease:[.22,1,.36,1]});return T.push(ee),ee},j=()=>{A(h,0,.28),A(m,0,.28),A(s,0,.55),A(l,0,.55),A(u,0,.6),A(f,0,.55),A(d,0,.55)};if(a||t||n||!PO.includes(e))return j(),()=>T.forEach(X=>X.stop());const D=async()=>{A(h,-2.2,.25),await C(180),!v&&(A(l,-9,.55),A(f,-.5,.55),await C(650),!v&&(A(h,2,.3),await C(150),!v&&(A(l,7,.6),A(f,.4,.6),await C(600),!v&&(A(h,0,.28),await C(170),v||j()))))},R=async()=>{const X=Math.random()>.5?1:-1;A(h,X*2.4,.25),A(m,-.35,.25),await C(140),!v&&(A(l,X*10,.55),A(u,X*1.3,.6),await C(850),!v&&(A(h,0,.25),A(m,0,.25),await C(190),v||j()))},_=async()=>{const X=Math.random()>.5?1:-1;A(u,X*5.5,.55),A(m,-.35,.3),await C(700),v||j()},N=async()=>{const X=Math.random()>.45;A(m,X?-2:1.8,.24),await C(150),!v&&(A(s,X?-9:7,.55),A(d,X?-.4:.35,.55),await C(700),!v&&(A(m,0,.25),await C(170),v||j()))},L=async()=>{A(s,4,.3),A(d,.7,.3),await C(330),v||j()},W=async()=>{g.set(0),A(g,1,.7),await C(720),g.set(0)},F=()=>{w=window.setTimeout(async()=>{await W(),v||F()},8e3+Math.random()*8e3)},$=(X=!1)=>{x=window.setTimeout(async()=>{const te=Math.random();te<.25?await D():te<.47?await R():te<.65?await _():te<.8?await N():await L(),v||$()},(X?1e3:7e3)+Math.random()*(X?1200:9e3))};return $(!0),F(),()=>{v=!0,window.clearTimeout(x),window.clearTimeout(w),k.forEach(window.clearTimeout),T.forEach(X=>X.stop()),h.set(0),m.set(0),s.set(0),l.set(0),u.set(0),f.set(0),d.set(0),g.set(0)}},[h,m,s,l,u,f,d,n,t,a,g,e]),{headRotateX:s,headRotateY:l,headRotateZ:u,headX:f,headY:d,gazeX:h,gazeY:m,reflectionSweep:g}},IO=K(fe.div)`
  position: relative; width: ${({$size:e})=>`${e}px`}; height: ${({$size:e})=>`${e}px`};
  display: grid; place-items: center; flex: 0 0 auto; overflow: visible;
  filter: drop-shadow(0 9px 16px rgba(0,0,0,.52));
  svg { overflow: visible; }
`,eu=K(fe.div)`width:100%;height:100%;display:grid;place-items:center;transform-origin:50% 65%;`,Qa=(e,t,n)=>Math.min(Math.max(e,t),n),tu=e=>{const t=Math.abs(e);if(t<.1)return 0;const n=Qa((t-.1)/.9,0,1),a=n*n*(3-2*n);return Math.sign(e)*a},kx=e=>{const t=Math.abs(e);if(t<.035)return 0;const n=Qa((t-.035)/.615,0,1);return Math.sign(e)*n*n*(3-2*n)},P3=({state:e,size:t=64,pointer:n,trackingRef:a,decorative:s=!1,audioLevel:l=0,reduceMotion:u})=>{const f=Pg(),d=u??!!f,h=E.useId().replace(/:/g,""),m=Mm(),g=n??m,v=g,x=_O(e,g.isNear),[w,k]=E.useState(1),[T,C]=E.useState(null),[A,j]=E.useState(!1),[D,R]=E.useState(!1),_=BO(e,g.isNear,A||D),N=Yt(0),L=Kn(N,{stiffness:90,damping:24,mass:.9}),W=tt(L,[0,1],[1,1.018]),F=tt(L,[0,1],[.38,.8]);E.useEffect(()=>N.set(Qa(l,0,1)),[l,N]),E.useEffect(()=>{if(d||e==="sleeping"){k(1),C(null);return}let Ee=0,lt=0,dn=0;const Ca=()=>{Ee=window.setTimeout(()=>{k(.08),lt=window.setTimeout(()=>{k(1),Math.random()<.1?dn=window.setTimeout(()=>{k(.08),lt=window.setTimeout(()=>{k(1),Ca()},110)},160+Math.random()*60):Ca()},90+Math.random()*35)},3200+Math.random()*4300)};return Ca(),()=>[Ee,lt,dn].forEach(window.clearTimeout)},[d,e]),E.useEffect(()=>{if(d||g.isNear||!["idle","greeting","success"].includes(e))return;let Ee=0;const lt=window.setTimeout(()=>{C(Math.random()>.5?"left":"right"),Ee=window.setTimeout(()=>C(null),180)},25e3+Math.random()*25e3);return()=>{window.clearTimeout(lt),window.clearTimeout(Ee)}},[d,g.isNear,e]);const $=!["idle","curious","greeting","reading"].includes(e),X=e==="curious"||e==="listening"||g.isNear||A,te=["idle","greeting","answering","success","celebrating"].includes(e)&&!X,U=["thinking","typing","listening","speaking"].includes(e),ee=e==="sleeping"?.24:U?.72:te?.58:.42,O=U||X?.95:e==="error"?.46:.72,P=Kn(tt([g.x,x.gazeX,_.gazeX],([Ee,lt,dn])=>e==="thinking"?1.8:Qa(g.isNear&&!g.isCoarse&&!$?kx(Number(Ee))*4:Number(dn)||Number(lt)*2.5,-4,4)),{stiffness:390,damping:28,mass:.5}),B=Kn(tt([g.y,x.gazeY,_.gazeY],([Ee,lt,dn])=>e==="thinking"?-1.8:e==="reading"?1.4:Qa(g.isNear&&!g.isCoarse&&!$?kx(Number(Ee))*3:Number(dn)||Number(lt)*2.5,-3,3)),{stiffness:390,damping:28,mass:.5}),ne=Kn(tt([g.x,_.headX],([Ee,lt])=>d||$?0:g.isNear?tu(Number(Ee))*2.5:Number(lt)),{stiffness:100,damping:22,mass:1.08}),z=Kn(tt([g.y,_.headY],([Ee,lt])=>d||$?0:g.isNear?tu(Number(Ee))*2:Number(lt)),{stiffness:96,damping:22,mass:1.08}),Z=Kn(tt([g.y,_.headRotateX],([Ee,lt])=>d||$?0:g.isNear?tu(Number(Ee))*-28:Number(lt)),{stiffness:92,damping:21,mass:1.12}),oe=Kn(tt([g.x,_.headRotateY],([Ee,lt])=>d||$?0:g.isNear?tu(Number(Ee))*40:Number(lt)),{stiffness:92,damping:21,mass:1.12}),se=Kn(_.headRotateZ,{stiffness:90,damping:22,mass:1.1}),ce=tt(P,Ee=>Qa(Ee*.42,-1.5,1.5)),J=tt(B,Ee=>Qa(Ee*.32,-1,1)),me=tt(P,Ee=>Ee*.22),ve=tt(B,Ee=>Ee*.16),Ce=tt(P,Ee=>Ee*-.34),de=tt(B,Ee=>Ee*-.2),Se=tt(oe,Ee=>Ee/28),ze=tt(oe,[-40,0,40],[.9,1,1.07]),ot=tt(oe,[-40,0,40],[1.07,1,.9]),Bn=tt(oe,[-40,0,40],[O*.82,O,Math.min(1,O*1.08)]),xe=tt(oe,[-40,0,40],[Math.min(1,O*1.08),O,O*.82]),Re=tt(_.reflectionSweep,[0,1],[-18,78]),rt=tt(_.reflectionSweep,[0,.15,.75,1],[0,.14,.1,0]),Je="M38 62Q46 62 54 62",In="M66 62Q74 62 82 62",En=X||U?Je:e==="sleeping"||e==="error"?"M38 62Q46 66 54 62":"M38 65Q46 55 54 65",$n=X||U?In:e==="sleeping"||e==="error"?"M66 62Q74 66 82 62":"M66 65Q74 55 82 65";return b.jsx(IO,{ref:a??v.ref,$size:t,"aria-hidden":s||void 0,role:s?void 0:"img","aria-label":s?void 0:VO[e],"data-state":e,onPointerEnter:()=>j(!0),onPointerLeave:()=>{j(!1),R(!1)},onPointerDown:()=>R(!0),onPointerUp:()=>R(!1),animate:{scale:D?.95:1,y:A?-2:0},transition:{type:"spring",stiffness:245,damping:22},children:b.jsx(eu,{"data-emma-head":!0,style:{x:ne,y:z,rotateX:Z,rotateY:oe,rotateZ:se,transformPerspective:480,transformStyle:"preserve-3d"},children:b.jsx(eu,{animate:d?{y:0}:{y:e==="success"?[0,-2,0]:[0,-1.8,.8,0]},transition:{duration:e==="success"?.8:6.2,repeat:e==="success"?0:1/0,ease:"easeInOut"},children:b.jsx(eu,{style:{scale:e==="speaking"?W:void 0},animate:d?{scale:1}:{scaleX:[1,1.01,1],scaleY:[1,1.018,1]},transition:{duration:4.8,repeat:1/0,ease:"easeInOut"},children:b.jsx(eu,{animate:d?{rotate:0,scale:1}:{rotate:e==="error"?[-.7,.5,-.7]:[-.6,.8,-.6],scale:X?1.025:e==="success"?1.035:1},transition:{duration:e==="error"?4.2:9.4,repeat:1/0,ease:"easeInOut"},children:b.jsxs(fe.svg,{viewBox:"0 0 120 120",width:"100%",height:"100%","aria-hidden":"true",children:[b.jsxs("defs",{children:[b.jsxs("linearGradient",{id:`${h}-helmet`,x1:"18%",y1:"8%",x2:"88%",y2:"92%",children:[b.jsx("stop",{offset:"0%",stopColor:"#1b1d22"}),b.jsx("stop",{offset:"34%",stopColor:"#0d0e11"}),b.jsx("stop",{offset:"75%",stopColor:"#08090b"}),b.jsx("stop",{offset:"100%",stopColor:"#141009"})]}),b.jsxs("radialGradient",{id:`${h}-visor`,cx:"45%",cy:"24%",r:"78%",children:[b.jsx("stop",{offset:"0%",stopColor:"#111318"}),b.jsx("stop",{offset:"38%",stopColor:"#050609"}),b.jsx("stop",{offset:"100%",stopColor:"#010102"})]}),b.jsxs("linearGradient",{id:`${h}-gold`,x1:"10%",y1:"10%",x2:"90%",y2:"90%",children:[b.jsx("stop",{offset:"0%",stopColor:"#ffe29a"}),b.jsx("stop",{offset:"38%",stopColor:"#e6ad43"}),b.jsx("stop",{offset:"100%",stopColor:"#8e541b"})]}),b.jsxs("radialGradient",{id:`${h}-core`,cx:"50%",cy:"55%",r:"55%",children:[b.jsx("stop",{offset:"0%",stopColor:"#f0c45d",stopOpacity:".72"}),b.jsx("stop",{offset:"45%",stopColor:"#a66d22",stopOpacity:".3"}),b.jsx("stop",{offset:"100%",stopColor:"#7d481a",stopOpacity:"0"})]}),b.jsxs("linearGradient",{id:`${h}-orbit`,x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[b.jsx("stop",{offset:"0%",stopColor:"#8e541b",stopOpacity:".1"}),b.jsx("stop",{offset:"55%",stopColor:"#e6ad43"}),b.jsx("stop",{offset:"100%",stopColor:"#ffe29a"})]}),b.jsx("filter",{id:`${h}-blur`,x:"-50%",y:"-50%",width:"200%",height:"200%",children:b.jsx("feGaussianBlur",{stdDeviation:"4"})}),b.jsx("filter",{id:`${h}-eye`,x:"-80%",y:"-100%",width:"260%",height:"300%",children:b.jsx("feGaussianBlur",{stdDeviation:"2.2"})}),b.jsx("clipPath",{id:`${h}-clip`,children:b.jsx("path",{d:"M60 18C80 18 93 28 96 45L98 78C98 94 84 103 60 104C36 103 22 94 22 78L24 45C27 28 40 18 60 18Z"})})]}),b.jsx("ellipse",{cx:"60",cy:"105",rx:"31",ry:"6",fill:"rgba(0,0,0,.34)"}),b.jsx(Ml,{children:e==="thinking"&&!d?b.jsxs(fe.g,{initial:{opacity:0,scale:.82},animate:{opacity:1,scale:1},exit:{opacity:0,scale:1.08},transition:{duration:.32},style:{transformOrigin:"60px 60px"},children:[b.jsx(fe.ellipse,{cx:"60",cy:"61",rx:"51",ry:"37",fill:"none",stroke:`url(#${h}-orbit)`,opacity:".58",strokeWidth:"1.7",strokeLinecap:"round",strokeDasharray:"76 42",animate:{rotate:360},transition:{duration:3.7,repeat:1/0,ease:"linear"},style:{transformOrigin:"60px 61px"}}),b.jsx(fe.ellipse,{cx:"60",cy:"61",rx:"44",ry:"49",fill:"none",stroke:"rgba(230,173,67,.28)",strokeWidth:"1",strokeDasharray:"46 62",animate:{rotate:-360},transition:{duration:4.4,repeat:1/0,ease:"linear"},style:{transformOrigin:"60px 61px"}}),b.jsx("circle",{cx:"108",cy:"51",r:"2.1",fill:"#ffe29a"}),b.jsx("circle",{cx:"25",cy:"93",r:"1.5",fill:"#e6ad43"})]}):null}),b.jsxs(fe.g,{style:{opacity:e==="speaking"?F:Bn,scaleX:ze,transformOrigin:"25px 66px"},children:[b.jsx("path",{d:"M25 43C16 44 12 51 12 61V72C12 82 17 87 25 88Z",fill:"#08090b",stroke:`url(#${h}-gold)`,strokeWidth:"2.2"}),b.jsx(fe.rect,{x:"16",y:"54",width:"5",height:"23",rx:"2.5",fill:`url(#${h}-gold)`,animate:d?void 0:{opacity:[.72,.9,.72]},transition:{duration:7.3,repeat:1/0,ease:"easeInOut"}})]}),b.jsxs(fe.g,{style:{opacity:e==="speaking"?F:xe,scaleX:ot,transformOrigin:"95px 66px"},children:[b.jsx("path",{d:"M95 43C104 44 108 51 108 61V72C108 82 103 87 95 88Z",fill:"#08090b",stroke:`url(#${h}-gold)`,strokeWidth:"2.2"}),b.jsx(fe.rect,{x:"99",y:"54",width:"5",height:"23",rx:"2.5",fill:`url(#${h}-gold)`,animate:d?void 0:{opacity:[.68,.86,.68]},transition:{duration:8.9,repeat:1/0,ease:"easeInOut",delay:1.1}})]}),b.jsx("path",{d:"M60 18C80 18 93 28 96 45L98 78C98 94 84 103 60 104C36 103 22 94 22 78L24 45C27 28 40 18 60 18Z",fill:`url(#${h}-helmet)`,stroke:`url(#${h}-gold)`,strokeWidth:"1.45"}),b.jsxs("g",{clipPath:`url(#${h}-clip)`,children:[b.jsx(fe.ellipse,{cx:"43",cy:"80",rx:"26",ry:"22",fill:`url(#${h}-core)`,filter:`url(#${h}-blur)`,style:{x:Se},animate:d?{opacity:ee}:{y:[1,-2,1],opacity:[ee*.65,ee,ee*.65]},transition:{duration:U?6.5:9.2,repeat:1/0,ease:"easeInOut"}}),b.jsx(fe.ellipse,{cx:"79",cy:"47",rx:"19",ry:"17",fill:"#d99a37",opacity:".13",filter:`url(#${h}-blur)`,animate:d?void 0:{x:[2,-1,2],y:[-1,2,-1],opacity:[.08,.2,.08]},transition:{duration:10.7,repeat:1/0,ease:"easeInOut"}}),b.jsxs(fe.g,{style:{x:Ce,y:de},children:[b.jsx("path",{d:"M32 33C43 21 61 21 73 24C55 26 43 31 35 42Z",fill:"rgba(255,255,255,.12)"}),b.jsx("path",{d:"M38 27C49 21 65 21 77 25",fill:"none",stroke:"rgba(255,226,154,.2)",strokeWidth:"2",strokeLinecap:"round"})]})]}),b.jsxs(fe.g,{style:{x:me,y:ve},children:[b.jsx("rect",{x:"28",y:"40",width:"64",height:"45",rx:"20",fill:`url(#${h}-visor)`,stroke:"rgba(255,226,154,.24)",strokeWidth:"1.2"}),b.jsx(fe.path,{d:"M37 46C49 41 70 41 83 46",fill:"none",stroke:"rgba(255,255,255,.15)",strokeWidth:"2.1",strokeLinecap:"round",style:{x:Ce}}),b.jsx(fe.rect,{x:"30",y:"43",width:"8",height:"36",rx:"4",fill:"rgba(255,255,255,.12)",style:{x:Re,opacity:rt}})]}),b.jsx(fe.ellipse,{cx:"60",cy:"72",rx:"25",ry:"12",fill:"#a66d22",filter:`url(#${h}-blur)`,style:{opacity:e==="speaking"?F:ee*.25}}),b.jsxs(fe.g,{"data-emma-eyes":!0,style:{x:P,y:B},children:[b.jsx(fe.path,{d:En,animate:{d:En,strokeWidth:X||U?6.2:4.2},transition:{duration:.22,ease:"easeInOut"},fill:"none",stroke:"#f1bf57",strokeLinecap:"round",style:{scaleY:T==="left"?.06:w,transformOrigin:"46px 62px"}}),b.jsx(fe.path,{d:$n,animate:{d:$n,strokeWidth:X||U?6.2:4.2},transition:{duration:.22,ease:"easeInOut"},fill:"none",stroke:"#f1bf57",strokeLinecap:"round",style:{scaleY:T==="right"?.06:w,transformOrigin:"74px 62px"}}),b.jsx(fe.path,{d:En,animate:{d:En,opacity:X||U?.38:.28},transition:{duration:.22},fill:"none",stroke:"rgba(240,174,62,.5)",strokeWidth:"9",strokeLinecap:"round",filter:`url(#${h}-eye)`}),b.jsx(fe.path,{d:$n,animate:{d:$n,opacity:X||U?.38:.28},transition:{duration:.22},fill:"none",stroke:"rgba(240,174,62,.5)",strokeWidth:"9",strokeLinecap:"round",filter:`url(#${h}-eye)`}),b.jsx(fe.ellipse,{cx:"43",cy:"61",rx:"3.2",ry:"1.4",fill:"#ffe599",style:{x:ce,y:J},animate:{opacity:X||U?.9:0,scale:X||U?1:.65},transition:{duration:.18}}),b.jsx(fe.ellipse,{cx:"71",cy:"61",rx:"3.2",ry:"1.4",fill:"#ffe599",style:{x:ce,y:J},animate:{opacity:X||U?.9:0,scale:X||U?1:.65},transition:{duration:.18}})]}),e==="celebrating"&&!d?b.jsx(fe.g,{animate:{opacity:[0,1,0],scale:[.8,1.14,.8]},transition:{duration:1.2},style:{transformOrigin:"60px 60px"},children:b.jsx("path",{d:"M15 31h7M18.5 27.5v7M99 91h7M102.5 87.5v7",stroke:"#ffe29a",strokeWidth:"1.6",strokeLinecap:"round"})}):null]})})})})})})},$O=e=>{const[t,n]=E.useState("idle"),a=E.useRef(e.messageCount),s=E.useRef(e.isOpen),l=E.useRef(0);return E.useEffect(()=>{let u;const f=window.sessionStorage.getItem(xx)==="true";return e.isOpen&&!s.current&&!f&&(window.sessionStorage.setItem(xx,"true"),l.current=Date.now()+1200,n("greeting"),u=window.setTimeout(()=>n("idle"),1200)),s.current=e.isOpen,()=>{u&&window.clearTimeout(u)}},[e.isOpen]),E.useEffect(()=>{if(e.successRevision===0)return;l.current=Date.now()+1200,n("success");const u=window.setTimeout(()=>n("idle"),1200);return()=>window.clearTimeout(u)},[e.successRevision]),E.useEffect(()=>{if(!(Date.now()<l.current)){if(e.isThinking)n("thinking");else if(e.hasError){n("error");const u=window.setTimeout(()=>n("idle"),1050);return a.current=e.messageCount,()=>window.clearTimeout(u)}else if(e.composerFocused||e.composerHasValue)n("reading");else if(e.messageCount>a.current){n("answering");const u=window.setTimeout(()=>n("idle"),1100);return a.current=e.messageCount,()=>window.clearTimeout(u)}else e.pointerNear?n("curious"):n("idle");a.current=e.messageCount}},[e.composerFocused,e.composerHasValue,e.hasError,e.isThinking,e.messageCount,e.pointerNear]),t},UO="vs-assistant-open",jm="vs-assistant-messages",B3=["de","en","uk"],HO=.58,FO=.4,qO={de:[{id:"website",label:"Website erstellen",value:"Ich brauche eine neue Website.",intent:"service_info"},{id:"redesign",label:"Redesign",value:"Ich möchte meine bestehende Website überarbeiten.",intent:"service_info"},{id:"ads",label:"Ads",value:"Ich möchte mehr Anfragen über Ads erhalten.",intent:"service_info"},{id:"ai-chatbot",label:"AI-Chatbot",value:"Ich interessiere mich für einen AI-Chatbot.",intent:"service_info"},{id:"tracking",label:"Tracking",value:"Ich brauche ein sauberes Tracking-Setup.",intent:"service_info"},{id:"support",label:"Support",value:"Ich suche laufenden Support.",intent:"service_info"},{id:"booking",label:"Termin buchen",value:"Ich möchte einen Termin anfragen.",intent:"booking",action:"booking"},{id:"human",label:"Mit jemandem sprechen",value:"Ich möchte direkt mit jemandem sprechen.",intent:"handoff",action:"handoff"}],en:[{id:"website",label:"Website build",value:"I need a new website.",intent:"service_info"},{id:"redesign",label:"Redesign",value:"I want to improve my current website.",intent:"service_info"},{id:"ads",label:"Ads",value:"I want more leads from ads.",intent:"service_info"},{id:"ai-chatbot",label:"AI chatbot",value:"I am interested in an AI chatbot.",intent:"service_info"},{id:"tracking",label:"Tracking",value:"I need a clean tracking setup.",intent:"service_info"},{id:"support",label:"Support",value:"I am looking for ongoing support.",intent:"service_info"},{id:"booking",label:"Book a call",value:"I would like to request a call.",intent:"booking",action:"booking"},{id:"human",label:"Talk to a person",value:"I want to speak with someone directly.",intent:"handoff",action:"handoff"}],uk:[{id:"website",label:"Створити сайт",value:"Мені потрібен новий сайт.",intent:"service_info"},{id:"redesign",label:"Редизайн",value:"Я хочу оновити поточний сайт.",intent:"service_info"},{id:"ads",label:"Реклама",value:"Я хочу більше заявок з реклами.",intent:"service_info"},{id:"ai-chatbot",label:"AI-чатбот",value:"Мене цікавить AI-чатбот.",intent:"service_info"},{id:"tracking",label:"Трекінг",value:"Мені потрібен коректний трекінг.",intent:"service_info"},{id:"support",label:"Підтримка",value:"Я шукаю постійну підтримку.",intent:"service_info"},{id:"booking",label:"Запросити дзвінок",value:"Я хочу запросити дзвінок.",intent:"booking",action:"booking"},{id:"human",label:"Поговорити з людиною",value:"Я хочу одразу поговорити з людиною.",intent:"handoff",action:"handoff"}]},bl={de:{title:"AI Assistant",subtitle:"Ruhige Erstberatung, Lead-Erfassung und Terminwünsche in einem Ablauf.",onlineLabel:"DE erkannt",inputPlaceholder:"Fragen Sie nach Leistungen, Preisen, Timing oder Branchenbeispielen ...",sendLabel:"Senden",quickRepliesTitle:"Schnell starten",fallbackNotice:"Der Live-AI-Service ist gerade nicht erreichbar.",fallbackLine:"Ich antworte vorübergehend mit lokalem Wissensstand und leite Sie bei Bedarf direkt weiter.",humanHandoffTitle:"Menschliche Rückmeldung empfohlen",humanHandoffBody:"Wenn Sie möchten, kann ich Ihre Anfrage direkt als Lead oder Terminwunsch weitergeben.",humanHandoffCta:"Anfrage weitergeben",leadTitle:"Projektanfrage",leadIntro:"Damit wir sauber nachfassen können, brauche ich ein paar Basisdaten.",leadSubmit:"Lead senden",leadSuccess:"Vielen Dank. Die Anfrage wurde übergeben.",bookingTitle:"Terminwunsch",bookingIntro:"Bitte nennen Sie einen passenden Zeitraum. Wir prüfen den Wunsch und melden uns zurück.",bookingSubmit:"Terminwunsch senden",bookingSuccess:"Vielen Dank. Der Terminwunsch wurde erfasst.",typingLabel:"schreibt ...",fields:{name:"Name",email:"E-Mail",phone:"Telefon",businessType:"Unternehmensart",requestedService:"Gewünschte Leistung",need:"Kurz Ihr Bedarf",preferredDate:"Wunschtermin",preferredTime:"Uhrzeit",notes:"Zusätzliche Hinweise"},validation:{emailOrPhone:"Bitte E-Mail oder Telefon angeben.",required:"Bitte füllen Sie dieses Feld aus."},suggestions:{estimate:"Wenn Sie mir Branche, Leistung und groben Umfang nennen, kann ich eine grobe Ersteinschätzung geben.",handoff:"Wenn Sie möchten, leite ich die Anfrage direkt weiter.",booking:"Ich kann auch direkt einen Terminwunsch aufnehmen."},greeting:"Guten Tag. Ich kann Fragen zu Leistungen, Preisen, Zeitrahmen und typischen Einsatzfällen beantworten. Wenn etwas unklar ist, leite ich Sie direkt an einen Menschen weiter."},en:{title:"AI Assistant",subtitle:"Calm first-contact guidance, lead capture, and booking requests in one flow.",onlineLabel:"EN detected",inputPlaceholder:"Ask about services, pricing, timing, or niche examples ...",sendLabel:"Send",quickRepliesTitle:"Quick start",fallbackNotice:"The live AI service is currently unavailable.",fallbackLine:"I can still reply using the local knowledge base and offer a human follow-up when needed.",humanHandoffTitle:"Human follow-up recommended",humanHandoffBody:"To give you an accurate answer, I can forward your request to a specialist. Please leave your email or phone number, and we will get back to you.",humanHandoffCta:"Forward request",leadTitle:"Project enquiry",leadIntro:"To follow up properly, I need a few basics first.",leadSubmit:"Send lead",leadSuccess:"Thank you. The enquiry has been forwarded.",bookingTitle:"Booking request",bookingIntro:"Please share a suitable time. We will review the request and get back to you.",bookingSubmit:"Send booking request",bookingSuccess:"Thank you. The booking request has been captured.",typingLabel:"typing ...",fields:{name:"Name",email:"Email",phone:"Phone",businessType:"Business type",requestedService:"Requested service",need:"Short project need",preferredDate:"Preferred date",preferredTime:"Time",notes:"Additional notes"},validation:{emailOrPhone:"Please provide either an email or a phone number.",required:"Please fill in this field."},suggestions:{estimate:"If you share the business type, service, and rough scope, I can provide a rough early estimate.",handoff:"If you prefer, I can forward the request directly.",booking:"I can also capture a booking request right away."},greeting:"Hello. I can answer questions about services, pricing, timing, and typical use cases. If confidence is low, I will say that clearly and offer human follow-up."},uk:{title:"AI Assistant",subtitle:"Спокійний перший контакт, збір лідів і запитів на дзвінок в одному сценарії.",onlineLabel:"UK виявлено",inputPlaceholder:"Питайте про послуги, вартість, строки або приклади для ніші ...",sendLabel:"Надіслати",quickRepliesTitle:"Швидкий старт",fallbackNotice:"Живий AI-сервіс зараз недоступний.",fallbackLine:"Я можу тимчасово відповідати на основі локальної бази знань і запропонувати зв’язок із людиною.",humanHandoffTitle:"Рекомендовано відповідь людини",humanHandoffBody:"Якщо хочете, я можу одразу передати ваш запит як лід або запит на дзвінок.",humanHandoffCta:"Передати запит",leadTitle:"Запит по проєкту",leadIntro:"Щоб команда могла коректно відповісти, мені потрібні кілька базових деталей.",leadSubmit:"Надіслати лід",leadSuccess:"Дякую. Запит передано.",bookingTitle:"Запит на дзвінок",bookingIntro:"Вкажіть зручний час. Ми перевіримо запит і повернемося з відповіддю.",bookingSubmit:"Надіслати запит",bookingSuccess:"Дякую. Запит на дзвінок зафіксовано.",typingLabel:"друкує ...",fields:{name:"Ім’я",email:"E-mail",phone:"Телефон",businessType:"Тип бізнесу",requestedService:"Потрібна послуга",need:"Коротко про задачу",preferredDate:"Бажана дата",preferredTime:"Час",notes:"Додаткові деталі"},validation:{emailOrPhone:"Будь ласка, вкажіть e-mail або телефон.",required:"Будь ласка, заповніть це поле."},suggestions:{estimate:"Якщо дасте тип бізнесу, послугу й приблизний обсяг, я зможу дати грубу оцінку.",handoff:"За потреби я можу одразу передати запит людині.",booking:"Також я можу прийняти запит на дзвінок."},greeting:"Вітаю. Я можу відповісти на питання про послуги, ціни, строки та типові сценарії для ніш. Якщо впевненість низька, я скажу про це прямо й запропоную зв’язок із людиною."}},GO=[{id:"response-time",question:"Wie schnell antwortet der Assistent?",answer:"Der Assistent kann Anfragen rund um die Uhr vorsortieren, erste Fragen beantworten und Terminwünsche aufnehmen. Bei unklaren oder sensiblen Themen wird an einen Menschen übergeben.",intent:"service_info",keywords:["24/7","antwort","reagiert","wie schnell","verfügbar","verfuegbar"]},{id:"business-value",question:"Welchen Nutzen hat ein AI-Assistent für mein Unternehmen?",answer:"Ein guter AI-Assistent reduziert Reibung im Erstkontakt, beantwortet Standardfragen sofort, sammelt Leads strukturiert und sorgt dafür, dass weniger Anfragen verloren gehen.",intent:"service_info",keywords:["nutzen","vorteil","business value","warum","wofür","wofuer"]},{id:"platforms",question:"Welche Plattformen unterstützen Sie für Automatisierung?",answer:"In Phase 1 stehen meist Instagram DM, Facebook Messenger, WhatsApp Business, Telegram und Website-Chat im Fokus. In Phase 2 kommen Formulare, E-Mail-Routing, CRM, Google Sheets und Google Calendar Integrationen dazu.",intent:"service_info",keywords:["plattformen","instagram","messenger","whatsapp","telegram","website chat"]},{id:"languages",question:"Kann der Assistent auf Deutsch, Englisch oder Ukrainisch antworten?",answer:"Ja. Deutsch ist Standard, Englisch oder Ukrainisch können bei Bedarf ergänzt werden. Der genaue Sprachumfang hängt vom Setup und der Wissensbasis ab.",intent:"service_info",keywords:["deutsch","englisch","ukrainisch","sprache","mehrsprachig"]},{id:"calendar-map",question:"Kann man eine Karte oder einen Kalender in die Website einbinden?",answer:"Ja. Karten, Buchungs-Widgets und Kalender lassen sich meist per Embed, Widget oder API integrieren, je nach Tool und gewünschter Logik.",intent:"service_info",keywords:["karte","kalender","buchungs widget","embed","google maps","calendly"]},{id:"lead-capture",question:"Kann der Bot Leads automatisch erfassen?",answer:"Ja. Der Assistent kann einige Qualifizierungsfragen stellen, die Anfrage strukturiert erfassen und an E-Mail, CRM, Google Sheets oder einen Buchungsablauf übergeben.",intent:"lead_capture",keywords:["leads erfassen","lead capture","anfrage automatisch","crm","google sheets"]},{id:"website-editing",question:"Kann ich Inhalte später selbst bearbeiten?",answer:"In der Regel ja. Das hängt vom Projektaufbau ab, aber typische Bereiche für Texte, Bilder und häufige Updates lassen sich meist so vorbereiten, dass Sie später nicht für jede Kleinigkeit abhängig sind.",intent:"service_info",keywords:["inhalte bearbeiten","texte ändern","cms","selbst pflegen","website verwalten"]},{id:"mobile-friendly",question:"Ist die Website für Mobilgeräte optimiert?",answer:"Ja. Eine Website sollte sauber auf Smartphone, Tablet und Desktop funktionieren, damit Kontakt- oder Buchungswege auf allen Geräten klar bleiben.",intent:"service_info",keywords:["mobil","handy","responsive","mobile friendly","tablet"]},{id:"seo",question:"Ist SEO enthalten?",answer:"Die technischen und strukturellen SEO-Grundlagen können enthalten sein, etwa saubere Seitenstruktur, Metadaten, Performance-Basis und indexierbarer Content. Größere SEO-Arbeit hängt meist vom Umfang ab.",intent:"service_info",keywords:["seo","google ranking","metadaten","suchmaschinenoptimierung"]},{id:"hosting-domain",question:"Helfen Sie bei Hosting und Domain?",answer:"Ja, das kann in der Regel mitbetreut werden. Der genaue Umfang hängt davon ab, ob eine neue Domain, ein Umzug, E-Mail-Setup oder laufende Wartung gebraucht wird.",intent:"service_info",keywords:["hosting","domain","dns","server","umzug","migration"]},{id:"dsgvo",question:"Wird die Website DSGVO-freundlich aufgebaut?",answer:"Ein DSGVO-bewusstes technisches Setup ist möglich, aber rechtlich verbindliche Bewertungen sollten bei sensiblen Fällen mit einem qualifizierten Spezialisten abgestimmt werden.",intent:"handoff",keywords:["dsgvo","gdpr","datenschutz","privacy","compliance"]},{id:"handoff",question:"Was passiert bei Unsicherheit?",answer:"Wenn die Sicherheit niedrig ist oder wichtige Informationen fehlen, sagt der Assistent das offen und bietet eine direkte Weiterleitung an einen Menschen an.",intent:"handoff",keywords:["unsicher","mensch","mitarbeiter","weiterleiten","eskalation","handoff"]},{id:"estimate",question:"Kann der Assistent ein Angebot machen?",answer:"Er kann nur eine grobe Ersteinschätzung geben. Für eine belastbare Kalkulation werden Unternehmensart, gewünschte Leistung und der konkrete Bedarf benötigt.",intent:"pricing",keywords:["angebot","kostenvoranschlag","preis","schätzung","schaetzung"]},{id:"booking",question:"Kann der Assistent Termine anfragen?",answer:"Ja. Der Assistent kann einen Terminwunsch aufnehmen, die gewünschten Daten prüfen und eine strukturierte Anfrage an Ihr Team weitergeben.",intent:"booking",keywords:["termin","call","buchen","meeting","erstgespräch","erstgespraech"]}],WO=[{id:"response-time",question:"How quickly does the assistant respond?",answer:"The assistant can sort enquiries around the clock, answer standard questions, and capture booking requests. If something is unclear or sensitive, it should hand the conversation to a human.",intent:"service_info",keywords:["24/7","reply","respond","response time","available","speed"]},{id:"business-value",question:"What is the business value of an AI assistant?",answer:"A strong AI assistant reduces friction in first contact, answers routine questions immediately, captures leads in a structured way, and helps prevent missed enquiries.",intent:"service_info",keywords:["value","benefit","why","business value","advantage"]},{id:"platforms",question:"Which platforms do you support for automation?",answer:"Phase 1 usually covers Instagram DM, Facebook Messenger, WhatsApp Business, Telegram, and website chat. Phase 2 can include forms, email routing, CRM, Google Sheets, and Google Calendar integrations.",intent:"service_info",keywords:["platforms","instagram","messenger","whatsapp","telegram","website chat"]},{id:"languages",question:"Can the assistant reply in German, English, or Ukrainian?",answer:"Yes. German is standard, and English or Ukrainian can be added when needed. The exact language setup depends on the bot scope and knowledge base.",intent:"service_info",keywords:["german","english","ukrainian","language","multilingual","speak german"]},{id:"calendar-map",question:"Can you connect a map or calendar to the website?",answer:"Yes. Maps, booking widgets, and calendars can usually be integrated through embeds, widgets, or APIs depending on the tool and the required logic.",intent:"service_info",keywords:["map","calendar","booking widget","embed","google maps","calendly"]},{id:"lead-capture",question:"Can the bot collect leads automatically?",answer:"Yes. The assistant can ask a few qualifying questions, capture the enquiry in a structured format, and pass it into email, CRM, Google Sheets, or a booking flow.",intent:"lead_capture",keywords:["collect leads","lead capture","automatic leads","structured enquiry","crm"]},{id:"website-editing",question:"Can I edit the website content myself later?",answer:"Usually yes. That depends on the project setup, but content areas can normally be prepared so text, images, and common updates stay manageable after launch.",intent:"service_info",keywords:["edit content","change text","cms","manage website","update content yourself"]},{id:"mobile-friendly",question:"Will the website be mobile-friendly?",answer:"Yes. A website should be built to work cleanly on mobile, tablet, and desktop so the path to contact or booking stays clear across devices.",intent:"service_info",keywords:["mobile","phone","responsive","mobile friendly","tablet"]},{id:"seo",question:"Is SEO included?",answer:"Basic SEO foundations can be included, such as clean structure, metadata, performance basics, and indexable content setup. Larger SEO work usually depends on the project scope.",intent:"service_info",keywords:["seo","google ranking","metadata","search engine optimization"]},{id:"hosting-domain",question:"Do you help with hosting and domains?",answer:"Yes, that can usually be supported as part of the setup. The exact scope depends on whether you need a new domain, hosting migration, email setup, or ongoing maintenance.",intent:"service_info",keywords:["hosting","host","domain","dns","server","migration"]},{id:"dsgvo",question:"Will the website be DSGVO-friendly?",answer:"A DSGVO-conscious setup can be prepared on the technical side, but legally binding assessments should be checked with a qualified specialist when the case is sensitive.",intent:"handoff",keywords:["dsgvo","gdpr","datenschutz","privacy","compliance"]},{id:"handoff",question:"What happens when confidence is low?",answer:"When confidence is low or important information is missing, the assistant should say that clearly and offer direct human follow-up.",intent:"handoff",keywords:["uncertain","human","handoff","follow-up","escalate"]},{id:"estimate",question:"Can the assistant provide pricing?",answer:"It should only give a rough early estimate. For anything more precise, it needs the business type, requested service, and enough project context.",intent:"pricing",keywords:["price","pricing","quote","estimate","cost"]},{id:"booking",question:"Can the assistant handle booking requests?",answer:"Yes. It can capture a booking request, validate the preferred slot rules, and pass a structured request to the team.",intent:"booking",keywords:["book","booking","call","meeting","appointment"]}],KO=[{id:"response-time",question:"Наскільки швидко відповідає асистент?",answer:"Асистент може працювати 24/7, відсівати первинні запити, відповідати на стандартні питання та приймати побажання щодо дзвінка. Якщо тема чутлива або неясна, діалог передається людині.",intent:"service_info",keywords:["24/7","швидко","відповідає","доступний","реакція"]},{id:"business-value",question:"Яка бізнес-користь від AI-асистента?",answer:"Якісний AI-асистент зменшує втрати на першому контакті, одразу відповідає на типові питання, структуровано збирає ліди й допомагає не втрачати звернення.",intent:"service_info",keywords:["користь","цінність","навіщо","перевага","вигода"]},{id:"platforms",question:"Які платформи ви підтримуєте для автоматизації?",answer:"У фазі 1 основний фокус зазвичай на Instagram DM, Facebook Messenger, WhatsApp Business, Telegram і website chat. У фазі 2 можна додавати форми, email routing, CRM, Google Sheets і Google Calendar інтеграції.",intent:"service_info",keywords:["платформи","instagram","messenger","whatsapp","telegram","website chat"]},{id:"languages",question:"Чи може асистент відповідати німецькою, англійською або українською?",answer:"Так. Німецька може бути основною мовою, а англійська чи українська додаються за потреби. Точний мовний набір залежить від сценарію та бази знань.",intent:"service_info",keywords:["німецькою","англійською","українською","мова","мови","мультимовність"]},{id:"calendar-map",question:"Чи можна підключити карту або календар на сайт?",answer:"Так. Карту, booking-віджет або календар зазвичай можна інтегрувати через embed, widget або API залежно від сервісу й потрібної логіки.",intent:"service_info",keywords:["карта","мапа","календар","booking widget","embed","google maps","calendly"]},{id:"lead-capture",question:"Чи може бот автоматично збирати заявки?",answer:"Так. Асистент може поставити кілька кваліфікаційних питань, зібрати звернення в структурованому вигляді та передати його в email, CRM, Google Sheets або booking flow.",intent:"lead_capture",keywords:["збирати заявки","збір лідів","автоматично","crm","google sheets"]},{id:"website-editing",question:"Чи можна потім самостійно редагувати контент?",answer:"Зазвичай так. Це залежить від формату проєкту, але тексти, зображення й типові оновлення зазвичай можна підготувати так, щоб ви не залежали від розробника для кожної дрібниці.",intent:"service_info",keywords:["редагувати контент","змінювати текст","cms","самостійно редагувати","оновлювати сайт"]},{id:"mobile-friendly",question:"Чи буде сайт адаптований під телефон?",answer:"Так. Сайт має коректно працювати на телефоні, планшеті й десктопі, щоб шлях до контакту або бронювання був зручним на всіх пристроях.",intent:"service_info",keywords:["телефон","мобільний","адаптивний","responsive","планшет"]},{id:"seo",question:"Чи входить SEO?",answer:"Базові SEO-основи можна закласти в проєкт: структура сторінок, метадані, технічна чистота, швидкість і підготовка контенту до індексації. Ширший SEO-обсяг залежить від задачі.",intent:"service_info",keywords:["seo","ранжування","google","метадані","пошукова оптимізація"]},{id:"hosting-domain",question:"Чи допомагаєте з hosting і доменом?",answer:"Так, зазвичай із цим теж можна допомогти. Точний обсяг залежить від того, чи потрібен новий домен, перенос hosting, email setup або подальша підтримка.",intent:"service_info",keywords:["hosting","домен","dns","сервер","перенесення","міграція"]},{id:"dsgvo",question:"Чи сайт буде DSGVO-friendly?",answer:"Технічно можна підготувати DSGVO-conscious setup, але якщо питання має юридичний підтекст, фінальну оцінку краще погоджувати зі спеціалістом.",intent:"handoff",keywords:["dsgvo","gdpr","datenschutz","privacy","compliance"]},{id:"handoff",question:"Що відбувається, коли впевненість низька?",answer:"Коли впевненість низька або бракує важливої інформації, асистент має сказати про це прямо й запропонувати зв’язок із людиною.",intent:"handoff",keywords:["невпевнено","людина","передати","handoff","ескалація"]},{id:"estimate",question:"Чи може асистент дати оцінку вартості?",answer:"Лише приблизну початкову оцінку. Для точнішої рамки потрібні тип бізнесу, потрібна послуга та достатній контекст по задачі.",intent:"pricing",keywords:["ціна","вартість","оцінка","кошторис","прайс"]},{id:"booking",question:"Чи може асистент приймати запит на дзвінок?",answer:"Так. Він може зібрати запит на дзвінок, перевірити базові правила по слотах і передати структурований запит команді.",intent:"booking",keywords:["бронювання","дзвінок","зустріч","слот","запис"]}],YO=[{id:"auto-werkstatt",title:"Auto Werkstatt",summary:"Klar strukturierte Leistungen, schnelle Kontaktwege und Hinweise zu Diagnose, Service oder Terminwunsch.",businessValue:"Hilft, Service-Anfragen schneller zu sortieren und aus Website-Besuchern konkrete Werkstattkontakte zu machen.",examples:["Inspektionsanfrage","Unfallschaden","Bremsen-Service","Terminwunsch für Diagnose"],recommendedServices:["website","ads","tracking","ai-chatbot"],keywords:["werkstatt","auto","kfz","diagnose","inspektion"]},{id:"shk",title:"SHK",summary:"Geeignet für Heizungs-, Sanitär- und Klimatechnik mit häufigen Fragen zu Leistungen, Regionen und Erstkontakt.",businessValue:"Reduziert Rückfragen, hilft bei regionaler Qualifizierung und bringt Struktur in Angebotsanfragen.",examples:["Wärmepumpe","Badsanierung","Notdienst","Sanitär-Anfrage"],recommendedServices:["website","tracking","support","ai-chatbot"],keywords:["shk","sanitär","sanitaer","heizung","wärmepumpe","waermepumpe"]},{id:"beauty",title:"Beauty",summary:"Passt für Studios mit Fokus auf Leistungen, Vertrauen, Bewertungen, Terminwunsch und wiederkehrende Anfragen.",businessValue:"Stärkt den ersten Eindruck und verkürzt den Weg von Interesse zu Terminwunsch.",examples:["Kosmetikstudio","Lashes","Hautpflege","Dauerhafte Haarentfernung"],recommendedServices:["website","support","ads","ai-chatbot"],keywords:["beauty","kosmetik","lashes","studio","hautpflege"]},{id:"praxis",title:"Praxis",summary:"Hilfreich für klare Leistungsdarstellung, häufige Patientenfragen und geordnete Kontaktaufnahme.",businessValue:"Entlastet den Erstkontakt, erklärt Abläufe ruhiger und unterstützt saubere Termin- oder Anfragewege.",examples:["Erstgespräch","Leistungsspektrum","Anfahrt","Kontaktanfrage"],recommendedServices:["website","tracking","support","ai-chatbot"],keywords:["praxis","arzt","patient","sprechstunde","behandlung"]}],XO=[{id:"auto-werkstatt",title:"Auto workshop",summary:"Well-structured services, fast contact paths, and clear answers around diagnostics, repairs, or booking requests.",businessValue:"Helps sort service enquiries faster and turns website visitors into concrete workshop leads.",examples:["Inspection request","Accident repair","Brake service","Diagnostic booking request"],recommendedServices:["website","ads","tracking","ai-chatbot"],keywords:["workshop","auto","garage","diagnostic","inspection","repair"]},{id:"shk",title:"SHK",summary:"A good fit for heating, plumbing, and climate businesses with recurring questions about services, coverage areas, and first contact.",businessValue:"Reduces repetitive questions, qualifies local demand, and adds structure to quote requests.",examples:["Heat pump","Bathroom renovation","Emergency callout","Plumbing request"],recommendedServices:["website","tracking","support","ai-chatbot"],keywords:["plumbing","heating","hvac","heat pump","bathroom"]},{id:"beauty",title:"Beauty",summary:"Strong for studios that depend on service presentation, trust, reviews, booking intent, and repeat demand.",businessValue:"Improves the first impression and shortens the path from interest to booking request.",examples:["Beauty studio","Lashes","Skincare","Laser hair removal"],recommendedServices:["website","support","ads","ai-chatbot"],keywords:["beauty","studio","lashes","skincare","salon"]},{id:"praxis",title:"Practice",summary:"Useful for clear service presentation, common patient questions, and structured first contact.",businessValue:"Takes pressure off the first touchpoint, explains processes calmly, and supports clear enquiry or appointment paths.",examples:["Intro appointment","Service overview","Directions","Contact request"],recommendedServices:["website","tracking","support","ai-chatbot"],keywords:["practice","clinic","patient","doctor","appointment"]}],ZO=[{id:"auto-werkstatt",title:"Авто майстерня",summary:"Чіткі послуги, швидкі контактні шляхи й зрозумілі відповіді щодо діагностики, ремонту чи запиту на запис.",businessValue:"Допомагає швидше сортувати сервісні звернення й переводити відвідувачів сайту в реальні контакти майстерні.",examples:["Запит на огляд","Пошкодження після ДТП","Сервіс гальм","Запис на діагностику"],recommendedServices:["website","ads","tracking","ai-chatbot"],keywords:["майстерня","авто","сто","діагностика","ремонт"]},{id:"shk",title:"SHK",summary:"Підійде для опалення, сантехніки та кліматичних систем із частими питаннями про послуги, регіони та перший контакт.",businessValue:"Зменшує повторювані питання, краще кваліфікує локальний попит і додає структуру в запити на прорахунок.",examples:["Тепловий насос","Ремонт ванної","Аварійний виїзд","Сантехнічний запит"],recommendedServices:["website","tracking","support","ai-chatbot"],keywords:["сантехніка","опалення","hvac","тепловий насос","ванна"]},{id:"beauty",title:"Beauty",summary:"Добре працює для студій, де важливі презентація послуг, довіра, відгуки та намір записатися.",businessValue:"Підсилює перше враження й скорочує шлях від інтересу до запиту на запис.",examples:["Косметологія","Леші","Догляд за шкірою","Лазерна епіляція"],recommendedServices:["website","support","ads","ai-chatbot"],keywords:["beauty","студія","косметологія","догляд","салон"]},{id:"praxis",title:"Практика",summary:"Корисно для зрозумілого опису послуг, частих запитань пацієнтів і структурованого першого контакту.",businessValue:"Знімає навантаження з першої точки контакту, спокійно пояснює процес і підтримує чіткий шлях до звернення або запису.",examples:["Перший прийом","Опис послуг","Як дістатися","Контактний запит"],recommendedServices:["website","tracking","support","ai-chatbot"],keywords:["практика","клініка","пацієнт","лікар","прийом"]}],le={starter:{name:"START",priceFrom:269,rangeFrom:269,rangeTo:269,supportMonthly:16,supportYearly:192,websiteAboMonthly:29,websiteAboSetup:149,websiteAboChangeMinutes:15},business:{name:"PLUS",priceFrom:469,rangeFrom:469,rangeTo:469,supportMonthly:33,supportYearly:396,websiteAboMonthly:59,websiteAboSetup:69,websiteAboChangeMinutes:30},pro:{name:"BUSINESS",priceFrom:769,rangeFrom:769,rangeTo:769,supportMonthly:59,supportYearly:708,websiteAboMonthly:85,websiteAboSetup:149,websiteAboChangeMinutes:60}},Au=12,jt={basic:{name:"Short AI Jingle",price:35,durationSeconds:15,revisions:1},standard:{name:"Business Promo Song",price:79,durationSeconds:30,revisions:2},premium:{name:"Full Brand Music Pack",price:149,durationSeconds:45,revisions:3}},$t={baseByDuration:{15:jt.basic.price,30:jt.standard.price,45:jt.premium.price,custom:jt.premium.price},additional15Seconds:30,extraRevision:15,additionalLanguageVersion:35,socialMediaCut:25,expressDelivery:30},ht={launchMin:le.starter.priceFrom,launchMax:le.pro.priceFrom,launchTiers:[le.starter.priceFrom,le.business.priceFrom,le.pro.priceFrom],launchScale:.29,starterSupportMonthly:le.starter.supportMonthly,businessSupportMonthly:le.business.supportMonthly,proSupportMonthly:le.pro.supportMonthly},Qt=e=>{const t=le[e];return{from:t.rangeFrom,to:t.rangeTo}},QO=e=>{const t=le.starter,n=le.business,a=le.pro,s=jt;return e==="uk"?[`Пакети: START ${t.priceFrom} EUR, PLUS ${n.priceFrom} EUR, BUSINESS ${a.priceFrom} EUR (створення сайту).`,`Configurator після вибору параметрів показує стартовий діапазон EUR ${ht.launchMin}-${ht.launchMax}.`,`Окрема підтримка: ${t.supportMonthly}/${n.supportMonthly}/${a.supportMonthly} EUR/міс. Website-Abo: ${t.websiteAboMonthly}/${n.websiteAboMonthly}/${a.websiteAboMonthly} EUR/міс. плюс запуск ${t.websiteAboSetup}/${n.websiteAboSetup}/${a.websiteAboSetup} EUR; мінімум ${Au} місяців.`].join(" "):e==="en"?[`Website purchase: START EUR ${t.priceFrom}, PLUS EUR ${n.priceFrom}, BUSINESS EUR ${a.priceFrom}.`,`After selecting project parameters, the Configurator shows a launch range of EUR ${ht.launchMin}-${ht.launchMax}.`,`Optional maintenance: EUR ${t.supportMonthly}/${n.supportMonthly}/${a.supportMonthly} per month. Website subscription: EUR ${t.websiteAboMonthly}/${n.websiteAboMonthly}/${a.websiteAboMonthly} per month plus setup EUR ${t.websiteAboSetup}/${n.websiteAboSetup}/${a.websiteAboSetup}; minimum ${Au} months.`,`AI Songs & Jingles packages: Short AI Jingle EUR ${s.basic.price}, Business Promo Song EUR ${s.standard.price}, Full Brand Music Pack EUR ${s.premium.price}. Extras: additional 15 seconds EUR ${$t.additional15Seconds}, extra revision EUR ${$t.extraRevision}, additional language version EUR ${$t.additionalLanguageVersion}, social media cut EUR ${$t.socialMediaCut}, express delivery EUR ${$t.expressDelivery}.`].join(" "):[`Website-Kauf: START EUR ${t.priceFrom}, PLUS EUR ${n.priceFrom}, BUSINESS EUR ${a.priceFrom}.`,`Nach Auswahl der Projektparameter zeigt der Configurator einen Startbereich von EUR ${ht.launchMin}-${ht.launchMax}.`,`Optionale Pflege: ${t.supportMonthly}/${n.supportMonthly}/${a.supportMonthly} EUR/Monat. Website-Abo: ${t.websiteAboMonthly}/${n.websiteAboMonthly}/${a.websiteAboMonthly} EUR/Monat zzgl. Einrichtung ${t.websiteAboSetup}/${n.websiteAboSetup}/${a.websiteAboSetup} EUR; Mindestlaufzeit ${Au} Monate.`,`KI-Songs & Jingles Pakete: Short AI Jingle EUR ${s.basic.price}, Business Promo Song EUR ${s.standard.price}, Full Brand Music Pack EUR ${s.premium.price}. Extras: weitere 15 Sekunden EUR ${$t.additional15Seconds}, Extra-Revision EUR ${$t.extraRevision}, zusaetzliche Sprachversion EUR ${$t.additionalLanguageVersion}, Social-Media-Cut EUR ${$t.socialMediaCut}, Express-Lieferung EUR ${$t.expressDelivery}.`].join(" ")},JO=[{id:"website",title:"Website erstellen",shortDescription:"Eine klare, schnelle Website mit Fokus auf Anfragen, Vertrauen und messbare Kontaktpunkte.",businessValue:"Ideal, wenn Ihr Unternehmen online professionell wirken und regelmäßig qualifizierte Anfragen erhalten soll.",pricingFrom:`ab EUR ${le.starter.priceFrom}`,pricingNumericFrom:le.starter.priceFrom,pricingModel:"one_time",estimateRange:Qt("starter"),timeline:"ca. 2 bis 4 Wochen",estimateHint:`Auf der Pricing-Seite liegt Starter meist bei EUR ${le.starter.rangeFrom}-${le.starter.rangeTo}; mit mehr Umfang passt Business ab EUR ${le.business.priceFrom}. Der Configurator zeigt nach Auswahl der Parameter EUR ${ht.launchMin}-${ht.launchMax}.`,keywords:["website","webseite","homepage","seite","neu","erstellen","landingpage"]},{id:"redesign",title:"Redesign",shortDescription:"Ein Relaunch für bestehende Websites mit besserer Struktur, stärkerem Vertrauen und klareren Conversion-Pfaden.",businessValue:"Sinnvoll, wenn bereits Traffic vorhanden ist, die Seite aber veraltet wirkt oder zu wenig Anfragen erzeugt.",pricingFrom:`ab EUR ${le.business.priceFrom}`,pricingNumericFrom:le.business.priceFrom,pricingModel:"one_time",estimateRange:Qt("business"),timeline:"ca. 1 bis 3 Wochen",estimateHint:`Der Umfang hängt vor allem davon ab, wie viele Seiten, Inhalte und technische Altlasten übernommen werden sollen. Der Business-Rahmen auf der Pricing-Seite liegt meist bei EUR ${le.business.rangeFrom}-${le.business.rangeTo}.`,keywords:["redesign","relaunch","überarbeiten","ueberarbeiten","modernisieren"]},{id:"ads",title:"Ads",shortDescription:"Google Ads, Meta Ads oder lokale Kampagnen mit sauberem Tracking und Fokus auf qualifizierte Leads.",businessValue:"Gut geeignet, wenn planbare Nachfrage aufgebaut oder ein bestehender Funnel beschleunigt werden soll.",pricingFrom:`ab EUR ${le.pro.priceFrom} plus Werbebudget`,pricingNumericFrom:le.pro.priceFrom,pricingModel:"one_time",estimateRange:Qt("pro"),timeline:"Setup meist innerhalb von 5 bis 10 Werktagen",estimateHint:`Für Ads braucht es neben dem Setup auch ein passendes Werbebudget und saubere Conversion-Ziele. Auf der Pricing-Seite ist Ads im Pro-Paket ab EUR ${le.pro.priceFrom} enthalten.`,keywords:["ads","werbung","google ads","meta ads","kampagne","kampagnen"]},{id:"ai-chatbot",title:"AI-Chatbot",shortDescription:"Ein KI-Assistent für Website-Fragen, Lead-Qualifizierung, Terminwünsche und erste Projektanfragen.",businessValue:"Besonders sinnvoll, wenn Interessenten auch außerhalb der Bürozeiten schnell Antworten und einen klaren nächsten Schritt erhalten sollen.",pricingFrom:`ab EUR ${le.pro.priceFrom}`,pricingNumericFrom:le.pro.priceFrom,pricingModel:"one_time",estimateRange:Qt("pro"),timeline:"ca. 2 bis 5 Wochen",estimateHint:`Der Rahmen hängt davon ab, wie viel Wissensbasis, Lead-Logik, Mehrsprachigkeit und Übergabe eingebaut werden soll. Auf der Pricing-Seite ist KI-Lead-Qualifizierung im Pro-Paket ab EUR ${le.pro.priceFrom} enthalten.`,keywords:["ai","ki","chatbot","assistant","assistent","automatisierung"]},{id:"ai-music",title:"KI-Songs & Jingles",shortDescription:"Individuelle KI-generierte Songs, Werbejingles und Markenmusik fuer Unternehmen, Social Media und Werbung.",businessValue:"Sinnvoll fuer kleine Unternehmen, Startups, Creator und lokale Anbieter, die in Ads, Reels, Videos oder Kampagnen einpraegsamer klingen wollen.",pricingFrom:`ab EUR ${jt.basic.price}`,pricingNumericFrom:jt.basic.price,pricingModel:"one_time",estimateRange:{from:jt.basic.price,to:jt.premium.price},timeline:"meist wenige Werktage je nach Stil und Revisionen",estimateHint:`Pakete: Short AI Jingle EUR ${jt.basic.price}, Business Promo Song EUR ${jt.standard.price}, Full Brand Music Pack EUR ${jt.premium.price}. Extras gibt es fuer laengere Dauer, Extra-Revisionen, Sprachversionen, Social Cuts und Express-Lieferung.`,keywords:["ki musik","ai musik","ki song","song","songs","jingle","jingles","werbejingle","markenmusik","brand music","brand anthem","promo song","tiktok musik","instagram musik"]},{id:"tracking",title:"Tracking",shortDescription:"Sauberes Event-Tracking für Formulare, Anrufe, Buchungen und Kampagnen-Auswertung.",businessValue:"Wichtig, wenn Entscheidungen nicht mehr auf Bauchgefühl, sondern auf klaren Daten basieren sollen.",pricingFrom:`ab EUR ${le.starter.priceFrom}`,pricingNumericFrom:le.starter.priceFrom,pricingModel:"one_time",estimateRange:Qt("starter"),timeline:"ca. 3 bis 7 Werktage",estimateHint:`Basis-Tracking ist im Starter-Paket ab EUR ${le.starter.priceFrom} enthalten; CRM- oder Marketing-Dashboards liegen eher bei Business oder Pro.`,keywords:["tracking","analytics","ga4","pixel","messung","events"]},{id:"support",title:"Support",shortDescription:"Laufende Betreuung für kleine Änderungen, technische Pflege, Monitoring und Priorisierung.",businessValue:"Gut, wenn die Website nicht stillstehen soll und Updates zuverlässig umgesetzt werden sollen.",pricingFrom:`ab EUR ${le.starter.supportMonthly}/Monat`,pricingNumericFrom:le.starter.supportMonthly,pricingModel:"monthly",estimateRange:{from:le.starter.supportMonthly,to:le.pro.supportMonthly},timeline:"laufend",estimateHint:`Der passende Support-Tarif richtet sich danach, wie häufig Inhalte, Kampagnen oder technische Themen anfallen: Starter EUR ${le.starter.supportMonthly}/Monat, Business EUR ${le.business.supportMonthly}/Monat, Pro EUR ${le.pro.supportMonthly}/Monat.`,keywords:["support","betreuung","wartung","pflege","hilfe"]}],eL=[{id:"website",title:"Website build",shortDescription:"A clear, fast website focused on trust, lead generation, and measurable contact points.",businessValue:"Best for businesses that want a stronger online presence and a steady flow of qualified enquiries.",pricingFrom:`from EUR ${le.starter.priceFrom}`,pricingNumericFrom:le.starter.priceFrom,pricingModel:"one_time",estimateRange:Qt("starter"),timeline:"about 2 to 4 weeks",estimateHint:`On the Pricing page, Starter is usually EUR ${le.starter.rangeFrom}-${le.starter.rangeTo}; for more scope, Business starts from EUR ${le.business.priceFrom}. After choosing parameters, the Configurator shows EUR ${ht.launchMin}-${ht.launchMax}.`,keywords:["website","web","homepage","landing page","new site","build"]},{id:"redesign",title:"Redesign",shortDescription:"A relaunch for existing websites with better structure, stronger trust signals, and clearer conversion paths.",businessValue:"Useful when traffic already exists, but the current website looks dated or converts too weakly.",pricingFrom:`from EUR ${le.business.priceFrom}`,pricingNumericFrom:le.business.priceFrom,pricingModel:"one_time",estimateRange:Qt("business"),timeline:"about 1 to 3 weeks",estimateHint:`The effort mainly depends on how many pages, assets, and technical issues need to be carried over. The Business range on the Pricing page is usually EUR ${le.business.rangeFrom}-${le.business.rangeTo}.`,keywords:["redesign","relaunch","refresh","improve website","modernize"]},{id:"ads",title:"Ads",shortDescription:"Google Ads, Meta Ads, or local campaigns with clean tracking and a focus on qualified leads.",businessValue:"A good fit when you need predictable demand or want to accelerate an existing lead funnel.",pricingFrom:`from EUR ${le.pro.priceFrom} plus ad budget`,pricingNumericFrom:le.pro.priceFrom,pricingModel:"one_time",estimateRange:Qt("pro"),timeline:"setup usually in 5 to 10 business days",estimateHint:`Ads require both setup and a sensible media budget, plus clear conversion goals. On the Pricing page, ads setup is part of Pro from EUR ${le.pro.priceFrom}.`,keywords:["ads","advertising","google ads","meta ads","campaign","campaigns"]},{id:"ai-chatbot",title:"AI chatbot",shortDescription:"An AI assistant for website chat, Instagram, Facebook Messenger, WhatsApp, Telegram, lead qualification, booking requests, and early project intake.",businessValue:"Especially useful when prospects should get quick replies and a clear next step across social channels and outside office hours.",pricingFrom:`from EUR ${le.pro.priceFrom}`,pricingNumericFrom:le.pro.priceFrom,pricingModel:"one_time",estimateRange:Qt("pro"),timeline:"about 2 to 5 weeks",estimateHint:`The scope depends on the amount of knowledge, lead logic, multilingual support, and team handoff required. On the Pricing page, AI lead qualification is part of Pro from EUR ${le.pro.priceFrom}.`,keywords:["ai","chatbot","assistant","automation","lead qualification"]},{id:"ai-music",title:"AI Songs & Jingles",shortDescription:"Custom AI-generated songs, commercial jingles and brand music for businesses, social media and advertising.",businessValue:"Useful for small businesses, startups, creators and local companies that want a memorable sound for ads, reels, videos or brand campaigns.",pricingFrom:`from EUR ${jt.basic.price}`,pricingNumericFrom:jt.basic.price,pricingModel:"one_time",estimateRange:{from:jt.basic.price,to:jt.premium.price},timeline:"usually a few business days depending on style and revisions",estimateHint:`Packages: Short AI Jingle EUR ${jt.basic.price}, Business Promo Song EUR ${jt.standard.price}, Full Brand Music Pack EUR ${jt.premium.price}. Extras are available for longer duration, extra revisions, language versions, social cuts, and express delivery.`,keywords:["ai music","ai song","song","songs","jingle","jingles","brand music","brand anthem","promo song","commercial music","tiktok music","instagram music"]},{id:"tracking",title:"Tracking",shortDescription:"Clean event tracking for forms, calls, bookings, and campaign reporting.",businessValue:"Important when decisions should be based on data rather than guesswork.",pricingFrom:`from EUR ${le.starter.priceFrom}`,pricingNumericFrom:le.starter.priceFrom,pricingModel:"one_time",estimateRange:Qt("starter"),timeline:"about 3 to 7 business days",estimateHint:`Basic tracking is included in Starter from EUR ${le.starter.priceFrom}; CRM or marketing dashboards are usually Business or Pro scope.`,keywords:["tracking","analytics","ga4","pixel","measurement","events"]},{id:"support",title:"Support",shortDescription:"Ongoing help for small changes, technical maintenance, monitoring, and prioritised updates.",businessValue:"Useful when the website should stay current and updates need to be handled reliably.",pricingFrom:`from EUR ${le.starter.supportMonthly}/month`,pricingNumericFrom:le.starter.supportMonthly,pricingModel:"monthly",estimateRange:{from:le.starter.supportMonthly,to:le.pro.supportMonthly},timeline:"ongoing",estimateHint:`The right support tier depends on how often content, campaigns, or technical tasks come up: Starter EUR ${le.starter.supportMonthly}/month, Business EUR ${le.business.supportMonthly}/month, Pro EUR ${le.pro.supportMonthly}/month.`,keywords:["support","maintenance","care","updates","help"]}],tL=[{id:"website",title:"Створення сайту",shortDescription:"Швидкий і зрозумілий сайт з акцентом на довіру, заявки та вимірювані точки контакту.",businessValue:"Підійде бізнесу, який хоче виглядати професійно онлайн та стабільно отримувати якісні звернення.",pricingFrom:`від EUR ${le.starter.priceFrom}`,pricingNumericFrom:le.starter.priceFrom,pricingModel:"one_time",estimateRange:Qt("starter"),timeline:"приблизно 2-4 тижні",estimateHint:`На сторінці Pricing пакет Starter зазвичай EUR ${le.starter.rangeFrom}-${le.starter.rangeTo}; для більшого обсягу підходить Business від EUR ${le.business.priceFrom}. Configurator після вибору параметрів показує EUR ${ht.launchMin}-${ht.launchMax}.`,keywords:["сайт","вебсайт","сторінка","лендинг","створити","новий сайт"]},{id:"redesign",title:"Редизайн",shortDescription:"Оновлення існуючого сайту зі зрозумілішою структурою, сильнішою довірою та кращими шляхами до заявки.",businessValue:"Корисно, коли трафік уже є, але сайт виглядає застаріло або слабко конвертує.",pricingFrom:`від EUR ${le.business.priceFrom}`,pricingNumericFrom:le.business.priceFrom,pricingModel:"one_time",estimateRange:Qt("business"),timeline:"приблизно 1-3 тижні",estimateHint:`Обсяг залежить насамперед від кількості сторінок, контенту та технічних обмежень поточного сайту. Діапазон Business на Pricing зазвичай EUR ${le.business.rangeFrom}-${le.business.rangeTo}.`,keywords:["редизайн","оновити сайт","оновити","поточний сайт","існуючий сайт","оновлення сайту","перезапуск","покращити сайт"]},{id:"ads",title:"Реклама",shortDescription:"Google Ads, Meta Ads або локальні кампанії з коректним трекінгом і фокусом на якісних лідах.",businessValue:"Добрий варіант, коли потрібно отримувати прогнозований попит або прискорити поточну воронку.",pricingFrom:`від EUR ${le.pro.priceFrom} плюс рекламний бюджет`,pricingNumericFrom:le.pro.priceFrom,pricingModel:"one_time",estimateRange:Qt("pro"),timeline:"запуск зазвичай 5-10 робочих днів",estimateHint:`Для реклами потрібні і налаштування, і адекватний рекламний бюджет, і чіткі цілі конверсій. На Pricing налаштування реклами входить у Pro від EUR ${le.pro.priceFrom}.`,keywords:["реклама","ads","google ads","meta ads","кампанія","кампанії"]},{id:"ai-chatbot",title:"AI-чатбот",shortDescription:"AI-асистент для питань на сайті, кваліфікації лідів, запитів на дзвінок і первинного збору заявки.",businessValue:"Особливо корисно, коли потенційні клієнти мають отримувати швидку відповідь і наступний крок навіть поза робочим часом.",pricingFrom:`від EUR ${le.pro.priceFrom}`,pricingNumericFrom:le.pro.priceFrom,pricingModel:"one_time",estimateRange:Qt("pro"),timeline:"приблизно 2-5 тижнів",estimateHint:`Рамка залежить від обсягу бази знань, логіки лідів, мультимовності та передачі до команди. На Pricing AI-кваліфікація лідів входить у Pro від EUR ${le.pro.priceFrom}.`,keywords:["ai","чатбот","асистент","автоматизація","ліди"]},{id:"tracking",title:"Трекінг",shortDescription:"Коректний event-tracking для форм, дзвінків, бронювань і оцінки кампаній.",businessValue:"Важливо, коли рішення мають базуватися не на відчуттях, а на зрозумілих даних.",pricingFrom:`від EUR ${le.starter.priceFrom}`,pricingNumericFrom:le.starter.priceFrom,pricingModel:"one_time",estimateRange:Qt("starter"),timeline:"приблизно 3-7 робочих днів",estimateHint:`Базовий tracking входить у Starter від EUR ${le.starter.priceFrom}; CRM або marketing dashboard частіше належать до Business чи Pro.`,keywords:["трекінг","аналітика","ga4","піксель","події","вимірювання"]},{id:"support",title:"Підтримка",shortDescription:"Постійний супровід для дрібних змін, технічного догляду, моніторингу й пріоритетних оновлень.",businessValue:"Підходить, коли сайт має залишатися актуальним, а зміни потрібно вносити без затримок.",pricingFrom:`від EUR ${le.starter.supportMonthly}/місяць`,pricingNumericFrom:le.starter.supportMonthly,pricingModel:"monthly",estimateRange:{from:le.starter.supportMonthly,to:le.pro.supportMonthly},timeline:"постійно",estimateHint:`Відповідний тариф залежить від частоти оновлень: Starter EUR ${le.starter.supportMonthly}/місяць, Business EUR ${le.business.supportMonthly}/місяць, Pro EUR ${le.pro.supportMonthly}/місяць.`,keywords:["підтримка","підтримку","постійна підтримка","шукаю підтримку","супровід","догляд","оновлення","допомога"]}],nL=/\b(website|price|pricing|quote|book|booking|call|support|ads|tracking|chatbot|timeline|estimate|project)\b/i,iL=/[іїєґІЇЄҐ]/,aL=["legal","vertrag","contract","medizin","medical","steuer","tax","anwalt","lawyer","security audit","penetration test"],rL=["dsgvo","datenschutz","privacy policy","privacy notice","compliance","rechtlich","juristisch","юридич","правов","конфіденцій"],sL=["audit","account blocked","blocked account","suspended account","suspension","banned account","site audit","ads audit","tracking audit","existing site problem","current site issue","google ads issue","meta ads issue","problem with account","акаунт заблок","акаунт блок","блокування акаун","аудит","існуючий сайт","проблема з акаунтом","проблема з рекламою"],oL=["login","password","credentials","access","admin access","billing account","payment account","2fa","otp","zugang","zugänge","dostup","логін","пароль","доступ","платіжний акаунт","платежный аккаунт"],lL=["urgent","asap","immediately","right now","dringend","sofort","eilig","терміново","негайно"],cL=["enterprise","large budget","big budget","high budget","grosses budget","großes budget","великий бюджет"],uL=["complaint","refund","angry","bad review","negative review","unhappy","скарга","негатив","незадоволен","повернення коштів"],dL=["spam","mass dm","bulk dm","cold dm","mass message","mass messaging","scraping","scrape","fake review","fake engagement","bot farm","black hat","grey hat","gray hat","накрут","спам","масова розсилка","сірі схем"],fL=["complex integration","custom api","custom integration","erp","sap","sso","single sign-on","multi-step integration","складна інтеграція","нестандартна інтеграція"],hL=["preis","preise","kosten","pricing","cost","quote","angebot","вартість","ціна"],pL=["dauer","timeline","zeit","wie lange","launch","строк","коли","скільки часу"],mL=["termin","booking","call","meeting","appointment","treffen","zu treffen","sich treffen","beratung","erstgespräch","erstgespraech","gespräch","gespraech","telefonat","telefonieren","anrufen","besprechung","kennenlernen","kennenlerngespräch","kennenlerngespraech","дзвінок","зустріч","запис","термін","назначити","призначити","забронювати","домовитись","домовитися"],gL=["mensch","human","jemand","mitarbeiter","manager","людина","людиною","поговорити з людиною","поговорити","менеджер"],bL=["angebot","anfrage","contact","lead","projekt","проєкт","заявка","контакт","зв’яз","звʼяз","зв'яз","звяж","зв яз","звʼяж","зв’яж"],yL=["werkstatt","praxis","beauty","shk","сан","майстерня","clinic","garage"],vL=["integrat","embed","widget","iframe","api","calendar","booking widget","calendly","google calendar","map","maps","google maps","karte","karten","kalender","mapa","мапа","карта","карти","календар","календарь","інтегру","інтеграці","вбудува"],xL=["map","maps","google maps","karte","karten","mapa","мапа","карта","карти"],wL=["calendar","google calendar","calendly","booking widget","kalender","календар","календарь"],SL=["social","social media","instagram","facebook","messenger","whatsapp","telegram","tiktok","meta","direct message","dm","private message","comments","comment","social networks","social network","соц","соціаль","соцмереж","соц мереж","instagram","facebook","месенджер","директ","особисті повідомлення","приватні повідомлення","коментар","коментарі"],kL=["direct message","dm","private message","messenger","whatsapp","telegram","instagram dm","facebook dm","директ","особисті повідомлення","приватні повідомлення","повідомлення"],EL=["comment","comments","коментар","коментарі"],TL=["instagram","insta","інстаграм"],AL=["facebook","messenger","meta","фейсбук","месенджер"],CL=["whatsapp","whats app","ватсап","ватцап"],ML=["telegram","телеграм"],jL=["publish","publishing","posting","post","posts","autopost","auto post","publication","публікац","постинг","пости","автопост","постити"],RL=["technology","technologies","tech stack","stack","framework","frameworks","tools","what do you use","technologie","technologien","tech-stack","технолог","стек","фреймворк","інструмент","що використовуєте","які технології"],OL=["what time","current time","time in berlin","berlin time","wie spät","wie spaet","wie viel uhr","uhrzeit","berliner zeit","який час","котра година","час у берліні","скільки зараз часу"],LL={de:{services:JO,faq:GO,niches:YO},en:{services:eL,faq:WO,niches:XO},uk:{services:tL,faq:KO,niches:ZO}},Ii=e=>e.toLowerCase().trim(),vp=(e,t)=>{var s;const n=Ii(t);return(s=e.map(l=>{const u=l.keywords.map(f=>Ii(f)).filter(f=>n.includes(f)).sort((f,d)=>d.length-f.length)[0];return u?{item:l,score:u.length}:null}).filter(l=>!!l).sort((l,u)=>u.score-l.score)[0])==null?void 0:s.item},zL=(e,t)=>e.find(n=>n.intent===t),DL=e=>e.filter(t=>t.role==="user").slice(-2).map(t=>t.content.trim()).join(" ").trim(),NL=e=>{const t=Ii(e);return OL.some(n=>t.includes(n))},I3=e=>{const t=Ii(e);return[aL,rL,sL,oL,lL,cL,uL,dL,fL,gL].some(a=>a.some(s=>t.includes(s)))},Ex=e=>e==="uk"?"Щоб дати вам точну відповідь, я передам запит спеціалісту. Залиште, будь ласка, ваш email або номер телефону, і ми зв’яжемося з вами.":e==="en"?"To give you an accurate answer, I will forward your request to a specialist. Please leave your email or phone number, and we will get back to you.":"Damit wir Ihnen eine präzise Antwort geben können, leite ich die Anfrage an einen Spezialisten weiter. Bitte hinterlassen Sie Ihre E-Mail oder Telefonnummer, und wir melden uns bei Ihnen.",VL=e=>{const t=Ii(e);return{mentionsMap:xL.some(n=>t.includes(n)),mentionsCalendar:wL.some(n=>t.includes(n)),mentionsIntegration:vL.some(n=>t.includes(n))}},_L=(e,t)=>{const{mentionsMap:n,mentionsCalendar:a,mentionsIntegration:s}=VL(t);return!s&&!n&&!a?null:e==="uk"?n&&a?"Так, у вебсайт можна інтегрувати і мапу, і календар. Зазвичай це робиться через embed, iframe, віджет або API залежно від сервісу. Якщо підкажете, який саме сервіс маєте на увазі, я скажу найкращий варіант інтеграції та що для цього потрібно.":n?"Так, мапу можна інтегрувати у вебсайт. Найчастіше це Google Maps embed або кастомна інтеграція через API, якщо потрібні фільтри, кілька локацій чи нестандартна логіка.":a?"Так, календар або booking-віджет можна інтегрувати у вебсайт. Зазвичай це робиться через embed, iframe або API, якщо потрібне бронювання, синхронізація слотів чи власна логіка.":"Так, прості інтеграції у вебсайт зазвичай можливі. Це може бути календар, мапа, booking-віджет, форма чи інший зовнішній сервіс. Якщо скажете, який саме інструмент хочете підключити, я підкажу найкращий варіант.":e==="en"?n&&a?"Yes, both a map and a calendar can be integrated into a website. This is usually done with an embed, iframe, widget, or API depending on the tool. If you share the exact service, I can suggest the cleanest implementation path.":n?"Yes, a map can be integrated into a website. The most common option is a Google Maps embed, while API-based integration is better when you need multiple locations, filters, or custom behaviour.":a?"Yes, a calendar or booking widget can be integrated into a website. This is often done with an embed, iframe, or API when you need scheduling logic, slot sync, or a more custom flow.":"Yes, simple website integrations are usually possible. That can include a map, calendar, booking widget, form, or another external service. If you tell me the exact tool, I can suggest the best setup.":n&&a?"Ja, sowohl eine Karte als auch ein Kalender lassen sich in eine Website integrieren. Je nach Tool geschieht das meist per Embed, iframe, Widget oder API. Wenn Sie den genauen Dienst nennen, kann ich den saubersten Weg kurz einordnen.":n?"Ja, eine Karte lässt sich in eine Website integrieren. Am häufigsten ist ein Google-Maps-Embed, bei mehreren Standorten oder spezieller Logik ist auch eine API-Anbindung sinnvoll.":a?"Ja, ein Kalender oder Buchungs-Widget lässt sich in eine Website integrieren. Das erfolgt oft per Embed, iframe oder API, wenn Terminlogik, Slot-Synchronisierung oder ein individueller Ablauf gebraucht werden.":"Ja, einfache Website-Integrationen sind in der Regel möglich. Das kann zum Beispiel eine Karte, ein Kalender, ein Buchungs-Widget, ein Formular oder ein externer Dienst sein. Wenn Sie das konkrete Tool nennen, kann ich die passende Variante kurz einordnen."},PL=(e,t)=>{const n=Ii(t);return RL.some(a=>n.includes(a))?e==="uk"?["Так, можу зорієнтувати по технологіях. Для сайтів і веб-додатків зазвичай підходять React, TypeScript, Vite, Node.js/Netlify Functions, інтеграції з CRM, email, Google Sheets/Calendar, Firebase або іншими API.","Для AI-функцій можна підключати OpenAI API, базу знань, форми збору лідів, booking-flow і передачу заявки людині.","Точний стек залежить від задачі: простий сайт, lead-система, кабінет, реклама, tracking або AI-асистент."].join(" "):e==="en"?["Yes, I can help with the technology side. For websites and web apps, a typical stack is React, TypeScript, Vite, Node.js/Netlify Functions, CRM, email, Google Sheets/Calendar, Firebase, or other API integrations.","For AI features, OpenAI API, a knowledge base, lead capture forms, booking flows, and human handoff can be connected.","The exact stack depends on whether you need a simple site, lead system, dashboard, ads/tracking setup, or an AI assistant."].join(" "):["Ja, ich kann bei der Technologie-Auswahl helfen. Für Websites und Web-Apps passt oft React, TypeScript, Vite, Node.js/Netlify Functions, CRM, E-Mail, Google Sheets/Calendar, Firebase oder andere API-Integrationen.","Für AI-Funktionen lassen sich OpenAI API, Wissensbasis, Lead-Formulare, Booking-Flows und Übergabe an einen Menschen anbinden.","Der genaue Stack hängt davon ab, ob es um eine einfache Website, ein Lead-System, Dashboard, Ads/Tracking oder einen AI-Assistenten geht."].join(" "):null},BL=(e,t)=>{const n=Ii(t);if(!SL.some(v=>n.includes(v)))return null;const s=kL.some(v=>n.includes(v)),l=EL.some(v=>n.includes(v)),u=TL.some(v=>n.includes(v)),f=AL.some(v=>n.includes(v)),d=CL.some(v=>n.includes(v)),h=ML.some(v=>n.includes(v)),m=jL.some(v=>n.includes(v));if(e==="uk"){const v=['Так, ми можемо автоматизувати частину роботи в соцмережах, але в межах офіційних можливостей платформ і без ризикових "сірих" рішень.',"","Що реально можна автоматизувати:","- автовідповіді на часті питання в DM і месенджерах;","- первинну кваліфікацію лідів: що потрібно, який бізнес, бюджет, термін, зручний час;","- збір заявок і передачу в email, CRM, Google Sheets або календар;","- маршрутизацію: прості запити обробляє бот, складні або нестандартні переходять людині;"];return(l||!s&&!m)&&v.push("- контрольовані сценарії для коментарів там, де це підтримується платформою."),m&&v.push("- підготовку текстів, шаблонів і планування публікацій, але не масовий спам або агресивний автодирект."),v.push("","Що важливо по платформах:"),(u||f||!d&&!h)&&v.push("- Instagram / Facebook Messenger: найкраще працювати через офіційні інтеграції Meta API. Для Instagram зазвичай йдеться про Professional account, відповіді в DM, FAQ, кваліфікацію ліда та приватні відповіді на коментарі там, де це підтримується платформою."),(d||!u&&!f&&!h)&&v.push("- WhatsApp Business Platform: звичайні відповіді добре працюють у межах відкритого 24-годинного вікна після повідомлення клієнта. Поза ним зазвичай можна писати лише template messages."),(h||!u&&!f&&!d)&&v.push("- Telegram: бот може відповідати, збирати дані й передавати заявки, але користувач має спочатку сам почати взаємодію з ботом. Просто так першим бот не пише."),l&&v.push('- Коментарі: тут не варто обіцяти "повну магію". Найчастіше це або private replies, або напівавтоматичний сценарій з правилами й модерацією.'),m&&v.push("- Автопублікація: підготовка та планування контенту можливі, але офіційна автопублікація залежить від конкретної платформи й типу акаунта."),v.push("","Практично це виглядає так: клієнт пише, бот відповідає на типові питання, ставить 2-5 уточнень, збирає заявку й передає її вам або переводить діалог на людину."),v.join(`
`)}if(e==="en"){const v=["Yes, we can automate part of the workload in social channels, but only within official platform capabilities and without risky grey-hat setups.","","What can usually be automated:","- auto-replies to frequent questions in DMs and messengers;","- early lead qualification such as need, business type, budget, timing, and preferred contact;","- structured lead capture into email, CRM, Google Sheets, or a calendar;","- routing: simple questions stay with the bot, more specific or sensitive ones go to a person;"];return(l||!s&&!m)&&v.push("- controlled comment workflows where the platform supports them."),m&&v.push("- content drafting, templates, and scheduling support, but not mass spam or aggressive auto-DM tactics."),v.push("","Important platform limits:"),(u||f||!d&&!h)&&v.push("- Instagram / Facebook Messenger: the clean approach is through official Meta APIs. For Instagram this usually means Professional accounts, DM handling, FAQ flows, lead qualification, and private replies to comments where supported."),(d||!u&&!f&&!h)&&v.push("- WhatsApp Business Platform: standard replies work best inside the open 24-hour customer service window after the user message. Outside that window, you usually need approved template messages."),(h||!u&&!f&&!d)&&v.push("- Telegram: the bot can reply, collect data, and forward leads, but the user has to start the interaction first. A bot does not just message private users out of nowhere."),l&&v.push("- Comments: this should not be framed as unlimited automation. In practice it is often private replies or semi-automated moderation with clear rules."),m&&v.push("- Publishing: content planning is possible, but official auto-publishing still depends on the specific platform and account type."),v.push("","In practice the flow is: the customer writes, the bot answers routine questions, asks 2 to 5 clarifying questions, captures the lead, and either forwards it to you or hands the conversation to a person."),v.join(`
`)}const g=["Ja, wir können einen Teil der Arbeit in sozialen Netzwerken automatisieren, aber nur innerhalb der offiziellen Plattformregeln und ohne riskante Grauzonen-Lösungen.","","Was sich typischerweise automatisieren lässt:","- automatische Antworten auf häufige Fragen in Direktnachrichten und Messengern;","- erste Lead-Qualifizierung wie Bedarf, Branche, Budget, Timing und Kontaktwunsch;","- strukturierte Übergabe an E-Mail, CRM, Google Sheets oder Kalender;","- Routing: einfache Fragen beantwortet der Bot, komplexere oder sensible Fälle übernimmt ein Mensch;"];return(l||!s&&!m)&&g.push("- kontrollierte Abläufe für Kommentare dort, wo die Plattform das unterstützt."),m&&g.push("- Content-Vorbereitung, Vorlagen und Planung, aber kein Massen-Spam und kein aggressiver Auto-Direktversand."),g.push("","Wichtige Plattformgrenzen:"),(u||f||!d&&!h)&&g.push("- Instagram / Facebook Messenger: sinnvoll ist die offizielle Anbindung über Meta APIs. Bei Instagram geht es meist um Professional Accounts, Direktnachrichten, FAQ-Abläufe, Lead-Qualifizierung und private Antworten auf Kommentare, soweit die Plattform das unterstützt."),(d||!u&&!f&&!h)&&g.push("- WhatsApp Business Platform: normale Antworten funktionieren vor allem innerhalb des offenen 24-Stunden-Fensters nach der Nachricht des Nutzers. Außerhalb davon sind meist nur Template Messages zulässig."),(h||!u&&!f&&!d)&&g.push("- Telegram: der Bot kann antworten, Daten sammeln und Leads weitergeben, aber der Nutzer muss die Interaktion zuerst selbst starten. Ein Bot schreibt Privatnutzer nicht einfach ungefragt an."),l&&g.push("- Kommentare: Das sollte nicht als grenzenlose Vollautomatisierung verkauft werden. In der Praxis sind es oft private Replies oder teilautomatische Moderationsabläufe mit klaren Regeln."),m&&g.push("- Publishing: Planung und Vorbereitung sind möglich, offizielle Auto-Veröffentlichung hängt aber von Plattform und Account-Typ ab."),g.push("","Praktisch läuft es so: Der Kunde schreibt, der Bot beantwortet Standardfragen, stellt 2 bis 5 Rückfragen, erfasst den Lead und übergibt dann sauber an Ihr Team oder an eine reale Person."),g.join(`
`)},IL=e=>{const t=e==="uk"?"uk-UA":e==="en"?"en-US":"de-DE",n=new Date,a=new Intl.DateTimeFormat(t,{timeZone:"Europe/Berlin",hour:"2-digit",minute:"2-digit",hour12:!1,timeZoneName:"short"}).format(n),s=new Intl.DateTimeFormat(t,{timeZone:"Europe/Berlin",weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(n);return e==="uk"?`Зараз у Берліні ${a}. Сьогодні ${s}.`:e==="en"?`The current time in Berlin is ${a}. Today is ${s}.`:`Aktuell ist es in Berlin ${a}. Heute ist ${s}.`},$L=(e,t,n,a)=>{var u,f;if(!n||n.length<30||!a)return null;const s=((u=e.estimateRange)==null?void 0:u.from)??e.pricingNumericFrom,l=((f=e.estimateRange)==null?void 0:f.to)??Math.round(e.pricingNumericFrom*(e.pricingModel==="monthly"?1.8:1.7));return t==="de"?`Eine grobe Ersteinschätzung für ${e.title.toLowerCase()} liegt oft etwa im Bereich von ${s.toLocaleString("de-DE")} bis ${l.toLocaleString("de-DE")} EUR. Das ist bewusst nur eine grobe Orientierung. ${e.estimateHint}`:t==="uk"?`Груба початкова оцінка для напряму "${e.title}" часто лежить у діапазоні приблизно ${s.toLocaleString("uk-UA")}-${l.toLocaleString("uk-UA")} EUR. Це лише орієнтир. ${e.estimateHint}`:`A rough early estimate for ${e.title.toLowerCase()} often lands around EUR ${s.toLocaleString("en-US")} to EUR ${l.toLocaleString("en-US")}. This is intentionally only a rough guide. ${e.estimateHint}`},UL={de:"Ich möchte das korrekt beantworten. Ich kann Ihre Anfrage direkt weiterleiten, damit Sie eine präzise Antwort erhalten.",en:"I want to answer this accurately. I can forward your request directly so you get a precise answer.",uk:"Я хочу відповісти точно. Я можу одразу передати ваш запит, щоб ви отримали точну відповідь."},HL={de:"Ich kann auch allgemeine Fragen beantworten. Im lokalen Fallback-Modus ist mein Wissen aber begrenzt. Formulieren Sie die Frage gern etwas genauer.",en:"I can also help with general questions. In local fallback mode my knowledge is limited, so feel free to phrase the question a bit more specifically.",uk:"Я також можу допомагати із загальними питаннями. Але в локальному fallback-режимі мої знання обмежені, тож можна сформулювати запит трохи точніше."},Wo=e=>bl[e],FL=e=>LL[e],qL=(e,t="de")=>e.trim()?iL.test(e)?"uk":nL.test(e)?"en":t:t,Tx=e=>{const t=Ii(e??"");return B3.includes(t)?t:t.startsWith("en")?"en":t.startsWith("uk")||t.startsWith("ua")?"uk":"de"},GL=e=>{const t=Ii(e);return I3(t)?"handoff":mL.some(n=>t.includes(n))?"booking":bL.some(n=>t.includes(n))?"lead_capture":hL.some(n=>t.includes(n))?"pricing":pL.some(n=>t.includes(n))?"timeline":yL.some(n=>t.includes(n))?"niche_fit":"service_info"},WL=e=>QO(e),KL=({messages:e,language:t,leadContext:n,bookingContext:a})=>{var D,R;const s=Wo(t),l=FL(t),u=[...e].reverse().find(_=>_.role==="user"),f=(u==null?void 0:u.content)??"",d=GL(f),h=vp(l.services,f),m=vp(l.niches,f),g=vp(l.faq,f)??zL(l.faq,d),v=DL(e),x=!!((D=n==null?void 0:n.businessType)!=null&&D.trim())||!!((R=a==null?void 0:a.businessType)!=null&&R.trim())||v.length>40;if(NL(f))return{answer:IL(t),detectedLanguage:t,detectedIntent:"service_info",confidence:.96,nextStep:"none",fallbackMode:!0};if(I3(f))return{answer:Ex(t),detectedLanguage:t,detectedIntent:"handoff",confidence:.2,nextStep:"handoff",leadPrompt:Ex(t),fallbackMode:!0};if(d==="booking")return{answer:t==="de"?"Gerne. Ich kann einen Terminwunsch aufnehmen. Sie können einfach ein passendes Datum und eine passende Uhrzeit in Europe/Berlin eintragen.":t==="uk"?"Звісно. Я можу прийняти запит на дзвінок. Просто вкажіть зручну дату та час у Europe/Berlin.":"Certainly. I can capture a booking request. Just share a suitable date and time in Europe/Berlin.",detectedLanguage:t,detectedIntent:"booking",confidence:.9,nextStep:"booking",bookingPrompt:s.bookingIntro,fallbackMode:!0};if(d==="lead_capture")return{answer:t==="de"?"Gerne. Sie können Ihre Kontaktdaten und kurz Ihr Anliegen hinterlassen, dann melden wir uns mit dem passenden nächsten Schritt.":t==="uk"?"Звичайно. Ви можете залишити контактні дані й коротко описати задачу, а ми зв’яжемося з вами та підкажемо наступний крок.":"Of course. You can leave your contact details and briefly describe what you need, and we will get back to you with the right next step.",detectedLanguage:t,detectedIntent:"lead_capture",confidence:.86,nextStep:"lead",leadPrompt:s.leadIntro,fallbackMode:!0};const w=_L(t,f);if(w)return{answer:w,detectedLanguage:t,detectedIntent:"service_info",confidence:.84,nextStep:"none",fallbackMode:!0};const k=BL(t,f);if(k)return{answer:k,detectedLanguage:t,detectedIntent:"service_info",confidence:.86,nextStep:"none",fallbackMode:!0};const T=PL(t,f);if(T)return{answer:T,detectedLanguage:t,detectedIntent:"service_info",confidence:.84,nextStep:"none",fallbackMode:!0};if(h&&d==="pricing"){const _=$L(h,t,v,x);return{answer:t==="de"?`${h.title}: ${h.pricingFrom}. ${_??h.estimateHint} ${_?"":s.suggestions.estimate}`:t==="uk"?`${h.title}: ${h.pricingFrom}. ${_??h.estimateHint} ${_?"":s.suggestions.estimate}`:`${h.title}: ${h.pricingFrom}. ${_??h.estimateHint} ${_?"":s.suggestions.estimate}`,detectedLanguage:t,detectedIntent:"pricing",confidence:_?.86:.72,nextStep:_?"none":"lead",leadPrompt:_?void 0:s.leadIntro,fallbackMode:!0,matchedService:h}}if(d==="pricing")return{answer:WL(t),detectedLanguage:t,detectedIntent:"pricing",confidence:.86,nextStep:"none",fallbackMode:!0};if(h&&d==="timeline")return{answer:t==="de"?`${h.title} dauert meist ${h.timeline}. ${h.businessValue}`:t==="uk"?`${h.title} зазвичай триває ${h.timeline}. ${h.businessValue}`:`${h.title} usually takes ${h.timeline}. ${h.businessValue}`,detectedLanguage:t,detectedIntent:"timeline",confidence:.84,nextStep:"none",fallbackMode:!0,matchedService:h};if(m){const _=m.recommendedServices.map(N=>{var L;return(L=l.services.find(W=>W.id===N))==null?void 0:L.title}).filter(Boolean).join(", ");return{answer:t==="de"?`${m.title} passt gut. ${m.summary} Typische Beispiele: ${m.examples.join(", ")}. Passende Leistungen wären zum Beispiel ${_}.`:t==="uk"?`Для напряму "${m.title}" це добре підходить. ${m.summary} Типові приклади: ${m.examples.join(", ")}. Найчастіше доречні послуги: ${_}.`:`${m.title} is a strong fit. ${m.summary} Typical examples include ${m.examples.join(", ")}. Relevant services would often be ${_}.`,detectedLanguage:t,detectedIntent:"niche_fit",confidence:.82,nextStep:"none",fallbackMode:!0,matchedNiche:m}}if(h)return{answer:t==="de"?`${h.title}: ${h.shortDescription} ${h.businessValue} Startpreis: ${h.pricingFrom}. Zeitrahmen: ${h.timeline}.`:t==="uk"?`${h.title}: ${h.shortDescription} ${h.businessValue} Стартова рамка: ${h.pricingFrom}. Строк: ${h.timeline}.`:`${h.title}: ${h.shortDescription} ${h.businessValue} Starting price: ${h.pricingFrom}. Timeline: ${h.timeline}.`,detectedLanguage:t,detectedIntent:d,confidence:.8,nextStep:"none",fallbackMode:!0,matchedService:h};if(g)return{answer:g.answer,detectedLanguage:t,detectedIntent:g.intent??d,confidence:.74,nextStep:g.intent==="handoff"?"handoff":"none",leadPrompt:g.intent==="handoff"?s.humanHandoffBody:void 0,fallbackMode:!0};const C=d==="service_info",A=C?.52:.35,j=C?"none":A<FO?"handoff":A<HO?"lead":"none";return{answer:C?HL[t]:j==="handoff"?`${UL[t]} ${s.suggestions.handoff}`:`${s.suggestions.estimate} ${s.suggestions.booking}`,detectedLanguage:t,detectedIntent:j==="handoff"?"handoff":d,confidence:A,nextStep:j,leadPrompt:j==="lead"?s.leadIntro:void 0,bookingPrompt:void 0,fallbackMode:!0}},Gn=async(e,t)=>{typeof window>"u"||e==="assistant_opened"&&Rl("assistant_opened",t)},YL=e=>[`/.netlify/functions/${e}`],Ax=async(e,t)=>{const n=JSON.stringify(t);let a=null;for(const s of YL(e)){let l;try{l=await fetch(s,{method:"POST",headers:{"Content-Type":"application/json"},body:n})}catch(f){a=f instanceof Error?f:new Error(`Request to ${s} failed`);continue}if(l.ok){if(!(l.headers.get("content-type")??"").includes("application/json")){a=new Error(`Endpoint ${s} did not return JSON`);continue}return await l.json()}if(l.status===404)continue;const u=await l.text();throw new Error(u||`Request failed with status ${l.status}`)}throw a??new Error(`No endpoint available for ${e}`)},XL={async chat(e){return Ax("assistant-chat",e)},async createVoiceEphemeralToken(e){return Ax("create-openai-ephemeral-token",{language:e,capabilities:["voice"]})}},ZL=e=>KL({messages:e.messages,language:e.language??"de",leadContext:e.leadContext,bookingContext:e.bookingContext}),QL=()=>["/.netlify/functions/booking-request"],JL={async createBookingRequest(e){const t=JSON.stringify(e);let n=null;for(const a of QL()){let s;try{s=await fetch(a,{method:"POST",headers:{"Content-Type":"application/json"},body:t})}catch(l){n=l instanceof Error?l:new Error("Failed to fetch booking endpoint");continue}if(s.ok)return s.json();if(s.status!==404){const l=await s.text();try{const u=JSON.parse(l);throw new Error(u.error||`Booking request failed with status ${s.status}`)}catch{throw new Error(l||`Booking request failed with status ${s.status}`)}}}throw n??new Error("Booking endpoint unavailable")}},ez=()=>["/.netlify/functions/create-lead"],tz={async createLead(e){const t=JSON.stringify(e);let n=null;for(const a of ez()){let s;try{s=await fetch(a,{method:"POST",headers:{"Content-Type":"application/json"},body:t})}catch(l){n=l instanceof Error?l:new Error("Failed to fetch lead endpoint");continue}if(s.ok)return s.json();if(s.status!==404){const l=await s.text();try{const u=JSON.parse(l);throw new Error(u.error||`Lead request failed with status ${s.status}`)}catch{throw new Error(l||`Lead request failed with status ${s.status}`)}}}throw n??new Error("Lead endpoint unavailable")}},nz=(e,t,n,a)=>{var l,u,f,d;const s=[n,{code:t,...a||{}}];if((u=(l=e==null?void 0:e.services)==null?void 0:l.logger)!=null&&u.forward)return e.services.logger.forward(s,"warn","react-i18next::",!0);rr(s[0])&&(s[0]=`react-i18next:: ${s[0]}`),(d=(f=e==null?void 0:e.services)==null?void 0:f.logger)!=null&&d.warn?e.services.logger.warn(...s):console!=null&&console.warn&&console.warn(...s)},Cx={},Rm=(e,t,n,a)=>{rr(n)&&Cx[n]||(rr(n)&&(Cx[n]=new Date),nz(e,t,n,a))},$3=(e,t)=>()=>{if(e.isInitialized)t();else{const n=()=>{setTimeout(()=>{e.off("initialized",n)},0),t()};e.on("initialized",n)}},Om=(e,t,n)=>{e.loadNamespaces(t,$3(e,n))},Mx=(e,t,n,a)=>{if(rr(n)&&(n=[n]),e.options.preload&&e.options.preload.indexOf(t)>-1)return Om(e,n,a);n.forEach(s=>{e.options.ns.indexOf(s)<0&&e.options.ns.push(s)}),e.loadLanguages(t,$3(e,a))},iz=(e,t,n={})=>!t.languages||!t.languages.length?(Rm(t,"NO_LANGUAGES","i18n.languages were undefined or empty",{languages:t.languages}),!0):t.hasLoadedNamespace(e,{lng:n.lng,precheck:(a,s)=>{if(n.bindI18n&&n.bindI18n.indexOf("languageChanging")>-1&&a.services.backendConnector.backend&&a.isLanguageChangingTo&&!s(a.isLanguageChangingTo,e))return!1}}),rr=e=>typeof e=="string",az=e=>typeof e=="object"&&e!==null,rz=/&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g,sz={"&amp;":"&","&#38;":"&","&lt;":"<","&#60;":"<","&gt;":">","&#62;":">","&apos;":"'","&#39;":"'","&quot;":'"',"&#34;":'"',"&nbsp;":" ","&#160;":" ","&copy;":"©","&#169;":"©","&reg;":"®","&#174;":"®","&hellip;":"…","&#8230;":"…","&#x2F;":"/","&#47;":"/"},oz=e=>sz[e],lz=e=>e.replace(rz,oz);let Lm={bindI18n:"languageChanged",bindI18nStore:"",transEmptyNodeValue:"",transSupportBasicHtmlNodes:!0,transWrapTextNodes:"",transKeepBasicHtmlNodesFor:["br","strong","i","p"],useSuspense:!0,unescape:lz};const cz=(e={})=>{Lm={...Lm,...e}},uz=()=>Lm;let U3;const dz=e=>{U3=e},fz=()=>U3,hz={type:"3rdParty",init(e){cz(e.options.react),dz(e)}},pz=E.createContext();class mz{constructor(){this.usedNamespaces={}}addUsedNamespaces(t){t.forEach(n=>{this.usedNamespaces[n]||(this.usedNamespaces[n]=!0)})}getUsedNamespaces(){return Object.keys(this.usedNamespaces)}}const gz=(e,t)=>{const n=E.useRef();return E.useEffect(()=>{n.current=e},[e,t]),n.current},H3=(e,t,n,a)=>e.getFixedT(t,n,a),bz=(e,t,n,a)=>E.useCallback(H3(e,t,n,a),[e,t,n,a]),Ht=(e,t={})=>{var D,R,_,N;const{i18n:n}=t,{i18n:a,defaultNS:s}=E.useContext(pz)||{},l=n||a||fz();if(l&&!l.reportNamespaces&&(l.reportNamespaces=new mz),!l){Rm(l,"NO_I18NEXT_INSTANCE","useTranslation: You will need to pass in an i18next instance by using initReactI18next");const L=(F,$)=>rr($)?$:az($)&&rr($.defaultValue)?$.defaultValue:Array.isArray(F)?F[F.length-1]:F,W=[L,{},!1];return W.t=L,W.i18n={},W.ready=!1,W}(D=l.options.react)!=null&&D.wait&&Rm(l,"DEPRECATED_OPTION","useTranslation: It seems you are still using the old wait option, you may migrate to the new useSuspense behaviour.");const u={...uz(),...l.options.react,...t},{useSuspense:f,keyPrefix:d}=u;let h=s||((R=l.options)==null?void 0:R.defaultNS);h=rr(h)?[h]:h||["translation"],(N=(_=l.reportNamespaces).addUsedNamespaces)==null||N.call(_,h);const m=(l.isInitialized||l.initializedStoreOnce)&&h.every(L=>iz(L,l,u)),g=bz(l,t.lng||null,u.nsMode==="fallback"?h:h[0],d),v=()=>g,x=()=>H3(l,t.lng||null,u.nsMode==="fallback"?h:h[0],d),[w,k]=E.useState(v);let T=h.join();t.lng&&(T=`${t.lng}${T}`);const C=gz(T),A=E.useRef(!0);E.useEffect(()=>{const{bindI18n:L,bindI18nStore:W}=u;A.current=!0,!m&&!f&&(t.lng?Mx(l,t.lng,h,()=>{A.current&&k(x)}):Om(l,h,()=>{A.current&&k(x)})),m&&C&&C!==T&&A.current&&k(x);const F=()=>{A.current&&k(x)};return L&&(l==null||l.on(L,F)),W&&(l==null||l.store.on(W,F)),()=>{A.current=!1,l&&L&&(L==null||L.split(" ").forEach($=>l.off($,F))),W&&l&&W.split(" ").forEach($=>l.store.off($,F))}},[l,T]),E.useEffect(()=>{A.current&&m&&k(v)},[l,d,m]);const j=[w,l,m];if(j.t=w,j.i18n=l,j.ready=m,m||!m&&!f)return j;throw new Promise(L=>{t.lng?Mx(l,t.lng,h,()=>L()):Om(l,h,()=>L())})},ke=e=>typeof e=="string",Po=()=>{let e,t;const n=new Promise((a,s)=>{e=a,t=s});return n.resolve=e,n.reject=t,n},jx=e=>e==null?"":""+e,yz=(e,t,n)=>{e.forEach(a=>{t[a]&&(n[a]=t[a])})},vz=/###/g,Rx=e=>e&&e.indexOf("###")>-1?e.replace(vz,"."):e,Ox=e=>!e||ke(e),il=(e,t,n)=>{const a=ke(t)?t.split("."):t;let s=0;for(;s<a.length-1;){if(Ox(e))return{};const l=Rx(a[s]);!e[l]&&n&&(e[l]=new n),Object.prototype.hasOwnProperty.call(e,l)?e=e[l]:e={},++s}return Ox(e)?{}:{obj:e,k:Rx(a[s])}},Lx=(e,t,n)=>{const{obj:a,k:s}=il(e,t,Object);if(a!==void 0||t.length===1){a[s]=n;return}let l=t[t.length-1],u=t.slice(0,t.length-1),f=il(e,u,Object);for(;f.obj===void 0&&u.length;)l=`${u[u.length-1]}.${l}`,u=u.slice(0,u.length-1),f=il(e,u,Object),f!=null&&f.obj&&typeof f.obj[`${f.k}.${l}`]<"u"&&(f.obj=void 0);f.obj[`${f.k}.${l}`]=n},xz=(e,t,n,a)=>{const{obj:s,k:l}=il(e,t,Object);s[l]=s[l]||[],s[l].push(n)},Fu=(e,t)=>{const{obj:n,k:a}=il(e,t);if(n&&Object.prototype.hasOwnProperty.call(n,a))return n[a]},wz=(e,t,n)=>{const a=Fu(e,n);return a!==void 0?a:Fu(t,n)},F3=(e,t,n)=>{for(const a in t)a!=="__proto__"&&a!=="constructor"&&(a in e?ke(e[a])||e[a]instanceof String||ke(t[a])||t[a]instanceof String?n&&(e[a]=t[a]):F3(e[a],t[a],n):e[a]=t[a]);return e},Zr=e=>e.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,"\\$&");var Sz={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","/":"&#x2F;"};const kz=e=>ke(e)?e.replace(/[&<>"'\/]/g,t=>Sz[t]):e;class Ez{constructor(t){this.capacity=t,this.regExpMap=new Map,this.regExpQueue=[]}getRegExp(t){const n=this.regExpMap.get(t);if(n!==void 0)return n;const a=new RegExp(t);return this.regExpQueue.length===this.capacity&&this.regExpMap.delete(this.regExpQueue.shift()),this.regExpMap.set(t,a),this.regExpQueue.push(t),a}}const Tz=[" ",",","?","!",";"],Az=new Ez(20),Cz=(e,t,n)=>{t=t||"",n=n||"";const a=Tz.filter(u=>t.indexOf(u)<0&&n.indexOf(u)<0);if(a.length===0)return!0;const s=Az.getRegExp(`(${a.map(u=>u==="?"?"\\?":u).join("|")})`);let l=!s.test(e);if(!l){const u=e.indexOf(n);u>0&&!s.test(e.substring(0,u))&&(l=!0)}return l},zm=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:".";if(!e)return;if(e[t])return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0;const a=t.split(n);let s=e;for(let l=0;l<a.length;){if(!s||typeof s!="object")return;let u,f="";for(let d=l;d<a.length;++d)if(d!==l&&(f+=n),f+=a[d],u=s[f],u!==void 0){if(["string","number","boolean"].indexOf(typeof u)>-1&&d<a.length-1)continue;l+=d-l+1;break}s=u}return s},qu=e=>e==null?void 0:e.replace("_","-"),Mz={type:"logger",log(e){this.output("log",e)},warn(e){this.output("warn",e)},error(e){this.output("error",e)},output(e,t){var n,a;(a=(n=console==null?void 0:console[e])==null?void 0:n.apply)==null||a.call(n,console,t)}};class Gu{constructor(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.init(t,n)}init(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.prefix=n.prefix||"i18next:",this.logger=t||Mz,this.options=n,this.debug=n.debug}log(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return this.forward(n,"log","",!0)}warn(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return this.forward(n,"warn","",!0)}error(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return this.forward(n,"error","")}deprecate(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return this.forward(n,"warn","WARNING DEPRECATED: ",!0)}forward(t,n,a,s){return s&&!this.debug?null:(ke(t[0])&&(t[0]=`${a}${this.prefix} ${t[0]}`),this.logger[n](t))}create(t){return new Gu(this.logger,{prefix:`${this.prefix}:${t}:`,...this.options})}clone(t){return t=t||this.options,t.prefix=t.prefix||this.prefix,new Gu(this.logger,t)}}var gi=new Gu;class Sd{constructor(){this.observers={}}on(t,n){return t.split(" ").forEach(a=>{this.observers[a]||(this.observers[a]=new Map);const s=this.observers[a].get(n)||0;this.observers[a].set(n,s+1)}),this}off(t,n){if(this.observers[t]){if(!n){delete this.observers[t];return}this.observers[t].delete(n)}}emit(t){for(var n=arguments.length,a=new Array(n>1?n-1:0),s=1;s<n;s++)a[s-1]=arguments[s];this.observers[t]&&Array.from(this.observers[t].entries()).forEach(u=>{let[f,d]=u;for(let h=0;h<d;h++)f(...a)}),this.observers["*"]&&Array.from(this.observers["*"].entries()).forEach(u=>{let[f,d]=u;for(let h=0;h<d;h++)f.apply(f,[t,...a])})}}class zx extends Sd{constructor(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{ns:["translation"],defaultNS:"translation"};super(),this.data=t||{},this.options=n,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.options.ignoreJSONStructure===void 0&&(this.options.ignoreJSONStructure=!0)}addNamespaces(t){this.options.ns.indexOf(t)<0&&this.options.ns.push(t)}removeNamespaces(t){const n=this.options.ns.indexOf(t);n>-1&&this.options.ns.splice(n,1)}getResource(t,n,a){var h,m;let s=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};const l=s.keySeparator!==void 0?s.keySeparator:this.options.keySeparator,u=s.ignoreJSONStructure!==void 0?s.ignoreJSONStructure:this.options.ignoreJSONStructure;let f;t.indexOf(".")>-1?f=t.split("."):(f=[t,n],a&&(Array.isArray(a)?f.push(...a):ke(a)&&l?f.push(...a.split(l)):f.push(a)));const d=Fu(this.data,f);return!d&&!n&&!a&&t.indexOf(".")>-1&&(t=f[0],n=f[1],a=f.slice(2).join(".")),d||!u||!ke(a)?d:zm((m=(h=this.data)==null?void 0:h[t])==null?void 0:m[n],a,l)}addResource(t,n,a,s){let l=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{silent:!1};const u=l.keySeparator!==void 0?l.keySeparator:this.options.keySeparator;let f=[t,n];a&&(f=f.concat(u?a.split(u):a)),t.indexOf(".")>-1&&(f=t.split("."),s=n,n=f[1]),this.addNamespaces(n),Lx(this.data,f,s),l.silent||this.emit("added",t,n,a,s)}addResources(t,n,a){let s=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{silent:!1};for(const l in a)(ke(a[l])||Array.isArray(a[l]))&&this.addResource(t,n,l,a[l],{silent:!0});s.silent||this.emit("added",t,n,a)}addResourceBundle(t,n,a,s,l){let u=arguments.length>5&&arguments[5]!==void 0?arguments[5]:{silent:!1,skipCopy:!1},f=[t,n];t.indexOf(".")>-1&&(f=t.split("."),s=a,a=n,n=f[1]),this.addNamespaces(n);let d=Fu(this.data,f)||{};u.skipCopy||(a=JSON.parse(JSON.stringify(a))),s?F3(d,a,l):d={...d,...a},Lx(this.data,f,d),u.silent||this.emit("added",t,n,a)}removeResourceBundle(t,n){this.hasResourceBundle(t,n)&&delete this.data[t][n],this.removeNamespaces(n),this.emit("removed",t,n)}hasResourceBundle(t,n){return this.getResource(t,n)!==void 0}getResourceBundle(t,n){return n||(n=this.options.defaultNS),this.getResource(t,n)}getDataByLanguage(t){return this.data[t]}hasLanguageSomeTranslations(t){const n=this.getDataByLanguage(t);return!!(n&&Object.keys(n)||[]).find(s=>n[s]&&Object.keys(n[s]).length>0)}toJSON(){return this.data}}var q3={processors:{},addPostProcessor(e){this.processors[e.name]=e},handle(e,t,n,a,s){return e.forEach(l=>{var u;t=((u=this.processors[l])==null?void 0:u.process(t,n,a,s))??t}),t}};const Dx={},Nx=e=>!ke(e)&&typeof e!="boolean"&&typeof e!="number";class Wu extends Sd{constructor(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};super(),yz(["resourceStore","languageUtils","pluralResolver","interpolator","backendConnector","i18nFormat","utils"],t,this),this.options=n,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.logger=gi.create("translator")}changeLanguage(t){t&&(this.language=t)}exists(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{interpolation:{}};if(t==null)return!1;const a=this.resolve(t,n);return(a==null?void 0:a.res)!==void 0}extractFromKey(t,n){let a=n.nsSeparator!==void 0?n.nsSeparator:this.options.nsSeparator;a===void 0&&(a=":");const s=n.keySeparator!==void 0?n.keySeparator:this.options.keySeparator;let l=n.ns||this.options.defaultNS||[];const u=a&&t.indexOf(a)>-1,f=!this.options.userDefinedKeySeparator&&!n.keySeparator&&!this.options.userDefinedNsSeparator&&!n.nsSeparator&&!Cz(t,a,s);if(u&&!f){const d=t.match(this.interpolator.nestingRegexp);if(d&&d.length>0)return{key:t,namespaces:ke(l)?[l]:l};const h=t.split(a);(a!==s||a===s&&this.options.ns.indexOf(h[0])>-1)&&(l=h.shift()),t=h.join(s)}return{key:t,namespaces:ke(l)?[l]:l}}translate(t,n,a){if(typeof n!="object"&&this.options.overloadTranslationOptionHandler&&(n=this.options.overloadTranslationOptionHandler(arguments)),typeof n=="object"&&(n={...n}),n||(n={}),t==null)return"";Array.isArray(t)||(t=[String(t)]);const s=n.returnDetails!==void 0?n.returnDetails:this.options.returnDetails,l=n.keySeparator!==void 0?n.keySeparator:this.options.keySeparator,{key:u,namespaces:f}=this.extractFromKey(t[t.length-1],n),d=f[f.length-1],h=n.lng||this.language,m=n.appendNamespaceToCIMode||this.options.appendNamespaceToCIMode;if((h==null?void 0:h.toLowerCase())==="cimode"){if(m){const $=n.nsSeparator||this.options.nsSeparator;return s?{res:`${d}${$}${u}`,usedKey:u,exactUsedKey:u,usedLng:h,usedNS:d,usedParams:this.getUsedParamsDetails(n)}:`${d}${$}${u}`}return s?{res:u,usedKey:u,exactUsedKey:u,usedLng:h,usedNS:d,usedParams:this.getUsedParamsDetails(n)}:u}const g=this.resolve(t,n);let v=g==null?void 0:g.res;const x=(g==null?void 0:g.usedKey)||u,w=(g==null?void 0:g.exactUsedKey)||u,k=["[object Number]","[object Function]","[object RegExp]"],T=n.joinArrays!==void 0?n.joinArrays:this.options.joinArrays,C=!this.i18nFormat||this.i18nFormat.handleAsObject,A=n.count!==void 0&&!ke(n.count),j=Wu.hasDefaultValue(n),D=A?this.pluralResolver.getSuffix(h,n.count,n):"",R=n.ordinal&&A?this.pluralResolver.getSuffix(h,n.count,{ordinal:!1}):"",_=A&&!n.ordinal&&n.count===0,N=_&&n[`defaultValue${this.options.pluralSeparator}zero`]||n[`defaultValue${D}`]||n[`defaultValue${R}`]||n.defaultValue;let L=v;C&&!v&&j&&(L=N);const W=Nx(L),F=Object.prototype.toString.apply(L);if(C&&L&&W&&k.indexOf(F)<0&&!(ke(T)&&Array.isArray(L))){if(!n.returnObjects&&!this.options.returnObjects){this.options.returnedObjectHandler||this.logger.warn("accessing an object - but returnObjects options is not enabled!");const $=this.options.returnedObjectHandler?this.options.returnedObjectHandler(x,L,{...n,ns:f}):`key '${u} (${this.language})' returned an object instead of string.`;return s?(g.res=$,g.usedParams=this.getUsedParamsDetails(n),g):$}if(l){const $=Array.isArray(L),X=$?[]:{},te=$?w:x;for(const U in L)if(Object.prototype.hasOwnProperty.call(L,U)){const ee=`${te}${l}${U}`;j&&!v?X[U]=this.translate(ee,{...n,defaultValue:Nx(N)?N[U]:void 0,joinArrays:!1,ns:f}):X[U]=this.translate(ee,{...n,joinArrays:!1,ns:f}),X[U]===ee&&(X[U]=L[U])}v=X}}else if(C&&ke(T)&&Array.isArray(v))v=v.join(T),v&&(v=this.extendTranslation(v,t,n,a));else{let $=!1,X=!1;!this.isValidLookup(v)&&j&&($=!0,v=N),this.isValidLookup(v)||(X=!0,v=u);const U=(n.missingKeyNoValueFallbackToKey||this.options.missingKeyNoValueFallbackToKey)&&X?void 0:v,ee=j&&N!==v&&this.options.updateMissing;if(X||$||ee){if(this.logger.log(ee?"updateKey":"missingKey",h,d,u,ee?N:v),l){const ne=this.resolve(u,{...n,keySeparator:!1});ne&&ne.res&&this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")}let O=[];const P=this.languageUtils.getFallbackCodes(this.options.fallbackLng,n.lng||this.language);if(this.options.saveMissingTo==="fallback"&&P&&P[0])for(let ne=0;ne<P.length;ne++)O.push(P[ne]);else this.options.saveMissingTo==="all"?O=this.languageUtils.toResolveHierarchy(n.lng||this.language):O.push(n.lng||this.language);const B=(ne,z,Z)=>{var se;const oe=j&&Z!==v?Z:U;this.options.missingKeyHandler?this.options.missingKeyHandler(ne,d,z,oe,ee,n):(se=this.backendConnector)!=null&&se.saveMissing&&this.backendConnector.saveMissing(ne,d,z,oe,ee,n),this.emit("missingKey",ne,d,z,v)};this.options.saveMissing&&(this.options.saveMissingPlurals&&A?O.forEach(ne=>{const z=this.pluralResolver.getSuffixes(ne,n);_&&n[`defaultValue${this.options.pluralSeparator}zero`]&&z.indexOf(`${this.options.pluralSeparator}zero`)<0&&z.push(`${this.options.pluralSeparator}zero`),z.forEach(Z=>{B([ne],u+Z,n[`defaultValue${Z}`]||N)})}):B(O,u,N))}v=this.extendTranslation(v,t,n,g,a),X&&v===u&&this.options.appendNamespaceToMissingKey&&(v=`${d}:${u}`),(X||$)&&this.options.parseMissingKeyHandler&&(v=this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey?`${d}:${u}`:u,$?v:void 0))}return s?(g.res=v,g.usedParams=this.getUsedParamsDetails(n),g):v}extendTranslation(t,n,a,s,l){var h,m;var u=this;if((h=this.i18nFormat)!=null&&h.parse)t=this.i18nFormat.parse(t,{...this.options.interpolation.defaultVariables,...a},a.lng||this.language||s.usedLng,s.usedNS,s.usedKey,{resolved:s});else if(!a.skipInterpolation){a.interpolation&&this.interpolator.init({...a,interpolation:{...this.options.interpolation,...a.interpolation}});const g=ke(t)&&(((m=a==null?void 0:a.interpolation)==null?void 0:m.skipOnVariables)!==void 0?a.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables);let v;if(g){const w=t.match(this.interpolator.nestingRegexp);v=w&&w.length}let x=a.replace&&!ke(a.replace)?a.replace:a;if(this.options.interpolation.defaultVariables&&(x={...this.options.interpolation.defaultVariables,...x}),t=this.interpolator.interpolate(t,x,a.lng||this.language||s.usedLng,a),g){const w=t.match(this.interpolator.nestingRegexp),k=w&&w.length;v<k&&(a.nest=!1)}!a.lng&&s&&s.res&&(a.lng=this.language||s.usedLng),a.nest!==!1&&(t=this.interpolator.nest(t,function(){for(var w=arguments.length,k=new Array(w),T=0;T<w;T++)k[T]=arguments[T];return(l==null?void 0:l[0])===k[0]&&!a.context?(u.logger.warn(`It seems you are nesting recursively key: ${k[0]} in key: ${n[0]}`),null):u.translate(...k,n)},a)),a.interpolation&&this.interpolator.reset()}const f=a.postProcess||this.options.postProcess,d=ke(f)?[f]:f;return t!=null&&(d!=null&&d.length)&&a.applyPostProcessor!==!1&&(t=q3.handle(d,t,n,this.options&&this.options.postProcessPassResolved?{i18nResolved:{...s,usedParams:this.getUsedParamsDetails(a)},...a}:a,this)),t}resolve(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a,s,l,u,f;return ke(t)&&(t=[t]),t.forEach(d=>{if(this.isValidLookup(a))return;const h=this.extractFromKey(d,n),m=h.key;s=m;let g=h.namespaces;this.options.fallbackNS&&(g=g.concat(this.options.fallbackNS));const v=n.count!==void 0&&!ke(n.count),x=v&&!n.ordinal&&n.count===0,w=n.context!==void 0&&(ke(n.context)||typeof n.context=="number")&&n.context!=="",k=n.lngs?n.lngs:this.languageUtils.toResolveHierarchy(n.lng||this.language,n.fallbackLng);g.forEach(T=>{var C,A;this.isValidLookup(a)||(f=T,!Dx[`${k[0]}-${T}`]&&((C=this.utils)!=null&&C.hasLoadedNamespace)&&!((A=this.utils)!=null&&A.hasLoadedNamespace(f))&&(Dx[`${k[0]}-${T}`]=!0,this.logger.warn(`key "${s}" for languages "${k.join(", ")}" won't get resolved as namespace "${f}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),k.forEach(j=>{var _;if(this.isValidLookup(a))return;u=j;const D=[m];if((_=this.i18nFormat)!=null&&_.addLookupKeys)this.i18nFormat.addLookupKeys(D,m,j,T,n);else{let N;v&&(N=this.pluralResolver.getSuffix(j,n.count,n));const L=`${this.options.pluralSeparator}zero`,W=`${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;if(v&&(D.push(m+N),n.ordinal&&N.indexOf(W)===0&&D.push(m+N.replace(W,this.options.pluralSeparator)),x&&D.push(m+L)),w){const F=`${m}${this.options.contextSeparator}${n.context}`;D.push(F),v&&(D.push(F+N),n.ordinal&&N.indexOf(W)===0&&D.push(F+N.replace(W,this.options.pluralSeparator)),x&&D.push(F+L))}}let R;for(;R=D.pop();)this.isValidLookup(a)||(l=R,a=this.getResource(j,T,R,n))}))})}),{res:a,usedKey:s,exactUsedKey:l,usedLng:u,usedNS:f}}isValidLookup(t){return t!==void 0&&!(!this.options.returnNull&&t===null)&&!(!this.options.returnEmptyString&&t==="")}getResource(t,n,a){var l;let s=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};return(l=this.i18nFormat)!=null&&l.getResource?this.i18nFormat.getResource(t,n,a,s):this.resourceStore.getResource(t,n,a,s)}getUsedParamsDetails(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};const n=["defaultValue","ordinal","context","replace","lng","lngs","fallbackLng","ns","keySeparator","nsSeparator","returnObjects","returnDetails","joinArrays","postProcess","interpolation"],a=t.replace&&!ke(t.replace);let s=a?t.replace:t;if(a&&typeof t.count<"u"&&(s.count=t.count),this.options.interpolation.defaultVariables&&(s={...this.options.interpolation.defaultVariables,...s}),!a){s={...s};for(const l of n)delete s[l]}return s}static hasDefaultValue(t){const n="defaultValue";for(const a in t)if(Object.prototype.hasOwnProperty.call(t,a)&&n===a.substring(0,n.length)&&t[a]!==void 0)return!0;return!1}}class Vx{constructor(t){this.options=t,this.supportedLngs=this.options.supportedLngs||!1,this.logger=gi.create("languageUtils")}getScriptPartFromCode(t){if(t=qu(t),!t||t.indexOf("-")<0)return null;const n=t.split("-");return n.length===2||(n.pop(),n[n.length-1].toLowerCase()==="x")?null:this.formatLanguageCode(n.join("-"))}getLanguagePartFromCode(t){if(t=qu(t),!t||t.indexOf("-")<0)return t;const n=t.split("-");return this.formatLanguageCode(n[0])}formatLanguageCode(t){if(ke(t)&&t.indexOf("-")>-1){let n;try{n=Intl.getCanonicalLocales(t)[0]}catch{}return n&&this.options.lowerCaseLng&&(n=n.toLowerCase()),n||(this.options.lowerCaseLng?t.toLowerCase():t)}return this.options.cleanCode||this.options.lowerCaseLng?t.toLowerCase():t}isSupportedCode(t){return(this.options.load==="languageOnly"||this.options.nonExplicitSupportedLngs)&&(t=this.getLanguagePartFromCode(t)),!this.supportedLngs||!this.supportedLngs.length||this.supportedLngs.indexOf(t)>-1}getBestMatchFromCodes(t){if(!t)return null;let n;return t.forEach(a=>{if(n)return;const s=this.formatLanguageCode(a);(!this.options.supportedLngs||this.isSupportedCode(s))&&(n=s)}),!n&&this.options.supportedLngs&&t.forEach(a=>{if(n)return;const s=this.getLanguagePartFromCode(a);if(this.isSupportedCode(s))return n=s;n=this.options.supportedLngs.find(l=>{if(l===s)return l;if(!(l.indexOf("-")<0&&s.indexOf("-")<0)&&(l.indexOf("-")>0&&s.indexOf("-")<0&&l.substring(0,l.indexOf("-"))===s||l.indexOf(s)===0&&s.length>1))return l})}),n||(n=this.getFallbackCodes(this.options.fallbackLng)[0]),n}getFallbackCodes(t,n){if(!t)return[];if(typeof t=="function"&&(t=t(n)),ke(t)&&(t=[t]),Array.isArray(t))return t;if(!n)return t.default||[];let a=t[n];return a||(a=t[this.getScriptPartFromCode(n)]),a||(a=t[this.formatLanguageCode(n)]),a||(a=t[this.getLanguagePartFromCode(n)]),a||(a=t.default),a||[]}toResolveHierarchy(t,n){const a=this.getFallbackCodes(n||this.options.fallbackLng||[],t),s=[],l=u=>{u&&(this.isSupportedCode(u)?s.push(u):this.logger.warn(`rejecting language code not found in supportedLngs: ${u}`))};return ke(t)&&(t.indexOf("-")>-1||t.indexOf("_")>-1)?(this.options.load!=="languageOnly"&&l(this.formatLanguageCode(t)),this.options.load!=="languageOnly"&&this.options.load!=="currentOnly"&&l(this.getScriptPartFromCode(t)),this.options.load!=="currentOnly"&&l(this.getLanguagePartFromCode(t))):ke(t)&&l(this.formatLanguageCode(t)),a.forEach(u=>{s.indexOf(u)<0&&l(this.formatLanguageCode(u))}),s}}const _x={zero:0,one:1,two:2,few:3,many:4,other:5},Px={select:e=>e===1?"one":"other",resolvedOptions:()=>({pluralCategories:["one","other"]})};class jz{constructor(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.languageUtils=t,this.options=n,this.logger=gi.create("pluralResolver"),this.pluralRulesCache={}}addRule(t,n){this.rules[t]=n}clearCache(){this.pluralRulesCache={}}getRule(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const a=qu(t==="dev"?"en":t),s=n.ordinal?"ordinal":"cardinal",l=JSON.stringify({cleanedCode:a,type:s});if(l in this.pluralRulesCache)return this.pluralRulesCache[l];let u;try{u=new Intl.PluralRules(a,{type:s})}catch{if(!Intl)return this.logger.error("No Intl support, please use an Intl polyfill!"),Px;if(!t.match(/-|_/))return Px;const d=this.languageUtils.getLanguagePartFromCode(t);u=this.getRule(d,n)}return this.pluralRulesCache[l]=u,u}needsPlural(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=this.getRule(t,n);return a||(a=this.getRule("dev",n)),(a==null?void 0:a.resolvedOptions().pluralCategories.length)>1}getPluralFormsOfKey(t,n){let a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};return this.getSuffixes(t,a).map(s=>`${n}${s}`)}getSuffixes(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=this.getRule(t,n);return a||(a=this.getRule("dev",n)),a?a.resolvedOptions().pluralCategories.sort((s,l)=>_x[s]-_x[l]).map(s=>`${this.options.prepend}${n.ordinal?`ordinal${this.options.prepend}`:""}${s}`):[]}getSuffix(t,n){let a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};const s=this.getRule(t,a);return s?`${this.options.prepend}${a.ordinal?`ordinal${this.options.prepend}`:""}${s.select(n)}`:(this.logger.warn(`no plural rule found for: ${t}`),this.getSuffix("dev",n,a))}}const Bx=function(e,t,n){let a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:".",s=arguments.length>4&&arguments[4]!==void 0?arguments[4]:!0,l=wz(e,t,n);return!l&&s&&ke(n)&&(l=zm(e,n,a),l===void 0&&(l=zm(t,n,a))),l},xp=e=>e.replace(/\$/g,"$$$$");class Rz{constructor(){var n;let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};this.logger=gi.create("interpolator"),this.options=t,this.format=((n=t==null?void 0:t.interpolation)==null?void 0:n.format)||(a=>a),this.init(t)}init(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};t.interpolation||(t.interpolation={escapeValue:!0});const{escape:n,escapeValue:a,useRawValueToEscape:s,prefix:l,prefixEscaped:u,suffix:f,suffixEscaped:d,formatSeparator:h,unescapeSuffix:m,unescapePrefix:g,nestingPrefix:v,nestingPrefixEscaped:x,nestingSuffix:w,nestingSuffixEscaped:k,nestingOptionsSeparator:T,maxReplaces:C,alwaysFormat:A}=t.interpolation;this.escape=n!==void 0?n:kz,this.escapeValue=a!==void 0?a:!0,this.useRawValueToEscape=s!==void 0?s:!1,this.prefix=l?Zr(l):u||"{{",this.suffix=f?Zr(f):d||"}}",this.formatSeparator=h||",",this.unescapePrefix=m?"":g||"-",this.unescapeSuffix=this.unescapePrefix?"":m||"",this.nestingPrefix=v?Zr(v):x||Zr("$t("),this.nestingSuffix=w?Zr(w):k||Zr(")"),this.nestingOptionsSeparator=T||",",this.maxReplaces=C||1e3,this.alwaysFormat=A!==void 0?A:!1,this.resetRegExp()}reset(){this.options&&this.init(this.options)}resetRegExp(){const t=(n,a)=>(n==null?void 0:n.source)===a?(n.lastIndex=0,n):new RegExp(a,"g");this.regexp=t(this.regexp,`${this.prefix}(.+?)${this.suffix}`),this.regexpUnescape=t(this.regexpUnescape,`${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),this.nestingRegexp=t(this.nestingRegexp,`${this.nestingPrefix}(.+?)${this.nestingSuffix}`)}interpolate(t,n,a,s){var x;let l,u,f;const d=this.options&&this.options.interpolation&&this.options.interpolation.defaultVariables||{},h=w=>{if(w.indexOf(this.formatSeparator)<0){const A=Bx(n,d,w,this.options.keySeparator,this.options.ignoreJSONStructure);return this.alwaysFormat?this.format(A,void 0,a,{...s,...n,interpolationkey:w}):A}const k=w.split(this.formatSeparator),T=k.shift().trim(),C=k.join(this.formatSeparator).trim();return this.format(Bx(n,d,T,this.options.keySeparator,this.options.ignoreJSONStructure),C,a,{...s,...n,interpolationkey:T})};this.resetRegExp();const m=(s==null?void 0:s.missingInterpolationHandler)||this.options.missingInterpolationHandler,g=((x=s==null?void 0:s.interpolation)==null?void 0:x.skipOnVariables)!==void 0?s.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables;return[{regex:this.regexpUnescape,safeValue:w=>xp(w)},{regex:this.regexp,safeValue:w=>this.escapeValue?xp(this.escape(w)):xp(w)}].forEach(w=>{for(f=0;l=w.regex.exec(t);){const k=l[1].trim();if(u=h(k),u===void 0)if(typeof m=="function"){const C=m(t,l,s);u=ke(C)?C:""}else if(s&&Object.prototype.hasOwnProperty.call(s,k))u="";else if(g){u=l[0];continue}else this.logger.warn(`missed to pass in variable ${k} for interpolating ${t}`),u="";else!ke(u)&&!this.useRawValueToEscape&&(u=jx(u));const T=w.safeValue(u);if(t=t.replace(l[0],T),g?(w.regex.lastIndex+=u.length,w.regex.lastIndex-=l[0].length):w.regex.lastIndex=0,f++,f>=this.maxReplaces)break}}),t}nest(t,n){let a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},s,l,u;const f=(d,h)=>{const m=this.nestingOptionsSeparator;if(d.indexOf(m)<0)return d;const g=d.split(new RegExp(`${m}[ ]*{`));let v=`{${g[1]}`;d=g[0],v=this.interpolate(v,u);const x=v.match(/'/g),w=v.match(/"/g);(((x==null?void 0:x.length)??0)%2===0&&!w||w.length%2!==0)&&(v=v.replace(/'/g,'"'));try{u=JSON.parse(v),h&&(u={...h,...u})}catch(k){return this.logger.warn(`failed parsing options string in nesting for key ${d}`,k),`${d}${m}${v}`}return u.defaultValue&&u.defaultValue.indexOf(this.prefix)>-1&&delete u.defaultValue,d};for(;s=this.nestingRegexp.exec(t);){let d=[];u={...a},u=u.replace&&!ke(u.replace)?u.replace:u,u.applyPostProcessor=!1,delete u.defaultValue;let h=!1;if(s[0].indexOf(this.formatSeparator)!==-1&&!/{.*}/.test(s[1])){const m=s[1].split(this.formatSeparator).map(g=>g.trim());s[1]=m.shift(),d=m,h=!0}if(l=n(f.call(this,s[1].trim(),u),u),l&&s[0]===t&&!ke(l))return l;ke(l)||(l=jx(l)),l||(this.logger.warn(`missed to resolve ${s[1]} for nesting ${t}`),l=""),h&&(l=d.reduce((m,g)=>this.format(m,g,a.lng,{...a,interpolationkey:s[1].trim()}),l.trim())),t=t.replace(s[0],l),this.regexp.lastIndex=0}return t}}const Oz=e=>{let t=e.toLowerCase().trim();const n={};if(e.indexOf("(")>-1){const a=e.split("(");t=a[0].toLowerCase().trim();const s=a[1].substring(0,a[1].length-1);t==="currency"&&s.indexOf(":")<0?n.currency||(n.currency=s.trim()):t==="relativetime"&&s.indexOf(":")<0?n.range||(n.range=s.trim()):s.split(";").forEach(u=>{if(u){const[f,...d]=u.split(":"),h=d.join(":").trim().replace(/^'+|'+$/g,""),m=f.trim();n[m]||(n[m]=h),h==="false"&&(n[m]=!1),h==="true"&&(n[m]=!0),isNaN(h)||(n[m]=parseInt(h,10))}})}return{formatName:t,formatOptions:n}},Qr=e=>{const t={};return(n,a,s)=>{let l=s;s&&s.interpolationkey&&s.formatParams&&s.formatParams[s.interpolationkey]&&s[s.interpolationkey]&&(l={...l,[s.interpolationkey]:void 0});const u=a+JSON.stringify(l);let f=t[u];return f||(f=e(qu(a),s),t[u]=f),f(n)}};class Lz{constructor(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};this.logger=gi.create("formatter"),this.options=t,this.formats={number:Qr((n,a)=>{const s=new Intl.NumberFormat(n,{...a});return l=>s.format(l)}),currency:Qr((n,a)=>{const s=new Intl.NumberFormat(n,{...a,style:"currency"});return l=>s.format(l)}),datetime:Qr((n,a)=>{const s=new Intl.DateTimeFormat(n,{...a});return l=>s.format(l)}),relativetime:Qr((n,a)=>{const s=new Intl.RelativeTimeFormat(n,{...a});return l=>s.format(l,a.range||"day")}),list:Qr((n,a)=>{const s=new Intl.ListFormat(n,{...a});return l=>s.format(l)})},this.init(t)}init(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{interpolation:{}};this.formatSeparator=n.interpolation.formatSeparator||","}add(t,n){this.formats[t.toLowerCase().trim()]=n}addCached(t,n){this.formats[t.toLowerCase().trim()]=Qr(n)}format(t,n,a){let s=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};const l=n.split(this.formatSeparator);if(l.length>1&&l[0].indexOf("(")>1&&l[0].indexOf(")")<0&&l.find(f=>f.indexOf(")")>-1)){const f=l.findIndex(d=>d.indexOf(")")>-1);l[0]=[l[0],...l.splice(1,f)].join(this.formatSeparator)}return l.reduce((f,d)=>{var g;const{formatName:h,formatOptions:m}=Oz(d);if(this.formats[h]){let v=f;try{const x=((g=s==null?void 0:s.formatParams)==null?void 0:g[s.interpolationkey])||{},w=x.locale||x.lng||s.locale||s.lng||a;v=this.formats[h](f,w,{...m,...s,...x})}catch(x){this.logger.warn(x)}return v}else this.logger.warn(`there was no format function for ${h}`);return f},t)}}const zz=(e,t)=>{e.pending[t]!==void 0&&(delete e.pending[t],e.pendingCount--)};class Dz extends Sd{constructor(t,n,a){var l,u;let s=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};super(),this.backend=t,this.store=n,this.services=a,this.languageUtils=a.languageUtils,this.options=s,this.logger=gi.create("backendConnector"),this.waitingReads=[],this.maxParallelReads=s.maxParallelReads||10,this.readingCalls=0,this.maxRetries=s.maxRetries>=0?s.maxRetries:5,this.retryTimeout=s.retryTimeout>=1?s.retryTimeout:350,this.state={},this.queue=[],(u=(l=this.backend)==null?void 0:l.init)==null||u.call(l,a,s.backend,s)}queueLoad(t,n,a,s){const l={},u={},f={},d={};return t.forEach(h=>{let m=!0;n.forEach(g=>{const v=`${h}|${g}`;!a.reload&&this.store.hasResourceBundle(h,g)?this.state[v]=2:this.state[v]<0||(this.state[v]===1?u[v]===void 0&&(u[v]=!0):(this.state[v]=1,m=!1,u[v]===void 0&&(u[v]=!0),l[v]===void 0&&(l[v]=!0),d[g]===void 0&&(d[g]=!0)))}),m||(f[h]=!0)}),(Object.keys(l).length||Object.keys(u).length)&&this.queue.push({pending:u,pendingCount:Object.keys(u).length,loaded:{},errors:[],callback:s}),{toLoad:Object.keys(l),pending:Object.keys(u),toLoadLanguages:Object.keys(f),toLoadNamespaces:Object.keys(d)}}loaded(t,n,a){const s=t.split("|"),l=s[0],u=s[1];n&&this.emit("failedLoading",l,u,n),!n&&a&&this.store.addResourceBundle(l,u,a,void 0,void 0,{skipCopy:!0}),this.state[t]=n?-1:2,n&&a&&(this.state[t]=0);const f={};this.queue.forEach(d=>{xz(d.loaded,[l],u),zz(d,t),n&&d.errors.push(n),d.pendingCount===0&&!d.done&&(Object.keys(d.loaded).forEach(h=>{f[h]||(f[h]={});const m=d.loaded[h];m.length&&m.forEach(g=>{f[h][g]===void 0&&(f[h][g]=!0)})}),d.done=!0,d.errors.length?d.callback(d.errors):d.callback())}),this.emit("loaded",f),this.queue=this.queue.filter(d=>!d.done)}read(t,n,a){let s=arguments.length>3&&arguments[3]!==void 0?arguments[3]:0,l=arguments.length>4&&arguments[4]!==void 0?arguments[4]:this.retryTimeout,u=arguments.length>5?arguments[5]:void 0;if(!t.length)return u(null,{});if(this.readingCalls>=this.maxParallelReads){this.waitingReads.push({lng:t,ns:n,fcName:a,tried:s,wait:l,callback:u});return}this.readingCalls++;const f=(h,m)=>{if(this.readingCalls--,this.waitingReads.length>0){const g=this.waitingReads.shift();this.read(g.lng,g.ns,g.fcName,g.tried,g.wait,g.callback)}if(h&&m&&s<this.maxRetries){setTimeout(()=>{this.read.call(this,t,n,a,s+1,l*2,u)},l);return}u(h,m)},d=this.backend[a].bind(this.backend);if(d.length===2){try{const h=d(t,n);h&&typeof h.then=="function"?h.then(m=>f(null,m)).catch(f):f(null,h)}catch(h){f(h)}return}return d(t,n,f)}prepareLoading(t,n){let a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},s=arguments.length>3?arguments[3]:void 0;if(!this.backend)return this.logger.warn("No backend was added via i18next.use. Will not load resources."),s&&s();ke(t)&&(t=this.languageUtils.toResolveHierarchy(t)),ke(n)&&(n=[n]);const l=this.queueLoad(t,n,a,s);if(!l.toLoad.length)return l.pending.length||s(),null;l.toLoad.forEach(u=>{this.loadOne(u)})}load(t,n,a){this.prepareLoading(t,n,{},a)}reload(t,n,a){this.prepareLoading(t,n,{reload:!0},a)}loadOne(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"";const a=t.split("|"),s=a[0],l=a[1];this.read(s,l,"read",void 0,void 0,(u,f)=>{u&&this.logger.warn(`${n}loading namespace ${l} for language ${s} failed`,u),!u&&f&&this.logger.log(`${n}loaded namespace ${l} for language ${s}`,f),this.loaded(t,u,f)})}saveMissing(t,n,a,s,l){var d,h,m,g,v;let u=arguments.length>5&&arguments[5]!==void 0?arguments[5]:{},f=arguments.length>6&&arguments[6]!==void 0?arguments[6]:()=>{};if((h=(d=this.services)==null?void 0:d.utils)!=null&&h.hasLoadedNamespace&&!((g=(m=this.services)==null?void 0:m.utils)!=null&&g.hasLoadedNamespace(n))){this.logger.warn(`did not save key "${a}" as the namespace "${n}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");return}if(!(a==null||a==="")){if((v=this.backend)!=null&&v.create){const x={...u,isUpdate:l},w=this.backend.create.bind(this.backend);if(w.length<6)try{let k;w.length===5?k=w(t,n,a,s,x):k=w(t,n,a,s),k&&typeof k.then=="function"?k.then(T=>f(null,T)).catch(f):f(null,k)}catch(k){f(k)}else w(t,n,a,s,f,x)}!t||!t[0]||this.store.addResource(t[0],n,a,s)}}}const Ix=()=>({debug:!1,initAsync:!0,ns:["translation"],defaultNS:["translation"],fallbackLng:["dev"],fallbackNS:!1,supportedLngs:!1,nonExplicitSupportedLngs:!1,load:"all",preload:!1,simplifyPluralSuffix:!0,keySeparator:".",nsSeparator:":",pluralSeparator:"_",contextSeparator:"_",partialBundledLanguages:!1,saveMissing:!1,updateMissing:!1,saveMissingTo:"fallback",saveMissingPlurals:!0,missingKeyHandler:!1,missingInterpolationHandler:!1,postProcess:!1,postProcessPassResolved:!1,returnNull:!1,returnEmptyString:!0,returnObjects:!1,joinArrays:!1,returnedObjectHandler:!1,parseMissingKeyHandler:!1,appendNamespaceToMissingKey:!1,appendNamespaceToCIMode:!1,overloadTranslationOptionHandler:e=>{let t={};if(typeof e[1]=="object"&&(t=e[1]),ke(e[1])&&(t.defaultValue=e[1]),ke(e[2])&&(t.tDescription=e[2]),typeof e[2]=="object"||typeof e[3]=="object"){const n=e[3]||e[2];Object.keys(n).forEach(a=>{t[a]=n[a]})}return t},interpolation:{escapeValue:!0,format:e=>e,prefix:"{{",suffix:"}}",formatSeparator:",",unescapePrefix:"-",nestingPrefix:"$t(",nestingSuffix:")",nestingOptionsSeparator:",",maxReplaces:1e3,skipOnVariables:!0}}),$x=e=>{var t,n;return ke(e.ns)&&(e.ns=[e.ns]),ke(e.fallbackLng)&&(e.fallbackLng=[e.fallbackLng]),ke(e.fallbackNS)&&(e.fallbackNS=[e.fallbackNS]),((n=(t=e.supportedLngs)==null?void 0:t.indexOf)==null?void 0:n.call(t,"cimode"))<0&&(e.supportedLngs=e.supportedLngs.concat(["cimode"])),typeof e.initImmediate=="boolean"&&(e.initAsync=e.initImmediate),e},nu=()=>{},Nz=e=>{Object.getOwnPropertyNames(Object.getPrototypeOf(e)).forEach(n=>{typeof e[n]=="function"&&(e[n]=e[n].bind(e))})};class yl extends Sd{constructor(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=arguments.length>1?arguments[1]:void 0;if(super(),this.options=$x(t),this.services={},this.logger=gi,this.modules={external:[]},Nz(this),n&&!this.isInitialized&&!t.isClone){if(!this.options.initAsync)return this.init(t,n),this;setTimeout(()=>{this.init(t,n)},0)}}init(){var t=this;let n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=arguments.length>1?arguments[1]:void 0;this.isInitializing=!0,typeof n=="function"&&(a=n,n={}),n.defaultNS==null&&n.ns&&(ke(n.ns)?n.defaultNS=n.ns:n.ns.indexOf("translation")<0&&(n.defaultNS=n.ns[0]));const s=Ix();this.options={...s,...this.options,...$x(n)},this.options.interpolation={...s.interpolation,...this.options.interpolation},n.keySeparator!==void 0&&(this.options.userDefinedKeySeparator=n.keySeparator),n.nsSeparator!==void 0&&(this.options.userDefinedNsSeparator=n.nsSeparator);const l=m=>m?typeof m=="function"?new m:m:null;if(!this.options.isClone){this.modules.logger?gi.init(l(this.modules.logger),this.options):gi.init(null,this.options);let m;this.modules.formatter?m=this.modules.formatter:m=Lz;const g=new Vx(this.options);this.store=new zx(this.options.resources,this.options);const v=this.services;v.logger=gi,v.resourceStore=this.store,v.languageUtils=g,v.pluralResolver=new jz(g,{prepend:this.options.pluralSeparator,simplifyPluralSuffix:this.options.simplifyPluralSuffix}),m&&(!this.options.interpolation.format||this.options.interpolation.format===s.interpolation.format)&&(v.formatter=l(m),v.formatter.init(v,this.options),this.options.interpolation.format=v.formatter.format.bind(v.formatter)),v.interpolator=new Rz(this.options),v.utils={hasLoadedNamespace:this.hasLoadedNamespace.bind(this)},v.backendConnector=new Dz(l(this.modules.backend),v.resourceStore,v,this.options),v.backendConnector.on("*",function(x){for(var w=arguments.length,k=new Array(w>1?w-1:0),T=1;T<w;T++)k[T-1]=arguments[T];t.emit(x,...k)}),this.modules.languageDetector&&(v.languageDetector=l(this.modules.languageDetector),v.languageDetector.init&&v.languageDetector.init(v,this.options.detection,this.options)),this.modules.i18nFormat&&(v.i18nFormat=l(this.modules.i18nFormat),v.i18nFormat.init&&v.i18nFormat.init(this)),this.translator=new Wu(this.services,this.options),this.translator.on("*",function(x){for(var w=arguments.length,k=new Array(w>1?w-1:0),T=1;T<w;T++)k[T-1]=arguments[T];t.emit(x,...k)}),this.modules.external.forEach(x=>{x.init&&x.init(this)})}if(this.format=this.options.interpolation.format,a||(a=nu),this.options.fallbackLng&&!this.services.languageDetector&&!this.options.lng){const m=this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);m.length>0&&m[0]!=="dev"&&(this.options.lng=m[0])}!this.services.languageDetector&&!this.options.lng&&this.logger.warn("init: no languageDetector is used and no lng is defined"),["getResource","hasResourceBundle","getResourceBundle","getDataByLanguage"].forEach(m=>{this[m]=function(){return t.store[m](...arguments)}}),["addResource","addResources","addResourceBundle","removeResourceBundle"].forEach(m=>{this[m]=function(){return t.store[m](...arguments),t}});const d=Po(),h=()=>{const m=(g,v)=>{this.isInitializing=!1,this.isInitialized&&!this.initializedStoreOnce&&this.logger.warn("init: i18next is already initialized. You should call init just once!"),this.isInitialized=!0,this.options.isClone||this.logger.log("initialized",this.options),this.emit("initialized",this.options),d.resolve(v),a(g,v)};if(this.languages&&!this.isInitialized)return m(null,this.t.bind(this));this.changeLanguage(this.options.lng,m)};return this.options.resources||!this.options.initAsync?h():setTimeout(h,0),d}loadResources(t){var l,u;let a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:nu;const s=ke(t)?t:this.language;if(typeof t=="function"&&(a=t),!this.options.resources||this.options.partialBundledLanguages){if((s==null?void 0:s.toLowerCase())==="cimode"&&(!this.options.preload||this.options.preload.length===0))return a();const f=[],d=h=>{if(!h||h==="cimode")return;this.services.languageUtils.toResolveHierarchy(h).forEach(g=>{g!=="cimode"&&f.indexOf(g)<0&&f.push(g)})};s?d(s):this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(m=>d(m)),(u=(l=this.options.preload)==null?void 0:l.forEach)==null||u.call(l,h=>d(h)),this.services.backendConnector.load(f,this.options.ns,h=>{!h&&!this.resolvedLanguage&&this.language&&this.setResolvedLanguage(this.language),a(h)})}else a(null)}reloadResources(t,n,a){const s=Po();return typeof t=="function"&&(a=t,t=void 0),typeof n=="function"&&(a=n,n=void 0),t||(t=this.languages),n||(n=this.options.ns),a||(a=nu),this.services.backendConnector.reload(t,n,l=>{s.resolve(),a(l)}),s}use(t){if(!t)throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");if(!t.type)throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");return t.type==="backend"&&(this.modules.backend=t),(t.type==="logger"||t.log&&t.warn&&t.error)&&(this.modules.logger=t),t.type==="languageDetector"&&(this.modules.languageDetector=t),t.type==="i18nFormat"&&(this.modules.i18nFormat=t),t.type==="postProcessor"&&q3.addPostProcessor(t),t.type==="formatter"&&(this.modules.formatter=t),t.type==="3rdParty"&&this.modules.external.push(t),this}setResolvedLanguage(t){if(!(!t||!this.languages)&&!(["cimode","dev"].indexOf(t)>-1))for(let n=0;n<this.languages.length;n++){const a=this.languages[n];if(!(["cimode","dev"].indexOf(a)>-1)&&this.store.hasLanguageSomeTranslations(a)){this.resolvedLanguage=a;break}}}changeLanguage(t,n){var a=this;this.isLanguageChangingTo=t;const s=Po();this.emit("languageChanging",t);const l=d=>{this.language=d,this.languages=this.services.languageUtils.toResolveHierarchy(d),this.resolvedLanguage=void 0,this.setResolvedLanguage(d)},u=(d,h)=>{h?(l(h),this.translator.changeLanguage(h),this.isLanguageChangingTo=void 0,this.emit("languageChanged",h),this.logger.log("languageChanged",h)):this.isLanguageChangingTo=void 0,s.resolve(function(){return a.t(...arguments)}),n&&n(d,function(){return a.t(...arguments)})},f=d=>{var m,g;!t&&!d&&this.services.languageDetector&&(d=[]);const h=ke(d)?d:this.services.languageUtils.getBestMatchFromCodes(d);h&&(this.language||l(h),this.translator.language||this.translator.changeLanguage(h),(g=(m=this.services.languageDetector)==null?void 0:m.cacheUserLanguage)==null||g.call(m,h)),this.loadResources(h,v=>{u(v,h)})};return!t&&this.services.languageDetector&&!this.services.languageDetector.async?f(this.services.languageDetector.detect()):!t&&this.services.languageDetector&&this.services.languageDetector.async?this.services.languageDetector.detect.length===0?this.services.languageDetector.detect().then(f):this.services.languageDetector.detect(f):f(t),s}getFixedT(t,n,a){var s=this;const l=function(u,f){let d;if(typeof f!="object"){for(var h=arguments.length,m=new Array(h>2?h-2:0),g=2;g<h;g++)m[g-2]=arguments[g];d=s.options.overloadTranslationOptionHandler([u,f].concat(m))}else d={...f};d.lng=d.lng||l.lng,d.lngs=d.lngs||l.lngs,d.ns=d.ns||l.ns,d.keyPrefix!==""&&(d.keyPrefix=d.keyPrefix||a||l.keyPrefix);const v=s.options.keySeparator||".";let x;return d.keyPrefix&&Array.isArray(u)?x=u.map(w=>`${d.keyPrefix}${v}${w}`):x=d.keyPrefix?`${d.keyPrefix}${v}${u}`:u,s.t(x,d)};return ke(t)?l.lng=t:l.lngs=t,l.ns=n,l.keyPrefix=a,l}t(){var s;for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return(s=this.translator)==null?void 0:s.translate(...n)}exists(){var s;for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return(s=this.translator)==null?void 0:s.exists(...n)}setDefaultNamespace(t){this.options.defaultNS=t}hasLoadedNamespace(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(!this.isInitialized)return this.logger.warn("hasLoadedNamespace: i18next was not initialized",this.languages),!1;if(!this.languages||!this.languages.length)return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty",this.languages),!1;const a=n.lng||this.resolvedLanguage||this.languages[0],s=this.options?this.options.fallbackLng:!1,l=this.languages[this.languages.length-1];if(a.toLowerCase()==="cimode")return!0;const u=(f,d)=>{const h=this.services.backendConnector.state[`${f}|${d}`];return h===-1||h===0||h===2};if(n.precheck){const f=n.precheck(this,u);if(f!==void 0)return f}return!!(this.hasResourceBundle(a,t)||!this.services.backendConnector.backend||this.options.resources&&!this.options.partialBundledLanguages||u(a,t)&&(!s||u(l,t)))}loadNamespaces(t,n){const a=Po();return this.options.ns?(ke(t)&&(t=[t]),t.forEach(s=>{this.options.ns.indexOf(s)<0&&this.options.ns.push(s)}),this.loadResources(s=>{a.resolve(),n&&n(s)}),a):(n&&n(),Promise.resolve())}loadLanguages(t,n){const a=Po();ke(t)&&(t=[t]);const s=this.options.preload||[],l=t.filter(u=>s.indexOf(u)<0&&this.services.languageUtils.isSupportedCode(u));return l.length?(this.options.preload=s.concat(l),this.loadResources(u=>{a.resolve(),n&&n(u)}),a):(n&&n(),Promise.resolve())}dir(t){var s,l;if(t||(t=this.resolvedLanguage||(((s=this.languages)==null?void 0:s.length)>0?this.languages[0]:this.language)),!t)return"rtl";const n=["ar","shu","sqr","ssh","xaa","yhd","yud","aao","abh","abv","acm","acq","acw","acx","acy","adf","ads","aeb","aec","afb","ajp","apc","apd","arb","arq","ars","ary","arz","auz","avl","ayh","ayl","ayn","ayp","bbz","pga","he","iw","ps","pbt","pbu","pst","prp","prd","ug","ur","ydd","yds","yih","ji","yi","hbo","men","xmn","fa","jpr","peo","pes","prs","dv","sam","ckb"],a=((l=this.services)==null?void 0:l.languageUtils)||new Vx(Ix());return n.indexOf(a.getLanguagePartFromCode(t))>-1||t.toLowerCase().indexOf("-arab")>1?"rtl":"ltr"}static createInstance(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=arguments.length>1?arguments[1]:void 0;return new yl(t,n)}cloneInstance(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:nu;const a=t.forkResourceStore;a&&delete t.forkResourceStore;const s={...this.options,...t,isClone:!0},l=new yl(s);if((t.debug!==void 0||t.prefix!==void 0)&&(l.logger=l.logger.clone(t)),["store","services","language"].forEach(f=>{l[f]=this[f]}),l.services={...this.services},l.services.utils={hasLoadedNamespace:l.hasLoadedNamespace.bind(l)},a){const f=Object.keys(this.store.data).reduce((d,h)=>(d[h]={...this.store.data[h]},Object.keys(d[h]).reduce((m,g)=>(m[g]={...d[h][g]},m),{})),{});l.store=new zx(f,s),l.services.resourceStore=l.store}return l.translator=new Wu(l.services,s),l.translator.on("*",function(f){for(var d=arguments.length,h=new Array(d>1?d-1:0),m=1;m<d;m++)h[m-1]=arguments[m];l.emit(f,...h)}),l.init(s,n),l.translator.options=s,l.translator.backendConnector.services.utils={hasLoadedNamespace:l.hasLoadedNamespace.bind(l)},l}toJSON(){return{options:this.options,store:this.store,language:this.language,languages:this.languages,resolvedLanguage:this.resolvedLanguage}}}const Vt=yl.createInstance();Vt.createInstance=yl.createInstance;Vt.createInstance;Vt.dir;Vt.init;Vt.loadResources;Vt.reloadResources;Vt.use;Vt.changeLanguage;Vt.getFixedT;Vt.t;Vt.exists;Vt.setDefaultNamespace;Vt.hasLoadedNamespace;Vt.loadNamespaces;Vt.loadLanguages;function Vz(e,t){var n=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=_z(e))||t){n&&(e=n);var a=0,s=function(){};return{s,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(h){throw h},f:s}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var l,u=!0,f=!1;return{s:function(){n=n.call(e)},n:function(){var h=n.next();return u=h.done,h},e:function(h){f=!0,l=h},f:function(){try{u||n.return==null||n.return()}finally{if(f)throw l}}}}function _z(e,t){if(e){if(typeof e=="string")return Ux(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Ux(e,t):void 0}}function Ux(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function Dm(e){"@babel/helpers - typeof";return Dm=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Dm(e)}var G3=["__proto__","constructor","prototype"];function W3(e){return!(typeof e!="string"||e.length===0||e.length>128||G3.indexOf(e)>-1||e.indexOf("..")>-1||e.indexOf("\\")>-1||/[?#%\s@]/.test(e)||/[\x00-\x1F\x7F]/.test(e))}function K3(e){return!(!W3(e)||e.indexOf("/")>-1)}function Pz(e){return W3(e)}var Bz={lng:K3,ns:Pz};function iu(e){return typeof e!="string"?e:e.replace(/[\r\n\x00-\x1F\x7F]/g," ")}function Iz(e){if(typeof e!="string"||e.length===0)return e;try{var t=new URL(e);return t.username||t.password?(t.username="",t.password="",t.toString()):e}catch{return e.replace(/(\/\/)[^/@\s]+@/g,"$1")}}function Y3(){return typeof XMLHttpRequest=="function"||(typeof XMLHttpRequest>"u"?"undefined":Dm(XMLHttpRequest))==="object"}function $z(e){return!!e&&typeof e.then=="function"}function Uz(e){return $z(e)?e:Promise.resolve(e)}var Hz=/\{\{(.+?)\}\}/g;function Hx(e,t){var n=!1,a=e.replace(Hz,function(s,l){var u=l.trim();if(G3.indexOf(u)>-1)return s;var f=t[u];if(f==null)return s;var d=Bz[u]||K3,h=String(f).split("+"),m=Vz(h),g;try{for(m.s();!(g=m.n()).done;){var v=g.value;if(!d(v))return n=!0,s}}catch(x){m.e(x)}finally{m.f()}return h.join("+")});return n?null:a}function Fx(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(s){return Object.getOwnPropertyDescriptor(e,s).enumerable})),n.push.apply(n,a)}return n}function qx(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Fx(Object(n),!0).forEach(function(a){Fz(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Fx(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Fz(e,t,n){return(t=qz(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function qz(e){var t=Gz(e,"string");return lr(t)=="symbol"?t:t+""}function Gz(e,t){if(lr(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(lr(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function lr(e){"@babel/helpers - typeof";return lr=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},lr(e)}var Ea=typeof fetch=="function"?fetch:void 0;typeof global<"u"&&global.fetch?Ea=global.fetch:typeof window<"u"&&window.fetch&&(Ea=window.fetch);var vl;Y3()&&(typeof global<"u"&&global.XMLHttpRequest?vl=global.XMLHttpRequest:typeof window<"u"&&window.XMLHttpRequest&&(vl=window.XMLHttpRequest));var Ku;typeof ActiveXObject=="function"&&(typeof global<"u"&&global.ActiveXObject?Ku=global.ActiveXObject:typeof window<"u"&&window.ActiveXObject&&(Ku=window.ActiveXObject));typeof Ea!="function"&&(Ea=void 0);if(!Ea&&!vl&&!Ku)try{bt(()=>import("./D9K2mZ7e.js").then(e=>e.b),[]).then(function(e){Ea=e.default}).catch(function(){})}catch{}var X3=["__proto__","constructor","prototype"],Nm=function(t,n){if(n&&lr(n)==="object"){for(var a="",s=0,l=Object.keys(n);s<l.length;s++){var u=l[s];X3.indexOf(u)>-1||(a+="&"+encodeURIComponent(u)+"="+encodeURIComponent(n[u]))}if(!a)return t;t=t+(t.indexOf("?")!==-1?"&":"?")+a.slice(1)}return t},Gx=function(t,n,a,s){var l=function(d){if(!d.ok)return a(d.statusText||"Error",{status:d.status});d.text().then(function(h){a(null,{status:d.status,data:h})}).catch(a)};if(s){var u=s(t,n);if(u instanceof Promise){u.then(l).catch(a);return}}typeof fetch=="function"?fetch(t,n).then(l).catch(a):Ea(t,n).then(l).catch(a)},Wz=function(t,n,a,s){t.queryStringParams&&(n=Nm(n,t.queryStringParams));var l=qx({},typeof t.customHeaders=="function"?t.customHeaders():t.customHeaders);typeof window>"u"&&typeof global<"u"&&typeof global.process<"u"&&global.process.versions&&global.process.versions.node&&(l["User-Agent"]="i18next-http-backend (node/".concat(global.process.version,"; ").concat(global.process.platform," ").concat(global.process.arch,")")),a&&(l["Content-Type"]="application/json");var u=typeof t.requestOptions=="function"?t.requestOptions(a):t.requestOptions,f=qx({method:a?"POST":"GET",body:a?t.stringify(a):void 0,headers:l},t._omitFetchOptions?{}:u),d=typeof t.alternateFetch=="function"&&t.alternateFetch.length>=1?t.alternateFetch:void 0;try{Gx(n,f,s,d)}catch(h){if(!u||Object.keys(u).length===0||!h.message||h.message.indexOf("not implemented")<0)return s(h);try{Object.keys(u).forEach(function(m){delete f[m]}),Gx(n,f,s,d),t._omitFetchOptions=!0}catch(m){s(m)}}},Kz=function(t,n,a,s){a&&lr(a)==="object"&&(a=Nm("",a).slice(1)),t.queryStringParams&&(n=Nm(n,t.queryStringParams));try{var l=vl?new vl:new Ku("MSXML2.XMLHTTP.3.0");l.open(a?"POST":"GET",n,1),t.crossDomain||l.setRequestHeader("X-Requested-With","XMLHttpRequest"),l.withCredentials=!!t.withCredentials,a&&l.setRequestHeader("Content-Type","application/x-www-form-urlencoded"),l.overrideMimeType&&l.overrideMimeType("application/json");var u=t.customHeaders;if(u=typeof u=="function"?u():u,u)for(var f=0,d=Object.keys(u);f<d.length;f++){var h=d[f];X3.indexOf(h)>-1||l.setRequestHeader(h,u[h])}l.onreadystatechange=function(){l.readyState>3&&s(l.status>=400?l.statusText:null,{status:l.status,data:l.responseText})},l.send(a)}catch(m){console&&console.log(m)}},Yz=function(t,n,a,s){if(typeof a=="function"&&(s=a,a=void 0),s=s||function(){},Ea&&n.indexOf("file:")!==0)return Wz(t,n,a,s);if(Y3()||typeof ActiveXObject=="function")return Kz(t,n,a,s);s(new Error("No fetch and no xhr implementation found!"))};function Ss(e){"@babel/helpers - typeof";return Ss=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Ss(e)}function Wx(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(s){return Object.getOwnPropertyDescriptor(e,s).enumerable})),n.push.apply(n,a)}return n}function wp(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Wx(Object(n),!0).forEach(function(a){Z3(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Wx(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Xz(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function Zz(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,Q3(a.key),a)}}function Qz(e,t,n){return t&&Zz(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function Z3(e,t,n){return(t=Q3(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Q3(e){var t=Jz(e,"string");return Ss(t)=="symbol"?t:t+""}function Jz(e,t){if(Ss(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(Ss(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}var eD=function(){return{loadPath:"/locales/{{lng}}/{{ns}}.json",addPath:"/locales/add/{{lng}}/{{ns}}",parse:function(n){return JSON.parse(n)},stringify:JSON.stringify,parsePayload:function(n,a,s){return Z3({},a,s||"")},parseLoadPayload:function(n,a){},request:Yz,reloadInterval:typeof window<"u"?!1:3600*1e3,customHeaders:{},queryStringParams:{},crossDomain:!1,withCredentials:!1,overrideMimeType:!1,requestOptions:{mode:"cors",credentials:"same-origin",cache:"default"}}},J3=function(){function e(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};Xz(this,e),this.services=t,this.options=n,this.allOptions=a,this.type="backend",this.init(t,n,a)}return Qz(e,[{key:"init",value:function(n){var a=this,s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},l=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.services=n,this.options=wp(wp(wp({},eD()),this.options||{}),s),this.allOptions=l,this.services&&this.options.reloadInterval){var u=setInterval(function(){return a.reload()},this.options.reloadInterval);Ss(u)==="object"&&typeof u.unref=="function"&&u.unref()}}},{key:"readMulti",value:function(n,a,s){this._readAny(n,n,a,a,s)}},{key:"read",value:function(n,a,s){this._readAny([n],n,[a],a,s)}},{key:"_readAny",value:function(n,a,s,l,u){var f=this,d=this.options.loadPath;typeof this.options.loadPath=="function"&&(d=this.options.loadPath(n,s)),d=Uz(d),d.then(function(h){if(!h)return u(null,{});var m=Hx(h,{lng:n.join("+"),ns:s.join("+")});if(m==null){var g=n.map(iu).join(", "),v=s.map(iu).join(", ");return u(new Error("i18next-http-backend: unsafe lng/ns value — refusing to build request URL for languages=["+g+"] namespaces=["+v+"]"),!1)}f.loadUrl(m,u,a,l)})}},{key:"loadUrl",value:function(n,a,s,l){var u=this,f=typeof s=="string"?[s]:s,d=typeof l=="string"?[l]:l,h=this.options.parseLoadPayload(f,d),m=iu(Iz(n));this.options.request(this.options,n,h,function(g,v){if(v&&(v.status>=500&&v.status<600||!v.status))return a("failed loading "+m+"; status code: "+v.status,!0);if(v&&v.status>=400&&v.status<500)return a("failed loading "+m+"; status code: "+v.status,!1);if(!v&&g&&g.message){var x=g.message.toLowerCase(),w=["failed","fetch","network","load"].find(function(C){return x.indexOf(C)>-1});if(w)return a("failed loading "+m+": "+iu(g.message),!0)}if(g)return a(g,!1);var k,T;try{typeof v.data=="string"?k=u.options.parse(v.data,s,l):k=v.data}catch{T="failed parsing "+m+" to json"}if(T)return a(T,!1);a(null,k)})}},{key:"create",value:function(n,a,s,l,u){var f=this;if(this.options.addPath){typeof n=="string"&&(n=[n]);var d=this.options.parsePayload(a,s,l),h=0,m=[],g=[];n.forEach(function(v){var x=f.options.addPath;typeof f.options.addPath=="function"&&(x=f.options.addPath(v,a));var w=Hx(x,{lng:v,ns:a});if(w==null){h+=1,u&&h===n.length&&u(m,g);return}f.options.request(f.options,w,d,function(k,T){h+=1,m.push(k),g.push(T),h===n.length&&typeof u=="function"&&u(m,g)})})}}},{key:"reload",value:function(){var n=this,a=this.services,s=a.backendConnector,l=a.languageUtils,u=a.logger,f=s.language;if(!(f&&f.toLowerCase()==="cimode")){var d=[],h=function(g){var v=l.toResolveHierarchy(g);v.forEach(function(x){d.indexOf(x)<0&&d.push(x)})};h(f),this.allOptions.preload&&this.allOptions.preload.forEach(function(m){return h(m)}),d.forEach(function(m){n.allOptions.ns.forEach(function(g){s.read(m,g,"read",null,null,function(v,x){v&&u.warn("loading namespace ".concat(g," for language ").concat(m," failed"),v),!v&&x&&u.log("loaded namespace ".concat(g," for language ").concat(m),x),s.loaded("".concat(m,"|").concat(g),v,x)})})})}}}])}();J3.type="backend";const{slice:tD,forEach:nD}=[];function iD(e){return nD.call(tD.call(arguments,1),t=>{if(t)for(const n in t)e[n]===void 0&&(e[n]=t[n])}),e}function aD(e){return typeof e!="string"?!1:[/<\s*script.*?>/i,/<\s*\/\s*script\s*>/i,/<\s*img.*?on\w+\s*=/i,/<\s*\w+\s*on\w+\s*=.*?>/i,/javascript\s*:/i,/vbscript\s*:/i,/expression\s*\(/i,/eval\s*\(/i,/alert\s*\(/i,/document\.cookie/i,/document\.write\s*\(/i,/window\.location/i,/innerHTML/i].some(n=>n.test(e))}const Kx=/^[\u0009\u0020-\u007e\u0080-\u00ff]+$/,rD=function(e,t){const a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{path:"/"},s=encodeURIComponent(t);let l=`${e}=${s}`;if(a.maxAge>0){const u=a.maxAge-0;if(Number.isNaN(u))throw new Error("maxAge should be a Number");l+=`; Max-Age=${Math.floor(u)}`}if(a.domain){if(!Kx.test(a.domain))throw new TypeError("option domain is invalid");l+=`; Domain=${a.domain}`}if(a.path){if(!Kx.test(a.path))throw new TypeError("option path is invalid");l+=`; Path=${a.path}`}if(a.expires){if(typeof a.expires.toUTCString!="function")throw new TypeError("option expires is invalid");l+=`; Expires=${a.expires.toUTCString()}`}if(a.httpOnly&&(l+="; HttpOnly"),a.secure&&(l+="; Secure"),a.sameSite)switch(typeof a.sameSite=="string"?a.sameSite.toLowerCase():a.sameSite){case!0:l+="; SameSite=Strict";break;case"lax":l+="; SameSite=Lax";break;case"strict":l+="; SameSite=Strict";break;case"none":l+="; SameSite=None";break;default:throw new TypeError("option sameSite is invalid")}return a.partitioned&&(l+="; Partitioned"),l},Yx={create(e,t,n,a){let s=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{path:"/",sameSite:"strict"};n&&(s.expires=new Date,s.expires.setTime(s.expires.getTime()+n*60*1e3)),a&&(s.domain=a),document.cookie=rD(e,t,s)},read(e){const t=`${e}=`,n=document.cookie.split(";");for(let a=0;a<n.length;a++){let s=n[a];for(;s.charAt(0)===" ";)s=s.substring(1,s.length);if(s.indexOf(t)===0)return s.substring(t.length,s.length)}return null},remove(e,t){this.create(e,"",-1,t)}};var sD={name:"cookie",lookup(e){let{lookupCookie:t}=e;if(t&&typeof document<"u")return Yx.read(t)||void 0},cacheUserLanguage(e,t){let{lookupCookie:n,cookieMinutes:a,cookieDomain:s,cookieOptions:l}=t;n&&typeof document<"u"&&Yx.create(n,e,a,s,l)}},oD={name:"querystring",lookup(e){var a;let{lookupQuerystring:t}=e,n;if(typeof window<"u"){let{search:s}=window.location;!window.location.search&&((a=window.location.hash)==null?void 0:a.indexOf("?"))>-1&&(s=window.location.hash.substring(window.location.hash.indexOf("?")));const u=s.substring(1).split("&");for(let f=0;f<u.length;f++){const d=u[f].indexOf("=");d>0&&u[f].substring(0,d)===t&&(n=u[f].substring(d+1))}}return n}},lD={name:"hash",lookup(e){var s;let{lookupHash:t,lookupFromHashIndex:n}=e,a;if(typeof window<"u"){const{hash:l}=window.location;if(l&&l.length>2){const u=l.substring(1);if(t){const f=u.split("&");for(let d=0;d<f.length;d++){const h=f[d].indexOf("=");h>0&&f[d].substring(0,h)===t&&(a=f[d].substring(h+1))}}if(a)return a;if(!a&&n>-1){const f=l.match(/\/([a-zA-Z-]*)/g);return Array.isArray(f)?(s=f[typeof n=="number"?n:0])==null?void 0:s.replace("/",""):void 0}}}return a}};let Jr=null;const Xx=()=>{if(Jr!==null)return Jr;try{if(Jr=typeof window<"u"&&window.localStorage!==null,!Jr)return!1;const e="i18next.translate.boo";window.localStorage.setItem(e,"foo"),window.localStorage.removeItem(e)}catch{Jr=!1}return Jr};var cD={name:"localStorage",lookup(e){let{lookupLocalStorage:t}=e;if(t&&Xx())return window.localStorage.getItem(t)||void 0},cacheUserLanguage(e,t){let{lookupLocalStorage:n}=t;n&&Xx()&&window.localStorage.setItem(n,e)}};let es=null;const Zx=()=>{if(es!==null)return es;try{if(es=typeof window<"u"&&window.sessionStorage!==null,!es)return!1;const e="i18next.translate.boo";window.sessionStorage.setItem(e,"foo"),window.sessionStorage.removeItem(e)}catch{es=!1}return es};var uD={name:"sessionStorage",lookup(e){let{lookupSessionStorage:t}=e;if(t&&Zx())return window.sessionStorage.getItem(t)||void 0},cacheUserLanguage(e,t){let{lookupSessionStorage:n}=t;n&&Zx()&&window.sessionStorage.setItem(n,e)}},dD={name:"navigator",lookup(e){const t=[];if(typeof navigator<"u"){const{languages:n,userLanguage:a,language:s}=navigator;if(n)for(let l=0;l<n.length;l++)t.push(n[l]);a&&t.push(a),s&&t.push(s)}return t.length>0?t:void 0}},fD={name:"htmlTag",lookup(e){let{htmlTag:t}=e,n;const a=t||(typeof document<"u"?document.documentElement:null);return a&&typeof a.getAttribute=="function"&&(n=a.getAttribute("lang")),n}},hD={name:"path",lookup(e){var s;let{lookupFromPathIndex:t}=e;if(typeof window>"u")return;const n=window.location.pathname.match(/\/([a-zA-Z-]*)/g);return Array.isArray(n)?(s=n[typeof t=="number"?t:0])==null?void 0:s.replace("/",""):void 0}},pD={name:"subdomain",lookup(e){var s,l;let{lookupFromSubdomainIndex:t}=e;const n=typeof t=="number"?t+1:1,a=typeof window<"u"&&((l=(s=window.location)==null?void 0:s.hostname)==null?void 0:l.match(/^(\w{2,5})\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i));if(a)return a[n]}};let ew=!1;try{document.cookie,ew=!0}catch{}const tw=["querystring","cookie","localStorage","sessionStorage","navigator","htmlTag"];ew||tw.splice(1,1);const mD=()=>({order:tw,lookupQuerystring:"lng",lookupCookie:"i18next",lookupLocalStorage:"i18nextLng",lookupSessionStorage:"i18nextLng",caches:["localStorage"],excludeCacheFor:["cimode"],convertDetectedLanguage:e=>e});class nw{constructor(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.type="languageDetector",this.detectors={},this.init(t,n)}init(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{languageUtils:{}},n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};this.services=t,this.options=iD(n,this.options||{},mD()),typeof this.options.convertDetectedLanguage=="string"&&this.options.convertDetectedLanguage.indexOf("15897")>-1&&(this.options.convertDetectedLanguage=s=>s.replace("-","_")),this.options.lookupFromUrlIndex&&(this.options.lookupFromPathIndex=this.options.lookupFromUrlIndex),this.i18nOptions=a,this.addDetector(sD),this.addDetector(oD),this.addDetector(cD),this.addDetector(uD),this.addDetector(dD),this.addDetector(fD),this.addDetector(hD),this.addDetector(pD),this.addDetector(lD)}addDetector(t){return this.detectors[t.name]=t,this}detect(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:this.options.order,n=[];return t.forEach(a=>{if(this.detectors[a]){let s=this.detectors[a].lookup(this.options);s&&typeof s=="string"&&(s=[s]),s&&(n=n.concat(s))}}),n=n.filter(a=>a!=null&&!aD(a)).map(a=>this.options.convertDetectedLanguage(a)),this.services&&this.services.languageUtils&&this.services.languageUtils.getBestMatchFromCodes?n:n.length>0?n[0]:null}cacheUserLanguage(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.options.caches;n&&(this.options.excludeCacheFor&&this.options.excludeCacheFor.indexOf(t)>-1||n.forEach(a=>{this.detectors[a]&&this.detectors[a].cacheUserLanguage(t,this.options)}))}}nw.type="languageDetector";const gD={de:{title:"Vielen Dank für Ihre Anfrage!",confirmed:"Ihre Nachricht ist erfolgreich bei uns eingegangen. Wir melden uns so bald wie möglich bei Ihnen.",subtitle:"Ihre Idee ist der erste Schritt. Wir kümmern uns um den nächsten.",directTitle:"Wie können wir Ihnen helfen?",direct:"Diese Seite bestätigt eine Anfrage nur direkt nach einer erfolgreichen Übermittlung.",directSubtitle:"Entdecken Sie unsere Leistungen oder starten Sie auf der Homepage.",home:"Zur Startseite",services:"Unsere Leistungen entdecken"},en:{title:"Thank you for your enquiry!",confirmed:"Your message has reached us successfully. We will get back to you as soon as possible.",subtitle:"Your idea is the first step. We will take care of the next one.",directTitle:"How can we help you?",direct:"This page confirms an enquiry only immediately after a successful submission.",directSubtitle:"Explore our services or return to the homepage.",home:"Back to homepage",services:"Explore our services"},uk:{title:"Дякуємо за ваш запит!",confirmed:"Ми успішно отримали ваше повідомлення та зв’яжемося з вами якомога швидше.",subtitle:"Ваша ідея — перший крок. Наступний ми беремо на себе.",directTitle:"Чим ми можемо вам допомогти?",direct:"Ця сторінка підтверджує запит лише одразу після його успішного надсилання.",directSubtitle:"Перегляньте наші послуги або поверніться на головну сторінку.",home:"На головну",services:"Переглянути послуги"},tr:{title:"Talebiniz için teşekkür ederiz!",confirmed:"Mesajınız bize başarıyla ulaştı. En kısa sürede sizinle iletişime geçeceğiz.",subtitle:"Fikriniz ilk adım. Bir sonraki adımı biz üstleniyoruz.",directTitle:"Size nasıl yardımcı olabiliriz?",direct:"Bu sayfa bir talebi yalnızca başarılı gönderimin hemen ardından onaylar.",directSubtitle:"Hizmetlerimizi keşfedin veya ana sayfaya dönün.",home:"Ana sayfaya dön",services:"Hizmetlerimizi keşfet"},ar:{title:"شكرًا لاستفسارك!",confirmed:"وصلتنا رسالتك بنجاح. سنتواصل معك في أقرب وقت ممكن.",subtitle:"فكرتك هي الخطوة الأولى، ونحن نتولى الخطوة التالية.",directTitle:"كيف يمكننا مساعدتك؟",direct:"تؤكد هذه الصفحة الطلب فقط بعد إرساله بنجاح مباشرةً.",directSubtitle:"اكتشف خدماتنا أو عُد إلى الصفحة الرئيسية.",home:"العودة إلى الرئيسية",services:"اكتشف خدماتنا"},pl:{title:"Dziękujemy za zapytanie!",confirmed:"Twoja wiadomość dotarła do nas pomyślnie. Skontaktujemy się z Tobą najszybciej, jak to możliwe.",subtitle:"Twój pomysł to pierwszy krok. My zajmiemy się następnym.",directTitle:"Jak możemy Ci pomóc?",direct:"Ta strona potwierdza zapytanie wyłącznie bezpośrednio po jego pomyślnym wysłaniu.",directSubtitle:"Poznaj nasze usługi lub wróć na stronę główną.",home:"Do strony głównej",services:"Poznaj nasze usługi"},ku:{title:"Spas ji bo daxwaza we!",confirmed:"Peyama we bi serkeftî gihîşt me. Em ê di demeke herî kurt de bi we re têkilî daynin.",subtitle:"Ramana we gava yekem e. Em ê gava din bi rê ve bibin.",directTitle:"Em çawa dikarin alîkariya we bikin?",direct:"Ev rûpel tenê piştî şandina serkeftî daxwazekê piştrast dike.",directSubtitle:"Xizmetên me bibînin an vegerin rûpela sereke.",home:"Vegere rûpela sereke",services:"Xizmetên me bibîne"},fa:{title:"از درخواست شما سپاسگزاریم!",confirmed:"پیام شما با موفقیت به دست ما رسید. در سریع‌ترین زمان ممکن با شما تماس می‌گیریم.",subtitle:"ایده شما گام نخست است؛ گام بعدی را ما برمی‌داریم.",directTitle:"چگونه می‌توانیم به شما کمک کنیم؟",direct:"این صفحه فقط بلافاصله پس از ارسال موفق، درخواست را تأیید می‌کند.",directSubtitle:"خدمات ما را ببینید یا به صفحه اصلی بازگردید.",home:"بازگشت به صفحه اصلی",services:"مشاهده خدمات ما"},it:{title:"Grazie per la sua richiesta!",confirmed:"Il suo messaggio ci è stato recapitato correttamente. La ricontatteremo al più presto.",subtitle:"La sua idea è il primo passo. Al prossimo pensiamo noi.",directTitle:"Come possiamo aiutarla?",direct:"Questa pagina conferma una richiesta solo subito dopo un invio riuscito.",directSubtitle:"Scopra i nostri servizi o torni alla homepage.",home:"Torna alla homepage",services:"Scopri i nostri servizi"},es:{title:"¡Gracias por su consulta!",confirmed:"Hemos recibido correctamente su mensaje. Nos pondremos en contacto con usted lo antes posible.",subtitle:"Su idea es el primer paso. Nosotros nos ocupamos del siguiente.",directTitle:"¿Cómo podemos ayudarle?",direct:"Esta página solo confirma una solicitud inmediatamente después de un envío correcto.",directSubtitle:"Descubra nuestros servicios o vuelva a la página de inicio.",home:"Volver al inicio",services:"Descubrir nuestros servicios"},el:{title:"Σας ευχαριστούμε για το αίτημά σας!",confirmed:"Το μήνυμά σας έφτασε με επιτυχία. Θα επικοινωνήσουμε μαζί σας το συντομότερο δυνατό.",subtitle:"Η ιδέα σας είναι το πρώτο βήμα. Εμείς αναλαμβάνουμε το επόμενο.",directTitle:"Πώς μπορούμε να σας βοηθήσουμε;",direct:"Αυτή η σελίδα επιβεβαιώνει ένα αίτημα μόνο αμέσως μετά την επιτυχή αποστολή του.",directSubtitle:"Ανακαλύψτε τις υπηρεσίες μας ή επιστρέψτε στην αρχική σελίδα.",home:"Στην αρχική σελίδα",services:"Δείτε τις υπηρεσίες μας"},ro:{title:"Vă mulțumim pentru solicitare!",confirmed:"Mesajul dumneavoastră a ajuns cu succes la noi. Vă vom contacta cât mai curând posibil.",subtitle:"Ideea dumneavoastră este primul pas. Noi ne ocupăm de următorul.",directTitle:"Cum vă putem ajuta?",direct:"Această pagină confirmă o solicitare doar imediat după trimiterea cu succes.",directSubtitle:"Descoperiți serviciile noastre sau reveniți la pagina principală.",home:"La pagina principală",services:"Descoperiți serviciile"},bg:{title:"Благодарим ви за запитването!",confirmed:"Съобщението ви беше получено успешно. Ще се свържем с вас възможно най-скоро.",subtitle:"Вашата идея е първата стъпка. Ние ще се погрижим за следващата.",directTitle:"Как можем да ви помогнем?",direct:"Тази страница потвърждава запитване само непосредствено след успешно изпращане.",directSubtitle:"Разгледайте услугите ни или се върнете към началната страница.",home:"Към началната страница",services:"Разгледайте услугите ни"}},bD="20261102-repaired-translations",Yg=["de","en","uk","tr","ar","pl","ku","fa","it","es","el","ro","bg"],yD=Vt.use(J3).use(nw).use(hz).init({supportedLngs:[...Yg],fallbackLng:"de",debug:!1,interpolation:{escapeValue:!1},backend:{loadPath:`/locales/{{lng}}/translation.json?v=${bD}`},detection:{order:["localStorage","navigator"],caches:["localStorage"],lookupLocalStorage:"i18nextLng"},react:{useSuspense:!1},saveMissing:!1,returnEmptyString:!1}).then(()=>(Object.entries(gD).forEach(([e,t])=>{Vt.addResourceBundle(e,"translation",{danke:t},!0,!0)}),Vt)),iw=E.createContext(void 0),vD=({children:e})=>{const{i18n:t}=Ht(),n=s=>{const l=(s||"").toLowerCase().split("-")[0];return Yg.includes(l)?l:"de"},a=s=>{t.changeLanguage(s).then(()=>{window.location.reload()})};return b.jsx(iw.Provider,{value:{language:n(t.resolvedLanguage||t.language),setLanguage:a},children:e})},aw=()=>{const e=E.useContext(iw);if(!e)throw new Error("useLanguage must be used within a LanguageProvider");return e},Qx=e=>{const t=Tx(e);return B3.includes(t)?t:typeof navigator<"u"?Tx(navigator.language):"de"},xD=()=>{const{language:e}=aw(),[t,n]=E.useState(()=>Qx(e));return E.useEffect(()=>{n(s=>s==="de"&&e!=="de"?Qx(e):s)},[e]),{assistantLanguage:t,setAssistantLanguage:n,updateLanguageFromText:s=>{const l=qL(s,t);return n(l),l}}},wD=()=>`${Date.now()}-${Math.random().toString(36).slice(2,9)}`,ba=(e,t,n,a,s,l)=>({id:wD(),role:e,content:t,createdAt:new Date().toISOString(),language:n,intent:s,confidence:l,meta:a}),SD=e=>{const t=typeof window<"u"?window.sessionStorage.getItem(jm):null;if(t)try{return JSON.parse(t)}catch{return[ba("assistant",bl[e].greeting,e)]}return[ba("assistant",bl[e].greeting,e)]},Jx=(e,t)=>{var n,a;return e.length===1&&((n=e[0])==null?void 0:n.role)==="assistant"&&((a=e[0])==null?void 0:a.content)===bl[t].greeting},kD=()=>{const{assistantLanguage:e,setAssistantLanguage:t,updateLanguageFromText:n}=xD(),[a,s]=E.useState(()=>SD(e)),[l,u]=E.useState(!1),[f,d]=E.useState(!1),[h,m]=E.useState(!1),[g,v]=E.useState(""),[x,w]=E.useState(0),[k,T]=E.useState(null),[C,A]=E.useState({language:e,source:"assistant"}),[j,D]=E.useState({language:e,source:"assistant",timezone:"Europe/Berlin"});E.useEffect(()=>{typeof window<"u"&&window.sessionStorage.setItem(jm,JSON.stringify(a))},[a]),E.useEffect(()=>{A(te=>({...te,language:e,source:"assistant"}))},[e]),E.useEffect(()=>{D(te=>({...te,language:e,source:"assistant",timezone:te.timezone??"Europe/Berlin"}))},[e]);const R=()=>{d(!0),Gn("assistant_opened")},_=()=>d(!1),N=te=>{s(U=>[...U,ba("assistant",te.answer,te.detectedLanguage,{showLeadPrompt:!!te.leadPrompt,showBookingPrompt:!!te.bookingPrompt,fallback:!!te.fallbackMode,humanHandoff:te.nextStep==="handoff"},te.detectedIntent,te.confidence)]),te.nextStep==="lead"&&T("lead"),te.nextStep==="booking"&&T("booking"),te.nextStep==="handoff"&&(T("lead"),Gn("assistant_handoff_requested"))},L=async te=>{const U=te.trim();if(!U)return;const ee=n(U),O=ba("user",U,ee),P=Jx(a,ee)?[O]:[...a,O];s(P),u(!0),v(""),Gn("assistant_message_sent",{language:ee,length:U.length});try{const B=await XL.chat({messages:P,language:ee,leadContext:C,bookingContext:j});t(B.detectedLanguage),m(!!B.fallbackMode),N(B)}catch(B){B instanceof Error&&B.message==="ASSISTANT_BACKEND_UNAVAILABLE_IN_VITE_DEV"||console.warn("Assistant backend unavailable, falling back to local knowledge.",B),m(!0),N(ZL({messages:P,language:ee,leadContext:C,bookingContext:j}))}finally{u(!1)}},W=async(te,U)=>{if(Gn("assistant_quick_reply_clicked",{label:te}),U==="lead"){T("lead"),Gn("assistant_lead_started");return}if(U==="booking"){T("booking"),Gn("assistant_booking_started");return}if(U==="handoff"){T("lead"),s(ee=>[...Jx(ee,e)?[]:ee,ba("assistant",Wo(e).humanHandoffBody,e,{humanHandoff:!0})]),Gn("assistant_handoff_requested");return}await L(te)},F=async te=>{const U=crypto.randomUUID(),ee={...te,language:e,source:"assistant",attribution:Aj(),conversionId:U};A(ee),v(""),Gn("assistant_lead_started",{language:e});try{await tz.createLead(ee),s(O=>[...O,ba("assistant",Wo(e).leadSuccess,e)]),T(null),w(O=>O+1),Gn("assistant_lead_completed",{language:e}),Rl("assistant_lead",{lead_source:"assistant",form_id:"assistant-lead",page_location:window.location.href},U)}catch(O){console.error("Lead capture failed.",O),v(e==="de"?"Die Anfrage konnte gerade nicht gesendet werden. Bitte versuchen Sie es erneut.":e==="uk"?"Не вдалося надіслати запит. Будь ласка, спробуйте ще раз.":"The request could not be sent right now. Please try again.")}},$=async te=>{const U={...te,timezone:"Europe/Berlin",language:e,source:"assistant"};D(U),v(""),Gn("assistant_booking_started",{language:e});try{await JL.createBookingRequest(U),s(ee=>[...ee,ba("assistant",Wo(e).bookingSuccess,e)]),T(null),w(ee=>ee+1),Gn("assistant_booking_completed",{language:e})}catch(ee){console.error("Booking request failed.",ee),v(e==="de"?"Der Terminwunsch konnte gerade nicht gesendet werden. Bitte versuchen Sie es erneut.":e==="uk"?"Не вдалося надіслати запит на дзвінок. Будь ласка, спробуйте ще раз.":"The booking request could not be sent right now. Please try again.")}},X=()=>{const te=[ba("assistant",bl[e].greeting,e)];s(te),m(!1),v(""),T(null),typeof window<"u"&&window.sessionStorage.setItem(jm,JSON.stringify(te))};return{messages:a,isTyping:l,isOpen:f,degradedMode:h,errorMessage:g,successRevision:x,activeForm:k,assistantLanguage:e,copy:Wo(e),leadDraft:C,bookingDraft:j,openAssistant:R,closeAssistant:_,sendMessage:L,handleQuickReply:W,submitLead:F,submitBooking:$,setActiveForm:T,resetConversation:X}},Ls=Os`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  transform: translateY(0);
  transition:
    transform 600ms var(--ease-obsidian),
    box-shadow 600ms ease,
    border-color 600ms ease,
    filter 600ms ease;

  &::before {
    content: '';
    position: absolute;
    inset: -15% -45%;
    z-index: 0;
    pointer-events: none;
    opacity: 0;
    background: linear-gradient(
      110deg,
      transparent 0%,
      transparent 34%,
      rgba(255, 255, 255, .08) 42%,
      rgba(255, 245, 200, .48) 49%,
      rgba(255, 255, 255, .16) 55%,
      transparent 66%,
      transparent 100%
    );
    animation: vsGoldSweep 4.8s linear infinite;
    animation-play-state: paused;
    transition: opacity 620ms ease;
  }

  > * {
    position: relative;
    z-index: 1;
  }

  &:hover,
  &:focus-visible {
    transform: translateY(-1px);
  }

  &:hover::before,
  &:focus-visible::before {
    opacity: 1;
    animation-play-state: running;
  }

  &:active { transform: translateY(1px); }

  @media (prefers-reduced-motion: reduce) {
    &::before { animation: none; }
  }
`,ED=K.form`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px;
  padding: 12px;
  border-radius: 24px;
  background: linear-gradient(145deg, rgba(19, 17, 22, 0.92), rgba(6, 6, 7, 0.86));
  border: 1px solid var(--obsidian-border);
  box-shadow:
    inset 0 1px 0 rgba(255, 242, 189, 0.08),
    var(--obsidian-shadow-sm);
  backdrop-filter: blur(12px);

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`,TD=K.input`
  min-height: 54px;
  padding: 0 18px;
  border-radius: 18px;
  border: 1px solid rgba(214, 165, 66, 0.2);
  background: rgba(2, 2, 3, 0.7);
  color: var(--champagne-text);
  box-shadow:
    inset 0 1px 0 rgba(255, 242, 189, 0.05),
    0 10px 24px rgba(0, 0, 0, 0.28);
  transition:
    border-color 180ms ease,
    box-shadow 180ms ease,
    background 180ms ease;

  &::placeholder {
    color: rgba(238, 226, 199, 0.46);
  }

  &:focus {
    border-color: var(--obsidian-border-hot);
    box-shadow:
      inset 0 1px 0 rgba(255, 242, 189, 0.1),
      var(--focus-ring),
      0 16px 32px rgba(0, 0, 0, 0.32);
    background: rgba(8, 7, 9, 0.92);
  }
`,AD=K.button`
  ${Ls}
  min-height: 54px;
  padding: 0 22px;
  border-radius: 18px;
  border: 1px solid rgba(255, 242, 189, 0.55);
  background: var(--gold-metal);
  background-size: 180% 100%;
  color: #171108;
  font-weight: 800;
  letter-spacing: 0.01em;
  box-shadow:
    0 18px 32px rgba(255, 204, 112, 0.24),
    inset 0 1px 0 rgba(255, 255, 255, 0.92);
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    filter 180ms ease,
    opacity 180ms ease;

  &:hover,
  &:focus-visible {
    transform: translateY(-1px);
    box-shadow:
      0 22px 38px rgba(255, 204, 112, 0.28),
      var(--focus-ring);
    filter: brightness(1.06);
  }

  &:disabled {
    opacity: 0.65;
    transform: none;
    box-shadow:
      0 12px 24px rgba(255, 204, 112, 0.14),
      inset 0 1px 0 rgba(255, 255, 255, 0.88);
  }
`,CD=({copy:e,disabled:t,onSend:n,onFocusChange:a,onValuePresenceChange:s})=>{const[l,u]=E.useState(""),f=async d=>{d.preventDefault();const h=l.trim();h&&(await n(h),u(""),s==null||s(!1))};return b.jsxs(ED,{onSubmit:f,children:[b.jsx(TD,{value:l,onChange:d=>{u(d.target.value),s==null||s(!!d.target.value.trim())},onFocus:()=>a==null?void 0:a(!0),onBlur:()=>a==null?void 0:a(!1),placeholder:e.inputPlaceholder,"aria-label":e.inputPlaceholder,disabled:t}),b.jsx(AD,{type:"submit",disabled:t,children:e.sendLabel})]})},MD=K.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 16px;
  border-radius: 999px;
  background: linear-gradient(145deg, rgba(22, 20, 25, .96), rgba(7, 7, 9, .94));
  border: 1px solid var(--obsidian-border);
  color: var(--muted-gold-text);
  font-size: 12px;
  font-weight: 700;
  box-shadow:
    inset 0 1px 0 rgba(255, 242, 189, .08),
    0 14px 28px rgba(0, 0, 0, .24);
`,Sp=K(fe.span)`
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: linear-gradient(180deg, var(--gold-highlight), var(--gold-500));
  box-shadow: 0 0 12px rgba(255, 210, 138, 0.4);
`,jD=({copy:e})=>b.jsxs(MD,{"aria-live":"polite",children:[b.jsx(Sp,{animate:{opacity:[.3,1,.3],y:[0,-2,0]},transition:{duration:.9,repeat:1/0}}),b.jsx(Sp,{animate:{opacity:[.3,1,.3],y:[0,-2,0]},transition:{duration:.9,repeat:1/0,delay:.15}}),b.jsx(Sp,{animate:{opacity:[.3,1,.3],y:[0,-2,0]},transition:{duration:.9,repeat:1/0,delay:.3}}),b.jsx("span",{children:e.typingLabel})]}),RD=K.div`
  display: grid;
  gap: 14px;
  min-height: min-content;
  padding: 18px;
  border-radius: 28px;
  background:
    radial-gradient(circle at 92% 0%, rgba(214, 165, 66, 0.08), transparent 34%),
    linear-gradient(155deg, rgba(13, 12, 15, 0.82), rgba(3, 3, 4, 0.76));
  border: 1px solid var(--obsidian-border);
  box-shadow:
    inset 0 1px 0 rgba(255, 242, 189, 0.07),
    0 20px 44px rgba(0, 0, 0, 0.26);
  backdrop-filter: blur(12px);
`,OD=K(fe.div)`
  display: flex;
  justify-content: ${({$role:e})=>e==="user"?"flex-end":"flex-start"};
`,LD=K.div`
  max-width: min(88%, 40ch);
  padding: 15px 16px;
  border-radius: ${({$role:e})=>e==="user"?"24px 24px 10px 24px":"24px 24px 24px 10px"};
  background:
    ${({$role:e})=>e==="user"?"linear-gradient(135deg, rgba(91, 60, 19, 0.94), rgba(35, 27, 20, 0.96))":"radial-gradient(circle at 88% 0%, rgba(214, 165, 66, .12), transparent 36%), linear-gradient(145deg, rgba(22, 20, 25, .96), rgba(7, 7, 9, .94))"};
  border: 1px solid
    ${({$role:e})=>e==="user"?"rgba(231, 195, 100, .48)":"rgba(214, 165, 66, .28)"};
  color: var(--champagne-text);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.62;
  white-space: pre-wrap;
  box-shadow:
    inset 0 1px 0 rgba(255, 242, 189, 0.07),
    0 16px 30px rgba(0, 0, 0, 0.24);
`,zD=K.span`
  display: block;
  margin-top: 9px;
  color: ${({$role:e})=>e==="user"?"rgba(255, 239, 199, 0.7)":"rgba(188, 174, 145, 0.68)"};
  font-size: 11px;
  font-weight: 700;
`,DD=K.strong`
  font-weight: 800;
`,ND=e=>{const t=[],n=/\*\*([^*]+?)\*\*/g;let a=0,s;for(;(s=n.exec(e))!==null;)s.index>a&&t.push(e.slice(a,s.index)),t.push(b.jsx(DD,{children:s[1]},`strong-${s.index}`)),a=n.lastIndex;return a<e.length&&t.push(e.slice(a)),t.length>0?t:e},VD=({messages:e,isTyping:t,copy:n})=>{const a=E.useRef(null);return E.useEffect(()=>{var s;(s=a.current)==null||s.scrollIntoView({behavior:"smooth",block:"end"})},[e,t]),b.jsxs(RD,{role:"log","aria-live":"polite","aria-relevant":"additions text",children:[e.map(s=>b.jsx(OD,{$role:s.role,initial:{opacity:0,y:7,filter:"blur(3px)"},animate:{opacity:1,y:0,filter:"blur(0px)"},transition:{duration:.28,ease:"easeOut"},children:b.jsxs(LD,{$role:s.role,children:[ND(s.content),s.confidence!==void 0?b.jsxs(zD,{$role:s.role,children:["Confidence ",Math.round(s.confidence*100),"%"]}):null]})},s.id)),t?b.jsx(jD,{copy:n}):null,b.jsx("div",{ref:a})]})},_D=K.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`,PD=K.button`
  padding: 11px 15px;
  border-radius: 14px 18px 13px 17px;
  border: 1px solid var(--obsidian-border);
  background:
    radial-gradient(circle at 80% 0%, rgba(241, 210, 119, .08), transparent 40%),
    linear-gradient(145deg, rgba(23, 20, 26, .94), rgba(7, 7, 9, .92));
  color: var(--champagne-text);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.01em;
  box-shadow:
    inset 0 1px 0 rgba(255, 242, 189, .07),
    0 12px 24px rgba(0, 0, 0, .24);
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    border-color 180ms ease,
    filter 180ms ease;

  &:hover,
  &:focus-visible {
    border-color: var(--obsidian-border-hot);
    transform: translateY(-1px);
    box-shadow:
      var(--gold-glow-sm),
      var(--focus-ring);
    filter: brightness(1.08);
  }

  &:active { transform: translateY(1px) scale(.985); }
`,BD=({items:e,onSelect:t})=>b.jsx(_D,{children:e.map(n=>b.jsx(PD,{type:"button",onClick:()=>t(n.value,n.action),children:n.label},n.id))}),rw=()=>{const e=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Berlin",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1}),t=Object.fromEntries(e.formatToParts(new Date).map(n=>[n.type,n.value]));return{year:Number(t.year),month:Number(t.month),day:Number(t.day),hour:Number(t.hour),minute:Number(t.minute)}},e4=(e,t,n,a,s)=>Date.UTC(e,t-1,n,a,s),ID=()=>{const{year:e,month:t,day:n}=rw();return`${e}-${String(t).padStart(2,"0")}-${String(n).padStart(2,"0")}`},$D=(e,t)=>{const[n,a,s]=e.split("-").map(Number),[l,u]=t.split(":").map(Number);if([n,a,s,l,u].some(m=>Number.isNaN(m)))return"Please choose a valid date and time.";const f=rw(),d=e4(n,a,s,l,u),h=e4(f.year,f.month,f.day,f.hour,f.minute);return d<h?"Please choose a future time slot.":null},sw=Os`
  min-height: 52px;
  padding: 0 16px;
  border-radius: 18px;
  border: 1px solid var(--obsidian-border);
  background: rgba(3, 3, 4, .76);
  color: var(--champagne-text);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.72),
    0 12px 30px rgba(129, 161, 211, 0.12);
  transition:
    border-color 180ms ease,
    box-shadow 180ms ease,
    transform 180ms ease,
    background 180ms ease;

  &::placeholder {
    color: rgba(238, 226, 199, .44);
  }

  &:focus {
    border-color: var(--obsidian-border-hot);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.84),
      0 0 0 4px rgba(151, 196, 255, 0.18),
      0 16px 36px rgba(255, 204, 112, 0.18);
    background: rgba(10, 9, 12, .94);
  }
`,UD=K.form`
  display: grid;
  gap: 12px;
  padding: 18px;
  border-radius: 28px;
  background:
    radial-gradient(circle at 90% 0%, rgba(214, 165, 66, .08), transparent 34%),
    linear-gradient(145deg, rgba(20, 18, 23, .94), rgba(5, 5, 6, .92));
  border: 1px solid var(--obsidian-border);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.78),
    0 24px 50px rgba(44, 74, 128, 0.14);
  backdrop-filter: blur(16px);
`,fa=K.div`
  display: grid;
  gap: 7px;
`,ha=K.label`
  color: var(--gold-400);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`,Ka=K.input`
  ${sw}

  &[type='date'],
  &[type='time'] {
    padding-right: 14px;
  }

  &::-webkit-calendar-picker-indicator {
    opacity: 0.72;
    cursor: pointer;
  }
`,HD=K.textarea`
  ${sw}
  min-height: 112px;
  padding: 14px 16px;
  resize: vertical;
`,FD=K.button`
  ${Ls}
  min-height: 54px;
  padding: 0 18px;
  border-radius: 18px;
  border: 1px solid rgba(255, 242, 189, .52);
  background: var(--gold-metal);
  background-size: 180% 100%;
  color: #171108;
  font-weight: 800;
  letter-spacing: 0.01em;
  box-shadow:
    0 18px 32px rgba(255, 204, 112, 0.24),
    inset 0 1px 0 rgba(255, 255, 255, 0.92);
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    filter 180ms ease;

  &:hover,
  &:focus-visible {
    transform: translateY(-1px);
    box-shadow:
      0 22px 36px rgba(255, 204, 112, 0.28),
      var(--focus-ring);
    filter: brightness(1.06);
  }
`,qD=K.p`
  padding: 12px 14px;
  border-radius: 16px;
  background: rgba(61, 27, 20, .78);
  border: 1px solid rgba(209, 122, 95, .38);
  color: #f0c2ad;
  font-size: 12px;
  line-height: 1.5;
`,GD=({copy:e,onSubmit:t})=>{const n=ID(),[a,s]=E.useState(""),[l,u]=E.useState(""),[f,d]=E.useState(""),[h,m]=E.useState(""),[g,v]=E.useState(""),[x,w]=E.useState(""),[k,T]=E.useState(""),[C,A]=E.useState(""),[j,D]=E.useState(""),R=async _=>{if(_.preventDefault(),!a.trim()||!h.trim()||!g.trim()||!x||!k){D(e.validation.required);return}if(!l.trim()&&!f.trim()){D(e.validation.emailOrPhone);return}const N=$D(x,k);if(N){D(N);return}D(""),await t({name:a.trim(),email:l.trim()||void 0,phone:f.trim()||void 0,businessType:h.trim(),requestedService:g.trim(),preferredDate:x,preferredTime:k,notes:C.trim()||void 0})};return b.jsxs(UD,{onSubmit:R,children:[b.jsxs(fa,{children:[b.jsx(ha,{htmlFor:"assistant-booking-name",children:e.fields.name}),b.jsx(Ka,{id:"assistant-booking-name",name:"name",type:"text",autoComplete:"name",value:a,onChange:_=>{s(_.target.value),D("")},placeholder:e.fields.name})]}),b.jsxs(fa,{children:[b.jsx(ha,{htmlFor:"assistant-booking-email",children:e.fields.email}),b.jsx(Ka,{id:"assistant-booking-email",name:"email",type:"email",inputMode:"email",autoComplete:"email",value:l,onChange:_=>{u(_.target.value),D("")},placeholder:e.fields.email})]}),b.jsxs(fa,{children:[b.jsx(ha,{htmlFor:"assistant-booking-phone",children:e.fields.phone}),b.jsx(Ka,{id:"assistant-booking-phone",name:"phone",type:"tel",inputMode:"tel",autoComplete:"tel",value:f,onChange:_=>{d(_.target.value),D("")},placeholder:e.fields.phone})]}),b.jsxs(fa,{children:[b.jsx(ha,{htmlFor:"assistant-booking-business-type",children:e.fields.businessType}),b.jsx(Ka,{id:"assistant-booking-business-type",name:"businessType",type:"text",autoComplete:"organization",value:h,onChange:_=>{m(_.target.value),D("")},placeholder:e.fields.businessType})]}),b.jsxs(fa,{children:[b.jsx(ha,{htmlFor:"assistant-booking-requested-service",children:e.fields.requestedService}),b.jsx(Ka,{id:"assistant-booking-requested-service",name:"requestedService",type:"text",autoComplete:"off",value:g,onChange:_=>{v(_.target.value),D("")},placeholder:e.fields.requestedService})]}),b.jsxs(fa,{children:[b.jsx(ha,{htmlFor:"assistant-booking-date",children:e.fields.preferredDate}),b.jsx(Ka,{id:"assistant-booking-date",name:"preferredDate",type:"date",autoComplete:"off",min:n,value:x,onChange:_=>{w(_.target.value),D("")}})]}),b.jsxs(fa,{children:[b.jsx(ha,{htmlFor:"assistant-booking-time",children:e.fields.preferredTime}),b.jsx(Ka,{id:"assistant-booking-time",name:"preferredTime",type:"time",autoComplete:"off",value:k,onChange:_=>{T(_.target.value),D("")}})]}),b.jsxs(fa,{children:[b.jsx(ha,{htmlFor:"assistant-booking-notes",children:e.fields.notes}),b.jsx(HD,{id:"assistant-booking-notes",name:"notes",autoComplete:"off",value:C,onChange:_=>{A(_.target.value),D("")},placeholder:e.fields.notes})]}),j?b.jsx(qD,{id:"assistant-booking-error",children:j}):null,b.jsx(FD,{type:"submit",children:e.bookingSubmit})]})},WD=K.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 999px;
  background: rgba(9, 8, 11, .76);
  border: 1px solid var(--obsidian-border);
  color: var(--muted-gold-text);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  box-shadow:
    inset 0 1px 0 rgba(255, 242, 189, .06),
    0 14px 30px rgba(0, 0, 0, .22);

  strong {
    color: var(--gold-300);
    font-weight: 800;
  }
`,KD={de:"DE",en:"EN",uk:"UK"},YD=({language:e})=>b.jsxs(WD,{children:[b.jsx("strong",{children:KD[e]}),"detected"]}),ow=Os`
  min-height: 52px;
  padding: 0 16px;
  border-radius: 18px;
  border: 1px solid var(--obsidian-border);
  background: rgba(3, 3, 4, .76);
  color: var(--champagne-text);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.72),
    0 12px 30px rgba(129, 161, 211, 0.12);
  transition:
    border-color 180ms ease,
    box-shadow 180ms ease,
    transform 180ms ease,
    background 180ms ease;

  &::placeholder {
    color: rgba(238, 226, 199, .44);
  }

  &:focus {
    border-color: var(--obsidian-border-hot);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.84),
      0 0 0 4px rgba(151, 196, 255, 0.18),
      0 16px 36px rgba(255, 204, 112, 0.18);
    background: rgba(10, 9, 12, .94);
  }
`,XD=K.form`
  display: grid;
  gap: 12px;
  padding: 18px;
  border-radius: 28px;
  background:
    radial-gradient(circle at 90% 0%, rgba(214, 165, 66, .08), transparent 34%),
    linear-gradient(145deg, rgba(20, 18, 23, .94), rgba(5, 5, 6, .92));
  border: 1px solid var(--obsidian-border);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.78),
    0 24px 50px rgba(44, 74, 128, 0.14);
  backdrop-filter: blur(16px);
`,ts=K.div`
  display: grid;
  gap: 7px;
`,ns=K.label`
  color: var(--gold-400);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`,Bo=K.input`
  ${ow}
`,ZD=K.textarea`
  ${ow}
  min-height: 122px;
  padding: 14px 16px;
  resize: vertical;
`,QD=K.button`
  ${Ls}
  min-height: 54px;
  padding: 0 18px;
  border-radius: 18px;
  border: 1px solid rgba(255, 242, 189, .52);
  background: var(--gold-metal);
  background-size: 180% 100%;
  color: #171108;
  font-weight: 800;
  letter-spacing: 0.01em;
  box-shadow:
    0 18px 32px rgba(255, 204, 112, 0.24),
    inset 0 1px 0 rgba(255, 255, 255, 0.92);
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    filter 180ms ease;

  &:hover,
  &:focus-visible {
    transform: translateY(-1px);
    box-shadow:
      0 22px 36px rgba(255, 204, 112, 0.28),
      var(--focus-ring);
    filter: brightness(1.06);
  }
`,JD=K.p`
  padding: 12px 14px;
  border-radius: 16px;
  background: rgba(61, 27, 20, .78);
  border: 1px solid rgba(209, 122, 95, .38);
  color: #f0c2ad;
  font-size: 12px;
  line-height: 1.5;
`,eN=({copy:e,onSubmit:t})=>{const n=E.useRef(!1),[a,s]=E.useState(""),[l,u]=E.useState(""),[f,d]=E.useState(""),[h,m]=E.useState(""),[g,v]=E.useState(""),[x,w]=E.useState(""),[k,T]=E.useState(""),C=async A=>{if(A.preventDefault(),!a.trim()||!h.trim()||!g.trim()||!x.trim()){T(e.validation.required);return}if(!l.trim()&&!f.trim()){T(e.validation.emailOrPhone);return}T(""),await t({name:a.trim(),email:l.trim()||void 0,phone:f.trim()||void 0,businessType:h.trim(),requestedService:g.trim(),need:x.trim()})};return b.jsxs(XD,{id:"assistant-lead",onSubmit:C,onFocusCapture:()=>{n.current||(n.current=!0,Rl("form_start",{lead_source:"assistant",form_id:"assistant-lead",page_location:window.location.href}))},children:[b.jsxs(ts,{children:[b.jsx(ns,{htmlFor:"assistant-lead-name",children:e.fields.name}),b.jsx(Bo,{id:"assistant-lead-name",name:"name",type:"text",autoComplete:"name",value:a,onChange:A=>{s(A.target.value),T("")},placeholder:e.fields.name})]}),b.jsxs(ts,{children:[b.jsx(ns,{htmlFor:"assistant-lead-email",children:e.fields.email}),b.jsx(Bo,{id:"assistant-lead-email",name:"email",type:"email",inputMode:"email",autoComplete:"email",value:l,onChange:A=>{u(A.target.value),T("")},placeholder:e.fields.email})]}),b.jsxs(ts,{children:[b.jsx(ns,{htmlFor:"assistant-lead-phone",children:e.fields.phone}),b.jsx(Bo,{id:"assistant-lead-phone",name:"phone",type:"tel",inputMode:"tel",autoComplete:"tel",value:f,onChange:A=>{d(A.target.value),T("")},placeholder:e.fields.phone})]}),b.jsxs(ts,{children:[b.jsx(ns,{htmlFor:"assistant-lead-business-type",children:e.fields.businessType}),b.jsx(Bo,{id:"assistant-lead-business-type",name:"businessType",type:"text",autoComplete:"organization",value:h,onChange:A=>{m(A.target.value),T("")},placeholder:e.fields.businessType})]}),b.jsxs(ts,{children:[b.jsx(ns,{htmlFor:"assistant-lead-requested-service",children:e.fields.requestedService}),b.jsx(Bo,{id:"assistant-lead-requested-service",name:"requestedService",type:"text",autoComplete:"off",value:g,onChange:A=>{v(A.target.value),T("")},placeholder:e.fields.requestedService})]}),b.jsxs(ts,{children:[b.jsx(ns,{htmlFor:"assistant-lead-need",children:e.fields.need}),b.jsx(ZD,{id:"assistant-lead-need",name:"need",autoComplete:"off",value:x,onChange:A=>{w(A.target.value),T("")},placeholder:e.fields.need})]}),k?b.jsx(JD,{id:"assistant-lead-error",children:k}):null,b.jsx(QD,{type:"submit",children:e.leadSubmit})]})},tN=_3`
  0% {
    transform: translate3d(-8%, -6%, 0) scale(1);
    opacity: 0.72;
  }

  50% {
    transform: translate3d(8%, 6%, 0) scale(1.08);
    opacity: 1;
  }

  100% {
    transform: translate3d(-8%, -6%, 0) scale(1);
    opacity: 0.72;
  }
`,lw=_3`
  0% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }

  100% {
    background-position: 0% 50%;
  }
`,nN=K(fe.aside)`
  position: ${({$embedded:e})=>e?"relative":"fixed"};
  right: ${({$embedded:e})=>e?"auto":"24px"};
  bottom: ${({$embedded:e})=>e?"auto":"24px"};
  top: ${({$embedded:e})=>e?"auto":"48px"};
  width: ${({$embedded:e})=>e?"100%":"min(620px, calc(100vw - 32px))"};
  max-width: 100%;
  min-height: ${({$embedded:e})=>e?"760px":"min(900px, calc(100vh - 72px))"};
  max-height: ${({$embedded:e})=>e?"none":"calc(100vh - 72px)"};
  display: grid;
  grid-template-rows: auto auto minmax(0, 1fr) auto;
  gap: 18px;
  padding: 22px;
  border-radius: 30px 30px 24px 34px;
  border: 1px solid var(--obsidian-border);
  background:
    radial-gradient(circle at 76% 4%, rgba(241, 210, 119, 0.12), transparent 28%),
    radial-gradient(ellipse at 0% 100%, rgba(91, 53, 29, 0.15), transparent 42%),
    linear-gradient(145deg, rgba(25, 22, 28, 0.97), rgba(8, 7, 10, 0.96) 48%, rgba(3, 3, 4, 0.98));
  box-shadow:
    inset 0 1px 0 rgba(255, 242, 189, 0.1),
    inset 0 -1px 0 rgba(69, 50, 80, 0.24),
    var(--obsidian-shadow-lg),
    var(--gold-glow-sm);
  backdrop-filter: blur(20px) saturate(118%);
  isolation: isolate;
  z-index: 170;
  overflow: hidden;

  &::before,
  &::after {
    content: '';
    position: absolute;
    inset: -18%;
    pointer-events: none;
    z-index: -1;
  }

  &::before {
    background:
      radial-gradient(circle at 68% 18%, rgba(214, 165, 66, 0.15), transparent 25%),
      radial-gradient(circle at 78% 74%, rgba(82, 61, 96, 0.12), transparent 30%),
      linear-gradient(118deg, transparent 0 47%, rgba(241, 210, 119, 0.03) 48%, transparent 51%);
    filter: blur(12px);
    animation: ${tN} 20s ease-in-out infinite;
  }

  &::after {
    inset: 1px;
    border-radius: 31px;
    border: 1px solid rgba(255, 242, 189, 0.08);
    background: linear-gradient(118deg, transparent 28%, rgba(255, 242, 189, 0.035) 47%, transparent 55%);
    box-shadow: inset 0 0 32px rgba(0, 0, 0, .42);
  }

  @media (max-width: 767px) {
    inset: ${({$embedded:e})=>e?"auto":"auto 12px 12px 12px"};
    width: auto;
    min-height: ${({$embedded:e})=>e?"700px":"min(88vh, 760px)"};
    min-height: ${({$embedded:e})=>e?"700px":"min(88dvh, 760px)"};
    max-height: ${({$embedded:e})=>e?"none":"88vh"};
    max-height: ${({$embedded:e})=>e?"none":"88dvh"};
    padding: 16px;
    border-radius: 28px;

    &::after {
      border-radius: 27px;
    }
  }
`,iN=K.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
`,aN=K.div`
  display: grid;
  gap: 6px;
  min-width: 0;
`,rN=K.div`
  position: relative;
  display: inline-grid;
  gap: 6px;
  padding: 16px 18px;
  border-radius: 24px;
  background: linear-gradient(145deg, rgba(24, 21, 27, .92), rgba(7, 7, 9, .84));
  border: 1px solid var(--obsidian-border);
  box-shadow:
    inset 0 1px 0 rgba(255, 242, 189, .08),
    0 26px 50px rgba(0, 0, 0, .26);
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: -40% -16%;
    background: linear-gradient(115deg, transparent 18%, rgba(255, 225, 164, 0.09) 46%, transparent 64%);
    background-size: 220% 220%;
    animation: ${lw} 9s ease-in-out infinite;
    pointer-events: none;
  }
`,sN=K.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  z-index: 1;
`,oN=K.h2`
  margin: 0;
  font-size: 26px;
  line-height: 1.02;
  letter-spacing: -0.04em;
  color: transparent;
  background-image: var(--gold-metal);
  background-size: 220% 220%;
  background-clip: text;
  -webkit-background-clip: text;
  animation: ${lw} 8s ease-in-out infinite;
`,lN=K.p`
  margin: 0;
  position: relative;
  z-index: 1;
  color: var(--muted-gold-text);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.55;
`,cN=K.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`,uN=K.span`
  color: var(--gold-400);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`,t4=K.div`
  padding: 14px 16px;
  border-radius: 18px;
  background: linear-gradient(145deg, rgba(58, 38, 20, .72), rgba(17, 13, 12, .9));
  border: 1px solid rgba(209, 122, 95, .34);
  color: var(--champagne-text);
  font-size: 12px;
  line-height: 1.6;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.78),
    0 16px 30px rgba(214, 174, 103, 0.14);

  strong {
    display: inline-block;
    margin-bottom: 2px;
    color: var(--gold-300);
  }
`,dN=K.div`
  min-height: 0;
  display: block;
`,fN=K.div`
  display: flex;
  flex-direction: column;
  min-height: 0;
  gap: 14px;
  overflow-y: auto;
  padding-right: 6px;
  scrollbar-width: thin;
  scrollbar-color: rgba(222, 178, 91, 0.55) transparent;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    border-radius: 999px;
    background: rgba(222, 178, 91, 0.55);
  }
`,hN=K.div`
  display: grid;
  gap: 14px;
  min-height: 0;
  max-height: ${({$scrollable:e})=>e?"min(44vh, 420px)":"none"};
  overflow-y: ${({$scrollable:e})=>e?"auto":"visible"};
  padding-right: ${({$scrollable:e})=>e?"4px":"0"};
  scrollbar-width: thin;
  scrollbar-color: rgba(222, 178, 91, 0.55) transparent;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    border-radius: 999px;
    background: rgba(222, 178, 91, 0.55);
  }
`,n4=K.button`
  width: 42px;
  height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  border: 1px solid var(--obsidian-border);
  background: linear-gradient(145deg, rgba(24, 21, 27, .94), rgba(7, 7, 9, .94));
  color: var(--gold-300);
  font-size: 22px;
  line-height: 1;
  box-shadow:
    inset 0 1px 0 rgba(255, 242, 189, .08),
    0 14px 26px rgba(0, 0, 0, .28);
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    color 180ms ease;

  &:hover,
  &:focus-visible {
    transform: translateY(-1px);
    color: var(--gold-highlight);
    box-shadow:
      0 18px 30px rgba(255, 204, 112, 0.18),
      0 0 0 4px rgba(169, 209, 255, 0.16);
  }
`,pN=({assistant:e,open:t=!0,embedded:n=!1,onClose:a,visualState:s="idle",onComposerFocusChange:l,onComposerValuePresenceChange:u,pointer:f,avatarTrackingRef:d})=>{const{messages:h,isTyping:m,degradedMode:g,errorMessage:v,activeForm:x,assistantLanguage:w,copy:k,handleQuickReply:T,sendMessage:C,submitLead:A,submitBooking:j,setActiveForm:D}=e,R=b.jsxs(nN,{$embedded:n,"aria-label":k.title,initial:n?!1:{opacity:0,y:14,scale:.98},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:12,scale:.98},transition:{duration:.24,ease:"easeOut"},children:[b.jsxs(iN,{children:[b.jsx(aN,{children:b.jsxs(rN,{children:[b.jsxs(sN,{children:[b.jsx(P3,{state:s,size:64,pointer:f,trackingRef:d,decorative:!0}),b.jsx(oN,{children:"Emma AI"})]}),b.jsx(lN,{children:"Ihre digitale Assistentin"})]})}),n?null:b.jsx(n4,{type:"button",onClick:a,"aria-label":"Close assistant",children:"×"})]}),b.jsxs(cN,{children:[b.jsx(uN,{children:k.quickRepliesTitle}),b.jsx(YD,{language:w})]}),b.jsxs(fN,{children:[g?b.jsxs(t4,{children:[b.jsx("strong",{children:k.fallbackNotice}),b.jsx("br",{}),k.fallbackLine]}):null,b.jsx(dN,{children:b.jsx(VD,{messages:h,isTyping:m,copy:k})})]}),b.jsxs(hN,{$scrollable:!!x,children:[b.jsx(BD,{items:qO[w],onSelect:T}),x==="lead"?b.jsx(eN,{copy:k,onSubmit:A}):null,x==="booking"?b.jsx(GD,{copy:k,onSubmit:j}):null,v?b.jsx(t4,{children:v}):null,x?b.jsx(n4,{type:"button",onClick:()=>D(null),"aria-label":"Close form",children:"×"}):null,x?null:b.jsx(CD,{copy:k,disabled:m,onSend:C,onFocusChange:l,onValuePresenceChange:u})]})]});return n?R:b.jsx(Ml,{children:t?R:null})},mN=K(fe.button)`
  position: fixed;
  right: 24px;
  bottom: calc(24px + var(--safe-area-inset-bottom));
  z-index: 150;
  width: 252px;
  min-height: 66px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 7px 18px 7px 8px;
  border-radius: 999px;
  border: 1px solid rgba(224, 177, 82, .34);
  background:
    radial-gradient(circle at 18% 0%, rgba(241, 210, 119, .13), transparent 34%),
    linear-gradient(142deg, rgba(25, 22, 28, .97), rgba(5, 5, 6, .96));
  box-shadow: inset 0 1px 0 rgba(255, 242, 189, .1), var(--obsidian-shadow-md), var(--gold-glow-sm);
  color: var(--champagne-text);
  backdrop-filter: blur(16px) saturate(118%);
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    inset: 1px;
    border-radius: inherit;
    pointer-events: none;
    background: linear-gradient(112deg, transparent 30%, rgba(255, 242, 189, .055) 48%, transparent 62%);
  }

  strong { display: block; color: var(--champagne-text); text-align: left; line-height: 1.2; font-size: 15px; }
  span { display: block; margin-top: 3px; color: var(--muted-gold-text); font-size: 11px; font-weight: 500; white-space: nowrap; }
  .emma-copy { min-width: 0; flex: 1; }
  .emma-arrow { color: var(--gold-300); font-size: 12px; transition: transform 220ms ease; }
  &:hover { border-color: rgba(240, 201, 107, .48); box-shadow: inset 0 1px 0 rgba(255, 242, 189, .14), var(--obsidian-shadow-md), 0 0 22px rgba(214, 165, 66, .13); }
  &:hover .emma-arrow { transform: translateX(3px); }

  @media (max-width: 767px) {
    right: 12px;
    bottom: calc(12px + var(--safe-area-inset-bottom));
    width: 68px;
    min-height: 68px;
    padding: 6px;
    border-radius: 999px;
    justify-content: center;
    .emma-copy, .emma-arrow { display: none; }
  }
`,gN=()=>{const e=kD(),[t,n]=E.useState(!1),[a,s]=E.useState(!1),l=Mm(),u=Mm(),f=$O({isOpen:e.isOpen,isThinking:e.isTyping,hasError:!!e.errorMessage,messageCount:e.messages.length,pointerNear:e.isOpen?u.isNear:l.isNear,composerFocused:t,composerHasValue:a,successRevision:e.successRevision}),d=()=>{e.openAssistant(),typeof window<"u"&&window.sessionStorage.setItem(UO,"true")};return b.jsxs(b.Fragment,{children:[b.jsx(Ml,{children:e.isOpen?null:b.jsxs(mN,{type:"button",onClick:d,"aria-label":"Open AI assistant",initial:{opacity:0,scale:.92,y:8},animate:{opacity:1,scale:1,y:[0,-2,0]},exit:{opacity:0,scale:.94,y:6},transition:{opacity:{duration:.24},scale:{duration:.24},y:{duration:5.8,repeat:1/0,ease:"easeInOut"}},whileTap:{scale:.96,rotate:1.5},children:[b.jsx(P3,{state:f,size:62,pointer:l,trackingRef:l.ref,decorative:!0}),b.jsxs("div",{className:"emma-copy",children:[b.jsx("strong",{children:"Emma AI"}),b.jsx("span",{children:"Fragen · Beratung · Termine"})]}),b.jsx(wa,{className:"emma-arrow","aria-hidden":"true"})]})}),b.jsx(pN,{assistant:e,open:e.isOpen,onClose:e.closeAssistant,visualState:f,pointer:u,avatarTrackingRef:u.ref,onComposerFocusChange:n,onComposerValuePresenceChange:s})]})},bN={baseUrl:"https://vs-web-studio.de",siteName:"VS Web Studio",defaultImage:"https://vs-web-studio.de/og.png",defaultImageAlt:"VS Web Studio - Webdesign aus Hildesheim",socialProfiles:["https://www.linkedin.com/company/vs-web-studio/","https://www.facebook.com/people/VS-Web-Studio/61568000211668/?locale=uk_UA","https://www.instagram.com/vs.studio.anfrage/","https://www.youtube.com/@VSWebStudioDE"],locale:"de_DE",language:"de",themeColor:"#0B0B0F",email:"anfrage@vs-web-studio.de",phone:"+49 1516 4392053",address:{streetAddress:"Ehrlicherstr. 52",addressLocality:"Hildesheim",postalCode:"31135",addressCountry:"DE"},priceRange:"Preis auf Anfrage"},yN=[{question:"Wie lange dauert die Erstellung einer Website?",answer:"Das hängt vom Umfang ab. Eine kompakte Landingpage ist schneller fertig als eine mehrseitige Unternehmenswebsite mit Texten, Formularen und SEO-Struktur."},{question:"Was kostet eine Website?",answer:"Ohne offiziellen Festpreis arbeitet VS Web Studio mit Preis auf Anfrage. Der Preis hängt von Seitenanzahl, Funktionen, Texten und Integrationen ab."},{question:"Ist SEO enthalten?",answer:"Eine SEO-Grundstruktur kann direkt eingeplant werden: technische Basis, Meta-Daten, Überschriften, lokale Keywords und klare Seitenstruktur."},{question:"Kann meine alte Website modernisiert werden?",answer:"Ja. Bestehende Websites können analysiert, neu strukturiert und technisch sowie inhaltlich verbessert werden."},{question:"Arbeitet VS Web Studio nur in Hildesheim?",answer:"Der lokale Fokus liegt auf Hildesheim und Niedersachsen. Projekte können aber auch deutschlandweit online umgesetzt werden."}],vN=[{name:"Landingpage",price:"Preis auf Anfrage",description:"Für einzelne Leistungen, Kampagnen oder lokale Angebote."},{name:"Business Website",price:"Preis auf Anfrage",description:"Für Unternehmen, die mehrere Leistungen, Vertrauen und professionelle Darstellung brauchen."},{name:"Website + Lead-System",price:"Preis auf Anfrage",description:"Für Unternehmen, die Anfragen strukturieren, automatisieren und besser nachverfolgen wollen."}],xN=JSON.parse('[{"path":"/","name":"Startseite","title":"VS Web Studio | Webdesign Hildesheim, Websites & Lead-Systeme","description":"VS Web Studio erstellt schnelle Websites, Landingpages und Lead-Systeme für lokale Unternehmen in Hildesheim und Niedersachsen. Modernes Webdesign, SEO und klare Anfragen statt nur schöner Optik.","keywords":"vs web studio, vs web studio hildesheim, webdesign hildesheim, website erstellen lassen hildesheim, webagentur hildesheim, seo hildesheim, landingpage erstellen lassen, lead-systeme lokale unternehmen","pageKind":"home","changeFrequency":"weekly","priority":1,"indexable":true,"sitemap":true,"breadcrumb":["Startseite"]},{"path":"/services","name":"Leistungen","title":"Leistungen | Websites, Landingpages, SEO & AI Content","description":"Leistungen von VS Web Studio: moderne Websites, Landingpages, SEO-Grundstruktur, Lead-Systeme und AI Content für lokale Unternehmen.","keywords":"webdesign leistungen, landingpages, seo-grundstruktur, lead-systeme, ai content","pageKind":"services","changeFrequency":"weekly","priority":0.9,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Leistungen"]},{"path":"/webdesign-hildesheim","name":"Webdesign Hildesheim","title":"Webdesign Hildesheim | Websites für lokale Unternehmen","description":"Webdesign in Hildesheim für lokale Unternehmen: schnelle, mobil optimierte Websites mit klarer SEO-Struktur und direktem Fokus auf Kundenanfragen.","keywords":"webdesign hildesheim, webdesign freelancer hildesheim, webagentur hildesheim, website hildesheim, lokale website niedersachsen","pageKind":"services","changeFrequency":"weekly","priority":0.95,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Webdesign Hildesheim"]},{"path":"/website-erstellen-lassen","name":"Website erstellen lassen","title":"Website erstellen lassen | Professionelle Website für Ihr Unternehmen","description":"Lassen Sie eine moderne Website erstellen: responsive, schnell, SEO-freundlich und mit klarem Fokus auf Kundenanfragen. VS Web Studio aus Hildesheim.","keywords":"website erstellen lassen, professionelle website, landingpage erstellen lassen, website für unternehmen","pageKind":"services","changeFrequency":"weekly","priority":0.92,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Website erstellen lassen"]},{"path":"/seo-hildesheim","name":"SEO Hildesheim","title":"SEO Hildesheim | Lokale Sichtbarkeit bei Google","description":"SEO in Hildesheim: technische SEO-Basis, lokale Suchbegriffe und verständliche Inhalte für Unternehmen, die bei Google besser gefunden werden möchten.","keywords":"seo hildesheim, seo sem agentur hildesheim, lokale seo, google sichtbarkeit hildesheim, seo-grundstruktur","pageKind":"services","changeFrequency":"weekly","priority":0.9,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","SEO Hildesheim"]},{"path":"/lead-systeme","name":"Lead-Systeme","title":"Lead-Systeme für lokale Unternehmen | Mehr Anfragen über Ihre Website","description":"VS Web Studio entwickelt Lead-Systeme für lokale Unternehmen: Kontaktformulare, Anfrageprozesse, Automatisierung und klare Kundenkommunikation.","keywords":"lead-systeme, lead-system lokale unternehmen, kontaktformular website, anfrageprozess automatisierung","pageKind":"services","changeFrequency":"weekly","priority":0.9,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Lead-Systeme"]},{"path":"/websites-fuer-handwerker","name":"Website für Handwerker","title":"Website für Handwerksbetriebe | Webdesign für Handwerker","description":"Moderne Homepage für Handwerker und Handwerksbetriebe: klare Leistungen, Referenzen, lokale SEO-Struktur und ein direkter Weg zur Projektanfrage.","keywords":"website für handwerksbetriebe, homepage für handwerker, website für handwerker, handwerker webdesign, lokale seo handwerker","pageKind":"niche","changeFrequency":"monthly","priority":0.88,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Website für Handwerker"]},{"path":"/portfolio","name":"Portfolio","title":"Portfolio | Website-Beispiele und Projekte von VS Web Studio","description":"Ausgewählte Website-Beispiele, Konzepte und Projekte von VS Web Studio. Moderne Websites, Lead-Systeme und Web-Apps mit klarem Business-Fokus.","keywords":"portfolio vs web studio, website beispiele, webdesign projekte, demo website","pageKind":"references","changeFrequency":"monthly","priority":0.86,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Portfolio"]},{"path":"/preise","name":"Preise","title":"Preise | Website-Pakete von VS Web Studio","description":"Übersichtliche Website-Pakete für lokale Unternehmen: Landingpage, Unternehmenswebsite, SEO-Basis und optionale Lead-Systeme. Preis auf Anfrage.","keywords":"website preise, webdesign paket, landingpage paket, website preis auf anfrage","pageKind":"pricing","changeFrequency":"monthly","priority":0.86,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Preise"]},{"path":"/faq","name":"FAQ","title":"FAQ | Häufige Fragen zu Websites, SEO und Lead-Systemen","description":"Antworten auf häufige Fragen zu Webdesign, Website-Erstellung, SEO, Kosten, Dauer und Zusammenarbeit mit VS Web Studio.","keywords":"webdesign faq, website kosten, seo enthalten, website dauer","pageKind":"faq","changeFrequency":"monthly","priority":0.72,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","FAQ"]},{"path":"/referenzen","name":"Referenzen","title":"Referenzen | Website- und Lead-System Ergebnisse","description":"Ausgewählte Referenzen und Konzepte mit Fokus auf Websites, lokale Sichtbarkeit, Lead-Systeme und bessere Kundenanfragen.","keywords":"webagentur referenzen, website referenzen, lead-system beispiele","pageKind":"references","changeFrequency":"monthly","priority":0.78,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Referenzen"]},{"path":"/ueber-uns","name":"Über uns","title":"Über VS Web Studio | Webstudio aus Hildesheim","description":"VS Web Studio aus Hildesheim entwickelt Websites, Landingpages, SEO-Strukturen und Lead-Systeme für lokale Unternehmen in Niedersachsen.","keywords":"vs web studio, webstudio hildesheim, webagentur niedersachsen","pageKind":"about","changeFrequency":"monthly","priority":0.76,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Über uns"]},{"path":"/kontakt","name":"Kontakt","title":"Kontakt | Kostenlose Erstberatung anfragen","description":"Kontaktieren Sie VS Web Studio für Webdesign, Websites, SEO und Lead-Systeme in Hildesheim und Niedersachsen.","keywords":"kontakt vs web studio, webdesign hildesheim kontakt, kostenlose erstberatung website","pageKind":"contact","changeFrequency":"monthly","priority":0.88,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Kontakt"]},{"path":"/danke","name":"Danke","title":"Vielen Dank | VS Web Studio","description":"Bestätigung für eine erfolgreich übermittelte Projektanfrage an VS Web Studio.","keywords":"","pageKind":"contact","changeFrequency":"yearly","priority":0.1,"indexable":false,"sitemap":false,"breadcrumb":["Startseite","Danke"]},{"path":"/blog","name":"Blog","title":"Blog | Tipps zu Websites, SEO und Lead-Systemen","description":"Praktische Tipps zu Websites, lokaler SEO, Lead-Systemen und Online-Sichtbarkeit für kleine Unternehmen.","keywords":"website blog, seo tipps, lead-system tipps","pageKind":"blog","changeFrequency":"monthly","priority":0.56,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Blog"]},{"path":"/handwerker","name":"Handwerker","title":"Websites für Handwerker | Mehr passende Anfragen","description":"Websites für Handwerker mit lokaler Sichtbarkeit, klaren Leistungsseiten, schneller Ladezeit und direktem Anfrage-Fokus.","keywords":"website für handwerker, handwerker webdesign, lokale sichtbarkeit handwerk","pageKind":"niche","changeFrequency":"monthly","priority":0.64,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Handwerker"]},{"path":"/praxis","name":"Praxis","title":"Websites für Praxen | Mehr Terminanfragen und weniger Rückfragen","description":"Websites für Praxen mit patientenfreundlicher Struktur, klaren Kontaktwegen und messbarer Conversion für Terminanfragen.","keywords":"website für praxis, arztpraxis webdesign, terminanfragen website","pageKind":"niche","changeFrequency":"monthly","priority":0.6,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Praxis"]},{"path":"/werkstatt","name":"Werkstatt","title":"Websites für Werkstätten | Planbare Leads statt Zufall","description":"Website- und Lead-Systeme für Werkstätten mit serviceorientierten Seiten, Tracking und klarem Anfrageprozess.","keywords":"website für werkstatt, auto werkstatt webdesign, lead system werkstatt","pageKind":"niche","changeFrequency":"monthly","priority":0.6,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Werkstatt"]},{"path":"/impressum","name":"Impressum","title":"Impressum | VS Web Studio","description":"Rechtliche Angaben von VS Web Studio.","keywords":"impressum vs web studio","pageKind":"legal","changeFrequency":"yearly","priority":0.2,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Impressum"]},{"path":"/datenschutz","name":"Datenschutz","title":"Datenschutz | VS Web Studio","description":"Datenschutzhinweise von VS Web Studio.","keywords":"datenschutz vs web studio","pageKind":"legal","changeFrequency":"yearly","priority":0.2,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Datenschutz"]},{"path":"/agb","name":"AGB","title":"AGB | VS Web Studio","description":"Allgemeine Geschäftsbedingungen von VS Web Studio.","keywords":"agb vs web studio","pageKind":"legal","changeFrequency":"yearly","priority":0.1,"indexable":false,"sitemap":false,"breadcrumb":["Startseite","AGB"]},{"path":"/cookies","name":"Cookies","title":"Cookie-Hinweise | VS Web Studio","description":"Informationen zu Cookies und Messdiensten von VS Web Studio.","keywords":"cookies vs web studio","pageKind":"legal","changeFrequency":"yearly","priority":0.1,"indexable":false,"sitemap":false,"breadcrumb":["Startseite","Cookies"]}]'),wN={site:bN,homeFaq:yN,pricingPackages:vN,routes:xN},qe=wN,Dn=qe.site,SN=qe.homeFaq,kN=new Map(qe.routes.map(e=>[e.path,e])),EN={path:"/404",name:"404",title:"404 | Seite nicht gefunden | VS Web Studio",description:"Die angeforderte Seite wurde nicht gefunden. Wechseln Sie zur Startseite oder senden Sie uns direkt eine Projektanfrage.",keywords:"404, seite nicht gefunden, vs web studio",pageKind:"notFound",changeFrequency:"yearly",priority:0,indexable:!1,sitemap:!1,breadcrumb:["Startseite","404"],absoluteUrl:`${qe.site.baseUrl}/404`,robots:"noindex,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",canonicalUrl:null},TN=e=>{var a;const t=((a=e.split("?")[0])==null?void 0:a.split("#")[0])??"/";if(!t||t==="/")return"/";const n=t.endsWith("/")?t.slice(0,-1):t;return n==="/home"?"/":n},Ta=e=>e==="/"?`${qe.site.baseUrl}/`:`${qe.site.baseUrl}${e}/`,AN=e=>{const t=TN(e),n=kN.get(t);return n?{...n,absoluteUrl:Ta(n.path),robots:n.indexable?"index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1":"noindex,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",canonicalUrl:Ta(n.path)}:EN},Xg=`${qe.site.baseUrl}/#website`,Ll=`${qe.site.baseUrl}/#organization`,CN=["/services","/webdesign-hildesheim","/website-erstellen-lassen","/seo-hildesheim","/lead-systeme","/websites-fuer-handwerker","/faq","/portfolio","/preise","/ueber-uns","/kontakt"],Zg=qe.routes.filter(e=>CN.includes(e.path)),MN={home:"WebPage",services:"CollectionPage",pricing:"CollectionPage",references:"CollectionPage",about:"AboutPage",contact:"ContactPage",blog:"Blog",faq:"FAQPage",niche:"Service",legal:"WebPage",notFound:"WebPage"},jN=e=>({"@type":"BreadcrumbList","@id":`${e.absoluteUrl}#breadcrumb`,itemListElement:e.breadcrumb.map((t,n)=>({"@type":"ListItem",position:n+1,name:t,item:Ta(n===0?"/":e.path)}))}),RN=()=>({"@type":["ProfessionalService","Organization"],"@id":Ll,name:qe.site.siteName,alternateName:["VS Studio","VS Web Studio Hildesheim"],url:`${qe.site.baseUrl}/`,logo:`${qe.site.baseUrl}/android-chrome-512x512.png`,image:qe.site.defaultImage,description:"VS Web Studio aus Hildesheim erstellt moderne Websites, Landingpages, SEO-Strukturen und Lead-Systeme für lokale Unternehmen.",sameAs:qe.site.socialProfiles,email:qe.site.email,telephone:qe.site.phone,priceRange:qe.site.priceRange,address:{"@type":"PostalAddress",...qe.site.address},contactPoint:{"@type":"ContactPoint",contactType:"customer support",email:qe.site.email,telephone:qe.site.phone,areaServed:"DE",availableLanguage:["de","en","uk"]},areaServed:["Hildesheim","Hannover","Braunschweig","Niedersachsen","Deutschland"],founder:{"@type":"Person",name:"Vladyslav Svitlychnyi"},knowsAbout:["Webdesign Hildesheim","Website erstellen lassen","Local SEO","Lead-Systeme","Landingpages","Conversion Optimierung"],makesOffer:[{"@type":"Offer",itemOffered:{"@type":"Service",name:"Webdesign und Website-Erstellung"}},{"@type":"Offer",itemOffered:{"@type":"Service",name:"SEO-Grundstruktur und lokale Sichtbarkeit"}},{"@type":"Offer",itemOffered:{"@type":"Service",name:"Lead-Systeme und Kontaktformulare"}}]}),ON=()=>({"@type":"WebSite","@id":Xg,url:`${qe.site.baseUrl}/`,name:qe.site.siteName,inLanguage:"de-DE",sameAs:qe.site.socialProfiles,hasPart:Zg.map(e=>({"@id":`${Ta(e.path)}#navigation`})),publisher:{"@id":Ll}}),LN=e=>({"@type":MN[e.pageKind],"@id":`${e.absoluteUrl}#webpage`,url:e.absoluteUrl,name:e.title,headline:e.title,description:e.description,inLanguage:"de-DE",isPartOf:{"@id":Xg},about:{"@id":Ll},significantLink:e.pageKind==="home"?Zg.map(t=>Ta(t.path)):void 0,primaryImageOfPage:{"@type":"ImageObject",url:qe.site.defaultImage}}),zN=()=>Zg.map(e=>({"@type":"SiteNavigationElement","@id":`${Ta(e.path)}#navigation`,name:e.name,url:Ta(e.path),inLanguage:"de-DE",isPartOf:{"@id":Xg}})),DN=()=>({"@type":"FAQPage","@id":`${qe.site.baseUrl}/#faq`,mainEntity:qe.homeFaq.map(e=>({"@type":"Question",name:e.question,acceptedAnswer:{"@type":"Answer",text:e.answer}}))}),NN=()=>({"@type":"OfferCatalog","@id":`${qe.site.baseUrl}/preise#offers`,name:"Website- und Lead-System Pakete",itemListElement:qe.pricingPackages.map((e,t)=>({"@type":"Offer",position:t+1,name:e.name,description:e.description,priceSpecification:{"@type":"PriceSpecification",priceCurrency:"EUR",description:e.price}}))}),VN=()=>({"@type":"Service","@id":`${qe.site.baseUrl}/services#service`,serviceType:["Website Entwicklung","Landingpages","SEO Basis","Tracking und Analytics","Social Ads","Automationen und KI"],provider:{"@id":Ll},areaServed:"DE"}),_N=e=>({"@type":"Service","@id":`${e.absoluteUrl}#service`,name:e.name,description:e.description,provider:{"@id":Ll},areaServed:"DE"}),PN=e=>{const t=[RN(),ON(),LN(e),jN(e),...zN()];return(e.pageKind==="home"||e.pageKind==="faq")&&t.push(DN()),e.pageKind==="pricing"&&t.push(NN()),e.pageKind==="services"&&t.push(VN()),e.pageKind==="niche"&&t.push(_N(e)),{"@context":"https://schema.org","@graph":t}},it=(e,t,n)=>{let a=document.head.querySelector(`meta[${e}="${t}"]`);a||(a=document.createElement("meta"),a.setAttribute(e,t),document.head.appendChild(a)),a.setAttribute("content",n)},BN=(e,t)=>{let n=document.head.querySelector(`link[rel="${e}"]`);n||(n=document.createElement("link"),n.setAttribute("rel",e),document.head.appendChild(n)),n.setAttribute("href",t)},IN=(e,t,n)=>{document.head.querySelectorAll(`link[data-seo="${n}"]`).forEach(a=>{a.remove()}),t.forEach(a=>{const s=document.createElement("link");s.setAttribute("rel",e),s.setAttribute("href",a),s.setAttribute("data-seo",n),document.head.appendChild(s)})},$N=(e,t,n,a)=>{document.head.querySelectorAll(`meta[data-seo="${a}"]`).forEach(s=>{s.remove()}),n.forEach(s=>{const l=document.createElement("meta");l.setAttribute(e,t),l.setAttribute("content",s),l.setAttribute("data-seo",a),document.head.appendChild(l)})},UN=e=>{let t=document.head.querySelector('script[data-seo="structured-data"]');t||(t=document.createElement("script"),t.type="application/ld+json",t.setAttribute("data-seo","structured-data"),document.head.appendChild(t)),t.textContent=JSON.stringify(e)},HN=()=>{const e=document.head.querySelector('link[rel="canonical"]');e==null||e.remove()},FN=()=>{const e=kn(),{i18n:t}=Ht();return E.useEffect(()=>{const n=AN(e.pathname),a=PN(n);document.title=n.title,document.documentElement.lang=t.resolvedLanguage||t.language||Dn.language,it("name","description",n.description),it("name","keywords",n.keywords),it("name","author",Dn.siteName),it("name","robots",n.robots),it("name","googlebot",n.robots),it("name","theme-color",Dn.themeColor),it("property","og:type",n.pageKind==="blog"?"article":"website"),it("property","og:locale",Dn.locale),it("property","og:site_name",Dn.siteName),it("property","og:title",n.title),it("property","og:description",n.description),it("property","og:url",n.absoluteUrl),it("property","og:image",Dn.defaultImage),it("property","og:image:secure_url",Dn.defaultImage),it("property","og:image:type","image/png"),it("property","og:image:width","1200"),it("property","og:image:height","630"),it("property","og:image:alt",Dn.defaultImageAlt),$N("property","og:see_also",Dn.socialProfiles,"social-og-see-also"),it("name","twitter:card","summary_large_image"),it("name","twitter:title",n.title),it("name","twitter:description",n.description),it("name","twitter:image",Dn.defaultImage),it("name","twitter:image:alt",Dn.defaultImageAlt),it("name","twitter:url",n.absoluteUrl),n.canonicalUrl?BN("canonical",n.canonicalUrl):HN(),IN("me",Dn.socialProfiles,"social-rel-me"),UN(a)},[t.language,t.resolvedLanguage,e.pathname]),null},kp="cookie_consent_v2",qN=()=>{const{t:e}=Ht(),[t,n]=E.useState(!1),[a,s]=E.useState(!1),[l,u]=E.useState(!1),[f,d]=E.useState(!1),[h,m]=E.useState(!1);E.useEffect(()=>{const x=window.localStorage.getItem(kp);if(x)try{const w=JSON.parse(x);d(!!w.statistics),m(!!w.marketing)}catch{}s(!x),n(!0)},[]),E.useEffect(()=>{const x=()=>{const w=window.localStorage.getItem(kp);if(w)try{const k=JSON.parse(w);d(!!k.statistics),m(!!k.marketing)}catch{}s(!0),u(!0)};return window.addEventListener("open-cookie-settings",x),()=>window.removeEventListener("open-cookie-settings",x)},[]);const g=E.useMemo(()=>({essential:!0,statistics:f,marketing:h}),[f,h]),v=x=>{window.localStorage.setItem(kp,JSON.stringify(x)),window.dispatchEvent(new CustomEvent("cookie-consent-changed",{detail:x})),s(!1),u(!1)};return!t||!a?null:b.jsxs(b.Fragment,{children:[b.jsxs(fe.div,{className:"cookie-banner",initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{duration:.5},role:"dialog","aria-live":"polite","aria-label":e("cookie.aria"),children:[b.jsxs("div",{className:"cookie-text",children:[e("cookie.bannerText")," ",b.jsx("a",{href:"/datenschutz",children:e("footer.datenschutz")}),","," ",b.jsx("a",{href:"/cookies",children:e("footer.cookies")}),","," ",b.jsx("a",{href:"/impressum",children:e("footer.impressum")}),"."]}),b.jsxs("div",{className:"cookie-actions",children:[b.jsx("button",{className:"btn btn-secondary cookie-btn",onClick:()=>v({essential:!0,statistics:!1,marketing:!1}),children:e("cookie.onlyEssential")}),b.jsx("button",{className:"btn btn-secondary cookie-btn",onClick:()=>u(!0),children:e("cookie.settings")}),b.jsx("button",{className:"btn btn-primary cookie-btn",onClick:()=>v({essential:!0,statistics:!0,marketing:!0}),children:e("cookie.acceptAll")})]})]}),l?b.jsx(fe.div,{className:"cookie-modal-backdrop",initial:{opacity:0},animate:{opacity:1},children:b.jsxs(fe.div,{className:"cookie-modal",initial:{opacity:0,y:16},animate:{opacity:1,y:0},children:[b.jsx("h3",{children:e("cookie.modalTitle")}),b.jsx("p",{className:"muted",children:e("cookie.modalText")}),b.jsxs("label",{className:"cookie-option",children:[b.jsx("input",{type:"checkbox",checked:!0,disabled:!0}),b.jsx("span",{children:e("cookie.essential")})]}),b.jsxs("label",{className:"cookie-option",children:[b.jsx("input",{type:"checkbox",checked:f,onChange:x=>d(x.target.checked)}),b.jsx("span",{children:e("cookie.statistics")})]}),b.jsxs("label",{className:"cookie-option",children:[b.jsx("input",{type:"checkbox",checked:h,onChange:x=>m(x.target.checked)}),b.jsx("span",{children:e("cookie.marketing")})]}),b.jsxs("div",{className:"cookie-actions",children:[b.jsx("button",{className:"btn btn-secondary cookie-btn",onClick:()=>u(!1),children:e("common.cancel")}),b.jsx("button",{className:"btn btn-primary cookie-btn",onClick:()=>v(g),children:e("cookie.saveSelection")})]})]})}):null]})},Ep={email:"anfrage@vs-web-studio.de",emailHref:"mailto:anfrage@vs-web-studio.de",phone:"+49 1516 4392053",phoneHref:"tel:+4915164392053",socialLinks:[{id:"linkedin",label:"LinkedIn",url:"https://www.linkedin.com/company/vs-web-studio/"},{id:"facebook",label:"Facebook",url:"https://www.facebook.com/people/VS-Web-Studio/61568000211668/?locale=uk_UA"},{id:"instagram",label:"Instagram",url:"https://www.instagram.com/vs.studio.anfrage/"},{id:"youtube",label:"YouTube",url:"https://www.youtube.com/@VSWebStudioDE"}]},GN=K.footer`
  border-top: 1px solid var(--obsidian-border);
  padding: 30px 0 44px;
  background:
    radial-gradient(circle at 12% 100%, rgba(106, 60, 25, .1), transparent 34%),
    linear-gradient(180deg, rgba(10, 9, 12, .9), var(--obsidian-950));
`,WN=K.div`
  width: 100%;
  max-width: 1560px;
  margin: 0 auto;
  padding-left: var(--gutter);
  padding-right: var(--gutter);
`,KN=K.div`
  display: grid;
  grid-template-columns: minmax(260px, 1.4fr) repeat(4, minmax(140px, 1fr));
  gap: 24px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`,YN=K.div`
  p {
    margin: 0;
  }
`,au=K.div`
  display: grid;
  align-content: start;
  gap: 10px;
`,Io=K.h2`
  margin: 0;
  color: var(--gold-300);
  font-size: 14px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`,XN=K.p`
  color: var(--muted-gold-text) !important;
  margin-top: 4px !important;

  a {
    color: inherit;
    text-decoration: none;
    transition: color var(--dur-fast) var(--ease-smooth);
  }

  a:hover,
  a:focus-visible {
    color: var(--gold-300);
  }
`,ru=K.div`
  display: grid;
  gap: 8px;
`,ZN=K.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 12px;
`,Qg=`
  color: var(--champagne-text);
  text-decoration: none;
  transition: transform var(--dur-fast) var(--ease-smooth), color var(--dur-fast) var(--ease-smooth);

  &:hover,
  &:focus-visible {
    color: var(--gold-300);
    transform: translateY(-1px);
  }
`,It=K(ei)`
  ${Qg}
`,QN=K.a`
  ${Qg}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--obsidian-border);
  border-radius: 8px;
  background: var(--obsidian-surface);
`,JN=K.button`
  ${Qg}
  border: 0;
  background: transparent;
  padding: 0;
  font: inherit;
  cursor: pointer;
`,eV=e=>/[\u00C3\u00C2\uFFFD]/.test(e),$o=(e,t)=>eV(e)?t:e,tV={linkedin:Bj,facebook:Pj,instagram:di,youtube:Ij},nV=()=>{const{t:e}=Ht(),t=()=>{window.dispatchEvent(new Event("open-cookie-settings"))};return b.jsx(GN,{children:b.jsx(WN,{children:b.jsxs(KN,{children:[b.jsxs(YN,{children:[b.jsx(Io,{children:"VS Web Studio"}),b.jsx("p",{children:e("footer.description",{defaultValue:"Webdesign, Websites, SEO und Lead-Systeme für lokale Unternehmen in Hildesheim und Niedersachsen."})}),b.jsx(XN,{children:b.jsx("a",{href:Ep.emailHref,children:Ep.email})}),b.jsx(ZN,{"aria-label":"VS Web Studio social media",children:Ep.socialLinks.map(n=>{const a=tV[n.id];return b.jsx(QN,{href:n.url,target:"_blank",rel:"me noopener noreferrer","aria-label":n.label,title:n.label,children:b.jsx(a,{"aria-hidden":"true"})},n.id)})})]}),b.jsxs(au,{children:[b.jsx(Io,{children:e("footer.columns.services",{defaultValue:"Leistungen"})}),b.jsxs(ru,{children:[b.jsx(It,{to:"/webdesign-hildesheim",children:e("footer.links.webdesign",{defaultValue:"Webdesign"})}),b.jsx(It,{to:"/website-erstellen-lassen",children:e("footer.links.landingpages",{defaultValue:"Landingpages"})}),b.jsx(It,{to:"/seo-hildesheim",children:e("footer.links.seoBase",{defaultValue:"SEO-Grundstruktur"})}),b.jsx(It,{to:"/lead-systeme",children:e("footer.links.leadSystems",{defaultValue:"Lead-Systeme"})}),b.jsx(It,{to:"/services",children:e("footer.links.aiContent",{defaultValue:"AI Content"})})]})]}),b.jsxs(au,{children:[b.jsx(Io,{children:e("footer.columns.regions",{defaultValue:"Regionen"})}),b.jsxs(ru,{children:[b.jsx(It,{to:"/webdesign-hildesheim",children:e("footer.regions.hildesheim",{defaultValue:"Hildesheim"})}),b.jsx(It,{to:"/webdesign-hildesheim",children:e("footer.regions.hannover",{defaultValue:"Hannover"})}),b.jsx(It,{to:"/webdesign-hildesheim",children:e("footer.regions.braunschweig",{defaultValue:"Braunschweig"})}),b.jsx(It,{to:"/webdesign-hildesheim",children:e("footer.regions.niedersachsen",{defaultValue:"Niedersachsen"})}),b.jsx(It,{to:"/kontakt",children:e("footer.regions.onlineGermany",{defaultValue:"Deutschlandweit online"})})]})]}),b.jsxs(au,{children:[b.jsx(Io,{children:e("footer.columns.legal",{defaultValue:"Rechtliches"})}),b.jsxs(ru,{children:[b.jsx(It,{to:"/impressum",children:$o(e("footer.impressum"),"Impressum")}),b.jsx(It,{to:"/datenschutz",children:$o(e("footer.datenschutz"),"Datenschutz")}),b.jsx(It,{to:"/agb",children:$o(e("footer.agb"),"AGB")}),b.jsx(It,{to:"/cookies",children:$o(e("footer.cookies"),"Cookies")}),b.jsx(JN,{type:"button",onClick:t,children:$o(e("footer.cookieSettings"),"Cookie-Einstellungen")})]})]}),b.jsxs(au,{children:[b.jsx(Io,{children:e("footer.columns.contact",{defaultValue:"Kontakt"})}),b.jsxs(ru,{children:[b.jsx(It,{to:"/kontakt",children:e("footer.links.freeConsultation",{defaultValue:"Kostenlose Erstberatung"})}),b.jsx(It,{to:"/faq",children:e("footer.links.faq",{defaultValue:"FAQ"})}),b.jsx(It,{to:"/portfolio",children:e("footer.links.portfolio",{defaultValue:"Portfolio"})})]})]})]})})})},iV=K.div`
  display: inline-flex;
  align-items: center;

  @media (min-width: 1024px) {
    display: none;
  }
`,aV=K.button`
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 6px;
  width: 42px;
  height: 42px;
  border: 1px solid var(--obsidian-border);
  border-radius: 11px;
  background: linear-gradient(145deg, rgba(25, 22, 28, .95), rgba(5, 5, 6, .94));
  z-index: 2301;
`,Tp=K(fe.span)`
  width: 22px;
  height: 2px;
  background: var(--gold-300);
  border-radius: 2px;
  display: block;
`,rV=K(fe.div)`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100vw;
  max-width: 100vw;
  height: 100dvh;
  min-height: 100vh;
  background:
    radial-gradient(circle at 80% 0%, rgba(214, 165, 66, .13), transparent 34%),
    linear-gradient(145deg, var(--obsidian-800), var(--obsidian-950) 58%);
  z-index: 2300;
  pointer-events: auto;
  touch-action: pan-y;
  padding: 96px 20px 20px;
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,sV=K.div`
  position: sticky;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: -96px -20px 8px;
  padding: 18px 20px 14px;
  background: rgba(5, 5, 6, .94);
  border-bottom: 1px solid var(--obsidian-border);
  z-index: 1;
`,oV=K.span`
  font-family: 'Orbitron', 'Geist', 'Segoe UI', sans-serif;
  font-size: clamp(28px, 8vw, 42px);
  font-weight: 800;
  letter-spacing: 0.03em;
  line-height: 1;
  background: var(--gold-metal);
  background-size: 180% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`,lV=K.button`
  width: 42px;
  height: 42px;
  border: 1px solid var(--obsidian-border);
  border-radius: 11px;
  background: var(--obsidian-surface);
  color: var(--gold-300);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background 260ms ease, border-color 260ms ease, transform 260ms ease;

  &:hover,
  &:focus-visible {
    background: rgba(255, 255, 255, 0.16);
    border-color: rgba(255, 219, 156, 0.7);
    transform: translateY(-1px);
  }
`,i4=K(ei)`
  color: var(--champagne-text);
  text-decoration: none;
  font-size: clamp(30px, 8vw, 48px);
  font-weight: 700;
  line-height: 1.06;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 6px 0;
`,cV=K.div`
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold-700), transparent);
  margin: 2px 0 6px;
`,uV=K.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: ${({$menuOpen:e})=>e?2e3:120};
  backdrop-filter: blur(12px) saturate(112%);
  background:
    radial-gradient(circle at 70% -80%, rgba(214, 165, 66, .14), transparent 44%),
    linear-gradient(120deg, rgba(17, 15, 19, .91), rgba(4, 4, 5, .92));
  border-bottom: 1px solid var(--obsidian-border);
  box-shadow: inset 0 1px 0 rgba(255, 242, 189, .06), 0 14px 40px rgba(0, 0, 0, .28);
`,dV=K.div`
  width: 100%;
  max-width: 1560px;
  margin: 0 auto;
  padding-left: var(--gutter);
  padding-right: var(--gutter);
`,fV=K.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  min-height: 76px;
  position: relative;

  @media (max-width: 767px) {
    min-height: 66px;
    gap: 8px;
  }

  @media (min-width: 768px) and (max-width: 1023px) {
    min-height: 72px;
    gap: 10px;
  }
`,hV=K(ei)`
  display: inline-flex;
  align-items: center;
  line-height: 0;
  text-decoration: none;
`,pV=K.span`
  font-family: var(--third-family);
  font-size: clamp(28px, 3.4vw, 46px);
  font-weight: 800;
  letter-spacing: 0;
  line-height: 1;
  background: var(--gold-metal);
  background-size: 180% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 6px 16px rgba(214, 165, 66, .16));

  @media (max-width: 767px) {
    font-size: 38px;
  }

  @media (min-width: 768px) and (max-width: 1023px) {
    font-size: 44px;
  }

  @media (min-width: 1920px) {
    font-size: 62px;
  }
`,mV=K.nav`
  display: flex;
  align-items: center;
  gap: 10px;

  @media (max-width: 1023px) {
    display: none;
  }
`,gV=K(ei)`
  color: var(--muted-gold-text);
  font-size: 13px;
  font-weight: 500;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  transition: color var(--dur-mid) var(--ease-smooth), transform var(--dur-mid) var(--ease-smooth);

  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -4px;
    width: 100%;
    height: 2px;
    transform: scaleX(0);
    transform-origin: left;
    background: var(--gold-metal-soft);
    background-size: 220% 100%;
    transition: transform var(--dur-mid) var(--ease-smooth), background-position var(--dur-slow) var(--ease-smooth);
  }

  &:hover,
  &:focus-visible {
    transform: translateY(-1px);
    color: var(--gold-300);
  }

  &:hover::after,
  &:focus-visible::after,
  &.active::after {
    transform: scaleX(1);
    background-position: 100% 50%;
  }

  &.active {
    color: var(--gold-300);
  }
`,bV=K.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
  position: relative;
  z-index: 1200;
`,yV=K(ei)`
  ${Ls}
  border: 1px solid rgba(255, 242, 189, .52);
  background: var(--gold-metal);
  background-size: 180% 100%;
  color: #171108;
  font-weight: 700;
  padding: 10px 14px;
  border-radius: 12px;
  white-space: nowrap;
  font-size: 13px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  transition: transform var(--dur-mid) var(--ease-smooth), box-shadow var(--dur-mid) var(--ease-smooth),
    filter var(--dur-mid) var(--ease-smooth), color var(--dur-mid) var(--ease-smooth),
    background var(--dur-mid) var(--ease-smooth);

  &:hover,
  &:focus-visible {
    transform: translateY(-1px);
    box-shadow: 0 14px 28px rgba(126, 78, 15, .28);
    filter: brightness(1.04);
  }

  @media (max-width: 1023px) {
    display: none;
  }
`,vV=K.div`
  position: relative;
  display: inline-flex;
  align-items: center;
`,xV=K.button`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid var(--obsidian-border);
  background: linear-gradient(145deg, rgba(25, 22, 28, .95), rgba(5, 5, 6, .94));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  line-height: 1;
  transition: border-color var(--dur-fast) var(--ease-smooth), background var(--dur-fast) var(--ease-smooth),
    transform var(--dur-fast) var(--ease-smooth);

  &:hover,
  &:focus-visible {
    border-color: var(--obsidian-border-hot);
    background: var(--obsidian-surface-hover);
    transform: translateY(-1px);
  }

  @media (max-width: 767px) {
    width: 38px;
    height: 38px;
    font-size: 18px;
  }
`,a4=K.span`
  font-size: 18px;
  line-height: 1;
`,wV=K.div`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: min(280px, calc(100vw - (var(--gutter) * 2)));
  max-height: min(62vh, 360px);
  overflow-y: auto;
  border-radius: 12px;
  border: 1px solid var(--obsidian-border);
  background: linear-gradient(145deg, rgba(22, 20, 25, .99), rgba(4, 4, 5, .99));
  box-shadow: var(--obsidian-shadow-md);
  padding: 8px;
  z-index: 180;

  @media (max-width: 767px) {
    width: min(250px, calc(100vw - 20px));
  }
`,SV=K.button`
  width: 100%;
  border: 1px solid ${({$active:e})=>e?"rgba(255, 210, 138, 0.5)":"transparent"};
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.94);
  background: ${({$active:e})=>e?"rgba(255, 255, 255, 0.06)":"transparent"};
  padding: 8px 10px;
  text-align: left;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  transition: border-color var(--dur-fast) var(--ease-smooth), background var(--dur-fast) var(--ease-smooth);

  &:hover,
  &:focus-visible {
    border-color: rgba(255, 210, 138, 0.5);
    background: rgba(255, 255, 255, 0.06);
  }
`,kV={open:{rotate:45,y:8},closed:{rotate:0,y:0}},EV={open:{opacity:0},closed:{opacity:1}},TV={open:{rotate:-45,y:-8},closed:{rotate:0,y:0}},AV={open:{opacity:1},closed:{opacity:0}},CV={de:"Deutsch",en:"English",uk:"Українська",tr:"Türkçe",ar:"العربية",pl:"Polski",ku:"Kurmancî",fa:"فارسی",it:"Italiano",es:"Español",el:"Ελληνικά",ro:"Română",bg:"Български"},Ap={de:"DE",en:"EN",uk:"UA",tr:"TR",ar:"SA",pl:"PL",ku:"KU",fa:"IR",it:"IT",es:"ES",el:"GR",ro:"RO",bg:"BG"},r4=[{to:"/",labelKey:"header.startseite",fallback:"Startseite",icon:dR},{to:"/services",labelKey:"header.services",fallback:"Leistungen",icon:rx},{to:"/webdesign-hildesheim",labelKey:"header.webdesignHildesheim",fallback:"Webdesign Hildesheim",icon:rx},{to:"/seo-hildesheim",labelKey:"header.seo",fallback:"SEO",icon:Ug},{to:"/lead-systeme",labelKey:"header.leadSysteme",fallback:"Lead-Systeme",icon:t3},{to:"/portfolio",labelKey:"header.portfolio",fallback:"Portfolio",icon:rR},{to:"/preise",labelKey:"header.preise",fallback:"Preise",icon:n3},{to:"/ueber-uns",labelKey:"header.ueberUns",fallback:"Über uns",icon:s3},{to:"/kontakt",labelKey:"header.kontakt",fallback:"Kontakt",icon:iR}],MV=()=>{const[e,t]=E.useState(!1),[n,a]=E.useState(!1),{language:s,setLanguage:l}=aw(),{t:u}=Ht(),f=E.useRef(null);E.useEffect(()=>{const m=g=>{f.current&&(f.current.contains(g.target)||a(!1))};return document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m)},[]),E.useEffect(()=>(e?(document.body.classList.add("modal-open"),a(!1)):document.body.classList.remove("modal-open"),()=>document.body.classList.remove("modal-open")),[e]);const d=()=>t(!1),h=m=>{l(m),a(!1)};return b.jsxs(uV,{$menuOpen:e,children:[b.jsx(dV,{children:b.jsxs(fV,{children:[b.jsx(hV,{to:"/",onClick:d,children:b.jsx(fe.div,{initial:{opacity:0,y:-12,scale:.95},animate:{opacity:1,y:0,scale:1},transition:{duration:.82,ease:ld},children:b.jsx(pV,{children:"<VS/>"})})}),b.jsx(mV,{children:r4.map(m=>{const g=m.icon;return b.jsxs(gV,{to:m.to,children:[b.jsx(g,{})," ",u(m.labelKey,{defaultValue:m.fallback})]},m.to)})}),b.jsxs(bV,{children:[b.jsxs(yV,{to:"/kontakt",children:[b.jsx(wa,{})," ",u("common.projectRequest")]}),e?null:b.jsxs(vV,{ref:f,children:[b.jsx(xV,{type:"button","aria-expanded":n,"aria-label":`Language switcher ${Ap[s]}`,onClick:()=>a(m=>!m),children:b.jsx(a4,{children:Ap[s]})}),n?b.jsx(wV,{children:Yg.map(m=>b.jsxs(SV,{type:"button",$active:s===m,onClick:()=>h(m),children:[b.jsx(a4,{children:Ap[m]}),b.jsx("span",{children:CV[m]})]},m))}):null]}),b.jsx(iV,{children:b.jsxs(aV,{onClick:()=>t(m=>!m),"aria-label":e?"Close menu":"Open menu",children:[b.jsx(Tp,{animate:e?"open":"closed",variants:kV}),b.jsx(Tp,{animate:e?"open":"closed",variants:EV}),b.jsx(Tp,{animate:e?"open":"closed",variants:TV})]})})]})]})}),typeof document<"u"?Hp.createPortal(b.jsx(Ml,{children:e?b.jsxs(rV,{initial:"closed",animate:"open",exit:"closed",variants:AV,transition:{duration:.28,ease:cg},children:[b.jsxs(sV,{children:[b.jsx(oV,{children:"<VS/>"}),b.jsx(lV,{type:"button","aria-label":"Close menu",onClick:d,children:b.jsx(o3,{})})]}),r4.map(m=>{const g=m.icon;return b.jsxs("div",{children:[b.jsxs(i4,{to:m.to,onClick:d,children:[b.jsx(g,{})," ",u(m.labelKey,{defaultValue:m.fallback})]}),b.jsx(cV,{})]},m.to)}),b.jsxs(i4,{to:"/kontakt",onClick:d,children:[b.jsx(wa,{})," ",u("common.projectRequest")]})]}):null}),document.body):null]})},jV="/assets/Do_wpQbv.avif",RV="/assets/B6mEF8qn.webp",OV="/assets/CFZ-Vu1C.avif",LV="/assets/DNUG6GH6.webp",zV=Os`
  position: relative;
  isolation: isolate;
  background-color: #050505;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background-color: #050505;
    background-image:
      linear-gradient(180deg, rgba(3, 3, 3, 0.2) 0%, rgba(3, 3, 3, 0.08) 42%, rgba(3, 3, 3, 0.28) 100%),
      image-set(url(${jV}) type('image/avif'), url(${RV}) type('image/webp'));
    background-position: center top;
    background-repeat: no-repeat;
    background-size: 100% auto;
  }

  @media (max-width: 767px) {
    &::before {
      background-image:
        linear-gradient(180deg, rgba(3, 3, 3, 0.28) 0%, rgba(3, 3, 3, 0.12) 42%, rgba(3, 3, 3, 0.34) 100%),
        image-set(url(${OV}) type('image/avif'), url(${LV}) type('image/webp'));
      background-size: 100% auto;
    }
  }
`,DV=K.div`
  min-height: 100vh;
  overflow-x: clip;
  ${zV}
`,NV=K(fe.main)`
  padding-top: 76px;

  @media (max-width: 767px) {
    padding-top: 66px;
  }

  @media (min-width: 768px) and (max-width: 1023px) {
    padding-top: 72px;
  }
`,VV=()=>{const e=kn();return E.useEffect(()=>{window.scrollTo({top:0,behavior:"auto"})},[e.pathname]),b.jsxs(DV,{children:[b.jsx(Rj,{}),b.jsx(FN,{}),b.jsx(MV,{}),b.jsx(Ml,{mode:"wait",children:b.jsx(NV,{initial:{opacity:0,y:14},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},transition:{duration:.32,ease:$i},children:b.jsx(r7,{})},e.pathname)}),b.jsx(nV,{}),b.jsx(gN,{}),b.jsx(qN,{})]})};function _V(e=!1){E.useEffect(()=>{if(e)return;let t=0,n=window.innerWidth*.5,a=window.innerHeight*.3;const s=()=>{document.documentElement.style.setProperty("--spotlight-x",`${n}px`),document.documentElement.style.setProperty("--spotlight-y",`${a}px`),t=0},l=u=>{n=u.clientX,a=u.clientY,t||(t=window.requestAnimationFrame(s))};return window.addEventListener("pointermove",l,{passive:!0}),s(),()=>{window.removeEventListener("pointermove",l),t&&window.cancelAnimationFrame(t)}},[e])}function PV(){const[e,t]=E.useState(!1);return E.useEffect(()=>{var s;const n=window.matchMedia("(prefers-reduced-motion: reduce)"),a=()=>t(n.matches);return t(n.matches),(s=n.addEventListener)==null||s.call(n,"change",a),()=>{var l;return(l=n.removeEventListener)==null?void 0:l.call(n,"change",a)}},[]),e}const BV=(e,t)=>t===7?["1 / 1","1 / 2","2 / 2","2 / 1","3 / 1","3 / 2","4 / 1 / 5 / 3"][e]:["1 / 1","1 / 2","2 / 2","2 / 1","3 / 1","3 / 2","4 / 2","4 / 1"][e],s4=(e,t)=>{const s=t===7?[{cx:34,cy:18},{cx:50,cy:30},{cx:34,cy:42},{cx:18,cy:54},{cx:34,cy:66},{cx:50,cy:78},{cx:50,cy:92}]:[{cx:34,cy:18},{cx:50,cy:30},{cx:34,cy:42},{cx:18,cy:54},{cx:34,cy:66},{cx:50,cy:78},{cx:34,cy:88},{cx:18,cy:92}];return s[Math.min(e,s.length-1)]},IV=K.section`
  position: relative;
  left: 50%;
  right: 50%;
  isolation: isolate;
  width: 100vw;
  max-width: none;
  min-height: 100vh;
  height: 100vh;
  margin: 0 -50vw;
  overflow: hidden;
  border-block: 1px solid rgba(148, 163, 184, 0.16);
  background:
    radial-gradient(circle at 18% 18%, rgba(255, 215, 120, 0.36), transparent 29%),
    radial-gradient(circle at 82% 22%, rgba(80, 170, 255, 0.25), transparent 32%),
    radial-gradient(circle at 48% 95%, rgba(72, 210, 205, 0.18), transparent 30%),
    linear-gradient(135deg, #fbfdff 0%, #eef6ff 48%, #fff8ea 100%);

  &::before,
  &::after {
    content: '';
    position: absolute;
    inset: -24%;
    z-index: 0;
    pointer-events: none;
  }

  &::before {
    background:
      radial-gradient(circle at 20% 42%, rgba(255, 198, 82, 0.24), transparent 28%),
      radial-gradient(circle at 72% 34%, rgba(41, 151, 255, 0.2), transparent 30%),
      radial-gradient(circle at 54% 62%, rgba(68, 216, 198, 0.16), transparent 34%),
      conic-gradient(from 118deg at 52% 52%, transparent, rgba(255, 255, 255, 0.62), transparent 36%);
    filter: blur(34px);
    opacity: 0.9;
    animation: auroraDrift 42s cubic-bezier(0.22, 1, 0.36, 1) infinite alternate;
  }

  &::after {
    background-image:
      linear-gradient(rgba(59, 130, 246, 0.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(59, 130, 246, 0.08) 1px, transparent 1px),
      radial-gradient(circle, rgba(15, 23, 42, 0.12) 0 1px, transparent 1.4px);
    background-size:
      56px 56px,
      56px 56px,
      34px 34px;
    opacity: 0.34;
    mask-image: radial-gradient(circle at center, #000 0%, transparent 78%);
    animation: gridFloat 60s linear infinite;
  }

  @media (max-width: 1023px) {
    height: auto;
    min-height: 100vh;
  }

  @media (prefers-reduced-motion: reduce) {
    &::before,
    &::after {
      animation: none;
    }
  }

  @keyframes auroraDrift {
    0% {
      transform: translate3d(-2%, 1%, 0) rotate(0deg) scale(1);
    }
    50% {
      transform: translate3d(2%, -2%, 0) rotate(6deg) scale(1.04);
    }
    100% {
      transform: translate3d(4%, 2%, 0) rotate(-4deg) scale(1.08);
    }
  }

  @keyframes gridFloat {
    0% {
      transform: translate3d(0, 0, 0) rotate(0deg);
    }
    100% {
      transform: translate3d(26px, -22px, 0) rotate(2deg);
    }
  }
`,$V=K.div`
  position: relative;
  z-index: 2;
  width: min(100%, 1500px);
  height: 100%;
  margin: 0 auto;
  padding: clamp(18px, 2.2vh, 28px) clamp(18px, 4vw, 56px);
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto auto;
  gap: clamp(12px, 1.8vh, 20px);

  @media (max-width: 1023px) {
    height: auto;
    min-height: 100vh;
    padding: 46px clamp(16px, 5vw, 34px);
    grid-template-rows: auto;
    gap: 22px;
  }
`,UV=K.header`
  width: min(860px, 100%);
  margin: 0 auto;
  display: grid;
  justify-items: center;
  gap: 9px;
  text-align: center;

  span {
    display: inline-flex;
    align-items: center;
    min-height: 30px;
    padding: 0 13px;
    border-radius: 999px;
    border: 1px solid rgba(226, 166, 44, 0.34);
    background: rgba(255, 255, 255, 0.68);
    box-shadow:
      0 10px 28px rgba(59, 130, 246, 0.08),
      inset 0 1px 0 rgba(255, 255, 255, 0.9);
    color: #9c6b11;
    font-size: 11px;
    font-weight: 900;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    backdrop-filter: blur(18px);
  }

  h2 {
    margin: 0;
    color: #0f172a;
    font-size: clamp(34px, 5vw, 62px);
    line-height: 0.96;
    letter-spacing: 0;
    text-wrap: balance;
  }

  h2::first-letter {
    color: #0f172a;
  }

  strong {
    width: fit-content;
    padding: 7px 12px;
    border-radius: 999px;
    border: 1px solid rgba(59, 130, 246, 0.14);
    background: rgba(255, 255, 255, 0.58);
    color: #1f3b66;
    font-size: clamp(14px, 1.25vw, 17px);
    line-height: 1.2;
    box-shadow: 0 12px 30px rgba(37, 99, 235, 0.08);
    backdrop-filter: blur(18px);
  }

  p {
    width: min(760px, 100%);
    margin: 0 auto;
    color: #52657f;
    font-size: clamp(14px, 1.18vw, 16px);
    line-height: 1.44;
  }

  @media (max-width: 767px) {
    justify-items: start;
    text-align: left;

    h2 {
      font-size: clamp(32px, 10vw, 44px);
    }
  }

  @media (max-height: 780px) and (min-width: 1024px) {
    gap: 6px;

    h2 {
      font-size: clamp(31px, 4vw, 50px);
    }

    p {
      font-size: 13px;
      line-height: 1.3;
    }
  }
`,HV=K.div`
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(18px, 2.2vw, 30px);

  @media (max-width: 1023px) {
    grid-template-columns: 1fr;
  }
`,FV=K.article`
  position: relative;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.76);
  background:
    radial-gradient(
      circle at ${({$flowId:e})=>e==="website"?"18% 10%":"82% 10%"},
      rgba(255, 214, 122, 0.2),
      transparent 34%
    ),
    linear-gradient(145deg, rgba(255, 255, 255, 0.72), rgba(246, 251, 255, 0.52));
  box-shadow:
    0 28px 90px rgba(48, 73, 120, 0.16),
    0 10px 30px rgba(15, 23, 42, 0.06),
    inset 0 1px 0 rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(24px);
  padding: clamp(15px, 1.7vw, 22px);
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  gap: clamp(12px, 1.5vh, 18px);

  &::before {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    padding: 1px;
    background: linear-gradient(
      118deg,
      rgba(255, 255, 255, 0.2),
      rgba(236, 180, 58, 0.6),
      rgba(72, 170, 255, 0.36),
      rgba(255, 255, 255, 0.2)
    );
    background-size: 280% 280%;
    opacity: 0.55;
    animation: cardAuroraBorder 18s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    -webkit-mask:
      linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    width: min(430px, 58%);
    aspect-ratio: 1;
    border-radius: 50%;
    right: ${({$flowId:e})=>e==="website"?"auto":"-20%"};
    left: ${({$flowId:e})=>e==="website"?"-20%":"auto"};
    bottom: -26%;
    border: 1px solid rgba(59, 130, 246, 0.12);
    background: radial-gradient(circle, rgba(255, 255, 255, 0.28), transparent 58%);
    box-shadow:
      inset 0 0 48px rgba(255, 209, 102, 0.12),
      0 0 70px rgba(59, 130, 246, 0.12);
    animation: workflowOrbit 36s linear infinite;
    pointer-events: none;
  }

  @media (max-width: 1023px) {
    min-height: 560px;
  }

  @media (max-width: 767px) {
    min-height: 740px;
  }

  @media (max-height: 760px) and (min-width: 1024px) {
    padding: 12px;
    gap: 10px;
  }

  @media (prefers-reduced-motion: reduce) {
    &::before,
    &::after {
      animation: none;
    }
  }

  @keyframes cardAuroraBorder {
    0%,
    100% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
  }

  @keyframes workflowOrbit {
    0% {
      transform: rotate(0deg) scale(1);
    }
    100% {
      transform: rotate(360deg) scale(1.02);
    }
  }
`,qV=K.div`
  position: relative;
  z-index: 2;
  display: grid;
  gap: 5px;

  span {
    width: fit-content;
    color: #2563a9;
    font-size: 11px;
    font-weight: 900;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  h3 {
    margin: 0;
    color: #0f172a;
    font-size: clamp(22px, 2vw, 30px);
    letter-spacing: 0;
  }

  p {
    margin: 0;
    max-width: 48ch;
    color: #64748b;
    font-size: clamp(12px, 1vw, 14px);
    line-height: 1.36;
  }

  @media (max-height: 760px) and (min-width: 1024px) {
    gap: 3px;

    h3 {
      font-size: 22px;
    }

    p {
      font-size: 12px;
      line-height: 1.24;
    }
  }
`,GV=K.div`
  position: relative;
  z-index: 1;
  min-height: 0;
  overflow: visible;
`,WV=K.svg`
  position: absolute;
  inset: 2% 4%;
  width: 92%;
  height: 96%;
  overflow: visible;
  pointer-events: none;

  @media (max-width: 767px) {
    display: none;
  }
`,KV=K.polyline`
  fill: none;
  stroke: ${({$state:e})=>e==="active"?"rgba(218, 151, 32, 0.92)":e==="completed"?"rgba(61, 145, 120, 0.36)":"rgba(88, 115, 150, 0.18)"};
  stroke-width: ${({$state:e})=>e==="active"?1.45:1};
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: ${({$state:e})=>e==="active"?"6 8":"0"};
  filter: ${({$state:e})=>e==="active"?"drop-shadow(0 0 6px rgba(236, 180, 58, 0.48))":"none"};
  animation: ${({$state:e})=>e==="active"?"connectorPulse 1.65s cubic-bezier(0.22, 1, 0.36, 1) infinite":"none"};
  transition:
    stroke 650ms cubic-bezier(0.22, 1, 0.36, 1),
    stroke-width 650ms cubic-bezier(0.22, 1, 0.36, 1),
    filter 750ms ease;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  @keyframes connectorPulse {
    0% {
      stroke-dashoffset: 18;
      opacity: 0.64;
    }
    50% {
      opacity: 1;
    }
    100% {
      stroke-dashoffset: 0;
      opacity: 0.82;
    }
  }
`,YV=K.circle.attrs(e=>({cx:s4(e.$activeStep,e.$stepCount).cx,cy:s4(e.$activeStep,e.$stepCount).cy,r:e.$activeStep>=e.$stepCount-1?0:1.45}))`
  fill: rgba(255, 255, 255, 0.98);
  filter: drop-shadow(0 0 7px rgba(236, 180, 58, 0.72)) drop-shadow(0 0 12px rgba(59, 130, 246, 0.3));
  animation: connectorDotBeat 1.65s cubic-bezier(0.22, 1, 0.36, 1) infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  @keyframes connectorDotBeat {
    0%,
    100% {
      opacity: 0.45;
      transform: scale(0.9);
      transform-origin: center;
    }
    50% {
      opacity: 1;
      transform: scale(1.45);
      transform-origin: center;
    }
  }
`,XV=K.div`
  position: relative;
  z-index: 2;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(4, minmax(0, 1fr));
  gap: clamp(14px, 2.2vh, 22px) clamp(18px, 2vw, 28px);
  align-items: center;

  &::before {
    content: '';
    display: none;
  }

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
    grid-template-rows: repeat(${({$stepCount:e})=>e}, auto);
    gap: 14px;

    &::before {
      position: absolute;
      display: block;
      top: 38px;
      bottom: 38px;
      left: 32px;
      width: 2px;
      border-radius: 999px;
      background: linear-gradient(180deg, rgba(218, 151, 32, 0.42), rgba(59, 130, 246, 0.16));
      pointer-events: none;
    }
  }
`,ZV=K.div`
  position: relative;
  grid-area: ${({$index:e,$stepCount:t})=>BV(e,t)};
  min-width: 0;
  min-height: clamp(78px, 11vh, 116px);
  padding: clamp(10px, 1.3vh, 14px);
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-rows: auto auto;
  align-items: center;
  gap: 8px 12px;
  border-radius: 8px;
  border: 1px solid
    ${({$state:e})=>e==="active"?"rgba(218, 151, 32, 0.74)":e==="completed"?"rgba(82, 160, 128, 0.38)":"rgba(255, 255, 255, 0.74)"};
  background:
    linear-gradient(
      145deg,
      rgba(255, 255, 255, ${({$state:e})=>e==="inactive"?"0.56":"0.82"}),
      rgba(244, 250, 255, ${({$state:e})=>e==="active"?"0.72":"0.5"})
    ),
    radial-gradient(
      circle at 15% 12%,
      ${({$state:e})=>e==="active"?"rgba(255, 216, 126, 0.28)":"transparent"},
      transparent 54%
    );
  box-shadow: ${({$state:e})=>e==="active"?"0 18px 46px rgba(218, 151, 32, 0.18), 0 0 36px rgba(59, 130, 246, 0.12),":""}
    ${({$state:e})=>e==="completed"?"0 12px 28px rgba(82, 160, 128, 0.08),":""} inset 0 1px 0
    rgba(255, 255, 255, 0.9);
  opacity: ${({$state:e})=>e==="inactive"?.72:1};
  transform: ${({$state:e})=>e==="active"?"translateY(-2px) scale(1.03)":"translateY(0) scale(1)"};
  backdrop-filter: blur(18px);
  transition:
    opacity 650ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 650ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 750ms ease,
    border-color 750ms ease,
    background 750ms ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: linear-gradient(112deg, transparent 12%, rgba(255, 255, 255, 0.72) 50%, transparent 86%);
    transform: translateX(-120%) skewX(-12deg);
    opacity: ${({$state:e})=>e==="active"?.68:0};
    animation: ${({$state:e})=>e==="active"?"nodeShine 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite":"none"};
    pointer-events: none;
  }

  @media (max-height: 760px) and (min-width: 1024px) {
    min-height: 70px;
    padding: 9px;
  }

  @media (max-width: 767px) {
    grid-area: auto;
    min-height: 96px;
  }

  @media (prefers-reduced-motion: reduce) {
    transform: none;

    &::before {
      animation: none;
    }
  }

  @keyframes nodeShine {
    0% {
      transform: translateX(-120%) skewX(-12deg);
    }
    100% {
      transform: translateX(120%) skewX(-12deg);
    }
  }
`,QV=K.span`
  position: absolute;
  top: 9px;
  right: 9px;
  width: 24px;
  height: 24px;
  display: inline-grid;
  place-items: center;
  border-radius: 999px;
  color: ${({$state:e})=>e==="completed"?"#2d664e":"#122033"};
  background: ${({$state:e})=>e==="completed"?"rgba(203, 244, 216, 0.92)":e==="active"?"linear-gradient(135deg, #f4b84a, #fff1bd)":"rgba(226, 236, 248, 0.88)"};
  font-size: 11px;
  font-weight: 900;
  box-shadow: ${({$state:e})=>e==="active"?"0 0 18px rgba(236, 180, 58, 0.42)":"0 5px 14px rgba(15, 23, 42, 0.08)"};
  transition:
    background 650ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 650ms cubic-bezier(0.22, 1, 0.36, 1),
    color 650ms cubic-bezier(0.22, 1, 0.36, 1);

  svg {
    width: 11px;
    height: 11px;
  }
`,JV=K.span`
  position: relative;
  width: clamp(48px, 4.8vw, 64px);
  aspect-ratio: 1;
  display: inline-grid;
  place-items: center;
  border-radius: 999px;
  color: ${({$state:e})=>e==="active"?"#101827":e==="completed"?"#24624b":"#2f5f91"};
  background: ${({$state:e})=>e==="active"?"linear-gradient(135deg, #e8a63b, #fff0bc)":e==="completed"?"linear-gradient(135deg, rgba(210, 246, 222, 0.98), rgba(255, 236, 178, 0.72))":"linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(232, 243, 255, 0.82))"};
  box-shadow: ${({$state:e})=>e==="active"?"0 14px 34px rgba(236, 180, 58, 0.28), 0 0 26px rgba(59, 130, 246, 0.14)":"0 10px 24px rgba(48, 73, 120, 0.1)"};
  transition:
    color 650ms cubic-bezier(0.22, 1, 0.36, 1),
    background 750ms ease,
    box-shadow 750ms ease;

  &::after {
    content: '';
    position: absolute;
    inset: -5px;
    border-radius: 999px;
    border: 1px solid rgba(236, 180, 58, 0.44);
    opacity: ${({$state:e})=>e==="active"?1:0};
    animation: iconPulseRing 1.9s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }

  svg {
    width: clamp(21px, 2vw, 28px);
    height: clamp(21px, 2vw, 28px);
  }

  @media (max-height: 760px) and (min-width: 1024px) {
    width: 43px;
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
    }
  }

  @keyframes iconPulseRing {
    0%,
    100% {
      transform: scale(0.94);
      opacity: 0.26;
    }
    50% {
      transform: scale(1.13);
      opacity: 0.76;
    }
  }
`,e_=K.div`
  min-width: 0;
  padding-right: 20px;
  display: grid;
  gap: 4px;

  strong {
    color: #122033;
    font-size: clamp(14px, 1.14vw, 17px);
    line-height: 1.08;
  }

  span {
    color: #64748b;
    font-size: clamp(11px, 0.9vw, 13px);
    line-height: 1.2;
  }

  @media (max-height: 760px) and (min-width: 1024px) {
    gap: 2px;

    strong {
      font-size: 13px;
    }

    span {
      font-size: 11px;
    }
  }
`,t_=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px;

  @media (max-width: 1023px) {
    grid-template-columns: 1fr;
  }
`,n_=K.div`
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,i_=K.div`
  min-height: 34px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.72);
  background: rgba(255, 255, 255, 0.62);
  box-shadow:
    0 10px 24px rgba(48, 73, 120, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(16px);
  transition:
    border-color 420ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 420ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1);

  span {
    color: #b77912;
    font-size: 11px;
    font-weight: 900;
    font-variant-numeric: tabular-nums;
  }

  strong {
    color: #24344d;
    font-size: clamp(12px, 0.9vw, 13px);
    line-height: 1.12;
  }

  &:hover {
    transform: translateY(-1px);
    border-color: rgba(218, 151, 32, 0.36);
    box-shadow:
      0 14px 30px rgba(218, 151, 32, 0.12),
      inset 0 1px 0 rgba(255, 255, 255, 0.95);
  }

  @media (prefers-reduced-motion: reduce) {
    &:hover {
      transform: none;
    }
  }
`,a_=K.a`
  position: relative;
  overflow: hidden;
  min-height: 44px;
  width: max-content;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 0 18px;
  border-radius: 8px;
  color: #101827;
  background: linear-gradient(120deg, #d99a2b, #fff0bd, #f2b24a);
  background-size: 220% 220%;
  font-weight: 900;
  box-shadow:
    0 16px 38px rgba(218, 151, 32, 0.22),
    0 6px 16px rgba(48, 73, 120, 0.08);
  transition:
    transform 520ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 520ms cubic-bezier(0.22, 1, 0.36, 1),
    filter 520ms cubic-bezier(0.22, 1, 0.36, 1);

  &::before {
    content: '';
    position: absolute;
    inset: 0 auto 0 -40%;
    width: 38%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.82), transparent);
    transform: skewX(-18deg);
    animation: ctaShine 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    pointer-events: none;
  }

  &:hover,
  &:focus-visible {
    color: #101827;
    filter: none;
    transform: translateY(-1px) scale(1.02);
    box-shadow:
      0 20px 44px rgba(218, 151, 32, 0.3),
      0 10px 22px rgba(48, 73, 120, 0.1);
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid rgba(37, 99, 235, 0.64);
    outline-offset: 3px;
  }

  @media (max-width: 767px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    &::before {
      animation: none;
    }

    &:hover,
    &:focus-visible {
      transform: none;
    }
  }

  @keyframes ctaShine {
    0% {
      transform: translateX(0) skewX(-18deg);
      opacity: 0;
    }
    20% {
      opacity: 0.78;
    }
    100% {
      transform: translateX(380%) skewX(-18deg);
      opacity: 0;
    }
  }
`,r_=K.p`
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: rgba(71, 85, 105, 0.76);
  font-size: clamp(11px, 0.9vw, 12px);
  line-height: 1.3;
  text-align: center;

  svg {
    flex: 0 0 auto;
    color: #b77912;
  }

  span {
    color: inherit;
  }

  @media (max-width: 767px) {
    align-items: flex-start;
    text-align: left;
  }
`,Cp=K.span`
  position: absolute;
  z-index: 1;
  width: ${({$variant:e})=>e==="gold"?"36vw":e==="blue"?"30vw":"22vw"};
  max-width: ${({$variant:e})=>e==="gold"?"560px":"460px"};
  aspect-ratio: 1;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(30px);
  opacity: ${({$variant:e})=>e==="gold"?.28:.2};
  background: ${({$variant:e})=>e==="gold"?"radial-gradient(circle, rgba(255, 205, 86, 0.62), transparent 62%)":e==="blue"?"radial-gradient(circle, rgba(80, 170, 255, 0.48), transparent 64%)":"radial-gradient(circle, rgba(68, 216, 198, 0.42), transparent 64%)"};
  left: ${({$variant:e})=>e==="gold"?"-8%":e==="blue"?"75%":"44%"};
  top: ${({$variant:e})=>e==="gold"?"10%":e==="blue"?"8%":"72%"};
  animation: ${({$variant:e})=>e==="gold"?"particleFloatGold":e==="blue"?"particleFloatBlue":"particleFloatCyan"}
    ${({$variant:e})=>e==="gold"?"28s":e==="blue"?"42s":"34s"}
    cubic-bezier(0.22, 1, 0.36, 1) infinite alternate;

  &::after {
    content: '';
    position: absolute;
    inset: 22%;
    border-radius: 50%;
    border: 1px solid rgba(15, 23, 42, 0.1);
    opacity: 0.46;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  @keyframes particleFloatGold {
    0% {
      transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
    }
    100% {
      transform: translate3d(13vw, 8vh, 0) rotate(8deg) scale(1.1);
    }
  }

  @keyframes particleFloatBlue {
    0% {
      transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
    }
    100% {
      transform: translate3d(-12vw, 15vh, 0) rotate(-10deg) scale(1.08);
    }
  }

  @keyframes particleFloatCyan {
    0% {
      transform: translate3d(0, 0, 0) rotate(0deg) scale(0.96);
    }
    100% {
      transform: translate3d(9vw, -10vh, 0) rotate(12deg) scale(1.08);
    }
  }
`,s_={inbox:hR,spark:mR,phone:bR,checklist:Zj,calendarSearch:Ug,calendarCheck:qj,summary:nR,clock:Qj,route:xR,headset:cR,task:kR},o_=["18 18 50 18","50 18 50 42","50 42 18 42","18 42 18 66","18 66 50 66","50 66 50 88"],l_=["18 18 50 18","50 18 50 42","50 42 18 42","18 42 18 66","18 66 50 66","50 66 50 88","50 88 18 88"],o4={id:"website",labelKey:"home.aiAssistantWorkflow.flows.website.label",titleKey:"home.aiAssistantWorkflow.flows.website.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.description",steps:[{id:"website-request",titleKey:"home.aiAssistantWorkflow.flows.website.steps.request.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.steps.request.description",icon:"inbox"},{id:"website-reaction",titleKey:"home.aiAssistantWorkflow.flows.website.steps.reaction.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.steps.reaction.description",icon:"spark"},{id:"website-callback",titleKey:"home.aiAssistantWorkflow.flows.website.steps.callback.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.steps.callback.description",icon:"phone"},{id:"website-details",titleKey:"home.aiAssistantWorkflow.flows.website.steps.details.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.steps.details.description",icon:"checklist"},{id:"website-calendar",titleKey:"home.aiAssistantWorkflow.flows.website.steps.calendar.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.steps.calendar.description",icon:"calendarSearch"},{id:"website-result",titleKey:"home.aiAssistantWorkflow.flows.website.steps.result.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.steps.result.description",icon:"calendarCheck"},{id:"website-summary",titleKey:"home.aiAssistantWorkflow.flows.website.steps.summary.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.steps.summary.description",icon:"summary"}]},l4={id:"missed-call",labelKey:"home.aiAssistantWorkflow.flows.missedCall.label",titleKey:"home.aiAssistantWorkflow.flows.missedCall.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.description",steps:[{id:"call-start",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.start.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.start.description",icon:"phone"},{id:"call-busy",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.busy.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.busy.description",icon:"clock"},{id:"call-forward",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.forward.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.forward.description",icon:"route"},{id:"call-answer",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.answer.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.answer.description",icon:"headset"},{id:"call-details",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.details.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.details.description",icon:"checklist"},{id:"call-slot",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.slot.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.slot.description",icon:"calendarSearch"},{id:"call-task",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.task.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.task.description",icon:"task"},{id:"call-summary",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.summary.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.summary.description",icon:"summary"}]},c_=["home.aiAssistantWorkflow.benefits.items.lessMissed","home.aiAssistantWorkflow.benefits.items.fasterCallbacks","home.aiAssistantWorkflow.benefits.items.structuredData","home.aiAssistantWorkflow.benefits.items.fewerInterruptions","home.aiAssistantWorkflow.benefits.items.professionalImpression"],cw="home.aiAssistantWorkflow",u_=e=>e.startsWith(`${cw}.`),d_=(e,t)=>t===e?"active":t<e?"completed":"inactive",f_=(e,t)=>t===e?"active":t<e?"completed":"inactive",h_=({stepCount:e,activeStep:t})=>{const n=e===7?o_:l_;return b.jsxs(WV,{viewBox:"0 0 68 106","aria-hidden":"true",focusable:"false",children:[n.map((a,s)=>{const l=f_(t,s);return b.jsx(KV,{points:a,$state:l},a)}),b.jsx(YV,{$activeStep:t,$stepCount:e})]})},p_=({step:e,index:t,stepCount:n,state:a})=>{const s=s_[e.icon];return b.jsxs(ZV,{$state:a,$index:t,$stepCount:n,"aria-current":a==="active"?"step":void 0,children:[b.jsx(QV,{$state:a,children:a==="completed"?b.jsx(Kj,{"aria-hidden":"true"}):t+1}),b.jsx(JV,{$state:a,children:b.jsx(s,{"aria-hidden":"true"})}),b.jsxs(e_,{children:[b.jsx("strong",{children:e.title}),b.jsx("span",{children:e.description})]})]})},c4=({workflow:e,activeStep:t})=>b.jsxs(FV,{$flowId:e.id,"aria-label":e.title,children:[b.jsxs(qV,{children:[b.jsx("span",{children:e.label}),b.jsx("h3",{children:e.title}),b.jsx("p",{children:e.description})]}),b.jsxs(GV,{children:[b.jsx(h_,{stepCount:e.steps.length,activeStep:t}),b.jsx(XV,{$stepCount:e.steps.length,children:e.steps.map((n,a)=>{const s=d_(t,a);return b.jsx(p_,{step:n,index:a,stepCount:e.steps.length,state:s},n.id)})})]})]}),m_=({label:e,index:t})=>b.jsxs(i_,{children:[b.jsx("span",{children:String(t+1).padStart(2,"0")}),b.jsx("strong",{children:e})]}),g_=()=>{const{t:e,i18n:t}=Ht(),[n,a]=E.useState(0),[s,l]=E.useState(0),[u,f]=E.useState(!1),[d,h]=E.useState(0),m=E.useCallback(w=>({id:w.id,label:e(w.labelKey),title:e(w.titleKey),description:e(w.descriptionKey),steps:w.steps.map(k=>({id:k.id,icon:k.icon,title:e(k.titleKey),description:e(k.descriptionKey)}))}),[e,d]),g=E.useMemo(()=>m(o4),[m]),v=E.useMemo(()=>m(l4),[m]),x=E.useMemo(()=>c_.map(w=>e(w)),[e,d]);return E.useEffect(()=>{if(u)return;const w=e(`${cw}.header.title`);u_(w)&&(f(!0),t.reloadResources(t.resolvedLanguage||t.language,"translation").then(()=>{h(k=>k+1)}))},[t,e,u]),E.useEffect(()=>{const w=window.setInterval(()=>{a(k=>(k+1)%o4.steps.length)},2800);return()=>{window.clearInterval(w)}},[]),E.useEffect(()=>{let w;const k=window.setTimeout(()=>{w=window.setInterval(()=>{l(T=>(T+1)%l4.steps.length)},3e3)},2e3);return()=>{window.clearTimeout(k),w&&window.clearInterval(w)}},[]),b.jsxs(IV,{"aria-labelledby":"ai-assistant-workflow-title",children:[b.jsx(Cp,{$variant:"gold","aria-hidden":"true"}),b.jsx(Cp,{$variant:"blue","aria-hidden":"true"}),b.jsx(Cp,{$variant:"cyan","aria-hidden":"true"}),b.jsxs($V,{children:[b.jsxs(UV,{children:[b.jsx("span",{children:e("home.aiAssistantWorkflow.header.eyebrow")}),b.jsx("h2",{id:"ai-assistant-workflow-title",children:e("home.aiAssistantWorkflow.header.title")}),b.jsx("strong",{children:e("home.aiAssistantWorkflow.header.kicker")}),b.jsx("p",{children:e("home.aiAssistantWorkflow.header.description")})]}),b.jsxs(HV,{children:[b.jsx(c4,{workflow:g,activeStep:n}),b.jsx(c4,{workflow:v,activeStep:s})]}),b.jsxs(t_,{children:[b.jsx(n_,{"aria-label":e("home.aiAssistantWorkflow.benefits.aria"),children:x.map((w,k)=>b.jsx(m_,{label:w,index:k},w))}),b.jsxs(a_,{as:ei,to:"/kontakt",children:[e("home.aiAssistantWorkflow.cta"),b.jsx(wa,{"aria-hidden":"true"})]})]}),b.jsxs(r_,{children:[b.jsx(s3,{"aria-hidden":"true"}),b.jsx("span",{children:e("home.aiAssistantWorkflow.legal")})]})]})]})},At=({label:e,value:t,options:n,onChange:a})=>b.jsxs("div",{className:"seg",children:[b.jsx("div",{className:"seg-label",children:e}),b.jsx("div",{className:"seg-row",role:"group","aria-label":e,children:n.map(s=>b.jsxs("button",{type:"button",role:"checkbox","aria-checked":t.includes(s.value),className:`seg-btn ${t.includes(s.value)?"active":""}`,onClick:()=>a(t.includes(s.value)?t.filter(l=>l!==s.value):[...t,s.value]),children:[b.jsx("span",{className:"seg-title",children:s.title}),s.hint?b.jsx("span",{className:"seg-hint",children:s.hint}):null]},s.value))})]}),b_="/assets/Bgwp57KR.webp",y_="/assets/BmhFIUL-.webp",v_="/assets/Vc9Lg5zG.webp",x_="/assets/C8dDkkp8.webp",w_={hidden:{opacity:0,y:34,scale:.98},show:{opacity:1,y:0,scale:1}},Mp=[{step:"01",image:b_},{step:"02",image:y_},{step:"03",image:v_},{step:"04",image:x_}],S_=["d1","d2","d3","d4"],ui={goal:[{value:"leads",title:"home.configurator.options.goal.leads"},{value:"calls",title:"home.configurator.options.goal.calls"},{value:"booking",title:"home.configurator.options.goal.booking"},{value:"other",title:"home.configurator.options.common.other"}],integrations:[{value:"booking",title:"home.configurator.options.integrations.booking"},{value:"crm",title:"home.configurator.options.integrations.crm"},{value:"chat",title:"home.configurator.options.integrations.chat"},{value:"payments",title:"home.configurator.options.integrations.payments"},{value:"other",title:"home.configurator.options.common.other"}],ads:[{value:"none",title:"home.configurator.options.ads.none"},{value:"meta",title:"home.configurator.options.ads.meta"},{value:"google",title:"home.configurator.options.ads.google"},{value:"other",title:"home.configurator.options.common.other"}],term:[{value:"up-to-7",title:"home.configurator.options.term.up_to_7"},{value:"7-14",title:"home.configurator.options.term.from_7_to_14"},{value:"14-21",title:"home.configurator.options.term.from_14_to_21"},{value:"21-30",title:"home.configurator.options.term.from_21_to_30"},{value:"other",title:"home.configurator.options.common.other"}],content:[{value:"has",title:"home.configurator.options.content.has"},{value:"copy",title:"home.configurator.options.content.copy"},{value:"other",title:"home.configurator.options.common.other"}],languages:[{value:"basic",title:"home.configurator.options.languages.basic"},{value:"multi",title:"home.configurator.options.languages.multi"},{value:"other",title:"home.configurator.options.common.other"}],hosting:[{value:"shared",title:"home.configurator.options.hosting.shared"},{value:"vps",title:"home.configurator.options.hosting.vps"},{value:"managed",title:"home.configurator.options.hosting.managed"},{value:"other",title:"home.configurator.options.common.other"}],domain:[{value:"new-domain",title:"home.configurator.options.domain.new_domain"},{value:"existing-domain",title:"home.configurator.options.domain.existing_domain"},{value:"transfer",title:"home.configurator.options.domain.transfer"},{value:"other",title:"home.configurator.options.common.other"}],pages:[{value:"one",title:"home.configurator.options.pages.one"},{value:"up-to-3",title:"home.configurator.options.pages.up_to_3"},{value:"five-plus",title:"home.configurator.options.pages.five_plus"},{value:"other",title:"home.configurator.options.common.other"}],seo:[{value:"base",title:"home.configurator.options.seo.base"},{value:"extended",title:"home.configurator.options.seo.extended"},{value:"other",title:"home.configurator.options.common.other"}]},k_={leads:576,calls:558,booking:630,other:180},E_={booking:108,crm:153,chat:81,payments:189,other:45},T_={none:20,meta:108,google:135,other:25},A_={"up-to-7":198,"7-14":153,"14-21":81,"21-30":35,other:30},C_={has:35,copy:117,other:35},M_={basic:25,multi:135,other:25},j_={shared:30,vps:85,managed:120,other:30},R_={"new-domain":25,"existing-domain":20,transfer:45,other:25},O_={one:70,"up-to-3":117,"five-plus":189,other:70},L_={base:20,extended:126,other:20},z_={leads:576,calls:558,booking:630,other:320},D_={booking:108,crm:153,chat:81,payments:189,other:120},N_={none:20,meta:108,google:135,other:90},V_={"up-to-7":198,"7-14":153,"14-21":81,other:120,"21-30":35},__={has:35,copy:117,other:90},P_={basic:25,multi:135,other:90},B_={shared:30,vps:85,managed:120,other:90},I_={"new-domain":25,"existing-domain":20,transfer:45,other:90},$_={one:70,"up-to-3":117,"five-plus":189,other:170},U_={base:20,extended:126,other:90},u4=e=>{const t=Math.min(ht.launchMax,Math.max(ht.launchMin,e*ht.launchScale));return ht.launchTiers.find(n=>t<=n)??ht.launchMax},Ct={service:"Service",goal:"Ziel",integrations:"Integrationen",ads:"Werbung",term:"Zeitrahmen",content:"Content-Level",languages:"Sprachen",hosting:"Hosting",domain:"Domain",pages:"Seiten",seo:"SEO",songDuration:"Song duration",songLanguage:"Language",musicStyle:"Music style",vocals:"Vocals",fileFormat:"File format",socialVersion:"Social media version",extraRevision:"Additional revision",expressDelivery:"Express delivery"},H_={service:{website:"Website & lead system",aiMusic:"AI Songs & Jingles"},goal:{leads:"Leads",calls:"Anrufe",booking:"Buchungen",other:"Andere"},integrations:{booking:"Buchung",crm:"CRM",chat:"Chat",payments:"Zahlungen",other:"Andere"},ads:{none:"Ohne Werbung",meta:"Meta",google:"Google",other:"Andere"},term:{"up-to-7":"Bis 1 Woche","7-14":"7-14 Tage","14-21":"14-21 Tage","21-30":"21-30 Tage",other:"Andere"},content:{has:"Texte vorhanden",copy:"Copywriting noetig",other:"Andere"},languages:{basic:"1 Sprache",multi:"2+ Sprachen",other:"Andere"},hosting:{shared:"Shared Hosting",vps:"VPS",managed:"Managed Hosting",other:"Andere"},domain:{"new-domain":"Neue Domain","existing-domain":"Domain vorhanden",transfer:"Domain-Transfer",other:"Andere"},pages:{one:"1 Seite","up-to-3":"Bis 3 Seiten","five-plus":"5+ Seiten",other:"Andere"},seo:{base:"SEO Base",extended:"SEO Extended",other:"Andere"},songDuration:{15:"15 sec",30:"30 sec",45:"45 sec",custom:"Custom"},songLanguage:{en:"English",de:"German","en-de":"English + German"},musicStyle:{pop:"Pop",edm:"EDM",hiphop:"Hip-Hop",corporate:"Corporate",funny:"Funny",elegant:"Elegant",other:"Other"},vocals:{"ai-vocal":"AI vocal",instrumental:"Instrumental only"},fileFormat:{mp3:"MP3","mp3-wav":"MP3 + WAV"},socialVersion:{no:"No",yes:"Yes"},extraRevision:{no:"No",yes:"Yes"},expressDelivery:{no:"No",yes:"Yes"}},F_=[{value:"website",title:"home.configurator.options.service.website"},{value:"aiMusic",title:"home.configurator.options.service.aiMusic"}],pa={songDuration:[{value:"15",title:"home.configurator.options.aiMusic.duration.15"},{value:"30",title:"home.configurator.options.aiMusic.duration.30"},{value:"45",title:"home.configurator.options.aiMusic.duration.45"},{value:"custom",title:"home.configurator.options.aiMusic.duration.custom"}],songLanguage:[{value:"en",title:"home.configurator.options.aiMusic.language.en"},{value:"de",title:"home.configurator.options.aiMusic.language.de"},{value:"en-de",title:"home.configurator.options.aiMusic.language.en_de"}],musicStyle:[{value:"pop",title:"home.configurator.options.aiMusic.style.pop"},{value:"edm",title:"home.configurator.options.aiMusic.style.edm"},{value:"hiphop",title:"home.configurator.options.aiMusic.style.hiphop"},{value:"corporate",title:"home.configurator.options.aiMusic.style.corporate"},{value:"funny",title:"home.configurator.options.aiMusic.style.funny"},{value:"elegant",title:"home.configurator.options.aiMusic.style.elegant"},{value:"other",title:"home.configurator.options.common.other"}],vocals:[{value:"ai-vocal",title:"home.configurator.options.aiMusic.vocals.ai_vocal"},{value:"instrumental",title:"home.configurator.options.aiMusic.vocals.instrumental"}],fileFormat:[{value:"mp3",title:"home.configurator.options.aiMusic.fileFormat.mp3"},{value:"mp3-wav",title:"home.configurator.options.aiMusic.fileFormat.mp3_wav"}],socialVersion:[{value:"no",title:"home.configurator.options.common.no"},{value:"yes",title:"home.configurator.options.common.yes"}],extraRevision:[{value:"no",title:"home.configurator.options.common.no"},{value:"yes",title:"home.configurator.options.common.yes"}],expressDelivery:[{value:"no",title:"home.configurator.options.common.no"},{value:"yes",title:"home.configurator.options.common.yes"}]},Di=(e,t)=>[e[e.length-1]??t],is=(e,t)=>e[0]??t,q_=()=>{const{t:e}=Ht(),[t,n]=E.useState(["website"]),[a,s]=E.useState([]),[l,u]=E.useState([]),[f,d]=E.useState([]),[h,m]=E.useState([]),[g,v]=E.useState([]),[x,w]=E.useState([]),[k,T]=E.useState([]),[C,A]=E.useState([]),[j,D]=E.useState([]),[R,_]=E.useState([]),[N,L]=E.useState(["15"]),[W,F]=E.useState(["en"]),[$,X]=E.useState(["pop"]),[te,U]=E.useState(["ai-vocal"]),[ee,O]=E.useState(["mp3"]),[P,B]=E.useState(["no"]),[ne,z]=E.useState(["no"]),[Z,oe]=E.useState(["no"]),se=is(t,"website"),ce=()=>{s([]),u([]),d([]),m([]),v([]),w([]),T([]),A([]),D([]),_([]),L(["15"]),F(["en"]),X(["pop"]),U(["ai-vocal"]),O(["mp3"]),B(["no"]),z(["no"]),oe(["no"])},J=(xe,Re,rt)=>e(xe,{defaultValue:Re,...rt}),me=(xe,Re)=>{var rt;return((rt=H_[xe])==null?void 0:rt[Re])??Re},ve=(xe,Re)=>Re.map(rt=>({...rt,title:J(rt.title,me(xe,rt.value))})),Ce=E.useMemo(()=>ve("service",F_),[e]),de=E.useMemo(()=>({goal:ve("goal",ui.goal),integrations:ve("integrations",ui.integrations),ads:ve("ads",ui.ads),term:ve("term",ui.term),content:ve("content",ui.content),languages:ve("languages",ui.languages),hosting:ve("hosting",ui.hosting),domain:ve("domain",ui.domain),pages:ve("pages",ui.pages),seo:ve("seo",ui.seo),songDuration:ve("songDuration",pa.songDuration),songLanguage:ve("songLanguage",pa.songLanguage),musicStyle:ve("musicStyle",pa.musicStyle),vocals:ve("vocals",pa.vocals),fileFormat:ve("fileFormat",pa.fileFormat),socialVersion:ve("socialVersion",pa.socialVersion),extraRevision:ve("extraRevision",pa.extraRevision),expressDelivery:ve("expressDelivery",pa.expressDelivery)}),[e]),Se=(xe,Re)=>xe.map(rt=>{var Je;return((Je=Re.find(In=>In.value===rt))==null?void 0:Je.title)||rt}).join(", "),ze=E.useMemo(()=>{if(![a,l,f,h,g,x,k,C,j,R].every(Ui=>Ui.length>0))return{isComplete:!1};const Re=(Ui,Ma)=>Ui.reduce((Xt,ai)=>Xt+(Ma[ai]??0),0),rt=Re(a,k_)+Re(l,E_)+Re(f,T_)+Re(h,A_)+Re(g,C_)+Re(x,M_)+Re(k,j_)+Re(C,R_)+Re(j,O_)+Re(R,L_),Je=Re(a,z_)+Re(l,D_)+Re(f,N_)+Re(h,V_)+Re(g,__)+Re(x,P_)+Re(k,B_)+Re(C,I_)+Re(j,$_)+Re(R,U_),In=u4(rt),En=Math.max(In,u4(Je)),$n=x.includes("multi")||j.includes("five-plus")||R.includes("extended")||f.some(Ui=>Ui!=="none"&&Ui!=="other")||l.includes("crm")||l.includes("payments"),Ee=En>=ht.launchMax?"Pro":En>=ht.launchTiers[1]||$n?"Business":"Starter",lt=Ee==="Pro"?ht.proSupportMonthly:Ee==="Business"?ht.businessSupportMonthly:ht.starterSupportMonthly,dn=Ee==="Pro"?le.pro:Ee==="Business"?le.business:le.starter,Ca=[J("home.configurator.bullets.prototype","Prototyp und Struktur mit Fokus auf Anfragen"),J("home.configurator.bullets.goal","Ziele: {{value}}",{value:Se(a,de.goal)}),J("home.configurator.bullets.integrations","Integrationen: {{value}}",{value:Se(l,de.integrations)}),J("home.configurator.bullets.term","Zeitrahmen: {{value}}",{value:Se(h,de.term)}),J("home.configurator.bullets.hosting","Hosting: {{value}}",{value:Se(k,de.hosting)}),J("home.configurator.bullets.domain","Domain: {{value}}",{value:Se(C,de.domain)}),J("home.configurator.bullets.pages","Seiten: {{value}}",{value:Se(j,de.pages)}),J("home.configurator.bullets.analytics","GA4 und Event-Tracking fuer Formulare/Kontakte"),g.includes("copy")?J("home.configurator.bullets.copy_true","Unterstuetzung bei Texten und Offer"):J("home.configurator.bullets.copy_false","Wir arbeiten mit Ihren vorhandenen Texten"),J("home.configurator.bullets.market_note","Orientierungspreis unter marktueblichem Niveau fuer kleine Unternehmen")];return{isComplete:!0,pack:Ee,bullets:Ca,totalFrom:In,totalTo:En,supportMonthly:lt,websiteAboMonthly:dn.websiteAboMonthly,websiteAboSetup:dn.websiteAboSetup,websiteAboChangeMinutes:dn.websiteAboChangeMinutes,cta:"/kontakt"}},[f,g,C,a,k,l,x,j,R,e,h,de]),ot=E.useMemo(()=>{const xe=is(N,"15"),Re=is(W,"en"),rt=is(P,"no"),Je=is(ne,"no"),In=is(Z,"no"),$n=($t.baseByDuration[xe]??$t.baseByDuration[15])+(xe==="custom"?$t.additional15Seconds:0)+(Re==="en-de"?$t.additionalLanguageVersion:0)+(rt==="yes"?$t.socialMediaCut:0)+(Je==="yes"?$t.extraRevision:0)+(In==="yes"?$t.expressDelivery:0),Ee=xe==="15"?J("home.configurator.aiMusic.pack.basic","Short AI Jingle"):xe==="30"?J("home.configurator.aiMusic.pack.standard","Business Promo Song"):J("home.configurator.aiMusic.pack.premium","Full Brand Music Pack");return{bullets:[J("home.configurator.aiMusic.bullets.service","Custom AI-generated song, jingle or brand music"),J("home.configurator.aiMusic.bullets.duration","Duration: {{value}}",{value:Se(N,de.songDuration)}),J("home.configurator.aiMusic.bullets.language","Language: {{value}}",{value:Se(W,de.songLanguage)}),J("home.configurator.aiMusic.bullets.style","Music style: {{value}}",{value:Se($,de.musicStyle)}),J("home.configurator.aiMusic.bullets.vocals","Vocals: {{value}}",{value:Se(te,de.vocals)}),J("home.configurator.aiMusic.bullets.format","File format: {{value}}",{value:Se(ee,de.fileFormat)}),rt==="yes"?J("home.configurator.aiMusic.bullets.social_true","Social media cut included"):J("home.configurator.aiMusic.bullets.social_false","No separate social media cut"),In==="yes"?J("home.configurator.aiMusic.bullets.express_true","Express delivery selected"):J("home.configurator.aiMusic.bullets.express_false","Standard delivery")],total:$n,packageName:Ee,cta:"/kontakt"}},[Z,ne,ee,$,P,N,W,e,de,te]),Bn=E.useMemo(()=>{if(se==="aiMusic")return[J("home.configurator.aiMusic.brief.title","Brief from the AI Songs & Jingles configurator:"),J("home.configurator.aiMusic.brief.package","Package: {{value}}",{value:ot.packageName}),J("home.configurator.aiMusic.brief.duration","Duration: {{value}}",{value:Se(N,de.songDuration)}),J("home.configurator.aiMusic.brief.language","Language: {{value}}",{value:Se(W,de.songLanguage)}),J("home.configurator.aiMusic.brief.style","Music style: {{value}}",{value:Se($,de.musicStyle)}),J("home.configurator.aiMusic.brief.vocals","Vocals: {{value}}",{value:Se(te,de.vocals)}),J("home.configurator.aiMusic.brief.file_format","File format: {{value}}",{value:Se(ee,de.fileFormat)}),J("home.configurator.aiMusic.brief.social","Social media version: {{value}}",{value:Se(P,de.socialVersion)}),J("home.configurator.aiMusic.brief.extra_revision","Additional revision: {{value}}",{value:Se(ne,de.extraRevision)}),J("home.configurator.aiMusic.brief.express","Express delivery: {{value}}",{value:Se(Z,de.expressDelivery)}),J("home.configurator.aiMusic.brief.total","Estimated total: {{value}}",{value:`${ot.total} EUR`})].join(`
`);if(!ze.isComplete)return"";const xe=ze.totalFrom===ze.totalTo?`${ze.totalFrom} EUR`:`${ze.totalFrom} - ${ze.totalTo} EUR`;return[J("home.configurator.brief.title","Brief aus dem Angebots-Konfigurator:"),J("home.configurator.brief.goal","Ziel: {{value}}",{value:Se(a,de.goal)}),J("home.configurator.brief.integrations","Integrationen: {{value}}",{value:Se(l,de.integrations)}),J("home.configurator.brief.ads","Werbung: {{value}}",{value:Se(f,de.ads)}),J("home.configurator.brief.term","Zeitrahmen: {{value}}",{value:Se(h,de.term)}),J("home.configurator.brief.content","Content: {{value}}",{value:Se(g,de.content)}),J("home.configurator.brief.languages","Sprachen: {{value}}",{value:Se(x,de.languages)}),J("home.configurator.brief.hosting","Hosting: {{value}}",{value:Se(k,de.hosting)}),J("home.configurator.brief.domain","Domain: {{value}}",{value:Se(C,de.domain)}),J("home.configurator.brief.pages","Seiten: {{value}}",{value:Se(j,de.pages)}),J("home.configurator.brief.seo","SEO: {{value}}",{value:Se(R,de.seo)}),J("home.configurator.brief.launch_price","Startpreis: {{value}}",{value:xe}),J("home.configurator.brief.support_monthly","Support / Monat: {{value}}",{value:`${ze.supportMonthly} EUR`}),J("home.configurator.brief.website_abo","Website-Abo: {{value}}",{value:`${ze.websiteAboMonthly} EUR/Monat + ${ze.websiteAboSetup} EUR Einrichtung, ${Au} Monate Mindestlaufzeit`})].join(`
`)},[se,f,ot,g,C,Z,ne,ee,a,k,l,x,$,j,R,P,N,W,e,h,de,te,ze]);return b.jsxs("div",{className:"card configurator-card",children:[b.jsx(At,{label:J("home.configurator.labels.service",Ct.service),value:t,options:Ce,onChange:xe=>n(Di(xe,se))}),se==="aiMusic"?b.jsxs(b.Fragment,{children:[b.jsx(At,{label:J("home.configurator.labels.songDuration",Ct.songDuration),value:N,options:de.songDuration,onChange:xe=>L(Di(xe,"15"))}),b.jsx(At,{label:J("home.configurator.labels.songLanguage",Ct.songLanguage),value:W,options:de.songLanguage,onChange:xe=>F(Di(xe,"en"))}),b.jsx(At,{label:J("home.configurator.labels.musicStyle",Ct.musicStyle),value:$,options:de.musicStyle,onChange:xe=>X(Di(xe,"pop"))}),b.jsx(At,{label:J("home.configurator.labels.vocals",Ct.vocals),value:te,options:de.vocals,onChange:xe=>U(Di(xe,"ai-vocal"))}),b.jsx(At,{label:J("home.configurator.labels.fileFormat",Ct.fileFormat),value:ee,options:de.fileFormat,onChange:xe=>O(Di(xe,"mp3"))}),b.jsx(At,{label:J("home.configurator.labels.socialVersion",Ct.socialVersion),value:P,options:de.socialVersion,onChange:xe=>B(Di(xe,"no"))}),b.jsx(At,{label:J("home.configurator.labels.extraRevision",Ct.extraRevision),value:ne,options:de.extraRevision,onChange:xe=>z(Di(xe,"no"))}),b.jsx(At,{label:J("home.configurator.labels.expressDelivery",Ct.expressDelivery),value:Z,options:de.expressDelivery,onChange:xe=>oe(Di(xe,"no"))}),b.jsxs("div",{className:"offer",children:[b.jsx("button",{type:"button",className:"btn btn-secondary reset-btn",onClick:ce,children:J("home.configurator.reset","Alles zuruecksetzen")}),b.jsxs("div",{className:"offer-title",children:[J("home.configurator.recommended","Empfohlen:")," ",b.jsx("strong",{children:ot.packageName})]}),b.jsxs("p",{className:"offer-price",children:[J("home.configurator.aiMusic.totalPrice","Estimated total:")," ",b.jsxs("strong",{children:[ot.total," EUR"]})]}),b.jsx("ul",{className:"offer-list",children:ot.bullets.map(xe=>b.jsx("li",{children:xe},xe))}),b.jsx(ei,{to:ot.cta,state:{prefillNeed:Bn},className:"btn btn-primary offer-cta",children:J("home.configurator.cta","Kontaktanfrage und exakter Kostenvoranschlag")})]})]}):b.jsxs(b.Fragment,{children:[b.jsx(At,{label:J("home.configurator.labels.goal",Ct.goal),value:a,options:de.goal,onChange:s}),b.jsx(At,{label:J("home.configurator.labels.integrations",Ct.integrations),value:l,options:de.integrations,onChange:u}),b.jsx(At,{label:J("home.configurator.labels.ads",Ct.ads),value:f,options:de.ads,onChange:d}),b.jsx(At,{label:J("home.configurator.labels.term",Ct.term),value:h,options:de.term,onChange:m}),b.jsx(At,{label:J("home.configurator.labels.content",Ct.content),value:g,options:de.content,onChange:v}),b.jsx(At,{label:J("home.configurator.labels.languages",Ct.languages),value:x,options:de.languages,onChange:w}),b.jsx(At,{label:J("home.configurator.labels.hosting",Ct.hosting),value:k,options:de.hosting,onChange:T}),b.jsx(At,{label:J("home.configurator.labels.domain",Ct.domain),value:C,options:de.domain,onChange:A}),b.jsx(At,{label:J("home.configurator.labels.pages",Ct.pages),value:j,options:de.pages,onChange:D}),b.jsx(At,{label:J("home.configurator.labels.seo",Ct.seo),value:R,options:de.seo,onChange:_}),b.jsxs("div",{className:"offer",children:[b.jsx("button",{type:"button",className:"btn btn-secondary reset-btn",onClick:ce,children:J("home.configurator.reset","Alles zuruecksetzen")}),ze.isComplete?b.jsxs(b.Fragment,{children:[b.jsxs("div",{className:"offer-title",children:[J("home.configurator.recommended","Empfohlen:")," ",b.jsx("strong",{children:ze.pack==="Pro"?J("home.configurator.pack.pro","Pro"):ze.pack==="Business"?J("home.configurator.pack.business","Business"):J("home.configurator.pack.starter","Starter")})]}),b.jsxs("p",{className:"offer-price",children:[J("home.configurator.launchPrice","Startpreis:")," ",b.jsx("strong",{children:ze.totalFrom===ze.totalTo?`${ze.totalFrom} EUR`:`${ze.totalFrom} - ${ze.totalTo} EUR`})]}),b.jsx("ul",{className:"offer-list",children:ze.bullets.map(xe=>b.jsx("li",{children:xe},xe))}),b.jsxs("div",{className:"support-grid",children:[b.jsxs("article",{className:"support-card",children:[b.jsx("h3",{children:J("home.configurator.supportMonthly","Support / Monat")}),b.jsx("p",{children:b.jsxs("strong",{children:[ze.supportMonthly," EUR"]})})]}),b.jsxs("article",{className:"support-card",children:[b.jsx("h3",{children:J("home.configurator.websiteAboLabel","Website-Abo (12 Monate)")}),b.jsx("p",{children:b.jsxs("strong",{children:[ze.websiteAboMonthly," EUR/Monat"]})}),b.jsxs("p",{children:[J("home.configurator.aboSetup","Einrichtung"),": ",ze.websiteAboSetup," EUR"]}),b.jsx("p",{children:J("home.configurator.aboChanges","{{minutes}} Minuten Inhaltsänderungen/Monat inklusive",{minutes:ze.websiteAboChangeMinutes})})]})]}),b.jsx(ei,{to:ze.cta,state:{prefillNeed:Bn},className:"btn btn-primary offer-cta",children:J("home.configurator.cta","Kontaktanfrage und exakter Kostenvoranschlag")})]}):b.jsx("div",{className:"offer-empty",children:J("home.configurator.empty",'Waehlen Sie mindestens eine Option in jedem Block. Mehrfachauswahl ist moeglich; bei "Andere" wird keine Zusatzgebuehr berechnet.')})]})]})]})},G_=K.div`
  .configurator {
    display: grid;
    justify-items: center;
  }

  .configurator-card {
    border-radius: 20px;
    background: rgba(17, 18, 24, 0.62);
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.55);
    overflow: hidden;
    position: relative;
    display: grid;
    gap: 12px;
    max-width: 860px;
    width: 100%;
  }

  .configurator-card::before {
    content: '';
    position: absolute;
    inset: -35%;
    background:
      radial-gradient(circle at 20% 20%, rgba(246, 211, 101, 0.22), transparent 55%),
      radial-gradient(circle at 75% 25%, rgba(37, 99, 235, 0.18), transparent 58%);
    filter: blur(30px);
    opacity: 0.85;
    pointer-events: none;
  }

  .seg {
    position: relative;
    margin-bottom: 16px;
  }

  .seg-label {
    font-weight: 700;
    opacity: 0.86;
    margin-bottom: 10px;
  }

  .seg-row {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
  }

  .seg-btn {
    text-align: left;
    padding: 12px 12px;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    transition:
      transform 200ms ease,
      border-color 200ms ease,
      box-shadow 200ms ease,
      background 220ms ease;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }

  .seg-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      120deg,
      rgba(246, 211, 101, 0.22),
      rgba(255, 170, 82, 0.2),
      rgba(54, 143, 255, 0.2),
      rgba(246, 211, 101, 0.22)
    );
    background-size: 220% 220%;
    opacity: 0;
    transition: opacity 200ms ease;
    pointer-events: none;
  }

  .seg-btn::after {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    opacity: 0;
    transition: opacity 220ms ease;
    background: linear-gradient(
      90deg,
      rgba(184, 134, 11, 0.9),
      rgba(246, 211, 101, 0.9),
      rgba(212, 175, 55, 0.9),
      rgba(37, 99, 235, 0.7)
    );
    background-size: 240% 240%;
    animation: gradientFlow 3s linear infinite;
    -webkit-mask:
      linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    padding: 1px;
    pointer-events: none;
  }

  .seg-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 16px 34px rgba(0, 0, 0, 0.35);
    border-color: rgba(246, 211, 101, 0.28);
  }

  .seg-btn:hover::before {
    opacity: 1;
  }

  .seg-btn:active {
    transform: translateY(0) scale(0.985);
  }

  .seg-btn.active {
    border-color: rgba(246, 211, 101, 0.35);
    background: rgba(246, 211, 101, 0.08);
  }

  .seg-btn.active::before,
  .seg-btn.active::after {
    opacity: 0.96;
  }

  .seg-title {
    display: block;
    font-weight: 800;
    position: relative;
    z-index: 1;
  }

  .seg-hint {
    display: block;
    opacity: 0.72;
    font-size: 12px;
    margin-top: 2px;
    position: relative;
    z-index: 1;
  }

  .offer {
    margin-top: 4px;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
    padding-top: 14px;
  }

  .reset-btn {
    width: 100%;
    margin-bottom: 12px;
  }

  .offer-title {
    font-weight: 700;
    margin-bottom: 8px;
  }

  .offer-price {
    margin: 0 0 10px;
    font-size: 18px;
  }

  .offer-empty {
    padding: 12px;
    border-radius: 12px;
    border: 1px dashed rgba(255, 255, 255, 0.2);
    color: rgba(255, 255, 255, 0.76);
  }

  .offer-list {
    display: grid;
    gap: 6px;
    margin: 0 0 14px;
    padding-left: 20px;
    color: rgba(255, 255, 255, 0.82);
  }

  .offer-list li {
    list-style: disc;
  }

  .support-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 14px;
  }

  .support-card {
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.03);
    padding: 12px;
    transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
  }

  .support-card:hover {
    transform: translateY(-2px);
    border-color: rgba(246, 211, 101, 0.45);
    box-shadow: 0 16px 30px rgba(0, 0, 0, 0.28);
  }

  .support-card h3 {
    margin: 0 0 6px;
    font-size: 15px;
  }

  .support-card p {
    margin: 0;
  }

  .support-old {
    margin-left: 8px;
    opacity: 0.7;
    text-decoration: line-through;
    font-size: 13px;
  }

  .offer-cta {
    width: 100%;
  }

  @keyframes gradientFlow {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }

  @media (max-width: 767px) {
    .seg-row {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .support-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (min-width: 768px) and (max-width: 1023px) {
    .seg-row {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
`,ni={hidden:{opacity:0,y:40},visible:{opacity:1,y:0,transition:{duration:.6,ease:$i}}},P$={hidden:{opacity:0,x:-40},visible:{opacity:1,x:0,transition:{duration:.7,ease:$i}}},B$={hidden:{opacity:0,x:40},visible:{opacity:1,x:0,transition:{duration:.7,ease:$i}}},zs={hidden:{opacity:0,scale:.95},visible:{opacity:1,scale:1,transition:{duration:.8,ease:$i}}},Ds={hidden:{},visible:{transition:{staggerChildren:.1}}},W_=()=>{const{t:e}=Ht();return b.jsx(G_,{children:b.jsxs(fe.section,{className:"section configurator",initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.18},variants:ni,children:[b.jsxs("div",{className:"section-header",children:[b.jsx("h2",{children:e("home.configurator.title",{defaultValue:"Angebots-Konfigurator"})}),b.jsx("p",{className:"section-description",children:e("home.configurator.desc",{defaultValue:"Wählen Sie Projektparameter und erhalten Sie einen Startpreis sowie passende Support-Tarife."})})]}),b.jsx(fe.div,{variants:zs,children:b.jsx(q_,{})})]})})},uw=({text:e,durationMs:t=2400,typeSpeedMs:n,storageKey:a="terminal_typed_once",start:s=!0,respectReducedMotion:l=!0,persistInSession:u=!0,minIntervalMs:f=18})=>{const[d,h]=E.useState(0),[m,g]=E.useState(!1),v=E.useMemo(()=>{if(n&&n>0)return Math.max(f,n);const x=Math.max(e.length,1);return Math.max(f,Math.floor(t/x))},[t,f,e.length,n]);return E.useEffect(()=>{h(0),g(!1)},[e]),E.useEffect(()=>{if(typeof window>"u")return;if(l&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){h(e.length),g(!0);return}if(!s){h(0),g(!1);return}if((u?window.sessionStorage.getItem(a):null)==="1"){h(e.length),g(!0);return}let k=0;const T=window.setInterval(()=>{k+=1,h(k),k>=e.length&&(window.clearInterval(T),g(!0),u&&window.sessionStorage.setItem(a,"1"))},v);return()=>window.clearInterval(T)},[v,u,l,s,a,e]),b.jsxs("span",{className:"terminal-text","aria-label":e,children:[e.slice(0,d),!m&&b.jsx("span",{className:"terminal-cursor",children:"|"})]})},K_=K.div`
  .section {
    display: grid;
    gap: 18px;
  }

  .faq {
    display: grid;
    gap: 14px;
  }

  .faq details {
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(7, 11, 21, 0.84);
    padding: 16px 18px;
    transition:
      border-color 620ms var(--ease-smooth),
      background 620ms var(--ease-smooth),
      transform 620ms var(--ease-smooth);
  }

  .faq details:hover {
    border-color: rgba(255, 207, 130, 0.5);
    transform: translateY(-2px);
  }

  .faq summary {
    cursor: pointer;
    font-weight: 700;
    font-size: 17px;
    transition: color 620ms var(--ease-smooth);
  }

  .faq details[open] summary {
    color: #ffd08a;
  }

  .faq-answer {
    display: grid;
    grid-template-rows: 0fr;
    transition:
      grid-template-rows 700ms var(--ease-smooth),
      opacity 700ms var(--ease-smooth);
    opacity: 0;
  }

  .faq-answer p {
    overflow: hidden;
    margin-top: 10px;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.85);
  }

  .faq details[open] .faq-answer {
    grid-template-rows: 1fr;
    opacity: 1;
  }

  .faq-links-card {
    display: grid;
    gap: 16px;
    border-radius: 18px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background:
      radial-gradient(420px 180px at 0% 0%, rgba(246, 211, 101, 0.12), transparent 65%),
      rgba(7, 11, 21, 0.86);
    padding: 20px;
  }

  .faq-links-header {
    display: grid;
    gap: 6px;
  }

  .faq-links-header h3 {
    font-size: 20px;
  }

  .faq-links-header p {
    color: rgba(255, 255, 255, 0.72);
    line-height: 1.6;
  }

  .faq-links-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .faq-link-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 0 16px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.04);
    color: rgba(255, 255, 255, 0.94);
    font-weight: 600;
    transition:
      transform var(--dur-fast) var(--ease-smooth),
      border-color var(--dur-fast) var(--ease-smooth),
      background var(--dur-fast) var(--ease-smooth),
      color var(--dur-fast) var(--ease-smooth);
  }

  .faq-link-pill:hover,
  .faq-link-pill:focus-visible {
    transform: translateY(-1px);
    border-color: rgba(255, 209, 137, 0.75);
    background: rgba(255, 222, 167, 0.12);
    color: #ffe5b1;
  }
`,Y_=()=>{const{t:e}=Ht(),t=SN.map((a,s)=>({question:e(`home.faq.q${s+1}`,{defaultValue:a.question}),answer:e(`home.faq.a${s+1}`,{defaultValue:a.answer})})),n=[{to:"/services",label:e("header.services",{defaultValue:"Services"})},{to:"/preise",label:e("header.preise",{defaultValue:"Preise"})},{to:"/referenzen",label:e("header.referenzen",{defaultValue:"Referenzen"})},{to:"/ueber-uns",label:e("header.ueberUns",{defaultValue:"Über uns"})},{to:"/kontakt",label:e("header.kontakt",{defaultValue:"Kontakt"})}];return b.jsx(K_,{children:b.jsxs(fe.section,{id:"faq",className:"section",initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.18},variants:ni,children:[b.jsxs("div",{className:"section-header",children:[b.jsx("h2",{children:b.jsx(uw,{text:e("home.faqTitle",{defaultValue:"FAQ"}),durationMs:2200,storageKey:"faq_title_v2"})}),b.jsx("p",{className:"section-description",children:e("home.faq.desc",{defaultValue:"Antworten auf haeufige Fragen zu Timing, Kosten, Launch-Prozess und laufender Betreuung."})})]}),b.jsx(fe.div,{className:"faq",variants:Ds,children:t.map(a=>b.jsxs(fe.details,{variants:zs,children:[b.jsx("summary",{children:a.question}),b.jsx("div",{className:"faq-answer",children:b.jsx("p",{children:a.answer})})]},a.question))}),b.jsxs(fe.div,{className:"faq-links-card",variants:ni,children:[b.jsxs("div",{className:"faq-links-header",children:[b.jsx("h3",{children:e("home.faq.linksTitle",{defaultValue:"Wichtige Seiten"})}),b.jsx("p",{children:e("home.faq.linksDesc",{defaultValue:"Direkte Einstiege fuer Leistungen, Preise, Referenzen, Agenturprofil und Projektanfrage."})})]}),b.jsx("nav",{className:"faq-links-grid","aria-label":e("home.faq.linksAria",{defaultValue:"Wichtige Seiten"}),children:n.map(a=>b.jsx(Xm,{to:a.to,className:"faq-link-pill",children:a.label},a.to))})]})]})})},X_="/assets/k8mLWSsP.webm",Z_=K.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: 0;
`,Q_=K.video`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.04);
  z-index: 0;
`,J_=K.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, rgb(0 0 0 / 87%) 0%, rgb(0 0 0 / 48%) 50%, rgba(0, 0, 0, 0.4) 100%);
  z-index: 1;
`,eP=()=>b.jsxs(Z_,{children:[b.jsx(Q_,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,preload:"metadata",poster:"/images/hero-generated.svg",children:b.jsx("source",{src:X_,type:"video/webm"})}),b.jsx(J_,{})]}),tP=K.div`
  .hero {
    display: grid;
    gap: 18px;
    padding: 0;
  }

  .hero-with-video {
    position: relative;
    width: 100vw;
    min-height: calc(100svh - 76px);
    margin-left: calc(50% - 50vw);
    margin-right: calc(50% - 50vw);
    overflow: hidden;
    border: 0;
    border-radius: 0;
    padding: clamp(22px, 5vw, 64px) max(var(--gutter), calc((100vw - 1560px) / 2 + var(--gutter)));
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: end;
  }

  .hero-content {
    position: relative;
    z-index: 2;
    margin-top: auto;
    display: grid;
    gap: 18px;
    align-self: end;
  }

  .hero-video-parallax {
    position: absolute;
    inset: 0;
    z-index: 0;
    will-change: transform;
  }

  .hero h1 {
    font-size: clamp(34px, 8vw, 70px);
    line-height: 0.96;
    max-width: 15ch;
    color: transparent;
    background: var(--gold-metal);
    background-size: 180% 100%;
    background-clip: text;
    -webkit-background-clip: text;
    filter: drop-shadow(0 10px 32px rgba(214, 165, 66, .15));
  }

  .hero p {
    max-width: 62ch;
    color: var(--champagne-text);
  }

  .hero-supporting {
    max-width: 58ch;
    color: var(--muted-gold-text);
    font-size: clamp(15px, 1.6vw, 18px);
    line-height: 1.55;
  }

  .hero-trustline {
    max-width: 76ch;
    color: var(--gold-300);
    font-size: 14px;
    line-height: 1.6;
  }

  .hero-bento {
    /* position: relative;
    z-index: 2;
    display: grid;
    gap: 12px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-self: stretch; */
    display: none;
  }

  .bento-tile {
    position: relative;
    overflow: hidden;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(9, 14, 27, 0.72);
    padding: 12px 14px;
    transition: transform var(--dur-mid) var(--ease-smooth), border-color var(--dur-mid) var(--ease-smooth);
  }

  .bento-tile span {
    position: relative;
    z-index: 2;
    display: block;
    color: rgba(255, 255, 255, 0.72);
    font-size: 13px;
    margin-bottom: 6px;
  }

  .bento-tile strong {
    position: relative;
    z-index: 2;
    font-size: 15px;
  }

  .bento-icon-bg {
    position: absolute;
    right: -10px;
    bottom: -14px;
    z-index: 1;
    font-size: clamp(74px, 10vw, 112px);
    color: rgba(149, 204, 255, 0.2);
    opacity: 0.52;
    transform: rotate(-10deg);
    pointer-events: none;
  }

  .bento-tile::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(110deg, transparent 25%, rgba(255, 255, 255, 0.12) 50%, transparent 75%);
    transform: translateX(-120%);
    animation: shimmerTile 5.4s ease-in-out infinite;
    pointer-events: none;
  }

  .bento-tile:hover {
    transform: translateY(-3px);
    border-color: rgba(255, 209, 137, 0.62);
  }

  @keyframes shimmerTile {
    0% {
      transform: translateX(-120%);
    }
    100% {
      transform: translateX(120%);
    }
  }

  @media (max-width: 767px) {
    .hero {
      gap: 14px;
    }

    .hero-with-video {
      min-height: calc(100svh - 66px);
      padding: 18px var(--gutter);
    }

    .hero-bento {
      grid-template-columns: 1fr;
    }

    .hero h1 {
      font-size: clamp(30px, 10vw, 44px);
      max-width: 12ch;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .hero h1 { background-position: 50% 50%; }
  }

  @media (min-width: 768px) and (max-width: 1023px) {
    .hero-bento {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (min-width: 1024px) and (max-width: 1279px) {
    .hero-with-video {
      grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
      align-items: end;
    }
  }

  @media (min-width: 1280px) {
    .hero-with-video {
      grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
      align-items: end;
    }
  }
`,nP=({reducedMotion:e})=>{const{t}=Ht(),{scrollYProgress:n}=JM(),a=tt(n,[0,.45],[0,-24]),s=tt(n,[0,.4],[0,30]),[l,u]=E.useState({x:0,y:0}),f=h=>{if(e)return;const m=h.currentTarget.getBoundingClientRect(),g=(h.clientX-m.left-m.width/2)/12,v=(h.clientY-m.top-m.height/2)/12;u({x:Math.max(-8,Math.min(8,g)),y:Math.max(-8,Math.min(8,v))})},d=()=>u({x:0,y:0});return b.jsx(tP,{children:b.jsxs(fe.section,{className:"hero hero-with-video",initial:"hidden",animate:"show",variants:w_,transition:{duration:.85,ease:ld},children:[b.jsx(fe.div,{className:"hero-video-parallax",style:{y:s},children:b.jsx(eP,{})}),b.jsxs(fe.div,{className:"hero-content",style:{y:a},initial:{opacity:0,y:16},animate:{opacity:1,y:0},transition:{duration:.9,ease:$i},children:[b.jsx("h1",{children:b.jsx(uw,{text:t("home.heroTitle",{defaultValue:"Mehr Kundenanfragen durch eine moderne Website"}),durationMs:6200,storageKey:"hero_terminal_once"})}),b.jsx("p",{children:t("home.heroSubtitle",{defaultValue:"VS Web Studio erstellt schnelle Websites, Landingpages und Lead-Systeme für lokale Unternehmen in Hildesheim und Niedersachsen."})}),b.jsx("p",{className:"hero-supporting",children:t("home.heroSupporting",{defaultValue:"Für Handwerker, Restaurants, Praxen, Studios und Dienstleister, die online professioneller wirken und mehr Anfragen bekommen wollen."})}),b.jsx("div",{className:"btn-row",children:b.jsxs(ei,{to:"/kontakt",className:"btn btn-primary btn-magnetic",onMouseMove:f,onMouseLeave:d,style:{transform:`translate(${l.x}px, ${l.y}px)`},children:[b.jsx(wa,{})," ",t("home.heroPrimaryCta",{defaultValue:"Kostenlose Erstberatung"})]})}),b.jsx("p",{className:"hero-trustline",children:t("home.heroTrustline",{defaultValue:"Webdesign · SEO-Grundstruktur · Mobile Optimierung · Kontaktformular · Google Business Unterstützung"})})]}),b.jsxs("aside",{className:"hero-bento",children:[b.jsxs("article",{className:"bento-tile",children:[b.jsx("span",{children:t("home.hero.bento.speed.label",{defaultValue:"Geschwindigkeit"})}),b.jsx("strong",{children:t("home.hero.bento.speed.value",{defaultValue:"90+ Lighthouse"})}),b.jsx(e3,{className:"bento-icon-bg","aria-hidden":"true"})]}),b.jsxs("article",{className:"bento-tile",children:[b.jsx("span",{children:t("home.hero.bento.seo.label",{defaultValue:"SEO"})}),b.jsx("strong",{children:t("home.hero.bento.seo.value",{defaultValue:"Technisches Fundament"})}),b.jsx(Ug,{className:"bento-icon-bg","aria-hidden":"true"})]}),b.jsxs("article",{className:"bento-tile",children:[b.jsx("span",{children:t("home.hero.bento.leads.label",{defaultValue:"Anfragen"})}),b.jsx("strong",{children:t("home.hero.bento.leads.value",{defaultValue:"Klare CTA und Formulare"})}),b.jsx(t3,{className:"bento-icon-bg","aria-hidden":"true"})]}),b.jsxs("article",{className:"bento-tile",children:[b.jsx("span",{children:t("home.hero.bento.support.label",{defaultValue:"Support"})}),b.jsx("strong",{children:t("home.hero.bento.support.value",{defaultValue:"Nach dem Launch"})}),b.jsx(pR,{className:"bento-icon-bg","aria-hidden":"true"})]})]})]})})},iP=K.div`
  .instagram-section { position: relative; z-index: 1; overflow: visible; }
  .instagram-shell { display: flow-root; width: 100%; padding: 96px clamp(16px,4vw,72px); }
  .instagram-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 32px; max-width: 1480px; margin: 0 auto 40px; }
  .instagram-copy { max-width: 820px; }
  .section-kicker { display: inline-flex; align-items: center; gap: 8px; margin-bottom: 18px; border: 1px solid rgba(246,211,101,.28); border-radius: 999px; padding: 7px 14px; color: rgba(255,236,196,.88); background: rgba(246,211,101,.08); font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
  h2 { max-width: 820px; margin: 0 0 16px; }
  .instagram-copy > p { max-width: 72ch; margin: 0; color: rgba(255,255,255,.76); line-height: 1.65; }
  .instagram-profile-link { flex: 0 0 auto; min-width: 190px; }
  .automation-flow { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; align-items: center; gap: 18px; max-width: 1480px; margin: 0 auto 32px; border: 1px solid rgba(246,211,101,.16); border-radius: 20px; padding: 22px; background: linear-gradient(135deg,rgba(246,211,101,.07),rgba(214,41,118,.06)); }
  .automation-step { min-width: 0; }
  .automation-step > span { display: inline-grid; width: 32px; height: 32px; place-items: center; margin-bottom: 10px; border: 1px solid rgba(246,211,101,.3); border-radius: 50%; color: #ffe3aa; font-size: 12px; font-weight: 800; }
  .automation-step strong { display: block; margin-bottom: 6px; color: #fff5dc; font-size: 16px; }
  .automation-step p { margin: 0; color: rgba(255,255,255,.68); font-size: 14px; line-height: 1.55; }
  .automation-arrow { transform: rotate(-90deg); color: rgba(246,211,101,.68); }
  .stories-block, .instagram-profile-summary, .instagram-grid, .instagram-pagination { max-width: 1480px; margin-right: auto; margin-left: auto; }
  .stories-block { margin-bottom: 28px; }
  .stories-label { display: block; margin-bottom: 12px; color: rgba(255,255,255,.72); font-size: 13px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
  .stories-row { display: flex; gap: 18px; overflow-x: auto; padding: 2px 2px 14px; scrollbar-width: thin; }
  .story-link { position: relative; isolation: isolate; flex: 0 0 190px; overflow: hidden; border: 1px solid rgba(255,255,255,.16); border-radius: 20px; padding: 3px; cursor: pointer; touch-action: manipulation; pointer-events: auto; color: #fff; background: linear-gradient(145deg,#feda75,#d62976 55%,#4f5bd5); box-shadow: 0 18px 42px rgba(0,0,0,.32); }
  .story-ring { display: block; width: 100%; aspect-ratio: 9 / 16; overflow: hidden; border-radius: 16px; background: #050507; transition: transform 220ms ease,filter 220ms ease; }
  .story-ring img { width: 100%; height: 100%; border: 0; border-radius: inherit; object-fit: contain; background: #050507; }
  .story-preview-meta { position: absolute; right: 3px; bottom: 3px; left: 3px; display: flex; align-items: center; gap: 9px; min-height: 66px; border-radius: 0 0 16px 16px; padding: 20px 12px 10px; text-align: left; background: linear-gradient(180deg,transparent,rgba(0,0,0,.9)); }
  .story-preview-meta > svg { width: 18px; height: 18px; flex: 0 0 auto; }
  .story-preview-meta > span { display: grid; gap: 2px; color: rgba(255,255,255,.75); font-size: 11px; }
  .story-preview-meta strong { overflow: hidden; color: #fff; font-size: 12px; text-overflow: ellipsis; white-space: nowrap; }
  .story-link:hover, .story-link:focus-visible { outline: 2px solid rgba(246,211,101,.72); outline-offset: 3px; }
  .story-link:hover .story-ring, .story-link:focus-visible .story-ring { transform: scale(1.025); filter: brightness(.88); }
  .instagram-profile-summary { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; border: 1px solid rgba(255,255,255,.12); border-radius: 18px; padding: 14px 18px; background: rgba(7,9,15,.84); box-shadow: 0 18px 50px rgba(0,0,0,.2); }
  .profile-avatar-ring { display: grid; width: 58px; height: 58px; flex: 0 0 auto; place-items: center; border-radius: 50%; padding: 3px; color: #fff; background: linear-gradient(135deg,#feda75,#d62976 55%,#4f5bd5); }
  .profile-avatar-ring img { width: 100%; height: 100%; border: 3px solid #090d17; border-radius: inherit; object-fit: cover; }
  .instagram-profile-summary > div { display: grid; gap: 3px; min-width: 0; }
  .instagram-profile-summary strong { color: #fff; font-size: 16px; }
  .instagram-profile-summary div span { color: rgba(255,255,255,.58); font-size: 13px; }
  .live-badge { margin-left: auto; border: 1px solid rgba(80,200,120,.28); border-radius: 999px; padding: 7px 11px; color: #8ce8a9; background: rgba(80,200,120,.09); font-size: 11px; font-weight: 800; letter-spacing: .05em; text-transform: uppercase; }
  .instagram-grid { position: relative; z-index: 2; display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); align-items: start; gap: 18px; }
  .instagram-card, .instagram-skeleton { overflow: hidden; border: 1px solid rgba(255,255,255,.14); border-radius: 18px; background: rgba(7,9,15,.94); box-shadow: 0 24px 60px rgba(0,0,0,.3); }
  .instagram-card { color: #fff; }
  .post-header { display: flex; align-items: center; gap: 11px; padding: 13px 15px; }
  .post-avatar { display: grid; width: 38px; height: 38px; flex: 0 0 auto; place-items: center; border-radius: 50%; padding: 2px; color: #fff; background: linear-gradient(135deg,#feda75,#d62976 55%,#4f5bd5); }
  .post-avatar img { width: 100%; height: 100%; border: 2px solid #090d17; border-radius: inherit; object-fit: cover; }
  .post-header > div { display: grid; gap: 2px; min-width: 0; }
  .post-header strong { overflow: hidden; color: #fff; font-size: 14px; text-overflow: ellipsis; white-space: nowrap; }
  .post-header span { color: rgba(255,255,255,.55); font-size: 11px; }
  .post-header > svg { margin-left: auto; color: rgba(255,255,255,.7); }
  .post-media { position: relative; display: block; overflow: hidden; aspect-ratio: 1 / 1; color: #fff; background: #050608; }
  .post-media > img { width: 100%; height: 100%; object-fit: contain; transition: transform 420ms cubic-bezier(.22,1,.36,1),filter 320ms ease; }
  .post-media:hover > img, .post-media:focus-visible > img { transform: scale(1.025); filter: brightness(.86); }
  .media-type-icon { position: absolute; top: 14px; right: 14px; display: inline-flex; align-items: center; gap: 7px; border: 1px solid rgba(255,255,255,.2); border-radius: 999px; padding: 7px 10px; color: #fff; background: rgba(0,0,0,.62); font-size: 11px; font-weight: 800; backdrop-filter: blur(8px); }
  .post-content { padding: 15px 16px 18px; }
  .post-actions { display: flex; align-items: center; gap: 17px; padding-bottom: 13px; }
  .post-actions span, .post-actions a { display: inline-flex; align-items: center; gap: 7px; color: rgba(255,255,255,.9); font-size: 13px; font-weight: 700; }
  .post-actions svg { width: 17px; height: 17px; }
  .post-actions span:first-child svg { color: #ff4d75; }
  .post-actions a { margin-left: auto; color: #f6d365; }
  .post-caption { display: -webkit-box; max-height: 4.75em; margin: 0; overflow: hidden; color: rgba(255,255,255,.84); font-size: 14px; line-height: 1.58; white-space: pre-wrap; overflow-wrap: anywhere; -webkit-box-orient: vertical; -webkit-line-clamp: 3; transition: max-height 360ms ease; }
  .instagram-card:hover .post-caption, .instagram-card:focus-within .post-caption { display: block; max-height: 48rem; -webkit-line-clamp: unset; }
  .post-caption strong { color: #fff; }
  .post-content time { display: block; margin-top: 12px; color: rgba(255,255,255,.42); font-size: 10px; letter-spacing: .05em; text-transform: uppercase; }
  .instagram-skeleton { min-height: 520px; background: linear-gradient(110deg,rgba(255,255,255,.04) 8%,rgba(255,255,255,.1) 18%,rgba(255,255,255,.04) 33%); background-size: 200% 100%; animation: instagramShimmer 1.4s linear infinite; }
  .instagram-empty { display: grid; max-width: 1480px; justify-items: center; gap: 12px; margin: 0 auto; border: 1px dashed rgba(255,255,255,.18); border-radius: 18px; padding: 52px 24px; text-align: center; color: rgba(255,255,255,.75); background: rgba(11,15,27,.55); }
  .instagram-empty svg { width: 28px; height: 28px; color: #f6d365; }
  .instagram-empty p { margin: 0; }
  .instagram-empty a { color: #ffe1a8; font-weight: 700; text-decoration: underline; text-underline-offset: 4px; }
  .instagram-pagination { display: grid; justify-items: center; gap: 10px; margin-top: 30px; }
  .load-more-button { min-width: 240px; cursor: pointer; }
  .instagram-end { color: rgba(255,255,255,.56); font-size: 14px; }
  @keyframes instagramShimmer { to { background-position-x: -200%; } }
  @media (prefers-reduced-motion: reduce) { .post-media > img, .post-caption, .story-ring { transition: none; } .instagram-skeleton { animation: none; } }
  @media (max-width: 1180px) { .instagram-grid { grid-template-columns: repeat(2,minmax(0,1fr)); } }
  @media (max-width: 900px) { .instagram-heading { align-items: flex-start; flex-direction: column; } .automation-flow { grid-template-columns: 1fr; } .automation-arrow { justify-self: center; transform: none; } }
  @media (max-width: 700px) { .instagram-grid { grid-template-columns: 1fr; max-width: 680px; } .instagram-profile-summary { max-width: 680px; } }
  @media (max-width: 560px) { .instagram-shell { padding: 76px 12px; } .instagram-heading { margin-bottom: 30px; padding: 0 4px; } .instagram-profile-link { width: 100%; } .automation-flow { border-radius: 16px; padding: 18px; } .instagram-card,.instagram-skeleton { border-radius: 14px; } .instagram-skeleton { min-height: 520px; } .post-actions { gap: 12px; } .post-actions span,.post-actions a { font-size: 12px; } .post-actions a { font-size: 0; } .post-actions a svg { width: 18px; height: 18px; } .story-link { flex-basis: min(58vw,220px); } .live-badge { display: none; } }
`,aP=K.div`
  position: fixed;
  inset: 0;
  z-index: 100000;
  display: grid;
  place-items: center;
  width: 100vw;
  height: 100dvh;
  padding: 16px;
  background: rgba(0, 0, 0, .94);
  backdrop-filter: blur(18px);
  isolation: isolate;
  pointer-events: auto;

  .story-viewer-frame {
    position: relative;
    width: min(100%, 520px);
    height: min(calc(100dvh - 32px), 920px);
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, .16);
    border-radius: 22px;
    color: #fff;
    background: #050507;
    box-shadow: 0 30px 100px rgba(0, 0, 0, .7);
  }

  .story-progress {
    position: absolute;
    top: 10px;
    right: 12px;
    left: 12px;
    z-index: 4;
    display: flex;
    gap: 5px;
  }

  .story-progress span {
    height: 3px;
    flex: 1;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(255, 255, 255, .34);
  }

  .story-progress span.is-active { background: #fff; }

  .story-viewer-header {
    position: absolute;
    top: 22px;
    right: 0;
    left: 0;
    z-index: 4;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px 24px;
    background: linear-gradient(180deg, rgba(0, 0, 0, .78), transparent);
  }

  .story-viewer-avatar {
    display: grid;
    width: 40px;
    height: 40px;
    flex: 0 0 auto;
    place-items: center;
    border-radius: 50%;
    padding: 2px;
    background: linear-gradient(135deg, #feda75, #d62976 55%, #4f5bd5);
  }

  .story-viewer-avatar img {
    width: 100%;
    height: 100%;
    border: 2px solid #09090b;
    border-radius: inherit;
    object-fit: cover;
  }

  .story-viewer-header > div { display: grid; gap: 2px; min-width: 0; }
  .story-viewer-header strong { overflow: hidden; font-size: 14px; text-overflow: ellipsis; white-space: nowrap; }
  .story-viewer-header span { color: rgba(255, 255, 255, .7); font-size: 11px; }

  .story-viewer-header button,
  .story-nav {
    display: grid;
    width: 44px;
    height: 44px;
    place-items: center;
    border: 1px solid rgba(255, 255, 255, .18);
    border-radius: 50%;
    cursor: pointer;
    color: #fff;
    background: rgba(0, 0, 0, .48);
    backdrop-filter: blur(10px);
  }

  .story-viewer-header button { margin-left: auto; }

  .story-viewer-media,
  .story-viewer-media img,
  .story-viewer-media video {
    width: 100%;
    height: 100%;
  }

  .story-viewer-media img,
  .story-viewer-media video {
    display: block;
    object-fit: contain;
    background: #000;
  }

  .story-viewer-media video { cursor: pointer; }

  .story-media-fallback { position: relative; width: 100%; height: 100%; }
  .story-media-fallback > a {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 3;
    display: inline-flex;
    min-height: 48px;
    align-items: center;
    gap: 9px;
    border: 1px solid rgba(255,255,255,.28);
    border-radius: 999px;
    padding: 10px 16px;
    transform: translate(-50%,-50%);
    color: #fff;
    background: rgba(0,0,0,.7);
    font-size: 13px;
    font-weight: 800;
    white-space: nowrap;
    backdrop-filter: blur(12px);
  }

  .story-nav {
    position: absolute;
    top: 50%;
    z-index: 4;
    transform: translateY(-50%);
  }

  .story-nav-prev { left: 12px; }
  .story-nav-next { right: 12px; }

  .story-sound-toggle {
    position: absolute;
    top: 82px;
    right: 14px;
    z-index: 5;
    display: grid;
    width: 44px;
    height: 44px;
    place-items: center;
    border: 1px solid rgba(255,255,255,.22);
    border-radius: 50%;
    cursor: pointer;
    color: #fff;
    background: rgba(0,0,0,.58);
    backdrop-filter: blur(10px);
  }

  .story-playback-prompt {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 6;
    display: inline-flex;
    min-height: 52px;
    align-items: center;
    gap: 10px;
    border: 1px solid rgba(255,255,255,.3);
    border-radius: 999px;
    padding: 12px 18px;
    transform: translate(-50%,-50%);
    cursor: pointer;
    color: #fff;
    background: rgba(0,0,0,.78);
    font-weight: 800;
    white-space: nowrap;
    backdrop-filter: blur(14px);
  }

  .story-instagram-link {
    position: absolute;
    right: 16px;
    bottom: 16px;
    left: 16px;
    z-index: 4;
    display: flex;
    min-height: 48px;
    align-items: center;
    justify-content: center;
    gap: 9px;
    border: 1px solid rgba(255, 255, 255, .2);
    border-radius: 999px;
    color: #fff;
    background: rgba(0, 0, 0, .6);
    font-size: 13px;
    font-weight: 800;
    backdrop-filter: blur(12px);
  }

  button:hover,
  button:focus-visible,
  .story-instagram-link:hover,
  .story-instagram-link:focus-visible {
    border-color: rgba(246, 211, 101, .72);
    outline: none;
    color: #ffe3aa;
  }

  @media (max-width: 560px) {
    padding: 0;

    .story-viewer-frame {
      width: 100vw;
      height: 100dvh;
      border: 0;
      border-radius: 0;
    }

    .story-nav { width: 40px; height: 40px; opacity: .82; }
    .story-nav-prev { left: 8px; }
    .story-nav-next { right: 8px; }
  }
`,rP="/.netlify/functions/instagram-feed",as="https://www.instagram.com/vs.studio.anfrage/",sP=6,oP=()=>{var $,X,te;const{t:e,i18n:t}=Ht(),[n,a]=E.useState(null),[s,l]=E.useState(!0),[u,f]=E.useState(sP),[d,h]=E.useState(null),[m,g]=E.useState(!1),[v,x]=E.useState(!1),w=E.useRef(null);E.useEffect(()=>{const U=new AbortController;return fetch(rP,{signal:U.signal}).then(async ee=>{if(!ee.ok)throw new Error(`Instagram feed returned ${ee.status}`);return await ee.json()}).then(a).catch(ee=>{ee instanceof DOMException&&ee.name==="AbortError"||console.warn("Instagram feed is unavailable.",ee)}).finally(()=>l(!1)),()=>U.abort()},[]);const k=(n==null?void 0:n.posts.filter(U=>U.media_url||U.thumbnail_url))??[],T=(n==null?void 0:n.stories.filter(U=>U.media_url||U.thumbnail_url))??[],C=(($=n==null?void 0:n.profile)==null?void 0:$.username)??"vs.studio.anfrage",A=d===null?null:T[d],j=E.useCallback(()=>{const U=w.current;U&&(U.muted=!1,U.volume=1,g(!1),U.play().then(()=>x(!1)).catch(()=>x(!0)))},[]),D=E.useCallback(U=>{x(!1),g(!1),Hp.flushSync(()=>h(U)),j()},[j]),R=E.useCallback(()=>{d===null||T.length===0||D((d-1+T.length)%T.length)},[d,D,T.length]),_=E.useCallback(()=>{d===null||T.length===0||D((d+1)%T.length)},[d,D,T.length]);E.useEffect(()=>{if(d===null)return;const U=document.body.style.overflow;document.body.style.overflow="hidden";const ee=O=>{O.key==="Escape"&&h(null),O.key==="ArrowLeft"&&R(),O.key==="ArrowRight"&&_()};return window.addEventListener("keydown",ee),()=>{document.body.style.overflow=U,window.removeEventListener("keydown",ee)}},[d,_,R]),E.useEffect(()=>{if(!A||A.media_type!=="VIDEO")return;const U=window.requestAnimationFrame(j);return()=>window.cancelAnimationFrame(U)},[A,j]);const N=()=>{const U=w.current;if(!U)return;const ee=!U.muted;U.muted=ee,U.volume=1,g(ee),ee||U.play().then(()=>x(!1)).catch(()=>x(!0))},L=k.slice(0,u),W=u<k.length,F=U=>U?new Intl.DateTimeFormat(t.resolvedLanguage||t.language,{day:"numeric",month:"long",year:"numeric"}).format(new Date(U)):"";return b.jsxs(b.Fragment,{children:[b.jsx(iP,{children:b.jsx(fe.section,{className:"section instagram-section",initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.15},variants:ni,"aria-labelledby":"instagram-feed-title",children:b.jsxs("div",{className:"instagram-shell",children:[b.jsxs("div",{className:"instagram-heading",children:[b.jsxs("div",{className:"instagram-copy",children:[b.jsxs("span",{className:"section-kicker",children:[b.jsx(di,{"aria-hidden":"true"})," ",e("home.instagram.eyebrow")]}),b.jsx("h2",{id:"instagram-feed-title",children:e("home.instagram.title")}),b.jsx("p",{children:e("home.instagram.desc")})]}),b.jsxs("a",{className:"btn btn-secondary instagram-profile-link",href:as,target:"_blank",rel:"noopener noreferrer",children:[b.jsx(di,{"aria-hidden":"true"})," ",e("home.instagram.follow")]})]}),b.jsxs("div",{className:"automation-flow","aria-label":e("home.instagram.flowLabel"),children:[b.jsxs("div",{className:"automation-step",children:[b.jsx("span",{children:"01"}),b.jsx("strong",{children:e("home.instagram.flowPostTitle")}),b.jsx("p",{children:e("home.instagram.flowPostText")})]}),b.jsx(fp,{className:"automation-arrow","aria-hidden":"true"}),b.jsxs("div",{className:"automation-step",children:[b.jsx("span",{children:"02"}),b.jsx("strong",{children:e("home.instagram.flowSyncTitle")}),b.jsx("p",{children:e("home.instagram.flowSyncText")})]}),b.jsx(fp,{className:"automation-arrow","aria-hidden":"true"}),b.jsxs("div",{className:"automation-step",children:[b.jsx("span",{children:"03"}),b.jsx("strong",{children:e("home.instagram.flowWebsiteTitle")}),b.jsx("p",{children:e("home.instagram.flowWebsiteText")})]})]}),T.length>0&&b.jsxs("div",{className:"stories-block","aria-label":e("home.instagram.storiesLabel"),children:[b.jsx("span",{className:"stories-label",children:e("home.instagram.storiesLabel")}),b.jsx("div",{className:"stories-row",children:T.map((U,ee)=>b.jsxs("button",{className:"story-link",type:"button",onClick:()=>D(ee),"aria-label":`${e("home.instagram.storyLabel")} ${ee+1}`,children:[b.jsx("span",{className:"story-ring",children:b.jsx("img",{src:U.thumbnail_url??U.media_url,alt:"",loading:"lazy"})}),b.jsxs("span",{className:"story-preview-meta",children:[b.jsx(di,{"aria-hidden":"true"}),b.jsxs("span",{children:[b.jsx("strong",{children:U.username??C}),e("home.instagram.storyLabel")]})]})]},U.id))})]}),!s&&k.length>0&&b.jsxs("div",{className:"instagram-profile-summary",children:[b.jsx("span",{className:"profile-avatar-ring",children:(X=n==null?void 0:n.profile)!=null&&X.profile_picture_url?b.jsx("img",{src:n.profile.profile_picture_url,alt:""}):b.jsx(di,{"aria-hidden":"true"})}),b.jsxs("div",{children:[b.jsxs("strong",{children:["@",C]}),b.jsx("span",{children:e("home.instagram.profileMeta",{count:k.length})})]}),b.jsx("span",{className:"live-badge",children:e("home.instagram.liveFeed")})]}),s?b.jsx("div",{className:"instagram-grid","aria-label":e("home.instagram.loading"),"aria-busy":"true",children:Array.from({length:6},(U,ee)=>b.jsx("div",{className:"instagram-skeleton"},ee))}):k.length>0?b.jsx("div",{className:"instagram-grid",children:L.map(U=>{var ee,O;return b.jsxs("article",{className:"instagram-card",children:[b.jsxs("header",{className:"post-header",children:[b.jsx("span",{className:"post-avatar",children:(ee=n==null?void 0:n.profile)!=null&&ee.profile_picture_url?b.jsx("img",{src:n.profile.profile_picture_url,alt:""}):b.jsx(di,{"aria-hidden":"true"})}),b.jsxs("div",{children:[b.jsx("strong",{children:U.username??C}),b.jsx("span",{children:F(U.timestamp)})]}),b.jsx(tR,{"aria-hidden":"true"})]}),b.jsxs("a",{className:"post-media",href:U.permalink??as,target:"_blank",rel:"noopener noreferrer","aria-label":U.caption||e("home.instagram.openPost"),children:[b.jsx("img",{src:U.thumbnail_url??U.media_url,alt:((O=U.caption)==null?void 0:O.slice(0,140))||e("home.instagram.postAlt"),loading:"lazy"}),U.media_type==="VIDEO"&&b.jsxs("span",{className:"media-type-icon",children:[b.jsx(yR,{"aria-hidden":"true"})," Reels"]}),U.media_type==="CAROUSEL_ALBUM"&&b.jsxs("span",{className:"media-type-icon",children:[b.jsx(fR,{"aria-hidden":"true"})," ",e("home.instagram.carousel")]})]}),b.jsxs("div",{className:"post-content",children:[b.jsxs("div",{className:"post-actions",children:[typeof U.like_count=="number"&&b.jsxs("span",{children:[b.jsx(uR,{"aria-hidden":"true"})," ",e("home.instagram.likes",{count:U.like_count})]}),typeof U.comments_count=="number"&&b.jsxs("span",{children:[b.jsx(CR,{"aria-hidden":"true"})," ",e("home.instagram.comments",{count:U.comments_count})]}),b.jsxs("a",{href:U.permalink??as,target:"_blank",rel:"noopener noreferrer",children:[b.jsx(aR,{"aria-hidden":"true"})," ",e("home.instagram.openPost")]})]}),b.jsxs("p",{className:"post-caption",children:[b.jsx("strong",{children:U.username??C})," ",U.caption||e("home.instagram.noCaption")]}),b.jsx("time",{dateTime:U.timestamp,children:F(U.timestamp)})]})]},U.id)})}):b.jsxs("div",{className:"instagram-empty",children:[b.jsx(di,{"aria-hidden":"true"}),b.jsx("p",{children:e("home.instagram.empty")}),b.jsx("a",{href:as,target:"_blank",rel:"noopener noreferrer",children:e("home.instagram.openProfile")})]}),!s&&k.length>0&&b.jsx("div",{className:"instagram-pagination","aria-live":"polite",children:W?b.jsxs("button",{className:"btn btn-secondary load-more-button",type:"button",onClick:()=>f(U=>U+6),children:[b.jsx(fp,{"aria-hidden":"true"}),e("home.instagram.loadMore")]}):b.jsx("span",{className:"instagram-end",children:e("home.instagram.noMore")})})]})})}),A&&Hp.createPortal(b.jsx(aP,{role:"dialog","aria-modal":"true","aria-label":`${e("home.instagram.storyLabel")} ${d+1}`,onClick:()=>h(null),children:b.jsxs("div",{className:"story-viewer-frame",onClick:U=>U.stopPropagation(),children:[b.jsx("div",{className:"story-progress","aria-hidden":"true",children:T.map((U,ee)=>b.jsx("span",{className:ee<=d?"is-active":""},U.id))}),b.jsxs("header",{className:"story-viewer-header",children:[b.jsx("span",{className:"story-viewer-avatar",children:(te=n==null?void 0:n.profile)!=null&&te.profile_picture_url?b.jsx("img",{src:n.profile.profile_picture_url,alt:""}):b.jsx(di,{"aria-hidden":"true"})}),b.jsxs("div",{children:[b.jsx("strong",{children:A.username??C}),b.jsx("span",{children:F(A.timestamp)})]}),b.jsx("button",{type:"button",onClick:()=>h(null),"aria-label":e("common.close",{defaultValue:"Close"}),children:b.jsx(o3,{"aria-hidden":"true"})})]}),b.jsx("div",{className:"story-viewer-media",children:A.media_type==="VIDEO"&&A.media_url?b.jsx("video",{ref:w,src:A.media_url,poster:A.thumbnail_url,autoPlay:!0,playsInline:!0,controls:!0,muted:m,preload:"auto",onCanPlay:j,onEnded:T.length>1?_:void 0,onPlay:()=>x(!1),onVolumeChange:U=>g(U.currentTarget.muted)},A.id):b.jsxs("div",{className:"story-media-fallback",children:[b.jsx("img",{src:A.media_url??A.thumbnail_url,alt:A.caption??""}),A.media_type==="VIDEO"&&b.jsxs("a",{href:A.permalink??as,target:"_blank",rel:"noopener noreferrer",children:[b.jsx(di,{"aria-hidden":"true"})," ",e("home.instagram.openPost")]})]})}),A.media_type==="VIDEO"&&A.media_url&&b.jsx("button",{className:"story-sound-toggle",type:"button",onClick:N,"aria-label":m?"Увімкнути звук":"Вимкнути звук",children:m?b.jsx(AR,{"aria-hidden":"true"}):b.jsx(sx,{"aria-hidden":"true"})}),v&&b.jsxs("button",{className:"story-playback-prompt",type:"button",onClick:j,children:[b.jsx(sx,{"aria-hidden":"true"})," Запустити історію зі звуком"]}),T.length>1&&b.jsxs(b.Fragment,{children:[b.jsx("button",{className:"story-nav story-nav-prev",type:"button",onClick:R,"aria-label":e("common.previous",{defaultValue:"Previous"}),children:b.jsx(Yj,{"aria-hidden":"true"})}),b.jsx("button",{className:"story-nav story-nav-next",type:"button",onClick:_,"aria-label":e("common.next",{defaultValue:"Next"}),children:b.jsx(Xj,{"aria-hidden":"true"})})]}),b.jsxs("a",{className:"story-instagram-link",href:A.permalink??as,target:"_blank",rel:"noopener noreferrer",children:[b.jsx(di,{"aria-hidden":"true"})," ",e("home.instagram.openPost")]})]})}),document.body)]})},I$=K.div`
  padding: 48px 0 96px;

  @media (max-width: 767px) {
    padding: 24px 0 72px;
  }
`,$$=K.div`
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  padding-left: var(--gutter);
  padding-right: var(--gutter);
`,U$=K(fe.section).attrs({initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.22},variants:ni})`
  display: grid;
  gap: 24px;
  padding: 72px 0;

  h1 {
    font-size: var(--type-display-l);
    line-height: var(--leading-display);
    letter-spacing: -.04em;
    max-width: 680px;
  }

  p {
    max-width: 62ch;
    color: var(--champagne-text);
  }

  @media (max-width: 767px) {
    padding: 48px 0;
    gap: 16px;

    h1 {
      max-width: 680px;
    }
  }
`,lP=K(fe.section).attrs({initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.18},variants:ni})`
  padding-top: 72px;
  padding-bottom: 72px;

  h2 {
    font-size: var(--type-h2);
    line-height: var(--leading-heading);
    letter-spacing: -.025em;
    margin-top: 72px;
    margin-bottom: 24px;
  }

  h3 {
    font-size: 22px;
    margin-bottom: 16px;
  }

  > :first-child {
    margin-top: 0;
  }

  @media (max-width: 767px) {
    padding-top: 48px;
    padding-bottom: 48px;

    h2 {
      margin-top: 48px;
    }

    h3 {
      font-size: 20px;
      margin-bottom: 16px;
    }
  }
`,cP=K(fe.div).attrs({initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.12},variants:Ds})`
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`,jp=K(fe.div).attrs({initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.12},variants:Ds})`
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`,kd=K(fe.article).attrs({initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.2},variants:zs})`
  position: relative;
  overflow: hidden;
  border-radius: 22px 22px 18px 24px;
  border: 1px solid var(--obsidian-border);
  background:
    radial-gradient(circle at 88% 0%, rgba(255, 242, 189, .08), transparent 30%),
    radial-gradient(ellipse at 0% 110%, rgba(100, 57, 25, .12), transparent 42%),
    linear-gradient(145deg, rgba(23, 20, 26, .94), rgba(6, 6, 7, .96));
  padding: 32px;
  overflow-wrap: normal;
  word-break: normal;
  hyphens: auto;
  transition:
    transform var(--dur-mid) var(--ease-smooth),
    border-color var(--dur-mid) var(--ease-smooth),
    box-shadow var(--dur-mid) var(--ease-smooth),
    background var(--dur-mid) var(--ease-smooth);

  &:hover {
    transform: translateY(-4px);
    border-color: var(--obsidian-border-hot);
    background-color: var(--obsidian-surface-hover);
    box-shadow: var(--obsidian-shadow-md), var(--gold-glow-sm);
  }

  h2 {
    margin: 0 0 14px;
    font-size: var(--type-h2);
    line-height: var(--leading-heading);
    overflow-wrap: normal;
    word-break: normal;
  }

  h3 {
    margin: 0 0 12px;
    font-size: var(--type-h3);
    line-height: var(--leading-heading);
    overflow-wrap: normal;
    word-break: normal;
  }

  p,
  li {
    line-height: 1.55;
  }

  @media (max-width: 767px) {
    padding: 24px;
  }
`,H$=K(kd).attrs({as:fe.section})`
  margin-top: 72px;

  @media (max-width: 767px) {
    margin-top: 48px;
  }
`,Ya=K.p`
  color: var(--muted-gold-text);
`,Rp=K.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;

  @media (max-width: 767px) {
    width: 100%;
    gap: 16px;
  }
`,dw=`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 0 24px;
  border-radius: 10px;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
  transition: transform var(--dur-mid) var(--ease-smooth), box-shadow var(--dur-mid) var(--ease-smooth),
    border-color var(--dur-mid) var(--ease-smooth), background var(--dur-mid) var(--ease-smooth),
    color var(--dur-mid) var(--ease-smooth), filter var(--dur-mid) var(--ease-smooth);

  &:hover,
  &:focus-visible {
    transform: translateY(-2px);
  }

  @media (max-width: 767px) {
    min-height: 44px;
    width: 100%;
  }
`,Op=K(ei)`
  ${dw}
  ${Ls}
  border: 1px solid rgba(255, 242, 189, .52);
  background: var(--gold-metal);
  background-size: 180% 100%;
  color: #171108;

  &:hover,
  &:focus-visible {
    color: #171108;
    animation: none;
    box-shadow: 0 14px 28px rgba(126, 78, 15, .28);
  }
`,F$=K.button`
  ${dw}
  ${Ls}
  border: 1px solid rgba(255, 242, 189, .52);
  cursor: pointer;
  background: var(--gold-metal);
  background-size: 180% 100%;
  color: #171108;

  &:hover,
  &:focus-visible {
    color: #171108;
    animation: none;
    box-shadow: 0 14px 28px rgba(126, 78, 15, .28);
  }
`,q$=K.span`
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-right: 8px;
  color: #171108;
  background: var(--gold-metal-soft);
  vertical-align: middle;
`,G$=K.ul`
  display: grid;
  gap: 16px;
  padding: 0;
  margin: 0;

  li {
    list-style: none;
    display: flex;
    align-items: center;
    gap: 8px;
  }
`;K.p`
  font-size: 30px;
  color: var(--gold-300);
  margin: 8px 0;
`;K.div`
  display: grid;
  gap: 10px;
`;K.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  border-radius: 10px;
  border: 1px solid rgba(214, 165, 66, .12);
  background: rgba(7, 7, 9, .62);
  padding: 10px 12px;

  span {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
`;const W$=K.form`
  display: grid;
  gap: 10px;
`,K$=K.label`
  display: grid;
  grid-template-columns: 28px 1fr;
  align-items: center;
  gap: 8px;
  border-radius: 10px;
  border: 1px solid var(--obsidian-border);
  background: rgba(7, 7, 9, .72);
  padding: 8px 10px;
  transition: border-color var(--dur-fast) var(--ease-smooth), background var(--dur-fast) var(--ease-smooth);

  &:focus-within {
    border-color: var(--obsidian-border-hot);
    background: rgba(15, 13, 17, .9);
    box-shadow: var(--focus-ring);
  }

  input,
  textarea {
    width: 100%;
    border: 0;
    background: transparent;
    color: var(--champagne-text);
    outline: none;
  }

  textarea {
    min-height: 110px;
    resize: vertical;
  }
`,uP=[{title:"Handwerker",text:"Klare Leistungsseiten, schnelle Kontaktmöglichkeiten und lokale SEO-Struktur für mehr Anfragen aus der Region."},{title:"Restaurants & Cafés",text:"Moderne Präsentation von Speisekarte, Öffnungszeiten, Standort, Reservierung und besonderen Angeboten."},{title:"Praxen & Studios",text:"Vertrauenswürdige Website-Struktur für Zahnarztpraxen, Kosmetikstudios, Friseure, Coaches und Berater."},{title:"Dienstleister",text:"Professionelle Online-Präsenz mit klaren Leistungen, Kontaktformular und Anfrage-Fokus."}],dP=["Responsive Design für Smartphone, Tablet und Desktop","SEO-Grundstruktur","schnelle Ladezeit","klare Leistungsseiten","Kontaktformular","Google Maps / Google Business Einbindung","moderne Texte und klare Call-to-Actions","technische Übergabe","optionale Lead-Systeme und Automatisierung"],fP=[["Kurzes Erstgespräch","Wir klären Ziel, Branche, Budget und wichtigste Funktionen."],["Struktur & Inhalte","Wir planen Seitenstruktur, Texte, Kontaktwege und SEO-Basis."],["Design & Umsetzung","Die Website wird modern, mobilfreundlich und verständlich aufgebaut."],["Test & Veröffentlichung","Wir prüfen Darstellung, Formulare, Geschwindigkeit und SEO-Grundlagen."],["Optimierung","Nach dem Start können Inhalte, SEO und Lead-Prozesse weiter verbessert werden."]],hP=["Fokus auf lokale Unternehmen","klare Kommunikation","moderne technische Umsetzung","SEO-Basis von Anfang an","verständliche Prozesse","keine unnötig komplizierten Lösungen"],Lp=K(kd)`
  margin-top: 28px;
  border-color: rgba(255, 197, 111, 0.45);
  background:
    linear-gradient(135deg, rgba(255, 176, 74, 0.08), rgba(46, 132, 255, 0.08)),
    rgba(12, 17, 30, 0.88);
`,su=K(lP)`
  position: relative;

  > h2 {
    max-width: 760px;
    margin-bottom: 14px;
    font-size: clamp(30px, 4vw, 52px);
    line-height: 1.08;
  }

  > p {
    max-width: 860px;
    font-size: clamp(16px, 1.4vw, 19px);
  }
`,d4=K(kd)`
  min-height: 180px;

  svg {
    color: #ffd08a;
    flex: 0 0 auto;
  }

  li {
    display: flex;
    gap: 8px;
    align-items: flex-start;
  }
`,f4=K(kd)`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  min-height: 88px;

  svg {
    margin-top: 4px;
    color: #ffd08a;
    flex: 0 0 auto;
  }
`,pP=K.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  margin-bottom: 12px;
  color: #101321;
  background: linear-gradient(120deg, #f7cb84, #ffdca8);
  font-weight: 800;
`,mP=()=>{const{t:e}=Ht(),t=e("home.localSeo.industries",{returnObjects:!0,defaultValue:uP}),n=e("home.localSeo.includedItems",{returnObjects:!0,defaultValue:dP}),a=e("home.localSeo.processSteps",{returnObjects:!0,defaultValue:fP}),s=e("home.localSeo.whyItems",{returnObjects:!0,defaultValue:hP});return b.jsxs(b.Fragment,{children:[b.jsxs(su,{children:[b.jsx("h2",{children:e("home.localSeo.audienceTitle",{defaultValue:"Websites für lokale Unternehmen"})}),b.jsx(Ya,{children:e("home.localSeo.audienceLead",{defaultValue:"Wir helfen kleinen und lokalen Unternehmen, online professioneller aufzutreten und mehr qualifizierte Anfragen zu erhalten."})}),b.jsx(cP,{children:t.map(l=>b.jsxs(d4,{children:[b.jsx("h3",{children:l.title}),b.jsx(Ya,{children:l.text})]},l.title))}),b.jsxs(Lp,{children:[b.jsx("h3",{children:e("home.localSeo.industryCtaTitle",{defaultValue:"Ihre Branche ist nicht dabei?"})}),b.jsx(Ya,{children:e("home.localSeo.industryCtaText",{defaultValue:"Auch andere lokale Dienstleister können mit klarer Website-Struktur, Kontaktformular und lokaler Sichtbarkeit starten."})}),b.jsx(Rp,{children:b.jsxs(Op,{to:"/kontakt",children:[b.jsx(wa,{})," ",e("home.localSeo.industryCta",{defaultValue:"Projekt unverbindlich besprechen"})]})})]})]}),b.jsxs(su,{children:[b.jsx("h2",{children:e("home.localSeo.includedTitle",{defaultValue:"Was Ihre Website enthalten kann"})}),b.jsx(jp,{as:"ul",children:n.map(l=>b.jsxs(f4,{as:"li",children:[b.jsx(ax,{})," ",l]},l))}),b.jsxs(Lp,{children:[b.jsx("h3",{children:e("home.localSeo.includedCtaTitle",{defaultValue:"Website mit klarem Anfrage-Fokus planen"})}),b.jsx(Ya,{children:e("home.localSeo.includedCtaText",{defaultValue:"Gemeinsam legen wir fest, welche Seiten, Formulare und Kontaktwege für Ihr Unternehmen wirklich sinnvoll sind."})}),b.jsx(Rp,{children:b.jsxs(Op,{to:"/kontakt",children:[b.jsx(wa,{})," ",e("home.localSeo.includedCta",{defaultValue:"Website modernisieren lassen"})]})})]})]}),b.jsxs(su,{children:[b.jsx("h2",{children:e("home.localSeo.processTitle",{defaultValue:"So läuft die Zusammenarbeit"})}),b.jsx(jp,{as:"ol",children:a.map(([l,u],f)=>b.jsxs(d4,{as:"li",children:[b.jsx(pP,{children:f+1}),b.jsx("h3",{children:l}),b.jsx(Ya,{children:u})]},l))}),b.jsxs(Lp,{children:[b.jsx("h3",{children:e("home.localSeo.processCtaTitle",{defaultValue:"Bereit für den ersten Schritt?"})}),b.jsx(Ya,{children:e("home.localSeo.processCtaText",{defaultValue:"Ein kurzes Erstgespräch reicht, um Ziel, Umfang und nächsten Schritt sauber einzuordnen."})}),b.jsx(Rp,{children:b.jsxs(Op,{to:"/kontakt",children:[b.jsx(wa,{})," ",e("home.localSeo.processCta",{defaultValue:"Kostenlose Erstberatung anfragen"})]})})]})]}),b.jsxs(su,{children:[b.jsx("h2",{children:e("home.localSeo.whyTitle",{defaultValue:"Warum VS Web Studio?"})}),b.jsx(Ya,{children:e("home.localSeo.whyLead",{defaultValue:"Wir bauen Websites nicht nur für schöne Optik, sondern für klare Ergebnisse: Vertrauen, Sichtbarkeit und mehr Kundenanfragen."})}),b.jsx(jp,{as:"ul",children:s.map(l=>b.jsxs(f4,{as:"li",children:[b.jsx(ax,{})," ",l]},l))})]})]})};function h4(e){return e!==null&&typeof e=="object"&&"constructor"in e&&e.constructor===Object}function Jg(e={},t={}){const n=["__proto__","constructor","prototype"];Object.keys(t).filter(a=>n.indexOf(a)<0).forEach(a=>{typeof e[a]>"u"?e[a]=t[a]:h4(t[a])&&h4(e[a])&&Object.keys(t[a]).length>0&&Jg(e[a],t[a])})}const fw={body:{},addEventListener(){},removeEventListener(){},activeElement:{blur(){},nodeName:""},querySelector(){return null},querySelectorAll(){return[]},getElementById(){return null},createEvent(){return{initEvent(){}}},createElement(){return{children:[],childNodes:[],style:{},setAttribute(){},getElementsByTagName(){return[]}}},createElementNS(){return{}},importNode(){return null},location:{hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""}};function cn(){const e=typeof document<"u"?document:{};return Jg(e,fw),e}const gP={document:fw,navigator:{userAgent:""},location:{hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""},history:{replaceState(){},pushState(){},go(){},back(){}},CustomEvent:function(){return this},addEventListener(){},removeEventListener(){},getComputedStyle(){return{getPropertyValue(){return""}}},Image(){},Date(){},screen:{},setTimeout(){},clearTimeout(){},matchMedia(){return{}},requestAnimationFrame(e){return typeof setTimeout>"u"?(e(),null):setTimeout(e,0)},cancelAnimationFrame(e){typeof setTimeout>"u"||clearTimeout(e)}};function Ft(){const e=typeof window<"u"?window:{};return Jg(e,gP),e}function bP(e=""){return e.trim().split(" ").filter(t=>!!t.trim())}function yP(e){const t=e;Object.keys(t).forEach(n=>{try{t[n]=null}catch{}try{delete t[n]}catch{}})}function hw(e,t=0){return setTimeout(e,t)}function Yu(){return Date.now()}function vP(e){const t=Ft();let n;return t.getComputedStyle&&(n=t.getComputedStyle(e,null)),!n&&e.currentStyle&&(n=e.currentStyle),n||(n=e.style),n}function xP(e,t="x"){const n=Ft();let a,s,l;const u=vP(e);return n.WebKitCSSMatrix?(s=u.transform||u.webkitTransform,s.split(",").length>6&&(s=s.split(", ").map(f=>f.replace(",",".")).join(", ")),l=new n.WebKitCSSMatrix(s==="none"?"":s)):(l=u.MozTransform||u.OTransform||u.MsTransform||u.msTransform||u.transform||u.getPropertyValue("transform").replace("translate(","matrix(1, 0, 0, 1,"),a=l.toString().split(",")),t==="x"&&(n.WebKitCSSMatrix?s=l.m41:a.length===16?s=parseFloat(a[12]):s=parseFloat(a[4])),t==="y"&&(n.WebKitCSSMatrix?s=l.m42:a.length===16?s=parseFloat(a[13]):s=parseFloat(a[5])),s||0}function ou(e){return typeof e=="object"&&e!==null&&e.constructor&&Object.prototype.toString.call(e).slice(8,-1)==="Object"}function wP(e){return typeof window<"u"&&typeof window.HTMLElement<"u"?e instanceof HTMLElement:e&&(e.nodeType===1||e.nodeType===11)}function xn(...e){const t=Object(e[0]);for(let n=1;n<e.length;n+=1){const a=e[n];if(a!=null&&!wP(a)){const s=Object.keys(Object(a)).filter(l=>l!=="__proto__"&&l!=="constructor"&&l!=="prototype");for(let l=0,u=s.length;l<u;l+=1){const f=s[l],d=Object.getOwnPropertyDescriptor(a,f);d!==void 0&&d.enumerable&&(ou(t[f])&&ou(a[f])?a[f].__swiper__?t[f]=a[f]:xn(t[f],a[f]):!ou(t[f])&&ou(a[f])?(t[f]={},a[f].__swiper__?t[f]=a[f]:xn(t[f],a[f])):t[f]=a[f])}}}return t}function rs(e,t,n){e.style.setProperty(t,n)}function pw({swiper:e,targetPosition:t,side:n}){const a=Ft(),s=-e.translate;let l=null,u;const f=e.params.speed;e.wrapperEl.style.scrollSnapType="none",a.cancelAnimationFrame(e.cssModeFrameID);const d=t>s?"next":"prev",h=(g,v)=>d==="next"&&g>=v||d==="prev"&&g<=v,m=()=>{u=new Date().getTime(),l===null&&(l=u);const g=Math.max(Math.min((u-l)/f,1),0),v=.5-Math.cos(g*Math.PI)/2;let x=s+v*(t-s);if(h(x,t)&&(x=t),e.wrapperEl.scrollTo({[n]:x}),h(x,t)){e.wrapperEl.style.overflow="hidden",e.wrapperEl.style.scrollSnapType="",setTimeout(()=>{e.wrapperEl.style.overflow="",e.wrapperEl.scrollTo({[n]:x})}),a.cancelAnimationFrame(e.cssModeFrameID);return}e.cssModeFrameID=a.requestAnimationFrame(m)};m()}function mw(e){return e.querySelector(".swiper-slide-transform")||e.shadowRoot&&e.shadowRoot.querySelector(".swiper-slide-transform")||e}function Pi(e,t=""){const n=Ft(),a=[...e.children];return n.HTMLSlotElement&&e instanceof HTMLSlotElement&&a.push(...e.assignedElements()),t?a.filter(s=>s.matches(t)):a}function SP(e,t){const n=[t];for(;n.length>0;){const a=n.shift();if(e===a)return!0;n.push(...a.children,...a.shadowRoot?a.shadowRoot.children:[],...a.assignedElements?a.assignedElements():[])}}function kP(e,t){const n=Ft();let a=t.contains(e);return!a&&n.HTMLSlotElement&&t instanceof HTMLSlotElement&&(a=[...t.assignedElements()].includes(e),a||(a=SP(e,t))),a}function Xu(e){try{console.warn(e);return}catch{}}function Zu(e,t=[]){const n=document.createElement(e);return n.classList.add(...Array.isArray(t)?t:bP(t)),n}function EP(e){const t=Ft(),n=cn(),a=e.getBoundingClientRect(),s=n.body,l=e.clientTop||s.clientTop||0,u=e.clientLeft||s.clientLeft||0,f=e===t?t.scrollY:e.scrollTop,d=e===t?t.scrollX:e.scrollLeft;return{top:a.top+f-l,left:a.left+d-u}}function TP(e,t){const n=[];for(;e.previousElementSibling;){const a=e.previousElementSibling;t?a.matches(t)&&n.push(a):n.push(a),e=a}return n}function AP(e,t){const n=[];for(;e.nextElementSibling;){const a=e.nextElementSibling;t?a.matches(t)&&n.push(a):n.push(a),e=a}return n}function xa(e,t){return Ft().getComputedStyle(e,null).getPropertyValue(t)}function Vm(e){let t=e,n;if(t){for(n=0;(t=t.previousSibling)!==null;)t.nodeType===1&&(n+=1);return n}}function _m(e,t){const n=[];let a=e.parentElement;for(;a;)t?a.matches(t)&&n.push(a):n.push(a),a=a.parentElement;return n}function CP(e,t){function n(a){a.target===e&&(t.call(e,a),e.removeEventListener("transitionend",n))}t&&e.addEventListener("transitionend",n)}function p4(e,t,n){const a=Ft();return e[t==="width"?"offsetWidth":"offsetHeight"]+parseFloat(a.getComputedStyle(e,null).getPropertyValue(t==="width"?"margin-right":"margin-top"))+parseFloat(a.getComputedStyle(e,null).getPropertyValue(t==="width"?"margin-left":"margin-bottom"))}function Dt(e){return(Array.isArray(e)?e:[e]).filter(t=>!!t)}function Pm(e,t=""){typeof trustedTypes<"u"?e.innerHTML=trustedTypes.createPolicy("html",{createHTML:n=>n}).createHTML(t):e.innerHTML=t}let zp;function MP(){const e=Ft(),t=cn();return{smoothScroll:t.documentElement&&t.documentElement.style&&"scrollBehavior"in t.documentElement.style,touch:!!("ontouchstart"in e||e.DocumentTouch&&t instanceof e.DocumentTouch)}}function gw(){return zp||(zp=MP()),zp}let Dp;function jP({userAgent:e}={}){const t=gw(),n=Ft(),a=n.navigator.platform,s=e||n.navigator.userAgent,l={ios:!1,android:!1},u=n.screen.width,f=n.screen.height,d=s.match(/(Android);?[\s\/]+([\d.]+)?/);let h=s.match(/(iPad)(?!\1).*OS\s([\d_]+)/);const m=s.match(/(iPod)(.*OS\s([\d_]+))?/),g=!h&&s.match(/(iPhone\sOS|iOS)\s([\d_]+)/),v=a==="Win32";let x=a==="MacIntel";const w=["1024x1366","1366x1024","834x1194","1194x834","834x1112","1112x834","768x1024","1024x768","820x1180","1180x820","810x1080","1080x810"];return!h&&x&&t.touch&&w.indexOf(`${u}x${f}`)>=0&&(h=s.match(/(Version)\/([\d.]+)/),h||(h=[0,1,"13_0_0"]),x=!1),d&&!v&&(l.os="android",l.android=!0),(h||g||m)&&(l.os="ios",l.ios=!0),l}function bw(e={}){return Dp||(Dp=jP(e)),Dp}let Np;function RP(){const e=Ft(),t=bw();let n=!1;function a(){const f=e.navigator.userAgent.toLowerCase();return f.indexOf("safari")>=0&&f.indexOf("chrome")<0&&f.indexOf("android")<0}if(a()){const f=String(e.navigator.userAgent);if(f.includes("Version/")){const[d,h]=f.split("Version/")[1].split(" ")[0].split(".").map(m=>Number(m));n=d<16||d===16&&h<2}}const s=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(e.navigator.userAgent),l=a(),u=l||s&&t.ios;return{isSafari:n||l,needPerspectiveFix:n,need3dFix:u,isWebView:s}}function yw(){return Np||(Np=RP()),Np}function OP({swiper:e,on:t,emit:n}){const a=Ft();let s=null,l=null;const u=()=>{!e||e.destroyed||!e.initialized||(n("beforeResize"),n("resize"))},f=()=>{!e||e.destroyed||!e.initialized||(s=new ResizeObserver(m=>{l=a.requestAnimationFrame(()=>{const{width:g,height:v}=e;let x=g,w=v;m.forEach(({contentBoxSize:k,contentRect:T,target:C})=>{C&&C!==e.el||(x=T?T.width:(k[0]||k).inlineSize,w=T?T.height:(k[0]||k).blockSize)}),(x!==g||w!==v)&&u()})}),s.observe(e.el))},d=()=>{l&&a.cancelAnimationFrame(l),s&&s.unobserve&&e.el&&(s.unobserve(e.el),s=null)},h=()=>{!e||e.destroyed||!e.initialized||n("orientationchange")};t("init",()=>{if(e.params.resizeObserver&&typeof a.ResizeObserver<"u"){f();return}a.addEventListener("resize",u),a.addEventListener("orientationchange",h)}),t("destroy",()=>{d(),a.removeEventListener("resize",u),a.removeEventListener("orientationchange",h)})}function LP({swiper:e,extendParams:t,on:n,emit:a}){const s=[],l=Ft(),u=(h,m={})=>{const g=l.MutationObserver||l.WebkitMutationObserver,v=new g(x=>{if(e.__preventObserver__)return;if(x.length===1){a("observerUpdate",x[0]);return}const w=function(){a("observerUpdate",x[0])};l.requestAnimationFrame?l.requestAnimationFrame(w):l.setTimeout(w,0)});v.observe(h,{attributes:typeof m.attributes>"u"?!0:m.attributes,childList:e.isElement||(typeof m.childList>"u"?!0:m).childList,characterData:typeof m.characterData>"u"?!0:m.characterData}),s.push(v)},f=()=>{if(e.params.observer){if(e.params.observeParents){const h=_m(e.hostEl);for(let m=0;m<h.length;m+=1)u(h[m])}u(e.hostEl,{childList:e.params.observeSlideChildren}),u(e.wrapperEl,{attributes:!1})}},d=()=>{s.forEach(h=>{h.disconnect()}),s.splice(0,s.length)};t({observer:!1,observeParents:!1,observeSlideChildren:!1}),n("init",f),n("destroy",d)}var zP={on(e,t,n){const a=this;if(!a.eventsListeners||a.destroyed||typeof t!="function")return a;const s=n?"unshift":"push";return e.split(" ").forEach(l=>{a.eventsListeners[l]||(a.eventsListeners[l]=[]),a.eventsListeners[l][s](t)}),a},once(e,t,n){const a=this;if(!a.eventsListeners||a.destroyed||typeof t!="function")return a;function s(...l){a.off(e,s),s.__emitterProxy&&delete s.__emitterProxy,t.apply(a,l)}return s.__emitterProxy=t,a.on(e,s,n)},onAny(e,t){const n=this;if(!n.eventsListeners||n.destroyed||typeof e!="function")return n;const a=t?"unshift":"push";return n.eventsAnyListeners.indexOf(e)<0&&n.eventsAnyListeners[a](e),n},offAny(e){const t=this;if(!t.eventsListeners||t.destroyed||!t.eventsAnyListeners)return t;const n=t.eventsAnyListeners.indexOf(e);return n>=0&&t.eventsAnyListeners.splice(n,1),t},off(e,t){const n=this;return!n.eventsListeners||n.destroyed||!n.eventsListeners||e.split(" ").forEach(a=>{typeof t>"u"?n.eventsListeners[a]=[]:n.eventsListeners[a]&&n.eventsListeners[a].forEach((s,l)=>{(s===t||s.__emitterProxy&&s.__emitterProxy===t)&&n.eventsListeners[a].splice(l,1)})}),n},emit(...e){const t=this;if(!t.eventsListeners||t.destroyed||!t.eventsListeners)return t;let n,a,s;return typeof e[0]=="string"||Array.isArray(e[0])?(n=e[0],a=e.slice(1,e.length),s=t):(n=e[0].events,a=e[0].data,s=e[0].context||t),a.unshift(s),(Array.isArray(n)?n:n.split(" ")).forEach(u=>{t.eventsAnyListeners&&t.eventsAnyListeners.length&&t.eventsAnyListeners.forEach(f=>{f.apply(s,[u,...a])}),t.eventsListeners&&t.eventsListeners[u]&&t.eventsListeners[u].forEach(f=>{f.apply(s,a)})}),t}};function DP(){const e=this;let t,n;const a=e.el;typeof e.params.width<"u"&&e.params.width!==null?t=e.params.width:t=a.clientWidth,typeof e.params.height<"u"&&e.params.height!==null?n=e.params.height:n=a.clientHeight,!(t===0&&e.isHorizontal()||n===0&&e.isVertical())&&(t=t-parseInt(xa(a,"padding-left")||0,10)-parseInt(xa(a,"padding-right")||0,10),n=n-parseInt(xa(a,"padding-top")||0,10)-parseInt(xa(a,"padding-bottom")||0,10),Number.isNaN(t)&&(t=0),Number.isNaN(n)&&(n=0),Object.assign(e,{width:t,height:n,size:e.isHorizontal()?t:n}))}function NP(){const e=this;function t(F,$){return parseFloat(F.getPropertyValue(e.getDirectionLabel($))||0)}const n=e.params,{wrapperEl:a,slidesEl:s,rtlTranslate:l,wrongRTL:u}=e,f=e.virtual&&n.virtual.enabled,d=f?e.virtual.slides.length:e.slides.length,h=Pi(s,`.${e.params.slideClass}, swiper-slide`),m=f?e.virtual.slides.length:h.length;let g=[];const v=[],x=[];let w=n.slidesOffsetBefore;typeof w=="function"&&(w=n.slidesOffsetBefore.call(e));let k=n.slidesOffsetAfter;typeof k=="function"&&(k=n.slidesOffsetAfter.call(e));const T=e.snapGrid.length,C=e.slidesGrid.length,A=e.size-w-k;let j=n.spaceBetween,D=-w,R=0,_=0;if(typeof A>"u")return;typeof j=="string"&&j.indexOf("%")>=0?j=parseFloat(j.replace("%",""))/100*A:typeof j=="string"&&(j=parseFloat(j)),e.virtualSize=-j-w-k,h.forEach(F=>{l?F.style.marginLeft="":F.style.marginRight="",F.style.marginBottom="",F.style.marginTop=""}),n.centeredSlides&&n.cssMode&&(rs(a,"--swiper-centered-offset-before",""),rs(a,"--swiper-centered-offset-after","")),n.cssMode&&(rs(a,"--swiper-slides-offset-before",`${w}px`),rs(a,"--swiper-slides-offset-after",`${k}px`));const N=n.grid&&n.grid.rows>1&&e.grid;N?e.grid.initSlides(h):e.grid&&e.grid.unsetSlides();let L;const W=n.slidesPerView==="auto"&&n.breakpoints&&Object.keys(n.breakpoints).filter(F=>typeof n.breakpoints[F].slidesPerView<"u").length>0;for(let F=0;F<m;F+=1){L=0;const $=h[F];if(!($&&(N&&e.grid.updateSlide(F,$,h),xa($,"display")==="none"))){if(f&&n.slidesPerView==="auto")n.virtual.slidesPerViewAutoSlideSize&&(L=n.virtual.slidesPerViewAutoSlideSize),L&&$&&(n.roundLengths&&(L=Math.floor(L)),$.style[e.getDirectionLabel("width")]=`${L}px`);else if(n.slidesPerView==="auto"){W&&($.style[e.getDirectionLabel("width")]="");const X=getComputedStyle($),te=$.style.transform,U=$.style.webkitTransform;if(te&&($.style.transform="none"),U&&($.style.webkitTransform="none"),n.roundLengths)L=e.isHorizontal()?p4($,"width"):p4($,"height");else{const ee=t(X,"width"),O=t(X,"padding-left"),P=t(X,"padding-right"),B=t(X,"margin-left"),ne=t(X,"margin-right"),z=X.getPropertyValue("box-sizing");if(z&&z==="border-box")L=ee+B+ne;else{const{clientWidth:Z,offsetWidth:oe}=$;L=ee+O+P+B+ne+(oe-Z)}}te&&($.style.transform=te),U&&($.style.webkitTransform=U),n.roundLengths&&(L=Math.floor(L))}else L=(A-(n.slidesPerView-1)*j)/n.slidesPerView,n.roundLengths&&(L=Math.floor(L)),$&&($.style[e.getDirectionLabel("width")]=`${L}px`);$&&($.swiperSlideSize=L),x.push(L),n.centeredSlides?(D=D+L/2+R/2+j,R===0&&F!==0&&(D=D-A/2-j),F===0&&(D=D-A/2-j),Math.abs(D)<1/1e3&&(D=0),n.roundLengths&&(D=Math.floor(D)),_%n.slidesPerGroup===0&&g.push(D),v.push(D)):(n.roundLengths&&(D=Math.floor(D)),(_-Math.min(e.params.slidesPerGroupSkip,_))%e.params.slidesPerGroup===0&&g.push(D),v.push(D),D=D+L+j),e.virtualSize+=L+j,R=L,_+=1}}if(e.virtualSize=Math.max(e.virtualSize,A)+k,l&&u&&(n.effect==="slide"||n.effect==="coverflow")&&(a.style.width=`${e.virtualSize+j}px`),n.setWrapperSize&&(a.style[e.getDirectionLabel("width")]=`${e.virtualSize+j}px`),N&&e.grid.updateWrapperSize(L,g),!n.centeredSlides){const F=n.slidesPerView!=="auto"&&n.slidesPerView%1!==0,$=n.snapToSlideEdge&&!n.loop&&(n.slidesPerView==="auto"||F);let X=g.length;if($){let U;if(n.slidesPerView==="auto"){U=1;let ee=0;for(let O=x.length-1;O>=0&&(ee+=x[O]+(O<x.length-1?j:0),ee<=A);O-=1)U=x.length-O}else U=Math.floor(n.slidesPerView);X=Math.max(m-U,0)}const te=[];for(let U=0;U<g.length;U+=1){let ee=g[U];n.roundLengths&&(ee=Math.floor(ee)),$?U<=X&&te.push(ee):g[U]<=e.virtualSize-A&&te.push(ee)}g=te,Math.floor(e.virtualSize-A)-Math.floor(g[g.length-1])>1&&($||g.push(e.virtualSize-A))}if(f&&n.loop){const F=x[0]+j;if(n.slidesPerGroup>1){const $=Math.ceil((e.virtual.slidesBefore+e.virtual.slidesAfter)/n.slidesPerGroup),X=F*n.slidesPerGroup;for(let te=0;te<$;te+=1)g.push(g[g.length-1]+X)}for(let $=0;$<e.virtual.slidesBefore+e.virtual.slidesAfter;$+=1)n.slidesPerGroup===1&&g.push(g[g.length-1]+F),v.push(v[v.length-1]+F),e.virtualSize+=F}if(g.length===0&&(g=[0]),j!==0){const F=e.isHorizontal()&&l?"marginLeft":e.getDirectionLabel("marginRight");h.filter(($,X)=>!n.cssMode||n.loop?!0:X!==h.length-1).forEach($=>{$.style[F]=`${j}px`})}if(n.centeredSlides&&n.centeredSlidesBounds){let F=0;x.forEach(X=>{F+=X+(j||0)}),F-=j;const $=F>A?F-A:0;g=g.map(X=>X<=0?-w:X>$?$+k:X)}if(n.centerInsufficientSlides){let F=0;if(x.forEach($=>{F+=$+(j||0)}),F-=j,F<A){const $=(A-F)/2;g.forEach((X,te)=>{g[te]=X-$}),v.forEach((X,te)=>{v[te]=X+$})}}if(Object.assign(e,{slides:h,snapGrid:g,slidesGrid:v,slidesSizesGrid:x}),n.centeredSlides&&n.cssMode&&!n.centeredSlidesBounds){rs(a,"--swiper-centered-offset-before",`${-g[0]}px`),rs(a,"--swiper-centered-offset-after",`${e.size/2-x[x.length-1]/2}px`);const F=-e.snapGrid[0],$=-e.slidesGrid[0];e.snapGrid=e.snapGrid.map(X=>X+F),e.slidesGrid=e.slidesGrid.map(X=>X+$)}if(m!==d&&e.emit("slidesLengthChange"),g.length!==T&&(e.params.watchOverflow&&e.checkOverflow(),e.emit("snapGridLengthChange")),v.length!==C&&e.emit("slidesGridLengthChange"),n.watchSlidesProgress&&e.updateSlidesOffset(),e.emit("slidesUpdated"),!f&&!n.cssMode&&(n.effect==="slide"||n.effect==="fade")){const F=`${n.containerModifierClass}backface-hidden`,$=e.el.classList.contains(F);m<=n.maxBackfaceHiddenSlides?$||e.el.classList.add(F):$&&e.el.classList.remove(F)}}function VP(e){const t=this,n=[],a=t.virtual&&t.params.virtual.enabled;let s=0,l;typeof e=="number"?t.setTransition(e):e===!0&&t.setTransition(t.params.speed);const u=f=>a?t.slides[t.getSlideIndexByData(f)]:t.slides[f];if(t.params.slidesPerView!=="auto"&&t.params.slidesPerView>1)if(t.params.centeredSlides)(t.visibleSlides||[]).forEach(f=>{n.push(f)});else for(l=0;l<Math.ceil(t.params.slidesPerView);l+=1){const f=t.activeIndex+l;if(f>t.slides.length&&!a)break;n.push(u(f))}else n.push(u(t.activeIndex));for(l=0;l<n.length;l+=1)if(typeof n[l]<"u"){const f=n[l].offsetHeight;s=f>s?f:s}(s||s===0)&&(t.wrapperEl.style.height=`${s}px`)}function _P(){const e=this,t=e.slides,n=e.isElement?e.isHorizontal()?e.wrapperEl.offsetLeft:e.wrapperEl.offsetTop:0;for(let a=0;a<t.length;a+=1)t[a].swiperSlideOffset=(e.isHorizontal()?t[a].offsetLeft:t[a].offsetTop)-n-e.cssOverflowAdjustment()}const m4=(e,t,n)=>{t&&!e.classList.contains(n)?e.classList.add(n):!t&&e.classList.contains(n)&&e.classList.remove(n)};function PP(e=this&&this.translate||0){const t=this,n=t.params,{slides:a,rtlTranslate:s,snapGrid:l}=t;if(a.length===0)return;typeof a[0].swiperSlideOffset>"u"&&t.updateSlidesOffset();let u=-e;s&&(u=e),t.visibleSlidesIndexes=[],t.visibleSlides=[];let f=n.spaceBetween;typeof f=="string"&&f.indexOf("%")>=0?f=parseFloat(f.replace("%",""))/100*t.size:typeof f=="string"&&(f=parseFloat(f));for(let d=0;d<a.length;d+=1){const h=a[d];let m=h.swiperSlideOffset;n.cssMode&&n.centeredSlides&&(m-=a[0].swiperSlideOffset);const g=(u+(n.centeredSlides?t.minTranslate():0)-m)/(h.swiperSlideSize+f),v=(u-l[0]+(n.centeredSlides?t.minTranslate():0)-m)/(h.swiperSlideSize+f),x=-(u-m),w=x+t.slidesSizesGrid[d],k=x>=0&&x<=t.size-t.slidesSizesGrid[d],T=x>=0&&x<t.size-1||w>1&&w<=t.size||x<=0&&w>=t.size;T&&(t.visibleSlides.push(h),t.visibleSlidesIndexes.push(d)),m4(h,T,n.slideVisibleClass),m4(h,k,n.slideFullyVisibleClass),h.progress=s?-g:g,h.originalProgress=s?-v:v}}function BP(e){const t=this;if(typeof e>"u"){const m=t.rtlTranslate?-1:1;e=t&&t.translate&&t.translate*m||0}const n=t.params,a=t.maxTranslate()-t.minTranslate();let{progress:s,isBeginning:l,isEnd:u,progressLoop:f}=t;const d=l,h=u;if(a===0)s=0,l=!0,u=!0;else{s=(e-t.minTranslate())/a;const m=Math.abs(e-t.minTranslate())<1,g=Math.abs(e-t.maxTranslate())<1;l=m||s<=0,u=g||s>=1,m&&(s=0),g&&(s=1)}if(n.loop){const m=t.getSlideIndexByData(0),g=t.getSlideIndexByData(t.slides.length-1),v=t.slidesGrid[m],x=t.slidesGrid[g],w=t.slidesGrid[t.slidesGrid.length-1],k=Math.abs(e);k>=v?f=(k-v)/w:f=(k+w-x)/w,f>1&&(f-=1)}Object.assign(t,{progress:s,progressLoop:f,isBeginning:l,isEnd:u}),(n.watchSlidesProgress||n.centeredSlides&&n.autoHeight)&&t.updateSlidesProgress(e),l&&!d&&t.emit("reachBeginning toEdge"),u&&!h&&t.emit("reachEnd toEdge"),(d&&!l||h&&!u)&&t.emit("fromEdge"),t.emit("progress",s)}const Vp=(e,t,n)=>{t&&!e.classList.contains(n)?e.classList.add(n):!t&&e.classList.contains(n)&&e.classList.remove(n)};function IP(){const e=this,{slides:t,params:n,slidesEl:a,activeIndex:s}=e,l=e.virtual&&n.virtual.enabled,u=e.grid&&n.grid&&n.grid.rows>1,f=g=>Pi(a,`.${n.slideClass}${g}, swiper-slide${g}`)[0];let d,h,m;if(l)if(n.loop){let g=s-e.virtual.slidesBefore;g<0&&(g=e.virtual.slides.length+g),g>=e.virtual.slides.length&&(g-=e.virtual.slides.length),d=f(`[data-swiper-slide-index="${g}"]`)}else d=f(`[data-swiper-slide-index="${s}"]`);else u?(d=t.find(g=>g.column===s),m=t.find(g=>g.column===s+1),h=t.find(g=>g.column===s-1)):d=t[s];d&&(u||(m=AP(d,`.${n.slideClass}, swiper-slide`)[0],n.loop&&!m&&(m=t[0]),h=TP(d,`.${n.slideClass}, swiper-slide`)[0],n.loop&&!h===0&&(h=t[t.length-1]))),t.forEach(g=>{Vp(g,g===d,n.slideActiveClass),Vp(g,g===m,n.slideNextClass),Vp(g,g===h,n.slidePrevClass)}),e.emitSlidesClasses()}const Cu=(e,t)=>{if(!e||e.destroyed||!e.params)return;const n=()=>e.isElement?"swiper-slide":`.${e.params.slideClass}`,a=t.closest(n());if(a){let s=a.querySelector(`.${e.params.lazyPreloaderClass}`);!s&&e.isElement&&(a.shadowRoot?s=a.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`):requestAnimationFrame(()=>{a.shadowRoot&&(s=a.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`),s&&!s.lazyPreloaderManaged&&s.remove())})),s&&!s.lazyPreloaderManaged&&s.remove()}},_p=(e,t)=>{if(!e.slides[t])return;const n=e.slides[t].querySelector('[loading="lazy"]');n&&n.removeAttribute("loading")},Bm=e=>{if(!e||e.destroyed||!e.params)return;let t=e.params.lazyPreloadPrevNext;const n=e.slides.length;if(!n||!t||t<0)return;t=Math.min(t,n);const a=e.params.slidesPerView==="auto"?e.slidesPerViewDynamic():Math.ceil(e.params.slidesPerView),s=e.activeIndex;if(e.params.grid&&e.params.grid.rows>1){const u=s,f=[u-t];f.push(...Array.from({length:t}).map((d,h)=>u+a+h)),e.slides.forEach((d,h)=>{f.includes(d.column)&&_p(e,h)});return}const l=s+a-1;if(e.params.rewind||e.params.loop)for(let u=s-t;u<=l+t;u+=1){const f=(u%n+n)%n;(f<s||f>l)&&_p(e,f)}else for(let u=Math.max(s-t,0);u<=Math.min(l+t,n-1);u+=1)u!==s&&(u>l||u<s)&&_p(e,u)};function $P(e){const{slidesGrid:t,params:n}=e,a=e.rtlTranslate?e.translate:-e.translate;let s;for(let l=0;l<t.length;l+=1)typeof t[l+1]<"u"?a>=t[l]&&a<t[l+1]-(t[l+1]-t[l])/2?s=l:a>=t[l]&&a<t[l+1]&&(s=l+1):a>=t[l]&&(s=l);return n.normalizeSlideIndex&&(s<0||typeof s>"u")&&(s=0),s}function UP(e){const t=this,n=t.rtlTranslate?t.translate:-t.translate,{snapGrid:a,params:s,activeIndex:l,realIndex:u,snapIndex:f}=t;let d=e,h;const m=x=>{let w=x-t.virtual.slidesBefore;return w<0&&(w=t.virtual.slides.length+w),w>=t.virtual.slides.length&&(w-=t.virtual.slides.length),w};if(typeof d>"u"&&(d=$P(t)),a.indexOf(n)>=0)h=a.indexOf(n);else{const x=Math.min(s.slidesPerGroupSkip,d);h=x+Math.floor((d-x)/s.slidesPerGroup)}if(h>=a.length&&(h=a.length-1),d===l&&!t.params.loop){h!==f&&(t.snapIndex=h,t.emit("snapIndexChange"));return}if(d===l&&t.params.loop&&t.virtual&&t.params.virtual.enabled){t.realIndex=m(d);return}const g=t.grid&&s.grid&&s.grid.rows>1;let v;if(t.virtual&&s.virtual.enabled)s.loop?v=m(d):v=d;else if(g){const x=t.slides.find(k=>k.column===d);let w=parseInt(x.getAttribute("data-swiper-slide-index"),10);Number.isNaN(w)&&(w=Math.max(t.slides.indexOf(x),0)),v=Math.floor(w/s.grid.rows)}else if(t.slides[d]){const x=t.slides[d].getAttribute("data-swiper-slide-index");x?v=parseInt(x,10):v=d}else v=d;Object.assign(t,{previousSnapIndex:f,snapIndex:h,previousRealIndex:u,realIndex:v,previousIndex:l,activeIndex:d}),t.initialized&&Bm(t),t.emit("activeIndexChange"),t.emit("snapIndexChange"),(t.initialized||t.params.runCallbacksOnInit)&&(u!==v&&t.emit("realIndexChange"),t.emit("slideChange"))}function HP(e,t){const n=this,a=n.params;let s=e.closest(`.${a.slideClass}, swiper-slide`);!s&&n.isElement&&t&&t.length>1&&t.includes(e)&&[...t.slice(t.indexOf(e)+1,t.length)].forEach(f=>{!s&&f.matches&&f.matches(`.${a.slideClass}, swiper-slide`)&&(s=f)});let l=!1,u;if(s){for(let f=0;f<n.slides.length;f+=1)if(n.slides[f]===s){l=!0,u=f;break}}if(s&&l)n.clickedSlide=s,n.virtual&&n.params.virtual.enabled?n.clickedIndex=parseInt(s.getAttribute("data-swiper-slide-index"),10):n.clickedIndex=u;else{n.clickedSlide=void 0,n.clickedIndex=void 0;return}a.slideToClickedSlide&&n.clickedIndex!==void 0&&n.clickedIndex!==n.activeIndex&&n.slideToClickedSlide()}var FP={updateSize:DP,updateSlides:NP,updateAutoHeight:VP,updateSlidesOffset:_P,updateSlidesProgress:PP,updateProgress:BP,updateSlidesClasses:IP,updateActiveIndex:UP,updateClickedSlide:HP};function qP(e=this.isHorizontal()?"x":"y"){const t=this,{params:n,rtlTranslate:a,translate:s,wrapperEl:l}=t;if(n.virtualTranslate)return a?-s:s;if(n.cssMode)return s;let u=xP(l,e);return u+=t.cssOverflowAdjustment(),a&&(u=-u),u||0}function GP(e,t){const n=this,{rtlTranslate:a,params:s,wrapperEl:l,progress:u}=n;let f=0,d=0;const h=0;n.isHorizontal()?f=a?-e:e:d=e,s.roundLengths&&(f=Math.floor(f),d=Math.floor(d)),n.previousTranslate=n.translate,n.translate=n.isHorizontal()?f:d,s.cssMode?l[n.isHorizontal()?"scrollLeft":"scrollTop"]=n.isHorizontal()?-f:-d:s.virtualTranslate||(n.isHorizontal()?f-=n.cssOverflowAdjustment():d-=n.cssOverflowAdjustment(),l.style.transform=`translate3d(${f}px, ${d}px, ${h}px)`);let m;const g=n.maxTranslate()-n.minTranslate();g===0?m=0:m=(e-n.minTranslate())/g,m!==u&&n.updateProgress(e),n.emit("setTranslate",n.translate,t)}function WP(){return-this.snapGrid[0]}function KP(){return-this.snapGrid[this.snapGrid.length-1]}function YP(e=0,t=this.params.speed,n=!0,a=!0,s){const l=this,{params:u,wrapperEl:f}=l;if(l.animating&&u.preventInteractionOnTransition)return!1;const d=l.minTranslate(),h=l.maxTranslate();let m;if(a&&e>d?m=d:a&&e<h?m=h:m=e,l.updateProgress(m),u.cssMode){const g=l.isHorizontal();if(t===0)f[g?"scrollLeft":"scrollTop"]=-m;else{if(!l.support.smoothScroll)return pw({swiper:l,targetPosition:-m,side:g?"left":"top"}),!0;f.scrollTo({[g?"left":"top"]:-m,behavior:"smooth"})}return!0}return t===0?(l.setTransition(0),l.setTranslate(m),n&&(l.emit("beforeTransitionStart",t,s),l.emit("transitionEnd"))):(l.setTransition(t),l.setTranslate(m),n&&(l.emit("beforeTransitionStart",t,s),l.emit("transitionStart")),l.animating||(l.animating=!0,l.onTranslateToWrapperTransitionEnd||(l.onTranslateToWrapperTransitionEnd=function(v){!l||l.destroyed||v.target===this&&(l.wrapperEl.removeEventListener("transitionend",l.onTranslateToWrapperTransitionEnd),l.onTranslateToWrapperTransitionEnd=null,delete l.onTranslateToWrapperTransitionEnd,l.animating=!1,n&&l.emit("transitionEnd"))}),l.wrapperEl.addEventListener("transitionend",l.onTranslateToWrapperTransitionEnd))),!0}var XP={getTranslate:qP,setTranslate:GP,minTranslate:WP,maxTranslate:KP,translateTo:YP};function ZP(e,t){const n=this;n.params.cssMode||(n.wrapperEl.style.transitionDuration=`${e}ms`,n.wrapperEl.style.transitionDelay=e===0?"0ms":""),n.emit("setTransition",e,t)}function vw({swiper:e,runCallbacks:t,direction:n,step:a}){const{activeIndex:s,previousIndex:l}=e;let u=n;u||(s>l?u="next":s<l?u="prev":u="reset"),e.emit(`transition${a}`),t&&u==="reset"?e.emit(`slideResetTransition${a}`):t&&s!==l&&(e.emit(`slideChangeTransition${a}`),u==="next"?e.emit(`slideNextTransition${a}`):e.emit(`slidePrevTransition${a}`))}function QP(e=!0,t){const n=this,{params:a}=n;a.cssMode||(a.autoHeight&&n.updateAutoHeight(),vw({swiper:n,runCallbacks:e,direction:t,step:"Start"}))}function JP(e=!0,t){const n=this,{params:a}=n;n.animating=!1,!a.cssMode&&(n.setTransition(0),vw({swiper:n,runCallbacks:e,direction:t,step:"End"}))}var eB={setTransition:ZP,transitionStart:QP,transitionEnd:JP};function tB(e=0,t,n=!0,a,s){typeof e=="string"&&(e=parseInt(e,10));const l=this;let u=e;u<0&&(u=0);const{params:f,snapGrid:d,slidesGrid:h,previousIndex:m,activeIndex:g,rtlTranslate:v,wrapperEl:x,enabled:w}=l;if(!w&&!a&&!s||l.destroyed||l.animating&&f.preventInteractionOnTransition)return!1;typeof t>"u"&&(t=l.params.speed);const k=Math.min(l.params.slidesPerGroupSkip,u);let T=k+Math.floor((u-k)/l.params.slidesPerGroup);T>=d.length&&(T=d.length-1);const C=-d[T];if(f.normalizeSlideIndex)for(let N=0;N<h.length;N+=1){const L=-Math.floor(C*100),W=Math.floor(h[N]*100),F=Math.floor(h[N+1]*100);typeof h[N+1]<"u"?L>=W&&L<F-(F-W)/2?u=N:L>=W&&L<F&&(u=N+1):L>=W&&(u=N)}if(l.initialized&&u!==g&&(!l.allowSlideNext&&(v?C>l.translate&&C>l.minTranslate():C<l.translate&&C<l.minTranslate())||!l.allowSlidePrev&&C>l.translate&&C>l.maxTranslate()&&(g||0)!==u))return!1;u!==(m||0)&&n&&l.emit("beforeSlideChangeStart"),l.updateProgress(C);let A;u>g?A="next":u<g?A="prev":A="reset";const j=l.virtual&&l.params.virtual.enabled;if(!(j&&s)&&(v&&-C===l.translate||!v&&C===l.translate))return l.updateActiveIndex(u),f.autoHeight&&l.updateAutoHeight(),l.updateSlidesClasses(),f.effect!=="slide"&&l.setTranslate(C),A!=="reset"&&(l.transitionStart(n,A),l.transitionEnd(n,A)),!1;if(f.cssMode){const N=l.isHorizontal(),L=v?C:-C;if(t===0)j&&(l.wrapperEl.style.scrollSnapType="none",l._immediateVirtual=!0),j&&!l._cssModeVirtualInitialSet&&l.params.initialSlide>0?(l._cssModeVirtualInitialSet=!0,requestAnimationFrame(()=>{x[N?"scrollLeft":"scrollTop"]=L})):x[N?"scrollLeft":"scrollTop"]=L,j&&requestAnimationFrame(()=>{l.wrapperEl.style.scrollSnapType="",l._immediateVirtual=!1});else{if(!l.support.smoothScroll)return pw({swiper:l,targetPosition:L,side:N?"left":"top"}),!0;x.scrollTo({[N?"left":"top"]:L,behavior:"smooth"})}return!0}const _=yw().isSafari;return j&&!s&&_&&l.isElement&&l.virtual.update(!1,!1,u),l.setTransition(t),l.setTranslate(C),l.updateActiveIndex(u),l.updateSlidesClasses(),l.emit("beforeTransitionStart",t,a),l.transitionStart(n,A),t===0?l.transitionEnd(n,A):l.animating||(l.animating=!0,l.onSlideToWrapperTransitionEnd||(l.onSlideToWrapperTransitionEnd=function(L){!l||l.destroyed||L.target===this&&(l.wrapperEl.removeEventListener("transitionend",l.onSlideToWrapperTransitionEnd),l.onSlideToWrapperTransitionEnd=null,delete l.onSlideToWrapperTransitionEnd,l.transitionEnd(n,A))}),l.wrapperEl.addEventListener("transitionend",l.onSlideToWrapperTransitionEnd)),!0}function nB(e=0,t,n=!0,a){typeof e=="string"&&(e=parseInt(e,10));const s=this;if(s.destroyed)return;typeof t>"u"&&(t=s.params.speed);const l=s.grid&&s.params.grid&&s.params.grid.rows>1;let u=e;if(s.params.loop)if(s.virtual&&s.params.virtual.enabled)u=u+s.virtual.slidesBefore;else{let f;if(l){const k=u*s.params.grid.rows;f=s.slides.find(T=>T.getAttribute("data-swiper-slide-index")*1===k).column}else f=s.getSlideIndexByData(u);const d=l?Math.ceil(s.slides.length/s.params.grid.rows):s.slides.length,{centeredSlides:h,slidesOffsetBefore:m,slidesOffsetAfter:g}=s.params,v=h||!!m||!!g;let x=s.params.slidesPerView;x==="auto"?x=s.slidesPerViewDynamic():(x=Math.ceil(parseFloat(s.params.slidesPerView,10)),v&&x%2===0&&(x=x+1));let w=d-f<x;if(v&&(w=w||f<Math.ceil(x/2)),a&&v&&s.params.slidesPerView!=="auto"&&!l&&(w=!1),w){const k=v?f<s.activeIndex?"prev":"next":f-s.activeIndex-1<s.params.slidesPerView?"next":"prev";s.loopFix({direction:k,slideTo:!0,activeSlideIndex:k==="next"?f+1:f-d+1,slideRealIndex:k==="next"?s.realIndex:void 0})}if(l){const k=u*s.params.grid.rows;u=s.slides.find(T=>T.getAttribute("data-swiper-slide-index")*1===k).column}else u=s.getSlideIndexByData(u)}return requestAnimationFrame(()=>{s.slideTo(u,t,n,a)}),s}function iB(e,t=!0,n){const a=this,{enabled:s,params:l,animating:u}=a;if(!s||a.destroyed)return a;typeof e>"u"&&(e=a.params.speed);let f=l.slidesPerGroup;l.slidesPerView==="auto"&&l.slidesPerGroup===1&&l.slidesPerGroupAuto&&(f=Math.max(a.slidesPerViewDynamic("current",!0),1));const d=a.activeIndex<l.slidesPerGroupSkip?1:f,h=a.virtual&&l.virtual.enabled;if(l.loop){if(u&&!h&&l.loopPreventsSliding)return!1;if(a.loopFix({direction:"next"}),a._clientLeft=a.wrapperEl.clientLeft,a.activeIndex===a.slides.length-1&&l.cssMode)return requestAnimationFrame(()=>{a.slideTo(a.activeIndex+d,e,t,n)}),!0}return l.rewind&&a.isEnd?a.slideTo(0,e,t,n):a.slideTo(a.activeIndex+d,e,t,n)}function aB(e,t=!0,n){const a=this,{params:s,snapGrid:l,slidesGrid:u,rtlTranslate:f,enabled:d,animating:h}=a;if(!d||a.destroyed)return a;typeof e>"u"&&(e=a.params.speed);const m=a.virtual&&s.virtual.enabled;if(s.loop){if(h&&!m&&s.loopPreventsSliding)return!1;a.loopFix({direction:"prev"}),a._clientLeft=a.wrapperEl.clientLeft}const g=f?a.translate:-a.translate;function v(A){return A<0?-Math.floor(Math.abs(A)):Math.floor(A)}const x=v(g),w=l.map(A=>v(A)),k=s.freeMode&&s.freeMode.enabled;let T=l[w.indexOf(x)-1];if(typeof T>"u"&&(s.cssMode||k)){let A;l.forEach((j,D)=>{x>=j&&(A=D)}),typeof A<"u"&&(T=k?l[A]:l[A>0?A-1:A])}let C=0;if(typeof T<"u"&&(C=u.indexOf(T),C<0&&(C=a.activeIndex-1),s.slidesPerView==="auto"&&s.slidesPerGroup===1&&s.slidesPerGroupAuto&&(C=C-a.slidesPerViewDynamic("previous",!0)+1,C=Math.max(C,0))),s.rewind&&a.isBeginning){const A=a.params.virtual&&a.params.virtual.enabled&&a.virtual?a.virtual.slides.length-1:a.slides.length-1;return a.slideTo(A,e,t,n)}else if(s.loop&&a.activeIndex===0&&s.cssMode)return requestAnimationFrame(()=>{a.slideTo(C,e,t,n)}),!0;return a.slideTo(C,e,t,n)}function rB(e,t=!0,n){const a=this;if(!a.destroyed)return typeof e>"u"&&(e=a.params.speed),a.slideTo(a.activeIndex,e,t,n)}function sB(e,t=!0,n,a=.5){const s=this;if(s.destroyed)return;typeof e>"u"&&(e=s.params.speed);let l=s.activeIndex;const u=Math.min(s.params.slidesPerGroupSkip,l),f=u+Math.floor((l-u)/s.params.slidesPerGroup),d=s.rtlTranslate?s.translate:-s.translate;if(d>=s.snapGrid[f]){const h=s.snapGrid[f],m=s.snapGrid[f+1];d-h>(m-h)*a&&(l+=s.params.slidesPerGroup)}else{const h=s.snapGrid[f-1],m=s.snapGrid[f];d-h<=(m-h)*a&&(l-=s.params.slidesPerGroup)}return l=Math.max(l,0),l=Math.min(l,s.slidesGrid.length-1),s.slideTo(l,e,t,n)}function oB(){const e=this;if(e.destroyed)return;const{params:t,slidesEl:n}=e,a=t.slidesPerView==="auto"?e.slidesPerViewDynamic():t.slidesPerView;let s=e.getSlideIndexWhenGrid(e.clickedIndex),l;const u=e.isElement?"swiper-slide":`.${t.slideClass}`,f=e.grid&&e.params.grid&&e.params.grid.rows>1;if(t.loop){if(e.animating)return;l=parseInt(e.clickedSlide.getAttribute("data-swiper-slide-index"),10),t.centeredSlides?e.slideToLoop(l):s>(f?(e.slides.length-a)/2-(e.params.grid.rows-1):e.slides.length-a)?(e.loopFix(),s=e.getSlideIndex(Pi(n,`${u}[data-swiper-slide-index="${l}"]`)[0]),hw(()=>{e.slideTo(s)})):e.slideTo(s)}else e.slideTo(s)}var lB={slideTo:tB,slideToLoop:nB,slideNext:iB,slidePrev:aB,slideReset:rB,slideToClosest:sB,slideToClickedSlide:oB};function cB(e,t){const n=this,{params:a,slidesEl:s}=n;if(!a.loop||n.virtual&&n.params.virtual.enabled)return;const l=()=>{Pi(s,`.${a.slideClass}, swiper-slide`).forEach((w,k)=>{w.setAttribute("data-swiper-slide-index",k)})},u=()=>{const x=Pi(s,`.${a.slideBlankClass}`);x.forEach(w=>{w.remove()}),x.length>0&&(n.recalcSlides(),n.updateSlides())},f=n.grid&&a.grid&&a.grid.rows>1;a.loopAddBlankSlides&&(a.slidesPerGroup>1||f)&&u();const d=a.slidesPerGroup*(f?a.grid.rows:1),h=n.slides.length%d!==0,m=f&&n.slides.length%a.grid.rows!==0,g=x=>{for(let w=0;w<x;w+=1){const k=n.isElement?Zu("swiper-slide",[a.slideBlankClass]):Zu("div",[a.slideClass,a.slideBlankClass]);n.slidesEl.append(k)}};if(h){if(a.loopAddBlankSlides){const x=d-n.slides.length%d;g(x),n.recalcSlides(),n.updateSlides()}else Xu("Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");l()}else if(m){if(a.loopAddBlankSlides){const x=a.grid.rows-n.slides.length%a.grid.rows;g(x),n.recalcSlides(),n.updateSlides()}else Xu("Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");l()}else l();const v=a.centeredSlides||!!a.slidesOffsetBefore||!!a.slidesOffsetAfter;n.loopFix({slideRealIndex:e,direction:v?void 0:"next",initial:t})}function uB({slideRealIndex:e,slideTo:t=!0,direction:n,setTranslate:a,activeSlideIndex:s,initial:l,byController:u,byMousewheel:f}={}){const d=this;if(!d.params.loop)return;d.emit("beforeLoopFix");const{slides:h,allowSlidePrev:m,allowSlideNext:g,slidesEl:v,params:x}=d,{centeredSlides:w,slidesOffsetBefore:k,slidesOffsetAfter:T,initialSlide:C}=x,A=w||!!k||!!T;if(d.allowSlidePrev=!0,d.allowSlideNext=!0,d.virtual&&x.virtual.enabled){t&&(!A&&d.snapIndex===0?d.slideTo(d.virtual.slides.length,0,!1,!0):A&&d.snapIndex<x.slidesPerView?d.slideTo(d.virtual.slides.length+d.snapIndex,0,!1,!0):d.snapIndex===d.snapGrid.length-1&&d.slideTo(d.virtual.slidesBefore,0,!1,!0)),d.allowSlidePrev=m,d.allowSlideNext=g,d.emit("loopFix");return}let j=x.slidesPerView;j==="auto"?j=d.slidesPerViewDynamic():(j=Math.ceil(parseFloat(x.slidesPerView,10)),A&&j%2===0&&(j=j+1));const D=x.slidesPerGroupAuto?j:x.slidesPerGroup;let R=A?Math.max(D,Math.ceil(j/2)):D;R%D!==0&&(R+=D-R%D),R+=x.loopAdditionalSlides,d.loopedSlides=R;const _=d.grid&&x.grid&&x.grid.rows>1;h.length<j+R||d.params.effect==="cards"&&h.length<j+R*2?Xu("Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled or not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters"):_&&x.grid.fill==="row"&&Xu("Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`");const N=[],L=[],W=_?Math.ceil(h.length/x.grid.rows):h.length,F=l&&W-C<j&&!A;let $=F?C:d.activeIndex;typeof s>"u"?s=d.getSlideIndex(h.find(B=>B.classList.contains(x.slideActiveClass))):$=s;const X=n==="next"||!n,te=n==="prev"||!n;let U=0,ee=0;const P=(_?h[s].column:s)+(A&&typeof a>"u"?-j/2+.5:0);if(P<R){U=Math.max(R-P,D);for(let B=0;B<R-P;B+=1){const ne=B-Math.floor(B/W)*W;if(_){const z=W-ne-1;for(let Z=h.length-1;Z>=0;Z-=1)h[Z].column===z&&N.push(Z)}else N.push(W-ne-1)}}else if(P+j>W-R){ee=Math.max(P-(W-R*2),D),F&&(ee=Math.max(ee,j-W+C+1));for(let B=0;B<ee;B+=1){const ne=B-Math.floor(B/W)*W;_?h.forEach((z,Z)=>{z.column===ne&&L.push(Z)}):L.push(ne)}}if(d.__preventObserver__=!0,requestAnimationFrame(()=>{d.__preventObserver__=!1}),d.params.effect==="cards"&&h.length<j+R*2&&(L.includes(s)&&L.splice(L.indexOf(s),1),N.includes(s)&&N.splice(N.indexOf(s),1)),te&&N.forEach(B=>{h[B].swiperLoopMoveDOM=!0,v.prepend(h[B]),h[B].swiperLoopMoveDOM=!1}),X&&L.forEach(B=>{h[B].swiperLoopMoveDOM=!0,v.append(h[B]),h[B].swiperLoopMoveDOM=!1}),d.recalcSlides(),x.slidesPerView==="auto"?d.updateSlides():_&&(N.length>0&&te||L.length>0&&X)&&d.slides.forEach((B,ne)=>{d.grid.updateSlide(ne,B,d.slides)}),x.watchSlidesProgress&&d.updateSlidesOffset(),t){if(N.length>0&&te){if(typeof e>"u"){const B=d.slidesGrid[$],z=d.slidesGrid[$+U]-B;f?d.setTranslate(d.translate-z):(d.slideTo($+Math.ceil(U),0,!1,!0),a&&(d.touchEventsData.startTranslate=d.touchEventsData.startTranslate-z,d.touchEventsData.currentTranslate=d.touchEventsData.currentTranslate-z))}else if(a){const B=_?N.length/x.grid.rows:N.length;d.slideTo(d.activeIndex+B,0,!1,!0),d.touchEventsData.currentTranslate=d.translate}}else if(L.length>0&&X)if(typeof e>"u"){const B=d.slidesGrid[$],z=d.slidesGrid[$-ee]-B;f?d.setTranslate(d.translate-z):(d.slideTo($-ee,0,!1,!0),a&&(d.touchEventsData.startTranslate=d.touchEventsData.startTranslate-z,d.touchEventsData.currentTranslate=d.touchEventsData.currentTranslate-z))}else{const B=_?L.length/x.grid.rows:L.length;d.slideTo(d.activeIndex-B,0,!1,!0)}}if(d.allowSlidePrev=m,d.allowSlideNext=g,d.controller&&d.controller.control&&!u){const B={slideRealIndex:e,direction:n,setTranslate:a,activeSlideIndex:s,byController:!0};Array.isArray(d.controller.control)?d.controller.control.forEach(ne=>{!ne.destroyed&&ne.params.loop&&ne.loopFix({...B,slideTo:ne.params.slidesPerView===x.slidesPerView?t:!1})}):d.controller.control instanceof d.constructor&&d.controller.control.params.loop&&d.controller.control.loopFix({...B,slideTo:d.controller.control.params.slidesPerView===x.slidesPerView?t:!1})}d.emit("loopFix")}function dB(){const e=this,{params:t,slidesEl:n}=e;if(!t.loop||!n||e.virtual&&e.params.virtual.enabled)return;e.recalcSlides();const a=[];e.slides.forEach(s=>{const l=typeof s.swiperSlideIndex>"u"?s.getAttribute("data-swiper-slide-index")*1:s.swiperSlideIndex;a[l]=s}),e.slides.forEach(s=>{s.removeAttribute("data-swiper-slide-index")}),a.forEach(s=>{n.append(s)}),e.recalcSlides(),e.slideTo(e.realIndex,0)}var fB={loopCreate:cB,loopFix:uB,loopDestroy:dB};function hB(e){const t=this;if(!t.params.simulateTouch||t.params.watchOverflow&&t.isLocked||t.params.cssMode)return;const n=t.params.touchEventsTarget==="container"?t.el:t.wrapperEl;t.isElement&&(t.__preventObserver__=!0),n.style.cursor="move",n.style.cursor=e?"grabbing":"grab",t.isElement&&requestAnimationFrame(()=>{t.__preventObserver__=!1})}function pB(){const e=this;e.params.watchOverflow&&e.isLocked||e.params.cssMode||(e.isElement&&(e.__preventObserver__=!0),e[e.params.touchEventsTarget==="container"?"el":"wrapperEl"].style.cursor="",e.isElement&&requestAnimationFrame(()=>{e.__preventObserver__=!1}))}var mB={setGrabCursor:hB,unsetGrabCursor:pB};function gB(e,t=this){function n(a){if(!a||a===cn()||a===Ft())return null;a.assignedSlot&&(a=a.assignedSlot);const s=a.closest(e);return!s&&!a.getRootNode?null:s||n(a.getRootNode().host)}return n(t)}function g4(e,t,n){const a=Ft(),{params:s}=e,l=s.edgeSwipeDetection,u=s.edgeSwipeThreshold;return l&&(n<=u||n>=a.innerWidth-u)?l==="prevent"?(t.preventDefault(),!0):!1:!0}function bB(e){const t=this,n=cn();let a=e;a.originalEvent&&(a=a.originalEvent);const s=t.touchEventsData;if(a.type==="pointerdown"){if(s.pointerId!==null&&s.pointerId!==a.pointerId)return;s.pointerId=a.pointerId}else a.type==="touchstart"&&a.targetTouches.length===1&&(s.touchId=a.targetTouches[0].identifier);if(a.type==="touchstart"){g4(t,a,a.targetTouches[0].pageX);return}const{params:l,touches:u,enabled:f}=t;if(!f||!l.simulateTouch&&a.pointerType==="mouse"||t.animating&&l.preventInteractionOnTransition)return;!t.animating&&l.cssMode&&l.loop&&t.loopFix();let d=a.target;if(l.touchEventsTarget==="wrapper"&&!kP(d,t.wrapperEl)||"which"in a&&a.which===3||"button"in a&&a.button>0||s.isTouched&&s.isMoved)return;const h=!!l.noSwipingClass&&l.noSwipingClass!=="",m=a.composedPath?a.composedPath():a.path;h&&a.target&&a.target.shadowRoot&&m&&(d=m[0]);const g=l.noSwipingSelector?l.noSwipingSelector:`.${l.noSwipingClass}`,v=!!(a.target&&a.target.shadowRoot);if(l.noSwiping&&(v?gB(g,d):d.closest(g))){t.allowClick=!0;return}if(l.swipeHandler&&!d.closest(l.swipeHandler))return;u.currentX=a.pageX,u.currentY=a.pageY;const x=u.currentX,w=u.currentY;if(!g4(t,a,x))return;Object.assign(s,{isTouched:!0,isMoved:!1,allowTouchCallbacks:!0,isScrolling:void 0,startMoving:void 0}),u.startX=x,u.startY=w,s.touchStartTime=Yu(),t.allowClick=!0,t.updateSize(),t.swipeDirection=void 0,l.threshold>0&&(s.allowThresholdMove=!1);let k=!0;d.matches(s.focusableElements)&&(k=!1,d.nodeName==="SELECT"&&(s.isTouched=!1)),n.activeElement&&n.activeElement.matches(s.focusableElements)&&n.activeElement!==d&&(a.pointerType==="mouse"||a.pointerType!=="mouse"&&!d.matches(s.focusableElements))&&n.activeElement.blur();const T=k&&t.allowTouchMove&&l.touchStartPreventDefault;(l.touchStartForcePreventDefault||T)&&!d.isContentEditable&&a.preventDefault(),l.freeMode&&l.freeMode.enabled&&t.freeMode&&t.animating&&!l.cssMode&&t.freeMode.onTouchStart(),t.emit("touchStart",a)}function yB(e){const t=cn(),n=this,a=n.touchEventsData,{params:s,touches:l,rtlTranslate:u,enabled:f}=n;if(!f||!s.simulateTouch&&e.pointerType==="mouse")return;let d=e;if(d.originalEvent&&(d=d.originalEvent),d.type==="pointermove"&&(a.touchId!==null||d.pointerId!==a.pointerId))return;let h;if(d.type==="touchmove"){if(h=[...d.changedTouches].find(R=>R.identifier===a.touchId),!h||h.identifier!==a.touchId)return}else h=d;if(!a.isTouched){a.startMoving&&a.isScrolling&&n.emit("touchMoveOpposite",d);return}const m=h.pageX,g=h.pageY;if(d.preventedByNestedSwiper){l.startX=m,l.startY=g;return}if(!n.allowTouchMove){d.target.matches(a.focusableElements)||(n.allowClick=!1),a.isTouched&&(Object.assign(l,{startX:m,startY:g,currentX:m,currentY:g}),a.touchStartTime=Yu());return}if(s.touchReleaseOnEdges&&!s.loop)if(n.isVertical()){if(g<l.startY&&n.translate<=n.maxTranslate()||g>l.startY&&n.translate>=n.minTranslate()){a.isTouched=!1,a.isMoved=!1;return}}else{if(u&&(m>l.startX&&-n.translate<=n.maxTranslate()||m<l.startX&&-n.translate>=n.minTranslate()))return;if(!u&&(m<l.startX&&n.translate<=n.maxTranslate()||m>l.startX&&n.translate>=n.minTranslate()))return}if(t.activeElement&&t.activeElement.matches(a.focusableElements)&&t.activeElement!==d.target&&d.pointerType!=="mouse"&&t.activeElement.blur(),t.activeElement&&d.target===t.activeElement&&d.target.matches(a.focusableElements)){a.isMoved=!0,n.allowClick=!1;return}a.allowTouchCallbacks&&n.emit("touchMove",d),l.previousX=l.currentX,l.previousY=l.currentY,l.currentX=m,l.currentY=g;const v=l.currentX-l.startX,x=l.currentY-l.startY;if(n.params.threshold&&Math.sqrt(v**2+x**2)<n.params.threshold)return;if(typeof a.isScrolling>"u"){let R;n.isHorizontal()&&l.currentY===l.startY||n.isVertical()&&l.currentX===l.startX?a.isScrolling=!1:v*v+x*x>=25&&(R=Math.atan2(Math.abs(x),Math.abs(v))*180/Math.PI,a.isScrolling=n.isHorizontal()?R>s.touchAngle:90-R>s.touchAngle)}if(a.isScrolling&&n.emit("touchMoveOpposite",d),typeof a.startMoving>"u"&&(l.currentX!==l.startX||l.currentY!==l.startY)&&(a.startMoving=!0),a.isScrolling||d.type==="touchmove"&&a.preventTouchMoveFromPointerMove){a.isTouched=!1;return}if(!a.startMoving)return;n.allowClick=!1,!s.cssMode&&d.cancelable&&d.preventDefault(),s.touchMoveStopPropagation&&!s.nested&&d.stopPropagation();let w=n.isHorizontal()?v:x,k=n.isHorizontal()?l.currentX-l.previousX:l.currentY-l.previousY;s.oneWayMovement&&(w=Math.abs(w)*(u?1:-1),k=Math.abs(k)*(u?1:-1)),l.diff=w,w*=s.touchRatio,u&&(w=-w,k=-k);const T=n.touchesDirection;n.swipeDirection=w>0?"prev":"next",n.touchesDirection=k>0?"prev":"next";const C=n.params.loop&&!s.cssMode,A=n.touchesDirection==="next"&&n.allowSlideNext||n.touchesDirection==="prev"&&n.allowSlidePrev;if(!a.isMoved){if(C&&A&&n.loopFix({direction:n.swipeDirection}),a.startTranslate=n.getTranslate(),n.setTransition(0),n.animating){const R=new window.CustomEvent("transitionend",{bubbles:!0,cancelable:!0,detail:{bySwiperTouchMove:!0}});n.wrapperEl.dispatchEvent(R)}a.allowMomentumBounce=!1,s.grabCursor&&(n.allowSlideNext===!0||n.allowSlidePrev===!0)&&n.setGrabCursor(!0),n.emit("sliderFirstMove",d)}if(new Date().getTime(),s._loopSwapReset!==!1&&a.isMoved&&a.allowThresholdMove&&T!==n.touchesDirection&&C&&A&&Math.abs(w)>=1){Object.assign(l,{startX:m,startY:g,currentX:m,currentY:g,startTranslate:a.currentTranslate}),a.loopSwapReset=!0,a.startTranslate=a.currentTranslate;return}n.emit("sliderMove",d),a.isMoved=!0,a.currentTranslate=w+a.startTranslate;let j=!0,D=s.resistanceRatio;if(s.touchReleaseOnEdges&&(D=0),w>0?(C&&A&&a.allowThresholdMove&&a.currentTranslate>(s.centeredSlides?n.minTranslate()-n.slidesSizesGrid[n.activeIndex+1]-(s.slidesPerView!=="auto"&&n.slides.length-s.slidesPerView>=2?n.slidesSizesGrid[n.activeIndex+1]+n.params.spaceBetween:0)-n.params.spaceBetween:n.minTranslate())&&n.loopFix({direction:"prev",setTranslate:!0,activeSlideIndex:0}),a.currentTranslate>n.minTranslate()&&(j=!1,s.resistance&&(a.currentTranslate=n.minTranslate()-1+(-n.minTranslate()+a.startTranslate+w)**D))):w<0&&(C&&A&&a.allowThresholdMove&&a.currentTranslate<(s.centeredSlides?n.maxTranslate()+n.slidesSizesGrid[n.slidesSizesGrid.length-1]+n.params.spaceBetween+(s.slidesPerView!=="auto"&&n.slides.length-s.slidesPerView>=2?n.slidesSizesGrid[n.slidesSizesGrid.length-1]+n.params.spaceBetween:0):n.maxTranslate())&&n.loopFix({direction:"next",setTranslate:!0,activeSlideIndex:n.slides.length-(s.slidesPerView==="auto"?n.slidesPerViewDynamic():Math.ceil(parseFloat(s.slidesPerView,10)))}),a.currentTranslate<n.maxTranslate()&&(j=!1,s.resistance&&(a.currentTranslate=n.maxTranslate()+1-(n.maxTranslate()-a.startTranslate-w)**D))),j&&(d.preventedByNestedSwiper=!0),!n.allowSlideNext&&n.swipeDirection==="next"&&a.currentTranslate<a.startTranslate&&(a.currentTranslate=a.startTranslate),!n.allowSlidePrev&&n.swipeDirection==="prev"&&a.currentTranslate>a.startTranslate&&(a.currentTranslate=a.startTranslate),!n.allowSlidePrev&&!n.allowSlideNext&&(a.currentTranslate=a.startTranslate),s.threshold>0)if(Math.abs(w)>s.threshold||a.allowThresholdMove){if(!a.allowThresholdMove){a.allowThresholdMove=!0,l.startX=l.currentX,l.startY=l.currentY,a.currentTranslate=a.startTranslate,l.diff=n.isHorizontal()?l.currentX-l.startX:l.currentY-l.startY;return}}else{a.currentTranslate=a.startTranslate;return}!s.followFinger||s.cssMode||((s.freeMode&&s.freeMode.enabled&&n.freeMode||s.watchSlidesProgress)&&(n.updateActiveIndex(),n.updateSlidesClasses()),s.freeMode&&s.freeMode.enabled&&n.freeMode&&n.freeMode.onTouchMove(),n.updateProgress(a.currentTranslate),n.setTranslate(a.currentTranslate))}function vB(e){const t=this,n=t.touchEventsData;let a=e;a.originalEvent&&(a=a.originalEvent);let s;if(a.type==="touchend"||a.type==="touchcancel"){if(s=[...a.changedTouches].find(R=>R.identifier===n.touchId),!s||s.identifier!==n.touchId)return}else{if(n.touchId!==null||a.pointerId!==n.pointerId)return;s=a}if(["pointercancel","pointerout","pointerleave","contextmenu"].includes(a.type)&&!(["pointercancel","contextmenu"].includes(a.type)&&(t.browser.isSafari||t.browser.isWebView)))return;n.pointerId=null,n.touchId=null;const{params:u,touches:f,rtlTranslate:d,slidesGrid:h,enabled:m}=t;if(!m||!u.simulateTouch&&a.pointerType==="mouse")return;if(n.allowTouchCallbacks&&t.emit("touchEnd",a),n.allowTouchCallbacks=!1,!n.isTouched){n.isMoved&&u.grabCursor&&t.setGrabCursor(!1),n.isMoved=!1,n.startMoving=!1;return}u.grabCursor&&n.isMoved&&n.isTouched&&(t.allowSlideNext===!0||t.allowSlidePrev===!0)&&t.setGrabCursor(!1);const g=Yu(),v=g-n.touchStartTime;if(t.allowClick){const R=a.path||a.composedPath&&a.composedPath();t.updateClickedSlide(R&&R[0]||a.target,R),t.emit("tap click",a),v<300&&g-n.lastClickTime<300&&t.emit("doubleTap doubleClick",a)}if(n.lastClickTime=Yu(),hw(()=>{t.destroyed||(t.allowClick=!0)}),!n.isTouched||!n.isMoved||!t.swipeDirection||f.diff===0&&!n.loopSwapReset||n.currentTranslate===n.startTranslate&&!n.loopSwapReset){n.isTouched=!1,n.isMoved=!1,n.startMoving=!1;return}n.isTouched=!1,n.isMoved=!1,n.startMoving=!1;let x;if(u.followFinger?x=d?t.translate:-t.translate:x=-n.currentTranslate,u.cssMode)return;if(u.freeMode&&u.freeMode.enabled){t.freeMode.onTouchEnd({currentPos:x});return}const w=x>=-t.maxTranslate()&&!t.params.loop;let k=0,T=t.slidesSizesGrid[0];for(let R=0;R<h.length;R+=R<u.slidesPerGroupSkip?1:u.slidesPerGroup){const _=R<u.slidesPerGroupSkip-1?1:u.slidesPerGroup;typeof h[R+_]<"u"?(w||x>=h[R]&&x<h[R+_])&&(k=R,T=h[R+_]-h[R]):(w||x>=h[R])&&(k=R,T=h[h.length-1]-h[h.length-2])}let C=null,A=null;u.rewind&&(t.isBeginning?A=u.virtual&&u.virtual.enabled&&t.virtual?t.virtual.slides.length-1:t.slides.length-1:t.isEnd&&(C=0));const j=(x-h[k])/T,D=k<u.slidesPerGroupSkip-1?1:u.slidesPerGroup;if(v>u.longSwipesMs){if(!u.longSwipes){t.slideTo(t.activeIndex);return}t.swipeDirection==="next"&&(j>=u.longSwipesRatio?t.slideTo(u.rewind&&t.isEnd?C:k+D):t.slideTo(k)),t.swipeDirection==="prev"&&(j>1-u.longSwipesRatio?t.slideTo(k+D):A!==null&&j<0&&Math.abs(j)>u.longSwipesRatio?t.slideTo(A):t.slideTo(k))}else{if(!u.shortSwipes){t.slideTo(t.activeIndex);return}t.navigation&&(a.target===t.navigation.nextEl||a.target===t.navigation.prevEl)?a.target===t.navigation.nextEl?t.slideTo(k+D):t.slideTo(k):(t.swipeDirection==="next"&&t.slideTo(C!==null?C:k+D),t.swipeDirection==="prev"&&t.slideTo(A!==null?A:k))}}function b4(){const e=this,{params:t,el:n}=e;if(n&&n.offsetWidth===0)return;t.breakpoints&&e.setBreakpoint();const{allowSlideNext:a,allowSlidePrev:s,snapGrid:l}=e,u=e.virtual&&e.params.virtual.enabled;e.allowSlideNext=!0,e.allowSlidePrev=!0,e.updateSize(),e.updateSlides(),e.updateSlidesClasses();const f=u&&t.loop;(t.slidesPerView==="auto"||t.slidesPerView>1)&&e.isEnd&&!e.isBeginning&&!e.params.centeredSlides&&!f?e.slideTo(e.slides.length-1,0,!1,!0):e.params.loop&&!u?e.slideToLoop(e.realIndex,0,!1,!0):e.slideTo(e.activeIndex,0,!1,!0),e.autoplay&&e.autoplay.running&&e.autoplay.paused&&(clearTimeout(e.autoplay.resizeTimeout),e.autoplay.resizeTimeout=setTimeout(()=>{e.autoplay&&e.autoplay.running&&e.autoplay.paused&&e.autoplay.resume()},500)),e.allowSlidePrev=s,e.allowSlideNext=a,e.params.watchOverflow&&l!==e.snapGrid&&e.checkOverflow()}function xB(e){const t=this;t.enabled&&(t.allowClick||(t.params.preventClicks&&e.preventDefault(),t.params.preventClicksPropagation&&t.animating&&(e.stopPropagation(),e.stopImmediatePropagation())))}function wB(){const e=this,{wrapperEl:t,rtlTranslate:n,enabled:a}=e;if(!a)return;e.previousTranslate=e.translate,e.isHorizontal()?e.translate=-t.scrollLeft:e.translate=-t.scrollTop,e.translate===0&&(e.translate=0),e.updateActiveIndex(),e.updateSlidesClasses();let s;const l=e.maxTranslate()-e.minTranslate();l===0?s=0:s=(e.translate-e.minTranslate())/l,s!==e.progress&&e.updateProgress(n?-e.translate:e.translate),e.emit("setTranslate",e.translate,!1)}function SB(e){const t=this;Cu(t,e.target),!(t.params.cssMode||t.params.slidesPerView!=="auto"&&!t.params.autoHeight)&&t.update()}function kB(){const e=this;e.documentTouchHandlerProceeded||(e.documentTouchHandlerProceeded=!0,e.params.touchReleaseOnEdges&&(e.el.style.touchAction="auto"))}const xw=(e,t)=>{const n=cn(),{params:a,el:s,wrapperEl:l,device:u}=e,f=!!a.nested,d=t==="on"?"addEventListener":"removeEventListener",h=t;!s||typeof s=="string"||(n[d]("touchstart",e.onDocumentTouchStart,{passive:!1,capture:f}),s[d]("touchstart",e.onTouchStart,{passive:!1}),s[d]("pointerdown",e.onTouchStart,{passive:!1}),n[d]("touchmove",e.onTouchMove,{passive:!1,capture:f}),n[d]("pointermove",e.onTouchMove,{passive:!1,capture:f}),n[d]("touchend",e.onTouchEnd,{passive:!0}),n[d]("pointerup",e.onTouchEnd,{passive:!0}),n[d]("pointercancel",e.onTouchEnd,{passive:!0}),n[d]("touchcancel",e.onTouchEnd,{passive:!0}),n[d]("pointerout",e.onTouchEnd,{passive:!0}),n[d]("pointerleave",e.onTouchEnd,{passive:!0}),n[d]("contextmenu",e.onTouchEnd,{passive:!0}),(a.preventClicks||a.preventClicksPropagation)&&s[d]("click",e.onClick,!0),a.cssMode&&l[d]("scroll",e.onScroll),a.updateOnWindowResize?e[h](u.ios||u.android?"resize orientationchange observerUpdate":"resize observerUpdate",b4,!0):e[h]("observerUpdate",b4,!0),s[d]("load",e.onLoad,{capture:!0}))};function EB(){const e=this,{params:t}=e;e.onTouchStart=bB.bind(e),e.onTouchMove=yB.bind(e),e.onTouchEnd=vB.bind(e),e.onDocumentTouchStart=kB.bind(e),t.cssMode&&(e.onScroll=wB.bind(e)),e.onClick=xB.bind(e),e.onLoad=SB.bind(e),xw(e,"on")}function TB(){xw(this,"off")}var AB={attachEvents:EB,detachEvents:TB};const y4=(e,t)=>e.grid&&t.grid&&t.grid.rows>1;function CB(){const e=this,{realIndex:t,initialized:n,params:a,el:s}=e,l=a.breakpoints;if(!l||l&&Object.keys(l).length===0)return;const u=cn(),f=a.breakpointsBase==="window"||!a.breakpointsBase?a.breakpointsBase:"container",d=["window","container"].includes(a.breakpointsBase)||!a.breakpointsBase?e.el:u.querySelector(a.breakpointsBase),h=e.getBreakpoint(l,f,d);if(!h||e.currentBreakpoint===h)return;const g=(h in l?l[h]:void 0)||e.originalParams,v=y4(e,a),x=y4(e,g),w=e.params.grabCursor,k=g.grabCursor,T=a.enabled;v&&!x?(s.classList.remove(`${a.containerModifierClass}grid`,`${a.containerModifierClass}grid-column`),e.emitContainerClasses()):!v&&x&&(s.classList.add(`${a.containerModifierClass}grid`),(g.grid.fill&&g.grid.fill==="column"||!g.grid.fill&&a.grid.fill==="column")&&s.classList.add(`${a.containerModifierClass}grid-column`),e.emitContainerClasses()),w&&!k?e.unsetGrabCursor():!w&&k&&e.setGrabCursor(),["navigation","pagination","scrollbar"].forEach(_=>{if(typeof g[_]>"u")return;const N=a[_]&&a[_].enabled,L=g[_]&&g[_].enabled;N&&!L&&e[_].disable(),!N&&L&&e[_].enable()});const C=g.direction&&g.direction!==a.direction,A=a.loop&&(g.slidesPerView!==a.slidesPerView||C),j=a.loop;C&&n&&e.changeDirection(),xn(e.params,g);const D=e.params.enabled,R=e.params.loop;Object.assign(e,{allowTouchMove:e.params.allowTouchMove,allowSlideNext:e.params.allowSlideNext,allowSlidePrev:e.params.allowSlidePrev}),T&&!D?e.disable():!T&&D&&e.enable(),e.currentBreakpoint=h,e.emit("_beforeBreakpoint",g),n&&(A?(e.loopDestroy(),e.loopCreate(t),e.updateSlides()):!j&&R?(e.loopCreate(t),e.updateSlides()):j&&!R&&e.loopDestroy()),e.emit("breakpoint",g)}function MB(e,t="window",n){if(!e||t==="container"&&!n)return;let a=!1;const s=Ft(),l=t==="window"?s.innerHeight:n.clientHeight,u=Object.keys(e).map(f=>{if(typeof f=="string"&&f.indexOf("@")===0){const d=parseFloat(f.substr(1));return{value:l*d,point:f}}return{value:f,point:f}});u.sort((f,d)=>parseInt(f.value,10)-parseInt(d.value,10));for(let f=0;f<u.length;f+=1){const{point:d,value:h}=u[f];t==="window"?s.matchMedia(`(min-width: ${h}px)`).matches&&(a=d):h<=n.clientWidth&&(a=d)}return a||"max"}var jB={setBreakpoint:CB,getBreakpoint:MB};function RB(e,t){const n=[];return e.forEach(a=>{typeof a=="object"?Object.keys(a).forEach(s=>{a[s]&&n.push(t+s)}):typeof a=="string"&&n.push(t+a)}),n}function OB(){const e=this,{classNames:t,params:n,rtl:a,el:s,device:l}=e,u=RB(["initialized",n.direction,{"free-mode":e.params.freeMode&&n.freeMode.enabled},{autoheight:n.autoHeight},{rtl:a},{grid:n.grid&&n.grid.rows>1},{"grid-column":n.grid&&n.grid.rows>1&&n.grid.fill==="column"},{android:l.android},{ios:l.ios},{"css-mode":n.cssMode},{centered:n.cssMode&&n.centeredSlides},{"watch-progress":n.watchSlidesProgress}],n.containerModifierClass);t.push(...u),s.classList.add(...t),e.emitContainerClasses()}function LB(){const e=this,{el:t,classNames:n}=e;!t||typeof t=="string"||(t.classList.remove(...n),e.emitContainerClasses())}var zB={addClasses:OB,removeClasses:LB};function DB(){const e=this,{isLocked:t,params:n}=e,{slidesOffsetBefore:a}=n;if(a){const s=e.slides.length-1,l=e.slidesGrid[s]+e.slidesSizesGrid[s]+a*2;e.isLocked=e.size>l}else e.isLocked=e.snapGrid.length===1;n.allowSlideNext===!0&&(e.allowSlideNext=!e.isLocked),n.allowSlidePrev===!0&&(e.allowSlidePrev=!e.isLocked),t&&t!==e.isLocked&&(e.isEnd=!1),t!==e.isLocked&&e.emit(e.isLocked?"lock":"unlock")}var NB={checkOverflow:DB},Im={init:!0,direction:"horizontal",oneWayMovement:!1,swiperElementNodeName:"SWIPER-CONTAINER",touchEventsTarget:"wrapper",initialSlide:0,speed:300,cssMode:!1,updateOnWindowResize:!0,resizeObserver:!0,nested:!1,createElements:!1,eventsPrefix:"swiper",enabled:!0,focusableElements:"input, select, option, textarea, button, video, label",width:null,height:null,preventInteractionOnTransition:!1,userAgent:null,url:null,edgeSwipeDetection:!1,edgeSwipeThreshold:20,autoHeight:!1,setWrapperSize:!1,virtualTranslate:!1,effect:"slide",breakpoints:void 0,breakpointsBase:"window",spaceBetween:0,slidesPerView:1,slidesPerGroup:1,slidesPerGroupSkip:0,slidesPerGroupAuto:!1,centeredSlides:!1,centeredSlidesBounds:!1,slidesOffsetBefore:0,slidesOffsetAfter:0,normalizeSlideIndex:!0,centerInsufficientSlides:!1,snapToSlideEdge:!1,watchOverflow:!0,roundLengths:!1,touchRatio:1,touchAngle:45,simulateTouch:!0,shortSwipes:!0,longSwipes:!0,longSwipesRatio:.5,longSwipesMs:300,followFinger:!0,allowTouchMove:!0,threshold:5,touchMoveStopPropagation:!1,touchStartPreventDefault:!0,touchStartForcePreventDefault:!1,touchReleaseOnEdges:!1,uniqueNavElements:!0,resistance:!0,resistanceRatio:.85,watchSlidesProgress:!1,grabCursor:!1,preventClicks:!0,preventClicksPropagation:!0,slideToClickedSlide:!1,loop:!1,loopAddBlankSlides:!0,loopAdditionalSlides:0,loopPreventsSliding:!0,rewind:!1,allowSlidePrev:!0,allowSlideNext:!0,swipeHandler:null,noSwiping:!0,noSwipingClass:"swiper-no-swiping",noSwipingSelector:null,passiveListeners:!0,maxBackfaceHiddenSlides:10,containerModifierClass:"swiper-",slideClass:"swiper-slide",slideBlankClass:"swiper-slide-blank",slideActiveClass:"swiper-slide-active",slideVisibleClass:"swiper-slide-visible",slideFullyVisibleClass:"swiper-slide-fully-visible",slideNextClass:"swiper-slide-next",slidePrevClass:"swiper-slide-prev",wrapperClass:"swiper-wrapper",lazyPreloaderClass:"swiper-lazy-preloader",lazyPreloadPrevNext:0,runCallbacksOnInit:!0,_emitClasses:!1};function VB(e,t){return function(a={}){const s=Object.keys(a)[0],l=a[s];if(typeof l!="object"||l===null){xn(t,a);return}if(e[s]===!0&&(e[s]={enabled:!0}),s==="navigation"&&e[s]&&e[s].enabled&&!e[s].prevEl&&!e[s].nextEl&&(e[s].auto=!0),["pagination","scrollbar"].indexOf(s)>=0&&e[s]&&e[s].enabled&&!e[s].el&&(e[s].auto=!0),!(s in e&&"enabled"in l)){xn(t,a);return}typeof e[s]=="object"&&!("enabled"in e[s])&&(e[s].enabled=!0),e[s]||(e[s]={enabled:!1}),xn(t,a)}}const Pp={eventsEmitter:zP,update:FP,translate:XP,transition:eB,slide:lB,loop:fB,grabCursor:mB,events:AB,breakpoints:jB,checkOverflow:NB,classes:zB},Bp={};let e0=class Vi{constructor(...t){let n,a;t.length===1&&t[0].constructor&&Object.prototype.toString.call(t[0]).slice(8,-1)==="Object"?a=t[0]:[n,a]=t,a||(a={}),a=xn({},a),n&&!a.el&&(a.el=n);const s=cn();if(a.el&&typeof a.el=="string"&&s.querySelectorAll(a.el).length>1){const d=[];return s.querySelectorAll(a.el).forEach(h=>{const m=xn({},a,{el:h});d.push(new Vi(m))}),d}const l=this;l.__swiper__=!0,l.support=gw(),l.device=bw({userAgent:a.userAgent}),l.browser=yw(),l.eventsListeners={},l.eventsAnyListeners=[],l.modules=[...l.__modules__],a.modules&&Array.isArray(a.modules)&&a.modules.forEach(d=>{typeof d=="function"&&l.modules.indexOf(d)<0&&l.modules.push(d)});const u={};l.modules.forEach(d=>{d({params:a,swiper:l,extendParams:VB(a,u),on:l.on.bind(l),once:l.once.bind(l),off:l.off.bind(l),emit:l.emit.bind(l)})});const f=xn({},Im,u);return l.params=xn({},f,Bp,a),l.originalParams=xn({},l.params),l.passedParams=xn({},a),l.params&&l.params.on&&Object.keys(l.params.on).forEach(d=>{l.on(d,l.params.on[d])}),l.params&&l.params.onAny&&l.onAny(l.params.onAny),Object.assign(l,{enabled:l.params.enabled,el:n,classNames:[],slides:[],slidesGrid:[],snapGrid:[],slidesSizesGrid:[],isHorizontal(){return l.params.direction==="horizontal"},isVertical(){return l.params.direction==="vertical"},activeIndex:0,realIndex:0,isBeginning:!0,isEnd:!1,translate:0,previousTranslate:0,progress:0,velocity:0,animating:!1,cssOverflowAdjustment(){return Math.trunc(this.translate/2**23)*2**23},allowSlideNext:l.params.allowSlideNext,allowSlidePrev:l.params.allowSlidePrev,touchEventsData:{isTouched:void 0,isMoved:void 0,allowTouchCallbacks:void 0,touchStartTime:void 0,isScrolling:void 0,currentTranslate:void 0,startTranslate:void 0,allowThresholdMove:void 0,focusableElements:l.params.focusableElements,lastClickTime:0,clickTimeout:void 0,velocities:[],allowMomentumBounce:void 0,startMoving:void 0,pointerId:null,touchId:null},allowClick:!0,allowTouchMove:l.params.allowTouchMove,touches:{startX:0,startY:0,currentX:0,currentY:0,diff:0},imagesToLoad:[],imagesLoaded:0}),l.emit("_swiper"),l.params.init&&l.init(),l}getDirectionLabel(t){return this.isHorizontal()?t:{width:"height","margin-top":"margin-left","margin-bottom ":"margin-right","margin-left":"margin-top","margin-right":"margin-bottom","padding-left":"padding-top","padding-right":"padding-bottom",marginRight:"marginBottom"}[t]}getSlideIndex(t){const{slidesEl:n,params:a}=this,s=Pi(n,`.${a.slideClass}, swiper-slide`),l=Vm(s[0]);return Vm(t)-l}getSlideIndexByData(t){return this.getSlideIndex(this.slides.find(n=>n.getAttribute("data-swiper-slide-index")*1===t))}getSlideIndexWhenGrid(t){return this.grid&&this.params.grid&&this.params.grid.rows>1&&(this.params.grid.fill==="column"?t=Math.floor(t/this.params.grid.rows):this.params.grid.fill==="row"&&(t=t%Math.ceil(this.slides.length/this.params.grid.rows))),t}recalcSlides(){const t=this,{slidesEl:n,params:a}=t;t.slides=Pi(n,`.${a.slideClass}, swiper-slide`)}enable(){const t=this;t.enabled||(t.enabled=!0,t.params.grabCursor&&t.setGrabCursor(),t.emit("enable"))}disable(){const t=this;t.enabled&&(t.enabled=!1,t.params.grabCursor&&t.unsetGrabCursor(),t.emit("disable"))}setProgress(t,n){const a=this;t=Math.min(Math.max(t,0),1);const s=a.minTranslate(),u=(a.maxTranslate()-s)*t+s;a.translateTo(u,typeof n>"u"?0:n),a.updateActiveIndex(),a.updateSlidesClasses()}emitContainerClasses(){const t=this;if(!t.params._emitClasses||!t.el)return;const n=t.el.className.split(" ").filter(a=>a.indexOf("swiper")===0||a.indexOf(t.params.containerModifierClass)===0);t.emit("_containerClasses",n.join(" "))}getSlideClasses(t){const n=this;return n.destroyed?"":t.className.split(" ").filter(a=>a.indexOf("swiper-slide")===0||a.indexOf(n.params.slideClass)===0).join(" ")}emitSlidesClasses(){const t=this;if(!t.params._emitClasses||!t.el)return;const n=[];t.slides.forEach(a=>{const s=t.getSlideClasses(a);n.push({slideEl:a,classNames:s}),t.emit("_slideClass",a,s)}),t.emit("_slideClasses",n)}slidesPerViewDynamic(t="current",n=!1){const a=this,{params:s,slides:l,slidesGrid:u,slidesSizesGrid:f,size:d,activeIndex:h}=a;let m=1;if(typeof s.slidesPerView=="number")return s.slidesPerView;if(s.centeredSlides){let g=l[h]?Math.ceil(l[h].swiperSlideSize):0,v;for(let x=h+1;x<l.length;x+=1)l[x]&&!v&&(g+=Math.ceil(l[x].swiperSlideSize),m+=1,g>d&&(v=!0));for(let x=h-1;x>=0;x-=1)l[x]&&!v&&(g+=l[x].swiperSlideSize,m+=1,g>d&&(v=!0))}else if(t==="current")for(let g=h+1;g<l.length;g+=1)(n?u[g]+f[g]-u[h]<d:u[g]-u[h]<d)&&(m+=1);else for(let g=h-1;g>=0;g-=1)u[h]-u[g]<d&&(m+=1);return m}update(){const t=this;if(!t||t.destroyed)return;const{snapGrid:n,params:a}=t;a.breakpoints&&t.setBreakpoint(),[...t.el.querySelectorAll('[loading="lazy"]')].forEach(u=>{u.complete&&Cu(t,u)}),t.updateSize(),t.updateSlides(),t.updateProgress(),t.updateSlidesClasses();function s(){const u=t.rtlTranslate?t.translate*-1:t.translate,f=Math.min(Math.max(u,t.maxTranslate()),t.minTranslate());t.setTranslate(f),t.updateActiveIndex(),t.updateSlidesClasses()}let l;if(a.freeMode&&a.freeMode.enabled&&!a.cssMode)s(),a.autoHeight&&t.updateAutoHeight();else{if((a.slidesPerView==="auto"||a.slidesPerView>1)&&t.isEnd&&!a.centeredSlides){const u=t.virtual&&a.virtual.enabled?t.virtual.slides:t.slides;l=t.slideTo(u.length-1,0,!1,!0)}else l=t.slideTo(t.activeIndex,0,!1,!0);l||s()}a.watchOverflow&&n!==t.snapGrid&&t.checkOverflow(),t.emit("update")}changeDirection(t,n=!0){const a=this,s=a.params.direction;return t||(t=s==="horizontal"?"vertical":"horizontal"),t===s||t!=="horizontal"&&t!=="vertical"||(a.el.classList.remove(`${a.params.containerModifierClass}${s}`),a.el.classList.add(`${a.params.containerModifierClass}${t}`),a.emitContainerClasses(),a.params.direction=t,a.slides.forEach(l=>{t==="vertical"?l.style.width="":l.style.height=""}),a.emit("changeDirection"),n&&a.update()),a}changeLanguageDirection(t){const n=this;n.rtl&&t==="rtl"||!n.rtl&&t==="ltr"||(n.rtl=t==="rtl",n.rtlTranslate=n.params.direction==="horizontal"&&n.rtl,n.rtl?(n.el.classList.add(`${n.params.containerModifierClass}rtl`),n.el.dir="rtl"):(n.el.classList.remove(`${n.params.containerModifierClass}rtl`),n.el.dir="ltr"),n.update())}mount(t){const n=this;if(n.mounted)return!0;let a=t||n.params.el;if(typeof a=="string"&&(a=document.querySelector(a)),!a)return!1;a.swiper=n,a.parentNode&&a.parentNode.host&&a.parentNode.host.nodeName===n.params.swiperElementNodeName.toUpperCase()&&(n.isElement=!0);const s=()=>`.${(n.params.wrapperClass||"").trim().split(" ").join(".")}`;let u=a&&a.shadowRoot&&a.shadowRoot.querySelector?a.shadowRoot.querySelector(s()):Pi(a,s())[0];return!u&&n.params.createElements&&(u=Zu("div",n.params.wrapperClass),a.append(u),Pi(a,`.${n.params.slideClass}`).forEach(f=>{u.append(f)})),Object.assign(n,{el:a,wrapperEl:u,slidesEl:n.isElement&&!a.parentNode.host.slideSlots?a.parentNode.host:u,hostEl:n.isElement?a.parentNode.host:a,mounted:!0,rtl:a.dir.toLowerCase()==="rtl"||xa(a,"direction")==="rtl",rtlTranslate:n.params.direction==="horizontal"&&(a.dir.toLowerCase()==="rtl"||xa(a,"direction")==="rtl"),wrongRTL:xa(u,"display")==="-webkit-box"}),!0}init(t){const n=this;if(n.initialized||n.mount(t)===!1)return n;n.emit("beforeInit"),n.params.breakpoints&&n.setBreakpoint(),n.addClasses(),n.updateSize(),n.updateSlides(),n.params.watchOverflow&&n.checkOverflow(),n.params.grabCursor&&n.enabled&&n.setGrabCursor(),n.params.loop&&n.virtual&&n.params.virtual.enabled?n.slideTo(n.params.initialSlide+n.virtual.slidesBefore,0,n.params.runCallbacksOnInit,!1,!0):n.slideTo(n.params.initialSlide,0,n.params.runCallbacksOnInit,!1,!0),n.params.loop&&n.loopCreate(void 0,!0),n.attachEvents();const s=[...n.el.querySelectorAll('[loading="lazy"]')];return n.isElement&&s.push(...n.hostEl.querySelectorAll('[loading="lazy"]')),s.forEach(l=>{l.complete?Cu(n,l):l.addEventListener("load",u=>{Cu(n,u.target)})}),Bm(n),n.initialized=!0,Bm(n),n.emit("init"),n.emit("afterInit"),n}destroy(t=!0,n=!0){const a=this,{params:s,el:l,wrapperEl:u,slides:f}=a;return typeof a.params>"u"||a.destroyed||(a.emit("beforeDestroy"),a.initialized=!1,a.detachEvents(),s.loop&&a.loopDestroy(),n&&(a.removeClasses(),l&&typeof l!="string"&&l.removeAttribute("style"),u&&u.removeAttribute("style"),f&&f.length&&f.forEach(d=>{d.classList.remove(s.slideVisibleClass,s.slideFullyVisibleClass,s.slideActiveClass,s.slideNextClass,s.slidePrevClass),d.removeAttribute("style"),d.removeAttribute("data-swiper-slide-index")})),a.emit("destroy"),Object.keys(a.eventsListeners).forEach(d=>{a.off(d)}),t!==!1&&(a.el&&typeof a.el!="string"&&(a.el.swiper=null),yP(a)),a.destroyed=!0),null}static extendDefaults(t){xn(Bp,t)}static get extendedDefaults(){return Bp}static get defaults(){return Im}static installModule(t){Vi.prototype.__modules__||(Vi.prototype.__modules__=[]);const n=Vi.prototype.__modules__;typeof t=="function"&&n.indexOf(t)<0&&n.push(t)}static use(t){return Array.isArray(t)?(t.forEach(n=>Vi.installModule(n)),Vi):(Vi.installModule(t),Vi)}};Object.keys(Pp).forEach(e=>{Object.keys(Pp[e]).forEach(t=>{e0.prototype[t]=Pp[e][t]})});e0.use([OP,LP]);const ww=["eventsPrefix","injectStyles","injectStylesUrls","modules","init","_direction","oneWayMovement","swiperElementNodeName","touchEventsTarget","initialSlide","_speed","cssMode","updateOnWindowResize","resizeObserver","nested","focusableElements","_enabled","_width","_height","preventInteractionOnTransition","userAgent","url","_edgeSwipeDetection","_edgeSwipeThreshold","_freeMode","_autoHeight","setWrapperSize","virtualTranslate","_effect","breakpoints","breakpointsBase","_spaceBetween","_slidesPerView","maxBackfaceHiddenSlides","_grid","_slidesPerGroup","_slidesPerGroupSkip","_slidesPerGroupAuto","_centeredSlides","_centeredSlidesBounds","_slidesOffsetBefore","_slidesOffsetAfter","normalizeSlideIndex","_centerInsufficientSlides","_snapToSlideEdge","_watchOverflow","roundLengths","touchRatio","touchAngle","simulateTouch","_shortSwipes","_longSwipes","longSwipesRatio","longSwipesMs","_followFinger","allowTouchMove","_threshold","touchMoveStopPropagation","touchStartPreventDefault","touchStartForcePreventDefault","touchReleaseOnEdges","uniqueNavElements","_resistance","_resistanceRatio","_watchSlidesProgress","_grabCursor","preventClicks","preventClicksPropagation","_slideToClickedSlide","_loop","loopAdditionalSlides","loopAddBlankSlides","loopPreventsSliding","_rewind","_allowSlidePrev","_allowSlideNext","_swipeHandler","_noSwiping","noSwipingClass","noSwipingSelector","passiveListeners","containerModifierClass","slideClass","slideActiveClass","slideVisibleClass","slideFullyVisibleClass","slideNextClass","slidePrevClass","slideBlankClass","wrapperClass","lazyPreloaderClass","lazyPreloadPrevNext","runCallbacksOnInit","observer","observeParents","observeSlideChildren","a11y","_autoplay","_controller","coverflowEffect","cubeEffect","fadeEffect","flipEffect","creativeEffect","cardsEffect","hashNavigation","history","keyboard","mousewheel","_navigation","_pagination","parallax","_scrollbar","_thumbs","virtual","zoom","control"];function cr(e){return typeof e=="object"&&e!==null&&e.constructor&&Object.prototype.toString.call(e).slice(8,-1)==="Object"&&!e.__swiper__}function ps(e,t){const n=["__proto__","constructor","prototype"];Object.keys(t).filter(a=>n.indexOf(a)<0).forEach(a=>{typeof e[a]>"u"?e[a]=t[a]:cr(t[a])&&cr(e[a])&&Object.keys(t[a]).length>0?t[a].__swiper__?e[a]=t[a]:ps(e[a],t[a]):e[a]=t[a]})}function Sw(e={}){return e.navigation&&typeof e.navigation.nextEl>"u"&&typeof e.navigation.prevEl>"u"}function kw(e={}){return e.pagination&&typeof e.pagination.el>"u"}function Ew(e={}){return e.scrollbar&&typeof e.scrollbar.el>"u"}function Tw(e=""){const t=e.split(" ").map(a=>a.trim()).filter(a=>!!a),n=[];return t.forEach(a=>{n.indexOf(a)<0&&n.push(a)}),n.join(" ")}function _B(e=""){return e?e.includes("swiper-wrapper")?e:`swiper-wrapper ${e}`:"swiper-wrapper"}function PB({swiper:e,slides:t,passedParams:n,changedParams:a,nextEl:s,prevEl:l,scrollbarEl:u,paginationEl:f}){const d=a.filter(L=>L!=="children"&&L!=="direction"&&L!=="wrapperClass"),{params:h,pagination:m,navigation:g,scrollbar:v,virtual:x,thumbs:w}=e;let k,T,C,A,j,D,R,_;a.includes("thumbs")&&n.thumbs&&n.thumbs.swiper&&!n.thumbs.swiper.destroyed&&h.thumbs&&(!h.thumbs.swiper||h.thumbs.swiper.destroyed)&&(k=!0),a.includes("controller")&&n.controller&&n.controller.control&&h.controller&&!h.controller.control&&(T=!0),a.includes("pagination")&&n.pagination&&(n.pagination.el||f)&&(h.pagination||h.pagination===!1)&&m&&!m.el&&(C=!0),a.includes("scrollbar")&&n.scrollbar&&(n.scrollbar.el||u)&&(h.scrollbar||h.scrollbar===!1)&&v&&!v.el&&(A=!0),a.includes("navigation")&&n.navigation&&(n.navigation.prevEl||l)&&(n.navigation.nextEl||s)&&(h.navigation||h.navigation===!1)&&g&&!g.prevEl&&!g.nextEl&&(j=!0);const N=L=>{e[L]&&(e[L].destroy(),L==="navigation"?(e.isElement&&(e[L].prevEl.remove(),e[L].nextEl.remove()),h[L].prevEl=void 0,h[L].nextEl=void 0,e[L].prevEl=void 0,e[L].nextEl=void 0):(e.isElement&&e[L].el.remove(),h[L].el=void 0,e[L].el=void 0))};a.includes("loop")&&e.isElement&&(h.loop&&!n.loop?D=!0:!h.loop&&n.loop?R=!0:_=!0),d.forEach(L=>{if(cr(h[L])&&cr(n[L]))Object.assign(h[L],n[L]),(L==="navigation"||L==="pagination"||L==="scrollbar")&&"enabled"in n[L]&&!n[L].enabled&&N(L);else{const W=n[L];(W===!0||W===!1)&&(L==="navigation"||L==="pagination"||L==="scrollbar")?W===!1&&N(L):h[L]=n[L]}}),d.includes("controller")&&!T&&e.controller&&e.controller.control&&h.controller&&h.controller.control&&(e.controller.control=h.controller.control),a.includes("children")&&t&&x&&h.virtual.enabled?(x.slides=t,x.update(!0)):a.includes("virtual")&&x&&h.virtual.enabled&&(t&&(x.slides=t),x.update(!0)),a.includes("children")&&t&&h.loop&&(_=!0),k&&w.init()&&w.update(!0),T&&(e.controller.control=h.controller.control),C&&(e.isElement&&(!f||typeof f=="string")&&(f=document.createElement("div"),f.classList.add("swiper-pagination"),f.part.add("pagination"),e.el.appendChild(f)),f&&(h.pagination.el=f),m.init(),m.render(),m.update()),A&&(e.isElement&&(!u||typeof u=="string")&&(u=document.createElement("div"),u.classList.add("swiper-scrollbar"),u.part.add("scrollbar"),e.el.appendChild(u)),u&&(h.scrollbar.el=u),v.init(),v.updateSize(),v.setTranslate()),j&&(e.isElement&&((!s||typeof s=="string")&&(s=document.createElement("div"),s.classList.add("swiper-button-next"),Pm(s,e.navigation.arrowSvg),s.part.add("button-next"),e.el.appendChild(s)),(!l||typeof l=="string")&&(l=document.createElement("div"),l.classList.add("swiper-button-prev"),Pm(l,e.navigation.arrowSvg),l.part.add("button-prev"),e.el.appendChild(l))),s&&(h.navigation.nextEl=s),l&&(h.navigation.prevEl=l),g.init(),g.update()),a.includes("allowSlideNext")&&(e.allowSlideNext=n.allowSlideNext),a.includes("allowSlidePrev")&&(e.allowSlidePrev=n.allowSlidePrev),a.includes("direction")&&e.changeDirection(n.direction,!1),(D||_)&&e.loopDestroy(),(R||_)&&e.loopCreate(),e.update()}function BB(e={},t=!0){const n={on:{}},a={},s={};ps(n,Im),n._emitClasses=!0,n.init=!1;const l={},u=ww.map(d=>d.replace(/_/,"")),f=Object.assign({},e);return Object.keys(f).forEach(d=>{typeof e[d]>"u"||(u.indexOf(d)>=0?cr(e[d])?(n[d]={},s[d]={},ps(n[d],e[d]),ps(s[d],e[d])):(n[d]=e[d],s[d]=e[d]):d.search(/on[A-Z]/)===0&&typeof e[d]=="function"?t?a[`${d[2].toLowerCase()}${d.substr(3)}`]=e[d]:n.on[`${d[2].toLowerCase()}${d.substr(3)}`]=e[d]:l[d]=e[d])}),["navigation","pagination","scrollbar"].forEach(d=>{n[d]===!0&&(n[d]={}),n[d]===!1&&delete n[d]}),{params:n,passedParams:s,rest:l,events:a}}function IB({el:e,nextEl:t,prevEl:n,paginationEl:a,scrollbarEl:s,swiper:l},u){Sw(u)&&t&&n&&(l.params.navigation.nextEl=t,l.originalParams.navigation.nextEl=t,l.params.navigation.prevEl=n,l.originalParams.navigation.prevEl=n),kw(u)&&a&&(l.params.pagination.el=a,l.originalParams.pagination.el=a),Ew(u)&&s&&(l.params.scrollbar.el=s,l.originalParams.scrollbar.el=s),l.init(e)}function $B(e,t,n,a,s){const l=[];if(!t)return l;const u=d=>{l.indexOf(d)<0&&l.push(d)};if(n&&a){const d=a.map(s),h=n.map(s);d.join("")!==h.join("")&&u("children"),a.length!==n.length&&u("children")}return ww.filter(d=>d[0]==="_").map(d=>d.replace(/_/,"")).forEach(d=>{if(d in e&&d in t)if(cr(e[d])&&cr(t[d])){const h=Object.keys(e[d]),m=Object.keys(t[d]);h.length!==m.length?u(d):(h.forEach(g=>{e[d][g]!==t[d][g]&&u(d)}),m.forEach(g=>{e[d][g]!==t[d][g]&&u(d)}))}else e[d]!==t[d]&&u(d)}),l}const UB=e=>{!e||e.destroyed||!e.params.virtual||e.params.virtual&&!e.params.virtual.enabled||(e.updateSlides(),e.updateProgress(),e.updateSlidesClasses(),e.emit("_virtualUpdated"),e.parallax&&e.params.parallax&&e.params.parallax.enabled&&e.parallax.setTranslate())};function Qu(){return Qu=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Qu.apply(this,arguments)}function Aw(e){return e.type&&e.type.displayName&&e.type.displayName.includes("SwiperSlide")}function Cw(e){const t=[];return Ne.Children.toArray(e).forEach(n=>{Aw(n)?t.push(n):n.props&&n.props.children&&Cw(n.props.children).forEach(a=>t.push(a))}),t}function HB(e){const t=[],n={"container-start":[],"container-end":[],"wrapper-start":[],"wrapper-end":[]};return Ne.Children.toArray(e).forEach(a=>{if(Aw(a))t.push(a);else if(a.props&&a.props.slot&&n[a.props.slot])n[a.props.slot].push(a);else if(a.props&&a.props.children){const s=Cw(a.props.children);s.length>0?s.forEach(l=>t.push(l)):n["container-end"].push(a)}else n["container-end"].push(a)}),{slides:t,slots:n}}function FB(e,t,n){if(!n)return null;const a=m=>{let g=m;return m<0?g=t.length+m:g>=t.length&&(g=g-t.length),g},s=e.isHorizontal()?{[e.rtlTranslate?"right":"left"]:`${n.offset}px`}:{top:`${n.offset}px`},{from:l,to:u}=n,f=e.params.loop?-t.length:0,d=e.params.loop?t.length*2:t.length,h=[];for(let m=f;m<d;m+=1)m>=l&&m<=u&&h.push(t[a(m)]);return h.map((m,g)=>Ne.cloneElement(m,{swiper:e,style:s,key:m.props.virtualIndex||m.key||`slide-${g}`}))}function al(e,t){return typeof window>"u"?E.useEffect(e,t):E.useLayoutEffect(e,t)}const v4=E.createContext(null),qB=E.createContext(null),t0=E.forwardRef(({className:e,tag:t="div",wrapperTag:n="div",children:a,onSwiper:s,...l}={},u)=>{let f=!1;const[d,h]=E.useState("swiper"),[m,g]=E.useState(null),[v,x]=E.useState(!1),w=E.useRef(!1),k=E.useRef(null),T=E.useRef(null),C=E.useRef(null),A=E.useRef(null),j=E.useRef(null),D=E.useRef(null),R=E.useRef(null),_=E.useRef(null),{params:N,passedParams:L,rest:W,events:F}=BB(l),{slides:$,slots:X}=HB(a),te=()=>{x(!v)};Object.assign(N.on,{_containerClasses(B,ne){h(ne)}});const U=()=>{Object.assign(N.on,F),f=!0;const B={...N};if(delete B.wrapperClass,T.current=new e0(B),T.current.virtual&&T.current.params.virtual.enabled){T.current.virtual.slides=$;const ne={cache:!1,slides:$,renderExternal:g,renderExternalUpdate:!1};ps(T.current.params.virtual,ne),ps(T.current.originalParams.virtual,ne)}};k.current||U(),T.current&&T.current.on("_beforeBreakpoint",te);const ee=()=>{f||!F||!T.current||Object.keys(F).forEach(B=>{T.current.on(B,F[B])})},O=()=>{!F||!T.current||Object.keys(F).forEach(B=>{T.current.off(B,F[B])})};E.useEffect(()=>()=>{T.current&&T.current.off("_beforeBreakpoint",te)}),E.useEffect(()=>{!w.current&&T.current&&(T.current.emitSlidesClasses(),w.current=!0)}),al(()=>{if(u&&(u.current=k.current),!!k.current)return T.current.destroyed&&U(),IB({el:k.current,nextEl:j.current,prevEl:D.current,paginationEl:R.current,scrollbarEl:_.current,swiper:T.current},N),s&&!T.current.destroyed&&s(T.current),()=>{T.current&&!T.current.destroyed&&T.current.destroy(!0,!1)}},[]),al(()=>{ee();const B=$B(L,C.current,$,A.current,ne=>ne.key);return C.current=L,A.current=$,B.length&&T.current&&!T.current.destroyed&&PB({swiper:T.current,slides:$,passedParams:L,changedParams:B,nextEl:j.current,prevEl:D.current,scrollbarEl:_.current,paginationEl:R.current}),()=>{O()}}),al(()=>{UB(T.current)},[m]);function P(){return N.virtual?FB(T.current,$,m):$.map((B,ne)=>Ne.cloneElement(B,{swiper:T.current,swiperSlideIndex:ne}))}return Ne.createElement(t,Qu({ref:k,className:Tw(`${d}${e?` ${e}`:""}`)},W),Ne.createElement(qB.Provider,{value:T.current},X["container-start"],Ne.createElement(n,{className:_B(N.wrapperClass)},X["wrapper-start"],P(),X["wrapper-end"]),Sw(N)&&Ne.createElement(Ne.Fragment,null,Ne.createElement("div",{ref:D,className:"swiper-button-prev"}),Ne.createElement("div",{ref:j,className:"swiper-button-next"})),Ew(N)&&Ne.createElement("div",{ref:_,className:"swiper-scrollbar"}),kw(N)&&Ne.createElement("div",{ref:R,className:"swiper-pagination"}),X["container-end"]))});t0.displayName="Swiper";const n0=E.forwardRef(({tag:e="div",children:t,className:n="",swiper:a,zoom:s,lazy:l,virtualIndex:u,swiperSlideIndex:f,...d}={},h)=>{const m=E.useRef(null),[g,v]=E.useState("swiper-slide"),[x,w]=E.useState(!1);function k(j,D,R){D===m.current&&v(R)}al(()=>{if(typeof f<"u"&&(m.current.swiperSlideIndex=f),h&&(h.current=m.current),!(!m.current||!a)){if(a.destroyed){g!=="swiper-slide"&&v("swiper-slide");return}return a.on("_slideClass",k),()=>{a&&a.off("_slideClass",k)}}}),al(()=>{a&&m.current&&!a.destroyed&&v(a.getSlideClasses(m.current))},[a]);const T={isActive:g.indexOf("swiper-slide-active")>=0,isVisible:g.indexOf("swiper-slide-visible")>=0,isPrev:g.indexOf("swiper-slide-prev")>=0,isNext:g.indexOf("swiper-slide-next")>=0},C=()=>typeof t=="function"?t(T):t,A=()=>{w(!0)};return Ne.createElement(e,Qu({ref:m,className:Tw(`${g}${n?` ${n}`:""}`),"data-swiper-slide-index":u,onLoad:A},d),s&&Ne.createElement(v4.Provider,{value:T},Ne.createElement("div",{className:"swiper-zoom-container","data-swiper-zoom":typeof s=="number"?s:void 0},C(),l&&!x&&Ne.createElement("div",{className:"swiper-lazy-preloader",ref:j=>{j&&(j.lazyPreloaderManaged=!0)}}))),!s&&Ne.createElement(v4.Provider,{value:T},C(),l&&!x&&Ne.createElement("div",{className:"swiper-lazy-preloader",ref:j=>{j&&(j.lazyPreloaderManaged=!0)}})))});n0.displayName="SwiperSlide";function Mw({swiper:e,extendParams:t,on:n,emit:a}){const s=cn(),l=Ft();e.keyboard={enabled:!1},t({keyboard:{enabled:!1,onlyInViewport:!0,pageUpDown:!0,speed:void 0}});function u(h){if(!e.enabled)return;const{rtlTranslate:m}=e;let g=h;g.originalEvent&&(g=g.originalEvent);const v=g.keyCode||g.charCode,x=e.params.keyboard.pageUpDown,w=x&&v===33,k=x&&v===34,T=v===37,C=v===39,A=v===38,j=v===40;if(!e.allowSlideNext&&(e.isHorizontal()&&C||e.isVertical()&&j||k)||!e.allowSlidePrev&&(e.isHorizontal()&&T||e.isVertical()&&A||w))return!1;if(g.shiftKey||g.altKey||g.ctrlKey||g.metaKey||s.activeElement&&(s.activeElement.isContentEditable||s.activeElement.nodeName&&(s.activeElement.nodeName.toLowerCase()==="input"||s.activeElement.nodeName.toLowerCase()==="textarea")))return;if(e.params.keyboard.onlyInViewport&&(w||k||T||C||A||j)){let R=!1;if(_m(e.el,`.${e.params.slideClass}, swiper-slide`).length>0&&_m(e.el,`.${e.params.slideActiveClass}`).length===0)return;const _=e.el,N=_.clientWidth,L=_.clientHeight,W=l.innerWidth,F=l.innerHeight,$=EP(_);m&&($.left-=_.scrollLeft);const X=[[$.left,$.top],[$.left+N,$.top],[$.left,$.top+L],[$.left+N,$.top+L]];for(let te=0;te<X.length;te+=1){const U=X[te];if(U[0]>=0&&U[0]<=W&&U[1]>=0&&U[1]<=F){if(U[0]===0&&U[1]===0)continue;R=!0}}if(!R)return}const D=e.params.keyboard.speed;e.isHorizontal()?((w||k||T||C)&&(g.preventDefault?g.preventDefault():g.returnValue=!1),((k||C)&&!m||(w||T)&&m)&&e.slideNext(D),((w||T)&&!m||(k||C)&&m)&&e.slidePrev(D)):((w||k||A||j)&&(g.preventDefault?g.preventDefault():g.returnValue=!1),(k||j)&&e.slideNext(D),(w||A)&&e.slidePrev(D)),a("keyPress",v)}function f(){e.keyboard.enabled||(s.addEventListener("keydown",u),e.keyboard.enabled=!0)}function d(){e.keyboard.enabled&&(s.removeEventListener("keydown",u),e.keyboard.enabled=!1)}n("init",()=>{e.params.keyboard.enabled&&f()}),n("destroy",()=>{e.keyboard.enabled&&d()}),Object.assign(e.keyboard,{enable:f,disable:d})}function Ip(e=""){return`.${e.trim().replace(/([\.:!+\/()[\]#>~*^$|=,'"@{}\\])/g,"\\$1").replace(/ /g,".")}`}function jw({swiper:e,extendParams:t,on:n}){t({a11y:{enabled:!0,notificationClass:"swiper-notification",prevSlideMessage:"Previous slide",nextSlideMessage:"Next slide",firstSlideMessage:"This is the first slide",lastSlideMessage:"This is the last slide",paginationBulletMessage:"Go to slide {{index}}",slideLabelMessage:"{{index}} / {{slidesLength}}",containerMessage:null,containerRoleDescriptionMessage:null,containerRole:null,itemRoleDescriptionMessage:null,slideRole:"group",id:null,scrollOnFocus:!0,wrapperLiveRegion:!0}}),e.a11y={clicked:!1};let a=null,s,l,u=new Date().getTime();function f(O){const P=a;P.length!==0&&Pm(P,O)}function d(O=16){const P=()=>Math.round(16*Math.random()).toString(16);return"x".repeat(O).replace(/x/g,P)}function h(O){O=Dt(O),O.forEach(P=>{P.setAttribute("tabIndex","0")})}function m(O){O=Dt(O),O.forEach(P=>{P.setAttribute("tabIndex","-1")})}function g(O,P){O=Dt(O),O.forEach(B=>{B.setAttribute("role",P)})}function v(O,P){O=Dt(O),O.forEach(B=>{B.setAttribute("aria-roledescription",P)})}function x(O,P){O=Dt(O),O.forEach(B=>{B.setAttribute("aria-controls",P)})}function w(O,P){O=Dt(O),O.forEach(B=>{B.setAttribute("aria-label",P)})}function k(O,P){O=Dt(O),O.forEach(B=>{B.setAttribute("id",P)})}function T(O,P){O=Dt(O),O.forEach(B=>{B.setAttribute("aria-live",P)})}function C(O){O=Dt(O),O.forEach(P=>{P.setAttribute("aria-disabled",!0)})}function A(O){O=Dt(O),O.forEach(P=>{P.setAttribute("aria-disabled",!1)})}function j(O){if(O.keyCode!==13&&O.keyCode!==32)return;const P=e.params.a11y,B=O.target;if(!(e.pagination&&e.pagination.el&&(B===e.pagination.el||e.pagination.el.contains(O.target))&&!O.target.matches(Ip(e.params.pagination.bulletClass)))){if(e.navigation&&e.navigation.prevEl&&e.navigation.nextEl){const ne=Dt(e.navigation.prevEl);Dt(e.navigation.nextEl).includes(B)&&(e.isEnd&&!e.params.loop||e.slideNext(),e.isEnd?f(P.lastSlideMessage):f(P.nextSlideMessage)),ne.includes(B)&&(e.isBeginning&&!e.params.loop||e.slidePrev(),e.isBeginning?f(P.firstSlideMessage):f(P.prevSlideMessage))}e.pagination&&B.matches(Ip(e.params.pagination.bulletClass))&&B.click()}}function D(){if(e.params.loop||e.params.rewind||!e.navigation)return;const{nextEl:O,prevEl:P}=e.navigation;P&&(e.isBeginning?(C(P),m(P)):(A(P),h(P))),O&&(e.isEnd?(C(O),m(O)):(A(O),h(O)))}function R(){return e.pagination&&e.pagination.bullets&&e.pagination.bullets.length}function _(){return R()&&e.params.pagination.clickable}function N(){const O=e.params.a11y;R()&&e.pagination.bullets.forEach(P=>{e.params.pagination.clickable&&(h(P),e.params.pagination.renderBullet||(g(P,"button"),w(P,O.paginationBulletMessage.replace(/\{\{index\}\}/,Vm(P)+1)))),P.matches(Ip(e.params.pagination.bulletActiveClass))?P.setAttribute("aria-current","true"):P.removeAttribute("aria-current")})}const L=(O,P,B)=>{h(O),O.tagName!=="BUTTON"&&(g(O,"button"),O.addEventListener("keydown",j)),w(O,B),x(O,P)},W=O=>{l&&l!==O.target&&!l.contains(O.target)&&(s=!0),e.a11y.clicked=!0},F=()=>{s=!1,requestAnimationFrame(()=>{requestAnimationFrame(()=>{e.destroyed||(e.a11y.clicked=!1)})})},$=O=>{u=new Date().getTime()},X=O=>{if(e.a11y.clicked||!e.params.a11y.scrollOnFocus||new Date().getTime()-u<100)return;const P=O.target.closest(`.${e.params.slideClass}, swiper-slide`);if(!P||!e.slides.includes(P))return;l=P;const B=e.virtual&&e.params.virtual.enabled,ne=(B?parseInt(P.getAttribute("data-swiper-slide-index"),10):e.slides.indexOf(P))===e.activeIndex,z=e.params.watchSlidesProgress&&e.visibleSlides&&e.visibleSlides.includes(P);ne||z||O.sourceCapabilities&&O.sourceCapabilities.firesTouchEvents||(e.isHorizontal()?e.el.scrollLeft=0:e.el.scrollTop=0,requestAnimationFrame(()=>{s||(e.params.loop?e.slideToLoop(e.getSlideIndexWhenGrid(parseInt(P.getAttribute("data-swiper-slide-index"))),0):B?e.slideTo(e.getSlideIndexWhenGrid(parseInt(P.getAttribute("data-swiper-slide-index"),10)),0):e.slideTo(e.getSlideIndexWhenGrid(e.slides.indexOf(P)),0),s=!1)}))},te=()=>{const O=e.params.a11y;O.itemRoleDescriptionMessage&&v(e.slides,O.itemRoleDescriptionMessage),O.slideRole&&g(e.slides,O.slideRole);const P=e.slides.length;O.slideLabelMessage&&e.slides.forEach((B,ne)=>{const z=e.params.loop?parseInt(B.getAttribute("data-swiper-slide-index"),10):ne,Z=O.slideLabelMessage.replace(/\{\{index\}\}/,z+1).replace(/\{\{slidesLength\}\}/,P);w(B,Z)})},U=()=>{const O=e.params.a11y;e.el.append(a);const P=e.el;O.containerRoleDescriptionMessage&&v(P,O.containerRoleDescriptionMessage),O.containerMessage&&w(P,O.containerMessage),O.containerRole&&g(P,O.containerRole);const B=e.wrapperEl,ne=O.id||B.getAttribute("id")||`swiper-wrapper-${d(16)}`;if(k(B,ne),O.wrapperLiveRegion){const se=e.params.autoplay&&e.params.autoplay.enabled?"off":"polite";T(B,se)}te();let{nextEl:z,prevEl:Z}=e.navigation?e.navigation:{};z=Dt(z),Z=Dt(Z),z&&z.forEach(se=>L(se,ne,O.nextSlideMessage)),Z&&Z.forEach(se=>L(se,ne,O.prevSlideMessage)),_()&&Dt(e.pagination.el).forEach(ce=>{ce.addEventListener("keydown",j)}),cn().addEventListener("visibilitychange",$),e.el.addEventListener("focus",X,!0),e.el.addEventListener("pointerdown",W,!0),e.el.addEventListener("pointerup",F,!0)};function ee(){a&&a.remove();let{nextEl:O,prevEl:P}=e.navigation?e.navigation:{};O=Dt(O),P=Dt(P),O&&O.forEach(ne=>ne.removeEventListener("keydown",j)),P&&P.forEach(ne=>ne.removeEventListener("keydown",j)),_()&&Dt(e.pagination.el).forEach(z=>{z.removeEventListener("keydown",j)}),cn().removeEventListener("visibilitychange",$),e.el&&typeof e.el!="string"&&(e.el.removeEventListener("focus",X,!0),e.el.removeEventListener("pointerdown",W,!0),e.el.removeEventListener("pointerup",F,!0))}n("beforeInit",()=>{a=Zu("span",e.params.a11y.notificationClass),a.setAttribute("aria-live","assertive"),a.setAttribute("aria-atomic","true")}),n("afterInit",()=>{e.params.a11y.enabled&&U()}),n("slidesLengthChange snapGridLengthChange slidesGridLengthChange",()=>{e.params.a11y.enabled&&te()}),n("fromEdge toEdge afterInit lock unlock",()=>{e.params.a11y.enabled&&D()}),n("paginationUpdate",()=>{e.params.a11y.enabled&&N()}),n("destroy",()=>{e.params.a11y.enabled&&ee()})}function Rw({swiper:e,extendParams:t,on:n,emit:a,params:s}){e.autoplay={running:!1,paused:!1,timeLeft:0},t({autoplay:{enabled:!1,delay:3e3,waitForTransition:!0,disableOnInteraction:!1,stopOnLastSlide:!1,reverseDirection:!1,pauseOnMouseEnter:!1}});let l,u,f=s&&s.autoplay?s.autoplay.delay:3e3,d=s&&s.autoplay?s.autoplay.delay:3e3,h,m=new Date().getTime(),g,v,x,w,k,T;function C(P){!e||e.destroyed||!e.wrapperEl||P.target===e.wrapperEl&&(e.wrapperEl.removeEventListener("transitionend",C),!(T||P.detail&&P.detail.bySwiperTouchMove)&&W())}const A=()=>{if(e.destroyed||!e.autoplay.running)return;e.autoplay.paused?g=!0:g&&(d=h,g=!1);const P=e.autoplay.paused?h:m+d-new Date().getTime();e.autoplay.timeLeft=P,a("autoplayTimeLeft",P,P/f),u=requestAnimationFrame(()=>{A()})},j=()=>{let P;return e.virtual&&e.params.virtual.enabled?P=e.slides.find(ne=>ne.classList.contains("swiper-slide-active")):P=e.slides[e.activeIndex],P?parseInt(P.getAttribute("data-swiper-autoplay"),10):void 0},D=()=>{let P=e.params.autoplay.delay;const B=j();return!Number.isNaN(B)&&B>0&&(P=B),P},R=P=>{if(e.destroyed||!e.autoplay.running)return;cancelAnimationFrame(u),A();let B=P;typeof B>"u"&&(B=D(),f=B,d=B),h=B;const ne=e.params.speed,z=()=>{!e||e.destroyed||(e.params.autoplay.reverseDirection?!e.isBeginning||e.params.loop||e.params.rewind?(e.slidePrev(ne,!0,!0),a("autoplay")):e.params.autoplay.stopOnLastSlide||(e.slideTo(e.slides.length-1,ne,!0,!0),a("autoplay")):!e.isEnd||e.params.loop||e.params.rewind?(e.slideNext(ne,!0,!0),a("autoplay")):e.params.autoplay.stopOnLastSlide||(e.slideTo(0,ne,!0,!0),a("autoplay")),e.params.cssMode&&(m=new Date().getTime(),requestAnimationFrame(()=>{R()})))};return B>0?(clearTimeout(l),l=setTimeout(()=>{z()},B)):requestAnimationFrame(()=>{z()}),B},_=()=>{m=new Date().getTime(),e.autoplay.running=!0,R(),a("autoplayStart")},N=()=>{e.autoplay.running=!1,clearTimeout(l),cancelAnimationFrame(u),a("autoplayStop")},L=(P,B)=>{if(e.destroyed||!e.autoplay.running)return;clearTimeout(l),P||(k=!0);const ne=()=>{a("autoplayPause"),e.params.autoplay.waitForTransition?e.wrapperEl.addEventListener("transitionend",C):W()};if(e.autoplay.paused=!0,B){ne();return}h=(h||e.params.autoplay.delay)-(new Date().getTime()-m),!(e.isEnd&&h<0&&!e.params.loop)&&(h<0&&(h=0),ne())},W=()=>{e.isEnd&&h<0&&!e.params.loop||e.destroyed||!e.autoplay.running||(m=new Date().getTime(),k?(k=!1,R(h)):R(),e.autoplay.paused=!1,a("autoplayResume"))},F=()=>{if(e.destroyed||!e.autoplay.running)return;const P=cn();P.visibilityState==="hidden"&&(k=!0,L(!0)),P.visibilityState==="visible"&&W()},$=P=>{P.pointerType==="mouse"&&(k=!0,T=!0,!(e.animating||e.autoplay.paused)&&L(!0))},X=P=>{P.pointerType==="mouse"&&(T=!1,e.autoplay.paused&&W())},te=()=>{e.params.autoplay.pauseOnMouseEnter&&(e.el.addEventListener("pointerenter",$),e.el.addEventListener("pointerleave",X))},U=()=>{e.el&&typeof e.el!="string"&&(e.el.removeEventListener("pointerenter",$),e.el.removeEventListener("pointerleave",X))},ee=()=>{cn().addEventListener("visibilitychange",F)},O=()=>{cn().removeEventListener("visibilitychange",F)};n("init",()=>{e.params.autoplay.enabled&&(te(),ee(),_())}),n("destroy",()=>{U(),O(),e.autoplay.running&&N()}),n("_freeModeStaticRelease",()=>{(x||k)&&W()}),n("_freeModeNoMomentumRelease",()=>{e.params.autoplay.disableOnInteraction?N():L(!0,!0)}),n("beforeTransitionStart",(P,B,ne)=>{e.destroyed||!e.autoplay.running||(ne||!e.params.autoplay.disableOnInteraction?L(!0,!0):N())}),n("sliderFirstMove",()=>{if(!(e.destroyed||!e.autoplay.running)){if(e.params.autoplay.disableOnInteraction){N();return}v=!0,x=!1,k=!1,w=setTimeout(()=>{k=!0,x=!0,L(!0)},200)}}),n("touchEnd",()=>{if(!(e.destroyed||!e.autoplay.running||!v)){if(clearTimeout(w),clearTimeout(l),e.params.autoplay.disableOnInteraction){x=!1,v=!1;return}x&&e.params.cssMode&&W(),x=!1,v=!1}}),n("slideChange",()=>{e.destroyed||!e.autoplay.running||e.autoplay.paused&&(h=D(),f=D())}),Object.assign(e.autoplay,{start:_,stop:N,pause:L,resume:W})}function GB(e){const{effect:t,swiper:n,on:a,setTranslate:s,setTransition:l,overwriteParams:u,perspective:f,recreateShadows:d,getEffectParams:h}=e;a("beforeInit",()=>{if(n.params.effect!==t)return;n.classNames.push(`${n.params.containerModifierClass}${t}`),f&&f()&&n.classNames.push(`${n.params.containerModifierClass}3d`);const g=u?u():{};Object.assign(n.params,g),Object.assign(n.originalParams,g)}),a("setTranslate _virtualUpdated",()=>{n.params.effect===t&&s()}),a("setTransition",(g,v)=>{n.params.effect===t&&l(v)}),a("transitionEnd",()=>{if(n.params.effect===t&&d){if(!h||!h().slideShadows)return;n.slides.forEach(g=>{g.querySelectorAll(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").forEach(v=>v.remove())}),d()}});let m;a("virtualUpdate",()=>{n.params.effect===t&&(n.slides.length||(m=!0),requestAnimationFrame(()=>{m&&n.slides&&n.slides.length&&(s(),m=!1)}))})}function WB(e,t){const n=mw(t);return n!==t&&(n.style.backfaceVisibility="hidden",n.style["-webkit-backface-visibility"]="hidden"),n}function KB({swiper:e,duration:t,transformElements:n,allSlides:a}){const{activeIndex:s}=e;if(e.params.virtualTranslate&&t!==0){let l=!1,u;u=n,u.forEach(f=>{CP(f,()=>{if(l||!e||e.destroyed)return;l=!0,e.animating=!1;const d=new window.CustomEvent("transitionend",{bubbles:!0,cancelable:!0});e.wrapperEl.dispatchEvent(d)})})}}function YB({swiper:e,extendParams:t,on:n}){t({fadeEffect:{crossFade:!1}}),GB({effect:"fade",swiper:e,on:n,setTranslate:()=>{const{slides:l}=e,u=e.params.fadeEffect;for(let f=0;f<l.length;f+=1){const d=e.slides[f];let m=-d.swiperSlideOffset;e.params.virtualTranslate||(m-=e.translate);let g=0;e.isHorizontal()||(g=m,m=0);const v=e.params.fadeEffect.crossFade?Math.max(1-Math.abs(d.progress),0):1+Math.min(Math.max(d.progress,-1),0),x=WB(u,d);x.style.opacity=v,x.style.transform=`translate3d(${m}px, ${g}px, 0px)`}},setTransition:l=>{const u=e.slides.map(f=>mw(f));u.forEach(f=>{f.style.transitionDuration=`${l}ms`}),KB({swiper:e,duration:l,transformElements:u,allSlides:!0})},overwriteParams:()=>({slidesPerView:1,slidesPerGroup:1,watchSlidesProgress:!0,spaceBetween:0,virtualTranslate:!e.params.cssMode})})}const XB=K.div`
  display: grid;
  gap: 20px;
`,ZB=K.div`
  display: grid;
  gap: 10px;
`,QB=K.h3`
  font-size: 18px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.88);
`,JB=K.div`
  overflow: hidden;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(10, 14, 26, 0.86);
  padding: 14px;

  .partners-swiper {
    overflow: visible;
  }

  .partners-swiper .swiper-wrapper {
    align-items: stretch;
    transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  }

  .partners-swiper .swiper-slide {
    height: auto;
    display: flex;
    transition: transform 480ms ease, opacity 480ms ease;
  }

  .partners-swiper .swiper-slide:not(.swiper-slide-active) {
    opacity: 0.92;
  }

  .partners-swiper .swiper-slide-active {
    opacity: 1;
  }
`,eI=K.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  align-items: stretch;

  @media (max-width: 1023px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 639px) {
    grid-template-columns: 1fr;
  }
`,tI=K.article`
  position: relative;
  width: 100%;
  min-height: 300px;
  border-radius: 22px;
  border: 1px solid rgba(255, 207, 130, 0.32);
  color: #fef6df;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  isolation: isolate;
  background:
    linear-gradient(180deg, rgba(19, 24, 38, 0.86), rgba(10, 13, 23, 0.96)),
    rgba(10, 14, 26, 0.92);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.06),
    0 16px 40px rgba(0, 0, 0, 0.28);
  transition:
    transform 520ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 520ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 520ms cubic-bezier(0.22, 1, 0.36, 1);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.06), transparent 22%);
    opacity: 0.55;
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(255, 219, 162, 0.48);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.08),
      0 24px 54px rgba(0, 0, 0, 0.38);
  }

  &:hover .card-bg {
    transform: scale(1.08);
    filter: saturate(1.06) brightness(1.04);
  }

  &:hover .card-overlay {
    opacity: 0.88;
  }

  &:hover .card-content {
    transform: translateY(-4px);
  }

  &:hover .badge-icon {
    transform: translateY(-2px) scale(1.04);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.12),
      0 12px 24px rgba(0, 0, 0, 0.22);
  }
`,nI=K.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  background-image: ${({$backgroundImage:e})=>e?`url(${e})`:"linear-gradient(130deg, rgba(255, 180, 90, 0.22), rgba(79, 141, 255, 0.18))"};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  transform: scale(1);
  transition:
    transform 780ms cubic-bezier(0.22, 1, 0.36, 1),
    filter 780ms cubic-bezier(0.22, 1, 0.36, 1);
  filter: saturate(0.96) brightness(0.94);
`,iI=K.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(
      180deg,
      rgba(8, 12, 22, 0.36) 0%,
      rgba(8, 12, 22, 0.52) 34%,
      rgba(8, 12, 22, 0.82) 72%,
      rgba(8, 12, 22, 0.95) 100%
    ),
    linear-gradient(180deg, rgba(255, 214, 148, 0.05), transparent 24%);
  opacity: 1;
  transition: opacity 560ms cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
`,aI=K.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 100%;
  padding: 18px;
  transition: transform 560ms cubic-bezier(0.22, 1, 0.36, 1);

  @media (max-width: 767px) {
    padding: 16px;
  }
`,rI=K.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`,sI=K.div`
  margin-top: auto;
  display: grid;
  gap: 10px;
  max-width: 20ch;
  width: 100%;
`,oI=K.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.18);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  transition:
    transform 520ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 520ms cubic-bezier(0.22, 1, 0.36, 1);
`,lI=K.span`
  color: #ffdba2;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
`,cI=K.span`
  color: #fff4dc;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.01em;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  backface-visibility: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`,uI=K.span`
  color: rgba(255, 255, 255, 0.86);
  font-size: 14px;
  line-height: 1.5;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.18);
  backface-visibility: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`,dI={0:{slidesPerView:1.08},560:{slidesPerView:1.35},768:{slidesPerView:2},1024:{slidesPerView:3},1440:{slidesPerView:3.45}},fI=e=>Math.max(1,...Object.values(e).map(({slidesPerView:t})=>Math.ceil(t))),hI=[{title:"Trusted Technologies",direction:"left",speed:68,autoplay:!0,items:[{label:"React",description:"UI",group:"Tech"},{label:"TypeScript",description:"Typing",group:"Tech"},{label:"SEO",description:"Visibility",group:"Growth"},{label:"Analytics",description:"Data",group:"Growth"},{label:"Automation",description:"Ops",group:"AI"}]}],pI=({backgroundImage:e})=>{const t=E.useRef(null),[n,a]=E.useState(!e);return E.useEffect(()=>{const s=t.current;if(!s||!e||n)return;if(!("IntersectionObserver"in window)){a(!0);return}const l=new IntersectionObserver(([u])=>{u.isIntersecting&&(a(!0),l.disconnect())},{rootMargin:"600px",threshold:0});return l.observe(s),()=>l.disconnect()},[e,n]),b.jsx(nI,{ref:t,className:"card-bg",$backgroundImage:n?e:void 0})},Ow=({rows:e=hI,variant:t="carousel"})=>{const n=(a,s)=>b.jsxs(tI,{children:[b.jsx(pI,{backgroundImage:a.backgroundImage}),b.jsx(iI,{className:"card-overlay"}),b.jsxs(aI,{className:"card-content",children:[b.jsxs(rI,{children:[a.icon?b.jsx(oI,{className:"badge-icon",style:{color:a.iconColor??"#fff",background:a.iconBg??"rgba(255,255,255,.18)"},children:a.icon}):null,a.group?b.jsx(lI,{children:a.group}):null]}),b.jsxs(sI,{children:[b.jsx(cI,{className:"badge-title",children:a.label}),a.description?b.jsx(uI,{className:"badge-desc",children:a.description}):null]})]})]},s);return b.jsx(XB,{children:e.map((a,s)=>{const l=Math.max((a.speed??60)*54,3200),u=a.autoplay??!0,f=a.transitionSpeed??1400,d=a.breakpoints??dI,h=fI(d),m=a.items.length>=h+1;return b.jsxs(ZB,{children:[a.title?b.jsx(fe.div,{initial:{opacity:0,y:10},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.5},transition:{duration:.6,ease:$i},children:b.jsx(QB,{children:a.title})}):null,t==="grid"?b.jsx(eI,{children:a.items.map((g,v)=>n(g,`${g.group??"group"}-${g.label}-${v}`))}):b.jsx(JB,{children:b.jsx(t0,{modules:[jw,Rw,Mw],className:"partners-swiper",spaceBetween:a.spaceBetween??16,speed:f,loop:m,watchSlidesProgress:!0,allowTouchMove:!0,grabCursor:!0,keyboard:{enabled:!0},autoplay:u?{delay:a.autoplayDelay??l,disableOnInteraction:!1,pauseOnMouseEnter:!0,reverseDirection:a.direction==="right"}:!1,breakpoints:d,children:a.items.map((g,v)=>b.jsx(n0,{children:n(g,`${g.group??"group"}-${g.label}-${v}-card`)},`${g.group??"group"}-${g.label}-${v}`))})})]},`${a.title??"row"}-${s}`)})})},mI="/assets/Gvcmlzyt.webp",gI="/assets/DMfOHcKA.webp",bI="/assets/DK63cVku.webp",yI="/assets/BckrnzvJ.webp",vI="/assets/PRNegZW8.webp",xI="/assets/BtzvXt_W.webp",wI="/assets/IjmtFTJl.webp",SI="/assets/BFmR8POY.webp",kI="/assets/BtUGNtmA.webp",EI="/assets/CK1iLHkd.webp",TI="/assets/Cr2Ks71z.webp",AI="/assets/IZ5Eu2dY.webp",CI=K.div`
  .marquee-wrap {
    margin-top: 10px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    overflow: hidden;
    background: rgba(255, 255, 255, 0.02);
  }
`,MI=()=>{const{t:e}=Ht(),t=E.useMemo(()=>[{label:e("home.marquee.items.handwerk",{defaultValue:"Handwerk"}),icon:b.jsx(i3,{}),backgroundImage:xI},{label:e("home.marquee.items.praxen",{defaultValue:"Praxen"}),icon:b.jsx(a3,{}),backgroundImage:kI},{label:e("home.marquee.items.werkstaetten",{defaultValue:"Werkstätten"}),icon:b.jsx(r3,{}),backgroundImage:AI},{label:e("home.marquee.items.gastronomie",{defaultValue:"Gastronomie"}),icon:b.jsx(TR,{}),backgroundImage:vI},{label:e("home.marquee.items.beauty",{defaultValue:"Beauty"}),icon:b.jsx(SR,{}),backgroundImage:mI},{label:e("home.marquee.items.immobilien",{defaultValue:"Immobilien"}),icon:b.jsx(Hj,{}),backgroundImage:wI},{label:e("home.marquee.items.kanzlei",{defaultValue:"Kanzlei"}),icon:b.jsx($j,{}),backgroundImage:SI},{label:e("home.marquee.items.fitness",{defaultValue:"Fitness"}),icon:b.jsx(eR,{}),backgroundImage:yI},{label:e("home.marquee.items.reinigung",{defaultValue:"Reinigung"}),icon:b.jsx(Uj,{}),backgroundImage:EI},{label:e("home.marquee.items.transport",{defaultValue:"Transport"}),icon:b.jsx(ER,{}),backgroundImage:TI},{label:e("home.marquee.items.coaching",{defaultValue:"Coaching"}),icon:b.jsx(Gj,{}),backgroundImage:bI},{label:e("home.marquee.items.bildung",{defaultValue:"Bildung"}),icon:b.jsx(oR,{}),backgroundImage:gI}],[e]),n=E.useMemo(()=>[{direction:"left",speed:52,items:t}],[t]);return b.jsx(CI,{children:b.jsxs(fe.section,{className:"section marquee-wrap","aria-label":e("home.marquee.aria",{defaultValue:"Branchen"}),initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.2},variants:ni,children:[b.jsxs("div",{className:"section-header",children:[b.jsx("h2",{children:e("home.marquee.title",{defaultValue:"Branchen, mit denen wir arbeiten"})}),b.jsx("p",{className:"section-description",children:e("home.marquee.desc",{defaultValue:"Wählen Sie eine Richtung und sehen Sie passende Stilbeispiele. So bauen wir schneller ein präzises Angebot für Ihr Unternehmen."})})]}),b.jsx(Ow,{rows:n})]})})},jI="/assets/BVvsiH6U.webp",RI="/assets/Co1-BqUJ.webp",OI="/assets/DSrWcEwi.webp",LI="/assets/CFJ54SCL.webp",zI="/assets/DoeIru-7.webp",DI="/assets/B_VPuUne.webp",NI="/assets/BEncQ5df.webp",VI="/assets/j8BI9I9f.webp",_I="/assets/dAfSMHcX.webp",PI="/assets/BJp0QHqB.webp",BI="/assets/E4_FHMBf.webp",II="/assets/DBP5FTkd.webp",$I="/assets/t1DMV2sG.webp",UI=()=>{const{t:e}=Ht(),t=E.useMemo(()=>[{title:e("home.partnersTitle",{defaultValue:"Highlights, Zielgruppen und Leistungen"}),direction:"right",speed:68,autoplay:!0,autoplayDelay:2600,transitionSpeed:2400,spaceBetween:20,breakpoints:{0:{slidesPerView:1.05},768:{slidesPerView:2},1200:{slidesPerView:3},1536:{slidesPerView:4}},items:[{group:e("home.groups.highlights",{defaultValue:"Highlights"}),label:e("home.partners.fastLoad.title",{defaultValue:"Schnell geladen"}),description:e("home.partners.fastLoad.desc",{defaultValue:"Seite lädt in Sekunden"}),icon:b.jsx(e3,{}),iconColor:"#FFD25F",iconBg:"rgba(255,210,95,.2)",backgroundImage:VI},{group:e("home.groups.highlights",{defaultValue:"Highlights"}),label:e("home.partners.moreLeads.title",{defaultValue:"Mehr Anfragen"}),description:e("home.partners.moreLeads.desc",{defaultValue:"Mehr Kontakte über Formulare"}),icon:b.jsx(Wj,{}),iconColor:"#58D68D",iconBg:"rgba(88,214,141,.2)",backgroundImage:DI},{group:e("home.groups.highlights",{defaultValue:"Highlights"}),label:e("home.partners.clearPrices.title",{defaultValue:"Klare Preise"}),description:e("home.partners.clearPrices.desc",{defaultValue:"Du kennst Kosten im Voraus"}),icon:b.jsx(n3,{}),iconColor:"#5DADE2",iconBg:"rgba(93,173,226,.2)",backgroundImage:LI},{group:e("home.groups.highlights",{defaultValue:"Highlights"}),label:e("home.partners.personalHelp.title",{defaultValue:"Persönliche Hilfe"}),description:e("home.partners.personalHelp.desc",{defaultValue:"Direkter Support ohne Warteschlange"}),icon:b.jsx(lR,{}),iconColor:"#F5B7B1",iconBg:"rgba(245,183,177,.2)",backgroundImage:NI},{group:e("home.groups.forWhom",{defaultValue:"Für wen"}),label:e("home.partners.handwerker.title",{defaultValue:"Handwerker"}),description:e("home.partners.handwerker.desc",{defaultValue:"Anfragen pro Stadt und Leistung"}),icon:b.jsx(i3,{}),iconColor:"#F8C471",iconBg:"rgba(248,196,113,.2)",backgroundImage:OI},{group:e("home.groups.forWhom",{defaultValue:"Für wen"}),label:e("home.partners.praxen.title",{defaultValue:"Praxen"}),description:e("home.partners.praxen.desc",{defaultValue:"Patienten finden schneller Termine"}),icon:b.jsx(a3,{}),iconColor:"#EC7063",iconBg:"rgba(236,112,99,.2)",backgroundImage:RI},{group:e("home.groups.forWhom",{defaultValue:"Für wen"}),label:e("home.partners.werkstaetten.title",{defaultValue:"Werkstätten"}),description:e("home.partners.werkstaetten.desc",{defaultValue:"Klare Service-Seiten mit Tracking"}),icon:b.jsx(r3,{}),iconColor:"#AF7AC5",iconBg:"rgba(175,122,197,.2)",backgroundImage:$I},{group:e("home.groups.forWhom",{defaultValue:"Für wen"}),label:e("home.partners.localServices.title",{defaultValue:"Lokale Services"}),description:e("home.partners.localServices.desc",{defaultValue:"Mehr Sichtbarkeit vor Ort"}),icon:b.jsx(gR,{}),iconColor:"#E74C3C",iconBg:"rgba(231,76,60,.2)",backgroundImage:zI},{group:e("home.groups.services",{defaultValue:"Leistungen"}),label:e("home.partners.websites.title",{defaultValue:"Websites"}),description:e("home.partners.websites.desc",{defaultValue:"Modern, schnell, mobil optimiert"}),icon:b.jsx(sR,{}),iconColor:"#48C9B0",iconBg:"rgba(72,201,176,.2)",backgroundImage:II},{group:e("home.groups.services",{defaultValue:"Leistungen"}),label:e("home.partners.webApps.title",{defaultValue:"Web-Apps"}),description:e("home.partners.webApps.desc",{defaultValue:"Tools für Team und Kunden"}),icon:b.jsx(Jj,{}),iconColor:"#85C1E9",iconBg:"rgba(133,193,233,.2)",backgroundImage:BI},{group:e("home.groups.services",{defaultValue:"Leistungen"}),label:e("home.partners.aiIntegration.title",{defaultValue:"AI Integration"}),description:e("home.partners.aiIntegration.desc",{defaultValue:"Chatbot für Fragen und Leads"}),icon:b.jsx(vR,{}),iconColor:"#F7DC6F",iconBg:"rgba(247,220,111,.2)",backgroundImage:jI},{group:e("home.groups.services",{defaultValue:"Leistungen"}),label:e("home.partners.socialMedia.title",{defaultValue:"Social Media"}),description:e("home.partners.socialMedia.desc",{defaultValue:"Website + Instagram/Meta verbunden"}),icon:b.jsx(wR,{}),iconColor:"#5DADE2",iconBg:"rgba(93,173,226,.2)",backgroundImage:PI},{group:e("home.groups.services",{defaultValue:"Leistungen"}),label:e("home.partners.socialAds.title",{defaultValue:"Social Ads"}),description:e("home.partners.socialAds.desc",{defaultValue:"Gezielte Werbung mit messbaren Ergebnissen"}),icon:b.jsx(Fj,{}),iconColor:"#F1948A",iconBg:"rgba(241,148,138,.2)",backgroundImage:_I}]}],[e]);return b.jsxs(fe.section,{className:"section",initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.2},variants:ni,children:[b.jsxs("div",{className:"section-header",children:[b.jsx("h2",{children:e("home.partnersSection.title",{defaultValue:"Vorteile und Einsatzbereiche"})}),b.jsx("p",{className:"section-description",children:e("home.partnersSection.desc",{defaultValue:"Welche Aufgaben wir abdecken und für welche lokalen Unternehmen wir am häufigsten Websites und Lead-Funnels umsetzen."})})]}),b.jsx(Ow,{rows:t,variant:"carousel"})]})},HI=K.div`
  .sticky-process-grid {
    display: grid;
    grid-template-columns: 380px 1fr;
    gap: 22px;
    align-items: start;
  }

  .sticky-steps {
    position: relative;
    padding: 10px 0;
    display: grid;
    gap: 10px;
  }

  .sticky-steps::before {
    content: '';
    position: absolute;
    left: 22px;
    top: 12px;
    bottom: 12px;
    width: 1px;
    background: linear-gradient(
      180deg,
      rgba(246, 211, 101, 0),
      rgba(246, 211, 101, 0.25),
      rgba(37, 99, 235, 0.18),
      rgba(246, 211, 101, 0)
    );
  }

  .sticky-step {
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 14px 14px 52px;
    border-radius: 16px;
    background: rgba(17, 18, 24, 0.58);
    border: 1px solid rgba(255, 255, 255, 0.08);
    transition:
      transform 220ms ease,
      border-color 220ms ease,
      box-shadow 220ms ease;
    margin: 12px 0;
    cursor: pointer;
    overflow: hidden;
    width: 100%;
    text-align: left;
    appearance: none;
    outline: none;
  }

  .sticky-step span {
    position: absolute;
    left: 12px;
    width: 28px;
    height: 28px;
    display: grid;
    place-items: center;
    border-radius: 999px;
    font-weight: 800;
    font-size: 12px;
    color: rgba(11, 11, 15, 0.95);
    background: linear-gradient(90deg, #b8860b, #f6d365, #d4af37);
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.35);
  }

  .sticky-step p {
    margin: 0;
    color: rgba(255, 255, 255, 0.92);
    font-weight: 600;
  }

  .sticky-step::after {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    background: linear-gradient(
      90deg,
      rgba(184, 134, 11, 0.85),
      rgba(246, 211, 101, 0.85),
      rgba(212, 175, 55, 0.85),
      rgba(37, 99, 235, 0.65)
    );
    background-size: 220% 220%;
    opacity: 0;
    transition: opacity 220ms ease;
    -webkit-mask:
      linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask:
      linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    mask-composite: exclude;
    padding: 1px;
    pointer-events: none;
  }

  .sticky-step:hover {
    transform: translateY(-2px);
    border-color: rgba(246, 211, 101, 0.18);
    box-shadow: 0 16px 34px rgba(0, 0, 0, 0.45);
  }

  .sticky-step:hover::after {
    opacity: 0.55;
  }

  .sticky-step:focus-visible {
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.35), 0 18px 42px rgba(0, 0, 0, 0.55);
  }

  .sticky-step.active {
    transform: translateY(-3px);
    border-color: rgba(246, 211, 101, 0.28);
    box-shadow: 0 18px 42px rgba(0, 0, 0, 0.55);
  }

  .sticky-step.active::after {
    opacity: 0.95;
  }

  .sticky-process-card {
    position: sticky;
    top: 0px;
    border-radius: 20px;
    background: rgba(17, 18, 24, 0.62);
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.55);
    overflow: hidden;
  }

  .sticky-process-card::before {
    content: '';
    position: absolute;
    inset: -40%;
    background:
      radial-gradient(circle at 30% 20%, rgba(246, 211, 101, 0.22), transparent 55%),
      radial-gradient(circle at 70% 30%, rgba(37, 99, 235, 0.18), transparent 58%);
    filter: blur(26px);
    opacity: 0.9;
    pointer-events: none;
  }

  .sticky-process-card h3 {
    position: relative;
    color: rgba(255, 255, 255, 0.98);
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.6);
  }

  .sticky-process-card p {
    position: relative;
    color: rgba(255, 255, 255, 0.93);
    opacity: 1;
    line-height: 1.6;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.6);
  }

  .process-swiper {
    position: relative;
    z-index: 1;
  }

  .process-slide {
    position: relative;
    min-height: 320px;
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.1);
    padding: 18px;
  }

  .process-slide::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: var(--process-bg);
    background-size: cover;
    background-position: center;
    transform: scale(1.03);
  }

  .process-slide::after {
    content: '';
    position: absolute;
    inset: 0;
    background:
      linear-gradient(160deg, rgba(6, 10, 18, 0.72), rgba(6, 10, 18, 0.92)),
      radial-gradient(480px 240px at 80% 20%, rgba(246, 211, 101, 0.14), transparent 72%);
  }

  .process-content {
    position: relative;
    z-index: 2;
    display: grid;
    align-content: start;
    gap: 10px;
    padding: 6px;
    max-width: 560px;
  }

  .process-kicker {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .process-chip {
    font-size: 12px;
    font-weight: 800;
    padding: 6px 10px;
    border-radius: 999px;
    background: rgba(8, 12, 22, 0.62);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: rgba(255, 255, 255, 0.96);
  }

  .process-chip.subtle {
    opacity: 0.75;
    font-weight: 700;
  }

  .process-nav {
    margin-top: 10px;
    display: flex;
    gap: 10px;
  }

  .nav-btn {
    padding: 10px 12px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.08);
    color: rgba(255, 255, 255, 0.92);
    cursor: pointer;
    transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;
  }

  .nav-btn:hover {
    transform: translateY(-1px);
    border-color: rgba(246, 211, 101, 0.18);
    box-shadow: 0 10px 22px rgba(0, 0, 0, 0.35);
  }

  .nav-btn:disabled {
    opacity: 0.4;
    cursor: default;
    transform: none;
    box-shadow: none;
  }

  .nav-btn.primary {
    border-color: rgba(246, 211, 101, 0.22);
  }

  @media (max-width: 1023px) {
    .sticky-process-grid {
      grid-template-columns: 1fr;
    }

    .sticky-steps {
      position: static;
    }

    .sticky-process-card {
      position: static;
    }

    .process-slide {
      min-height: 280px;
    }
  }

  @media (min-width: 1024px) and (max-width: 1279px) {
    .sticky-process-grid {
      grid-template-columns: 0.86fr 1.14fr;
    }

    .sticky-steps {
      position: sticky;
      top: 96px;
    }
  }

  @media (min-width: 1280px) and (max-width: 1439px) {
    .sticky-process-grid {
      grid-template-columns: 0.86fr 1.14fr;
    }

    .sticky-steps {
      position: sticky;
      top: 98px;
    }
  }

  @media (min-width: 1440px) {
    .sticky-process-grid {
      grid-template-columns: 0.86fr 1.14fr;
    }

    .sticky-steps {
      position: sticky;
      top: 102px;
    }
  }
`,FI=()=>{const{t:e}=Ht(),[t,n]=E.useState(0),a=E.useRef(null),s=l=>{var u;(u=a.current)==null||u.slideTo(l)};return b.jsx(HI,{children:b.jsxs(fe.section,{className:"section sticky-process",initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.18},variants:ni,children:[b.jsxs("div",{className:"section-header",children:[b.jsx("h2",{children:e("home.process.title",{defaultValue:"Wie wir arbeiten"})}),b.jsx("p",{className:"section-description",children:e("home.process.desc",{defaultValue:"Ein transparenter Prozess ohne unnötige Schritte: vom kurzen Briefing bis zu Launch und Optimierung mit klaren Deadlines."})})]}),b.jsxs("div",{className:"sticky-process-grid",children:[b.jsx(fe.div,{className:"sticky-steps",role:"tablist","aria-label":e("home.process.aria",{defaultValue:"Projektphasen"}),variants:Ds,children:Mp.map((l,u)=>b.jsxs(fe.button,{className:`sticky-step ${t===u?"active":""}`,onClick:()=>s(u),type:"button",role:"tab","aria-selected":t===u,variants:zs,children:[b.jsx("span",{children:l.step}),b.jsx("p",{children:e(`home.process.steps.s${u+1}.title`,{defaultValue:["15-Minuten-Call","Prototyp in 48h","Entwicklung in 7-14 Tagen","Launch und Optimierung"][u]})})]},l.step))}),b.jsx(fe.article,{className:"sticky-process-card card",initial:{opacity:0,y:10,scale:.99},animate:{opacity:1,y:0,scale:1},transition:{duration:.32,ease:$i},children:b.jsx(t0,{modules:[Mw,jw,YB,Rw],effect:"fade",fadeEffect:{crossFade:!0},slidesPerView:1,speed:420,keyboard:{enabled:!0},autoplay:{delay:5e3,disableOnInteraction:!1,pauseOnMouseEnter:!0},onSwiper:l=>{a.current=l,n(l.activeIndex)},onSlideChange:l=>n(l.activeIndex),className:"process-swiper",children:Mp.map((l,u)=>b.jsx(n0,{children:b.jsx("div",{className:"process-slide",style:{"--process-bg":`url(${l.image})`},children:b.jsxs("div",{className:"process-content",children:[b.jsxs("div",{className:"process-kicker",children:[b.jsx("span",{className:"process-chip",children:l.step}),b.jsx("span",{className:"process-chip subtle",children:e("home.process.stage",{defaultValue:"Phase"})})]}),b.jsx("h3",{children:e(`home.process.steps.s${u+1}.title`,{defaultValue:["15-Minuten-Call","Prototyp in 48h","Entwicklung in 7-14 Tagen","Launch und Optimierung"][u]})}),b.jsx("p",{children:e(`home.process.steps.s${u+1}.text`,{defaultValue:["Wir klären Aufgabe, KPI und Deadline und stimmen sofort das Launch-Format ab.","Wir zeigen Seitenstruktur, CTA und Lead-Flow vor der Entwicklung.","Umsetzung, SEO-Basis, Integrationen und Analytics ohne unnötigen Overhead.","Wir gehen live, prüfen Conversion und liefern einen 30-Tage-Verbesserungsplan."][u]})}),b.jsxs("div",{className:"process-nav",children:[b.jsx("button",{type:"button",className:"nav-btn",onClick:()=>{var f;return(f=a.current)==null?void 0:f.slidePrev()},disabled:t===0,children:e("home.process.nav.prev",{defaultValue:"Zurück"})}),b.jsx("button",{type:"button",className:"nav-btn primary",onClick:()=>{var f;return(f=a.current)==null?void 0:f.slideNext()},disabled:t===Mp.length-1,children:e("home.process.nav.next",{defaultValue:"Weiter"})})]})]})})},`${l.step}-${u}`))})})]})]})})},qI="/assets/BKx-d127.webp",GI="/assets/BuFfS_-K.webp",WI="/assets/C0znksrk.webp",KI="https://github.com/Svitly4nyi-Vla2yslav",YI=[{id:"handwerk",image:GI,repoUrl:"https://github.com/Svitly4nyi-Vla2yslav/handwerk",liveUrl:"https://handwerken.netlify.app/",tags:["localLeads","services","fastContact"],translationKey:"home.projects.items.handwerk"},{id:"auto-werkstatt",image:qI,repoUrl:"https://github.com/Svitly4nyi-Vla2yslav/Auto-Werkstatt",liveUrl:"https://auto-werkstatt.netlify.app/",tags:["booking","faq","fastContact"],translationKey:"home.projects.items.autoWorkshop"},{id:"single-page_beauty_salon",image:WI,repoUrl:"https://github.com/Svitly4nyi-Vla2yslav/single-page_beauty_salon",liveUrl:"https://lumina-atelier-salon.netlify.app/",tags:["onePageWebsite","trust","booking"],translationKey:"home.projects.items.singlePageBeautySalon"}],XI=({image:e,title:t})=>b.jsxs("div",{className:"project-preview","aria-label":t,children:[b.jsx("img",{src:e,alt:t,loading:"lazy",decoding:"async",fetchPriority:"low"}),b.jsx("div",{className:"preview-overlay"})]}),ZI=K.div`
  .projects-section {
    width: 100%;
  }

  .projects-shell {
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
    padding: 104px 24px 96px;
  }

  .projects-header {
    width: 100%;
    margin: 0 auto 52px;
    padding: 0;
  }

  .section-kicker {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 18px;
    border: 1px solid rgba(246, 211, 101, 0.28);
    border-radius: 999px;
    padding: 7px 14px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgba(255, 236, 196, 0.88);
    background: rgba(246, 211, 101, 0.08);
    box-shadow: 0 0 24px rgba(246, 211, 101, 0.08);
  }

  .projects-header h2 {
    max-width: 820px;
    margin: 0 auto 18px;
    font-size: clamp(36px, 5vw, 56px);
    line-height: 1.08;
    text-wrap: balance;
  }

  .projects-header .section-description {
    max-width: 760px;
    margin: 0 auto;
    font-size: 18px;
    line-height: 1.65;
    color: rgba(255, 255, 255, 0.82);
  }

  .projects-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
    align-items: stretch;
  }

  .projects-grid .project-card {
    display: flex;
    flex-direction: column;
    gap: 0;
    height: 100%;
    padding: 16px;
    border-radius: 22px;
    text-align: center;
    transition:
      transform 340ms cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 340ms cubic-bezier(0.22, 1, 0.36, 1),
      border-color 340ms cubic-bezier(0.22, 1, 0.36, 1),
      background 340ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .project-preview {
    position: relative;
    overflow: hidden;
    border-radius: 18px;
    aspect-ratio: 16 / 10;
    min-height: 220px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background:
      radial-gradient(circle at top left, rgba(246, 211, 101, 0.14), transparent 42%),
      rgba(6, 10, 18, 0.94);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.08),
      0 18px 34px rgba(0, 0, 0, 0.28);
    transition:
      transform 360ms cubic-bezier(0.22, 1, 0.36, 1),
      border-color 360ms cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 360ms cubic-bezier(0.22, 1, 0.36, 1),
      filter 360ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .project-preview::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background:
      linear-gradient(180deg, rgba(255, 255, 255, 0.08), transparent 22%),
      linear-gradient(180deg, rgba(5, 8, 14, 0.22), transparent 32%);
    pointer-events: none;
  }

  .project-preview::after {
    content: '';
    position: absolute;
    inset: auto 10% 12px;
    height: 26px;
    z-index: 1;
    border-radius: 999px;
    background: radial-gradient(circle, rgba(246, 211, 101, 0.22), transparent 72%);
    opacity: 0;
    transform: scale(0.78);
    transition:
      opacity 360ms cubic-bezier(0.22, 1, 0.36, 1),
      transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
    pointer-events: none;
  }

  .project-preview img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    transition:
      transform 420ms cubic-bezier(0.22, 1, 0.36, 1),
      filter 420ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .project-preview .preview-overlay {
    position: absolute;
    inset: 0;
    z-index: 2;
    background:
      linear-gradient(180deg, rgba(8, 12, 20, 0.08) 0%, rgba(8, 12, 20, 0.24) 42%, rgba(8, 12, 20, 0.72) 100%),
      radial-gradient(460px 220px at 15% 10%, rgba(246, 211, 101, 0.16), transparent 56%);
    opacity: 1;
    transition:
      opacity 360ms cubic-bezier(0.22, 1, 0.36, 1),
      background 360ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .project-card:hover {
    transform: translateY(-8px) scale(1.01);
    box-shadow: 0 26px 48px rgba(0, 0, 0, 0.34);
  }

  .project-card:hover .project-preview {
    transform: translateY(-3px) scale(1.01);
    border-color: rgba(246, 211, 101, 0.5);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.1),
      inset 0 18px 26px rgba(255, 255, 255, 0.04),
      0 24px 42px rgba(0, 0, 0, 0.34),
      0 0 0 1px rgba(246, 211, 101, 0.16);
    filter: saturate(1.05);
  }

  .project-card:hover .project-preview img {
    transform: scale(1.055);
    filter: saturate(1.08) brightness(1.03);
  }

  .project-card:hover .project-preview::after {
    opacity: 1;
    transform: scale(1);
  }

  .project-card:hover .project-preview .preview-overlay {
    background:
      linear-gradient(180deg, rgba(8, 12, 20, 0.02) 0%, rgba(8, 12, 20, 0.14) 36%, rgba(8, 12, 20, 0.62) 100%),
      radial-gradient(460px 240px at 18% 8%, rgba(246, 211, 101, 0.28), transparent 58%);
  }

  .project-copy {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0;
    align-items: center;
  }

  .project-heading {
    margin-top: 18px;
    flex: 1;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .project-heading h3 {
    margin: 0 0 12px;
    font-size: 18px;
    line-height: 1.25;
    transition:
      transform 320ms cubic-bezier(0.22, 1, 0.36, 1),
      color 320ms cubic-bezier(0.22, 1, 0.36, 1),
      text-shadow 320ms cubic-bezier(0.22, 1, 0.36, 1);
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  .project-description {
    margin: 0;
    min-height: 96px;
    font-size: 15px;
    color: rgba(255, 255, 255, 0.78);
    line-height: 1.7;
    max-width: 34ch;
    margin-inline: auto;
    transition:
      transform 320ms cubic-bezier(0.22, 1, 0.36, 1),
      color 320ms cubic-bezier(0.22, 1, 0.36, 1),
      opacity 320ms cubic-bezier(0.22, 1, 0.36, 1);
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }

  .project-benefit {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    margin-top: 18px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    padding-top: 16px;
    width: 100%;
    transition:
      border-color 320ms cubic-bezier(0.22, 1, 0.36, 1),
      transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .project-benefit strong {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgba(246, 211, 101, 0.88);
    transition:
      letter-spacing 320ms cubic-bezier(0.22, 1, 0.36, 1),
      color 320ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .project-benefit p {
    margin: 0;
    min-height: 74px;
    font-size: 15px;
    color: rgba(255, 255, 255, 0.72);
    line-height: 1.6;
    max-width: 34ch;
    margin-inline: auto;
    transition:
      transform 320ms cubic-bezier(0.22, 1, 0.36, 1),
      color 320ms cubic-bezier(0.22, 1, 0.36, 1);
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }

  .project-tags {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    align-content: center;
    gap: 8px;
    margin-top: 16px;
    min-height: 34px;
    width: 100%;
    margin-inline: auto;
    text-align: center;
  }

  .project-tags span {
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 999px;
    padding: 5px 10px;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.8);
    background: rgba(255, 255, 255, 0.04);
    transition:
      transform 260ms cubic-bezier(0.22, 1, 0.36, 1),
      border-color 260ms cubic-bezier(0.22, 1, 0.36, 1),
      background 260ms cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 260ms cubic-bezier(0.22, 1, 0.36, 1),
      color 260ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .project-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-top: auto;
    padding-top: 18px;
  }

  .project-actions .btn {
    min-height: 48px;
    height: 48px;
    width: 100%;
    padding: 0 16px;
    border-radius: 12px;
    transition:
      transform 300ms cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 300ms cubic-bezier(0.22, 1, 0.36, 1),
      border-color 300ms cubic-bezier(0.22, 1, 0.36, 1),
      background 300ms cubic-bezier(0.22, 1, 0.36, 1),
      color 300ms cubic-bezier(0.22, 1, 0.36, 1),
      filter 300ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .project-card:hover .project-heading h3 {
    transform: translateY(-2px);
    color: #fff5dc;
    text-shadow: 0 8px 20px rgba(246, 211, 101, 0.14);
  }

  .project-card:hover .project-description {
    transform: translateY(-1px);
    color: rgba(255, 255, 255, 0.88);
  }

  .project-card:hover .project-benefit {
    border-top-color: rgba(246, 211, 101, 0.22);
    transform: translateY(-1px);
  }

  .project-card:hover .project-benefit strong {
    letter-spacing: 0.11em;
    color: rgba(255, 230, 176, 0.96);
  }

  .project-card:hover .project-benefit p {
    transform: translateY(-1px);
    color: rgba(255, 255, 255, 0.8);
  }

  .project-card:hover .project-tags span {
    transform: translateY(-3px);
    border-color: rgba(246, 211, 101, 0.3);
    background: rgba(246, 211, 101, 0.08);
    color: rgba(255, 245, 220, 0.96);
    box-shadow: 0 10px 18px rgba(0, 0, 0, 0.2);
  }

  .projects-footer {
    display: flex;
    justify-content: center;
    margin-top: 34px;
  }

  .projects-footer-cta {
    min-width: min(100%, 320px);
  }

  .projects-footer-cta:hover,
  .projects-footer-cta:focus-visible {
    transform: translateY(-2px);
    box-shadow: 0 16px 30px rgba(0, 0, 0, 0.24);
  }

  @media (max-width: 1024px) {
    .projects-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 767px) {
    .projects-shell {
      padding: 84px 24px 80px;
    }

    .project-preview {
      min-height: 200px;
    }

    .projects-grid {
      grid-template-columns: 1fr;
    }
  }
`,QI=()=>{const{t:e}=Ht();return b.jsx(ZI,{children:b.jsx(fe.section,{className:"section projects-section",initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.2},variants:ni,children:b.jsxs("div",{className:"projects-shell",children:[b.jsxs("div",{className:"section-header projects-header",children:[b.jsx("span",{className:"section-kicker",children:e("home.projects.eyebrow")}),b.jsx("h2",{children:e("home.projects.title")}),b.jsx("p",{className:"section-description",children:e("home.projects.desc")})]}),b.jsx(fe.div,{className:"projects-grid",variants:Ds,children:YI.map(t=>{const n=e(`${t.translationKey}.title`),a=e(`${t.translationKey}.description`),s=e(`${t.translationKey}.benefit`);return b.jsxs(fe.article,{className:"card project-card",variants:zs,children:[b.jsx(XI,{image:t.image,title:n}),b.jsxs("div",{className:"project-copy",children:[b.jsxs("div",{className:"project-heading",children:[b.jsx("h3",{children:n}),b.jsx("p",{className:"project-description",children:a})]}),b.jsxs("div",{className:"project-benefit",children:[b.jsx("strong",{children:e("home.projects.benefitLabel")}),b.jsx("p",{children:s})]}),b.jsx("div",{className:"project-tags",children:t.tags.map(l=>b.jsx("span",{children:e(`home.projects.tags.${l}`)},`${t.id}-${l}`))})]}),b.jsxs("div",{className:"project-actions",children:[b.jsx("a",{href:t.liveUrl??"#",className:"btn btn-primary",target:"_blank",rel:"noopener noreferrer",children:e("home.projects.cta.livePreview")}),b.jsx("a",{href:t.repoUrl,className:"btn btn-secondary",target:"_blank",rel:"noopener noreferrer",children:e("home.projects.cta.github")})]})]},t.id)})}),b.jsx("div",{className:"projects-footer",children:b.jsx("a",{href:KI,className:"btn btn-secondary projects-footer-cta",target:"_blank",rel:"noopener noreferrer",children:e("home.projects.cta.moreOnGithub")})})]})})})},JI=K.div`
  .trust-grid .card {
    min-height: 132px;
  }
`,e$=()=>{const{t:e}=Ht();return b.jsx(JI,{children:b.jsxs(fe.section,{className:"section",initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.2},variants:ni,children:[b.jsxs("div",{className:"section-header",children:[b.jsx("h2",{children:e("home.trust.title",{defaultValue:"Was Sie in 14 Tagen bekommen"})}),b.jsx("p",{className:"section-description",children:e("home.trust.desc",{defaultValue:"Konkrete Start-Ergebnisse: eine anfrageorientierte Website, eingerichtete Analytics und ein Plan für weiteres Wachstum."})})]}),b.jsx(fe.div,{className:"grid-2 trust-grid",variants:Ds,children:S_.map(t=>b.jsxs(fe.article,{className:"card",variants:zs,children:[b.jsx("h3",{children:e(`home.trust.deliverables.${t}.title`,{defaultValue:{d1:"Prototyp in 48h",d2:"Website für Anfragen",d3:"Analytics und Tracking",d4:"30-Tage-Optimierungsplan"}[t]})}),b.jsx("p",{className:"muted",children:e(`home.trust.deliverables.${t}.text`,{defaultValue:{d1:"Wir zeigen Struktur und CTA vor dem Coding, damit Entscheidungen planbar bleiben.",d2:"Formular, Anruf, Messenger und mobile Version für schnelle Kontaktaufnahme.",d3:"GA4 plus Events, damit sichtbar wird, wo Anfragen entstehen.",d4:"Klare nächste Schritte zur Conversion-Steigerung nach Launch."}[t]})})]},t))})]})})},t$=K.div`
  .page {
    position: relative;
    padding: 0 0 72px;
  }

  .container {
    width: 100%;
    max-width: 1560px;
    margin: 0 auto;
    padding-left: var(--gutter);
    padding-right: var(--gutter);
    overflow-x: visible;
  }

  .section-divider {
    margin: var(--section-space, 36px) 0;
    height: 1px;
    width: 100%;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(246, 211, 101, 0.42) 34%,
      rgba(37, 99, 235, 0.32) 66%,
      transparent 100%
    );
    box-shadow: 0 0 18px rgba(246, 211, 101, 0.18);
  }

  .section {
    margin-top: var(--section-space, 36px);
  }

  .section:first-of-type {
    margin-top: 0;
  }

  .section h2 {
    font-size: clamp(28px, 6vw, 46px);
    margin-bottom: 10px;
  }

  .section-header {
    width: min(900px, 100%);
    margin: 0 auto;
    text-align: center;
    padding: clamp(20px, 4vw, 60px) 0;
  }

  .section-header h2 {
    margin-bottom: 12px;
  }

  .section-description {
    max-width: 72ch;
    margin: 0 auto;
    color: rgba(255, 255, 255, 0.74);
    line-height: 1.6;
  }

  .section h3 {
    font-size: 22px;
    margin-bottom: 8px;
  }

  .muted {
    color: rgba(255, 255, 255, 0.72);
  }

  .grid-2 {
    display: grid;
    gap: 14px;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  }

  .card {
    --mx: 50%;
    --my: 50%;
    position: relative;
    overflow: hidden;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(11, 15, 27, 0.75);
    padding: 18px;
    transition:
      transform var(--dur-mid) var(--ease-smooth),
      border-color var(--dur-mid) var(--ease-smooth),
      box-shadow var(--dur-mid) var(--ease-smooth),
      background var(--dur-mid) var(--ease-smooth);
  }

  .card::before {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    padding: 1px;
    background: linear-gradient(
      90deg,
      rgba(184, 134, 11, 0.9),
      rgba(246, 211, 101, 0.9),
      rgba(212, 175, 55, 0.9),
      rgba(37, 99, 235, 0.7)
    );
    background-size: 220% 220%;
    opacity: 0;
    transition: opacity 220ms ease;
    animation: gradientFlow 12s ease-in-out infinite;
    -webkit-mask:
      linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }

  .card::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(
      260px 180px at var(--mx) var(--my),
      rgba(246, 211, 101, 0.32),
      transparent 68%
    );
    opacity: 0;
    transition: opacity 220ms ease;
    pointer-events: none;
  }

  .card:hover {
    transform: translateY(-4px);
    border-color: rgba(248, 190, 98, 0.62);
    background: rgba(18, 23, 38, 0.9);
    box-shadow: 0 14px 24px rgba(0, 0, 0, 0.28);
  }

  .card:hover::before {
    opacity: 0.9;
  }

  .card:hover::after {
    opacity: 0.35;
  }

  .btn-row {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 46px;
    padding: 0 18px;
    border-radius: 10px;
    font-weight: 700;
    text-align: center;
    transition:
      transform var(--dur-mid) var(--ease-smooth),
      box-shadow var(--dur-mid) var(--ease-smooth),
      border-color var(--dur-mid) var(--ease-smooth),
      background var(--dur-mid) var(--ease-smooth),
      color var(--dur-mid) var(--ease-smooth),
      filter var(--dur-mid) var(--ease-smooth);
  }

  .btn:hover,
  .btn:focus-visible {
    transform: translateY(-2px);
  }

  .btn-primary {
    background: linear-gradient(120deg, #f39a4f, #ffe1b5, #f39a4f);
    background-size: 220% 220%;
    color: #121723;
  }

  .btn-primary:hover,
  .btn-primary:focus-visible {
    color: #f8fafc;
    background: linear-gradient(120deg, #121723, #253a64, #121723);
    background-size: 220% 220%;
    animation: gradientFlow 2.2s linear infinite;
    box-shadow: 0 12px 22px rgba(21, 31, 52, 0.45);
  }

  .btn-secondary {
    border: 1px solid rgba(255, 255, 255, 0.34);
    color: #ffffff;
    background: rgba(255, 255, 255, 0.02);
  }

  .btn-secondary:hover,
  .btn-secondary:focus-visible {
    border-color: rgba(255, 210, 138, 0.85);
    background: rgba(255, 223, 168, 0.95);
    color: #131b2d;
    box-shadow: 0 12px 20px rgba(255, 210, 138, 0.24);
  }

  .btn-magnetic {
    transition: transform 180ms ease, filter 180ms ease;
  }

  .btn-primary.btn-magnetic::after {
    content: '';
    position: absolute;
    inset: -1px auto -1px -10px;
    width: 38%;
    border-radius: inherit;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.64), transparent);
    animation: shimmerSweep 2.8s ease-in-out infinite;
    pointer-events: none;
  }

  @keyframes gradientFlow {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }

  @keyframes shimmerSweep {
    0% {
      transform: translateX(-120%) skewX(-18deg);
      opacity: 0;
    }
    15% {
      opacity: 0.55;
    }
    50% {
      opacity: 0.35;
    }
    100% {
      transform: translateX(140%) skewX(-18deg);
      opacity: 0;
    }
  }

  @media (max-width: 767px) {
    .page {
      padding: 1px 0 52px;
    }

    .section {
      margin-top: var(--section-space-mobile, 24px);
    }

    .section-divider {
      margin: var(--section-space-mobile, 24px) 0;
    }

    .section h2 {
      font-size: clamp(26px, 9vw, 34px);
    }

    .section-header {
      padding: clamp(20px, 6vw, 40px) 0;
    }

    .section h3 {
      font-size: 20px;
    }

    .card {
      padding: 14px;
    }

    .btn {
      min-height: 44px;
      width: 100%;
    }

    .btn-row {
      width: 100%;
      gap: 10px;
    }

    .grid-2 {
      grid-template-columns: 1fr;
    }
  }
`,n$=()=>{const e=PV();return _V(e),b.jsx(t$,{children:b.jsx("div",{className:"page",children:b.jsxs("div",{className:"container",children:[b.jsx(nP,{reducedMotion:e}),b.jsx("div",{className:"section-divider"}),b.jsx(oP,{}),b.jsx("div",{className:"section-divider"}),b.jsx(mP,{}),b.jsx("div",{className:"section-divider"}),b.jsx(MI,{}),b.jsx("div",{className:"section-divider"}),b.jsx(UI,{}),b.jsx("div",{className:"section-divider"}),b.jsx(g_,{}),b.jsx("div",{className:"section-divider"}),b.jsx(FI,{}),b.jsx("div",{className:"section-divider"}),b.jsx(QI,{}),b.jsx("div",{className:"section-divider"}),b.jsx(W_,{}),b.jsx("div",{className:"section-divider"}),b.jsx(e$,{}),b.jsx(Y_,{})]})})})},i$=E.lazy(()=>bt(()=>import("./4SJd48gg.js"),[])),a$=E.lazy(()=>bt(()=>import("./7ZTxGLIt.js"),[])),r$=E.lazy(()=>bt(()=>import("./B17oEMwj.js"),[])),s$=E.lazy(()=>bt(()=>import("./Bcfthivk.js"),[])),o$=E.lazy(()=>bt(()=>import("./CEgjQrK0.js"),[])),l$=E.lazy(()=>bt(()=>import("./DZJlCQJY.js"),[])),c$=E.lazy(()=>bt(()=>import("./0X1pqqjL.js"),[])),u$=E.lazy(()=>bt(()=>import("./D8hygeG3.js"),[])),d$=E.lazy(()=>bt(()=>import("./CIpCC4mj.js"),[])),f$=E.lazy(()=>bt(()=>import("./CCivl6Wv.js"),[])),h$=E.lazy(()=>bt(()=>import("./Cz2v5rRC.js"),[])),p$=E.lazy(()=>bt(()=>import("./BjJ6UEaJ.js"),[])),m$=E.lazy(()=>bt(()=>import("./DZLYrE1D.js"),[])),g$=E.lazy(()=>bt(()=>import("./DpH7WT8n.js"),[])),ss=E.lazy(()=>bt(()=>import("./ClirUe3L.js"),[])),b$=E.lazy(()=>bt(()=>import("./CRdStLKN.js"),[])),y$=E.lazy(()=>bt(()=>import("./TxebzfgD.js"),[]));E.lazy(()=>bt(()=>import("./ZVNZFvoy.js"),[]));E.lazy(()=>bt(()=>import("./UfIANDPC.js"),__vite__mapDeps([0,1,2,3])));const v$=E.lazy(()=>bt(()=>import("./DoGp54DJ.js"),__vite__mapDeps([4,1,2,5]))),dt=e=>b.jsx(E.Suspense,{fallback:null,children:e}),x$=()=>b.jsx(o7,{children:b.jsxs(Ze,{path:"/",element:b.jsx(VV,{}),children:[null,b.jsx(Ze,{index:!0,element:b.jsx(n$,{})}),b.jsx(Ze,{path:"services",element:dt(b.jsx(g$,{}))}),b.jsx(Ze,{path:"webdesign-hildesheim",element:dt(b.jsx(ss,{pageId:"webdesign-hildesheim"}))}),b.jsx(Ze,{path:"website-erstellen-lassen",element:dt(b.jsx(ss,{pageId:"website-erstellen-lassen"}))}),b.jsx(Ze,{path:"seo-hildesheim",element:dt(b.jsx(ss,{pageId:"seo-hildesheim"}))}),b.jsx(Ze,{path:"lead-systeme",element:dt(b.jsx(ss,{pageId:"lead-systeme"}))}),b.jsx(Ze,{path:"websites-fuer-handwerker",element:dt(b.jsx(ss,{pageId:"websites-fuer-handwerker"}))}),b.jsx(Ze,{path:"preise",element:dt(b.jsx(p$,{}))}),b.jsx(Ze,{path:"faq",element:dt(b.jsx(ss,{pageId:"faq"}))}),b.jsx(Ze,{path:"referenzen",element:dt(b.jsx(m$,{}))}),b.jsx(Ze,{path:"portfolio",element:dt(b.jsx(y$,{}))}),b.jsx(Ze,{path:"ueber-uns",element:dt(b.jsx(i$,{}))}),b.jsx(Ze,{path:"kontakt",element:dt(b.jsx(a$,{}))}),b.jsx(Ze,{path:"danke",element:dt(b.jsx(v$,{}))}),b.jsx(Ze,{path:"blog",element:dt(b.jsx(r$,{}))}),b.jsx(Ze,{path:"ki-assistent",element:b.jsx(E.Suspense,{fallback:null,children:b.jsx(b$,{})})}),b.jsx(Ze,{path:"handwerker",element:dt(b.jsx(u$,{}))}),b.jsx(Ze,{path:"praxis",element:dt(b.jsx(d$,{}))}),b.jsx(Ze,{path:"werkstatt",element:dt(b.jsx(f$,{}))}),b.jsx(Ze,{path:"impressum",element:dt(b.jsx(c$,{}))}),b.jsx(Ze,{path:"datenschutz",element:dt(b.jsx(l$,{}))}),b.jsx(Ze,{path:"agb",element:dt(b.jsx(s$,{}))}),b.jsx(Ze,{path:"cookies",element:dt(b.jsx(o$,{}))}),b.jsx(Ze,{path:"home",element:b.jsx(a7,{to:"/",replace:!0})}),b.jsx(Ze,{path:"*",element:dt(b.jsx(h$,{}))})]})}),x4=()=>{a9.createRoot(document.getElementById("root")).render(b.jsxs(Ne.StrictMode,{children:[b.jsx(Lk,{styles:Pk}),b.jsx(O7,{basename:"/",children:b.jsx(vD,{children:b.jsx(x$,{})})})]}))};yD.then(x4).catch(e=>{console.error("Initial translations could not be loaded.",e),x4()});export{E$ as $,N$ as A,Rp as B,kd as C,Hj as D,_3 as E,wa as F,cP as G,U$ as H,q$ as I,bR as J,sR as K,Zj as L,Ya as M,C$ as N,Rl as O,I$ as P,_$ as Q,Ep as R,lP as S,uw as T,Ij as U,di as V,Pj as W,Bj as X,Aj as Y,wR as Z,W$ as _,$$ as a,le as a0,jt as a1,j$ as a2,Kj as a3,Au as a4,D$ as a5,z$ as a6,R$ as a7,T$ as a8,A$ as a9,Ds as aa,P$ as ab,B$ as ac,zs as ad,ni as ae,L$ as af,Jj as ag,a7 as ah,Ug as ai,M$ as aj,kD as ak,P3 as al,pN as am,Xm as an,GI as ao,qI as ap,WI as aq,aR as ar,k$ as as,Pg as at,w$ as au,w4 as av,Op as b,G$ as c,ax as d,gR as e,jp as f,K as g,O$ as h,V$ as i,b as j,Wj as k,vR as l,Fj as m,H$ as n,fe as o,Os as p,K$ as q,F$ as r,Qj as s,iR as t,Ht as u,kn as v,P4 as w,E as x,$i as y,e3 as z};
