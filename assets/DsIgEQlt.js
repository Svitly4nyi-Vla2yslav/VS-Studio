const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/7NnZuGHq.js","assets/D7n_Bb2u.js","assets/BESU66rn.css","assets/QMZoY3GN.css","assets/CwqTFCOb.js","assets/BvL_7zt_.css"])))=>i.map(i=>d[i]);
function Q8(e,t){for(var n=0;n<t.length;n++){const a=t[n];if(typeof a!="string"&&!Array.isArray(a)){for(const s in a)if(s!=="default"&&!(s in e)){const l=Object.getOwnPropertyDescriptor(a,s);l&&Object.defineProperty(e,s,l.get?l:{enumerable:!0,get:()=>a[s]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function n(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function a(s){if(s.ep)return;s.ep=!0;const l=n(s);fetch(s.href,l)}})();var j$=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function j4(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Hh={exports:{}},_o={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qb;function J8(){if(Qb)return _o;Qb=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,s,l){var u=null;if(l!==void 0&&(u=""+l),s.key!==void 0&&(u=""+s.key),"key"in s){l={};for(var f in s)f!=="key"&&(l[f]=s[f])}else l=s;return s=l.ref,{$$typeof:e,type:a,key:u,ref:s!==void 0?s:null,props:l}}return _o.Fragment=t,_o.jsx=n,_o.jsxs=n,_o}var Jb;function e9(){return Jb||(Jb=1,Hh.exports=J8()),Hh.exports}var b=e9(),Uh={exports:{}},Bo={},Fh={exports:{}},qh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ey;function t9(){return ey||(ey=1,function(e){function t(z,_){var B=z.length;z.push(_);e:for(;0<B;){var te=B-1>>>1,L=z[te];if(0<s(L,_))z[te]=_,z[B]=L,B=te;else break e}}function n(z){return z.length===0?null:z[0]}function a(z){if(z.length===0)return null;var _=z[0],B=z.pop();if(B!==_){z[0]=B;e:for(var te=0,L=z.length,X=L>>>1;te<X;){var se=2*(te+1)-1,re=z[se],le=se+1,ue=z[le];if(0>s(re,B))le<L&&0>s(ue,re)?(z[te]=ue,z[le]=B,te=le):(z[te]=re,z[se]=B,te=se);else if(le<L&&0>s(ue,B))z[te]=ue,z[le]=B,te=le;else break e}}return _}function s(z,_){var B=z.sortIndex-_.sortIndex;return B!==0?B:z.id-_.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();e.unstable_now=function(){return u.now()-f}}var d=[],h=[],m=1,g=null,v=3,x=!1,w=!1,k=!1,T=!1,C=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,j=typeof setImmediate<"u"?setImmediate:null;function D(z){for(var _=n(h);_!==null;){if(_.callback===null)a(h);else if(_.startTime<=z)a(h),_.sortIndex=_.expirationTime,t(d,_);else break;_=n(h)}}function O(z){if(k=!1,D(z),!w)if(n(d)!==null)w=!0,P||(P=!0,Z());else{var _=n(h);_!==null&&J(O,_.startTime-z)}}var P=!1,N=-1,R=5,G=-1;function F(){return T?!0:!(e.unstable_now()-G<R)}function $(){if(T=!1,P){var z=e.unstable_now();G=z;var _=!0;try{e:{w=!1,k&&(k=!1,A(N),N=-1),x=!0;var B=v;try{t:{for(D(z),g=n(d);g!==null&&!(g.expirationTime>z&&F());){var te=g.callback;if(typeof te=="function"){g.callback=null,v=g.priorityLevel;var L=te(g.expirationTime<=z);if(z=e.unstable_now(),typeof L=="function"){g.callback=L,D(z),_=!0;break t}g===n(d)&&a(d),D(z)}else a(d);g=n(d)}if(g!==null)_=!0;else{var X=n(h);X!==null&&J(O,X.startTime-z),_=!1}}break e}finally{g=null,v=B,x=!1}_=void 0}}finally{_?Z():P=!1}}}var Z;if(typeof j=="function")Z=function(){j($)};else if(typeof MessageChannel<"u"){var ee=new MessageChannel,H=ee.port2;ee.port1.onmessage=$,Z=function(){H.postMessage(null)}}else Z=function(){C($,0)};function J(z,_){N=C(function(){z(e.unstable_now())},_)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(z){z.callback=null},e.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<z?Math.floor(1e3/z):5},e.unstable_getCurrentPriorityLevel=function(){return v},e.unstable_next=function(z){switch(v){case 1:case 2:case 3:var _=3;break;default:_=v}var B=v;v=_;try{return z()}finally{v=B}},e.unstable_requestPaint=function(){T=!0},e.unstable_runWithPriority=function(z,_){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var B=v;v=z;try{return _()}finally{v=B}},e.unstable_scheduleCallback=function(z,_,B){var te=e.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?te+B:te):B=te,z){case 1:var L=-1;break;case 2:L=250;break;case 5:L=1073741823;break;case 4:L=1e4;break;default:L=5e3}return L=B+L,z={id:m++,callback:_,priorityLevel:z,startTime:B,expirationTime:L,sortIndex:-1},B>te?(z.sortIndex=B,t(h,z),n(d)===null&&z===n(h)&&(k?(A(N),N=-1):k=!0,J(O,B-te))):(z.sortIndex=L,t(d,z),w||x||(w=!0,P||(P=!0,Z()))),z},e.unstable_shouldYield=F,e.unstable_wrapCallback=function(z){var _=v;return function(){var B=v;v=_;try{return z.apply(this,arguments)}finally{v=B}}}}(qh)),qh}var ty;function n9(){return ty||(ty=1,Fh.exports=t9()),Fh.exports}var Gh={exports:{}},Ee={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ny;function i9(){if(ny)return Ee;ny=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),l=Symbol.for("react.consumer"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.iterator;function v(L){return L===null||typeof L!="object"?null:(L=g&&L[g]||L["@@iterator"],typeof L=="function"?L:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,k={};function T(L,X,se){this.props=L,this.context=X,this.refs=k,this.updater=se||x}T.prototype.isReactComponent={},T.prototype.setState=function(L,X){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,X,"setState")},T.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function C(){}C.prototype=T.prototype;function A(L,X,se){this.props=L,this.context=X,this.refs=k,this.updater=se||x}var j=A.prototype=new C;j.constructor=A,w(j,T.prototype),j.isPureReactComponent=!0;var D=Array.isArray,O={H:null,A:null,T:null,S:null,V:null},P=Object.prototype.hasOwnProperty;function N(L,X,se,re,le,ue){return se=ue.ref,{$$typeof:e,type:L,key:X,ref:se!==void 0?se:null,props:ue}}function R(L,X){return N(L.type,X,void 0,void 0,void 0,L.props)}function G(L){return typeof L=="object"&&L!==null&&L.$$typeof===e}function F(L){var X={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(se){return X[se]})}var $=/\/+/g;function Z(L,X){return typeof L=="object"&&L!==null&&L.key!=null?F(""+L.key):X.toString(36)}function ee(){}function H(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(ee,ee):(L.status="pending",L.then(function(X){L.status==="pending"&&(L.status="fulfilled",L.value=X)},function(X){L.status==="pending"&&(L.status="rejected",L.reason=X)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function J(L,X,se,re,le){var ue=typeof L;(ue==="undefined"||ue==="boolean")&&(L=null);var me=!1;if(L===null)me=!0;else switch(ue){case"bigint":case"string":case"number":me=!0;break;case"object":switch(L.$$typeof){case e:case t:me=!0;break;case m:return me=L._init,J(me(L._payload),X,se,re,le)}}if(me)return le=le(L),me=re===""?"."+Z(L,0):re,D(le)?(se="",me!=null&&(se=me.replace($,"$&/")+"/"),J(le,X,se,"",function(Qe){return Qe})):le!=null&&(G(le)&&(le=R(le,se+(le.key==null||L&&L.key===le.key?"":(""+le.key).replace($,"$&/")+"/")+me)),X.push(le)),1;me=0;var Le=re===""?".":re+":";if(D(L))for(var Te=0;Te<L.length;Te++)re=L[Te],ue=Le+Z(re,Te),me+=J(re,X,se,ue,le);else if(Te=v(L),typeof Te=="function")for(L=Te.call(L),Te=0;!(re=L.next()).done;)re=re.value,ue=Le+Z(re,Te++),me+=J(re,X,se,ue,le);else if(ue==="object"){if(typeof L.then=="function")return J(H(L),X,se,re,le);throw X=String(L),Error("Objects are not valid as a React child (found: "+(X==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":X)+"). If you meant to render a collection of children, use an array instead.")}return me}function z(L,X,se){if(L==null)return L;var re=[],le=0;return J(L,re,"","",function(ue){return X.call(se,ue,le++)}),re}function _(L){if(L._status===-1){var X=L._result;X=X(),X.then(function(se){(L._status===0||L._status===-1)&&(L._status=1,L._result=se)},function(se){(L._status===0||L._status===-1)&&(L._status=2,L._result=se)}),L._status===-1&&(L._status=0,L._result=X)}if(L._status===1)return L._result.default;throw L._result}var B=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var X=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(X))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function te(){}return Ee.Children={map:z,forEach:function(L,X,se){z(L,function(){X.apply(this,arguments)},se)},count:function(L){var X=0;return z(L,function(){X++}),X},toArray:function(L){return z(L,function(X){return X})||[]},only:function(L){if(!G(L))throw Error("React.Children.only expected to receive a single React element child.");return L}},Ee.Component=T,Ee.Fragment=n,Ee.Profiler=s,Ee.PureComponent=A,Ee.StrictMode=a,Ee.Suspense=d,Ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=O,Ee.__COMPILER_RUNTIME={__proto__:null,c:function(L){return O.H.useMemoCache(L)}},Ee.cache=function(L){return function(){return L.apply(null,arguments)}},Ee.cloneElement=function(L,X,se){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var re=w({},L.props),le=L.key,ue=void 0;if(X!=null)for(me in X.ref!==void 0&&(ue=void 0),X.key!==void 0&&(le=""+X.key),X)!P.call(X,me)||me==="key"||me==="__self"||me==="__source"||me==="ref"&&X.ref===void 0||(re[me]=X[me]);var me=arguments.length-2;if(me===1)re.children=se;else if(1<me){for(var Le=Array(me),Te=0;Te<me;Te++)Le[Te]=arguments[Te+2];re.children=Le}return N(L.type,le,void 0,void 0,ue,re)},Ee.createContext=function(L){return L={$$typeof:u,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:l,_context:L},L},Ee.createElement=function(L,X,se){var re,le={},ue=null;if(X!=null)for(re in X.key!==void 0&&(ue=""+X.key),X)P.call(X,re)&&re!=="key"&&re!=="__self"&&re!=="__source"&&(le[re]=X[re]);var me=arguments.length-2;if(me===1)le.children=se;else if(1<me){for(var Le=Array(me),Te=0;Te<me;Te++)Le[Te]=arguments[Te+2];le.children=Le}if(L&&L.defaultProps)for(re in me=L.defaultProps,me)le[re]===void 0&&(le[re]=me[re]);return N(L,ue,void 0,void 0,null,le)},Ee.createRef=function(){return{current:null}},Ee.forwardRef=function(L){return{$$typeof:f,render:L}},Ee.isValidElement=G,Ee.lazy=function(L){return{$$typeof:m,_payload:{_status:-1,_result:L},_init:_}},Ee.memo=function(L,X){return{$$typeof:h,type:L,compare:X===void 0?null:X}},Ee.startTransition=function(L){var X=O.T,se={};O.T=se;try{var re=L(),le=O.S;le!==null&&le(se,re),typeof re=="object"&&re!==null&&typeof re.then=="function"&&re.then(te,B)}catch(ue){B(ue)}finally{O.T=X}},Ee.unstable_useCacheRefresh=function(){return O.H.useCacheRefresh()},Ee.use=function(L){return O.H.use(L)},Ee.useActionState=function(L,X,se){return O.H.useActionState(L,X,se)},Ee.useCallback=function(L,X){return O.H.useCallback(L,X)},Ee.useContext=function(L){return O.H.useContext(L)},Ee.useDebugValue=function(){},Ee.useDeferredValue=function(L,X){return O.H.useDeferredValue(L,X)},Ee.useEffect=function(L,X,se){var re=O.H;if(typeof se=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return re.useEffect(L,X)},Ee.useId=function(){return O.H.useId()},Ee.useImperativeHandle=function(L,X,se){return O.H.useImperativeHandle(L,X,se)},Ee.useInsertionEffect=function(L,X){return O.H.useInsertionEffect(L,X)},Ee.useLayoutEffect=function(L,X){return O.H.useLayoutEffect(L,X)},Ee.useMemo=function(L,X){return O.H.useMemo(L,X)},Ee.useOptimistic=function(L,X){return O.H.useOptimistic(L,X)},Ee.useReducer=function(L,X,se){return O.H.useReducer(L,X,se)},Ee.useRef=function(L){return O.H.useRef(L)},Ee.useState=function(L){return O.H.useState(L)},Ee.useSyncExternalStore=function(L,X,se){return O.H.useSyncExternalStore(L,X,se)},Ee.useTransition=function(){return O.H.useTransition()},Ee.version="19.1.1",Ee}var iy;function Wm(){return iy||(iy=1,Gh.exports=i9()),Gh.exports}var Wh={exports:{}},Kt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ay;function a9(){if(ay)return Kt;ay=1;var e=Wm();function t(d){var h="https://react.dev/errors/"+d;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var m=2;m<arguments.length;m++)h+="&args[]="+encodeURIComponent(arguments[m])}return"Minified React error #"+d+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},s=Symbol.for("react.portal");function l(d,h,m){var g=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:s,key:g==null?null:""+g,children:d,containerInfo:h,implementation:m}}var u=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function f(d,h){if(d==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Kt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Kt.createPortal=function(d,h){var m=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(t(299));return l(d,h,null,m)},Kt.flushSync=function(d){var h=u.T,m=a.p;try{if(u.T=null,a.p=2,d)return d()}finally{u.T=h,a.p=m,a.d.f()}},Kt.preconnect=function(d,h){typeof d=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,a.d.C(d,h))},Kt.prefetchDNS=function(d){typeof d=="string"&&a.d.D(d)},Kt.preinit=function(d,h){if(typeof d=="string"&&h&&typeof h.as=="string"){var m=h.as,g=f(m,h.crossOrigin),v=typeof h.integrity=="string"?h.integrity:void 0,x=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;m==="style"?a.d.S(d,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:g,integrity:v,fetchPriority:x}):m==="script"&&a.d.X(d,{crossOrigin:g,integrity:v,fetchPriority:x,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Kt.preinitModule=function(d,h){if(typeof d=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var m=f(h.as,h.crossOrigin);a.d.M(d,{crossOrigin:m,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&a.d.M(d)},Kt.preload=function(d,h){if(typeof d=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var m=h.as,g=f(m,h.crossOrigin);a.d.L(d,m,{crossOrigin:g,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Kt.preloadModule=function(d,h){if(typeof d=="string")if(h){var m=f(h.as,h.crossOrigin);a.d.m(d,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:m,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else a.d.m(d)},Kt.requestFormReset=function(d){a.d.r(d)},Kt.unstable_batchedUpdates=function(d,h){return d(h)},Kt.useFormState=function(d,h,m){return u.H.useFormState(d,h,m)},Kt.useFormStatus=function(){return u.H.useHostTransitionStatus()},Kt.version="19.1.1",Kt}var ry;function O4(){if(ry)return Wh.exports;ry=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(t){console.error(t)}}return e(),Wh.exports=a9(),Wh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sy;function r9(){if(sy)return Bo;sy=1;var e=n9(),t=Wm(),n=O4();function a(i){var r="https://react.dev/errors/"+i;if(1<arguments.length){r+="?args[]="+encodeURIComponent(arguments[1]);for(var o=2;o<arguments.length;o++)r+="&args[]="+encodeURIComponent(arguments[o])}return"Minified React error #"+i+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function l(i){var r=i,o=i;if(i.alternate)for(;r.return;)r=r.return;else{i=r;do r=i,(r.flags&4098)!==0&&(o=r.return),i=r.return;while(i)}return r.tag===3?o:null}function u(i){if(i.tag===13){var r=i.memoizedState;if(r===null&&(i=i.alternate,i!==null&&(r=i.memoizedState)),r!==null)return r.dehydrated}return null}function f(i){if(l(i)!==i)throw Error(a(188))}function d(i){var r=i.alternate;if(!r){if(r=l(i),r===null)throw Error(a(188));return r!==i?null:i}for(var o=i,c=r;;){var p=o.return;if(p===null)break;var y=p.alternate;if(y===null){if(c=p.return,c!==null){o=c;continue}break}if(p.child===y.child){for(y=p.child;y;){if(y===o)return f(p),i;if(y===c)return f(p),r;y=y.sibling}throw Error(a(188))}if(o.return!==c.return)o=p,c=y;else{for(var S=!1,M=p.child;M;){if(M===o){S=!0,o=p,c=y;break}if(M===c){S=!0,c=p,o=y;break}M=M.sibling}if(!S){for(M=y.child;M;){if(M===o){S=!0,o=y,c=p;break}if(M===c){S=!0,c=y,o=p;break}M=M.sibling}if(!S)throw Error(a(189))}}if(o.alternate!==c)throw Error(a(190))}if(o.tag!==3)throw Error(a(188));return o.stateNode.current===o?i:r}function h(i){var r=i.tag;if(r===5||r===26||r===27||r===6)return i;for(i=i.child;i!==null;){if(r=h(i),r!==null)return r;i=i.sibling}return null}var m=Object.assign,g=Symbol.for("react.element"),v=Symbol.for("react.transitional.element"),x=Symbol.for("react.portal"),w=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),T=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),A=Symbol.for("react.consumer"),j=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),P=Symbol.for("react.suspense_list"),N=Symbol.for("react.memo"),R=Symbol.for("react.lazy"),G=Symbol.for("react.activity"),F=Symbol.for("react.memo_cache_sentinel"),$=Symbol.iterator;function Z(i){return i===null||typeof i!="object"?null:(i=$&&i[$]||i["@@iterator"],typeof i=="function"?i:null)}var ee=Symbol.for("react.client.reference");function H(i){if(i==null)return null;if(typeof i=="function")return i.$$typeof===ee?null:i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case w:return"Fragment";case T:return"Profiler";case k:return"StrictMode";case O:return"Suspense";case P:return"SuspenseList";case G:return"Activity"}if(typeof i=="object")switch(i.$$typeof){case x:return"Portal";case j:return(i.displayName||"Context")+".Provider";case A:return(i._context.displayName||"Context")+".Consumer";case D:var r=i.render;return i=i.displayName,i||(i=r.displayName||r.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case N:return r=i.displayName||null,r!==null?r:H(i.type)||"Memo";case R:r=i._payload,i=i._init;try{return H(i(r))}catch{}}return null}var J=Array.isArray,z=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B={pending:!1,data:null,method:null,action:null},te=[],L=-1;function X(i){return{current:i}}function se(i){0>L||(i.current=te[L],te[L]=null,L--)}function re(i,r){L++,te[L]=i.current,i.current=r}var le=X(null),ue=X(null),me=X(null),Le=X(null);function Te(i,r){switch(re(me,r),re(ue,i),re(le,null),r.nodeType){case 9:case 11:i=(i=r.documentElement)&&(i=i.namespaceURI)?Ab(i):0;break;default:if(i=r.tagName,r=r.namespaceURI)r=Ab(r),i=Cb(r,i);else switch(i){case"svg":i=1;break;case"math":i=2;break;default:i=0}}se(le),re(le,i)}function Qe(){se(le),se(ue),se(me)}function Et(i){i.memoizedState!==null&&re(Le,i);var r=le.current,o=Cb(r,i.type);r!==o&&(re(ue,i),re(le,o))}function oe(i){ue.current===i&&(se(le),se(ue)),Le.current===i&&(se(Le),Lo._currentValue=B)}var qt=Object.prototype.hasOwnProperty,We=e.unstable_scheduleCallback,_n=e.unstable_cancelCallback,ge=e.unstable_shouldYield,Oe=e.unstable_requestPaint,ke=e.unstable_now,Bn=e.unstable_getCurrentPriorityLevel,ni=e.unstable_ImmediatePriority,yi=e.unstable_UserBlockingPriority,Me=e.unstable_NormalPriority,lt=e.unstable_LowPriority,kn=e.unstable_IdlePriority,vi=e.log,Bl=e.unstable_setDisableYieldValue,xi=null,Zt=null;function de(i){if(typeof vi=="function"&&Bl(i),Zt&&typeof Zt.setStrictMode=="function")try{Zt.setStrictMode(xi,i)}catch{}}var we=Math.clz32?Math.clz32:wi,Ot=Math.log,Ki=Math.LN2;function wi(i){return i>>>=0,i===0?32:31-(Ot(i)/Ki|0)|0}var Si=256,Yi=4194304;function Qt(i){var r=i&42;if(r!==0)return r;switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return i&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return i}}function Da(i,r,o){var c=i.pendingLanes;if(c===0)return 0;var p=0,y=i.suspendedLanes,S=i.pingedLanes;i=i.warmLanes;var M=c&134217727;return M!==0?(c=M&~y,c!==0?p=Qt(c):(S&=M,S!==0?p=Qt(S):o||(o=M&~i,o!==0&&(p=Qt(o))))):(M=c&~y,M!==0?p=Qt(M):S!==0?p=Qt(S):o||(o=c&~i,o!==0&&(p=Qt(o)))),p===0?0:r!==0&&r!==p&&(r&y)===0&&(y=p&-p,o=r&-r,y>=o||y===32&&(o&4194048)!==0)?r:p}function ki(i,r){return(i.pendingLanes&~(i.suspendedLanes&~i.pingedLanes)&r)===0}function Od(i,r){switch(i){case 1:case 2:case 4:case 8:case 64:return r+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ei(){var i=Si;return Si<<=1,(Si&4194048)===0&&(Si=256),i}function Il(){var i=Yi;return Yi<<=1,(Yi&62914560)===0&&(Yi=4194304),i}function Hs(i){for(var r=[],o=0;31>o;o++)r.push(i);return r}function Na(i,r){i.pendingLanes|=r,r!==268435456&&(i.suspendedLanes=0,i.pingedLanes=0,i.warmLanes=0)}function Iw(i,r,o,c,p,y){var S=i.pendingLanes;i.pendingLanes=o,i.suspendedLanes=0,i.pingedLanes=0,i.warmLanes=0,i.expiredLanes&=o,i.entangledLanes&=o,i.errorRecoveryDisabledLanes&=o,i.shellSuspendCounter=0;var M=i.entanglements,V=i.expirationTimes,W=i.hiddenUpdates;for(o=S&~o;0<o;){var ne=31-we(o),ae=1<<ne;M[ne]=0,V[ne]=-1;var Y=W[ne];if(Y!==null)for(W[ne]=null,ne=0;ne<Y.length;ne++){var Q=Y[ne];Q!==null&&(Q.lane&=-536870913)}o&=~ae}c!==0&&d0(i,c,0),y!==0&&p===0&&i.tag!==0&&(i.suspendedLanes|=y&~(S&~r))}function d0(i,r,o){i.pendingLanes|=r,i.suspendedLanes&=~r;var c=31-we(r);i.entangledLanes|=r,i.entanglements[c]=i.entanglements[c]|1073741824|o&4194090}function f0(i,r){var o=i.entangledLanes|=r;for(i=i.entanglements;o;){var c=31-we(o),p=1<<c;p&r|i[c]&r&&(i[c]|=r),o&=~p}}function zd(i){switch(i){case 2:i=1;break;case 8:i=4;break;case 32:i=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:i=128;break;case 268435456:i=134217728;break;default:i=0}return i}function Rd(i){return i&=-i,2<i?8<i?(i&134217727)!==0?32:268435456:8:2}function h0(){var i=_.p;return i!==0?i:(i=window.event,i===void 0?32:Gb(i.type))}function $w(i,r){var o=_.p;try{return _.p=i,r()}finally{_.p=o}}var Xi=Math.random().toString(36).slice(2),Gt="__reactFiber$"+Xi,nn="__reactProps$"+Xi,br="__reactContainer$"+Xi,Ld="__reactEvents$"+Xi,Hw="__reactListeners$"+Xi,Uw="__reactHandles$"+Xi,p0="__reactResources$"+Xi,Us="__reactMarker$"+Xi;function Dd(i){delete i[Gt],delete i[nn],delete i[Ld],delete i[Hw],delete i[Uw]}function yr(i){var r=i[Gt];if(r)return r;for(var o=i.parentNode;o;){if(r=o[br]||o[Gt]){if(o=r.alternate,r.child!==null||o!==null&&o.child!==null)for(i=zb(i);i!==null;){if(o=i[Gt])return o;i=zb(i)}return r}i=o,o=i.parentNode}return null}function vr(i){if(i=i[Gt]||i[br]){var r=i.tag;if(r===5||r===6||r===13||r===26||r===27||r===3)return i}return null}function Fs(i){var r=i.tag;if(r===5||r===26||r===27||r===6)return i.stateNode;throw Error(a(33))}function xr(i){var r=i[p0];return r||(r=i[p0]={hoistableStyles:new Map,hoistableScripts:new Map}),r}function zt(i){i[Us]=!0}var m0=new Set,g0={};function Va(i,r){wr(i,r),wr(i+"Capture",r)}function wr(i,r){for(g0[i]=r,i=0;i<r.length;i++)m0.add(r[i])}var Fw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),b0={},y0={};function qw(i){return qt.call(y0,i)?!0:qt.call(b0,i)?!1:Fw.test(i)?y0[i]=!0:(b0[i]=!0,!1)}function $l(i,r,o){if(qw(r))if(o===null)i.removeAttribute(r);else{switch(typeof o){case"undefined":case"function":case"symbol":i.removeAttribute(r);return;case"boolean":var c=r.toLowerCase().slice(0,5);if(c!=="data-"&&c!=="aria-"){i.removeAttribute(r);return}}i.setAttribute(r,""+o)}}function Hl(i,r,o){if(o===null)i.removeAttribute(r);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":i.removeAttribute(r);return}i.setAttribute(r,""+o)}}function Ti(i,r,o,c){if(c===null)i.removeAttribute(o);else{switch(typeof c){case"undefined":case"function":case"symbol":case"boolean":i.removeAttribute(o);return}i.setAttributeNS(r,o,""+c)}}var Nd,v0;function Sr(i){if(Nd===void 0)try{throw Error()}catch(o){var r=o.stack.trim().match(/\n( *(at )?)/);Nd=r&&r[1]||"",v0=-1<o.stack.indexOf(`
    at`)?" (<anonymous>)":-1<o.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Nd+i+v0}var Vd=!1;function Pd(i,r){if(!i||Vd)return"";Vd=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(r){var ae=function(){throw Error()};if(Object.defineProperty(ae.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ae,[])}catch(Q){var Y=Q}Reflect.construct(i,[],ae)}else{try{ae.call()}catch(Q){Y=Q}i.call(ae.prototype)}}else{try{throw Error()}catch(Q){Y=Q}(ae=i())&&typeof ae.catch=="function"&&ae.catch(function(){})}}catch(Q){if(Q&&Y&&typeof Q.stack=="string")return[Q.stack,Y.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var p=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");p&&p.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var y=c.DetermineComponentFrameRoot(),S=y[0],M=y[1];if(S&&M){var V=S.split(`
`),W=M.split(`
`);for(p=c=0;c<V.length&&!V[c].includes("DetermineComponentFrameRoot");)c++;for(;p<W.length&&!W[p].includes("DetermineComponentFrameRoot");)p++;if(c===V.length||p===W.length)for(c=V.length-1,p=W.length-1;1<=c&&0<=p&&V[c]!==W[p];)p--;for(;1<=c&&0<=p;c--,p--)if(V[c]!==W[p]){if(c!==1||p!==1)do if(c--,p--,0>p||V[c]!==W[p]){var ne=`
`+V[c].replace(" at new "," at ");return i.displayName&&ne.includes("<anonymous>")&&(ne=ne.replace("<anonymous>",i.displayName)),ne}while(1<=c&&0<=p);break}}}finally{Vd=!1,Error.prepareStackTrace=o}return(o=i?i.displayName||i.name:"")?Sr(o):""}function Gw(i){switch(i.tag){case 26:case 27:case 5:return Sr(i.type);case 16:return Sr("Lazy");case 13:return Sr("Suspense");case 19:return Sr("SuspenseList");case 0:case 15:return Pd(i.type,!1);case 11:return Pd(i.type.render,!1);case 1:return Pd(i.type,!0);case 31:return Sr("Activity");default:return""}}function x0(i){try{var r="";do r+=Gw(i),i=i.return;while(i);return r}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}function En(i){switch(typeof i){case"bigint":case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function w0(i){var r=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function Ww(i){var r=w0(i)?"checked":"value",o=Object.getOwnPropertyDescriptor(i.constructor.prototype,r),c=""+i[r];if(!i.hasOwnProperty(r)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var p=o.get,y=o.set;return Object.defineProperty(i,r,{configurable:!0,get:function(){return p.call(this)},set:function(S){c=""+S,y.call(this,S)}}),Object.defineProperty(i,r,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(S){c=""+S},stopTracking:function(){i._valueTracker=null,delete i[r]}}}}function Ul(i){i._valueTracker||(i._valueTracker=Ww(i))}function S0(i){if(!i)return!1;var r=i._valueTracker;if(!r)return!0;var o=r.getValue(),c="";return i&&(c=w0(i)?i.checked?"true":"false":i.value),i=c,i!==o?(r.setValue(i),!0):!1}function Fl(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}var Kw=/[\n"\\]/g;function Tn(i){return i.replace(Kw,function(r){return"\\"+r.charCodeAt(0).toString(16)+" "})}function _d(i,r,o,c,p,y,S,M){i.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?i.type=S:i.removeAttribute("type"),r!=null?S==="number"?(r===0&&i.value===""||i.value!=r)&&(i.value=""+En(r)):i.value!==""+En(r)&&(i.value=""+En(r)):S!=="submit"&&S!=="reset"||i.removeAttribute("value"),r!=null?Bd(i,S,En(r)):o!=null?Bd(i,S,En(o)):c!=null&&i.removeAttribute("value"),p==null&&y!=null&&(i.defaultChecked=!!y),p!=null&&(i.checked=p&&typeof p!="function"&&typeof p!="symbol"),M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?i.name=""+En(M):i.removeAttribute("name")}function k0(i,r,o,c,p,y,S,M){if(y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(i.type=y),r!=null||o!=null){if(!(y!=="submit"&&y!=="reset"||r!=null))return;o=o!=null?""+En(o):"",r=r!=null?""+En(r):o,M||r===i.value||(i.value=r),i.defaultValue=r}c=c??p,c=typeof c!="function"&&typeof c!="symbol"&&!!c,i.checked=M?i.checked:!!c,i.defaultChecked=!!c,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(i.name=S)}function Bd(i,r,o){r==="number"&&Fl(i.ownerDocument)===i||i.defaultValue===""+o||(i.defaultValue=""+o)}function kr(i,r,o,c){if(i=i.options,r){r={};for(var p=0;p<o.length;p++)r["$"+o[p]]=!0;for(o=0;o<i.length;o++)p=r.hasOwnProperty("$"+i[o].value),i[o].selected!==p&&(i[o].selected=p),p&&c&&(i[o].defaultSelected=!0)}else{for(o=""+En(o),r=null,p=0;p<i.length;p++){if(i[p].value===o){i[p].selected=!0,c&&(i[p].defaultSelected=!0);return}r!==null||i[p].disabled||(r=i[p])}r!==null&&(r.selected=!0)}}function E0(i,r,o){if(r!=null&&(r=""+En(r),r!==i.value&&(i.value=r),o==null)){i.defaultValue!==r&&(i.defaultValue=r);return}i.defaultValue=o!=null?""+En(o):""}function T0(i,r,o,c){if(r==null){if(c!=null){if(o!=null)throw Error(a(92));if(J(c)){if(1<c.length)throw Error(a(93));c=c[0]}o=c}o==null&&(o=""),r=o}o=En(r),i.defaultValue=o,c=i.textContent,c===o&&c!==""&&c!==null&&(i.value=c)}function Er(i,r){if(r){var o=i.firstChild;if(o&&o===i.lastChild&&o.nodeType===3){o.nodeValue=r;return}}i.textContent=r}var Yw=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function A0(i,r,o){var c=r.indexOf("--")===0;o==null||typeof o=="boolean"||o===""?c?i.setProperty(r,""):r==="float"?i.cssFloat="":i[r]="":c?i.setProperty(r,o):typeof o!="number"||o===0||Yw.has(r)?r==="float"?i.cssFloat=o:i[r]=(""+o).trim():i[r]=o+"px"}function C0(i,r,o){if(r!=null&&typeof r!="object")throw Error(a(62));if(i=i.style,o!=null){for(var c in o)!o.hasOwnProperty(c)||r!=null&&r.hasOwnProperty(c)||(c.indexOf("--")===0?i.setProperty(c,""):c==="float"?i.cssFloat="":i[c]="");for(var p in r)c=r[p],r.hasOwnProperty(p)&&o[p]!==c&&A0(i,p,c)}else for(var y in r)r.hasOwnProperty(y)&&A0(i,y,r[y])}function Id(i){if(i.indexOf("-")===-1)return!1;switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xw=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Zw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ql(i){return Zw.test(""+i)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":i}var $d=null;function Hd(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var Tr=null,Ar=null;function M0(i){var r=vr(i);if(r&&(i=r.stateNode)){var o=i[nn]||null;e:switch(i=r.stateNode,r.type){case"input":if(_d(i,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name),r=o.name,o.type==="radio"&&r!=null){for(o=i;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll('input[name="'+Tn(""+r)+'"][type="radio"]'),r=0;r<o.length;r++){var c=o[r];if(c!==i&&c.form===i.form){var p=c[nn]||null;if(!p)throw Error(a(90));_d(c,p.value,p.defaultValue,p.defaultValue,p.checked,p.defaultChecked,p.type,p.name)}}for(r=0;r<o.length;r++)c=o[r],c.form===i.form&&S0(c)}break e;case"textarea":E0(i,o.value,o.defaultValue);break e;case"select":r=o.value,r!=null&&kr(i,!!o.multiple,r,!1)}}}var Ud=!1;function j0(i,r,o){if(Ud)return i(r,o);Ud=!0;try{var c=i(r);return c}finally{if(Ud=!1,(Tr!==null||Ar!==null)&&(Oc(),Tr&&(r=Tr,i=Ar,Ar=Tr=null,M0(r),i)))for(r=0;r<i.length;r++)M0(i[r])}}function qs(i,r){var o=i.stateNode;if(o===null)return null;var c=o[nn]||null;if(c===null)return null;o=c[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(i=i.type,c=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!c;break e;default:i=!1}if(i)return null;if(o&&typeof o!="function")throw Error(a(231,r,typeof o));return o}var Ai=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Fd=!1;if(Ai)try{var Gs={};Object.defineProperty(Gs,"passive",{get:function(){Fd=!0}}),window.addEventListener("test",Gs,Gs),window.removeEventListener("test",Gs,Gs)}catch{Fd=!1}var Zi=null,qd=null,Gl=null;function O0(){if(Gl)return Gl;var i,r=qd,o=r.length,c,p="value"in Zi?Zi.value:Zi.textContent,y=p.length;for(i=0;i<o&&r[i]===p[i];i++);var S=o-i;for(c=1;c<=S&&r[o-c]===p[y-c];c++);return Gl=p.slice(i,1<c?1-c:void 0)}function Wl(i){var r=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&r===13&&(i=13)):i=r,i===10&&(i=13),32<=i||i===13?i:0}function Kl(){return!0}function z0(){return!1}function an(i){function r(o,c,p,y,S){this._reactName=o,this._targetInst=p,this.type=c,this.nativeEvent=y,this.target=S,this.currentTarget=null;for(var M in i)i.hasOwnProperty(M)&&(o=i[M],this[M]=o?o(y):y[M]);return this.isDefaultPrevented=(y.defaultPrevented!=null?y.defaultPrevented:y.returnValue===!1)?Kl:z0,this.isPropagationStopped=z0,this}return m(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Kl)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Kl)},persist:function(){},isPersistent:Kl}),r}var Pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yl=an(Pa),Ws=m({},Pa,{view:0,detail:0}),Qw=an(Ws),Gd,Wd,Ks,Xl=m({},Ws,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yd,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Ks&&(Ks&&i.type==="mousemove"?(Gd=i.screenX-Ks.screenX,Wd=i.screenY-Ks.screenY):Wd=Gd=0,Ks=i),Gd)},movementY:function(i){return"movementY"in i?i.movementY:Wd}}),R0=an(Xl),Jw=m({},Xl,{dataTransfer:0}),eS=an(Jw),tS=m({},Ws,{relatedTarget:0}),Kd=an(tS),nS=m({},Pa,{animationName:0,elapsedTime:0,pseudoElement:0}),iS=an(nS),aS=m({},Pa,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),rS=an(aS),sS=m({},Pa,{data:0}),L0=an(sS),oS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uS(i){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(i):(i=cS[i])?!!r[i]:!1}function Yd(){return uS}var dS=m({},Ws,{key:function(i){if(i.key){var r=oS[i.key]||i.key;if(r!=="Unidentified")return r}return i.type==="keypress"?(i=Wl(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?lS[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yd,charCode:function(i){return i.type==="keypress"?Wl(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?Wl(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),fS=an(dS),hS=m({},Xl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),D0=an(hS),pS=m({},Ws,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yd}),mS=an(pS),gS=m({},Pa,{propertyName:0,elapsedTime:0,pseudoElement:0}),bS=an(gS),yS=m({},Xl,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),vS=an(yS),xS=m({},Pa,{newState:0,oldState:0}),wS=an(xS),SS=[9,13,27,32],Xd=Ai&&"CompositionEvent"in window,Ys=null;Ai&&"documentMode"in document&&(Ys=document.documentMode);var kS=Ai&&"TextEvent"in window&&!Ys,N0=Ai&&(!Xd||Ys&&8<Ys&&11>=Ys),V0=" ",P0=!1;function _0(i,r){switch(i){case"keyup":return SS.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function B0(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var Cr=!1;function ES(i,r){switch(i){case"compositionend":return B0(r);case"keypress":return r.which!==32?null:(P0=!0,V0);case"textInput":return i=r.data,i===V0&&P0?null:i;default:return null}}function TS(i,r){if(Cr)return i==="compositionend"||!Xd&&_0(i,r)?(i=O0(),Gl=qd=Zi=null,Cr=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return N0&&r.locale!=="ko"?null:r.data;default:return null}}var AS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function I0(i){var r=i&&i.nodeName&&i.nodeName.toLowerCase();return r==="input"?!!AS[i.type]:r==="textarea"}function $0(i,r,o,c){Tr?Ar?Ar.push(c):Ar=[c]:Tr=c,r=Vc(r,"onChange"),0<r.length&&(o=new Yl("onChange","change",null,o,c),i.push({event:o,listeners:r}))}var Xs=null,Zs=null;function CS(i){wb(i,0)}function Zl(i){var r=Fs(i);if(S0(r))return i}function H0(i,r){if(i==="change")return r}var U0=!1;if(Ai){var Zd;if(Ai){var Qd="oninput"in document;if(!Qd){var F0=document.createElement("div");F0.setAttribute("oninput","return;"),Qd=typeof F0.oninput=="function"}Zd=Qd}else Zd=!1;U0=Zd&&(!document.documentMode||9<document.documentMode)}function q0(){Xs&&(Xs.detachEvent("onpropertychange",G0),Zs=Xs=null)}function G0(i){if(i.propertyName==="value"&&Zl(Zs)){var r=[];$0(r,Zs,i,Hd(i)),j0(CS,r)}}function MS(i,r,o){i==="focusin"?(q0(),Xs=r,Zs=o,Xs.attachEvent("onpropertychange",G0)):i==="focusout"&&q0()}function jS(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return Zl(Zs)}function OS(i,r){if(i==="click")return Zl(r)}function zS(i,r){if(i==="input"||i==="change")return Zl(r)}function RS(i,r){return i===r&&(i!==0||1/i===1/r)||i!==i&&r!==r}var fn=typeof Object.is=="function"?Object.is:RS;function Qs(i,r){if(fn(i,r))return!0;if(typeof i!="object"||i===null||typeof r!="object"||r===null)return!1;var o=Object.keys(i),c=Object.keys(r);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var p=o[c];if(!qt.call(r,p)||!fn(i[p],r[p]))return!1}return!0}function W0(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function K0(i,r){var o=W0(i);i=0;for(var c;o;){if(o.nodeType===3){if(c=i+o.textContent.length,i<=r&&c>=r)return{node:o,offset:r-i};i=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=W0(o)}}function Y0(i,r){return i&&r?i===r?!0:i&&i.nodeType===3?!1:r&&r.nodeType===3?Y0(i,r.parentNode):"contains"in i?i.contains(r):i.compareDocumentPosition?!!(i.compareDocumentPosition(r)&16):!1:!1}function X0(i){i=i!=null&&i.ownerDocument!=null&&i.ownerDocument.defaultView!=null?i.ownerDocument.defaultView:window;for(var r=Fl(i.document);r instanceof i.HTMLIFrameElement;){try{var o=typeof r.contentWindow.location.href=="string"}catch{o=!1}if(o)i=r.contentWindow;else break;r=Fl(i.document)}return r}function Jd(i){var r=i&&i.nodeName&&i.nodeName.toLowerCase();return r&&(r==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||r==="textarea"||i.contentEditable==="true")}var LS=Ai&&"documentMode"in document&&11>=document.documentMode,Mr=null,ef=null,Js=null,tf=!1;function Z0(i,r,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;tf||Mr==null||Mr!==Fl(c)||(c=Mr,"selectionStart"in c&&Jd(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Js&&Qs(Js,c)||(Js=c,c=Vc(ef,"onSelect"),0<c.length&&(r=new Yl("onSelect","select",null,r,o),i.push({event:r,listeners:c}),r.target=Mr)))}function _a(i,r){var o={};return o[i.toLowerCase()]=r.toLowerCase(),o["Webkit"+i]="webkit"+r,o["Moz"+i]="moz"+r,o}var jr={animationend:_a("Animation","AnimationEnd"),animationiteration:_a("Animation","AnimationIteration"),animationstart:_a("Animation","AnimationStart"),transitionrun:_a("Transition","TransitionRun"),transitionstart:_a("Transition","TransitionStart"),transitioncancel:_a("Transition","TransitionCancel"),transitionend:_a("Transition","TransitionEnd")},nf={},Q0={};Ai&&(Q0=document.createElement("div").style,"AnimationEvent"in window||(delete jr.animationend.animation,delete jr.animationiteration.animation,delete jr.animationstart.animation),"TransitionEvent"in window||delete jr.transitionend.transition);function Ba(i){if(nf[i])return nf[i];if(!jr[i])return i;var r=jr[i],o;for(o in r)if(r.hasOwnProperty(o)&&o in Q0)return nf[i]=r[o];return i}var J0=Ba("animationend"),e1=Ba("animationiteration"),t1=Ba("animationstart"),DS=Ba("transitionrun"),NS=Ba("transitionstart"),VS=Ba("transitioncancel"),n1=Ba("transitionend"),i1=new Map,af="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");af.push("scrollEnd");function In(i,r){i1.set(i,r),Va(r,[i])}var a1=new WeakMap;function An(i,r){if(typeof i=="object"&&i!==null){var o=a1.get(i);return o!==void 0?o:(r={value:i,source:r,stack:x0(r)},a1.set(i,r),r)}return{value:i,source:r,stack:x0(r)}}var Cn=[],Or=0,rf=0;function Ql(){for(var i=Or,r=rf=Or=0;r<i;){var o=Cn[r];Cn[r++]=null;var c=Cn[r];Cn[r++]=null;var p=Cn[r];Cn[r++]=null;var y=Cn[r];if(Cn[r++]=null,c!==null&&p!==null){var S=c.pending;S===null?p.next=p:(p.next=S.next,S.next=p),c.pending=p}y!==0&&r1(o,p,y)}}function Jl(i,r,o,c){Cn[Or++]=i,Cn[Or++]=r,Cn[Or++]=o,Cn[Or++]=c,rf|=c,i.lanes|=c,i=i.alternate,i!==null&&(i.lanes|=c)}function sf(i,r,o,c){return Jl(i,r,o,c),ec(i)}function zr(i,r){return Jl(i,null,null,r),ec(i)}function r1(i,r,o){i.lanes|=o;var c=i.alternate;c!==null&&(c.lanes|=o);for(var p=!1,y=i.return;y!==null;)y.childLanes|=o,c=y.alternate,c!==null&&(c.childLanes|=o),y.tag===22&&(i=y.stateNode,i===null||i._visibility&1||(p=!0)),i=y,y=y.return;return i.tag===3?(y=i.stateNode,p&&r!==null&&(p=31-we(o),i=y.hiddenUpdates,c=i[p],c===null?i[p]=[r]:c.push(r),r.lane=o|536870912),y):null}function ec(i){if(50<To)throw To=0,fh=null,Error(a(185));for(var r=i.return;r!==null;)i=r,r=i.return;return i.tag===3?i.stateNode:null}var Rr={};function PS(i,r,o,c){this.tag=i,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hn(i,r,o,c){return new PS(i,r,o,c)}function of(i){return i=i.prototype,!(!i||!i.isReactComponent)}function Ci(i,r){var o=i.alternate;return o===null?(o=hn(i.tag,r,i.key,i.mode),o.elementType=i.elementType,o.type=i.type,o.stateNode=i.stateNode,o.alternate=i,i.alternate=o):(o.pendingProps=r,o.type=i.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=i.flags&65011712,o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,r=i.dependencies,o.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},o.sibling=i.sibling,o.index=i.index,o.ref=i.ref,o.refCleanup=i.refCleanup,o}function s1(i,r){i.flags&=65011714;var o=i.alternate;return o===null?(i.childLanes=0,i.lanes=r,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,r=o.dependencies,i.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext}),i}function tc(i,r,o,c,p,y){var S=0;if(c=i,typeof i=="function")of(i)&&(S=1);else if(typeof i=="string")S=B8(i,o,le.current)?26:i==="html"||i==="head"||i==="body"?27:5;else e:switch(i){case G:return i=hn(31,o,r,p),i.elementType=G,i.lanes=y,i;case w:return Ia(o.children,p,y,r);case k:S=8,p|=24;break;case T:return i=hn(12,o,r,p|2),i.elementType=T,i.lanes=y,i;case O:return i=hn(13,o,r,p),i.elementType=O,i.lanes=y,i;case P:return i=hn(19,o,r,p),i.elementType=P,i.lanes=y,i;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case C:case j:S=10;break e;case A:S=9;break e;case D:S=11;break e;case N:S=14;break e;case R:S=16,c=null;break e}S=29,o=Error(a(130,i===null?"null":typeof i,"")),c=null}return r=hn(S,o,r,p),r.elementType=i,r.type=c,r.lanes=y,r}function Ia(i,r,o,c){return i=hn(7,i,c,r),i.lanes=o,i}function lf(i,r,o){return i=hn(6,i,null,r),i.lanes=o,i}function cf(i,r,o){return r=hn(4,i.children!==null?i.children:[],i.key,r),r.lanes=o,r.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},r}var Lr=[],Dr=0,nc=null,ic=0,Mn=[],jn=0,$a=null,Mi=1,ji="";function Ha(i,r){Lr[Dr++]=ic,Lr[Dr++]=nc,nc=i,ic=r}function o1(i,r,o){Mn[jn++]=Mi,Mn[jn++]=ji,Mn[jn++]=$a,$a=i;var c=Mi;i=ji;var p=32-we(c)-1;c&=~(1<<p),o+=1;var y=32-we(r)+p;if(30<y){var S=p-p%5;y=(c&(1<<S)-1).toString(32),c>>=S,p-=S,Mi=1<<32-we(r)+p|o<<p|c,ji=y+i}else Mi=1<<y|o<<p|c,ji=i}function uf(i){i.return!==null&&(Ha(i,1),o1(i,1,0))}function df(i){for(;i===nc;)nc=Lr[--Dr],Lr[Dr]=null,ic=Lr[--Dr],Lr[Dr]=null;for(;i===$a;)$a=Mn[--jn],Mn[jn]=null,ji=Mn[--jn],Mn[jn]=null,Mi=Mn[--jn],Mn[jn]=null}var Jt=null,ct=null,Be=!1,Ua=null,ii=!1,ff=Error(a(519));function Fa(i){var r=Error(a(418,""));throw no(An(r,i)),ff}function l1(i){var r=i.stateNode,o=i.type,c=i.memoizedProps;switch(r[Gt]=i,r[nn]=c,o){case"dialog":Re("cancel",r),Re("close",r);break;case"iframe":case"object":case"embed":Re("load",r);break;case"video":case"audio":for(o=0;o<Co.length;o++)Re(Co[o],r);break;case"source":Re("error",r);break;case"img":case"image":case"link":Re("error",r),Re("load",r);break;case"details":Re("toggle",r);break;case"input":Re("invalid",r),k0(r,c.value,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name,!0),Ul(r);break;case"select":Re("invalid",r);break;case"textarea":Re("invalid",r),T0(r,c.value,c.defaultValue,c.children),Ul(r)}o=c.children,typeof o!="string"&&typeof o!="number"&&typeof o!="bigint"||r.textContent===""+o||c.suppressHydrationWarning===!0||Tb(r.textContent,o)?(c.popover!=null&&(Re("beforetoggle",r),Re("toggle",r)),c.onScroll!=null&&Re("scroll",r),c.onScrollEnd!=null&&Re("scrollend",r),c.onClick!=null&&(r.onclick=Pc),r=!0):r=!1,r||Fa(i)}function c1(i){for(Jt=i.return;Jt;)switch(Jt.tag){case 5:case 13:ii=!1;return;case 27:case 3:ii=!0;return;default:Jt=Jt.return}}function eo(i){if(i!==Jt)return!1;if(!Be)return c1(i),Be=!0,!1;var r=i.tag,o;if((o=r!==3&&r!==27)&&((o=r===5)&&(o=i.type,o=!(o!=="form"&&o!=="button")||Mh(i.type,i.memoizedProps)),o=!o),o&&ct&&Fa(i),c1(i),r===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(a(317));e:{for(i=i.nextSibling,r=0;i;){if(i.nodeType===8)if(o=i.data,o==="/$"){if(r===0){ct=Hn(i.nextSibling);break e}r--}else o!=="$"&&o!=="$!"&&o!=="$?"||r++;i=i.nextSibling}ct=null}}else r===27?(r=ct,ha(i.type)?(i=Rh,Rh=null,ct=i):ct=r):ct=Jt?Hn(i.stateNode.nextSibling):null;return!0}function to(){ct=Jt=null,Be=!1}function u1(){var i=Ua;return i!==null&&(on===null?on=i:on.push.apply(on,i),Ua=null),i}function no(i){Ua===null?Ua=[i]:Ua.push(i)}var hf=X(null),qa=null,Oi=null;function Qi(i,r,o){re(hf,r._currentValue),r._currentValue=o}function zi(i){i._currentValue=hf.current,se(hf)}function pf(i,r,o){for(;i!==null;){var c=i.alternate;if((i.childLanes&r)!==r?(i.childLanes|=r,c!==null&&(c.childLanes|=r)):c!==null&&(c.childLanes&r)!==r&&(c.childLanes|=r),i===o)break;i=i.return}}function mf(i,r,o,c){var p=i.child;for(p!==null&&(p.return=i);p!==null;){var y=p.dependencies;if(y!==null){var S=p.child;y=y.firstContext;e:for(;y!==null;){var M=y;y=p;for(var V=0;V<r.length;V++)if(M.context===r[V]){y.lanes|=o,M=y.alternate,M!==null&&(M.lanes|=o),pf(y.return,o,i),c||(S=null);break e}y=M.next}}else if(p.tag===18){if(S=p.return,S===null)throw Error(a(341));S.lanes|=o,y=S.alternate,y!==null&&(y.lanes|=o),pf(S,o,i),S=null}else S=p.child;if(S!==null)S.return=p;else for(S=p;S!==null;){if(S===i){S=null;break}if(p=S.sibling,p!==null){p.return=S.return,S=p;break}S=S.return}p=S}}function io(i,r,o,c){i=null;for(var p=r,y=!1;p!==null;){if(!y){if((p.flags&524288)!==0)y=!0;else if((p.flags&262144)!==0)break}if(p.tag===10){var S=p.alternate;if(S===null)throw Error(a(387));if(S=S.memoizedProps,S!==null){var M=p.type;fn(p.pendingProps.value,S.value)||(i!==null?i.push(M):i=[M])}}else if(p===Le.current){if(S=p.alternate,S===null)throw Error(a(387));S.memoizedState.memoizedState!==p.memoizedState.memoizedState&&(i!==null?i.push(Lo):i=[Lo])}p=p.return}i!==null&&mf(r,i,o,c),r.flags|=262144}function ac(i){for(i=i.firstContext;i!==null;){if(!fn(i.context._currentValue,i.memoizedValue))return!0;i=i.next}return!1}function Ga(i){qa=i,Oi=null,i=i.dependencies,i!==null&&(i.firstContext=null)}function Wt(i){return d1(qa,i)}function rc(i,r){return qa===null&&Ga(i),d1(i,r)}function d1(i,r){var o=r._currentValue;if(r={context:r,memoizedValue:o,next:null},Oi===null){if(i===null)throw Error(a(308));Oi=r,i.dependencies={lanes:0,firstContext:r},i.flags|=524288}else Oi=Oi.next=r;return o}var _S=typeof AbortController<"u"?AbortController:function(){var i=[],r=this.signal={aborted:!1,addEventListener:function(o,c){i.push(c)}};this.abort=function(){r.aborted=!0,i.forEach(function(o){return o()})}},BS=e.unstable_scheduleCallback,IS=e.unstable_NormalPriority,Tt={$$typeof:j,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function gf(){return{controller:new _S,data:new Map,refCount:0}}function ao(i){i.refCount--,i.refCount===0&&BS(IS,function(){i.controller.abort()})}var ro=null,bf=0,Nr=0,Vr=null;function $S(i,r){if(ro===null){var o=ro=[];bf=0,Nr=vh(),Vr={status:"pending",value:void 0,then:function(c){o.push(c)}}}return bf++,r.then(f1,f1),r}function f1(){if(--bf===0&&ro!==null){Vr!==null&&(Vr.status="fulfilled");var i=ro;ro=null,Nr=0,Vr=null;for(var r=0;r<i.length;r++)(0,i[r])()}}function HS(i,r){var o=[],c={status:"pending",value:null,reason:null,then:function(p){o.push(p)}};return i.then(function(){c.status="fulfilled",c.value=r;for(var p=0;p<o.length;p++)(0,o[p])(r)},function(p){for(c.status="rejected",c.reason=p,p=0;p<o.length;p++)(0,o[p])(void 0)}),c}var h1=z.S;z.S=function(i,r){typeof r=="object"&&r!==null&&typeof r.then=="function"&&$S(i,r),h1!==null&&h1(i,r)};var Wa=X(null);function yf(){var i=Wa.current;return i!==null?i:tt.pooledCache}function sc(i,r){r===null?re(Wa,Wa.current):re(Wa,r.pool)}function p1(){var i=yf();return i===null?null:{parent:Tt._currentValue,pool:i}}var so=Error(a(460)),m1=Error(a(474)),oc=Error(a(542)),vf={then:function(){}};function g1(i){return i=i.status,i==="fulfilled"||i==="rejected"}function lc(){}function b1(i,r,o){switch(o=i[o],o===void 0?i.push(r):o!==r&&(r.then(lc,lc),r=o),r.status){case"fulfilled":return r.value;case"rejected":throw i=r.reason,v1(i),i;default:if(typeof r.status=="string")r.then(lc,lc);else{if(i=tt,i!==null&&100<i.shellSuspendCounter)throw Error(a(482));i=r,i.status="pending",i.then(function(c){if(r.status==="pending"){var p=r;p.status="fulfilled",p.value=c}},function(c){if(r.status==="pending"){var p=r;p.status="rejected",p.reason=c}})}switch(r.status){case"fulfilled":return r.value;case"rejected":throw i=r.reason,v1(i),i}throw oo=r,so}}var oo=null;function y1(){if(oo===null)throw Error(a(459));var i=oo;return oo=null,i}function v1(i){if(i===so||i===oc)throw Error(a(483))}var Ji=!1;function xf(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function wf(i,r){i=i.updateQueue,r.updateQueue===i&&(r.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,callbacks:null})}function ea(i){return{lane:i,tag:0,payload:null,callback:null,next:null}}function ta(i,r,o){var c=i.updateQueue;if(c===null)return null;if(c=c.shared,(Fe&2)!==0){var p=c.pending;return p===null?r.next=r:(r.next=p.next,p.next=r),c.pending=r,r=ec(i),r1(i,null,o),r}return Jl(i,c,r,o),ec(i)}function lo(i,r,o){if(r=r.updateQueue,r!==null&&(r=r.shared,(o&4194048)!==0)){var c=r.lanes;c&=i.pendingLanes,o|=c,r.lanes=o,f0(i,o)}}function Sf(i,r){var o=i.updateQueue,c=i.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var p=null,y=null;if(o=o.firstBaseUpdate,o!==null){do{var S={lane:o.lane,tag:o.tag,payload:o.payload,callback:null,next:null};y===null?p=y=S:y=y.next=S,o=o.next}while(o!==null);y===null?p=y=r:y=y.next=r}else p=y=r;o={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:y,shared:c.shared,callbacks:c.callbacks},i.updateQueue=o;return}i=o.lastBaseUpdate,i===null?o.firstBaseUpdate=r:i.next=r,o.lastBaseUpdate=r}var kf=!1;function co(){if(kf){var i=Vr;if(i!==null)throw i}}function uo(i,r,o,c){kf=!1;var p=i.updateQueue;Ji=!1;var y=p.firstBaseUpdate,S=p.lastBaseUpdate,M=p.shared.pending;if(M!==null){p.shared.pending=null;var V=M,W=V.next;V.next=null,S===null?y=W:S.next=W,S=V;var ne=i.alternate;ne!==null&&(ne=ne.updateQueue,M=ne.lastBaseUpdate,M!==S&&(M===null?ne.firstBaseUpdate=W:M.next=W,ne.lastBaseUpdate=V))}if(y!==null){var ae=p.baseState;S=0,ne=W=V=null,M=y;do{var Y=M.lane&-536870913,Q=Y!==M.lane;if(Q?(De&Y)===Y:(c&Y)===Y){Y!==0&&Y===Nr&&(kf=!0),ne!==null&&(ne=ne.next={lane:0,tag:M.tag,payload:M.payload,callback:null,next:null});e:{var xe=i,ye=M;Y=r;var Xe=o;switch(ye.tag){case 1:if(xe=ye.payload,typeof xe=="function"){ae=xe.call(Xe,ae,Y);break e}ae=xe;break e;case 3:xe.flags=xe.flags&-65537|128;case 0:if(xe=ye.payload,Y=typeof xe=="function"?xe.call(Xe,ae,Y):xe,Y==null)break e;ae=m({},ae,Y);break e;case 2:Ji=!0}}Y=M.callback,Y!==null&&(i.flags|=64,Q&&(i.flags|=8192),Q=p.callbacks,Q===null?p.callbacks=[Y]:Q.push(Y))}else Q={lane:Y,tag:M.tag,payload:M.payload,callback:M.callback,next:null},ne===null?(W=ne=Q,V=ae):ne=ne.next=Q,S|=Y;if(M=M.next,M===null){if(M=p.shared.pending,M===null)break;Q=M,M=Q.next,Q.next=null,p.lastBaseUpdate=Q,p.shared.pending=null}}while(!0);ne===null&&(V=ae),p.baseState=V,p.firstBaseUpdate=W,p.lastBaseUpdate=ne,y===null&&(p.shared.lanes=0),ca|=S,i.lanes=S,i.memoizedState=ae}}function x1(i,r){if(typeof i!="function")throw Error(a(191,i));i.call(r)}function w1(i,r){var o=i.callbacks;if(o!==null)for(i.callbacks=null,i=0;i<o.length;i++)x1(o[i],r)}var Pr=X(null),cc=X(0);function S1(i,r){i=_i,re(cc,i),re(Pr,r),_i=i|r.baseLanes}function Ef(){re(cc,_i),re(Pr,Pr.current)}function Tf(){_i=cc.current,se(Pr),se(cc)}var na=0,Ce=null,Ke=null,bt=null,uc=!1,_r=!1,Ka=!1,dc=0,fo=0,Br=null,US=0;function ht(){throw Error(a(321))}function Af(i,r){if(r===null)return!1;for(var o=0;o<r.length&&o<i.length;o++)if(!fn(i[o],r[o]))return!1;return!0}function Cf(i,r,o,c,p,y){return na=y,Ce=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,z.H=i===null||i.memoizedState===null?r2:s2,Ka=!1,y=o(c,p),Ka=!1,_r&&(y=E1(r,o,c,p)),k1(i),y}function k1(i){z.H=bc;var r=Ke!==null&&Ke.next!==null;if(na=0,bt=Ke=Ce=null,uc=!1,fo=0,Br=null,r)throw Error(a(300));i===null||Rt||(i=i.dependencies,i!==null&&ac(i)&&(Rt=!0))}function E1(i,r,o,c){Ce=i;var p=0;do{if(_r&&(Br=null),fo=0,_r=!1,25<=p)throw Error(a(301));if(p+=1,bt=Ke=null,i.updateQueue!=null){var y=i.updateQueue;y.lastEffect=null,y.events=null,y.stores=null,y.memoCache!=null&&(y.memoCache.index=0)}z.H=XS,y=r(o,c)}while(_r);return y}function FS(){var i=z.H,r=i.useState()[0];return r=typeof r.then=="function"?ho(r):r,i=i.useState()[0],(Ke!==null?Ke.memoizedState:null)!==i&&(Ce.flags|=1024),r}function Mf(){var i=dc!==0;return dc=0,i}function jf(i,r,o){r.updateQueue=i.updateQueue,r.flags&=-2053,i.lanes&=~o}function Of(i){if(uc){for(i=i.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}uc=!1}na=0,bt=Ke=Ce=null,_r=!1,fo=dc=0,Br=null}function rn(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return bt===null?Ce.memoizedState=bt=i:bt=bt.next=i,bt}function yt(){if(Ke===null){var i=Ce.alternate;i=i!==null?i.memoizedState:null}else i=Ke.next;var r=bt===null?Ce.memoizedState:bt.next;if(r!==null)bt=r,Ke=i;else{if(i===null)throw Ce.alternate===null?Error(a(467)):Error(a(310));Ke=i,i={memoizedState:Ke.memoizedState,baseState:Ke.baseState,baseQueue:Ke.baseQueue,queue:Ke.queue,next:null},bt===null?Ce.memoizedState=bt=i:bt=bt.next=i}return bt}function zf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ho(i){var r=fo;return fo+=1,Br===null&&(Br=[]),i=b1(Br,i,r),r=Ce,(bt===null?r.memoizedState:bt.next)===null&&(r=r.alternate,z.H=r===null||r.memoizedState===null?r2:s2),i}function fc(i){if(i!==null&&typeof i=="object"){if(typeof i.then=="function")return ho(i);if(i.$$typeof===j)return Wt(i)}throw Error(a(438,String(i)))}function Rf(i){var r=null,o=Ce.updateQueue;if(o!==null&&(r=o.memoCache),r==null){var c=Ce.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(r={data:c.data.map(function(p){return p.slice()}),index:0})))}if(r==null&&(r={data:[],index:0}),o===null&&(o=zf(),Ce.updateQueue=o),o.memoCache=r,o=r.data[r.index],o===void 0)for(o=r.data[r.index]=Array(i),c=0;c<i;c++)o[c]=F;return r.index++,o}function Ri(i,r){return typeof r=="function"?r(i):r}function hc(i){var r=yt();return Lf(r,Ke,i)}function Lf(i,r,o){var c=i.queue;if(c===null)throw Error(a(311));c.lastRenderedReducer=o;var p=i.baseQueue,y=c.pending;if(y!==null){if(p!==null){var S=p.next;p.next=y.next,y.next=S}r.baseQueue=p=y,c.pending=null}if(y=i.baseState,p===null)i.memoizedState=y;else{r=p.next;var M=S=null,V=null,W=r,ne=!1;do{var ae=W.lane&-536870913;if(ae!==W.lane?(De&ae)===ae:(na&ae)===ae){var Y=W.revertLane;if(Y===0)V!==null&&(V=V.next={lane:0,revertLane:0,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),ae===Nr&&(ne=!0);else if((na&Y)===Y){W=W.next,Y===Nr&&(ne=!0);continue}else ae={lane:0,revertLane:W.revertLane,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},V===null?(M=V=ae,S=y):V=V.next=ae,Ce.lanes|=Y,ca|=Y;ae=W.action,Ka&&o(y,ae),y=W.hasEagerState?W.eagerState:o(y,ae)}else Y={lane:ae,revertLane:W.revertLane,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},V===null?(M=V=Y,S=y):V=V.next=Y,Ce.lanes|=ae,ca|=ae;W=W.next}while(W!==null&&W!==r);if(V===null?S=y:V.next=M,!fn(y,i.memoizedState)&&(Rt=!0,ne&&(o=Vr,o!==null)))throw o;i.memoizedState=y,i.baseState=S,i.baseQueue=V,c.lastRenderedState=y}return p===null&&(c.lanes=0),[i.memoizedState,c.dispatch]}function Df(i){var r=yt(),o=r.queue;if(o===null)throw Error(a(311));o.lastRenderedReducer=i;var c=o.dispatch,p=o.pending,y=r.memoizedState;if(p!==null){o.pending=null;var S=p=p.next;do y=i(y,S.action),S=S.next;while(S!==p);fn(y,r.memoizedState)||(Rt=!0),r.memoizedState=y,r.baseQueue===null&&(r.baseState=y),o.lastRenderedState=y}return[y,c]}function T1(i,r,o){var c=Ce,p=yt(),y=Be;if(y){if(o===void 0)throw Error(a(407));o=o()}else o=r();var S=!fn((Ke||p).memoizedState,o);S&&(p.memoizedState=o,Rt=!0),p=p.queue;var M=M1.bind(null,c,p,i);if(po(2048,8,M,[i]),p.getSnapshot!==r||S||bt!==null&&bt.memoizedState.tag&1){if(c.flags|=2048,Ir(9,pc(),C1.bind(null,c,p,o,r),null),tt===null)throw Error(a(349));y||(na&124)!==0||A1(c,r,o)}return o}function A1(i,r,o){i.flags|=16384,i={getSnapshot:r,value:o},r=Ce.updateQueue,r===null?(r=zf(),Ce.updateQueue=r,r.stores=[i]):(o=r.stores,o===null?r.stores=[i]:o.push(i))}function C1(i,r,o,c){r.value=o,r.getSnapshot=c,j1(r)&&O1(i)}function M1(i,r,o){return o(function(){j1(r)&&O1(i)})}function j1(i){var r=i.getSnapshot;i=i.value;try{var o=r();return!fn(i,o)}catch{return!0}}function O1(i){var r=zr(i,2);r!==null&&yn(r,i,2)}function Nf(i){var r=rn();if(typeof i=="function"){var o=i;if(i=o(),Ka){de(!0);try{o()}finally{de(!1)}}}return r.memoizedState=r.baseState=i,r.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ri,lastRenderedState:i},r}function z1(i,r,o,c){return i.baseState=o,Lf(i,Ke,typeof c=="function"?c:Ri)}function qS(i,r,o,c,p){if(gc(i))throw Error(a(485));if(i=r.action,i!==null){var y={payload:p,action:i,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){y.listeners.push(S)}};z.T!==null?o(!0):y.isTransition=!1,c(y),o=r.pending,o===null?(y.next=r.pending=y,R1(r,y)):(y.next=o.next,r.pending=o.next=y)}}function R1(i,r){var o=r.action,c=r.payload,p=i.state;if(r.isTransition){var y=z.T,S={};z.T=S;try{var M=o(p,c),V=z.S;V!==null&&V(S,M),L1(i,r,M)}catch(W){Vf(i,r,W)}finally{z.T=y}}else try{y=o(p,c),L1(i,r,y)}catch(W){Vf(i,r,W)}}function L1(i,r,o){o!==null&&typeof o=="object"&&typeof o.then=="function"?o.then(function(c){D1(i,r,c)},function(c){return Vf(i,r,c)}):D1(i,r,o)}function D1(i,r,o){r.status="fulfilled",r.value=o,N1(r),i.state=o,r=i.pending,r!==null&&(o=r.next,o===r?i.pending=null:(o=o.next,r.next=o,R1(i,o)))}function Vf(i,r,o){var c=i.pending;if(i.pending=null,c!==null){c=c.next;do r.status="rejected",r.reason=o,N1(r),r=r.next;while(r!==c)}i.action=null}function N1(i){i=i.listeners;for(var r=0;r<i.length;r++)(0,i[r])()}function V1(i,r){return r}function P1(i,r){if(Be){var o=tt.formState;if(o!==null){e:{var c=Ce;if(Be){if(ct){t:{for(var p=ct,y=ii;p.nodeType!==8;){if(!y){p=null;break t}if(p=Hn(p.nextSibling),p===null){p=null;break t}}y=p.data,p=y==="F!"||y==="F"?p:null}if(p){ct=Hn(p.nextSibling),c=p.data==="F!";break e}}Fa(c)}c=!1}c&&(r=o[0])}}return o=rn(),o.memoizedState=o.baseState=r,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:V1,lastRenderedState:r},o.queue=c,o=n2.bind(null,Ce,c),c.dispatch=o,c=Nf(!1),y=$f.bind(null,Ce,!1,c.queue),c=rn(),p={state:r,dispatch:null,action:i,pending:null},c.queue=p,o=qS.bind(null,Ce,p,y,o),p.dispatch=o,c.memoizedState=i,[r,o,!1]}function _1(i){var r=yt();return B1(r,Ke,i)}function B1(i,r,o){if(r=Lf(i,r,V1)[0],i=hc(Ri)[0],typeof r=="object"&&r!==null&&typeof r.then=="function")try{var c=ho(r)}catch(S){throw S===so?oc:S}else c=r;r=yt();var p=r.queue,y=p.dispatch;return o!==r.memoizedState&&(Ce.flags|=2048,Ir(9,pc(),GS.bind(null,p,o),null)),[c,y,i]}function GS(i,r){i.action=r}function I1(i){var r=yt(),o=Ke;if(o!==null)return B1(r,o,i);yt(),r=r.memoizedState,o=yt();var c=o.queue.dispatch;return o.memoizedState=i,[r,c,!1]}function Ir(i,r,o,c){return i={tag:i,create:o,deps:c,inst:r,next:null},r=Ce.updateQueue,r===null&&(r=zf(),Ce.updateQueue=r),o=r.lastEffect,o===null?r.lastEffect=i.next=i:(c=o.next,o.next=i,i.next=c,r.lastEffect=i),i}function pc(){return{destroy:void 0,resource:void 0}}function $1(){return yt().memoizedState}function mc(i,r,o,c){var p=rn();c=c===void 0?null:c,Ce.flags|=i,p.memoizedState=Ir(1|r,pc(),o,c)}function po(i,r,o,c){var p=yt();c=c===void 0?null:c;var y=p.memoizedState.inst;Ke!==null&&c!==null&&Af(c,Ke.memoizedState.deps)?p.memoizedState=Ir(r,y,o,c):(Ce.flags|=i,p.memoizedState=Ir(1|r,y,o,c))}function H1(i,r){mc(8390656,8,i,r)}function U1(i,r){po(2048,8,i,r)}function F1(i,r){return po(4,2,i,r)}function q1(i,r){return po(4,4,i,r)}function G1(i,r){if(typeof r=="function"){i=i();var o=r(i);return function(){typeof o=="function"?o():r(null)}}if(r!=null)return i=i(),r.current=i,function(){r.current=null}}function W1(i,r,o){o=o!=null?o.concat([i]):null,po(4,4,G1.bind(null,r,i),o)}function Pf(){}function K1(i,r){var o=yt();r=r===void 0?null:r;var c=o.memoizedState;return r!==null&&Af(r,c[1])?c[0]:(o.memoizedState=[i,r],i)}function Y1(i,r){var o=yt();r=r===void 0?null:r;var c=o.memoizedState;if(r!==null&&Af(r,c[1]))return c[0];if(c=i(),Ka){de(!0);try{i()}finally{de(!1)}}return o.memoizedState=[c,r],c}function _f(i,r,o){return o===void 0||(na&1073741824)!==0?i.memoizedState=r:(i.memoizedState=o,i=Q2(),Ce.lanes|=i,ca|=i,o)}function X1(i,r,o,c){return fn(o,r)?o:Pr.current!==null?(i=_f(i,o,c),fn(i,r)||(Rt=!0),i):(na&42)===0?(Rt=!0,i.memoizedState=o):(i=Q2(),Ce.lanes|=i,ca|=i,r)}function Z1(i,r,o,c,p){var y=_.p;_.p=y!==0&&8>y?y:8;var S=z.T,M={};z.T=M,$f(i,!1,r,o);try{var V=p(),W=z.S;if(W!==null&&W(M,V),V!==null&&typeof V=="object"&&typeof V.then=="function"){var ne=HS(V,c);mo(i,r,ne,bn(i))}else mo(i,r,c,bn(i))}catch(ae){mo(i,r,{then:function(){},status:"rejected",reason:ae},bn())}finally{_.p=y,z.T=S}}function WS(){}function Bf(i,r,o,c){if(i.tag!==5)throw Error(a(476));var p=Q1(i).queue;Z1(i,p,r,B,o===null?WS:function(){return J1(i),o(c)})}function Q1(i){var r=i.memoizedState;if(r!==null)return r;r={memoizedState:B,baseState:B,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ri,lastRenderedState:B},next:null};var o={};return r.next={memoizedState:o,baseState:o,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ri,lastRenderedState:o},next:null},i.memoizedState=r,i=i.alternate,i!==null&&(i.memoizedState=r),r}function J1(i){var r=Q1(i).next.queue;mo(i,r,{},bn())}function If(){return Wt(Lo)}function e2(){return yt().memoizedState}function t2(){return yt().memoizedState}function KS(i){for(var r=i.return;r!==null;){switch(r.tag){case 24:case 3:var o=bn();i=ea(o);var c=ta(r,i,o);c!==null&&(yn(c,r,o),lo(c,r,o)),r={cache:gf()},i.payload=r;return}r=r.return}}function YS(i,r,o){var c=bn();o={lane:c,revertLane:0,action:o,hasEagerState:!1,eagerState:null,next:null},gc(i)?i2(r,o):(o=sf(i,r,o,c),o!==null&&(yn(o,i,c),a2(o,r,c)))}function n2(i,r,o){var c=bn();mo(i,r,o,c)}function mo(i,r,o,c){var p={lane:c,revertLane:0,action:o,hasEagerState:!1,eagerState:null,next:null};if(gc(i))i2(r,p);else{var y=i.alternate;if(i.lanes===0&&(y===null||y.lanes===0)&&(y=r.lastRenderedReducer,y!==null))try{var S=r.lastRenderedState,M=y(S,o);if(p.hasEagerState=!0,p.eagerState=M,fn(M,S))return Jl(i,r,p,0),tt===null&&Ql(),!1}catch{}finally{}if(o=sf(i,r,p,c),o!==null)return yn(o,i,c),a2(o,r,c),!0}return!1}function $f(i,r,o,c){if(c={lane:2,revertLane:vh(),action:c,hasEagerState:!1,eagerState:null,next:null},gc(i)){if(r)throw Error(a(479))}else r=sf(i,o,c,2),r!==null&&yn(r,i,2)}function gc(i){var r=i.alternate;return i===Ce||r!==null&&r===Ce}function i2(i,r){_r=uc=!0;var o=i.pending;o===null?r.next=r:(r.next=o.next,o.next=r),i.pending=r}function a2(i,r,o){if((o&4194048)!==0){var c=r.lanes;c&=i.pendingLanes,o|=c,r.lanes=o,f0(i,o)}}var bc={readContext:Wt,use:fc,useCallback:ht,useContext:ht,useEffect:ht,useImperativeHandle:ht,useLayoutEffect:ht,useInsertionEffect:ht,useMemo:ht,useReducer:ht,useRef:ht,useState:ht,useDebugValue:ht,useDeferredValue:ht,useTransition:ht,useSyncExternalStore:ht,useId:ht,useHostTransitionStatus:ht,useFormState:ht,useActionState:ht,useOptimistic:ht,useMemoCache:ht,useCacheRefresh:ht},r2={readContext:Wt,use:fc,useCallback:function(i,r){return rn().memoizedState=[i,r===void 0?null:r],i},useContext:Wt,useEffect:H1,useImperativeHandle:function(i,r,o){o=o!=null?o.concat([i]):null,mc(4194308,4,G1.bind(null,r,i),o)},useLayoutEffect:function(i,r){return mc(4194308,4,i,r)},useInsertionEffect:function(i,r){mc(4,2,i,r)},useMemo:function(i,r){var o=rn();r=r===void 0?null:r;var c=i();if(Ka){de(!0);try{i()}finally{de(!1)}}return o.memoizedState=[c,r],c},useReducer:function(i,r,o){var c=rn();if(o!==void 0){var p=o(r);if(Ka){de(!0);try{o(r)}finally{de(!1)}}}else p=r;return c.memoizedState=c.baseState=p,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:p},c.queue=i,i=i.dispatch=YS.bind(null,Ce,i),[c.memoizedState,i]},useRef:function(i){var r=rn();return i={current:i},r.memoizedState=i},useState:function(i){i=Nf(i);var r=i.queue,o=n2.bind(null,Ce,r);return r.dispatch=o,[i.memoizedState,o]},useDebugValue:Pf,useDeferredValue:function(i,r){var o=rn();return _f(o,i,r)},useTransition:function(){var i=Nf(!1);return i=Z1.bind(null,Ce,i.queue,!0,!1),rn().memoizedState=i,[!1,i]},useSyncExternalStore:function(i,r,o){var c=Ce,p=rn();if(Be){if(o===void 0)throw Error(a(407));o=o()}else{if(o=r(),tt===null)throw Error(a(349));(De&124)!==0||A1(c,r,o)}p.memoizedState=o;var y={value:o,getSnapshot:r};return p.queue=y,H1(M1.bind(null,c,y,i),[i]),c.flags|=2048,Ir(9,pc(),C1.bind(null,c,y,o,r),null),o},useId:function(){var i=rn(),r=tt.identifierPrefix;if(Be){var o=ji,c=Mi;o=(c&~(1<<32-we(c)-1)).toString(32)+o,r="«"+r+"R"+o,o=dc++,0<o&&(r+="H"+o.toString(32)),r+="»"}else o=US++,r="«"+r+"r"+o.toString(32)+"»";return i.memoizedState=r},useHostTransitionStatus:If,useFormState:P1,useActionState:P1,useOptimistic:function(i){var r=rn();r.memoizedState=r.baseState=i;var o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return r.queue=o,r=$f.bind(null,Ce,!0,o),o.dispatch=r,[i,r]},useMemoCache:Rf,useCacheRefresh:function(){return rn().memoizedState=KS.bind(null,Ce)}},s2={readContext:Wt,use:fc,useCallback:K1,useContext:Wt,useEffect:U1,useImperativeHandle:W1,useInsertionEffect:F1,useLayoutEffect:q1,useMemo:Y1,useReducer:hc,useRef:$1,useState:function(){return hc(Ri)},useDebugValue:Pf,useDeferredValue:function(i,r){var o=yt();return X1(o,Ke.memoizedState,i,r)},useTransition:function(){var i=hc(Ri)[0],r=yt().memoizedState;return[typeof i=="boolean"?i:ho(i),r]},useSyncExternalStore:T1,useId:e2,useHostTransitionStatus:If,useFormState:_1,useActionState:_1,useOptimistic:function(i,r){var o=yt();return z1(o,Ke,i,r)},useMemoCache:Rf,useCacheRefresh:t2},XS={readContext:Wt,use:fc,useCallback:K1,useContext:Wt,useEffect:U1,useImperativeHandle:W1,useInsertionEffect:F1,useLayoutEffect:q1,useMemo:Y1,useReducer:Df,useRef:$1,useState:function(){return Df(Ri)},useDebugValue:Pf,useDeferredValue:function(i,r){var o=yt();return Ke===null?_f(o,i,r):X1(o,Ke.memoizedState,i,r)},useTransition:function(){var i=Df(Ri)[0],r=yt().memoizedState;return[typeof i=="boolean"?i:ho(i),r]},useSyncExternalStore:T1,useId:e2,useHostTransitionStatus:If,useFormState:I1,useActionState:I1,useOptimistic:function(i,r){var o=yt();return Ke!==null?z1(o,Ke,i,r):(o.baseState=i,[i,o.queue.dispatch])},useMemoCache:Rf,useCacheRefresh:t2},$r=null,go=0;function yc(i){var r=go;return go+=1,$r===null&&($r=[]),b1($r,i,r)}function bo(i,r){r=r.props.ref,i.ref=r!==void 0?r:null}function vc(i,r){throw r.$$typeof===g?Error(a(525)):(i=Object.prototype.toString.call(r),Error(a(31,i==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":i)))}function o2(i){var r=i._init;return r(i._payload)}function l2(i){function r(U,I){if(i){var q=U.deletions;q===null?(U.deletions=[I],U.flags|=16):q.push(I)}}function o(U,I){if(!i)return null;for(;I!==null;)r(U,I),I=I.sibling;return null}function c(U){for(var I=new Map;U!==null;)U.key!==null?I.set(U.key,U):I.set(U.index,U),U=U.sibling;return I}function p(U,I){return U=Ci(U,I),U.index=0,U.sibling=null,U}function y(U,I,q){return U.index=q,i?(q=U.alternate,q!==null?(q=q.index,q<I?(U.flags|=67108866,I):q):(U.flags|=67108866,I)):(U.flags|=1048576,I)}function S(U){return i&&U.alternate===null&&(U.flags|=67108866),U}function M(U,I,q,ie){return I===null||I.tag!==6?(I=lf(q,U.mode,ie),I.return=U,I):(I=p(I,q),I.return=U,I)}function V(U,I,q,ie){var he=q.type;return he===w?ne(U,I,q.props.children,ie,q.key):I!==null&&(I.elementType===he||typeof he=="object"&&he!==null&&he.$$typeof===R&&o2(he)===I.type)?(I=p(I,q.props),bo(I,q),I.return=U,I):(I=tc(q.type,q.key,q.props,null,U.mode,ie),bo(I,q),I.return=U,I)}function W(U,I,q,ie){return I===null||I.tag!==4||I.stateNode.containerInfo!==q.containerInfo||I.stateNode.implementation!==q.implementation?(I=cf(q,U.mode,ie),I.return=U,I):(I=p(I,q.children||[]),I.return=U,I)}function ne(U,I,q,ie,he){return I===null||I.tag!==7?(I=Ia(q,U.mode,ie,he),I.return=U,I):(I=p(I,q),I.return=U,I)}function ae(U,I,q){if(typeof I=="string"&&I!==""||typeof I=="number"||typeof I=="bigint")return I=lf(""+I,U.mode,q),I.return=U,I;if(typeof I=="object"&&I!==null){switch(I.$$typeof){case v:return q=tc(I.type,I.key,I.props,null,U.mode,q),bo(q,I),q.return=U,q;case x:return I=cf(I,U.mode,q),I.return=U,I;case R:var ie=I._init;return I=ie(I._payload),ae(U,I,q)}if(J(I)||Z(I))return I=Ia(I,U.mode,q,null),I.return=U,I;if(typeof I.then=="function")return ae(U,yc(I),q);if(I.$$typeof===j)return ae(U,rc(U,I),q);vc(U,I)}return null}function Y(U,I,q,ie){var he=I!==null?I.key:null;if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return he!==null?null:M(U,I,""+q,ie);if(typeof q=="object"&&q!==null){switch(q.$$typeof){case v:return q.key===he?V(U,I,q,ie):null;case x:return q.key===he?W(U,I,q,ie):null;case R:return he=q._init,q=he(q._payload),Y(U,I,q,ie)}if(J(q)||Z(q))return he!==null?null:ne(U,I,q,ie,null);if(typeof q.then=="function")return Y(U,I,yc(q),ie);if(q.$$typeof===j)return Y(U,I,rc(U,q),ie);vc(U,q)}return null}function Q(U,I,q,ie,he){if(typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint")return U=U.get(q)||null,M(I,U,""+ie,he);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case v:return U=U.get(ie.key===null?q:ie.key)||null,V(I,U,ie,he);case x:return U=U.get(ie.key===null?q:ie.key)||null,W(I,U,ie,he);case R:var je=ie._init;return ie=je(ie._payload),Q(U,I,q,ie,he)}if(J(ie)||Z(ie))return U=U.get(q)||null,ne(I,U,ie,he,null);if(typeof ie.then=="function")return Q(U,I,q,yc(ie),he);if(ie.$$typeof===j)return Q(U,I,q,rc(I,ie),he);vc(I,ie)}return null}function xe(U,I,q,ie){for(var he=null,je=null,be=I,ve=I=0,Dt=null;be!==null&&ve<q.length;ve++){be.index>ve?(Dt=be,be=null):Dt=be.sibling;var _e=Y(U,be,q[ve],ie);if(_e===null){be===null&&(be=Dt);break}i&&be&&_e.alternate===null&&r(U,be),I=y(_e,I,ve),je===null?he=_e:je.sibling=_e,je=_e,be=Dt}if(ve===q.length)return o(U,be),Be&&Ha(U,ve),he;if(be===null){for(;ve<q.length;ve++)be=ae(U,q[ve],ie),be!==null&&(I=y(be,I,ve),je===null?he=be:je.sibling=be,je=be);return Be&&Ha(U,ve),he}for(be=c(be);ve<q.length;ve++)Dt=Q(be,U,ve,q[ve],ie),Dt!==null&&(i&&Dt.alternate!==null&&be.delete(Dt.key===null?ve:Dt.key),I=y(Dt,I,ve),je===null?he=Dt:je.sibling=Dt,je=Dt);return i&&be.forEach(function(ya){return r(U,ya)}),Be&&Ha(U,ve),he}function ye(U,I,q,ie){if(q==null)throw Error(a(151));for(var he=null,je=null,be=I,ve=I=0,Dt=null,_e=q.next();be!==null&&!_e.done;ve++,_e=q.next()){be.index>ve?(Dt=be,be=null):Dt=be.sibling;var ya=Y(U,be,_e.value,ie);if(ya===null){be===null&&(be=Dt);break}i&&be&&ya.alternate===null&&r(U,be),I=y(ya,I,ve),je===null?he=ya:je.sibling=ya,je=ya,be=Dt}if(_e.done)return o(U,be),Be&&Ha(U,ve),he;if(be===null){for(;!_e.done;ve++,_e=q.next())_e=ae(U,_e.value,ie),_e!==null&&(I=y(_e,I,ve),je===null?he=_e:je.sibling=_e,je=_e);return Be&&Ha(U,ve),he}for(be=c(be);!_e.done;ve++,_e=q.next())_e=Q(be,U,ve,_e.value,ie),_e!==null&&(i&&_e.alternate!==null&&be.delete(_e.key===null?ve:_e.key),I=y(_e,I,ve),je===null?he=_e:je.sibling=_e,je=_e);return i&&be.forEach(function(Z8){return r(U,Z8)}),Be&&Ha(U,ve),he}function Xe(U,I,q,ie){if(typeof q=="object"&&q!==null&&q.type===w&&q.key===null&&(q=q.props.children),typeof q=="object"&&q!==null){switch(q.$$typeof){case v:e:{for(var he=q.key;I!==null;){if(I.key===he){if(he=q.type,he===w){if(I.tag===7){o(U,I.sibling),ie=p(I,q.props.children),ie.return=U,U=ie;break e}}else if(I.elementType===he||typeof he=="object"&&he!==null&&he.$$typeof===R&&o2(he)===I.type){o(U,I.sibling),ie=p(I,q.props),bo(ie,q),ie.return=U,U=ie;break e}o(U,I);break}else r(U,I);I=I.sibling}q.type===w?(ie=Ia(q.props.children,U.mode,ie,q.key),ie.return=U,U=ie):(ie=tc(q.type,q.key,q.props,null,U.mode,ie),bo(ie,q),ie.return=U,U=ie)}return S(U);case x:e:{for(he=q.key;I!==null;){if(I.key===he)if(I.tag===4&&I.stateNode.containerInfo===q.containerInfo&&I.stateNode.implementation===q.implementation){o(U,I.sibling),ie=p(I,q.children||[]),ie.return=U,U=ie;break e}else{o(U,I);break}else r(U,I);I=I.sibling}ie=cf(q,U.mode,ie),ie.return=U,U=ie}return S(U);case R:return he=q._init,q=he(q._payload),Xe(U,I,q,ie)}if(J(q))return xe(U,I,q,ie);if(Z(q)){if(he=Z(q),typeof he!="function")throw Error(a(150));return q=he.call(q),ye(U,I,q,ie)}if(typeof q.then=="function")return Xe(U,I,yc(q),ie);if(q.$$typeof===j)return Xe(U,I,rc(U,q),ie);vc(U,q)}return typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint"?(q=""+q,I!==null&&I.tag===6?(o(U,I.sibling),ie=p(I,q),ie.return=U,U=ie):(o(U,I),ie=lf(q,U.mode,ie),ie.return=U,U=ie),S(U)):o(U,I)}return function(U,I,q,ie){try{go=0;var he=Xe(U,I,q,ie);return $r=null,he}catch(be){if(be===so||be===oc)throw be;var je=hn(29,be,null,U.mode);return je.lanes=ie,je.return=U,je}finally{}}}var Hr=l2(!0),c2=l2(!1),On=X(null),ai=null;function ia(i){var r=i.alternate;re(At,At.current&1),re(On,i),ai===null&&(r===null||Pr.current!==null||r.memoizedState!==null)&&(ai=i)}function u2(i){if(i.tag===22){if(re(At,At.current),re(On,i),ai===null){var r=i.alternate;r!==null&&r.memoizedState!==null&&(ai=i)}}else aa()}function aa(){re(At,At.current),re(On,On.current)}function Li(i){se(On),ai===i&&(ai=null),se(At)}var At=X(0);function xc(i){for(var r=i;r!==null;){if(r.tag===13){var o=r.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||zh(o)))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break;for(;r.sibling===null;){if(r.return===null||r.return===i)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}function Hf(i,r,o,c){r=i.memoizedState,o=o(c,r),o=o==null?r:m({},r,o),i.memoizedState=o,i.lanes===0&&(i.updateQueue.baseState=o)}var Uf={enqueueSetState:function(i,r,o){i=i._reactInternals;var c=bn(),p=ea(c);p.payload=r,o!=null&&(p.callback=o),r=ta(i,p,c),r!==null&&(yn(r,i,c),lo(r,i,c))},enqueueReplaceState:function(i,r,o){i=i._reactInternals;var c=bn(),p=ea(c);p.tag=1,p.payload=r,o!=null&&(p.callback=o),r=ta(i,p,c),r!==null&&(yn(r,i,c),lo(r,i,c))},enqueueForceUpdate:function(i,r){i=i._reactInternals;var o=bn(),c=ea(o);c.tag=2,r!=null&&(c.callback=r),r=ta(i,c,o),r!==null&&(yn(r,i,o),lo(r,i,o))}};function d2(i,r,o,c,p,y,S){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(c,y,S):r.prototype&&r.prototype.isPureReactComponent?!Qs(o,c)||!Qs(p,y):!0}function f2(i,r,o,c){i=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(o,c),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(o,c),r.state!==i&&Uf.enqueueReplaceState(r,r.state,null)}function Ya(i,r){var o=r;if("ref"in r){o={};for(var c in r)c!=="ref"&&(o[c]=r[c])}if(i=i.defaultProps){o===r&&(o=m({},o));for(var p in i)o[p]===void 0&&(o[p]=i[p])}return o}var wc=typeof reportError=="function"?reportError:function(i){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var r=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof i=="object"&&i!==null&&typeof i.message=="string"?String(i.message):String(i),error:i});if(!window.dispatchEvent(r))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",i);return}console.error(i)};function h2(i){wc(i)}function p2(i){console.error(i)}function m2(i){wc(i)}function Sc(i,r){try{var o=i.onUncaughtError;o(r.value,{componentStack:r.stack})}catch(c){setTimeout(function(){throw c})}}function g2(i,r,o){try{var c=i.onCaughtError;c(o.value,{componentStack:o.stack,errorBoundary:r.tag===1?r.stateNode:null})}catch(p){setTimeout(function(){throw p})}}function Ff(i,r,o){return o=ea(o),o.tag=3,o.payload={element:null},o.callback=function(){Sc(i,r)},o}function b2(i){return i=ea(i),i.tag=3,i}function y2(i,r,o,c){var p=o.type.getDerivedStateFromError;if(typeof p=="function"){var y=c.value;i.payload=function(){return p(y)},i.callback=function(){g2(r,o,c)}}var S=o.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(i.callback=function(){g2(r,o,c),typeof p!="function"&&(ua===null?ua=new Set([this]):ua.add(this));var M=c.stack;this.componentDidCatch(c.value,{componentStack:M!==null?M:""})})}function ZS(i,r,o,c,p){if(o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(r=o.alternate,r!==null&&io(r,o,p,!0),o=On.current,o!==null){switch(o.tag){case 13:return ai===null?ph():o.alternate===null&&ut===0&&(ut=3),o.flags&=-257,o.flags|=65536,o.lanes=p,c===vf?o.flags|=16384:(r=o.updateQueue,r===null?o.updateQueue=new Set([c]):r.add(c),gh(i,c,p)),!1;case 22:return o.flags|=65536,c===vf?o.flags|=16384:(r=o.updateQueue,r===null?(r={transitions:null,markerInstances:null,retryQueue:new Set([c])},o.updateQueue=r):(o=r.retryQueue,o===null?r.retryQueue=new Set([c]):o.add(c)),gh(i,c,p)),!1}throw Error(a(435,o.tag))}return gh(i,c,p),ph(),!1}if(Be)return r=On.current,r!==null?((r.flags&65536)===0&&(r.flags|=256),r.flags|=65536,r.lanes=p,c!==ff&&(i=Error(a(422),{cause:c}),no(An(i,o)))):(c!==ff&&(r=Error(a(423),{cause:c}),no(An(r,o))),i=i.current.alternate,i.flags|=65536,p&=-p,i.lanes|=p,c=An(c,o),p=Ff(i.stateNode,c,p),Sf(i,p),ut!==4&&(ut=2)),!1;var y=Error(a(520),{cause:c});if(y=An(y,o),Eo===null?Eo=[y]:Eo.push(y),ut!==4&&(ut=2),r===null)return!0;c=An(c,o),o=r;do{switch(o.tag){case 3:return o.flags|=65536,i=p&-p,o.lanes|=i,i=Ff(o.stateNode,c,i),Sf(o,i),!1;case 1:if(r=o.type,y=o.stateNode,(o.flags&128)===0&&(typeof r.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(ua===null||!ua.has(y))))return o.flags|=65536,p&=-p,o.lanes|=p,p=b2(p),y2(p,i,o,c),Sf(o,p),!1}o=o.return}while(o!==null);return!1}var v2=Error(a(461)),Rt=!1;function Bt(i,r,o,c){r.child=i===null?c2(r,null,o,c):Hr(r,i.child,o,c)}function x2(i,r,o,c,p){o=o.render;var y=r.ref;if("ref"in c){var S={};for(var M in c)M!=="ref"&&(S[M]=c[M])}else S=c;return Ga(r),c=Cf(i,r,o,S,y,p),M=Mf(),i!==null&&!Rt?(jf(i,r,p),Di(i,r,p)):(Be&&M&&uf(r),r.flags|=1,Bt(i,r,c,p),r.child)}function w2(i,r,o,c,p){if(i===null){var y=o.type;return typeof y=="function"&&!of(y)&&y.defaultProps===void 0&&o.compare===null?(r.tag=15,r.type=y,S2(i,r,y,c,p)):(i=tc(o.type,null,c,r,r.mode,p),i.ref=r.ref,i.return=r,r.child=i)}if(y=i.child,!Qf(i,p)){var S=y.memoizedProps;if(o=o.compare,o=o!==null?o:Qs,o(S,c)&&i.ref===r.ref)return Di(i,r,p)}return r.flags|=1,i=Ci(y,c),i.ref=r.ref,i.return=r,r.child=i}function S2(i,r,o,c,p){if(i!==null){var y=i.memoizedProps;if(Qs(y,c)&&i.ref===r.ref)if(Rt=!1,r.pendingProps=c=y,Qf(i,p))(i.flags&131072)!==0&&(Rt=!0);else return r.lanes=i.lanes,Di(i,r,p)}return qf(i,r,o,c,p)}function k2(i,r,o){var c=r.pendingProps,p=c.children,y=i!==null?i.memoizedState:null;if(c.mode==="hidden"){if((r.flags&128)!==0){if(c=y!==null?y.baseLanes|o:o,i!==null){for(p=r.child=i.child,y=0;p!==null;)y=y|p.lanes|p.childLanes,p=p.sibling;r.childLanes=y&~c}else r.childLanes=0,r.child=null;return E2(i,r,c,o)}if((o&536870912)!==0)r.memoizedState={baseLanes:0,cachePool:null},i!==null&&sc(r,y!==null?y.cachePool:null),y!==null?S1(r,y):Ef(),u2(r);else return r.lanes=r.childLanes=536870912,E2(i,r,y!==null?y.baseLanes|o:o,o)}else y!==null?(sc(r,y.cachePool),S1(r,y),aa(),r.memoizedState=null):(i!==null&&sc(r,null),Ef(),aa());return Bt(i,r,p,o),r.child}function E2(i,r,o,c){var p=yf();return p=p===null?null:{parent:Tt._currentValue,pool:p},r.memoizedState={baseLanes:o,cachePool:p},i!==null&&sc(r,null),Ef(),u2(r),i!==null&&io(i,r,c,!0),null}function kc(i,r){var o=r.ref;if(o===null)i!==null&&i.ref!==null&&(r.flags|=4194816);else{if(typeof o!="function"&&typeof o!="object")throw Error(a(284));(i===null||i.ref!==o)&&(r.flags|=4194816)}}function qf(i,r,o,c,p){return Ga(r),o=Cf(i,r,o,c,void 0,p),c=Mf(),i!==null&&!Rt?(jf(i,r,p),Di(i,r,p)):(Be&&c&&uf(r),r.flags|=1,Bt(i,r,o,p),r.child)}function T2(i,r,o,c,p,y){return Ga(r),r.updateQueue=null,o=E1(r,c,o,p),k1(i),c=Mf(),i!==null&&!Rt?(jf(i,r,y),Di(i,r,y)):(Be&&c&&uf(r),r.flags|=1,Bt(i,r,o,y),r.child)}function A2(i,r,o,c,p){if(Ga(r),r.stateNode===null){var y=Rr,S=o.contextType;typeof S=="object"&&S!==null&&(y=Wt(S)),y=new o(c,y),r.memoizedState=y.state!==null&&y.state!==void 0?y.state:null,y.updater=Uf,r.stateNode=y,y._reactInternals=r,y=r.stateNode,y.props=c,y.state=r.memoizedState,y.refs={},xf(r),S=o.contextType,y.context=typeof S=="object"&&S!==null?Wt(S):Rr,y.state=r.memoizedState,S=o.getDerivedStateFromProps,typeof S=="function"&&(Hf(r,o,S,c),y.state=r.memoizedState),typeof o.getDerivedStateFromProps=="function"||typeof y.getSnapshotBeforeUpdate=="function"||typeof y.UNSAFE_componentWillMount!="function"&&typeof y.componentWillMount!="function"||(S=y.state,typeof y.componentWillMount=="function"&&y.componentWillMount(),typeof y.UNSAFE_componentWillMount=="function"&&y.UNSAFE_componentWillMount(),S!==y.state&&Uf.enqueueReplaceState(y,y.state,null),uo(r,c,y,p),co(),y.state=r.memoizedState),typeof y.componentDidMount=="function"&&(r.flags|=4194308),c=!0}else if(i===null){y=r.stateNode;var M=r.memoizedProps,V=Ya(o,M);y.props=V;var W=y.context,ne=o.contextType;S=Rr,typeof ne=="object"&&ne!==null&&(S=Wt(ne));var ae=o.getDerivedStateFromProps;ne=typeof ae=="function"||typeof y.getSnapshotBeforeUpdate=="function",M=r.pendingProps!==M,ne||typeof y.UNSAFE_componentWillReceiveProps!="function"&&typeof y.componentWillReceiveProps!="function"||(M||W!==S)&&f2(r,y,c,S),Ji=!1;var Y=r.memoizedState;y.state=Y,uo(r,c,y,p),co(),W=r.memoizedState,M||Y!==W||Ji?(typeof ae=="function"&&(Hf(r,o,ae,c),W=r.memoizedState),(V=Ji||d2(r,o,V,c,Y,W,S))?(ne||typeof y.UNSAFE_componentWillMount!="function"&&typeof y.componentWillMount!="function"||(typeof y.componentWillMount=="function"&&y.componentWillMount(),typeof y.UNSAFE_componentWillMount=="function"&&y.UNSAFE_componentWillMount()),typeof y.componentDidMount=="function"&&(r.flags|=4194308)):(typeof y.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=c,r.memoizedState=W),y.props=c,y.state=W,y.context=S,c=V):(typeof y.componentDidMount=="function"&&(r.flags|=4194308),c=!1)}else{y=r.stateNode,wf(i,r),S=r.memoizedProps,ne=Ya(o,S),y.props=ne,ae=r.pendingProps,Y=y.context,W=o.contextType,V=Rr,typeof W=="object"&&W!==null&&(V=Wt(W)),M=o.getDerivedStateFromProps,(W=typeof M=="function"||typeof y.getSnapshotBeforeUpdate=="function")||typeof y.UNSAFE_componentWillReceiveProps!="function"&&typeof y.componentWillReceiveProps!="function"||(S!==ae||Y!==V)&&f2(r,y,c,V),Ji=!1,Y=r.memoizedState,y.state=Y,uo(r,c,y,p),co();var Q=r.memoizedState;S!==ae||Y!==Q||Ji||i!==null&&i.dependencies!==null&&ac(i.dependencies)?(typeof M=="function"&&(Hf(r,o,M,c),Q=r.memoizedState),(ne=Ji||d2(r,o,ne,c,Y,Q,V)||i!==null&&i.dependencies!==null&&ac(i.dependencies))?(W||typeof y.UNSAFE_componentWillUpdate!="function"&&typeof y.componentWillUpdate!="function"||(typeof y.componentWillUpdate=="function"&&y.componentWillUpdate(c,Q,V),typeof y.UNSAFE_componentWillUpdate=="function"&&y.UNSAFE_componentWillUpdate(c,Q,V)),typeof y.componentDidUpdate=="function"&&(r.flags|=4),typeof y.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof y.componentDidUpdate!="function"||S===i.memoizedProps&&Y===i.memoizedState||(r.flags|=4),typeof y.getSnapshotBeforeUpdate!="function"||S===i.memoizedProps&&Y===i.memoizedState||(r.flags|=1024),r.memoizedProps=c,r.memoizedState=Q),y.props=c,y.state=Q,y.context=V,c=ne):(typeof y.componentDidUpdate!="function"||S===i.memoizedProps&&Y===i.memoizedState||(r.flags|=4),typeof y.getSnapshotBeforeUpdate!="function"||S===i.memoizedProps&&Y===i.memoizedState||(r.flags|=1024),c=!1)}return y=c,kc(i,r),c=(r.flags&128)!==0,y||c?(y=r.stateNode,o=c&&typeof o.getDerivedStateFromError!="function"?null:y.render(),r.flags|=1,i!==null&&c?(r.child=Hr(r,i.child,null,p),r.child=Hr(r,null,o,p)):Bt(i,r,o,p),r.memoizedState=y.state,i=r.child):i=Di(i,r,p),i}function C2(i,r,o,c){return to(),r.flags|=256,Bt(i,r,o,c),r.child}var Gf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Wf(i){return{baseLanes:i,cachePool:p1()}}function Kf(i,r,o){return i=i!==null?i.childLanes&~o:0,r&&(i|=zn),i}function M2(i,r,o){var c=r.pendingProps,p=!1,y=(r.flags&128)!==0,S;if((S=y)||(S=i!==null&&i.memoizedState===null?!1:(At.current&2)!==0),S&&(p=!0,r.flags&=-129),S=(r.flags&32)!==0,r.flags&=-33,i===null){if(Be){if(p?ia(r):aa(),Be){var M=ct,V;if(V=M){e:{for(V=M,M=ii;V.nodeType!==8;){if(!M){M=null;break e}if(V=Hn(V.nextSibling),V===null){M=null;break e}}M=V}M!==null?(r.memoizedState={dehydrated:M,treeContext:$a!==null?{id:Mi,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},V=hn(18,null,null,0),V.stateNode=M,V.return=r,r.child=V,Jt=r,ct=null,V=!0):V=!1}V||Fa(r)}if(M=r.memoizedState,M!==null&&(M=M.dehydrated,M!==null))return zh(M)?r.lanes=32:r.lanes=536870912,null;Li(r)}return M=c.children,c=c.fallback,p?(aa(),p=r.mode,M=Ec({mode:"hidden",children:M},p),c=Ia(c,p,o,null),M.return=r,c.return=r,M.sibling=c,r.child=M,p=r.child,p.memoizedState=Wf(o),p.childLanes=Kf(i,S,o),r.memoizedState=Gf,c):(ia(r),Yf(r,M))}if(V=i.memoizedState,V!==null&&(M=V.dehydrated,M!==null)){if(y)r.flags&256?(ia(r),r.flags&=-257,r=Xf(i,r,o)):r.memoizedState!==null?(aa(),r.child=i.child,r.flags|=128,r=null):(aa(),p=c.fallback,M=r.mode,c=Ec({mode:"visible",children:c.children},M),p=Ia(p,M,o,null),p.flags|=2,c.return=r,p.return=r,c.sibling=p,r.child=c,Hr(r,i.child,null,o),c=r.child,c.memoizedState=Wf(o),c.childLanes=Kf(i,S,o),r.memoizedState=Gf,r=p);else if(ia(r),zh(M)){if(S=M.nextSibling&&M.nextSibling.dataset,S)var W=S.dgst;S=W,c=Error(a(419)),c.stack="",c.digest=S,no({value:c,source:null,stack:null}),r=Xf(i,r,o)}else if(Rt||io(i,r,o,!1),S=(o&i.childLanes)!==0,Rt||S){if(S=tt,S!==null&&(c=o&-o,c=(c&42)!==0?1:zd(c),c=(c&(S.suspendedLanes|o))!==0?0:c,c!==0&&c!==V.retryLane))throw V.retryLane=c,zr(i,c),yn(S,i,c),v2;M.data==="$?"||ph(),r=Xf(i,r,o)}else M.data==="$?"?(r.flags|=192,r.child=i.child,r=null):(i=V.treeContext,ct=Hn(M.nextSibling),Jt=r,Be=!0,Ua=null,ii=!1,i!==null&&(Mn[jn++]=Mi,Mn[jn++]=ji,Mn[jn++]=$a,Mi=i.id,ji=i.overflow,$a=r),r=Yf(r,c.children),r.flags|=4096);return r}return p?(aa(),p=c.fallback,M=r.mode,V=i.child,W=V.sibling,c=Ci(V,{mode:"hidden",children:c.children}),c.subtreeFlags=V.subtreeFlags&65011712,W!==null?p=Ci(W,p):(p=Ia(p,M,o,null),p.flags|=2),p.return=r,c.return=r,c.sibling=p,r.child=c,c=p,p=r.child,M=i.child.memoizedState,M===null?M=Wf(o):(V=M.cachePool,V!==null?(W=Tt._currentValue,V=V.parent!==W?{parent:W,pool:W}:V):V=p1(),M={baseLanes:M.baseLanes|o,cachePool:V}),p.memoizedState=M,p.childLanes=Kf(i,S,o),r.memoizedState=Gf,c):(ia(r),o=i.child,i=o.sibling,o=Ci(o,{mode:"visible",children:c.children}),o.return=r,o.sibling=null,i!==null&&(S=r.deletions,S===null?(r.deletions=[i],r.flags|=16):S.push(i)),r.child=o,r.memoizedState=null,o)}function Yf(i,r){return r=Ec({mode:"visible",children:r},i.mode),r.return=i,i.child=r}function Ec(i,r){return i=hn(22,i,null,r),i.lanes=0,i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},i}function Xf(i,r,o){return Hr(r,i.child,null,o),i=Yf(r,r.pendingProps.children),i.flags|=2,r.memoizedState=null,i}function j2(i,r,o){i.lanes|=r;var c=i.alternate;c!==null&&(c.lanes|=r),pf(i.return,r,o)}function Zf(i,r,o,c,p){var y=i.memoizedState;y===null?i.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:p}:(y.isBackwards=r,y.rendering=null,y.renderingStartTime=0,y.last=c,y.tail=o,y.tailMode=p)}function O2(i,r,o){var c=r.pendingProps,p=c.revealOrder,y=c.tail;if(Bt(i,r,c.children,o),c=At.current,(c&2)!==0)c=c&1|2,r.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=r.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&j2(i,o,r);else if(i.tag===19)j2(i,o,r);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break e;for(;i.sibling===null;){if(i.return===null||i.return===r)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}c&=1}switch(re(At,c),p){case"forwards":for(o=r.child,p=null;o!==null;)i=o.alternate,i!==null&&xc(i)===null&&(p=o),o=o.sibling;o=p,o===null?(p=r.child,r.child=null):(p=o.sibling,o.sibling=null),Zf(r,!1,p,o,y);break;case"backwards":for(o=null,p=r.child,r.child=null;p!==null;){if(i=p.alternate,i!==null&&xc(i)===null){r.child=p;break}i=p.sibling,p.sibling=o,o=p,p=i}Zf(r,!0,o,null,y);break;case"together":Zf(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function Di(i,r,o){if(i!==null&&(r.dependencies=i.dependencies),ca|=r.lanes,(o&r.childLanes)===0)if(i!==null){if(io(i,r,o,!1),(o&r.childLanes)===0)return null}else return null;if(i!==null&&r.child!==i.child)throw Error(a(153));if(r.child!==null){for(i=r.child,o=Ci(i,i.pendingProps),r.child=o,o.return=r;i.sibling!==null;)i=i.sibling,o=o.sibling=Ci(i,i.pendingProps),o.return=r;o.sibling=null}return r.child}function Qf(i,r){return(i.lanes&r)!==0?!0:(i=i.dependencies,!!(i!==null&&ac(i)))}function QS(i,r,o){switch(r.tag){case 3:Te(r,r.stateNode.containerInfo),Qi(r,Tt,i.memoizedState.cache),to();break;case 27:case 5:Et(r);break;case 4:Te(r,r.stateNode.containerInfo);break;case 10:Qi(r,r.type,r.memoizedProps.value);break;case 13:var c=r.memoizedState;if(c!==null)return c.dehydrated!==null?(ia(r),r.flags|=128,null):(o&r.child.childLanes)!==0?M2(i,r,o):(ia(r),i=Di(i,r,o),i!==null?i.sibling:null);ia(r);break;case 19:var p=(i.flags&128)!==0;if(c=(o&r.childLanes)!==0,c||(io(i,r,o,!1),c=(o&r.childLanes)!==0),p){if(c)return O2(i,r,o);r.flags|=128}if(p=r.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),re(At,At.current),c)break;return null;case 22:case 23:return r.lanes=0,k2(i,r,o);case 24:Qi(r,Tt,i.memoizedState.cache)}return Di(i,r,o)}function z2(i,r,o){if(i!==null)if(i.memoizedProps!==r.pendingProps)Rt=!0;else{if(!Qf(i,o)&&(r.flags&128)===0)return Rt=!1,QS(i,r,o);Rt=(i.flags&131072)!==0}else Rt=!1,Be&&(r.flags&1048576)!==0&&o1(r,ic,r.index);switch(r.lanes=0,r.tag){case 16:e:{i=r.pendingProps;var c=r.elementType,p=c._init;if(c=p(c._payload),r.type=c,typeof c=="function")of(c)?(i=Ya(c,i),r.tag=1,r=A2(null,r,c,i,o)):(r.tag=0,r=qf(null,r,c,i,o));else{if(c!=null){if(p=c.$$typeof,p===D){r.tag=11,r=x2(null,r,c,i,o);break e}else if(p===N){r.tag=14,r=w2(null,r,c,i,o);break e}}throw r=H(c)||c,Error(a(306,r,""))}}return r;case 0:return qf(i,r,r.type,r.pendingProps,o);case 1:return c=r.type,p=Ya(c,r.pendingProps),A2(i,r,c,p,o);case 3:e:{if(Te(r,r.stateNode.containerInfo),i===null)throw Error(a(387));c=r.pendingProps;var y=r.memoizedState;p=y.element,wf(i,r),uo(r,c,null,o);var S=r.memoizedState;if(c=S.cache,Qi(r,Tt,c),c!==y.cache&&mf(r,[Tt],o,!0),co(),c=S.element,y.isDehydrated)if(y={element:c,isDehydrated:!1,cache:S.cache},r.updateQueue.baseState=y,r.memoizedState=y,r.flags&256){r=C2(i,r,c,o);break e}else if(c!==p){p=An(Error(a(424)),r),no(p),r=C2(i,r,c,o);break e}else{switch(i=r.stateNode.containerInfo,i.nodeType){case 9:i=i.body;break;default:i=i.nodeName==="HTML"?i.ownerDocument.body:i}for(ct=Hn(i.firstChild),Jt=r,Be=!0,Ua=null,ii=!0,o=c2(r,null,c,o),r.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling}else{if(to(),c===p){r=Di(i,r,o);break e}Bt(i,r,c,o)}r=r.child}return r;case 26:return kc(i,r),i===null?(o=Nb(r.type,null,r.pendingProps,null))?r.memoizedState=o:Be||(o=r.type,i=r.pendingProps,c=_c(me.current).createElement(o),c[Gt]=r,c[nn]=i,$t(c,o,i),zt(c),r.stateNode=c):r.memoizedState=Nb(r.type,i.memoizedProps,r.pendingProps,i.memoizedState),null;case 27:return Et(r),i===null&&Be&&(c=r.stateNode=Rb(r.type,r.pendingProps,me.current),Jt=r,ii=!0,p=ct,ha(r.type)?(Rh=p,ct=Hn(c.firstChild)):ct=p),Bt(i,r,r.pendingProps.children,o),kc(i,r),i===null&&(r.flags|=4194304),r.child;case 5:return i===null&&Be&&((p=c=ct)&&(c=A8(c,r.type,r.pendingProps,ii),c!==null?(r.stateNode=c,Jt=r,ct=Hn(c.firstChild),ii=!1,p=!0):p=!1),p||Fa(r)),Et(r),p=r.type,y=r.pendingProps,S=i!==null?i.memoizedProps:null,c=y.children,Mh(p,y)?c=null:S!==null&&Mh(p,S)&&(r.flags|=32),r.memoizedState!==null&&(p=Cf(i,r,FS,null,null,o),Lo._currentValue=p),kc(i,r),Bt(i,r,c,o),r.child;case 6:return i===null&&Be&&((i=o=ct)&&(o=C8(o,r.pendingProps,ii),o!==null?(r.stateNode=o,Jt=r,ct=null,i=!0):i=!1),i||Fa(r)),null;case 13:return M2(i,r,o);case 4:return Te(r,r.stateNode.containerInfo),c=r.pendingProps,i===null?r.child=Hr(r,null,c,o):Bt(i,r,c,o),r.child;case 11:return x2(i,r,r.type,r.pendingProps,o);case 7:return Bt(i,r,r.pendingProps,o),r.child;case 8:return Bt(i,r,r.pendingProps.children,o),r.child;case 12:return Bt(i,r,r.pendingProps.children,o),r.child;case 10:return c=r.pendingProps,Qi(r,r.type,c.value),Bt(i,r,c.children,o),r.child;case 9:return p=r.type._context,c=r.pendingProps.children,Ga(r),p=Wt(p),c=c(p),r.flags|=1,Bt(i,r,c,o),r.child;case 14:return w2(i,r,r.type,r.pendingProps,o);case 15:return S2(i,r,r.type,r.pendingProps,o);case 19:return O2(i,r,o);case 31:return c=r.pendingProps,o=r.mode,c={mode:c.mode,children:c.children},i===null?(o=Ec(c,o),o.ref=r.ref,r.child=o,o.return=r,r=o):(o=Ci(i.child,c),o.ref=r.ref,r.child=o,o.return=r,r=o),r;case 22:return k2(i,r,o);case 24:return Ga(r),c=Wt(Tt),i===null?(p=yf(),p===null&&(p=tt,y=gf(),p.pooledCache=y,y.refCount++,y!==null&&(p.pooledCacheLanes|=o),p=y),r.memoizedState={parent:c,cache:p},xf(r),Qi(r,Tt,p)):((i.lanes&o)!==0&&(wf(i,r),uo(r,null,null,o),co()),p=i.memoizedState,y=r.memoizedState,p.parent!==c?(p={parent:c,cache:c},r.memoizedState=p,r.lanes===0&&(r.memoizedState=r.updateQueue.baseState=p),Qi(r,Tt,c)):(c=y.cache,Qi(r,Tt,c),c!==p.cache&&mf(r,[Tt],o,!0))),Bt(i,r,r.pendingProps.children,o),r.child;case 29:throw r.pendingProps}throw Error(a(156,r.tag))}function Ni(i){i.flags|=4}function R2(i,r){if(r.type!=="stylesheet"||(r.state.loading&4)!==0)i.flags&=-16777217;else if(i.flags|=16777216,!Ib(r)){if(r=On.current,r!==null&&((De&4194048)===De?ai!==null:(De&62914560)!==De&&(De&536870912)===0||r!==ai))throw oo=vf,m1;i.flags|=8192}}function Tc(i,r){r!==null&&(i.flags|=4),i.flags&16384&&(r=i.tag!==22?Il():536870912,i.lanes|=r,Gr|=r)}function yo(i,r){if(!Be)switch(i.tailMode){case"hidden":r=i.tail;for(var o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?i.tail=null:o.sibling=null;break;case"collapsed":o=i.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?r||i.tail===null?i.tail=null:i.tail.sibling=null:c.sibling=null}}function ot(i){var r=i.alternate!==null&&i.alternate.child===i.child,o=0,c=0;if(r)for(var p=i.child;p!==null;)o|=p.lanes|p.childLanes,c|=p.subtreeFlags&65011712,c|=p.flags&65011712,p.return=i,p=p.sibling;else for(p=i.child;p!==null;)o|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=i,p=p.sibling;return i.subtreeFlags|=c,i.childLanes=o,r}function JS(i,r,o){var c=r.pendingProps;switch(df(r),r.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ot(r),null;case 1:return ot(r),null;case 3:return o=r.stateNode,c=null,i!==null&&(c=i.memoizedState.cache),r.memoizedState.cache!==c&&(r.flags|=2048),zi(Tt),Qe(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(i===null||i.child===null)&&(eo(r)?Ni(r):i===null||i.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,u1())),ot(r),null;case 26:return o=r.memoizedState,i===null?(Ni(r),o!==null?(ot(r),R2(r,o)):(ot(r),r.flags&=-16777217)):o?o!==i.memoizedState?(Ni(r),ot(r),R2(r,o)):(ot(r),r.flags&=-16777217):(i.memoizedProps!==c&&Ni(r),ot(r),r.flags&=-16777217),null;case 27:oe(r),o=me.current;var p=r.type;if(i!==null&&r.stateNode!=null)i.memoizedProps!==c&&Ni(r);else{if(!c){if(r.stateNode===null)throw Error(a(166));return ot(r),null}i=le.current,eo(r)?l1(r):(i=Rb(p,c,o),r.stateNode=i,Ni(r))}return ot(r),null;case 5:if(oe(r),o=r.type,i!==null&&r.stateNode!=null)i.memoizedProps!==c&&Ni(r);else{if(!c){if(r.stateNode===null)throw Error(a(166));return ot(r),null}if(i=le.current,eo(r))l1(r);else{switch(p=_c(me.current),i){case 1:i=p.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:i=p.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":i=p.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":i=p.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":i=p.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof c.is=="string"?p.createElement("select",{is:c.is}):p.createElement("select"),c.multiple?i.multiple=!0:c.size&&(i.size=c.size);break;default:i=typeof c.is=="string"?p.createElement(o,{is:c.is}):p.createElement(o)}}i[Gt]=r,i[nn]=c;e:for(p=r.child;p!==null;){if(p.tag===5||p.tag===6)i.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===r)break e;for(;p.sibling===null;){if(p.return===null||p.return===r)break e;p=p.return}p.sibling.return=p.return,p=p.sibling}r.stateNode=i;e:switch($t(i,o,c),o){case"button":case"input":case"select":case"textarea":i=!!c.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&Ni(r)}}return ot(r),r.flags&=-16777217,null;case 6:if(i&&r.stateNode!=null)i.memoizedProps!==c&&Ni(r);else{if(typeof c!="string"&&r.stateNode===null)throw Error(a(166));if(i=me.current,eo(r)){if(i=r.stateNode,o=r.memoizedProps,c=null,p=Jt,p!==null)switch(p.tag){case 27:case 5:c=p.memoizedProps}i[Gt]=r,i=!!(i.nodeValue===o||c!==null&&c.suppressHydrationWarning===!0||Tb(i.nodeValue,o)),i||Fa(r)}else i=_c(i).createTextNode(c),i[Gt]=r,r.stateNode=i}return ot(r),null;case 13:if(c=r.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(p=eo(r),c!==null&&c.dehydrated!==null){if(i===null){if(!p)throw Error(a(318));if(p=r.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(a(317));p[Gt]=r}else to(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;ot(r),p=!1}else p=u1(),i!==null&&i.memoizedState!==null&&(i.memoizedState.hydrationErrors=p),p=!0;if(!p)return r.flags&256?(Li(r),r):(Li(r),null)}if(Li(r),(r.flags&128)!==0)return r.lanes=o,r;if(o=c!==null,i=i!==null&&i.memoizedState!==null,o){c=r.child,p=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(p=c.alternate.memoizedState.cachePool.pool);var y=null;c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(y=c.memoizedState.cachePool.pool),y!==p&&(c.flags|=2048)}return o!==i&&o&&(r.child.flags|=8192),Tc(r,r.updateQueue),ot(r),null;case 4:return Qe(),i===null&&kh(r.stateNode.containerInfo),ot(r),null;case 10:return zi(r.type),ot(r),null;case 19:if(se(At),p=r.memoizedState,p===null)return ot(r),null;if(c=(r.flags&128)!==0,y=p.rendering,y===null)if(c)yo(p,!1);else{if(ut!==0||i!==null&&(i.flags&128)!==0)for(i=r.child;i!==null;){if(y=xc(i),y!==null){for(r.flags|=128,yo(p,!1),i=y.updateQueue,r.updateQueue=i,Tc(r,i),r.subtreeFlags=0,i=o,o=r.child;o!==null;)s1(o,i),o=o.sibling;return re(At,At.current&1|2),r.child}i=i.sibling}p.tail!==null&&ke()>Mc&&(r.flags|=128,c=!0,yo(p,!1),r.lanes=4194304)}else{if(!c)if(i=xc(y),i!==null){if(r.flags|=128,c=!0,i=i.updateQueue,r.updateQueue=i,Tc(r,i),yo(p,!0),p.tail===null&&p.tailMode==="hidden"&&!y.alternate&&!Be)return ot(r),null}else 2*ke()-p.renderingStartTime>Mc&&o!==536870912&&(r.flags|=128,c=!0,yo(p,!1),r.lanes=4194304);p.isBackwards?(y.sibling=r.child,r.child=y):(i=p.last,i!==null?i.sibling=y:r.child=y,p.last=y)}return p.tail!==null?(r=p.tail,p.rendering=r,p.tail=r.sibling,p.renderingStartTime=ke(),r.sibling=null,i=At.current,re(At,c?i&1|2:i&1),r):(ot(r),null);case 22:case 23:return Li(r),Tf(),c=r.memoizedState!==null,i!==null?i.memoizedState!==null!==c&&(r.flags|=8192):c&&(r.flags|=8192),c?(o&536870912)!==0&&(r.flags&128)===0&&(ot(r),r.subtreeFlags&6&&(r.flags|=8192)):ot(r),o=r.updateQueue,o!==null&&Tc(r,o.retryQueue),o=null,i!==null&&i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(o=i.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==o&&(r.flags|=2048),i!==null&&se(Wa),null;case 24:return o=null,i!==null&&(o=i.memoizedState.cache),r.memoizedState.cache!==o&&(r.flags|=2048),zi(Tt),ot(r),null;case 25:return null;case 30:return null}throw Error(a(156,r.tag))}function e8(i,r){switch(df(r),r.tag){case 1:return i=r.flags,i&65536?(r.flags=i&-65537|128,r):null;case 3:return zi(Tt),Qe(),i=r.flags,(i&65536)!==0&&(i&128)===0?(r.flags=i&-65537|128,r):null;case 26:case 27:case 5:return oe(r),null;case 13:if(Li(r),i=r.memoizedState,i!==null&&i.dehydrated!==null){if(r.alternate===null)throw Error(a(340));to()}return i=r.flags,i&65536?(r.flags=i&-65537|128,r):null;case 19:return se(At),null;case 4:return Qe(),null;case 10:return zi(r.type),null;case 22:case 23:return Li(r),Tf(),i!==null&&se(Wa),i=r.flags,i&65536?(r.flags=i&-65537|128,r):null;case 24:return zi(Tt),null;case 25:return null;default:return null}}function L2(i,r){switch(df(r),r.tag){case 3:zi(Tt),Qe();break;case 26:case 27:case 5:oe(r);break;case 4:Qe();break;case 13:Li(r);break;case 19:se(At);break;case 10:zi(r.type);break;case 22:case 23:Li(r),Tf(),i!==null&&se(Wa);break;case 24:zi(Tt)}}function vo(i,r){try{var o=r.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var p=c.next;o=p;do{if((o.tag&i)===i){c=void 0;var y=o.create,S=o.inst;c=y(),S.destroy=c}o=o.next}while(o!==p)}}catch(M){Je(r,r.return,M)}}function ra(i,r,o){try{var c=r.updateQueue,p=c!==null?c.lastEffect:null;if(p!==null){var y=p.next;c=y;do{if((c.tag&i)===i){var S=c.inst,M=S.destroy;if(M!==void 0){S.destroy=void 0,p=r;var V=o,W=M;try{W()}catch(ne){Je(p,V,ne)}}}c=c.next}while(c!==y)}}catch(ne){Je(r,r.return,ne)}}function D2(i){var r=i.updateQueue;if(r!==null){var o=i.stateNode;try{w1(r,o)}catch(c){Je(i,i.return,c)}}}function N2(i,r,o){o.props=Ya(i.type,i.memoizedProps),o.state=i.memoizedState;try{o.componentWillUnmount()}catch(c){Je(i,r,c)}}function xo(i,r){try{var o=i.ref;if(o!==null){switch(i.tag){case 26:case 27:case 5:var c=i.stateNode;break;case 30:c=i.stateNode;break;default:c=i.stateNode}typeof o=="function"?i.refCleanup=o(c):o.current=c}}catch(p){Je(i,r,p)}}function ri(i,r){var o=i.ref,c=i.refCleanup;if(o!==null)if(typeof c=="function")try{c()}catch(p){Je(i,r,p)}finally{i.refCleanup=null,i=i.alternate,i!=null&&(i.refCleanup=null)}else if(typeof o=="function")try{o(null)}catch(p){Je(i,r,p)}else o.current=null}function V2(i){var r=i.type,o=i.memoizedProps,c=i.stateNode;try{e:switch(r){case"button":case"input":case"select":case"textarea":o.autoFocus&&c.focus();break e;case"img":o.src?c.src=o.src:o.srcSet&&(c.srcset=o.srcSet)}}catch(p){Je(i,i.return,p)}}function Jf(i,r,o){try{var c=i.stateNode;w8(c,i.type,o,r),c[nn]=r}catch(p){Je(i,i.return,p)}}function P2(i){return i.tag===5||i.tag===3||i.tag===26||i.tag===27&&ha(i.type)||i.tag===4}function eh(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||P2(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.tag===27&&ha(i.type)||i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function th(i,r,o){var c=i.tag;if(c===5||c===6)i=i.stateNode,r?(o.nodeType===9?o.body:o.nodeName==="HTML"?o.ownerDocument.body:o).insertBefore(i,r):(r=o.nodeType===9?o.body:o.nodeName==="HTML"?o.ownerDocument.body:o,r.appendChild(i),o=o._reactRootContainer,o!=null||r.onclick!==null||(r.onclick=Pc));else if(c!==4&&(c===27&&ha(i.type)&&(o=i.stateNode,r=null),i=i.child,i!==null))for(th(i,r,o),i=i.sibling;i!==null;)th(i,r,o),i=i.sibling}function Ac(i,r,o){var c=i.tag;if(c===5||c===6)i=i.stateNode,r?o.insertBefore(i,r):o.appendChild(i);else if(c!==4&&(c===27&&ha(i.type)&&(o=i.stateNode),i=i.child,i!==null))for(Ac(i,r,o),i=i.sibling;i!==null;)Ac(i,r,o),i=i.sibling}function _2(i){var r=i.stateNode,o=i.memoizedProps;try{for(var c=i.type,p=r.attributes;p.length;)r.removeAttributeNode(p[0]);$t(r,c,o),r[Gt]=i,r[nn]=o}catch(y){Je(i,i.return,y)}}var Vi=!1,pt=!1,nh=!1,B2=typeof WeakSet=="function"?WeakSet:Set,Lt=null;function t8(i,r){if(i=i.containerInfo,Ah=Fc,i=X0(i),Jd(i)){if("selectionStart"in i)var o={start:i.selectionStart,end:i.selectionEnd};else e:{o=(o=i.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var p=c.anchorOffset,y=c.focusNode;c=c.focusOffset;try{o.nodeType,y.nodeType}catch{o=null;break e}var S=0,M=-1,V=-1,W=0,ne=0,ae=i,Y=null;t:for(;;){for(var Q;ae!==o||p!==0&&ae.nodeType!==3||(M=S+p),ae!==y||c!==0&&ae.nodeType!==3||(V=S+c),ae.nodeType===3&&(S+=ae.nodeValue.length),(Q=ae.firstChild)!==null;)Y=ae,ae=Q;for(;;){if(ae===i)break t;if(Y===o&&++W===p&&(M=S),Y===y&&++ne===c&&(V=S),(Q=ae.nextSibling)!==null)break;ae=Y,Y=ae.parentNode}ae=Q}o=M===-1||V===-1?null:{start:M,end:V}}else o=null}o=o||{start:0,end:0}}else o=null;for(Ch={focusedElem:i,selectionRange:o},Fc=!1,Lt=r;Lt!==null;)if(r=Lt,i=r.child,(r.subtreeFlags&1024)!==0&&i!==null)i.return=r,Lt=i;else for(;Lt!==null;){switch(r=Lt,y=r.alternate,i=r.flags,r.tag){case 0:break;case 11:case 15:break;case 1:if((i&1024)!==0&&y!==null){i=void 0,o=r,p=y.memoizedProps,y=y.memoizedState,c=o.stateNode;try{var xe=Ya(o.type,p,o.elementType===o.type);i=c.getSnapshotBeforeUpdate(xe,y),c.__reactInternalSnapshotBeforeUpdate=i}catch(ye){Je(o,o.return,ye)}}break;case 3:if((i&1024)!==0){if(i=r.stateNode.containerInfo,o=i.nodeType,o===9)Oh(i);else if(o===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Oh(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((i&1024)!==0)throw Error(a(163))}if(i=r.sibling,i!==null){i.return=r.return,Lt=i;break}Lt=r.return}}function I2(i,r,o){var c=o.flags;switch(o.tag){case 0:case 11:case 15:sa(i,o),c&4&&vo(5,o);break;case 1:if(sa(i,o),c&4)if(i=o.stateNode,r===null)try{i.componentDidMount()}catch(S){Je(o,o.return,S)}else{var p=Ya(o.type,r.memoizedProps);r=r.memoizedState;try{i.componentDidUpdate(p,r,i.__reactInternalSnapshotBeforeUpdate)}catch(S){Je(o,o.return,S)}}c&64&&D2(o),c&512&&xo(o,o.return);break;case 3:if(sa(i,o),c&64&&(i=o.updateQueue,i!==null)){if(r=null,o.child!==null)switch(o.child.tag){case 27:case 5:r=o.child.stateNode;break;case 1:r=o.child.stateNode}try{w1(i,r)}catch(S){Je(o,o.return,S)}}break;case 27:r===null&&c&4&&_2(o);case 26:case 5:sa(i,o),r===null&&c&4&&V2(o),c&512&&xo(o,o.return);break;case 12:sa(i,o);break;case 13:sa(i,o),c&4&&U2(i,o),c&64&&(i=o.memoizedState,i!==null&&(i=i.dehydrated,i!==null&&(o=u8.bind(null,o),M8(i,o))));break;case 22:if(c=o.memoizedState!==null||Vi,!c){r=r!==null&&r.memoizedState!==null||pt,p=Vi;var y=pt;Vi=c,(pt=r)&&!y?oa(i,o,(o.subtreeFlags&8772)!==0):sa(i,o),Vi=p,pt=y}break;case 30:break;default:sa(i,o)}}function $2(i){var r=i.alternate;r!==null&&(i.alternate=null,$2(r)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(r=i.stateNode,r!==null&&Dd(r)),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}var at=null,sn=!1;function Pi(i,r,o){for(o=o.child;o!==null;)H2(i,r,o),o=o.sibling}function H2(i,r,o){if(Zt&&typeof Zt.onCommitFiberUnmount=="function")try{Zt.onCommitFiberUnmount(xi,o)}catch{}switch(o.tag){case 26:pt||ri(o,r),Pi(i,r,o),o.memoizedState?o.memoizedState.count--:o.stateNode&&(o=o.stateNode,o.parentNode.removeChild(o));break;case 27:pt||ri(o,r);var c=at,p=sn;ha(o.type)&&(at=o.stateNode,sn=!1),Pi(i,r,o),jo(o.stateNode),at=c,sn=p;break;case 5:pt||ri(o,r);case 6:if(c=at,p=sn,at=null,Pi(i,r,o),at=c,sn=p,at!==null)if(sn)try{(at.nodeType===9?at.body:at.nodeName==="HTML"?at.ownerDocument.body:at).removeChild(o.stateNode)}catch(y){Je(o,r,y)}else try{at.removeChild(o.stateNode)}catch(y){Je(o,r,y)}break;case 18:at!==null&&(sn?(i=at,Ob(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,o.stateNode),Po(i)):Ob(at,o.stateNode));break;case 4:c=at,p=sn,at=o.stateNode.containerInfo,sn=!0,Pi(i,r,o),at=c,sn=p;break;case 0:case 11:case 14:case 15:pt||ra(2,o,r),pt||ra(4,o,r),Pi(i,r,o);break;case 1:pt||(ri(o,r),c=o.stateNode,typeof c.componentWillUnmount=="function"&&N2(o,r,c)),Pi(i,r,o);break;case 21:Pi(i,r,o);break;case 22:pt=(c=pt)||o.memoizedState!==null,Pi(i,r,o),pt=c;break;default:Pi(i,r,o)}}function U2(i,r){if(r.memoizedState===null&&(i=r.alternate,i!==null&&(i=i.memoizedState,i!==null&&(i=i.dehydrated,i!==null))))try{Po(i)}catch(o){Je(r,r.return,o)}}function n8(i){switch(i.tag){case 13:case 19:var r=i.stateNode;return r===null&&(r=i.stateNode=new B2),r;case 22:return i=i.stateNode,r=i._retryCache,r===null&&(r=i._retryCache=new B2),r;default:throw Error(a(435,i.tag))}}function ih(i,r){var o=n8(i);r.forEach(function(c){var p=d8.bind(null,i,c);o.has(c)||(o.add(c),c.then(p,p))})}function pn(i,r){var o=r.deletions;if(o!==null)for(var c=0;c<o.length;c++){var p=o[c],y=i,S=r,M=S;e:for(;M!==null;){switch(M.tag){case 27:if(ha(M.type)){at=M.stateNode,sn=!1;break e}break;case 5:at=M.stateNode,sn=!1;break e;case 3:case 4:at=M.stateNode.containerInfo,sn=!0;break e}M=M.return}if(at===null)throw Error(a(160));H2(y,S,p),at=null,sn=!1,y=p.alternate,y!==null&&(y.return=null),p.return=null}if(r.subtreeFlags&13878)for(r=r.child;r!==null;)F2(r,i),r=r.sibling}var $n=null;function F2(i,r){var o=i.alternate,c=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:pn(r,i),mn(i),c&4&&(ra(3,i,i.return),vo(3,i),ra(5,i,i.return));break;case 1:pn(r,i),mn(i),c&512&&(pt||o===null||ri(o,o.return)),c&64&&Vi&&(i=i.updateQueue,i!==null&&(c=i.callbacks,c!==null&&(o=i.shared.hiddenCallbacks,i.shared.hiddenCallbacks=o===null?c:o.concat(c))));break;case 26:var p=$n;if(pn(r,i),mn(i),c&512&&(pt||o===null||ri(o,o.return)),c&4){var y=o!==null?o.memoizedState:null;if(c=i.memoizedState,o===null)if(c===null)if(i.stateNode===null){e:{c=i.type,o=i.memoizedProps,p=p.ownerDocument||p;t:switch(c){case"title":y=p.getElementsByTagName("title")[0],(!y||y[Us]||y[Gt]||y.namespaceURI==="http://www.w3.org/2000/svg"||y.hasAttribute("itemprop"))&&(y=p.createElement(c),p.head.insertBefore(y,p.querySelector("head > title"))),$t(y,c,o),y[Gt]=i,zt(y),c=y;break e;case"link":var S=_b("link","href",p).get(c+(o.href||""));if(S){for(var M=0;M<S.length;M++)if(y=S[M],y.getAttribute("href")===(o.href==null||o.href===""?null:o.href)&&y.getAttribute("rel")===(o.rel==null?null:o.rel)&&y.getAttribute("title")===(o.title==null?null:o.title)&&y.getAttribute("crossorigin")===(o.crossOrigin==null?null:o.crossOrigin)){S.splice(M,1);break t}}y=p.createElement(c),$t(y,c,o),p.head.appendChild(y);break;case"meta":if(S=_b("meta","content",p).get(c+(o.content||""))){for(M=0;M<S.length;M++)if(y=S[M],y.getAttribute("content")===(o.content==null?null:""+o.content)&&y.getAttribute("name")===(o.name==null?null:o.name)&&y.getAttribute("property")===(o.property==null?null:o.property)&&y.getAttribute("http-equiv")===(o.httpEquiv==null?null:o.httpEquiv)&&y.getAttribute("charset")===(o.charSet==null?null:o.charSet)){S.splice(M,1);break t}}y=p.createElement(c),$t(y,c,o),p.head.appendChild(y);break;default:throw Error(a(468,c))}y[Gt]=i,zt(y),c=y}i.stateNode=c}else Bb(p,i.type,i.stateNode);else i.stateNode=Pb(p,c,i.memoizedProps);else y!==c?(y===null?o.stateNode!==null&&(o=o.stateNode,o.parentNode.removeChild(o)):y.count--,c===null?Bb(p,i.type,i.stateNode):Pb(p,c,i.memoizedProps)):c===null&&i.stateNode!==null&&Jf(i,i.memoizedProps,o.memoizedProps)}break;case 27:pn(r,i),mn(i),c&512&&(pt||o===null||ri(o,o.return)),o!==null&&c&4&&Jf(i,i.memoizedProps,o.memoizedProps);break;case 5:if(pn(r,i),mn(i),c&512&&(pt||o===null||ri(o,o.return)),i.flags&32){p=i.stateNode;try{Er(p,"")}catch(Q){Je(i,i.return,Q)}}c&4&&i.stateNode!=null&&(p=i.memoizedProps,Jf(i,p,o!==null?o.memoizedProps:p)),c&1024&&(nh=!0);break;case 6:if(pn(r,i),mn(i),c&4){if(i.stateNode===null)throw Error(a(162));c=i.memoizedProps,o=i.stateNode;try{o.nodeValue=c}catch(Q){Je(i,i.return,Q)}}break;case 3:if($c=null,p=$n,$n=Bc(r.containerInfo),pn(r,i),$n=p,mn(i),c&4&&o!==null&&o.memoizedState.isDehydrated)try{Po(r.containerInfo)}catch(Q){Je(i,i.return,Q)}nh&&(nh=!1,q2(i));break;case 4:c=$n,$n=Bc(i.stateNode.containerInfo),pn(r,i),mn(i),$n=c;break;case 12:pn(r,i),mn(i);break;case 13:pn(r,i),mn(i),i.child.flags&8192&&i.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(ch=ke()),c&4&&(c=i.updateQueue,c!==null&&(i.updateQueue=null,ih(i,c)));break;case 22:p=i.memoizedState!==null;var V=o!==null&&o.memoizedState!==null,W=Vi,ne=pt;if(Vi=W||p,pt=ne||V,pn(r,i),pt=ne,Vi=W,mn(i),c&8192)e:for(r=i.stateNode,r._visibility=p?r._visibility&-2:r._visibility|1,p&&(o===null||V||Vi||pt||Xa(i)),o=null,r=i;;){if(r.tag===5||r.tag===26){if(o===null){V=o=r;try{if(y=V.stateNode,p)S=y.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{M=V.stateNode;var ae=V.memoizedProps.style,Y=ae!=null&&ae.hasOwnProperty("display")?ae.display:null;M.style.display=Y==null||typeof Y=="boolean"?"":(""+Y).trim()}}catch(Q){Je(V,V.return,Q)}}}else if(r.tag===6){if(o===null){V=r;try{V.stateNode.nodeValue=p?"":V.memoizedProps}catch(Q){Je(V,V.return,Q)}}}else if((r.tag!==22&&r.tag!==23||r.memoizedState===null||r===i)&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break e;for(;r.sibling===null;){if(r.return===null||r.return===i)break e;o===r&&(o=null),r=r.return}o===r&&(o=null),r.sibling.return=r.return,r=r.sibling}c&4&&(c=i.updateQueue,c!==null&&(o=c.retryQueue,o!==null&&(c.retryQueue=null,ih(i,o))));break;case 19:pn(r,i),mn(i),c&4&&(c=i.updateQueue,c!==null&&(i.updateQueue=null,ih(i,c)));break;case 30:break;case 21:break;default:pn(r,i),mn(i)}}function mn(i){var r=i.flags;if(r&2){try{for(var o,c=i.return;c!==null;){if(P2(c)){o=c;break}c=c.return}if(o==null)throw Error(a(160));switch(o.tag){case 27:var p=o.stateNode,y=eh(i);Ac(i,y,p);break;case 5:var S=o.stateNode;o.flags&32&&(Er(S,""),o.flags&=-33);var M=eh(i);Ac(i,M,S);break;case 3:case 4:var V=o.stateNode.containerInfo,W=eh(i);th(i,W,V);break;default:throw Error(a(161))}}catch(ne){Je(i,i.return,ne)}i.flags&=-3}r&4096&&(i.flags&=-4097)}function q2(i){if(i.subtreeFlags&1024)for(i=i.child;i!==null;){var r=i;q2(r),r.tag===5&&r.flags&1024&&r.stateNode.reset(),i=i.sibling}}function sa(i,r){if(r.subtreeFlags&8772)for(r=r.child;r!==null;)I2(i,r.alternate,r),r=r.sibling}function Xa(i){for(i=i.child;i!==null;){var r=i;switch(r.tag){case 0:case 11:case 14:case 15:ra(4,r,r.return),Xa(r);break;case 1:ri(r,r.return);var o=r.stateNode;typeof o.componentWillUnmount=="function"&&N2(r,r.return,o),Xa(r);break;case 27:jo(r.stateNode);case 26:case 5:ri(r,r.return),Xa(r);break;case 22:r.memoizedState===null&&Xa(r);break;case 30:Xa(r);break;default:Xa(r)}i=i.sibling}}function oa(i,r,o){for(o=o&&(r.subtreeFlags&8772)!==0,r=r.child;r!==null;){var c=r.alternate,p=i,y=r,S=y.flags;switch(y.tag){case 0:case 11:case 15:oa(p,y,o),vo(4,y);break;case 1:if(oa(p,y,o),c=y,p=c.stateNode,typeof p.componentDidMount=="function")try{p.componentDidMount()}catch(W){Je(c,c.return,W)}if(c=y,p=c.updateQueue,p!==null){var M=c.stateNode;try{var V=p.shared.hiddenCallbacks;if(V!==null)for(p.shared.hiddenCallbacks=null,p=0;p<V.length;p++)x1(V[p],M)}catch(W){Je(c,c.return,W)}}o&&S&64&&D2(y),xo(y,y.return);break;case 27:_2(y);case 26:case 5:oa(p,y,o),o&&c===null&&S&4&&V2(y),xo(y,y.return);break;case 12:oa(p,y,o);break;case 13:oa(p,y,o),o&&S&4&&U2(p,y);break;case 22:y.memoizedState===null&&oa(p,y,o),xo(y,y.return);break;case 30:break;default:oa(p,y,o)}r=r.sibling}}function ah(i,r){var o=null;i!==null&&i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(o=i.memoizedState.cachePool.pool),i=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(i=r.memoizedState.cachePool.pool),i!==o&&(i!=null&&i.refCount++,o!=null&&ao(o))}function rh(i,r){i=null,r.alternate!==null&&(i=r.alternate.memoizedState.cache),r=r.memoizedState.cache,r!==i&&(r.refCount++,i!=null&&ao(i))}function si(i,r,o,c){if(r.subtreeFlags&10256)for(r=r.child;r!==null;)G2(i,r,o,c),r=r.sibling}function G2(i,r,o,c){var p=r.flags;switch(r.tag){case 0:case 11:case 15:si(i,r,o,c),p&2048&&vo(9,r);break;case 1:si(i,r,o,c);break;case 3:si(i,r,o,c),p&2048&&(i=null,r.alternate!==null&&(i=r.alternate.memoizedState.cache),r=r.memoizedState.cache,r!==i&&(r.refCount++,i!=null&&ao(i)));break;case 12:if(p&2048){si(i,r,o,c),i=r.stateNode;try{var y=r.memoizedProps,S=y.id,M=y.onPostCommit;typeof M=="function"&&M(S,r.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(V){Je(r,r.return,V)}}else si(i,r,o,c);break;case 13:si(i,r,o,c);break;case 23:break;case 22:y=r.stateNode,S=r.alternate,r.memoizedState!==null?y._visibility&2?si(i,r,o,c):wo(i,r):y._visibility&2?si(i,r,o,c):(y._visibility|=2,Ur(i,r,o,c,(r.subtreeFlags&10256)!==0)),p&2048&&ah(S,r);break;case 24:si(i,r,o,c),p&2048&&rh(r.alternate,r);break;default:si(i,r,o,c)}}function Ur(i,r,o,c,p){for(p=p&&(r.subtreeFlags&10256)!==0,r=r.child;r!==null;){var y=i,S=r,M=o,V=c,W=S.flags;switch(S.tag){case 0:case 11:case 15:Ur(y,S,M,V,p),vo(8,S);break;case 23:break;case 22:var ne=S.stateNode;S.memoizedState!==null?ne._visibility&2?Ur(y,S,M,V,p):wo(y,S):(ne._visibility|=2,Ur(y,S,M,V,p)),p&&W&2048&&ah(S.alternate,S);break;case 24:Ur(y,S,M,V,p),p&&W&2048&&rh(S.alternate,S);break;default:Ur(y,S,M,V,p)}r=r.sibling}}function wo(i,r){if(r.subtreeFlags&10256)for(r=r.child;r!==null;){var o=i,c=r,p=c.flags;switch(c.tag){case 22:wo(o,c),p&2048&&ah(c.alternate,c);break;case 24:wo(o,c),p&2048&&rh(c.alternate,c);break;default:wo(o,c)}r=r.sibling}}var So=8192;function Fr(i){if(i.subtreeFlags&So)for(i=i.child;i!==null;)W2(i),i=i.sibling}function W2(i){switch(i.tag){case 26:Fr(i),i.flags&So&&i.memoizedState!==null&&$8($n,i.memoizedState,i.memoizedProps);break;case 5:Fr(i);break;case 3:case 4:var r=$n;$n=Bc(i.stateNode.containerInfo),Fr(i),$n=r;break;case 22:i.memoizedState===null&&(r=i.alternate,r!==null&&r.memoizedState!==null?(r=So,So=16777216,Fr(i),So=r):Fr(i));break;default:Fr(i)}}function K2(i){var r=i.alternate;if(r!==null&&(i=r.child,i!==null)){r.child=null;do r=i.sibling,i.sibling=null,i=r;while(i!==null)}}function ko(i){var r=i.deletions;if((i.flags&16)!==0){if(r!==null)for(var o=0;o<r.length;o++){var c=r[o];Lt=c,X2(c,i)}K2(i)}if(i.subtreeFlags&10256)for(i=i.child;i!==null;)Y2(i),i=i.sibling}function Y2(i){switch(i.tag){case 0:case 11:case 15:ko(i),i.flags&2048&&ra(9,i,i.return);break;case 3:ko(i);break;case 12:ko(i);break;case 22:var r=i.stateNode;i.memoizedState!==null&&r._visibility&2&&(i.return===null||i.return.tag!==13)?(r._visibility&=-3,Cc(i)):ko(i);break;default:ko(i)}}function Cc(i){var r=i.deletions;if((i.flags&16)!==0){if(r!==null)for(var o=0;o<r.length;o++){var c=r[o];Lt=c,X2(c,i)}K2(i)}for(i=i.child;i!==null;){switch(r=i,r.tag){case 0:case 11:case 15:ra(8,r,r.return),Cc(r);break;case 22:o=r.stateNode,o._visibility&2&&(o._visibility&=-3,Cc(r));break;default:Cc(r)}i=i.sibling}}function X2(i,r){for(;Lt!==null;){var o=Lt;switch(o.tag){case 0:case 11:case 15:ra(8,o,r);break;case 23:case 22:if(o.memoizedState!==null&&o.memoizedState.cachePool!==null){var c=o.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:ao(o.memoizedState.cache)}if(c=o.child,c!==null)c.return=o,Lt=c;else e:for(o=i;Lt!==null;){c=Lt;var p=c.sibling,y=c.return;if($2(c),c===o){Lt=null;break e}if(p!==null){p.return=y,Lt=p;break e}Lt=y}}}var i8={getCacheForType:function(i){var r=Wt(Tt),o=r.data.get(i);return o===void 0&&(o=i(),r.data.set(i,o)),o}},a8=typeof WeakMap=="function"?WeakMap:Map,Fe=0,tt=null,ze=null,De=0,qe=0,gn=null,la=!1,qr=!1,sh=!1,_i=0,ut=0,ca=0,Za=0,oh=0,zn=0,Gr=0,Eo=null,on=null,lh=!1,ch=0,Mc=1/0,jc=null,ua=null,It=0,da=null,Wr=null,Kr=0,uh=0,dh=null,Z2=null,To=0,fh=null;function bn(){if((Fe&2)!==0&&De!==0)return De&-De;if(z.T!==null){var i=Nr;return i!==0?i:vh()}return h0()}function Q2(){zn===0&&(zn=(De&536870912)===0||Be?Ei():536870912);var i=On.current;return i!==null&&(i.flags|=32),zn}function yn(i,r,o){(i===tt&&(qe===2||qe===9)||i.cancelPendingCommit!==null)&&(Yr(i,0),fa(i,De,zn,!1)),Na(i,o),((Fe&2)===0||i!==tt)&&(i===tt&&((Fe&2)===0&&(Za|=o),ut===4&&fa(i,De,zn,!1)),oi(i))}function J2(i,r,o){if((Fe&6)!==0)throw Error(a(327));var c=!o&&(r&124)===0&&(r&i.expiredLanes)===0||ki(i,r),p=c?o8(i,r):mh(i,r,!0),y=c;do{if(p===0){qr&&!c&&fa(i,r,0,!1);break}else{if(o=i.current.alternate,y&&!r8(o)){p=mh(i,r,!1),y=!1;continue}if(p===2){if(y=r,i.errorRecoveryDisabledLanes&y)var S=0;else S=i.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){r=S;e:{var M=i;p=Eo;var V=M.current.memoizedState.isDehydrated;if(V&&(Yr(M,S).flags|=256),S=mh(M,S,!1),S!==2){if(sh&&!V){M.errorRecoveryDisabledLanes|=y,Za|=y,p=4;break e}y=on,on=p,y!==null&&(on===null?on=y:on.push.apply(on,y))}p=S}if(y=!1,p!==2)continue}}if(p===1){Yr(i,0),fa(i,r,0,!0);break}e:{switch(c=i,y=p,y){case 0:case 1:throw Error(a(345));case 4:if((r&4194048)!==r)break;case 6:fa(c,r,zn,!la);break e;case 2:on=null;break;case 3:case 5:break;default:throw Error(a(329))}if((r&62914560)===r&&(p=ch+300-ke(),10<p)){if(fa(c,r,zn,!la),Da(c,0,!0)!==0)break e;c.timeoutHandle=Mb(eb.bind(null,c,o,on,jc,lh,r,zn,Za,Gr,la,y,2,-0,0),p);break e}eb(c,o,on,jc,lh,r,zn,Za,Gr,la,y,0,-0,0)}}break}while(!0);oi(i)}function eb(i,r,o,c,p,y,S,M,V,W,ne,ae,Y,Q){if(i.timeoutHandle=-1,ae=r.subtreeFlags,(ae&8192||(ae&16785408)===16785408)&&(Ro={stylesheets:null,count:0,unsuspend:I8},W2(r),ae=H8(),ae!==null)){i.cancelPendingCommit=ae(ob.bind(null,i,r,y,o,c,p,S,M,V,ne,1,Y,Q)),fa(i,y,S,!W);return}ob(i,r,y,o,c,p,S,M,V)}function r8(i){for(var r=i;;){var o=r.tag;if((o===0||o===11||o===15)&&r.flags&16384&&(o=r.updateQueue,o!==null&&(o=o.stores,o!==null)))for(var c=0;c<o.length;c++){var p=o[c],y=p.getSnapshot;p=p.value;try{if(!fn(y(),p))return!1}catch{return!1}}if(o=r.child,r.subtreeFlags&16384&&o!==null)o.return=r,r=o;else{if(r===i)break;for(;r.sibling===null;){if(r.return===null||r.return===i)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function fa(i,r,o,c){r&=~oh,r&=~Za,i.suspendedLanes|=r,i.pingedLanes&=~r,c&&(i.warmLanes|=r),c=i.expirationTimes;for(var p=r;0<p;){var y=31-we(p),S=1<<y;c[y]=-1,p&=~S}o!==0&&d0(i,o,r)}function Oc(){return(Fe&6)===0?(Ao(0),!1):!0}function hh(){if(ze!==null){if(qe===0)var i=ze.return;else i=ze,Oi=qa=null,Of(i),$r=null,go=0,i=ze;for(;i!==null;)L2(i.alternate,i),i=i.return;ze=null}}function Yr(i,r){var o=i.timeoutHandle;o!==-1&&(i.timeoutHandle=-1,k8(o)),o=i.cancelPendingCommit,o!==null&&(i.cancelPendingCommit=null,o()),hh(),tt=i,ze=o=Ci(i.current,null),De=r,qe=0,gn=null,la=!1,qr=ki(i,r),sh=!1,Gr=zn=oh=Za=ca=ut=0,on=Eo=null,lh=!1,(r&8)!==0&&(r|=r&32);var c=i.entangledLanes;if(c!==0)for(i=i.entanglements,c&=r;0<c;){var p=31-we(c),y=1<<p;r|=i[p],c&=~y}return _i=r,Ql(),o}function tb(i,r){Ce=null,z.H=bc,r===so||r===oc?(r=y1(),qe=3):r===m1?(r=y1(),qe=4):qe=r===v2?8:r!==null&&typeof r=="object"&&typeof r.then=="function"?6:1,gn=r,ze===null&&(ut=1,Sc(i,An(r,i.current)))}function nb(){var i=z.H;return z.H=bc,i===null?bc:i}function ib(){var i=z.A;return z.A=i8,i}function ph(){ut=4,la||(De&4194048)!==De&&On.current!==null||(qr=!0),(ca&134217727)===0&&(Za&134217727)===0||tt===null||fa(tt,De,zn,!1)}function mh(i,r,o){var c=Fe;Fe|=2;var p=nb(),y=ib();(tt!==i||De!==r)&&(jc=null,Yr(i,r)),r=!1;var S=ut;e:do try{if(qe!==0&&ze!==null){var M=ze,V=gn;switch(qe){case 8:hh(),S=6;break e;case 3:case 2:case 9:case 6:On.current===null&&(r=!0);var W=qe;if(qe=0,gn=null,Xr(i,M,V,W),o&&qr){S=0;break e}break;default:W=qe,qe=0,gn=null,Xr(i,M,V,W)}}s8(),S=ut;break}catch(ne){tb(i,ne)}while(!0);return r&&i.shellSuspendCounter++,Oi=qa=null,Fe=c,z.H=p,z.A=y,ze===null&&(tt=null,De=0,Ql()),S}function s8(){for(;ze!==null;)ab(ze)}function o8(i,r){var o=Fe;Fe|=2;var c=nb(),p=ib();tt!==i||De!==r?(jc=null,Mc=ke()+500,Yr(i,r)):qr=ki(i,r);e:do try{if(qe!==0&&ze!==null){r=ze;var y=gn;t:switch(qe){case 1:qe=0,gn=null,Xr(i,r,y,1);break;case 2:case 9:if(g1(y)){qe=0,gn=null,rb(r);break}r=function(){qe!==2&&qe!==9||tt!==i||(qe=7),oi(i)},y.then(r,r);break e;case 3:qe=7;break e;case 4:qe=5;break e;case 7:g1(y)?(qe=0,gn=null,rb(r)):(qe=0,gn=null,Xr(i,r,y,7));break;case 5:var S=null;switch(ze.tag){case 26:S=ze.memoizedState;case 5:case 27:var M=ze;if(!S||Ib(S)){qe=0,gn=null;var V=M.sibling;if(V!==null)ze=V;else{var W=M.return;W!==null?(ze=W,zc(W)):ze=null}break t}}qe=0,gn=null,Xr(i,r,y,5);break;case 6:qe=0,gn=null,Xr(i,r,y,6);break;case 8:hh(),ut=6;break e;default:throw Error(a(462))}}l8();break}catch(ne){tb(i,ne)}while(!0);return Oi=qa=null,z.H=c,z.A=p,Fe=o,ze!==null?0:(tt=null,De=0,Ql(),ut)}function l8(){for(;ze!==null&&!ge();)ab(ze)}function ab(i){var r=z2(i.alternate,i,_i);i.memoizedProps=i.pendingProps,r===null?zc(i):ze=r}function rb(i){var r=i,o=r.alternate;switch(r.tag){case 15:case 0:r=T2(o,r,r.pendingProps,r.type,void 0,De);break;case 11:r=T2(o,r,r.pendingProps,r.type.render,r.ref,De);break;case 5:Of(r);default:L2(o,r),r=ze=s1(r,_i),r=z2(o,r,_i)}i.memoizedProps=i.pendingProps,r===null?zc(i):ze=r}function Xr(i,r,o,c){Oi=qa=null,Of(r),$r=null,go=0;var p=r.return;try{if(ZS(i,p,r,o,De)){ut=1,Sc(i,An(o,i.current)),ze=null;return}}catch(y){if(p!==null)throw ze=p,y;ut=1,Sc(i,An(o,i.current)),ze=null;return}r.flags&32768?(Be||c===1?i=!0:qr||(De&536870912)!==0?i=!1:(la=i=!0,(c===2||c===9||c===3||c===6)&&(c=On.current,c!==null&&c.tag===13&&(c.flags|=16384))),sb(r,i)):zc(r)}function zc(i){var r=i;do{if((r.flags&32768)!==0){sb(r,la);return}i=r.return;var o=JS(r.alternate,r,_i);if(o!==null){ze=o;return}if(r=r.sibling,r!==null){ze=r;return}ze=r=i}while(r!==null);ut===0&&(ut=5)}function sb(i,r){do{var o=e8(i.alternate,i);if(o!==null){o.flags&=32767,ze=o;return}if(o=i.return,o!==null&&(o.flags|=32768,o.subtreeFlags=0,o.deletions=null),!r&&(i=i.sibling,i!==null)){ze=i;return}ze=i=o}while(i!==null);ut=6,ze=null}function ob(i,r,o,c,p,y,S,M,V){i.cancelPendingCommit=null;do Rc();while(It!==0);if((Fe&6)!==0)throw Error(a(327));if(r!==null){if(r===i.current)throw Error(a(177));if(y=r.lanes|r.childLanes,y|=rf,Iw(i,o,y,S,M,V),i===tt&&(ze=tt=null,De=0),Wr=r,da=i,Kr=o,uh=y,dh=p,Z2=c,(r.subtreeFlags&10256)!==0||(r.flags&10256)!==0?(i.callbackNode=null,i.callbackPriority=0,f8(Me,function(){return fb(),null})):(i.callbackNode=null,i.callbackPriority=0),c=(r.flags&13878)!==0,(r.subtreeFlags&13878)!==0||c){c=z.T,z.T=null,p=_.p,_.p=2,S=Fe,Fe|=4;try{t8(i,r,o)}finally{Fe=S,_.p=p,z.T=c}}It=1,lb(),cb(),ub()}}function lb(){if(It===1){It=0;var i=da,r=Wr,o=(r.flags&13878)!==0;if((r.subtreeFlags&13878)!==0||o){o=z.T,z.T=null;var c=_.p;_.p=2;var p=Fe;Fe|=4;try{F2(r,i);var y=Ch,S=X0(i.containerInfo),M=y.focusedElem,V=y.selectionRange;if(S!==M&&M&&M.ownerDocument&&Y0(M.ownerDocument.documentElement,M)){if(V!==null&&Jd(M)){var W=V.start,ne=V.end;if(ne===void 0&&(ne=W),"selectionStart"in M)M.selectionStart=W,M.selectionEnd=Math.min(ne,M.value.length);else{var ae=M.ownerDocument||document,Y=ae&&ae.defaultView||window;if(Y.getSelection){var Q=Y.getSelection(),xe=M.textContent.length,ye=Math.min(V.start,xe),Xe=V.end===void 0?ye:Math.min(V.end,xe);!Q.extend&&ye>Xe&&(S=Xe,Xe=ye,ye=S);var U=K0(M,ye),I=K0(M,Xe);if(U&&I&&(Q.rangeCount!==1||Q.anchorNode!==U.node||Q.anchorOffset!==U.offset||Q.focusNode!==I.node||Q.focusOffset!==I.offset)){var q=ae.createRange();q.setStart(U.node,U.offset),Q.removeAllRanges(),ye>Xe?(Q.addRange(q),Q.extend(I.node,I.offset)):(q.setEnd(I.node,I.offset),Q.addRange(q))}}}}for(ae=[],Q=M;Q=Q.parentNode;)Q.nodeType===1&&ae.push({element:Q,left:Q.scrollLeft,top:Q.scrollTop});for(typeof M.focus=="function"&&M.focus(),M=0;M<ae.length;M++){var ie=ae[M];ie.element.scrollLeft=ie.left,ie.element.scrollTop=ie.top}}Fc=!!Ah,Ch=Ah=null}finally{Fe=p,_.p=c,z.T=o}}i.current=r,It=2}}function cb(){if(It===2){It=0;var i=da,r=Wr,o=(r.flags&8772)!==0;if((r.subtreeFlags&8772)!==0||o){o=z.T,z.T=null;var c=_.p;_.p=2;var p=Fe;Fe|=4;try{I2(i,r.alternate,r)}finally{Fe=p,_.p=c,z.T=o}}It=3}}function ub(){if(It===4||It===3){It=0,Oe();var i=da,r=Wr,o=Kr,c=Z2;(r.subtreeFlags&10256)!==0||(r.flags&10256)!==0?It=5:(It=0,Wr=da=null,db(i,i.pendingLanes));var p=i.pendingLanes;if(p===0&&(ua=null),Rd(o),r=r.stateNode,Zt&&typeof Zt.onCommitFiberRoot=="function")try{Zt.onCommitFiberRoot(xi,r,void 0,(r.current.flags&128)===128)}catch{}if(c!==null){r=z.T,p=_.p,_.p=2,z.T=null;try{for(var y=i.onRecoverableError,S=0;S<c.length;S++){var M=c[S];y(M.value,{componentStack:M.stack})}}finally{z.T=r,_.p=p}}(Kr&3)!==0&&Rc(),oi(i),p=i.pendingLanes,(o&4194090)!==0&&(p&42)!==0?i===fh?To++:(To=0,fh=i):To=0,Ao(0)}}function db(i,r){(i.pooledCacheLanes&=r)===0&&(r=i.pooledCache,r!=null&&(i.pooledCache=null,ao(r)))}function Rc(i){return lb(),cb(),ub(),fb()}function fb(){if(It!==5)return!1;var i=da,r=uh;uh=0;var o=Rd(Kr),c=z.T,p=_.p;try{_.p=32>o?32:o,z.T=null,o=dh,dh=null;var y=da,S=Kr;if(It=0,Wr=da=null,Kr=0,(Fe&6)!==0)throw Error(a(331));var M=Fe;if(Fe|=4,Y2(y.current),G2(y,y.current,S,o),Fe=M,Ao(0,!1),Zt&&typeof Zt.onPostCommitFiberRoot=="function")try{Zt.onPostCommitFiberRoot(xi,y)}catch{}return!0}finally{_.p=p,z.T=c,db(i,r)}}function hb(i,r,o){r=An(o,r),r=Ff(i.stateNode,r,2),i=ta(i,r,2),i!==null&&(Na(i,2),oi(i))}function Je(i,r,o){if(i.tag===3)hb(i,i,o);else for(;r!==null;){if(r.tag===3){hb(r,i,o);break}else if(r.tag===1){var c=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(ua===null||!ua.has(c))){i=An(o,i),o=b2(2),c=ta(r,o,2),c!==null&&(y2(o,c,r,i),Na(c,2),oi(c));break}}r=r.return}}function gh(i,r,o){var c=i.pingCache;if(c===null){c=i.pingCache=new a8;var p=new Set;c.set(r,p)}else p=c.get(r),p===void 0&&(p=new Set,c.set(r,p));p.has(o)||(sh=!0,p.add(o),i=c8.bind(null,i,r,o),r.then(i,i))}function c8(i,r,o){var c=i.pingCache;c!==null&&c.delete(r),i.pingedLanes|=i.suspendedLanes&o,i.warmLanes&=~o,tt===i&&(De&o)===o&&(ut===4||ut===3&&(De&62914560)===De&&300>ke()-ch?(Fe&2)===0&&Yr(i,0):oh|=o,Gr===De&&(Gr=0)),oi(i)}function pb(i,r){r===0&&(r=Il()),i=zr(i,r),i!==null&&(Na(i,r),oi(i))}function u8(i){var r=i.memoizedState,o=0;r!==null&&(o=r.retryLane),pb(i,o)}function d8(i,r){var o=0;switch(i.tag){case 13:var c=i.stateNode,p=i.memoizedState;p!==null&&(o=p.retryLane);break;case 19:c=i.stateNode;break;case 22:c=i.stateNode._retryCache;break;default:throw Error(a(314))}c!==null&&c.delete(r),pb(i,o)}function f8(i,r){return We(i,r)}var Lc=null,Zr=null,bh=!1,Dc=!1,yh=!1,Qa=0;function oi(i){i!==Zr&&i.next===null&&(Zr===null?Lc=Zr=i:Zr=Zr.next=i),Dc=!0,bh||(bh=!0,p8())}function Ao(i,r){if(!yh&&Dc){yh=!0;do for(var o=!1,c=Lc;c!==null;){if(i!==0){var p=c.pendingLanes;if(p===0)var y=0;else{var S=c.suspendedLanes,M=c.pingedLanes;y=(1<<31-we(42|i)+1)-1,y&=p&~(S&~M),y=y&201326741?y&201326741|1:y?y|2:0}y!==0&&(o=!0,yb(c,y))}else y=De,y=Da(c,c===tt?y:0,c.cancelPendingCommit!==null||c.timeoutHandle!==-1),(y&3)===0||ki(c,y)||(o=!0,yb(c,y));c=c.next}while(o);yh=!1}}function h8(){mb()}function mb(){Dc=bh=!1;var i=0;Qa!==0&&(S8()&&(i=Qa),Qa=0);for(var r=ke(),o=null,c=Lc;c!==null;){var p=c.next,y=gb(c,r);y===0?(c.next=null,o===null?Lc=p:o.next=p,p===null&&(Zr=o)):(o=c,(i!==0||(y&3)!==0)&&(Dc=!0)),c=p}Ao(i)}function gb(i,r){for(var o=i.suspendedLanes,c=i.pingedLanes,p=i.expirationTimes,y=i.pendingLanes&-62914561;0<y;){var S=31-we(y),M=1<<S,V=p[S];V===-1?((M&o)===0||(M&c)!==0)&&(p[S]=Od(M,r)):V<=r&&(i.expiredLanes|=M),y&=~M}if(r=tt,o=De,o=Da(i,i===r?o:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),c=i.callbackNode,o===0||i===r&&(qe===2||qe===9)||i.cancelPendingCommit!==null)return c!==null&&c!==null&&_n(c),i.callbackNode=null,i.callbackPriority=0;if((o&3)===0||ki(i,o)){if(r=o&-o,r===i.callbackPriority)return r;switch(c!==null&&_n(c),Rd(o)){case 2:case 8:o=yi;break;case 32:o=Me;break;case 268435456:o=kn;break;default:o=Me}return c=bb.bind(null,i),o=We(o,c),i.callbackPriority=r,i.callbackNode=o,r}return c!==null&&c!==null&&_n(c),i.callbackPriority=2,i.callbackNode=null,2}function bb(i,r){if(It!==0&&It!==5)return i.callbackNode=null,i.callbackPriority=0,null;var o=i.callbackNode;if(Rc()&&i.callbackNode!==o)return null;var c=De;return c=Da(i,i===tt?c:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),c===0?null:(J2(i,c,r),gb(i,ke()),i.callbackNode!=null&&i.callbackNode===o?bb.bind(null,i):null)}function yb(i,r){if(Rc())return null;J2(i,r,!0)}function p8(){E8(function(){(Fe&6)!==0?We(ni,h8):mb()})}function vh(){return Qa===0&&(Qa=Ei()),Qa}function vb(i){return i==null||typeof i=="symbol"||typeof i=="boolean"?null:typeof i=="function"?i:ql(""+i)}function xb(i,r){var o=r.ownerDocument.createElement("input");return o.name=r.name,o.value=r.value,i.id&&o.setAttribute("form",i.id),r.parentNode.insertBefore(o,r),i=new FormData(i),o.parentNode.removeChild(o),i}function m8(i,r,o,c,p){if(r==="submit"&&o&&o.stateNode===p){var y=vb((p[nn]||null).action),S=c.submitter;S&&(r=(r=S[nn]||null)?vb(r.formAction):S.getAttribute("formAction"),r!==null&&(y=r,S=null));var M=new Yl("action","action",null,c,p);i.push({event:M,listeners:[{instance:null,listener:function(){if(c.defaultPrevented){if(Qa!==0){var V=S?xb(p,S):new FormData(p);Bf(o,{pending:!0,data:V,method:p.method,action:y},null,V)}}else typeof y=="function"&&(M.preventDefault(),V=S?xb(p,S):new FormData(p),Bf(o,{pending:!0,data:V,method:p.method,action:y},y,V))},currentTarget:p}]})}}for(var xh=0;xh<af.length;xh++){var wh=af[xh],g8=wh.toLowerCase(),b8=wh[0].toUpperCase()+wh.slice(1);In(g8,"on"+b8)}In(J0,"onAnimationEnd"),In(e1,"onAnimationIteration"),In(t1,"onAnimationStart"),In("dblclick","onDoubleClick"),In("focusin","onFocus"),In("focusout","onBlur"),In(DS,"onTransitionRun"),In(NS,"onTransitionStart"),In(VS,"onTransitionCancel"),In(n1,"onTransitionEnd"),wr("onMouseEnter",["mouseout","mouseover"]),wr("onMouseLeave",["mouseout","mouseover"]),wr("onPointerEnter",["pointerout","pointerover"]),wr("onPointerLeave",["pointerout","pointerover"]),Va("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Va("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Va("onBeforeInput",["compositionend","keypress","textInput","paste"]),Va("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Va("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Va("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),y8=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Co));function wb(i,r){r=(r&4)!==0;for(var o=0;o<i.length;o++){var c=i[o],p=c.event;c=c.listeners;e:{var y=void 0;if(r)for(var S=c.length-1;0<=S;S--){var M=c[S],V=M.instance,W=M.currentTarget;if(M=M.listener,V!==y&&p.isPropagationStopped())break e;y=M,p.currentTarget=W;try{y(p)}catch(ne){wc(ne)}p.currentTarget=null,y=V}else for(S=0;S<c.length;S++){if(M=c[S],V=M.instance,W=M.currentTarget,M=M.listener,V!==y&&p.isPropagationStopped())break e;y=M,p.currentTarget=W;try{y(p)}catch(ne){wc(ne)}p.currentTarget=null,y=V}}}}function Re(i,r){var o=r[Ld];o===void 0&&(o=r[Ld]=new Set);var c=i+"__bubble";o.has(c)||(Sb(r,i,2,!1),o.add(c))}function Sh(i,r,o){var c=0;r&&(c|=4),Sb(o,i,c,r)}var Nc="_reactListening"+Math.random().toString(36).slice(2);function kh(i){if(!i[Nc]){i[Nc]=!0,m0.forEach(function(o){o!=="selectionchange"&&(y8.has(o)||Sh(o,!1,i),Sh(o,!0,i))});var r=i.nodeType===9?i:i.ownerDocument;r===null||r[Nc]||(r[Nc]=!0,Sh("selectionchange",!1,r))}}function Sb(i,r,o,c){switch(Gb(r)){case 2:var p=q8;break;case 8:p=G8;break;default:p=Ph}o=p.bind(null,r,o,i),p=void 0,!Fd||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(p=!0),c?p!==void 0?i.addEventListener(r,o,{capture:!0,passive:p}):i.addEventListener(r,o,!0):p!==void 0?i.addEventListener(r,o,{passive:p}):i.addEventListener(r,o,!1)}function Eh(i,r,o,c,p){var y=c;if((r&1)===0&&(r&2)===0&&c!==null)e:for(;;){if(c===null)return;var S=c.tag;if(S===3||S===4){var M=c.stateNode.containerInfo;if(M===p)break;if(S===4)for(S=c.return;S!==null;){var V=S.tag;if((V===3||V===4)&&S.stateNode.containerInfo===p)return;S=S.return}for(;M!==null;){if(S=yr(M),S===null)return;if(V=S.tag,V===5||V===6||V===26||V===27){c=y=S;continue e}M=M.parentNode}}c=c.return}j0(function(){var W=y,ne=Hd(o),ae=[];e:{var Y=i1.get(i);if(Y!==void 0){var Q=Yl,xe=i;switch(i){case"keypress":if(Wl(o)===0)break e;case"keydown":case"keyup":Q=fS;break;case"focusin":xe="focus",Q=Kd;break;case"focusout":xe="blur",Q=Kd;break;case"beforeblur":case"afterblur":Q=Kd;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Q=R0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Q=eS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Q=mS;break;case J0:case e1:case t1:Q=iS;break;case n1:Q=bS;break;case"scroll":case"scrollend":Q=Qw;break;case"wheel":Q=vS;break;case"copy":case"cut":case"paste":Q=rS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Q=D0;break;case"toggle":case"beforetoggle":Q=wS}var ye=(r&4)!==0,Xe=!ye&&(i==="scroll"||i==="scrollend"),U=ye?Y!==null?Y+"Capture":null:Y;ye=[];for(var I=W,q;I!==null;){var ie=I;if(q=ie.stateNode,ie=ie.tag,ie!==5&&ie!==26&&ie!==27||q===null||U===null||(ie=qs(I,U),ie!=null&&ye.push(Mo(I,ie,q))),Xe)break;I=I.return}0<ye.length&&(Y=new Q(Y,xe,null,o,ne),ae.push({event:Y,listeners:ye}))}}if((r&7)===0){e:{if(Y=i==="mouseover"||i==="pointerover",Q=i==="mouseout"||i==="pointerout",Y&&o!==$d&&(xe=o.relatedTarget||o.fromElement)&&(yr(xe)||xe[br]))break e;if((Q||Y)&&(Y=ne.window===ne?ne:(Y=ne.ownerDocument)?Y.defaultView||Y.parentWindow:window,Q?(xe=o.relatedTarget||o.toElement,Q=W,xe=xe?yr(xe):null,xe!==null&&(Xe=l(xe),ye=xe.tag,xe!==Xe||ye!==5&&ye!==27&&ye!==6)&&(xe=null)):(Q=null,xe=W),Q!==xe)){if(ye=R0,ie="onMouseLeave",U="onMouseEnter",I="mouse",(i==="pointerout"||i==="pointerover")&&(ye=D0,ie="onPointerLeave",U="onPointerEnter",I="pointer"),Xe=Q==null?Y:Fs(Q),q=xe==null?Y:Fs(xe),Y=new ye(ie,I+"leave",Q,o,ne),Y.target=Xe,Y.relatedTarget=q,ie=null,yr(ne)===W&&(ye=new ye(U,I+"enter",xe,o,ne),ye.target=q,ye.relatedTarget=Xe,ie=ye),Xe=ie,Q&&xe)t:{for(ye=Q,U=xe,I=0,q=ye;q;q=Qr(q))I++;for(q=0,ie=U;ie;ie=Qr(ie))q++;for(;0<I-q;)ye=Qr(ye),I--;for(;0<q-I;)U=Qr(U),q--;for(;I--;){if(ye===U||U!==null&&ye===U.alternate)break t;ye=Qr(ye),U=Qr(U)}ye=null}else ye=null;Q!==null&&kb(ae,Y,Q,ye,!1),xe!==null&&Xe!==null&&kb(ae,Xe,xe,ye,!0)}}e:{if(Y=W?Fs(W):window,Q=Y.nodeName&&Y.nodeName.toLowerCase(),Q==="select"||Q==="input"&&Y.type==="file")var he=H0;else if(I0(Y))if(U0)he=zS;else{he=jS;var je=MS}else Q=Y.nodeName,!Q||Q.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?W&&Id(W.elementType)&&(he=H0):he=OS;if(he&&(he=he(i,W))){$0(ae,he,o,ne);break e}je&&je(i,Y,W),i==="focusout"&&W&&Y.type==="number"&&W.memoizedProps.value!=null&&Bd(Y,"number",Y.value)}switch(je=W?Fs(W):window,i){case"focusin":(I0(je)||je.contentEditable==="true")&&(Mr=je,ef=W,Js=null);break;case"focusout":Js=ef=Mr=null;break;case"mousedown":tf=!0;break;case"contextmenu":case"mouseup":case"dragend":tf=!1,Z0(ae,o,ne);break;case"selectionchange":if(LS)break;case"keydown":case"keyup":Z0(ae,o,ne)}var be;if(Xd)e:{switch(i){case"compositionstart":var ve="onCompositionStart";break e;case"compositionend":ve="onCompositionEnd";break e;case"compositionupdate":ve="onCompositionUpdate";break e}ve=void 0}else Cr?_0(i,o)&&(ve="onCompositionEnd"):i==="keydown"&&o.keyCode===229&&(ve="onCompositionStart");ve&&(N0&&o.locale!=="ko"&&(Cr||ve!=="onCompositionStart"?ve==="onCompositionEnd"&&Cr&&(be=O0()):(Zi=ne,qd="value"in Zi?Zi.value:Zi.textContent,Cr=!0)),je=Vc(W,ve),0<je.length&&(ve=new L0(ve,i,null,o,ne),ae.push({event:ve,listeners:je}),be?ve.data=be:(be=B0(o),be!==null&&(ve.data=be)))),(be=kS?ES(i,o):TS(i,o))&&(ve=Vc(W,"onBeforeInput"),0<ve.length&&(je=new L0("onBeforeInput","beforeinput",null,o,ne),ae.push({event:je,listeners:ve}),je.data=be)),m8(ae,i,W,o,ne)}wb(ae,r)})}function Mo(i,r,o){return{instance:i,listener:r,currentTarget:o}}function Vc(i,r){for(var o=r+"Capture",c=[];i!==null;){var p=i,y=p.stateNode;if(p=p.tag,p!==5&&p!==26&&p!==27||y===null||(p=qs(i,o),p!=null&&c.unshift(Mo(i,p,y)),p=qs(i,r),p!=null&&c.push(Mo(i,p,y))),i.tag===3)return c;i=i.return}return[]}function Qr(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5&&i.tag!==27);return i||null}function kb(i,r,o,c,p){for(var y=r._reactName,S=[];o!==null&&o!==c;){var M=o,V=M.alternate,W=M.stateNode;if(M=M.tag,V!==null&&V===c)break;M!==5&&M!==26&&M!==27||W===null||(V=W,p?(W=qs(o,y),W!=null&&S.unshift(Mo(o,W,V))):p||(W=qs(o,y),W!=null&&S.push(Mo(o,W,V)))),o=o.return}S.length!==0&&i.push({event:r,listeners:S})}var v8=/\r\n?/g,x8=/\u0000|\uFFFD/g;function Eb(i){return(typeof i=="string"?i:""+i).replace(v8,`
`).replace(x8,"")}function Tb(i,r){return r=Eb(r),Eb(i)===r}function Pc(){}function Ye(i,r,o,c,p,y){switch(o){case"children":typeof c=="string"?r==="body"||r==="textarea"&&c===""||Er(i,c):(typeof c=="number"||typeof c=="bigint")&&r!=="body"&&Er(i,""+c);break;case"className":Hl(i,"class",c);break;case"tabIndex":Hl(i,"tabindex",c);break;case"dir":case"role":case"viewBox":case"width":case"height":Hl(i,o,c);break;case"style":C0(i,c,y);break;case"data":if(r!=="object"){Hl(i,"data",c);break}case"src":case"href":if(c===""&&(r!=="a"||o!=="href")){i.removeAttribute(o);break}if(c==null||typeof c=="function"||typeof c=="symbol"||typeof c=="boolean"){i.removeAttribute(o);break}c=ql(""+c),i.setAttribute(o,c);break;case"action":case"formAction":if(typeof c=="function"){i.setAttribute(o,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof y=="function"&&(o==="formAction"?(r!=="input"&&Ye(i,r,"name",p.name,p,null),Ye(i,r,"formEncType",p.formEncType,p,null),Ye(i,r,"formMethod",p.formMethod,p,null),Ye(i,r,"formTarget",p.formTarget,p,null)):(Ye(i,r,"encType",p.encType,p,null),Ye(i,r,"method",p.method,p,null),Ye(i,r,"target",p.target,p,null)));if(c==null||typeof c=="symbol"||typeof c=="boolean"){i.removeAttribute(o);break}c=ql(""+c),i.setAttribute(o,c);break;case"onClick":c!=null&&(i.onclick=Pc);break;case"onScroll":c!=null&&Re("scroll",i);break;case"onScrollEnd":c!=null&&Re("scrollend",i);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(a(61));if(o=c.__html,o!=null){if(p.children!=null)throw Error(a(60));i.innerHTML=o}}break;case"multiple":i.multiple=c&&typeof c!="function"&&typeof c!="symbol";break;case"muted":i.muted=c&&typeof c!="function"&&typeof c!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(c==null||typeof c=="function"||typeof c=="boolean"||typeof c=="symbol"){i.removeAttribute("xlink:href");break}o=ql(""+c),i.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",o);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":c!=null&&typeof c!="function"&&typeof c!="symbol"?i.setAttribute(o,""+c):i.removeAttribute(o);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":c&&typeof c!="function"&&typeof c!="symbol"?i.setAttribute(o,""):i.removeAttribute(o);break;case"capture":case"download":c===!0?i.setAttribute(o,""):c!==!1&&c!=null&&typeof c!="function"&&typeof c!="symbol"?i.setAttribute(o,c):i.removeAttribute(o);break;case"cols":case"rows":case"size":case"span":c!=null&&typeof c!="function"&&typeof c!="symbol"&&!isNaN(c)&&1<=c?i.setAttribute(o,c):i.removeAttribute(o);break;case"rowSpan":case"start":c==null||typeof c=="function"||typeof c=="symbol"||isNaN(c)?i.removeAttribute(o):i.setAttribute(o,c);break;case"popover":Re("beforetoggle",i),Re("toggle",i),$l(i,"popover",c);break;case"xlinkActuate":Ti(i,"http://www.w3.org/1999/xlink","xlink:actuate",c);break;case"xlinkArcrole":Ti(i,"http://www.w3.org/1999/xlink","xlink:arcrole",c);break;case"xlinkRole":Ti(i,"http://www.w3.org/1999/xlink","xlink:role",c);break;case"xlinkShow":Ti(i,"http://www.w3.org/1999/xlink","xlink:show",c);break;case"xlinkTitle":Ti(i,"http://www.w3.org/1999/xlink","xlink:title",c);break;case"xlinkType":Ti(i,"http://www.w3.org/1999/xlink","xlink:type",c);break;case"xmlBase":Ti(i,"http://www.w3.org/XML/1998/namespace","xml:base",c);break;case"xmlLang":Ti(i,"http://www.w3.org/XML/1998/namespace","xml:lang",c);break;case"xmlSpace":Ti(i,"http://www.w3.org/XML/1998/namespace","xml:space",c);break;case"is":$l(i,"is",c);break;case"innerText":case"textContent":break;default:(!(2<o.length)||o[0]!=="o"&&o[0]!=="O"||o[1]!=="n"&&o[1]!=="N")&&(o=Xw.get(o)||o,$l(i,o,c))}}function Th(i,r,o,c,p,y){switch(o){case"style":C0(i,c,y);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(a(61));if(o=c.__html,o!=null){if(p.children!=null)throw Error(a(60));i.innerHTML=o}}break;case"children":typeof c=="string"?Er(i,c):(typeof c=="number"||typeof c=="bigint")&&Er(i,""+c);break;case"onScroll":c!=null&&Re("scroll",i);break;case"onScrollEnd":c!=null&&Re("scrollend",i);break;case"onClick":c!=null&&(i.onclick=Pc);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!g0.hasOwnProperty(o))e:{if(o[0]==="o"&&o[1]==="n"&&(p=o.endsWith("Capture"),r=o.slice(2,p?o.length-7:void 0),y=i[nn]||null,y=y!=null?y[o]:null,typeof y=="function"&&i.removeEventListener(r,y,p),typeof c=="function")){typeof y!="function"&&y!==null&&(o in i?i[o]=null:i.hasAttribute(o)&&i.removeAttribute(o)),i.addEventListener(r,c,p);break e}o in i?i[o]=c:c===!0?i.setAttribute(o,""):$l(i,o,c)}}}function $t(i,r,o){switch(r){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Re("error",i),Re("load",i);var c=!1,p=!1,y;for(y in o)if(o.hasOwnProperty(y)){var S=o[y];if(S!=null)switch(y){case"src":c=!0;break;case"srcSet":p=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,r));default:Ye(i,r,y,S,o,null)}}p&&Ye(i,r,"srcSet",o.srcSet,o,null),c&&Ye(i,r,"src",o.src,o,null);return;case"input":Re("invalid",i);var M=y=S=p=null,V=null,W=null;for(c in o)if(o.hasOwnProperty(c)){var ne=o[c];if(ne!=null)switch(c){case"name":p=ne;break;case"type":S=ne;break;case"checked":V=ne;break;case"defaultChecked":W=ne;break;case"value":y=ne;break;case"defaultValue":M=ne;break;case"children":case"dangerouslySetInnerHTML":if(ne!=null)throw Error(a(137,r));break;default:Ye(i,r,c,ne,o,null)}}k0(i,y,M,V,W,S,p,!1),Ul(i);return;case"select":Re("invalid",i),c=S=y=null;for(p in o)if(o.hasOwnProperty(p)&&(M=o[p],M!=null))switch(p){case"value":y=M;break;case"defaultValue":S=M;break;case"multiple":c=M;default:Ye(i,r,p,M,o,null)}r=y,o=S,i.multiple=!!c,r!=null?kr(i,!!c,r,!1):o!=null&&kr(i,!!c,o,!0);return;case"textarea":Re("invalid",i),y=p=c=null;for(S in o)if(o.hasOwnProperty(S)&&(M=o[S],M!=null))switch(S){case"value":c=M;break;case"defaultValue":p=M;break;case"children":y=M;break;case"dangerouslySetInnerHTML":if(M!=null)throw Error(a(91));break;default:Ye(i,r,S,M,o,null)}T0(i,c,p,y),Ul(i);return;case"option":for(V in o)if(o.hasOwnProperty(V)&&(c=o[V],c!=null))switch(V){case"selected":i.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:Ye(i,r,V,c,o,null)}return;case"dialog":Re("beforetoggle",i),Re("toggle",i),Re("cancel",i),Re("close",i);break;case"iframe":case"object":Re("load",i);break;case"video":case"audio":for(c=0;c<Co.length;c++)Re(Co[c],i);break;case"image":Re("error",i),Re("load",i);break;case"details":Re("toggle",i);break;case"embed":case"source":case"link":Re("error",i),Re("load",i);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in o)if(o.hasOwnProperty(W)&&(c=o[W],c!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,r));default:Ye(i,r,W,c,o,null)}return;default:if(Id(r)){for(ne in o)o.hasOwnProperty(ne)&&(c=o[ne],c!==void 0&&Th(i,r,ne,c,o,void 0));return}}for(M in o)o.hasOwnProperty(M)&&(c=o[M],c!=null&&Ye(i,r,M,c,o,null))}function w8(i,r,o,c){switch(r){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var p=null,y=null,S=null,M=null,V=null,W=null,ne=null;for(Q in o){var ae=o[Q];if(o.hasOwnProperty(Q)&&ae!=null)switch(Q){case"checked":break;case"value":break;case"defaultValue":V=ae;default:c.hasOwnProperty(Q)||Ye(i,r,Q,null,c,ae)}}for(var Y in c){var Q=c[Y];if(ae=o[Y],c.hasOwnProperty(Y)&&(Q!=null||ae!=null))switch(Y){case"type":y=Q;break;case"name":p=Q;break;case"checked":W=Q;break;case"defaultChecked":ne=Q;break;case"value":S=Q;break;case"defaultValue":M=Q;break;case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(a(137,r));break;default:Q!==ae&&Ye(i,r,Y,Q,c,ae)}}_d(i,S,M,V,W,ne,y,p);return;case"select":Q=S=M=Y=null;for(y in o)if(V=o[y],o.hasOwnProperty(y)&&V!=null)switch(y){case"value":break;case"multiple":Q=V;default:c.hasOwnProperty(y)||Ye(i,r,y,null,c,V)}for(p in c)if(y=c[p],V=o[p],c.hasOwnProperty(p)&&(y!=null||V!=null))switch(p){case"value":Y=y;break;case"defaultValue":M=y;break;case"multiple":S=y;default:y!==V&&Ye(i,r,p,y,c,V)}r=M,o=S,c=Q,Y!=null?kr(i,!!o,Y,!1):!!c!=!!o&&(r!=null?kr(i,!!o,r,!0):kr(i,!!o,o?[]:"",!1));return;case"textarea":Q=Y=null;for(M in o)if(p=o[M],o.hasOwnProperty(M)&&p!=null&&!c.hasOwnProperty(M))switch(M){case"value":break;case"children":break;default:Ye(i,r,M,null,c,p)}for(S in c)if(p=c[S],y=o[S],c.hasOwnProperty(S)&&(p!=null||y!=null))switch(S){case"value":Y=p;break;case"defaultValue":Q=p;break;case"children":break;case"dangerouslySetInnerHTML":if(p!=null)throw Error(a(91));break;default:p!==y&&Ye(i,r,S,p,c,y)}E0(i,Y,Q);return;case"option":for(var xe in o)if(Y=o[xe],o.hasOwnProperty(xe)&&Y!=null&&!c.hasOwnProperty(xe))switch(xe){case"selected":i.selected=!1;break;default:Ye(i,r,xe,null,c,Y)}for(V in c)if(Y=c[V],Q=o[V],c.hasOwnProperty(V)&&Y!==Q&&(Y!=null||Q!=null))switch(V){case"selected":i.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Ye(i,r,V,Y,c,Q)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ye in o)Y=o[ye],o.hasOwnProperty(ye)&&Y!=null&&!c.hasOwnProperty(ye)&&Ye(i,r,ye,null,c,Y);for(W in c)if(Y=c[W],Q=o[W],c.hasOwnProperty(W)&&Y!==Q&&(Y!=null||Q!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(a(137,r));break;default:Ye(i,r,W,Y,c,Q)}return;default:if(Id(r)){for(var Xe in o)Y=o[Xe],o.hasOwnProperty(Xe)&&Y!==void 0&&!c.hasOwnProperty(Xe)&&Th(i,r,Xe,void 0,c,Y);for(ne in c)Y=c[ne],Q=o[ne],!c.hasOwnProperty(ne)||Y===Q||Y===void 0&&Q===void 0||Th(i,r,ne,Y,c,Q);return}}for(var U in o)Y=o[U],o.hasOwnProperty(U)&&Y!=null&&!c.hasOwnProperty(U)&&Ye(i,r,U,null,c,Y);for(ae in c)Y=c[ae],Q=o[ae],!c.hasOwnProperty(ae)||Y===Q||Y==null&&Q==null||Ye(i,r,ae,Y,c,Q)}var Ah=null,Ch=null;function _c(i){return i.nodeType===9?i:i.ownerDocument}function Ab(i){switch(i){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Cb(i,r){if(i===0)switch(r){case"svg":return 1;case"math":return 2;default:return 0}return i===1&&r==="foreignObject"?0:i}function Mh(i,r){return i==="textarea"||i==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.children=="bigint"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var jh=null;function S8(){var i=window.event;return i&&i.type==="popstate"?i===jh?!1:(jh=i,!0):(jh=null,!1)}var Mb=typeof setTimeout=="function"?setTimeout:void 0,k8=typeof clearTimeout=="function"?clearTimeout:void 0,jb=typeof Promise=="function"?Promise:void 0,E8=typeof queueMicrotask=="function"?queueMicrotask:typeof jb<"u"?function(i){return jb.resolve(null).then(i).catch(T8)}:Mb;function T8(i){setTimeout(function(){throw i})}function ha(i){return i==="head"}function Ob(i,r){var o=r,c=0,p=0;do{var y=o.nextSibling;if(i.removeChild(o),y&&y.nodeType===8)if(o=y.data,o==="/$"){if(0<c&&8>c){o=c;var S=i.ownerDocument;if(o&1&&jo(S.documentElement),o&2&&jo(S.body),o&4)for(o=S.head,jo(o),S=o.firstChild;S;){var M=S.nextSibling,V=S.nodeName;S[Us]||V==="SCRIPT"||V==="STYLE"||V==="LINK"&&S.rel.toLowerCase()==="stylesheet"||o.removeChild(S),S=M}}if(p===0){i.removeChild(y),Po(r);return}p--}else o==="$"||o==="$?"||o==="$!"?p++:c=o.charCodeAt(0)-48;else c=0;o=y}while(o);Po(r)}function Oh(i){var r=i.firstChild;for(r&&r.nodeType===10&&(r=r.nextSibling);r;){var o=r;switch(r=r.nextSibling,o.nodeName){case"HTML":case"HEAD":case"BODY":Oh(o),Dd(o);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(o.rel.toLowerCase()==="stylesheet")continue}i.removeChild(o)}}function A8(i,r,o,c){for(;i.nodeType===1;){var p=o;if(i.nodeName.toLowerCase()!==r.toLowerCase()){if(!c&&(i.nodeName!=="INPUT"||i.type!=="hidden"))break}else if(c){if(!i[Us])switch(r){case"meta":if(!i.hasAttribute("itemprop"))break;return i;case"link":if(y=i.getAttribute("rel"),y==="stylesheet"&&i.hasAttribute("data-precedence"))break;if(y!==p.rel||i.getAttribute("href")!==(p.href==null||p.href===""?null:p.href)||i.getAttribute("crossorigin")!==(p.crossOrigin==null?null:p.crossOrigin)||i.getAttribute("title")!==(p.title==null?null:p.title))break;return i;case"style":if(i.hasAttribute("data-precedence"))break;return i;case"script":if(y=i.getAttribute("src"),(y!==(p.src==null?null:p.src)||i.getAttribute("type")!==(p.type==null?null:p.type)||i.getAttribute("crossorigin")!==(p.crossOrigin==null?null:p.crossOrigin))&&y&&i.hasAttribute("async")&&!i.hasAttribute("itemprop"))break;return i;default:return i}}else if(r==="input"&&i.type==="hidden"){var y=p.name==null?null:""+p.name;if(p.type==="hidden"&&i.getAttribute("name")===y)return i}else return i;if(i=Hn(i.nextSibling),i===null)break}return null}function C8(i,r,o){if(r==="")return null;for(;i.nodeType!==3;)if((i.nodeType!==1||i.nodeName!=="INPUT"||i.type!=="hidden")&&!o||(i=Hn(i.nextSibling),i===null))return null;return i}function zh(i){return i.data==="$!"||i.data==="$?"&&i.ownerDocument.readyState==="complete"}function M8(i,r){var o=i.ownerDocument;if(i.data!=="$?"||o.readyState==="complete")r();else{var c=function(){r(),o.removeEventListener("DOMContentLoaded",c)};o.addEventListener("DOMContentLoaded",c),i._reactRetry=c}}function Hn(i){for(;i!=null;i=i.nextSibling){var r=i.nodeType;if(r===1||r===3)break;if(r===8){if(r=i.data,r==="$"||r==="$!"||r==="$?"||r==="F!"||r==="F")break;if(r==="/$")return null}}return i}var Rh=null;function zb(i){i=i.previousSibling;for(var r=0;i;){if(i.nodeType===8){var o=i.data;if(o==="$"||o==="$!"||o==="$?"){if(r===0)return i;r--}else o==="/$"&&r++}i=i.previousSibling}return null}function Rb(i,r,o){switch(r=_c(o),i){case"html":if(i=r.documentElement,!i)throw Error(a(452));return i;case"head":if(i=r.head,!i)throw Error(a(453));return i;case"body":if(i=r.body,!i)throw Error(a(454));return i;default:throw Error(a(451))}}function jo(i){for(var r=i.attributes;r.length;)i.removeAttributeNode(r[0]);Dd(i)}var Rn=new Map,Lb=new Set;function Bc(i){return typeof i.getRootNode=="function"?i.getRootNode():i.nodeType===9?i:i.ownerDocument}var Bi=_.d;_.d={f:j8,r:O8,D:z8,C:R8,L:L8,m:D8,X:V8,S:N8,M:P8};function j8(){var i=Bi.f(),r=Oc();return i||r}function O8(i){var r=vr(i);r!==null&&r.tag===5&&r.type==="form"?J1(r):Bi.r(i)}var Jr=typeof document>"u"?null:document;function Db(i,r,o){var c=Jr;if(c&&typeof r=="string"&&r){var p=Tn(r);p='link[rel="'+i+'"][href="'+p+'"]',typeof o=="string"&&(p+='[crossorigin="'+o+'"]'),Lb.has(p)||(Lb.add(p),i={rel:i,crossOrigin:o,href:r},c.querySelector(p)===null&&(r=c.createElement("link"),$t(r,"link",i),zt(r),c.head.appendChild(r)))}}function z8(i){Bi.D(i),Db("dns-prefetch",i,null)}function R8(i,r){Bi.C(i,r),Db("preconnect",i,r)}function L8(i,r,o){Bi.L(i,r,o);var c=Jr;if(c&&i&&r){var p='link[rel="preload"][as="'+Tn(r)+'"]';r==="image"&&o&&o.imageSrcSet?(p+='[imagesrcset="'+Tn(o.imageSrcSet)+'"]',typeof o.imageSizes=="string"&&(p+='[imagesizes="'+Tn(o.imageSizes)+'"]')):p+='[href="'+Tn(i)+'"]';var y=p;switch(r){case"style":y=es(i);break;case"script":y=ts(i)}Rn.has(y)||(i=m({rel:"preload",href:r==="image"&&o&&o.imageSrcSet?void 0:i,as:r},o),Rn.set(y,i),c.querySelector(p)!==null||r==="style"&&c.querySelector(Oo(y))||r==="script"&&c.querySelector(zo(y))||(r=c.createElement("link"),$t(r,"link",i),zt(r),c.head.appendChild(r)))}}function D8(i,r){Bi.m(i,r);var o=Jr;if(o&&i){var c=r&&typeof r.as=="string"?r.as:"script",p='link[rel="modulepreload"][as="'+Tn(c)+'"][href="'+Tn(i)+'"]',y=p;switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":y=ts(i)}if(!Rn.has(y)&&(i=m({rel:"modulepreload",href:i},r),Rn.set(y,i),o.querySelector(p)===null)){switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(o.querySelector(zo(y)))return}c=o.createElement("link"),$t(c,"link",i),zt(c),o.head.appendChild(c)}}}function N8(i,r,o){Bi.S(i,r,o);var c=Jr;if(c&&i){var p=xr(c).hoistableStyles,y=es(i);r=r||"default";var S=p.get(y);if(!S){var M={loading:0,preload:null};if(S=c.querySelector(Oo(y)))M.loading=5;else{i=m({rel:"stylesheet",href:i,"data-precedence":r},o),(o=Rn.get(y))&&Lh(i,o);var V=S=c.createElement("link");zt(V),$t(V,"link",i),V._p=new Promise(function(W,ne){V.onload=W,V.onerror=ne}),V.addEventListener("load",function(){M.loading|=1}),V.addEventListener("error",function(){M.loading|=2}),M.loading|=4,Ic(S,r,c)}S={type:"stylesheet",instance:S,count:1,state:M},p.set(y,S)}}}function V8(i,r){Bi.X(i,r);var o=Jr;if(o&&i){var c=xr(o).hoistableScripts,p=ts(i),y=c.get(p);y||(y=o.querySelector(zo(p)),y||(i=m({src:i,async:!0},r),(r=Rn.get(p))&&Dh(i,r),y=o.createElement("script"),zt(y),$t(y,"link",i),o.head.appendChild(y)),y={type:"script",instance:y,count:1,state:null},c.set(p,y))}}function P8(i,r){Bi.M(i,r);var o=Jr;if(o&&i){var c=xr(o).hoistableScripts,p=ts(i),y=c.get(p);y||(y=o.querySelector(zo(p)),y||(i=m({src:i,async:!0,type:"module"},r),(r=Rn.get(p))&&Dh(i,r),y=o.createElement("script"),zt(y),$t(y,"link",i),o.head.appendChild(y)),y={type:"script",instance:y,count:1,state:null},c.set(p,y))}}function Nb(i,r,o,c){var p=(p=me.current)?Bc(p):null;if(!p)throw Error(a(446));switch(i){case"meta":case"title":return null;case"style":return typeof o.precedence=="string"&&typeof o.href=="string"?(r=es(o.href),o=xr(p).hoistableStyles,c=o.get(r),c||(c={type:"style",instance:null,count:0,state:null},o.set(r,c)),c):{type:"void",instance:null,count:0,state:null};case"link":if(o.rel==="stylesheet"&&typeof o.href=="string"&&typeof o.precedence=="string"){i=es(o.href);var y=xr(p).hoistableStyles,S=y.get(i);if(S||(p=p.ownerDocument||p,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},y.set(i,S),(y=p.querySelector(Oo(i)))&&!y._p&&(S.instance=y,S.state.loading=5),Rn.has(i)||(o={rel:"preload",as:"style",href:o.href,crossOrigin:o.crossOrigin,integrity:o.integrity,media:o.media,hrefLang:o.hrefLang,referrerPolicy:o.referrerPolicy},Rn.set(i,o),y||_8(p,i,o,S.state))),r&&c===null)throw Error(a(528,""));return S}if(r&&c!==null)throw Error(a(529,""));return null;case"script":return r=o.async,o=o.src,typeof o=="string"&&r&&typeof r!="function"&&typeof r!="symbol"?(r=ts(o),o=xr(p).hoistableScripts,c=o.get(r),c||(c={type:"script",instance:null,count:0,state:null},o.set(r,c)),c):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,i))}}function es(i){return'href="'+Tn(i)+'"'}function Oo(i){return'link[rel="stylesheet"]['+i+"]"}function Vb(i){return m({},i,{"data-precedence":i.precedence,precedence:null})}function _8(i,r,o,c){i.querySelector('link[rel="preload"][as="style"]['+r+"]")?c.loading=1:(r=i.createElement("link"),c.preload=r,r.addEventListener("load",function(){return c.loading|=1}),r.addEventListener("error",function(){return c.loading|=2}),$t(r,"link",o),zt(r),i.head.appendChild(r))}function ts(i){return'[src="'+Tn(i)+'"]'}function zo(i){return"script[async]"+i}function Pb(i,r,o){if(r.count++,r.instance===null)switch(r.type){case"style":var c=i.querySelector('style[data-href~="'+Tn(o.href)+'"]');if(c)return r.instance=c,zt(c),c;var p=m({},o,{"data-href":o.href,"data-precedence":o.precedence,href:null,precedence:null});return c=(i.ownerDocument||i).createElement("style"),zt(c),$t(c,"style",p),Ic(c,o.precedence,i),r.instance=c;case"stylesheet":p=es(o.href);var y=i.querySelector(Oo(p));if(y)return r.state.loading|=4,r.instance=y,zt(y),y;c=Vb(o),(p=Rn.get(p))&&Lh(c,p),y=(i.ownerDocument||i).createElement("link"),zt(y);var S=y;return S._p=new Promise(function(M,V){S.onload=M,S.onerror=V}),$t(y,"link",c),r.state.loading|=4,Ic(y,o.precedence,i),r.instance=y;case"script":return y=ts(o.src),(p=i.querySelector(zo(y)))?(r.instance=p,zt(p),p):(c=o,(p=Rn.get(y))&&(c=m({},o),Dh(c,p)),i=i.ownerDocument||i,p=i.createElement("script"),zt(p),$t(p,"link",c),i.head.appendChild(p),r.instance=p);case"void":return null;default:throw Error(a(443,r.type))}else r.type==="stylesheet"&&(r.state.loading&4)===0&&(c=r.instance,r.state.loading|=4,Ic(c,o.precedence,i));return r.instance}function Ic(i,r,o){for(var c=o.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),p=c.length?c[c.length-1]:null,y=p,S=0;S<c.length;S++){var M=c[S];if(M.dataset.precedence===r)y=M;else if(y!==p)break}y?y.parentNode.insertBefore(i,y.nextSibling):(r=o.nodeType===9?o.head:o,r.insertBefore(i,r.firstChild))}function Lh(i,r){i.crossOrigin==null&&(i.crossOrigin=r.crossOrigin),i.referrerPolicy==null&&(i.referrerPolicy=r.referrerPolicy),i.title==null&&(i.title=r.title)}function Dh(i,r){i.crossOrigin==null&&(i.crossOrigin=r.crossOrigin),i.referrerPolicy==null&&(i.referrerPolicy=r.referrerPolicy),i.integrity==null&&(i.integrity=r.integrity)}var $c=null;function _b(i,r,o){if($c===null){var c=new Map,p=$c=new Map;p.set(o,c)}else p=$c,c=p.get(o),c||(c=new Map,p.set(o,c));if(c.has(i))return c;for(c.set(i,null),o=o.getElementsByTagName(i),p=0;p<o.length;p++){var y=o[p];if(!(y[Us]||y[Gt]||i==="link"&&y.getAttribute("rel")==="stylesheet")&&y.namespaceURI!=="http://www.w3.org/2000/svg"){var S=y.getAttribute(r)||"";S=i+S;var M=c.get(S);M?M.push(y):c.set(S,[y])}}return c}function Bb(i,r,o){i=i.ownerDocument||i,i.head.insertBefore(o,r==="title"?i.querySelector("head > title"):null)}function B8(i,r,o){if(o===1||r.itemProp!=null)return!1;switch(i){case"meta":case"title":return!0;case"style":if(typeof r.precedence!="string"||typeof r.href!="string"||r.href==="")break;return!0;case"link":if(typeof r.rel!="string"||typeof r.href!="string"||r.href===""||r.onLoad||r.onError)break;switch(r.rel){case"stylesheet":return i=r.disabled,typeof r.precedence=="string"&&i==null;default:return!0}case"script":if(r.async&&typeof r.async!="function"&&typeof r.async!="symbol"&&!r.onLoad&&!r.onError&&r.src&&typeof r.src=="string")return!0}return!1}function Ib(i){return!(i.type==="stylesheet"&&(i.state.loading&3)===0)}var Ro=null;function I8(){}function $8(i,r,o){if(Ro===null)throw Error(a(475));var c=Ro;if(r.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var p=es(o.href),y=i.querySelector(Oo(p));if(y){i=y._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(c.count++,c=Hc.bind(c),i.then(c,c)),r.state.loading|=4,r.instance=y,zt(y);return}y=i.ownerDocument||i,o=Vb(o),(p=Rn.get(p))&&Lh(o,p),y=y.createElement("link"),zt(y);var S=y;S._p=new Promise(function(M,V){S.onload=M,S.onerror=V}),$t(y,"link",o),r.instance=y}c.stylesheets===null&&(c.stylesheets=new Map),c.stylesheets.set(r,i),(i=r.state.preload)&&(r.state.loading&3)===0&&(c.count++,r=Hc.bind(c),i.addEventListener("load",r),i.addEventListener("error",r))}}function H8(){if(Ro===null)throw Error(a(475));var i=Ro;return i.stylesheets&&i.count===0&&Nh(i,i.stylesheets),0<i.count?function(r){var o=setTimeout(function(){if(i.stylesheets&&Nh(i,i.stylesheets),i.unsuspend){var c=i.unsuspend;i.unsuspend=null,c()}},6e4);return i.unsuspend=r,function(){i.unsuspend=null,clearTimeout(o)}}:null}function Hc(){if(this.count--,this.count===0){if(this.stylesheets)Nh(this,this.stylesheets);else if(this.unsuspend){var i=this.unsuspend;this.unsuspend=null,i()}}}var Uc=null;function Nh(i,r){i.stylesheets=null,i.unsuspend!==null&&(i.count++,Uc=new Map,r.forEach(U8,i),Uc=null,Hc.call(i))}function U8(i,r){if(!(r.state.loading&4)){var o=Uc.get(i);if(o)var c=o.get(null);else{o=new Map,Uc.set(i,o);for(var p=i.querySelectorAll("link[data-precedence],style[data-precedence]"),y=0;y<p.length;y++){var S=p[y];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(o.set(S.dataset.precedence,S),c=S)}c&&o.set(null,c)}p=r.instance,S=p.getAttribute("data-precedence"),y=o.get(S)||c,y===c&&o.set(null,p),o.set(S,p),this.count++,c=Hc.bind(this),p.addEventListener("load",c),p.addEventListener("error",c),y?y.parentNode.insertBefore(p,y.nextSibling):(i=i.nodeType===9?i.head:i,i.insertBefore(p,i.firstChild)),r.state.loading|=4}}var Lo={$$typeof:j,Provider:null,Consumer:null,_currentValue:B,_currentValue2:B,_threadCount:0};function F8(i,r,o,c,p,y,S,M){this.tag=1,this.containerInfo=i,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Hs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Hs(0),this.hiddenUpdates=Hs(null),this.identifierPrefix=c,this.onUncaughtError=p,this.onCaughtError=y,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=M,this.incompleteTransitions=new Map}function $b(i,r,o,c,p,y,S,M,V,W,ne,ae){return i=new F8(i,r,o,S,M,V,W,ae),r=1,y===!0&&(r|=24),y=hn(3,null,null,r),i.current=y,y.stateNode=i,r=gf(),r.refCount++,i.pooledCache=r,r.refCount++,y.memoizedState={element:c,isDehydrated:o,cache:r},xf(y),i}function Hb(i){return i?(i=Rr,i):Rr}function Ub(i,r,o,c,p,y){p=Hb(p),c.context===null?c.context=p:c.pendingContext=p,c=ea(r),c.payload={element:o},y=y===void 0?null:y,y!==null&&(c.callback=y),o=ta(i,c,r),o!==null&&(yn(o,i,r),lo(o,i,r))}function Fb(i,r){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var o=i.retryLane;i.retryLane=o!==0&&o<r?o:r}}function Vh(i,r){Fb(i,r),(i=i.alternate)&&Fb(i,r)}function qb(i){if(i.tag===13){var r=zr(i,67108864);r!==null&&yn(r,i,67108864),Vh(i,67108864)}}var Fc=!0;function q8(i,r,o,c){var p=z.T;z.T=null;var y=_.p;try{_.p=2,Ph(i,r,o,c)}finally{_.p=y,z.T=p}}function G8(i,r,o,c){var p=z.T;z.T=null;var y=_.p;try{_.p=8,Ph(i,r,o,c)}finally{_.p=y,z.T=p}}function Ph(i,r,o,c){if(Fc){var p=_h(c);if(p===null)Eh(i,r,c,qc,o),Wb(i,c);else if(K8(p,i,r,o,c))c.stopPropagation();else if(Wb(i,c),r&4&&-1<W8.indexOf(i)){for(;p!==null;){var y=vr(p);if(y!==null)switch(y.tag){case 3:if(y=y.stateNode,y.current.memoizedState.isDehydrated){var S=Qt(y.pendingLanes);if(S!==0){var M=y;for(M.pendingLanes|=2,M.entangledLanes|=2;S;){var V=1<<31-we(S);M.entanglements[1]|=V,S&=~V}oi(y),(Fe&6)===0&&(Mc=ke()+500,Ao(0))}}break;case 13:M=zr(y,2),M!==null&&yn(M,y,2),Oc(),Vh(y,2)}if(y=_h(c),y===null&&Eh(i,r,c,qc,o),y===p)break;p=y}p!==null&&c.stopPropagation()}else Eh(i,r,c,null,o)}}function _h(i){return i=Hd(i),Bh(i)}var qc=null;function Bh(i){if(qc=null,i=yr(i),i!==null){var r=l(i);if(r===null)i=null;else{var o=r.tag;if(o===13){if(i=u(r),i!==null)return i;i=null}else if(o===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;i=null}else r!==i&&(i=null)}}return qc=i,null}function Gb(i){switch(i){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Bn()){case ni:return 2;case yi:return 8;case Me:case lt:return 32;case kn:return 268435456;default:return 32}default:return 32}}var Ih=!1,pa=null,ma=null,ga=null,Do=new Map,No=new Map,ba=[],W8="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Wb(i,r){switch(i){case"focusin":case"focusout":pa=null;break;case"dragenter":case"dragleave":ma=null;break;case"mouseover":case"mouseout":ga=null;break;case"pointerover":case"pointerout":Do.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":No.delete(r.pointerId)}}function Vo(i,r,o,c,p,y){return i===null||i.nativeEvent!==y?(i={blockedOn:r,domEventName:o,eventSystemFlags:c,nativeEvent:y,targetContainers:[p]},r!==null&&(r=vr(r),r!==null&&qb(r)),i):(i.eventSystemFlags|=c,r=i.targetContainers,p!==null&&r.indexOf(p)===-1&&r.push(p),i)}function K8(i,r,o,c,p){switch(r){case"focusin":return pa=Vo(pa,i,r,o,c,p),!0;case"dragenter":return ma=Vo(ma,i,r,o,c,p),!0;case"mouseover":return ga=Vo(ga,i,r,o,c,p),!0;case"pointerover":var y=p.pointerId;return Do.set(y,Vo(Do.get(y)||null,i,r,o,c,p)),!0;case"gotpointercapture":return y=p.pointerId,No.set(y,Vo(No.get(y)||null,i,r,o,c,p)),!0}return!1}function Kb(i){var r=yr(i.target);if(r!==null){var o=l(r);if(o!==null){if(r=o.tag,r===13){if(r=u(o),r!==null){i.blockedOn=r,$w(i.priority,function(){if(o.tag===13){var c=bn();c=zd(c);var p=zr(o,c);p!==null&&yn(p,o,c),Vh(o,c)}});return}}else if(r===3&&o.stateNode.current.memoizedState.isDehydrated){i.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}i.blockedOn=null}function Gc(i){if(i.blockedOn!==null)return!1;for(var r=i.targetContainers;0<r.length;){var o=_h(i.nativeEvent);if(o===null){o=i.nativeEvent;var c=new o.constructor(o.type,o);$d=c,o.target.dispatchEvent(c),$d=null}else return r=vr(o),r!==null&&qb(r),i.blockedOn=o,!1;r.shift()}return!0}function Yb(i,r,o){Gc(i)&&o.delete(r)}function Y8(){Ih=!1,pa!==null&&Gc(pa)&&(pa=null),ma!==null&&Gc(ma)&&(ma=null),ga!==null&&Gc(ga)&&(ga=null),Do.forEach(Yb),No.forEach(Yb)}function Wc(i,r){i.blockedOn===r&&(i.blockedOn=null,Ih||(Ih=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Y8)))}var Kc=null;function Xb(i){Kc!==i&&(Kc=i,e.unstable_scheduleCallback(e.unstable_NormalPriority,function(){Kc===i&&(Kc=null);for(var r=0;r<i.length;r+=3){var o=i[r],c=i[r+1],p=i[r+2];if(typeof c!="function"){if(Bh(c||o)===null)continue;break}var y=vr(o);y!==null&&(i.splice(r,3),r-=3,Bf(y,{pending:!0,data:p,method:o.method,action:c},c,p))}}))}function Po(i){function r(V){return Wc(V,i)}pa!==null&&Wc(pa,i),ma!==null&&Wc(ma,i),ga!==null&&Wc(ga,i),Do.forEach(r),No.forEach(r);for(var o=0;o<ba.length;o++){var c=ba[o];c.blockedOn===i&&(c.blockedOn=null)}for(;0<ba.length&&(o=ba[0],o.blockedOn===null);)Kb(o),o.blockedOn===null&&ba.shift();if(o=(i.ownerDocument||i).$$reactFormReplay,o!=null)for(c=0;c<o.length;c+=3){var p=o[c],y=o[c+1],S=p[nn]||null;if(typeof y=="function")S||Xb(o);else if(S){var M=null;if(y&&y.hasAttribute("formAction")){if(p=y,S=y[nn]||null)M=S.formAction;else if(Bh(p)!==null)continue}else M=S.action;typeof M=="function"?o[c+1]=M:(o.splice(c,3),c-=3),Xb(o)}}}function $h(i){this._internalRoot=i}Yc.prototype.render=$h.prototype.render=function(i){var r=this._internalRoot;if(r===null)throw Error(a(409));var o=r.current,c=bn();Ub(o,c,i,r,null,null)},Yc.prototype.unmount=$h.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var r=i.containerInfo;Ub(i.current,2,null,i,null,null),Oc(),r[br]=null}};function Yc(i){this._internalRoot=i}Yc.prototype.unstable_scheduleHydration=function(i){if(i){var r=h0();i={blockedOn:null,target:i,priority:r};for(var o=0;o<ba.length&&r!==0&&r<ba[o].priority;o++);ba.splice(o,0,i),o===0&&Kb(i)}};var Zb=t.version;if(Zb!=="19.1.1")throw Error(a(527,Zb,"19.1.1"));_.findDOMNode=function(i){var r=i._reactInternals;if(r===void 0)throw typeof i.render=="function"?Error(a(188)):(i=Object.keys(i).join(","),Error(a(268,i)));return i=d(r),i=i!==null?h(i):null,i=i===null?null:i.stateNode,i};var X8={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:z,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xc.isDisabled&&Xc.supportsFiber)try{xi=Xc.inject(X8),Zt=Xc}catch{}}return Bo.createRoot=function(i,r){if(!s(i))throw Error(a(299));var o=!1,c="",p=h2,y=p2,S=m2,M=null;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(c=r.identifierPrefix),r.onUncaughtError!==void 0&&(p=r.onUncaughtError),r.onCaughtError!==void 0&&(y=r.onCaughtError),r.onRecoverableError!==void 0&&(S=r.onRecoverableError),r.unstable_transitionCallbacks!==void 0&&(M=r.unstable_transitionCallbacks)),r=$b(i,1,!1,null,null,o,c,p,y,S,M,null),i[br]=r.current,kh(i),new $h(r)},Bo.hydrateRoot=function(i,r,o){if(!s(i))throw Error(a(299));var c=!1,p="",y=h2,S=p2,M=m2,V=null,W=null;return o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(p=o.identifierPrefix),o.onUncaughtError!==void 0&&(y=o.onUncaughtError),o.onCaughtError!==void 0&&(S=o.onCaughtError),o.onRecoverableError!==void 0&&(M=o.onRecoverableError),o.unstable_transitionCallbacks!==void 0&&(V=o.unstable_transitionCallbacks),o.formState!==void 0&&(W=o.formState)),r=$b(i,1,!0,r,o??null,c,p,y,S,M,V,W),r.context=Hb(null),o=r.current,c=bn(),c=zd(c),p=ea(c),p.callback=null,ta(o,p,c),o=c,r.current.lanes=o,Na(r,o),oi(r),i[br]=r.current,kh(i),new Yc(r)},Bo.version="19.1.1",Bo}var oy;function s9(){if(oy)return Uh.exports;oy=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(t){console.error(t)}}return e(),Uh.exports=r9(),Uh.exports}var o9=s9();const l9=j4(o9);var E=Wm();const Ne=j4(E),ly=Q8({__proto__:null,default:Ne},[E]);/**
 * react-router v7.18.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Km=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,z4=/^[\\/]{2}/;function c9(e,t){return t+e.replace(/\\/g,"/")}var cy="popstate";function uy(e){return typeof e=="object"&&e!=null&&"pathname"in e&&"search"in e&&"hash"in e&&"state"in e&&"key"in e}function u9(e={}){function t(a,s){var h;let l=(h=s.state)==null?void 0:h.masked,{pathname:u,search:f,hash:d}=l||a.location;return Wp("",{pathname:u,search:f,hash:d},s.state&&s.state.usr||null,s.state&&s.state.key||"default",l?{pathname:a.location.pathname,search:a.location.search,hash:a.location.hash}:void 0)}function n(a,s){return typeof s=="string"?s:dl(s)}return f9(t,n,null,e)}function st(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Zn(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function d9(){return Math.random().toString(36).substring(2,10)}function dy(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function Wp(e,t,n=null,a,s){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof t=="string"?Os(t):t,state:n,key:t&&t.key||a||d9(),mask:s}}function dl({pathname:e="/",search:t="",hash:n=""}){return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function Os(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let a=e.indexOf("?");a>=0&&(t.search=e.substring(a),e=e.substring(0,a)),e&&(t.pathname=e)}return t}function f9(e,t,n,a={}){let{window:s=document.defaultView,v5Compat:l=!1}=a,u=s.history,f="POP",d=null,h=m();h==null&&(h=0,u.replaceState({...u.state,idx:h},""));function m(){return(u.state||{idx:null}).idx}function g(){f="POP";let T=m(),C=T==null?null:T-h;h=T,d&&d({action:f,location:k.location,delta:C})}function v(T,C){f="PUSH";let A=uy(T)?T:Wp(k.location,T,C);h=m()+1;let j=dy(A,h),D=k.createHref(A.mask||A);try{u.pushState(j,"",D)}catch(O){if(O instanceof DOMException&&O.name==="DataCloneError")throw O;s.location.assign(D)}l&&d&&d({action:f,location:k.location,delta:1})}function x(T,C){f="REPLACE";let A=uy(T)?T:Wp(k.location,T,C);h=m();let j=dy(A,h),D=k.createHref(A.mask||A);u.replaceState(j,"",D),l&&d&&d({action:f,location:k.location,delta:0})}function w(T){return h9(s,T)}let k={get action(){return f},get location(){return e(s,u)},listen(T){if(d)throw new Error("A history only accepts one active listener");return s.addEventListener(cy,g),d=T,()=>{s.removeEventListener(cy,g),d=null}},createHref(T){return t(s,T)},createURL:w,encodeLocation(T){let C=w(T);return{pathname:C.pathname,search:C.search,hash:C.hash}},push:v,replace:x,go(T){return u.go(T)}};return k}function h9(e,t,n=!1){let a="http://localhost";e&&(a=e.location.origin!=="null"?e.location.origin:e.location.href),st(a,"No window.location.(origin|href) available to create URL");let s=typeof t=="string"?t:dl(t);return s=s.replace(/ $/,"%20"),!n&&z4.test(s)&&(s=a+s),new URL(s,a)}function R4(e,t,n="/"){return p9(e,t,n,!1)}function p9(e,t,n,a,s){let l=typeof t=="string"?Os(t):t,u=qi(l.pathname||"/",n);if(u==null)return null;let f=m9(e),d=null,h=A9(u);for(let m=0;d==null&&m<f.length;++m)d=T9(f[m],h,a);return d}function m9(e){let t=L4(e);return g9(t),t}function L4(e,t=[],n=[],a="",s=!1){let l=(u,f,d=s,h)=>{let m={relativePath:h===void 0?u.path||"":h,caseSensitive:u.caseSensitive===!0,childrenIndex:f,route:u};if(m.relativePath.startsWith("/")){if(!m.relativePath.startsWith(a)&&d)return;st(m.relativePath.startsWith(a),`Absolute route path "${m.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),m.relativePath=m.relativePath.slice(a.length)}let g=Kn([a,m.relativePath]),v=n.concat(m);u.children&&u.children.length>0&&(st(u.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),L4(u.children,t,v,g,d)),!(u.path==null&&!u.index)&&t.push({path:g,score:k9(g,u.index),routesMeta:v.map((x,w)=>{let[k,T]=V4(x.relativePath,x.caseSensitive,w===v.length-1);return{...x,matcher:k,compiledParams:T}})})};return e.forEach((u,f)=>{var d;if(u.path===""||!((d=u.path)!=null&&d.includes("?")))l(u,f);else for(let h of D4(u.path))l(u,f,!0,h)}),t}function D4(e){let t=e.split("/");if(t.length===0)return[];let[n,...a]=t,s=n.endsWith("?"),l=n.replace(/\?$/,"");if(a.length===0)return s?[l,""]:[l];let u=D4(a.join("/")),f=[];return f.push(...u.map(d=>d===""?l:[l,d].join("/"))),s&&f.push(...u),f.map(d=>e.startsWith("/")&&d===""?"/":d)}function g9(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:E9(t.routesMeta.map(a=>a.childrenIndex),n.routesMeta.map(a=>a.childrenIndex)))}var b9=/^:[\w-]+$/,y9=3,v9=2,x9=1,w9=10,S9=-2,fy=e=>e==="*";function k9(e,t){let n=e.split("/"),a=n.length;return n.some(fy)&&(a+=S9),t&&(a+=v9),n.filter(s=>!fy(s)).reduce((s,l)=>s+(b9.test(l)?y9:l===""?x9:w9),a)}function E9(e,t){return e.length===t.length&&e.slice(0,-1).every((a,s)=>a===t[s])?e[e.length-1]-t[t.length-1]:0}function T9(e,t,n=!1){let{routesMeta:a}=e,s={},l="/",u=[];for(let f=0;f<a.length;++f){let d=a[f],h=f===a.length-1,m=l==="/"?t:t.slice(l.length)||"/",g={path:d.relativePath,caseSensitive:d.caseSensitive,end:h},v=d.matcher&&d.compiledParams?N4(g,m,d.matcher,d.compiledParams):Lu(g,m),x=d.route;if(!v&&h&&n&&!a[a.length-1].route.index&&(v=Lu({path:d.relativePath,caseSensitive:d.caseSensitive,end:!1},m)),!v)return null;Object.assign(s,v.params),u.push({params:s,pathname:Kn([l,v.pathname]),pathnameBase:j9(Kn([l,v.pathnameBase])),route:x}),v.pathnameBase!=="/"&&(l=Kn([l,v.pathnameBase]))}return u}function Lu(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,a]=V4(e.path,e.caseSensitive,e.end);return N4(e,t,n,a)}function N4(e,t,n,a){let s=t.match(n);if(!s)return null;let l=s[0],u=l.replace(/(.)\/+$/,"$1"),f=s.slice(1);return{params:a.reduce((h,{paramName:m,isOptional:g},v)=>{if(m==="*"){let w=f[v]||"";u=l.slice(0,l.length-w.length).replace(/(.)\/+$/,"$1")}const x=f[v];return g&&!x?h[m]=void 0:h[m]=(x||"").replace(/%2F/g,"/"),h},{}),pathname:l,pathnameBase:u,pattern:e}}function V4(e,t=!1,n=!0){Zn(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let a=[],s="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,f,d,h,m)=>{if(a.push({paramName:f,isOptional:d!=null}),d){let g=m.charAt(h+u.length);return g&&g!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return e.endsWith("*")?(a.push({paramName:"*"}),s+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?s+="\\/*$":e!==""&&e!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,t?void 0:"i"),a]}function A9(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Zn(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function qi(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,a=e.charAt(n);return a&&a!=="/"?null:e.slice(n)||"/"}function C9(e,t="/"){let{pathname:n,search:a="",hash:s=""}=typeof e=="string"?Os(e):e,l;return n?(n=P4(n),n.startsWith("/")?l=hy(n.substring(1),"/"):l=hy(n,t)):l=t,{pathname:l,search:O9(a),hash:z9(s)}}function hy(e,t){let n=Du(t).split("/");return e.split("/").forEach(s=>{s===".."?n.length>1&&n.pop():s!=="."&&n.push(s)}),n.length>1?n.join("/"):"/"}function Kh(e,t,n,a){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function M9(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function Ym(e){let t=M9(e);return t.map((n,a)=>a===t.length-1?n.pathname:n.pathnameBase)}function ad(e,t,n,a=!1){let s;typeof e=="string"?s=Os(e):(s={...e},st(!s.pathname||!s.pathname.includes("?"),Kh("?","pathname","search",s)),st(!s.pathname||!s.pathname.includes("#"),Kh("#","pathname","hash",s)),st(!s.search||!s.search.includes("#"),Kh("#","search","hash",s)));let l=e===""||s.pathname==="",u=l?"/":s.pathname,f;if(u==null)f=n;else{let g=t.length-1;if(!a&&u.startsWith("..")){let v=u.split("/");for(;v[0]==="..";)v.shift(),g-=1;s.pathname=v.join("/")}f=g>=0?t[g]:"/"}let d=C9(s,f),h=u&&u!=="/"&&u.endsWith("/"),m=(l||u===".")&&n.endsWith("/");return!d.pathname.endsWith("/")&&(h||m)&&(d.pathname+="/"),d}var P4=e=>e.replace(/[\\/]{2,}/g,"/"),Kn=e=>P4(e.join("/")),Du=e=>e.replace(/\/+$/,""),j9=e=>Du(e).replace(/^\/*/,"/"),O9=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,z9=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e,R9=class{constructor(e,t,n,a=!1){this.status=e,this.statusText=t||"",this.internal=a,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function L9(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}function D9(e){let t=e.map(n=>n.route.path).filter(Boolean);return Kn(t)||"/"}var _4=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function B4(e,t){let n=e;if(typeof n!="string"||!Km.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let a=n,s=!1;if(_4)try{let l=new URL(window.location.href),u=z4.test(n)?new URL(c9(n,l.protocol)):new URL(n),f=qi(u.pathname,t);u.origin===l.origin&&f!=null?n=f+u.search+u.hash:s=!0}catch{Zn(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:a,isExternal:s,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var I4=["POST","PUT","PATCH","DELETE"];new Set(I4);var N9=["GET",...I4];new Set(N9);var V9=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function P9(e){try{return V9.includes(new URL(e).protocol)}catch{return!1}}var zs=E.createContext(null);zs.displayName="DataRouter";var rd=E.createContext(null);rd.displayName="DataRouterState";var $4=E.createContext(!1);function _9(){return E.useContext($4)}var H4=E.createContext({isTransitioning:!1});H4.displayName="ViewTransition";var B9=E.createContext(new Map);B9.displayName="Fetchers";var I9=E.createContext(null);I9.displayName="Await";var wn=E.createContext(null);wn.displayName="Navigation";var Al=E.createContext(null);Al.displayName="Location";var ti=E.createContext({outlet:null,matches:[],isDataRoute:!1});ti.displayName="Route";var Xm=E.createContext(null);Xm.displayName="RouteError";var U4="REACT_ROUTER_ERROR",$9="REDIRECT",H9="ROUTE_ERROR_RESPONSE";function U9(e){if(e.startsWith(`${U4}:${$9}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t=="object"&&t&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.location=="string"&&typeof t.reloadDocument=="boolean"&&typeof t.replace=="boolean")return t}catch{}}function F9(e){if(e.startsWith(`${U4}:${H9}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t=="object"&&t&&typeof t.status=="number"&&typeof t.statusText=="string")return new R9(t.status,t.statusText,t.data)}catch{}}function q9(e,{relative:t}={}){st(Rs(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:a}=E.useContext(wn),{hash:s,pathname:l,search:u}=Cl(e,{relative:t}),f=l;return n!=="/"&&(f=l==="/"?n:Kn([n,l])),a.createHref({pathname:f,search:u,hash:s})}function Rs(){return E.useContext(Al)!=null}function Sn(){return st(Rs(),"useLocation() may be used only in the context of a <Router> component."),E.useContext(Al).location}var F4="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function q4(e){E.useContext(wn).static||E.useLayoutEffect(e)}function G4(){let{isDataRoute:e}=E.useContext(ti);return e?sk():G9()}function G9(){st(Rs(),"useNavigate() may be used only in the context of a <Router> component.");let e=E.useContext(zs),{basename:t,navigator:n}=E.useContext(wn),{matches:a}=E.useContext(ti),{pathname:s}=Sn(),l=JSON.stringify(Ym(a)),u=E.useRef(!1);return q4(()=>{u.current=!0}),E.useCallback((d,h={})=>{if(Zn(u.current,F4),!u.current)return;if(typeof d=="number"){n.go(d);return}let m=ad(d,JSON.parse(l),s,h.relative==="path");e==null&&t!=="/"&&(m.pathname=m.pathname==="/"?t:Kn([t,m.pathname])),(h.replace?n.replace:n.push)(m,h.state,h)},[t,n,l,s,e])}var W9=E.createContext(null);function K9(e){let t=E.useContext(ti).outlet;return E.useMemo(()=>t&&E.createElement(W9.Provider,{value:e},t),[t,e])}function Cl(e,{relative:t}={}){let{matches:n}=E.useContext(ti),{pathname:a}=Sn(),s=JSON.stringify(Ym(n));return E.useMemo(()=>ad(e,JSON.parse(s),a,t==="path"),[e,s,a,t])}function Y9(e,t){return W4(e,t)}function W4(e,t,n){var T;st(Rs(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:a}=E.useContext(wn),{matches:s}=E.useContext(ti),l=s[s.length-1],u=l?l.params:{},f=l?l.pathname:"/",d=l?l.pathnameBase:"/",h=l&&l.route;{let C=h&&h.path||"";Y4(f,!h||C.endsWith("*")||C.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${f}" (under <Route path="${C}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${C}"> to <Route path="${C==="/"?"*":`${C}/*`}">.`)}let m=Sn(),g;if(t){let C=typeof t=="string"?Os(t):t;st(d==="/"||((T=C.pathname)==null?void 0:T.startsWith(d)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${d}" but pathname "${C.pathname}" was given in the \`location\` prop.`),g=C}else g=m;let v=g.pathname||"/",x=v;if(d!=="/"){let C=d.replace(/^\//,"").split("/");x="/"+v.replace(/^\//,"").split("/").slice(C.length).join("/")}let w=n&&n.state.matches.length?n.state.matches.map(C=>Object.assign(C,{route:n.manifest[C.route.id]||C.route})):R4(e,{pathname:x});Zn(h||w!=null,`No routes matched location "${g.pathname}${g.search}${g.hash}" `),Zn(w==null||w[w.length-1].route.element!==void 0||w[w.length-1].route.Component!==void 0||w[w.length-1].route.lazy!==void 0,`Matched leaf route at location "${g.pathname}${g.search}${g.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let k=ek(w&&w.map(C=>Object.assign({},C,{params:Object.assign({},u,C.params),pathname:Kn([d,a.encodeLocation?a.encodeLocation(C.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:C.pathname]),pathnameBase:C.pathnameBase==="/"?d:Kn([d,a.encodeLocation?a.encodeLocation(C.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:C.pathnameBase])})),s,n);return t&&k?E.createElement(Al.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...g},navigationType:"POP"}},k):k}function X9(){let e=rk(),t=L9(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,a="rgba(200,200,200, 0.5)",s={padding:"0.5rem",backgroundColor:a},l={padding:"2px 4px",backgroundColor:a},u=null;return console.error("Error handled by React Router default ErrorBoundary:",e),u=E.createElement(E.Fragment,null,E.createElement("p",null,"💿 Hey developer 👋"),E.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",E.createElement("code",{style:l},"ErrorBoundary")," or"," ",E.createElement("code",{style:l},"errorElement")," prop on your route.")),E.createElement(E.Fragment,null,E.createElement("h2",null,"Unexpected Application Error!"),E.createElement("h3",{style:{fontStyle:"italic"}},t),n?E.createElement("pre",{style:s},n):null,u)}var Z9=E.createElement(X9,null),K4=class extends E.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error("React Router caught the following error during render",e)}render(){let e=this.state.error;if(this.context&&typeof e=="object"&&e&&"digest"in e&&typeof e.digest=="string"){const n=F9(e.digest);n&&(e=n)}let t=e!==void 0?E.createElement(ti.Provider,{value:this.props.routeContext},E.createElement(Xm.Provider,{value:e,children:this.props.component})):this.props.children;return this.context?E.createElement(Q9,{error:e},t):t}};K4.contextType=$4;var Yh=new WeakMap;function Q9({children:e,error:t}){let{basename:n}=E.useContext(wn);if(typeof t=="object"&&t&&"digest"in t&&typeof t.digest=="string"){let a=U9(t.digest);if(a){let s=Yh.get(t);if(s)throw s;let l=B4(a.location,n),u=l.absoluteURL||l.to;if(P9(u))throw new Error("Invalid redirect location");if(_4&&!Yh.get(t))if(l.isExternal||a.reloadDocument)window.location.href=u;else{const f=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(l.to,{replace:a.replace}));throw Yh.set(t,f),f}return E.createElement("meta",{httpEquiv:"refresh",content:`0;url=${u}`})}}return e}function J9({routeContext:e,match:t,children:n}){let a=E.useContext(zs);return a&&a.static&&a.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=t.route.id),E.createElement(ti.Provider,{value:e},n)}function ek(e,t=[],n){let a=n==null?void 0:n.state;if(e==null){if(!a)return null;if(a.errors)e=a.matches;else if(t.length===0&&!a.initialized&&a.matches.length>0)e=a.matches;else return null}let s=e,l=a==null?void 0:a.errors;if(l!=null){let m=s.findIndex(g=>g.route.id&&(l==null?void 0:l[g.route.id])!==void 0);st(m>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(l).join(",")}`),s=s.slice(0,Math.min(s.length,m+1))}let u=!1,f=-1;if(n&&a){u=a.renderFallback;for(let m=0;m<s.length;m++){let g=s[m];if((g.route.HydrateFallback||g.route.hydrateFallbackElement)&&(f=m),g.route.id){let{loaderData:v,errors:x}=a,w=g.route.loader&&!v.hasOwnProperty(g.route.id)&&(!x||x[g.route.id]===void 0);if(g.route.lazy||w){n.isStatic&&(u=!0),f>=0?s=s.slice(0,f+1):s=[s[0]];break}}}}let d=n==null?void 0:n.onError,h=a&&d?(m,g)=>{var v,x;d(m,{location:a.location,params:((x=(v=a.matches)==null?void 0:v[0])==null?void 0:x.params)??{},pattern:D9(a.matches),errorInfo:g})}:void 0;return s.reduceRight((m,g,v)=>{let x,w=!1,k=null,T=null;a&&(x=l&&g.route.id?l[g.route.id]:void 0,k=g.route.errorElement||Z9,u&&(f<0&&v===0?(Y4("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),w=!0,T=null):f===v&&(w=!0,T=g.route.hydrateFallbackElement||null)));let C=t.concat(s.slice(0,v+1)),A=()=>{let j;return x?j=k:w?j=T:g.route.Component?j=E.createElement(g.route.Component,null):g.route.element?j=g.route.element:j=m,E.createElement(J9,{match:g,routeContext:{outlet:m,matches:C,isDataRoute:a!=null},children:j})};return a&&(g.route.ErrorBoundary||g.route.errorElement||v===0)?E.createElement(K4,{location:a.location,revalidation:a.revalidation,component:k,error:x,children:A(),routeContext:{outlet:null,matches:C,isDataRoute:!0},onError:h}):A()},null)}function Zm(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function tk(e){let t=E.useContext(zs);return st(t,Zm(e)),t}function nk(e){let t=E.useContext(rd);return st(t,Zm(e)),t}function ik(e){let t=E.useContext(ti);return st(t,Zm(e)),t}function Qm(e){let t=ik(e),n=t.matches[t.matches.length-1];return st(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function ak(){return Qm("useRouteId")}function rk(){var a;let e=E.useContext(Xm),t=nk("useRouteError"),n=Qm("useRouteError");return e!==void 0?e:(a=t.errors)==null?void 0:a[n]}function sk(){let{router:e}=tk("useNavigate"),t=Qm("useNavigate"),n=E.useRef(!1);return q4(()=>{n.current=!0}),E.useCallback(async(s,l={})=>{Zn(n.current,F4),n.current&&(typeof s=="number"?await e.navigate(s):await e.navigate(s,{fromRouteId:t,...l}))},[e,t])}var py={};function Y4(e,t,n){!t&&!py[e]&&(py[e]=!0,Zn(!1,n))}E.memo(ok);function ok({routes:e,manifest:t,future:n,state:a,isStatic:s,onError:l}){return W4(e,void 0,{manifest:t,state:a,isStatic:s,onError:l})}function lk({to:e,replace:t,state:n,relative:a}){st(Rs(),"<Navigate> may be used only in the context of a <Router> component.");let{static:s}=E.useContext(wn);Zn(!s,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:l}=E.useContext(ti),{pathname:u}=Sn(),f=G4(),d=ad(e,Ym(l),u,a==="path"),h=JSON.stringify(d);return E.useEffect(()=>{f(JSON.parse(h),{replace:t,state:n,relative:a})},[f,h,a,t,n]),null}function ck(e){return K9(e.context)}function et(e){st(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function uk({basename:e="/",children:t=null,location:n,navigationType:a="POP",navigator:s,static:l=!1,useTransitions:u}){st(!Rs(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let f=e.replace(/^\/*/,"/"),d=E.useMemo(()=>({basename:f,navigator:s,static:l,useTransitions:u,future:{}}),[f,s,l,u]);typeof n=="string"&&(n=Os(n));let{pathname:h="/",search:m="",hash:g="",state:v=null,key:x="default",mask:w}=n,k=E.useMemo(()=>{let T=qi(h,f);return T==null?null:{location:{pathname:T,search:m,hash:g,state:v,key:x,mask:w},navigationType:a}},[f,h,m,g,v,x,a,w]);return Zn(k!=null,`<Router basename="${f}"> is not able to match the URL "${h}${m}${g}" because it does not start with the basename, so the <Router> won't render anything.`),k==null?null:E.createElement(wn.Provider,{value:d},E.createElement(Al.Provider,{children:t,value:k}))}function dk({children:e,location:t}){return Y9(Kp(e),t)}function Kp(e,t=[]){let n=[];return E.Children.forEach(e,(a,s)=>{if(!E.isValidElement(a))return;let l=[...t,s];if(a.type===E.Fragment){n.push.apply(n,Kp(a.props.children,l));return}st(a.type===et,`[${typeof a.type=="string"?a.type:a.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),st(!a.props.index||!a.props.children,"An index route cannot have child routes.");let u={id:a.props.id||l.join("-"),caseSensitive:a.props.caseSensitive,element:a.props.element,Component:a.props.Component,index:a.props.index,path:a.props.path,middleware:a.props.middleware,loader:a.props.loader,action:a.props.action,hydrateFallbackElement:a.props.hydrateFallbackElement,HydrateFallback:a.props.HydrateFallback,errorElement:a.props.errorElement,ErrorBoundary:a.props.ErrorBoundary,hasErrorBoundary:a.props.hasErrorBoundary===!0||a.props.ErrorBoundary!=null||a.props.errorElement!=null,shouldRevalidate:a.props.shouldRevalidate,handle:a.props.handle,lazy:a.props.lazy};a.props.children&&(u.children=Kp(a.props.children,l)),n.push(u)}),n}var hu="get",pu="application/x-www-form-urlencoded";function sd(e){return typeof HTMLElement<"u"&&e instanceof HTMLElement}function fk(e){return sd(e)&&e.tagName.toLowerCase()==="button"}function hk(e){return sd(e)&&e.tagName.toLowerCase()==="form"}function pk(e){return sd(e)&&e.tagName.toLowerCase()==="input"}function mk(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function gk(e,t){return e.button===0&&(!t||t==="_self")&&!mk(e)}var Zc=null;function bk(){if(Zc===null)try{new FormData(document.createElement("form"),0),Zc=!1}catch{Zc=!0}return Zc}var yk=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Xh(e){return e!=null&&!yk.has(e)?(Zn(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${pu}"`),null):e}function vk(e,t){let n,a,s,l,u;if(hk(e)){let f=e.getAttribute("action");a=f?qi(f,t):null,n=e.getAttribute("method")||hu,s=Xh(e.getAttribute("enctype"))||pu,l=new FormData(e)}else if(fk(e)||pk(e)&&(e.type==="submit"||e.type==="image")){let f=e.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let d=e.getAttribute("formaction")||f.getAttribute("action");if(a=d?qi(d,t):null,n=e.getAttribute("formmethod")||f.getAttribute("method")||hu,s=Xh(e.getAttribute("formenctype"))||Xh(f.getAttribute("enctype"))||pu,l=new FormData(f,e),!bk()){let{name:h,type:m,value:g}=e;if(m==="image"){let v=h?`${h}.`:"";l.append(`${v}x`,"0"),l.append(`${v}y`,"0")}else h&&l.append(h,g)}}else{if(sd(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=hu,a=null,s=pu,u=e}return l&&s==="text/plain"&&(u=l,l=void 0),{action:a,method:n.toLowerCase(),encType:s,formData:l,body:u}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Jm(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function X4(e,t,n,a){let s=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return n?s.pathname.endsWith("/")?s.pathname=`${s.pathname}_.${a}`:s.pathname=`${s.pathname}.${a}`:s.pathname==="/"?s.pathname=`_root.${a}`:t&&qi(s.pathname,t)==="/"?s.pathname=`${Du(t)}/_root.${a}`:s.pathname=`${Du(s.pathname)}.${a}`,s}async function xk(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(n){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(n),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function wk(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function Sk(e,t,n){let a=await Promise.all(e.map(async s=>{let l=t.routes[s.route.id];if(l){let u=await xk(l,n);return u.links?u.links():[]}return[]}));return Ak(a.flat(1).filter(wk).filter(s=>s.rel==="stylesheet"||s.rel==="preload").map(s=>s.rel==="stylesheet"?{...s,rel:"prefetch",as:"style"}:{...s,rel:"prefetch"}))}function my(e,t,n,a,s,l){let u=(d,h)=>n[h]?d.route.id!==n[h].route.id:!0,f=(d,h)=>{var m;return n[h].pathname!==d.pathname||((m=n[h].route.path)==null?void 0:m.endsWith("*"))&&n[h].params["*"]!==d.params["*"]};return l==="assets"?t.filter((d,h)=>u(d,h)||f(d,h)):l==="data"?t.filter((d,h)=>{var g;let m=a.routes[d.route.id];if(!m||!m.hasLoader)return!1;if(u(d,h)||f(d,h))return!0;if(d.route.shouldRevalidate){let v=d.route.shouldRevalidate({currentUrl:new URL(s.pathname+s.search+s.hash,window.origin),currentParams:((g=n[0])==null?void 0:g.params)||{},nextUrl:new URL(e,window.origin),nextParams:d.params,defaultShouldRevalidate:!0});if(typeof v=="boolean")return v}return!0}):[]}function kk(e,t,{includeHydrateFallback:n}={}){return Ek(e.map(a=>{let s=t.routes[a.route.id];if(!s)return[];let l=[s.module];return s.clientActionModule&&(l=l.concat(s.clientActionModule)),s.clientLoaderModule&&(l=l.concat(s.clientLoaderModule)),n&&s.hydrateFallbackModule&&(l=l.concat(s.hydrateFallbackModule)),s.imports&&(l=l.concat(s.imports)),l}).flat(1))}function Ek(e){return[...new Set(e)]}function Tk(e){let t={},n=Object.keys(e).sort();for(let a of n)t[a]=e[a];return t}function Ak(e,t){let n=new Set;return new Set(t),e.reduce((a,s)=>{let l=JSON.stringify(Tk(s));return n.has(l)||(n.add(l),a.push({key:l,link:s})),a},[])}function eg(){let e=E.useContext(zs);return Jm(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function Ck(){let e=E.useContext(rd);return Jm(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var tg=E.createContext(void 0);tg.displayName="FrameworkContext";function od(){let e=E.useContext(tg);return Jm(e,"You must render this element inside a <HydratedRouter> element"),e}function Mk(e,t){let n=E.useContext(tg),[a,s]=E.useState(!1),[l,u]=E.useState(!1),{onFocus:f,onBlur:d,onMouseEnter:h,onMouseLeave:m,onTouchStart:g}=t,v=E.useRef(null);E.useEffect(()=>{if(e==="render"&&u(!0),e==="viewport"){let k=C=>{C.forEach(A=>{u(A.isIntersecting)})},T=new IntersectionObserver(k,{threshold:.5});return v.current&&T.observe(v.current),()=>{T.disconnect()}}},[e]),E.useEffect(()=>{if(a){let k=setTimeout(()=>{u(!0)},100);return()=>{clearTimeout(k)}}},[a]);let x=()=>{s(!0)},w=()=>{s(!1),u(!1)};return n?e!=="intent"?[l,v,{}]:[l,v,{onFocus:Io(f,x),onBlur:Io(d,w),onMouseEnter:Io(h,x),onMouseLeave:Io(m,w),onTouchStart:Io(g,x)}]:[!1,v,{}]}function Io(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function jk({page:e,...t}){let n=_9(),{nonce:a}=od(),{router:s}=eg(),l=E.useMemo(()=>R4(s.routes,e,s.basename),[s.routes,e,s.basename]);return l?(t.nonce==null&&a&&(t={...t,nonce:a}),n?E.createElement(zk,{page:e,matches:l,...t}):E.createElement(Rk,{page:e,matches:l,...t})):null}function Ok(e){let{manifest:t,routeModules:n}=od(),[a,s]=E.useState([]);return E.useEffect(()=>{let l=!1;return Sk(e,t,n).then(u=>{l||s(u)}),()=>{l=!0}},[e,t,n]),a}function zk({page:e,matches:t,...n}){let a=Sn(),{future:s}=od(),{basename:l}=eg(),u=E.useMemo(()=>{if(e===a.pathname+a.search+a.hash)return[];let f=X4(e,l,s.v8_trailingSlashAwareDataRequests,"rsc"),d=!1,h=[];for(let m of t)typeof m.route.shouldRevalidate=="function"?d=!0:h.push(m.route.id);return d&&h.length>0&&f.searchParams.set("_routes",h.join(",")),[f.pathname+f.search]},[l,s.v8_trailingSlashAwareDataRequests,e,a,t]);return E.createElement(E.Fragment,null,u.map(f=>E.createElement("link",{key:f,rel:"prefetch",as:"fetch",href:f,...n})))}function Rk({page:e,matches:t,...n}){let a=Sn(),{future:s,manifest:l,routeModules:u}=od(),{basename:f}=eg(),{loaderData:d,matches:h}=Ck(),m=E.useMemo(()=>my(e,t,h,l,a,"data"),[e,t,h,l,a]),g=E.useMemo(()=>my(e,t,h,l,a,"assets"),[e,t,h,l,a]),v=E.useMemo(()=>{if(e===a.pathname+a.search+a.hash)return[];let k=new Set,T=!1;if(t.forEach(A=>{var D;let j=l.routes[A.route.id];!j||!j.hasLoader||(!m.some(O=>O.route.id===A.route.id)&&A.route.id in d&&((D=u[A.route.id])!=null&&D.shouldRevalidate)||j.hasClientLoader?T=!0:k.add(A.route.id))}),k.size===0)return[];let C=X4(e,f,s.v8_trailingSlashAwareDataRequests,"data");return T&&k.size>0&&C.searchParams.set("_routes",t.filter(A=>k.has(A.route.id)).map(A=>A.route.id).join(",")),[C.pathname+C.search]},[f,s.v8_trailingSlashAwareDataRequests,d,a,l,m,t,e,u]),x=E.useMemo(()=>kk(g,l),[g,l]),w=Ok(g);return E.createElement(E.Fragment,null,v.map(k=>E.createElement("link",{key:k,rel:"prefetch",as:"fetch",href:k,...n})),x.map(k=>E.createElement("link",{key:k,rel:"modulepreload",href:k,...n})),w.map(({key:k,link:T})=>E.createElement("link",{key:k,nonce:n.nonce,...T,crossOrigin:T.crossOrigin??n.crossOrigin})))}function Lk(...e){return t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})}}var Dk=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Dk&&(window.__reactRouterVersion="7.18.0")}catch{}function Nk({basename:e,children:t,useTransitions:n,window:a}){let s=E.useRef();s.current==null&&(s.current=u9({window:a,v5Compat:!0}));let l=s.current,[u,f]=E.useState({action:l.action,location:l.location}),d=E.useCallback(h=>{n===!1?f(h):E.startTransition(()=>f(h))},[n]);return E.useLayoutEffect(()=>l.listen(d),[l,d]),E.createElement(uk,{basename:e,children:t,location:u.location,navigationType:u.action,navigator:l,useTransitions:n})}var ng=E.forwardRef(function({onClick:t,discover:n="render",prefetch:a="none",relative:s,reloadDocument:l,replace:u,mask:f,state:d,target:h,to:m,preventScrollReset:g,viewTransition:v,defaultShouldRevalidate:x,...w},k){let{basename:T,navigator:C,useTransitions:A}=E.useContext(wn),j=typeof m=="string"&&Km.test(m),D=B4(m,T);m=D.to;let O=q9(m,{relative:s}),P=Sn(),N=null;if(f){let J=ad(f,[],P.mask?P.mask.pathname:"/",!0);T!=="/"&&(J.pathname=J.pathname==="/"?T:Kn([T,J.pathname])),N=C.createHref(J)}let[R,G,F]=Mk(a,w),$=_k(m,{replace:u,mask:f,state:d,target:h,preventScrollReset:g,relative:s,viewTransition:v,defaultShouldRevalidate:x,useTransitions:A});function Z(J){t&&t(J),J.defaultPrevented||$(J)}let ee=!(D.isExternal||l),H=E.createElement("a",{...w,...F,href:(ee?N:void 0)||D.absoluteURL||O,onClick:ee?Z:t,ref:Lk(k,G),target:h,"data-discover":!j&&n==="render"?"true":void 0});return R&&!j?E.createElement(E.Fragment,null,H,E.createElement(jk,{page:O})):H});ng.displayName="Link";var Qn=E.forwardRef(function({"aria-current":t="page",caseSensitive:n=!1,className:a="",end:s=!1,style:l,to:u,viewTransition:f,children:d,...h},m){let g=Cl(u,{relative:h.relative}),v=Sn(),x=E.useContext(rd),{navigator:w,basename:k}=E.useContext(wn),T=x!=null&&Uk(g)&&f===!0,C=w.encodeLocation?w.encodeLocation(g).pathname:g.pathname,A=v.pathname,j=x&&x.navigation&&x.navigation.location?x.navigation.location.pathname:null;n||(A=A.toLowerCase(),j=j?j.toLowerCase():null,C=C.toLowerCase()),j&&k&&(j=qi(j,k)||j);const D=C!=="/"&&C.endsWith("/")?C.length-1:C.length;let O=A===C||!s&&A.startsWith(C)&&A.charAt(D)==="/",P=j!=null&&(j===C||!s&&j.startsWith(C)&&j.charAt(C.length)==="/"),N={isActive:O,isPending:P,isTransitioning:T},R=O?t:void 0,G;typeof a=="function"?G=a(N):G=[a,O?"active":null,P?"pending":null,T?"transitioning":null].filter(Boolean).join(" ");let F=typeof l=="function"?l(N):l;return E.createElement(ng,{...h,"aria-current":R,className:G,ref:m,style:F,to:u,viewTransition:f},typeof d=="function"?d(N):d)});Qn.displayName="NavLink";var Vk=E.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:a,replace:s,state:l,method:u=hu,action:f,onSubmit:d,relative:h,preventScrollReset:m,viewTransition:g,defaultShouldRevalidate:v,...x},w)=>{let{useTransitions:k}=E.useContext(wn),T=$k(),C=Hk(f,{relative:h}),A=u.toLowerCase()==="get"?"get":"post",j=typeof f=="string"&&Km.test(f),D=O=>{if(d&&d(O),O.defaultPrevented)return;O.preventDefault();let P=O.nativeEvent.submitter,N=(P==null?void 0:P.getAttribute("formmethod"))||u,R=()=>T(P||O.currentTarget,{fetcherKey:t,method:N,navigate:n,replace:s,state:l,relative:h,preventScrollReset:m,viewTransition:g,defaultShouldRevalidate:v});k&&n!==!1?E.startTransition(()=>R()):R()};return E.createElement("form",{ref:w,method:A,action:C,onSubmit:a?d:D,...x,"data-discover":!j&&e==="render"?"true":void 0})});Vk.displayName="Form";function Pk(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Z4(e){let t=E.useContext(zs);return st(t,Pk(e)),t}function _k(e,{target:t,replace:n,mask:a,state:s,preventScrollReset:l,relative:u,viewTransition:f,defaultShouldRevalidate:d,useTransitions:h}={}){let m=G4(),g=Sn(),v=Cl(e,{relative:u});return E.useCallback(x=>{if(gk(x,t)){x.preventDefault();let w=n!==void 0?n:dl(g)===dl(v),k=()=>m(e,{replace:w,mask:a,state:s,preventScrollReset:l,relative:u,viewTransition:f,defaultShouldRevalidate:d});h?E.startTransition(()=>k()):k()}},[g,m,v,n,a,s,t,e,l,u,f,d,h])}var Bk=0,Ik=()=>`__${String(++Bk)}__`;function $k(){let{router:e}=Z4("useSubmit"),{basename:t}=E.useContext(wn),n=ak(),a=e.fetch,s=e.navigate;return E.useCallback(async(l,u={})=>{let{action:f,method:d,encType:h,formData:m,body:g}=vk(l,t);if(u.navigate===!1){let v=u.fetcherKey||Ik();await a(v,n,u.action||f,{defaultShouldRevalidate:u.defaultShouldRevalidate,preventScrollReset:u.preventScrollReset,formData:m,body:g,formMethod:u.method||d,formEncType:u.encType||h,flushSync:u.flushSync})}else await s(u.action||f,{defaultShouldRevalidate:u.defaultShouldRevalidate,preventScrollReset:u.preventScrollReset,formData:m,body:g,formMethod:u.method||d,formEncType:u.encType||h,replace:u.replace,state:u.state,fromRouteId:n,flushSync:u.flushSync,viewTransition:u.viewTransition})},[a,s,t,n])}function Hk(e,{relative:t}={}){let{basename:n}=E.useContext(wn),a=E.useContext(ti);st(a,"useFormAction must be used inside a RouteContext");let[s]=a.matches.slice(-1),l={...Cl(e||".",{relative:t})},u=Sn();if(e==null){l.search=u.search;let f=new URLSearchParams(l.search),d=f.getAll("index");if(d.some(m=>m==="")){f.delete("index"),d.filter(g=>g).forEach(g=>f.append("index",g));let m=f.toString();l.search=m?`?${m}`:""}}return(!e||e===".")&&s.route.index&&(l.search=l.search?l.search.replace(/^\?/,"?index&"):"?index"),n!=="/"&&(l.pathname=l.pathname==="/"?n:Kn([n,l.pathname])),dl(l)}function Uk(e,{relative:t}={}){let n=E.useContext(H4);st(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:a}=Z4("useViewTransitionState"),s=Cl(e,{relative:t});if(!n.isTransitioning)return!1;let l=qi(n.currentLocation.pathname,a)||n.currentLocation.pathname,u=qi(n.nextLocation.pathname,a)||n.nextLocation.pathname;return Lu(s.pathname,u)!=null||Lu(s.pathname,l)!=null}var Yp=O4();function Fk(e){if(e.sheet)return e.sheet;for(var t=0;t<document.styleSheets.length;t++)if(document.styleSheets[t].ownerNode===e)return document.styleSheets[t]}function qk(e){var t=document.createElement("style");return t.setAttribute("data-emotion",e.key),e.nonce!==void 0&&t.setAttribute("nonce",e.nonce),t.appendChild(document.createTextNode("")),t.setAttribute("data-s",""),t}var Gk=function(){function e(n){var a=this;this._insertTag=function(s){var l;a.tags.length===0?a.insertionPoint?l=a.insertionPoint.nextSibling:a.prepend?l=a.container.firstChild:l=a.before:l=a.tags[a.tags.length-1].nextSibling,a.container.insertBefore(s,l),a.tags.push(s)},this.isSpeedy=n.speedy===void 0?!0:n.speedy,this.tags=[],this.ctr=0,this.nonce=n.nonce,this.key=n.key,this.container=n.container,this.prepend=n.prepend,this.insertionPoint=n.insertionPoint,this.before=null}var t=e.prototype;return t.hydrate=function(a){a.forEach(this._insertTag)},t.insert=function(a){this.ctr%(this.isSpeedy?65e3:1)===0&&this._insertTag(qk(this));var s=this.tags[this.tags.length-1];if(this.isSpeedy){var l=Fk(s);try{l.insertRule(a,l.cssRules.length)}catch{}}else s.appendChild(document.createTextNode(a));this.ctr++},t.flush=function(){this.tags.forEach(function(a){var s;return(s=a.parentNode)==null?void 0:s.removeChild(a)}),this.tags=[],this.ctr=0},e}(),Yt="-ms-",Nu="-moz-",Ie="-webkit-",Q4="comm",ig="rule",ag="decl",Wk="@import",J4="@keyframes",Kk="@layer",Yk=Math.abs,ld=String.fromCharCode,Xk=Object.assign;function Zk(e,t){return Ut(e,0)^45?(((t<<2^Ut(e,0))<<2^Ut(e,1))<<2^Ut(e,2))<<2^Ut(e,3):0}function e5(e){return e.trim()}function Qk(e,t){return(e=t.exec(e))?e[0]:e}function He(e,t,n){return e.replace(t,n)}function Xp(e,t){return e.indexOf(t)}function Ut(e,t){return e.charCodeAt(t)|0}function fl(e,t,n){return e.slice(t,n)}function di(e){return e.length}function rg(e){return e.length}function Qc(e,t){return t.push(e),e}function Jk(e,t){return e.map(t).join("")}var cd=1,Ss=1,t5=0,dn=0,St=0,Ls="";function ud(e,t,n,a,s,l,u){return{value:e,root:t,parent:n,type:a,props:s,children:l,line:cd,column:Ss,length:u,return:""}}function $o(e,t){return Xk(ud("",null,null,"",null,null,0),e,{length:-e.length},t)}function e7(){return St}function t7(){return St=dn>0?Ut(Ls,--dn):0,Ss--,St===10&&(Ss=1,cd--),St}function xn(){return St=dn<t5?Ut(Ls,dn++):0,Ss++,St===10&&(Ss=1,cd++),St}function gi(){return Ut(Ls,dn)}function mu(){return dn}function Ml(e,t){return fl(Ls,e,t)}function hl(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function n5(e){return cd=Ss=1,t5=di(Ls=e),dn=0,[]}function i5(e){return Ls="",e}function gu(e){return e5(Ml(dn-1,Zp(e===91?e+2:e===40?e+1:e)))}function n7(e){for(;(St=gi())&&St<33;)xn();return hl(e)>2||hl(St)>3?"":" "}function i7(e,t){for(;--t&&xn()&&!(St<48||St>102||St>57&&St<65||St>70&&St<97););return Ml(e,mu()+(t<6&&gi()==32&&xn()==32))}function Zp(e){for(;xn();)switch(St){case e:return dn;case 34:case 39:e!==34&&e!==39&&Zp(St);break;case 40:e===41&&Zp(e);break;case 92:xn();break}return dn}function a7(e,t){for(;xn()&&e+St!==57;)if(e+St===84&&gi()===47)break;return"/*"+Ml(t,dn-1)+"*"+ld(e===47?e:xn())}function r7(e){for(;!hl(gi());)xn();return Ml(e,dn)}function s7(e){return i5(bu("",null,null,null,[""],e=n5(e),0,[0],e))}function bu(e,t,n,a,s,l,u,f,d){for(var h=0,m=0,g=u,v=0,x=0,w=0,k=1,T=1,C=1,A=0,j="",D=s,O=l,P=a,N=j;T;)switch(w=A,A=xn()){case 40:if(w!=108&&Ut(N,g-1)==58){Xp(N+=He(gu(A),"&","&\f"),"&\f")!=-1&&(C=-1);break}case 34:case 39:case 91:N+=gu(A);break;case 9:case 10:case 13:case 32:N+=n7(w);break;case 92:N+=i7(mu()-1,7);continue;case 47:switch(gi()){case 42:case 47:Qc(o7(a7(xn(),mu()),t,n),d);break;default:N+="/"}break;case 123*k:f[h++]=di(N)*C;case 125*k:case 59:case 0:switch(A){case 0:case 125:T=0;case 59+m:C==-1&&(N=He(N,/\f/g,"")),x>0&&di(N)-g&&Qc(x>32?by(N+";",a,n,g-1):by(He(N," ","")+";",a,n,g-2),d);break;case 59:N+=";";default:if(Qc(P=gy(N,t,n,h,m,s,f,j,D=[],O=[],g),l),A===123)if(m===0)bu(N,t,P,P,D,l,g,f,O);else switch(v===99&&Ut(N,3)===110?100:v){case 100:case 108:case 109:case 115:bu(e,P,P,a&&Qc(gy(e,P,P,0,0,s,f,j,s,D=[],g),O),s,O,g,f,a?D:O);break;default:bu(N,P,P,P,[""],O,0,f,O)}}h=m=x=0,k=C=1,j=N="",g=u;break;case 58:g=1+di(N),x=w;default:if(k<1){if(A==123)--k;else if(A==125&&k++==0&&t7()==125)continue}switch(N+=ld(A),A*k){case 38:C=m>0?1:(N+="\f",-1);break;case 44:f[h++]=(di(N)-1)*C,C=1;break;case 64:gi()===45&&(N+=gu(xn())),v=gi(),m=g=di(j=N+=r7(mu())),A++;break;case 45:w===45&&di(N)==2&&(k=0)}}return l}function gy(e,t,n,a,s,l,u,f,d,h,m){for(var g=s-1,v=s===0?l:[""],x=rg(v),w=0,k=0,T=0;w<a;++w)for(var C=0,A=fl(e,g+1,g=Yk(k=u[w])),j=e;C<x;++C)(j=e5(k>0?v[C]+" "+A:He(A,/&\f/g,v[C])))&&(d[T++]=j);return ud(e,t,n,s===0?ig:f,d,h,m)}function o7(e,t,n){return ud(e,t,n,Q4,ld(e7()),fl(e,2,-2),0)}function by(e,t,n,a){return ud(e,t,n,ag,fl(e,0,a),fl(e,a+1,-1),a)}function vs(e,t){for(var n="",a=rg(e),s=0;s<a;s++)n+=t(e[s],s,e,t)||"";return n}function l7(e,t,n,a){switch(e.type){case Kk:if(e.children.length)break;case Wk:case ag:return e.return=e.return||e.value;case Q4:return"";case J4:return e.return=e.value+"{"+vs(e.children,a)+"}";case ig:e.value=e.props.join(",")}return di(n=vs(e.children,a))?e.return=e.value+"{"+n+"}":""}function c7(e){var t=rg(e);return function(n,a,s,l){for(var u="",f=0;f<t;f++)u+=e[f](n,a,s,l)||"";return u}}function u7(e){return function(t){t.root||(t=t.return)&&e(t)}}function d7(e){var t=Object.create(null);return function(n){return t[n]===void 0&&(t[n]=e(n)),t[n]}}var f7=function(t,n,a){for(var s=0,l=0;s=l,l=gi(),s===38&&l===12&&(n[a]=1),!hl(l);)xn();return Ml(t,dn)},h7=function(t,n){var a=-1,s=44;do switch(hl(s)){case 0:s===38&&gi()===12&&(n[a]=1),t[a]+=f7(dn-1,n,a);break;case 2:t[a]+=gu(s);break;case 4:if(s===44){t[++a]=gi()===58?"&\f":"",n[a]=t[a].length;break}default:t[a]+=ld(s)}while(s=xn());return t},p7=function(t,n){return i5(h7(n5(t),n))},yy=new WeakMap,m7=function(t){if(!(t.type!=="rule"||!t.parent||t.length<1)){for(var n=t.value,a=t.parent,s=t.column===a.column&&t.line===a.line;a.type!=="rule";)if(a=a.parent,!a)return;if(!(t.props.length===1&&n.charCodeAt(0)!==58&&!yy.get(a))&&!s){yy.set(t,!0);for(var l=[],u=p7(n,l),f=a.props,d=0,h=0;d<u.length;d++)for(var m=0;m<f.length;m++,h++)t.props[h]=l[d]?u[d].replace(/&\f/g,f[m]):f[m]+" "+u[d]}}},g7=function(t){if(t.type==="decl"){var n=t.value;n.charCodeAt(0)===108&&n.charCodeAt(2)===98&&(t.return="",t.value="")}};function a5(e,t){switch(Zk(e,t)){case 5103:return Ie+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return Ie+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Ie+e+Nu+e+Yt+e+e;case 6828:case 4268:return Ie+e+Yt+e+e;case 6165:return Ie+e+Yt+"flex-"+e+e;case 5187:return Ie+e+He(e,/(\w+).+(:[^]+)/,Ie+"box-$1$2"+Yt+"flex-$1$2")+e;case 5443:return Ie+e+Yt+"flex-item-"+He(e,/flex-|-self/,"")+e;case 4675:return Ie+e+Yt+"flex-line-pack"+He(e,/align-content|flex-|-self/,"")+e;case 5548:return Ie+e+Yt+He(e,"shrink","negative")+e;case 5292:return Ie+e+Yt+He(e,"basis","preferred-size")+e;case 6060:return Ie+"box-"+He(e,"-grow","")+Ie+e+Yt+He(e,"grow","positive")+e;case 4554:return Ie+He(e,/([^-])(transform)/g,"$1"+Ie+"$2")+e;case 6187:return He(He(He(e,/(zoom-|grab)/,Ie+"$1"),/(image-set)/,Ie+"$1"),e,"")+e;case 5495:case 3959:return He(e,/(image-set\([^]*)/,Ie+"$1$`$1");case 4968:return He(He(e,/(.+:)(flex-)?(.*)/,Ie+"box-pack:$3"+Yt+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+Ie+e+e;case 4095:case 3583:case 4068:case 2532:return He(e,/(.+)-inline(.+)/,Ie+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(di(e)-1-t>6)switch(Ut(e,t+1)){case 109:if(Ut(e,t+4)!==45)break;case 102:return He(e,/(.+:)(.+)-([^]+)/,"$1"+Ie+"$2-$3$1"+Nu+(Ut(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~Xp(e,"stretch")?a5(He(e,"stretch","fill-available"),t)+e:e}break;case 4949:if(Ut(e,t+1)!==115)break;case 6444:switch(Ut(e,di(e)-3-(~Xp(e,"!important")&&10))){case 107:return He(e,":",":"+Ie)+e;case 101:return He(e,/(.+:)([^;!]+)(;|!.+)?/,"$1"+Ie+(Ut(e,14)===45?"inline-":"")+"box$3$1"+Ie+"$2$3$1"+Yt+"$2box$3")+e}break;case 5936:switch(Ut(e,t+11)){case 114:return Ie+e+Yt+He(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return Ie+e+Yt+He(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return Ie+e+Yt+He(e,/[svh]\w+-[tblr]{2}/,"lr")+e}return Ie+e+Yt+e+e}return e}var b7=function(t,n,a,s){if(t.length>-1&&!t.return)switch(t.type){case ag:t.return=a5(t.value,t.length);break;case J4:return vs([$o(t,{value:He(t.value,"@","@"+Ie)})],s);case ig:if(t.length)return Jk(t.props,function(l){switch(Qk(l,/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":return vs([$o(t,{props:[He(l,/:(read-\w+)/,":"+Nu+"$1")]})],s);case"::placeholder":return vs([$o(t,{props:[He(l,/:(plac\w+)/,":"+Ie+"input-$1")]}),$o(t,{props:[He(l,/:(plac\w+)/,":"+Nu+"$1")]}),$o(t,{props:[He(l,/:(plac\w+)/,Yt+"input-$1")]})],s)}return""})}},y7=[b7],v7=function(t){var n=t.key;if(n==="css"){var a=document.querySelectorAll("style[data-emotion]:not([data-s])");Array.prototype.forEach.call(a,function(k){var T=k.getAttribute("data-emotion");T.indexOf(" ")!==-1&&(document.head.appendChild(k),k.setAttribute("data-s",""))})}var s=t.stylisPlugins||y7,l={},u,f=[];u=t.container||document.head,Array.prototype.forEach.call(document.querySelectorAll('style[data-emotion^="'+n+' "]'),function(k){for(var T=k.getAttribute("data-emotion").split(" "),C=1;C<T.length;C++)l[T[C]]=!0;f.push(k)});var d,h=[m7,g7];{var m,g=[l7,u7(function(k){m.insert(k)})],v=c7(h.concat(s,g)),x=function(T){return vs(s7(T),v)};d=function(T,C,A,j){m=A,x(T?T+"{"+C.styles+"}":C.styles),j&&(w.inserted[C.name]=!0)}}var w={key:n,sheet:new Gk({key:n,container:u,nonce:t.nonce,speedy:t.speedy,prepend:t.prepend,insertionPoint:t.insertionPoint}),nonce:t.nonce,inserted:l,registered:{},insert:d};return w.sheet.hydrate(f),w},Zh={exports:{}},Ue={};/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vy;function x7(){if(vy)return Ue;vy=1;var e=typeof Symbol=="function"&&Symbol.for,t=e?Symbol.for("react.element"):60103,n=e?Symbol.for("react.portal"):60106,a=e?Symbol.for("react.fragment"):60107,s=e?Symbol.for("react.strict_mode"):60108,l=e?Symbol.for("react.profiler"):60114,u=e?Symbol.for("react.provider"):60109,f=e?Symbol.for("react.context"):60110,d=e?Symbol.for("react.async_mode"):60111,h=e?Symbol.for("react.concurrent_mode"):60111,m=e?Symbol.for("react.forward_ref"):60112,g=e?Symbol.for("react.suspense"):60113,v=e?Symbol.for("react.suspense_list"):60120,x=e?Symbol.for("react.memo"):60115,w=e?Symbol.for("react.lazy"):60116,k=e?Symbol.for("react.block"):60121,T=e?Symbol.for("react.fundamental"):60117,C=e?Symbol.for("react.responder"):60118,A=e?Symbol.for("react.scope"):60119;function j(O){if(typeof O=="object"&&O!==null){var P=O.$$typeof;switch(P){case t:switch(O=O.type,O){case d:case h:case a:case l:case s:case g:return O;default:switch(O=O&&O.$$typeof,O){case f:case m:case w:case x:case u:return O;default:return P}}case n:return P}}}function D(O){return j(O)===h}return Ue.AsyncMode=d,Ue.ConcurrentMode=h,Ue.ContextConsumer=f,Ue.ContextProvider=u,Ue.Element=t,Ue.ForwardRef=m,Ue.Fragment=a,Ue.Lazy=w,Ue.Memo=x,Ue.Portal=n,Ue.Profiler=l,Ue.StrictMode=s,Ue.Suspense=g,Ue.isAsyncMode=function(O){return D(O)||j(O)===d},Ue.isConcurrentMode=D,Ue.isContextConsumer=function(O){return j(O)===f},Ue.isContextProvider=function(O){return j(O)===u},Ue.isElement=function(O){return typeof O=="object"&&O!==null&&O.$$typeof===t},Ue.isForwardRef=function(O){return j(O)===m},Ue.isFragment=function(O){return j(O)===a},Ue.isLazy=function(O){return j(O)===w},Ue.isMemo=function(O){return j(O)===x},Ue.isPortal=function(O){return j(O)===n},Ue.isProfiler=function(O){return j(O)===l},Ue.isStrictMode=function(O){return j(O)===s},Ue.isSuspense=function(O){return j(O)===g},Ue.isValidElementType=function(O){return typeof O=="string"||typeof O=="function"||O===a||O===h||O===l||O===s||O===g||O===v||typeof O=="object"&&O!==null&&(O.$$typeof===w||O.$$typeof===x||O.$$typeof===u||O.$$typeof===f||O.$$typeof===m||O.$$typeof===T||O.$$typeof===C||O.$$typeof===A||O.$$typeof===k)},Ue.typeOf=j,Ue}var xy;function w7(){return xy||(xy=1,Zh.exports=x7()),Zh.exports}var Qh,wy;function S7(){if(wy)return Qh;wy=1;var e=w7(),t={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},n={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},a={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},s={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},l={};l[e.ForwardRef]=a,l[e.Memo]=s;function u(w){return e.isMemo(w)?s:l[w.$$typeof]||t}var f=Object.defineProperty,d=Object.getOwnPropertyNames,h=Object.getOwnPropertySymbols,m=Object.getOwnPropertyDescriptor,g=Object.getPrototypeOf,v=Object.prototype;function x(w,k,T){if(typeof k!="string"){if(v){var C=g(k);C&&C!==v&&x(w,C,T)}var A=d(k);h&&(A=A.concat(h(k)));for(var j=u(w),D=u(k),O=0;O<A.length;++O){var P=A[O];if(!n[P]&&!(T&&T[P])&&!(D&&D[P])&&!(j&&j[P])){var N=m(k,P);try{f(w,P,N)}catch{}}}}return w}return Qh=x,Qh}S7();var k7=!0;function E7(e,t,n){var a="";return n.split(" ").forEach(function(s){e[s]!==void 0?t.push(e[s]+";"):s&&(a+=s+" ")}),a}var r5=function(t,n,a){var s=t.key+"-"+n.name;(a===!1||k7===!1)&&t.registered[s]===void 0&&(t.registered[s]=n.styles)},s5=function(t,n,a){r5(t,n,a);var s=t.key+"-"+n.name;if(t.inserted[n.name]===void 0){var l=n;do t.insert(n===l?"."+s:"",l,t.sheet,!0),l=l.next;while(l!==void 0)}};function T7(e){for(var t=0,n,a=0,s=e.length;s>=4;++a,s-=4)n=e.charCodeAt(a)&255|(e.charCodeAt(++a)&255)<<8|(e.charCodeAt(++a)&255)<<16|(e.charCodeAt(++a)&255)<<24,n=(n&65535)*1540483477+((n>>>16)*59797<<16),n^=n>>>24,t=(n&65535)*1540483477+((n>>>16)*59797<<16)^(t&65535)*1540483477+((t>>>16)*59797<<16);switch(s){case 3:t^=(e.charCodeAt(a+2)&255)<<16;case 2:t^=(e.charCodeAt(a+1)&255)<<8;case 1:t^=e.charCodeAt(a)&255,t=(t&65535)*1540483477+((t>>>16)*59797<<16)}return t^=t>>>13,t=(t&65535)*1540483477+((t>>>16)*59797<<16),((t^t>>>15)>>>0).toString(36)}var A7={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},C7=/[A-Z]|^ms/g,M7=/_EMO_([^_]+?)_([^]*?)_EMO_/g,o5=function(t){return t.charCodeAt(1)===45},Sy=function(t){return t!=null&&typeof t!="boolean"},Jh=d7(function(e){return o5(e)?e:e.replace(C7,"-$&").toLowerCase()}),ky=function(t,n){switch(t){case"animation":case"animationName":if(typeof n=="string")return n.replace(M7,function(a,s,l){return fi={name:s,styles:l,next:fi},s})}return A7[t]!==1&&!o5(t)&&typeof n=="number"&&n!==0?n+"px":n};function pl(e,t,n){if(n==null)return"";var a=n;if(a.__emotion_styles!==void 0)return a;switch(typeof n){case"boolean":return"";case"object":{var s=n;if(s.anim===1)return fi={name:s.name,styles:s.styles,next:fi},s.name;var l=n;if(l.styles!==void 0){var u=l.next;if(u!==void 0)for(;u!==void 0;)fi={name:u.name,styles:u.styles,next:fi},u=u.next;var f=l.styles+";";return f}return j7(e,t,n)}case"function":{if(e!==void 0){var d=fi,h=n(e);return fi=d,pl(e,t,h)}break}}var m=n;return m}function j7(e,t,n){var a="";if(Array.isArray(n))for(var s=0;s<n.length;s++)a+=pl(e,t,n[s])+";";else for(var l in n){var u=n[l];if(typeof u!="object"){var f=u;Sy(f)&&(a+=Jh(l)+":"+ky(l,f)+";")}else if(Array.isArray(u)&&typeof u[0]=="string"&&t==null)for(var d=0;d<u.length;d++)Sy(u[d])&&(a+=Jh(l)+":"+ky(l,u[d])+";");else{var h=pl(e,t,u);switch(l){case"animation":case"animationName":{a+=Jh(l)+":"+h+";";break}default:a+=l+"{"+h+"}"}}}return a}var Ey=/label:\s*([^\s;{]+)\s*(;|$)/g,fi;function sg(e,t,n){if(e.length===1&&typeof e[0]=="object"&&e[0]!==null&&e[0].styles!==void 0)return e[0];var a=!0,s="";fi=void 0;var l=e[0];if(l==null||l.raw===void 0)a=!1,s+=pl(n,t,l);else{var u=l;s+=u[0]}for(var f=1;f<e.length;f++)if(s+=pl(n,t,e[f]),a){var d=l;s+=d[f]}Ey.lastIndex=0;for(var h="",m;(m=Ey.exec(s))!==null;)h+="-"+m[1];var g=T7(s)+h;return{name:g,styles:s,next:fi}}var O7=function(t){return t()},l5=ly.useInsertionEffect?ly.useInsertionEffect:!1,z7=l5||O7,Ty=l5||E.useLayoutEffect,c5=E.createContext(typeof HTMLElement<"u"?v7({key:"css"}):null);c5.Provider;var u5=function(t){return E.forwardRef(function(n,a){var s=E.useContext(c5);return t(n,s,a)})},d5=E.createContext({}),og={}.hasOwnProperty,Qp="__EMOTION_TYPE_PLEASE_DO_NOT_USE__",R7=function(t,n){var a={};for(var s in n)og.call(n,s)&&(a[s]=n[s]);return a[Qp]=t,a},L7=function(t){var n=t.cache,a=t.serialized,s=t.isStringTag;return r5(n,a,s),z7(function(){return s5(n,a,s)}),null},D7=u5(function(e,t,n){var a=e.css;typeof a=="string"&&t.registered[a]!==void 0&&(a=t.registered[a]);var s=e[Qp],l=[a],u="";typeof e.className=="string"?u=E7(t.registered,l,e.className):e.className!=null&&(u=e.className+" ");var f=sg(l,void 0,E.useContext(d5));u+=t.key+"-"+f.name;var d={};for(var h in e)og.call(e,h)&&h!=="css"&&h!==Qp&&(d[h]=e[h]);return d.className=u,n&&(d.ref=n),E.createElement(E.Fragment,null,E.createElement(L7,{cache:t,serialized:f,isStringTag:typeof s=="string"}),E.createElement(s,d))}),N7=D7,Ay=function(t,n){var a=arguments;if(n==null||!og.call(n,"css"))return E.createElement.apply(void 0,a);var s=a.length,l=new Array(s);l[0]=N7,l[1]=R7(t,n);for(var u=2;u<s;u++)l[u]=a[u];return E.createElement.apply(null,l)};(function(e){var t;t||(t=e.JSX||(e.JSX={}))})(Ay||(Ay={}));var V7=u5(function(e,t){var n=e.styles,a=sg([n],void 0,E.useContext(d5)),s=E.useRef();return Ty(function(){var l=t.key+"-global",u=new t.sheet.constructor({key:l,nonce:t.sheet.nonce,container:t.sheet.container,speedy:t.sheet.isSpeedy}),f=!1,d=document.querySelector('style[data-emotion="'+l+" "+a.name+'"]');return t.sheet.tags.length&&(u.before=t.sheet.tags[0]),d!==null&&(f=!0,d.setAttribute("data-emotion",l),u.hydrate([d])),s.current=[u,f],function(){u.flush()}},[t]),Ty(function(){var l=s.current,u=l[0],f=l[1];if(f){l[1]=!1;return}if(a.next!==void 0&&s5(t,a.next,!0),u.tags.length){var d=u.tags[u.tags.length-1].nextElementSibling;u.before=d,u.flush()}t.insert("",a,u,!1)},[t,a.name]),null});function P7(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return sg(t)}const _7="/assets/BCrLS6HJ.ttf",B7="/assets/C6X8vKEc.ttf",I7="/assets/D2CONTwO.ttf",$7="/assets/BPx6xqqj.ttf",H7=P7`
  /* ========== FONTS ========== */
  @font-face {
    font-family: "Geist";
    src: url(${_7}) format("truetype");
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: "Geist";
    src: url(${B7}) format("truetype");
    font-weight: 500;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: "Bebas Neue";
    src: url(${I7}) format("truetype");
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: "Inter";
    src: url(${$7}) format("truetype");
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
`,U7="modulepreload",F7=function(e){return"/"+e},Cy={},gt=function(t,n,a){let s=Promise.resolve();if(n&&n.length>0){let u=function(h){return Promise.all(h.map(m=>Promise.resolve(m).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};document.getElementsByTagName("link");const f=document.querySelector("meta[property=csp-nonce]"),d=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));s=u(n.map(h=>{if(h=F7(h),h in Cy)return;Cy[h]=!0;const m=h.endsWith(".css"),g=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${g}`))return;const v=document.createElement("link");if(v.rel=m?"stylesheet":U7,m||(v.as="script"),v.crossOrigin="",v.href=h,d&&v.setAttribute("nonce",d),document.head.appendChild(v),m)return new Promise((x,w)=>{v.addEventListener("load",x),v.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${h}`)))})}))}function l(u){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=u,window.dispatchEvent(f),!f.defaultPrevented)throw u}return s.then(u=>{for(const f of u||[])f.status==="rejected"&&l(f.reason);return t().catch(l)})},lg=E.createContext({});function ja(e){const t=E.useRef(null);return t.current===null&&(t.current=e()),t.current}const q7=typeof window<"u",jl=q7?E.useLayoutEffect:E.useEffect,dd=E.createContext(null);function cg(e,t){e.indexOf(t)===-1&&e.push(t)}function ks(e,t){const n=e.indexOf(t);n>-1&&e.splice(n,1)}const Jn=(e,t,n)=>n>t?t:n<e?e:n;let fd=()=>{};const Oa={},f5=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),h5=e=>typeof e=="object"&&e!==null,p5=e=>/^0[^.\s]+$/u.test(e);function m5(e){let t;return()=>(t===void 0&&(t=e()),t)}const ln=e=>e,Ol=(...e)=>e.reduce((t,n)=>a=>n(t(a))),hr=(e,t,n)=>{const a=t-e;return a?(n-e)/a:1};class ug{constructor(){this.subscriptions=[]}add(t){return cg(this.subscriptions,t),()=>ks(this.subscriptions,t)}notify(t,n,a){const s=this.subscriptions.length;if(s)if(s===1)this.subscriptions[0](t,n,a);else for(let l=0;l<s;l++){const u=this.subscriptions[l];u&&u(t,n,a)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const cn=e=>e*1e3,Dn=e=>e/1e3,dg=(e,t)=>t?e*(1e3/t):0,G7=(e,t,n)=>{const a=t-e;return((n-e)%a+a)%a+e},g5=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e,W7=1e-7,K7=12;function Y7(e,t,n,a,s){let l,u,f=0;do u=t+(n-t)/2,l=g5(u,a,s)-e,l>0?n=u:t=u;while(Math.abs(l)>W7&&++f<K7);return u}function zl(e,t,n,a){if(e===t&&n===a)return ln;const s=l=>Y7(l,0,1,e,n);return l=>l===0||l===1?l:g5(s(l),t,a)}const b5=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,fg=e=>t=>1-e(1-t),hd=zl(.33,1.53,.69,.99),hg=fg(hd),y5=b5(hg),v5=e=>e>=1?1:(e*=2)<1?.5*hg(e):.5*(2-Math.pow(2,-10*(e-1))),pg=e=>1-Math.sin(Math.acos(e)),x5=fg(pg),w5=b5(pg),X7=zl(.42,0,1,1),Wi=zl(0,0,.58,1),mg=zl(.42,0,.58,1),S5=e=>Array.isArray(e)&&typeof e[0]!="number";function k5(e,t){return S5(e)?e[G7(0,e.length,t)]:e}const E5=e=>Array.isArray(e)&&typeof e[0]=="number",Z7={linear:ln,easeIn:X7,easeInOut:mg,easeOut:Wi,circIn:pg,circInOut:w5,circOut:x5,backIn:hg,backInOut:y5,backOut:hd,anticipate:v5},Q7=e=>typeof e=="string",My=e=>{if(E5(e)){fd(e.length===4);const[t,n,a,s]=e;return zl(t,n,a,s)}else if(Q7(e))return Z7[e];return e},Jc=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function J7(e){let t=new Set,n=new Set,a=!1,s=!1;const l=new WeakSet;let u={delta:0,timestamp:0,isProcessing:!1};function f(h){l.has(h)&&(d.schedule(h),e()),h(u)}const d={schedule:(h,m=!1,g=!1)=>{const x=g&&a?t:n;return m&&l.add(h),x.add(h),h},cancel:h=>{n.delete(h),l.delete(h)},process:h=>{if(u=h,a){s=!0;return}a=!0;const m=t;t=n,n=m,t.forEach(f),t.clear(),a=!1,s&&(s=!1,d.process(h))}};return d}const eE=40;function T5(e,t){let n=!1,a=!0;const s={delta:0,timestamp:0,isProcessing:!1},l=()=>n=!0,u=Jc.reduce((j,D)=>(j[D]=J7(l),j),{}),{setup:f,read:d,resolveKeyframes:h,preUpdate:m,update:g,preRender:v,render:x,postRender:w}=u,k=()=>{const j=Oa.useManualTiming,D=j?s.timestamp:performance.now();n=!1,j||(s.delta=a?1e3/60:Math.max(Math.min(D-s.timestamp,eE),1)),s.timestamp=D,s.isProcessing=!0,f.process(s),d.process(s),h.process(s),m.process(s),g.process(s),v.process(s),x.process(s),w.process(s),s.isProcessing=!1,n&&t&&(a=!1,e(k))},T=()=>{n=!0,a=!0,s.isProcessing||e(k)};return{schedule:Jc.reduce((j,D)=>{const O=u[D];return j[D]=(P,N=!1,R=!1)=>(n||T(),O.schedule(P,N,R)),j},{}),cancel:j=>{for(let D=0;D<Jc.length;D++)u[Jc[D]].cancel(j)},state:s,steps:u}}const{schedule:Ve,cancel:Vn,state:Vt,steps:ep}=T5(typeof requestAnimationFrame<"u"?requestAnimationFrame:ln,!0);let yu;function tE(){yu=void 0}const en={now:()=>(yu===void 0&&en.set(Vt.isProcessing||Oa.useManualTiming?Vt.timestamp:performance.now()),yu),set:e=>{yu=e,queueMicrotask(tE)}},A5=e=>t=>typeof t=="string"&&t.startsWith(e),C5=A5("--"),nE=A5("var(--"),gg=e=>nE(e)?iE.test(e.split("/*")[0].trim()):!1,iE=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function jy(e){return typeof e!="string"?!1:e.split("/*")[0].includes("var(--")}const Ds={test:e=>typeof e=="number",parse:parseFloat,transform:e=>e},ml={...Ds,transform:e=>Jn(0,1,e)},eu={...Ds,default:1},el=e=>Math.round(e*1e5)/1e5,bg=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function aE(e){return e==null}const rE=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,yg=(e,t)=>n=>!!(typeof n=="string"&&rE.test(n)&&n.startsWith(e)||t&&!aE(n)&&Object.prototype.hasOwnProperty.call(n,t)),M5=(e,t,n)=>a=>{if(typeof a!="string")return a;const[s,l,u,f]=a.match(bg);return{[e]:parseFloat(s),[t]:parseFloat(l),[n]:parseFloat(u),alpha:f!==void 0?parseFloat(f):1}},sE=e=>Jn(0,255,e),tp={...Ds,transform:e=>Math.round(sE(e))},sr={test:yg("rgb","red"),parse:M5("red","green","blue"),transform:({red:e,green:t,blue:n,alpha:a=1})=>"rgba("+tp.transform(e)+", "+tp.transform(t)+", "+tp.transform(n)+", "+el(ml.transform(a))+")"};function oE(e){let t="",n="",a="",s="";return e.length>5?(t=e.substring(1,3),n=e.substring(3,5),a=e.substring(5,7),s=e.substring(7,9)):(t=e.substring(1,2),n=e.substring(2,3),a=e.substring(3,4),s=e.substring(4,5),t+=t,n+=n,a+=a,s+=s),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(a,16),alpha:s?parseInt(s,16)/255:1}}const Jp={test:yg("#"),parse:oE,transform:sr.transform},Rl=e=>({test:t=>typeof t=="string"&&t.endsWith(e)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${t}${e}`}),$i=Rl("deg"),bi=Rl("%"),pe=Rl("px"),lE=Rl("vh"),cE=Rl("vw"),Oy={...bi,parse:e=>bi.parse(e)/100,transform:e=>bi.transform(e*100)},ms={test:yg("hsl","hue"),parse:M5("hue","saturation","lightness"),transform:({hue:e,saturation:t,lightness:n,alpha:a=1})=>"hsla("+Math.round(e)+", "+bi.transform(el(t))+", "+bi.transform(el(n))+", "+el(ml.transform(a))+")"},wt={test:e=>sr.test(e)||Jp.test(e)||ms.test(e),parse:e=>sr.test(e)?sr.parse(e):ms.test(e)?ms.parse(e):Jp.parse(e),transform:e=>typeof e=="string"?e:e.hasOwnProperty("red")?sr.transform(e):ms.transform(e),getAnimatableNone:e=>{const t=wt.parse(e);return t.alpha=0,wt.transform(t)}},uE=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function dE(e){var t,n;return isNaN(e)&&typeof e=="string"&&(((t=e.match(bg))==null?void 0:t.length)||0)+(((n=e.match(uE))==null?void 0:n.length)||0)>0}const j5="number",O5="color",fE="var",hE="var(",zy="${}",pE=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Es(e){const t=e.toString(),n=[],a={color:[],number:[],var:[]},s=[];let l=0;const f=t.replace(pE,d=>(wt.test(d)?(a.color.push(l),s.push(O5),n.push(wt.parse(d))):d.startsWith(hE)?(a.var.push(l),s.push(fE),n.push(d)):(a.number.push(l),s.push(j5),n.push(parseFloat(d))),++l,zy)).split(zy);return{values:n,split:f,indexes:a,types:s}}function mE(e){return Es(e).values}function z5({split:e,types:t}){const n=e.length;return a=>{let s="";for(let l=0;l<n;l++)if(s+=e[l],a[l]!==void 0){const u=t[l];u===j5?s+=el(a[l]):u===O5?s+=wt.transform(a[l]):s+=a[l]}return s}}function gE(e){return z5(Es(e))}const bE=e=>typeof e=="number"?0:wt.test(e)?wt.getAnimatableNone(e):e,yE=(e,t)=>typeof e=="number"?t!=null&&t.trim().endsWith("/")?e:0:bE(e);function vE(e){const t=Es(e);return z5(t)(t.values.map((a,s)=>yE(a,t.split[s])))}const Yn={test:dE,parse:mE,createTransformer:gE,getAnimatableNone:vE};function np(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function xE({hue:e,saturation:t,lightness:n,alpha:a}){e/=360,t/=100,n/=100;let s=0,l=0,u=0;if(!t)s=l=u=n;else{const f=n<.5?n*(1+t):n+t-n*t,d=2*n-f;s=np(d,f,e+1/3),l=np(d,f,e),u=np(d,f,e-1/3)}return{red:Math.round(s*255),green:Math.round(l*255),blue:Math.round(u*255),alpha:a}}function Vu(e,t){return n=>n>0?t:e}const Ze=(e,t,n)=>e+(t-e)*n,ip=(e,t,n)=>{const a=e*e,s=n*(t*t-a)+a;return s<0?0:Math.sqrt(s)},wE=[Jp,sr,ms],SE=e=>wE.find(t=>t.test(e));function Ry(e){const t=SE(e);if(!t)return!1;let n=t.parse(e);return t===ms&&(n=xE(n)),n}const Ly=(e,t)=>{const n=Ry(e),a=Ry(t);if(!n||!a)return Vu(e,t);const s={...n};return l=>(s.red=ip(n.red,a.red,l),s.green=ip(n.green,a.green,l),s.blue=ip(n.blue,a.blue,l),s.alpha=Ze(n.alpha,a.alpha,l),sr.transform(s))},em=new Set(["none","hidden"]);function kE(e,t){return em.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}function EE(e,t){return n=>Ze(e,t,n)}function vg(e){return typeof e=="number"?EE:typeof e=="string"?gg(e)?Vu:wt.test(e)?Ly:CE:Array.isArray(e)?R5:typeof e=="object"?wt.test(e)?Ly:TE:Vu}function R5(e,t){const n=[...e],a=n.length,s=e.map((l,u)=>vg(l)(l,t[u]));return l=>{for(let u=0;u<a;u++)n[u]=s[u](l);return n}}function TE(e,t){const n={...e,...t},a={};for(const s in n)e[s]!==void 0&&t[s]!==void 0&&(a[s]=vg(e[s])(e[s],t[s]));return s=>{for(const l in a)n[l]=a[l](s);return n}}function AE(e,t){const n=[],a={color:0,var:0,number:0};for(let s=0;s<t.values.length;s++){const l=t.types[s],u=e.indexes[l][a[l]],f=e.values[u]??0;n[s]=f,a[l]++}return n}const CE=(e,t)=>{const n=Yn.createTransformer(t),a=Es(e),s=Es(t);return a.indexes.var.length===s.indexes.var.length&&a.indexes.color.length===s.indexes.color.length&&a.indexes.number.length>=s.indexes.number.length?em.has(e)&&!s.values.length||em.has(t)&&!a.values.length?kE(e,t):Ol(R5(AE(a,s),s.values),n):Vu(e,t)};function L5(e,t,n){return typeof e=="number"&&typeof t=="number"&&typeof n=="number"?Ze(e,t,n):vg(e)(e,t)}const ME=e=>{const t=({timestamp:n})=>e(n);return{start:(n=!0)=>Ve.update(t,n),stop:()=>Vn(t),now:()=>Vt.isProcessing?Vt.timestamp:en.now()}},D5=(e,t,n=10)=>{let a="";const s=Math.max(Math.round(t/n),2);for(let l=0;l<s;l++)a+=Math.round(e(l/(s-1))*1e4)/1e4+", ";return`linear(${a.substring(0,a.length-2)})`},Pu=2e4;function xg(e){let t=0;const n=50;let a=e.next(t);for(;!a.done&&t<Pu;)t+=n,a=e.next(t);return t>=Pu?1/0:t}function N5(e,t=100,n){const a=n({...e,keyframes:[0,t]}),s=Math.min(xg(a),Pu);return{type:"keyframes",ease:l=>a.next(s*l).value/t,duration:Dn(s)}}const ft={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function tm(e,t){return e*Math.sqrt(1-t*t)}const jE=12;function OE(e,t,n){let a=n;for(let s=1;s<jE;s++)a=a-e(a)/t(a);return a}const ap=.001;function zE({duration:e=ft.duration,bounce:t=ft.bounce,velocity:n=ft.velocity,mass:a=ft.mass}){let s,l,u=1-t;u=Jn(ft.minDamping,ft.maxDamping,u),e=Jn(ft.minDuration,ft.maxDuration,Dn(e)),u<1?(s=h=>{const m=h*u,g=m*e,v=m-n,x=tm(h,u),w=Math.exp(-g);return ap-v/x*w},l=h=>{const g=h*u*e,v=g*n+n,x=Math.pow(u,2)*Math.pow(h,2)*e,w=Math.exp(-g),k=tm(Math.pow(h,2),u);return(-s(h)+ap>0?-1:1)*((v-x)*w)/k}):(s=h=>{const m=Math.exp(-h*e),g=(h-n)*e+1;return-ap+m*g},l=h=>{const m=Math.exp(-h*e),g=(n-h)*(e*e);return m*g});const f=5/e,d=OE(s,l,f);if(e=cn(e),isNaN(d))return{stiffness:ft.stiffness,damping:ft.damping,duration:e};{const h=Math.pow(d,2)*a;return{stiffness:h,damping:u*2*Math.sqrt(a*h),duration:e}}}const RE=["duration","bounce"],LE=["stiffness","damping","mass"];function Dy(e,t){return t.some(n=>e[n]!==void 0)}function DE(e){let t={velocity:ft.velocity,stiffness:ft.stiffness,damping:ft.damping,mass:ft.mass,isResolvedFromDuration:!1,...e};if(!Dy(e,LE)&&Dy(e,RE))if(t.velocity=0,e.visualDuration){const n=e.visualDuration,a=2*Math.PI/(n*1.2),s=a*a,l=2*Jn(.05,1,1-(e.bounce||0))*Math.sqrt(s);t={...t,mass:ft.mass,stiffness:s,damping:l}}else{const n=zE({...e,velocity:0});t={...t,...n,mass:ft.mass},t.isResolvedFromDuration=!0}return t}function gl(e=ft.visualDuration,t=ft.bounce){const n=typeof e!="object"?{visualDuration:e,keyframes:[0,1],bounce:t}:e;let{restSpeed:a,restDelta:s}=n;const l=n.keyframes[0],u=n.keyframes[n.keyframes.length-1],f={done:!1,value:l},{stiffness:d,damping:h,mass:m,duration:g,velocity:v,isResolvedFromDuration:x}=DE({...n,velocity:-Dn(n.velocity||0)}),w=v||0,k=h/(2*Math.sqrt(d*m)),T=u-l,C=Dn(Math.sqrt(d/m)),A=Math.abs(T)<5;a||(a=A?ft.restSpeed.granular:ft.restSpeed.default),s||(s=A?ft.restDelta.granular:ft.restDelta.default);let j,D,O,P,N,R;if(k<1)O=tm(C,k),P=(w+k*C*T)/O,j=F=>{const $=Math.exp(-k*C*F);return u-$*(P*Math.sin(O*F)+T*Math.cos(O*F))},N=k*C*P+T*O,R=k*C*T-P*O,D=F=>Math.exp(-k*C*F)*(N*Math.sin(O*F)+R*Math.cos(O*F));else if(k===1){j=$=>u-Math.exp(-C*$)*(T+(w+C*T)*$);const F=w+C*T;D=$=>Math.exp(-C*$)*(C*F*$-w)}else{const F=C*Math.sqrt(k*k-1);j=H=>{const J=Math.exp(-k*C*H),z=Math.min(F*H,300);return u-J*((w+k*C*T)*Math.sinh(z)+F*T*Math.cosh(z))/F};const $=(w+k*C*T)/F,Z=k*C*$-T*F,ee=k*C*T-$*F;D=H=>{const J=Math.exp(-k*C*H),z=Math.min(F*H,300);return J*(Z*Math.sinh(z)+ee*Math.cosh(z))}}const G={calculatedDuration:x&&g||null,velocity:F=>cn(D(F)),next:F=>{if(!x&&k<1){const Z=Math.exp(-k*C*F),ee=Math.sin(O*F),H=Math.cos(O*F),J=u-Z*(P*ee+T*H),z=cn(Z*(N*ee+R*H));return f.done=Math.abs(z)<=a&&Math.abs(u-J)<=s,f.value=f.done?u:J,f}const $=j(F);if(x)f.done=F>=g;else{const Z=cn(D(F));f.done=Math.abs(Z)<=a&&Math.abs(u-$)<=s}return f.value=f.done?u:$,f},toString:()=>{const F=Math.min(xg(G),Pu),$=D5(Z=>G.next(F*Z).value,F,30);return F+"ms "+$},toTransition:()=>{}};return G}gl.applyToOptions=e=>{const t=N5(e,100,gl);return e.ease=t.ease,e.duration=cn(t.duration),e.type="keyframes",e};const NE=5;function V5(e,t,n){const a=Math.max(t-NE,0);return dg(n-e(a),t-a)}function nm({keyframes:e,velocity:t=0,power:n=.8,timeConstant:a=325,bounceDamping:s=10,bounceStiffness:l=500,modifyTarget:u,min:f,max:d,restDelta:h=.5,restSpeed:m}){const g=e[0],v={done:!1,value:g},x=R=>f!==void 0&&R<f||d!==void 0&&R>d,w=R=>f===void 0?d:d===void 0||Math.abs(f-R)<Math.abs(d-R)?f:d;let k=n*t;const T=g+k,C=u===void 0?T:u(T);C!==T&&(k=C-g);const A=R=>-k*Math.exp(-R/a),j=R=>C+A(R),D=R=>{const G=A(R),F=j(R);v.done=Math.abs(G)<=h,v.value=v.done?C:F};let O,P;const N=R=>{x(v.value)&&(O=R,P=gl({keyframes:[v.value,w(v.value)],velocity:V5(j,R,v.value),damping:s,stiffness:l,restDelta:h,restSpeed:m}))};return N(0),{calculatedDuration:null,next:R=>{let G=!1;return!P&&O===void 0&&(G=!0,D(R),N(R)),O!==void 0&&R>=O?P.next(R-O):(!G&&D(R),v)}}}function VE(e,t,n){const a=[],s=n||Oa.mix||L5,l=e.length-1;for(let u=0;u<l;u++){let f=s(e[u],e[u+1]);if(t){const d=Array.isArray(t)?t[u]||ln:t;f=Ol(d,f)}a.push(f)}return a}function wg(e,t,{clamp:n=!0,ease:a,mixer:s}={}){const l=e.length;if(fd(l===t.length),l===1)return()=>t[0];if(l===2&&t[0]===t[1])return()=>t[1];const u=e[0]===e[1];e[0]>e[l-1]&&(e=[...e].reverse(),t=[...t].reverse());const f=VE(t,a,s),d=f.length,h=m=>{if(u&&m<e[0])return t[0];let g=0;if(d>1)for(;g<e.length-2&&!(m<e[g+1]);g++);const v=hr(e[g],e[g+1],m);return f[g](v)};return n?m=>h(Jn(e[0],e[l-1],m)):h}function P5(e,t){const n=e[e.length-1];for(let a=1;a<=t;a++){const s=hr(0,t,a);e.push(Ze(n,1,s))}}function Sg(e){const t=[0];return P5(t,e.length-1),t}function PE(e,t){return e.map(n=>n*t)}function _E(e,t){return e.map(()=>t||mg).splice(0,e.length-1)}function tl({duration:e=300,keyframes:t,times:n,ease:a="easeInOut"}){const s=S5(a)?a.map(My):My(a),l={done:!1,value:t[0]},u=PE(n&&n.length===t.length?n:Sg(t),e),f=wg(u,t,{ease:Array.isArray(s)?s:_E(t,s)});return{calculatedDuration:e,next:d=>(l.value=f(d),l.done=d>=e,l)}}const BE=e=>e!==null;function pd(e,{repeat:t,repeatType:n="loop"},a,s=1){const l=e.filter(BE),f=s<0||t&&n!=="loop"&&t%2===1?0:l.length-1;return!f||a===void 0?l[f]:a}const IE={decay:nm,inertia:nm,tween:tl,keyframes:tl,spring:gl};function _5(e){typeof e.type=="string"&&(e.type=IE[e.type])}class kg{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(t=>{this.resolve=t})}notifyFinished(){this.resolve()}then(t,n){return this.finished.then(t,n)}}const $E=e=>e/100;class bl extends kg{constructor(t){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var a,s;const{motionValue:n}=this.options;n&&n.updatedAt!==en.now()&&this.tick(en.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(s=(a=this.options).onStop)==null||s.call(a))},this.options=t,this.initAnimation(),this.play(),t.autoplay===!1&&this.pause()}initAnimation(){const{options:t}=this;_5(t);const{type:n=tl,repeat:a=0,repeatDelay:s=0,repeatType:l,velocity:u=0}=t;let{keyframes:f}=t;const d=n||tl;d!==tl&&typeof f[0]!="number"&&(this.mixKeyframes=Ol($E,L5(f[0],f[1])),f=[0,100]);const h=d({...t,keyframes:f});l==="mirror"&&(this.mirroredGenerator=d({...t,keyframes:[...f].reverse(),velocity:-u})),h.calculatedDuration===null&&(h.calculatedDuration=xg(h));const{calculatedDuration:m}=h;this.calculatedDuration=m,this.resolvedDuration=m+s,this.totalDuration=this.resolvedDuration*(a+1)-s,this.generator=h}updateTime(t){const n=Math.round(t-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=n}tick(t,n=!1){const{generator:a,totalDuration:s,mixKeyframes:l,mirroredGenerator:u,resolvedDuration:f,calculatedDuration:d}=this;if(this.startTime===null)return a.next(0);const{delay:h=0,keyframes:m,repeat:g,repeatType:v,repeatDelay:x,type:w,onUpdate:k,finalKeyframe:T}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,t):this.speed<0&&(this.startTime=Math.min(t-s/this.speed,this.startTime)),n?this.currentTime=t:this.updateTime(t);const C=this.currentTime-h*(this.playbackSpeed>=0?1:-1),A=this.playbackSpeed>=0?C<0:C>s;this.currentTime=Math.max(C,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=s);let j=this.currentTime,D=a;if(g){const R=Math.min(this.currentTime,s)/f;let G=Math.floor(R),F=R%1;!F&&R>=1&&(F=1),F===1&&G--,G=Math.min(G,g+1),!!(G%2)&&(v==="reverse"?(F=1-F,x&&(F-=x/f)):v==="mirror"&&(D=u)),j=Jn(0,1,F)*f}let O;A?(this.delayState.value=m[0],O=this.delayState):O=D.next(j),l&&!A&&(O.value=l(O.value));let{done:P}=O;!A&&d!==null&&(P=this.playbackSpeed>=0?this.currentTime>=s:this.currentTime<=0);const N=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&P);return N&&w!==nm&&(O.value=pd(m,this.options,T,this.speed)),k&&k(O.value),N&&this.finish(),O}then(t,n){return this.finished.then(t,n)}get duration(){return Dn(this.calculatedDuration)}get iterationDuration(){const{delay:t=0}=this.options||{};return this.duration+Dn(t)}get time(){return Dn(this.currentTime)}set time(t){t=cn(t),this.currentTime=t,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=t:this.driver&&(this.startTime=this.driver.now()-t/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=t,this.tick(t))}getGeneratorVelocity(){const t=this.currentTime;if(t<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(t);const n=this.generator.next(t).value;return V5(a=>this.generator.next(a).value,t,n)}get speed(){return this.playbackSpeed}set speed(t){const n=this.playbackSpeed!==t;n&&this.driver&&this.updateTime(en.now()),this.playbackSpeed=t,n&&this.driver&&(this.time=Dn(this.currentTime))}play(){var s,l;if(this.isStopped)return;const{driver:t=ME,startTime:n}=this.options;this.driver||(this.driver=t(u=>this.tick(u))),(l=(s=this.options).onPlay)==null||l.call(s);const a=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=a):this.holdTime!==null?this.startTime=a-this.holdTime:this.startTime||(this.startTime=n??a),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(en.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var t,n;this.notifyFinished(),this.teardown(),this.state="finished",(n=(t=this.options).onComplete)==null||n.call(t)}cancel(){var t,n;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(n=(t=this.options).onCancel)==null||n.call(t)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(t){return this.startTime=0,this.tick(t,!0)}attachTimeline(t){var n;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(n=this.driver)==null||n.stop(),t.observe(this)}}function HE(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}const or=e=>e*180/Math.PI,im=e=>{const t=or(Math.atan2(e[1],e[0]));return am(t)},UE={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:im,rotateZ:im,skewX:e=>or(Math.atan(e[1])),skewY:e=>or(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},am=e=>(e=e%360,e<0&&(e+=360),e),Ny=im,Vy=e=>Math.sqrt(e[0]*e[0]+e[1]*e[1]),Py=e=>Math.sqrt(e[4]*e[4]+e[5]*e[5]),FE={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Vy,scaleY:Py,scale:e=>(Vy(e)+Py(e))/2,rotateX:e=>am(or(Math.atan2(e[6],e[5]))),rotateY:e=>am(or(Math.atan2(-e[2],e[0]))),rotateZ:Ny,rotate:Ny,skewX:e=>or(Math.atan(e[4])),skewY:e=>or(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function rm(e){return e.includes("scale")?1:0}function sm(e,t){if(!e||e==="none")return rm(t);const n=e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let a,s;if(n)a=FE,s=n;else{const f=e.match(/^matrix\(([-\d.e\s,]+)\)$/u);a=UE,s=f}if(!s)return rm(t);const l=a[t],u=s[1].split(",").map(GE);return typeof l=="function"?l(u):u[l]}const qE=(e,t)=>{const{transform:n="none"}=getComputedStyle(e);return sm(n,t)};function GE(e){return parseFloat(e.trim())}const Ns=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Vs=new Set([...Ns,"pathRotation"]),_y=e=>e===Ds||e===pe,WE=new Set(["x","y","z"]),KE=Ns.filter(e=>!WE.has(e));function YE(e){const t=[];return KE.forEach(n=>{const a=e.getValue(n);a!==void 0&&(t.push([n,a.get()]),a.set(n.startsWith("scale")?1:0))}),t}const Ta={width:({x:e},{paddingLeft:t="0",paddingRight:n="0",boxSizing:a})=>{const s=e.max-e.min;return a==="border-box"?s:s-parseFloat(t)-parseFloat(n)},height:({y:e},{paddingTop:t="0",paddingBottom:n="0",boxSizing:a})=>{const s=e.max-e.min;return a==="border-box"?s:s-parseFloat(t)-parseFloat(n)},top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:(e,{transform:t})=>sm(t,"x"),y:(e,{transform:t})=>sm(t,"y")};Ta.translateX=Ta.x;Ta.translateY=Ta.y;const lr=new Set;let om=!1,lm=!1,cm=!1;function B5(){if(lm){const e=Array.from(lr).filter(a=>a.needsMeasurement),t=new Set(e.map(a=>a.element)),n=new Map;t.forEach(a=>{const s=YE(a);s.length&&(n.set(a,s),a.render())}),e.forEach(a=>a.measureInitialState()),t.forEach(a=>{a.render();const s=n.get(a);s&&s.forEach(([l,u])=>{var f;(f=a.getValue(l))==null||f.set(u)})}),e.forEach(a=>a.measureEndState()),e.forEach(a=>{a.suspendedScrollY!==void 0&&window.scrollTo(0,a.suspendedScrollY)})}lm=!1,om=!1,lr.forEach(e=>e.complete(cm)),lr.clear()}function I5(){lr.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(lm=!0)})}function XE(){cm=!0,I5(),B5(),cm=!1}class Eg{constructor(t,n,a,s,l,u=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...t],this.onComplete=n,this.name=a,this.motionValue=s,this.element=l,this.isAsync=u}scheduleResolve(){this.state="scheduled",this.isAsync?(lr.add(this),om||(om=!0,Ve.read(I5),Ve.resolveKeyframes(B5))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:t,name:n,element:a,motionValue:s}=this;if(t[0]===null){const l=s==null?void 0:s.get(),u=t[t.length-1];if(l!==void 0)t[0]=l;else if(a&&n){const f=a.readValue(n,u);f!=null&&(t[0]=f)}t[0]===void 0&&(t[0]=u),s&&l===void 0&&s.set(t[0])}HE(t)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(t=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,t),lr.delete(this)}cancel(){this.state==="scheduled"&&(lr.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const ZE=e=>e.startsWith("--");function $5(e,t,n){ZE(t)?e.style.setProperty(t,n):e.style[t]=n}const QE={};function Tg(e,t){const n=m5(e);return()=>QE[t]??n()}const Ag=Tg(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),H5=Tg(()=>window.ViewTimeline!==void 0,"viewTimeline"),U5=Tg(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),Ko=([e,t,n,a])=>`cubic-bezier(${e}, ${t}, ${n}, ${a})`,By={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Ko([0,.65,.55,1]),circOut:Ko([.55,0,1,.45]),backIn:Ko([.31,.01,.66,-.59]),backOut:Ko([.33,1.53,.69,.99])};function F5(e,t){if(e)return typeof e=="function"?U5()?D5(e,t):"ease-out":E5(e)?Ko(e):Array.isArray(e)?e.map(n=>F5(n,t)||By.easeOut):By[e]}function JE(e,t,n,{delay:a=0,duration:s=300,repeat:l=0,repeatType:u="loop",ease:f="easeOut",times:d}={},h=void 0){const m={[t]:n};d&&(m.offset=d);const g=F5(f,s);Array.isArray(g)&&(m.easing=g);const v={delay:a,duration:s,easing:Array.isArray(g)?"linear":g,fill:"both",iterations:l+1,direction:u==="reverse"?"alternate":"normal"};return h&&(v.pseudoElement=h),e.animate(m,v)}function Cg(e){return typeof e=="function"&&"applyToOptions"in e}function eT({type:e,...t}){return Cg(e)&&U5()?e.applyToOptions(t):(t.duration??(t.duration=300),t.ease??(t.ease="easeOut"),t)}class q5 extends kg{constructor(t){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!t)return;const{element:n,name:a,keyframes:s,pseudoElement:l,allowFlatten:u=!1,finalKeyframe:f,onComplete:d}=t;this.isPseudoElement=!!l,this.allowFlatten=u,this.options=t,fd(typeof t.type!="string");const h=eT(t);this.animation=JE(n,a,s,h,l),h.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!l){const m=pd(s,this.options,f,this.speed);this.updateMotionValue&&this.updateMotionValue(m),$5(n,a,m),this.animation.cancel()}d==null||d(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var t,n;(n=(t=this.animation).finish)==null||n.call(t)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:t}=this;t==="idle"||t==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var n,a,s;const t=(n=this.options)==null?void 0:n.element;!this.isPseudoElement&&(t!=null&&t.isConnected)&&((s=(a=this.animation).commitStyles)==null||s.call(a))}get duration(){var n,a;const t=((a=(n=this.animation.effect)==null?void 0:n.getComputedTiming)==null?void 0:a.call(n).duration)||0;return Dn(Number(t))}get iterationDuration(){const{delay:t=0}=this.options||{};return this.duration+Dn(t)}get time(){return Dn(Number(this.animation.currentTime)||0)}set time(t){const n=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=cn(t),n&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(t){t<0&&(this.finishedTime=null),this.animation.playbackRate=t}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(t){this.manualStartTime=this.animation.startTime=t}attachTimeline({timeline:t,rangeStart:n,rangeEnd:a,observe:s}){var l;return this.allowFlatten&&((l=this.animation.effect)==null||l.updateTiming({easing:"linear"})),this.animation.onfinish=null,t&&Ag()?(this.animation.timeline=t,n&&(this.animation.rangeStart=n),a&&(this.animation.rangeEnd=a),ln):s(this)}}const G5={anticipate:v5,backInOut:y5,circInOut:w5};function tT(e){return e in G5}function nT(e){typeof e.ease=="string"&&tT(e.ease)&&(e.ease=G5[e.ease])}const rp=10;class iT extends q5{constructor(t){nT(t),_5(t),super(t),t.startTime!==void 0&&t.autoplay!==!1&&(this.startTime=t.startTime),this.options=t}updateMotionValue(t){const{motionValue:n,onUpdate:a,onComplete:s,element:l,...u}=this.options;if(!n)return;if(t!==void 0){n.set(t);return}const f=new bl({...u,autoplay:!1}),d=Math.max(rp,en.now()-this.startTime),h=Jn(0,rp,d-rp),m=f.sample(d).value,{name:g}=this.options;l&&g&&$5(l,g,m),n.setWithVelocity(f.sample(Math.max(0,d-h)).value,m,h),f.stop()}}const Iy=(e,t)=>t==="zIndex"?!1:!!(typeof e=="number"||Array.isArray(e)||typeof e=="string"&&(Yn.test(e)||e==="0")&&!e.startsWith("url("));function aT(e){const t=e[0];if(e.length===1)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}function rT(e,t,n,a){const s=e[0];if(s===null)return!1;if(t==="display"||t==="visibility")return!0;const l=e[e.length-1],u=Iy(s,t),f=Iy(l,t);return!u||!f?!1:aT(e)||(n==="spring"||Cg(n))&&a}function um(e){e.duration=0,e.type="keyframes"}const W5=new Set(["opacity","clipPath","filter","transform","backgroundColor"]),sT=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function oT(e){for(let t=0;t<e.length;t++)if(typeof e[t]=="string"&&sT.test(e[t]))return!0;return!1}const lT=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),cT=m5(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function uT(e){var g;const{motionValue:t,name:n,repeatDelay:a,repeatType:s,damping:l,type:u,keyframes:f}=e,d=(g=t==null?void 0:t.owner)==null?void 0:g.current;if(!(d instanceof HTMLElement)&&!(d instanceof SVGElement))return!1;const{onUpdate:h,transformTemplate:m}=t.owner.getProps();return cT()&&n&&(W5.has(n)||lT.has(n)&&oT(f))&&(n!=="transform"||!m)&&!h&&!a&&s!=="mirror"&&l!==0&&u!=="inertia"}const dT=40;class fT extends kg{constructor({autoplay:t=!0,delay:n=0,type:a="keyframes",repeat:s=0,repeatDelay:l=0,repeatType:u="loop",keyframes:f,name:d,motionValue:h,element:m,...g}){var w;super(),this.stop=()=>{var k,T;this._animation&&(this._animation.stop(),(k=this.stopTimeline)==null||k.call(this)),(T=this.keyframeResolver)==null||T.cancel()},this.createdAt=en.now();const v={autoplay:t,delay:n,type:a,repeat:s,repeatDelay:l,repeatType:u,name:d,motionValue:h,element:m,...g},x=(m==null?void 0:m.KeyframeResolver)||Eg;this.keyframeResolver=new x(f,(k,T,C)=>this.onKeyframesResolved(k,T,v,!C),d,h,m),(w=this.keyframeResolver)==null||w.scheduleResolve()}onKeyframesResolved(t,n,a,s){var C,A;this.keyframeResolver=void 0;const{name:l,type:u,velocity:f,delay:d,isHandoff:h,onUpdate:m}=a;this.resolvedAt=en.now();let g=!0;rT(t,l,u,f)||(g=!1,(Oa.instantAnimations||!d)&&(m==null||m(pd(t,a,n))),t[0]=t[t.length-1],um(a),a.repeat=0);const x={startTime:s?this.resolvedAt?this.resolvedAt-this.createdAt>dT?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:n,...a,keyframes:t},w=g&&!h&&uT(x),k=(A=(C=x.motionValue)==null?void 0:C.owner)==null?void 0:A.current;let T;if(w)try{T=new iT({...x,element:k})}catch{T=new bl(x)}else T=new bl(x);T.finished.then(()=>{this.notifyFinished()}).catch(ln),this.pendingTimeline&&(this.stopTimeline=T.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=T}get finished(){return this._animation?this.animation.finished:this._finished}then(t,n){return this.finished.finally(t).then(()=>{})}get animation(){var t;return this._animation||((t=this.keyframeResolver)==null||t.resume(),XE()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(t){this.animation.time=t}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(t){this.animation.speed=t}get startTime(){return this.animation.startTime}attachTimeline(t){return this._animation?this.stopTimeline=this.animation.attachTimeline(t):this.pendingTimeline=t,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var t;this._animation&&this.animation.cancel(),(t=this.keyframeResolver)==null||t.cancel()}}class hT{constructor(t){this.stop=()=>this.runAll("stop"),this.animations=t.filter(Boolean)}get finished(){return Promise.all(this.animations.map(t=>t.finished))}getAll(t){return this.animations[0][t]}setAll(t,n){for(let a=0;a<this.animations.length;a++)this.animations[a][t]=n}attachTimeline(t){const n=this.animations.map(a=>a.attachTimeline(t));return()=>{n.forEach((a,s)=>{a&&a(),this.animations[s].stop()})}}get time(){return this.getAll("time")}set time(t){this.setAll("time",t)}get speed(){return this.getAll("speed")}set speed(t){this.setAll("speed",t)}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return $y(this.animations,"duration")}get iterationDuration(){return $y(this.animations,"iterationDuration")}runAll(t){this.animations.forEach(n=>n[t]())}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}function $y(e,t){let n=0;for(let a=0;a<e.length;a++){const s=e[a][t];s!==null&&s>n&&(n=s)}return n}class pT extends hT{then(t,n){return this.finished.finally(t).then(()=>{})}}function K5(e,t,n,a=0,s=1){const l=Array.from(e).sort((h,m)=>h.sortNodePosition(m)).indexOf(t),u=e.size,f=(u-1)*a;return typeof n=="function"?n(l,u):s===1?l*a:f-l*a}const Hy=30,mT=e=>!isNaN(parseFloat(e)),nl={current:void 0};class gT{constructor(t,n={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=a=>{var l;const s=en.now();if(this.updatedAt!==s&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(a),this.current!==this.prev&&((l=this.events.change)==null||l.notify(this.current),this.dependents))for(const u of this.dependents)u.dirty()},this.hasAnimated=!1,this.setCurrent(t),this.owner=n.owner}setCurrent(t){this.current=t,this.updatedAt=en.now(),this.canTrackVelocity===null&&t!==void 0&&(this.canTrackVelocity=mT(this.current))}setPrevFrameValue(t=this.current){this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt}onChange(t){return this.on("change",t)}on(t,n){this.events[t]||(this.events[t]=new ug);const a=this.events[t].add(n);return t==="change"?()=>{a(),Ve.read(()=>{this.events.change.getSize()||this.stop()})}:a}clearListeners(){for(const t in this.events)this.events[t].clear()}attach(t,n){this.passiveEffect=t,this.stopPassiveEffect=n}set(t){this.passiveEffect?this.passiveEffect(t,this.updateAndNotify):this.updateAndNotify(t)}setWithVelocity(t,n,a){this.set(n),this.prev=void 0,this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt-a}jump(t,n=!0){this.updateAndNotify(t),this.prev=t,this.prevUpdatedAt=this.prevFrameValue=void 0,n&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var t;(t=this.events.change)==null||t.notify(this.current)}addDependent(t){this.dependents||(this.dependents=new Set),this.dependents.add(t)}removeDependent(t){this.dependents&&this.dependents.delete(t)}get(){return nl.current&&nl.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){const t=en.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||t-this.updatedAt>Hy)return 0;const n=Math.min(this.updatedAt-this.prevUpdatedAt,Hy);return dg(parseFloat(this.current)-parseFloat(this.prevFrameValue),n)}start(t){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.animation=t(n),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var t,n;(t=this.dependents)==null||t.clear(),(n=this.events.destroy)==null||n.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Nn(e,t){return new gT(e,t)}function Y5(e,t){if(e!=null&&e.inherit&&t){const{inherit:n,...a}=e;return{...t,...a}}return e}function Mg(e,t){const n=(e==null?void 0:e[t])??(e==null?void 0:e.default)??e;return n!==e?Y5(n,e):n}const bT={type:"spring",stiffness:500,damping:25,restSpeed:10},yT=e=>({type:"spring",stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),vT={type:"keyframes",duration:.8},xT={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},wT=(e,{keyframes:t})=>t.length>2?vT:Vs.has(e)?e.startsWith("scale")?yT(t[1]):bT:xT,ST=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function kT(e){for(const t in e)if(!ST.has(t))return!0;return!1}const jg=(e,t,n,a={},s,l)=>u=>{const f=Mg(a,e)||{},d=f.delay||a.delay||0;let{elapsed:h=0}=a;h=h-cn(d);const m={keyframes:Array.isArray(n)?n:[null,n],ease:"easeOut",velocity:t.getVelocity(),...f,delay:-h,onUpdate:v=>{t.set(v),f.onUpdate&&f.onUpdate(v)},onComplete:()=>{u(),f.onComplete&&f.onComplete()},name:e,motionValue:t,element:l?void 0:s};kT(f)||Object.assign(m,wT(e,m)),m.duration&&(m.duration=cn(m.duration)),m.repeatDelay&&(m.repeatDelay=cn(m.repeatDelay)),m.from!==void 0&&(m.keyframes[0]=m.from);let g=!1;if((m.type===!1||m.duration===0&&!m.repeatDelay)&&(um(m),m.delay===0&&(g=!0)),(Oa.instantAnimations||Oa.skipAnimations||s!=null&&s.shouldSkipAnimations||f.skipAnimations)&&(g=!0,um(m),m.delay=0),m.allowFlatten=!f.type&&!f.ease,g&&!l&&t.get()!==void 0){const v=pd(m.keyframes,f);if(v!==void 0){Ve.update(()=>{m.onUpdate(v),m.onComplete()});return}}return f.isSync?new bl(m):new fT(m)},ET=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function TT(e){const t=ET.exec(e);if(!t)return[,];const[,n,a,s]=t;return[`--${n??a}`,s]}function X5(e,t,n=1){const[a,s]=TT(e);if(!a)return;const l=window.getComputedStyle(t).getPropertyValue(a);if(l){const u=l.trim();return f5(u)?parseFloat(u):u}return gg(s)?X5(s,t,n+1):s}function Uy(e){const t=[{},{}];return e==null||e.values.forEach((n,a)=>{t[0][a]=n.get(),t[1][a]=n.getVelocity()}),t}function Og(e,t,n,a){if(typeof t=="function"){const[s,l]=Uy(a);t=t(n!==void 0?n:e.custom,s,l)}if(typeof t=="string"&&(t=e.variants&&e.variants[t]),typeof t=="function"){const[s,l]=Uy(a);t=t(n!==void 0?n:e.custom,s,l)}return t}function cr(e,t,n){const a=e.getProps();return Og(a,t,n!==void 0?n:a.custom,e)}const Z5=new Set(["width","height","top","left","right","bottom",...Ns]),dm=e=>Array.isArray(e);function AT(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,Nn(n))}function CT(e){return dm(e)?e[e.length-1]||0:e}function MT(e,t){const n=cr(e,t);let{transitionEnd:a={},transition:s={},...l}=n||{};l={...l,...a};for(const u in l){const f=CT(l[u]);AT(e,u,f)}}const mt=e=>!!(e&&e.getVelocity);function jT(e){return!!(mt(e)&&e.add)}function fm(e,t){const n=e.getValue("willChange");if(jT(n))return n.add(t);if(!n&&Oa.WillChange){const a=new Oa.WillChange("auto");e.addValue("willChange",a),a.add(t)}}function zg(e){return e.replace(/([A-Z])/g,t=>`-${t.toLowerCase()}`)}const OT="framerAppearId",Q5="data-"+zg(OT);function J5(e){return e.props[Q5]}function zT({protectedKeys:e,needsAnimating:t},n){const a=e.hasOwnProperty(n)&&t[n]!==!0;return t[n]=!1,a}function Rg(e,t,{delay:n=0,transitionOverride:a,type:s}={}){let{transition:l,transitionEnd:u,...f}=t;const d=e.getDefaultTransition();l=l?Y5(l,d):d;const h=l==null?void 0:l.reduceMotion,m=l==null?void 0:l.skipAnimations;a&&(l=a);const g=[],v=s&&e.animationState&&e.animationState.getState()[s],x=l==null?void 0:l.path;x&&x.animateVisualElement(e,f,l,n,g);for(const w in f){const k=e.getValue(w,e.latestValues[w]??null),T=f[w];if(T===void 0||v&&zT(v,w))continue;const C={delay:n,...Mg(l||{},w)};m&&(C.skipAnimations=!0);const A=k.get();if(A!==void 0&&!k.isAnimating()&&!Array.isArray(T)&&T===A&&!C.velocity){Ve.update(()=>k.set(T));continue}let j=!1;if(window.MotionHandoffAnimation){const P=J5(e);if(P){const N=window.MotionHandoffAnimation(P,w,Ve);N!==null&&(C.startTime=N,j=!0)}}fm(e,w);const D=h??e.shouldReduceMotion;k.start(jg(w,k,T,D&&Z5.has(w)?{type:!1}:C,e,j));const O=k.animation;O&&g.push(O)}if(u){const w=()=>Ve.update(()=>{u&&MT(e,u)});g.length?Promise.all(g).then(w):w()}return g}function hm(e,t,n={}){var d;const a=cr(e,t,n.type==="exit"?(d=e.presenceContext)==null?void 0:d.custom:void 0);let{transition:s=e.getDefaultTransition()||{}}=a||{};n.transitionOverride&&(s=n.transitionOverride);const l=a?()=>Promise.all(Rg(e,a,n)):()=>Promise.resolve(),u=e.variantChildren&&e.variantChildren.size?(h=0)=>{const{delayChildren:m=0,staggerChildren:g,staggerDirection:v}=s;return RT(e,t,h,m,g,v,n)}:()=>Promise.resolve(),{when:f}=s;if(f){const[h,m]=f==="beforeChildren"?[l,u]:[u,l];return h().then(()=>m())}else return Promise.all([l(),u(n.delay)])}function RT(e,t,n=0,a=0,s=0,l=1,u){const f=[];for(const d of e.variantChildren)d.notify("AnimationStart",t),f.push(hm(d,t,{...u,delay:n+(typeof a=="function"?0:a)+K5(e.variantChildren,d,a,s,l)}).then(()=>d.notify("AnimationComplete",t)));return Promise.all(f)}function LT(e,t,n={}){e.notify("AnimationStart",t);let a;if(Array.isArray(t)){const s=t.map(l=>hm(e,l,n));a=Promise.all(s)}else if(typeof t=="string")a=hm(e,t,n);else{const s=typeof t=="function"?cr(e,t,n.custom):t;a=Promise.all(Rg(e,s,n))}return a.then(()=>{e.notify("AnimationComplete",t)})}const DT={test:e=>e==="auto",parse:e=>e},e6=e=>t=>t.test(e),t6=[Ds,pe,bi,$i,cE,lE,DT],Fy=e=>t6.find(e6(e));function NT(e){return typeof e=="number"?e===0:e!==null?e==="none"||e==="0"||p5(e):!0}const VT=new Set(["brightness","contrast","saturate","opacity"]);function PT(e){const[t,n]=e.slice(0,-1).split("(");if(t==="drop-shadow")return e;const[a]=n.match(bg)||[];if(!a)return e;const s=n.replace(a,"");let l=VT.has(t)?1:0;return a!==n&&(l*=100),t+"("+l+s+")"}const _T=/\b([a-z-]*)\(.*?\)/gu,pm={...Yn,getAnimatableNone:e=>{const t=e.match(_T);return t?t.map(PT).join(" "):e}},mm={...Yn,getAnimatableNone:e=>{const t=Yn.parse(e);return Yn.createTransformer(e)(t.map(a=>typeof a=="number"?0:typeof a=="object"?{...a,alpha:1}:a))}},qy={...Ds,transform:Math.round},BT={rotate:$i,pathRotation:$i,rotateX:$i,rotateY:$i,rotateZ:$i,scale:eu,scaleX:eu,scaleY:eu,scaleZ:eu,skew:$i,skewX:$i,skewY:$i,distance:pe,translateX:pe,translateY:pe,translateZ:pe,x:pe,y:pe,z:pe,perspective:pe,transformPerspective:pe,opacity:ml,originX:Oy,originY:Oy,originZ:pe},_u={borderWidth:pe,borderTopWidth:pe,borderRightWidth:pe,borderBottomWidth:pe,borderLeftWidth:pe,borderRadius:pe,borderTopLeftRadius:pe,borderTopRightRadius:pe,borderBottomRightRadius:pe,borderBottomLeftRadius:pe,width:pe,maxWidth:pe,height:pe,maxHeight:pe,top:pe,right:pe,bottom:pe,left:pe,inset:pe,insetBlock:pe,insetBlockStart:pe,insetBlockEnd:pe,insetInline:pe,insetInlineStart:pe,insetInlineEnd:pe,padding:pe,paddingTop:pe,paddingRight:pe,paddingBottom:pe,paddingLeft:pe,paddingBlock:pe,paddingBlockStart:pe,paddingBlockEnd:pe,paddingInline:pe,paddingInlineStart:pe,paddingInlineEnd:pe,margin:pe,marginTop:pe,marginRight:pe,marginBottom:pe,marginLeft:pe,marginBlock:pe,marginBlockStart:pe,marginBlockEnd:pe,marginInline:pe,marginInlineStart:pe,marginInlineEnd:pe,fontSize:pe,backgroundPositionX:pe,backgroundPositionY:pe,...BT,zIndex:qy,fillOpacity:ml,strokeOpacity:ml,numOctaves:qy},IT={..._u,color:wt,backgroundColor:wt,outlineColor:wt,fill:wt,stroke:wt,borderColor:wt,borderTopColor:wt,borderRightColor:wt,borderBottomColor:wt,borderLeftColor:wt,filter:pm,WebkitFilter:pm,mask:mm,WebkitMask:mm},n6=e=>IT[e],$T=new Set([pm,mm]);function i6(e,t){let n=n6(e);return $T.has(n)||(n=Yn),n.getAnimatableNone?n.getAnimatableNone(t):void 0}const HT=new Set(["auto","none","0"]);function UT(e,t,n){let a=0,s;for(;a<e.length&&!s;){const l=e[a];typeof l=="string"&&!HT.has(l)&&Es(l).values.length&&(s=e[a]),a++}if(s&&n)for(const l of t)e[l]=i6(n,s)}class FT extends Eg{constructor(t,n,a,s,l){super(t,n,a,s,l,!0)}readKeyframes(){const{unresolvedKeyframes:t,element:n,name:a}=this;if(!n||!n.current)return;super.readKeyframes();for(let m=0;m<t.length;m++){let g=t[m];if(typeof g=="string"&&(g=g.trim(),gg(g))){const v=X5(g,n.current);v!==void 0&&(t[m]=v),m===t.length-1&&(this.finalKeyframe=g)}}if(this.resolveNoneKeyframes(),!Z5.has(a)||t.length!==2)return;const[s,l]=t,u=Fy(s),f=Fy(l),d=jy(s),h=jy(l);if(d!==h&&Ta[a]){this.needsMeasurement=!0;return}if(u!==f)if(_y(u)&&_y(f))for(let m=0;m<t.length;m++){const g=t[m];typeof g=="string"&&(t[m]=parseFloat(g))}else Ta[a]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:t,name:n}=this,a=[];for(let s=0;s<t.length;s++)(t[s]===null||NT(t[s]))&&a.push(s);a.length&&UT(t,a,n)}measureInitialState(){const{element:t,unresolvedKeyframes:n,name:a}=this;if(!t||!t.current)return;a==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Ta[a](t.measureViewportBox(),window.getComputedStyle(t.current)),n[0]=this.measuredOrigin;const s=n[n.length-1];s!==void 0&&t.getValue(a,s).jump(s,!1)}measureEndState(){var f;const{element:t,name:n,unresolvedKeyframes:a}=this;if(!t||!t.current)return;const s=t.getValue(n);s&&s.jump(this.measuredOrigin,!1);const l=a.length-1,u=a[l];a[l]=Ta[n](t.measureViewportBox(),window.getComputedStyle(t.current)),u!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=u),(f=this.removedTransforms)!=null&&f.length&&this.removedTransforms.forEach(([d,h])=>{t.getValue(d).set(h)}),this.resolveNoneKeyframes()}}const Lg=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function Dg(e,t,n){if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e=="string"){let a=document;t&&(a=t.current);const s=(n==null?void 0:n[e])??a.querySelectorAll(e);return s?Array.from(s):[]}return Array.from(e).filter(a=>a!=null)}const gm=(e,t)=>t&&typeof e=="number"?t.transform(e):e;function il(e){return h5(e)&&"offsetHeight"in e&&!("ownerSVGElement"in e)}const{schedule:Ts,cancel:a6}=T5(queueMicrotask,!1),qn={x:!1,y:!1};function r6(){return qn.x||qn.y}function qT(e){return e==="x"||e==="y"?qn[e]?null:(qn[e]=!0,()=>{qn[e]=!1}):qn.x||qn.y?null:(qn.x=qn.y=!0,()=>{qn.x=qn.y=!1})}function s6(e,t){const n=Dg(e),a=new AbortController,s={passive:!0,...t,signal:a.signal};return[n,s,()=>a.abort()]}function GT(e){return!(e.pointerType==="touch"||r6())}function WT(e,t,n={}){const[a,s,l]=s6(e,n);return a.forEach(u=>{let f=!1,d=!1,h;const m=()=>{u.removeEventListener("pointerleave",w)},g=T=>{h&&(h(T),h=void 0),m()},v=T=>{f=!1,window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",v),d&&(d=!1,g(T))},x=()=>{f=!0,window.addEventListener("pointerup",v,s),window.addEventListener("pointercancel",v,s)},w=T=>{if(T.pointerType!=="touch"){if(f){d=!0;return}g(T)}},k=T=>{if(!GT(T))return;d=!1;const C=t(u,T);typeof C=="function"&&(h=C,u.addEventListener("pointerleave",w,s))};u.addEventListener("pointerenter",k,s),u.addEventListener("pointerdown",x,s)}),l}const o6=(e,t)=>t?e===t?!0:o6(e,t.parentElement):!1,Ng=e=>e.pointerType==="mouse"?typeof e.button!="number"||e.button<=0:e.isPrimary!==!1,KT=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function YT(e){return KT.has(e.tagName)||e.isContentEditable===!0}const XT=new Set(["INPUT","SELECT","TEXTAREA"]);function ZT(e){return XT.has(e.tagName)||e.isContentEditable===!0}const vu=new WeakSet;function Gy(e){return t=>{t.key==="Enter"&&e(t)}}function sp(e,t){e.dispatchEvent(new PointerEvent("pointer"+t,{isPrimary:!0,bubbles:!0}))}const QT=(e,t)=>{const n=e.currentTarget;if(!n)return;const a=Gy(()=>{if(vu.has(n))return;sp(n,"down");const s=Gy(()=>{sp(n,"up")}),l=()=>sp(n,"cancel");n.addEventListener("keyup",s,t),n.addEventListener("blur",l,t)});n.addEventListener("keydown",a,t),n.addEventListener("blur",()=>n.removeEventListener("keydown",a),t)};function Wy(e){return Ng(e)&&!r6()}const Ky=new WeakSet;function JT(e,t,n={}){const[a,s,l]=s6(e,n),u=f=>{const d=f.currentTarget;if(!Wy(f)||Ky.has(f))return;vu.add(d),n.stopPropagation&&Ky.add(f);const h=t(d,f),m={...s,capture:!0},g=(w,k)=>{window.removeEventListener("pointerup",v,m),window.removeEventListener("pointercancel",x,m),vu.has(d)&&vu.delete(d),Wy(w)&&typeof h=="function"&&h(w,{success:k})},v=w=>{g(w,d===window||d===document||n.useGlobalTarget||o6(d,w.target))},x=w=>{g(w,!1)};window.addEventListener("pointerup",v,m),window.addEventListener("pointercancel",x,m)};return a.forEach(f=>{(n.useGlobalTarget?window:f).addEventListener("pointerdown",u,s),il(f)&&(f.addEventListener("focus",h=>QT(h,s)),!YT(f)&&!f.hasAttribute("tabindex")&&(f.tabIndex=0))}),l}function md(e){return h5(e)&&"ownerSVGElement"in e}const xu=new WeakMap;let Sa;const l6=(e,t,n)=>(a,s)=>s&&s[0]?s[0][e+"Size"]:md(a)&&"getBBox"in a?a.getBBox()[t]:a[n],eA=l6("inline","width","offsetWidth"),tA=l6("block","height","offsetHeight");function nA({target:e,borderBoxSize:t}){var n;(n=xu.get(e))==null||n.forEach(a=>{a(e,{get width(){return eA(e,t)},get height(){return tA(e,t)}})})}function iA(e){e.forEach(nA)}function aA(){typeof ResizeObserver>"u"||(Sa=new ResizeObserver(iA))}function rA(e,t){Sa||aA();const n=Dg(e);return n.forEach(a=>{let s=xu.get(a);s||(s=new Set,xu.set(a,s)),s.add(t),Sa==null||Sa.observe(a)}),()=>{n.forEach(a=>{const s=xu.get(a);s==null||s.delete(t),s!=null&&s.size||Sa==null||Sa.unobserve(a)})}}const wu=new Set;let gs;function sA(){gs=()=>{const e={get width(){return window.innerWidth},get height(){return window.innerHeight}};wu.forEach(t=>t(e))},window.addEventListener("resize",gs)}function oA(e){return wu.add(e),gs||sA(),()=>{wu.delete(e),!wu.size&&typeof gs=="function"&&(window.removeEventListener("resize",gs),gs=void 0)}}function bm(e,t){return typeof e=="function"?oA(e):rA(e,t)}function c6(e,t){let n;const a=()=>{const{currentTime:s}=t,u=(s===null?0:s.value)/100;n!==u&&e(u),n=u};return Ve.preUpdate(a,!0),()=>Vn(a)}function u6(e){return md(e)&&e.tagName==="svg"}function lA(...e){const t=!Array.isArray(e[0]),n=t?0:-1,a=e[0+n],s=e[1+n],l=e[2+n],u=e[3+n],f=wg(s,l,u);return t?f(a):f}function cA(e,t,n={}){const a=e.get();let s=null,l=a,u;const f=typeof a=="string"?a.replace(/[\d.-]/g,""):void 0,d=()=>{s&&(s.stop(),s=null),e.animation=void 0},h=()=>{const g=Yy(e.get()),v=Yy(l);if(g===v){d();return}const x=s?s.getGeneratorVelocity():e.getVelocity();d(),s=new bl({keyframes:[g,v],velocity:x,type:"spring",restDelta:.001,restSpeed:.01,...n,onUpdate:u})},m=()=>{var g;h(),e.animation=s??void 0,(g=e.events.animationStart)==null||g.notify(),s==null||s.then(()=>{var v;e.animation=void 0,(v=e.events.animationComplete)==null||v.notify()})};if(e.attach((g,v)=>{l=g,u=x=>v(op(x,f)),Ve.postRender(m)},d),mt(t)){let g=n.skipInitialAnimation===!0;const v=t.on("change",w=>{g?(g=!1,e.jump(op(w,f),!1)):e.set(op(w,f))}),x=e.on("destroy",v);return()=>{v(),x()}}return d}function op(e,t){return t?e+t:e}function Yy(e){return typeof e=="number"?e:parseFloat(e)}const uA=[...t6,wt,Yn],dA=e=>uA.find(e6(e)),Xy=()=>({translate:0,scale:1,origin:0,originPoint:0}),bs=()=>({x:Xy(),y:Xy()}),Zy=()=>({min:0,max:0}),xt=()=>({x:Zy(),y:Zy()}),yl=new WeakMap;function gd(e){return e!==null&&typeof e=="object"&&typeof e.start=="function"}function vl(e){return typeof e=="string"||Array.isArray(e)}const Vg=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],Pg=["initial",...Vg];function bd(e){return gd(e.animate)||Pg.some(t=>vl(e[t]))}function d6(e){return!!(bd(e)||e.variants)}function fA(e,t,n){for(const a in t){const s=t[a],l=n[a];if(mt(s))e.addValue(a,s);else if(mt(l))e.addValue(a,Nn(s,{owner:e}));else if(l!==s)if(e.hasValue(a)){const u=e.getValue(a);u.liveStyle===!0?u.jump(s):u.hasAnimated||u.set(s)}else{const u=e.getStaticValue(a);e.addValue(a,Nn(u!==void 0?u:s,{owner:e}))}}for(const a in n)t[a]===void 0&&e.removeValue(a);return t}const Bu={current:null},_g={current:!1},hA=typeof window<"u";function f6(){if(_g.current=!0,!!hA)if(window.matchMedia){const e=window.matchMedia("(prefers-reduced-motion)"),t=()=>Bu.current=e.matches;e.addEventListener("change",t),t()}else Bu.current=!1}const Qy=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let Iu={};function h6(e){Iu=e}function pA(){return Iu}class p6{scrapeMotionValuesFromProps(t,n,a){return{}}constructor({parent:t,props:n,presenceContext:a,reducedMotionConfig:s,skipAnimations:l,blockInitialAnimation:u,visualState:f},d={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Eg,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const x=en.now();this.renderScheduledAt<x&&(this.renderScheduledAt=x,Ve.render(this.render,!1,!0))};const{latestValues:h,renderState:m}=f;this.latestValues=h,this.baseTarget={...h},this.initialValues=n.initial?{...h}:{},this.renderState=m,this.parent=t,this.props=n,this.presenceContext=a,this.depth=t?t.depth+1:0,this.reducedMotionConfig=s,this.skipAnimationsConfig=l,this.options=d,this.blockInitialAnimation=!!u,this.isControllingVariants=bd(n),this.isVariantNode=d6(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(t&&t.current);const{willChange:g,...v}=this.scrapeMotionValuesFromProps(n,{},this);for(const x in v){const w=v[x];h[x]!==void 0&&mt(w)&&w.set(h[x])}}mount(t){var n,a;if(this.hasBeenMounted)for(const s in this.initialValues)(n=this.values.get(s))==null||n.jump(this.initialValues[s]),this.latestValues[s]=this.initialValues[s];this.current=t,yl.set(t,this),this.projection&&!this.projection.instance&&this.projection.mount(t),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((s,l)=>this.bindToMotionValue(l,s)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(_g.current||f6(),this.shouldReduceMotion=Bu.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(a=this.parent)==null||a.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var t;this.projection&&this.projection.unmount(),Vn(this.notifyUpdate),Vn(this.render),this.valueSubscriptions.forEach(n=>n()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),(t=this.parent)==null||t.removeChild(this);for(const n in this.events)this.events[n].clear();for(const n in this.features){const a=this.features[n];a&&(a.unmount(),a.isMounted=!1)}this.current=null}addChild(t){this.children.add(t),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(t)}removeChild(t){this.children.delete(t),this.enteringChildren&&this.enteringChildren.delete(t)}bindToMotionValue(t,n){if(this.valueSubscriptions.has(t)&&this.valueSubscriptions.get(t)(),n.accelerate&&W5.has(t)&&this.current instanceof HTMLElement){const{factory:u,keyframes:f,times:d,ease:h,duration:m}=n.accelerate,g=new q5({element:this.current,name:t,keyframes:f,times:d,ease:h,duration:cn(m)}),v=u(g);this.valueSubscriptions.set(t,()=>{v(),g.cancel()});return}const a=Vs.has(t);a&&this.onBindTransform&&this.onBindTransform();const s=n.on("change",u=>{this.latestValues[t]=u,this.props.onUpdate&&Ve.preRender(this.notifyUpdate),a&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let l;typeof window<"u"&&window.MotionCheckAppearSync&&(l=window.MotionCheckAppearSync(this,t,n)),this.valueSubscriptions.set(t,()=>{s(),l&&l()})}sortNodePosition(t){return!this.current||!this.sortInstanceNodePosition||this.type!==t.type?0:this.sortInstanceNodePosition(this.current,t.current)}updateFeatures(){let t="animation";for(t in Iu){const n=Iu[t];if(!n)continue;const{isEnabled:a,Feature:s}=n;if(!this.features[t]&&s&&a(this.props)&&(this.features[t]=new s(this)),this.features[t]){const l=this.features[t];l.isMounted?l.update():(l.mount(),l.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):xt()}getStaticValue(t){return this.latestValues[t]}setStaticValue(t,n){this.latestValues[t]=n}update(t,n){(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=t,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let a=0;a<Qy.length;a++){const s=Qy[a];this.propEventSubscriptions[s]&&(this.propEventSubscriptions[s](),delete this.propEventSubscriptions[s]);const l="on"+s,u=t[l];u&&(this.propEventSubscriptions[s]=this.on(s,u))}this.prevMotionValues=fA(this,this.scrapeMotionValuesFromProps(t,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(t){return this.props.variants?this.props.variants[t]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(t){const n=this.getClosestVariantNode();if(n)return n.variantChildren&&n.variantChildren.add(t),()=>n.variantChildren.delete(t)}addValue(t,n){const a=this.values.get(t);n!==a&&(a&&this.removeValue(t),this.bindToMotionValue(t,n),this.values.set(t,n),this.latestValues[t]=n.get())}removeValue(t){this.values.delete(t);const n=this.valueSubscriptions.get(t);n&&(n(),this.valueSubscriptions.delete(t)),delete this.latestValues[t],this.removeValueFromRenderState(t,this.renderState)}hasValue(t){return this.values.has(t)}getValue(t,n){if(this.props.values&&this.props.values[t])return this.props.values[t];let a=this.values.get(t);return a===void 0&&n!==void 0&&(a=Nn(n===null?void 0:n,{owner:this}),this.addValue(t,a)),a}readValue(t,n){let a=this.latestValues[t]!==void 0||!this.current?this.latestValues[t]:this.getBaseTargetFromProps(this.props,t)??this.readValueFromInstance(this.current,t,this.options);return a!=null&&(typeof a=="string"&&(f5(a)||p5(a))?a=parseFloat(a):!dA(a)&&Yn.test(n)&&(a=i6(t,n)),this.setBaseTarget(t,mt(a)?a.get():a)),mt(a)?a.get():a}setBaseTarget(t,n){this.baseTarget[t]=n}getBaseTarget(t){var l;const{initial:n}=this.props;let a;if(typeof n=="string"||typeof n=="object"){const u=Og(this.props,n,(l=this.presenceContext)==null?void 0:l.custom);u&&(a=u[t])}if(n&&a!==void 0)return a;const s=this.getBaseTargetFromProps(this.props,t);return s!==void 0&&!mt(s)?s:this.initialValues[t]!==void 0&&a===void 0?void 0:this.baseTarget[t]}on(t,n){return this.events[t]||(this.events[t]=new ug),this.events[t].add(n)}notify(t,...n){this.events[t]&&this.events[t].notify(...n)}scheduleRenderMicrotask(){Ts.render(this.render)}}class m6 extends p6{constructor(){super(...arguments),this.KeyframeResolver=FT}sortInstanceNodePosition(t,n){return t.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(t,n){const a=t.style;return a?a[n]:void 0}removeValueFromRenderState(t,{vars:n,style:a}){delete n[t],delete a[t]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:t}=this.props;mt(t)&&(this.childSubscription=t.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}}class La{constructor(t){this.isMounted=!1,this.node=t}update(){}}function g6({top:e,left:t,right:n,bottom:a}){return{x:{min:t,max:n},y:{min:e,max:a}}}function mA({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}function gA(e,t){if(!t)return e;const n=t({x:e.left,y:e.top}),a=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:a.y,right:a.x}}function lp(e){return e===void 0||e===1}function ym({scale:e,scaleX:t,scaleY:n}){return!lp(e)||!lp(t)||!lp(n)}function ir(e){return ym(e)||b6(e)||e.z||e.rotate||e.rotateX||e.rotateY||e.skewX||e.skewY}function b6(e){return Jy(e.x)||Jy(e.y)}function Jy(e){return e&&e!=="0%"}function $u(e,t,n){const a=e-n,s=t*a;return n+s}function ev(e,t,n,a,s){return s!==void 0&&(e=$u(e,s,a)),$u(e,n,a)+t}function vm(e,t=0,n=1,a,s){e.min=ev(e.min,t,n,a,s),e.max=ev(e.max,t,n,a,s)}function y6(e,{x:t,y:n}){vm(e.x,t.translate,t.scale,t.originPoint),vm(e.y,n.translate,n.scale,n.originPoint)}const tv=.999999999999,nv=1.0000000000001;function bA(e,t,n,a=!1){var f;const s=n.length;if(!s)return;t.x=t.y=1;let l,u;for(let d=0;d<s;d++){l=n[d],u=l.projectionDelta;const{visualElement:h}=l.options;h&&h.props.style&&h.props.style.display==="contents"||(a&&l.options.layoutScroll&&l.scroll&&l!==l.root&&(hi(e.x,-l.scroll.offset.x),hi(e.y,-l.scroll.offset.y)),u&&(t.x*=u.x.scale,t.y*=u.y.scale,y6(e,u)),a&&ir(l.latestValues)&&Su(e,l.latestValues,(f=l.layout)==null?void 0:f.layoutBox))}t.x<nv&&t.x>tv&&(t.x=1),t.y<nv&&t.y>tv&&(t.y=1)}function hi(e,t){e.min+=t,e.max+=t}function iv(e,t,n,a,s=.5){const l=Ze(e.min,e.max,s);vm(e,t,n,l,a)}function av(e,t){return typeof e=="string"?parseFloat(e)/100*(t.max-t.min):e}function Su(e,t,n){const a=n??e;iv(e.x,av(t.x,a.x),t.scaleX,t.scale,t.originX),iv(e.y,av(t.y,a.y),t.scaleY,t.scale,t.originY)}function v6(e,t){return g6(gA(e.getBoundingClientRect(),t))}function yA(e,t,n){const a=v6(e,n),{scroll:s}=t;return s&&(hi(a.x,s.offset.x),hi(a.y,s.offset.y)),a}const vA={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},xA=Ns.length;function wA(e,t,n){let a="",s=!0;for(let u=0;u<xA;u++){const f=Ns[u],d=e[f];if(d===void 0)continue;let h=!0;if(typeof d=="number")h=d===(f.startsWith("scale")?1:0);else{const m=parseFloat(d);h=f.startsWith("scale")?m===1:m===0}if(!h||n){const m=gm(d,_u[f]);if(!h){s=!1;const g=vA[f]||f;a+=`${g}(${m}) `}n&&(t[f]=m)}}const l=e.pathRotation;return l&&(s=!1,a+=`rotate(${gm(l,_u.pathRotation)}) `),a=a.trim(),n?a=n(t,s?"":a):s&&(a="none"),a}function Bg(e,t,n){const{style:a,vars:s,transformOrigin:l}=e;let u=!1,f=!1;for(const d in t){const h=t[d];if(Vs.has(d)){u=!0;continue}else if(C5(d)){s[d]=h;continue}else{const m=gm(h,_u[d]);d.startsWith("origin")?(f=!0,l[d]=m):a[d]=m}}if(t.transform||(u||n?a.transform=wA(t,e.transform,n):a.transform&&(a.transform="none")),f){const{originX:d="50%",originY:h="50%",originZ:m=0}=l;a.transformOrigin=`${d} ${h} ${m}`}}function x6(e,{style:t,vars:n},a,s){const l=e.style;let u;for(u in t)l[u]=t[u];s==null||s.applyProjectionStyles(l,a);for(u in n)l.setProperty(u,n[u])}function rv(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}const Ho={correct:(e,t)=>{if(!t.target)return e;if(typeof e=="string")if(pe.test(e))e=parseFloat(e);else return e;const n=rv(e,t.target.x),a=rv(e,t.target.y);return`${n}% ${a}%`}},SA={correct:(e,{treeScale:t,projectionDelta:n})=>{const a=e,s=Yn.parse(e);if(s.length>5)return a;const l=Yn.createTransformer(e),u=typeof s[0]!="number"?1:0,f=n.x.scale*t.x,d=n.y.scale*t.y;s[0+u]/=f,s[1+u]/=d;const h=Ze(f,d,.5);return typeof s[2+u]=="number"&&(s[2+u]/=h),typeof s[3+u]=="number"&&(s[3+u]/=h),l(s)}},xm={borderRadius:{...Ho,applyTo:[...Lg]},borderTopLeftRadius:Ho,borderTopRightRadius:Ho,borderBottomLeftRadius:Ho,borderBottomRightRadius:Ho,boxShadow:SA};function w6(e,{layout:t,layoutId:n}){return Vs.has(e)||e.startsWith("origin")||(t||n!==void 0)&&(!!xm[e]||e==="opacity")}function Ig(e,t,n){var u;const a=e.style,s=t==null?void 0:t.style,l={};if(!a)return l;for(const f in a)(mt(a[f])||s&&mt(s[f])||w6(f,e)||((u=n==null?void 0:n.getValue(f))==null?void 0:u.liveStyle)!==void 0)&&(l[f]=a[f]);return l}function kA(e){return window.getComputedStyle(e)}class S6 extends m6{constructor(){super(...arguments),this.type="html",this.renderInstance=x6}mount(t){fd(!!t.style),super.mount(t)}readValueFromInstance(t,n){var a;if(Vs.has(n))return(a=this.projection)!=null&&a.isProjecting?rm(n):qE(t,n);{const s=kA(t),l=(C5(n)?s.getPropertyValue(n):s[n])||0;return typeof l=="string"?l.trim():l}}measureInstanceViewportBox(t,{transformPagePoint:n}){return v6(t,n)}build(t,n,a){Bg(t,n,a.transformTemplate)}scrapeMotionValuesFromProps(t,n,a){return Ig(t,n,a)}}function EA(e,t){return e in t}class TA extends p6{constructor(){super(...arguments),this.type="object"}readValueFromInstance(t,n){if(EA(n,t)){const a=t[n];if(typeof a=="string"||typeof a=="number")return a}}getBaseTargetFromProps(){}removeValueFromRenderState(t,n){delete n.output[t]}measureInstanceViewportBox(){return xt()}build(t,n){Object.assign(t.output,n)}renderInstance(t,{output:n}){Object.assign(t,n)}sortInstanceNodePosition(){return 0}}const AA={offset:"stroke-dashoffset",array:"stroke-dasharray"},CA={offset:"strokeDashoffset",array:"strokeDasharray"};function MA(e,t,n=1,a=0,s=!0){e.pathLength=1;const l=s?AA:CA;e[l.offset]=`${-a}`,e[l.array]=`${t} ${n}`}const jA=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function k6(e,{attrX:t,attrY:n,attrScale:a,pathLength:s,pathSpacing:l=1,pathOffset:u=0,...f},d,h,m){if(Bg(e,f,h),d){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};const{attrs:g,style:v}=e;g.transform&&(v.transform=g.transform,delete g.transform),(v.transform||g.transformOrigin)&&(v.transformOrigin=g.transformOrigin??"50% 50%",delete g.transformOrigin),v.transform&&(v.transformBox=(m==null?void 0:m.transformBox)??"fill-box",delete g.transformBox);for(const x of jA)g[x]!==void 0&&(v[x]=g[x],delete g[x]);t!==void 0&&(g.x=t),n!==void 0&&(g.y=n),a!==void 0&&(g.scale=a),s!==void 0&&MA(g,s,l,u,!1)}const E6=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),T6=e=>typeof e=="string"&&e.toLowerCase()==="svg";function OA(e,t,n,a){x6(e,t,void 0,a);for(const s in t.attrs)e.setAttribute(E6.has(s)?s:zg(s),t.attrs[s])}function A6(e,t,n){const a=Ig(e,t,n);for(const s in e)if(mt(e[s])||mt(t[s])){const l=Ns.indexOf(s)!==-1?"attr"+s.charAt(0).toUpperCase()+s.substring(1):s;a[l]=e[s]}return a}class C6 extends m6{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=xt}getBaseTargetFromProps(t,n){return t[n]}readValueFromInstance(t,n){if(Vs.has(n)){const a=n6(n);return a&&a.default||0}return n=E6.has(n)?n:zg(n),t.getAttribute(n)}scrapeMotionValuesFromProps(t,n,a){return A6(t,n,a)}build(t,n,a){k6(t,n,this.isSVGTag,a.transformTemplate,a.style)}renderInstance(t,n,a,s){OA(t,n,a,s)}mount(t){this.isSVGTag=T6(t.tagName),super.mount(t)}}const zA=Pg.length;function M6(e){if(!e)return;if(!e.isControllingVariants){const n=e.parent?M6(e.parent)||{}:{};return e.props.initial!==void 0&&(n.initial=e.props.initial),n}const t={};for(let n=0;n<zA;n++){const a=Pg[n],s=e.props[a];(vl(s)||s===!1)&&(t[a]=s)}return t}function j6(e,t){if(!Array.isArray(t))return!1;const n=t.length;if(n!==e.length)return!1;for(let a=0;a<n;a++)if(t[a]!==e[a])return!1;return!0}const RA=[...Vg].reverse(),LA=Vg.length;function DA(e){return t=>Promise.all(t.map(({animation:n,options:a})=>LT(e,n,a)))}function NA(e){let t=DA(e),n=sv(),a=!0,s=!1;const l=h=>(m,g)=>{var x;const v=cr(e,g,h==="exit"?(x=e.presenceContext)==null?void 0:x.custom:void 0);if(v){const{transition:w,transitionEnd:k,...T}=v;m={...m,...T,...k}}return m};function u(h){t=h(e)}function f(h){const{props:m}=e,g=M6(e.parent)||{},v=[],x=new Set;let w={},k=1/0;for(let C=0;C<LA;C++){const A=RA[C],j=n[A],D=m[A]!==void 0?m[A]:g[A],O=vl(D),P=A===h?j.isActive:null;P===!1&&(k=C);let N=D===g[A]&&D!==m[A]&&O;if(N&&(a||s)&&e.manuallyAnimateOnMount&&(N=!1),j.protectedKeys={...w},!j.isActive&&P===null||!D&&!j.prevProp||gd(D)||typeof D=="boolean")continue;if(A==="exit"&&j.isActive&&P!==!0){j.prevResolvedValues&&(w={...w,...j.prevResolvedValues});continue}const R=VA(j.prevProp,D);let G=R||A===h&&j.isActive&&!N&&O||C>k&&O,F=!1;const $=Array.isArray(D)?D:[D];let Z=$.reduce(l(A),{});P===!1&&(Z={});const{prevResolvedValues:ee={}}=j,H={...ee,...Z},J=B=>{G=!0,x.has(B)&&(F=!0,x.delete(B)),j.needsAnimating[B]=!0;const te=e.getValue(B);te&&(te.liveStyle=!1)};for(const B in H){const te=Z[B],L=ee[B];if(w.hasOwnProperty(B))continue;let X=!1;dm(te)&&dm(L)?X=!j6(te,L)||R:X=te!==L,X?te!=null?J(B):x.add(B):te!==void 0&&x.has(B)?J(B):j.protectedKeys[B]=!0}j.prevProp=D,j.prevResolvedValues=Z,j.isActive&&(w={...w,...Z}),(a||s)&&e.blockInitialAnimation&&(G=!1);const z=N&&R;G&&(!z||F)&&v.push(...$.map(B=>{const te={type:A};if(typeof B=="string"&&(a||s)&&!z&&e.manuallyAnimateOnMount&&e.parent){const{parent:L}=e,X=cr(L,B);if(L.enteringChildren&&X){const{delayChildren:se}=X.transition||{};te.delay=K5(L.enteringChildren,e,se)}}return{animation:B,options:te}}))}if(x.size){const C={};if(typeof m.initial!="boolean"){const A=cr(e,Array.isArray(m.initial)?m.initial[0]:m.initial);A&&A.transition&&(C.transition=A.transition)}x.forEach(A=>{const j=e.getBaseTarget(A),D=e.getValue(A);D&&(D.liveStyle=!0),C[A]=j??null}),v.push({animation:C})}let T=!!v.length;return a&&(m.initial===!1||m.initial===m.animate)&&!e.manuallyAnimateOnMount&&(T=!1),a=!1,s=!1,T?t(v):Promise.resolve()}function d(h,m){var v;if(n[h].isActive===m)return Promise.resolve();(v=e.variantChildren)==null||v.forEach(x=>{var w;return(w=x.animationState)==null?void 0:w.setActive(h,m)}),n[h].isActive=m;const g=f(h);for(const x in n)n[x].protectedKeys={};return g}return{animateChanges:f,setActive:d,setAnimateFunction:u,getState:()=>n,reset:()=>{n=sv(),s=!0}}}function VA(e,t){return typeof t=="string"?t!==e:Array.isArray(t)?!j6(t,e):!1}function Ja(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function sv(){return{animate:Ja(!0),whileInView:Ja(),whileHover:Ja(),whileTap:Ja(),whileDrag:Ja(),whileFocus:Ja(),exit:Ja()}}function wm(e,t){e.min=t.min,e.max=t.max}function Un(e,t){wm(e.x,t.x),wm(e.y,t.y)}function ov(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}const O6=1e-4,PA=1-O6,_A=1+O6,z6=.01,BA=0-z6,IA=0+z6;function tn(e){return e.max-e.min}function $A(e,t,n){return Math.abs(e-t)<=n}function lv(e,t,n,a=.5){e.origin=a,e.originPoint=Ze(t.min,t.max,e.origin),e.scale=tn(n)/tn(t),e.translate=Ze(n.min,n.max,e.origin)-e.originPoint,(e.scale>=PA&&e.scale<=_A||isNaN(e.scale))&&(e.scale=1),(e.translate>=BA&&e.translate<=IA||isNaN(e.translate))&&(e.translate=0)}function al(e,t,n,a){lv(e.x,t.x,n.x,a?a.originX:void 0),lv(e.y,t.y,n.y,a?a.originY:void 0)}function cv(e,t,n,a=0){const s=a?Ze(n.min,n.max,a):n.min;e.min=s+t.min,e.max=e.min+tn(t)}function HA(e,t,n,a){cv(e.x,t.x,n.x,a==null?void 0:a.x),cv(e.y,t.y,n.y,a==null?void 0:a.y)}function uv(e,t,n,a=0){const s=a?Ze(n.min,n.max,a):n.min;e.min=t.min-s,e.max=e.min+tn(t)}function Hu(e,t,n,a){uv(e.x,t.x,n.x,a==null?void 0:a.x),uv(e.y,t.y,n.y,a==null?void 0:a.y)}function dv(e,t,n,a,s){return e-=t,e=$u(e,1/n,a),s!==void 0&&(e=$u(e,1/s,a)),e}function UA(e,t=0,n=1,a=.5,s,l=e,u=e){if(bi.test(t)&&(t=parseFloat(t),t=Ze(u.min,u.max,t/100)-u.min),typeof t!="number")return;let f=Ze(l.min,l.max,a);e===l&&(f-=t),e.min=dv(e.min,t,n,f,s),e.max=dv(e.max,t,n,f,s)}function fv(e,t,[n,a,s],l,u){UA(e,t[n],t[a],t[s],t.scale,l,u)}const FA=["x","scaleX","originX"],qA=["y","scaleY","originY"];function hv(e,t,n,a){fv(e.x,t,FA,n?n.x:void 0,a?a.x:void 0),fv(e.y,t,qA,n?n.y:void 0,a?a.y:void 0)}function pv(e){return e.translate===0&&e.scale===1}function R6(e){return pv(e.x)&&pv(e.y)}function mv(e,t){return e.min===t.min&&e.max===t.max}function GA(e,t){return mv(e.x,t.x)&&mv(e.y,t.y)}function gv(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function L6(e,t){return gv(e.x,t.x)&&gv(e.y,t.y)}function bv(e){return tn(e.x)/tn(e.y)}function yv(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}function ui(e){return[e("x"),e("y")]}function WA(e,t,n){let a="";const s=e.x.translate/t.x,l=e.y.translate/t.y,u=(n==null?void 0:n.z)||0;if((s||l||u)&&(a=`translate3d(${s}px, ${l}px, ${u}px) `),(t.x!==1||t.y!==1)&&(a+=`scale(${1/t.x}, ${1/t.y}) `),n){const{transformPerspective:h,rotate:m,pathRotation:g,rotateX:v,rotateY:x,skewX:w,skewY:k}=n;h&&(a=`perspective(${h}px) ${a}`),m&&(a+=`rotate(${m}deg) `),g&&(a+=`rotate(${g}deg) `),v&&(a+=`rotateX(${v}deg) `),x&&(a+=`rotateY(${x}deg) `),w&&(a+=`skewX(${w}deg) `),k&&(a+=`skewY(${k}deg) `)}const f=e.x.scale*t.x,d=e.y.scale*t.y;return(f!==1||d!==1)&&(a+=`scale(${f}, ${d})`),a||"none"}const KA=Lg.length,vv=e=>typeof e=="string"?parseFloat(e):e,xv=e=>typeof e=="number"||pe.test(e);function YA(e,t,n,a,s,l){s?(e.opacity=Ze(0,n.opacity??1,XA(a)),e.opacityExit=Ze(t.opacity??1,0,ZA(a))):l&&(e.opacity=Ze(t.opacity??1,n.opacity??1,a));for(let u=0;u<KA;u++){const f=Lg[u];let d=wv(t,f),h=wv(n,f);if(d===void 0&&h===void 0)continue;d||(d=0),h||(h=0),d===0||h===0||xv(d)===xv(h)?(e[f]=Math.max(Ze(vv(d),vv(h),a),0),(bi.test(h)||bi.test(d))&&(e[f]+="%")):e[f]=h}(t.rotate||n.rotate)&&(e.rotate=Ze(t.rotate||0,n.rotate||0,a))}function wv(e,t){return e[t]!==void 0?e[t]:e.borderRadius}const XA=D6(0,.5,x5),ZA=D6(.5,.95,ln);function D6(e,t,n){return a=>a<e?0:a>t?1:n(hr(e,t,a))}function N6(e,t,n){const a=mt(e)?e:Nn(e);return a.start(jg("",a,t,n)),a.animation}function xl(e,t,n,a={passive:!0}){return e.addEventListener(t,n,a),()=>e.removeEventListener(t,n,a)}const QA=(e,t)=>e.depth-t.depth;class JA{constructor(){this.children=[],this.isDirty=!1}add(t){cg(this.children,t),this.isDirty=!0}remove(t){ks(this.children,t),this.isDirty=!0}forEach(t){this.isDirty&&this.children.sort(QA),this.isDirty=!1,this.children.forEach(t)}}function eC(e,t){const n=en.now(),a=({timestamp:s})=>{const l=s-n;l>=t&&(Vn(a),e(l-t))};return Ve.setup(a,!0),()=>Vn(a)}function ku(e){return mt(e)?e.get():e}class tC{constructor(){this.members=[]}add(t){cg(this.members,t);for(let n=this.members.length-1;n>=0;n--){const a=this.members[n];if(a===t||a===this.lead||a===this.prevLead)continue;const s=a.instance;(!s||s.isConnected===!1)&&!a.snapshot&&(ks(this.members,a),a.unmount())}t.scheduleRender()}remove(t){if(ks(this.members,t),t===this.prevLead&&(this.prevLead=void 0),t===this.lead){const n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(t){var n;for(let a=this.members.indexOf(t)-1;a>=0;a--){const s=this.members[a];if(s.isPresent!==!1&&((n=s.instance)==null?void 0:n.isConnected)!==!1)return this.promote(s),!0}return!1}promote(t,n){var s;const a=this.lead;if(t!==a&&(this.prevLead=a,this.lead=t,t.show(),a)){a.updateSnapshot(),t.scheduleRender();const{layoutDependency:l}=a.options,{layoutDependency:u}=t.options;(l===void 0||l!==u)&&(t.resumeFrom=a,n&&(a.preserveOpacity=!0),a.snapshot&&(t.snapshot=a.snapshot,t.snapshot.latestValues=a.animationValues||a.latestValues),(s=t.root)!=null&&s.isUpdating&&(t.isLayoutDirty=!0)),t.options.crossfade===!1&&a.hide()}}exitAnimationComplete(){this.members.forEach(t=>{var n,a,s,l,u;(a=(n=t.options).onExitComplete)==null||a.call(n),(u=(s=t.resumingFrom)==null?void 0:(l=s.options).onExitComplete)==null||u.call(l)})}scheduleRender(){this.members.forEach(t=>t.instance&&t.scheduleRender(!1))}removeLeadSnapshot(){var t;(t=this.lead)!=null&&t.snapshot&&(this.lead.snapshot=void 0)}}const Eu={hasAnimatedSinceResize:!0,hasEverUpdated:!1},cp=["","X","Y","Z"],nC=1e3;let iC=0;function up(e,t,n,a){const{latestValues:s}=t;s[e]&&(n[e]=s[e],t.setStaticValue(e,0),a&&(a[e]=0))}function V6(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;const{visualElement:t}=e.options;if(!t)return;const n=J5(t);if(window.MotionHasOptimisedAnimation(n,"transform")){const{layout:s,layoutId:l}=e.options;window.MotionCancelOptimisedAnimation(n,"transform",Ve,!(s||l))}const{parent:a}=e;a&&!a.hasCheckedOptimisedAppear&&V6(a)}function P6({attachResizeListener:e,defaultParent:t,measureScroll:n,checkIsScrollRoot:a,resetTransform:s}){return class{constructor(u={},f=t==null?void 0:t()){this.id=iC++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(sC),this.nodes.forEach(fC),this.nodes.forEach(hC),this.nodes.forEach(oC)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=f?f.root||f:this,this.path=f?[...f.path,f]:[],this.parent=f,this.depth=f?f.depth+1:0;for(let d=0;d<this.path.length;d++)this.path[d].shouldResetTransform=!0;this.root===this&&(this.nodes=new JA)}addEventListener(u,f){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new ug),this.eventHandlers.get(u).add(f)}notifyListeners(u,...f){const d=this.eventHandlers.get(u);d&&d.notify(...f)}hasListeners(u){return this.eventHandlers.has(u)}mount(u){if(this.instance)return;this.isSVG=md(u)&&!u6(u),this.instance=u;const{layoutId:f,layout:d,visualElement:h}=this.options;if(h&&!h.current&&h.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(d||f)&&(this.isLayoutDirty=!0),e){let m,g=0;const v=()=>this.root.updateBlockedByResize=!1;Ve.read(()=>{g=window.innerWidth}),e(u,()=>{const x=window.innerWidth;x!==g&&(g=x,this.root.updateBlockedByResize=!0,m&&m(),m=eC(v,250),Eu.hasAnimatedSinceResize&&(Eu.hasAnimatedSinceResize=!1,this.nodes.forEach(Ev)))})}f&&this.root.registerSharedNode(f,this),this.options.animate!==!1&&h&&(f||d)&&this.addEventListener("didUpdate",({delta:m,hasLayoutChanged:g,hasRelativeLayoutChanged:v,layout:x})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const w=this.options.transition||h.getDefaultTransition()||yC,{onLayoutAnimationStart:k,onLayoutAnimationComplete:T}=h.getProps(),C=!this.targetLayout||!L6(this.targetLayout,x),A=!g&&v;if(this.options.layoutRoot||this.resumeFrom||A||g&&(C||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const j={...Mg(w,"layout"),onPlay:k,onComplete:T};(h.shouldReduceMotion||this.options.layoutRoot)&&(j.delay=0,j.type=!1),this.startAnimation(j),this.setAnimationOrigin(m,A,j.path)}else g||Ev(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=x})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Vn(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(pC),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&V6(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let m=0;m<this.path.length;m++){const g=this.path[m];g.shouldResetTransform=!0,(typeof g.latestValues.x=="string"||typeof g.latestValues.y=="string")&&(g.isLayoutDirty=!0),g.updateScroll("snapshot"),g.options.layoutRoot&&g.willUpdate(!1)}const{layoutId:f,layout:d}=this.options;if(f===void 0&&!d)return;const h=this.getTransformTemplate();this.prevTransformTemplateValue=h?h(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const d=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),d&&this.nodes.forEach(cC),this.nodes.forEach(Sv);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(kv);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(uC),this.nodes.forEach(dC),this.nodes.forEach(aC),this.nodes.forEach(rC)):this.nodes.forEach(kv),this.clearAllSnapshots();const f=en.now();Vt.delta=Jn(0,1e3/60,f-Vt.timestamp),Vt.timestamp=f,Vt.isProcessing=!0,ep.update.process(Vt),ep.preRender.process(Vt),ep.render.process(Vt),Vt.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Ts.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(lC),this.sharedNodes.forEach(mC)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Ve.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){Ve.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!tn(this.snapshot.measuredBox.x)&&!tn(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let d=0;d<this.path.length;d++)this.path[d].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=xt()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:f}=this.options;f&&f.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let f=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(f=!1),f&&this.instance){const d=a(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:d,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:d}}}resetTransform(){if(!s)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,f=this.projectionDelta&&!R6(this.projectionDelta),d=this.getTransformTemplate(),h=d?d(this.latestValues,""):void 0,m=h!==this.prevTransformTemplateValue;u&&this.instance&&(f||ir(this.latestValues)||m)&&(s(this.instance,h),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const f=this.measurePageBox();let d=this.removeElementScroll(f);return u&&(d=this.removeTransform(d)),vC(d),{animationId:this.root.animationId,measuredBox:f,layoutBox:d,latestValues:{},source:this.id}}measurePageBox(){var h;const{visualElement:u}=this.options;if(!u)return xt();const f=u.measureViewportBox();if(!(((h=this.scroll)==null?void 0:h.wasRoot)||this.path.some(xC))){const{scroll:m}=this.root;m&&(hi(f.x,m.offset.x),hi(f.y,m.offset.y))}return f}removeElementScroll(u){var d;const f=xt();if(Un(f,u),(d=this.scroll)!=null&&d.wasRoot)return f;for(let h=0;h<this.path.length;h++){const m=this.path[h],{scroll:g,options:v}=m;m!==this.root&&g&&v.layoutScroll&&(g.wasRoot&&Un(f,u),hi(f.x,g.offset.x),hi(f.y,g.offset.y))}return f}applyTransform(u,f=!1,d){var m,g;const h=d||xt();Un(h,u);for(let v=0;v<this.path.length;v++){const x=this.path[v];!f&&x.options.layoutScroll&&x.scroll&&x!==x.root&&(hi(h.x,-x.scroll.offset.x),hi(h.y,-x.scroll.offset.y)),ir(x.latestValues)&&Su(h,x.latestValues,(m=x.layout)==null?void 0:m.layoutBox)}return ir(this.latestValues)&&Su(h,this.latestValues,(g=this.layout)==null?void 0:g.layoutBox),h}removeTransform(u){var d;const f=xt();Un(f,u);for(let h=0;h<this.path.length;h++){const m=this.path[h];if(!ir(m.latestValues))continue;let g;m.instance&&(ym(m.latestValues)&&m.updateSnapshot(),g=xt(),Un(g,m.measurePageBox())),hv(f,m.latestValues,(d=m.snapshot)==null?void 0:d.layoutBox,g)}return ir(this.latestValues)&&hv(f,this.latestValues),f}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Vt.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var x;const f=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=f.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=f.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=f.isSharedProjectionDirty);const d=!!this.resumingFrom||this!==f;if(!(u||d&&this.isSharedProjectionDirty||this.isProjectionDirty||(x=this.parent)!=null&&x.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:m,layoutId:g}=this.options;if(!this.layout||!(m||g))return;this.resolvedRelativeTargetAt=Vt.timestamp;const v=this.getClosestProjectingParent();v&&this.linkedParentVersion!==v.layoutVersion&&!v.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&v&&v.layout?this.createRelativeTarget(v,this.layout.layoutBox,v.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=xt(),this.targetWithTransforms=xt()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),HA(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Un(this.target,this.layout.layoutBox),y6(this.target,this.targetDelta)):Un(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&v&&!!v.resumingFrom==!!this.resumingFrom&&!v.options.layoutScroll&&v.target&&this.animationProgress!==1?this.createRelativeTarget(v,this.target,v.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||ym(this.parent.latestValues)||b6(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(u,f,d){this.relativeParent=u,this.linkedParentVersion=u.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=xt(),this.relativeTargetOrigin=xt(),Hu(this.relativeTargetOrigin,f,d,this.options.layoutAnchor||void 0),Un(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var w;const u=this.getLead(),f=!!this.resumingFrom||this!==u;let d=!0;if((this.isProjectionDirty||(w=this.parent)!=null&&w.isProjectionDirty)&&(d=!1),f&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(d=!1),this.resolvedRelativeTargetAt===Vt.timestamp&&(d=!1),d)return;const{layout:h,layoutId:m}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(h||m))return;Un(this.layoutCorrected,this.layout.layoutBox);const g=this.treeScale.x,v=this.treeScale.y;bA(this.layoutCorrected,this.treeScale,this.path,f),u.layout&&!u.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(u.target=u.layout.layoutBox,u.targetWithTransforms=xt());const{target:x}=u;if(!x){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(ov(this.prevProjectionDelta.x,this.projectionDelta.x),ov(this.prevProjectionDelta.y,this.projectionDelta.y)),al(this.projectionDelta,this.layoutCorrected,x,this.latestValues),(this.treeScale.x!==g||this.treeScale.y!==v||!yv(this.projectionDelta.x,this.prevProjectionDelta.x)||!yv(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",x))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var f;if((f=this.options.visualElement)==null||f.scheduleRender(),u){const d=this.getStack();d&&d.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=bs(),this.projectionDelta=bs(),this.projectionDeltaWithTransform=bs()}setAnimationOrigin(u,f=!1,d){const h=this.snapshot,m=h?h.latestValues:{},g={...this.latestValues},v=bs();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!f;const x=xt(),w=h?h.source:void 0,k=this.layout?this.layout.source:void 0,T=w!==k,C=this.getStack(),A=!C||C.members.length<=1,j=!!(T&&!A&&this.options.crossfade===!0&&!this.path.some(bC));this.animationProgress=0;let D;const O=d==null?void 0:d.interpolateProjection(u);this.mixTargetDelta=P=>{const N=P/1e3,R=O==null?void 0:O(N);R?(v.x.translate=R.x,v.x.scale=Ze(u.x.scale,1,N),v.x.origin=u.x.origin,v.x.originPoint=u.x.originPoint,v.y.translate=R.y,v.y.scale=Ze(u.y.scale,1,N),v.y.origin=u.y.origin,v.y.originPoint=u.y.originPoint):(Tv(v.x,u.x,N),Tv(v.y,u.y,N)),this.setTargetDelta(v),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Hu(x,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),gC(this.relativeTarget,this.relativeTargetOrigin,x,N),D&&GA(this.relativeTarget,D)&&(this.isProjectionDirty=!1),D||(D=xt()),Un(D,this.relativeTarget)),T&&(this.animationValues=g,YA(g,m,this.latestValues,N,j,A)),R&&R.rotate!==void 0&&(this.animationValues||(this.animationValues=g),this.animationValues.pathRotation=R.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=N},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){var f,d,h;this.notifyListeners("animationStart"),(f=this.currentAnimation)==null||f.stop(),(h=(d=this.resumingFrom)==null?void 0:d.currentAnimation)==null||h.stop(),this.pendingAnimation&&(Vn(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Ve.update(()=>{Eu.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=Nn(0)),this.motionValue.jump(0,!1),this.currentAnimation=N6(this.motionValue,[0,1e3],{...u,velocity:0,isSync:!0,onUpdate:m=>{this.mixTargetDelta(m),u.onUpdate&&u.onUpdate(m)},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(nC),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:f,target:d,layout:h,latestValues:m}=u;if(!(!f||!d||!h)){if(this!==u&&this.layout&&h&&_6(this.options.animationType,this.layout.layoutBox,h.layoutBox)){d=this.target||xt();const g=tn(this.layout.layoutBox.x);d.x.min=u.target.x.min,d.x.max=d.x.min+g;const v=tn(this.layout.layoutBox.y);d.y.min=u.target.y.min,d.y.max=d.y.min+v}Un(f,d),Su(f,m),al(this.projectionDeltaWithTransform,this.layoutCorrected,f,m)}}registerSharedNode(u,f){this.sharedNodes.has(u)||this.sharedNodes.set(u,new tC),this.sharedNodes.get(u).add(f);const h=f.options.initialPromotionConfig;f.promote({transition:h?h.transition:void 0,preserveFollowOpacity:h&&h.shouldPreserveFollowOpacity?h.shouldPreserveFollowOpacity(f):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var f;const{layoutId:u}=this.options;return u?((f=this.getStack())==null?void 0:f.lead)||this:this}getPrevLead(){var f;const{layoutId:u}=this.options;return u?(f=this.getStack())==null?void 0:f.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:f,preserveFollowOpacity:d}={}){const h=this.getStack();h&&h.promote(this,d),u&&(this.projectionDelta=void 0,this.needsReset=!0),f&&this.setOptions({transition:f})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let f=!1;const{latestValues:d}=u;if((d.z||d.rotate||d.rotateX||d.rotateY||d.rotateZ||d.skewX||d.skewY)&&(f=!0),!f)return;const h={};d.z&&up("z",u,h,this.animationValues);for(let m=0;m<cp.length;m++)up(`rotate${cp[m]}`,u,h,this.animationValues),up(`skew${cp[m]}`,u,h,this.animationValues);u.render();for(const m in h)u.setStaticValue(m,h[m]),this.animationValues&&(this.animationValues[m]=h[m]);u.scheduleRender()}applyProjectionStyles(u,f){if(!this.instance||this.isSVG)return;if(!this.isVisible){u.visibility="hidden";return}const d=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,u.visibility="",u.opacity="",u.pointerEvents=ku(f==null?void 0:f.pointerEvents)||"",u.transform=d?d(this.latestValues,""):"none";return}const h=this.getLead();if(!this.projectionDelta||!this.layout||!h.target){this.options.layoutId&&(u.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,u.pointerEvents=ku(f==null?void 0:f.pointerEvents)||""),this.hasProjected&&!ir(this.latestValues)&&(u.transform=d?d({},""):"none",this.hasProjected=!1);return}u.visibility="";const m=h.animationValues||h.latestValues;this.applyTransformsToTarget();let g=WA(this.projectionDeltaWithTransform,this.treeScale,m);d&&(g=d(m,g)),u.transform=g;const{x:v,y:x}=this.projectionDelta;u.transformOrigin=`${v.origin*100}% ${x.origin*100}% 0`,h.animationValues?u.opacity=h===this?m.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:m.opacityExit:u.opacity=h===this?m.opacity!==void 0?m.opacity:"":m.opacityExit!==void 0?m.opacityExit:0;for(const w in xm){if(m[w]===void 0)continue;const{correct:k,applyTo:T,isCSSVariable:C}=xm[w],A=g==="none"?m[w]:k(m[w],h);if(T){const j=T.length;for(let D=0;D<j;D++)u[T[D]]=A}else C?this.options.visualElement.renderState.vars[w]=A:u[w]=A}this.options.layoutId&&(u.pointerEvents=h===this?ku(f==null?void 0:f.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var f;return(f=u.currentAnimation)==null?void 0:f.stop()}),this.root.nodes.forEach(Sv),this.root.sharedNodes.clear()}}}function aC(e){e.updateLayout()}function rC(e){var n;const t=((n=e.resumeFrom)==null?void 0:n.snapshot)||e.snapshot;if(e.isLead()&&e.layout&&t&&e.hasListeners("didUpdate")){const{layoutBox:a,measuredBox:s}=e.layout,{animationType:l}=e.options,u=t.source!==e.layout.source;if(l==="size")ui(g=>{const v=u?t.measuredBox[g]:t.layoutBox[g],x=tn(v);v.min=a[g].min,v.max=v.min+x});else if(l==="x"||l==="y"){const g=l==="x"?"y":"x";wm(u?t.measuredBox[g]:t.layoutBox[g],a[g])}else _6(l,t.layoutBox,a)&&ui(g=>{const v=u?t.measuredBox[g]:t.layoutBox[g],x=tn(a[g]);v.max=v.min+x,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[g].max=e.relativeTarget[g].min+x)});const f=bs();al(f,a,t.layoutBox);const d=bs();u?al(d,e.applyTransform(s,!0),t.measuredBox):al(d,a,t.layoutBox);const h=!R6(f);let m=!1;if(!e.resumeFrom){const g=e.getClosestProjectingParent();if(g&&!g.resumeFrom){const{snapshot:v,layout:x}=g;if(v&&x){const w=e.options.layoutAnchor||void 0,k=xt();Hu(k,t.layoutBox,v.layoutBox,w);const T=xt();Hu(T,a,x.layoutBox,w),L6(k,T)||(m=!0),g.options.layoutRoot&&(e.relativeTarget=T,e.relativeTargetOrigin=k,e.relativeParent=g)}}}e.notifyListeners("didUpdate",{layout:a,snapshot:t,delta:d,layoutDelta:f,hasLayoutChanged:h,hasRelativeLayoutChanged:m})}else if(e.isLead()){const{onExitComplete:a}=e.options;a&&a()}e.options.transition=void 0}function sC(e){e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||(e.isSharedProjectionDirty=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty)),e.isTransformDirty||(e.isTransformDirty=e.parent.isTransformDirty))}function oC(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function lC(e){e.clearSnapshot()}function Sv(e){e.clearMeasurements()}function cC(e){e.isLayoutDirty=!0,e.updateLayout()}function kv(e){e.isLayoutDirty=!1}function uC(e){e.isAnimationBlocked&&e.layout&&!e.isLayoutDirty&&(e.snapshot=e.layout,e.isLayoutDirty=!0)}function dC(e){const{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify("BeforeLayoutMeasure"),e.resetTransform()}function Ev(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function fC(e){e.resolveTargetDelta()}function hC(e){e.calcProjection()}function pC(e){e.resetSkewAndRotation()}function mC(e){e.removeLeadSnapshot()}function Tv(e,t,n){e.translate=Ze(t.translate,0,n),e.scale=Ze(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint}function Av(e,t,n,a){e.min=Ze(t.min,n.min,a),e.max=Ze(t.max,n.max,a)}function gC(e,t,n,a){Av(e.x,t.x,n.x,a),Av(e.y,t.y,n.y,a)}function bC(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}const yC={duration:.45,ease:[.4,0,.1,1]},Cv=e=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),Mv=Cv("applewebkit/")&&!Cv("chrome/")?Math.round:ln;function jv(e){e.min=Mv(e.min),e.max=Mv(e.max)}function vC(e){jv(e.x),jv(e.y)}function _6(e,t,n){return e==="position"||e==="preserve-aspect"&&!$A(bv(t),bv(n),.2)}function xC(e){var t;return e!==e.root&&((t=e.scroll)==null?void 0:t.wasRoot)}const wC=P6({attachResizeListener:(e,t)=>xl(e,"resize",t),measureScroll:()=>{var e,t;return{x:document.documentElement.scrollLeft||((e=document.body)==null?void 0:e.scrollLeft)||0,y:document.documentElement.scrollTop||((t=document.body)==null?void 0:t.scrollTop)||0}},checkIsScrollRoot:()=>!0}),dp={current:void 0},B6=P6({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!dp.current){const e=new wC({});e.mount(window),e.setOptions({layoutScroll:!0}),dp.current=e}return dp.current},resetTransform:(e,t)=>{e.style.transform=t!==void 0?t:"none"},checkIsScrollRoot:e=>window.getComputedStyle(e).position==="fixed"}),Ll=E.createContext({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"});function Ov(e,t){if(typeof e=="function")return e(t);e!=null&&(e.current=t)}function SC(...e){return t=>{let n=!1;const a=e.map(s=>{const l=Ov(s,t);return!n&&typeof l=="function"&&(n=!0),l});if(n)return()=>{for(let s=0;s<a.length;s++){const l=a[s];typeof l=="function"?l():Ov(e[s],null)}}}}function kC(...e){return E.useCallback(SC(...e),e)}class EC extends E.Component{getSnapshotBeforeUpdate(t){const n=this.props.childRef.current;if(il(n)&&t.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const a=n.offsetParent,s=il(a)&&a.offsetWidth||0,l=il(a)&&a.offsetHeight||0,u=getComputedStyle(n),f=this.props.sizeRef.current;f.height=parseFloat(u.height),f.width=parseFloat(u.width),f.top=n.offsetTop,f.left=n.offsetLeft,f.right=s-f.width-f.left,f.bottom=l-f.height-f.top,f.direction=u.direction}return null}componentDidUpdate(){}render(){return this.props.children}}function TC({children:e,isPresent:t,anchorX:n,anchorY:a,root:s,pop:l}){var v;const u=E.useId(),f=E.useRef(null),d=E.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:h}=E.useContext(Ll),m=l!==!1?((v=e.props)==null?void 0:v.ref)??(e==null?void 0:e.ref):void 0,g=kC(f,m);return E.useInsertionEffect(()=>{const{width:x,height:w,top:k,left:T,right:C,bottom:A,direction:j}=d.current;if(t||l===!1||!f.current||!x||!w)return;const D=j==="rtl",O=n==="left"?D?`right: ${C}`:`left: ${T}`:D?`left: ${T}`:`right: ${C}`,P=a==="bottom"?`bottom: ${A}`:`top: ${k}`;f.current.dataset.motionPopId=u;const N=document.createElement("style");h&&(N.nonce=h);const R=s??document.head;return R.appendChild(N),N.sheet&&N.sheet.insertRule(`
          [data-motion-pop-id="${u}"] {
            position: absolute !important;
            width: ${x}px !important;
            height: ${w}px !important;
            ${O}px !important;
            ${P}px !important;
          }
        `),()=>{var G;(G=f.current)==null||G.removeAttribute("data-motion-pop-id"),R.contains(N)&&R.removeChild(N)}},[t]),b.jsx(EC,{isPresent:t,childRef:f,sizeRef:d,pop:l,children:l===!1?e:E.cloneElement(e,{ref:g})})}const AC=({children:e,initial:t,isPresent:n,onExitComplete:a,custom:s,presenceAffectsLayout:l,mode:u,anchorX:f,anchorY:d,root:h})=>{const m=ja(CC),g=E.useId(),v=E.useRef(n),x=E.useRef(a);jl(()=>{v.current=n,x.current=a});let w=!0,k=E.useMemo(()=>(w=!1,{id:g,initial:t,isPresent:n,custom:s,onExitComplete:T=>{m.set(T,!0);for(const C of m.values())if(!C)return;a&&a()},register:T=>(m.set(T,!1),()=>{var C;m.delete(T),!v.current&&!m.size&&((C=x.current)==null||C.call(x))})}),[n,m,a]);return l&&w&&(k={...k}),E.useMemo(()=>{m.forEach((T,C)=>m.set(C,!1))},[n]),E.useEffect(()=>{!n&&!m.size&&a&&a()},[n]),e=b.jsx(TC,{pop:u==="popLayout",isPresent:n,anchorX:f,anchorY:d,root:h,children:e}),b.jsx(dd.Provider,{value:k,children:e})};function CC(){return new Map}function I6(e=!0){const t=E.useContext(dd);if(t===null)return[!0,null];const{isPresent:n,onExitComplete:a,register:s}=t,l=E.useId();E.useEffect(()=>{if(e)return s(l)},[e]);const u=E.useCallback(()=>e&&a&&a(l),[l,a,e]);return!n&&a?[!1,u]:[!0]}const tu=e=>e.key||"";function zv(e){const t=[];return E.Children.forEach(e,n=>{E.isValidElement(n)&&t.push(n)}),t}const Dl=({children:e,custom:t,initial:n=!0,onExitComplete:a,presenceAffectsLayout:s=!0,mode:l="sync",propagate:u=!1,anchorX:f="left",anchorY:d="top",root:h})=>{const[m,g]=I6(u),v=E.useMemo(()=>zv(e),[e]),x=u&&!m?[]:v.map(tu),w=E.useRef(!0),k=E.useRef(v),T=ja(()=>new Map),C=E.useRef(new Set),[A,j]=E.useState(v),[D,O]=E.useState(v);jl(()=>{w.current=!1,k.current=v;for(let R=0;R<D.length;R++){const G=tu(D[R]);x.includes(G)?(T.delete(G),C.current.delete(G)):T.get(G)!==!0&&T.set(G,!1)}},[D,x.length,x.join("-")]);const P=[];if(v!==A){let R=[...v];for(let G=0;G<D.length;G++){const F=D[G],$=tu(F);x.includes($)||(R.splice(G,0,F),P.push(F))}return l==="wait"&&P.length&&(R=P),O(zv(R)),j(v),null}const{forceRender:N}=E.useContext(lg);return b.jsx(b.Fragment,{children:D.map(R=>{const G=tu(R),F=u&&!m?!1:v===D||x.includes(G),$=()=>{if(C.current.has(G))return;if(T.has(G))C.current.add(G),T.set(G,!0);else return;let Z=!0;T.forEach(ee=>{ee||(Z=!1)}),Z&&(N==null||N(),O(k.current),u&&(g==null||g()),a&&a())};return b.jsx(AC,{isPresent:F,initial:!w.current||n?void 0:!1,custom:t,presenceAffectsLayout:s,mode:l,root:h,onExitComplete:F?void 0:$,anchorX:f,anchorY:d,children:R},G)})})},$6=E.createContext({strict:!1}),Rv={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let Lv=!1;function MC(){if(Lv)return;const e={};for(const t in Rv)e[t]={isEnabled:n=>Rv[t].some(a=>!!n[a])};h6(e),Lv=!0}function H6(){return MC(),pA()}function jC(e){const t=H6();for(const n in e)t[n]={...t[n],...e[n]};h6(t)}const OC=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Uu(e){return e.startsWith("while")||e.startsWith("drag")&&e!=="draggable"||e.startsWith("layout")||e.startsWith("onTap")||e.startsWith("onPan")||e.startsWith("onLayout")||OC.has(e)}let U6=e=>!Uu(e);function zC(e){typeof e=="function"&&(U6=t=>t.startsWith("on")?!Uu(t):e(t))}try{zC(require("@emotion/is-prop-valid").default)}catch{}function RC(e,t,n){const a={};for(const s in e)s==="values"&&typeof e.values=="object"||mt(e[s])||(U6(s)||n===!0&&Uu(s)||!t&&!Uu(s)||e.draggable&&s.startsWith("onDrag"))&&(a[s]=e[s]);return a}const yd=E.createContext({});function LC(e,t){if(bd(e)){const{initial:n,animate:a}=e;return{initial:n===!1||vl(n)?n:void 0,animate:vl(a)?a:void 0}}return e.inherit!==!1?t:{}}function DC(e){const{initial:t,animate:n}=LC(e,E.useContext(yd));return E.useMemo(()=>({initial:t,animate:n}),[Dv(t),Dv(n)])}function Dv(e){return Array.isArray(e)?e.join(" "):e}const $g=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function F6(e,t,n){for(const a in t)!mt(t[a])&&!w6(a,n)&&(e[a]=t[a])}function NC({transformTemplate:e},t){return E.useMemo(()=>{const n=$g();return Bg(n,t,e),Object.assign({},n.vars,n.style)},[t])}function VC(e,t){const n=e.style||{},a={};return F6(a,n,e),Object.assign(a,NC(e,t)),a}function PC(e,t){const n={},a=VC(e,t);return e.drag&&e.dragListener!==!1&&(n.draggable=!1,a.userSelect=a.WebkitUserSelect=a.WebkitTouchCallout="none",a.touchAction=e.drag===!0?"none":`pan-${e.drag==="x"?"y":"x"}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(n.tabIndex=0),n.style=a,n}const q6=()=>({...$g(),attrs:{}});function _C(e,t,n,a){const s=E.useMemo(()=>{const l=q6();return k6(l,t,T6(a),e.transformTemplate,e.style),{...l.attrs,style:{...l.style}}},[t]);if(e.style){const l={};F6(l,e.style,e),s.style={...l,...s.style}}return s}const BC=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Hg(e){return typeof e!="string"||e.includes("-")?!1:!!(BC.indexOf(e)>-1||/[A-Z]/u.test(e))}function IC(e,t,n,{latestValues:a},s,l=!1,u){const d=(u??Hg(e)?_C:PC)(t,a,s,e),h=RC(t,typeof e=="string",l),m=e!==E.Fragment?{...h,...d,ref:n}:{},{children:g}=t,v=E.useMemo(()=>mt(g)?g.get():g,[g]);return E.createElement(e,{...m,children:v})}function $C({scrapeMotionValuesFromProps:e,createRenderState:t},n,a,s){return{latestValues:HC(n,a,s,e),renderState:t()}}function HC(e,t,n,a){const s={},l=a(e,{});for(const v in l)s[v]=ku(l[v]);let{initial:u,animate:f}=e;const d=bd(e),h=d6(e);t&&h&&!d&&e.inherit!==!1&&(u===void 0&&(u=t.initial),f===void 0&&(f=t.animate));let m=n?n.initial===!1:!1;m=m||u===!1;const g=m?f:u;if(g&&typeof g!="boolean"&&!gd(g)){const v=Array.isArray(g)?g:[g];for(let x=0;x<v.length;x++){const w=Og(e,v[x]);if(w){const{transitionEnd:k,transition:T,...C}=w;for(const A in C){let j=C[A];if(Array.isArray(j)){const D=m?j.length-1:0;j=j[D]}j!==null&&(s[A]=j)}for(const A in k)s[A]=k[A]}}}return s}const G6=e=>(t,n)=>{const a=E.useContext(yd),s=E.useContext(dd),l=()=>$C(e,t,a,s);return n?l():ja(l)},UC=G6({scrapeMotionValuesFromProps:Ig,createRenderState:$g}),FC=G6({scrapeMotionValuesFromProps:A6,createRenderState:q6}),qC=Symbol.for("motionComponentSymbol");function GC(e,t,n){const a=E.useRef(n);E.useInsertionEffect(()=>{a.current=n});const s=E.useRef(null);return E.useCallback(l=>{var f;l&&((f=e.onMount)==null||f.call(e,l)),t&&(l?t.mount(l):t.unmount());const u=a.current;if(typeof u=="function")if(l){const d=u(l);typeof d=="function"&&(s.current=d)}else s.current?(s.current(),s.current=null):u(l);else u&&(u.current=l)},[t])}const W6=E.createContext({});function ps(e){return e&&typeof e=="object"&&Object.prototype.hasOwnProperty.call(e,"current")}function WC(e,t,n,a,s,l){var j,D;const{visualElement:u}=E.useContext(yd),f=E.useContext($6),d=E.useContext(dd),h=E.useContext(Ll),m=h.reducedMotion,g=h.skipAnimations,v=E.useRef(null),x=E.useRef(!1);a=a||f.renderer,!v.current&&a&&(v.current=a(e,{visualState:t,parent:u,props:n,presenceContext:d,blockInitialAnimation:d?d.initial===!1:!1,reducedMotionConfig:m,skipAnimations:g,isSVG:l}),x.current&&v.current&&(v.current.manuallyAnimateOnMount=!0));const w=v.current,k=E.useContext(W6);w&&!w.projection&&s&&(w.type==="html"||w.type==="svg")&&KC(v.current,n,s,k);const T=E.useRef(!1);E.useInsertionEffect(()=>{w&&T.current&&w.update(n,d)});const C=n[Q5],A=E.useRef(!!C&&typeof window<"u"&&!((j=window.MotionHandoffIsComplete)!=null&&j.call(window,C))&&((D=window.MotionHasOptimisedAnimation)==null?void 0:D.call(window,C)));return jl(()=>{x.current=!0,w&&(T.current=!0,window.MotionIsMounted=!0,w.updateFeatures(),w.scheduleRenderMicrotask(),A.current&&w.animationState&&w.animationState.animateChanges())}),E.useEffect(()=>{w&&(!A.current&&w.animationState&&w.animationState.animateChanges(),A.current&&(queueMicrotask(()=>{var O;(O=window.MotionHandoffMarkAsComplete)==null||O.call(window,C)}),A.current=!1),w.enteringChildren=void 0)}),w}function KC(e,t,n,a){const{layoutId:s,layout:l,drag:u,dragConstraints:f,layoutScroll:d,layoutRoot:h,layoutAnchor:m,layoutCrossfade:g}=t;e.projection=new n(e.latestValues,t["data-framer-portal-id"]?void 0:K6(e.parent)),e.projection.setOptions({layoutId:s,layout:l,alwaysMeasureLayout:!!u||f&&ps(f),visualElement:e,animationType:typeof l=="string"?l:"both",initialPromotionConfig:a,crossfade:g,layoutScroll:d,layoutRoot:h,layoutAnchor:m})}function K6(e){if(e)return e.options.allowProjection!==!1?e.projection:K6(e.parent)}function fp(e,{forwardMotionProps:t=!1,type:n}={},a,s){a&&jC(a);const l=n?n==="svg":Hg(e),u=l?FC:UC;function f(h,m){let g;const v={...E.useContext(Ll),...h,layoutId:YC(h)},{isStatic:x}=v,w=DC(h),k=u(h,x);if(!x&&typeof window<"u"){XC();const T=ZC(v);g=T.MeasureLayout,w.visualElement=WC(e,k,v,s,T.ProjectionNode,l)}return b.jsxs(yd.Provider,{value:w,children:[g&&w.visualElement?b.jsx(g,{visualElement:w.visualElement,...v}):null,IC(e,h,GC(k,w.visualElement,m),k,x,t,l)]})}f.displayName=`motion.${typeof e=="string"?e:`create(${e.displayName??e.name??""})`}`;const d=E.forwardRef(f);return d[qC]=e,d}function YC({layoutId:e}){const t=E.useContext(lg).id;return t&&e!==void 0?t+"-"+e:e}function XC(e,t){E.useContext($6).strict}function ZC(e){const t=H6(),{drag:n,layout:a}=t;if(!n&&!a)return{};const s={...n,...a};return{MeasureLayout:n!=null&&n.isEnabled(e)||a!=null&&a.isEnabled(e)?s.MeasureLayout:void 0,ProjectionNode:s.ProjectionNode}}function QC(e,t){if(typeof Proxy>"u")return fp;const n=new Map,a=(l,u)=>fp(l,u,e,t),s=(l,u)=>a(l,u);return new Proxy(s,{get:(l,u)=>u==="create"?a:(n.has(u)||n.set(u,fp(u,void 0,e,t)),n.get(u))})}const JC=(e,t)=>t.isSVG??Hg(e)?new C6(t):new S6(t,{allowProjection:e!==E.Fragment});class eM extends La{constructor(t){super(t),t.animationState||(t.animationState=NA(t))}updateAnimationControlsSubscription(){const{animate:t}=this.node.getProps();gd(t)&&(this.unmountControls=t.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:t}=this.node.getProps(),{animate:n}=this.node.prevProps||{};t!==n&&this.updateAnimationControlsSubscription()}unmount(){var t;this.node.animationState.reset(),(t=this.unmountControls)==null||t.call(this)}}let tM=0;class nM extends La{constructor(){super(...arguments),this.id=tM++,this.isExitComplete=!1}update(){var l;if(!this.node.presenceContext)return;const{isPresent:t,onExitComplete:n}=this.node.presenceContext,{isPresent:a}=this.node.prevPresenceContext||{};if(!this.node.animationState||t===a)return;if(t&&a===!1){if(this.isExitComplete){const{initial:u,custom:f}=this.node.getProps();if(typeof u=="string"||typeof u=="object"&&u!==null&&!Array.isArray(u)){const d=cr(this.node,u,f);if(d){const{transition:h,transitionEnd:m,...g}=d;for(const v in g)(l=this.node.getValue(v))==null||l.jump(g[v])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const s=this.node.animationState.setActive("exit",!t);n&&!t&&s.then(()=>{this.isExitComplete=!0,n(this.id)})}mount(){const{register:t,onExitComplete:n}=this.node.presenceContext||{};n&&n(this.id),t&&(this.unmount=t(this.id))}unmount(){}}const iM={animation:{Feature:eM},exit:{Feature:nM}};function Nl(e){return{point:{x:e.pageX,y:e.pageY}}}const aM=e=>t=>Ng(t)&&e(t,Nl(t));function rl(e,t,n,a){return xl(e,t,aM(n),a)}const Y6=({current:e})=>e?e.ownerDocument.defaultView:null,Nv=(e,t)=>Math.abs(e-t);function rM(e,t){const n=Nv(e.x,t.x),a=Nv(e.y,t.y);return Math.sqrt(n**2+a**2)}const Vv=new Set(["auto","scroll"]);class X6{constructor(t,n,{transformPagePoint:a,contextWindow:s=window,dragSnapToOrigin:l=!1,distanceThreshold:u=3,element:f}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=w=>{this.handleScroll(w.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=nu(this.lastRawMoveEventInfo,this.transformPagePoint));const w=hp(this.lastMoveEventInfo,this.history),k=this.startEvent!==null,T=rM(w.offset,{x:0,y:0})>=this.distanceThreshold;if(!k&&!T)return;const{point:C}=w,{timestamp:A}=Vt;this.history.push({...C,timestamp:A});const{onStart:j,onMove:D}=this.handlers;k||(j&&j(this.lastMoveEvent,w),this.startEvent=this.lastMoveEvent),D&&D(this.lastMoveEvent,w)},this.handlePointerMove=(w,k)=>{this.lastMoveEvent=w,this.lastRawMoveEventInfo=k,this.lastMoveEventInfo=nu(k,this.transformPagePoint),Ve.update(this.updatePoint,!0)},this.handlePointerUp=(w,k)=>{this.end();const{onEnd:T,onSessionEnd:C,resumeAnimation:A}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&A&&A(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const j=hp(w.type==="pointercancel"?this.lastMoveEventInfo:nu(k,this.transformPagePoint),this.history);this.startEvent&&T&&T(w,j),C&&C(w,j)},!Ng(t))return;this.dragSnapToOrigin=l,this.handlers=n,this.transformPagePoint=a,this.distanceThreshold=u,this.contextWindow=s||window;const d=Nl(t),h=nu(d,this.transformPagePoint),{point:m}=h,{timestamp:g}=Vt;this.history=[{...m,timestamp:g}];const{onSessionStart:v}=n;v&&v(t,hp(h,this.history));const x={passive:!0,capture:!0};this.removeListeners=Ol(rl(this.contextWindow,"pointermove",this.handlePointerMove,x),rl(this.contextWindow,"pointerup",this.handlePointerUp,x),rl(this.contextWindow,"pointercancel",this.handlePointerUp,x)),f&&this.startScrollTracking(f)}startScrollTracking(t){let n=t.parentElement;for(;n;){const a=getComputedStyle(n);(Vv.has(a.overflowX)||Vv.has(a.overflowY))&&this.scrollPositions.set(n,{x:n.scrollLeft,y:n.scrollTop}),n=n.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(t){const n=this.scrollPositions.get(t);if(!n)return;const a=t===window,s=a?{x:window.scrollX,y:window.scrollY}:{x:t.scrollLeft,y:t.scrollTop},l={x:s.x-n.x,y:s.y-n.y};l.x===0&&l.y===0||(a?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=l.x,this.lastMoveEventInfo.point.y+=l.y):this.history.length>0&&(this.history[0].x-=l.x,this.history[0].y-=l.y),this.scrollPositions.set(t,s),Ve.update(this.updatePoint,!0))}updateHandlers(t){this.handlers=t}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Vn(this.updatePoint)}}function nu(e,t){return t?{point:t(e.point)}:e}function Pv(e,t){return{x:e.x-t.x,y:e.y-t.y}}function hp({point:e},t){return{point:e,delta:Pv(e,Z6(t)),offset:Pv(e,sM(t)),velocity:oM(t,.1)}}function sM(e){return e[0]}function Z6(e){return e[e.length-1]}function oM(e,t){if(e.length<2)return{x:0,y:0};let n=e.length-1,a=null;const s=Z6(e);for(;n>=0&&(a=e[n],!(s.timestamp-a.timestamp>cn(t)));)n--;if(!a)return{x:0,y:0};a===e[0]&&e.length>2&&s.timestamp-a.timestamp>cn(t)*2&&(a=e[1]);const l=Dn(s.timestamp-a.timestamp);if(l===0)return{x:0,y:0};const u={x:(s.x-a.x)/l,y:(s.y-a.y)/l};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}function lM(e,{min:t,max:n},a){return t!==void 0&&e<t?e=a?Ze(t,e,a.min):Math.max(e,t):n!==void 0&&e>n&&(e=a?Ze(n,e,a.max):Math.min(e,n)),e}function _v(e,t,n){return{min:t!==void 0?e.min+t:void 0,max:n!==void 0?e.max+n-(e.max-e.min):void 0}}function cM(e,{top:t,left:n,bottom:a,right:s}){return{x:_v(e.x,n,s),y:_v(e.y,t,a)}}function Bv(e,t){let n=t.min-e.min,a=t.max-e.max;return t.max-t.min<e.max-e.min&&([n,a]=[a,n]),{min:n,max:a}}function uM(e,t){return{x:Bv(e.x,t.x),y:Bv(e.y,t.y)}}function dM(e,t){let n=.5;const a=tn(e),s=tn(t);return s>a?n=hr(t.min,t.max-a,e.min):a>s&&(n=hr(e.min,e.max-s,t.min)),Jn(0,1,n)}function fM(e,t){const n={};return t.min!==void 0&&(n.min=t.min-e.min),t.max!==void 0&&(n.max=t.max-e.min),n}const Sm=.35;function hM(e=Sm){return e===!1?e=0:e===!0&&(e=Sm),{x:Iv(e,"left","right"),y:Iv(e,"top","bottom")}}function Iv(e,t,n){return{min:$v(e,t),max:$v(e,n)}}function $v(e,t){return typeof e=="number"?e:e[t]||0}const pM=new WeakMap;class mM{constructor(t){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=xt(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=t}start(t,{snapToCursor:n=!1,distanceThreshold:a}={}){const{presenceContext:s}=this.visualElement;if(s&&s.isPresent===!1)return;const l=g=>{n&&this.snapToCursor(Nl(g).point),this.stopAnimation()},u=(g,v)=>{const{drag:x,dragPropagation:w,onDragStart:k}=this.getProps();if(x&&!w&&(this.openDragLock&&this.openDragLock(),this.openDragLock=qT(x),!this.openDragLock))return;this.latestPointerEvent=g,this.latestPanInfo=v,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),ui(C=>{let A=this.getAxisMotionValue(C).get()||0;if(bi.test(A)){const{projection:j}=this.visualElement;if(j&&j.layout){const D=j.layout.layoutBox[C];D&&(A=tn(D)*(parseFloat(A)/100))}}this.originPoint[C]=A}),k&&Ve.update(()=>k(g,v),!1,!0),fm(this.visualElement,"transform");const{animationState:T}=this.visualElement;T&&T.setActive("whileDrag",!0)},f=(g,v)=>{this.latestPointerEvent=g,this.latestPanInfo=v;const{dragPropagation:x,dragDirectionLock:w,onDirectionLock:k,onDrag:T}=this.getProps();if(!x&&!this.openDragLock)return;const{offset:C}=v;if(w&&this.currentDirection===null){this.currentDirection=bM(C),this.currentDirection!==null&&k&&k(this.currentDirection);return}this.updateAxis("x",v.point,C),this.updateAxis("y",v.point,C),this.visualElement.render(),T&&Ve.update(()=>T(g,v),!1,!0)},d=(g,v)=>{this.latestPointerEvent=g,this.latestPanInfo=v,this.stop(g,v),this.latestPointerEvent=null,this.latestPanInfo=null},h=()=>{const{dragSnapToOrigin:g}=this.getProps();(g||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:m}=this.getProps();this.panSession=new X6(t,{onSessionStart:l,onStart:u,onMove:f,onSessionEnd:d,resumeAnimation:h},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:m,distanceThreshold:a,contextWindow:Y6(this.visualElement),element:this.visualElement.current})}stop(t,n){const a=t||this.latestPointerEvent,s=n||this.latestPanInfo,l=this.isDragging;if(this.cancel(),!l||!s||!a)return;const{velocity:u}=s;this.startAnimation(u);const{onDragEnd:f}=this.getProps();f&&Ve.postRender(()=>f(a,s))}cancel(){this.isDragging=!1;const{projection:t,animationState:n}=this.visualElement;t&&(t.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:a}=this.getProps();!a&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),n&&n.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(t,n,a){const{drag:s}=this.getProps();if(!a||!iu(t,s,this.currentDirection))return;const l=this.getAxisMotionValue(t);let u=this.originPoint[t]+a[t];this.constraints&&this.constraints[t]&&(u=lM(u,this.constraints[t],this.elastic[t])),l.set(u)}resolveConstraints(){var l;const{dragConstraints:t,dragElastic:n}=this.getProps(),a=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(l=this.visualElement.projection)==null?void 0:l.layout,s=this.constraints;t&&ps(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&a?this.constraints=cM(a.layoutBox,t):this.constraints=!1,this.elastic=hM(n),s!==this.constraints&&!ps(t)&&a&&this.constraints&&!this.hasMutatedConstraints&&ui(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=fM(a.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:t,onMeasureDragConstraints:n}=this.getProps();if(!t||!ps(t))return!1;const a=t.current,{projection:s}=this.visualElement;if(!s||!s.layout)return!1;s.root&&(s.root.scroll=void 0,s.root.updateScroll());const l=yA(a,s.root,this.visualElement.getTransformPagePoint());let u=uM(s.layout.layoutBox,l);if(n){const f=n(mA(u));this.hasMutatedConstraints=!!f,f&&(u=g6(f))}return u}startAnimation(t){const{drag:n,dragMomentum:a,dragElastic:s,dragTransition:l,dragSnapToOrigin:u,onDragTransitionEnd:f}=this.getProps(),d=this.constraints||{},h=ui(m=>{if(!iu(m,n,this.currentDirection))return;let g=d&&d[m]||{};(u===!0||u===m)&&(g={min:0,max:0});const v=s?200:1e6,x=s?40:1e7,w={type:"inertia",velocity:a?t[m]:0,bounceStiffness:v,bounceDamping:x,timeConstant:750,restDelta:1,restSpeed:10,...l,...g};return this.startAxisValueAnimation(m,w)});return Promise.all(h).then(f)}startAxisValueAnimation(t,n){const a=this.getAxisMotionValue(t);return fm(this.visualElement,t),a.start(jg(t,a,0,n,this.visualElement,!1))}stopAnimation(){ui(t=>this.getAxisMotionValue(t).stop())}getAxisMotionValue(t){const n=`_drag${t.toUpperCase()}`,s=this.visualElement.getProps()[n];return s||this.visualElement.getValue(t,this.visualElement.latestValues[t]??0)}snapToCursor(t){ui(n=>{const{drag:a}=this.getProps();if(!iu(n,a,this.currentDirection))return;const{projection:s}=this.visualElement,l=this.getAxisMotionValue(n);if(s&&s.layout){const{min:u,max:f}=s.layout.layoutBox[n],d=l.get()||0;l.set(t[n]-Ze(u,f,.5)+d)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:t,dragConstraints:n}=this.getProps(),{projection:a}=this.visualElement;if(!ps(n)||!a||!this.constraints)return;this.stopAnimation();const s={x:0,y:0};ui(u=>{const f=this.getAxisMotionValue(u);if(f&&this.constraints!==!1){const d=f.get();s[u]=dM({min:d,max:d},this.constraints[u])}});const{transformTemplate:l}=this.visualElement.getProps();this.visualElement.current.style.transform=l?l({},""):"none",a.root&&a.root.updateScroll(),a.updateLayout(),this.constraints=!1,this.resolveConstraints(),ui(u=>{if(!iu(u,t,null))return;const f=this.getAxisMotionValue(u),{min:d,max:h}=this.constraints[u];f.set(Ze(d,h,s[u]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;pM.set(this.visualElement,this);const t=this.visualElement.current,n=rl(t,"pointerdown",h=>{const{drag:m,dragListener:g=!0}=this.getProps(),v=h.target,x=v!==t&&ZT(v);m&&g&&!x&&this.start(h)});let a;const s=()=>{const{dragConstraints:h}=this.getProps();ps(h)&&h.current&&(this.constraints=this.resolveRefConstraints(),a||(a=gM(t,h.current,()=>this.scalePositionWithinConstraints())))},{projection:l}=this.visualElement,u=l.addEventListener("measure",s);l&&!l.layout&&(l.root&&l.root.updateScroll(),l.updateLayout()),Ve.read(s);const f=xl(window,"resize",()=>this.scalePositionWithinConstraints()),d=l.addEventListener("didUpdate",({delta:h,hasLayoutChanged:m})=>{this.isDragging&&m&&(ui(g=>{const v=this.getAxisMotionValue(g);v&&(this.originPoint[g]+=h[g].translate,v.set(v.get()+h[g].translate))}),this.visualElement.render())});return()=>{f(),n(),u(),d&&d(),a&&a()}}getProps(){const t=this.visualElement.getProps(),{drag:n=!1,dragDirectionLock:a=!1,dragPropagation:s=!1,dragConstraints:l=!1,dragElastic:u=Sm,dragMomentum:f=!0}=t;return{...t,drag:n,dragDirectionLock:a,dragPropagation:s,dragConstraints:l,dragElastic:u,dragMomentum:f}}}function Hv(e){let t=!0;return()=>{if(t){t=!1;return}e()}}function gM(e,t,n){const a=bm(e,Hv(n)),s=bm(t,Hv(n));return()=>{a(),s()}}function iu(e,t,n){return(t===!0||t===e)&&(n===null||n===e)}function bM(e,t=10){let n=null;return Math.abs(e.y)>t?n="y":Math.abs(e.x)>t&&(n="x"),n}class yM extends La{constructor(t){super(t),this.removeGroupControls=ln,this.removeListeners=ln,this.controls=new mM(t)}mount(){const{dragControls:t}=this.node.getProps();t&&(this.removeGroupControls=t.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||ln}update(){const{dragControls:t}=this.node.getProps(),{dragControls:n}=this.node.prevProps||{};t!==n&&(this.removeGroupControls(),t&&(this.removeGroupControls=t.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const pp=e=>(t,n)=>{e&&Ve.update(()=>e(t,n),!1,!0)};class vM extends La{constructor(){super(...arguments),this.removePointerDownListener=ln}onPointerDown(t){this.session=new X6(t,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Y6(this.node)})}createPanHandlers(){const{onPanSessionStart:t,onPanStart:n,onPan:a,onPanEnd:s}=this.node.getProps();return{onSessionStart:pp(t),onStart:pp(n),onMove:pp(a),onEnd:(l,u)=>{delete this.session,s&&Ve.postRender(()=>s(l,u))}}}mount(){this.removePointerDownListener=rl(this.node.current,"pointerdown",t=>this.onPointerDown(t))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let mp=!1;class xM extends E.Component{componentDidMount(){const{visualElement:t,layoutGroup:n,switchLayoutGroup:a,layoutId:s}=this.props,{projection:l}=t;l&&(n.group&&n.group.add(l),a&&a.register&&s&&a.register(l),mp&&l.root.didUpdate(),l.addEventListener("animationComplete",()=>{this.safeToRemove()}),l.setOptions({...l.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),Eu.hasEverUpdated=!0}getSnapshotBeforeUpdate(t){const{layoutDependency:n,visualElement:a,drag:s,isPresent:l}=this.props,{projection:u}=a;return u&&(u.isPresent=l,t.layoutDependency!==n&&u.setOptions({...u.options,layoutDependency:n}),mp=!0,s||t.layoutDependency!==n||n===void 0||t.isPresent!==l?u.willUpdate():this.safeToRemove(),t.isPresent!==l&&(l?u.promote():u.relegate()||Ve.postRender(()=>{const f=u.getStack();(!f||!f.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:t,layoutAnchor:n}=this.props,{projection:a}=t;a&&(a.options.layoutAnchor=n,a.root.didUpdate(),Ts.postRender(()=>{!a.currentAnimation&&a.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:t,layoutGroup:n,switchLayoutGroup:a}=this.props,{projection:s}=t;mp=!0,s&&(s.scheduleCheckAfterUnmount(),n&&n.group&&n.group.remove(s),a&&a.deregister&&a.deregister(s))}safeToRemove(){const{safeToRemove:t}=this.props;t&&t()}render(){return null}}function Q6(e){const[t,n]=I6(),a=E.useContext(lg);return b.jsx(xM,{...e,layoutGroup:a,switchLayoutGroup:E.useContext(W6),isPresent:t,safeToRemove:n})}const wM={pan:{Feature:vM},drag:{Feature:yM,ProjectionNode:B6,MeasureLayout:Q6}};function Uv(e,t,n){const{props:a}=e;e.animationState&&a.whileHover&&e.animationState.setActive("whileHover",n==="Start");const s="onHover"+n,l=a[s];l&&Ve.postRender(()=>l(t,Nl(t)))}class SM extends La{mount(){const{current:t}=this.node;t&&(this.unmount=WT(t,(n,a)=>(Uv(this.node,a,"Start"),s=>Uv(this.node,s,"End"))))}unmount(){}}class kM extends La{constructor(){super(...arguments),this.isActive=!1}onFocus(){let t=!1;try{t=this.node.current.matches(":focus-visible")}catch{t=!0}!t||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Ol(xl(this.node.current,"focus",()=>this.onFocus()),xl(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Fv(e,t,n){const{props:a}=e;if(e.current instanceof HTMLButtonElement&&e.current.disabled)return;e.animationState&&a.whileTap&&e.animationState.setActive("whileTap",n==="Start");const s="onTap"+(n==="End"?"":n),l=a[s];l&&Ve.postRender(()=>l(t,Nl(t)))}class EM extends La{mount(){const{current:t}=this.node;if(!t)return;const{globalTapTarget:n,propagate:a}=this.node.props;this.unmount=JT(t,(s,l)=>(Fv(this.node,l,"Start"),(u,{success:f})=>Fv(this.node,u,f?"End":"Cancel")),{useGlobalTarget:n,stopPropagation:(a==null?void 0:a.tap)===!1})}unmount(){}}const km=new WeakMap,gp=new WeakMap,TM=e=>{const t=km.get(e.target);t&&t(e)},AM=e=>{e.forEach(TM)};function CM({root:e,...t}){const n=e||document;gp.has(n)||gp.set(n,{});const a=gp.get(n),s=JSON.stringify(t);return a[s]||(a[s]=new IntersectionObserver(AM,{root:e,...t})),a[s]}function MM(e,t,n){const a=CM(t);return km.set(e,n),a.observe(e),()=>{km.delete(e),a.unobserve(e)}}const jM={some:0,all:1};class OM extends La{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var d;(d=this.stopObserver)==null||d.call(this);const{viewport:t={}}=this.node.getProps(),{root:n,margin:a,amount:s="some",once:l}=t,u={root:n?n.current:void 0,rootMargin:a,threshold:typeof s=="number"?s:jM[s]},f=h=>{const{isIntersecting:m}=h;if(this.isInView===m||(this.isInView=m,l&&!m&&this.hasEnteredView))return;m&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",m);const{onViewportEnter:g,onViewportLeave:v}=this.node.getProps(),x=m?g:v;x&&x(h)};this.stopObserver=MM(this.node.current,u,f)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:t,prevProps:n}=this.node;["amount","margin","root"].some(zM(t,n))&&this.startObserver()}unmount(){var t;(t=this.stopObserver)==null||t.call(this),this.hasEnteredView=!1,this.isInView=!1}}function zM({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}const RM={inView:{Feature:OM},tap:{Feature:EM},focus:{Feature:kM},hover:{Feature:SM}},LM={layout:{ProjectionNode:B6,MeasureLayout:Q6}},DM={...iM,...RM,...wM,...LM},fe=QC(DM,JC);function Fu(e){return typeof window>"u"?!1:e?H5():Ag()}const NM=50,qv=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),VM=()=>({time:0,x:qv(),y:qv()}),PM={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function Gv(e,t,n,a){const s=n[t],{length:l,position:u}=PM[t],f=s.current,d=n.time;s.current=Math.abs(e[`scroll${u}`]),s.scrollLength=e[`scroll${l}`]-e[`client${l}`],s.offset.length=0,s.offset[0]=0,s.offset[1]=s.scrollLength,s.progress=hr(0,s.scrollLength,s.current);const h=a-d;s.velocity=h>NM?0:dg(s.current-f,h)}function _M(e,t,n){Gv(e,"x",t,n),Gv(e,"y",t,n),t.time=n}function BM(e,t){const n={x:0,y:0};let a=e;for(;a&&a!==t;)if(il(a))n.x+=a.offsetLeft,n.y+=a.offsetTop,a=a.offsetParent;else if(a.tagName==="svg"){const s=a.getBoundingClientRect();a=a.parentElement;const l=a.getBoundingClientRect();n.x+=s.left-l.left,n.y+=s.top-l.top}else if(a instanceof SVGGraphicsElement){const{x:s,y:l}=a.getBBox();n.x+=s,n.y+=l;let u=null,f=a.parentNode;for(;!u;)f.tagName==="svg"&&(u=f),f=a.parentNode;a=u}else break;return n}const Em={start:0,center:.5,end:1};function Wv(e,t,n=0){let a=0;if(e in Em&&(e=Em[e]),typeof e=="string"){const s=parseFloat(e);e.endsWith("px")?a=s:e.endsWith("%")?e=s/100:e.endsWith("vw")?a=s/100*document.documentElement.clientWidth:e.endsWith("vh")?a=s/100*document.documentElement.clientHeight:e=s}return typeof e=="number"&&(a=t*e),n+a}const IM=[0,0];function $M(e,t,n,a){let s=Array.isArray(e)?e:IM,l=0,u=0;return typeof e=="number"?s=[e,e]:typeof e=="string"&&(e=e.trim(),e.includes(" ")?s=e.split(" "):s=[e,Em[e]?e:"0"]),l=Wv(s[0],n,a),u=Wv(s[1],t),l-u}const Yo={Enter:[[0,1],[1,1]],Exit:[[0,0],[1,0]],Any:[[1,0],[0,1]],All:[[0,0],[1,1]]},HM={x:0,y:0};function UM(e){return"getBBox"in e&&e.tagName!=="svg"?e.getBBox():{width:e.clientWidth,height:e.clientHeight}}function FM(e,t,n){const{offset:a=Yo.All}=n,{target:s=e,axis:l="y"}=n,u=l==="y"?"height":"width",f=s!==e?BM(s,e):HM,d=s===e?{width:e.scrollWidth,height:e.scrollHeight}:UM(s),h={width:e.clientWidth,height:e.clientHeight};t[l].offset.length=0;let m=!t[l].interpolate;const g=a.length;for(let v=0;v<g;v++){const x=$M(a[v],h[u],d[u],f[l]);!m&&x!==t[l].interpolatorOffsets[v]&&(m=!0),t[l].offset[v]=x}m&&(t[l].interpolate=wg(t[l].offset,Sg(a),{clamp:!1}),t[l].interpolatorOffsets=[...t[l].offset]),t[l].progress=Jn(0,1,t[l].interpolate(t[l].current))}function qM(e,t=e,n){if(n.x.targetOffset=0,n.y.targetOffset=0,t!==e){let a=t;for(;a&&a!==e;)n.x.targetOffset+=a.offsetLeft,n.y.targetOffset+=a.offsetTop,a=a.offsetParent}n.x.targetLength=t===e?t.scrollWidth:t.clientWidth,n.y.targetLength=t===e?t.scrollHeight:t.clientHeight,n.x.containerLength=e.clientWidth,n.y.containerLength=e.clientHeight}function GM(e,t,n,a={}){return{measure:s=>{qM(e,a.target,n),_M(e,n,s),(a.offset||a.target)&&FM(e,n,a)},notify:()=>t(n)}}const ns=new WeakMap,Kv=new WeakMap,bp=new WeakMap,Yv=new WeakMap,au=new WeakMap,Xv=e=>e===document.scrollingElement?window:e;function J6(e,{container:t=document.scrollingElement,trackContentSize:n=!1,...a}={}){if(!t)return ln;let s=bp.get(t);s||(s=new Set,bp.set(t,s));const l=VM(),u=GM(t,e,l,a);if(s.add(u),!ns.has(t)){const d=()=>{for(const v of s)v.measure(Vt.timestamp);Ve.preUpdate(h)},h=()=>{for(const v of s)v.notify()},m=()=>Ve.read(d);ns.set(t,m);const g=Xv(t);window.addEventListener("resize",m),t!==document.documentElement&&Kv.set(t,bm(t,m)),g.addEventListener("scroll",m),m()}if(n&&!au.has(t)){const d=ns.get(t),h={width:t.scrollWidth,height:t.scrollHeight};Yv.set(t,h);const m=()=>{const v=t.scrollWidth,x=t.scrollHeight;(h.width!==v||h.height!==x)&&(d(),h.width=v,h.height=x)},g=Ve.read(m,!0);au.set(t,g)}const f=ns.get(t);return Ve.read(f,!1,!0),()=>{var g;Vn(f);const d=bp.get(t);if(!d||(d.delete(u),d.size))return;const h=ns.get(t);ns.delete(t),h&&(Xv(t).removeEventListener("scroll",h),(g=Kv.get(t))==null||g(),window.removeEventListener("resize",h));const m=au.get(t);m&&(Vn(m),au.delete(t)),Yv.delete(t)}}const WM=[[Yo.Enter,"entry"],[Yo.Exit,"exit"],[Yo.Any,"cover"],[Yo.All,"contain"]],Zv={start:0,end:1};function KM(e){const t=e.trim().split(/\s+/);if(t.length!==2)return;const n=Zv[t[0]],a=Zv[t[1]];if(!(n===void 0||a===void 0))return[n,a]}function YM(e){if(e.length!==2)return;const t=[];for(const n of e)if(Array.isArray(n))t.push(n);else if(typeof n=="string"){const a=KM(n);if(!a)return;t.push(a)}else return;return t}function XM(e,t){const n=YM(e);if(!n)return!1;for(let a=0;a<2;a++){const s=n[a],l=t[a];if(s[0]!==l[0]||s[1]!==l[1])return!1}return!0}function Ug(e){if(!e)return{rangeStart:"contain 0%",rangeEnd:"contain 100%"};for(const[t,n]of WM)if(XM(e,t))return{rangeStart:`${n} 0%`,rangeEnd:`${n} 100%`}}const Qv=new Map;function Jv(e){const t={value:0},n=J6(a=>{t.value=a[e.axis].progress*100},e);return{currentTime:t,cancel:n}}function e3({source:e,container:t,...n}){const{axis:a}=n;e&&(t=e);let s=Qv.get(t);s||(s=new Map,Qv.set(t,s));const l=n.target??"self";let u=s.get(l);u||(u={},s.set(l,u));const f=a+(n.offset??[]).join(",");return u[f]||(n.target&&Fu(n.target)?Ug(n.offset)?u[f]=new ViewTimeline({subject:n.target,axis:a}):u[f]=Jv({container:t,...n}):Fu()?u[f]=new ScrollTimeline({source:t,axis:a}):u[f]=Jv({container:t,...n})),u[f]}function ZM(e,t){const n=e3(t),a=t.target?Ug(t.offset):void 0,s=t.target?Fu(t.target)&&!!a:Fu();return e.attachTimeline({timeline:s?n:void 0,...a&&s&&{rangeStart:a.rangeStart,rangeEnd:a.rangeEnd},observe:l=>(l.pause(),c6(u=>{l.time=l.iterationDuration*u},n))})}function QM(e){return e&&(e.target||e.offset)}function JM(e){return e.length===2}function ej(e,t){return JM(e)||QM(t)?J6(n=>{e(n[t.axis].progress,n)},t):c6(e,e3(t))}function t3(e,{axis:t="y",container:n=document.scrollingElement,...a}={}){if(!n)return ln;const s={axis:t,container:n,...a};return typeof e=="function"?ej(e,s):ZM(e,s)}const tj=()=>({scrollX:Nn(0),scrollY:Nn(0),scrollXProgress:Nn(0),scrollYProgress:Nn(0)}),ys=e=>e?!e.current:!1;function ex(e,t,n,a){return{factory:s=>{let l;const u=()=>{if(ys(n)||ys(a)){Ts.read(u);return}l=t3(s,{...t,axis:e,container:(n==null?void 0:n.current)||void 0,target:(a==null?void 0:a.current)||void 0})};return Ts.read(u),()=>{a6(u),l==null||l()}},times:[0,1],keyframes:[0,1],ease:s=>s,duration:1}}function nj(e,t){return typeof window>"u"?!1:e?H5()&&!!Ug(t):Ag()}function ij({container:e,target:t,...n}={}){const a=ja(tj);nj(t,n.offset)&&(a.scrollXProgress.accelerate=ex("x",n,e,t),a.scrollYProgress.accelerate=ex("y",n,e,t));const s=E.useRef(null),l=E.useRef(!1),u=E.useCallback(()=>(s.current=t3((f,{x:d,y:h})=>{a.scrollX.set(d.current),a.scrollXProgress.set(d.progress),a.scrollY.set(h.current),a.scrollYProgress.set(h.progress)},{...n,container:(e==null?void 0:e.current)||void 0,target:(t==null?void 0:t.current)||void 0}),()=>{var f;(f=s.current)==null||f.call(s)}),[e,t,JSON.stringify(n.offset)]);return jl(()=>{if(l.current=!1,ys(e)||ys(t)){l.current=!0;return}else return u()},[u]),E.useEffect(()=>{if(!l.current)return;let f;const d=()=>{const h=ys(e),m=ys(t);!h&&!m&&(f=u())};return Ts.read(d),()=>{a6(d),f==null||f()}},[u]),a}function Xt(e){const t=ja(()=>Nn(e)),{isStatic:n}=E.useContext(Ll);if(n){const[,a]=E.useState(e);E.useEffect(()=>t.on("change",a),[])}return t}function n3(e,t){const n=Xt(t()),a=()=>n.set(t());return a(),jl(()=>{const s=()=>Ve.preRender(a,!1,!0),l=e.map(u=>u.on("change",s));return()=>{l.forEach(u=>u()),Vn(a)}}),n}function aj(e){nl.current=[],e();const t=n3(nl.current,e);return nl.current=void 0,t}function it(e,t,n,a){if(typeof e=="function")return aj(e);if(n!==void 0&&!Array.isArray(n)&&typeof t!="function")return rj(e,t,n,a);const u=typeof t=="function"?t:lA(t,n,a),f=Array.isArray(e)?tx(e,u):tx([e],([h])=>u(h)),d=Array.isArray(e)?void 0:e.accelerate;return d&&!d.isTransformed&&typeof t!="function"&&Array.isArray(n)&&(a==null?void 0:a.clamp)!==!1&&(f.accelerate={...d,times:t,keyframes:n,isTransformed:!0}),f}function tx(e,t){const n=ja(()=>[]);return n3(e,()=>{n.length=0;const a=e.length;for(let s=0;s<a;s++)n[s]=e[s].get();return t(n)})}function rj(e,t,n,a){const s=ja(()=>Object.keys(n)),l=ja(()=>({}));for(const u of s)l[u]=it(e,t,n[u],a);return l}function sj(e,t={}){const{isStatic:n}=E.useContext(Ll),a=()=>mt(e)?e.get():e;if(n)return it(a);const s=Xt(a());return E.useInsertionEffect(()=>cA(s,e,t),[s,JSON.stringify(t)]),s}function Gn(e,t={}){return sj(e,{type:"spring",...t})}function Fg(){!_g.current&&f6();const[e]=E.useState(Bu.current);return e}function qg(e){return typeof e=="object"&&!Array.isArray(e)}function i3(e,t,n,a){return e==null?[]:typeof e=="string"&&qg(t)?Dg(e,n,a):e instanceof NodeList?Array.from(e):Array.isArray(e)?e.filter(s=>s!=null):[e]}function oj(e,t,n){return e*(t+1)+n*t}function nx(e,t,n,a){return typeof t=="number"?t:t.startsWith("-")||t.startsWith("+")?Math.max(0,e+parseFloat(t)):t==="<"?n:t.startsWith("<")?Math.max(0,n+parseFloat(t.slice(1))):a.get(t)??e}function lj(e,t,n){for(let a=0;a<e.length;a++){const s=e[a];s.at>t&&s.at<n&&(ks(e,s),a--)}}function cj(e,t,n,a,s,l){lj(e,s,l);for(let u=0;u<t.length;u++)e.push({value:t[u],at:Ze(s,l,a[u]),easing:k5(n,u)})}function uj(e,t,n=0){const a=t+1+t*n;for(let s=0;s<e.length;s++)e[s]=e[s]/a}function dj(e,t){return e.at===t.at?e.value===null?1:t.value===null?-1:0:e.at-t.at}const fj="easeInOut",hj=20;function pj(e,{defaultTransition:t={},...n}={},a,s){const l=t.duration||.3,u=new Map,f=new Map,d={},h=new Map;let m=0,g=0,v=0;for(let x=0;x<e.length;x++){const w=e[x];if(typeof w=="string"){h.set(w,g);continue}else if(!Array.isArray(w)){h.set(w.name,nx(g,w.at,m,h));continue}let[k,T,C={}]=w;C.at!==void 0&&(g=nx(g,C.at,m,h));let A=0;const j=(D,O,P,N=0,R=0)=>{const G=mj(D),{delay:F=0,times:$=Sg(G),type:Z=t.type||"keyframes",repeat:ee,repeatType:H,repeatDelay:J=0,...z}=O;let{ease:_=t.ease||"easeOut",duration:B}=O;const te=typeof F=="function"?F(N,R):F,L=G.length,X=Cg(Z)?Z:s==null?void 0:s[Z||"keyframes"];if(L<=2&&X){let ue=100;if(L===2&&yj(G)){const Te=G[1]-G[0];ue=Math.abs(Te)}const me={...t,...z};B!==void 0&&(me.duration=cn(B));const Le=N5(me,ue,X);_=Le.ease,B=Le.duration}B??(B=l);const se=g+te;$.length===1&&$[0]===0&&($[1]=1);const re=$.length-G.length;if(re>0&&P5($,re),G.length===1&&G.unshift(null),ee&&ee<hj){const ue=B>0?J/B:0;B=oj(B,ee,J);const me=[...G],Le=[...$];_=Array.isArray(_)?[..._]:[_];const Te=[..._],Qe=H==="reverse"||H==="mirror";let Et=me,oe=Te;Qe&&(Et=[...me].reverse(),H==="reverse"&&(oe=[...Te].reverse().map(qt=>typeof qt=="function"?fg(qt):qt)));for(let qt=0;qt<ee;qt++){const We=Qe&&qt%2===0,_n=We?Et:me,ge=We?oe:Te,Oe=(qt+1)*(1+ue);ue>0&&(G.push(G[G.length-1]),$.push(Oe),_.push("linear")),G.push(..._n);for(let ke=0;ke<_n.length;ke++)$.push(Le[ke]+Oe),_.push(ke===0?"linear":k5(ge,ke-1))}uj($,ee,ue)}const le=se+B;cj(P,G,_,$,se,le),A=Math.max(te+B,A),v=Math.max(le,v)};if(mt(k)){const D=ix(k,f);j(T,C,ax("default",D))}else{const D=i3(k,T,a,d),O=D.length;for(let P=0;P<O;P++){T=T,C=C;const N=D[P],R=ix(N,f);for(const G in T)j(T[G],gj(C,G),ax(G,R),P,O)}}m=g,g+=A}return f.forEach((x,w)=>{for(const k in x){const T=x[k];T.sort(dj);const C=[],A=[],j=[];for(let N=0;N<T.length;N++){const{at:R,value:G,easing:F}=T[N];C.push(G),A.push(hr(0,v,R)),j.push(F||"easeOut")}A[0]!==0&&(A.unshift(0),C.unshift(C[0]),j.unshift(fj)),A[A.length-1]!==1&&(A.push(1),C.push(null)),u.has(w)||u.set(w,{keyframes:{},transition:{}});const D=u.get(w);D.keyframes[k]=C;const{type:O,...P}=t;D.transition[k]={...P,duration:v,ease:j,times:A,...n}}}),u}function ix(e,t){return!t.has(e)&&t.set(e,{}),t.get(e)}function ax(e,t){return t[e]||(t[e]=[]),t[e]}function mj(e){return Array.isArray(e)?e:[e]}function gj(e,t){return e&&e[t]?{...e,...e[t]}:{...e}}const bj=e=>typeof e=="number",yj=e=>e.every(bj);function vj(e){const t={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},n=md(e)&&!u6(e)?new C6(t):new S6(t);n.mount(e),yl.set(e,n)}function xj(e){const t={presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}},n=new TA(t);n.mount(e),yl.set(e,n)}function wj(e,t){return mt(e)||typeof e=="number"||typeof e=="string"&&!qg(t)}function a3(e,t,n,a){const s=[];if(wj(e,t))s.push(N6(e,qg(t)&&t.default||t,n&&(n.default||n)));else{if(e==null)return s;const l=i3(e,t,a),u=l.length;for(let f=0;f<u;f++){const d=l[f],h=d instanceof Element?vj:xj;yl.has(d)||h(d);const m=yl.get(d),g={...n};"delay"in g&&typeof g.delay=="function"&&(g.delay=g.delay(f,u)),s.push(...Rg(m,{...t,transition:g},{}))}}return s}function Sj(e,t,n){const a=[],s=e.map(u=>{if(Array.isArray(u)&&typeof u[0]=="function"){const f=u[0],d=Nn(0);return d.on("change",f),u.length===1?[d,[0,1]]:u.length===2?[d,[0,1],u[1]]:[d,u[1],u[2]]}return u});return pj(s,t,n,{spring:gl}).forEach(({keyframes:u,transition:f},d)=>{a.push(...a3(d,u,f))}),a}function kj(e){return Array.isArray(e)&&e.some(Array.isArray)}function Ej(e={}){const{scope:t,reduceMotion:n,skipAnimations:a}=e;function s(l,u,f){let d=[],h;const m={};if(n!==void 0&&(m.reduceMotion=n),a!==void 0&&(m.skipAnimations=a),kj(l)){const{onComplete:v,...x}=u||{};typeof v=="function"&&(h=v),d=Sj(l,{...m,...x},t)}else{const{onComplete:v,...x}=f||{};typeof v=="function"&&(h=v),d=a3(l,u,{...m,...x},t)}const g=new pT(d);return h&&g.finished.then(h),t&&(t.animations.push(g),g.finished.then(()=>{ks(t.animations,g)})),g}return s}const Tj=Ej(),Aj="cookie_consent_v2",r3="vs_utm_attribution",rx="vs_analytics_event_ids",Cj=["utm_source","utm_medium","utm_campaign","utm_content","utm_term"];let sx="",sl={};const Mj=()=>{try{const e=window.localStorage.getItem(Aj);return e?JSON.parse(e):null}catch{return null}},jj=()=>["vs-web-studio.de","www.vs-web-studio.de"].includes(window.location.hostname),vd=()=>{var e;return!!((e=Mj())!=null&&e.statistics)},Gg=()=>{const e=new URLSearchParams(window.location.search),t=Object.fromEntries(Cj.flatMap(n=>{var s;const a=(s=e.get(n))==null?void 0:s.trim().slice(0,200);return a?[[n,a]]:[]}));Object.keys(t).length&&(sl=t),vd()&&Object.keys(sl).length&&window.sessionStorage.setItem(r3,JSON.stringify(sl))},Oj=()=>{if(!vd())return{};try{const e=window.sessionStorage.getItem(r3);return e?JSON.parse(e):sl}catch{return sl}},Wg=()=>(Gg(),!1),zj=e=>{try{const t=JSON.parse(window.sessionStorage.getItem(rx)||"[]");return t.includes(e)?!1:(window.sessionStorage.setItem(rx,JSON.stringify([...t.slice(-49),e])),!0)}catch{return!0}},Vl=(e,t={},n)=>{var a;return n&&!zj(n)||!vd()?!1:jj()?Wg()?((a=window.gtag)==null||a.call(window,"event",e,{...t,...n?{event_id:n}:{}}),!0):!1:!0},ox=e=>{const t=new URL(e,window.location.origin).toString();if(t===sx)return!1;const n=Vl("page_view",{page_location:t,page_title:document.title});return n&&(sx=t),n},Rj=()=>{vd()&&(Gg(),Wg())},Lj=e=>{const t=e.toLowerCase();return t.startsWith("tel:")?"click_phone":t.startsWith("mailto:")?"click_email":t.includes("wa.me/")||t.includes("whatsapp.com/")?"click_whatsapp":null},Dj=()=>{const e=Sn();return E.useEffect(()=>{Gg(),Wg();const t=()=>{Rj(),ox(`${window.location.pathname}${window.location.search}`)},n=a=>{var u;const s=(u=a.target)==null?void 0:u.closest("a[href]");if(!s)return;const l=Lj(s.href);l&&Vl(l,{page_location:window.location.href})};return window.addEventListener("cookie-consent-changed",t),document.addEventListener("click",n),()=>{window.removeEventListener("cookie-consent-changed",t),document.removeEventListener("click",n)}},[]),E.useEffect(()=>{const t=window.requestAnimationFrame(()=>ox(`${e.pathname}${e.search}`));return()=>window.cancelAnimationFrame(t)},[e.pathname,e.search]),null};var s3={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},lx=Ne.createContext&&Ne.createContext(s3),Nj=["attr","size","title"];function Vj(e,t){if(e==null)return{};var n=Pj(e,t),a,s;if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(s=0;s<l.length;s++)a=l[s],!(t.indexOf(a)>=0)&&Object.prototype.propertyIsEnumerable.call(e,a)&&(n[a]=e[a])}return n}function Pj(e,t){if(e==null)return{};var n={};for(var a in e)if(Object.prototype.hasOwnProperty.call(e,a)){if(t.indexOf(a)>=0)continue;n[a]=e[a]}return n}function qu(){return qu=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},qu.apply(this,arguments)}function cx(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(s){return Object.getOwnPropertyDescriptor(e,s).enumerable})),n.push.apply(n,a)}return n}function Gu(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?cx(Object(n),!0).forEach(function(a){_j(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):cx(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function _j(e,t,n){return t=Bj(t),t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Bj(e){var t=Ij(e,"string");return typeof t=="symbol"?t:t+""}function Ij(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function o3(e){return e&&e.map((t,n)=>Ne.createElement(t.tag,Gu({key:n},t.attr),o3(t.child)))}function ce(e){return t=>Ne.createElement($j,qu({attr:Gu({},e.attr)},t),o3(e.child))}function $j(e){var t=n=>{var{attr:a,size:s,title:l}=e,u=Vj(e,Nj),f=s||n.size||"1em",d;return n.className&&(d=n.className),e.className&&(d=(d?d+" ":"")+e.className),Ne.createElement("svg",qu({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},n.attr,a,u,{className:d,style:Gu(Gu({color:e.color||n.color},n.style),e.style),height:f,width:f,xmlns:"http://www.w3.org/2000/svg"}),l&&Ne.createElement("title",null,l),e.children)};return lx!==void 0?Ne.createElement(lx.Consumer,null,n=>t(n)):t(s3)}function Hj(e){return ce({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"},child:[]}]})(e)}function z$(e){return ce({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"},child:[]}]})(e)}function ci(e){return ce({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"},child:[]}]})(e)}function Uj(e){return ce({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"},child:[]}]})(e)}function Fj(e){return ce({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"},child:[]}]})(e)}function yp(e){return ce({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M413.1 222.5l22.2 22.2c9.4 9.4 9.4 24.6 0 33.9L241 473c-9.4 9.4-24.6 9.4-33.9 0L12.7 278.6c-9.4-9.4-9.4-24.6 0-33.9l22.2-22.2c9.5-9.5 25-9.3 34.3.4L184 343.4V56c0-13.3 10.7-24 24-24h32c13.3 0 24 10.7 24 24v287.4l114.8-120.5c9.3-9.8 24.8-10 34.3-.4z"},child:[]}]})(e)}function R$(e){return ce({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M257.5 445.1l-22.2 22.2c-9.4 9.4-24.6 9.4-33.9 0L7 273c-9.4-9.4-9.4-24.6 0-33.9L201.4 44.7c9.4-9.4 24.6-9.4 33.9 0l22.2 22.2c9.5 9.5 9.3 25-.4 34.3L136.6 216H424c13.3 0 24 10.7 24 24v32c0 13.3-10.7 24-24 24H136.6l120.5 114.8c9.8 9.3 10 24.8.4 34.3z"},child:[]}]})(e)}function Ma(e){return ce({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z"},child:[]}]})(e)}function L$(e){return ce({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M34.9 289.5l-22.2-22.2c-9.4-9.4-9.4-24.6 0-33.9L207 39c9.4-9.4 24.6-9.4 33.9 0l194.3 194.3c9.4 9.4 9.4 24.6 0 33.9L413 289.4c-9.5 9.5-25 9.3-34.3-.4L264 168.6V456c0 13.3-10.7 24-24 24h-32c-13.3 0-24-10.7-24-24V168.6L69.2 289.1c-9.3 9.8-24.8 10-34.3.4z"},child:[]}]})(e)}function qj(e){return ce({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M256 336h-.02c0-16.18 1.34-8.73-85.05-181.51-17.65-35.29-68.19-35.36-85.87 0C-2.06 328.75.02 320.33.02 336H0c0 44.18 57.31 80 128 80s128-35.82 128-80zM128 176l72 144H56l72-144zm511.98 160c0-16.18 1.34-8.73-85.05-181.51-17.65-35.29-68.19-35.36-85.87 0-87.12 174.26-85.04 165.84-85.04 181.51H384c0 44.18 57.31 80 128 80s128-35.82 128-80h-.02zM440 320l72-144 72 144H440zm88 128H352V153.25c23.51-10.29 41.16-31.48 46.39-57.25H528c8.84 0 16-7.16 16-16V48c0-8.84-7.16-16-16-16H383.64C369.04 12.68 346.09 0 320 0s-49.04 12.68-63.64 32H112c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h129.61c5.23 25.76 22.87 46.96 46.39 57.25V448H112c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h416c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16z"},child:[]}]})(e)}function l3(e){return ce({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M296 160H180.6l42.6-129.8C227.2 15 215.7 0 200 0H56C44 0 33.8 8.9 32.2 20.8l-32 240C-1.7 275.2 9.5 288 24 288h118.7L96.6 482.5c-3.6 15.2 8 29.5 23.3 29.5 8.4 0 16.4-4.4 20.8-12l176-304c9.3-15.9-2.2-36-20.7-36z"},child:[]}]})(e)}function Gj(e){return ce({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M256.47 216.77l86.73 109.18s-16.6 102.36-76.57 150.12C206.66 523.85 0 510.19 0 510.19s3.8-23.14 11-55.43l94.62-112.17c3.97-4.7-.87-11.62-6.65-9.5l-60.4 22.09c14.44-41.66 32.72-80.04 54.6-97.47 59.97-47.76 163.3-40.94 163.3-40.94zM636.53 31.03l-19.86-25c-5.49-6.9-15.52-8.05-22.41-2.56l-232.48 177.8-34.14-42.97c-5.09-6.41-15.14-5.21-18.59 2.21l-25.33 54.55 86.73 109.18 58.8-12.45c8-1.69 11.42-11.2 6.34-17.6l-34.09-42.92 232.48-177.8c6.89-5.48 8.04-15.53 2.55-22.44z"},child:[]}]})(e)}function Wj(e){return ce({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M436 480h-20V24c0-13.255-10.745-24-24-24H56C42.745 0 32 10.745 32 24v456H12c-6.627 0-12 5.373-12 12v20h448v-20c0-6.627-5.373-12-12-12zM128 76c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12V76zm0 96c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40zm52 148h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12zm76 160h-64v-84c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v84zm64-172c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40zm0-96c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40zm0-96c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12V76c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40z"},child:[]}]})(e)}function Kj(e){return ce({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M576 240c0-23.63-12.95-44.04-32-55.12V32.01C544 23.26 537.02 0 512 0c-7.12 0-14.19 2.38-19.98 7.02l-85.03 68.03C364.28 109.19 310.66 128 256 128H64c-35.35 0-64 28.65-64 64v96c0 35.35 28.65 64 64 64h33.7c-1.39 10.48-2.18 21.14-2.18 32 0 39.77 9.26 77.35 25.56 110.94 5.19 10.69 16.52 17.06 28.4 17.06h74.28c26.05 0 41.69-29.84 25.9-50.56-16.4-21.52-26.15-48.36-26.15-77.44 0-11.11 1.62-21.79 4.41-32H256c54.66 0 108.28 18.81 150.98 52.95l85.03 68.03a32.023 32.023 0 0 0 19.98 7.02c24.92 0 32-22.78 32-32V295.13C563.05 284.04 576 263.63 576 240zm-96 141.42l-33.05-26.44C392.95 311.78 325.12 288 256 288v-96c69.12 0 136.95-23.78 190.95-66.98L480 98.58v282.84z"},child:[]}]})(e)}function c3(e){return ce({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M248 8C111.03 8 0 119.03 0 256s111.03 248 248 248 248-111.03 248-248S384.97 8 248 8zm0 432c-101.69 0-184-82.29-184-184 0-101.69 82.29-184 184-184 101.69 0 184 82.29 184 184 0 101.69-82.29 184-184 184zm0-312c-70.69 0-128 57.31-128 128s57.31 128 128 128 128-57.31 128-128-57.31-128-128-128zm0 192c-35.29 0-64-28.71-64-64s28.71-64 64-64 64 28.71 64 64-28.71 64-64 64z"},child:[]}]})(e)}function D$(e){return ce({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M0 464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V192H0v272zm320-196c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM192 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM64 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zM400 64h-48V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H160V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H48C21.5 64 0 85.5 0 112v48h448v-48c0-26.5-21.5-48-48-48z"},child:[]}]})(e)}function Yj(e){return ce({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M436 160H12c-6.627 0-12-5.373-12-12v-36c0-26.51 21.49-48 48-48h48V12c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v52h128V12c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v52h48c26.51 0 48 21.49 48 48v36c0 6.627-5.373 12-12 12zM12 192h424c6.627 0 12 5.373 12 12v260c0 26.51-21.49 48-48 48H48c-26.51 0-48-21.49-48-48V204c0-6.627 5.373-12 12-12zm333.296 95.947l-28.169-28.398c-4.667-4.705-12.265-4.736-16.97-.068L194.12 364.665l-45.98-46.352c-4.667-4.705-12.266-4.736-16.971-.068l-28.397 28.17c-4.705 4.667-4.736 12.265-.068 16.97l82.601 83.269c4.667 4.705 12.265 4.736 16.97.068l142.953-141.805c4.705-4.667 4.736-12.265.068-16.97z"},child:[]}]})(e)}function Xj(e){return ce({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M208 352c-2.39 0-4.78.35-7.06 1.09C187.98 357.3 174.35 360 160 360c-14.35 0-27.98-2.7-40.95-6.91-2.28-.74-4.66-1.09-7.05-1.09C49.94 352-.33 402.48 0 464.62.14 490.88 21.73 512 48 512h224c26.27 0 47.86-21.12 48-47.38.33-62.14-49.94-112.62-112-112.62zm-48-32c53.02 0 96-42.98 96-96s-42.98-96-96-96-96 42.98-96 96 42.98 96 96 96zM592 0H208c-26.47 0-48 22.25-48 49.59V96c23.42 0 45.1 6.78 64 17.8V64h352v288h-64v-64H384v64h-76.24c19.1 16.69 33.12 38.73 39.69 64H592c26.47 0 48-22.25 48-49.59V49.59C640 22.25 618.47 0 592 0z"},child:[]}]})(e)}function Zj(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M496 384H64V80c0-8.84-7.16-16-16-16H16C7.16 64 0 71.16 0 80v336c0 17.67 14.33 32 32 32h464c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16zM464 96H345.94c-21.38 0-32.09 25.85-16.97 40.97l32.4 32.4L288 242.75l-73.37-73.37c-12.5-12.5-32.76-12.5-45.25 0l-68.69 68.69c-6.25 6.25-6.25 16.38 0 22.63l22.62 22.62c6.25 6.25 16.38 6.25 22.63 0L192 237.25l73.37 73.37c12.5 12.5 32.76 12.5 45.25 0l96-96 32.4 32.4c15.12 15.12 40.97 4.41 40.97-16.97V112c.01-8.84-7.15-16-15.99-16z"},child:[]}]})(e)}function ux(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"},child:[]}]})(e)}function Qj(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"},child:[]}]})(e)}function Jj(e){return ce({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M34.52 239.03L228.87 44.69c9.37-9.37 24.57-9.37 33.94 0l22.67 22.67c9.36 9.36 9.37 24.52.04 33.9L131.49 256l154.02 154.75c9.34 9.38 9.32 24.54-.04 33.9l-22.67 22.67c-9.37 9.37-24.57 9.37-33.94 0L34.52 272.97c-9.37-9.37-9.37-24.57 0-33.94z"},child:[]}]})(e)}function eO(e){return ce({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"},child:[]}]})(e)}function tO(e){return ce({attr:{viewBox:"0 0 384 512"},child:[{tag:"path",attr:{d:"M336 64h-80c0-35.3-28.7-64-64-64s-64 28.7-64 64H48C21.5 64 0 85.5 0 112v352c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48zM96 424c-13.3 0-24-10.7-24-24s10.7-24 24-24 24 10.7 24 24-10.7 24-24 24zm0-96c-13.3 0-24-10.7-24-24s10.7-24 24-24 24 10.7 24 24-10.7 24-24 24zm0-96c-13.3 0-24-10.7-24-24s10.7-24 24-24 24 10.7 24 24-10.7 24-24 24zm96-192c13.3 0 24 10.7 24 24s-10.7 24-24 24-24-10.7-24-24 10.7-24 24-24zm128 368c0 4.4-3.6 8-8 8H168c-4.4 0-8-3.6-8-8v-16c0-4.4 3.6-8 8-8h144c4.4 0 8 3.6 8 8v16zm0-96c0 4.4-3.6 8-8 8H168c-4.4 0-8-3.6-8-8v-16c0-4.4 3.6-8 8-8h144c4.4 0 8 3.6 8 8v16zm0-96c0 4.4-3.6 8-8 8H168c-4.4 0-8-3.6-8-8v-16c0-4.4 3.6-8 8-8h144c4.4 0 8 3.6 8 8v16z"},child:[]}]})(e)}function nO(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256,8C119,8,8,119,8,256S119,504,256,504,504,393,504,256,393,8,256,8Zm92.49,313h0l-20,25a16,16,0,0,1-22.49,2.5h0l-67-49.72a40,40,0,0,1-15-31.23V112a16,16,0,0,1,16-16h32a16,16,0,0,1,16,16V256l58,42.5A16,16,0,0,1,348.49,321Z"},child:[]}]})(e)}function iO(e){return ce({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M278.9 511.5l-61-17.7c-6.4-1.8-10-8.5-8.2-14.9L346.2 8.7c1.8-6.4 8.5-10 14.9-8.2l61 17.7c6.4 1.8 10 8.5 8.2 14.9L293.8 503.3c-1.9 6.4-8.5 10.1-14.9 8.2zm-114-112.2l43.5-46.4c4.6-4.9 4.3-12.7-.8-17.2L117 256l90.6-79.7c5.1-4.5 5.5-12.3.8-17.2l-43.5-46.4c-4.5-4.8-12.1-5.1-17-.5L3.8 247.2c-5.1 4.7-5.1 12.8 0 17.5l144.1 135.1c4.9 4.6 12.5 4.4 17-.5zm327.2.6l144.1-135.1c5.1-4.7 5.1-12.8 0-17.5L492.1 112.1c-4.8-4.5-12.4-4.3-17 .5L431.6 159c-4.6 4.9-4.3 12.7.8 17.2L523 256l-90.6 79.7c-5.1 4.5-5.5 12.3-.8 17.2l43.5 46.4c4.5 4.9 12.1 5.1 17 .6z"},child:[]}]})(e)}function dx(e){return ce({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M512.1 191l-8.2 14.3c-3 5.3-9.4 7.5-15.1 5.4-11.8-4.4-22.6-10.7-32.1-18.6-4.6-3.8-5.8-10.5-2.8-15.7l8.2-14.3c-6.9-8-12.3-17.3-15.9-27.4h-16.5c-6 0-11.2-4.3-12.2-10.3-2-12-2.1-24.6 0-37.1 1-6 6.2-10.4 12.2-10.4h16.5c3.6-10.1 9-19.4 15.9-27.4l-8.2-14.3c-3-5.2-1.9-11.9 2.8-15.7 9.5-7.9 20.4-14.2 32.1-18.6 5.7-2.1 12.1.1 15.1 5.4l8.2 14.3c10.5-1.9 21.2-1.9 31.7 0L552 6.3c3-5.3 9.4-7.5 15.1-5.4 11.8 4.4 22.6 10.7 32.1 18.6 4.6 3.8 5.8 10.5 2.8 15.7l-8.2 14.3c6.9 8 12.3 17.3 15.9 27.4h16.5c6 0 11.2 4.3 12.2 10.3 2 12 2.1 24.6 0 37.1-1 6-6.2 10.4-12.2 10.4h-16.5c-3.6 10.1-9 19.4-15.9 27.4l8.2 14.3c3 5.2 1.9 11.9-2.8 15.7-9.5 7.9-20.4 14.2-32.1 18.6-5.7 2.1-12.1-.1-15.1-5.4l-8.2-14.3c-10.4 1.9-21.2 1.9-31.7 0zm-10.5-58.8c38.5 29.6 82.4-14.3 52.8-52.8-38.5-29.7-82.4 14.3-52.8 52.8zM386.3 286.1l33.7 16.8c10.1 5.8 14.5 18.1 10.5 29.1-8.9 24.2-26.4 46.4-42.6 65.8-7.4 8.9-20.2 11.1-30.3 5.3l-29.1-16.8c-16 13.7-34.6 24.6-54.9 31.7v33.6c0 11.6-8.3 21.6-19.7 23.6-24.6 4.2-50.4 4.4-75.9 0-11.5-2-20-11.9-20-23.6V418c-20.3-7.2-38.9-18-54.9-31.7L74 403c-10 5.8-22.9 3.6-30.3-5.3-16.2-19.4-33.3-41.6-42.2-65.7-4-10.9.4-23.2 10.5-29.1l33.3-16.8c-3.9-20.9-3.9-42.4 0-63.4L12 205.8c-10.1-5.8-14.6-18.1-10.5-29 8.9-24.2 26-46.4 42.2-65.8 7.4-8.9 20.2-11.1 30.3-5.3l29.1 16.8c16-13.7 34.6-24.6 54.9-31.7V57.1c0-11.5 8.2-21.5 19.6-23.5 24.6-4.2 50.5-4.4 76-.1 11.5 2 20 11.9 20 23.6v33.6c20.3 7.2 38.9 18 54.9 31.7l29.1-16.8c10-5.8 22.9-3.6 30.3 5.3 16.2 19.4 33.2 41.6 42.1 65.8 4 10.9.1 23.2-10 29.1l-33.7 16.8c3.9 21 3.9 42.5 0 63.5zm-117.6 21.1c59.2-77-28.7-164.9-105.7-105.7-59.2 77 28.7 164.9 105.7 105.7zm243.4 182.7l-8.2 14.3c-3 5.3-9.4 7.5-15.1 5.4-11.8-4.4-22.6-10.7-32.1-18.6-4.6-3.8-5.8-10.5-2.8-15.7l8.2-14.3c-6.9-8-12.3-17.3-15.9-27.4h-16.5c-6 0-11.2-4.3-12.2-10.3-2-12-2.1-24.6 0-37.1 1-6 6.2-10.4 12.2-10.4h16.5c3.6-10.1 9-19.4 15.9-27.4l-8.2-14.3c-3-5.2-1.9-11.9 2.8-15.7 9.5-7.9 20.4-14.2 32.1-18.6 5.7-2.1 12.1.1 15.1 5.4l8.2 14.3c10.5-1.9 21.2-1.9 31.7 0l8.2-14.3c3-5.3 9.4-7.5 15.1-5.4 11.8 4.4 22.6 10.7 32.1 18.6 4.6 3.8 5.8 10.5 2.8 15.7l-8.2 14.3c6.9 8 12.3 17.3 15.9 27.4h16.5c6 0 11.2 4.3 12.2 10.3 2 12 2.1 24.6 0 37.1-1 6-6.2 10.4-12.2 10.4h-16.5c-3.6 10.1-9 19.4-15.9 27.4l8.2 14.3c3 5.2 1.9 11.9-2.8 15.7-9.5 7.9-20.4 14.2-32.1 18.6-5.7 2.1-12.1-.1-15.1-5.4l-8.2-14.3c-10.4 1.9-21.2 1.9-31.7 0zM501.6 431c38.5 29.6 82.4-14.3 52.8-52.8-38.5-29.6-82.4 14.3-52.8 52.8z"},child:[]}]})(e)}function N$(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256 32C114.6 32 0 125.1 0 240c0 49.6 21.4 95 57 130.7C44.5 421.1 2.7 466 2.2 466.5c-2.2 2.3-2.8 5.7-1.5 8.7S4.8 480 8 480c66.3 0 116-31.8 140.6-51.4 32.7 12.3 69 19.4 107.4 19.4 141.4 0 256-93.1 256-208S397.4 32 256 32zM128 272c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32z"},child:[]}]})(e)}function V$(e){return ce({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M416 192c0-88.4-93.1-160-208-160S0 103.6 0 192c0 34.3 14.1 65.9 38 92-13.4 30.2-35.5 54.2-35.8 54.5-2.2 2.3-2.8 5.7-1.5 8.7S4.8 352 8 352c36.6 0 66.9-12.3 88.7-25 32.2 15.7 70.3 25 111.3 25 114.9 0 208-71.6 208-160zm122 220c23.9-26 38-57.7 38-92 0-66.9-53.5-124.2-129.3-148.1.9 6.6 1.3 13.3 1.3 20.1 0 105.9-107.7 192-240 192-10.8 0-21.3-.8-31.7-1.9C207.8 439.6 281.8 480 368 480c41 0 79.1-9.2 111.3-25 21.8 12.7 52.1 25 88.7 25 3.2 0 6.1-1.9 7.3-4.8 1.3-2.9.7-6.3-1.5-8.7-.3-.3-22.4-24.2-35.8-54.5z"},child:[]}]})(e)}function P$(e){return ce({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M448 73.143v45.714C448 159.143 347.667 192 224 192S0 159.143 0 118.857V73.143C0 32.857 100.333 0 224 0s224 32.857 224 73.143zM448 176v102.857C448 319.143 347.667 352 224 352S0 319.143 0 278.857V176c48.125 33.143 136.208 48.572 224 48.572S399.874 209.143 448 176zm0 160v102.857C448 479.143 347.667 512 224 512S0 479.143 0 438.857V336c48.125 33.143 136.208 48.572 224 48.572S399.874 369.143 448 336z"},child:[]}]})(e)}function aO(e){return ce({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M104 96H56c-13.3 0-24 10.7-24 24v104H8c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h24v104c0 13.3 10.7 24 24 24h48c13.3 0 24-10.7 24-24V120c0-13.3-10.7-24-24-24zm528 128h-24V120c0-13.3-10.7-24-24-24h-48c-13.3 0-24 10.7-24 24v272c0 13.3 10.7 24 24 24h48c13.3 0 24-10.7 24-24V288h24c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zM456 32h-48c-13.3 0-24 10.7-24 24v168H256V56c0-13.3-10.7-24-24-24h-48c-13.3 0-24 10.7-24 24v400c0 13.3 10.7 24 24 24h48c13.3 0 24-10.7 24-24V288h128v168c0 13.3 10.7 24 24 24h48c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24z"},child:[]}]})(e)}function rO(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M328 256c0 39.8-32.2 72-72 72s-72-32.2-72-72 32.2-72 72-72 72 32.2 72 72zm104-72c-39.8 0-72 32.2-72 72s32.2 72 72 72 72-32.2 72-72-32.2-72-72-72zm-352 0c-39.8 0-72 32.2-72 72s32.2 72 72 72 72-32.2 72-72-32.2-72-72-72z"},child:[]}]})(e)}function sO(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M176 216h160c8.84 0 16-7.16 16-16v-16c0-8.84-7.16-16-16-16H176c-8.84 0-16 7.16-16 16v16c0 8.84 7.16 16 16 16zm-16 80c0 8.84 7.16 16 16 16h160c8.84 0 16-7.16 16-16v-16c0-8.84-7.16-16-16-16H176c-8.84 0-16 7.16-16 16v16zm96 121.13c-16.42 0-32.84-5.06-46.86-15.19L0 250.86V464c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V250.86L302.86 401.94c-14.02 10.12-30.44 15.19-46.86 15.19zm237.61-254.18c-8.85-6.94-17.24-13.47-29.61-22.81V96c0-26.51-21.49-48-48-48h-77.55c-3.04-2.2-5.87-4.26-9.04-6.56C312.6 29.17 279.2-.35 256 0c-23.2-.35-56.59 29.17-73.41 41.44-3.17 2.3-6 4.36-9.04 6.56H96c-26.51 0-48 21.49-48 48v44.14c-12.37 9.33-20.76 15.87-29.61 22.81A47.995 47.995 0 0 0 0 200.72v10.65l96 69.35V96h320v184.72l96-69.35v-10.65c0-14.74-6.78-28.67-18.39-37.77z"},child:[]}]})(e)}function oO(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"},child:[]}]})(e)}function u3(e){return ce({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M310.706 413.765c-1.314-6.63-7.835-10.872-14.424-9.369-10.692 2.439-27.422 5.413-45.426 5.413-56.763 0-101.929-34.79-121.461-85.449h113.689a12 12 0 0 0 11.708-9.369l6.373-28.36c1.686-7.502-4.019-14.631-11.708-14.631H115.22c-1.21-14.328-1.414-28.287.137-42.245H261.95a12 12 0 0 0 11.723-9.434l6.512-29.755c1.638-7.484-4.061-14.566-11.723-14.566H130.184c20.633-44.991 62.69-75.03 117.619-75.03 14.486 0 28.564 2.25 37.851 4.145 6.216 1.268 12.347-2.498 14.002-8.623l11.991-44.368c1.822-6.741-2.465-13.616-9.326-14.917C290.217 34.912 270.71 32 249.635 32 152.451 32 74.03 92.252 45.075 176H12c-6.627 0-12 5.373-12 12v29.755c0 6.627 5.373 12 12 12h21.569c-1.009 13.607-1.181 29.287-.181 42.245H12c-6.627 0-12 5.373-12 12v28.36c0 6.627 5.373 12 12 12h30.114C67.139 414.692 145.264 480 249.635 480c26.301 0 48.562-4.544 61.101-7.788 6.167-1.595 10.027-7.708 8.788-13.957l-8.818-44.49z"},child:[]}]})(e)}function lO(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M432,320H400a16,16,0,0,0-16,16V448H64V128H208a16,16,0,0,0,16-16V80a16,16,0,0,0-16-16H48A48,48,0,0,0,0,112V464a48,48,0,0,0,48,48H400a48,48,0,0,0,48-48V336A16,16,0,0,0,432,320ZM488,0h-128c-21.37,0-32.05,25.91-17,41l35.73,35.73L135,320.37a24,24,0,0,0,0,34L157.67,377a24,24,0,0,0,34,0L435.28,133.32,471,169c15,15,41,4.5,41-17V24A24,24,0,0,0,488,0Z"},child:[]}]})(e)}function _$(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M487.976 0H24.028C2.71 0-8.047 25.866 7.058 40.971L192 225.941V432c0 7.831 3.821 15.17 10.237 19.662l80 55.98C298.02 518.69 320 507.493 320 487.98V225.941l184.947-184.97C520.021 25.896 509.338 0 487.976 0z"},child:[]}]})(e)}function cO(e){return ce({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M572.694 292.093L500.27 416.248A63.997 63.997 0 0 1 444.989 448H45.025c-18.523 0-30.064-20.093-20.731-36.093l72.424-124.155A64 64 0 0 1 152 256h399.964c18.523 0 30.064 20.093 20.73 36.093zM152 224h328v-48c0-26.51-21.49-48-48-48H272l-64-64H48C21.49 64 0 85.49 0 112v278.046l69.077-118.418C86.214 242.25 117.989 224 152 224z"},child:[]}]})(e)}function uO(e){return ce({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M336.5 160C322 70.7 287.8 8 248 8s-74 62.7-88.5 152h177zM152 256c0 22.2 1.2 43.5 3.3 64h185.3c2.1-20.5 3.3-41.8 3.3-64s-1.2-43.5-3.3-64H155.3c-2.1 20.5-3.3 41.8-3.3 64zm324.7-96c-28.6-67.9-86.5-120.4-158-141.6 24.4 33.8 41.2 84.7 50 141.6h108zM177.2 18.4C105.8 39.6 47.8 92.1 19.3 160h108c8.7-56.9 25.5-107.8 49.9-141.6zM487.4 192H372.7c2.1 21 3.3 42.5 3.3 64s-1.2 43-3.3 64h114.6c5.5-20.5 8.6-41.8 8.6-64s-3.1-43.5-8.5-64zM120 256c0-21.5 1.2-43 3.3-64H8.6C3.2 212.5 0 233.8 0 256s3.2 43.5 8.6 64h114.6c-2-21-3.2-42.5-3.2-64zm39.5 96c14.5 89.3 48.7 152 88.5 152s74-62.7 88.5-152h-177zm159.3 141.6c71.4-21.2 129.4-73.7 158-141.6h-108c-8.8 56.9-25.6 107.8-50 141.6zM19.3 352c28.6 67.9 86.5 120.4 158 141.6-24.4-33.8-41.2-84.7-50-141.6h-108z"},child:[]}]})(e)}function dO(e){return ce({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M622.34 153.2L343.4 67.5c-15.2-4.67-31.6-4.67-46.79 0L17.66 153.2c-23.54 7.23-23.54 38.36 0 45.59l48.63 14.94c-10.67 13.19-17.23 29.28-17.88 46.9C38.78 266.15 32 276.11 32 288c0 10.78 5.68 19.85 13.86 25.65L20.33 428.53C18.11 438.52 25.71 448 35.94 448h56.11c10.24 0 17.84-9.48 15.62-19.47L82.14 313.65C90.32 307.85 96 298.78 96 288c0-11.57-6.47-21.25-15.66-26.87.76-15.02 8.44-28.3 20.69-36.72L296.6 284.5c9.06 2.78 26.44 6.25 46.79 0l278.95-85.7c23.55-7.24 23.55-38.36 0-45.6zM352.79 315.09c-28.53 8.76-52.84 3.92-65.59 0l-145.02-44.55L128 384c0 35.35 85.96 64 192 64s192-28.65 192-64l-14.18-113.47-145.03 44.56z"},child:[]}]})(e)}function d3(e){return ce({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M571.31 193.94l-22.63-22.63c-6.25-6.25-16.38-6.25-22.63 0l-11.31 11.31-28.9-28.9c5.63-21.31.36-44.9-16.35-61.61l-45.25-45.25c-62.48-62.48-163.79-62.48-226.28 0l90.51 45.25v18.75c0 16.97 6.74 33.25 18.75 45.25l49.14 49.14c16.71 16.71 40.3 21.98 61.61 16.35l28.9 28.9-11.31 11.31c-6.25 6.25-6.25 16.38 0 22.63l22.63 22.63c6.25 6.25 16.38 6.25 22.63 0l90.51-90.51c6.23-6.24 6.23-16.37-.02-22.62zm-286.72-15.2c-3.7-3.7-6.84-7.79-9.85-11.95L19.64 404.96c-25.57 23.88-26.26 64.19-1.53 88.93s65.05 24.05 88.93-1.53l238.13-255.07c-3.96-2.91-7.9-5.87-11.44-9.41l-49.14-49.14z"},child:[]}]})(e)}function fO(e){return ce({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M488 192H336v56c0 39.7-32.3 72-72 72s-72-32.3-72-72V126.4l-64.9 39C107.8 176.9 96 197.8 96 220.2v47.3l-80 46.2C.7 322.5-4.6 342.1 4.3 357.4l80 138.6c8.8 15.3 28.4 20.5 43.7 11.7L231.4 448H368c35.3 0 64-28.7 64-64h16c17.7 0 32-14.3 32-32v-64h8c13.3 0 24-10.7 24-24v-48c0-13.3-10.7-24-24-24zm147.7-37.4L555.7 16C546.9.7 527.3-4.5 512 4.3L408.6 64H306.4c-12 0-23.7 3.4-33.9 9.7L239 94.6c-9.4 5.8-15 16.1-15 27.1V248c0 22.1 17.9 40 40 40s40-17.9 40-40v-88h184c30.9 0 56 25.1 56 56v28.5l80-46.2c15.3-8.9 20.5-28.4 11.7-43.7z"},child:[]}]})(e)}function hO(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M192 208c0-17.67-14.33-32-32-32h-16c-35.35 0-64 28.65-64 64v48c0 35.35 28.65 64 64 64h16c17.67 0 32-14.33 32-32V208zm176 144c35.35 0 64-28.65 64-64v-48c0-35.35-28.65-64-64-64h-16c-17.67 0-32 14.33-32 32v112c0 17.67 14.33 32 32 32h16zM256 0C113.18 0 4.58 118.83 0 256v16c0 8.84 7.16 16 16 16h16c8.84 0 16-7.16 16-16v-16c0-114.69 93.31-208 208-208s208 93.31 208 208h-.12c.08 2.43.12 165.72.12 165.72 0 23.35-18.93 42.28-42.28 42.28H320c0-26.51-21.49-48-48-48h-32c-26.51 0-48 21.49-48 48s21.49 48 48 48h181.72c49.86 0 90.28-40.42 90.28-90.28V256C507.42 118.83 398.82 0 256 0z"},child:[]}]})(e)}function pO(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M462.3 62.6C407.5 15.9 326 24.3 275.7 76.2L256 96.5l-19.7-20.3C186.1 24.3 104.5 15.9 49.7 62.6c-62.8 53.6-66.1 149.8-9.9 207.9l193.5 199.8c12.5 12.9 32.8 12.9 45.3 0l193.5-199.8c56.3-58.1 53-154.3-9.8-207.9z"},child:[]}]})(e)}function f3(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M320.2 243.8l-49.7 99.4c-6 12.1-23.4 11.7-28.9-.6l-56.9-126.3-30 71.7H60.6l182.5 186.5c7.1 7.3 18.6 7.3 25.7 0L451.4 288H342.3l-22.1-44.2zM473.7 73.9l-2.4-2.5c-51.5-52.6-135.8-52.6-187.4 0L256 100l-27.9-28.5c-51.5-52.7-135.9-52.7-187.4 0l-2.4 2.4C-10.4 123.7-12.5 203 31 256h102.4l35.9-86.2c5.4-12.9 23.6-13.2 29.4-.4l58.2 129.3 49-97.9c5.9-11.8 22.7-11.8 28.6 0l27.6 55.2H481c43.5-53 41.4-132.3-7.3-182.1z"},child:[]}]})(e)}function mO(e){return ce({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M280.37 148.26L96 300.11V464a16 16 0 0 0 16 16l112.06-.29a16 16 0 0 0 15.92-16V368a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v95.64a16 16 0 0 0 16 16.05L464 480a16 16 0 0 0 16-16V300L295.67 148.26a12.19 12.19 0 0 0-15.3 0zM571.6 251.47L488 182.56V44.05a12 12 0 0 0-12-12h-56a12 12 0 0 0-12 12v72.61L318.47 43a48 48 0 0 0-61 0L4.34 251.47a12 12 0 0 0-1.6 16.9l25.5 31A12 12 0 0 0 45.15 301l235.22-193.74a12.19 12.19 0 0 1 15.3 0L530.9 301a12 12 0 0 0 16.9-1.6l25.5-31a12 12 0 0 0-1.7-16.93z"},child:[]}]})(e)}function gO(e){return ce({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M480 416v16c0 26.51-21.49 48-48 48H48c-26.51 0-48-21.49-48-48V176c0-26.51 21.49-48 48-48h16v208c0 44.112 35.888 80 80 80h336zm96-80V80c0-26.51-21.49-48-48-48H144c-26.51 0-48 21.49-48 48v256c0 26.51 21.49 48 48 48h384c26.51 0 48-21.49 48-48zM256 128c0 26.51-21.49 48-48 48s-48-21.49-48-48 21.49-48 48-48 48 21.49 48 48zm-96 144l55.515-55.515c4.686-4.686 12.284-4.686 16.971 0L272 256l135.515-135.515c4.686-4.686 12.284-4.686 16.971 0L512 208v112H160v-48z"},child:[]}]})(e)}function bO(e){return ce({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M567.938 243.908L462.25 85.374A48.003 48.003 0 0 0 422.311 64H153.689a48 48 0 0 0-39.938 21.374L8.062 243.908A47.994 47.994 0 0 0 0 270.533V400c0 26.51 21.49 48 48 48h480c26.51 0 48-21.49 48-48V270.533a47.994 47.994 0 0 0-8.062-26.625zM162.252 128h251.497l85.333 128H376l-32 64H232l-32-64H76.918l85.334-128z"},child:[]}]})(e)}function h3(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M475.115 163.781L336 252.309v-68.28c0-18.916-20.931-30.399-36.885-20.248L160 252.309V56c0-13.255-10.745-24-24-24H24C10.745 32 0 42.745 0 56v400c0 13.255 10.745 24 24 24h464c13.255 0 24-10.745 24-24V184.029c0-18.917-20.931-30.399-36.885-20.248z"},child:[]}]})(e)}function p3(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256 8C119.043 8 8 119.083 8 256c0 136.997 111.043 248 248 248s248-111.003 248-248C504 119.083 392.957 8 256 8zm0 110c23.196 0 42 18.804 42 42s-18.804 42-42 42-42-18.804-42-42 18.804-42 42-42zm56 254c0 6.627-5.373 12-12 12h-88c-6.627 0-12-5.373-12-12v-24c0-6.627 5.373-12 12-12h12v-64h-12c-6.627 0-12-5.373-12-12v-24c0-6.627 5.373-12 12-12h64c6.627 0 12 5.373 12 12v100h12c6.627 0 12 5.373 12 12v24z"},child:[]}]})(e)}function B$(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M12.41 148.02l232.94 105.67c6.8 3.09 14.49 3.09 21.29 0l232.94-105.67c16.55-7.51 16.55-32.52 0-40.03L266.65 2.31a25.607 25.607 0 0 0-21.29 0L12.41 107.98c-16.55 7.51-16.55 32.53 0 40.04zm487.18 88.28l-58.09-26.33-161.64 73.27c-7.56 3.43-15.59 5.17-23.86 5.17s-16.29-1.74-23.86-5.17L70.51 209.97l-58.1 26.33c-16.55 7.5-16.55 32.5 0 40l232.94 105.59c6.8 3.08 14.49 3.08 21.29 0L499.59 276.3c16.55-7.5 16.55-32.5 0-40zm0 127.8l-57.87-26.23-161.86 73.37c-7.56 3.43-15.59 5.17-23.86 5.17s-16.29-1.74-23.86-5.17L70.29 337.87 12.41 364.1c-16.55 7.5-16.55 32.5 0 40l232.94 105.59c6.8 3.08 14.49 3.08 21.29 0L499.59 404.1c16.55-7.5 16.55-32.5 0-40z"},child:[]}]})(e)}function yO(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm173.696 119.559l-63.399 63.399c-10.987-18.559-26.67-34.252-45.255-45.255l63.399-63.399a218.396 218.396 0 0 1 45.255 45.255zM256 352c-53.019 0-96-42.981-96-96s42.981-96 96-96 96 42.981 96 96-42.981 96-96 96zM127.559 82.304l63.399 63.399c-18.559 10.987-34.252 26.67-45.255 45.255l-63.399-63.399a218.372 218.372 0 0 1 45.255-45.255zM82.304 384.441l63.399-63.399c10.987 18.559 26.67 34.252 45.255 45.255l-63.399 63.399a218.396 218.396 0 0 1-45.255-45.255zm302.137 45.255l-63.399-63.399c18.559-10.987 34.252-26.67 45.255-45.255l63.399 63.399a218.403 218.403 0 0 1-45.255 45.255z"},child:[]}]})(e)}function vO(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M224 96l16-32 32-16-32-16-16-32-16 32-32 16 32 16 16 32zM80 160l26.66-53.33L160 80l-53.34-26.67L80 0 53.34 53.33 0 80l53.34 26.67L80 160zm352 128l-26.66 53.33L352 368l53.34 26.67L432 448l26.66-53.33L512 368l-53.34-26.67L432 288zm70.62-193.77L417.77 9.38C411.53 3.12 403.34 0 395.15 0c-8.19 0-16.38 3.12-22.63 9.38L9.38 372.52c-12.5 12.5-12.5 32.76 0 45.25l84.85 84.85c6.25 6.25 14.44 9.37 22.62 9.37 8.19 0 16.38-3.12 22.63-9.37l363.14-363.15c12.5-12.48 12.5-32.75 0-45.24zM359.45 203.46l-50.91-50.91 86.6-86.6 50.91 50.91-86.6 86.6z"},child:[]}]})(e)}function xO(e){return ce({attr:{viewBox:"0 0 384 512"},child:[{tag:"path",attr:{d:"M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z"},child:[]}]})(e)}function I$(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M470.38 1.51L150.41 96A32 32 0 0 0 128 126.51v261.41A139 139 0 0 0 96 384c-53 0-96 28.66-96 64s43 64 96 64 96-28.66 96-64V214.32l256-75v184.61a138.4 138.4 0 0 0-32-3.93c-53 0-96 28.66-96 64s43 64 96 64 96-28.65 96-64V32a32 32 0 0 0-41.62-30.49z"},child:[]}]})(e)}function wO(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"},child:[]}]})(e)}function SO(e){return ce({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z"},child:[]}]})(e)}function kO(e){return ce({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M32,224H64V416H32A31.96166,31.96166,0,0,1,0,384V256A31.96166,31.96166,0,0,1,32,224Zm512-48V448a64.06328,64.06328,0,0,1-64,64H160a64.06328,64.06328,0,0,1-64-64V176a79.974,79.974,0,0,1,80-80H288V32a32,32,0,0,1,64,0V96H464A79.974,79.974,0,0,1,544,176ZM264,256a40,40,0,1,0-40,40A39.997,39.997,0,0,0,264,256Zm-8,128H192v32h64Zm96,0H288v32h64ZM456,256a40,40,0,1,0-40,40A39.997,39.997,0,0,0,456,256Zm-8,128H384v32h64ZM640,256V384a31.96166,31.96166,0,0,1-32,32H576V224h32A31.96166,31.96166,0,0,1,640,256Z"},child:[]}]})(e)}function EO(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M416 320h-96c-17.6 0-32-14.4-32-32s14.4-32 32-32h96s96-107 96-160-43-96-96-96-96 43-96 96c0 25.5 22.2 63.4 45.3 96H320c-52.9 0-96 43.1-96 96s43.1 96 96 96h96c17.6 0 32 14.4 32 32s-14.4 32-32 32H185.5c-16 24.8-33.8 47.7-47.3 64H416c52.9 0 96-43.1 96-96s-43.1-96-96-96zm0-256c17.7 0 32 14.3 32 32s-14.3 32-32 32-32-14.3-32-32 14.3-32 32-32zM96 256c-53 0-96 43-96 96s96 160 96 160 96-107 96-160-43-96-96-96zm0 128c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32z"},child:[]}]})(e)}function Kg(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z"},child:[]}]})(e)}function TO(e){return ce({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M352 320c-22.608 0-43.387 7.819-59.79 20.895l-102.486-64.054a96.551 96.551 0 0 0 0-41.683l102.486-64.054C308.613 184.181 329.392 192 352 192c53.019 0 96-42.981 96-96S405.019 0 352 0s-96 42.981-96 96c0 7.158.79 14.13 2.276 20.841L155.79 180.895C139.387 167.819 118.608 160 96 160c-53.019 0-96 42.981-96 96s42.981 96 96 96c22.608 0 43.387-7.819 59.79-20.895l102.486 64.054A96.301 96.301 0 0 0 256 416c0 53.019 42.981 96 96 96s96-42.981 96-96-42.981-96-96-96z"},child:[]}]})(e)}function $$(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M466.5 83.7l-192-80a48.15 48.15 0 0 0-36.9 0l-192 80C27.7 91.1 16 108.6 16 128c0 198.5 114.5 335.7 221.5 380.3 11.8 4.9 25.1 4.9 36.9 0C360.1 472.6 496 349.3 496 128c0-19.4-11.7-36.9-29.5-44.3zM256.1 446.3l-.1-381 175.9 73.3c-3.3 151.4-82.1 261.1-175.8 307.7z"},child:[]}]})(e)}function AO(e){return ce({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M568.25 192c-29.04.13-135.01 6.16-213.84 83-33.12 29.63-53.36 63.3-66.41 94.86-13.05-31.56-33.29-65.23-66.41-94.86-78.83-76.84-184.8-82.87-213.84-83-4.41-.02-7.79 3.4-7.75 7.82.23 27.92 7.14 126.14 88.77 199.3C172.79 480.94 256 480 288 480s115.19.95 199.23-80.88c81.64-73.17 88.54-171.38 88.77-199.3.04-4.42-3.34-7.84-7.75-7.82zM287.98 302.6c12.82-18.85 27.6-35.78 44.09-50.52 19.09-18.61 39.58-33.3 60.26-45.18-16.44-70.5-51.72-133.05-96.73-172.22-4.11-3.58-11.02-3.58-15.14 0-44.99 39.14-80.27 101.63-96.74 172.07 20.37 11.7 40.5 26.14 59.22 44.39a282.768 282.768 0 0 1 45.04 51.46z"},child:[]}]})(e)}function CO(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M139.61 35.5a12 12 0 0 0-17 0L58.93 98.81l-22.7-22.12a12 12 0 0 0-17 0L3.53 92.41a12 12 0 0 0 0 17l47.59 47.4a12.78 12.78 0 0 0 17.61 0l15.59-15.62L156.52 69a12.09 12.09 0 0 0 .09-17zm0 159.19a12 12 0 0 0-17 0l-63.68 63.72-22.7-22.1a12 12 0 0 0-17 0L3.53 252a12 12 0 0 0 0 17L51 316.5a12.77 12.77 0 0 0 17.6 0l15.7-15.69 72.2-72.22a12 12 0 0 0 .09-16.9zM64 368c-26.49 0-48.59 21.5-48.59 48S37.53 464 64 464a48 48 0 0 0 0-96zm432 16H208a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h288a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16zm0-320H208a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h288a16 16 0 0 0 16-16V80a16 16 0 0 0-16-16zm0 160H208a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h288a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16z"},child:[]}]})(e)}function m3(e){return ce({attr:{viewBox:"0 0 352 512"},child:[{tag:"path",attr:{d:"M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"},child:[]}]})(e)}function H$(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M501.1 395.7L384 278.6c-23.1-23.1-57.6-27.6-85.4-13.9L192 158.1V96L64 0 0 64l96 128h62.1l106.6 106.6c-13.6 27.8-9.2 62.3 13.9 85.4l117.1 117.1c14.6 14.6 38.2 14.6 52.7 0l52.7-52.7c14.5-14.6 14.5-38.2 0-52.7zM331.7 225c28.3 0 54.9 11 74.9 31l19.4 19.4c15.8-6.9 30.8-16.5 43.8-29.5 37.1-37.1 49.7-89.3 37.9-136.7-2.2-9-13.5-12.1-20.1-5.5l-74.4 74.4-67.9-11.3L334 98.9l74.4-74.4c6.6-6.6 3.4-17.9-5.7-20.2-47.4-11.7-99.6.9-136.6 37.9-28.5 28.5-41.9 66.1-41.2 103.6l82.1 82.1c8.1-1.9 16.5-2.9 24.7-2.9zm-103.9 82l-56.7-56.7L18.7 402.8c-25 25-25 65.5 0 90.5s65.5 25 90.5 0l123.6-123.6c-7.6-19.9-9.9-41.6-5-62.7zM64 472c-13.2 0-24-10.8-24-24 0-13.3 10.7-24 24-24s24 10.7 24 24c0 13.2-10.7 24-24 24z"},child:[]}]})(e)}function MO(e){return ce({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M624 352h-16V243.9c0-12.7-5.1-24.9-14.1-33.9L494 110.1c-9-9-21.2-14.1-33.9-14.1H416V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48v320c0 26.5 21.5 48 48 48h16c0 53 43 96 96 96s96-43 96-96h128c0 53 43 96 96 96s96-43 96-96h48c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16zM160 464c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm320 0c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm80-208H416V144h44.1l99.9 99.9V256z"},child:[]}]})(e)}function U$(e){return ce({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z"},child:[]}]})(e)}function F$(e){return ce({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M96 224c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm448 0c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm32 32h-64c-17.6 0-33.5 7.1-45.1 18.6 40.3 22.1 68.9 62 75.1 109.4h66c17.7 0 32-14.3 32-32v-32c0-35.3-28.7-64-64-64zm-256 0c61.9 0 112-50.1 112-112S381.9 32 320 32 208 82.1 208 144s50.1 112 112 112zm76.8 32h-8.3c-20.8 10-43.9 16-68.5 16s-47.6-6-68.5-16h-8.3C179.6 288 128 339.6 128 403.2V432c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48v-28.8c0-63.6-51.6-115.2-115.2-115.2zm-223.7-13.4C161.5 263.1 145.6 256 128 256H64c-35.3 0-64 28.7-64 64v32c0 17.7 14.3 32 32 32h65.9c6.3-47.4 34.9-87.3 75.2-109.4z"},child:[]}]})(e)}function jO(e){return ce({attr:{viewBox:"0 0 416 512"},child:[{tag:"path",attr:{d:"M207.9 15.2c.8 4.7 16.1 94.5 16.1 128.8 0 52.3-27.8 89.6-68.9 104.6L168 486.7c.7 13.7-10.2 25.3-24 25.3H80c-13.7 0-24.7-11.5-24-25.3l12.9-238.1C27.7 233.6 0 196.2 0 144 0 109.6 15.3 19.9 16.1 15.2 19.3-5.1 61.4-5.4 64 16.3v141.2c1.3 3.4 15.1 3.2 16 0 1.4-25.3 7.9-139.2 8-141.8 3.3-20.8 44.7-20.8 47.9 0 .2 2.7 6.6 116.5 8 141.8.9 3.2 14.8 3.4 16 0V16.3c2.6-21.6 44.8-21.4 48-1.1zm119.2 285.7l-15 185.1c-1.2 14 9.9 26 23.9 26h56c13.3 0 24-10.7 24-24V24c0-13.2-10.7-24-24-24-82.5 0-221.4 178.5-64.9 300.9z"},child:[]}]})(e)}function OO(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M215.03 71.05L126.06 160H24c-13.26 0-24 10.74-24 24v144c0 13.25 10.74 24 24 24h102.06l88.97 88.95c15.03 15.03 40.97 4.47 40.97-16.97V88.02c0-21.46-25.96-31.98-40.97-16.97zM461.64 256l45.64-45.64c6.3-6.3 6.3-16.52 0-22.82l-22.82-22.82c-6.3-6.3-16.52-6.3-22.82 0L416 210.36l-45.64-45.64c-6.3-6.3-16.52-6.3-22.82 0l-22.82 22.82c-6.3 6.3-6.3 16.52 0 22.82L370.36 256l-45.63 45.63c-6.3 6.3-6.3 16.52 0 22.82l22.82 22.82c6.3 6.3 16.52 6.3 22.82 0L416 301.64l45.64 45.64c6.3 6.3 16.52 6.3 22.82 0l22.82-22.82c6.3-6.3 6.3-16.52 0-22.82L461.64 256z"},child:[]}]})(e)}function fx(e){return ce({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M215.03 71.05L126.06 160H24c-13.26 0-24 10.74-24 24v144c0 13.25 10.74 24 24 24h102.06l88.97 88.95c15.03 15.03 40.97 4.47 40.97-16.97V88.02c0-21.46-25.96-31.98-40.97-16.97zm233.32-51.08c-11.17-7.33-26.18-4.24-33.51 6.95-7.34 11.17-4.22 26.18 6.95 33.51 66.27 43.49 105.82 116.6 105.82 195.58 0 78.98-39.55 152.09-105.82 195.58-11.17 7.32-14.29 22.34-6.95 33.5 7.04 10.71 21.93 14.56 33.51 6.95C528.27 439.58 576 351.33 576 256S528.27 72.43 448.35 19.97zM480 256c0-63.53-32.06-121.94-85.77-156.24-11.19-7.14-26.03-3.82-33.12 7.46s-3.78 26.21 7.41 33.36C408.27 165.97 432 209.11 432 256s-23.73 90.03-63.48 115.42c-11.19 7.14-14.5 22.07-7.41 33.36 6.51 10.36 21.12 15.14 33.12 7.46C447.94 377.94 480 319.54 480 256zm-141.77-76.87c-11.58-6.33-26.19-2.16-32.61 9.45-6.39 11.61-2.16 26.2 9.45 32.61C327.98 228.28 336 241.63 336 256c0 14.38-8.02 27.72-20.92 34.81-11.61 6.41-15.84 21-9.45 32.61 6.43 11.66 21.05 15.8 32.61 9.45 28.23-15.55 45.77-45 45.77-76.88s-17.54-61.32-45.78-76.86z"},child:[]}]})(e)}function q$(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200zm61.8-104.4l-84.9-61.7c-3.1-2.3-4.9-5.9-4.9-9.7V116c0-6.6 5.4-12 12-12h32c6.6 0 12 5.4 12 12v141.7l66.8 48.6c5.4 3.9 6.5 11.4 2.6 16.8L334.6 349c-3.9 5.3-11.4 6.5-16.8 2.6z"},child:[]}]})(e)}function zO(e){return ce({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256 32C114.6 32 0 125.1 0 240c0 47.6 19.9 91.2 52.9 126.3C38 405.7 7 439.1 6.5 439.5c-6.6 7-8.4 17.2-4.6 26S14.4 480 24 480c61.5 0 110-25.7 139.1-46.3C192 442.8 223.2 448 256 448c141.4 0 256-93.1 256-208S397.4 32 256 32zm0 368c-26.7 0-53.1-4.1-78.4-12.1l-22.7-7.2-19.5 13.8c-14.3 10.1-33.9 21.4-57.5 29 7.3-12.1 14.4-25.7 19.9-40.2l10.6-28.1-20.6-21.8C69.7 314.1 48 282.2 48 240c0-88.2 93.3-160 208-160s208 71.8 208 160-93.3 160-208 160z"},child:[]}]})(e)}var nt="-ms-",ol="-moz-",$e="-webkit-",g3="comm",xd="rule",Yg="decl",RO="@import",LO="@namespace",b3="@keyframes",DO="@layer",y3=Math.abs,Xg=String.fromCharCode,Tm=Object.assign;function NO(e,t){return Mt(e,0)^45?(((t<<2^Mt(e,0))<<2^Mt(e,1))<<2^Mt(e,2))<<2^Mt(e,3):0}function v3(e){return e.trim()}function Ui(e,t){return(e=t.exec(e))?e[0]:e}function Ae(e,t,n){return e.replace(t,n)}function Tu(e,t,n){return e.indexOf(t,n)}function Mt(e,t){return e.charCodeAt(t)|0}function pr(e,t,n){return e.slice(t,n)}function Wn(e){return e.length}function x3(e){return e.length}function Xo(e,t){return t.push(e),e}function VO(e,t){return e.map(t).join("")}function hx(e,t){return e.filter(function(n){return!Ui(n,t)})}var wd=1,As=1,w3=0,Pn=0,kt=0,Ps="";function Sd(e,t,n,a,s,l,u,f){return{value:e,root:t,parent:n,type:a,props:s,children:l,line:wd,column:As,length:u,return:"",siblings:f}}function ka(e,t){return Tm(Sd("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function is(e){for(;e.root;)e=ka(e.root,{children:[e]});Xo(e,e.siblings)}function PO(){return kt}function _O(){return kt=Pn>0?Mt(Ps,--Pn):0,As--,kt===10&&(As=1,wd--),kt}function Xn(){return kt=Pn<w3?Mt(Ps,Pn++):0,As++,kt===10&&(As=1,wd++),kt}function Aa(){return Mt(Ps,Pn)}function Au(){return Pn}function kd(e,t){return pr(Ps,e,t)}function wl(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function BO(e){return wd=As=1,w3=Wn(Ps=e),Pn=0,[]}function IO(e){return Ps="",e}function vp(e){return v3(kd(Pn-1,Am(e===91?e+2:e===40?e+1:e)))}function $O(e){for(;(kt=Aa())&&kt<33;)Xn();return wl(e)>2||wl(kt)>3?"":" "}function HO(e,t){for(;--t&&Xn()&&!(kt<48||kt>102||kt>57&&kt<65||kt>70&&kt<97););return kd(e,Au()+(t<6&&Aa()==32&&Xn()==32))}function Am(e){for(;Xn();)switch(kt){case e:return Pn;case 34:case 39:e!==34&&e!==39&&Am(kt);break;case 40:e===41&&Am(e);break;case 92:Xn();break}return Pn}function UO(e,t){for(;Xn()&&e+kt!==57;)if(e+kt===84&&Aa()===47)break;return"/*"+kd(t,Pn-1)+"*"+Xg(e===47?e:Xn())}function FO(e){for(;!wl(Aa());)Xn();return kd(e,Pn)}function qO(e){return IO(Cu("",null,null,null,[""],e=BO(e),0,[0],e))}function Cu(e,t,n,a,s,l,u,f,d){for(var h=0,m=0,g=u,v=0,x=0,w=0,k=1,T=1,C=1,A=0,j="",D=s,O=l,P=a,N=j;T;)switch(w=A,A=Xn()){case 40:if(w!=108&&Mt(N,g-1)==58){Tu(N+=Ae(vp(A),"&","&\f"),"&\f",y3(h?f[h-1]:0))!=-1&&(C=-1);break}case 34:case 39:case 91:N+=vp(A);break;case 9:case 10:case 13:case 32:N+=$O(w);break;case 92:N+=HO(Au()-1,7);continue;case 47:switch(Aa()){case 42:case 47:Xo(GO(UO(Xn(),Au()),t,n,d),d),(wl(w||1)==5||wl(Aa()||1)==5)&&Wn(N)&&pr(N,-1,void 0)!==" "&&(N+=" ");break;default:N+="/"}break;case 123*k:f[h++]=Wn(N)*C;case 125*k:case 59:case 0:switch(A){case 0:case 125:T=0;case 59+m:C==-1&&(N=Ae(N,/\f/g,"")),x>0&&(Wn(N)-g||k===0&&w===47)&&Xo(x>32?mx(N+";",a,n,g-1,d):mx(Ae(N," ","")+";",a,n,g-2,d),d);break;case 59:N+=";";default:if(Xo(P=px(N,t,n,h,m,s,f,j,D=[],O=[],g,l),l),A===123)if(m===0)Cu(N,t,P,P,D,l,g,f,O);else{switch(v){case 99:if(Mt(N,3)===110)break;case 108:if(Mt(N,2)===97)break;default:m=0;case 100:case 109:case 115:}m?Cu(e,P,P,a&&Xo(px(e,P,P,0,0,s,f,j,s,D=[],g,O),O),s,O,g,f,a?D:O):Cu(N,P,P,P,[""],O,0,f,O)}}h=m=x=0,k=C=1,j=N="",g=u;break;case 58:g=1+Wn(N),x=w;default:if(k<1){if(A==123)--k;else if(A==125&&k++==0&&_O()==125)continue}switch(N+=Xg(A),A*k){case 38:C=m>0?1:(N+="\f",-1);break;case 44:f[h++]=(Wn(N)-1)*C,C=1;break;case 64:Aa()===45&&(N+=vp(Xn())),v=Aa(),m=g=Wn(j=N+=FO(Au())),A++;break;case 45:w===45&&Wn(N)==2&&(k=0)}}return l}function px(e,t,n,a,s,l,u,f,d,h,m,g){for(var v=s-1,x=s===0?l:[""],w=x3(x),k=0,T=0,C=0;k<a;++k)for(var A=0,j=pr(e,v+1,v=y3(T=u[k])),D=e;A<w;++A)(D=v3(T>0?x[A]+" "+j:Ae(j,/&\f/g,x[A])))&&(d[C++]=D);return Sd(e,t,n,s===0?xd:f,d,h,m,g)}function GO(e,t,n,a){return Sd(e,t,n,g3,Xg(PO()),pr(e,2,-2),0,a)}function mx(e,t,n,a,s){return Sd(e,t,n,Yg,pr(e,0,a),pr(e,a+1,-1),a,s)}function S3(e,t,n){switch(NO(e,t)){case 5103:return $e+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return $e+e+e;case 4855:return $e+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return ol+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return $e+e+ol+e+nt+e+e;case 5936:switch(Mt(e,t+11)){case 114:return $e+e+nt+Ae(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return $e+e+nt+Ae(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return $e+e+nt+Ae(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return $e+e+nt+e+e;case 6165:return $e+e+nt+"flex-"+e+e;case 5187:return $e+e+Ae(e,/(\w+).+(:[^]+)/,$e+"box-$1$2"+nt+"flex-$1$2")+e;case 5443:return $e+e+nt+"flex-item-"+Ae(e,/flex-|-self/g,"")+(Ui(e,/flex-|baseline/)?"":nt+"grid-row-"+Ae(e,/flex-|-self/g,""))+e;case 4675:return $e+e+nt+"flex-line-pack"+Ae(e,/align-content|flex-|-self/g,"")+e;case 5548:return $e+e+nt+Ae(e,"shrink","negative")+e;case 5292:return $e+e+nt+Ae(e,"basis","preferred-size")+e;case 6060:return $e+"box-"+Ae(e,"-grow","")+$e+e+nt+Ae(e,"grow","positive")+e;case 4554:return $e+Ae(e,/([^-])(transform)/g,"$1"+$e+"$2")+e;case 6187:return Ae(Ae(Ae(e,/(zoom-|grab)/,$e+"$1"),/(image-set)/,$e+"$1"),e,"")+e;case 5495:case 3959:return Ae(e,/(image-set\([^]*)/,$e+"$1$`$1");case 4968:return Ae(Ae(e,/(.+:)(flex-)?(.*)/,$e+"box-pack:$3"+nt+"flex-pack:$3"),/space-between/,"justify")+$e+e+e;case 4200:if(!Ui(e,/flex-|baseline/))return nt+"grid-column-align"+pr(e,t)+e;break;case 2592:case 3360:return nt+Ae(e,"template-","")+e;case 4384:case 3616:return n&&n.some(function(a,s){return t=s,Ui(a.props,/grid-\w+-end/)})?~Tu(e+(n=n[t].value),"span",0)?e:nt+Ae(e,"-start","")+e+nt+"grid-row-span:"+(~Tu(n,"span",0)?Ui(n,/\d+/):+Ui(n,/\d+/)-+Ui(e,/\d+/))+";":nt+Ae(e,"-start","")+e;case 4896:case 4128:return n&&n.some(function(a){return Ui(a.props,/grid-\w+-start/)})?e:nt+Ae(Ae(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Ae(e,/(.+)-inline(.+)/,$e+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Wn(e)-1-t>6)switch(Mt(e,t+1)){case 109:if(Mt(e,t+4)!==45)break;case 102:return Ae(e,/(.+:)(.+)-([^]+)/,"$1"+$e+"$2-$3$1"+ol+(Mt(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~Tu(e,"stretch",0)?S3(Ae(e,"stretch","fill-available"),t,n)+e:e}break;case 5152:case 5920:return Ae(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(a,s,l,u,f,d,h){return nt+s+":"+l+h+(u?nt+s+"-span:"+(f?d:+d-+l)+h:"")+e});case 4949:if(Mt(e,t+6)===121)return Ae(e,":",":"+$e)+e;break;case 6444:switch(Mt(e,Mt(e,14)===45?18:11)){case 120:return Ae(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+$e+(Mt(e,14)===45?"inline-":"")+"box$3$1"+$e+"$2$3$1"+nt+"$2box$3")+e;case 100:return Ae(e,":",":"+nt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ae(e,"scroll-","scroll-snap-")+e}return e}function Wu(e,t){for(var n="",a=0;a<e.length;a++)n+=t(e[a],a,e,t)||"";return n}function WO(e,t,n,a){switch(e.type){case DO:if(e.children.length)break;case RO:case LO:case Yg:return e.return=e.return||e.value;case g3:return"";case b3:return e.return=e.value+"{"+Wu(e.children,a)+"}";case xd:if(!Wn(e.value=e.props.join(",")))return""}return Wn(n=Wu(e.children,a))?e.return=e.value+"{"+n+"}":""}function KO(e){var t=x3(e);return function(n,a,s,l){for(var u="",f=0;f<t;f++)u+=e[f](n,a,s,l)||"";return u}}function YO(e){return function(t){t.root||(t=t.return)&&e(t)}}function XO(e,t,n,a){if(e.length>-1&&!e.return)switch(e.type){case Yg:e.return=S3(e.value,e.length,n);return;case b3:return Wu([ka(e,{value:Ae(e.value,"@","@"+$e)})],a);case xd:if(e.length)return VO(n=e.props,function(s){switch(Ui(s,a=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":is(ka(e,{props:[Ae(s,/:(read-\w+)/,":"+ol+"$1")]})),is(ka(e,{props:[s]})),Tm(e,{props:hx(n,a)});break;case"::placeholder":is(ka(e,{props:[Ae(s,/:(plac\w+)/,":"+$e+"input-$1")]})),is(ka(e,{props:[Ae(s,/:(plac\w+)/,":"+ol+"$1")]})),is(ka(e,{props:[Ae(s,/:(plac\w+)/,nt+"input-$1")]})),is(ka(e,{props:[s]})),Tm(e,{props:hx(n,a)});break}return""})}}var xs={},xp,wp;const Cs=typeof process<"u"&&xs!==void 0&&(xs.REACT_APP_SC_ATTR||xs.SC_ATTR)||"data-styled",k3="active",E3="data-styled-version",Ed="6.4.3",Zg=`/*!sc*/
`,ll=typeof window<"u"&&typeof document<"u";function gx(e){if(typeof process<"u"&&xs!==void 0){const t=xs[e];if(t!==void 0&&t!=="")return t!=="false"}}const ZO=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(wp=(xp=gx("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&xp!==void 0?xp:gx("SC_DISABLE_SPEEDY"))!==null&&wp!==void 0?wp:typeof process<"u"&&xs!==void 0&&!1),T3="sc-keyframes-";function Pl(e,...t){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(", ")}`:""}`)}let Mu=new Map,Ku=new Map,ju=1;const Zo=e=>{if(Mu.has(e))return Mu.get(e);for(;Ku.has(ju);)ju++;const t=ju++;return Mu.set(e,t),Ku.set(t,e),t},QO=e=>Ku.get(e),JO=(e,t)=>{ju=t+1,Mu.set(e,t),Ku.set(t,e)},Qg=Object.freeze([]),Ms=Object.freeze({});function ez(e,t,n=Ms){return e.theme!==n.theme&&e.theme||t||n.theme}const tz=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,nz=/(^-|-$)/g;function A3(e){return e.replace(tz,"-").replace(nz,"")}const iz=/(a)(d)/gi,bx=e=>String.fromCharCode(e+(e>25?39:97));function Jg(e){let t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=bx(t%52)+n;return(bx(t%52)+n).replace(iz,"$1-$2")}const Cm=5381,ur=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},C3=e=>ur(Cm,e);function M3(e){return Jg(C3(e)>>>0)}function az(e){return e.displayName||e.name||"Component"}function Mm(e){return typeof e=="string"&&!0}function rz(e){return Mm(e)?`styled.${e}`:`Styled(${az(e)})`}const j3=Symbol.for("react.memo"),sz=Symbol.for("react.forward_ref"),oz={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},lz={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},O3={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},cz={[sz]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[j3]:O3};function yx(e){return("type"in(t=e)&&t.type.$$typeof)===j3?O3:"$$typeof"in e?cz[e.$$typeof]:oz;var t}const uz=Object.defineProperty,dz=Object.getOwnPropertyNames,fz=Object.getOwnPropertySymbols,hz=Object.getOwnPropertyDescriptor,pz=Object.getPrototypeOf,mz=Object.prototype;function z3(e,t,n){if(typeof t!="string"){const a=pz(t);a&&a!==mz&&z3(e,a,n);const s=dz(t).concat(fz(t)),l=yx(e),u=yx(t);for(let f=0;f<s.length;++f){const d=s[f];if(!(d in lz||n&&n[d]||u&&d in u||l&&d in l)){const h=hz(t,d);try{uz(e,d,h)}catch{}}}}return e}function Td(e){return typeof e=="function"}const gz=Symbol.for("react.forward_ref");function R3(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===gz&&"styledComponentId"in e}function Qo(e,t){return e&&t?e+" "+t:e||t||""}function jm(e,t){return e.join("")}function Sl(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Om(e,t,n=!1){if(!n&&!Sl(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let a=0;a<t.length;a++)e[a]=Om(e[a],t[a]);else if(Sl(t))for(const a in t)e[a]=Om(e[a],t[a]);return e}function e0(e,t){Object.defineProperty(e,"toString",{value:t})}const bz=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){const s=this.groupSizes,l=s.length;let u=l;for(;e>=u;)if(u<<=1,u<0)throw Pl(16,`${e}`);this.groupSizes=new Uint32Array(u),this.groupSizes.set(s),this.length=u;for(let f=l;f<u;f++)this.groupSizes[f]=0}let n=this.indexOfGroup(e+1),a=0;for(let s=0,l=t.length;s<l;s++)this.tag.insertRule(n,t[s])&&(this.groupSizes[e]++,n++,a++);a>0&&this._cGroup>e&&(this._cIndex+=a)}clearGroup(e){if(e<this.length){const t=this.groupSizes[e],n=this.indexOfGroup(e),a=n+t;this.groupSizes[e]=0;for(let s=n;s<a;s++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t="";if(e>=this.length||this.groupSizes[e]===0)return t;const n=this.groupSizes[e],a=this.indexOfGroup(e),s=a+n;for(let l=a;l<s;l++)t+=this.tag.getRule(l)+Zg;return t}},yz=`style[${Cs}][${E3}="${Ed}"]`,vz=new RegExp(`^${Cs}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),vx=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,zm=e=>{if(!e)return document;if(vx(e))return e;if("getRootNode"in e){const t=e.getRootNode();if(vx(t))return t}return document},xz=(e,t,n)=>{const a=n.split(",");let s;for(let l=0,u=a.length;l<u;l++)(s=a[l])&&e.registerName(t,s)},wz=(e,t)=>{var n;const a=((n=t.textContent)!==null&&n!==void 0?n:"").split(Zg),s=[];for(let l=0,u=a.length;l<u;l++){const f=a[l].trim();if(!f)continue;const d=f.match(vz);if(d){const h=0|parseInt(d[1],10),m=d[2];h!==0&&(JO(m,h),xz(e,m,d[3]),e.getTag().insertRules(h,s)),s.length=0}else s.push(f)}},Sp=e=>{const t=zm(e.options.target).querySelectorAll(yz);for(let n=0,a=t.length;n<a;n++){const s=t[n];s&&s.getAttribute(Cs)!==k3&&(wz(e,s),s.parentNode&&s.parentNode.removeChild(s))}};let Uo=!1;function Sz(){if(Uo!==!1)return Uo;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Uo=e.nonce||e.getAttribute("content")||void 0;const t=document.head.querySelector('meta[name="sc-nonce"]');if(t)return Uo=t.getAttribute("content")||void 0}return Uo=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const L3=(e,t)=>{const n=document.head,a=e||n,s=document.createElement("style"),l=(d=>{const h=Array.from(d.querySelectorAll(`style[${Cs}]`));return h[h.length-1]})(a),u=l!==void 0?l.nextSibling:null;s.setAttribute(Cs,k3),s.setAttribute(E3,Ed);const f=t||Sz();return f&&s.setAttribute("nonce",f),a.insertBefore(s,u),s},kz=class{constructor(e,t){this.element=L3(e,t),this.element.appendChild(document.createTextNode("")),this.sheet=(n=>{var a;if(n.sheet)return n.sheet;const s=(a=n.getRootNode().styleSheets)!==null&&a!==void 0?a:document.styleSheets;for(let l=0,u=s.length;l<u;l++){const f=s[l];if(f.ownerNode===n)return f}throw Pl(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:""}},Ez=class{constructor(e,t){this.element=L3(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){const n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let xx=ll;const Tz={isServer:!ll,useCSSOMInjection:!ZO};class Ad{static registerId(t){return Zo(t)}constructor(t=Ms,n={},a){this.options=Object.assign(Object.assign({},Tz),t),this.gs=n,this.keyframeIds=new Set,this.names=new Map(a),this.server=!!t.isServer,!this.server&&ll&&xx&&(xx=!1,Sp(this)),e0(this,()=>(s=>{const l=s.getTag(),{length:u}=l;let f="";for(let d=0;d<u;d++){const h=QO(d);if(h===void 0)continue;const m=s.names.get(h);if(m===void 0||!m.size)continue;const g=l.getGroup(d);if(g.length===0)continue;const v=Cs+".g"+d+'[id="'+h+'"]';let x="";for(const w of m)w.length>0&&(x+=w+",");f+=g+v+'{content:"'+x+'"}'+Zg}return f})(this))}rehydrate(){!this.server&&ll&&Sp(this)}reconstructWithOptions(t,n=!0){const a=new Ad(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return a.keyframeIds=new Set(this.keyframeIds),!this.server&&ll&&t.target!==this.options.target&&zm(this.options.target)!==zm(t.target)&&Sp(a),a}allocateGSInstance(t){return this.gs[t]=(this.gs[t]||0)+1}getTag(){return this.tag||(this.tag=(t=(({useCSSOMInjection:n,target:a,nonce:s})=>n?new kz(a,s):new Ez(a,s))(this.options),new bz(t)));var t}hasNameForId(t,n){var a,s;return(s=(a=this.names.get(t))===null||a===void 0?void 0:a.has(n))!==null&&s!==void 0&&s}registerName(t,n){Zo(t),t.startsWith(T3)&&this.keyframeIds.add(t);const a=this.names.get(t);a?a.add(n):this.names.set(t,new Set([n]))}insertRules(t,n,a){this.registerName(t,n),this.getTag().insertRules(Zo(t),a)}clearNames(t){this.names.has(t)&&this.names.get(t).clear()}clearRules(t){this.getTag().clearGroup(Zo(t)),this.clearNames(t)}clearTag(){this.tag=void 0}}const D3=new WeakSet,Az={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function Cz(e,t){return t==null||typeof t=="boolean"||t===""?"":typeof t!="number"||t===0||e in Az||e.startsWith("--")?String(t).trim():t+"px"}const ar=47;function wx(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t="";for(let n=0;n<e.length;n++){const a=e.charCodeAt(n);t+=a>=65&&a<=90?"-"+String.fromCharCode(a+32):e[n]}return t.startsWith("ms-")?"-"+t:t}const N3=Symbol.for("sc-keyframes");function Mz(e){return typeof e=="object"&&e!==null&&N3 in e}function V3(e){return Td(e)&&!(e.prototype&&e.prototype.isReactComponent)}const P3=e=>e==null||e===!1||e==="",jz=Symbol.for("react.client.reference");function Sx(e){return e.$$typeof===jz}function _3(e,t){for(const n in e){const a=e[n];e.hasOwnProperty(n)&&!P3(a)&&(Array.isArray(a)&&D3.has(a)||Td(a)?t.push(wx(n)+":",a,";"):Sl(a)?(t.push(n+" {"),_3(a,t),t.push("}")):t.push(wx(n)+": "+Cz(n,a)+";"))}}function dr(e,t,n,a,s=[]){if(P3(e))return s;const l=typeof e;if(l==="string")return s.push(e),s;if(l==="function"){if(Sx(e))return s;if(V3(e)&&t){const u=e(t);return dr(u,t,n,a,s)}return s.push(e),s}if(Array.isArray(e)){for(let u=0;u<e.length;u++)dr(e[u],t,n,a,s);return s}return R3(e)?(s.push(`.${e.styledComponentId}`),s):Mz(e)?(n?(e.inject(n,a),s.push(e.getName(a))):s.push(e),s):Sx(e)?s:Sl(e)?e.toString!==Object.prototype.toString?(s.push(e.toString()),s):(_3(e,s),s):(s.push(e.toString()),s)}const Oz=C3(Ed);class zz{constructor(t,n,a){this.rules=t,this.componentId=n,this.baseHash=ur(Oz,n),this.baseStyle=a,Ad.registerId(n)}generateAndInjectStyles(t,n,a){let s=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,n,a):"";{let l="";for(let u=0;u<this.rules.length;u++){const f=this.rules[u];if(typeof f=="string")l+=f;else if(f)if(V3(f)){const d=f(t);typeof d=="string"?l+=d:d!=null&&d!==!1&&(l+=jm(dr(d,t,n,a)))}else l+=jm(dr(f,t,n,a))}if(l){this.dynamicNameCache||(this.dynamicNameCache=new Map);const u=a.hash?a.hash+l:l;let f=this.dynamicNameCache.get(u);if(!f){if(f=Jg(ur(ur(this.baseHash,a.hash),l)>>>0),this.dynamicNameCache.size>=200){const d=this.dynamicNameCache.keys().next().value;d!==void 0&&this.dynamicNameCache.delete(d)}this.dynamicNameCache.set(u,f)}if(!n.hasNameForId(this.componentId,f)){const d=a(l,"."+f,void 0,this.componentId);n.insertRules(this.componentId,f,d)}s=Qo(s,f)}}return s}}const Rz=/&/g;function B3(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function kp(e){const t=e.length;let n="",a=0,s=0,l=0,u=!1,f=!1;for(let d=0;d<t;d++){const h=e.charCodeAt(d);if(l!==0||u||h!==ar||e.charCodeAt(d+1)!==42)if(u)h===42&&e.charCodeAt(d+1)===ar&&(u=!1,d++);else if(h!==34&&h!==39||B3(e,d)){if(l===0)if(h===123)s++;else if(h===125){if(s--,s<0){f=!0;let m=d+1;for(;m<t;){const g=e.charCodeAt(m);if(g===59||g===10)break;m++}m<t&&e.charCodeAt(m)===59&&m++,s=0,d=m-1,a=m;continue}s===0&&(n+=e.substring(a,d+1),a=d+1)}else h===59&&s===0&&(n+=e.substring(a,d+1),a=d+1)}else l===0?l=h:l===h&&(l=0);else u=!0,d++}return f||s!==0||l!==0?(a<t&&s===0&&l===0&&(n+=e.substring(a)),n):e}function I3(e,t){const n=t+" ",a=","+n;for(let s=0;s<e.length;s++){const l=e[s];if(l.type==="rule"){l.value=(n+l.value).replaceAll(",",a);const u=l.props,f=[];for(let d=0;d<u.length;d++)f[d]=n+u[d];l.props=f}Array.isArray(l.children)&&l.type!=="@keyframes"&&I3(l.children,t)}return e}function Lz({options:e=Ms,plugins:t=Qg}=Ms){let n,a,s;const l=(v,x,w)=>w.startsWith(a)&&w.endsWith(a)&&w.replaceAll(a,"").length>0?`.${n}`:v,u=t.slice();u.push(v=>{v.type===xd&&v.value.includes("&")&&(s||(s=new RegExp(`\\${a}\\b`,"g")),v.props[0]=v.props[0].replace(Rz,a).replace(s,l))}),e.prefix&&u.push(XO),u.push(WO);let f=[];const d=KO(u.concat(YO(v=>f.push(v)))),h=(v,x="",w="",k="&")=>{n=k,a=x,s=void 0;const T=function(A){const j=A.indexOf("//")!==-1,D=A.indexOf("}")!==-1;if(!j&&!D)return A;if(!j)return kp(A);const O=A.length;let P="",N=0,R=0,G=0,F=0,$=0,Z=!1;for(;R<O;){const ee=A.charCodeAt(R);if(ee!==34&&ee!==39||B3(A,R))if(G===0)if(ee===ar&&R+1<O&&A.charCodeAt(R+1)===42){for(R+=2;R+1<O&&(A.charCodeAt(R)!==42||A.charCodeAt(R+1)!==ar);)R++;R+=2}else if(ee!==40)if(ee!==41)if(F>0)R++;else if(ee===42&&R+1<O&&A.charCodeAt(R+1)===ar)P+=A.substring(N,R),R+=2,N=R,Z=!0;else if(ee===ar&&R+1<O&&A.charCodeAt(R+1)===ar){for(P+=A.substring(N,R);R<O&&A.charCodeAt(R)!==10;)R++;N=R,Z=!0}else ee===123?$++:ee===125&&$--,R++;else F>0&&F--,R++;else F++,R++;else R++;else G===0?G=ee:G===ee&&(G=0),R++}return Z?(N<O&&(P+=A.substring(N)),$===0?P:kp(P)):$===0?A:kp(A)}(v);let C=qO(w||x?w+" "+x+" { "+T+" }":T);return e.namespace&&(C=I3(C,e.namespace)),f=[],Wu(C,d),f},m=e;let g=Cm;for(let v=0;v<t.length;v++)t[v].name||Pl(15),g=ur(g,t[v].name);return m!=null&&m.namespace&&(g=ur(g,m.namespace)),m!=null&&m.prefix&&(g=ur(g,"p")),h.hash=g!==Cm?g.toString():"",h}const Dz=new Ad,Rm=Lz(),$3=Ne.createContext({shouldForwardProp:void 0,styleSheet:Dz,stylis:Rm,stylisPlugins:void 0});$3.Consumer;function Nz(){return Ne.useContext($3)}const H3=Ne.createContext(void 0);H3.Consumer;const kx=Object.prototype.hasOwnProperty,Ep={};function Vz(e,t){const n=typeof e!="string"?"sc":A3(e);Ep[n]=(Ep[n]||0)+1;const a=n+"-"+M3(Ed+n+Ep[n]);return t?t+"-"+a:a}function Pz(e,t,n){const a=R3(e),s=e,l=!Mm(e),{attrs:u=Qg,componentId:f=Vz(t.displayName,t.parentComponentId),displayName:d=rz(e)}=t,h=t.displayName&&t.componentId?A3(t.displayName)+"-"+t.componentId:t.componentId||f,m=a&&s.attrs?s.attrs.concat(u).filter(Boolean):u;let{shouldForwardProp:g}=t;if(a&&s.shouldForwardProp){const k=s.shouldForwardProp;if(t.shouldForwardProp){const T=t.shouldForwardProp;g=(C,A)=>k(C,A)&&T(C,A)}else g=k}const v=new zz(n,h,a?s.componentStyle:void 0);function x(k,T){return function(C,A,j){const{attrs:D,componentStyle:O,defaultProps:P,foldedComponentIds:N,styledComponentId:R,target:G}=C,F=Ne.useContext(H3),$=Nz(),Z=C.shouldForwardProp||$.shouldForwardProp,ee=ez(A,F,P)||Ms;let H,J;{const te=Ne.useRef(null),L=te.current;if(L!==null&&L[1]===ee&&L[2]===$.styleSheet&&L[3]===$.stylis&&L[7]===O&&function(X,se,re){const le=X,ue=se;let me=0;for(const Le in ue)if(kx.call(ue,Le)&&(me++,le[Le]!==ue[Le]))return!1;return me===re}(L[0],A,L[4]))H=L[5],J=L[6];else{H=function(se,re,le){const ue=Object.assign(Object.assign({},re),{className:void 0,theme:le}),me=se.length>1;for(let Le=0;Le<se.length;Le++){const Te=se[Le],Qe=Td(Te)?Te(me?Object.assign({},ue):ue):Te;for(const Et in Qe)Et==="className"?ue.className=Qo(ue.className,Qe[Et]):Et==="style"?ue.style=Object.assign(Object.assign({},ue.style),Qe[Et]):Et in re&&re[Et]===void 0||(ue[Et]=Qe[Et])}return"className"in re&&typeof re.className=="string"&&(ue.className=Qo(ue.className,re.className)),ue}(D,A,ee),J=function(se,re,le,ue){return se.generateAndInjectStyles(re,le,ue)}(O,H,$.styleSheet,$.stylis);let X=0;for(const se in A)kx.call(A,se)&&X++;te.current=[A,ee,$.styleSheet,$.stylis,X,H,J,O]}}const z=H.as||G,_=function(te,L,X,se){const re={};for(const le in te)te[le]===void 0||le[0]==="$"||le==="as"||le==="theme"&&te.theme===X||(le==="forwardedAs"?re.as=te.forwardedAs:se&&!se(le,L)||(re[le]=te[le]));return re}(H,z,ee,Z);let B=Qo(N,R);return J&&(B+=" "+J),H.className&&(B+=" "+H.className),_[Mm(z)&&z.includes("-")?"class":"className"]=B,j&&(_.ref=j),E.createElement(z,_)}(w,k,T)}x.displayName=d;let w=Ne.forwardRef(x);return w.attrs=m,w.componentStyle=v,w.displayName=d,w.shouldForwardProp=g,w.foldedComponentIds=a?Qo(s.foldedComponentIds,s.styledComponentId):"",w.styledComponentId=h,w.target=a?s.target:e,Object.defineProperty(w,"defaultProps",{get(){return this._foldedDefaultProps},set(k){this._foldedDefaultProps=a?function(T,...C){for(const A of C)Om(T,A,!0);return T}({},s.defaultProps,k):k}}),e0(w,()=>`.${w.styledComponentId}`),l&&z3(w,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),w}var _z=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Ex(e,t){const n=[e[0]];for(let a=0,s=t.length;a<s;a+=1)n.push(t[a],e[a+1]);return n}const Tx=e=>(D3.add(e),e);function _s(e,...t){if(Td(e)||Sl(e))return Tx(dr(Ex(Qg,[e,...t])));const n=e;return t.length===0&&n.length===1&&typeof n[0]=="string"?dr(n):Tx(dr(Ex(n,t)))}function Lm(e,t,n=Ms){if(!t)throw Pl(1,t);const a=(s,...l)=>e(t,n,_s(s,...l));return a.attrs=s=>Lm(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,s).filter(Boolean)})),a.withConfig=s=>Lm(e,t,Object.assign(Object.assign({},n),s)),a}const U3=e=>Lm(Pz,e),K=U3;_z.forEach(e=>{K[e]=U3(e)});var F3;class Bz{constructor(t,n){this[F3]=!0,this.inject=(a,s=Rm)=>{const l=this.getName(s);if(!a.hasNameForId(this.id,l)){const u=s(this.rules,l,"@keyframes");a.insertRules(this.id,l,u)}},this.name=t,this.id=T3+t,this.rules=n,Zo(this.id),e0(this,()=>{throw Pl(12,String(this.name))})}getName(t=Rm){return t.hash?this.name+Jg(+t.hash>>>0):this.name}}function t0(e,...t){const n=jm(_s(e,...t)),a=M3(n);return new Bz(a,n)}F3=N3;const Ax="vs-assistant-avatar-greeted",Iz={idle:"VS assistant is ready",curious:"VS assistant is paying attention",greeting:"VS assistant welcomes you",reading:"VS assistant is reading",thinking:"VS assistant is thinking",typing:"VS assistant is preparing an answer",answering:"VS assistant has answered",success:"VS assistant confirms success",celebrating:"VS assistant is celebrating",error:"VS assistant needs another try",sleeping:"VS assistant is resting",listening:"Emma is listening",speaking:"Emma is speaking"},Cx=[{x:0,y:0},{x:-.8,y:.15},{x:.8,y:-.1},{x:.3,y:-.6},{x:-.5,y:.55},{x:.2,y:.15},{x:-.9,y:-.3},{x:.9,y:.3}],$z=(e,t)=>{const n=Fg(),a=Xt(0),s=Xt(0);return E.useEffect(()=>{const l=!["idle","curious","greeting"].includes(e);if(n||t||l){a.set(0),s.set(0);return}const u=()=>{const h=Cx[Math.floor(Math.random()*Cx.length)];a.set(h.x),s.set(h.y)};u();let f;const d=()=>{f=window.setTimeout(()=>{u(),d()},2800+Math.random()*2700)};return d(),()=>window.clearTimeout(f)},[a,s,t,n,e]),{gazeX:a,gazeY:s}},Ou=(e,t,n)=>Math.min(Math.max(e,t),n),Mx=e=>{const t=Ou(e,0,1);return t*t*(3-2*t)},Dm=(e=540)=>{const t=E.useRef(null),n=E.useRef(null),a=E.useRef({x:0,y:0}),s=E.useRef(!1),l=Xt(0),u=Xt(0),f=Xt(0),d=Gn(l,{stiffness:320,damping:28,mass:.6}),h=Gn(u,{stiffness:320,damping:28,mass:.6}),m=Gn(f,{stiffness:260,damping:28,mass:.55}),[g,v]=E.useState(!1),[x]=E.useState(()=>typeof window<"u"&&window.matchMedia("(pointer: coarse)").matches),w=E.useCallback(()=>{l.set(0),u.set(0),f.set(0),s.current&&(s.current=!1,v(!1))},[f,l,u]);return E.useEffect(()=>{if(typeof window>"u")return;if(x){w();return}const k=()=>{n.current=null;const A=t.current;if(!A)return;const j=A.getBoundingClientRect(),D=j.left+j.width/2,O=j.top+j.height/2,P=a.current.x-D,N=a.current.y-O,R=Math.hypot(P,N),G=Ou(1-R/e,0,1),F=Math.max(8,Math.min(j.width,j.height)*.12),$=Mx((R-F)/Math.max(32,Math.min(j.width,j.height)*.72)),Z=Mx((G-.08)/.72),ee=$*Z,H=R>.001?P/R:0,J=R>.001?N/R:0;l.set(Ou(H*ee,-1,1)),u.set(Ou(J*ee,-1,1)),f.set(G);const z=G>.08;z!==s.current&&(s.current=z,v(z))},T=A=>{a.current={x:A.clientX,y:A.clientY},n.current===null&&(n.current=window.requestAnimationFrame(k))},C=()=>{document.hidden&&w()};return window.addEventListener("pointermove",T,{passive:!0}),document.addEventListener("visibilitychange",C),()=>{window.removeEventListener("pointermove",T),document.removeEventListener("visibilitychange",C),n.current!==null&&window.cancelAnimationFrame(n.current)}},[e,x,f,l,u,w]),{ref:t,x:d,y:h,proximity:m,isNear:g,isCoarse:x}},Hz=["idle","greeting","curious"],Uz=(e,t,n)=>{const a=Fg(),s=Xt(0),l=Xt(0),u=Xt(0),f=Xt(0),d=Xt(0),h=Xt(0),m=Xt(0),g=Xt(0);return E.useEffect(()=>{let v=!1,x=0,w=0;const k=[],T=[],C=Z=>new Promise(ee=>{const H=window.setTimeout(ee,Z);k.push(H)}),A=(Z,ee,H=.45)=>{const J=Tj(Z,ee,{duration:H,ease:[.22,1,.36,1]});return T.push(J),J},j=()=>{A(h,0,.28),A(m,0,.28),A(s,0,.55),A(l,0,.55),A(u,0,.6),A(f,0,.55),A(d,0,.55)};if(a||t||n||!Hz.includes(e))return j(),()=>T.forEach(Z=>Z.stop());const D=async()=>{A(h,-2.2,.25),await C(180),!v&&(A(l,-9,.55),A(f,-.5,.55),await C(650),!v&&(A(h,2,.3),await C(150),!v&&(A(l,7,.6),A(f,.4,.6),await C(600),!v&&(A(h,0,.28),await C(170),v||j()))))},O=async()=>{const Z=Math.random()>.5?1:-1;A(h,Z*2.4,.25),A(m,-.35,.25),await C(140),!v&&(A(l,Z*10,.55),A(u,Z*1.3,.6),await C(850),!v&&(A(h,0,.25),A(m,0,.25),await C(190),v||j()))},P=async()=>{const Z=Math.random()>.5?1:-1;A(u,Z*5.5,.55),A(m,-.35,.3),await C(700),v||j()},N=async()=>{const Z=Math.random()>.45;A(m,Z?-2:1.8,.24),await C(150),!v&&(A(s,Z?-9:7,.55),A(d,Z?-.4:.35,.55),await C(700),!v&&(A(m,0,.25),await C(170),v||j()))},R=async()=>{A(s,4,.3),A(d,.7,.3),await C(330),v||j()},G=async()=>{g.set(0),A(g,1,.7),await C(720),g.set(0)},F=()=>{w=window.setTimeout(async()=>{await G(),v||F()},8e3+Math.random()*8e3)},$=(Z=!1)=>{x=window.setTimeout(async()=>{const ee=Math.random();ee<.25?await D():ee<.47?await O():ee<.65?await P():ee<.8?await N():await R(),v||$()},(Z?1e3:7e3)+Math.random()*(Z?1200:9e3))};return $(!0),F(),()=>{v=!0,window.clearTimeout(x),window.clearTimeout(w),k.forEach(window.clearTimeout),T.forEach(Z=>Z.stop()),h.set(0),m.set(0),s.set(0),l.set(0),u.set(0),f.set(0),d.set(0),g.set(0)}},[h,m,s,l,u,f,d,n,t,a,g,e]),{headRotateX:s,headRotateY:l,headRotateZ:u,headX:f,headY:d,gazeX:h,gazeY:m,reflectionSweep:g}},Fz=K(fe.div)`
  position: relative; width: ${({$size:e})=>`${e}px`}; height: ${({$size:e})=>`${e}px`};
  display: grid; place-items: center; flex: 0 0 auto; overflow: visible;
  filter: drop-shadow(0 9px 16px rgba(0,0,0,.52));
  svg { overflow: visible; }
`,ru=K(fe.div)`width:100%;height:100%;display:grid;place-items:center;transform-origin:50% 65%;`,rr=(e,t,n)=>Math.min(Math.max(e,t),n),su=e=>{const t=Math.abs(e);if(t<.1)return 0;const n=rr((t-.1)/.9,0,1),a=n*n*(3-2*n);return Math.sign(e)*a},jx=e=>{const t=Math.abs(e);if(t<.035)return 0;const n=rr((t-.035)/.615,0,1);return Math.sign(e)*n*n*(3-2*n)},q3=({state:e,size:t=64,pointer:n,trackingRef:a,decorative:s=!1,audioLevel:l=0,reduceMotion:u})=>{const f=Fg(),d=u??!!f,h=E.useId().replace(/:/g,""),m=Dm(),g=n??m,v=g,x=$z(e,g.isNear),[w,k]=E.useState(1),[T,C]=E.useState(null),[A,j]=E.useState(!1),[D,O]=E.useState(!1),P=Uz(e,g.isNear,A||D),N=Xt(0),R=Gn(N,{stiffness:90,damping:24,mass:.9}),G=it(R,[0,1],[1,1.018]),F=it(R,[0,1],[.38,.8]);E.useEffect(()=>N.set(rr(l,0,1)),[l,N]),E.useEffect(()=>{if(d||e==="sleeping"){k(1),C(null);return}let Me=0,lt=0,kn=0;const vi=()=>{Me=window.setTimeout(()=>{k(.08),lt=window.setTimeout(()=>{k(1),Math.random()<.1?kn=window.setTimeout(()=>{k(.08),lt=window.setTimeout(()=>{k(1),vi()},110)},160+Math.random()*60):vi()},90+Math.random()*35)},3200+Math.random()*4300)};return vi(),()=>[Me,lt,kn].forEach(window.clearTimeout)},[d,e]),E.useEffect(()=>{if(d||g.isNear||!["idle","greeting","success"].includes(e))return;let Me=0;const lt=window.setTimeout(()=>{C(Math.random()>.5?"left":"right"),Me=window.setTimeout(()=>C(null),180)},25e3+Math.random()*25e3);return()=>{window.clearTimeout(lt),window.clearTimeout(Me)}},[d,g.isNear,e]);const $=!["idle","curious","greeting","reading"].includes(e),Z=e==="curious"||e==="listening"||g.isNear||A,ee=["idle","greeting","answering","success","celebrating"].includes(e)&&!Z,H=["thinking","typing","listening","speaking"].includes(e),J=e==="sleeping"?.24:H?.72:ee?.58:.42,z=H||Z?.95:e==="error"?.46:.72,_=Gn(it([g.x,x.gazeX,P.gazeX],([Me,lt,kn])=>e==="thinking"?1.8:rr(g.isNear&&!g.isCoarse&&!$?jx(Number(Me))*4:Number(kn)||Number(lt)*2.5,-4,4)),{stiffness:390,damping:28,mass:.5}),B=Gn(it([g.y,x.gazeY,P.gazeY],([Me,lt,kn])=>e==="thinking"?-1.8:e==="reading"?1.4:rr(g.isNear&&!g.isCoarse&&!$?jx(Number(Me))*3:Number(kn)||Number(lt)*2.5,-3,3)),{stiffness:390,damping:28,mass:.5}),te=Gn(it([g.x,P.headX],([Me,lt])=>d||$?0:g.isNear?su(Number(Me))*2.5:Number(lt)),{stiffness:100,damping:22,mass:1.08}),L=Gn(it([g.y,P.headY],([Me,lt])=>d||$?0:g.isNear?su(Number(Me))*2:Number(lt)),{stiffness:96,damping:22,mass:1.08}),X=Gn(it([g.y,P.headRotateX],([Me,lt])=>d||$?0:g.isNear?su(Number(Me))*-28:Number(lt)),{stiffness:92,damping:21,mass:1.12}),se=Gn(it([g.x,P.headRotateY],([Me,lt])=>d||$?0:g.isNear?su(Number(Me))*40:Number(lt)),{stiffness:92,damping:21,mass:1.12}),re=Gn(P.headRotateZ,{stiffness:90,damping:22,mass:1.1}),le=it(_,Me=>rr(Me*.42,-1.5,1.5)),ue=it(B,Me=>rr(Me*.32,-1,1)),me=it(_,Me=>Me*.22),Le=it(B,Me=>Me*.16),Te=it(_,Me=>Me*-.34),Qe=it(B,Me=>Me*-.2),Et=it(se,Me=>Me/28),oe=it(se,[-40,0,40],[.9,1,1.07]),qt=it(se,[-40,0,40],[1.07,1,.9]),We=it(se,[-40,0,40],[z*.82,z,Math.min(1,z*1.08)]),_n=it(se,[-40,0,40],[Math.min(1,z*1.08),z,z*.82]),ge=it(P.reflectionSweep,[0,1],[-18,78]),Oe=it(P.reflectionSweep,[0,.15,.75,1],[0,.14,.1,0]),ke="M38 62Q46 62 54 62",Bn="M66 62Q74 62 82 62",ni=Z||H?ke:e==="sleeping"||e==="error"?"M38 62Q46 66 54 62":"M38 65Q46 55 54 65",yi=Z||H?Bn:e==="sleeping"||e==="error"?"M66 62Q74 66 82 62":"M66 65Q74 55 82 65";return b.jsx(Fz,{ref:a??v.ref,$size:t,"aria-hidden":s||void 0,role:s?void 0:"img","aria-label":s?void 0:Iz[e],"data-state":e,onPointerEnter:()=>j(!0),onPointerLeave:()=>{j(!1),O(!1)},onPointerDown:()=>O(!0),onPointerUp:()=>O(!1),animate:{scale:D?.95:1,y:A?-2:0},transition:{type:"spring",stiffness:245,damping:22},children:b.jsx(ru,{"data-emma-head":!0,style:{x:te,y:L,rotateX:X,rotateY:se,rotateZ:re,transformPerspective:480,transformStyle:"preserve-3d"},children:b.jsx(ru,{animate:d?{y:0}:{y:e==="success"?[0,-2,0]:[0,-1.8,.8,0]},transition:{duration:e==="success"?.8:6.2,repeat:e==="success"?0:1/0,ease:"easeInOut"},children:b.jsx(ru,{style:{scale:e==="speaking"?G:void 0},animate:d?{scale:1}:{scaleX:[1,1.01,1],scaleY:[1,1.018,1]},transition:{duration:4.8,repeat:1/0,ease:"easeInOut"},children:b.jsx(ru,{animate:d?{rotate:0,scale:1}:{rotate:e==="error"?[-.7,.5,-.7]:[-.6,.8,-.6],scale:Z?1.025:e==="success"?1.035:1},transition:{duration:e==="error"?4.2:9.4,repeat:1/0,ease:"easeInOut"},children:b.jsxs(fe.svg,{viewBox:"0 0 120 120",width:"100%",height:"100%","aria-hidden":"true",children:[b.jsxs("defs",{children:[b.jsxs("linearGradient",{id:`${h}-helmet`,x1:"18%",y1:"8%",x2:"88%",y2:"92%",children:[b.jsx("stop",{offset:"0%",stopColor:"#1b1d22"}),b.jsx("stop",{offset:"34%",stopColor:"#0d0e11"}),b.jsx("stop",{offset:"75%",stopColor:"#08090b"}),b.jsx("stop",{offset:"100%",stopColor:"#141009"})]}),b.jsxs("radialGradient",{id:`${h}-visor`,cx:"45%",cy:"24%",r:"78%",children:[b.jsx("stop",{offset:"0%",stopColor:"#111318"}),b.jsx("stop",{offset:"38%",stopColor:"#050609"}),b.jsx("stop",{offset:"100%",stopColor:"#010102"})]}),b.jsxs("linearGradient",{id:`${h}-gold`,x1:"10%",y1:"10%",x2:"90%",y2:"90%",children:[b.jsx("stop",{offset:"0%",stopColor:"#ffe29a"}),b.jsx("stop",{offset:"38%",stopColor:"#e6ad43"}),b.jsx("stop",{offset:"100%",stopColor:"#8e541b"})]}),b.jsxs("radialGradient",{id:`${h}-core`,cx:"50%",cy:"55%",r:"55%",children:[b.jsx("stop",{offset:"0%",stopColor:"#f0c45d",stopOpacity:".72"}),b.jsx("stop",{offset:"45%",stopColor:"#a66d22",stopOpacity:".3"}),b.jsx("stop",{offset:"100%",stopColor:"#7d481a",stopOpacity:"0"})]}),b.jsxs("linearGradient",{id:`${h}-orbit`,x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[b.jsx("stop",{offset:"0%",stopColor:"#8e541b",stopOpacity:".1"}),b.jsx("stop",{offset:"55%",stopColor:"#e6ad43"}),b.jsx("stop",{offset:"100%",stopColor:"#ffe29a"})]}),b.jsx("filter",{id:`${h}-blur`,x:"-50%",y:"-50%",width:"200%",height:"200%",children:b.jsx("feGaussianBlur",{stdDeviation:"4"})}),b.jsx("filter",{id:`${h}-eye`,x:"-80%",y:"-100%",width:"260%",height:"300%",children:b.jsx("feGaussianBlur",{stdDeviation:"2.2"})}),b.jsx("clipPath",{id:`${h}-clip`,children:b.jsx("path",{d:"M60 18C80 18 93 28 96 45L98 78C98 94 84 103 60 104C36 103 22 94 22 78L24 45C27 28 40 18 60 18Z"})})]}),b.jsx("ellipse",{cx:"60",cy:"105",rx:"31",ry:"6",fill:"rgba(0,0,0,.34)"}),b.jsx(Dl,{children:e==="thinking"&&!d?b.jsxs(fe.g,{initial:{opacity:0,scale:.82},animate:{opacity:1,scale:1},exit:{opacity:0,scale:1.08},transition:{duration:.32},style:{transformOrigin:"60px 60px"},children:[b.jsx(fe.ellipse,{cx:"60",cy:"61",rx:"51",ry:"37",fill:"none",stroke:`url(#${h}-orbit)`,opacity:".58",strokeWidth:"1.7",strokeLinecap:"round",strokeDasharray:"76 42",animate:{rotate:360},transition:{duration:3.7,repeat:1/0,ease:"linear"},style:{transformOrigin:"60px 61px"}}),b.jsx(fe.ellipse,{cx:"60",cy:"61",rx:"44",ry:"49",fill:"none",stroke:"rgba(230,173,67,.28)",strokeWidth:"1",strokeDasharray:"46 62",animate:{rotate:-360},transition:{duration:4.4,repeat:1/0,ease:"linear"},style:{transformOrigin:"60px 61px"}}),b.jsx("circle",{cx:"108",cy:"51",r:"2.1",fill:"#ffe29a"}),b.jsx("circle",{cx:"25",cy:"93",r:"1.5",fill:"#e6ad43"})]}):null}),b.jsxs(fe.g,{style:{opacity:e==="speaking"?F:We,scaleX:oe,transformOrigin:"25px 66px"},children:[b.jsx("path",{d:"M25 43C16 44 12 51 12 61V72C12 82 17 87 25 88Z",fill:"#08090b",stroke:`url(#${h}-gold)`,strokeWidth:"2.2"}),b.jsx(fe.rect,{x:"16",y:"54",width:"5",height:"23",rx:"2.5",fill:`url(#${h}-gold)`,animate:d?void 0:{opacity:[.72,.9,.72]},transition:{duration:7.3,repeat:1/0,ease:"easeInOut"}})]}),b.jsxs(fe.g,{style:{opacity:e==="speaking"?F:_n,scaleX:qt,transformOrigin:"95px 66px"},children:[b.jsx("path",{d:"M95 43C104 44 108 51 108 61V72C108 82 103 87 95 88Z",fill:"#08090b",stroke:`url(#${h}-gold)`,strokeWidth:"2.2"}),b.jsx(fe.rect,{x:"99",y:"54",width:"5",height:"23",rx:"2.5",fill:`url(#${h}-gold)`,animate:d?void 0:{opacity:[.68,.86,.68]},transition:{duration:8.9,repeat:1/0,ease:"easeInOut",delay:1.1}})]}),b.jsx("path",{d:"M60 18C80 18 93 28 96 45L98 78C98 94 84 103 60 104C36 103 22 94 22 78L24 45C27 28 40 18 60 18Z",fill:`url(#${h}-helmet)`,stroke:`url(#${h}-gold)`,strokeWidth:"1.45"}),b.jsxs("g",{clipPath:`url(#${h}-clip)`,children:[b.jsx(fe.ellipse,{cx:"43",cy:"80",rx:"26",ry:"22",fill:`url(#${h}-core)`,filter:`url(#${h}-blur)`,style:{x:Et},animate:d?{opacity:J}:{y:[1,-2,1],opacity:[J*.65,J,J*.65]},transition:{duration:H?6.5:9.2,repeat:1/0,ease:"easeInOut"}}),b.jsx(fe.ellipse,{cx:"79",cy:"47",rx:"19",ry:"17",fill:"#d99a37",opacity:".13",filter:`url(#${h}-blur)`,animate:d?void 0:{x:[2,-1,2],y:[-1,2,-1],opacity:[.08,.2,.08]},transition:{duration:10.7,repeat:1/0,ease:"easeInOut"}}),b.jsxs(fe.g,{style:{x:Te,y:Qe},children:[b.jsx("path",{d:"M32 33C43 21 61 21 73 24C55 26 43 31 35 42Z",fill:"rgba(255,255,255,.12)"}),b.jsx("path",{d:"M38 27C49 21 65 21 77 25",fill:"none",stroke:"rgba(255,226,154,.2)",strokeWidth:"2",strokeLinecap:"round"})]})]}),b.jsxs(fe.g,{style:{x:me,y:Le},children:[b.jsx("rect",{x:"28",y:"40",width:"64",height:"45",rx:"20",fill:`url(#${h}-visor)`,stroke:"rgba(255,226,154,.24)",strokeWidth:"1.2"}),b.jsx(fe.path,{d:"M37 46C49 41 70 41 83 46",fill:"none",stroke:"rgba(255,255,255,.15)",strokeWidth:"2.1",strokeLinecap:"round",style:{x:Te}}),b.jsx(fe.rect,{x:"30",y:"43",width:"8",height:"36",rx:"4",fill:"rgba(255,255,255,.12)",style:{x:ge,opacity:Oe}})]}),b.jsx(fe.ellipse,{cx:"60",cy:"72",rx:"25",ry:"12",fill:"#a66d22",filter:`url(#${h}-blur)`,style:{opacity:e==="speaking"?F:J*.25}}),b.jsxs(fe.g,{"data-emma-eyes":!0,style:{x:_,y:B},children:[b.jsx(fe.path,{d:ni,animate:{d:ni,strokeWidth:Z||H?6.2:4.2},transition:{duration:.22,ease:"easeInOut"},fill:"none",stroke:"#f1bf57",strokeLinecap:"round",style:{scaleY:T==="left"?.06:w,transformOrigin:"46px 62px"}}),b.jsx(fe.path,{d:yi,animate:{d:yi,strokeWidth:Z||H?6.2:4.2},transition:{duration:.22,ease:"easeInOut"},fill:"none",stroke:"#f1bf57",strokeLinecap:"round",style:{scaleY:T==="right"?.06:w,transformOrigin:"74px 62px"}}),b.jsx(fe.path,{d:ni,animate:{d:ni,opacity:Z||H?.38:.28},transition:{duration:.22},fill:"none",stroke:"rgba(240,174,62,.5)",strokeWidth:"9",strokeLinecap:"round",filter:`url(#${h}-eye)`}),b.jsx(fe.path,{d:yi,animate:{d:yi,opacity:Z||H?.38:.28},transition:{duration:.22},fill:"none",stroke:"rgba(240,174,62,.5)",strokeWidth:"9",strokeLinecap:"round",filter:`url(#${h}-eye)`}),b.jsx(fe.ellipse,{cx:"43",cy:"61",rx:"3.2",ry:"1.4",fill:"#ffe599",style:{x:le,y:ue},animate:{opacity:Z||H?.9:0,scale:Z||H?1:.65},transition:{duration:.18}}),b.jsx(fe.ellipse,{cx:"71",cy:"61",rx:"3.2",ry:"1.4",fill:"#ffe599",style:{x:le,y:ue},animate:{opacity:Z||H?.9:0,scale:Z||H?1:.65},transition:{duration:.18}})]}),e==="celebrating"&&!d?b.jsx(fe.g,{animate:{opacity:[0,1,0],scale:[.8,1.14,.8]},transition:{duration:1.2},style:{transformOrigin:"60px 60px"},children:b.jsx("path",{d:"M15 31h7M18.5 27.5v7M99 91h7M102.5 87.5v7",stroke:"#ffe29a",strokeWidth:"1.6",strokeLinecap:"round"})}):null]})})})})})})},qz=e=>{const[t,n]=E.useState("idle"),a=E.useRef(e.messageCount),s=E.useRef(e.isOpen),l=E.useRef(0);return E.useEffect(()=>{let u;const f=window.sessionStorage.getItem(Ax)==="true";return e.isOpen&&!s.current&&!f&&(window.sessionStorage.setItem(Ax,"true"),l.current=Date.now()+1200,n("greeting"),u=window.setTimeout(()=>n("idle"),1200)),s.current=e.isOpen,()=>{u&&window.clearTimeout(u)}},[e.isOpen]),E.useEffect(()=>{if(e.successRevision===0)return;l.current=Date.now()+1200,n("success");const u=window.setTimeout(()=>n("idle"),1200);return()=>window.clearTimeout(u)},[e.successRevision]),E.useEffect(()=>{if(!(Date.now()<l.current)){if(e.isThinking)n("thinking");else if(e.hasError){n("error");const u=window.setTimeout(()=>n("idle"),1050);return a.current=e.messageCount,()=>window.clearTimeout(u)}else if(e.composerFocused||e.composerHasValue)n("reading");else if(e.messageCount>a.current){n("answering");const u=window.setTimeout(()=>n("idle"),1100);return a.current=e.messageCount,()=>window.clearTimeout(u)}else e.pointerNear?n("curious"):n("idle");a.current=e.messageCount}},[e.composerFocused,e.composerHasValue,e.hasError,e.isThinking,e.messageCount,e.pointerNear]),t},Gz="vs-assistant-open",Nm="vs-assistant-messages",G3=["de","en","uk"],Wz=.58,Kz=.4,Yz={de:[{id:"website",label:"Website erstellen",value:"Ich brauche eine neue Website.",intent:"service_info"},{id:"redesign",label:"Redesign",value:"Ich möchte meine bestehende Website überarbeiten.",intent:"service_info"},{id:"ads",label:"Ads",value:"Ich möchte mehr Anfragen über Ads erhalten.",intent:"service_info"},{id:"ai-chatbot",label:"AI-Chatbot",value:"Ich interessiere mich für einen AI-Chatbot.",intent:"service_info"},{id:"tracking",label:"Tracking",value:"Ich brauche ein sauberes Tracking-Setup.",intent:"service_info"},{id:"support",label:"Support",value:"Ich suche laufenden Support.",intent:"service_info"},{id:"booking",label:"Termin buchen",value:"Ich möchte einen Termin anfragen.",intent:"booking",action:"booking"},{id:"human",label:"Mit jemandem sprechen",value:"Ich möchte direkt mit jemandem sprechen.",intent:"handoff",action:"handoff"}],en:[{id:"website",label:"Website build",value:"I need a new website.",intent:"service_info"},{id:"redesign",label:"Redesign",value:"I want to improve my current website.",intent:"service_info"},{id:"ads",label:"Ads",value:"I want more leads from ads.",intent:"service_info"},{id:"ai-chatbot",label:"AI chatbot",value:"I am interested in an AI chatbot.",intent:"service_info"},{id:"tracking",label:"Tracking",value:"I need a clean tracking setup.",intent:"service_info"},{id:"support",label:"Support",value:"I am looking for ongoing support.",intent:"service_info"},{id:"booking",label:"Book a call",value:"I would like to request a call.",intent:"booking",action:"booking"},{id:"human",label:"Talk to a person",value:"I want to speak with someone directly.",intent:"handoff",action:"handoff"}],uk:[{id:"website",label:"Створити сайт",value:"Мені потрібен новий сайт.",intent:"service_info"},{id:"redesign",label:"Редизайн",value:"Я хочу оновити поточний сайт.",intent:"service_info"},{id:"ads",label:"Реклама",value:"Я хочу більше заявок з реклами.",intent:"service_info"},{id:"ai-chatbot",label:"AI-чатбот",value:"Мене цікавить AI-чатбот.",intent:"service_info"},{id:"tracking",label:"Трекінг",value:"Мені потрібен коректний трекінг.",intent:"service_info"},{id:"support",label:"Підтримка",value:"Я шукаю постійну підтримку.",intent:"service_info"},{id:"booking",label:"Запросити дзвінок",value:"Я хочу запросити дзвінок.",intent:"booking",action:"booking"},{id:"human",label:"Поговорити з людиною",value:"Я хочу одразу поговорити з людиною.",intent:"handoff",action:"handoff"}]},kl={de:{title:"AI Assistant",subtitle:"Ruhige Erstberatung, Lead-Erfassung und Terminwünsche in einem Ablauf.",onlineLabel:"DE erkannt",inputPlaceholder:"Fragen Sie nach Leistungen, Preisen, Timing oder Branchenbeispielen ...",sendLabel:"Senden",quickRepliesTitle:"Schnell starten",fallbackNotice:"Der Live-AI-Service ist gerade nicht erreichbar.",fallbackLine:"Ich antworte vorübergehend mit lokalem Wissensstand und leite Sie bei Bedarf direkt weiter.",humanHandoffTitle:"Menschliche Rückmeldung empfohlen",humanHandoffBody:"Wenn Sie möchten, kann ich Ihre Anfrage direkt als Lead oder Terminwunsch weitergeben.",humanHandoffCta:"Anfrage weitergeben",leadTitle:"Projektanfrage",leadIntro:"Damit wir sauber nachfassen können, brauche ich ein paar Basisdaten.",leadSubmit:"Lead senden",leadSuccess:"Vielen Dank. Die Anfrage wurde übergeben.",bookingTitle:"Terminwunsch",bookingIntro:"Bitte nennen Sie einen passenden Zeitraum. Wir prüfen den Wunsch und melden uns zurück.",bookingSubmit:"Terminwunsch senden",bookingSuccess:"Vielen Dank. Der Terminwunsch wurde erfasst.",typingLabel:"schreibt ...",fields:{name:"Name",email:"E-Mail",phone:"Telefon",businessType:"Unternehmensart",requestedService:"Gewünschte Leistung",need:"Kurz Ihr Bedarf",preferredDate:"Wunschtermin",preferredTime:"Uhrzeit",notes:"Zusätzliche Hinweise"},validation:{emailOrPhone:"Bitte E-Mail oder Telefon angeben.",required:"Bitte füllen Sie dieses Feld aus."},suggestions:{estimate:"Wenn Sie mir Branche, Leistung und groben Umfang nennen, kann ich eine grobe Ersteinschätzung geben.",handoff:"Wenn Sie möchten, leite ich die Anfrage direkt weiter.",booking:"Ich kann auch direkt einen Terminwunsch aufnehmen."},greeting:"Guten Tag. Ich kann Fragen zu Leistungen, Preisen, Zeitrahmen und typischen Einsatzfällen beantworten. Wenn etwas unklar ist, leite ich Sie direkt an einen Menschen weiter."},en:{title:"AI Assistant",subtitle:"Calm first-contact guidance, lead capture, and booking requests in one flow.",onlineLabel:"EN detected",inputPlaceholder:"Ask about services, pricing, timing, or niche examples ...",sendLabel:"Send",quickRepliesTitle:"Quick start",fallbackNotice:"The live AI service is currently unavailable.",fallbackLine:"I can still reply using the local knowledge base and offer a human follow-up when needed.",humanHandoffTitle:"Human follow-up recommended",humanHandoffBody:"To give you an accurate answer, I can forward your request to a specialist. Please leave your email or phone number, and we will get back to you.",humanHandoffCta:"Forward request",leadTitle:"Project enquiry",leadIntro:"To follow up properly, I need a few basics first.",leadSubmit:"Send lead",leadSuccess:"Thank you. The enquiry has been forwarded.",bookingTitle:"Booking request",bookingIntro:"Please share a suitable time. We will review the request and get back to you.",bookingSubmit:"Send booking request",bookingSuccess:"Thank you. The booking request has been captured.",typingLabel:"typing ...",fields:{name:"Name",email:"Email",phone:"Phone",businessType:"Business type",requestedService:"Requested service",need:"Short project need",preferredDate:"Preferred date",preferredTime:"Time",notes:"Additional notes"},validation:{emailOrPhone:"Please provide either an email or a phone number.",required:"Please fill in this field."},suggestions:{estimate:"If you share the business type, service, and rough scope, I can provide a rough early estimate.",handoff:"If you prefer, I can forward the request directly.",booking:"I can also capture a booking request right away."},greeting:"Hello. I can answer questions about services, pricing, timing, and typical use cases. If confidence is low, I will say that clearly and offer human follow-up."},uk:{title:"AI Assistant",subtitle:"Спокійний перший контакт, збір лідів і запитів на дзвінок в одному сценарії.",onlineLabel:"UK виявлено",inputPlaceholder:"Питайте про послуги, вартість, строки або приклади для ніші ...",sendLabel:"Надіслати",quickRepliesTitle:"Швидкий старт",fallbackNotice:"Живий AI-сервіс зараз недоступний.",fallbackLine:"Я можу тимчасово відповідати на основі локальної бази знань і запропонувати зв’язок із людиною.",humanHandoffTitle:"Рекомендовано відповідь людини",humanHandoffBody:"Якщо хочете, я можу одразу передати ваш запит як лід або запит на дзвінок.",humanHandoffCta:"Передати запит",leadTitle:"Запит по проєкту",leadIntro:"Щоб команда могла коректно відповісти, мені потрібні кілька базових деталей.",leadSubmit:"Надіслати лід",leadSuccess:"Дякую. Запит передано.",bookingTitle:"Запит на дзвінок",bookingIntro:"Вкажіть зручний час. Ми перевіримо запит і повернемося з відповіддю.",bookingSubmit:"Надіслати запит",bookingSuccess:"Дякую. Запит на дзвінок зафіксовано.",typingLabel:"друкує ...",fields:{name:"Ім’я",email:"E-mail",phone:"Телефон",businessType:"Тип бізнесу",requestedService:"Потрібна послуга",need:"Коротко про задачу",preferredDate:"Бажана дата",preferredTime:"Час",notes:"Додаткові деталі"},validation:{emailOrPhone:"Будь ласка, вкажіть e-mail або телефон.",required:"Будь ласка, заповніть це поле."},suggestions:{estimate:"Якщо дасте тип бізнесу, послугу й приблизний обсяг, я зможу дати грубу оцінку.",handoff:"За потреби я можу одразу передати запит людині.",booking:"Також я можу прийняти запит на дзвінок."},greeting:"Вітаю. Я можу відповісти на питання про послуги, ціни, строки та типові сценарії для ніш. Якщо впевненість низька, я скажу про це прямо й запропоную зв’язок із людиною."}},Xz=[{id:"response-time",question:"Wie schnell antwortet der Assistent?",answer:"Der Assistent kann Anfragen rund um die Uhr vorsortieren, erste Fragen beantworten und Terminwünsche aufnehmen. Bei unklaren oder sensiblen Themen wird an einen Menschen übergeben.",intent:"service_info",keywords:["24/7","antwort","reagiert","wie schnell","verfügbar","verfuegbar"]},{id:"business-value",question:"Welchen Nutzen hat ein AI-Assistent für mein Unternehmen?",answer:"Ein guter AI-Assistent reduziert Reibung im Erstkontakt, beantwortet Standardfragen sofort, sammelt Leads strukturiert und sorgt dafür, dass weniger Anfragen verloren gehen.",intent:"service_info",keywords:["nutzen","vorteil","business value","warum","wofür","wofuer"]},{id:"platforms",question:"Welche Plattformen unterstützen Sie für Automatisierung?",answer:"In Phase 1 stehen meist Instagram DM, Facebook Messenger, WhatsApp Business, Telegram und Website-Chat im Fokus. In Phase 2 kommen Formulare, E-Mail-Routing, CRM, Google Sheets und Google Calendar Integrationen dazu.",intent:"service_info",keywords:["plattformen","instagram","messenger","whatsapp","telegram","website chat"]},{id:"languages",question:"Kann der Assistent auf Deutsch, Englisch oder Ukrainisch antworten?",answer:"Ja. Deutsch ist Standard, Englisch oder Ukrainisch können bei Bedarf ergänzt werden. Der genaue Sprachumfang hängt vom Setup und der Wissensbasis ab.",intent:"service_info",keywords:["deutsch","englisch","ukrainisch","sprache","mehrsprachig"]},{id:"calendar-map",question:"Kann man eine Karte oder einen Kalender in die Website einbinden?",answer:"Ja. Karten, Buchungs-Widgets und Kalender lassen sich meist per Embed, Widget oder API integrieren, je nach Tool und gewünschter Logik.",intent:"service_info",keywords:["karte","kalender","buchungs widget","embed","google maps","calendly"]},{id:"lead-capture",question:"Kann der Bot Leads automatisch erfassen?",answer:"Ja. Der Assistent kann einige Qualifizierungsfragen stellen, die Anfrage strukturiert erfassen und an E-Mail, CRM, Google Sheets oder einen Buchungsablauf übergeben.",intent:"lead_capture",keywords:["leads erfassen","lead capture","anfrage automatisch","crm","google sheets"]},{id:"website-editing",question:"Kann ich Inhalte später selbst bearbeiten?",answer:"In der Regel ja. Das hängt vom Projektaufbau ab, aber typische Bereiche für Texte, Bilder und häufige Updates lassen sich meist so vorbereiten, dass Sie später nicht für jede Kleinigkeit abhängig sind.",intent:"service_info",keywords:["inhalte bearbeiten","texte ändern","cms","selbst pflegen","website verwalten"]},{id:"mobile-friendly",question:"Ist die Website für Mobilgeräte optimiert?",answer:"Ja. Eine Website sollte sauber auf Smartphone, Tablet und Desktop funktionieren, damit Kontakt- oder Buchungswege auf allen Geräten klar bleiben.",intent:"service_info",keywords:["mobil","handy","responsive","mobile friendly","tablet"]},{id:"seo",question:"Ist SEO enthalten?",answer:"Die technischen und strukturellen SEO-Grundlagen können enthalten sein, etwa saubere Seitenstruktur, Metadaten, Performance-Basis und indexierbarer Content. Größere SEO-Arbeit hängt meist vom Umfang ab.",intent:"service_info",keywords:["seo","google ranking","metadaten","suchmaschinenoptimierung"]},{id:"hosting-domain",question:"Helfen Sie bei Hosting und Domain?",answer:"Ja, das kann in der Regel mitbetreut werden. Der genaue Umfang hängt davon ab, ob eine neue Domain, ein Umzug, E-Mail-Setup oder laufende Wartung gebraucht wird.",intent:"service_info",keywords:["hosting","domain","dns","server","umzug","migration"]},{id:"dsgvo",question:"Wird die Website DSGVO-freundlich aufgebaut?",answer:"Ein DSGVO-bewusstes technisches Setup ist möglich, aber rechtlich verbindliche Bewertungen sollten bei sensiblen Fällen mit einem qualifizierten Spezialisten abgestimmt werden.",intent:"handoff",keywords:["dsgvo","gdpr","datenschutz","privacy","compliance"]},{id:"handoff",question:"Was passiert bei Unsicherheit?",answer:"Wenn die Sicherheit niedrig ist oder wichtige Informationen fehlen, sagt der Assistent das offen und bietet eine direkte Weiterleitung an einen Menschen an.",intent:"handoff",keywords:["unsicher","mensch","mitarbeiter","weiterleiten","eskalation","handoff"]},{id:"estimate",question:"Kann der Assistent ein Angebot machen?",answer:"Er kann nur eine grobe Ersteinschätzung geben. Für eine belastbare Kalkulation werden Unternehmensart, gewünschte Leistung und der konkrete Bedarf benötigt.",intent:"pricing",keywords:["angebot","kostenvoranschlag","preis","schätzung","schaetzung"]},{id:"booking",question:"Kann der Assistent Termine anfragen?",answer:"Ja. Der Assistent kann einen Terminwunsch aufnehmen, die gewünschten Daten prüfen und eine strukturierte Anfrage an Ihr Team weitergeben.",intent:"booking",keywords:["termin","call","buchen","meeting","erstgespräch","erstgespraech"]}],Zz=[{id:"response-time",question:"How quickly does the assistant respond?",answer:"The assistant can sort enquiries around the clock, answer standard questions, and capture booking requests. If something is unclear or sensitive, it should hand the conversation to a human.",intent:"service_info",keywords:["24/7","reply","respond","response time","available","speed"]},{id:"business-value",question:"What is the business value of an AI assistant?",answer:"A strong AI assistant reduces friction in first contact, answers routine questions immediately, captures leads in a structured way, and helps prevent missed enquiries.",intent:"service_info",keywords:["value","benefit","why","business value","advantage"]},{id:"platforms",question:"Which platforms do you support for automation?",answer:"Phase 1 usually covers Instagram DM, Facebook Messenger, WhatsApp Business, Telegram, and website chat. Phase 2 can include forms, email routing, CRM, Google Sheets, and Google Calendar integrations.",intent:"service_info",keywords:["platforms","instagram","messenger","whatsapp","telegram","website chat"]},{id:"languages",question:"Can the assistant reply in German, English, or Ukrainian?",answer:"Yes. German is standard, and English or Ukrainian can be added when needed. The exact language setup depends on the bot scope and knowledge base.",intent:"service_info",keywords:["german","english","ukrainian","language","multilingual","speak german"]},{id:"calendar-map",question:"Can you connect a map or calendar to the website?",answer:"Yes. Maps, booking widgets, and calendars can usually be integrated through embeds, widgets, or APIs depending on the tool and the required logic.",intent:"service_info",keywords:["map","calendar","booking widget","embed","google maps","calendly"]},{id:"lead-capture",question:"Can the bot collect leads automatically?",answer:"Yes. The assistant can ask a few qualifying questions, capture the enquiry in a structured format, and pass it into email, CRM, Google Sheets, or a booking flow.",intent:"lead_capture",keywords:["collect leads","lead capture","automatic leads","structured enquiry","crm"]},{id:"website-editing",question:"Can I edit the website content myself later?",answer:"Usually yes. That depends on the project setup, but content areas can normally be prepared so text, images, and common updates stay manageable after launch.",intent:"service_info",keywords:["edit content","change text","cms","manage website","update content yourself"]},{id:"mobile-friendly",question:"Will the website be mobile-friendly?",answer:"Yes. A website should be built to work cleanly on mobile, tablet, and desktop so the path to contact or booking stays clear across devices.",intent:"service_info",keywords:["mobile","phone","responsive","mobile friendly","tablet"]},{id:"seo",question:"Is SEO included?",answer:"Basic SEO foundations can be included, such as clean structure, metadata, performance basics, and indexable content setup. Larger SEO work usually depends on the project scope.",intent:"service_info",keywords:["seo","google ranking","metadata","search engine optimization"]},{id:"hosting-domain",question:"Do you help with hosting and domains?",answer:"Yes, that can usually be supported as part of the setup. The exact scope depends on whether you need a new domain, hosting migration, email setup, or ongoing maintenance.",intent:"service_info",keywords:["hosting","host","domain","dns","server","migration"]},{id:"dsgvo",question:"Will the website be DSGVO-friendly?",answer:"A DSGVO-conscious setup can be prepared on the technical side, but legally binding assessments should be checked with a qualified specialist when the case is sensitive.",intent:"handoff",keywords:["dsgvo","gdpr","datenschutz","privacy","compliance"]},{id:"handoff",question:"What happens when confidence is low?",answer:"When confidence is low or important information is missing, the assistant should say that clearly and offer direct human follow-up.",intent:"handoff",keywords:["uncertain","human","handoff","follow-up","escalate"]},{id:"estimate",question:"Can the assistant provide pricing?",answer:"It should only give a rough early estimate. For anything more precise, it needs the business type, requested service, and enough project context.",intent:"pricing",keywords:["price","pricing","quote","estimate","cost"]},{id:"booking",question:"Can the assistant handle booking requests?",answer:"Yes. It can capture a booking request, validate the preferred slot rules, and pass a structured request to the team.",intent:"booking",keywords:["book","booking","call","meeting","appointment"]}],Qz=[{id:"response-time",question:"Наскільки швидко відповідає асистент?",answer:"Асистент може працювати 24/7, відсівати первинні запити, відповідати на стандартні питання та приймати побажання щодо дзвінка. Якщо тема чутлива або неясна, діалог передається людині.",intent:"service_info",keywords:["24/7","швидко","відповідає","доступний","реакція"]},{id:"business-value",question:"Яка бізнес-користь від AI-асистента?",answer:"Якісний AI-асистент зменшує втрати на першому контакті, одразу відповідає на типові питання, структуровано збирає ліди й допомагає не втрачати звернення.",intent:"service_info",keywords:["користь","цінність","навіщо","перевага","вигода"]},{id:"platforms",question:"Які платформи ви підтримуєте для автоматизації?",answer:"У фазі 1 основний фокус зазвичай на Instagram DM, Facebook Messenger, WhatsApp Business, Telegram і website chat. У фазі 2 можна додавати форми, email routing, CRM, Google Sheets і Google Calendar інтеграції.",intent:"service_info",keywords:["платформи","instagram","messenger","whatsapp","telegram","website chat"]},{id:"languages",question:"Чи може асистент відповідати німецькою, англійською або українською?",answer:"Так. Німецька може бути основною мовою, а англійська чи українська додаються за потреби. Точний мовний набір залежить від сценарію та бази знань.",intent:"service_info",keywords:["німецькою","англійською","українською","мова","мови","мультимовність"]},{id:"calendar-map",question:"Чи можна підключити карту або календар на сайт?",answer:"Так. Карту, booking-віджет або календар зазвичай можна інтегрувати через embed, widget або API залежно від сервісу й потрібної логіки.",intent:"service_info",keywords:["карта","мапа","календар","booking widget","embed","google maps","calendly"]},{id:"lead-capture",question:"Чи може бот автоматично збирати заявки?",answer:"Так. Асистент може поставити кілька кваліфікаційних питань, зібрати звернення в структурованому вигляді та передати його в email, CRM, Google Sheets або booking flow.",intent:"lead_capture",keywords:["збирати заявки","збір лідів","автоматично","crm","google sheets"]},{id:"website-editing",question:"Чи можна потім самостійно редагувати контент?",answer:"Зазвичай так. Це залежить від формату проєкту, але тексти, зображення й типові оновлення зазвичай можна підготувати так, щоб ви не залежали від розробника для кожної дрібниці.",intent:"service_info",keywords:["редагувати контент","змінювати текст","cms","самостійно редагувати","оновлювати сайт"]},{id:"mobile-friendly",question:"Чи буде сайт адаптований під телефон?",answer:"Так. Сайт має коректно працювати на телефоні, планшеті й десктопі, щоб шлях до контакту або бронювання був зручним на всіх пристроях.",intent:"service_info",keywords:["телефон","мобільний","адаптивний","responsive","планшет"]},{id:"seo",question:"Чи входить SEO?",answer:"Базові SEO-основи можна закласти в проєкт: структура сторінок, метадані, технічна чистота, швидкість і підготовка контенту до індексації. Ширший SEO-обсяг залежить від задачі.",intent:"service_info",keywords:["seo","ранжування","google","метадані","пошукова оптимізація"]},{id:"hosting-domain",question:"Чи допомагаєте з hosting і доменом?",answer:"Так, зазвичай із цим теж можна допомогти. Точний обсяг залежить від того, чи потрібен новий домен, перенос hosting, email setup або подальша підтримка.",intent:"service_info",keywords:["hosting","домен","dns","сервер","перенесення","міграція"]},{id:"dsgvo",question:"Чи сайт буде DSGVO-friendly?",answer:"Технічно можна підготувати DSGVO-conscious setup, але якщо питання має юридичний підтекст, фінальну оцінку краще погоджувати зі спеціалістом.",intent:"handoff",keywords:["dsgvo","gdpr","datenschutz","privacy","compliance"]},{id:"handoff",question:"Що відбувається, коли впевненість низька?",answer:"Коли впевненість низька або бракує важливої інформації, асистент має сказати про це прямо й запропонувати зв’язок із людиною.",intent:"handoff",keywords:["невпевнено","людина","передати","handoff","ескалація"]},{id:"estimate",question:"Чи може асистент дати оцінку вартості?",answer:"Лише приблизну початкову оцінку. Для точнішої рамки потрібні тип бізнесу, потрібна послуга та достатній контекст по задачі.",intent:"pricing",keywords:["ціна","вартість","оцінка","кошторис","прайс"]},{id:"booking",question:"Чи може асистент приймати запит на дзвінок?",answer:"Так. Він може зібрати запит на дзвінок, перевірити базові правила по слотах і передати структурований запит команді.",intent:"booking",keywords:["бронювання","дзвінок","зустріч","слот","запис"]}],Jz=[{id:"auto-werkstatt",title:"Auto Werkstatt",summary:"Klar strukturierte Leistungen, schnelle Kontaktwege und Hinweise zu Diagnose, Service oder Terminwunsch.",businessValue:"Hilft, Service-Anfragen schneller zu sortieren und aus Website-Besuchern konkrete Werkstattkontakte zu machen.",examples:["Inspektionsanfrage","Unfallschaden","Bremsen-Service","Terminwunsch für Diagnose"],recommendedServices:["website","ads","tracking","ai-chatbot"],keywords:["werkstatt","auto","kfz","diagnose","inspektion"]},{id:"shk",title:"SHK",summary:"Geeignet für Heizungs-, Sanitär- und Klimatechnik mit häufigen Fragen zu Leistungen, Regionen und Erstkontakt.",businessValue:"Reduziert Rückfragen, hilft bei regionaler Qualifizierung und bringt Struktur in Angebotsanfragen.",examples:["Wärmepumpe","Badsanierung","Notdienst","Sanitär-Anfrage"],recommendedServices:["website","tracking","support","ai-chatbot"],keywords:["shk","sanitär","sanitaer","heizung","wärmepumpe","waermepumpe"]},{id:"beauty",title:"Beauty",summary:"Passt für Studios mit Fokus auf Leistungen, Vertrauen, Bewertungen, Terminwunsch und wiederkehrende Anfragen.",businessValue:"Stärkt den ersten Eindruck und verkürzt den Weg von Interesse zu Terminwunsch.",examples:["Kosmetikstudio","Lashes","Hautpflege","Dauerhafte Haarentfernung"],recommendedServices:["website","support","ads","ai-chatbot"],keywords:["beauty","kosmetik","lashes","studio","hautpflege"]},{id:"praxis",title:"Praxis",summary:"Hilfreich für klare Leistungsdarstellung, häufige Patientenfragen und geordnete Kontaktaufnahme.",businessValue:"Entlastet den Erstkontakt, erklärt Abläufe ruhiger und unterstützt saubere Termin- oder Anfragewege.",examples:["Erstgespräch","Leistungsspektrum","Anfahrt","Kontaktanfrage"],recommendedServices:["website","tracking","support","ai-chatbot"],keywords:["praxis","arzt","patient","sprechstunde","behandlung"]}],eR=[{id:"auto-werkstatt",title:"Auto workshop",summary:"Well-structured services, fast contact paths, and clear answers around diagnostics, repairs, or booking requests.",businessValue:"Helps sort service enquiries faster and turns website visitors into concrete workshop leads.",examples:["Inspection request","Accident repair","Brake service","Diagnostic booking request"],recommendedServices:["website","ads","tracking","ai-chatbot"],keywords:["workshop","auto","garage","diagnostic","inspection","repair"]},{id:"shk",title:"SHK",summary:"A good fit for heating, plumbing, and climate businesses with recurring questions about services, coverage areas, and first contact.",businessValue:"Reduces repetitive questions, qualifies local demand, and adds structure to quote requests.",examples:["Heat pump","Bathroom renovation","Emergency callout","Plumbing request"],recommendedServices:["website","tracking","support","ai-chatbot"],keywords:["plumbing","heating","hvac","heat pump","bathroom"]},{id:"beauty",title:"Beauty",summary:"Strong for studios that depend on service presentation, trust, reviews, booking intent, and repeat demand.",businessValue:"Improves the first impression and shortens the path from interest to booking request.",examples:["Beauty studio","Lashes","Skincare","Laser hair removal"],recommendedServices:["website","support","ads","ai-chatbot"],keywords:["beauty","studio","lashes","skincare","salon"]},{id:"praxis",title:"Practice",summary:"Useful for clear service presentation, common patient questions, and structured first contact.",businessValue:"Takes pressure off the first touchpoint, explains processes calmly, and supports clear enquiry or appointment paths.",examples:["Intro appointment","Service overview","Directions","Contact request"],recommendedServices:["website","tracking","support","ai-chatbot"],keywords:["practice","clinic","patient","doctor","appointment"]}],tR=[{id:"auto-werkstatt",title:"Авто майстерня",summary:"Чіткі послуги, швидкі контактні шляхи й зрозумілі відповіді щодо діагностики, ремонту чи запиту на запис.",businessValue:"Допомагає швидше сортувати сервісні звернення й переводити відвідувачів сайту в реальні контакти майстерні.",examples:["Запит на огляд","Пошкодження після ДТП","Сервіс гальм","Запис на діагностику"],recommendedServices:["website","ads","tracking","ai-chatbot"],keywords:["майстерня","авто","сто","діагностика","ремонт"]},{id:"shk",title:"SHK",summary:"Підійде для опалення, сантехніки та кліматичних систем із частими питаннями про послуги, регіони та перший контакт.",businessValue:"Зменшує повторювані питання, краще кваліфікує локальний попит і додає структуру в запити на прорахунок.",examples:["Тепловий насос","Ремонт ванної","Аварійний виїзд","Сантехнічний запит"],recommendedServices:["website","tracking","support","ai-chatbot"],keywords:["сантехніка","опалення","hvac","тепловий насос","ванна"]},{id:"beauty",title:"Beauty",summary:"Добре працює для студій, де важливі презентація послуг, довіра, відгуки та намір записатися.",businessValue:"Підсилює перше враження й скорочує шлях від інтересу до запиту на запис.",examples:["Косметологія","Леші","Догляд за шкірою","Лазерна епіляція"],recommendedServices:["website","support","ads","ai-chatbot"],keywords:["beauty","студія","косметологія","догляд","салон"]},{id:"praxis",title:"Практика",summary:"Корисно для зрозумілого опису послуг, частих запитань пацієнтів і структурованого першого контакту.",businessValue:"Знімає навантаження з першої точки контакту, спокійно пояснює процес і підтримує чіткий шлях до звернення або запису.",examples:["Перший прийом","Опис послуг","Як дістатися","Контактний запит"],recommendedServices:["website","tracking","support","ai-chatbot"],keywords:["практика","клініка","пацієнт","лікар","прийом"]}],Pe={starter:{name:"START",priceFrom:269,rangeFrom:269,rangeTo:269,supportMonthly:16,supportYearly:192,websiteAboMonthly:29,websiteAboSetup:149,websiteAboChangeMinutes:60},business:{name:"PLUS",priceFrom:469,rangeFrom:469,rangeTo:469,supportMonthly:33,supportYearly:396,websiteAboMonthly:59,websiteAboSetup:69,websiteAboChangeMinutes:60},pro:{name:"BUSINESS",priceFrom:769,rangeFrom:769,rangeTo:769,supportMonthly:59,supportYearly:708,websiteAboMonthly:85,websiteAboSetup:149,websiteAboChangeMinutes:60}},zu=12,jt={basic:{name:"Short AI Jingle",price:35,durationSeconds:15,revisions:1},standard:{name:"Business Promo Song",price:79,durationSeconds:30,revisions:2},premium:{name:"Full Brand Music Pack",price:149,durationSeconds:45,revisions:3}},er={baseByDuration:{15:jt.basic.price,30:jt.standard.price,45:jt.premium.price,custom:jt.premium.price},additional15Seconds:30,extraRevision:15,additionalLanguageVersion:35,socialMediaCut:25,expressDelivery:30},pi={launchMin:Pe.starter.priceFrom,launchMax:Pe.pro.priceFrom,launchTiers:[Pe.starter.priceFrom,Pe.business.priceFrom,Pe.pro.priceFrom],launchScale:.29,starterSupportMonthly:Pe.starter.supportMonthly,businessSupportMonthly:Pe.business.supportMonthly,proSupportMonthly:Pe.pro.supportMonthly},n0=e=>{const t=Pe[e];return{from:t.rangeFrom,to:t.rangeTo}},Cd=e=>{const t=Pe.starter,n=Pe.business,a=Pe.pro,s=jt;return e==="uk"?[`Купівля сайту (разово): START ${t.priceFrom} €, односторінковий сайт з контактною формою, прайсом і галереєю; PLUS ${n.priceFrom} €, до 5 сторінок; BUSINESS ${a.priceFrom} €, до 10 сторінок і прості інтеграції за погодженим обсягом.`,`Альтернатива: Website-Abo зі створенням сайту, стандартним хостингом, однією доступною .de-доменом, технічною підтримкою та до ${t.websiteAboChangeMinutes} хвилин оновлення контенту ЩОМІСЯЦЯ для кожного тарифу: START ${t.websiteAboMonthly} €/міс. + ${t.websiteAboSetup} € запуск; PLUS ${n.websiteAboMonthly} €/міс. + ${n.websiteAboSetup} € запуск; BUSINESS ${a.websiteAboMonthly} €/міс. + ${a.websiteAboSetup} € запуск. Мінімум ${zu} місяців, потім можна відмовитися. При припиненні підписки хостинг і підтримка закінчуються; домен можна передати клієнту. Складні API, магазини, зовнішні ліцензії та додаткові витрати погоджуються окремо.`,`Для купленого сайту хостинг і підтримка необов'язкові: ${t.supportMonthly}/${n.supportMonthly}/${a.supportMonthly} €/місяць залежно від тарифу, або клієнт оплачує власні домен і хостинг сам.`,`AI-музика: Short AI Jingle ${s.basic.price} €, Business Promo Song ${s.standard.price} €, Full Brand Music Pack ${s.premium.price} €. Реклама, повноцінний AI-чатбот і складні автоматизації не входять автоматично в ціни стандартних сайтів, оцінюються окремо.`].join(" "):e==="en"?[`One-time website purchase: START €${t.priceFrom} for a one-page site with contact form, prices and gallery; PLUS €${n.priceFrom} for up to 5 pages; BUSINESS €${a.priceFrom} for up to 10 pages with simple agreed integrations.`,`Alternatively, Website-Abo includes website creation, standard hosting, one available .de domain, technical maintenance and up to ${t.websiteAboChangeMinutes} minutes of content updates EACH MONTH on every plan: START €${t.websiteAboMonthly}/month + €${t.websiteAboSetup} setup; PLUS €${n.websiteAboMonthly}/month + €${n.websiteAboSetup} setup; BUSINESS €${a.websiteAboMonthly}/month + €${a.websiteAboSetup} setup. Minimum term ${zu} months, cancellable afterwards. Hosting and maintenance stop when the subscription ends; the domain can be transferred to the customer. Complex APIs, shops, third-party licences and extras are quoted separately.`,`After one-time purchase, managed hosting and maintenance are optional: €${t.supportMonthly}/€${n.supportMonthly}/€${a.supportMonthly} per month according to scope, or the customer pays for their own domain and hosting directly.`,`AI music: Short AI Jingle €${s.basic.price}, Business Promo Song €${s.standard.price}, Full Brand Music Pack €${s.premium.price}. Ads campaigns, full AI chatbots and complex automations are not automatically included in website packages and require separate estimates.`].join(" "):[`Website einmalig kaufen: START ${t.priceFrom} € (Onepager mit Kontaktformular, Preisen und Galerie), PLUS ${n.priceFrom} € (bis 5 Seiten), BUSINESS ${a.priceFrom} € (bis 10 Seiten und einfache vereinbarte Integrationen).`,`Alternativ: Website-Abo mit Erstellung, Standard-Hosting, einer verfügbaren .de-Domain, technischer Pflege und bis zu ${t.websiteAboChangeMinutes} Minuten Inhaltsänderungen PRO MONAT in jedem Paket. START ${t.websiteAboMonthly} €/Monat + ${t.websiteAboSetup} € Einrichtung; PLUS ${n.websiteAboMonthly} €/Monat + ${n.websiteAboSetup} € Einrichtung; BUSINESS ${a.websiteAboMonthly} €/Monat + ${a.websiteAboSetup} € Einrichtung. Mindestlaufzeit ${zu} Monate, danach kündbar. Nach Vertragsende enden Hosting und Pflege, die Domain kann an den Kunden übertragen werden. Komplexe APIs, Shops, Drittanbieter-Lizenzen und Zusatzleistungen werden gesondert angeboten.`,`Nach dem Einmalkauf ist Hosting & Pflege optional: ${t.supportMonthly}/${n.supportMonthly}/${a.supportMonthly} € pro Monat je nach Umfang; Domain und Hosting können Kunden selbst bezahlen.`,`KI-Musik: Short AI Jingle ${s.basic.price} €, Business Promo Song ${s.standard.price} €, Full Brand Music Pack ${s.premium.price} €. Werbekampagnen, umfassende KI-Chatbots und komplexe Automationen sind nicht pauschal in den Website-Paketen enthalten und werden individuell angeboten.`].join(" ")},nR=[{id:"website",title:"Website erstellen",shortDescription:"Eine klare, schnelle Website mit Fokus auf Anfragen, Vertrauen und messbare Kontaktpunkte.",businessValue:"Ideal, wenn Ihr Unternehmen online professionell wirken und regelmäßig qualifizierte Anfragen erhalten soll.",pricingFrom:`ab EUR ${Pe.starter.priceFrom}`,pricingNumericFrom:Pe.starter.priceFrom,pricingModel:"one_time",estimateRange:n0("starter"),timeline:"ca. 2 bis 4 Wochen",estimateHint:Cd("de"),keywords:["website","webseite","homepage","seite","neu","erstellen","landingpage"]},{id:"redesign",title:"Redesign",shortDescription:"Ein Relaunch für bestehende Websites mit besserer Struktur, stärkerem Vertrauen und klareren Conversion-Pfaden.",businessValue:"Sinnvoll, wenn bereits Traffic vorhanden ist, die Seite aber veraltet wirkt oder zu wenig Anfragen erzeugt.",pricingFrom:"Preis nach individuellem Angebot",pricingNumericFrom:0,pricingModel:"one_time",timeline:"ca. 1 bis 3 Wochen",estimateHint:"Redesign und Umfang einer bestehenden Website werden separat kalkuliert. Ein einfacher Onepager kostet bei einer Neuerstellung 269 €, größere Projekte nach Aufwand.",keywords:["redesign","relaunch","überarbeiten","ueberarbeiten","modernisieren"]},{id:"ads",title:"Ads",shortDescription:"Google Ads, Meta Ads oder lokale Kampagnen mit sauberem Tracking und Fokus auf qualifizierte Leads.",businessValue:"Gut geeignet, wenn planbare Nachfrage aufgebaut oder ein bestehender Funnel beschleunigt werden soll.",pricingFrom:"Preis nach individuellem Angebot",pricingNumericFrom:0,pricingModel:"one_time",timeline:"Setup meist innerhalb von 5 bis 10 Werktagen",estimateHint:"Werbekampagnen und Werbebudget sind nicht in den Website-Paketen enthalten. Angebot und Drittanbieterbudget werden separat kalkuliert.",keywords:["ads","werbung","google ads","meta ads","kampagne","kampagnen"]},{id:"ai-chatbot",title:"AI-Chatbot",shortDescription:"Ein KI-Assistent für Website-Fragen, Lead-Qualifizierung, Terminwünsche und erste Projektanfragen.",businessValue:"Besonders sinnvoll, wenn Interessenten auch außerhalb der Bürozeiten schnell Antworten und einen klaren nächsten Schritt erhalten sollen.",pricingFrom:"Preis nach individuellem Angebot",pricingNumericFrom:0,pricingModel:"one_time",timeline:"ca. 2 bis 5 Wochen",estimateHint:"Ein vollwertiger KI-Chatbot mit Schnittstellen wird separat kalkuliert und ist nicht im BUSINESS-Website-Paket enthalten.",keywords:["ai","ki","chatbot","assistant","assistent","automatisierung"]},{id:"ai-music",title:"KI-Songs & Jingles",shortDescription:"Individuelle KI-generierte Songs, Werbejingles und Markenmusik fuer Unternehmen, Social Media und Werbung.",businessValue:"Sinnvoll fuer kleine Unternehmen, Startups, Creator und lokale Anbieter, die in Ads, Reels, Videos oder Kampagnen einpraegsamer klingen wollen.",pricingFrom:`ab EUR ${jt.basic.price}`,pricingNumericFrom:jt.basic.price,pricingModel:"one_time",estimateRange:{from:jt.basic.price,to:jt.premium.price},timeline:"meist wenige Werktage je nach Stil und Revisionen",estimateHint:`Pakete: Short AI Jingle EUR ${jt.basic.price}, Business Promo Song EUR ${jt.standard.price}, Full Brand Music Pack EUR ${jt.premium.price}. Extras gibt es fuer laengere Dauer, Extra-Revisionen, Sprachversionen, Social Cuts und Express-Lieferung.`,keywords:["ki musik","ai musik","ki song","song","songs","jingle","jingles","werbejingle","markenmusik","brand music","brand anthem","promo song","tiktok musik","instagram musik"]},{id:"tracking",title:"Tracking",shortDescription:"Sauberes Event-Tracking für Formulare, Anrufe, Buchungen und Kampagnen-Auswertung.",businessValue:"Wichtig, wenn Entscheidungen nicht mehr auf Bauchgefühl, sondern auf klaren Daten basieren sollen.",pricingFrom:"Preis nach individuellem Angebot",pricingNumericFrom:0,pricingModel:"one_time",timeline:"ca. 3 bis 7 Werktage",estimateHint:"Erweitertes Analytics/Tracking wird separat vereinbart; Basis-SEO und Kontaktformular gehören bereits zum Website-Standard.",keywords:["tracking","analytics","ga4","pixel","messung","events"]},{id:"support",title:"Support",shortDescription:"Laufende Betreuung für kleine Änderungen, technische Pflege, Monitoring und Priorisierung.",businessValue:"Gut, wenn die Website nicht stillstehen soll und Updates zuverlässig umgesetzt werden sollen.",pricingFrom:`ab EUR ${Pe.starter.supportMonthly}/Monat`,pricingNumericFrom:Pe.starter.supportMonthly,pricingModel:"monthly",estimateRange:{from:Pe.starter.supportMonthly,to:Pe.pro.supportMonthly},timeline:"laufend",estimateHint:"Hosting & Pflege nach dem Einmalkauf: START 16 €, PLUS 33 €, BUSINESS 59 € pro Monat (optional, monatlich kündbar). Die monatliche Stunde Betreuung ist ausschließlich im 12-monatigen Website-Abo enthalten.",keywords:["support","betreuung","wartung","pflege","hilfe"]}],iR=[{id:"website",title:"Website build",shortDescription:"A clear, fast website focused on trust, lead generation, and measurable contact points.",businessValue:"Best for businesses that want a stronger online presence and a steady flow of qualified enquiries.",pricingFrom:`from EUR ${Pe.starter.priceFrom}`,pricingNumericFrom:Pe.starter.priceFrom,pricingModel:"one_time",estimateRange:n0("starter"),timeline:"about 2 to 4 weeks",estimateHint:Cd("en"),keywords:["website","web","homepage","landing page","new site","build"]},{id:"redesign",title:"Redesign",shortDescription:"A relaunch for existing websites with better structure, stronger trust signals, and clearer conversion paths.",businessValue:"Useful when traffic already exists, but the current website looks dated or converts too weakly.",pricingFrom:"Price on individual quotation",pricingNumericFrom:0,pricingModel:"one_time",timeline:"about 1 to 3 weeks",estimateHint:"A redesign of an existing site is quoted according to scope. A new standard one-pager costs €269; wider redesign work is quoted separately.",keywords:["redesign","relaunch","refresh","improve website","modernize"]},{id:"ads",title:"Ads",shortDescription:"Google Ads, Meta Ads, or local campaigns with clean tracking and a focus on qualified leads.",businessValue:"A good fit when you need predictable demand or want to accelerate an existing lead funnel.",pricingFrom:"Price on individual quotation",pricingNumericFrom:0,pricingModel:"one_time",timeline:"setup usually in 5 to 10 business days",estimateHint:"Ad campaigns and media spend are not included in website packages. Campaign setup and third-party budgets are quoted separately.",keywords:["ads","advertising","google ads","meta ads","campaign","campaigns"]},{id:"ai-chatbot",title:"AI chatbot",shortDescription:"An AI assistant for website chat, Instagram, Facebook Messenger, WhatsApp, Telegram, lead qualification, booking requests, and early project intake.",businessValue:"Especially useful when prospects should get quick replies and a clear next step across social channels and outside office hours.",pricingFrom:"Price on individual quotation",pricingNumericFrom:0,pricingModel:"one_time",timeline:"about 2 to 5 weeks",estimateHint:"A full AI chatbot with integrations is quoted separately, and is not included in the BUSINESS website package.",keywords:["ai","chatbot","assistant","automation","lead qualification"]},{id:"ai-music",title:"AI Songs & Jingles",shortDescription:"Custom AI-generated songs, commercial jingles and brand music for businesses, social media and advertising.",businessValue:"Useful for small businesses, startups, creators and local companies that want a memorable sound for ads, reels, videos or brand campaigns.",pricingFrom:`from EUR ${jt.basic.price}`,pricingNumericFrom:jt.basic.price,pricingModel:"one_time",estimateRange:{from:jt.basic.price,to:jt.premium.price},timeline:"usually a few business days depending on style and revisions",estimateHint:`Packages: Short AI Jingle EUR ${jt.basic.price}, Business Promo Song EUR ${jt.standard.price}, Full Brand Music Pack EUR ${jt.premium.price}. Extras are available for longer duration, extra revisions, language versions, social cuts, and express delivery.`,keywords:["ai music","ai song","song","songs","jingle","jingles","brand music","brand anthem","promo song","commercial music","tiktok music","instagram music"]},{id:"tracking",title:"Tracking",shortDescription:"Clean event tracking for forms, calls, bookings, and campaign reporting.",businessValue:"Important when decisions should be based on data rather than guesswork.",pricingFrom:"Price on individual quotation",pricingNumericFrom:0,pricingModel:"one_time",timeline:"about 3 to 7 business days",estimateHint:"Extended analytics and tracking are quoted separately; basic SEO and contact forms are included in website packages.",keywords:["tracking","analytics","ga4","pixel","measurement","events"]},{id:"support",title:"Support",shortDescription:"Ongoing help for small changes, technical maintenance, monitoring, and prioritised updates.",businessValue:"Useful when the website should stay current and updates need to be handled reliably.",pricingFrom:`from EUR ${Pe.starter.supportMonthly}/month`,pricingNumericFrom:Pe.starter.supportMonthly,pricingModel:"monthly",estimateRange:{from:Pe.starter.supportMonthly,to:Pe.pro.supportMonthly},timeline:"ongoing",estimateHint:"Hosting and maintenance after one-time purchase: START €16, PLUS €33, BUSINESS €59 per month (optional, cancel monthly). The one-hour monthly maintenance budget is included only in the 12-month Website-Abo.",keywords:["support","maintenance","care","updates","help"]}],aR=[{id:"website",title:"Створення сайту",shortDescription:"Швидкий і зрозумілий сайт з акцентом на довіру, заявки та вимірювані точки контакту.",businessValue:"Підійде бізнесу, який хоче виглядати професійно онлайн та стабільно отримувати якісні звернення.",pricingFrom:`від EUR ${Pe.starter.priceFrom}`,pricingNumericFrom:Pe.starter.priceFrom,pricingModel:"one_time",estimateRange:n0("starter"),timeline:"приблизно 2-4 тижні",estimateHint:Cd("uk"),keywords:["сайт","вебсайт","сторінка","лендинг","створити","новий сайт"]},{id:"redesign",title:"Редизайн",shortDescription:"Оновлення існуючого сайту зі зрозумілішою структурою, сильнішою довірою та кращими шляхами до заявки.",businessValue:"Корисно, коли трафік уже є, але сайт виглядає застаріло або слабко конвертує.",pricingFrom:"Ціна за індивідуальним кошторисом",pricingNumericFrom:0,pricingModel:"one_time",timeline:"приблизно 1-3 тижні",estimateHint:"Оновлення існуючого сайту оцінюється окремо за обсягом робіт. Новий стандартний односторінковий сайт коштує 269 €, інші зміни — за кошторисом.",keywords:["редизайн","оновити сайт","оновити","поточний сайт","існуючий сайт","оновлення сайту","перезапуск","покращити сайт"]},{id:"ads",title:"Реклама",shortDescription:"Google Ads, Meta Ads або локальні кампанії з коректним трекінгом і фокусом на якісних лідах.",businessValue:"Добрий варіант, коли потрібно отримувати прогнозований попит або прискорити поточну воронку.",pricingFrom:"Ціна за індивідуальним кошторисом",pricingNumericFrom:0,pricingModel:"one_time",timeline:"запуск зазвичай 5-10 робочих днів",estimateHint:"Рекламні кампанії та рекламний бюджет не входять у пакети сайтів. Налаштування й витрати на сторонні сервіси оцінюються окремо.",keywords:["реклама","ads","google ads","meta ads","кампанія","кампанії"]},{id:"ai-chatbot",title:"AI-чатбот",shortDescription:"AI-асистент для питань на сайті, кваліфікації лідів, запитів на дзвінок і первинного збору заявки.",businessValue:"Особливо корисно, коли потенційні клієнти мають отримувати швидку відповідь і наступний крок навіть поза робочим часом.",pricingFrom:"Ціна за індивідуальним кошторисом",pricingNumericFrom:0,pricingModel:"one_time",timeline:"приблизно 2-5 тижнів",estimateHint:"Повноцінний AI-чатбот з інтеграціями оцінюється окремо і не входить у пакет BUSINESS.",keywords:["ai","чатбот","асистент","автоматизація","ліди"]},{id:"tracking",title:"Трекінг",shortDescription:"Коректний event-tracking для форм, дзвінків, бронювань і оцінки кампаній.",businessValue:"Важливо, коли рішення мають базуватися не на відчуттях, а на зрозумілих даних.",pricingFrom:"Ціна за індивідуальним кошторисом",pricingNumericFrom:0,pricingModel:"one_time",timeline:"приблизно 3-7 робочих днів",estimateHint:"Розширена аналітика і трекінг оцінюються окремо; базове SEO й контактна форма входять у стандартні пакети.",keywords:["трекінг","аналітика","ga4","піксель","події","вимірювання"]},{id:"support",title:"Підтримка",shortDescription:"Постійний супровід для дрібних змін, технічного догляду, моніторингу й пріоритетних оновлень.",businessValue:"Підходить, коли сайт має залишатися актуальним, а зміни потрібно вносити без затримок.",pricingFrom:`від EUR ${Pe.starter.supportMonthly}/місяць`,pricingNumericFrom:Pe.starter.supportMonthly,pricingModel:"monthly",estimateRange:{from:Pe.starter.supportMonthly,to:Pe.pro.supportMonthly},timeline:"постійно",estimateHint:"Хостинг і підтримка після одноразової купівлі: START 16 €, PLUS 33 €, BUSINESS 59 € на місяць (необов'язково, щомісячне скасування). Година щомісячної роботи входить лише до річного Website-Abo.",keywords:["підтримка","підтримку","постійна підтримка","шукаю підтримку","супровід","догляд","оновлення","допомога"]}],rR=/\b(website|price|pricing|quote|book|booking|call|support|ads|tracking|chatbot|timeline|estimate|project)\b/i,sR=/[іїєґІЇЄҐ]/,oR=["legal","vertrag","contract","medizin","medical","steuer","tax","anwalt","lawyer","security audit","penetration test"],lR=["dsgvo","datenschutz","privacy policy","privacy notice","compliance","rechtlich","juristisch","юридич","правов","конфіденцій"],cR=["audit","account blocked","blocked account","suspended account","suspension","banned account","site audit","ads audit","tracking audit","existing site problem","current site issue","google ads issue","meta ads issue","problem with account","акаунт заблок","акаунт блок","блокування акаун","аудит","існуючий сайт","проблема з акаунтом","проблема з рекламою"],uR=["login","password","credentials","access","admin access","billing account","payment account","2fa","otp","zugang","zugänge","dostup","логін","пароль","доступ","платіжний акаунт","платежный аккаунт"],dR=["urgent","asap","immediately","right now","dringend","sofort","eilig","терміново","негайно"],fR=["enterprise","large budget","big budget","high budget","grosses budget","großes budget","великий бюджет"],hR=["complaint","refund","angry","bad review","negative review","unhappy","скарга","негатив","незадоволен","повернення коштів"],pR=["spam","mass dm","bulk dm","cold dm","mass message","mass messaging","scraping","scrape","fake review","fake engagement","bot farm","black hat","grey hat","gray hat","накрут","спам","масова розсилка","сірі схем"],mR=["complex integration","custom api","custom integration","erp","sap","sso","single sign-on","multi-step integration","складна інтеграція","нестандартна інтеграція"],gR=["preis","preise","kosten","pricing","cost","quote","angebot","вартість","ціна","abo","abonnement","subscription","monthly","monatlich","підписка","підписку","подписка"],bR=["dauer","timeline","zeit","wie lange","launch","строк","коли","скільки часу"],yR=["termin","booking","call","meeting","appointment","treffen","zu treffen","sich treffen","beratung","erstgespräch","erstgespraech","gespräch","gespraech","telefonat","telefonieren","anrufen","besprechung","kennenlernen","kennenlerngespräch","kennenlerngespraech","дзвінок","зустріч","запис","термін","назначити","призначити","забронювати","домовитись","домовитися"],vR=["mensch","human","jemand","mitarbeiter","manager","людина","людиною","поговорити з людиною","поговорити","менеджер"],xR=["angebot","anfrage","contact","lead","projekt","проєкт","заявка","контакт","зв’яз","звʼяз","зв'яз","звяж","зв яз","звʼяж","зв’яж"],wR=["werkstatt","praxis","beauty","shk","сан","майстерня","clinic","garage"],SR=["integrat","embed","widget","iframe","api","calendar","booking widget","calendly","google calendar","map","maps","google maps","karte","karten","kalender","mapa","мапа","карта","карти","календар","календарь","інтегру","інтеграці","вбудува"],kR=["map","maps","google maps","karte","karten","mapa","мапа","карта","карти"],ER=["calendar","google calendar","calendly","booking widget","kalender","календар","календарь"],TR=["social","social media","instagram","facebook","messenger","whatsapp","telegram","tiktok","meta","direct message","dm","private message","comments","comment","social networks","social network","соц","соціаль","соцмереж","соц мереж","instagram","facebook","месенджер","директ","особисті повідомлення","приватні повідомлення","коментар","коментарі"],AR=["direct message","dm","private message","messenger","whatsapp","telegram","instagram dm","facebook dm","директ","особисті повідомлення","приватні повідомлення","повідомлення"],CR=["comment","comments","коментар","коментарі"],MR=["instagram","insta","інстаграм"],jR=["facebook","messenger","meta","фейсбук","месенджер"],OR=["whatsapp","whats app","ватсап","ватцап"],zR=["telegram","телеграм"],RR=["publish","publishing","posting","post","posts","autopost","auto post","publication","публікац","постинг","пости","автопост","постити"],LR=["technology","technologies","tech stack","stack","framework","frameworks","tools","what do you use","technologie","technologien","tech-stack","технолог","стек","фреймворк","інструмент","що використовуєте","які технології"],DR=["what time","current time","time in berlin","berlin time","wie spät","wie spaet","wie viel uhr","uhrzeit","berliner zeit","який час","котра година","час у берліні","скільки зараз часу"],NR={de:{services:nR,faq:Xz,niches:Jz},en:{services:iR,faq:Zz,niches:eR},uk:{services:aR,faq:Qz,niches:tR}},Gi=e=>e.toLowerCase().trim(),Tp=(e,t)=>{var s;const n=Gi(t);return(s=e.map(l=>{const u=l.keywords.map(f=>Gi(f)).filter(f=>n.includes(f)).sort((f,d)=>d.length-f.length)[0];return u?{item:l,score:u.length}:null}).filter(l=>!!l).sort((l,u)=>u.score-l.score)[0])==null?void 0:s.item},VR=(e,t)=>e.find(n=>n.intent===t),PR=e=>e.filter(t=>t.role==="user").slice(-2).map(t=>t.content.trim()).join(" ").trim(),_R=e=>{const t=Gi(e);return DR.some(n=>t.includes(n))},W3=e=>{const t=Gi(e);return[oR,lR,cR,uR,dR,fR,hR,pR,mR,vR].some(a=>a.some(s=>t.includes(s)))},Ox=e=>e==="uk"?"Щоб дати вам точну відповідь, я передам запит спеціалісту. Залиште, будь ласка, ваш email або номер телефону, і ми зв’яжемося з вами.":e==="en"?"To give you an accurate answer, I will forward your request to a specialist. Please leave your email or phone number, and we will get back to you.":"Damit wir Ihnen eine präzise Antwort geben können, leite ich die Anfrage an einen Spezialisten weiter. Bitte hinterlassen Sie Ihre E-Mail oder Telefonnummer, und wir melden uns bei Ihnen.",BR=e=>{const t=Gi(e);return{mentionsMap:kR.some(n=>t.includes(n)),mentionsCalendar:ER.some(n=>t.includes(n)),mentionsIntegration:SR.some(n=>t.includes(n))}},IR=(e,t)=>{const{mentionsMap:n,mentionsCalendar:a,mentionsIntegration:s}=BR(t);return!s&&!n&&!a?null:e==="uk"?n&&a?"Так, у вебсайт можна інтегрувати і мапу, і календар. Зазвичай це робиться через embed, iframe, віджет або API залежно від сервісу. Якщо підкажете, який саме сервіс маєте на увазі, я скажу найкращий варіант інтеграції та що для цього потрібно.":n?"Так, мапу можна інтегрувати у вебсайт. Найчастіше це Google Maps embed або кастомна інтеграція через API, якщо потрібні фільтри, кілька локацій чи нестандартна логіка.":a?"Так, календар або booking-віджет можна інтегрувати у вебсайт. Зазвичай це робиться через embed, iframe або API, якщо потрібне бронювання, синхронізація слотів чи власна логіка.":"Так, прості інтеграції у вебсайт зазвичай можливі. Це може бути календар, мапа, booking-віджет, форма чи інший зовнішній сервіс. Якщо скажете, який саме інструмент хочете підключити, я підкажу найкращий варіант.":e==="en"?n&&a?"Yes, both a map and a calendar can be integrated into a website. This is usually done with an embed, iframe, widget, or API depending on the tool. If you share the exact service, I can suggest the cleanest implementation path.":n?"Yes, a map can be integrated into a website. The most common option is a Google Maps embed, while API-based integration is better when you need multiple locations, filters, or custom behaviour.":a?"Yes, a calendar or booking widget can be integrated into a website. This is often done with an embed, iframe, or API when you need scheduling logic, slot sync, or a more custom flow.":"Yes, simple website integrations are usually possible. That can include a map, calendar, booking widget, form, or another external service. If you tell me the exact tool, I can suggest the best setup.":n&&a?"Ja, sowohl eine Karte als auch ein Kalender lassen sich in eine Website integrieren. Je nach Tool geschieht das meist per Embed, iframe, Widget oder API. Wenn Sie den genauen Dienst nennen, kann ich den saubersten Weg kurz einordnen.":n?"Ja, eine Karte lässt sich in eine Website integrieren. Am häufigsten ist ein Google-Maps-Embed, bei mehreren Standorten oder spezieller Logik ist auch eine API-Anbindung sinnvoll.":a?"Ja, ein Kalender oder Buchungs-Widget lässt sich in eine Website integrieren. Das erfolgt oft per Embed, iframe oder API, wenn Terminlogik, Slot-Synchronisierung oder ein individueller Ablauf gebraucht werden.":"Ja, einfache Website-Integrationen sind in der Regel möglich. Das kann zum Beispiel eine Karte, ein Kalender, ein Buchungs-Widget, ein Formular oder ein externer Dienst sein. Wenn Sie das konkrete Tool nennen, kann ich die passende Variante kurz einordnen."},$R=(e,t)=>{const n=Gi(t);return LR.some(a=>n.includes(a))?e==="uk"?["Так, можу зорієнтувати по технологіях. Для сайтів і веб-додатків зазвичай підходять React, TypeScript, Vite, Node.js/Netlify Functions, інтеграції з CRM, email, Google Sheets/Calendar, Firebase або іншими API.","Для AI-функцій можна підключати OpenAI API, базу знань, форми збору лідів, booking-flow і передачу заявки людині.","Точний стек залежить від задачі: простий сайт, lead-система, кабінет, реклама, tracking або AI-асистент."].join(" "):e==="en"?["Yes, I can help with the technology side. For websites and web apps, a typical stack is React, TypeScript, Vite, Node.js/Netlify Functions, CRM, email, Google Sheets/Calendar, Firebase, or other API integrations.","For AI features, OpenAI API, a knowledge base, lead capture forms, booking flows, and human handoff can be connected.","The exact stack depends on whether you need a simple site, lead system, dashboard, ads/tracking setup, or an AI assistant."].join(" "):["Ja, ich kann bei der Technologie-Auswahl helfen. Für Websites und Web-Apps passt oft React, TypeScript, Vite, Node.js/Netlify Functions, CRM, E-Mail, Google Sheets/Calendar, Firebase oder andere API-Integrationen.","Für AI-Funktionen lassen sich OpenAI API, Wissensbasis, Lead-Formulare, Booking-Flows und Übergabe an einen Menschen anbinden.","Der genaue Stack hängt davon ab, ob es um eine einfache Website, ein Lead-System, Dashboard, Ads/Tracking oder einen AI-Assistenten geht."].join(" "):null},HR=(e,t)=>{const n=Gi(t);if(!TR.some(v=>n.includes(v)))return null;const s=AR.some(v=>n.includes(v)),l=CR.some(v=>n.includes(v)),u=MR.some(v=>n.includes(v)),f=jR.some(v=>n.includes(v)),d=OR.some(v=>n.includes(v)),h=zR.some(v=>n.includes(v)),m=RR.some(v=>n.includes(v));if(e==="uk"){const v=['Так, ми можемо автоматизувати частину роботи в соцмережах, але в межах офіційних можливостей платформ і без ризикових "сірих" рішень.',"","Що реально можна автоматизувати:","- автовідповіді на часті питання в DM і месенджерах;","- первинну кваліфікацію лідів: що потрібно, який бізнес, бюджет, термін, зручний час;","- збір заявок і передачу в email, CRM, Google Sheets або календар;","- маршрутизацію: прості запити обробляє бот, складні або нестандартні переходять людині;"];return(l||!s&&!m)&&v.push("- контрольовані сценарії для коментарів там, де це підтримується платформою."),m&&v.push("- підготовку текстів, шаблонів і планування публікацій, але не масовий спам або агресивний автодирект."),v.push("","Що важливо по платформах:"),(u||f||!d&&!h)&&v.push("- Instagram / Facebook Messenger: найкраще працювати через офіційні інтеграції Meta API. Для Instagram зазвичай йдеться про Professional account, відповіді в DM, FAQ, кваліфікацію ліда та приватні відповіді на коментарі там, де це підтримується платформою."),(d||!u&&!f&&!h)&&v.push("- WhatsApp Business Platform: звичайні відповіді добре працюють у межах відкритого 24-годинного вікна після повідомлення клієнта. Поза ним зазвичай можна писати лише template messages."),(h||!u&&!f&&!d)&&v.push("- Telegram: бот може відповідати, збирати дані й передавати заявки, але користувач має спочатку сам почати взаємодію з ботом. Просто так першим бот не пише."),l&&v.push('- Коментарі: тут не варто обіцяти "повну магію". Найчастіше це або private replies, або напівавтоматичний сценарій з правилами й модерацією.'),m&&v.push("- Автопублікація: підготовка та планування контенту можливі, але офіційна автопублікація залежить від конкретної платформи й типу акаунта."),v.push("","Практично це виглядає так: клієнт пише, бот відповідає на типові питання, ставить 2-5 уточнень, збирає заявку й передає її вам або переводить діалог на людину."),v.join(`
`)}if(e==="en"){const v=["Yes, we can automate part of the workload in social channels, but only within official platform capabilities and without risky grey-hat setups.","","What can usually be automated:","- auto-replies to frequent questions in DMs and messengers;","- early lead qualification such as need, business type, budget, timing, and preferred contact;","- structured lead capture into email, CRM, Google Sheets, or a calendar;","- routing: simple questions stay with the bot, more specific or sensitive ones go to a person;"];return(l||!s&&!m)&&v.push("- controlled comment workflows where the platform supports them."),m&&v.push("- content drafting, templates, and scheduling support, but not mass spam or aggressive auto-DM tactics."),v.push("","Important platform limits:"),(u||f||!d&&!h)&&v.push("- Instagram / Facebook Messenger: the clean approach is through official Meta APIs. For Instagram this usually means Professional accounts, DM handling, FAQ flows, lead qualification, and private replies to comments where supported."),(d||!u&&!f&&!h)&&v.push("- WhatsApp Business Platform: standard replies work best inside the open 24-hour customer service window after the user message. Outside that window, you usually need approved template messages."),(h||!u&&!f&&!d)&&v.push("- Telegram: the bot can reply, collect data, and forward leads, but the user has to start the interaction first. A bot does not just message private users out of nowhere."),l&&v.push("- Comments: this should not be framed as unlimited automation. In practice it is often private replies or semi-automated moderation with clear rules."),m&&v.push("- Publishing: content planning is possible, but official auto-publishing still depends on the specific platform and account type."),v.push("","In practice the flow is: the customer writes, the bot answers routine questions, asks 2 to 5 clarifying questions, captures the lead, and either forwards it to you or hands the conversation to a person."),v.join(`
`)}const g=["Ja, wir können einen Teil der Arbeit in sozialen Netzwerken automatisieren, aber nur innerhalb der offiziellen Plattformregeln und ohne riskante Grauzonen-Lösungen.","","Was sich typischerweise automatisieren lässt:","- automatische Antworten auf häufige Fragen in Direktnachrichten und Messengern;","- erste Lead-Qualifizierung wie Bedarf, Branche, Budget, Timing und Kontaktwunsch;","- strukturierte Übergabe an E-Mail, CRM, Google Sheets oder Kalender;","- Routing: einfache Fragen beantwortet der Bot, komplexere oder sensible Fälle übernimmt ein Mensch;"];return(l||!s&&!m)&&g.push("- kontrollierte Abläufe für Kommentare dort, wo die Plattform das unterstützt."),m&&g.push("- Content-Vorbereitung, Vorlagen und Planung, aber kein Massen-Spam und kein aggressiver Auto-Direktversand."),g.push("","Wichtige Plattformgrenzen:"),(u||f||!d&&!h)&&g.push("- Instagram / Facebook Messenger: sinnvoll ist die offizielle Anbindung über Meta APIs. Bei Instagram geht es meist um Professional Accounts, Direktnachrichten, FAQ-Abläufe, Lead-Qualifizierung und private Antworten auf Kommentare, soweit die Plattform das unterstützt."),(d||!u&&!f&&!h)&&g.push("- WhatsApp Business Platform: normale Antworten funktionieren vor allem innerhalb des offenen 24-Stunden-Fensters nach der Nachricht des Nutzers. Außerhalb davon sind meist nur Template Messages zulässig."),(h||!u&&!f&&!d)&&g.push("- Telegram: der Bot kann antworten, Daten sammeln und Leads weitergeben, aber der Nutzer muss die Interaktion zuerst selbst starten. Ein Bot schreibt Privatnutzer nicht einfach ungefragt an."),l&&g.push("- Kommentare: Das sollte nicht als grenzenlose Vollautomatisierung verkauft werden. In der Praxis sind es oft private Replies oder teilautomatische Moderationsabläufe mit klaren Regeln."),m&&g.push("- Publishing: Planung und Vorbereitung sind möglich, offizielle Auto-Veröffentlichung hängt aber von Plattform und Account-Typ ab."),g.push("","Praktisch läuft es so: Der Kunde schreibt, der Bot beantwortet Standardfragen, stellt 2 bis 5 Rückfragen, erfasst den Lead und übergibt dann sauber an Ihr Team oder an eine reale Person."),g.join(`
`)},UR=e=>{const t=e==="uk"?"uk-UA":e==="en"?"en-US":"de-DE",n=new Date,a=new Intl.DateTimeFormat(t,{timeZone:"Europe/Berlin",hour:"2-digit",minute:"2-digit",hour12:!1,timeZoneName:"short"}).format(n),s=new Intl.DateTimeFormat(t,{timeZone:"Europe/Berlin",weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(n);return e==="uk"?`Зараз у Берліні ${a}. Сьогодні ${s}.`:e==="en"?`The current time in Berlin is ${a}. Today is ${s}.`:`Aktuell ist es in Berlin ${a}. Heute ist ${s}.`},FR=(e,t,n,a)=>{var u,f;if(!n||n.length<30||!a||e.pricingNumericFrom<=0)return e.pricingNumericFrom<=0?e.estimateHint:null;const s=((u=e.estimateRange)==null?void 0:u.from)??e.pricingNumericFrom,l=((f=e.estimateRange)==null?void 0:f.to)??Math.round(e.pricingNumericFrom*(e.pricingModel==="monthly"?1.8:1.7));return t==="de"?`Eine grobe Ersteinschätzung für ${e.title.toLowerCase()} liegt oft etwa im Bereich von ${s.toLocaleString("de-DE")} bis ${l.toLocaleString("de-DE")} EUR. Das ist bewusst nur eine grobe Orientierung. ${e.estimateHint}`:t==="uk"?`Груба початкова оцінка для напряму "${e.title}" часто лежить у діапазоні приблизно ${s.toLocaleString("uk-UA")}-${l.toLocaleString("uk-UA")} EUR. Це лише орієнтир. ${e.estimateHint}`:`A rough early estimate for ${e.title.toLowerCase()} often lands around EUR ${s.toLocaleString("en-US")} to EUR ${l.toLocaleString("en-US")}. This is intentionally only a rough guide. ${e.estimateHint}`},qR={de:"Ich möchte das korrekt beantworten. Ich kann Ihre Anfrage direkt weiterleiten, damit Sie eine präzise Antwort erhalten.",en:"I want to answer this accurately. I can forward your request directly so you get a precise answer.",uk:"Я хочу відповісти точно. Я можу одразу передати ваш запит, щоб ви отримали точну відповідь."},GR={de:"Ich kann auch allgemeine Fragen beantworten. Im lokalen Fallback-Modus ist mein Wissen aber begrenzt. Formulieren Sie die Frage gern etwas genauer.",en:"I can also help with general questions. In local fallback mode my knowledge is limited, so feel free to phrase the question a bit more specifically.",uk:"Я також можу допомагати із загальними питаннями. Але в локальному fallback-режимі мої знання обмежені, тож можна сформулювати запит трохи точніше."},Jo=e=>kl[e],WR=e=>NR[e],KR=(e,t="de")=>e.trim()?sR.test(e)?"uk":rR.test(e)?"en":t:t,zx=e=>{const t=Gi(e??"");return G3.includes(t)?t:t.startsWith("en")?"en":t.startsWith("uk")||t.startsWith("ua")?"uk":"de"},YR=e=>{const t=Gi(e);return W3(t)?"handoff":yR.some(n=>t.includes(n))?"booking":xR.some(n=>t.includes(n))?"lead_capture":gR.some(n=>t.includes(n))?"pricing":bR.some(n=>t.includes(n))?"timeline":wR.some(n=>t.includes(n))?"niche_fit":"service_info"},Rx=e=>Cd(e),XR=e=>/\b(abo|abonnement|subscription|monatlich|monthly)\b|підписк|подписк/i.test(e),ZR=({messages:e,language:t,leadContext:n,bookingContext:a})=>{var D,O;const s=Jo(t),l=WR(t),u=[...e].reverse().find(P=>P.role==="user"),f=(u==null?void 0:u.content)??"",d=YR(f),h=Tp(l.services,f),m=Tp(l.niches,f),g=Tp(l.faq,f)??VR(l.faq,d),v=PR(e),x=!!((D=n==null?void 0:n.businessType)!=null&&D.trim())||!!((O=a==null?void 0:a.businessType)!=null&&O.trim())||v.length>40;if(_R(f))return{answer:UR(t),detectedLanguage:t,detectedIntent:"service_info",confidence:.96,nextStep:"none",fallbackMode:!0};if(W3(f))return{answer:Ox(t),detectedLanguage:t,detectedIntent:"handoff",confidence:.2,nextStep:"handoff",leadPrompt:Ox(t),fallbackMode:!0};if(d==="booking")return{answer:t==="de"?"Gerne. Ich kann einen Terminwunsch aufnehmen. Sie können einfach ein passendes Datum und eine passende Uhrzeit in Europe/Berlin eintragen.":t==="uk"?"Звісно. Я можу прийняти запит на дзвінок. Просто вкажіть зручну дату та час у Europe/Berlin.":"Certainly. I can capture a booking request. Just share a suitable date and time in Europe/Berlin.",detectedLanguage:t,detectedIntent:"booking",confidence:.9,nextStep:"booking",bookingPrompt:s.bookingIntro,fallbackMode:!0};if(d==="lead_capture")return{answer:t==="de"?"Gerne. Sie können Ihre Kontaktdaten und kurz Ihr Anliegen hinterlassen, dann melden wir uns mit dem passenden nächsten Schritt.":t==="uk"?"Звичайно. Ви можете залишити контактні дані й коротко описати задачу, а ми зв’яжемося з вами та підкажемо наступний крок.":"Of course. You can leave your contact details and briefly describe what you need, and we will get back to you with the right next step.",detectedLanguage:t,detectedIntent:"lead_capture",confidence:.86,nextStep:"lead",leadPrompt:s.leadIntro,fallbackMode:!0};const w=IR(t,f);if(w)return{answer:w,detectedLanguage:t,detectedIntent:"service_info",confidence:.84,nextStep:"none",fallbackMode:!0};const k=HR(t,f);if(k)return{answer:k,detectedLanguage:t,detectedIntent:"service_info",confidence:.86,nextStep:"none",fallbackMode:!0};const T=$R(t,f);if(T)return{answer:T,detectedLanguage:t,detectedIntent:"service_info",confidence:.84,nextStep:"none",fallbackMode:!0};if(d==="pricing"&&XR(f))return{answer:Rx(t),detectedLanguage:t,detectedIntent:"pricing",confidence:.9,nextStep:"none",fallbackMode:!0};if(h&&d==="pricing"){const P=FR(h,t,v,x);return{answer:t==="de"?`${h.title}: ${h.pricingFrom}. ${P??h.estimateHint} ${P?"":s.suggestions.estimate}`:t==="uk"?`${h.title}: ${h.pricingFrom}. ${P??h.estimateHint} ${P?"":s.suggestions.estimate}`:`${h.title}: ${h.pricingFrom}. ${P??h.estimateHint} ${P?"":s.suggestions.estimate}`,detectedLanguage:t,detectedIntent:"pricing",confidence:P?.86:.72,nextStep:P?"none":"lead",leadPrompt:P?void 0:s.leadIntro,fallbackMode:!0,matchedService:h}}if(d==="pricing")return{answer:Rx(t),detectedLanguage:t,detectedIntent:"pricing",confidence:.86,nextStep:"none",fallbackMode:!0};if(h&&d==="timeline")return{answer:t==="de"?`${h.title} dauert meist ${h.timeline}. ${h.businessValue}`:t==="uk"?`${h.title} зазвичай триває ${h.timeline}. ${h.businessValue}`:`${h.title} usually takes ${h.timeline}. ${h.businessValue}`,detectedLanguage:t,detectedIntent:"timeline",confidence:.84,nextStep:"none",fallbackMode:!0,matchedService:h};if(m){const P=m.recommendedServices.map(N=>{var R;return(R=l.services.find(G=>G.id===N))==null?void 0:R.title}).filter(Boolean).join(", ");return{answer:t==="de"?`${m.title} passt gut. ${m.summary} Typische Beispiele: ${m.examples.join(", ")}. Passende Leistungen wären zum Beispiel ${P}.`:t==="uk"?`Для напряму "${m.title}" це добре підходить. ${m.summary} Типові приклади: ${m.examples.join(", ")}. Найчастіше доречні послуги: ${P}.`:`${m.title} is a strong fit. ${m.summary} Typical examples include ${m.examples.join(", ")}. Relevant services would often be ${P}.`,detectedLanguage:t,detectedIntent:"niche_fit",confidence:.82,nextStep:"none",fallbackMode:!0,matchedNiche:m}}if(h)return{answer:t==="de"?`${h.title}: ${h.shortDescription} ${h.businessValue} Startpreis: ${h.pricingFrom}. Zeitrahmen: ${h.timeline}.`:t==="uk"?`${h.title}: ${h.shortDescription} ${h.businessValue} Стартова рамка: ${h.pricingFrom}. Строк: ${h.timeline}.`:`${h.title}: ${h.shortDescription} ${h.businessValue} Starting price: ${h.pricingFrom}. Timeline: ${h.timeline}.`,detectedLanguage:t,detectedIntent:d,confidence:.8,nextStep:"none",fallbackMode:!0,matchedService:h};if(g)return{answer:g.answer,detectedLanguage:t,detectedIntent:g.intent??d,confidence:.74,nextStep:g.intent==="handoff"?"handoff":"none",leadPrompt:g.intent==="handoff"?s.humanHandoffBody:void 0,fallbackMode:!0};const C=d==="service_info",A=C?.52:.35,j=C?"none":A<Kz?"handoff":A<Wz?"lead":"none";return{answer:C?GR[t]:j==="handoff"?`${qR[t]} ${s.suggestions.handoff}`:`${s.suggestions.estimate} ${s.suggestions.booking}`,detectedLanguage:t,detectedIntent:j==="handoff"?"handoff":d,confidence:A,nextStep:j,leadPrompt:j==="lead"?s.leadIntro:void 0,bookingPrompt:void 0,fallbackMode:!0}},Fn=async(e,t)=>{typeof window>"u"||e==="assistant_opened"&&Vl("assistant_opened",t)},QR=e=>[`/.netlify/functions/${e}`],Lx=async(e,t)=>{const n=JSON.stringify(t);let a=null;for(const s of QR(e)){let l;try{l=await fetch(s,{method:"POST",headers:{"Content-Type":"application/json"},body:n})}catch(f){a=f instanceof Error?f:new Error(`Request to ${s} failed`);continue}if(l.ok){if(!(l.headers.get("content-type")??"").includes("application/json")){a=new Error(`Endpoint ${s} did not return JSON`);continue}return await l.json()}if(l.status===404)continue;const u=await l.text();throw new Error(u||`Request failed with status ${l.status}`)}throw a??new Error(`No endpoint available for ${e}`)},JR={async chat(e){return Lx("assistant-chat",e)},async createVoiceEphemeralToken(e){return Lx("create-openai-ephemeral-token",{language:e,capabilities:["voice"]})}},eL=e=>ZR({messages:e.messages,language:e.language??"de",leadContext:e.leadContext,bookingContext:e.bookingContext}),tL=()=>["/.netlify/functions/booking-request"],nL={async createBookingRequest(e){const t=JSON.stringify(e);let n=null;for(const a of tL()){let s;try{s=await fetch(a,{method:"POST",headers:{"Content-Type":"application/json"},body:t})}catch(l){n=l instanceof Error?l:new Error("Failed to fetch booking endpoint");continue}if(s.ok)return s.json();if(s.status!==404){const l=await s.text();try{const u=JSON.parse(l);throw new Error(u.error||`Booking request failed with status ${s.status}`)}catch{throw new Error(l||`Booking request failed with status ${s.status}`)}}}throw n??new Error("Booking endpoint unavailable")}},iL=()=>["/.netlify/functions/create-lead"],aL={async createLead(e){const t=JSON.stringify(e);let n=null;for(const a of iL()){let s;try{s=await fetch(a,{method:"POST",headers:{"Content-Type":"application/json"},body:t})}catch(l){n=l instanceof Error?l:new Error("Failed to fetch lead endpoint");continue}if(s.ok)return s.json();if(s.status!==404){const l=await s.text();try{const u=JSON.parse(l);throw new Error(u.error||`Lead request failed with status ${s.status}`)}catch{throw new Error(l||`Lead request failed with status ${s.status}`)}}}throw n??new Error("Lead endpoint unavailable")}},rL=(e,t,n,a)=>{var l,u,f,d;const s=[n,{code:t,...a||{}}];if((u=(l=e==null?void 0:e.services)==null?void 0:l.logger)!=null&&u.forward)return e.services.logger.forward(s,"warn","react-i18next::",!0);fr(s[0])&&(s[0]=`react-i18next:: ${s[0]}`),(d=(f=e==null?void 0:e.services)==null?void 0:f.logger)!=null&&d.warn?e.services.logger.warn(...s):console!=null&&console.warn&&console.warn(...s)},Dx={},Vm=(e,t,n,a)=>{fr(n)&&Dx[n]||(fr(n)&&(Dx[n]=new Date),rL(e,t,n,a))},K3=(e,t)=>()=>{if(e.isInitialized)t();else{const n=()=>{setTimeout(()=>{e.off("initialized",n)},0),t()};e.on("initialized",n)}},Pm=(e,t,n)=>{e.loadNamespaces(t,K3(e,n))},Nx=(e,t,n,a)=>{if(fr(n)&&(n=[n]),e.options.preload&&e.options.preload.indexOf(t)>-1)return Pm(e,n,a);n.forEach(s=>{e.options.ns.indexOf(s)<0&&e.options.ns.push(s)}),e.loadLanguages(t,K3(e,a))},sL=(e,t,n={})=>!t.languages||!t.languages.length?(Vm(t,"NO_LANGUAGES","i18n.languages were undefined or empty",{languages:t.languages}),!0):t.hasLoadedNamespace(e,{lng:n.lng,precheck:(a,s)=>{if(n.bindI18n&&n.bindI18n.indexOf("languageChanging")>-1&&a.services.backendConnector.backend&&a.isLanguageChangingTo&&!s(a.isLanguageChangingTo,e))return!1}}),fr=e=>typeof e=="string",oL=e=>typeof e=="object"&&e!==null,lL=/&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g,cL={"&amp;":"&","&#38;":"&","&lt;":"<","&#60;":"<","&gt;":">","&#62;":">","&apos;":"'","&#39;":"'","&quot;":'"',"&#34;":'"',"&nbsp;":" ","&#160;":" ","&copy;":"©","&#169;":"©","&reg;":"®","&#174;":"®","&hellip;":"…","&#8230;":"…","&#x2F;":"/","&#47;":"/"},uL=e=>cL[e],dL=e=>e.replace(lL,uL);let _m={bindI18n:"languageChanged",bindI18nStore:"",transEmptyNodeValue:"",transSupportBasicHtmlNodes:!0,transWrapTextNodes:"",transKeepBasicHtmlNodesFor:["br","strong","i","p"],useSuspense:!0,unescape:dL};const fL=(e={})=>{_m={..._m,...e}},hL=()=>_m;let Y3;const pL=e=>{Y3=e},mL=()=>Y3,gL={type:"3rdParty",init(e){fL(e.options.react),pL(e)}},bL=E.createContext();class yL{constructor(){this.usedNamespaces={}}addUsedNamespaces(t){t.forEach(n=>{this.usedNamespaces[n]||(this.usedNamespaces[n]=!0)})}getUsedNamespaces(){return Object.keys(this.usedNamespaces)}}const vL=(e,t)=>{const n=E.useRef();return E.useEffect(()=>{n.current=e},[e,t]),n.current},X3=(e,t,n,a)=>e.getFixedT(t,n,a),xL=(e,t,n,a)=>E.useCallback(X3(e,t,n,a),[e,t,n,a]),_t=(e,t={})=>{var D,O,P,N;const{i18n:n}=t,{i18n:a,defaultNS:s}=E.useContext(bL)||{},l=n||a||mL();if(l&&!l.reportNamespaces&&(l.reportNamespaces=new yL),!l){Vm(l,"NO_I18NEXT_INSTANCE","useTranslation: You will need to pass in an i18next instance by using initReactI18next");const R=(F,$)=>fr($)?$:oL($)&&fr($.defaultValue)?$.defaultValue:Array.isArray(F)?F[F.length-1]:F,G=[R,{},!1];return G.t=R,G.i18n={},G.ready=!1,G}(D=l.options.react)!=null&&D.wait&&Vm(l,"DEPRECATED_OPTION","useTranslation: It seems you are still using the old wait option, you may migrate to the new useSuspense behaviour.");const u={...hL(),...l.options.react,...t},{useSuspense:f,keyPrefix:d}=u;let h=s||((O=l.options)==null?void 0:O.defaultNS);h=fr(h)?[h]:h||["translation"],(N=(P=l.reportNamespaces).addUsedNamespaces)==null||N.call(P,h);const m=(l.isInitialized||l.initializedStoreOnce)&&h.every(R=>sL(R,l,u)),g=xL(l,t.lng||null,u.nsMode==="fallback"?h:h[0],d),v=()=>g,x=()=>X3(l,t.lng||null,u.nsMode==="fallback"?h:h[0],d),[w,k]=E.useState(v);let T=h.join();t.lng&&(T=`${t.lng}${T}`);const C=vL(T),A=E.useRef(!0);E.useEffect(()=>{const{bindI18n:R,bindI18nStore:G}=u;A.current=!0,!m&&!f&&(t.lng?Nx(l,t.lng,h,()=>{A.current&&k(x)}):Pm(l,h,()=>{A.current&&k(x)})),m&&C&&C!==T&&A.current&&k(x);const F=()=>{A.current&&k(x)};return R&&(l==null||l.on(R,F)),G&&(l==null||l.store.on(G,F)),()=>{A.current=!1,l&&R&&(R==null||R.split(" ").forEach($=>l.off($,F))),G&&l&&G.split(" ").forEach($=>l.store.off($,F))}},[l,T]),E.useEffect(()=>{A.current&&m&&k(v)},[l,d,m]);const j=[w,l,m];if(j.t=w,j.i18n=l,j.ready=m,m||!m&&!f)return j;throw new Promise(R=>{t.lng?Nx(l,t.lng,h,()=>R()):Pm(l,h,()=>R())})},Se=e=>typeof e=="string",Fo=()=>{let e,t;const n=new Promise((a,s)=>{e=a,t=s});return n.resolve=e,n.reject=t,n},Vx=e=>e==null?"":""+e,wL=(e,t,n)=>{e.forEach(a=>{t[a]&&(n[a]=t[a])})},SL=/###/g,Px=e=>e&&e.indexOf("###")>-1?e.replace(SL,"."):e,_x=e=>!e||Se(e),cl=(e,t,n)=>{const a=Se(t)?t.split("."):t;let s=0;for(;s<a.length-1;){if(_x(e))return{};const l=Px(a[s]);!e[l]&&n&&(e[l]=new n),Object.prototype.hasOwnProperty.call(e,l)?e=e[l]:e={},++s}return _x(e)?{}:{obj:e,k:Px(a[s])}},Bx=(e,t,n)=>{const{obj:a,k:s}=cl(e,t,Object);if(a!==void 0||t.length===1){a[s]=n;return}let l=t[t.length-1],u=t.slice(0,t.length-1),f=cl(e,u,Object);for(;f.obj===void 0&&u.length;)l=`${u[u.length-1]}.${l}`,u=u.slice(0,u.length-1),f=cl(e,u,Object),f!=null&&f.obj&&typeof f.obj[`${f.k}.${l}`]<"u"&&(f.obj=void 0);f.obj[`${f.k}.${l}`]=n},kL=(e,t,n,a)=>{const{obj:s,k:l}=cl(e,t,Object);s[l]=s[l]||[],s[l].push(n)},Yu=(e,t)=>{const{obj:n,k:a}=cl(e,t);if(n&&Object.prototype.hasOwnProperty.call(n,a))return n[a]},EL=(e,t,n)=>{const a=Yu(e,n);return a!==void 0?a:Yu(t,n)},Z3=(e,t,n)=>{for(const a in t)a!=="__proto__"&&a!=="constructor"&&(a in e?Se(e[a])||e[a]instanceof String||Se(t[a])||t[a]instanceof String?n&&(e[a]=t[a]):Z3(e[a],t[a],n):e[a]=t[a]);return e},as=e=>e.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,"\\$&");var TL={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","/":"&#x2F;"};const AL=e=>Se(e)?e.replace(/[&<>"'\/]/g,t=>TL[t]):e;class CL{constructor(t){this.capacity=t,this.regExpMap=new Map,this.regExpQueue=[]}getRegExp(t){const n=this.regExpMap.get(t);if(n!==void 0)return n;const a=new RegExp(t);return this.regExpQueue.length===this.capacity&&this.regExpMap.delete(this.regExpQueue.shift()),this.regExpMap.set(t,a),this.regExpQueue.push(t),a}}const ML=[" ",",","?","!",";"],jL=new CL(20),OL=(e,t,n)=>{t=t||"",n=n||"";const a=ML.filter(u=>t.indexOf(u)<0&&n.indexOf(u)<0);if(a.length===0)return!0;const s=jL.getRegExp(`(${a.map(u=>u==="?"?"\\?":u).join("|")})`);let l=!s.test(e);if(!l){const u=e.indexOf(n);u>0&&!s.test(e.substring(0,u))&&(l=!0)}return l},Bm=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:".";if(!e)return;if(e[t])return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0;const a=t.split(n);let s=e;for(let l=0;l<a.length;){if(!s||typeof s!="object")return;let u,f="";for(let d=l;d<a.length;++d)if(d!==l&&(f+=n),f+=a[d],u=s[f],u!==void 0){if(["string","number","boolean"].indexOf(typeof u)>-1&&d<a.length-1)continue;l+=d-l+1;break}s=u}return s},Xu=e=>e==null?void 0:e.replace("_","-"),zL={type:"logger",log(e){this.output("log",e)},warn(e){this.output("warn",e)},error(e){this.output("error",e)},output(e,t){var n,a;(a=(n=console==null?void 0:console[e])==null?void 0:n.apply)==null||a.call(n,console,t)}};class Zu{constructor(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.init(t,n)}init(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.prefix=n.prefix||"i18next:",this.logger=t||zL,this.options=n,this.debug=n.debug}log(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return this.forward(n,"log","",!0)}warn(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return this.forward(n,"warn","",!0)}error(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return this.forward(n,"error","")}deprecate(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return this.forward(n,"warn","WARNING DEPRECATED: ",!0)}forward(t,n,a,s){return s&&!this.debug?null:(Se(t[0])&&(t[0]=`${a}${this.prefix} ${t[0]}`),this.logger[n](t))}create(t){return new Zu(this.logger,{prefix:`${this.prefix}:${t}:`,...this.options})}clone(t){return t=t||this.options,t.prefix=t.prefix||this.prefix,new Zu(this.logger,t)}}var mi=new Zu;class Md{constructor(){this.observers={}}on(t,n){return t.split(" ").forEach(a=>{this.observers[a]||(this.observers[a]=new Map);const s=this.observers[a].get(n)||0;this.observers[a].set(n,s+1)}),this}off(t,n){if(this.observers[t]){if(!n){delete this.observers[t];return}this.observers[t].delete(n)}}emit(t){for(var n=arguments.length,a=new Array(n>1?n-1:0),s=1;s<n;s++)a[s-1]=arguments[s];this.observers[t]&&Array.from(this.observers[t].entries()).forEach(u=>{let[f,d]=u;for(let h=0;h<d;h++)f(...a)}),this.observers["*"]&&Array.from(this.observers["*"].entries()).forEach(u=>{let[f,d]=u;for(let h=0;h<d;h++)f.apply(f,[t,...a])})}}class Ix extends Md{constructor(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{ns:["translation"],defaultNS:"translation"};super(),this.data=t||{},this.options=n,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.options.ignoreJSONStructure===void 0&&(this.options.ignoreJSONStructure=!0)}addNamespaces(t){this.options.ns.indexOf(t)<0&&this.options.ns.push(t)}removeNamespaces(t){const n=this.options.ns.indexOf(t);n>-1&&this.options.ns.splice(n,1)}getResource(t,n,a){var h,m;let s=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};const l=s.keySeparator!==void 0?s.keySeparator:this.options.keySeparator,u=s.ignoreJSONStructure!==void 0?s.ignoreJSONStructure:this.options.ignoreJSONStructure;let f;t.indexOf(".")>-1?f=t.split("."):(f=[t,n],a&&(Array.isArray(a)?f.push(...a):Se(a)&&l?f.push(...a.split(l)):f.push(a)));const d=Yu(this.data,f);return!d&&!n&&!a&&t.indexOf(".")>-1&&(t=f[0],n=f[1],a=f.slice(2).join(".")),d||!u||!Se(a)?d:Bm((m=(h=this.data)==null?void 0:h[t])==null?void 0:m[n],a,l)}addResource(t,n,a,s){let l=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{silent:!1};const u=l.keySeparator!==void 0?l.keySeparator:this.options.keySeparator;let f=[t,n];a&&(f=f.concat(u?a.split(u):a)),t.indexOf(".")>-1&&(f=t.split("."),s=n,n=f[1]),this.addNamespaces(n),Bx(this.data,f,s),l.silent||this.emit("added",t,n,a,s)}addResources(t,n,a){let s=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{silent:!1};for(const l in a)(Se(a[l])||Array.isArray(a[l]))&&this.addResource(t,n,l,a[l],{silent:!0});s.silent||this.emit("added",t,n,a)}addResourceBundle(t,n,a,s,l){let u=arguments.length>5&&arguments[5]!==void 0?arguments[5]:{silent:!1,skipCopy:!1},f=[t,n];t.indexOf(".")>-1&&(f=t.split("."),s=a,a=n,n=f[1]),this.addNamespaces(n);let d=Yu(this.data,f)||{};u.skipCopy||(a=JSON.parse(JSON.stringify(a))),s?Z3(d,a,l):d={...d,...a},Bx(this.data,f,d),u.silent||this.emit("added",t,n,a)}removeResourceBundle(t,n){this.hasResourceBundle(t,n)&&delete this.data[t][n],this.removeNamespaces(n),this.emit("removed",t,n)}hasResourceBundle(t,n){return this.getResource(t,n)!==void 0}getResourceBundle(t,n){return n||(n=this.options.defaultNS),this.getResource(t,n)}getDataByLanguage(t){return this.data[t]}hasLanguageSomeTranslations(t){const n=this.getDataByLanguage(t);return!!(n&&Object.keys(n)||[]).find(s=>n[s]&&Object.keys(n[s]).length>0)}toJSON(){return this.data}}var Q3={processors:{},addPostProcessor(e){this.processors[e.name]=e},handle(e,t,n,a,s){return e.forEach(l=>{var u;t=((u=this.processors[l])==null?void 0:u.process(t,n,a,s))??t}),t}};const $x={},Hx=e=>!Se(e)&&typeof e!="boolean"&&typeof e!="number";class Qu extends Md{constructor(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};super(),wL(["resourceStore","languageUtils","pluralResolver","interpolator","backendConnector","i18nFormat","utils"],t,this),this.options=n,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.logger=mi.create("translator")}changeLanguage(t){t&&(this.language=t)}exists(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{interpolation:{}};if(t==null)return!1;const a=this.resolve(t,n);return(a==null?void 0:a.res)!==void 0}extractFromKey(t,n){let a=n.nsSeparator!==void 0?n.nsSeparator:this.options.nsSeparator;a===void 0&&(a=":");const s=n.keySeparator!==void 0?n.keySeparator:this.options.keySeparator;let l=n.ns||this.options.defaultNS||[];const u=a&&t.indexOf(a)>-1,f=!this.options.userDefinedKeySeparator&&!n.keySeparator&&!this.options.userDefinedNsSeparator&&!n.nsSeparator&&!OL(t,a,s);if(u&&!f){const d=t.match(this.interpolator.nestingRegexp);if(d&&d.length>0)return{key:t,namespaces:Se(l)?[l]:l};const h=t.split(a);(a!==s||a===s&&this.options.ns.indexOf(h[0])>-1)&&(l=h.shift()),t=h.join(s)}return{key:t,namespaces:Se(l)?[l]:l}}translate(t,n,a){if(typeof n!="object"&&this.options.overloadTranslationOptionHandler&&(n=this.options.overloadTranslationOptionHandler(arguments)),typeof n=="object"&&(n={...n}),n||(n={}),t==null)return"";Array.isArray(t)||(t=[String(t)]);const s=n.returnDetails!==void 0?n.returnDetails:this.options.returnDetails,l=n.keySeparator!==void 0?n.keySeparator:this.options.keySeparator,{key:u,namespaces:f}=this.extractFromKey(t[t.length-1],n),d=f[f.length-1],h=n.lng||this.language,m=n.appendNamespaceToCIMode||this.options.appendNamespaceToCIMode;if((h==null?void 0:h.toLowerCase())==="cimode"){if(m){const $=n.nsSeparator||this.options.nsSeparator;return s?{res:`${d}${$}${u}`,usedKey:u,exactUsedKey:u,usedLng:h,usedNS:d,usedParams:this.getUsedParamsDetails(n)}:`${d}${$}${u}`}return s?{res:u,usedKey:u,exactUsedKey:u,usedLng:h,usedNS:d,usedParams:this.getUsedParamsDetails(n)}:u}const g=this.resolve(t,n);let v=g==null?void 0:g.res;const x=(g==null?void 0:g.usedKey)||u,w=(g==null?void 0:g.exactUsedKey)||u,k=["[object Number]","[object Function]","[object RegExp]"],T=n.joinArrays!==void 0?n.joinArrays:this.options.joinArrays,C=!this.i18nFormat||this.i18nFormat.handleAsObject,A=n.count!==void 0&&!Se(n.count),j=Qu.hasDefaultValue(n),D=A?this.pluralResolver.getSuffix(h,n.count,n):"",O=n.ordinal&&A?this.pluralResolver.getSuffix(h,n.count,{ordinal:!1}):"",P=A&&!n.ordinal&&n.count===0,N=P&&n[`defaultValue${this.options.pluralSeparator}zero`]||n[`defaultValue${D}`]||n[`defaultValue${O}`]||n.defaultValue;let R=v;C&&!v&&j&&(R=N);const G=Hx(R),F=Object.prototype.toString.apply(R);if(C&&R&&G&&k.indexOf(F)<0&&!(Se(T)&&Array.isArray(R))){if(!n.returnObjects&&!this.options.returnObjects){this.options.returnedObjectHandler||this.logger.warn("accessing an object - but returnObjects options is not enabled!");const $=this.options.returnedObjectHandler?this.options.returnedObjectHandler(x,R,{...n,ns:f}):`key '${u} (${this.language})' returned an object instead of string.`;return s?(g.res=$,g.usedParams=this.getUsedParamsDetails(n),g):$}if(l){const $=Array.isArray(R),Z=$?[]:{},ee=$?w:x;for(const H in R)if(Object.prototype.hasOwnProperty.call(R,H)){const J=`${ee}${l}${H}`;j&&!v?Z[H]=this.translate(J,{...n,defaultValue:Hx(N)?N[H]:void 0,joinArrays:!1,ns:f}):Z[H]=this.translate(J,{...n,joinArrays:!1,ns:f}),Z[H]===J&&(Z[H]=R[H])}v=Z}}else if(C&&Se(T)&&Array.isArray(v))v=v.join(T),v&&(v=this.extendTranslation(v,t,n,a));else{let $=!1,Z=!1;!this.isValidLookup(v)&&j&&($=!0,v=N),this.isValidLookup(v)||(Z=!0,v=u);const H=(n.missingKeyNoValueFallbackToKey||this.options.missingKeyNoValueFallbackToKey)&&Z?void 0:v,J=j&&N!==v&&this.options.updateMissing;if(Z||$||J){if(this.logger.log(J?"updateKey":"missingKey",h,d,u,J?N:v),l){const te=this.resolve(u,{...n,keySeparator:!1});te&&te.res&&this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")}let z=[];const _=this.languageUtils.getFallbackCodes(this.options.fallbackLng,n.lng||this.language);if(this.options.saveMissingTo==="fallback"&&_&&_[0])for(let te=0;te<_.length;te++)z.push(_[te]);else this.options.saveMissingTo==="all"?z=this.languageUtils.toResolveHierarchy(n.lng||this.language):z.push(n.lng||this.language);const B=(te,L,X)=>{var re;const se=j&&X!==v?X:H;this.options.missingKeyHandler?this.options.missingKeyHandler(te,d,L,se,J,n):(re=this.backendConnector)!=null&&re.saveMissing&&this.backendConnector.saveMissing(te,d,L,se,J,n),this.emit("missingKey",te,d,L,v)};this.options.saveMissing&&(this.options.saveMissingPlurals&&A?z.forEach(te=>{const L=this.pluralResolver.getSuffixes(te,n);P&&n[`defaultValue${this.options.pluralSeparator}zero`]&&L.indexOf(`${this.options.pluralSeparator}zero`)<0&&L.push(`${this.options.pluralSeparator}zero`),L.forEach(X=>{B([te],u+X,n[`defaultValue${X}`]||N)})}):B(z,u,N))}v=this.extendTranslation(v,t,n,g,a),Z&&v===u&&this.options.appendNamespaceToMissingKey&&(v=`${d}:${u}`),(Z||$)&&this.options.parseMissingKeyHandler&&(v=this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey?`${d}:${u}`:u,$?v:void 0))}return s?(g.res=v,g.usedParams=this.getUsedParamsDetails(n),g):v}extendTranslation(t,n,a,s,l){var h,m;var u=this;if((h=this.i18nFormat)!=null&&h.parse)t=this.i18nFormat.parse(t,{...this.options.interpolation.defaultVariables,...a},a.lng||this.language||s.usedLng,s.usedNS,s.usedKey,{resolved:s});else if(!a.skipInterpolation){a.interpolation&&this.interpolator.init({...a,interpolation:{...this.options.interpolation,...a.interpolation}});const g=Se(t)&&(((m=a==null?void 0:a.interpolation)==null?void 0:m.skipOnVariables)!==void 0?a.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables);let v;if(g){const w=t.match(this.interpolator.nestingRegexp);v=w&&w.length}let x=a.replace&&!Se(a.replace)?a.replace:a;if(this.options.interpolation.defaultVariables&&(x={...this.options.interpolation.defaultVariables,...x}),t=this.interpolator.interpolate(t,x,a.lng||this.language||s.usedLng,a),g){const w=t.match(this.interpolator.nestingRegexp),k=w&&w.length;v<k&&(a.nest=!1)}!a.lng&&s&&s.res&&(a.lng=this.language||s.usedLng),a.nest!==!1&&(t=this.interpolator.nest(t,function(){for(var w=arguments.length,k=new Array(w),T=0;T<w;T++)k[T]=arguments[T];return(l==null?void 0:l[0])===k[0]&&!a.context?(u.logger.warn(`It seems you are nesting recursively key: ${k[0]} in key: ${n[0]}`),null):u.translate(...k,n)},a)),a.interpolation&&this.interpolator.reset()}const f=a.postProcess||this.options.postProcess,d=Se(f)?[f]:f;return t!=null&&(d!=null&&d.length)&&a.applyPostProcessor!==!1&&(t=Q3.handle(d,t,n,this.options&&this.options.postProcessPassResolved?{i18nResolved:{...s,usedParams:this.getUsedParamsDetails(a)},...a}:a,this)),t}resolve(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a,s,l,u,f;return Se(t)&&(t=[t]),t.forEach(d=>{if(this.isValidLookup(a))return;const h=this.extractFromKey(d,n),m=h.key;s=m;let g=h.namespaces;this.options.fallbackNS&&(g=g.concat(this.options.fallbackNS));const v=n.count!==void 0&&!Se(n.count),x=v&&!n.ordinal&&n.count===0,w=n.context!==void 0&&(Se(n.context)||typeof n.context=="number")&&n.context!=="",k=n.lngs?n.lngs:this.languageUtils.toResolveHierarchy(n.lng||this.language,n.fallbackLng);g.forEach(T=>{var C,A;this.isValidLookup(a)||(f=T,!$x[`${k[0]}-${T}`]&&((C=this.utils)!=null&&C.hasLoadedNamespace)&&!((A=this.utils)!=null&&A.hasLoadedNamespace(f))&&($x[`${k[0]}-${T}`]=!0,this.logger.warn(`key "${s}" for languages "${k.join(", ")}" won't get resolved as namespace "${f}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),k.forEach(j=>{var P;if(this.isValidLookup(a))return;u=j;const D=[m];if((P=this.i18nFormat)!=null&&P.addLookupKeys)this.i18nFormat.addLookupKeys(D,m,j,T,n);else{let N;v&&(N=this.pluralResolver.getSuffix(j,n.count,n));const R=`${this.options.pluralSeparator}zero`,G=`${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;if(v&&(D.push(m+N),n.ordinal&&N.indexOf(G)===0&&D.push(m+N.replace(G,this.options.pluralSeparator)),x&&D.push(m+R)),w){const F=`${m}${this.options.contextSeparator}${n.context}`;D.push(F),v&&(D.push(F+N),n.ordinal&&N.indexOf(G)===0&&D.push(F+N.replace(G,this.options.pluralSeparator)),x&&D.push(F+R))}}let O;for(;O=D.pop();)this.isValidLookup(a)||(l=O,a=this.getResource(j,T,O,n))}))})}),{res:a,usedKey:s,exactUsedKey:l,usedLng:u,usedNS:f}}isValidLookup(t){return t!==void 0&&!(!this.options.returnNull&&t===null)&&!(!this.options.returnEmptyString&&t==="")}getResource(t,n,a){var l;let s=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};return(l=this.i18nFormat)!=null&&l.getResource?this.i18nFormat.getResource(t,n,a,s):this.resourceStore.getResource(t,n,a,s)}getUsedParamsDetails(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};const n=["defaultValue","ordinal","context","replace","lng","lngs","fallbackLng","ns","keySeparator","nsSeparator","returnObjects","returnDetails","joinArrays","postProcess","interpolation"],a=t.replace&&!Se(t.replace);let s=a?t.replace:t;if(a&&typeof t.count<"u"&&(s.count=t.count),this.options.interpolation.defaultVariables&&(s={...this.options.interpolation.defaultVariables,...s}),!a){s={...s};for(const l of n)delete s[l]}return s}static hasDefaultValue(t){const n="defaultValue";for(const a in t)if(Object.prototype.hasOwnProperty.call(t,a)&&n===a.substring(0,n.length)&&t[a]!==void 0)return!0;return!1}}class Ux{constructor(t){this.options=t,this.supportedLngs=this.options.supportedLngs||!1,this.logger=mi.create("languageUtils")}getScriptPartFromCode(t){if(t=Xu(t),!t||t.indexOf("-")<0)return null;const n=t.split("-");return n.length===2||(n.pop(),n[n.length-1].toLowerCase()==="x")?null:this.formatLanguageCode(n.join("-"))}getLanguagePartFromCode(t){if(t=Xu(t),!t||t.indexOf("-")<0)return t;const n=t.split("-");return this.formatLanguageCode(n[0])}formatLanguageCode(t){if(Se(t)&&t.indexOf("-")>-1){let n;try{n=Intl.getCanonicalLocales(t)[0]}catch{}return n&&this.options.lowerCaseLng&&(n=n.toLowerCase()),n||(this.options.lowerCaseLng?t.toLowerCase():t)}return this.options.cleanCode||this.options.lowerCaseLng?t.toLowerCase():t}isSupportedCode(t){return(this.options.load==="languageOnly"||this.options.nonExplicitSupportedLngs)&&(t=this.getLanguagePartFromCode(t)),!this.supportedLngs||!this.supportedLngs.length||this.supportedLngs.indexOf(t)>-1}getBestMatchFromCodes(t){if(!t)return null;let n;return t.forEach(a=>{if(n)return;const s=this.formatLanguageCode(a);(!this.options.supportedLngs||this.isSupportedCode(s))&&(n=s)}),!n&&this.options.supportedLngs&&t.forEach(a=>{if(n)return;const s=this.getLanguagePartFromCode(a);if(this.isSupportedCode(s))return n=s;n=this.options.supportedLngs.find(l=>{if(l===s)return l;if(!(l.indexOf("-")<0&&s.indexOf("-")<0)&&(l.indexOf("-")>0&&s.indexOf("-")<0&&l.substring(0,l.indexOf("-"))===s||l.indexOf(s)===0&&s.length>1))return l})}),n||(n=this.getFallbackCodes(this.options.fallbackLng)[0]),n}getFallbackCodes(t,n){if(!t)return[];if(typeof t=="function"&&(t=t(n)),Se(t)&&(t=[t]),Array.isArray(t))return t;if(!n)return t.default||[];let a=t[n];return a||(a=t[this.getScriptPartFromCode(n)]),a||(a=t[this.formatLanguageCode(n)]),a||(a=t[this.getLanguagePartFromCode(n)]),a||(a=t.default),a||[]}toResolveHierarchy(t,n){const a=this.getFallbackCodes(n||this.options.fallbackLng||[],t),s=[],l=u=>{u&&(this.isSupportedCode(u)?s.push(u):this.logger.warn(`rejecting language code not found in supportedLngs: ${u}`))};return Se(t)&&(t.indexOf("-")>-1||t.indexOf("_")>-1)?(this.options.load!=="languageOnly"&&l(this.formatLanguageCode(t)),this.options.load!=="languageOnly"&&this.options.load!=="currentOnly"&&l(this.getScriptPartFromCode(t)),this.options.load!=="currentOnly"&&l(this.getLanguagePartFromCode(t))):Se(t)&&l(this.formatLanguageCode(t)),a.forEach(u=>{s.indexOf(u)<0&&l(this.formatLanguageCode(u))}),s}}const Fx={zero:0,one:1,two:2,few:3,many:4,other:5},qx={select:e=>e===1?"one":"other",resolvedOptions:()=>({pluralCategories:["one","other"]})};class RL{constructor(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.languageUtils=t,this.options=n,this.logger=mi.create("pluralResolver"),this.pluralRulesCache={}}addRule(t,n){this.rules[t]=n}clearCache(){this.pluralRulesCache={}}getRule(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const a=Xu(t==="dev"?"en":t),s=n.ordinal?"ordinal":"cardinal",l=JSON.stringify({cleanedCode:a,type:s});if(l in this.pluralRulesCache)return this.pluralRulesCache[l];let u;try{u=new Intl.PluralRules(a,{type:s})}catch{if(!Intl)return this.logger.error("No Intl support, please use an Intl polyfill!"),qx;if(!t.match(/-|_/))return qx;const d=this.languageUtils.getLanguagePartFromCode(t);u=this.getRule(d,n)}return this.pluralRulesCache[l]=u,u}needsPlural(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=this.getRule(t,n);return a||(a=this.getRule("dev",n)),(a==null?void 0:a.resolvedOptions().pluralCategories.length)>1}getPluralFormsOfKey(t,n){let a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};return this.getSuffixes(t,a).map(s=>`${n}${s}`)}getSuffixes(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=this.getRule(t,n);return a||(a=this.getRule("dev",n)),a?a.resolvedOptions().pluralCategories.sort((s,l)=>Fx[s]-Fx[l]).map(s=>`${this.options.prepend}${n.ordinal?`ordinal${this.options.prepend}`:""}${s}`):[]}getSuffix(t,n){let a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};const s=this.getRule(t,a);return s?`${this.options.prepend}${a.ordinal?`ordinal${this.options.prepend}`:""}${s.select(n)}`:(this.logger.warn(`no plural rule found for: ${t}`),this.getSuffix("dev",n,a))}}const Gx=function(e,t,n){let a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:".",s=arguments.length>4&&arguments[4]!==void 0?arguments[4]:!0,l=EL(e,t,n);return!l&&s&&Se(n)&&(l=Bm(e,n,a),l===void 0&&(l=Bm(t,n,a))),l},Ap=e=>e.replace(/\$/g,"$$$$");class LL{constructor(){var n;let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};this.logger=mi.create("interpolator"),this.options=t,this.format=((n=t==null?void 0:t.interpolation)==null?void 0:n.format)||(a=>a),this.init(t)}init(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};t.interpolation||(t.interpolation={escapeValue:!0});const{escape:n,escapeValue:a,useRawValueToEscape:s,prefix:l,prefixEscaped:u,suffix:f,suffixEscaped:d,formatSeparator:h,unescapeSuffix:m,unescapePrefix:g,nestingPrefix:v,nestingPrefixEscaped:x,nestingSuffix:w,nestingSuffixEscaped:k,nestingOptionsSeparator:T,maxReplaces:C,alwaysFormat:A}=t.interpolation;this.escape=n!==void 0?n:AL,this.escapeValue=a!==void 0?a:!0,this.useRawValueToEscape=s!==void 0?s:!1,this.prefix=l?as(l):u||"{{",this.suffix=f?as(f):d||"}}",this.formatSeparator=h||",",this.unescapePrefix=m?"":g||"-",this.unescapeSuffix=this.unescapePrefix?"":m||"",this.nestingPrefix=v?as(v):x||as("$t("),this.nestingSuffix=w?as(w):k||as(")"),this.nestingOptionsSeparator=T||",",this.maxReplaces=C||1e3,this.alwaysFormat=A!==void 0?A:!1,this.resetRegExp()}reset(){this.options&&this.init(this.options)}resetRegExp(){const t=(n,a)=>(n==null?void 0:n.source)===a?(n.lastIndex=0,n):new RegExp(a,"g");this.regexp=t(this.regexp,`${this.prefix}(.+?)${this.suffix}`),this.regexpUnescape=t(this.regexpUnescape,`${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),this.nestingRegexp=t(this.nestingRegexp,`${this.nestingPrefix}(.+?)${this.nestingSuffix}`)}interpolate(t,n,a,s){var x;let l,u,f;const d=this.options&&this.options.interpolation&&this.options.interpolation.defaultVariables||{},h=w=>{if(w.indexOf(this.formatSeparator)<0){const A=Gx(n,d,w,this.options.keySeparator,this.options.ignoreJSONStructure);return this.alwaysFormat?this.format(A,void 0,a,{...s,...n,interpolationkey:w}):A}const k=w.split(this.formatSeparator),T=k.shift().trim(),C=k.join(this.formatSeparator).trim();return this.format(Gx(n,d,T,this.options.keySeparator,this.options.ignoreJSONStructure),C,a,{...s,...n,interpolationkey:T})};this.resetRegExp();const m=(s==null?void 0:s.missingInterpolationHandler)||this.options.missingInterpolationHandler,g=((x=s==null?void 0:s.interpolation)==null?void 0:x.skipOnVariables)!==void 0?s.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables;return[{regex:this.regexpUnescape,safeValue:w=>Ap(w)},{regex:this.regexp,safeValue:w=>this.escapeValue?Ap(this.escape(w)):Ap(w)}].forEach(w=>{for(f=0;l=w.regex.exec(t);){const k=l[1].trim();if(u=h(k),u===void 0)if(typeof m=="function"){const C=m(t,l,s);u=Se(C)?C:""}else if(s&&Object.prototype.hasOwnProperty.call(s,k))u="";else if(g){u=l[0];continue}else this.logger.warn(`missed to pass in variable ${k} for interpolating ${t}`),u="";else!Se(u)&&!this.useRawValueToEscape&&(u=Vx(u));const T=w.safeValue(u);if(t=t.replace(l[0],T),g?(w.regex.lastIndex+=u.length,w.regex.lastIndex-=l[0].length):w.regex.lastIndex=0,f++,f>=this.maxReplaces)break}}),t}nest(t,n){let a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},s,l,u;const f=(d,h)=>{const m=this.nestingOptionsSeparator;if(d.indexOf(m)<0)return d;const g=d.split(new RegExp(`${m}[ ]*{`));let v=`{${g[1]}`;d=g[0],v=this.interpolate(v,u);const x=v.match(/'/g),w=v.match(/"/g);(((x==null?void 0:x.length)??0)%2===0&&!w||w.length%2!==0)&&(v=v.replace(/'/g,'"'));try{u=JSON.parse(v),h&&(u={...h,...u})}catch(k){return this.logger.warn(`failed parsing options string in nesting for key ${d}`,k),`${d}${m}${v}`}return u.defaultValue&&u.defaultValue.indexOf(this.prefix)>-1&&delete u.defaultValue,d};for(;s=this.nestingRegexp.exec(t);){let d=[];u={...a},u=u.replace&&!Se(u.replace)?u.replace:u,u.applyPostProcessor=!1,delete u.defaultValue;let h=!1;if(s[0].indexOf(this.formatSeparator)!==-1&&!/{.*}/.test(s[1])){const m=s[1].split(this.formatSeparator).map(g=>g.trim());s[1]=m.shift(),d=m,h=!0}if(l=n(f.call(this,s[1].trim(),u),u),l&&s[0]===t&&!Se(l))return l;Se(l)||(l=Vx(l)),l||(this.logger.warn(`missed to resolve ${s[1]} for nesting ${t}`),l=""),h&&(l=d.reduce((m,g)=>this.format(m,g,a.lng,{...a,interpolationkey:s[1].trim()}),l.trim())),t=t.replace(s[0],l),this.regexp.lastIndex=0}return t}}const DL=e=>{let t=e.toLowerCase().trim();const n={};if(e.indexOf("(")>-1){const a=e.split("(");t=a[0].toLowerCase().trim();const s=a[1].substring(0,a[1].length-1);t==="currency"&&s.indexOf(":")<0?n.currency||(n.currency=s.trim()):t==="relativetime"&&s.indexOf(":")<0?n.range||(n.range=s.trim()):s.split(";").forEach(u=>{if(u){const[f,...d]=u.split(":"),h=d.join(":").trim().replace(/^'+|'+$/g,""),m=f.trim();n[m]||(n[m]=h),h==="false"&&(n[m]=!1),h==="true"&&(n[m]=!0),isNaN(h)||(n[m]=parseInt(h,10))}})}return{formatName:t,formatOptions:n}},rs=e=>{const t={};return(n,a,s)=>{let l=s;s&&s.interpolationkey&&s.formatParams&&s.formatParams[s.interpolationkey]&&s[s.interpolationkey]&&(l={...l,[s.interpolationkey]:void 0});const u=a+JSON.stringify(l);let f=t[u];return f||(f=e(Xu(a),s),t[u]=f),f(n)}};class NL{constructor(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};this.logger=mi.create("formatter"),this.options=t,this.formats={number:rs((n,a)=>{const s=new Intl.NumberFormat(n,{...a});return l=>s.format(l)}),currency:rs((n,a)=>{const s=new Intl.NumberFormat(n,{...a,style:"currency"});return l=>s.format(l)}),datetime:rs((n,a)=>{const s=new Intl.DateTimeFormat(n,{...a});return l=>s.format(l)}),relativetime:rs((n,a)=>{const s=new Intl.RelativeTimeFormat(n,{...a});return l=>s.format(l,a.range||"day")}),list:rs((n,a)=>{const s=new Intl.ListFormat(n,{...a});return l=>s.format(l)})},this.init(t)}init(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{interpolation:{}};this.formatSeparator=n.interpolation.formatSeparator||","}add(t,n){this.formats[t.toLowerCase().trim()]=n}addCached(t,n){this.formats[t.toLowerCase().trim()]=rs(n)}format(t,n,a){let s=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};const l=n.split(this.formatSeparator);if(l.length>1&&l[0].indexOf("(")>1&&l[0].indexOf(")")<0&&l.find(f=>f.indexOf(")")>-1)){const f=l.findIndex(d=>d.indexOf(")")>-1);l[0]=[l[0],...l.splice(1,f)].join(this.formatSeparator)}return l.reduce((f,d)=>{var g;const{formatName:h,formatOptions:m}=DL(d);if(this.formats[h]){let v=f;try{const x=((g=s==null?void 0:s.formatParams)==null?void 0:g[s.interpolationkey])||{},w=x.locale||x.lng||s.locale||s.lng||a;v=this.formats[h](f,w,{...m,...s,...x})}catch(x){this.logger.warn(x)}return v}else this.logger.warn(`there was no format function for ${h}`);return f},t)}}const VL=(e,t)=>{e.pending[t]!==void 0&&(delete e.pending[t],e.pendingCount--)};class PL extends Md{constructor(t,n,a){var l,u;let s=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};super(),this.backend=t,this.store=n,this.services=a,this.languageUtils=a.languageUtils,this.options=s,this.logger=mi.create("backendConnector"),this.waitingReads=[],this.maxParallelReads=s.maxParallelReads||10,this.readingCalls=0,this.maxRetries=s.maxRetries>=0?s.maxRetries:5,this.retryTimeout=s.retryTimeout>=1?s.retryTimeout:350,this.state={},this.queue=[],(u=(l=this.backend)==null?void 0:l.init)==null||u.call(l,a,s.backend,s)}queueLoad(t,n,a,s){const l={},u={},f={},d={};return t.forEach(h=>{let m=!0;n.forEach(g=>{const v=`${h}|${g}`;!a.reload&&this.store.hasResourceBundle(h,g)?this.state[v]=2:this.state[v]<0||(this.state[v]===1?u[v]===void 0&&(u[v]=!0):(this.state[v]=1,m=!1,u[v]===void 0&&(u[v]=!0),l[v]===void 0&&(l[v]=!0),d[g]===void 0&&(d[g]=!0)))}),m||(f[h]=!0)}),(Object.keys(l).length||Object.keys(u).length)&&this.queue.push({pending:u,pendingCount:Object.keys(u).length,loaded:{},errors:[],callback:s}),{toLoad:Object.keys(l),pending:Object.keys(u),toLoadLanguages:Object.keys(f),toLoadNamespaces:Object.keys(d)}}loaded(t,n,a){const s=t.split("|"),l=s[0],u=s[1];n&&this.emit("failedLoading",l,u,n),!n&&a&&this.store.addResourceBundle(l,u,a,void 0,void 0,{skipCopy:!0}),this.state[t]=n?-1:2,n&&a&&(this.state[t]=0);const f={};this.queue.forEach(d=>{kL(d.loaded,[l],u),VL(d,t),n&&d.errors.push(n),d.pendingCount===0&&!d.done&&(Object.keys(d.loaded).forEach(h=>{f[h]||(f[h]={});const m=d.loaded[h];m.length&&m.forEach(g=>{f[h][g]===void 0&&(f[h][g]=!0)})}),d.done=!0,d.errors.length?d.callback(d.errors):d.callback())}),this.emit("loaded",f),this.queue=this.queue.filter(d=>!d.done)}read(t,n,a){let s=arguments.length>3&&arguments[3]!==void 0?arguments[3]:0,l=arguments.length>4&&arguments[4]!==void 0?arguments[4]:this.retryTimeout,u=arguments.length>5?arguments[5]:void 0;if(!t.length)return u(null,{});if(this.readingCalls>=this.maxParallelReads){this.waitingReads.push({lng:t,ns:n,fcName:a,tried:s,wait:l,callback:u});return}this.readingCalls++;const f=(h,m)=>{if(this.readingCalls--,this.waitingReads.length>0){const g=this.waitingReads.shift();this.read(g.lng,g.ns,g.fcName,g.tried,g.wait,g.callback)}if(h&&m&&s<this.maxRetries){setTimeout(()=>{this.read.call(this,t,n,a,s+1,l*2,u)},l);return}u(h,m)},d=this.backend[a].bind(this.backend);if(d.length===2){try{const h=d(t,n);h&&typeof h.then=="function"?h.then(m=>f(null,m)).catch(f):f(null,h)}catch(h){f(h)}return}return d(t,n,f)}prepareLoading(t,n){let a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},s=arguments.length>3?arguments[3]:void 0;if(!this.backend)return this.logger.warn("No backend was added via i18next.use. Will not load resources."),s&&s();Se(t)&&(t=this.languageUtils.toResolveHierarchy(t)),Se(n)&&(n=[n]);const l=this.queueLoad(t,n,a,s);if(!l.toLoad.length)return l.pending.length||s(),null;l.toLoad.forEach(u=>{this.loadOne(u)})}load(t,n,a){this.prepareLoading(t,n,{},a)}reload(t,n,a){this.prepareLoading(t,n,{reload:!0},a)}loadOne(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"";const a=t.split("|"),s=a[0],l=a[1];this.read(s,l,"read",void 0,void 0,(u,f)=>{u&&this.logger.warn(`${n}loading namespace ${l} for language ${s} failed`,u),!u&&f&&this.logger.log(`${n}loaded namespace ${l} for language ${s}`,f),this.loaded(t,u,f)})}saveMissing(t,n,a,s,l){var d,h,m,g,v;let u=arguments.length>5&&arguments[5]!==void 0?arguments[5]:{},f=arguments.length>6&&arguments[6]!==void 0?arguments[6]:()=>{};if((h=(d=this.services)==null?void 0:d.utils)!=null&&h.hasLoadedNamespace&&!((g=(m=this.services)==null?void 0:m.utils)!=null&&g.hasLoadedNamespace(n))){this.logger.warn(`did not save key "${a}" as the namespace "${n}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");return}if(!(a==null||a==="")){if((v=this.backend)!=null&&v.create){const x={...u,isUpdate:l},w=this.backend.create.bind(this.backend);if(w.length<6)try{let k;w.length===5?k=w(t,n,a,s,x):k=w(t,n,a,s),k&&typeof k.then=="function"?k.then(T=>f(null,T)).catch(f):f(null,k)}catch(k){f(k)}else w(t,n,a,s,f,x)}!t||!t[0]||this.store.addResource(t[0],n,a,s)}}}const Wx=()=>({debug:!1,initAsync:!0,ns:["translation"],defaultNS:["translation"],fallbackLng:["dev"],fallbackNS:!1,supportedLngs:!1,nonExplicitSupportedLngs:!1,load:"all",preload:!1,simplifyPluralSuffix:!0,keySeparator:".",nsSeparator:":",pluralSeparator:"_",contextSeparator:"_",partialBundledLanguages:!1,saveMissing:!1,updateMissing:!1,saveMissingTo:"fallback",saveMissingPlurals:!0,missingKeyHandler:!1,missingInterpolationHandler:!1,postProcess:!1,postProcessPassResolved:!1,returnNull:!1,returnEmptyString:!0,returnObjects:!1,joinArrays:!1,returnedObjectHandler:!1,parseMissingKeyHandler:!1,appendNamespaceToMissingKey:!1,appendNamespaceToCIMode:!1,overloadTranslationOptionHandler:e=>{let t={};if(typeof e[1]=="object"&&(t=e[1]),Se(e[1])&&(t.defaultValue=e[1]),Se(e[2])&&(t.tDescription=e[2]),typeof e[2]=="object"||typeof e[3]=="object"){const n=e[3]||e[2];Object.keys(n).forEach(a=>{t[a]=n[a]})}return t},interpolation:{escapeValue:!0,format:e=>e,prefix:"{{",suffix:"}}",formatSeparator:",",unescapePrefix:"-",nestingPrefix:"$t(",nestingSuffix:")",nestingOptionsSeparator:",",maxReplaces:1e3,skipOnVariables:!0}}),Kx=e=>{var t,n;return Se(e.ns)&&(e.ns=[e.ns]),Se(e.fallbackLng)&&(e.fallbackLng=[e.fallbackLng]),Se(e.fallbackNS)&&(e.fallbackNS=[e.fallbackNS]),((n=(t=e.supportedLngs)==null?void 0:t.indexOf)==null?void 0:n.call(t,"cimode"))<0&&(e.supportedLngs=e.supportedLngs.concat(["cimode"])),typeof e.initImmediate=="boolean"&&(e.initAsync=e.initImmediate),e},ou=()=>{},_L=e=>{Object.getOwnPropertyNames(Object.getPrototypeOf(e)).forEach(n=>{typeof e[n]=="function"&&(e[n]=e[n].bind(e))})};class El extends Md{constructor(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=arguments.length>1?arguments[1]:void 0;if(super(),this.options=Kx(t),this.services={},this.logger=mi,this.modules={external:[]},_L(this),n&&!this.isInitialized&&!t.isClone){if(!this.options.initAsync)return this.init(t,n),this;setTimeout(()=>{this.init(t,n)},0)}}init(){var t=this;let n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=arguments.length>1?arguments[1]:void 0;this.isInitializing=!0,typeof n=="function"&&(a=n,n={}),n.defaultNS==null&&n.ns&&(Se(n.ns)?n.defaultNS=n.ns:n.ns.indexOf("translation")<0&&(n.defaultNS=n.ns[0]));const s=Wx();this.options={...s,...this.options,...Kx(n)},this.options.interpolation={...s.interpolation,...this.options.interpolation},n.keySeparator!==void 0&&(this.options.userDefinedKeySeparator=n.keySeparator),n.nsSeparator!==void 0&&(this.options.userDefinedNsSeparator=n.nsSeparator);const l=m=>m?typeof m=="function"?new m:m:null;if(!this.options.isClone){this.modules.logger?mi.init(l(this.modules.logger),this.options):mi.init(null,this.options);let m;this.modules.formatter?m=this.modules.formatter:m=NL;const g=new Ux(this.options);this.store=new Ix(this.options.resources,this.options);const v=this.services;v.logger=mi,v.resourceStore=this.store,v.languageUtils=g,v.pluralResolver=new RL(g,{prepend:this.options.pluralSeparator,simplifyPluralSuffix:this.options.simplifyPluralSuffix}),m&&(!this.options.interpolation.format||this.options.interpolation.format===s.interpolation.format)&&(v.formatter=l(m),v.formatter.init(v,this.options),this.options.interpolation.format=v.formatter.format.bind(v.formatter)),v.interpolator=new LL(this.options),v.utils={hasLoadedNamespace:this.hasLoadedNamespace.bind(this)},v.backendConnector=new PL(l(this.modules.backend),v.resourceStore,v,this.options),v.backendConnector.on("*",function(x){for(var w=arguments.length,k=new Array(w>1?w-1:0),T=1;T<w;T++)k[T-1]=arguments[T];t.emit(x,...k)}),this.modules.languageDetector&&(v.languageDetector=l(this.modules.languageDetector),v.languageDetector.init&&v.languageDetector.init(v,this.options.detection,this.options)),this.modules.i18nFormat&&(v.i18nFormat=l(this.modules.i18nFormat),v.i18nFormat.init&&v.i18nFormat.init(this)),this.translator=new Qu(this.services,this.options),this.translator.on("*",function(x){for(var w=arguments.length,k=new Array(w>1?w-1:0),T=1;T<w;T++)k[T-1]=arguments[T];t.emit(x,...k)}),this.modules.external.forEach(x=>{x.init&&x.init(this)})}if(this.format=this.options.interpolation.format,a||(a=ou),this.options.fallbackLng&&!this.services.languageDetector&&!this.options.lng){const m=this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);m.length>0&&m[0]!=="dev"&&(this.options.lng=m[0])}!this.services.languageDetector&&!this.options.lng&&this.logger.warn("init: no languageDetector is used and no lng is defined"),["getResource","hasResourceBundle","getResourceBundle","getDataByLanguage"].forEach(m=>{this[m]=function(){return t.store[m](...arguments)}}),["addResource","addResources","addResourceBundle","removeResourceBundle"].forEach(m=>{this[m]=function(){return t.store[m](...arguments),t}});const d=Fo(),h=()=>{const m=(g,v)=>{this.isInitializing=!1,this.isInitialized&&!this.initializedStoreOnce&&this.logger.warn("init: i18next is already initialized. You should call init just once!"),this.isInitialized=!0,this.options.isClone||this.logger.log("initialized",this.options),this.emit("initialized",this.options),d.resolve(v),a(g,v)};if(this.languages&&!this.isInitialized)return m(null,this.t.bind(this));this.changeLanguage(this.options.lng,m)};return this.options.resources||!this.options.initAsync?h():setTimeout(h,0),d}loadResources(t){var l,u;let a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ou;const s=Se(t)?t:this.language;if(typeof t=="function"&&(a=t),!this.options.resources||this.options.partialBundledLanguages){if((s==null?void 0:s.toLowerCase())==="cimode"&&(!this.options.preload||this.options.preload.length===0))return a();const f=[],d=h=>{if(!h||h==="cimode")return;this.services.languageUtils.toResolveHierarchy(h).forEach(g=>{g!=="cimode"&&f.indexOf(g)<0&&f.push(g)})};s?d(s):this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(m=>d(m)),(u=(l=this.options.preload)==null?void 0:l.forEach)==null||u.call(l,h=>d(h)),this.services.backendConnector.load(f,this.options.ns,h=>{!h&&!this.resolvedLanguage&&this.language&&this.setResolvedLanguage(this.language),a(h)})}else a(null)}reloadResources(t,n,a){const s=Fo();return typeof t=="function"&&(a=t,t=void 0),typeof n=="function"&&(a=n,n=void 0),t||(t=this.languages),n||(n=this.options.ns),a||(a=ou),this.services.backendConnector.reload(t,n,l=>{s.resolve(),a(l)}),s}use(t){if(!t)throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");if(!t.type)throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");return t.type==="backend"&&(this.modules.backend=t),(t.type==="logger"||t.log&&t.warn&&t.error)&&(this.modules.logger=t),t.type==="languageDetector"&&(this.modules.languageDetector=t),t.type==="i18nFormat"&&(this.modules.i18nFormat=t),t.type==="postProcessor"&&Q3.addPostProcessor(t),t.type==="formatter"&&(this.modules.formatter=t),t.type==="3rdParty"&&this.modules.external.push(t),this}setResolvedLanguage(t){if(!(!t||!this.languages)&&!(["cimode","dev"].indexOf(t)>-1))for(let n=0;n<this.languages.length;n++){const a=this.languages[n];if(!(["cimode","dev"].indexOf(a)>-1)&&this.store.hasLanguageSomeTranslations(a)){this.resolvedLanguage=a;break}}}changeLanguage(t,n){var a=this;this.isLanguageChangingTo=t;const s=Fo();this.emit("languageChanging",t);const l=d=>{this.language=d,this.languages=this.services.languageUtils.toResolveHierarchy(d),this.resolvedLanguage=void 0,this.setResolvedLanguage(d)},u=(d,h)=>{h?(l(h),this.translator.changeLanguage(h),this.isLanguageChangingTo=void 0,this.emit("languageChanged",h),this.logger.log("languageChanged",h)):this.isLanguageChangingTo=void 0,s.resolve(function(){return a.t(...arguments)}),n&&n(d,function(){return a.t(...arguments)})},f=d=>{var m,g;!t&&!d&&this.services.languageDetector&&(d=[]);const h=Se(d)?d:this.services.languageUtils.getBestMatchFromCodes(d);h&&(this.language||l(h),this.translator.language||this.translator.changeLanguage(h),(g=(m=this.services.languageDetector)==null?void 0:m.cacheUserLanguage)==null||g.call(m,h)),this.loadResources(h,v=>{u(v,h)})};return!t&&this.services.languageDetector&&!this.services.languageDetector.async?f(this.services.languageDetector.detect()):!t&&this.services.languageDetector&&this.services.languageDetector.async?this.services.languageDetector.detect.length===0?this.services.languageDetector.detect().then(f):this.services.languageDetector.detect(f):f(t),s}getFixedT(t,n,a){var s=this;const l=function(u,f){let d;if(typeof f!="object"){for(var h=arguments.length,m=new Array(h>2?h-2:0),g=2;g<h;g++)m[g-2]=arguments[g];d=s.options.overloadTranslationOptionHandler([u,f].concat(m))}else d={...f};d.lng=d.lng||l.lng,d.lngs=d.lngs||l.lngs,d.ns=d.ns||l.ns,d.keyPrefix!==""&&(d.keyPrefix=d.keyPrefix||a||l.keyPrefix);const v=s.options.keySeparator||".";let x;return d.keyPrefix&&Array.isArray(u)?x=u.map(w=>`${d.keyPrefix}${v}${w}`):x=d.keyPrefix?`${d.keyPrefix}${v}${u}`:u,s.t(x,d)};return Se(t)?l.lng=t:l.lngs=t,l.ns=n,l.keyPrefix=a,l}t(){var s;for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return(s=this.translator)==null?void 0:s.translate(...n)}exists(){var s;for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return(s=this.translator)==null?void 0:s.exists(...n)}setDefaultNamespace(t){this.options.defaultNS=t}hasLoadedNamespace(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(!this.isInitialized)return this.logger.warn("hasLoadedNamespace: i18next was not initialized",this.languages),!1;if(!this.languages||!this.languages.length)return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty",this.languages),!1;const a=n.lng||this.resolvedLanguage||this.languages[0],s=this.options?this.options.fallbackLng:!1,l=this.languages[this.languages.length-1];if(a.toLowerCase()==="cimode")return!0;const u=(f,d)=>{const h=this.services.backendConnector.state[`${f}|${d}`];return h===-1||h===0||h===2};if(n.precheck){const f=n.precheck(this,u);if(f!==void 0)return f}return!!(this.hasResourceBundle(a,t)||!this.services.backendConnector.backend||this.options.resources&&!this.options.partialBundledLanguages||u(a,t)&&(!s||u(l,t)))}loadNamespaces(t,n){const a=Fo();return this.options.ns?(Se(t)&&(t=[t]),t.forEach(s=>{this.options.ns.indexOf(s)<0&&this.options.ns.push(s)}),this.loadResources(s=>{a.resolve(),n&&n(s)}),a):(n&&n(),Promise.resolve())}loadLanguages(t,n){const a=Fo();Se(t)&&(t=[t]);const s=this.options.preload||[],l=t.filter(u=>s.indexOf(u)<0&&this.services.languageUtils.isSupportedCode(u));return l.length?(this.options.preload=s.concat(l),this.loadResources(u=>{a.resolve(),n&&n(u)}),a):(n&&n(),Promise.resolve())}dir(t){var s,l;if(t||(t=this.resolvedLanguage||(((s=this.languages)==null?void 0:s.length)>0?this.languages[0]:this.language)),!t)return"rtl";const n=["ar","shu","sqr","ssh","xaa","yhd","yud","aao","abh","abv","acm","acq","acw","acx","acy","adf","ads","aeb","aec","afb","ajp","apc","apd","arb","arq","ars","ary","arz","auz","avl","ayh","ayl","ayn","ayp","bbz","pga","he","iw","ps","pbt","pbu","pst","prp","prd","ug","ur","ydd","yds","yih","ji","yi","hbo","men","xmn","fa","jpr","peo","pes","prs","dv","sam","ckb"],a=((l=this.services)==null?void 0:l.languageUtils)||new Ux(Wx());return n.indexOf(a.getLanguagePartFromCode(t))>-1||t.toLowerCase().indexOf("-arab")>1?"rtl":"ltr"}static createInstance(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=arguments.length>1?arguments[1]:void 0;return new El(t,n)}cloneInstance(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ou;const a=t.forkResourceStore;a&&delete t.forkResourceStore;const s={...this.options,...t,isClone:!0},l=new El(s);if((t.debug!==void 0||t.prefix!==void 0)&&(l.logger=l.logger.clone(t)),["store","services","language"].forEach(f=>{l[f]=this[f]}),l.services={...this.services},l.services.utils={hasLoadedNamespace:l.hasLoadedNamespace.bind(l)},a){const f=Object.keys(this.store.data).reduce((d,h)=>(d[h]={...this.store.data[h]},Object.keys(d[h]).reduce((m,g)=>(m[g]={...d[h][g]},m),{})),{});l.store=new Ix(f,s),l.services.resourceStore=l.store}return l.translator=new Qu(l.services,s),l.translator.on("*",function(f){for(var d=arguments.length,h=new Array(d>1?d-1:0),m=1;m<d;m++)h[m-1]=arguments[m];l.emit(f,...h)}),l.init(s,n),l.translator.options=s,l.translator.backendConnector.services.utils={hasLoadedNamespace:l.hasLoadedNamespace.bind(l)},l}toJSON(){return{options:this.options,store:this.store,language:this.language,languages:this.languages,resolvedLanguage:this.resolvedLanguage}}}const Pt=El.createInstance();Pt.createInstance=El.createInstance;Pt.createInstance;Pt.dir;Pt.init;Pt.loadResources;Pt.reloadResources;Pt.use;Pt.changeLanguage;Pt.getFixedT;Pt.t;Pt.exists;Pt.setDefaultNamespace;Pt.hasLoadedNamespace;Pt.loadNamespaces;Pt.loadLanguages;function BL(e,t){var n=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=IL(e))||t){n&&(e=n);var a=0,s=function(){};return{s,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(h){throw h},f:s}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var l,u=!0,f=!1;return{s:function(){n=n.call(e)},n:function(){var h=n.next();return u=h.done,h},e:function(h){f=!0,l=h},f:function(){try{u||n.return==null||n.return()}finally{if(f)throw l}}}}function IL(e,t){if(e){if(typeof e=="string")return Yx(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Yx(e,t):void 0}}function Yx(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function Im(e){"@babel/helpers - typeof";return Im=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Im(e)}var J3=["__proto__","constructor","prototype"];function ew(e){return!(typeof e!="string"||e.length===0||e.length>128||J3.indexOf(e)>-1||e.indexOf("..")>-1||e.indexOf("\\")>-1||/[?#%\s@]/.test(e)||/[\x00-\x1F\x7F]/.test(e))}function tw(e){return!(!ew(e)||e.indexOf("/")>-1)}function $L(e){return ew(e)}var HL={lng:tw,ns:$L};function lu(e){return typeof e!="string"?e:e.replace(/[\r\n\x00-\x1F\x7F]/g," ")}function UL(e){if(typeof e!="string"||e.length===0)return e;try{var t=new URL(e);return t.username||t.password?(t.username="",t.password="",t.toString()):e}catch{return e.replace(/(\/\/)[^/@\s]+@/g,"$1")}}function nw(){return typeof XMLHttpRequest=="function"||(typeof XMLHttpRequest>"u"?"undefined":Im(XMLHttpRequest))==="object"}function FL(e){return!!e&&typeof e.then=="function"}function qL(e){return FL(e)?e:Promise.resolve(e)}var GL=/\{\{(.+?)\}\}/g;function Xx(e,t){var n=!1,a=e.replace(GL,function(s,l){var u=l.trim();if(J3.indexOf(u)>-1)return s;var f=t[u];if(f==null)return s;var d=HL[u]||tw,h=String(f).split("+"),m=BL(h),g;try{for(m.s();!(g=m.n()).done;){var v=g.value;if(!d(v))return n=!0,s}}catch(x){m.e(x)}finally{m.f()}return h.join("+")});return n?null:a}function Zx(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(s){return Object.getOwnPropertyDescriptor(e,s).enumerable})),n.push.apply(n,a)}return n}function Qx(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Zx(Object(n),!0).forEach(function(a){WL(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Zx(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function WL(e,t,n){return(t=KL(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function KL(e){var t=YL(e,"string");return mr(t)=="symbol"?t:t+""}function YL(e,t){if(mr(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(mr(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function mr(e){"@babel/helpers - typeof";return mr=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},mr(e)}var za=typeof fetch=="function"?fetch:void 0;typeof global<"u"&&global.fetch?za=global.fetch:typeof window<"u"&&window.fetch&&(za=window.fetch);var Tl;nw()&&(typeof global<"u"&&global.XMLHttpRequest?Tl=global.XMLHttpRequest:typeof window<"u"&&window.XMLHttpRequest&&(Tl=window.XMLHttpRequest));var Ju;typeof ActiveXObject=="function"&&(typeof global<"u"&&global.ActiveXObject?Ju=global.ActiveXObject:typeof window<"u"&&window.ActiveXObject&&(Ju=window.ActiveXObject));typeof za!="function"&&(za=void 0);if(!za&&!Tl&&!Ju)try{gt(()=>import("./DblrHrOs.js").then(e=>e.b),[]).then(function(e){za=e.default}).catch(function(){})}catch{}var iw=["__proto__","constructor","prototype"],$m=function(t,n){if(n&&mr(n)==="object"){for(var a="",s=0,l=Object.keys(n);s<l.length;s++){var u=l[s];iw.indexOf(u)>-1||(a+="&"+encodeURIComponent(u)+"="+encodeURIComponent(n[u]))}if(!a)return t;t=t+(t.indexOf("?")!==-1?"&":"?")+a.slice(1)}return t},Jx=function(t,n,a,s){var l=function(d){if(!d.ok)return a(d.statusText||"Error",{status:d.status});d.text().then(function(h){a(null,{status:d.status,data:h})}).catch(a)};if(s){var u=s(t,n);if(u instanceof Promise){u.then(l).catch(a);return}}typeof fetch=="function"?fetch(t,n).then(l).catch(a):za(t,n).then(l).catch(a)},XL=function(t,n,a,s){t.queryStringParams&&(n=$m(n,t.queryStringParams));var l=Qx({},typeof t.customHeaders=="function"?t.customHeaders():t.customHeaders);typeof window>"u"&&typeof global<"u"&&typeof global.process<"u"&&global.process.versions&&global.process.versions.node&&(l["User-Agent"]="i18next-http-backend (node/".concat(global.process.version,"; ").concat(global.process.platform," ").concat(global.process.arch,")")),a&&(l["Content-Type"]="application/json");var u=typeof t.requestOptions=="function"?t.requestOptions(a):t.requestOptions,f=Qx({method:a?"POST":"GET",body:a?t.stringify(a):void 0,headers:l},t._omitFetchOptions?{}:u),d=typeof t.alternateFetch=="function"&&t.alternateFetch.length>=1?t.alternateFetch:void 0;try{Jx(n,f,s,d)}catch(h){if(!u||Object.keys(u).length===0||!h.message||h.message.indexOf("not implemented")<0)return s(h);try{Object.keys(u).forEach(function(m){delete f[m]}),Jx(n,f,s,d),t._omitFetchOptions=!0}catch(m){s(m)}}},ZL=function(t,n,a,s){a&&mr(a)==="object"&&(a=$m("",a).slice(1)),t.queryStringParams&&(n=$m(n,t.queryStringParams));try{var l=Tl?new Tl:new Ju("MSXML2.XMLHTTP.3.0");l.open(a?"POST":"GET",n,1),t.crossDomain||l.setRequestHeader("X-Requested-With","XMLHttpRequest"),l.withCredentials=!!t.withCredentials,a&&l.setRequestHeader("Content-Type","application/x-www-form-urlencoded"),l.overrideMimeType&&l.overrideMimeType("application/json");var u=t.customHeaders;if(u=typeof u=="function"?u():u,u)for(var f=0,d=Object.keys(u);f<d.length;f++){var h=d[f];iw.indexOf(h)>-1||l.setRequestHeader(h,u[h])}l.onreadystatechange=function(){l.readyState>3&&s(l.status>=400?l.statusText:null,{status:l.status,data:l.responseText})},l.send(a)}catch(m){console&&console.log(m)}},QL=function(t,n,a,s){if(typeof a=="function"&&(s=a,a=void 0),s=s||function(){},za&&n.indexOf("file:")!==0)return XL(t,n,a,s);if(nw()||typeof ActiveXObject=="function")return ZL(t,n,a,s);s(new Error("No fetch and no xhr implementation found!"))};function js(e){"@babel/helpers - typeof";return js=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},js(e)}function e4(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(s){return Object.getOwnPropertyDescriptor(e,s).enumerable})),n.push.apply(n,a)}return n}function Cp(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?e4(Object(n),!0).forEach(function(a){aw(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):e4(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function JL(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function eD(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,rw(a.key),a)}}function tD(e,t,n){return t&&eD(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function aw(e,t,n){return(t=rw(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function rw(e){var t=nD(e,"string");return js(t)=="symbol"?t:t+""}function nD(e,t){if(js(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(js(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}var iD=function(){return{loadPath:"/locales/{{lng}}/{{ns}}.json",addPath:"/locales/add/{{lng}}/{{ns}}",parse:function(n){return JSON.parse(n)},stringify:JSON.stringify,parsePayload:function(n,a,s){return aw({},a,s||"")},parseLoadPayload:function(n,a){},request:QL,reloadInterval:typeof window<"u"?!1:3600*1e3,customHeaders:{},queryStringParams:{},crossDomain:!1,withCredentials:!1,overrideMimeType:!1,requestOptions:{mode:"cors",credentials:"same-origin",cache:"default"}}},sw=function(){function e(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};JL(this,e),this.services=t,this.options=n,this.allOptions=a,this.type="backend",this.init(t,n,a)}return tD(e,[{key:"init",value:function(n){var a=this,s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},l=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.services=n,this.options=Cp(Cp(Cp({},iD()),this.options||{}),s),this.allOptions=l,this.services&&this.options.reloadInterval){var u=setInterval(function(){return a.reload()},this.options.reloadInterval);js(u)==="object"&&typeof u.unref=="function"&&u.unref()}}},{key:"readMulti",value:function(n,a,s){this._readAny(n,n,a,a,s)}},{key:"read",value:function(n,a,s){this._readAny([n],n,[a],a,s)}},{key:"_readAny",value:function(n,a,s,l,u){var f=this,d=this.options.loadPath;typeof this.options.loadPath=="function"&&(d=this.options.loadPath(n,s)),d=qL(d),d.then(function(h){if(!h)return u(null,{});var m=Xx(h,{lng:n.join("+"),ns:s.join("+")});if(m==null){var g=n.map(lu).join(", "),v=s.map(lu).join(", ");return u(new Error("i18next-http-backend: unsafe lng/ns value — refusing to build request URL for languages=["+g+"] namespaces=["+v+"]"),!1)}f.loadUrl(m,u,a,l)})}},{key:"loadUrl",value:function(n,a,s,l){var u=this,f=typeof s=="string"?[s]:s,d=typeof l=="string"?[l]:l,h=this.options.parseLoadPayload(f,d),m=lu(UL(n));this.options.request(this.options,n,h,function(g,v){if(v&&(v.status>=500&&v.status<600||!v.status))return a("failed loading "+m+"; status code: "+v.status,!0);if(v&&v.status>=400&&v.status<500)return a("failed loading "+m+"; status code: "+v.status,!1);if(!v&&g&&g.message){var x=g.message.toLowerCase(),w=["failed","fetch","network","load"].find(function(C){return x.indexOf(C)>-1});if(w)return a("failed loading "+m+": "+lu(g.message),!0)}if(g)return a(g,!1);var k,T;try{typeof v.data=="string"?k=u.options.parse(v.data,s,l):k=v.data}catch{T="failed parsing "+m+" to json"}if(T)return a(T,!1);a(null,k)})}},{key:"create",value:function(n,a,s,l,u){var f=this;if(this.options.addPath){typeof n=="string"&&(n=[n]);var d=this.options.parsePayload(a,s,l),h=0,m=[],g=[];n.forEach(function(v){var x=f.options.addPath;typeof f.options.addPath=="function"&&(x=f.options.addPath(v,a));var w=Xx(x,{lng:v,ns:a});if(w==null){h+=1,u&&h===n.length&&u(m,g);return}f.options.request(f.options,w,d,function(k,T){h+=1,m.push(k),g.push(T),h===n.length&&typeof u=="function"&&u(m,g)})})}}},{key:"reload",value:function(){var n=this,a=this.services,s=a.backendConnector,l=a.languageUtils,u=a.logger,f=s.language;if(!(f&&f.toLowerCase()==="cimode")){var d=[],h=function(g){var v=l.toResolveHierarchy(g);v.forEach(function(x){d.indexOf(x)<0&&d.push(x)})};h(f),this.allOptions.preload&&this.allOptions.preload.forEach(function(m){return h(m)}),d.forEach(function(m){n.allOptions.ns.forEach(function(g){s.read(m,g,"read",null,null,function(v,x){v&&u.warn("loading namespace ".concat(g," for language ").concat(m," failed"),v),!v&&x&&u.log("loaded namespace ".concat(g," for language ").concat(m),x),s.loaded("".concat(m,"|").concat(g),v,x)})})})}}}])}();sw.type="backend";const{slice:aD,forEach:rD}=[];function sD(e){return rD.call(aD.call(arguments,1),t=>{if(t)for(const n in t)e[n]===void 0&&(e[n]=t[n])}),e}function oD(e){return typeof e!="string"?!1:[/<\s*script.*?>/i,/<\s*\/\s*script\s*>/i,/<\s*img.*?on\w+\s*=/i,/<\s*\w+\s*on\w+\s*=.*?>/i,/javascript\s*:/i,/vbscript\s*:/i,/expression\s*\(/i,/eval\s*\(/i,/alert\s*\(/i,/document\.cookie/i,/document\.write\s*\(/i,/window\.location/i,/innerHTML/i].some(n=>n.test(e))}const t4=/^[\u0009\u0020-\u007e\u0080-\u00ff]+$/,lD=function(e,t){const a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{path:"/"},s=encodeURIComponent(t);let l=`${e}=${s}`;if(a.maxAge>0){const u=a.maxAge-0;if(Number.isNaN(u))throw new Error("maxAge should be a Number");l+=`; Max-Age=${Math.floor(u)}`}if(a.domain){if(!t4.test(a.domain))throw new TypeError("option domain is invalid");l+=`; Domain=${a.domain}`}if(a.path){if(!t4.test(a.path))throw new TypeError("option path is invalid");l+=`; Path=${a.path}`}if(a.expires){if(typeof a.expires.toUTCString!="function")throw new TypeError("option expires is invalid");l+=`; Expires=${a.expires.toUTCString()}`}if(a.httpOnly&&(l+="; HttpOnly"),a.secure&&(l+="; Secure"),a.sameSite)switch(typeof a.sameSite=="string"?a.sameSite.toLowerCase():a.sameSite){case!0:l+="; SameSite=Strict";break;case"lax":l+="; SameSite=Lax";break;case"strict":l+="; SameSite=Strict";break;case"none":l+="; SameSite=None";break;default:throw new TypeError("option sameSite is invalid")}return a.partitioned&&(l+="; Partitioned"),l},n4={create(e,t,n,a){let s=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{path:"/",sameSite:"strict"};n&&(s.expires=new Date,s.expires.setTime(s.expires.getTime()+n*60*1e3)),a&&(s.domain=a),document.cookie=lD(e,t,s)},read(e){const t=`${e}=`,n=document.cookie.split(";");for(let a=0;a<n.length;a++){let s=n[a];for(;s.charAt(0)===" ";)s=s.substring(1,s.length);if(s.indexOf(t)===0)return s.substring(t.length,s.length)}return null},remove(e,t){this.create(e,"",-1,t)}};var cD={name:"cookie",lookup(e){let{lookupCookie:t}=e;if(t&&typeof document<"u")return n4.read(t)||void 0},cacheUserLanguage(e,t){let{lookupCookie:n,cookieMinutes:a,cookieDomain:s,cookieOptions:l}=t;n&&typeof document<"u"&&n4.create(n,e,a,s,l)}},uD={name:"querystring",lookup(e){var a;let{lookupQuerystring:t}=e,n;if(typeof window<"u"){let{search:s}=window.location;!window.location.search&&((a=window.location.hash)==null?void 0:a.indexOf("?"))>-1&&(s=window.location.hash.substring(window.location.hash.indexOf("?")));const u=s.substring(1).split("&");for(let f=0;f<u.length;f++){const d=u[f].indexOf("=");d>0&&u[f].substring(0,d)===t&&(n=u[f].substring(d+1))}}return n}},dD={name:"hash",lookup(e){var s;let{lookupHash:t,lookupFromHashIndex:n}=e,a;if(typeof window<"u"){const{hash:l}=window.location;if(l&&l.length>2){const u=l.substring(1);if(t){const f=u.split("&");for(let d=0;d<f.length;d++){const h=f[d].indexOf("=");h>0&&f[d].substring(0,h)===t&&(a=f[d].substring(h+1))}}if(a)return a;if(!a&&n>-1){const f=l.match(/\/([a-zA-Z-]*)/g);return Array.isArray(f)?(s=f[typeof n=="number"?n:0])==null?void 0:s.replace("/",""):void 0}}}return a}};let ss=null;const i4=()=>{if(ss!==null)return ss;try{if(ss=typeof window<"u"&&window.localStorage!==null,!ss)return!1;const e="i18next.translate.boo";window.localStorage.setItem(e,"foo"),window.localStorage.removeItem(e)}catch{ss=!1}return ss};var fD={name:"localStorage",lookup(e){let{lookupLocalStorage:t}=e;if(t&&i4())return window.localStorage.getItem(t)||void 0},cacheUserLanguage(e,t){let{lookupLocalStorage:n}=t;n&&i4()&&window.localStorage.setItem(n,e)}};let os=null;const a4=()=>{if(os!==null)return os;try{if(os=typeof window<"u"&&window.sessionStorage!==null,!os)return!1;const e="i18next.translate.boo";window.sessionStorage.setItem(e,"foo"),window.sessionStorage.removeItem(e)}catch{os=!1}return os};var hD={name:"sessionStorage",lookup(e){let{lookupSessionStorage:t}=e;if(t&&a4())return window.sessionStorage.getItem(t)||void 0},cacheUserLanguage(e,t){let{lookupSessionStorage:n}=t;n&&a4()&&window.sessionStorage.setItem(n,e)}},pD={name:"navigator",lookup(e){const t=[];if(typeof navigator<"u"){const{languages:n,userLanguage:a,language:s}=navigator;if(n)for(let l=0;l<n.length;l++)t.push(n[l]);a&&t.push(a),s&&t.push(s)}return t.length>0?t:void 0}},mD={name:"htmlTag",lookup(e){let{htmlTag:t}=e,n;const a=t||(typeof document<"u"?document.documentElement:null);return a&&typeof a.getAttribute=="function"&&(n=a.getAttribute("lang")),n}},gD={name:"path",lookup(e){var s;let{lookupFromPathIndex:t}=e;if(typeof window>"u")return;const n=window.location.pathname.match(/\/([a-zA-Z-]*)/g);return Array.isArray(n)?(s=n[typeof t=="number"?t:0])==null?void 0:s.replace("/",""):void 0}},bD={name:"subdomain",lookup(e){var s,l;let{lookupFromSubdomainIndex:t}=e;const n=typeof t=="number"?t+1:1,a=typeof window<"u"&&((l=(s=window.location)==null?void 0:s.hostname)==null?void 0:l.match(/^(\w{2,5})\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i));if(a)return a[n]}};let ow=!1;try{document.cookie,ow=!0}catch{}const lw=["querystring","cookie","localStorage","sessionStorage","navigator","htmlTag"];ow||lw.splice(1,1);const yD=()=>({order:lw,lookupQuerystring:"lng",lookupCookie:"i18next",lookupLocalStorage:"i18nextLng",lookupSessionStorage:"i18nextLng",caches:["localStorage"],excludeCacheFor:["cimode"],convertDetectedLanguage:e=>e});class cw{constructor(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.type="languageDetector",this.detectors={},this.init(t,n)}init(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{languageUtils:{}},n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};this.services=t,this.options=sD(n,this.options||{},yD()),typeof this.options.convertDetectedLanguage=="string"&&this.options.convertDetectedLanguage.indexOf("15897")>-1&&(this.options.convertDetectedLanguage=s=>s.replace("-","_")),this.options.lookupFromUrlIndex&&(this.options.lookupFromPathIndex=this.options.lookupFromUrlIndex),this.i18nOptions=a,this.addDetector(cD),this.addDetector(uD),this.addDetector(fD),this.addDetector(hD),this.addDetector(pD),this.addDetector(mD),this.addDetector(gD),this.addDetector(bD),this.addDetector(dD)}addDetector(t){return this.detectors[t.name]=t,this}detect(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:this.options.order,n=[];return t.forEach(a=>{if(this.detectors[a]){let s=this.detectors[a].lookup(this.options);s&&typeof s=="string"&&(s=[s]),s&&(n=n.concat(s))}}),n=n.filter(a=>a!=null&&!oD(a)).map(a=>this.options.convertDetectedLanguage(a)),this.services&&this.services.languageUtils&&this.services.languageUtils.getBestMatchFromCodes?n:n.length>0?n[0]:null}cacheUserLanguage(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.options.caches;n&&(this.options.excludeCacheFor&&this.options.excludeCacheFor.indexOf(t)>-1||n.forEach(a=>{this.detectors[a]&&this.detectors[a].cacheUserLanguage(t,this.options)}))}}cw.type="languageDetector";const vD={de:{title:"Vielen Dank für Ihre Anfrage!",confirmed:"Ihre Nachricht ist erfolgreich bei uns eingegangen. Wir melden uns so bald wie möglich bei Ihnen.",subtitle:"Ihre Idee ist der erste Schritt. Wir kümmern uns um den nächsten.",directTitle:"Wie können wir Ihnen helfen?",direct:"Diese Seite bestätigt eine Anfrage nur direkt nach einer erfolgreichen Übermittlung.",directSubtitle:"Entdecken Sie unsere Leistungen oder starten Sie auf der Homepage.",home:"Zur Startseite",services:"Unsere Leistungen entdecken"},en:{title:"Thank you for your enquiry!",confirmed:"Your message has reached us successfully. We will get back to you as soon as possible.",subtitle:"Your idea is the first step. We will take care of the next one.",directTitle:"How can we help you?",direct:"This page confirms an enquiry only immediately after a successful submission.",directSubtitle:"Explore our services or return to the homepage.",home:"Back to homepage",services:"Explore our services"},uk:{title:"Дякуємо за ваш запит!",confirmed:"Ми успішно отримали ваше повідомлення та зв’яжемося з вами якомога швидше.",subtitle:"Ваша ідея — перший крок. Наступний ми беремо на себе.",directTitle:"Чим ми можемо вам допомогти?",direct:"Ця сторінка підтверджує запит лише одразу після його успішного надсилання.",directSubtitle:"Перегляньте наші послуги або поверніться на головну сторінку.",home:"На головну",services:"Переглянути послуги"},tr:{title:"Talebiniz için teşekkür ederiz!",confirmed:"Mesajınız bize başarıyla ulaştı. En kısa sürede sizinle iletişime geçeceğiz.",subtitle:"Fikriniz ilk adım. Bir sonraki adımı biz üstleniyoruz.",directTitle:"Size nasıl yardımcı olabiliriz?",direct:"Bu sayfa bir talebi yalnızca başarılı gönderimin hemen ardından onaylar.",directSubtitle:"Hizmetlerimizi keşfedin veya ana sayfaya dönün.",home:"Ana sayfaya dön",services:"Hizmetlerimizi keşfet"},ar:{title:"شكرًا لاستفسارك!",confirmed:"وصلتنا رسالتك بنجاح. سنتواصل معك في أقرب وقت ممكن.",subtitle:"فكرتك هي الخطوة الأولى، ونحن نتولى الخطوة التالية.",directTitle:"كيف يمكننا مساعدتك؟",direct:"تؤكد هذه الصفحة الطلب فقط بعد إرساله بنجاح مباشرةً.",directSubtitle:"اكتشف خدماتنا أو عُد إلى الصفحة الرئيسية.",home:"العودة إلى الرئيسية",services:"اكتشف خدماتنا"},pl:{title:"Dziękujemy za zapytanie!",confirmed:"Twoja wiadomość dotarła do nas pomyślnie. Skontaktujemy się z Tobą najszybciej, jak to możliwe.",subtitle:"Twój pomysł to pierwszy krok. My zajmiemy się następnym.",directTitle:"Jak możemy Ci pomóc?",direct:"Ta strona potwierdza zapytanie wyłącznie bezpośrednio po jego pomyślnym wysłaniu.",directSubtitle:"Poznaj nasze usługi lub wróć na stronę główną.",home:"Do strony głównej",services:"Poznaj nasze usługi"},ku:{title:"Spas ji bo daxwaza we!",confirmed:"Peyama we bi serkeftî gihîşt me. Em ê di demeke herî kurt de bi we re têkilî daynin.",subtitle:"Ramana we gava yekem e. Em ê gava din bi rê ve bibin.",directTitle:"Em çawa dikarin alîkariya we bikin?",direct:"Ev rûpel tenê piştî şandina serkeftî daxwazekê piştrast dike.",directSubtitle:"Xizmetên me bibînin an vegerin rûpela sereke.",home:"Vegere rûpela sereke",services:"Xizmetên me bibîne"},fa:{title:"از درخواست شما سپاسگزاریم!",confirmed:"پیام شما با موفقیت به دست ما رسید. در سریع‌ترین زمان ممکن با شما تماس می‌گیریم.",subtitle:"ایده شما گام نخست است؛ گام بعدی را ما برمی‌داریم.",directTitle:"چگونه می‌توانیم به شما کمک کنیم؟",direct:"این صفحه فقط بلافاصله پس از ارسال موفق، درخواست را تأیید می‌کند.",directSubtitle:"خدمات ما را ببینید یا به صفحه اصلی بازگردید.",home:"بازگشت به صفحه اصلی",services:"مشاهده خدمات ما"},it:{title:"Grazie per la sua richiesta!",confirmed:"Il suo messaggio ci è stato recapitato correttamente. La ricontatteremo al più presto.",subtitle:"La sua idea è il primo passo. Al prossimo pensiamo noi.",directTitle:"Come possiamo aiutarla?",direct:"Questa pagina conferma una richiesta solo subito dopo un invio riuscito.",directSubtitle:"Scopra i nostri servizi o torni alla homepage.",home:"Torna alla homepage",services:"Scopri i nostri servizi"},es:{title:"¡Gracias por su consulta!",confirmed:"Hemos recibido correctamente su mensaje. Nos pondremos en contacto con usted lo antes posible.",subtitle:"Su idea es el primer paso. Nosotros nos ocupamos del siguiente.",directTitle:"¿Cómo podemos ayudarle?",direct:"Esta página solo confirma una solicitud inmediatamente después de un envío correcto.",directSubtitle:"Descubra nuestros servicios o vuelva a la página de inicio.",home:"Volver al inicio",services:"Descubrir nuestros servicios"},el:{title:"Σας ευχαριστούμε για το αίτημά σας!",confirmed:"Το μήνυμά σας έφτασε με επιτυχία. Θα επικοινωνήσουμε μαζί σας το συντομότερο δυνατό.",subtitle:"Η ιδέα σας είναι το πρώτο βήμα. Εμείς αναλαμβάνουμε το επόμενο.",directTitle:"Πώς μπορούμε να σας βοηθήσουμε;",direct:"Αυτή η σελίδα επιβεβαιώνει ένα αίτημα μόνο αμέσως μετά την επιτυχή αποστολή του.",directSubtitle:"Ανακαλύψτε τις υπηρεσίες μας ή επιστρέψτε στην αρχική σελίδα.",home:"Στην αρχική σελίδα",services:"Δείτε τις υπηρεσίες μας"},ro:{title:"Vă mulțumim pentru solicitare!",confirmed:"Mesajul dumneavoastră a ajuns cu succes la noi. Vă vom contacta cât mai curând posibil.",subtitle:"Ideea dumneavoastră este primul pas. Noi ne ocupăm de următorul.",directTitle:"Cum vă putem ajuta?",direct:"Această pagină confirmă o solicitare doar imediat după trimiterea cu succes.",directSubtitle:"Descoperiți serviciile noastre sau reveniți la pagina principală.",home:"La pagina principală",services:"Descoperiți serviciile"},bg:{title:"Благодарим ви за запитването!",confirmed:"Съобщението ви беше получено успешно. Ще се свържем с вас възможно най-скоро.",subtitle:"Вашата идея е първата стъпка. Ние ще се погрижим за следващата.",directTitle:"Как можем да ви помогнем?",direct:"Тази страница потвърждава запитване само непосредствено след успешно изпращане.",directSubtitle:"Разгледайте услугите ни или се върнете към началната страница.",home:"Към началната страница",services:"Разгледайте услугите ни"}},xD="20261219-impressum-v1",i0=["de","en","uk","tr","ar","pl","ku","fa","it","es","el","ro","bg"],wD=Pt.use(sw).use(cw).use(gL).init({supportedLngs:[...i0],fallbackLng:"de",debug:!1,interpolation:{escapeValue:!1},backend:{loadPath:`/locales/{{lng}}/translation.json?v=${xD}`},detection:{order:["localStorage","navigator"],caches:["localStorage"],lookupLocalStorage:"i18nextLng"},react:{useSuspense:!1},saveMissing:!1,returnEmptyString:!1}).then(()=>(Object.entries(vD).forEach(([e,t])=>{Pt.addResourceBundle(e,"translation",{danke:t},!0,!0)}),Pt)),uw=E.createContext(void 0),SD=({children:e})=>{const{i18n:t}=_t(),n=s=>{const l=(s||"").toLowerCase().split("-")[0];return i0.includes(l)?l:"de"},a=s=>{t.changeLanguage(s).then(()=>{window.location.reload()})};return b.jsx(uw.Provider,{value:{language:n(t.resolvedLanguage||t.language),setLanguage:a},children:e})},dw=()=>{const e=E.useContext(uw);if(!e)throw new Error("useLanguage must be used within a LanguageProvider");return e},r4=e=>{const t=zx(e);return G3.includes(t)?t:typeof navigator<"u"?zx(navigator.language):"de"},kD=()=>{const{language:e}=dw(),[t,n]=E.useState(()=>r4(e));return E.useEffect(()=>{n(s=>s==="de"&&e!=="de"?r4(e):s)},[e]),{assistantLanguage:t,setAssistantLanguage:n,updateLanguageFromText:s=>{const l=KR(s,t);return n(l),l}}},ED=()=>`${Date.now()}-${Math.random().toString(36).slice(2,9)}`,Ea=(e,t,n,a,s,l)=>({id:ED(),role:e,content:t,createdAt:new Date().toISOString(),language:n,intent:s,confidence:l,meta:a}),TD=e=>{const t=typeof window<"u"?window.sessionStorage.getItem(Nm):null;if(t)try{return JSON.parse(t)}catch{return[Ea("assistant",kl[e].greeting,e)]}return[Ea("assistant",kl[e].greeting,e)]},s4=(e,t)=>{var n,a;return e.length===1&&((n=e[0])==null?void 0:n.role)==="assistant"&&((a=e[0])==null?void 0:a.content)===kl[t].greeting},AD=()=>{const{assistantLanguage:e,setAssistantLanguage:t,updateLanguageFromText:n}=kD(),[a,s]=E.useState(()=>TD(e)),[l,u]=E.useState(!1),[f,d]=E.useState(!1),[h,m]=E.useState(!1),[g,v]=E.useState(""),[x,w]=E.useState(0),[k,T]=E.useState(null),[C,A]=E.useState({language:e,source:"assistant"}),[j,D]=E.useState({language:e,source:"assistant",timezone:"Europe/Berlin"});E.useEffect(()=>{typeof window<"u"&&window.sessionStorage.setItem(Nm,JSON.stringify(a))},[a]),E.useEffect(()=>{A(ee=>({...ee,language:e,source:"assistant"}))},[e]),E.useEffect(()=>{D(ee=>({...ee,language:e,source:"assistant",timezone:ee.timezone??"Europe/Berlin"}))},[e]);const O=()=>{d(!0),Fn("assistant_opened")},P=()=>d(!1),N=ee=>{s(H=>[...H,Ea("assistant",ee.answer,ee.detectedLanguage,{showLeadPrompt:!!ee.leadPrompt,showBookingPrompt:!!ee.bookingPrompt,fallback:!!ee.fallbackMode,humanHandoff:ee.nextStep==="handoff"},ee.detectedIntent,ee.confidence)]),ee.nextStep==="lead"&&T("lead"),ee.nextStep==="booking"&&T("booking"),ee.nextStep==="handoff"&&(T("lead"),Fn("assistant_handoff_requested"))},R=async ee=>{const H=ee.trim();if(!H)return;const J=n(H),z=Ea("user",H,J),_=s4(a,J)?[z]:[...a,z];s(_),u(!0),v(""),Fn("assistant_message_sent",{language:J,length:H.length});try{const B=await JR.chat({messages:_,language:J,leadContext:C,bookingContext:j});t(B.detectedLanguage),m(!!B.fallbackMode),N(B)}catch(B){B instanceof Error&&B.message==="ASSISTANT_BACKEND_UNAVAILABLE_IN_VITE_DEV"||console.warn("Assistant backend unavailable, falling back to local knowledge.",B),m(!0),N(eL({messages:_,language:J,leadContext:C,bookingContext:j}))}finally{u(!1)}},G=async(ee,H)=>{if(Fn("assistant_quick_reply_clicked",{label:ee}),H==="lead"){T("lead"),Fn("assistant_lead_started");return}if(H==="booking"){T("booking"),Fn("assistant_booking_started");return}if(H==="handoff"){T("lead"),s(J=>[...s4(J,e)?[]:J,Ea("assistant",Jo(e).humanHandoffBody,e,{humanHandoff:!0})]),Fn("assistant_handoff_requested");return}await R(ee)},F=async ee=>{const H=crypto.randomUUID(),J={...ee,language:e,source:"assistant",attribution:Oj(),conversionId:H};A(J),v(""),Fn("assistant_lead_started",{language:e});try{await aL.createLead(J),s(z=>[...z,Ea("assistant",Jo(e).leadSuccess,e)]),T(null),w(z=>z+1),Fn("assistant_lead_completed",{language:e}),Vl("assistant_lead",{lead_source:"assistant",form_id:"assistant-lead",page_location:window.location.href},H)}catch(z){console.error("Lead capture failed.",z),v(e==="de"?"Die Anfrage konnte gerade nicht gesendet werden. Bitte versuchen Sie es erneut.":e==="uk"?"Не вдалося надіслати запит. Будь ласка, спробуйте ще раз.":"The request could not be sent right now. Please try again.")}},$=async ee=>{const H={...ee,timezone:"Europe/Berlin",language:e,source:"assistant"};D(H),v(""),Fn("assistant_booking_started",{language:e});try{await nL.createBookingRequest(H),s(J=>[...J,Ea("assistant",Jo(e).bookingSuccess,e)]),T(null),w(J=>J+1),Fn("assistant_booking_completed",{language:e})}catch(J){console.error("Booking request failed.",J),v(e==="de"?"Der Terminwunsch konnte gerade nicht gesendet werden. Bitte versuchen Sie es erneut.":e==="uk"?"Не вдалося надіслати запит на дзвінок. Будь ласка, спробуйте ще раз.":"The booking request could not be sent right now. Please try again.")}},Z=()=>{const ee=[Ea("assistant",kl[e].greeting,e)];s(ee),m(!1),v(""),T(null),typeof window<"u"&&window.sessionStorage.setItem(Nm,JSON.stringify(ee))};return{messages:a,isTyping:l,isOpen:f,degradedMode:h,errorMessage:g,successRevision:x,activeForm:k,assistantLanguage:e,copy:Jo(e),leadDraft:C,bookingDraft:j,openAssistant:O,closeAssistant:P,sendMessage:R,handleQuickReply:G,submitLead:F,submitBooking:$,setActiveForm:T,resetConversation:Z}},Bs=_s`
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
`,CD=K.form`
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
`,MD=K.input`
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
`,jD=K.button`
  ${Bs}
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
`,OD=({copy:e,disabled:t,onSend:n,onFocusChange:a,onValuePresenceChange:s})=>{const[l,u]=E.useState(""),f=async d=>{d.preventDefault();const h=l.trim();h&&(await n(h),u(""),s==null||s(!1))};return b.jsxs(CD,{onSubmit:f,children:[b.jsx(MD,{value:l,onChange:d=>{u(d.target.value),s==null||s(!!d.target.value.trim())},onFocus:()=>a==null?void 0:a(!0),onBlur:()=>a==null?void 0:a(!1),placeholder:e.inputPlaceholder,"aria-label":e.inputPlaceholder,disabled:t}),b.jsx(jD,{type:"submit",disabled:t,children:e.sendLabel})]})},zD=K.div`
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
`,Mp=K(fe.span)`
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: linear-gradient(180deg, var(--gold-highlight), var(--gold-500));
  box-shadow: 0 0 12px rgba(255, 210, 138, 0.4);
`,RD=({copy:e})=>b.jsxs(zD,{"aria-live":"polite",children:[b.jsx(Mp,{animate:{opacity:[.3,1,.3],y:[0,-2,0]},transition:{duration:.9,repeat:1/0}}),b.jsx(Mp,{animate:{opacity:[.3,1,.3],y:[0,-2,0]},transition:{duration:.9,repeat:1/0,delay:.15}}),b.jsx(Mp,{animate:{opacity:[.3,1,.3],y:[0,-2,0]},transition:{duration:.9,repeat:1/0,delay:.3}}),b.jsx("span",{children:e.typingLabel})]}),LD=K.div`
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
`,DD=K(fe.div)`
  display: flex;
  justify-content: ${({$role:e})=>e==="user"?"flex-end":"flex-start"};
`,ND=K.div`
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
`,VD=K.span`
  display: block;
  margin-top: 9px;
  color: ${({$role:e})=>e==="user"?"rgba(255, 239, 199, 0.7)":"rgba(188, 174, 145, 0.68)"};
  font-size: 11px;
  font-weight: 700;
`,PD=K.strong`
  font-weight: 800;
`,_D=e=>{const t=[],n=/\*\*([^*]+?)\*\*/g;let a=0,s;for(;(s=n.exec(e))!==null;)s.index>a&&t.push(e.slice(a,s.index)),t.push(b.jsx(PD,{children:s[1]},`strong-${s.index}`)),a=n.lastIndex;return a<e.length&&t.push(e.slice(a)),t.length>0?t:e},BD=({messages:e,isTyping:t,copy:n})=>{const a=E.useRef(null);return E.useEffect(()=>{var s;(s=a.current)==null||s.scrollIntoView({behavior:"smooth",block:"end"})},[e,t]),b.jsxs(LD,{role:"log","aria-live":"polite","aria-relevant":"additions text",children:[e.map(s=>b.jsx(DD,{$role:s.role,initial:{opacity:0,y:7,filter:"blur(3px)"},animate:{opacity:1,y:0,filter:"blur(0px)"},transition:{duration:.28,ease:"easeOut"},children:b.jsxs(ND,{$role:s.role,children:[_D(s.content),s.confidence!==void 0?b.jsxs(VD,{$role:s.role,children:["Confidence ",Math.round(s.confidence*100),"%"]}):null]})},s.id)),t?b.jsx(RD,{copy:n}):null,b.jsx("div",{ref:a})]})},ID=K.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`,$D=K.button`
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
`,HD=({items:e,onSelect:t})=>b.jsx(ID,{children:e.map(n=>b.jsx($D,{type:"button",onClick:()=>t(n.value,n.action),children:n.label},n.id))}),fw=()=>{const e=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Berlin",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1}),t=Object.fromEntries(e.formatToParts(new Date).map(n=>[n.type,n.value]));return{year:Number(t.year),month:Number(t.month),day:Number(t.day),hour:Number(t.hour),minute:Number(t.minute)}},o4=(e,t,n,a,s)=>Date.UTC(e,t-1,n,a,s),UD=()=>{const{year:e,month:t,day:n}=fw();return`${e}-${String(t).padStart(2,"0")}-${String(n).padStart(2,"0")}`},FD=(e,t)=>{const[n,a,s]=e.split("-").map(Number),[l,u]=t.split(":").map(Number);if([n,a,s,l,u].some(m=>Number.isNaN(m)))return"Please choose a valid date and time.";const f=fw(),d=o4(n,a,s,l,u),h=o4(f.year,f.month,f.day,f.hour,f.minute);return d<h?"Please choose a future time slot.":null},hw=_s`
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
`,qD=K.form`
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
`,va=K.div`
  display: grid;
  gap: 7px;
`,xa=K.label`
  color: var(--gold-400);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`,tr=K.input`
  ${hw}

  &[type='date'],
  &[type='time'] {
    padding-right: 14px;
  }

  &::-webkit-calendar-picker-indicator {
    opacity: 0.72;
    cursor: pointer;
  }
`,GD=K.textarea`
  ${hw}
  min-height: 112px;
  padding: 14px 16px;
  resize: vertical;
`,WD=K.button`
  ${Bs}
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
`,KD=K.p`
  padding: 12px 14px;
  border-radius: 16px;
  background: rgba(61, 27, 20, .78);
  border: 1px solid rgba(209, 122, 95, .38);
  color: #f0c2ad;
  font-size: 12px;
  line-height: 1.5;
`,YD=({copy:e,onSubmit:t})=>{const n=UD(),[a,s]=E.useState(""),[l,u]=E.useState(""),[f,d]=E.useState(""),[h,m]=E.useState(""),[g,v]=E.useState(""),[x,w]=E.useState(""),[k,T]=E.useState(""),[C,A]=E.useState(""),[j,D]=E.useState(""),O=async P=>{if(P.preventDefault(),!a.trim()||!h.trim()||!g.trim()||!x||!k){D(e.validation.required);return}if(!l.trim()&&!f.trim()){D(e.validation.emailOrPhone);return}const N=FD(x,k);if(N){D(N);return}D(""),await t({name:a.trim(),email:l.trim()||void 0,phone:f.trim()||void 0,businessType:h.trim(),requestedService:g.trim(),preferredDate:x,preferredTime:k,notes:C.trim()||void 0})};return b.jsxs(qD,{onSubmit:O,children:[b.jsxs(va,{children:[b.jsx(xa,{htmlFor:"assistant-booking-name",children:e.fields.name}),b.jsx(tr,{id:"assistant-booking-name",name:"name",type:"text",autoComplete:"name",value:a,onChange:P=>{s(P.target.value),D("")},placeholder:e.fields.name})]}),b.jsxs(va,{children:[b.jsx(xa,{htmlFor:"assistant-booking-email",children:e.fields.email}),b.jsx(tr,{id:"assistant-booking-email",name:"email",type:"email",inputMode:"email",autoComplete:"email",value:l,onChange:P=>{u(P.target.value),D("")},placeholder:e.fields.email})]}),b.jsxs(va,{children:[b.jsx(xa,{htmlFor:"assistant-booking-phone",children:e.fields.phone}),b.jsx(tr,{id:"assistant-booking-phone",name:"phone",type:"tel",inputMode:"tel",autoComplete:"tel",value:f,onChange:P=>{d(P.target.value),D("")},placeholder:e.fields.phone})]}),b.jsxs(va,{children:[b.jsx(xa,{htmlFor:"assistant-booking-business-type",children:e.fields.businessType}),b.jsx(tr,{id:"assistant-booking-business-type",name:"businessType",type:"text",autoComplete:"organization",value:h,onChange:P=>{m(P.target.value),D("")},placeholder:e.fields.businessType})]}),b.jsxs(va,{children:[b.jsx(xa,{htmlFor:"assistant-booking-requested-service",children:e.fields.requestedService}),b.jsx(tr,{id:"assistant-booking-requested-service",name:"requestedService",type:"text",autoComplete:"off",value:g,onChange:P=>{v(P.target.value),D("")},placeholder:e.fields.requestedService})]}),b.jsxs(va,{children:[b.jsx(xa,{htmlFor:"assistant-booking-date",children:e.fields.preferredDate}),b.jsx(tr,{id:"assistant-booking-date",name:"preferredDate",type:"date",autoComplete:"off",min:n,value:x,onChange:P=>{w(P.target.value),D("")}})]}),b.jsxs(va,{children:[b.jsx(xa,{htmlFor:"assistant-booking-time",children:e.fields.preferredTime}),b.jsx(tr,{id:"assistant-booking-time",name:"preferredTime",type:"time",autoComplete:"off",value:k,onChange:P=>{T(P.target.value),D("")}})]}),b.jsxs(va,{children:[b.jsx(xa,{htmlFor:"assistant-booking-notes",children:e.fields.notes}),b.jsx(GD,{id:"assistant-booking-notes",name:"notes",autoComplete:"off",value:C,onChange:P=>{A(P.target.value),D("")},placeholder:e.fields.notes})]}),j?b.jsx(KD,{id:"assistant-booking-error",children:j}):null,b.jsx(WD,{type:"submit",children:e.bookingSubmit})]})},XD=K.span`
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
`,ZD={de:"DE",en:"EN",uk:"UK"},QD=({language:e})=>b.jsxs(XD,{children:[b.jsx("strong",{children:ZD[e]}),"detected"]}),pw=_s`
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
`,JD=K.form`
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
`,ls=K.div`
  display: grid;
  gap: 7px;
`,cs=K.label`
  color: var(--gold-400);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`,qo=K.input`
  ${pw}
`,eN=K.textarea`
  ${pw}
  min-height: 122px;
  padding: 14px 16px;
  resize: vertical;
`,tN=K.button`
  ${Bs}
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
`,nN=K.p`
  padding: 12px 14px;
  border-radius: 16px;
  background: rgba(61, 27, 20, .78);
  border: 1px solid rgba(209, 122, 95, .38);
  color: #f0c2ad;
  font-size: 12px;
  line-height: 1.5;
`,iN=({copy:e,onSubmit:t})=>{const n=E.useRef(!1),[a,s]=E.useState(""),[l,u]=E.useState(""),[f,d]=E.useState(""),[h,m]=E.useState(""),[g,v]=E.useState(""),[x,w]=E.useState(""),[k,T]=E.useState(""),C=async A=>{if(A.preventDefault(),!a.trim()||!h.trim()||!g.trim()||!x.trim()){T(e.validation.required);return}if(!l.trim()&&!f.trim()){T(e.validation.emailOrPhone);return}T(""),await t({name:a.trim(),email:l.trim()||void 0,phone:f.trim()||void 0,businessType:h.trim(),requestedService:g.trim(),need:x.trim()})};return b.jsxs(JD,{id:"assistant-lead",onSubmit:C,onFocusCapture:()=>{n.current||(n.current=!0,Vl("form_start",{lead_source:"assistant",form_id:"assistant-lead",page_location:window.location.href}))},children:[b.jsxs(ls,{children:[b.jsx(cs,{htmlFor:"assistant-lead-name",children:e.fields.name}),b.jsx(qo,{id:"assistant-lead-name",name:"name",type:"text",autoComplete:"name",value:a,onChange:A=>{s(A.target.value),T("")},placeholder:e.fields.name})]}),b.jsxs(ls,{children:[b.jsx(cs,{htmlFor:"assistant-lead-email",children:e.fields.email}),b.jsx(qo,{id:"assistant-lead-email",name:"email",type:"email",inputMode:"email",autoComplete:"email",value:l,onChange:A=>{u(A.target.value),T("")},placeholder:e.fields.email})]}),b.jsxs(ls,{children:[b.jsx(cs,{htmlFor:"assistant-lead-phone",children:e.fields.phone}),b.jsx(qo,{id:"assistant-lead-phone",name:"phone",type:"tel",inputMode:"tel",autoComplete:"tel",value:f,onChange:A=>{d(A.target.value),T("")},placeholder:e.fields.phone})]}),b.jsxs(ls,{children:[b.jsx(cs,{htmlFor:"assistant-lead-business-type",children:e.fields.businessType}),b.jsx(qo,{id:"assistant-lead-business-type",name:"businessType",type:"text",autoComplete:"organization",value:h,onChange:A=>{m(A.target.value),T("")},placeholder:e.fields.businessType})]}),b.jsxs(ls,{children:[b.jsx(cs,{htmlFor:"assistant-lead-requested-service",children:e.fields.requestedService}),b.jsx(qo,{id:"assistant-lead-requested-service",name:"requestedService",type:"text",autoComplete:"off",value:g,onChange:A=>{v(A.target.value),T("")},placeholder:e.fields.requestedService})]}),b.jsxs(ls,{children:[b.jsx(cs,{htmlFor:"assistant-lead-need",children:e.fields.need}),b.jsx(eN,{id:"assistant-lead-need",name:"need",autoComplete:"off",value:x,onChange:A=>{w(A.target.value),T("")},placeholder:e.fields.need})]}),k?b.jsx(nN,{id:"assistant-lead-error",children:k}):null,b.jsx(tN,{type:"submit",children:e.leadSubmit})]})},aN=t0`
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
`,mw=t0`
  0% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }

  100% {
    background-position: 0% 50%;
  }
`,rN=K(fe.aside)`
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
    animation: ${aN} 20s ease-in-out infinite;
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
`,sN=K.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
`,oN=K.div`
  display: grid;
  gap: 6px;
  min-width: 0;
`,lN=K.div`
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
    animation: ${mw} 9s ease-in-out infinite;
    pointer-events: none;
  }
`,cN=K.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  z-index: 1;
`,uN=K.h2`
  margin: 0;
  font-size: 26px;
  line-height: 1.02;
  letter-spacing: -0.04em;
  color: transparent;
  background-image: var(--gold-metal);
  background-size: 220% 220%;
  background-clip: text;
  -webkit-background-clip: text;
  animation: ${mw} 8s ease-in-out infinite;
`,dN=K.p`
  margin: 0;
  position: relative;
  z-index: 1;
  color: var(--muted-gold-text);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.55;
`,fN=K.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`,hN=K.span`
  color: var(--gold-400);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`,l4=K.div`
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
`,pN=K.div`
  min-height: 0;
  display: block;
`,mN=K.div`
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
`,gN=K.div`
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
`,c4=K.button`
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
`,bN=({assistant:e,open:t=!0,embedded:n=!1,onClose:a,visualState:s="idle",onComposerFocusChange:l,onComposerValuePresenceChange:u,pointer:f,avatarTrackingRef:d})=>{const{messages:h,isTyping:m,degradedMode:g,errorMessage:v,activeForm:x,assistantLanguage:w,copy:k,handleQuickReply:T,sendMessage:C,submitLead:A,submitBooking:j,setActiveForm:D}=e,O=b.jsxs(rN,{$embedded:n,"aria-label":k.title,initial:n?!1:{opacity:0,y:14,scale:.98},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:12,scale:.98},transition:{duration:.24,ease:"easeOut"},children:[b.jsxs(sN,{children:[b.jsx(oN,{children:b.jsxs(lN,{children:[b.jsxs(cN,{children:[b.jsx(q3,{state:s,size:64,pointer:f,trackingRef:d,decorative:!0}),b.jsx(uN,{children:"Emma AI"})]}),b.jsx(dN,{children:"Ihre digitale Assistentin"})]})}),n?null:b.jsx(c4,{type:"button",onClick:a,"aria-label":"Close assistant",children:"×"})]}),b.jsxs(fN,{children:[b.jsx(hN,{children:k.quickRepliesTitle}),b.jsx(QD,{language:w})]}),b.jsxs(mN,{children:[g?b.jsxs(l4,{children:[b.jsx("strong",{children:k.fallbackNotice}),b.jsx("br",{}),k.fallbackLine]}):null,b.jsx(pN,{children:b.jsx(BD,{messages:h,isTyping:m,copy:k})})]}),b.jsxs(gN,{$scrollable:!!x,children:[b.jsx(HD,{items:Yz[w],onSelect:T}),x==="lead"?b.jsx(iN,{copy:k,onSubmit:A}):null,x==="booking"?b.jsx(YD,{copy:k,onSubmit:j}):null,v?b.jsx(l4,{children:v}):null,x?b.jsx(c4,{type:"button",onClick:()=>D(null),"aria-label":"Close form",children:"×"}):null,x?null:b.jsx(OD,{copy:k,disabled:m,onSend:C,onFocusChange:l,onValuePresenceChange:u})]})]});return n?O:b.jsx(Dl,{children:t?O:null})},yN=K(fe.button)`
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
`,vN=()=>{const e=AD(),[t,n]=E.useState(!1),[a,s]=E.useState(!1),l=Dm(),u=Dm(),f=qz({isOpen:e.isOpen,isThinking:e.isTyping,hasError:!!e.errorMessage,messageCount:e.messages.length,pointerNear:e.isOpen?u.isNear:l.isNear,composerFocused:t,composerHasValue:a,successRevision:e.successRevision}),d=()=>{e.openAssistant(),typeof window<"u"&&window.sessionStorage.setItem(Gz,"true")};return b.jsxs(b.Fragment,{children:[b.jsx(Dl,{children:e.isOpen?null:b.jsxs(yN,{type:"button",onClick:d,"aria-label":"Open AI assistant",initial:{opacity:0,scale:.92,y:8},animate:{opacity:1,scale:1,y:[0,-2,0]},exit:{opacity:0,scale:.94,y:6},transition:{opacity:{duration:.24},scale:{duration:.24},y:{duration:5.8,repeat:1/0,ease:"easeInOut"}},whileTap:{scale:.96,rotate:1.5},children:[b.jsx(q3,{state:f,size:62,pointer:l,trackingRef:l.ref,decorative:!0}),b.jsxs("div",{className:"emma-copy",children:[b.jsx("strong",{children:"Emma AI"}),b.jsx("span",{children:"Fragen · Beratung · Termine"})]}),b.jsx(Ma,{className:"emma-arrow","aria-hidden":"true"})]})}),b.jsx(bN,{assistant:e,open:e.isOpen,onClose:e.closeAssistant,visualState:f,pointer:u,avatarTrackingRef:u.ref,onComposerFocusChange:n,onComposerValuePresenceChange:s})]})},xN={baseUrl:"https://vs-web-studio.de",siteName:"VS Web Studio",defaultImage:"https://vs-web-studio.de/og-vs-web-studio.jpg",defaultImageAlt:"VS Web Studio – Webdesign, KI-Agenten und Lead-Systeme",socialProfiles:["https://www.linkedin.com/company/vs-web-studio/","https://www.facebook.com/people/VS-Web-Studio/61568000211668/?locale=uk_UA","https://www.instagram.com/vs.studio.anfrage/","https://www.youtube.com/@VSWebStudioDE"],locale:"de_DE",language:"de",themeColor:"#0B0B0F",email:"anfrage@vs-web-studio.de",phone:"+49 1516 4392053",address:{streetAddress:"Ehrlicherstr. 52",addressLocality:"Hildesheim",postalCode:"31135",addressCountry:"DE"},priceRange:"Website-Kauf 269–769 EUR; Website-Abo ab 29 EUR/Monat zzgl. Einrichtung"},wN=[{question:"Wie lange dauert die Erstellung einer Website?",answer:"Das hängt vom Umfang ab. Eine kompakte Landingpage ist schneller fertig als eine mehrseitige Unternehmenswebsite mit Texten, Formularen und SEO-Struktur."},{question:"Was kostet eine Website?",answer:"Bei VS Web Studio kostet ein Standard-Onepager (START) 269 €, PLUS bis 5 Seiten 469 € und BUSINESS bis 10 Seiten 769 € einmalig. Alternativ gibt es Website-Abos ab 29 €/Monat zuzüglich einmaliger Einrichtung bei 12 Monaten Mindestlaufzeit."},{question:"Ist SEO enthalten?",answer:"Eine SEO-Grundstruktur kann direkt eingeplant werden: technische Basis, Meta-Daten, Überschriften, lokale Keywords und klare Seitenstruktur."},{question:"Kann meine alte Website modernisiert werden?",answer:"Ja. Bestehende Websites können analysiert, neu strukturiert und technisch sowie inhaltlich verbessert werden."},{question:"Arbeitet VS Web Studio nur in Hildesheim?",answer:"Der lokale Fokus liegt auf Hildesheim und Niedersachsen. Projekte können aber auch deutschlandweit online umgesetzt werden."}],SN=[{name:"START – Onepager",price:269,description:"Einmaliger Standardpreis für einen Onepager mit bis zu 5 Abschnitten, Kontaktformular, Preisen und Galerie. Hosting und Domain nach Einmalkauf separat."},{name:"PLUS – Unternehmenswebsite",price:469,description:"Einmaliger Standardpreis für bis zu 5 Seiten mit Kontaktformular, Galerie und SEO-Grundstruktur."},{name:"BUSINESS – Website",price:769,description:"Einmaliger Standardpreis für bis zu 10 Seiten und einfache vereinbarte Integrationen. Komplexe Funktionen separat."}],kN=JSON.parse('[{"path":"/","name":"Startseite","title":"VS Web Studio | Webdesign Hildesheim, Websites & Lead-Systeme","description":"VS Web Studio erstellt schnelle Websites, Landingpages und Lead-Systeme für lokale Unternehmen in Hildesheim und Niedersachsen. Modernes Webdesign, SEO und klare Anfragen statt nur schöner Optik.","keywords":"vs web studio, vs web studio hildesheim, webdesign hildesheim, website erstellen lassen hildesheim, webagentur hildesheim, seo hildesheim, landingpage erstellen lassen, lead-systeme lokale unternehmen","pageKind":"home","changeFrequency":"weekly","priority":1,"indexable":true,"sitemap":true,"breadcrumb":["Startseite"]},{"path":"/services","name":"Leistungen","title":"Leistungen | Websites, Landingpages, SEO & AI Content","description":"Leistungen von VS Web Studio: moderne Websites, Landingpages, SEO-Grundstruktur, Lead-Systeme und AI Content für lokale Unternehmen.","keywords":"webdesign leistungen, landingpages, seo-grundstruktur, lead-systeme, ai content","pageKind":"services","changeFrequency":"weekly","priority":0.9,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Leistungen"]},{"path":"/webdesign-hildesheim","name":"Webdesign Hildesheim","title":"Webdesign Hildesheim | Websites für lokale Unternehmen","description":"Webdesign in Hildesheim für lokale Unternehmen: schnelle, mobil optimierte Websites mit klarer SEO-Struktur und direktem Fokus auf Kundenanfragen.","keywords":"webdesign hildesheim, webdesign freelancer hildesheim, webagentur hildesheim, website hildesheim, lokale website niedersachsen","pageKind":"services","changeFrequency":"weekly","priority":0.95,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Webdesign Hildesheim"]},{"path":"/website-erstellen-lassen","name":"Website erstellen lassen","title":"Website erstellen lassen | Professionelle Website für Ihr Unternehmen","description":"Lassen Sie eine moderne Website erstellen: responsive, schnell, SEO-freundlich und mit klarem Fokus auf Kundenanfragen. VS Web Studio aus Hildesheim.","keywords":"website erstellen lassen, professionelle website, landingpage erstellen lassen, website für unternehmen","pageKind":"services","changeFrequency":"weekly","priority":0.92,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Website erstellen lassen"]},{"path":"/seo-hildesheim","name":"SEO Hildesheim","title":"SEO Hildesheim | Lokale Sichtbarkeit bei Google","description":"SEO in Hildesheim: technische SEO-Basis, lokale Suchbegriffe und verständliche Inhalte für Unternehmen, die bei Google besser gefunden werden möchten.","keywords":"seo hildesheim, seo sem agentur hildesheim, lokale seo, google sichtbarkeit hildesheim, seo-grundstruktur","pageKind":"services","changeFrequency":"weekly","priority":0.9,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","SEO Hildesheim"]},{"path":"/lead-systeme","name":"Lead-Systeme","title":"Lead-Systeme für lokale Unternehmen | Mehr Anfragen über Ihre Website","description":"VS Web Studio entwickelt Lead-Systeme für lokale Unternehmen: Kontaktformulare, Anfrageprozesse, Automatisierung und klare Kundenkommunikation.","keywords":"lead-systeme, lead-system lokale unternehmen, kontaktformular website, anfrageprozess automatisierung","pageKind":"services","changeFrequency":"weekly","priority":0.9,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Lead-Systeme"]},{"path":"/websites-fuer-handwerker","name":"Website für Handwerker","title":"Website für Handwerksbetriebe | Webdesign für Handwerker","description":"Moderne Homepage für Handwerker und Handwerksbetriebe: klare Leistungen, Referenzen, lokale SEO-Struktur und ein direkter Weg zur Projektanfrage.","keywords":"website für handwerksbetriebe, homepage für handwerker, website für handwerker, handwerker webdesign, lokale seo handwerker","pageKind":"niche","changeFrequency":"monthly","priority":0.88,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Website für Handwerker"]},{"path":"/portfolio","name":"Portfolio","title":"Portfolio | Website-Beispiele und Projekte von VS Web Studio","description":"Ausgewählte Website-Beispiele, Konzepte und Projekte von VS Web Studio. Moderne Websites, Lead-Systeme und Web-Apps mit klarem Business-Fokus.","keywords":"portfolio vs web studio, website beispiele, webdesign projekte, demo website","pageKind":"references","changeFrequency":"monthly","priority":0.86,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Portfolio"]},{"path":"/preise","name":"Preise","title":"Webdesign Preise ab 269 € | Website-Abo ab 29 € | VS Web Studio","description":"Website ab 269 € einmalig oder Abo ab 29 €/Monat plus Einrichtung: START, PLUS und BUSINESS mit 12 Monaten Mindestlaufzeit.","keywords":"website preise hildesheim, webdesign ab 269 euro, website abo 29 euro, günstiger onepager, homepage kosten","pageKind":"pricing","changeFrequency":"monthly","priority":0.86,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Preise"]},{"path":"/faq","name":"FAQ","title":"FAQ | Häufige Fragen zu Websites, SEO und Lead-Systemen","description":"Antworten auf häufige Fragen zu Webdesign, Website-Erstellung, SEO, Kosten, Dauer und Zusammenarbeit mit VS Web Studio.","keywords":"webdesign faq, website kosten, seo enthalten, website dauer","pageKind":"faq","changeFrequency":"monthly","priority":0.72,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","FAQ"]},{"path":"/referenzen","name":"Referenzen","title":"Referenzen | Website- und Lead-System Ergebnisse","description":"Ausgewählte Referenzen und Konzepte mit Fokus auf Websites, lokale Sichtbarkeit, Lead-Systeme und bessere Kundenanfragen.","keywords":"webagentur referenzen, website referenzen, lead-system beispiele","pageKind":"references","changeFrequency":"monthly","priority":0.78,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Referenzen"]},{"path":"/ueber-uns","name":"Über uns","title":"Über VS Web Studio | Webstudio aus Hildesheim","description":"VS Web Studio aus Hildesheim entwickelt Websites, Landingpages, SEO-Strukturen und Lead-Systeme für lokale Unternehmen in Niedersachsen.","keywords":"vs web studio, webstudio hildesheim, webagentur niedersachsen","pageKind":"about","changeFrequency":"monthly","priority":0.76,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Über uns"]},{"path":"/kontakt","name":"Kontakt","title":"Kontakt | Kostenlose Erstberatung anfragen","description":"Kontaktieren Sie VS Web Studio für Webdesign, Websites, SEO und Lead-Systeme in Hildesheim und Niedersachsen.","keywords":"kontakt vs web studio, webdesign hildesheim kontakt, kostenlose erstberatung website","pageKind":"contact","changeFrequency":"monthly","priority":0.88,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Kontakt"]},{"path":"/danke","name":"Danke","title":"Vielen Dank | VS Web Studio","description":"Bestätigung für eine erfolgreich übermittelte Projektanfrage an VS Web Studio.","keywords":"","pageKind":"contact","changeFrequency":"yearly","priority":0.1,"indexable":false,"sitemap":false,"breadcrumb":["Startseite","Danke"]},{"path":"/blog","name":"Blog","title":"Blog | Tipps zu Websites, SEO und Lead-Systemen","description":"Praktische Tipps zu Websites, lokaler SEO, Lead-Systemen und Online-Sichtbarkeit für kleine Unternehmen.","keywords":"website blog, seo tipps, lead-system tipps","pageKind":"blog","changeFrequency":"monthly","priority":0.56,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Blog"]},{"path":"/handwerker","name":"Handwerker","title":"Websites für Handwerker | Mehr passende Anfragen","description":"Websites für Handwerker mit lokaler Sichtbarkeit, klaren Leistungsseiten, schneller Ladezeit und direktem Anfrage-Fokus.","keywords":"website für handwerker, handwerker webdesign, lokale sichtbarkeit handwerk","pageKind":"niche","changeFrequency":"monthly","priority":0.64,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Handwerker"]},{"path":"/praxis","name":"Praxis","title":"Websites für Praxen | Mehr Terminanfragen und weniger Rückfragen","description":"Websites für Praxen mit patientenfreundlicher Struktur, klaren Kontaktwegen und messbarer Conversion für Terminanfragen.","keywords":"website für praxis, arztpraxis webdesign, terminanfragen website","pageKind":"niche","changeFrequency":"monthly","priority":0.6,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Praxis"]},{"path":"/werkstatt","name":"Werkstatt","title":"Websites für Werkstätten | Planbare Leads statt Zufall","description":"Website- und Lead-Systeme für Werkstätten mit serviceorientierten Seiten, Tracking und klarem Anfrageprozess.","keywords":"website für werkstatt, auto werkstatt webdesign, lead system werkstatt","pageKind":"niche","changeFrequency":"monthly","priority":0.6,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Werkstatt"]},{"path":"/impressum","name":"Impressum","title":"Impressum | VS Web Studio","description":"Rechtliche Angaben von VS Web Studio.","keywords":"impressum vs web studio","pageKind":"legal","changeFrequency":"yearly","priority":0.2,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Impressum"]},{"path":"/datenschutz","name":"Datenschutz","title":"Datenschutz | VS Web Studio","description":"Datenschutzhinweise von VS Web Studio.","keywords":"datenschutz vs web studio","pageKind":"legal","changeFrequency":"yearly","priority":0.2,"indexable":true,"sitemap":true,"breadcrumb":["Startseite","Datenschutz"]},{"path":"/agb","name":"AGB","title":"AGB | VS Web Studio","description":"Allgemeine Geschäftsbedingungen von VS Web Studio.","keywords":"agb vs web studio","pageKind":"legal","changeFrequency":"yearly","priority":0.1,"indexable":false,"sitemap":false,"breadcrumb":["Startseite","AGB"]},{"path":"/cookies","name":"Cookies","title":"Cookie-Hinweise | VS Web Studio","description":"Informationen zu Cookies und Messdiensten von VS Web Studio.","keywords":"cookies vs web studio","pageKind":"legal","changeFrequency":"yearly","priority":0.1,"indexable":false,"sitemap":false,"breadcrumb":["Startseite","Cookies"]}]'),EN={site:xN,homeFaq:wN,pricingPackages:SN,routes:kN},Ge=EN,Ln=Ge.site,TN=Ge.homeFaq,AN=new Map(Ge.routes.map(e=>[e.path,e])),CN={path:"/404",name:"404",title:"404 | Seite nicht gefunden | VS Web Studio",description:"Die angeforderte Seite wurde nicht gefunden. Wechseln Sie zur Startseite oder senden Sie uns direkt eine Projektanfrage.",keywords:"404, seite nicht gefunden, vs web studio",pageKind:"notFound",changeFrequency:"yearly",priority:0,indexable:!1,sitemap:!1,breadcrumb:["Startseite","404"],absoluteUrl:`${Ge.site.baseUrl}/404`,robots:"noindex,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",canonicalUrl:null},MN=e=>{var a;const t=((a=e.split("?")[0])==null?void 0:a.split("#")[0])??"/";if(!t||t==="/")return"/";const n=t.endsWith("/")?t.slice(0,-1):t;return n==="/home"?"/":n},Ra=e=>e==="/"?`${Ge.site.baseUrl}/`:`${Ge.site.baseUrl}${e}/`,jN=e=>{const t=MN(e),n=AN.get(t);return n?{...n,absoluteUrl:Ra(n.path),robots:n.indexable?"index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1":"noindex,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",canonicalUrl:Ra(n.path)}:CN},a0=`${Ge.site.baseUrl}/#website`,_l=`${Ge.site.baseUrl}/#organization`,ON=["/services","/webdesign-hildesheim","/website-erstellen-lassen","/seo-hildesheim","/lead-systeme","/websites-fuer-handwerker","/faq","/portfolio","/preise","/ueber-uns","/kontakt"],r0=Ge.routes.filter(e=>ON.includes(e.path)),zN={home:"WebPage",services:"CollectionPage",pricing:"CollectionPage",references:"CollectionPage",about:"AboutPage",contact:"ContactPage",blog:"Blog",faq:"FAQPage",niche:"Service",legal:"WebPage",notFound:"WebPage"},RN=e=>({"@type":"BreadcrumbList","@id":`${e.absoluteUrl}#breadcrumb`,itemListElement:e.breadcrumb.map((t,n)=>({"@type":"ListItem",position:n+1,name:t,item:Ra(n===0?"/":e.path)}))}),LN=()=>({"@type":["ProfessionalService","Organization"],"@id":_l,name:Ge.site.siteName,alternateName:["VS Studio","VS Web Studio Hildesheim"],url:`${Ge.site.baseUrl}/`,logo:`${Ge.site.baseUrl}/android-chrome-512x512.png`,image:Ge.site.defaultImage,description:"VS Web Studio aus Hildesheim erstellt moderne Websites, Landingpages, SEO-Strukturen und Lead-Systeme für lokale Unternehmen.",sameAs:Ge.site.socialProfiles,email:Ge.site.email,telephone:Ge.site.phone,priceRange:Ge.site.priceRange,address:{"@type":"PostalAddress",...Ge.site.address},contactPoint:{"@type":"ContactPoint",contactType:"customer support",email:Ge.site.email,telephone:Ge.site.phone,areaServed:"DE",availableLanguage:["de","en","uk"]},areaServed:["Hildesheim","Hannover","Braunschweig","Niedersachsen","Deutschland"],founder:{"@type":"Person",name:"Vladyslav Svitlychnyi"},knowsAbout:["Webdesign Hildesheim","Website erstellen lassen","Local SEO","Lead-Systeme","Landingpages","Conversion Optimierung"],makesOffer:[{"@type":"Offer",itemOffered:{"@type":"Service",name:"Webdesign und Website-Erstellung"}},{"@type":"Offer",itemOffered:{"@type":"Service",name:"SEO-Grundstruktur und lokale Sichtbarkeit"}},{"@type":"Offer",itemOffered:{"@type":"Service",name:"Lead-Systeme und Kontaktformulare"}}]}),DN=()=>({"@type":"WebSite","@id":a0,url:`${Ge.site.baseUrl}/`,name:Ge.site.siteName,inLanguage:"de-DE",sameAs:Ge.site.socialProfiles,hasPart:r0.map(e=>({"@id":`${Ra(e.path)}#navigation`})),publisher:{"@id":_l}}),NN=e=>({"@type":zN[e.pageKind],"@id":`${e.absoluteUrl}#webpage`,url:e.absoluteUrl,name:e.title,headline:e.title,description:e.description,inLanguage:"de-DE",isPartOf:{"@id":a0},about:{"@id":_l},significantLink:e.pageKind==="home"?r0.map(t=>Ra(t.path)):void 0,primaryImageOfPage:{"@type":"ImageObject",url:Ge.site.defaultImage}}),VN=()=>r0.map(e=>({"@type":"SiteNavigationElement","@id":`${Ra(e.path)}#navigation`,name:e.name,url:Ra(e.path),inLanguage:"de-DE",isPartOf:{"@id":a0}})),PN=()=>({"@type":"FAQPage","@id":`${Ge.site.baseUrl}/#faq`,mainEntity:Ge.homeFaq.map(e=>({"@type":"Question",name:e.question,acceptedAnswer:{"@type":"Answer",text:e.answer}}))}),_N=()=>({"@type":"OfferCatalog","@id":`${Ge.site.baseUrl}/preise#offers`,name:"Website- und Lead-System Pakete",itemListElement:Ge.pricingPackages.map((e,t)=>({"@type":"Offer",position:t+1,name:e.name,description:e.description,priceSpecification:{"@type":"PriceSpecification",priceCurrency:"EUR",description:e.price}}))}),BN=()=>({"@type":"Service","@id":`${Ge.site.baseUrl}/services#service`,serviceType:["Website Entwicklung","Landingpages","SEO Basis","Tracking und Analytics","Social Ads","Automationen und KI"],provider:{"@id":_l},areaServed:"DE"}),IN=e=>({"@type":"Service","@id":`${e.absoluteUrl}#service`,name:e.name,description:e.description,provider:{"@id":_l},areaServed:"DE"}),$N=e=>{const t=[LN(),DN(),NN(e),RN(e),...VN()];return(e.pageKind==="home"||e.pageKind==="faq")&&t.push(PN()),e.pageKind==="pricing"&&t.push(_N()),e.pageKind==="services"&&t.push(BN()),e.pageKind==="niche"&&t.push(IN(e)),{"@context":"https://schema.org","@graph":t}},rt=(e,t,n)=>{let a=document.head.querySelector(`meta[${e}="${t}"]`);a||(a=document.createElement("meta"),a.setAttribute(e,t),document.head.appendChild(a)),a.setAttribute("content",n)},HN=(e,t)=>{let n=document.head.querySelector(`link[rel="${e}"]`);n||(n=document.createElement("link"),n.setAttribute("rel",e),document.head.appendChild(n)),n.setAttribute("href",t)},UN=(e,t,n)=>{document.head.querySelectorAll(`link[data-seo="${n}"]`).forEach(a=>{a.remove()}),t.forEach(a=>{const s=document.createElement("link");s.setAttribute("rel",e),s.setAttribute("href",a),s.setAttribute("data-seo",n),document.head.appendChild(s)})},FN=(e,t,n,a)=>{document.head.querySelectorAll(`meta[data-seo="${a}"]`).forEach(s=>{s.remove()}),n.forEach(s=>{const l=document.createElement("meta");l.setAttribute(e,t),l.setAttribute("content",s),l.setAttribute("data-seo",a),document.head.appendChild(l)})},qN=e=>{let t=document.head.querySelector('script[data-seo="structured-data"]');t||(t=document.createElement("script"),t.type="application/ld+json",t.setAttribute("data-seo","structured-data"),document.head.appendChild(t)),t.textContent=JSON.stringify(e)},GN=()=>{const e=document.head.querySelector('link[rel="canonical"]');e==null||e.remove()},WN=()=>{const e=Sn(),{i18n:t}=_t();return E.useEffect(()=>{const n=jN(e.pathname),a=$N(n);document.title=n.title,document.documentElement.lang=t.resolvedLanguage||t.language||Ln.language,rt("name","description",n.description),rt("name","keywords",n.keywords),rt("name","author",Ln.siteName),rt("name","robots",n.robots),rt("name","googlebot",n.robots),rt("name","theme-color",Ln.themeColor),rt("property","og:type",n.pageKind==="blog"?"article":"website"),rt("property","og:locale",Ln.locale),rt("property","og:site_name",Ln.siteName),rt("property","og:title",n.title),rt("property","og:description",n.description),rt("property","og:url",n.absoluteUrl),rt("property","og:image",Ln.defaultImage),rt("property","og:image:secure_url",Ln.defaultImage),rt("property","og:image:type","image/jpeg"),rt("property","og:image:width","1200"),rt("property","og:image:height","630"),rt("property","og:image:alt",Ln.defaultImageAlt),FN("property","og:see_also",Ln.socialProfiles,"social-og-see-also"),rt("name","twitter:card","summary_large_image"),rt("name","twitter:title",n.title),rt("name","twitter:description",n.description),rt("name","twitter:image",Ln.defaultImage),rt("name","twitter:image:alt",Ln.defaultImageAlt),rt("name","twitter:url",n.absoluteUrl),n.canonicalUrl?HN("canonical",n.canonicalUrl):GN(),UN("me",Ln.socialProfiles,"social-rel-me"),qN(a)},[t.language,t.resolvedLanguage,e.pathname]),null},jp="cookie_consent_v2",KN=()=>{const{t:e}=_t(),[t,n]=E.useState(!1),[a,s]=E.useState(!1),[l,u]=E.useState(!1),[f,d]=E.useState(!1),[h,m]=E.useState(!1);E.useEffect(()=>{const x=window.localStorage.getItem(jp);if(x)try{const w=JSON.parse(x);d(!!w.statistics),m(!!w.marketing)}catch{}s(!x),n(!0)},[]),E.useEffect(()=>{const x=()=>{const w=window.localStorage.getItem(jp);if(w)try{const k=JSON.parse(w);d(!!k.statistics),m(!!k.marketing)}catch{}s(!0),u(!0)};return window.addEventListener("open-cookie-settings",x),()=>window.removeEventListener("open-cookie-settings",x)},[]);const g=E.useMemo(()=>({essential:!0,statistics:f,marketing:h}),[f,h]),v=x=>{window.localStorage.setItem(jp,JSON.stringify(x)),window.dispatchEvent(new CustomEvent("cookie-consent-changed",{detail:x})),s(!1),u(!1)};return!t||!a?null:b.jsxs(b.Fragment,{children:[b.jsxs(fe.div,{className:"cookie-banner",initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{duration:.5},role:"dialog","aria-live":"polite","aria-label":e("cookie.aria"),children:[b.jsxs("div",{className:"cookie-text",children:[e("cookie.bannerText")," ",b.jsx("a",{href:"/datenschutz",children:e("footer.datenschutz")}),","," ",b.jsx("a",{href:"/cookies",children:e("footer.cookies")}),","," ",b.jsx("a",{href:"/impressum",children:e("footer.impressum")}),"."]}),b.jsxs("div",{className:"cookie-actions",children:[b.jsx("button",{className:"btn btn-secondary cookie-btn",onClick:()=>v({essential:!0,statistics:!1,marketing:!1}),children:e("cookie.onlyEssential")}),b.jsx("button",{className:"btn btn-secondary cookie-btn",onClick:()=>u(!0),children:e("cookie.settings")}),b.jsx("button",{className:"btn btn-primary cookie-btn",onClick:()=>v({essential:!0,statistics:!0,marketing:!0}),children:e("cookie.acceptAll")})]})]}),l?b.jsx(fe.div,{className:"cookie-modal-backdrop",initial:{opacity:0},animate:{opacity:1},children:b.jsxs(fe.div,{className:"cookie-modal",initial:{opacity:0,y:16},animate:{opacity:1,y:0},children:[b.jsx("h3",{children:e("cookie.modalTitle")}),b.jsx("p",{className:"muted",children:e("cookie.modalText")}),b.jsxs("label",{className:"cookie-option",children:[b.jsx("input",{type:"checkbox",checked:!0,disabled:!0}),b.jsx("span",{children:e("cookie.essential")})]}),b.jsxs("label",{className:"cookie-option",children:[b.jsx("input",{type:"checkbox",checked:f,onChange:x=>d(x.target.checked)}),b.jsx("span",{children:e("cookie.statistics")})]}),b.jsxs("label",{className:"cookie-option",children:[b.jsx("input",{type:"checkbox",checked:h,onChange:x=>m(x.target.checked)}),b.jsx("span",{children:e("cookie.marketing")})]}),b.jsxs("div",{className:"cookie-actions",children:[b.jsx("button",{className:"btn btn-secondary cookie-btn",onClick:()=>u(!1),children:e("common.cancel")}),b.jsx("button",{className:"btn btn-primary cookie-btn",onClick:()=>v(g),children:e("cookie.saveSelection")})]})]})}):null]})},Op={brandName:"VS Web Studio",founderName:"Vladyslav Svitlychnyi",email:"anfrage@vs-web-studio.de",emailHref:"mailto:anfrage@vs-web-studio.de",phone:"+49 1516 4392053",phoneHref:"tel:+4915164392053",addressLine:", 31135 Hildesheim",socialLinks:[{id:"linkedin",label:"LinkedIn",url:"https://www.linkedin.com/company/vs-web-studio/"},{id:"facebook",label:"Facebook",url:"https://www.facebook.com/people/VS-Web-Studio/61568000211668/?locale=uk_UA"},{id:"instagram",label:"Instagram",url:"https://www.instagram.com/vs.studio.anfrage/"},{id:"youtube",label:"YouTube",url:"https://www.youtube.com/@VSWebStudioDE"}]},YN=K.footer`
  border-top: 1px solid var(--obsidian-border);
  padding: 30px 0 44px;
  background:
    radial-gradient(circle at 12% 100%, rgba(106, 60, 25, .1), transparent 34%),
    linear-gradient(180deg, rgba(10, 9, 12, .9), var(--obsidian-950));
`,XN=K.div`
  width: 100%;
  max-width: 1560px;
  margin: 0 auto;
  padding-left: var(--gutter);
  padding-right: var(--gutter);
`,ZN=K.div`
  display: grid;
  grid-template-columns: minmax(260px, 1.4fr) repeat(4, minmax(140px, 1fr));
  gap: 24px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`,QN=K.div`
  p {
    margin: 0;
  }
`,cu=K.div`
  display: grid;
  align-content: start;
  gap: 10px;
`,Go=K.h2`
  margin: 0;
  color: var(--gold-300);
  font-size: 14px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`,JN=K.p`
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
`,uu=K.div`
  display: grid;
  gap: 8px;
`,eV=K.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 12px;
`,s0=`
  color: var(--champagne-text);
  text-decoration: none;
  transition: transform var(--dur-fast) var(--ease-smooth), color var(--dur-fast) var(--ease-smooth);

  &:hover,
  &:focus-visible {
    color: var(--gold-300);
    transform: translateY(-1px);
  }
`,Ht=K(Qn)`
  ${s0}
`,tV=K.a`
  ${s0}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--obsidian-border);
  border-radius: 8px;
  background: var(--obsidian-surface);
`,nV=K.button`
  ${s0}
  border: 0;
  background: transparent;
  padding: 0;
  font: inherit;
  cursor: pointer;
`,iV=e=>/[\u00C3\u00C2\uFFFD]/.test(e),Wo=(e,t)=>iV(e)?t:e,aV={linkedin:Uj,facebook:Hj,instagram:ci,youtube:Fj},rV=()=>{const{t:e}=_t(),t=()=>{window.dispatchEvent(new Event("open-cookie-settings"))};return b.jsx(YN,{children:b.jsx(XN,{children:b.jsxs(ZN,{children:[b.jsxs(QN,{children:[b.jsx(Go,{children:"VS Web Studio"}),b.jsx("p",{children:e("footer.description",{defaultValue:"Webdesign, Websites, SEO und Lead-Systeme für lokale Unternehmen in Hildesheim und Niedersachsen."})}),b.jsx(JN,{children:b.jsx("a",{href:Op.emailHref,children:Op.email})}),b.jsx(eV,{"aria-label":"VS Web Studio social media",children:Op.socialLinks.map(n=>{const a=aV[n.id];return b.jsx(tV,{href:n.url,target:"_blank",rel:"me noopener noreferrer","aria-label":n.label,title:n.label,children:b.jsx(a,{"aria-hidden":"true"})},n.id)})})]}),b.jsxs(cu,{children:[b.jsx(Go,{children:e("footer.columns.services",{defaultValue:"Leistungen"})}),b.jsxs(uu,{children:[b.jsx(Ht,{to:"/webdesign-hildesheim",children:e("footer.links.webdesign",{defaultValue:"Webdesign"})}),b.jsx(Ht,{to:"/website-erstellen-lassen",children:e("footer.links.landingpages",{defaultValue:"Landingpages"})}),b.jsx(Ht,{to:"/seo-hildesheim",children:e("footer.links.seoBase",{defaultValue:"SEO-Grundstruktur"})}),b.jsx(Ht,{to:"/lead-systeme",children:e("footer.links.leadSystems",{defaultValue:"Lead-Systeme"})}),b.jsx(Ht,{to:"/services",children:e("footer.links.aiContent",{defaultValue:"AI Content"})})]})]}),b.jsxs(cu,{children:[b.jsx(Go,{children:e("footer.columns.regions",{defaultValue:"Regionen"})}),b.jsxs(uu,{children:[b.jsx(Ht,{to:"/webdesign-hildesheim",children:e("footer.regions.hildesheim",{defaultValue:"Hildesheim"})}),b.jsx(Ht,{to:"/webdesign-hildesheim",children:e("footer.regions.hannover",{defaultValue:"Hannover"})}),b.jsx(Ht,{to:"/webdesign-hildesheim",children:e("footer.regions.braunschweig",{defaultValue:"Braunschweig"})}),b.jsx(Ht,{to:"/webdesign-hildesheim",children:e("footer.regions.niedersachsen",{defaultValue:"Niedersachsen"})}),b.jsx(Ht,{to:"/kontakt",children:e("footer.regions.onlineGermany",{defaultValue:"Deutschlandweit online"})})]})]}),b.jsxs(cu,{children:[b.jsx(Go,{children:e("footer.columns.legal",{defaultValue:"Rechtliches"})}),b.jsxs(uu,{children:[b.jsx(Ht,{to:"/impressum",children:Wo(e("footer.impressum"),"Impressum")}),b.jsx(Ht,{to:"/datenschutz",children:Wo(e("footer.datenschutz"),"Datenschutz")}),b.jsx(Ht,{to:"/agb",children:Wo(e("footer.agb"),"AGB")}),b.jsx(Ht,{to:"/cookies",children:Wo(e("footer.cookies"),"Cookies")}),b.jsx(nV,{type:"button",onClick:t,children:Wo(e("footer.cookieSettings"),"Cookie-Einstellungen")})]})]}),b.jsxs(cu,{children:[b.jsx(Go,{children:e("footer.columns.contact",{defaultValue:"Kontakt"})}),b.jsxs(uu,{children:[b.jsx(Ht,{to:"/kontakt",children:e("footer.links.freeConsultation",{defaultValue:"Kostenlose Erstberatung"})}),b.jsx(Ht,{to:"/faq",children:e("footer.links.faq",{defaultValue:"FAQ"})}),b.jsx(Ht,{to:"/portfolio",children:e("footer.links.portfolio",{defaultValue:"Portfolio"})})]})]})]})})})},sV=K.div`
  display: inline-flex;
  align-items: center;

  @media (min-width: 1024px) {
    display: none;
  }
`,oV=K.button`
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
`,zp=K(fe.span)`
  width: 22px;
  height: 2px;
  background: var(--gold-300);
  border-radius: 2px;
  display: block;
`,lV=K(fe.div)`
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
`,cV=K.div`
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
`,uV=K.span`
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
`,dV=K.button`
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
`,u4=K(Qn)`
  color: var(--champagne-text);
  text-decoration: none;
  font-size: clamp(30px, 8vw, 48px);
  font-weight: 700;
  line-height: 1.06;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 6px 0;
`,fV=K.div`
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold-700), transparent);
  margin: 2px 0 6px;
`,hV=K.header`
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
`,pV=K.div`
  width: 100%;
  max-width: 1560px;
  margin: 0 auto;
  padding-left: var(--gutter);
  padding-right: var(--gutter);
`,mV=K.div`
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
`,gV=K(Qn)`
  display: inline-flex;
  align-items: center;
  line-height: 0;
  text-decoration: none;
`,bV=K.span`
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
`,yV=K.nav`
  display: flex;
  align-items: center;
  gap: 10px;

  @media (max-width: 1023px) {
    display: none;
  }
`,vV=K(Qn)`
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
`,xV=K.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
  position: relative;
  z-index: 1200;
`,wV=K(Qn)`
  ${Bs}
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
`,SV=K.div`
  position: relative;
  display: inline-flex;
  align-items: center;
`,kV=K.button`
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
`,d4=K.span`
  font-size: 18px;
  line-height: 1;
`,EV=K.div`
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
`,TV=K.button`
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
`,AV={open:{rotate:45,y:8},closed:{rotate:0,y:0}},CV={open:{opacity:0},closed:{opacity:1}},MV={open:{rotate:-45,y:-8},closed:{rotate:0,y:0}},jV={open:{opacity:1},closed:{opacity:0}},OV={de:"Deutsch",en:"English",uk:"Українська",tr:"Türkçe",ar:"العربية",pl:"Polski",ku:"Kurmancî",fa:"فارسی",it:"Italiano",es:"Español",el:"Ελληνικά",ro:"Română",bg:"Български"},Rp={de:"DE",en:"EN",uk:"UA",tr:"TR",ar:"SA",pl:"PL",ku:"KU",fa:"IR",it:"IT",es:"ES",el:"GR",ro:"RO",bg:"BG"},f4=[{to:"/",labelKey:"header.startseite",fallback:"Startseite",icon:mO},{to:"/services",labelKey:"header.services",fallback:"Leistungen",icon:dx},{to:"/webdesign-hildesheim",labelKey:"header.webdesignHildesheim",fallback:"Webdesign Hildesheim",icon:dx},{to:"/seo-hildesheim",labelKey:"header.seo",fallback:"SEO",icon:Kg},{to:"/lead-systeme",labelKey:"header.leadSysteme",fallback:"Lead-Systeme",icon:c3},{to:"/portfolio",labelKey:"header.portfolio",fallback:"Portfolio",icon:cO},{to:"/preise",labelKey:"header.preise",fallback:"Preise",icon:u3},{to:"/ueber-uns",labelKey:"header.ueberUns",fallback:"Über uns",icon:p3},{to:"/kontakt",labelKey:"header.kontakt",fallback:"Kontakt",icon:oO}],zV=()=>{const[e,t]=E.useState(!1),[n,a]=E.useState(!1),{language:s,setLanguage:l}=dw(),{t:u}=_t(),f=E.useRef(null);E.useEffect(()=>{const m=g=>{f.current&&(f.current.contains(g.target)||a(!1))};return document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m)},[]),E.useEffect(()=>(e?(document.body.classList.add("modal-open"),a(!1)):document.body.classList.remove("modal-open"),()=>document.body.classList.remove("modal-open")),[e]);const d=()=>t(!1),h=m=>{l(m),a(!1)};return b.jsxs(hV,{$menuOpen:e,children:[b.jsx(pV,{children:b.jsxs(mV,{children:[b.jsx(gV,{to:"/",onClick:d,children:b.jsx(fe.div,{initial:{opacity:0,y:-12,scale:.95},animate:{opacity:1,y:0,scale:1},transition:{duration:.82,ease:hd},children:b.jsx(bV,{children:"<VS/>"})})}),b.jsx(yV,{children:f4.map(m=>{const g=m.icon;return b.jsxs(vV,{to:m.to,children:[b.jsx(g,{})," ",u(m.labelKey,{defaultValue:m.fallback})]},m.to)})}),b.jsxs(xV,{children:[b.jsxs(wV,{to:"/kontakt",children:[b.jsx(Ma,{})," ",u("common.projectRequest")]}),e?null:b.jsxs(SV,{ref:f,children:[b.jsx(kV,{type:"button","aria-expanded":n,"aria-label":`Language switcher ${Rp[s]}`,onClick:()=>a(m=>!m),children:b.jsx(d4,{children:Rp[s]})}),n?b.jsx(EV,{children:i0.map(m=>b.jsxs(TV,{type:"button",$active:s===m,onClick:()=>h(m),children:[b.jsx(d4,{children:Rp[m]}),b.jsx("span",{children:OV[m]})]},m))}):null]}),b.jsx(sV,{children:b.jsxs(oV,{onClick:()=>t(m=>!m),"aria-label":e?"Close menu":"Open menu",children:[b.jsx(zp,{animate:e?"open":"closed",variants:AV}),b.jsx(zp,{animate:e?"open":"closed",variants:CV}),b.jsx(zp,{animate:e?"open":"closed",variants:MV})]})})]})]})}),typeof document<"u"?Yp.createPortal(b.jsx(Dl,{children:e?b.jsxs(lV,{initial:"closed",animate:"open",exit:"closed",variants:jV,transition:{duration:.28,ease:mg},children:[b.jsxs(cV,{children:[b.jsx(uV,{children:"<VS/>"}),b.jsx(dV,{type:"button","aria-label":"Close menu",onClick:d,children:b.jsx(m3,{})})]}),f4.map(m=>{const g=m.icon;return b.jsxs("div",{children:[b.jsxs(u4,{to:m.to,onClick:d,children:[b.jsx(g,{})," ",u(m.labelKey,{defaultValue:m.fallback})]}),b.jsx(fV,{})]},m.to)}),b.jsxs(u4,{to:"/kontakt",onClick:d,children:[b.jsx(Ma,{})," ",u("common.projectRequest")]})]}):null}),document.body):null]})},RV="/assets/Do_wpQbv.avif",LV="/assets/B6mEF8qn.webp",DV="/assets/CFZ-Vu1C.avif",NV="/assets/DNUG6GH6.webp",VV=_s`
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
      image-set(url(${RV}) type('image/avif'), url(${LV}) type('image/webp'));
    background-position: center top;
    background-repeat: no-repeat;
    background-size: 100% auto;
  }

  @media (max-width: 767px) {
    &::before {
      background-image:
        linear-gradient(180deg, rgba(3, 3, 3, 0.28) 0%, rgba(3, 3, 3, 0.12) 42%, rgba(3, 3, 3, 0.34) 100%),
        image-set(url(${DV}) type('image/avif'), url(${NV}) type('image/webp'));
      background-size: 100% auto;
    }
  }
`,PV=K.div`
  min-height: 100vh;
  overflow-x: clip;
  ${VV}
`,_V=K(fe.main)`
  padding-top: 76px;

  @media (max-width: 767px) {
    padding-top: 66px;
  }

  @media (min-width: 768px) and (max-width: 1023px) {
    padding-top: 72px;
  }
`,BV=()=>{const e=Sn();return E.useEffect(()=>{window.scrollTo({top:0,behavior:"auto"})},[e.pathname]),b.jsxs(PV,{children:[b.jsx(Dj,{}),b.jsx(WN,{}),b.jsx(zV,{}),b.jsx(Dl,{mode:"wait",children:b.jsx(_V,{initial:{opacity:0,y:14},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},transition:{duration:.32,ease:Wi},children:b.jsx(ck,{})},e.pathname)}),b.jsx(rV,{}),b.jsx(vN,{}),b.jsx(KN,{})]})};function IV(e=!1){E.useEffect(()=>{if(e)return;let t=0,n=window.innerWidth*.5,a=window.innerHeight*.3;const s=()=>{document.documentElement.style.setProperty("--spotlight-x",`${n}px`),document.documentElement.style.setProperty("--spotlight-y",`${a}px`),t=0},l=u=>{n=u.clientX,a=u.clientY,t||(t=window.requestAnimationFrame(s))};return window.addEventListener("pointermove",l,{passive:!0}),s(),()=>{window.removeEventListener("pointermove",l),t&&window.cancelAnimationFrame(t)}},[e])}function $V(){const[e,t]=E.useState(!1);return E.useEffect(()=>{var s;const n=window.matchMedia("(prefers-reduced-motion: reduce)"),a=()=>t(n.matches);return t(n.matches),(s=n.addEventListener)==null||s.call(n,"change",a),()=>{var l;return(l=n.removeEventListener)==null?void 0:l.call(n,"change",a)}},[]),e}const HV=(e,t)=>t===7?["1 / 1","1 / 2","2 / 2","2 / 1","3 / 1","3 / 2","4 / 1 / 5 / 3"][e]:["1 / 1","1 / 2","2 / 2","2 / 1","3 / 1","3 / 2","4 / 2","4 / 1"][e],h4=(e,t)=>{const s=t===7?[{cx:34,cy:18},{cx:50,cy:30},{cx:34,cy:42},{cx:18,cy:54},{cx:34,cy:66},{cx:50,cy:78},{cx:50,cy:92}]:[{cx:34,cy:18},{cx:50,cy:30},{cx:34,cy:42},{cx:18,cy:54},{cx:34,cy:66},{cx:50,cy:78},{cx:34,cy:88},{cx:18,cy:92}];return s[Math.min(e,s.length-1)]},UV=K.section`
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
`,FV=K.div`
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
`,qV=K.header`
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
`,GV=K.div`
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(18px, 2.2vw, 30px);

  @media (max-width: 1023px) {
    grid-template-columns: 1fr;
  }
`,WV=K.article`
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
`,KV=K.div`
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
`,YV=K.div`
  position: relative;
  z-index: 1;
  min-height: 0;
  overflow: visible;
`,XV=K.svg`
  position: absolute;
  inset: 2% 4%;
  width: 92%;
  height: 96%;
  overflow: visible;
  pointer-events: none;

  @media (max-width: 767px) {
    display: none;
  }
`,ZV=K.polyline`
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
`,QV=K.circle.attrs(e=>({cx:h4(e.$activeStep,e.$stepCount).cx,cy:h4(e.$activeStep,e.$stepCount).cy,r:e.$activeStep>=e.$stepCount-1?0:1.45}))`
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
`,JV=K.div`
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
`,eP=K.div`
  position: relative;
  grid-area: ${({$index:e,$stepCount:t})=>HV(e,t)};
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
`,tP=K.span`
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
`,nP=K.span`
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
`,iP=K.div`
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
`,aP=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px;

  @media (max-width: 1023px) {
    grid-template-columns: 1fr;
  }
`,rP=K.div`
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,sP=K.div`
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
`,oP=K.a`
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
`,lP=K.p`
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
`,Lp=K.span`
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
`,cP={inbox:bO,spark:vO,phone:wO,checklist:tO,calendarSearch:Kg,calendarCheck:Yj,summary:sO,clock:nO,route:EO,headset:hO,task:CO},uP=["18 18 50 18","50 18 50 42","50 42 18 42","18 42 18 66","18 66 50 66","50 66 50 88"],dP=["18 18 50 18","50 18 50 42","50 42 18 42","18 42 18 66","18 66 50 66","50 66 50 88","50 88 18 88"],p4={id:"website",labelKey:"home.aiAssistantWorkflow.flows.website.label",titleKey:"home.aiAssistantWorkflow.flows.website.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.description",steps:[{id:"website-request",titleKey:"home.aiAssistantWorkflow.flows.website.steps.request.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.steps.request.description",icon:"inbox"},{id:"website-reaction",titleKey:"home.aiAssistantWorkflow.flows.website.steps.reaction.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.steps.reaction.description",icon:"spark"},{id:"website-callback",titleKey:"home.aiAssistantWorkflow.flows.website.steps.callback.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.steps.callback.description",icon:"phone"},{id:"website-details",titleKey:"home.aiAssistantWorkflow.flows.website.steps.details.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.steps.details.description",icon:"checklist"},{id:"website-calendar",titleKey:"home.aiAssistantWorkflow.flows.website.steps.calendar.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.steps.calendar.description",icon:"calendarSearch"},{id:"website-result",titleKey:"home.aiAssistantWorkflow.flows.website.steps.result.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.steps.result.description",icon:"calendarCheck"},{id:"website-summary",titleKey:"home.aiAssistantWorkflow.flows.website.steps.summary.title",descriptionKey:"home.aiAssistantWorkflow.flows.website.steps.summary.description",icon:"summary"}]},m4={id:"missed-call",labelKey:"home.aiAssistantWorkflow.flows.missedCall.label",titleKey:"home.aiAssistantWorkflow.flows.missedCall.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.description",steps:[{id:"call-start",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.start.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.start.description",icon:"phone"},{id:"call-busy",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.busy.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.busy.description",icon:"clock"},{id:"call-forward",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.forward.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.forward.description",icon:"route"},{id:"call-answer",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.answer.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.answer.description",icon:"headset"},{id:"call-details",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.details.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.details.description",icon:"checklist"},{id:"call-slot",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.slot.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.slot.description",icon:"calendarSearch"},{id:"call-task",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.task.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.task.description",icon:"task"},{id:"call-summary",titleKey:"home.aiAssistantWorkflow.flows.missedCall.steps.summary.title",descriptionKey:"home.aiAssistantWorkflow.flows.missedCall.steps.summary.description",icon:"summary"}]},fP=["home.aiAssistantWorkflow.benefits.items.lessMissed","home.aiAssistantWorkflow.benefits.items.fasterCallbacks","home.aiAssistantWorkflow.benefits.items.structuredData","home.aiAssistantWorkflow.benefits.items.fewerInterruptions","home.aiAssistantWorkflow.benefits.items.professionalImpression"],gw="home.aiAssistantWorkflow",hP=e=>e.startsWith(`${gw}.`),pP=(e,t)=>t===e?"active":t<e?"completed":"inactive",mP=(e,t)=>t===e?"active":t<e?"completed":"inactive",gP=({stepCount:e,activeStep:t})=>{const n=e===7?uP:dP;return b.jsxs(XV,{viewBox:"0 0 68 106","aria-hidden":"true",focusable:"false",children:[n.map((a,s)=>{const l=mP(t,s);return b.jsx(ZV,{points:a,$state:l},a)}),b.jsx(QV,{$activeStep:t,$stepCount:e})]})},bP=({step:e,index:t,stepCount:n,state:a})=>{const s=cP[e.icon];return b.jsxs(eP,{$state:a,$index:t,$stepCount:n,"aria-current":a==="active"?"step":void 0,children:[b.jsx(tP,{$state:a,children:a==="completed"?b.jsx(Qj,{"aria-hidden":"true"}):t+1}),b.jsx(nP,{$state:a,children:b.jsx(s,{"aria-hidden":"true"})}),b.jsxs(iP,{children:[b.jsx("strong",{children:e.title}),b.jsx("span",{children:e.description})]})]})},g4=({workflow:e,activeStep:t})=>b.jsxs(WV,{$flowId:e.id,"aria-label":e.title,children:[b.jsxs(KV,{children:[b.jsx("span",{children:e.label}),b.jsx("h3",{children:e.title}),b.jsx("p",{children:e.description})]}),b.jsxs(YV,{children:[b.jsx(gP,{stepCount:e.steps.length,activeStep:t}),b.jsx(JV,{$stepCount:e.steps.length,children:e.steps.map((n,a)=>{const s=pP(t,a);return b.jsx(bP,{step:n,index:a,stepCount:e.steps.length,state:s},n.id)})})]})]}),yP=({label:e,index:t})=>b.jsxs(sP,{children:[b.jsx("span",{children:String(t+1).padStart(2,"0")}),b.jsx("strong",{children:e})]}),vP=()=>{const{t:e,i18n:t}=_t(),[n,a]=E.useState(0),[s,l]=E.useState(0),[u,f]=E.useState(!1),[d,h]=E.useState(0),m=E.useCallback(w=>({id:w.id,label:e(w.labelKey),title:e(w.titleKey),description:e(w.descriptionKey),steps:w.steps.map(k=>({id:k.id,icon:k.icon,title:e(k.titleKey),description:e(k.descriptionKey)}))}),[e,d]),g=E.useMemo(()=>m(p4),[m]),v=E.useMemo(()=>m(m4),[m]),x=E.useMemo(()=>fP.map(w=>e(w)),[e,d]);return E.useEffect(()=>{if(u)return;const w=e(`${gw}.header.title`);hP(w)&&(f(!0),t.reloadResources(t.resolvedLanguage||t.language,"translation").then(()=>{h(k=>k+1)}))},[t,e,u]),E.useEffect(()=>{const w=window.setInterval(()=>{a(k=>(k+1)%p4.steps.length)},2800);return()=>{window.clearInterval(w)}},[]),E.useEffect(()=>{let w;const k=window.setTimeout(()=>{w=window.setInterval(()=>{l(T=>(T+1)%m4.steps.length)},3e3)},2e3);return()=>{window.clearTimeout(k),w&&window.clearInterval(w)}},[]),b.jsxs(UV,{"aria-labelledby":"ai-assistant-workflow-title",children:[b.jsx(Lp,{$variant:"gold","aria-hidden":"true"}),b.jsx(Lp,{$variant:"blue","aria-hidden":"true"}),b.jsx(Lp,{$variant:"cyan","aria-hidden":"true"}),b.jsxs(FV,{children:[b.jsxs(qV,{children:[b.jsx("span",{children:e("home.aiAssistantWorkflow.header.eyebrow")}),b.jsx("h2",{id:"ai-assistant-workflow-title",children:e("home.aiAssistantWorkflow.header.title")}),b.jsx("strong",{children:e("home.aiAssistantWorkflow.header.kicker")}),b.jsx("p",{children:e("home.aiAssistantWorkflow.header.description")})]}),b.jsxs(GV,{children:[b.jsx(g4,{workflow:g,activeStep:n}),b.jsx(g4,{workflow:v,activeStep:s})]}),b.jsxs(aP,{children:[b.jsx(rP,{"aria-label":e("home.aiAssistantWorkflow.benefits.aria"),children:x.map((w,k)=>b.jsx(yP,{label:w,index:k},w))}),b.jsxs(oP,{as:Qn,to:"/kontakt",children:[e("home.aiAssistantWorkflow.cta"),b.jsx(Ma,{"aria-hidden":"true"})]})]}),b.jsxs(lP,{children:[b.jsx(p3,{"aria-hidden":"true"}),b.jsx("span",{children:e("home.aiAssistantWorkflow.legal")})]})]})]})},Ct=({label:e,value:t,options:n,onChange:a})=>b.jsxs("div",{className:"seg",children:[b.jsx("div",{className:"seg-label",children:e}),b.jsx("div",{className:"seg-row",role:"group","aria-label":e,children:n.map(s=>b.jsxs("button",{type:"button",role:"checkbox","aria-checked":t.includes(s.value),className:`seg-btn ${t.includes(s.value)?"active":""}`,onClick:()=>a(t.includes(s.value)?t.filter(l=>l!==s.value):[...t,s.value]),children:[b.jsx("span",{className:"seg-title",children:s.title}),s.hint?b.jsx("span",{className:"seg-hint",children:s.hint}):null]},s.value))})]}),b4={de:["Schritt","Zurück","Weiter","Zusammenfassung","Bitte füllen Sie die erforderlichen Felder aus.","Projektdetails","Kontaktdaten"],en:["Step","Back","Next","Review","Please complete the required fields.","Project details","Contact details"],uk:["Крок","Назад","Далі","Підсумок","Заповніть обов’язкові поля.","Деталі проєкту","Контактні дані"],tr:["Adım","Geri","İleri","Özet","Lütfen zorunlu alanları doldurun.","Proje detayları","İletişim bilgileri"],ar:["الخطوة","رجوع","التالي","ملخص","يرجى إكمال الحقول المطلوبة.","تفاصيل المشروع","بيانات الاتصال"],pl:["Krok","Wstecz","Dalej","Podsumowanie","Uzupełnij wymagane pola.","Szczegóły projektu","Dane kontaktowe"],ku:["Gav","Paş","Pêş","Kurte","Ji kerema xwe qadên pêwîst dagirin.","Agahiyên projeyê","Agahiyên têkiliyê"],fa:["مرحله","بازگشت","بعدی","خلاصه","لطفاً فیلدهای الزامی را تکمیل کنید.","جزئیات پروژه","اطلاعات تماس"],it:["Passaggio","Indietro","Avanti","Riepilogo","Compila i campi obbligatori.","Dettagli del progetto","Dati di contatto"],es:["Paso","Atrás","Siguiente","Resumen","Completa los campos obligatorios.","Detalles del proyecto","Datos de contacto"],el:["Βήμα","Πίσω","Επόμενο","Σύνοψη","Συμπληρώστε τα υποχρεωτικά πεδία.","Στοιχεία έργου","Στοιχεία επικοινωνίας"],ro:["Pas","Înapoi","Înainte","Rezumat","Completați câmpurile obligatorii.","Detalii proiect","Date de contact"],bg:["Стъпка","Назад","Напред","Обобщение","Попълнете задължителните полета.","Детайли за проекта","Данни за контакт"]},bw=()=>{const{i18n:e}=_t(),[t,n,a,s,l,u,f]=b4[e.resolvedLanguage||e.language]??b4.de;return{step:t,back:n,next:a,review:s,required:l,project:u,contact:f}},xP=t0`
  from { opacity: 0; transform: translateX(var(--wizard-offset)); }
  to { opacity: 1; transform: translateX(0); }
`,wP=K.div`
  position: relative;
  min-width: 0;
  display: grid;
  gap: 16px;
  .wizard-progress {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .wizard-progress span {
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    height: 32px;
    border-radius: 9px;
    color: #b7b2a7;
    background: rgba(255, 255, 255, 0.045);
    border: 1px solid rgba(255, 255, 255, 0.12);
    font-size: 13px;
    font-weight: 700;
    transition:
      background 0.25s ease,
      color 0.25s ease,
      border-color 0.25s ease;
  }
  .wizard-progress .done {
    color: #f6d365;
    border-color: #8c733c;
  }
  .wizard-progress .current {
    color: #17120a;
    background: linear-gradient(110deg, #b8862d, #f9df97);
    border-color: #f6d365;
    box-shadow: 0 0 18px rgba(246, 211, 101, 0.22);
  }
  .wizard-heading {
    display: grid;
    gap: 5px;
  }
  .wizard-heading small {
    color: #f6d365;
    font-weight: 650;
  }
  .wizard-heading h3 {
    margin: 0;
    font-size: clamp(19px, 2.5vw, 26px);
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
  .wizard-heading h3:focus {
    outline: none;
  }
  .wizard-heading h3:focus-visible {
    outline: 2px solid #f6d365;
    outline-offset: 4px;
    border-radius: 3px;
  }
  .wizard-screen {
    min-width: 0;
    display: grid;
    gap: 12px;
    animation: ${xP} 320ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
  }
  @media (prefers-reduced-motion: reduce) {
    .wizard-screen {
      animation: none;
    }
    .wizard-progress span {
      transition: none;
    }
  }
`,SP=K.div`
  position: relative;
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 6px;
  > * {
    flex: 1 1 120px;
    min-height: 44px;
    margin: 0;
  }
  .wizard-back {
    background: rgba(255, 255, 255, 0.06);
    color: #f5dfac;
    border: 1px solid rgba(246, 211, 101, 0.35);
    box-shadow: none;
  }
  button:focus-visible,
  a:focus-visible {
    outline: 2px solid #f6d365;
    outline-offset: 3px;
  }
  button:disabled {
    opacity: 0.48;
    cursor: not-allowed;
    transform: none;
  }
`,kP=K.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
  gap: 8px;
  margin: 0;
  min-width: 0;
  > div {
    background: rgba(255, 255, 255, 0.045);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    padding: 10px 12px;
    min-width: 0;
  }
  dt {
    color: #e6ca82;
    font-size: 12px;
    font-weight: 650;
  }
  dd {
    margin: 5px 0 0;
    font-size: 14px;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
`,EP=({step:e,total:t,title:n,direction:a,children:s})=>{const l=bw(),u=E.useRef(null),f=E.useRef(e);return E.useEffect(()=>{var d;f.current!==e&&((d=u.current)==null||d.focus()),f.current=e},[e]),b.jsxs(wP,{children:[b.jsx("div",{className:"wizard-progress",role:"progressbar","aria-label":l.step,"aria-valuemin":1,"aria-valuemax":t,"aria-valuenow":e,children:Array.from({length:t},(d,h)=>b.jsx("span",{"aria-hidden":"true",className:h+1===e?"current":h+1<e?"done":"",children:h+1<e?"✓":h+1},h))}),b.jsxs("div",{className:"wizard-heading",children:[b.jsxs("small",{children:[l.step," ",e," / ",t]}),b.jsx("h3",{ref:u,tabIndex:-1,children:n})]}),b.jsx("div",{className:"wizard-screen",style:{"--wizard-offset":a<0?"-18px":"18px"},children:s},e)]})},TP="/assets/Bgwp57KR.webp",AP="/assets/BmhFIUL-.webp",CP="/assets/Vc9Lg5zG.webp",MP="/assets/C8dDkkp8.webp",jP={hidden:{opacity:0,y:34,scale:.98},show:{opacity:1,y:0,scale:1}},Dp=[{step:"01",image:TP},{step:"02",image:AP},{step:"03",image:CP},{step:"04",image:MP}],OP=["d1","d2","d3","d4"],li={goal:[{value:"leads",title:"home.configurator.options.goal.leads"},{value:"calls",title:"home.configurator.options.goal.calls"},{value:"booking",title:"home.configurator.options.goal.booking"},{value:"other",title:"home.configurator.options.common.other"}],integrations:[{value:"booking",title:"home.configurator.options.integrations.booking"},{value:"crm",title:"home.configurator.options.integrations.crm"},{value:"chat",title:"home.configurator.options.integrations.chat"},{value:"payments",title:"home.configurator.options.integrations.payments"},{value:"other",title:"home.configurator.options.common.other"}],ads:[{value:"none",title:"home.configurator.options.ads.none"},{value:"meta",title:"home.configurator.options.ads.meta"},{value:"google",title:"home.configurator.options.ads.google"},{value:"other",title:"home.configurator.options.common.other"}],term:[{value:"up-to-7",title:"home.configurator.options.term.up_to_7"},{value:"7-14",title:"home.configurator.options.term.from_7_to_14"},{value:"14-21",title:"home.configurator.options.term.from_14_to_21"},{value:"21-30",title:"home.configurator.options.term.from_21_to_30"},{value:"other",title:"home.configurator.options.common.other"}],content:[{value:"has",title:"home.configurator.options.content.has"},{value:"copy",title:"home.configurator.options.content.copy"},{value:"other",title:"home.configurator.options.common.other"}],languages:[{value:"basic",title:"home.configurator.options.languages.basic"},{value:"multi",title:"home.configurator.options.languages.multi"},{value:"other",title:"home.configurator.options.common.other"}],hosting:[{value:"shared",title:"home.configurator.options.hosting.shared"},{value:"vps",title:"home.configurator.options.hosting.vps"},{value:"managed",title:"home.configurator.options.hosting.managed"},{value:"other",title:"home.configurator.options.common.other"}],domain:[{value:"new-domain",title:"home.configurator.options.domain.new_domain"},{value:"existing-domain",title:"home.configurator.options.domain.existing_domain"},{value:"transfer",title:"home.configurator.options.domain.transfer"},{value:"other",title:"home.configurator.options.common.other"}],pages:[{value:"one",title:"home.configurator.options.pages.one"},{value:"up-to-3",title:"home.configurator.options.pages.up_to_3"},{value:"five-plus",title:"home.configurator.options.pages.five_plus"},{value:"other",title:"home.configurator.options.common.other"}],seo:[{value:"base",title:"home.configurator.options.seo.base"},{value:"extended",title:"home.configurator.options.seo.extended"},{value:"other",title:"home.configurator.options.common.other"}]},zP={leads:576,calls:558,booking:630,other:180},RP={booking:108,crm:153,chat:81,payments:189,other:45},LP={none:20,meta:108,google:135,other:25},DP={"up-to-7":198,"7-14":153,"14-21":81,"21-30":35,other:30},NP={has:35,copy:117,other:35},VP={basic:25,multi:135,other:25},PP={shared:30,vps:85,managed:120,other:30},_P={"new-domain":25,"existing-domain":20,transfer:45,other:25},BP={one:70,"up-to-3":117,"five-plus":189,other:70},IP={base:20,extended:126,other:20},$P={leads:576,calls:558,booking:630,other:320},HP={booking:108,crm:153,chat:81,payments:189,other:120},UP={none:20,meta:108,google:135,other:90},FP={"up-to-7":198,"7-14":153,"14-21":81,other:120,"21-30":35},qP={has:35,copy:117,other:90},GP={basic:25,multi:135,other:90},WP={shared:30,vps:85,managed:120,other:90},KP={"new-domain":25,"existing-domain":20,transfer:45,other:90},YP={one:70,"up-to-3":117,"five-plus":189,other:170},XP={base:20,extended:126,other:90},y4=e=>{const t=Math.min(pi.launchMax,Math.max(pi.launchMin,e*pi.launchScale));return pi.launchTiers.find(n=>t<=n)??pi.launchMax},vt={service:"Service",goal:"Ziel",integrations:"Integrationen",ads:"Werbung",term:"Zeitrahmen",content:"Content-Level",languages:"Sprachen",hosting:"Hosting",domain:"Domain",pages:"Seiten",seo:"SEO",songDuration:"Song duration",songLanguage:"Language",musicStyle:"Music style",vocals:"Vocals",fileFormat:"File format",socialVersion:"Social media version",extraRevision:"Additional revision",expressDelivery:"Express delivery"},ZP={service:{website:"Website & lead system",aiMusic:"AI Songs & Jingles"},goal:{leads:"Leads",calls:"Anrufe",booking:"Buchungen",other:"Andere"},integrations:{booking:"Buchung",crm:"CRM",chat:"Chat",payments:"Zahlungen",other:"Andere"},ads:{none:"Ohne Werbung",meta:"Meta",google:"Google",other:"Andere"},term:{"up-to-7":"Bis 1 Woche","7-14":"7-14 Tage","14-21":"14-21 Tage","21-30":"21-30 Tage",other:"Andere"},content:{has:"Texte vorhanden",copy:"Copywriting noetig",other:"Andere"},languages:{basic:"1 Sprache",multi:"2+ Sprachen",other:"Andere"},hosting:{shared:"Shared Hosting",vps:"VPS",managed:"Managed Hosting",other:"Andere"},domain:{"new-domain":"Neue Domain","existing-domain":"Domain vorhanden",transfer:"Domain-Transfer",other:"Andere"},pages:{one:"1 Seite","up-to-3":"Bis 3 Seiten","five-plus":"5+ Seiten",other:"Andere"},seo:{base:"SEO Base",extended:"SEO Extended",other:"Andere"},songDuration:{15:"15 sec",30:"30 sec",45:"45 sec",custom:"Custom"},songLanguage:{en:"English",de:"German","en-de":"English + German"},musicStyle:{pop:"Pop",edm:"EDM",hiphop:"Hip-Hop",corporate:"Corporate",funny:"Funny",elegant:"Elegant",other:"Other"},vocals:{"ai-vocal":"AI vocal",instrumental:"Instrumental only"},fileFormat:{mp3:"MP3","mp3-wav":"MP3 + WAV"},socialVersion:{no:"No",yes:"Yes"},extraRevision:{no:"No",yes:"Yes"},expressDelivery:{no:"No",yes:"Yes"}},QP=[{value:"website",title:"home.configurator.options.service.website"},{value:"aiMusic",title:"home.configurator.options.service.aiMusic"}],wa={songDuration:[{value:"15",title:"home.configurator.options.aiMusic.duration.15"},{value:"30",title:"home.configurator.options.aiMusic.duration.30"},{value:"45",title:"home.configurator.options.aiMusic.duration.45"},{value:"custom",title:"home.configurator.options.aiMusic.duration.custom"}],songLanguage:[{value:"en",title:"home.configurator.options.aiMusic.language.en"},{value:"de",title:"home.configurator.options.aiMusic.language.de"},{value:"en-de",title:"home.configurator.options.aiMusic.language.en_de"}],musicStyle:[{value:"pop",title:"home.configurator.options.aiMusic.style.pop"},{value:"edm",title:"home.configurator.options.aiMusic.style.edm"},{value:"hiphop",title:"home.configurator.options.aiMusic.style.hiphop"},{value:"corporate",title:"home.configurator.options.aiMusic.style.corporate"},{value:"funny",title:"home.configurator.options.aiMusic.style.funny"},{value:"elegant",title:"home.configurator.options.aiMusic.style.elegant"},{value:"other",title:"home.configurator.options.common.other"}],vocals:[{value:"ai-vocal",title:"home.configurator.options.aiMusic.vocals.ai_vocal"},{value:"instrumental",title:"home.configurator.options.aiMusic.vocals.instrumental"}],fileFormat:[{value:"mp3",title:"home.configurator.options.aiMusic.fileFormat.mp3"},{value:"mp3-wav",title:"home.configurator.options.aiMusic.fileFormat.mp3_wav"}],socialVersion:[{value:"no",title:"home.configurator.options.common.no"},{value:"yes",title:"home.configurator.options.common.yes"}],extraRevision:[{value:"no",title:"home.configurator.options.common.no"},{value:"yes",title:"home.configurator.options.common.yes"}],expressDelivery:[{value:"no",title:"home.configurator.options.common.no"},{value:"yes",title:"home.configurator.options.common.yes"}]},Ii=(e,t)=>[e[e.length-1]??t],us=(e,t)=>e[0]??t,JP=()=>{const{t:e}=_t(),t=bw(),[n,a]=E.useState(1),[s,l]=E.useState(1),u=de=>{l(de>n?1:-1),a(de)},[f,d]=E.useState(["website"]),[h,m]=E.useState([]),[g,v]=E.useState([]),[x,w]=E.useState([]),[k,T]=E.useState([]),[C,A]=E.useState([]),[j,D]=E.useState([]),[O,P]=E.useState([]),[N,R]=E.useState([]),[G,F]=E.useState([]),[$,Z]=E.useState([]),[ee,H]=E.useState(["15"]),[J,z]=E.useState(["en"]),[_,B]=E.useState(["pop"]),[te,L]=E.useState(["ai-vocal"]),[X,se]=E.useState(["mp3"]),[re,le]=E.useState(["no"]),[ue,me]=E.useState(["no"]),[Le,Te]=E.useState(["no"]),Qe=us(f,"website"),Et=()=>{u(1),m([]),v([]),w([]),T([]),A([]),D([]),P([]),R([]),F([]),Z([]),H(["15"]),z(["en"]),B(["pop"]),L(["ai-vocal"]),se(["mp3"]),le(["no"]),me(["no"]),Te(["no"])},oe=(de,we,Ot)=>e(de,{defaultValue:we,...Ot}),qt=(de,we)=>{var Ot;return((Ot=ZP[de])==null?void 0:Ot[we])??we},We=(de,we)=>we.map(Ot=>({...Ot,title:oe(Ot.title,qt(de,Ot.value))})),_n=E.useMemo(()=>We("service",QP),[e]),ge=E.useMemo(()=>({goal:We("goal",li.goal),integrations:We("integrations",li.integrations),ads:We("ads",li.ads),term:We("term",li.term),content:We("content",li.content),languages:We("languages",li.languages),hosting:We("hosting",li.hosting),domain:We("domain",li.domain),pages:We("pages",li.pages),seo:We("seo",li.seo),songDuration:We("songDuration",wa.songDuration),songLanguage:We("songLanguage",wa.songLanguage),musicStyle:We("musicStyle",wa.musicStyle),vocals:We("vocals",wa.vocals),fileFormat:We("fileFormat",wa.fileFormat),socialVersion:We("socialVersion",wa.socialVersion),extraRevision:We("extraRevision",wa.extraRevision),expressDelivery:We("expressDelivery",wa.expressDelivery)}),[e]),Oe=(de,we)=>de.map(Ot=>{var Ki;return((Ki=we.find(wi=>wi.value===Ot))==null?void 0:Ki.title)||Ot}).join(", "),ke=E.useMemo(()=>{if(![h,g,x,k,C,j,O,N,G,$].every(Ei=>Ei.length>0))return{isComplete:!1};const we=(Ei,Il)=>Ei.reduce((Hs,Na)=>Hs+(Il[Na]??0),0),Ot=we(h,zP)+we(g,RP)+we(x,LP)+we(k,DP)+we(C,NP)+we(j,VP)+we(O,PP)+we(N,_P)+we(G,BP)+we($,IP),Ki=we(h,$P)+we(g,HP)+we(x,UP)+we(k,FP)+we(C,qP)+we(j,GP)+we(O,WP)+we(N,KP)+we(G,YP)+we($,XP),wi=y4(Ot),Si=Math.max(wi,y4(Ki)),Yi=j.includes("multi")||G.includes("five-plus")||$.includes("extended")||x.some(Ei=>Ei!=="none"&&Ei!=="other")||g.includes("crm")||g.includes("payments"),Qt=Si>=pi.launchMax?"Pro":Si>=pi.launchTiers[1]||Yi?"Business":"Starter",Da=Qt==="Pro"?pi.proSupportMonthly:Qt==="Business"?pi.businessSupportMonthly:pi.starterSupportMonthly,ki=Qt==="Pro"?Pe.pro:Qt==="Business"?Pe.business:Pe.starter,Od=[oe("home.configurator.bullets.prototype","Prototyp und Struktur mit Fokus auf Anfragen"),oe("home.configurator.bullets.goal","Ziele: {{value}}",{value:Oe(h,ge.goal)}),oe("home.configurator.bullets.integrations","Integrationen: {{value}}",{value:Oe(g,ge.integrations)}),oe("home.configurator.bullets.term","Zeitrahmen: {{value}}",{value:Oe(k,ge.term)}),oe("home.configurator.bullets.hosting","Hosting: {{value}}",{value:Oe(O,ge.hosting)}),oe("home.configurator.bullets.domain","Domain: {{value}}",{value:Oe(N,ge.domain)}),oe("home.configurator.bullets.pages","Seiten: {{value}}",{value:Oe(G,ge.pages)}),oe("home.configurator.bullets.analytics","GA4 und Event-Tracking fuer Formulare/Kontakte"),C.includes("copy")?oe("home.configurator.bullets.copy_true","Unterstuetzung bei Texten und Offer"):oe("home.configurator.bullets.copy_false","Wir arbeiten mit Ihren vorhandenen Texten"),oe("home.configurator.bullets.market_note","Orientierungspreis unter marktueblichem Niveau fuer kleine Unternehmen")];return{isComplete:!0,pack:Qt,bullets:Od,totalFrom:wi,totalTo:Si,supportMonthly:Da,websiteAboMonthly:ki.websiteAboMonthly,websiteAboSetup:ki.websiteAboSetup,websiteAboChangeMinutes:ki.websiteAboChangeMinutes,cta:"/kontakt"}},[x,C,N,h,O,g,j,G,$,e,k,ge]),Bn=E.useMemo(()=>{const de=us(ee,"15"),we=us(J,"en"),Ot=us(re,"no"),Ki=us(ue,"no"),wi=us(Le,"no"),Yi=(er.baseByDuration[de]??er.baseByDuration[15])+(de==="custom"?er.additional15Seconds:0)+(we==="en-de"?er.additionalLanguageVersion:0)+(Ot==="yes"?er.socialMediaCut:0)+(Ki==="yes"?er.extraRevision:0)+(wi==="yes"?er.expressDelivery:0),Qt=de==="15"?oe("home.configurator.aiMusic.pack.basic","Short AI Jingle"):de==="30"?oe("home.configurator.aiMusic.pack.standard","Business Promo Song"):oe("home.configurator.aiMusic.pack.premium","Full Brand Music Pack");return{bullets:[oe("home.configurator.aiMusic.bullets.service","Custom AI-generated song, jingle or brand music"),oe("home.configurator.aiMusic.bullets.duration","Duration: {{value}}",{value:Oe(ee,ge.songDuration)}),oe("home.configurator.aiMusic.bullets.language","Language: {{value}}",{value:Oe(J,ge.songLanguage)}),oe("home.configurator.aiMusic.bullets.style","Music style: {{value}}",{value:Oe(_,ge.musicStyle)}),oe("home.configurator.aiMusic.bullets.vocals","Vocals: {{value}}",{value:Oe(te,ge.vocals)}),oe("home.configurator.aiMusic.bullets.format","File format: {{value}}",{value:Oe(X,ge.fileFormat)}),Ot==="yes"?oe("home.configurator.aiMusic.bullets.social_true","Social media cut included"):oe("home.configurator.aiMusic.bullets.social_false","No separate social media cut"),wi==="yes"?oe("home.configurator.aiMusic.bullets.express_true","Express delivery selected"):oe("home.configurator.aiMusic.bullets.express_false","Standard delivery")],total:Yi,packageName:Qt,cta:"/kontakt"}},[Le,ue,X,_,re,ee,J,e,ge,te]),ni=E.useMemo(()=>{if(Qe==="aiMusic")return[oe("home.configurator.aiMusic.brief.title","Brief from the AI Songs & Jingles configurator:"),oe("home.configurator.aiMusic.brief.package","Package: {{value}}",{value:Bn.packageName}),oe("home.configurator.aiMusic.brief.duration","Duration: {{value}}",{value:Oe(ee,ge.songDuration)}),oe("home.configurator.aiMusic.brief.language","Language: {{value}}",{value:Oe(J,ge.songLanguage)}),oe("home.configurator.aiMusic.brief.style","Music style: {{value}}",{value:Oe(_,ge.musicStyle)}),oe("home.configurator.aiMusic.brief.vocals","Vocals: {{value}}",{value:Oe(te,ge.vocals)}),oe("home.configurator.aiMusic.brief.file_format","File format: {{value}}",{value:Oe(X,ge.fileFormat)}),oe("home.configurator.aiMusic.brief.social","Social media version: {{value}}",{value:Oe(re,ge.socialVersion)}),oe("home.configurator.aiMusic.brief.extra_revision","Additional revision: {{value}}",{value:Oe(ue,ge.extraRevision)}),oe("home.configurator.aiMusic.brief.express","Express delivery: {{value}}",{value:Oe(Le,ge.expressDelivery)}),oe("home.configurator.aiMusic.brief.total","Estimated total: {{value}}",{value:`${Bn.total} EUR`})].join(`
`);if(!ke.isComplete)return"";const de=ke.totalFrom===ke.totalTo?`${ke.totalFrom} EUR`:`${ke.totalFrom} - ${ke.totalTo} EUR`;return[oe("home.configurator.brief.title","Brief aus dem Angebots-Konfigurator:"),oe("home.configurator.brief.goal","Ziel: {{value}}",{value:Oe(h,ge.goal)}),oe("home.configurator.brief.integrations","Integrationen: {{value}}",{value:Oe(g,ge.integrations)}),oe("home.configurator.brief.ads","Werbung: {{value}}",{value:Oe(x,ge.ads)}),oe("home.configurator.brief.term","Zeitrahmen: {{value}}",{value:Oe(k,ge.term)}),oe("home.configurator.brief.content","Content: {{value}}",{value:Oe(C,ge.content)}),oe("home.configurator.brief.languages","Sprachen: {{value}}",{value:Oe(j,ge.languages)}),oe("home.configurator.brief.hosting","Hosting: {{value}}",{value:Oe(O,ge.hosting)}),oe("home.configurator.brief.domain","Domain: {{value}}",{value:Oe(N,ge.domain)}),oe("home.configurator.brief.pages","Seiten: {{value}}",{value:Oe(G,ge.pages)}),oe("home.configurator.brief.seo","SEO: {{value}}",{value:Oe($,ge.seo)}),oe("home.configurator.brief.launch_price","Startpreis: {{value}}",{value:de}),oe("home.configurator.brief.support_monthly","Support / Monat: {{value}}",{value:`${ke.supportMonthly} EUR`}),oe("home.configurator.brief.website_abo","Website-Abo: {{value}}",{value:`${ke.websiteAboMonthly} EUR/Monat + ${ke.websiteAboSetup} EUR Einrichtung, ${zu} Monate Mindestlaufzeit; Website-Erstellung, Standard-Hosting, .de-Domain und 1 Stunde Betreuung pro Monat inklusive`})].join(`
`)},[Qe,x,Bn,C,N,Le,ue,X,h,O,g,j,_,G,$,re,ee,J,e,k,ge,te,ke]),yi=[["service","goal"],["integrations","ads"],["pages","content","languages"],["hosting","domain"],["term","seo"]],Me=[["service","songDuration"],["songLanguage","musicStyle"],["vocals","fileFormat"],["socialVersion","extraRevision"],["expressDelivery"]],lt={service:f,goal:h,integrations:g,ads:x,term:k,content:C,languages:j,hosting:O,domain:N,pages:G,seo:$,songDuration:ee,songLanguage:J,musicStyle:_,vocals:te,fileFormat:X,socialVersion:re,extraRevision:ue,expressDelivery:Le},kn=Qe==="aiMusic"?Me:yi,vi=kn[n-1]??[],Bl=de=>oe("home.configurator.labels."+de,vt[de]),xi=vi.every(de=>lt[de].length>0)&&(n!==5||Qe==="aiMusic"||ke.isComplete),Zt={service:b.jsx(Ct,{label:oe("home.configurator.labels.service",vt.service),value:f,options:_n,onChange:de=>d(Ii(de,Qe))}),songDuration:b.jsx(Ct,{label:oe("home.configurator.labels.songDuration",vt.songDuration),value:ee,options:ge.songDuration,onChange:de=>H(Ii(de,"15"))}),songLanguage:b.jsx(Ct,{label:oe("home.configurator.labels.songLanguage",vt.songLanguage),value:J,options:ge.songLanguage,onChange:de=>z(Ii(de,"en"))}),musicStyle:b.jsx(Ct,{label:oe("home.configurator.labels.musicStyle",vt.musicStyle),value:_,options:ge.musicStyle,onChange:de=>B(Ii(de,"pop"))}),vocals:b.jsx(Ct,{label:oe("home.configurator.labels.vocals",vt.vocals),value:te,options:ge.vocals,onChange:de=>L(Ii(de,"ai-vocal"))}),fileFormat:b.jsx(Ct,{label:oe("home.configurator.labels.fileFormat",vt.fileFormat),value:X,options:ge.fileFormat,onChange:de=>se(Ii(de,"mp3"))}),socialVersion:b.jsx(Ct,{label:oe("home.configurator.labels.socialVersion",vt.socialVersion),value:re,options:ge.socialVersion,onChange:de=>le(Ii(de,"no"))}),extraRevision:b.jsx(Ct,{label:oe("home.configurator.labels.extraRevision",vt.extraRevision),value:ue,options:ge.extraRevision,onChange:de=>me(Ii(de,"no"))}),expressDelivery:b.jsx(Ct,{label:oe("home.configurator.labels.expressDelivery",vt.expressDelivery),value:Le,options:ge.expressDelivery,onChange:de=>Te(Ii(de,"no"))}),goal:b.jsx(Ct,{label:oe("home.configurator.labels.goal",vt.goal),value:h,options:ge.goal,onChange:m}),integrations:b.jsx(Ct,{label:oe("home.configurator.labels.integrations",vt.integrations),value:g,options:ge.integrations,onChange:v}),ads:b.jsx(Ct,{label:oe("home.configurator.labels.ads",vt.ads),value:x,options:ge.ads,onChange:w}),term:b.jsx(Ct,{label:oe("home.configurator.labels.term",vt.term),value:k,options:ge.term,onChange:T}),content:b.jsx(Ct,{label:oe("home.configurator.labels.content",vt.content),value:C,options:ge.content,onChange:A}),languages:b.jsx(Ct,{label:oe("home.configurator.labels.languages",vt.languages),value:j,options:ge.languages,onChange:D}),hosting:b.jsx(Ct,{label:oe("home.configurator.labels.hosting",vt.hosting),value:O,options:ge.hosting,onChange:P}),domain:b.jsx(Ct,{label:oe("home.configurator.labels.domain",vt.domain),value:N,options:ge.domain,onChange:R}),pages:b.jsx(Ct,{label:oe("home.configurator.labels.pages",vt.pages),value:G,options:ge.pages,onChange:F}),seo:b.jsx(Ct,{label:oe("home.configurator.labels.seo",vt.seo),value:$,options:ge.seo,onChange:Z})};return b.jsxs("div",{className:"card configurator-card",children:[b.jsx(EP,{step:n,total:6,direction:s,title:n===6?t.review:vi.map(Bl).join(" · "),children:n<6?b.jsxs(b.Fragment,{children:[vi.map(de=>b.jsx("div",{children:Zt[de]},de)),!xi&&b.jsx("p",{className:"wizard-hint",role:"status",children:t.required})]}):b.jsxs(b.Fragment,{children:[b.jsx(kP,{children:kn.flat().map(de=>b.jsxs("div",{children:[b.jsx("dt",{children:Bl(de)}),b.jsx("dd",{children:Oe(lt[de],de==="service"?_n:ge[de])})]},de))}),Qe==="aiMusic"?b.jsxs("div",{className:"offer",children:[b.jsxs("div",{className:"offer-title",children:[oe("home.configurator.recommended","Empfohlen:")," ",b.jsx("strong",{children:Bn.packageName})]}),b.jsxs("p",{className:"offer-price",children:[oe("home.configurator.aiMusic.totalPrice","Estimated total:")," ",b.jsxs("strong",{children:[Bn.total," EUR"]})]}),b.jsx("ul",{className:"offer-list",children:Bn.bullets.map(de=>b.jsx("li",{children:de},de))}),b.jsx(Qn,{to:Bn.cta,state:{prefillNeed:ni,prefillService:Qe},className:"btn btn-primary offer-cta",children:oe("home.configurator.cta","Kontaktanfrage und exakter Kostenvoranschlag")})]}):b.jsx("div",{className:"offer",children:ke.isComplete?b.jsxs(b.Fragment,{children:[b.jsxs("div",{className:"offer-title",children:[oe("home.configurator.recommended","Empfohlen:")," ",b.jsx("strong",{children:ke.pack==="Pro"?oe("home.configurator.pack.pro","Pro"):ke.pack==="Business"?oe("home.configurator.pack.business","Business"):oe("home.configurator.pack.starter","Starter")})]}),b.jsxs("p",{className:"offer-price",children:[oe("home.configurator.launchPrice","Startpreis:")," ",b.jsx("strong",{children:ke.totalFrom===ke.totalTo?`${ke.totalFrom} EUR`:`${ke.totalFrom} - ${ke.totalTo} EUR`})]}),b.jsx("ul",{className:"offer-list",children:ke.bullets.map(de=>b.jsx("li",{children:de},de))}),b.jsxs("div",{className:"support-grid",children:[b.jsxs("article",{className:"support-card",children:[b.jsx("h3",{children:oe("home.configurator.supportMonthly","Support / Monat")}),b.jsx("p",{children:b.jsxs("strong",{children:[ke.supportMonthly," EUR"]})})]}),b.jsxs("article",{className:"support-card",children:[b.jsx("h3",{children:oe("home.configurator.websiteAboLabel","Website-Abo (12 Monate)")}),b.jsx("p",{children:b.jsxs("strong",{children:[ke.websiteAboMonthly," EUR/Monat"]})}),b.jsxs("p",{children:[oe("home.configurator.aboSetup","Einrichtung"),": ",ke.websiteAboSetup," EUR"]}),b.jsx("p",{children:oe("home.configurator.aboChanges","{{minutes}} Minuten Inhaltsänderungen/Monat inklusive",{minutes:ke.websiteAboChangeMinutes})}),b.jsx("p",{children:oe("home.configurator.aboHourPolicy","Eine Stunde Betreuung pro Monat, flexibel für Aktualisierungen oder technische Prüfung nutzbar.")}),b.jsx("p",{children:oe("home.configurator.aboIncludes","Website-Erstellung, Standard-Hosting, eine verfügbare .de-Domain und technische Pflege inklusive.")}),b.jsx("p",{children:oe("home.configurator.aboAfterYear","Nach 12 Monaten monatlich kündbar; Hosting und Betreuung enden mit dem Vertrag. Domain und Inhalte auf Wunsch übertragbar.")})]})]}),b.jsx(Qn,{to:ke.cta,state:{prefillNeed:ni,prefillService:Qe},className:"btn btn-primary offer-cta",children:oe("home.configurator.cta","Kontaktanfrage und exakter Kostenvoranschlag")})]}):b.jsx("div",{className:"offer-empty",children:oe("home.configurator.empty",'Waehlen Sie mindestens eine Option in jedem Block. Mehrfachauswahl ist moeglich; bei "Andere" wird keine Zusatzgebuehr berechnet.')})})]})}),b.jsxs(SP,{children:[n>1&&b.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>u(n-1),children:["← ",t.back]}),n<6?b.jsxs("button",{type:"button",className:"btn btn-primary",disabled:!xi,onClick:()=>xi&&u(n+1),children:[n===5?t.review:t.next," →"]}):b.jsx("button",{type:"button",className:"btn btn-secondary",onClick:Et,children:oe("home.configurator.reset","Alles zurücksetzen")})]})]})},e_=K.div`
  .configurator {
    display: grid;
    justify-items: center;
  }

  .configurator > div:last-child { width: min(100%, 860px); }

  .configurator-card {
    border-radius: 20px;
    background: rgba(17, 18, 24, 0.62);
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.55);
    overflow: hidden;
    position: relative;
    display: grid;
    gap: 16px;
    padding: clamp(16px, 3vw, 28px);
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

  .wizard-hint {
    margin: 0;
    font-size: 13px;
    color: #e6ca82;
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
    padding: 12px 38px 12px 12px;
    min-height: 48px;
    color: inherit;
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

  .seg-btn:focus-visible {
    outline: 2px solid #f6d365;
    outline-offset: 3px;
  }

  .seg-btn.active .seg-title::after {
    content: '✓';
    position: absolute;
    right: -25px;
    top: 0;
    color: #f6d365;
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

    strong { display: block; font-size: clamp(28px, 5vw, 44px); color: #f6d365; }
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

  @media (prefers-reduced-motion: reduce) {
    .seg-btn, .seg-btn::before, .seg-btn::after, .support-card { transition: none; animation: none; }
    .seg-btn:hover, .seg-btn:active, .support-card:hover { transform: none; }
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
`,ei={hidden:{opacity:0,y:40},visible:{opacity:1,y:0,transition:{duration:.6,ease:Wi}}},G$={hidden:{opacity:0,x:-40},visible:{opacity:1,x:0,transition:{duration:.7,ease:Wi}}},W$={hidden:{opacity:0,x:40},visible:{opacity:1,x:0,transition:{duration:.7,ease:Wi}}},Is={hidden:{opacity:0,scale:.95},visible:{opacity:1,scale:1,transition:{duration:.8,ease:Wi}}},$s={hidden:{},visible:{transition:{staggerChildren:.1}}},t_=()=>{const{t:e}=_t();return b.jsx(e_,{children:b.jsxs(fe.section,{className:"section configurator",initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.18},variants:ei,children:[b.jsxs("div",{className:"section-header",children:[b.jsx("h2",{children:e("home.configurator.title",{defaultValue:"Angebots-Konfigurator"})}),b.jsx("p",{className:"section-description",children:e("home.configurator.desc",{defaultValue:"Wählen Sie Projektparameter und erhalten Sie einen Startpreis sowie passende Support-Tarife."})})]}),b.jsx(fe.div,{variants:Is,children:b.jsx(JP,{})})]})})},yw=({text:e,durationMs:t=2400,typeSpeedMs:n,storageKey:a="terminal_typed_once",start:s=!0,respectReducedMotion:l=!0,persistInSession:u=!0,minIntervalMs:f=18})=>{const[d,h]=E.useState(0),[m,g]=E.useState(!1),v=E.useMemo(()=>{if(n&&n>0)return Math.max(f,n);const x=Math.max(e.length,1);return Math.max(f,Math.floor(t/x))},[t,f,e.length,n]);return E.useEffect(()=>{h(0),g(!1)},[e]),E.useEffect(()=>{if(typeof window>"u")return;if(l&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){h(e.length),g(!0);return}if(!s){h(0),g(!1);return}if((u?window.sessionStorage.getItem(a):null)==="1"){h(e.length),g(!0);return}let k=0;const T=window.setInterval(()=>{k+=1,h(k),k>=e.length&&(window.clearInterval(T),g(!0),u&&window.sessionStorage.setItem(a,"1"))},v);return()=>window.clearInterval(T)},[v,u,l,s,a,e]),b.jsxs("span",{className:"terminal-text","aria-label":e,children:[e.slice(0,d),!m&&b.jsx("span",{className:"terminal-cursor",children:"|"})]})},n_=K.div`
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
`,i_=()=>{const{t:e}=_t(),t=TN.map((a,s)=>({question:e(`home.faq.q${s+1}`,{defaultValue:a.question}),answer:e(`home.faq.a${s+1}`,{defaultValue:a.answer})})),n=[{to:"/services",label:e("header.services",{defaultValue:"Services"})},{to:"/preise",label:e("header.preise",{defaultValue:"Preise"})},{to:"/referenzen",label:e("header.referenzen",{defaultValue:"Referenzen"})},{to:"/ueber-uns",label:e("header.ueberUns",{defaultValue:"Über uns"})},{to:"/kontakt",label:e("header.kontakt",{defaultValue:"Kontakt"})}];return b.jsx(n_,{children:b.jsxs(fe.section,{id:"faq",className:"section",initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.18},variants:ei,children:[b.jsxs("div",{className:"section-header",children:[b.jsx("h2",{children:b.jsx(yw,{text:e("home.faqTitle",{defaultValue:"FAQ"}),durationMs:2200,storageKey:"faq_title_v2"})}),b.jsx("p",{className:"section-description",children:e("home.faq.desc",{defaultValue:"Antworten auf haeufige Fragen zu Timing, Kosten, Launch-Prozess und laufender Betreuung."})})]}),b.jsx(fe.div,{className:"faq",variants:$s,children:t.map(a=>b.jsxs(fe.details,{variants:Is,children:[b.jsx("summary",{children:a.question}),b.jsx("div",{className:"faq-answer",children:b.jsx("p",{children:a.answer})})]},a.question))}),b.jsxs(fe.div,{className:"faq-links-card",variants:ei,children:[b.jsxs("div",{className:"faq-links-header",children:[b.jsx("h3",{children:e("home.faq.linksTitle",{defaultValue:"Wichtige Seiten"})}),b.jsx("p",{children:e("home.faq.linksDesc",{defaultValue:"Direkte Einstiege fuer Leistungen, Preise, Referenzen, Agenturprofil und Projektanfrage."})})]}),b.jsx("nav",{className:"faq-links-grid","aria-label":e("home.faq.linksAria",{defaultValue:"Wichtige Seiten"}),children:n.map(a=>b.jsx(ng,{to:a.to,className:"faq-link-pill",children:a.label},a.to))})]})]})})},a_="/assets/k8mLWSsP.webm",r_=K.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: 0;
`,s_=K.video`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.04);
  z-index: 0;
`,o_=K.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, rgb(0 0 0 / 87%) 0%, rgb(0 0 0 / 48%) 50%, rgba(0, 0, 0, 0.4) 100%);
  z-index: 1;
`,l_=()=>b.jsxs(r_,{children:[b.jsx(s_,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,preload:"metadata",poster:"/images/hero-generated.svg",children:b.jsx("source",{src:a_,type:"video/webm"})}),b.jsx(o_,{})]}),c_=K.div`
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
`,u_=({reducedMotion:e})=>{const{t}=_t(),{scrollYProgress:n}=ij(),a=it(n,[0,.45],[0,-24]),s=it(n,[0,.4],[0,30]),[l,u]=E.useState({x:0,y:0}),f=h=>{if(e)return;const m=h.currentTarget.getBoundingClientRect(),g=(h.clientX-m.left-m.width/2)/12,v=(h.clientY-m.top-m.height/2)/12;u({x:Math.max(-8,Math.min(8,g)),y:Math.max(-8,Math.min(8,v))})},d=()=>u({x:0,y:0});return b.jsx(c_,{children:b.jsxs(fe.section,{className:"hero hero-with-video",initial:"hidden",animate:"show",variants:jP,transition:{duration:.85,ease:hd},children:[b.jsx(fe.div,{className:"hero-video-parallax",style:{y:s},children:b.jsx(l_,{})}),b.jsxs(fe.div,{className:"hero-content",style:{y:a},initial:{opacity:0,y:16},animate:{opacity:1,y:0},transition:{duration:.9,ease:Wi},children:[b.jsx("h1",{children:b.jsx(yw,{text:t("home.heroTitle",{defaultValue:"Mehr Kundenanfragen durch eine moderne Website"}),durationMs:6200,storageKey:"hero_terminal_once"})}),b.jsx("p",{children:t("home.heroSubtitle",{defaultValue:"VS Web Studio erstellt schnelle Websites, Landingpages und Lead-Systeme für lokale Unternehmen in Hildesheim und Niedersachsen."})}),b.jsx("p",{className:"hero-supporting",children:t("home.heroSupporting",{defaultValue:"Für Handwerker, Restaurants, Praxen, Studios und Dienstleister, die online professioneller wirken und mehr Anfragen bekommen wollen."})}),b.jsx("div",{className:"btn-row",children:b.jsxs(Qn,{to:"/kontakt",className:"btn btn-primary btn-magnetic",onMouseMove:f,onMouseLeave:d,style:{transform:`translate(${l.x}px, ${l.y}px)`},children:[b.jsx(Ma,{})," ",t("home.heroPrimaryCta",{defaultValue:"Kostenlose Erstberatung"})]})}),b.jsx("p",{className:"hero-trustline",children:t("home.heroTrustline",{defaultValue:"Webdesign · SEO-Grundstruktur · Mobile Optimierung · Kontaktformular · Google Business Unterstützung"})})]}),b.jsxs("aside",{className:"hero-bento",children:[b.jsxs("article",{className:"bento-tile",children:[b.jsx("span",{children:t("home.hero.bento.speed.label",{defaultValue:"Geschwindigkeit"})}),b.jsx("strong",{children:t("home.hero.bento.speed.value",{defaultValue:"90+ Lighthouse"})}),b.jsx(l3,{className:"bento-icon-bg","aria-hidden":"true"})]}),b.jsxs("article",{className:"bento-tile",children:[b.jsx("span",{children:t("home.hero.bento.seo.label",{defaultValue:"SEO"})}),b.jsx("strong",{children:t("home.hero.bento.seo.value",{defaultValue:"Technisches Fundament"})}),b.jsx(Kg,{className:"bento-icon-bg","aria-hidden":"true"})]}),b.jsxs("article",{className:"bento-tile",children:[b.jsx("span",{children:t("home.hero.bento.leads.label",{defaultValue:"Anfragen"})}),b.jsx("strong",{children:t("home.hero.bento.leads.value",{defaultValue:"Klare CTA und Formulare"})}),b.jsx(c3,{className:"bento-icon-bg","aria-hidden":"true"})]}),b.jsxs("article",{className:"bento-tile",children:[b.jsx("span",{children:t("home.hero.bento.support.label",{defaultValue:"Support"})}),b.jsx("strong",{children:t("home.hero.bento.support.value",{defaultValue:"Nach dem Launch"})}),b.jsx(yO,{className:"bento-icon-bg","aria-hidden":"true"})]})]})]})})},d_=K.div`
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
`,f_=K.div`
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
`,h_="/.netlify/functions/instagram-feed",ds="https://www.instagram.com/vs.studio.anfrage/",p_=6,m_=()=>{var $,Z,ee;const{t:e,i18n:t}=_t(),[n,a]=E.useState(null),[s,l]=E.useState(!0),[u,f]=E.useState(p_),[d,h]=E.useState(null),[m,g]=E.useState(!1),[v,x]=E.useState(!1),w=E.useRef(null);E.useEffect(()=>{const H=new AbortController;return fetch(h_,{signal:H.signal}).then(async J=>{if(!J.ok)throw new Error(`Instagram feed returned ${J.status}`);return await J.json()}).then(a).catch(J=>{J instanceof DOMException&&J.name==="AbortError"||console.warn("Instagram feed is unavailable.",J)}).finally(()=>l(!1)),()=>H.abort()},[]);const k=(n==null?void 0:n.posts.filter(H=>H.media_url||H.thumbnail_url))??[],T=(n==null?void 0:n.stories.filter(H=>H.media_url||H.thumbnail_url))??[],C=(($=n==null?void 0:n.profile)==null?void 0:$.username)??"vs.studio.anfrage",A=d===null?null:T[d],j=E.useCallback(()=>{const H=w.current;H&&(H.muted=!1,H.volume=1,g(!1),H.play().then(()=>x(!1)).catch(()=>x(!0)))},[]),D=E.useCallback(H=>{x(!1),g(!1),Yp.flushSync(()=>h(H)),j()},[j]),O=E.useCallback(()=>{d===null||T.length===0||D((d-1+T.length)%T.length)},[d,D,T.length]),P=E.useCallback(()=>{d===null||T.length===0||D((d+1)%T.length)},[d,D,T.length]);E.useEffect(()=>{if(d===null)return;const H=document.body.style.overflow;document.body.style.overflow="hidden";const J=z=>{z.key==="Escape"&&h(null),z.key==="ArrowLeft"&&O(),z.key==="ArrowRight"&&P()};return window.addEventListener("keydown",J),()=>{document.body.style.overflow=H,window.removeEventListener("keydown",J)}},[d,P,O]),E.useEffect(()=>{if(!A||A.media_type!=="VIDEO")return;const H=window.requestAnimationFrame(j);return()=>window.cancelAnimationFrame(H)},[A,j]);const N=()=>{const H=w.current;if(!H)return;const J=!H.muted;H.muted=J,H.volume=1,g(J),J||H.play().then(()=>x(!1)).catch(()=>x(!0))},R=k.slice(0,u),G=u<k.length,F=H=>H?new Intl.DateTimeFormat(t.resolvedLanguage||t.language,{day:"numeric",month:"long",year:"numeric"}).format(new Date(H)):"";return b.jsxs(b.Fragment,{children:[b.jsx(d_,{children:b.jsx(fe.section,{className:"section instagram-section",initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.15},variants:ei,"aria-labelledby":"instagram-feed-title",children:b.jsxs("div",{className:"instagram-shell",children:[b.jsxs("div",{className:"instagram-heading",children:[b.jsxs("div",{className:"instagram-copy",children:[b.jsxs("span",{className:"section-kicker",children:[b.jsx(ci,{"aria-hidden":"true"})," ",e("home.instagram.eyebrow")]}),b.jsx("h2",{id:"instagram-feed-title",children:e("home.instagram.title")}),b.jsx("p",{children:e("home.instagram.desc")})]}),b.jsxs("a",{className:"btn btn-secondary instagram-profile-link",href:ds,target:"_blank",rel:"noopener noreferrer",children:[b.jsx(ci,{"aria-hidden":"true"})," ",e("home.instagram.follow")]})]}),b.jsxs("div",{className:"automation-flow","aria-label":e("home.instagram.flowLabel"),children:[b.jsxs("div",{className:"automation-step",children:[b.jsx("span",{children:"01"}),b.jsx("strong",{children:e("home.instagram.flowPostTitle")}),b.jsx("p",{children:e("home.instagram.flowPostText")})]}),b.jsx(yp,{className:"automation-arrow","aria-hidden":"true"}),b.jsxs("div",{className:"automation-step",children:[b.jsx("span",{children:"02"}),b.jsx("strong",{children:e("home.instagram.flowSyncTitle")}),b.jsx("p",{children:e("home.instagram.flowSyncText")})]}),b.jsx(yp,{className:"automation-arrow","aria-hidden":"true"}),b.jsxs("div",{className:"automation-step",children:[b.jsx("span",{children:"03"}),b.jsx("strong",{children:e("home.instagram.flowWebsiteTitle")}),b.jsx("p",{children:e("home.instagram.flowWebsiteText")})]})]}),T.length>0&&b.jsxs("div",{className:"stories-block","aria-label":e("home.instagram.storiesLabel"),children:[b.jsx("span",{className:"stories-label",children:e("home.instagram.storiesLabel")}),b.jsx("div",{className:"stories-row",children:T.map((H,J)=>b.jsxs("button",{className:"story-link",type:"button",onClick:()=>D(J),"aria-label":`${e("home.instagram.storyLabel")} ${J+1}`,children:[b.jsx("span",{className:"story-ring",children:b.jsx("img",{src:H.thumbnail_url??H.media_url,alt:"",loading:"lazy"})}),b.jsxs("span",{className:"story-preview-meta",children:[b.jsx(ci,{"aria-hidden":"true"}),b.jsxs("span",{children:[b.jsx("strong",{children:H.username??C}),e("home.instagram.storyLabel")]})]})]},H.id))})]}),!s&&k.length>0&&b.jsxs("div",{className:"instagram-profile-summary",children:[b.jsx("span",{className:"profile-avatar-ring",children:(Z=n==null?void 0:n.profile)!=null&&Z.profile_picture_url?b.jsx("img",{src:n.profile.profile_picture_url,alt:""}):b.jsx(ci,{"aria-hidden":"true"})}),b.jsxs("div",{children:[b.jsxs("strong",{children:["@",C]}),b.jsx("span",{children:e("home.instagram.profileMeta",{count:k.length})})]}),b.jsx("span",{className:"live-badge",children:e("home.instagram.liveFeed")})]}),s?b.jsx("div",{className:"instagram-grid","aria-label":e("home.instagram.loading"),"aria-busy":"true",children:Array.from({length:6},(H,J)=>b.jsx("div",{className:"instagram-skeleton"},J))}):k.length>0?b.jsx("div",{className:"instagram-grid",children:R.map(H=>{var J,z;return b.jsxs("article",{className:"instagram-card",children:[b.jsxs("header",{className:"post-header",children:[b.jsx("span",{className:"post-avatar",children:(J=n==null?void 0:n.profile)!=null&&J.profile_picture_url?b.jsx("img",{src:n.profile.profile_picture_url,alt:""}):b.jsx(ci,{"aria-hidden":"true"})}),b.jsxs("div",{children:[b.jsx("strong",{children:H.username??C}),b.jsx("span",{children:F(H.timestamp)})]}),b.jsx(rO,{"aria-hidden":"true"})]}),b.jsxs("a",{className:"post-media",href:H.permalink??ds,target:"_blank",rel:"noopener noreferrer","aria-label":H.caption||e("home.instagram.openPost"),children:[b.jsx("img",{src:H.thumbnail_url??H.media_url,alt:((z=H.caption)==null?void 0:z.slice(0,140))||e("home.instagram.postAlt"),loading:"lazy"}),H.media_type==="VIDEO"&&b.jsxs("span",{className:"media-type-icon",children:[b.jsx(SO,{"aria-hidden":"true"})," Reels"]}),H.media_type==="CAROUSEL_ALBUM"&&b.jsxs("span",{className:"media-type-icon",children:[b.jsx(gO,{"aria-hidden":"true"})," ",e("home.instagram.carousel")]})]}),b.jsxs("div",{className:"post-content",children:[b.jsxs("div",{className:"post-actions",children:[typeof H.like_count=="number"&&b.jsxs("span",{children:[b.jsx(pO,{"aria-hidden":"true"})," ",e("home.instagram.likes",{count:H.like_count})]}),typeof H.comments_count=="number"&&b.jsxs("span",{children:[b.jsx(zO,{"aria-hidden":"true"})," ",e("home.instagram.comments",{count:H.comments_count})]}),b.jsxs("a",{href:H.permalink??ds,target:"_blank",rel:"noopener noreferrer",children:[b.jsx(lO,{"aria-hidden":"true"})," ",e("home.instagram.openPost")]})]}),b.jsxs("p",{className:"post-caption",children:[b.jsx("strong",{children:H.username??C})," ",H.caption||e("home.instagram.noCaption")]}),b.jsx("time",{dateTime:H.timestamp,children:F(H.timestamp)})]})]},H.id)})}):b.jsxs("div",{className:"instagram-empty",children:[b.jsx(ci,{"aria-hidden":"true"}),b.jsx("p",{children:e("home.instagram.empty")}),b.jsx("a",{href:ds,target:"_blank",rel:"noopener noreferrer",children:e("home.instagram.openProfile")})]}),!s&&k.length>0&&b.jsx("div",{className:"instagram-pagination","aria-live":"polite",children:G?b.jsxs("button",{className:"btn btn-secondary load-more-button",type:"button",onClick:()=>f(H=>H+6),children:[b.jsx(yp,{"aria-hidden":"true"}),e("home.instagram.loadMore")]}):b.jsx("span",{className:"instagram-end",children:e("home.instagram.noMore")})})]})})}),A&&Yp.createPortal(b.jsx(f_,{role:"dialog","aria-modal":"true","aria-label":`${e("home.instagram.storyLabel")} ${d+1}`,onClick:()=>h(null),children:b.jsxs("div",{className:"story-viewer-frame",onClick:H=>H.stopPropagation(),children:[b.jsx("div",{className:"story-progress","aria-hidden":"true",children:T.map((H,J)=>b.jsx("span",{className:J<=d?"is-active":""},H.id))}),b.jsxs("header",{className:"story-viewer-header",children:[b.jsx("span",{className:"story-viewer-avatar",children:(ee=n==null?void 0:n.profile)!=null&&ee.profile_picture_url?b.jsx("img",{src:n.profile.profile_picture_url,alt:""}):b.jsx(ci,{"aria-hidden":"true"})}),b.jsxs("div",{children:[b.jsx("strong",{children:A.username??C}),b.jsx("span",{children:F(A.timestamp)})]}),b.jsx("button",{type:"button",onClick:()=>h(null),"aria-label":e("common.close",{defaultValue:"Close"}),children:b.jsx(m3,{"aria-hidden":"true"})})]}),b.jsx("div",{className:"story-viewer-media",children:A.media_type==="VIDEO"&&A.media_url?b.jsx("video",{ref:w,src:A.media_url,poster:A.thumbnail_url,autoPlay:!0,playsInline:!0,controls:!0,muted:m,preload:"auto",onCanPlay:j,onEnded:T.length>1?P:void 0,onPlay:()=>x(!1),onVolumeChange:H=>g(H.currentTarget.muted)},A.id):b.jsxs("div",{className:"story-media-fallback",children:[b.jsx("img",{src:A.media_url??A.thumbnail_url,alt:A.caption??""}),A.media_type==="VIDEO"&&b.jsxs("a",{href:A.permalink??ds,target:"_blank",rel:"noopener noreferrer",children:[b.jsx(ci,{"aria-hidden":"true"})," ",e("home.instagram.openPost")]})]})}),A.media_type==="VIDEO"&&A.media_url&&b.jsx("button",{className:"story-sound-toggle",type:"button",onClick:N,"aria-label":m?"Увімкнути звук":"Вимкнути звук",children:m?b.jsx(OO,{"aria-hidden":"true"}):b.jsx(fx,{"aria-hidden":"true"})}),v&&b.jsxs("button",{className:"story-playback-prompt",type:"button",onClick:j,children:[b.jsx(fx,{"aria-hidden":"true"})," Запустити історію зі звуком"]}),T.length>1&&b.jsxs(b.Fragment,{children:[b.jsx("button",{className:"story-nav story-nav-prev",type:"button",onClick:O,"aria-label":e("common.previous",{defaultValue:"Previous"}),children:b.jsx(Jj,{"aria-hidden":"true"})}),b.jsx("button",{className:"story-nav story-nav-next",type:"button",onClick:P,"aria-label":e("common.next",{defaultValue:"Next"}),children:b.jsx(eO,{"aria-hidden":"true"})})]}),b.jsxs("a",{className:"story-instagram-link",href:A.permalink??ds,target:"_blank",rel:"noopener noreferrer",children:[b.jsx(ci,{"aria-hidden":"true"})," ",e("home.instagram.openPost")]})]})}),document.body)]})},K$=K.div`
  padding: 48px 0 96px;

  @media (max-width: 767px) {
    padding: 24px 0 72px;
  }
`,Y$=K.div`
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  padding-left: var(--gutter);
  padding-right: var(--gutter);
`,X$=K(fe.section).attrs({initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.22},variants:ei})`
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
`,g_=K(fe.section).attrs({initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.18},variants:ei})`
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
`,b_=K(fe.div).attrs({initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.12},variants:$s})`
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`,Np=K(fe.div).attrs({initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.12},variants:$s})`
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`,jd=K(fe.article).attrs({initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.2},variants:Is})`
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
`,Z$=K(jd).attrs({as:fe.section})`
  margin-top: 72px;

  @media (max-width: 767px) {
    margin-top: 48px;
  }
`,nr=K.p`
  color: var(--muted-gold-text);
`,Vp=K.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;

  @media (max-width: 767px) {
    width: 100%;
    gap: 16px;
  }
`,vw=`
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
`,Pp=K(Qn)`
  ${vw}
  ${Bs}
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
`,Q$=K.button`
  ${vw}
  ${Bs}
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
`,J$=K.span`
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
`,eH=K.ul`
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
`;const tH=K.form`
  display: grid;
  gap: 10px;
`,nH=K.label`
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
`,y_=[{title:"Handwerker",text:"Klare Leistungsseiten, schnelle Kontaktmöglichkeiten und lokale SEO-Struktur für mehr Anfragen aus der Region."},{title:"Restaurants & Cafés",text:"Moderne Präsentation von Speisekarte, Öffnungszeiten, Standort, Reservierung und besonderen Angeboten."},{title:"Praxen & Studios",text:"Vertrauenswürdige Website-Struktur für Zahnarztpraxen, Kosmetikstudios, Friseure, Coaches und Berater."},{title:"Dienstleister",text:"Professionelle Online-Präsenz mit klaren Leistungen, Kontaktformular und Anfrage-Fokus."}],v_=["Responsive Design für Smartphone, Tablet und Desktop","SEO-Grundstruktur","schnelle Ladezeit","klare Leistungsseiten","Kontaktformular","Google Maps / Google Business Einbindung","moderne Texte und klare Call-to-Actions","technische Übergabe","optionale Lead-Systeme und Automatisierung"],x_=[["Kurzes Erstgespräch","Wir klären Ziel, Branche, Budget und wichtigste Funktionen."],["Struktur & Inhalte","Wir planen Seitenstruktur, Texte, Kontaktwege und SEO-Basis."],["Design & Umsetzung","Die Website wird modern, mobilfreundlich und verständlich aufgebaut."],["Test & Veröffentlichung","Wir prüfen Darstellung, Formulare, Geschwindigkeit und SEO-Grundlagen."],["Optimierung","Nach dem Start können Inhalte, SEO und Lead-Prozesse weiter verbessert werden."]],w_=["Fokus auf lokale Unternehmen","klare Kommunikation","moderne technische Umsetzung","SEO-Basis von Anfang an","verständliche Prozesse","keine unnötig komplizierten Lösungen"],_p=K(jd)`
  margin-top: 28px;
  border-color: rgba(255, 197, 111, 0.45);
  background:
    linear-gradient(135deg, rgba(255, 176, 74, 0.08), rgba(46, 132, 255, 0.08)),
    rgba(12, 17, 30, 0.88);
`,du=K(g_)`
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
`,v4=K(jd)`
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
`,x4=K(jd)`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  min-height: 88px;

  svg {
    margin-top: 4px;
    color: #ffd08a;
    flex: 0 0 auto;
  }
`,S_=K.span`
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
`,k_=()=>{const{t:e}=_t(),t=e("home.localSeo.industries",{returnObjects:!0,defaultValue:y_}),n=e("home.localSeo.includedItems",{returnObjects:!0,defaultValue:v_}),a=e("home.localSeo.processSteps",{returnObjects:!0,defaultValue:x_}),s=e("home.localSeo.whyItems",{returnObjects:!0,defaultValue:w_});return b.jsxs(b.Fragment,{children:[b.jsxs(du,{children:[b.jsx("h2",{children:e("home.localSeo.audienceTitle",{defaultValue:"Websites für lokale Unternehmen"})}),b.jsx(nr,{children:e("home.localSeo.audienceLead",{defaultValue:"Wir helfen kleinen und lokalen Unternehmen, online professioneller aufzutreten und mehr qualifizierte Anfragen zu erhalten."})}),b.jsx(b_,{children:t.map(l=>b.jsxs(v4,{children:[b.jsx("h3",{children:l.title}),b.jsx(nr,{children:l.text})]},l.title))}),b.jsxs(_p,{children:[b.jsx("h3",{children:e("home.localSeo.industryCtaTitle",{defaultValue:"Ihre Branche ist nicht dabei?"})}),b.jsx(nr,{children:e("home.localSeo.industryCtaText",{defaultValue:"Auch andere lokale Dienstleister können mit klarer Website-Struktur, Kontaktformular und lokaler Sichtbarkeit starten."})}),b.jsx(Vp,{children:b.jsxs(Pp,{to:"/kontakt",children:[b.jsx(Ma,{})," ",e("home.localSeo.industryCta",{defaultValue:"Projekt unverbindlich besprechen"})]})})]})]}),b.jsxs(du,{children:[b.jsx("h2",{children:e("home.localSeo.includedTitle",{defaultValue:"Was Ihre Website enthalten kann"})}),b.jsx(Np,{as:"ul",children:n.map(l=>b.jsxs(x4,{as:"li",children:[b.jsx(ux,{})," ",l]},l))}),b.jsxs(_p,{children:[b.jsx("h3",{children:e("home.localSeo.includedCtaTitle",{defaultValue:"Website mit klarem Anfrage-Fokus planen"})}),b.jsx(nr,{children:e("home.localSeo.includedCtaText",{defaultValue:"Gemeinsam legen wir fest, welche Seiten, Formulare und Kontaktwege für Ihr Unternehmen wirklich sinnvoll sind."})}),b.jsx(Vp,{children:b.jsxs(Pp,{to:"/kontakt",children:[b.jsx(Ma,{})," ",e("home.localSeo.includedCta",{defaultValue:"Website modernisieren lassen"})]})})]})]}),b.jsxs(du,{children:[b.jsx("h2",{children:e("home.localSeo.processTitle",{defaultValue:"So läuft die Zusammenarbeit"})}),b.jsx(Np,{as:"ol",children:a.map(([l,u],f)=>b.jsxs(v4,{as:"li",children:[b.jsx(S_,{children:f+1}),b.jsx("h3",{children:l}),b.jsx(nr,{children:u})]},l))}),b.jsxs(_p,{children:[b.jsx("h3",{children:e("home.localSeo.processCtaTitle",{defaultValue:"Bereit für den ersten Schritt?"})}),b.jsx(nr,{children:e("home.localSeo.processCtaText",{defaultValue:"Ein kurzes Erstgespräch reicht, um Ziel, Umfang und nächsten Schritt sauber einzuordnen."})}),b.jsx(Vp,{children:b.jsxs(Pp,{to:"/kontakt",children:[b.jsx(Ma,{})," ",e("home.localSeo.processCta",{defaultValue:"Kostenlose Erstberatung anfragen"})]})})]})]}),b.jsxs(du,{children:[b.jsx("h2",{children:e("home.localSeo.whyTitle",{defaultValue:"Warum VS Web Studio?"})}),b.jsx(nr,{children:e("home.localSeo.whyLead",{defaultValue:"Wir bauen Websites nicht nur für schöne Optik, sondern für klare Ergebnisse: Vertrauen, Sichtbarkeit und mehr Kundenanfragen."})}),b.jsx(Np,{as:"ul",children:s.map(l=>b.jsxs(x4,{as:"li",children:[b.jsx(ux,{})," ",l]},l))})]})]})};function w4(e){return e!==null&&typeof e=="object"&&"constructor"in e&&e.constructor===Object}function o0(e={},t={}){const n=["__proto__","constructor","prototype"];Object.keys(t).filter(a=>n.indexOf(a)<0).forEach(a=>{typeof e[a]>"u"?e[a]=t[a]:w4(t[a])&&w4(e[a])&&Object.keys(t[a]).length>0&&o0(e[a],t[a])})}const xw={body:{},addEventListener(){},removeEventListener(){},activeElement:{blur(){},nodeName:""},querySelector(){return null},querySelectorAll(){return[]},getElementById(){return null},createEvent(){return{initEvent(){}}},createElement(){return{children:[],childNodes:[],style:{},setAttribute(){},getElementsByTagName(){return[]}}},createElementNS(){return{}},importNode(){return null},location:{hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""}};function un(){const e=typeof document<"u"?document:{};return o0(e,xw),e}const E_={document:xw,navigator:{userAgent:""},location:{hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""},history:{replaceState(){},pushState(){},go(){},back(){}},CustomEvent:function(){return this},addEventListener(){},removeEventListener(){},getComputedStyle(){return{getPropertyValue(){return""}}},Image(){},Date(){},screen:{},setTimeout(){},clearTimeout(){},matchMedia(){return{}},requestAnimationFrame(e){return typeof setTimeout>"u"?(e(),null):setTimeout(e,0)},cancelAnimationFrame(e){typeof setTimeout>"u"||clearTimeout(e)}};function Ft(){const e=typeof window<"u"?window:{};return o0(e,E_),e}function T_(e=""){return e.trim().split(" ").filter(t=>!!t.trim())}function A_(e){const t=e;Object.keys(t).forEach(n=>{try{t[n]=null}catch{}try{delete t[n]}catch{}})}function ww(e,t=0){return setTimeout(e,t)}function ed(){return Date.now()}function C_(e){const t=Ft();let n;return t.getComputedStyle&&(n=t.getComputedStyle(e,null)),!n&&e.currentStyle&&(n=e.currentStyle),n||(n=e.style),n}function M_(e,t="x"){const n=Ft();let a,s,l;const u=C_(e);return n.WebKitCSSMatrix?(s=u.transform||u.webkitTransform,s.split(",").length>6&&(s=s.split(", ").map(f=>f.replace(",",".")).join(", ")),l=new n.WebKitCSSMatrix(s==="none"?"":s)):(l=u.MozTransform||u.OTransform||u.MsTransform||u.msTransform||u.transform||u.getPropertyValue("transform").replace("translate(","matrix(1, 0, 0, 1,"),a=l.toString().split(",")),t==="x"&&(n.WebKitCSSMatrix?s=l.m41:a.length===16?s=parseFloat(a[12]):s=parseFloat(a[4])),t==="y"&&(n.WebKitCSSMatrix?s=l.m42:a.length===16?s=parseFloat(a[13]):s=parseFloat(a[5])),s||0}function fu(e){return typeof e=="object"&&e!==null&&e.constructor&&Object.prototype.toString.call(e).slice(8,-1)==="Object"}function j_(e){return typeof window<"u"&&typeof window.HTMLElement<"u"?e instanceof HTMLElement:e&&(e.nodeType===1||e.nodeType===11)}function vn(...e){const t=Object(e[0]);for(let n=1;n<e.length;n+=1){const a=e[n];if(a!=null&&!j_(a)){const s=Object.keys(Object(a)).filter(l=>l!=="__proto__"&&l!=="constructor"&&l!=="prototype");for(let l=0,u=s.length;l<u;l+=1){const f=s[l],d=Object.getOwnPropertyDescriptor(a,f);d!==void 0&&d.enumerable&&(fu(t[f])&&fu(a[f])?a[f].__swiper__?t[f]=a[f]:vn(t[f],a[f]):!fu(t[f])&&fu(a[f])?(t[f]={},a[f].__swiper__?t[f]=a[f]:vn(t[f],a[f])):t[f]=a[f])}}}return t}function fs(e,t,n){e.style.setProperty(t,n)}function Sw({swiper:e,targetPosition:t,side:n}){const a=Ft(),s=-e.translate;let l=null,u;const f=e.params.speed;e.wrapperEl.style.scrollSnapType="none",a.cancelAnimationFrame(e.cssModeFrameID);const d=t>s?"next":"prev",h=(g,v)=>d==="next"&&g>=v||d==="prev"&&g<=v,m=()=>{u=new Date().getTime(),l===null&&(l=u);const g=Math.max(Math.min((u-l)/f,1),0),v=.5-Math.cos(g*Math.PI)/2;let x=s+v*(t-s);if(h(x,t)&&(x=t),e.wrapperEl.scrollTo({[n]:x}),h(x,t)){e.wrapperEl.style.overflow="hidden",e.wrapperEl.style.scrollSnapType="",setTimeout(()=>{e.wrapperEl.style.overflow="",e.wrapperEl.scrollTo({[n]:x})}),a.cancelAnimationFrame(e.cssModeFrameID);return}e.cssModeFrameID=a.requestAnimationFrame(m)};m()}function kw(e){return e.querySelector(".swiper-slide-transform")||e.shadowRoot&&e.shadowRoot.querySelector(".swiper-slide-transform")||e}function Fi(e,t=""){const n=Ft(),a=[...e.children];return n.HTMLSlotElement&&e instanceof HTMLSlotElement&&a.push(...e.assignedElements()),t?a.filter(s=>s.matches(t)):a}function O_(e,t){const n=[t];for(;n.length>0;){const a=n.shift();if(e===a)return!0;n.push(...a.children,...a.shadowRoot?a.shadowRoot.children:[],...a.assignedElements?a.assignedElements():[])}}function z_(e,t){const n=Ft();let a=t.contains(e);return!a&&n.HTMLSlotElement&&t instanceof HTMLSlotElement&&(a=[...t.assignedElements()].includes(e),a||(a=O_(e,t))),a}function td(e){try{console.warn(e);return}catch{}}function nd(e,t=[]){const n=document.createElement(e);return n.classList.add(...Array.isArray(t)?t:T_(t)),n}function R_(e){const t=Ft(),n=un(),a=e.getBoundingClientRect(),s=n.body,l=e.clientTop||s.clientTop||0,u=e.clientLeft||s.clientLeft||0,f=e===t?t.scrollY:e.scrollTop,d=e===t?t.scrollX:e.scrollLeft;return{top:a.top+f-l,left:a.left+d-u}}function L_(e,t){const n=[];for(;e.previousElementSibling;){const a=e.previousElementSibling;t?a.matches(t)&&n.push(a):n.push(a),e=a}return n}function D_(e,t){const n=[];for(;e.nextElementSibling;){const a=e.nextElementSibling;t?a.matches(t)&&n.push(a):n.push(a),e=a}return n}function Ca(e,t){return Ft().getComputedStyle(e,null).getPropertyValue(t)}function Hm(e){let t=e,n;if(t){for(n=0;(t=t.previousSibling)!==null;)t.nodeType===1&&(n+=1);return n}}function Um(e,t){const n=[];let a=e.parentElement;for(;a;)t?a.matches(t)&&n.push(a):n.push(a),a=a.parentElement;return n}function N_(e,t){function n(a){a.target===e&&(t.call(e,a),e.removeEventListener("transitionend",n))}t&&e.addEventListener("transitionend",n)}function S4(e,t,n){const a=Ft();return e[t==="width"?"offsetWidth":"offsetHeight"]+parseFloat(a.getComputedStyle(e,null).getPropertyValue(t==="width"?"margin-right":"margin-top"))+parseFloat(a.getComputedStyle(e,null).getPropertyValue(t==="width"?"margin-left":"margin-bottom"))}function Nt(e){return(Array.isArray(e)?e:[e]).filter(t=>!!t)}function Fm(e,t=""){typeof trustedTypes<"u"?e.innerHTML=trustedTypes.createPolicy("html",{createHTML:n=>n}).createHTML(t):e.innerHTML=t}let Bp;function V_(){const e=Ft(),t=un();return{smoothScroll:t.documentElement&&t.documentElement.style&&"scrollBehavior"in t.documentElement.style,touch:!!("ontouchstart"in e||e.DocumentTouch&&t instanceof e.DocumentTouch)}}function Ew(){return Bp||(Bp=V_()),Bp}let Ip;function P_({userAgent:e}={}){const t=Ew(),n=Ft(),a=n.navigator.platform,s=e||n.navigator.userAgent,l={ios:!1,android:!1},u=n.screen.width,f=n.screen.height,d=s.match(/(Android);?[\s\/]+([\d.]+)?/);let h=s.match(/(iPad)(?!\1).*OS\s([\d_]+)/);const m=s.match(/(iPod)(.*OS\s([\d_]+))?/),g=!h&&s.match(/(iPhone\sOS|iOS)\s([\d_]+)/),v=a==="Win32";let x=a==="MacIntel";const w=["1024x1366","1366x1024","834x1194","1194x834","834x1112","1112x834","768x1024","1024x768","820x1180","1180x820","810x1080","1080x810"];return!h&&x&&t.touch&&w.indexOf(`${u}x${f}`)>=0&&(h=s.match(/(Version)\/([\d.]+)/),h||(h=[0,1,"13_0_0"]),x=!1),d&&!v&&(l.os="android",l.android=!0),(h||g||m)&&(l.os="ios",l.ios=!0),l}function Tw(e={}){return Ip||(Ip=P_(e)),Ip}let $p;function __(){const e=Ft(),t=Tw();let n=!1;function a(){const f=e.navigator.userAgent.toLowerCase();return f.indexOf("safari")>=0&&f.indexOf("chrome")<0&&f.indexOf("android")<0}if(a()){const f=String(e.navigator.userAgent);if(f.includes("Version/")){const[d,h]=f.split("Version/")[1].split(" ")[0].split(".").map(m=>Number(m));n=d<16||d===16&&h<2}}const s=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(e.navigator.userAgent),l=a(),u=l||s&&t.ios;return{isSafari:n||l,needPerspectiveFix:n,need3dFix:u,isWebView:s}}function Aw(){return $p||($p=__()),$p}function B_({swiper:e,on:t,emit:n}){const a=Ft();let s=null,l=null;const u=()=>{!e||e.destroyed||!e.initialized||(n("beforeResize"),n("resize"))},f=()=>{!e||e.destroyed||!e.initialized||(s=new ResizeObserver(m=>{l=a.requestAnimationFrame(()=>{const{width:g,height:v}=e;let x=g,w=v;m.forEach(({contentBoxSize:k,contentRect:T,target:C})=>{C&&C!==e.el||(x=T?T.width:(k[0]||k).inlineSize,w=T?T.height:(k[0]||k).blockSize)}),(x!==g||w!==v)&&u()})}),s.observe(e.el))},d=()=>{l&&a.cancelAnimationFrame(l),s&&s.unobserve&&e.el&&(s.unobserve(e.el),s=null)},h=()=>{!e||e.destroyed||!e.initialized||n("orientationchange")};t("init",()=>{if(e.params.resizeObserver&&typeof a.ResizeObserver<"u"){f();return}a.addEventListener("resize",u),a.addEventListener("orientationchange",h)}),t("destroy",()=>{d(),a.removeEventListener("resize",u),a.removeEventListener("orientationchange",h)})}function I_({swiper:e,extendParams:t,on:n,emit:a}){const s=[],l=Ft(),u=(h,m={})=>{const g=l.MutationObserver||l.WebkitMutationObserver,v=new g(x=>{if(e.__preventObserver__)return;if(x.length===1){a("observerUpdate",x[0]);return}const w=function(){a("observerUpdate",x[0])};l.requestAnimationFrame?l.requestAnimationFrame(w):l.setTimeout(w,0)});v.observe(h,{attributes:typeof m.attributes>"u"?!0:m.attributes,childList:e.isElement||(typeof m.childList>"u"?!0:m).childList,characterData:typeof m.characterData>"u"?!0:m.characterData}),s.push(v)},f=()=>{if(e.params.observer){if(e.params.observeParents){const h=Um(e.hostEl);for(let m=0;m<h.length;m+=1)u(h[m])}u(e.hostEl,{childList:e.params.observeSlideChildren}),u(e.wrapperEl,{attributes:!1})}},d=()=>{s.forEach(h=>{h.disconnect()}),s.splice(0,s.length)};t({observer:!1,observeParents:!1,observeSlideChildren:!1}),n("init",f),n("destroy",d)}var $_={on(e,t,n){const a=this;if(!a.eventsListeners||a.destroyed||typeof t!="function")return a;const s=n?"unshift":"push";return e.split(" ").forEach(l=>{a.eventsListeners[l]||(a.eventsListeners[l]=[]),a.eventsListeners[l][s](t)}),a},once(e,t,n){const a=this;if(!a.eventsListeners||a.destroyed||typeof t!="function")return a;function s(...l){a.off(e,s),s.__emitterProxy&&delete s.__emitterProxy,t.apply(a,l)}return s.__emitterProxy=t,a.on(e,s,n)},onAny(e,t){const n=this;if(!n.eventsListeners||n.destroyed||typeof e!="function")return n;const a=t?"unshift":"push";return n.eventsAnyListeners.indexOf(e)<0&&n.eventsAnyListeners[a](e),n},offAny(e){const t=this;if(!t.eventsListeners||t.destroyed||!t.eventsAnyListeners)return t;const n=t.eventsAnyListeners.indexOf(e);return n>=0&&t.eventsAnyListeners.splice(n,1),t},off(e,t){const n=this;return!n.eventsListeners||n.destroyed||!n.eventsListeners||e.split(" ").forEach(a=>{typeof t>"u"?n.eventsListeners[a]=[]:n.eventsListeners[a]&&n.eventsListeners[a].forEach((s,l)=>{(s===t||s.__emitterProxy&&s.__emitterProxy===t)&&n.eventsListeners[a].splice(l,1)})}),n},emit(...e){const t=this;if(!t.eventsListeners||t.destroyed||!t.eventsListeners)return t;let n,a,s;return typeof e[0]=="string"||Array.isArray(e[0])?(n=e[0],a=e.slice(1,e.length),s=t):(n=e[0].events,a=e[0].data,s=e[0].context||t),a.unshift(s),(Array.isArray(n)?n:n.split(" ")).forEach(u=>{t.eventsAnyListeners&&t.eventsAnyListeners.length&&t.eventsAnyListeners.forEach(f=>{f.apply(s,[u,...a])}),t.eventsListeners&&t.eventsListeners[u]&&t.eventsListeners[u].forEach(f=>{f.apply(s,a)})}),t}};function H_(){const e=this;let t,n;const a=e.el;typeof e.params.width<"u"&&e.params.width!==null?t=e.params.width:t=a.clientWidth,typeof e.params.height<"u"&&e.params.height!==null?n=e.params.height:n=a.clientHeight,!(t===0&&e.isHorizontal()||n===0&&e.isVertical())&&(t=t-parseInt(Ca(a,"padding-left")||0,10)-parseInt(Ca(a,"padding-right")||0,10),n=n-parseInt(Ca(a,"padding-top")||0,10)-parseInt(Ca(a,"padding-bottom")||0,10),Number.isNaN(t)&&(t=0),Number.isNaN(n)&&(n=0),Object.assign(e,{width:t,height:n,size:e.isHorizontal()?t:n}))}function U_(){const e=this;function t(F,$){return parseFloat(F.getPropertyValue(e.getDirectionLabel($))||0)}const n=e.params,{wrapperEl:a,slidesEl:s,rtlTranslate:l,wrongRTL:u}=e,f=e.virtual&&n.virtual.enabled,d=f?e.virtual.slides.length:e.slides.length,h=Fi(s,`.${e.params.slideClass}, swiper-slide`),m=f?e.virtual.slides.length:h.length;let g=[];const v=[],x=[];let w=n.slidesOffsetBefore;typeof w=="function"&&(w=n.slidesOffsetBefore.call(e));let k=n.slidesOffsetAfter;typeof k=="function"&&(k=n.slidesOffsetAfter.call(e));const T=e.snapGrid.length,C=e.slidesGrid.length,A=e.size-w-k;let j=n.spaceBetween,D=-w,O=0,P=0;if(typeof A>"u")return;typeof j=="string"&&j.indexOf("%")>=0?j=parseFloat(j.replace("%",""))/100*A:typeof j=="string"&&(j=parseFloat(j)),e.virtualSize=-j-w-k,h.forEach(F=>{l?F.style.marginLeft="":F.style.marginRight="",F.style.marginBottom="",F.style.marginTop=""}),n.centeredSlides&&n.cssMode&&(fs(a,"--swiper-centered-offset-before",""),fs(a,"--swiper-centered-offset-after","")),n.cssMode&&(fs(a,"--swiper-slides-offset-before",`${w}px`),fs(a,"--swiper-slides-offset-after",`${k}px`));const N=n.grid&&n.grid.rows>1&&e.grid;N?e.grid.initSlides(h):e.grid&&e.grid.unsetSlides();let R;const G=n.slidesPerView==="auto"&&n.breakpoints&&Object.keys(n.breakpoints).filter(F=>typeof n.breakpoints[F].slidesPerView<"u").length>0;for(let F=0;F<m;F+=1){R=0;const $=h[F];if(!($&&(N&&e.grid.updateSlide(F,$,h),Ca($,"display")==="none"))){if(f&&n.slidesPerView==="auto")n.virtual.slidesPerViewAutoSlideSize&&(R=n.virtual.slidesPerViewAutoSlideSize),R&&$&&(n.roundLengths&&(R=Math.floor(R)),$.style[e.getDirectionLabel("width")]=`${R}px`);else if(n.slidesPerView==="auto"){G&&($.style[e.getDirectionLabel("width")]="");const Z=getComputedStyle($),ee=$.style.transform,H=$.style.webkitTransform;if(ee&&($.style.transform="none"),H&&($.style.webkitTransform="none"),n.roundLengths)R=e.isHorizontal()?S4($,"width"):S4($,"height");else{const J=t(Z,"width"),z=t(Z,"padding-left"),_=t(Z,"padding-right"),B=t(Z,"margin-left"),te=t(Z,"margin-right"),L=Z.getPropertyValue("box-sizing");if(L&&L==="border-box")R=J+B+te;else{const{clientWidth:X,offsetWidth:se}=$;R=J+z+_+B+te+(se-X)}}ee&&($.style.transform=ee),H&&($.style.webkitTransform=H),n.roundLengths&&(R=Math.floor(R))}else R=(A-(n.slidesPerView-1)*j)/n.slidesPerView,n.roundLengths&&(R=Math.floor(R)),$&&($.style[e.getDirectionLabel("width")]=`${R}px`);$&&($.swiperSlideSize=R),x.push(R),n.centeredSlides?(D=D+R/2+O/2+j,O===0&&F!==0&&(D=D-A/2-j),F===0&&(D=D-A/2-j),Math.abs(D)<1/1e3&&(D=0),n.roundLengths&&(D=Math.floor(D)),P%n.slidesPerGroup===0&&g.push(D),v.push(D)):(n.roundLengths&&(D=Math.floor(D)),(P-Math.min(e.params.slidesPerGroupSkip,P))%e.params.slidesPerGroup===0&&g.push(D),v.push(D),D=D+R+j),e.virtualSize+=R+j,O=R,P+=1}}if(e.virtualSize=Math.max(e.virtualSize,A)+k,l&&u&&(n.effect==="slide"||n.effect==="coverflow")&&(a.style.width=`${e.virtualSize+j}px`),n.setWrapperSize&&(a.style[e.getDirectionLabel("width")]=`${e.virtualSize+j}px`),N&&e.grid.updateWrapperSize(R,g),!n.centeredSlides){const F=n.slidesPerView!=="auto"&&n.slidesPerView%1!==0,$=n.snapToSlideEdge&&!n.loop&&(n.slidesPerView==="auto"||F);let Z=g.length;if($){let H;if(n.slidesPerView==="auto"){H=1;let J=0;for(let z=x.length-1;z>=0&&(J+=x[z]+(z<x.length-1?j:0),J<=A);z-=1)H=x.length-z}else H=Math.floor(n.slidesPerView);Z=Math.max(m-H,0)}const ee=[];for(let H=0;H<g.length;H+=1){let J=g[H];n.roundLengths&&(J=Math.floor(J)),$?H<=Z&&ee.push(J):g[H]<=e.virtualSize-A&&ee.push(J)}g=ee,Math.floor(e.virtualSize-A)-Math.floor(g[g.length-1])>1&&($||g.push(e.virtualSize-A))}if(f&&n.loop){const F=x[0]+j;if(n.slidesPerGroup>1){const $=Math.ceil((e.virtual.slidesBefore+e.virtual.slidesAfter)/n.slidesPerGroup),Z=F*n.slidesPerGroup;for(let ee=0;ee<$;ee+=1)g.push(g[g.length-1]+Z)}for(let $=0;$<e.virtual.slidesBefore+e.virtual.slidesAfter;$+=1)n.slidesPerGroup===1&&g.push(g[g.length-1]+F),v.push(v[v.length-1]+F),e.virtualSize+=F}if(g.length===0&&(g=[0]),j!==0){const F=e.isHorizontal()&&l?"marginLeft":e.getDirectionLabel("marginRight");h.filter(($,Z)=>!n.cssMode||n.loop?!0:Z!==h.length-1).forEach($=>{$.style[F]=`${j}px`})}if(n.centeredSlides&&n.centeredSlidesBounds){let F=0;x.forEach(Z=>{F+=Z+(j||0)}),F-=j;const $=F>A?F-A:0;g=g.map(Z=>Z<=0?-w:Z>$?$+k:Z)}if(n.centerInsufficientSlides){let F=0;if(x.forEach($=>{F+=$+(j||0)}),F-=j,F<A){const $=(A-F)/2;g.forEach((Z,ee)=>{g[ee]=Z-$}),v.forEach((Z,ee)=>{v[ee]=Z+$})}}if(Object.assign(e,{slides:h,snapGrid:g,slidesGrid:v,slidesSizesGrid:x}),n.centeredSlides&&n.cssMode&&!n.centeredSlidesBounds){fs(a,"--swiper-centered-offset-before",`${-g[0]}px`),fs(a,"--swiper-centered-offset-after",`${e.size/2-x[x.length-1]/2}px`);const F=-e.snapGrid[0],$=-e.slidesGrid[0];e.snapGrid=e.snapGrid.map(Z=>Z+F),e.slidesGrid=e.slidesGrid.map(Z=>Z+$)}if(m!==d&&e.emit("slidesLengthChange"),g.length!==T&&(e.params.watchOverflow&&e.checkOverflow(),e.emit("snapGridLengthChange")),v.length!==C&&e.emit("slidesGridLengthChange"),n.watchSlidesProgress&&e.updateSlidesOffset(),e.emit("slidesUpdated"),!f&&!n.cssMode&&(n.effect==="slide"||n.effect==="fade")){const F=`${n.containerModifierClass}backface-hidden`,$=e.el.classList.contains(F);m<=n.maxBackfaceHiddenSlides?$||e.el.classList.add(F):$&&e.el.classList.remove(F)}}function F_(e){const t=this,n=[],a=t.virtual&&t.params.virtual.enabled;let s=0,l;typeof e=="number"?t.setTransition(e):e===!0&&t.setTransition(t.params.speed);const u=f=>a?t.slides[t.getSlideIndexByData(f)]:t.slides[f];if(t.params.slidesPerView!=="auto"&&t.params.slidesPerView>1)if(t.params.centeredSlides)(t.visibleSlides||[]).forEach(f=>{n.push(f)});else for(l=0;l<Math.ceil(t.params.slidesPerView);l+=1){const f=t.activeIndex+l;if(f>t.slides.length&&!a)break;n.push(u(f))}else n.push(u(t.activeIndex));for(l=0;l<n.length;l+=1)if(typeof n[l]<"u"){const f=n[l].offsetHeight;s=f>s?f:s}(s||s===0)&&(t.wrapperEl.style.height=`${s}px`)}function q_(){const e=this,t=e.slides,n=e.isElement?e.isHorizontal()?e.wrapperEl.offsetLeft:e.wrapperEl.offsetTop:0;for(let a=0;a<t.length;a+=1)t[a].swiperSlideOffset=(e.isHorizontal()?t[a].offsetLeft:t[a].offsetTop)-n-e.cssOverflowAdjustment()}const k4=(e,t,n)=>{t&&!e.classList.contains(n)?e.classList.add(n):!t&&e.classList.contains(n)&&e.classList.remove(n)};function G_(e=this&&this.translate||0){const t=this,n=t.params,{slides:a,rtlTranslate:s,snapGrid:l}=t;if(a.length===0)return;typeof a[0].swiperSlideOffset>"u"&&t.updateSlidesOffset();let u=-e;s&&(u=e),t.visibleSlidesIndexes=[],t.visibleSlides=[];let f=n.spaceBetween;typeof f=="string"&&f.indexOf("%")>=0?f=parseFloat(f.replace("%",""))/100*t.size:typeof f=="string"&&(f=parseFloat(f));for(let d=0;d<a.length;d+=1){const h=a[d];let m=h.swiperSlideOffset;n.cssMode&&n.centeredSlides&&(m-=a[0].swiperSlideOffset);const g=(u+(n.centeredSlides?t.minTranslate():0)-m)/(h.swiperSlideSize+f),v=(u-l[0]+(n.centeredSlides?t.minTranslate():0)-m)/(h.swiperSlideSize+f),x=-(u-m),w=x+t.slidesSizesGrid[d],k=x>=0&&x<=t.size-t.slidesSizesGrid[d],T=x>=0&&x<t.size-1||w>1&&w<=t.size||x<=0&&w>=t.size;T&&(t.visibleSlides.push(h),t.visibleSlidesIndexes.push(d)),k4(h,T,n.slideVisibleClass),k4(h,k,n.slideFullyVisibleClass),h.progress=s?-g:g,h.originalProgress=s?-v:v}}function W_(e){const t=this;if(typeof e>"u"){const m=t.rtlTranslate?-1:1;e=t&&t.translate&&t.translate*m||0}const n=t.params,a=t.maxTranslate()-t.minTranslate();let{progress:s,isBeginning:l,isEnd:u,progressLoop:f}=t;const d=l,h=u;if(a===0)s=0,l=!0,u=!0;else{s=(e-t.minTranslate())/a;const m=Math.abs(e-t.minTranslate())<1,g=Math.abs(e-t.maxTranslate())<1;l=m||s<=0,u=g||s>=1,m&&(s=0),g&&(s=1)}if(n.loop){const m=t.getSlideIndexByData(0),g=t.getSlideIndexByData(t.slides.length-1),v=t.slidesGrid[m],x=t.slidesGrid[g],w=t.slidesGrid[t.slidesGrid.length-1],k=Math.abs(e);k>=v?f=(k-v)/w:f=(k+w-x)/w,f>1&&(f-=1)}Object.assign(t,{progress:s,progressLoop:f,isBeginning:l,isEnd:u}),(n.watchSlidesProgress||n.centeredSlides&&n.autoHeight)&&t.updateSlidesProgress(e),l&&!d&&t.emit("reachBeginning toEdge"),u&&!h&&t.emit("reachEnd toEdge"),(d&&!l||h&&!u)&&t.emit("fromEdge"),t.emit("progress",s)}const Hp=(e,t,n)=>{t&&!e.classList.contains(n)?e.classList.add(n):!t&&e.classList.contains(n)&&e.classList.remove(n)};function K_(){const e=this,{slides:t,params:n,slidesEl:a,activeIndex:s}=e,l=e.virtual&&n.virtual.enabled,u=e.grid&&n.grid&&n.grid.rows>1,f=g=>Fi(a,`.${n.slideClass}${g}, swiper-slide${g}`)[0];let d,h,m;if(l)if(n.loop){let g=s-e.virtual.slidesBefore;g<0&&(g=e.virtual.slides.length+g),g>=e.virtual.slides.length&&(g-=e.virtual.slides.length),d=f(`[data-swiper-slide-index="${g}"]`)}else d=f(`[data-swiper-slide-index="${s}"]`);else u?(d=t.find(g=>g.column===s),m=t.find(g=>g.column===s+1),h=t.find(g=>g.column===s-1)):d=t[s];d&&(u||(m=D_(d,`.${n.slideClass}, swiper-slide`)[0],n.loop&&!m&&(m=t[0]),h=L_(d,`.${n.slideClass}, swiper-slide`)[0],n.loop&&!h===0&&(h=t[t.length-1]))),t.forEach(g=>{Hp(g,g===d,n.slideActiveClass),Hp(g,g===m,n.slideNextClass),Hp(g,g===h,n.slidePrevClass)}),e.emitSlidesClasses()}const Ru=(e,t)=>{if(!e||e.destroyed||!e.params)return;const n=()=>e.isElement?"swiper-slide":`.${e.params.slideClass}`,a=t.closest(n());if(a){let s=a.querySelector(`.${e.params.lazyPreloaderClass}`);!s&&e.isElement&&(a.shadowRoot?s=a.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`):requestAnimationFrame(()=>{a.shadowRoot&&(s=a.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`),s&&!s.lazyPreloaderManaged&&s.remove())})),s&&!s.lazyPreloaderManaged&&s.remove()}},Up=(e,t)=>{if(!e.slides[t])return;const n=e.slides[t].querySelector('[loading="lazy"]');n&&n.removeAttribute("loading")},qm=e=>{if(!e||e.destroyed||!e.params)return;let t=e.params.lazyPreloadPrevNext;const n=e.slides.length;if(!n||!t||t<0)return;t=Math.min(t,n);const a=e.params.slidesPerView==="auto"?e.slidesPerViewDynamic():Math.ceil(e.params.slidesPerView),s=e.activeIndex;if(e.params.grid&&e.params.grid.rows>1){const u=s,f=[u-t];f.push(...Array.from({length:t}).map((d,h)=>u+a+h)),e.slides.forEach((d,h)=>{f.includes(d.column)&&Up(e,h)});return}const l=s+a-1;if(e.params.rewind||e.params.loop)for(let u=s-t;u<=l+t;u+=1){const f=(u%n+n)%n;(f<s||f>l)&&Up(e,f)}else for(let u=Math.max(s-t,0);u<=Math.min(l+t,n-1);u+=1)u!==s&&(u>l||u<s)&&Up(e,u)};function Y_(e){const{slidesGrid:t,params:n}=e,a=e.rtlTranslate?e.translate:-e.translate;let s;for(let l=0;l<t.length;l+=1)typeof t[l+1]<"u"?a>=t[l]&&a<t[l+1]-(t[l+1]-t[l])/2?s=l:a>=t[l]&&a<t[l+1]&&(s=l+1):a>=t[l]&&(s=l);return n.normalizeSlideIndex&&(s<0||typeof s>"u")&&(s=0),s}function X_(e){const t=this,n=t.rtlTranslate?t.translate:-t.translate,{snapGrid:a,params:s,activeIndex:l,realIndex:u,snapIndex:f}=t;let d=e,h;const m=x=>{let w=x-t.virtual.slidesBefore;return w<0&&(w=t.virtual.slides.length+w),w>=t.virtual.slides.length&&(w-=t.virtual.slides.length),w};if(typeof d>"u"&&(d=Y_(t)),a.indexOf(n)>=0)h=a.indexOf(n);else{const x=Math.min(s.slidesPerGroupSkip,d);h=x+Math.floor((d-x)/s.slidesPerGroup)}if(h>=a.length&&(h=a.length-1),d===l&&!t.params.loop){h!==f&&(t.snapIndex=h,t.emit("snapIndexChange"));return}if(d===l&&t.params.loop&&t.virtual&&t.params.virtual.enabled){t.realIndex=m(d);return}const g=t.grid&&s.grid&&s.grid.rows>1;let v;if(t.virtual&&s.virtual.enabled)s.loop?v=m(d):v=d;else if(g){const x=t.slides.find(k=>k.column===d);let w=parseInt(x.getAttribute("data-swiper-slide-index"),10);Number.isNaN(w)&&(w=Math.max(t.slides.indexOf(x),0)),v=Math.floor(w/s.grid.rows)}else if(t.slides[d]){const x=t.slides[d].getAttribute("data-swiper-slide-index");x?v=parseInt(x,10):v=d}else v=d;Object.assign(t,{previousSnapIndex:f,snapIndex:h,previousRealIndex:u,realIndex:v,previousIndex:l,activeIndex:d}),t.initialized&&qm(t),t.emit("activeIndexChange"),t.emit("snapIndexChange"),(t.initialized||t.params.runCallbacksOnInit)&&(u!==v&&t.emit("realIndexChange"),t.emit("slideChange"))}function Z_(e,t){const n=this,a=n.params;let s=e.closest(`.${a.slideClass}, swiper-slide`);!s&&n.isElement&&t&&t.length>1&&t.includes(e)&&[...t.slice(t.indexOf(e)+1,t.length)].forEach(f=>{!s&&f.matches&&f.matches(`.${a.slideClass}, swiper-slide`)&&(s=f)});let l=!1,u;if(s){for(let f=0;f<n.slides.length;f+=1)if(n.slides[f]===s){l=!0,u=f;break}}if(s&&l)n.clickedSlide=s,n.virtual&&n.params.virtual.enabled?n.clickedIndex=parseInt(s.getAttribute("data-swiper-slide-index"),10):n.clickedIndex=u;else{n.clickedSlide=void 0,n.clickedIndex=void 0;return}a.slideToClickedSlide&&n.clickedIndex!==void 0&&n.clickedIndex!==n.activeIndex&&n.slideToClickedSlide()}var Q_={updateSize:H_,updateSlides:U_,updateAutoHeight:F_,updateSlidesOffset:q_,updateSlidesProgress:G_,updateProgress:W_,updateSlidesClasses:K_,updateActiveIndex:X_,updateClickedSlide:Z_};function J_(e=this.isHorizontal()?"x":"y"){const t=this,{params:n,rtlTranslate:a,translate:s,wrapperEl:l}=t;if(n.virtualTranslate)return a?-s:s;if(n.cssMode)return s;let u=M_(l,e);return u+=t.cssOverflowAdjustment(),a&&(u=-u),u||0}function eB(e,t){const n=this,{rtlTranslate:a,params:s,wrapperEl:l,progress:u}=n;let f=0,d=0;const h=0;n.isHorizontal()?f=a?-e:e:d=e,s.roundLengths&&(f=Math.floor(f),d=Math.floor(d)),n.previousTranslate=n.translate,n.translate=n.isHorizontal()?f:d,s.cssMode?l[n.isHorizontal()?"scrollLeft":"scrollTop"]=n.isHorizontal()?-f:-d:s.virtualTranslate||(n.isHorizontal()?f-=n.cssOverflowAdjustment():d-=n.cssOverflowAdjustment(),l.style.transform=`translate3d(${f}px, ${d}px, ${h}px)`);let m;const g=n.maxTranslate()-n.minTranslate();g===0?m=0:m=(e-n.minTranslate())/g,m!==u&&n.updateProgress(e),n.emit("setTranslate",n.translate,t)}function tB(){return-this.snapGrid[0]}function nB(){return-this.snapGrid[this.snapGrid.length-1]}function iB(e=0,t=this.params.speed,n=!0,a=!0,s){const l=this,{params:u,wrapperEl:f}=l;if(l.animating&&u.preventInteractionOnTransition)return!1;const d=l.minTranslate(),h=l.maxTranslate();let m;if(a&&e>d?m=d:a&&e<h?m=h:m=e,l.updateProgress(m),u.cssMode){const g=l.isHorizontal();if(t===0)f[g?"scrollLeft":"scrollTop"]=-m;else{if(!l.support.smoothScroll)return Sw({swiper:l,targetPosition:-m,side:g?"left":"top"}),!0;f.scrollTo({[g?"left":"top"]:-m,behavior:"smooth"})}return!0}return t===0?(l.setTransition(0),l.setTranslate(m),n&&(l.emit("beforeTransitionStart",t,s),l.emit("transitionEnd"))):(l.setTransition(t),l.setTranslate(m),n&&(l.emit("beforeTransitionStart",t,s),l.emit("transitionStart")),l.animating||(l.animating=!0,l.onTranslateToWrapperTransitionEnd||(l.onTranslateToWrapperTransitionEnd=function(v){!l||l.destroyed||v.target===this&&(l.wrapperEl.removeEventListener("transitionend",l.onTranslateToWrapperTransitionEnd),l.onTranslateToWrapperTransitionEnd=null,delete l.onTranslateToWrapperTransitionEnd,l.animating=!1,n&&l.emit("transitionEnd"))}),l.wrapperEl.addEventListener("transitionend",l.onTranslateToWrapperTransitionEnd))),!0}var aB={getTranslate:J_,setTranslate:eB,minTranslate:tB,maxTranslate:nB,translateTo:iB};function rB(e,t){const n=this;n.params.cssMode||(n.wrapperEl.style.transitionDuration=`${e}ms`,n.wrapperEl.style.transitionDelay=e===0?"0ms":""),n.emit("setTransition",e,t)}function Cw({swiper:e,runCallbacks:t,direction:n,step:a}){const{activeIndex:s,previousIndex:l}=e;let u=n;u||(s>l?u="next":s<l?u="prev":u="reset"),e.emit(`transition${a}`),t&&u==="reset"?e.emit(`slideResetTransition${a}`):t&&s!==l&&(e.emit(`slideChangeTransition${a}`),u==="next"?e.emit(`slideNextTransition${a}`):e.emit(`slidePrevTransition${a}`))}function sB(e=!0,t){const n=this,{params:a}=n;a.cssMode||(a.autoHeight&&n.updateAutoHeight(),Cw({swiper:n,runCallbacks:e,direction:t,step:"Start"}))}function oB(e=!0,t){const n=this,{params:a}=n;n.animating=!1,!a.cssMode&&(n.setTransition(0),Cw({swiper:n,runCallbacks:e,direction:t,step:"End"}))}var lB={setTransition:rB,transitionStart:sB,transitionEnd:oB};function cB(e=0,t,n=!0,a,s){typeof e=="string"&&(e=parseInt(e,10));const l=this;let u=e;u<0&&(u=0);const{params:f,snapGrid:d,slidesGrid:h,previousIndex:m,activeIndex:g,rtlTranslate:v,wrapperEl:x,enabled:w}=l;if(!w&&!a&&!s||l.destroyed||l.animating&&f.preventInteractionOnTransition)return!1;typeof t>"u"&&(t=l.params.speed);const k=Math.min(l.params.slidesPerGroupSkip,u);let T=k+Math.floor((u-k)/l.params.slidesPerGroup);T>=d.length&&(T=d.length-1);const C=-d[T];if(f.normalizeSlideIndex)for(let N=0;N<h.length;N+=1){const R=-Math.floor(C*100),G=Math.floor(h[N]*100),F=Math.floor(h[N+1]*100);typeof h[N+1]<"u"?R>=G&&R<F-(F-G)/2?u=N:R>=G&&R<F&&(u=N+1):R>=G&&(u=N)}if(l.initialized&&u!==g&&(!l.allowSlideNext&&(v?C>l.translate&&C>l.minTranslate():C<l.translate&&C<l.minTranslate())||!l.allowSlidePrev&&C>l.translate&&C>l.maxTranslate()&&(g||0)!==u))return!1;u!==(m||0)&&n&&l.emit("beforeSlideChangeStart"),l.updateProgress(C);let A;u>g?A="next":u<g?A="prev":A="reset";const j=l.virtual&&l.params.virtual.enabled;if(!(j&&s)&&(v&&-C===l.translate||!v&&C===l.translate))return l.updateActiveIndex(u),f.autoHeight&&l.updateAutoHeight(),l.updateSlidesClasses(),f.effect!=="slide"&&l.setTranslate(C),A!=="reset"&&(l.transitionStart(n,A),l.transitionEnd(n,A)),!1;if(f.cssMode){const N=l.isHorizontal(),R=v?C:-C;if(t===0)j&&(l.wrapperEl.style.scrollSnapType="none",l._immediateVirtual=!0),j&&!l._cssModeVirtualInitialSet&&l.params.initialSlide>0?(l._cssModeVirtualInitialSet=!0,requestAnimationFrame(()=>{x[N?"scrollLeft":"scrollTop"]=R})):x[N?"scrollLeft":"scrollTop"]=R,j&&requestAnimationFrame(()=>{l.wrapperEl.style.scrollSnapType="",l._immediateVirtual=!1});else{if(!l.support.smoothScroll)return Sw({swiper:l,targetPosition:R,side:N?"left":"top"}),!0;x.scrollTo({[N?"left":"top"]:R,behavior:"smooth"})}return!0}const P=Aw().isSafari;return j&&!s&&P&&l.isElement&&l.virtual.update(!1,!1,u),l.setTransition(t),l.setTranslate(C),l.updateActiveIndex(u),l.updateSlidesClasses(),l.emit("beforeTransitionStart",t,a),l.transitionStart(n,A),t===0?l.transitionEnd(n,A):l.animating||(l.animating=!0,l.onSlideToWrapperTransitionEnd||(l.onSlideToWrapperTransitionEnd=function(R){!l||l.destroyed||R.target===this&&(l.wrapperEl.removeEventListener("transitionend",l.onSlideToWrapperTransitionEnd),l.onSlideToWrapperTransitionEnd=null,delete l.onSlideToWrapperTransitionEnd,l.transitionEnd(n,A))}),l.wrapperEl.addEventListener("transitionend",l.onSlideToWrapperTransitionEnd)),!0}function uB(e=0,t,n=!0,a){typeof e=="string"&&(e=parseInt(e,10));const s=this;if(s.destroyed)return;typeof t>"u"&&(t=s.params.speed);const l=s.grid&&s.params.grid&&s.params.grid.rows>1;let u=e;if(s.params.loop)if(s.virtual&&s.params.virtual.enabled)u=u+s.virtual.slidesBefore;else{let f;if(l){const k=u*s.params.grid.rows;f=s.slides.find(T=>T.getAttribute("data-swiper-slide-index")*1===k).column}else f=s.getSlideIndexByData(u);const d=l?Math.ceil(s.slides.length/s.params.grid.rows):s.slides.length,{centeredSlides:h,slidesOffsetBefore:m,slidesOffsetAfter:g}=s.params,v=h||!!m||!!g;let x=s.params.slidesPerView;x==="auto"?x=s.slidesPerViewDynamic():(x=Math.ceil(parseFloat(s.params.slidesPerView,10)),v&&x%2===0&&(x=x+1));let w=d-f<x;if(v&&(w=w||f<Math.ceil(x/2)),a&&v&&s.params.slidesPerView!=="auto"&&!l&&(w=!1),w){const k=v?f<s.activeIndex?"prev":"next":f-s.activeIndex-1<s.params.slidesPerView?"next":"prev";s.loopFix({direction:k,slideTo:!0,activeSlideIndex:k==="next"?f+1:f-d+1,slideRealIndex:k==="next"?s.realIndex:void 0})}if(l){const k=u*s.params.grid.rows;u=s.slides.find(T=>T.getAttribute("data-swiper-slide-index")*1===k).column}else u=s.getSlideIndexByData(u)}return requestAnimationFrame(()=>{s.slideTo(u,t,n,a)}),s}function dB(e,t=!0,n){const a=this,{enabled:s,params:l,animating:u}=a;if(!s||a.destroyed)return a;typeof e>"u"&&(e=a.params.speed);let f=l.slidesPerGroup;l.slidesPerView==="auto"&&l.slidesPerGroup===1&&l.slidesPerGroupAuto&&(f=Math.max(a.slidesPerViewDynamic("current",!0),1));const d=a.activeIndex<l.slidesPerGroupSkip?1:f,h=a.virtual&&l.virtual.enabled;if(l.loop){if(u&&!h&&l.loopPreventsSliding)return!1;if(a.loopFix({direction:"next"}),a._clientLeft=a.wrapperEl.clientLeft,a.activeIndex===a.slides.length-1&&l.cssMode)return requestAnimationFrame(()=>{a.slideTo(a.activeIndex+d,e,t,n)}),!0}return l.rewind&&a.isEnd?a.slideTo(0,e,t,n):a.slideTo(a.activeIndex+d,e,t,n)}function fB(e,t=!0,n){const a=this,{params:s,snapGrid:l,slidesGrid:u,rtlTranslate:f,enabled:d,animating:h}=a;if(!d||a.destroyed)return a;typeof e>"u"&&(e=a.params.speed);const m=a.virtual&&s.virtual.enabled;if(s.loop){if(h&&!m&&s.loopPreventsSliding)return!1;a.loopFix({direction:"prev"}),a._clientLeft=a.wrapperEl.clientLeft}const g=f?a.translate:-a.translate;function v(A){return A<0?-Math.floor(Math.abs(A)):Math.floor(A)}const x=v(g),w=l.map(A=>v(A)),k=s.freeMode&&s.freeMode.enabled;let T=l[w.indexOf(x)-1];if(typeof T>"u"&&(s.cssMode||k)){let A;l.forEach((j,D)=>{x>=j&&(A=D)}),typeof A<"u"&&(T=k?l[A]:l[A>0?A-1:A])}let C=0;if(typeof T<"u"&&(C=u.indexOf(T),C<0&&(C=a.activeIndex-1),s.slidesPerView==="auto"&&s.slidesPerGroup===1&&s.slidesPerGroupAuto&&(C=C-a.slidesPerViewDynamic("previous",!0)+1,C=Math.max(C,0))),s.rewind&&a.isBeginning){const A=a.params.virtual&&a.params.virtual.enabled&&a.virtual?a.virtual.slides.length-1:a.slides.length-1;return a.slideTo(A,e,t,n)}else if(s.loop&&a.activeIndex===0&&s.cssMode)return requestAnimationFrame(()=>{a.slideTo(C,e,t,n)}),!0;return a.slideTo(C,e,t,n)}function hB(e,t=!0,n){const a=this;if(!a.destroyed)return typeof e>"u"&&(e=a.params.speed),a.slideTo(a.activeIndex,e,t,n)}function pB(e,t=!0,n,a=.5){const s=this;if(s.destroyed)return;typeof e>"u"&&(e=s.params.speed);let l=s.activeIndex;const u=Math.min(s.params.slidesPerGroupSkip,l),f=u+Math.floor((l-u)/s.params.slidesPerGroup),d=s.rtlTranslate?s.translate:-s.translate;if(d>=s.snapGrid[f]){const h=s.snapGrid[f],m=s.snapGrid[f+1];d-h>(m-h)*a&&(l+=s.params.slidesPerGroup)}else{const h=s.snapGrid[f-1],m=s.snapGrid[f];d-h<=(m-h)*a&&(l-=s.params.slidesPerGroup)}return l=Math.max(l,0),l=Math.min(l,s.slidesGrid.length-1),s.slideTo(l,e,t,n)}function mB(){const e=this;if(e.destroyed)return;const{params:t,slidesEl:n}=e,a=t.slidesPerView==="auto"?e.slidesPerViewDynamic():t.slidesPerView;let s=e.getSlideIndexWhenGrid(e.clickedIndex),l;const u=e.isElement?"swiper-slide":`.${t.slideClass}`,f=e.grid&&e.params.grid&&e.params.grid.rows>1;if(t.loop){if(e.animating)return;l=parseInt(e.clickedSlide.getAttribute("data-swiper-slide-index"),10),t.centeredSlides?e.slideToLoop(l):s>(f?(e.slides.length-a)/2-(e.params.grid.rows-1):e.slides.length-a)?(e.loopFix(),s=e.getSlideIndex(Fi(n,`${u}[data-swiper-slide-index="${l}"]`)[0]),ww(()=>{e.slideTo(s)})):e.slideTo(s)}else e.slideTo(s)}var gB={slideTo:cB,slideToLoop:uB,slideNext:dB,slidePrev:fB,slideReset:hB,slideToClosest:pB,slideToClickedSlide:mB};function bB(e,t){const n=this,{params:a,slidesEl:s}=n;if(!a.loop||n.virtual&&n.params.virtual.enabled)return;const l=()=>{Fi(s,`.${a.slideClass}, swiper-slide`).forEach((w,k)=>{w.setAttribute("data-swiper-slide-index",k)})},u=()=>{const x=Fi(s,`.${a.slideBlankClass}`);x.forEach(w=>{w.remove()}),x.length>0&&(n.recalcSlides(),n.updateSlides())},f=n.grid&&a.grid&&a.grid.rows>1;a.loopAddBlankSlides&&(a.slidesPerGroup>1||f)&&u();const d=a.slidesPerGroup*(f?a.grid.rows:1),h=n.slides.length%d!==0,m=f&&n.slides.length%a.grid.rows!==0,g=x=>{for(let w=0;w<x;w+=1){const k=n.isElement?nd("swiper-slide",[a.slideBlankClass]):nd("div",[a.slideClass,a.slideBlankClass]);n.slidesEl.append(k)}};if(h){if(a.loopAddBlankSlides){const x=d-n.slides.length%d;g(x),n.recalcSlides(),n.updateSlides()}else td("Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");l()}else if(m){if(a.loopAddBlankSlides){const x=a.grid.rows-n.slides.length%a.grid.rows;g(x),n.recalcSlides(),n.updateSlides()}else td("Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");l()}else l();const v=a.centeredSlides||!!a.slidesOffsetBefore||!!a.slidesOffsetAfter;n.loopFix({slideRealIndex:e,direction:v?void 0:"next",initial:t})}function yB({slideRealIndex:e,slideTo:t=!0,direction:n,setTranslate:a,activeSlideIndex:s,initial:l,byController:u,byMousewheel:f}={}){const d=this;if(!d.params.loop)return;d.emit("beforeLoopFix");const{slides:h,allowSlidePrev:m,allowSlideNext:g,slidesEl:v,params:x}=d,{centeredSlides:w,slidesOffsetBefore:k,slidesOffsetAfter:T,initialSlide:C}=x,A=w||!!k||!!T;if(d.allowSlidePrev=!0,d.allowSlideNext=!0,d.virtual&&x.virtual.enabled){t&&(!A&&d.snapIndex===0?d.slideTo(d.virtual.slides.length,0,!1,!0):A&&d.snapIndex<x.slidesPerView?d.slideTo(d.virtual.slides.length+d.snapIndex,0,!1,!0):d.snapIndex===d.snapGrid.length-1&&d.slideTo(d.virtual.slidesBefore,0,!1,!0)),d.allowSlidePrev=m,d.allowSlideNext=g,d.emit("loopFix");return}let j=x.slidesPerView;j==="auto"?j=d.slidesPerViewDynamic():(j=Math.ceil(parseFloat(x.slidesPerView,10)),A&&j%2===0&&(j=j+1));const D=x.slidesPerGroupAuto?j:x.slidesPerGroup;let O=A?Math.max(D,Math.ceil(j/2)):D;O%D!==0&&(O+=D-O%D),O+=x.loopAdditionalSlides,d.loopedSlides=O;const P=d.grid&&x.grid&&x.grid.rows>1;h.length<j+O||d.params.effect==="cards"&&h.length<j+O*2?td("Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled or not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters"):P&&x.grid.fill==="row"&&td("Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`");const N=[],R=[],G=P?Math.ceil(h.length/x.grid.rows):h.length,F=l&&G-C<j&&!A;let $=F?C:d.activeIndex;typeof s>"u"?s=d.getSlideIndex(h.find(B=>B.classList.contains(x.slideActiveClass))):$=s;const Z=n==="next"||!n,ee=n==="prev"||!n;let H=0,J=0;const _=(P?h[s].column:s)+(A&&typeof a>"u"?-j/2+.5:0);if(_<O){H=Math.max(O-_,D);for(let B=0;B<O-_;B+=1){const te=B-Math.floor(B/G)*G;if(P){const L=G-te-1;for(let X=h.length-1;X>=0;X-=1)h[X].column===L&&N.push(X)}else N.push(G-te-1)}}else if(_+j>G-O){J=Math.max(_-(G-O*2),D),F&&(J=Math.max(J,j-G+C+1));for(let B=0;B<J;B+=1){const te=B-Math.floor(B/G)*G;P?h.forEach((L,X)=>{L.column===te&&R.push(X)}):R.push(te)}}if(d.__preventObserver__=!0,requestAnimationFrame(()=>{d.__preventObserver__=!1}),d.params.effect==="cards"&&h.length<j+O*2&&(R.includes(s)&&R.splice(R.indexOf(s),1),N.includes(s)&&N.splice(N.indexOf(s),1)),ee&&N.forEach(B=>{h[B].swiperLoopMoveDOM=!0,v.prepend(h[B]),h[B].swiperLoopMoveDOM=!1}),Z&&R.forEach(B=>{h[B].swiperLoopMoveDOM=!0,v.append(h[B]),h[B].swiperLoopMoveDOM=!1}),d.recalcSlides(),x.slidesPerView==="auto"?d.updateSlides():P&&(N.length>0&&ee||R.length>0&&Z)&&d.slides.forEach((B,te)=>{d.grid.updateSlide(te,B,d.slides)}),x.watchSlidesProgress&&d.updateSlidesOffset(),t){if(N.length>0&&ee){if(typeof e>"u"){const B=d.slidesGrid[$],L=d.slidesGrid[$+H]-B;f?d.setTranslate(d.translate-L):(d.slideTo($+Math.ceil(H),0,!1,!0),a&&(d.touchEventsData.startTranslate=d.touchEventsData.startTranslate-L,d.touchEventsData.currentTranslate=d.touchEventsData.currentTranslate-L))}else if(a){const B=P?N.length/x.grid.rows:N.length;d.slideTo(d.activeIndex+B,0,!1,!0),d.touchEventsData.currentTranslate=d.translate}}else if(R.length>0&&Z)if(typeof e>"u"){const B=d.slidesGrid[$],L=d.slidesGrid[$-J]-B;f?d.setTranslate(d.translate-L):(d.slideTo($-J,0,!1,!0),a&&(d.touchEventsData.startTranslate=d.touchEventsData.startTranslate-L,d.touchEventsData.currentTranslate=d.touchEventsData.currentTranslate-L))}else{const B=P?R.length/x.grid.rows:R.length;d.slideTo(d.activeIndex-B,0,!1,!0)}}if(d.allowSlidePrev=m,d.allowSlideNext=g,d.controller&&d.controller.control&&!u){const B={slideRealIndex:e,direction:n,setTranslate:a,activeSlideIndex:s,byController:!0};Array.isArray(d.controller.control)?d.controller.control.forEach(te=>{!te.destroyed&&te.params.loop&&te.loopFix({...B,slideTo:te.params.slidesPerView===x.slidesPerView?t:!1})}):d.controller.control instanceof d.constructor&&d.controller.control.params.loop&&d.controller.control.loopFix({...B,slideTo:d.controller.control.params.slidesPerView===x.slidesPerView?t:!1})}d.emit("loopFix")}function vB(){const e=this,{params:t,slidesEl:n}=e;if(!t.loop||!n||e.virtual&&e.params.virtual.enabled)return;e.recalcSlides();const a=[];e.slides.forEach(s=>{const l=typeof s.swiperSlideIndex>"u"?s.getAttribute("data-swiper-slide-index")*1:s.swiperSlideIndex;a[l]=s}),e.slides.forEach(s=>{s.removeAttribute("data-swiper-slide-index")}),a.forEach(s=>{n.append(s)}),e.recalcSlides(),e.slideTo(e.realIndex,0)}var xB={loopCreate:bB,loopFix:yB,loopDestroy:vB};function wB(e){const t=this;if(!t.params.simulateTouch||t.params.watchOverflow&&t.isLocked||t.params.cssMode)return;const n=t.params.touchEventsTarget==="container"?t.el:t.wrapperEl;t.isElement&&(t.__preventObserver__=!0),n.style.cursor="move",n.style.cursor=e?"grabbing":"grab",t.isElement&&requestAnimationFrame(()=>{t.__preventObserver__=!1})}function SB(){const e=this;e.params.watchOverflow&&e.isLocked||e.params.cssMode||(e.isElement&&(e.__preventObserver__=!0),e[e.params.touchEventsTarget==="container"?"el":"wrapperEl"].style.cursor="",e.isElement&&requestAnimationFrame(()=>{e.__preventObserver__=!1}))}var kB={setGrabCursor:wB,unsetGrabCursor:SB};function EB(e,t=this){function n(a){if(!a||a===un()||a===Ft())return null;a.assignedSlot&&(a=a.assignedSlot);const s=a.closest(e);return!s&&!a.getRootNode?null:s||n(a.getRootNode().host)}return n(t)}function E4(e,t,n){const a=Ft(),{params:s}=e,l=s.edgeSwipeDetection,u=s.edgeSwipeThreshold;return l&&(n<=u||n>=a.innerWidth-u)?l==="prevent"?(t.preventDefault(),!0):!1:!0}function TB(e){const t=this,n=un();let a=e;a.originalEvent&&(a=a.originalEvent);const s=t.touchEventsData;if(a.type==="pointerdown"){if(s.pointerId!==null&&s.pointerId!==a.pointerId)return;s.pointerId=a.pointerId}else a.type==="touchstart"&&a.targetTouches.length===1&&(s.touchId=a.targetTouches[0].identifier);if(a.type==="touchstart"){E4(t,a,a.targetTouches[0].pageX);return}const{params:l,touches:u,enabled:f}=t;if(!f||!l.simulateTouch&&a.pointerType==="mouse"||t.animating&&l.preventInteractionOnTransition)return;!t.animating&&l.cssMode&&l.loop&&t.loopFix();let d=a.target;if(l.touchEventsTarget==="wrapper"&&!z_(d,t.wrapperEl)||"which"in a&&a.which===3||"button"in a&&a.button>0||s.isTouched&&s.isMoved)return;const h=!!l.noSwipingClass&&l.noSwipingClass!=="",m=a.composedPath?a.composedPath():a.path;h&&a.target&&a.target.shadowRoot&&m&&(d=m[0]);const g=l.noSwipingSelector?l.noSwipingSelector:`.${l.noSwipingClass}`,v=!!(a.target&&a.target.shadowRoot);if(l.noSwiping&&(v?EB(g,d):d.closest(g))){t.allowClick=!0;return}if(l.swipeHandler&&!d.closest(l.swipeHandler))return;u.currentX=a.pageX,u.currentY=a.pageY;const x=u.currentX,w=u.currentY;if(!E4(t,a,x))return;Object.assign(s,{isTouched:!0,isMoved:!1,allowTouchCallbacks:!0,isScrolling:void 0,startMoving:void 0}),u.startX=x,u.startY=w,s.touchStartTime=ed(),t.allowClick=!0,t.updateSize(),t.swipeDirection=void 0,l.threshold>0&&(s.allowThresholdMove=!1);let k=!0;d.matches(s.focusableElements)&&(k=!1,d.nodeName==="SELECT"&&(s.isTouched=!1)),n.activeElement&&n.activeElement.matches(s.focusableElements)&&n.activeElement!==d&&(a.pointerType==="mouse"||a.pointerType!=="mouse"&&!d.matches(s.focusableElements))&&n.activeElement.blur();const T=k&&t.allowTouchMove&&l.touchStartPreventDefault;(l.touchStartForcePreventDefault||T)&&!d.isContentEditable&&a.preventDefault(),l.freeMode&&l.freeMode.enabled&&t.freeMode&&t.animating&&!l.cssMode&&t.freeMode.onTouchStart(),t.emit("touchStart",a)}function AB(e){const t=un(),n=this,a=n.touchEventsData,{params:s,touches:l,rtlTranslate:u,enabled:f}=n;if(!f||!s.simulateTouch&&e.pointerType==="mouse")return;let d=e;if(d.originalEvent&&(d=d.originalEvent),d.type==="pointermove"&&(a.touchId!==null||d.pointerId!==a.pointerId))return;let h;if(d.type==="touchmove"){if(h=[...d.changedTouches].find(O=>O.identifier===a.touchId),!h||h.identifier!==a.touchId)return}else h=d;if(!a.isTouched){a.startMoving&&a.isScrolling&&n.emit("touchMoveOpposite",d);return}const m=h.pageX,g=h.pageY;if(d.preventedByNestedSwiper){l.startX=m,l.startY=g;return}if(!n.allowTouchMove){d.target.matches(a.focusableElements)||(n.allowClick=!1),a.isTouched&&(Object.assign(l,{startX:m,startY:g,currentX:m,currentY:g}),a.touchStartTime=ed());return}if(s.touchReleaseOnEdges&&!s.loop)if(n.isVertical()){if(g<l.startY&&n.translate<=n.maxTranslate()||g>l.startY&&n.translate>=n.minTranslate()){a.isTouched=!1,a.isMoved=!1;return}}else{if(u&&(m>l.startX&&-n.translate<=n.maxTranslate()||m<l.startX&&-n.translate>=n.minTranslate()))return;if(!u&&(m<l.startX&&n.translate<=n.maxTranslate()||m>l.startX&&n.translate>=n.minTranslate()))return}if(t.activeElement&&t.activeElement.matches(a.focusableElements)&&t.activeElement!==d.target&&d.pointerType!=="mouse"&&t.activeElement.blur(),t.activeElement&&d.target===t.activeElement&&d.target.matches(a.focusableElements)){a.isMoved=!0,n.allowClick=!1;return}a.allowTouchCallbacks&&n.emit("touchMove",d),l.previousX=l.currentX,l.previousY=l.currentY,l.currentX=m,l.currentY=g;const v=l.currentX-l.startX,x=l.currentY-l.startY;if(n.params.threshold&&Math.sqrt(v**2+x**2)<n.params.threshold)return;if(typeof a.isScrolling>"u"){let O;n.isHorizontal()&&l.currentY===l.startY||n.isVertical()&&l.currentX===l.startX?a.isScrolling=!1:v*v+x*x>=25&&(O=Math.atan2(Math.abs(x),Math.abs(v))*180/Math.PI,a.isScrolling=n.isHorizontal()?O>s.touchAngle:90-O>s.touchAngle)}if(a.isScrolling&&n.emit("touchMoveOpposite",d),typeof a.startMoving>"u"&&(l.currentX!==l.startX||l.currentY!==l.startY)&&(a.startMoving=!0),a.isScrolling||d.type==="touchmove"&&a.preventTouchMoveFromPointerMove){a.isTouched=!1;return}if(!a.startMoving)return;n.allowClick=!1,!s.cssMode&&d.cancelable&&d.preventDefault(),s.touchMoveStopPropagation&&!s.nested&&d.stopPropagation();let w=n.isHorizontal()?v:x,k=n.isHorizontal()?l.currentX-l.previousX:l.currentY-l.previousY;s.oneWayMovement&&(w=Math.abs(w)*(u?1:-1),k=Math.abs(k)*(u?1:-1)),l.diff=w,w*=s.touchRatio,u&&(w=-w,k=-k);const T=n.touchesDirection;n.swipeDirection=w>0?"prev":"next",n.touchesDirection=k>0?"prev":"next";const C=n.params.loop&&!s.cssMode,A=n.touchesDirection==="next"&&n.allowSlideNext||n.touchesDirection==="prev"&&n.allowSlidePrev;if(!a.isMoved){if(C&&A&&n.loopFix({direction:n.swipeDirection}),a.startTranslate=n.getTranslate(),n.setTransition(0),n.animating){const O=new window.CustomEvent("transitionend",{bubbles:!0,cancelable:!0,detail:{bySwiperTouchMove:!0}});n.wrapperEl.dispatchEvent(O)}a.allowMomentumBounce=!1,s.grabCursor&&(n.allowSlideNext===!0||n.allowSlidePrev===!0)&&n.setGrabCursor(!0),n.emit("sliderFirstMove",d)}if(new Date().getTime(),s._loopSwapReset!==!1&&a.isMoved&&a.allowThresholdMove&&T!==n.touchesDirection&&C&&A&&Math.abs(w)>=1){Object.assign(l,{startX:m,startY:g,currentX:m,currentY:g,startTranslate:a.currentTranslate}),a.loopSwapReset=!0,a.startTranslate=a.currentTranslate;return}n.emit("sliderMove",d),a.isMoved=!0,a.currentTranslate=w+a.startTranslate;let j=!0,D=s.resistanceRatio;if(s.touchReleaseOnEdges&&(D=0),w>0?(C&&A&&a.allowThresholdMove&&a.currentTranslate>(s.centeredSlides?n.minTranslate()-n.slidesSizesGrid[n.activeIndex+1]-(s.slidesPerView!=="auto"&&n.slides.length-s.slidesPerView>=2?n.slidesSizesGrid[n.activeIndex+1]+n.params.spaceBetween:0)-n.params.spaceBetween:n.minTranslate())&&n.loopFix({direction:"prev",setTranslate:!0,activeSlideIndex:0}),a.currentTranslate>n.minTranslate()&&(j=!1,s.resistance&&(a.currentTranslate=n.minTranslate()-1+(-n.minTranslate()+a.startTranslate+w)**D))):w<0&&(C&&A&&a.allowThresholdMove&&a.currentTranslate<(s.centeredSlides?n.maxTranslate()+n.slidesSizesGrid[n.slidesSizesGrid.length-1]+n.params.spaceBetween+(s.slidesPerView!=="auto"&&n.slides.length-s.slidesPerView>=2?n.slidesSizesGrid[n.slidesSizesGrid.length-1]+n.params.spaceBetween:0):n.maxTranslate())&&n.loopFix({direction:"next",setTranslate:!0,activeSlideIndex:n.slides.length-(s.slidesPerView==="auto"?n.slidesPerViewDynamic():Math.ceil(parseFloat(s.slidesPerView,10)))}),a.currentTranslate<n.maxTranslate()&&(j=!1,s.resistance&&(a.currentTranslate=n.maxTranslate()+1-(n.maxTranslate()-a.startTranslate-w)**D))),j&&(d.preventedByNestedSwiper=!0),!n.allowSlideNext&&n.swipeDirection==="next"&&a.currentTranslate<a.startTranslate&&(a.currentTranslate=a.startTranslate),!n.allowSlidePrev&&n.swipeDirection==="prev"&&a.currentTranslate>a.startTranslate&&(a.currentTranslate=a.startTranslate),!n.allowSlidePrev&&!n.allowSlideNext&&(a.currentTranslate=a.startTranslate),s.threshold>0)if(Math.abs(w)>s.threshold||a.allowThresholdMove){if(!a.allowThresholdMove){a.allowThresholdMove=!0,l.startX=l.currentX,l.startY=l.currentY,a.currentTranslate=a.startTranslate,l.diff=n.isHorizontal()?l.currentX-l.startX:l.currentY-l.startY;return}}else{a.currentTranslate=a.startTranslate;return}!s.followFinger||s.cssMode||((s.freeMode&&s.freeMode.enabled&&n.freeMode||s.watchSlidesProgress)&&(n.updateActiveIndex(),n.updateSlidesClasses()),s.freeMode&&s.freeMode.enabled&&n.freeMode&&n.freeMode.onTouchMove(),n.updateProgress(a.currentTranslate),n.setTranslate(a.currentTranslate))}function CB(e){const t=this,n=t.touchEventsData;let a=e;a.originalEvent&&(a=a.originalEvent);let s;if(a.type==="touchend"||a.type==="touchcancel"){if(s=[...a.changedTouches].find(O=>O.identifier===n.touchId),!s||s.identifier!==n.touchId)return}else{if(n.touchId!==null||a.pointerId!==n.pointerId)return;s=a}if(["pointercancel","pointerout","pointerleave","contextmenu"].includes(a.type)&&!(["pointercancel","contextmenu"].includes(a.type)&&(t.browser.isSafari||t.browser.isWebView)))return;n.pointerId=null,n.touchId=null;const{params:u,touches:f,rtlTranslate:d,slidesGrid:h,enabled:m}=t;if(!m||!u.simulateTouch&&a.pointerType==="mouse")return;if(n.allowTouchCallbacks&&t.emit("touchEnd",a),n.allowTouchCallbacks=!1,!n.isTouched){n.isMoved&&u.grabCursor&&t.setGrabCursor(!1),n.isMoved=!1,n.startMoving=!1;return}u.grabCursor&&n.isMoved&&n.isTouched&&(t.allowSlideNext===!0||t.allowSlidePrev===!0)&&t.setGrabCursor(!1);const g=ed(),v=g-n.touchStartTime;if(t.allowClick){const O=a.path||a.composedPath&&a.composedPath();t.updateClickedSlide(O&&O[0]||a.target,O),t.emit("tap click",a),v<300&&g-n.lastClickTime<300&&t.emit("doubleTap doubleClick",a)}if(n.lastClickTime=ed(),ww(()=>{t.destroyed||(t.allowClick=!0)}),!n.isTouched||!n.isMoved||!t.swipeDirection||f.diff===0&&!n.loopSwapReset||n.currentTranslate===n.startTranslate&&!n.loopSwapReset){n.isTouched=!1,n.isMoved=!1,n.startMoving=!1;return}n.isTouched=!1,n.isMoved=!1,n.startMoving=!1;let x;if(u.followFinger?x=d?t.translate:-t.translate:x=-n.currentTranslate,u.cssMode)return;if(u.freeMode&&u.freeMode.enabled){t.freeMode.onTouchEnd({currentPos:x});return}const w=x>=-t.maxTranslate()&&!t.params.loop;let k=0,T=t.slidesSizesGrid[0];for(let O=0;O<h.length;O+=O<u.slidesPerGroupSkip?1:u.slidesPerGroup){const P=O<u.slidesPerGroupSkip-1?1:u.slidesPerGroup;typeof h[O+P]<"u"?(w||x>=h[O]&&x<h[O+P])&&(k=O,T=h[O+P]-h[O]):(w||x>=h[O])&&(k=O,T=h[h.length-1]-h[h.length-2])}let C=null,A=null;u.rewind&&(t.isBeginning?A=u.virtual&&u.virtual.enabled&&t.virtual?t.virtual.slides.length-1:t.slides.length-1:t.isEnd&&(C=0));const j=(x-h[k])/T,D=k<u.slidesPerGroupSkip-1?1:u.slidesPerGroup;if(v>u.longSwipesMs){if(!u.longSwipes){t.slideTo(t.activeIndex);return}t.swipeDirection==="next"&&(j>=u.longSwipesRatio?t.slideTo(u.rewind&&t.isEnd?C:k+D):t.slideTo(k)),t.swipeDirection==="prev"&&(j>1-u.longSwipesRatio?t.slideTo(k+D):A!==null&&j<0&&Math.abs(j)>u.longSwipesRatio?t.slideTo(A):t.slideTo(k))}else{if(!u.shortSwipes){t.slideTo(t.activeIndex);return}t.navigation&&(a.target===t.navigation.nextEl||a.target===t.navigation.prevEl)?a.target===t.navigation.nextEl?t.slideTo(k+D):t.slideTo(k):(t.swipeDirection==="next"&&t.slideTo(C!==null?C:k+D),t.swipeDirection==="prev"&&t.slideTo(A!==null?A:k))}}function T4(){const e=this,{params:t,el:n}=e;if(n&&n.offsetWidth===0)return;t.breakpoints&&e.setBreakpoint();const{allowSlideNext:a,allowSlidePrev:s,snapGrid:l}=e,u=e.virtual&&e.params.virtual.enabled;e.allowSlideNext=!0,e.allowSlidePrev=!0,e.updateSize(),e.updateSlides(),e.updateSlidesClasses();const f=u&&t.loop;(t.slidesPerView==="auto"||t.slidesPerView>1)&&e.isEnd&&!e.isBeginning&&!e.params.centeredSlides&&!f?e.slideTo(e.slides.length-1,0,!1,!0):e.params.loop&&!u?e.slideToLoop(e.realIndex,0,!1,!0):e.slideTo(e.activeIndex,0,!1,!0),e.autoplay&&e.autoplay.running&&e.autoplay.paused&&(clearTimeout(e.autoplay.resizeTimeout),e.autoplay.resizeTimeout=setTimeout(()=>{e.autoplay&&e.autoplay.running&&e.autoplay.paused&&e.autoplay.resume()},500)),e.allowSlidePrev=s,e.allowSlideNext=a,e.params.watchOverflow&&l!==e.snapGrid&&e.checkOverflow()}function MB(e){const t=this;t.enabled&&(t.allowClick||(t.params.preventClicks&&e.preventDefault(),t.params.preventClicksPropagation&&t.animating&&(e.stopPropagation(),e.stopImmediatePropagation())))}function jB(){const e=this,{wrapperEl:t,rtlTranslate:n,enabled:a}=e;if(!a)return;e.previousTranslate=e.translate,e.isHorizontal()?e.translate=-t.scrollLeft:e.translate=-t.scrollTop,e.translate===0&&(e.translate=0),e.updateActiveIndex(),e.updateSlidesClasses();let s;const l=e.maxTranslate()-e.minTranslate();l===0?s=0:s=(e.translate-e.minTranslate())/l,s!==e.progress&&e.updateProgress(n?-e.translate:e.translate),e.emit("setTranslate",e.translate,!1)}function OB(e){const t=this;Ru(t,e.target),!(t.params.cssMode||t.params.slidesPerView!=="auto"&&!t.params.autoHeight)&&t.update()}function zB(){const e=this;e.documentTouchHandlerProceeded||(e.documentTouchHandlerProceeded=!0,e.params.touchReleaseOnEdges&&(e.el.style.touchAction="auto"))}const Mw=(e,t)=>{const n=un(),{params:a,el:s,wrapperEl:l,device:u}=e,f=!!a.nested,d=t==="on"?"addEventListener":"removeEventListener",h=t;!s||typeof s=="string"||(n[d]("touchstart",e.onDocumentTouchStart,{passive:!1,capture:f}),s[d]("touchstart",e.onTouchStart,{passive:!1}),s[d]("pointerdown",e.onTouchStart,{passive:!1}),n[d]("touchmove",e.onTouchMove,{passive:!1,capture:f}),n[d]("pointermove",e.onTouchMove,{passive:!1,capture:f}),n[d]("touchend",e.onTouchEnd,{passive:!0}),n[d]("pointerup",e.onTouchEnd,{passive:!0}),n[d]("pointercancel",e.onTouchEnd,{passive:!0}),n[d]("touchcancel",e.onTouchEnd,{passive:!0}),n[d]("pointerout",e.onTouchEnd,{passive:!0}),n[d]("pointerleave",e.onTouchEnd,{passive:!0}),n[d]("contextmenu",e.onTouchEnd,{passive:!0}),(a.preventClicks||a.preventClicksPropagation)&&s[d]("click",e.onClick,!0),a.cssMode&&l[d]("scroll",e.onScroll),a.updateOnWindowResize?e[h](u.ios||u.android?"resize orientationchange observerUpdate":"resize observerUpdate",T4,!0):e[h]("observerUpdate",T4,!0),s[d]("load",e.onLoad,{capture:!0}))};function RB(){const e=this,{params:t}=e;e.onTouchStart=TB.bind(e),e.onTouchMove=AB.bind(e),e.onTouchEnd=CB.bind(e),e.onDocumentTouchStart=zB.bind(e),t.cssMode&&(e.onScroll=jB.bind(e)),e.onClick=MB.bind(e),e.onLoad=OB.bind(e),Mw(e,"on")}function LB(){Mw(this,"off")}var DB={attachEvents:RB,detachEvents:LB};const A4=(e,t)=>e.grid&&t.grid&&t.grid.rows>1;function NB(){const e=this,{realIndex:t,initialized:n,params:a,el:s}=e,l=a.breakpoints;if(!l||l&&Object.keys(l).length===0)return;const u=un(),f=a.breakpointsBase==="window"||!a.breakpointsBase?a.breakpointsBase:"container",d=["window","container"].includes(a.breakpointsBase)||!a.breakpointsBase?e.el:u.querySelector(a.breakpointsBase),h=e.getBreakpoint(l,f,d);if(!h||e.currentBreakpoint===h)return;const g=(h in l?l[h]:void 0)||e.originalParams,v=A4(e,a),x=A4(e,g),w=e.params.grabCursor,k=g.grabCursor,T=a.enabled;v&&!x?(s.classList.remove(`${a.containerModifierClass}grid`,`${a.containerModifierClass}grid-column`),e.emitContainerClasses()):!v&&x&&(s.classList.add(`${a.containerModifierClass}grid`),(g.grid.fill&&g.grid.fill==="column"||!g.grid.fill&&a.grid.fill==="column")&&s.classList.add(`${a.containerModifierClass}grid-column`),e.emitContainerClasses()),w&&!k?e.unsetGrabCursor():!w&&k&&e.setGrabCursor(),["navigation","pagination","scrollbar"].forEach(P=>{if(typeof g[P]>"u")return;const N=a[P]&&a[P].enabled,R=g[P]&&g[P].enabled;N&&!R&&e[P].disable(),!N&&R&&e[P].enable()});const C=g.direction&&g.direction!==a.direction,A=a.loop&&(g.slidesPerView!==a.slidesPerView||C),j=a.loop;C&&n&&e.changeDirection(),vn(e.params,g);const D=e.params.enabled,O=e.params.loop;Object.assign(e,{allowTouchMove:e.params.allowTouchMove,allowSlideNext:e.params.allowSlideNext,allowSlidePrev:e.params.allowSlidePrev}),T&&!D?e.disable():!T&&D&&e.enable(),e.currentBreakpoint=h,e.emit("_beforeBreakpoint",g),n&&(A?(e.loopDestroy(),e.loopCreate(t),e.updateSlides()):!j&&O?(e.loopCreate(t),e.updateSlides()):j&&!O&&e.loopDestroy()),e.emit("breakpoint",g)}function VB(e,t="window",n){if(!e||t==="container"&&!n)return;let a=!1;const s=Ft(),l=t==="window"?s.innerHeight:n.clientHeight,u=Object.keys(e).map(f=>{if(typeof f=="string"&&f.indexOf("@")===0){const d=parseFloat(f.substr(1));return{value:l*d,point:f}}return{value:f,point:f}});u.sort((f,d)=>parseInt(f.value,10)-parseInt(d.value,10));for(let f=0;f<u.length;f+=1){const{point:d,value:h}=u[f];t==="window"?s.matchMedia(`(min-width: ${h}px)`).matches&&(a=d):h<=n.clientWidth&&(a=d)}return a||"max"}var PB={setBreakpoint:NB,getBreakpoint:VB};function _B(e,t){const n=[];return e.forEach(a=>{typeof a=="object"?Object.keys(a).forEach(s=>{a[s]&&n.push(t+s)}):typeof a=="string"&&n.push(t+a)}),n}function BB(){const e=this,{classNames:t,params:n,rtl:a,el:s,device:l}=e,u=_B(["initialized",n.direction,{"free-mode":e.params.freeMode&&n.freeMode.enabled},{autoheight:n.autoHeight},{rtl:a},{grid:n.grid&&n.grid.rows>1},{"grid-column":n.grid&&n.grid.rows>1&&n.grid.fill==="column"},{android:l.android},{ios:l.ios},{"css-mode":n.cssMode},{centered:n.cssMode&&n.centeredSlides},{"watch-progress":n.watchSlidesProgress}],n.containerModifierClass);t.push(...u),s.classList.add(...t),e.emitContainerClasses()}function IB(){const e=this,{el:t,classNames:n}=e;!t||typeof t=="string"||(t.classList.remove(...n),e.emitContainerClasses())}var $B={addClasses:BB,removeClasses:IB};function HB(){const e=this,{isLocked:t,params:n}=e,{slidesOffsetBefore:a}=n;if(a){const s=e.slides.length-1,l=e.slidesGrid[s]+e.slidesSizesGrid[s]+a*2;e.isLocked=e.size>l}else e.isLocked=e.snapGrid.length===1;n.allowSlideNext===!0&&(e.allowSlideNext=!e.isLocked),n.allowSlidePrev===!0&&(e.allowSlidePrev=!e.isLocked),t&&t!==e.isLocked&&(e.isEnd=!1),t!==e.isLocked&&e.emit(e.isLocked?"lock":"unlock")}var UB={checkOverflow:HB},Gm={init:!0,direction:"horizontal",oneWayMovement:!1,swiperElementNodeName:"SWIPER-CONTAINER",touchEventsTarget:"wrapper",initialSlide:0,speed:300,cssMode:!1,updateOnWindowResize:!0,resizeObserver:!0,nested:!1,createElements:!1,eventsPrefix:"swiper",enabled:!0,focusableElements:"input, select, option, textarea, button, video, label",width:null,height:null,preventInteractionOnTransition:!1,userAgent:null,url:null,edgeSwipeDetection:!1,edgeSwipeThreshold:20,autoHeight:!1,setWrapperSize:!1,virtualTranslate:!1,effect:"slide",breakpoints:void 0,breakpointsBase:"window",spaceBetween:0,slidesPerView:1,slidesPerGroup:1,slidesPerGroupSkip:0,slidesPerGroupAuto:!1,centeredSlides:!1,centeredSlidesBounds:!1,slidesOffsetBefore:0,slidesOffsetAfter:0,normalizeSlideIndex:!0,centerInsufficientSlides:!1,snapToSlideEdge:!1,watchOverflow:!0,roundLengths:!1,touchRatio:1,touchAngle:45,simulateTouch:!0,shortSwipes:!0,longSwipes:!0,longSwipesRatio:.5,longSwipesMs:300,followFinger:!0,allowTouchMove:!0,threshold:5,touchMoveStopPropagation:!1,touchStartPreventDefault:!0,touchStartForcePreventDefault:!1,touchReleaseOnEdges:!1,uniqueNavElements:!0,resistance:!0,resistanceRatio:.85,watchSlidesProgress:!1,grabCursor:!1,preventClicks:!0,preventClicksPropagation:!0,slideToClickedSlide:!1,loop:!1,loopAddBlankSlides:!0,loopAdditionalSlides:0,loopPreventsSliding:!0,rewind:!1,allowSlidePrev:!0,allowSlideNext:!0,swipeHandler:null,noSwiping:!0,noSwipingClass:"swiper-no-swiping",noSwipingSelector:null,passiveListeners:!0,maxBackfaceHiddenSlides:10,containerModifierClass:"swiper-",slideClass:"swiper-slide",slideBlankClass:"swiper-slide-blank",slideActiveClass:"swiper-slide-active",slideVisibleClass:"swiper-slide-visible",slideFullyVisibleClass:"swiper-slide-fully-visible",slideNextClass:"swiper-slide-next",slidePrevClass:"swiper-slide-prev",wrapperClass:"swiper-wrapper",lazyPreloaderClass:"swiper-lazy-preloader",lazyPreloadPrevNext:0,runCallbacksOnInit:!0,_emitClasses:!1};function FB(e,t){return function(a={}){const s=Object.keys(a)[0],l=a[s];if(typeof l!="object"||l===null){vn(t,a);return}if(e[s]===!0&&(e[s]={enabled:!0}),s==="navigation"&&e[s]&&e[s].enabled&&!e[s].prevEl&&!e[s].nextEl&&(e[s].auto=!0),["pagination","scrollbar"].indexOf(s)>=0&&e[s]&&e[s].enabled&&!e[s].el&&(e[s].auto=!0),!(s in e&&"enabled"in l)){vn(t,a);return}typeof e[s]=="object"&&!("enabled"in e[s])&&(e[s].enabled=!0),e[s]||(e[s]={enabled:!1}),vn(t,a)}}const Fp={eventsEmitter:$_,update:Q_,translate:aB,transition:lB,slide:gB,loop:xB,grabCursor:kB,events:DB,breakpoints:PB,checkOverflow:UB,classes:$B},qp={};let l0=class Hi{constructor(...t){let n,a;t.length===1&&t[0].constructor&&Object.prototype.toString.call(t[0]).slice(8,-1)==="Object"?a=t[0]:[n,a]=t,a||(a={}),a=vn({},a),n&&!a.el&&(a.el=n);const s=un();if(a.el&&typeof a.el=="string"&&s.querySelectorAll(a.el).length>1){const d=[];return s.querySelectorAll(a.el).forEach(h=>{const m=vn({},a,{el:h});d.push(new Hi(m))}),d}const l=this;l.__swiper__=!0,l.support=Ew(),l.device=Tw({userAgent:a.userAgent}),l.browser=Aw(),l.eventsListeners={},l.eventsAnyListeners=[],l.modules=[...l.__modules__],a.modules&&Array.isArray(a.modules)&&a.modules.forEach(d=>{typeof d=="function"&&l.modules.indexOf(d)<0&&l.modules.push(d)});const u={};l.modules.forEach(d=>{d({params:a,swiper:l,extendParams:FB(a,u),on:l.on.bind(l),once:l.once.bind(l),off:l.off.bind(l),emit:l.emit.bind(l)})});const f=vn({},Gm,u);return l.params=vn({},f,qp,a),l.originalParams=vn({},l.params),l.passedParams=vn({},a),l.params&&l.params.on&&Object.keys(l.params.on).forEach(d=>{l.on(d,l.params.on[d])}),l.params&&l.params.onAny&&l.onAny(l.params.onAny),Object.assign(l,{enabled:l.params.enabled,el:n,classNames:[],slides:[],slidesGrid:[],snapGrid:[],slidesSizesGrid:[],isHorizontal(){return l.params.direction==="horizontal"},isVertical(){return l.params.direction==="vertical"},activeIndex:0,realIndex:0,isBeginning:!0,isEnd:!1,translate:0,previousTranslate:0,progress:0,velocity:0,animating:!1,cssOverflowAdjustment(){return Math.trunc(this.translate/2**23)*2**23},allowSlideNext:l.params.allowSlideNext,allowSlidePrev:l.params.allowSlidePrev,touchEventsData:{isTouched:void 0,isMoved:void 0,allowTouchCallbacks:void 0,touchStartTime:void 0,isScrolling:void 0,currentTranslate:void 0,startTranslate:void 0,allowThresholdMove:void 0,focusableElements:l.params.focusableElements,lastClickTime:0,clickTimeout:void 0,velocities:[],allowMomentumBounce:void 0,startMoving:void 0,pointerId:null,touchId:null},allowClick:!0,allowTouchMove:l.params.allowTouchMove,touches:{startX:0,startY:0,currentX:0,currentY:0,diff:0},imagesToLoad:[],imagesLoaded:0}),l.emit("_swiper"),l.params.init&&l.init(),l}getDirectionLabel(t){return this.isHorizontal()?t:{width:"height","margin-top":"margin-left","margin-bottom ":"margin-right","margin-left":"margin-top","margin-right":"margin-bottom","padding-left":"padding-top","padding-right":"padding-bottom",marginRight:"marginBottom"}[t]}getSlideIndex(t){const{slidesEl:n,params:a}=this,s=Fi(n,`.${a.slideClass}, swiper-slide`),l=Hm(s[0]);return Hm(t)-l}getSlideIndexByData(t){return this.getSlideIndex(this.slides.find(n=>n.getAttribute("data-swiper-slide-index")*1===t))}getSlideIndexWhenGrid(t){return this.grid&&this.params.grid&&this.params.grid.rows>1&&(this.params.grid.fill==="column"?t=Math.floor(t/this.params.grid.rows):this.params.grid.fill==="row"&&(t=t%Math.ceil(this.slides.length/this.params.grid.rows))),t}recalcSlides(){const t=this,{slidesEl:n,params:a}=t;t.slides=Fi(n,`.${a.slideClass}, swiper-slide`)}enable(){const t=this;t.enabled||(t.enabled=!0,t.params.grabCursor&&t.setGrabCursor(),t.emit("enable"))}disable(){const t=this;t.enabled&&(t.enabled=!1,t.params.grabCursor&&t.unsetGrabCursor(),t.emit("disable"))}setProgress(t,n){const a=this;t=Math.min(Math.max(t,0),1);const s=a.minTranslate(),u=(a.maxTranslate()-s)*t+s;a.translateTo(u,typeof n>"u"?0:n),a.updateActiveIndex(),a.updateSlidesClasses()}emitContainerClasses(){const t=this;if(!t.params._emitClasses||!t.el)return;const n=t.el.className.split(" ").filter(a=>a.indexOf("swiper")===0||a.indexOf(t.params.containerModifierClass)===0);t.emit("_containerClasses",n.join(" "))}getSlideClasses(t){const n=this;return n.destroyed?"":t.className.split(" ").filter(a=>a.indexOf("swiper-slide")===0||a.indexOf(n.params.slideClass)===0).join(" ")}emitSlidesClasses(){const t=this;if(!t.params._emitClasses||!t.el)return;const n=[];t.slides.forEach(a=>{const s=t.getSlideClasses(a);n.push({slideEl:a,classNames:s}),t.emit("_slideClass",a,s)}),t.emit("_slideClasses",n)}slidesPerViewDynamic(t="current",n=!1){const a=this,{params:s,slides:l,slidesGrid:u,slidesSizesGrid:f,size:d,activeIndex:h}=a;let m=1;if(typeof s.slidesPerView=="number")return s.slidesPerView;if(s.centeredSlides){let g=l[h]?Math.ceil(l[h].swiperSlideSize):0,v;for(let x=h+1;x<l.length;x+=1)l[x]&&!v&&(g+=Math.ceil(l[x].swiperSlideSize),m+=1,g>d&&(v=!0));for(let x=h-1;x>=0;x-=1)l[x]&&!v&&(g+=l[x].swiperSlideSize,m+=1,g>d&&(v=!0))}else if(t==="current")for(let g=h+1;g<l.length;g+=1)(n?u[g]+f[g]-u[h]<d:u[g]-u[h]<d)&&(m+=1);else for(let g=h-1;g>=0;g-=1)u[h]-u[g]<d&&(m+=1);return m}update(){const t=this;if(!t||t.destroyed)return;const{snapGrid:n,params:a}=t;a.breakpoints&&t.setBreakpoint(),[...t.el.querySelectorAll('[loading="lazy"]')].forEach(u=>{u.complete&&Ru(t,u)}),t.updateSize(),t.updateSlides(),t.updateProgress(),t.updateSlidesClasses();function s(){const u=t.rtlTranslate?t.translate*-1:t.translate,f=Math.min(Math.max(u,t.maxTranslate()),t.minTranslate());t.setTranslate(f),t.updateActiveIndex(),t.updateSlidesClasses()}let l;if(a.freeMode&&a.freeMode.enabled&&!a.cssMode)s(),a.autoHeight&&t.updateAutoHeight();else{if((a.slidesPerView==="auto"||a.slidesPerView>1)&&t.isEnd&&!a.centeredSlides){const u=t.virtual&&a.virtual.enabled?t.virtual.slides:t.slides;l=t.slideTo(u.length-1,0,!1,!0)}else l=t.slideTo(t.activeIndex,0,!1,!0);l||s()}a.watchOverflow&&n!==t.snapGrid&&t.checkOverflow(),t.emit("update")}changeDirection(t,n=!0){const a=this,s=a.params.direction;return t||(t=s==="horizontal"?"vertical":"horizontal"),t===s||t!=="horizontal"&&t!=="vertical"||(a.el.classList.remove(`${a.params.containerModifierClass}${s}`),a.el.classList.add(`${a.params.containerModifierClass}${t}`),a.emitContainerClasses(),a.params.direction=t,a.slides.forEach(l=>{t==="vertical"?l.style.width="":l.style.height=""}),a.emit("changeDirection"),n&&a.update()),a}changeLanguageDirection(t){const n=this;n.rtl&&t==="rtl"||!n.rtl&&t==="ltr"||(n.rtl=t==="rtl",n.rtlTranslate=n.params.direction==="horizontal"&&n.rtl,n.rtl?(n.el.classList.add(`${n.params.containerModifierClass}rtl`),n.el.dir="rtl"):(n.el.classList.remove(`${n.params.containerModifierClass}rtl`),n.el.dir="ltr"),n.update())}mount(t){const n=this;if(n.mounted)return!0;let a=t||n.params.el;if(typeof a=="string"&&(a=document.querySelector(a)),!a)return!1;a.swiper=n,a.parentNode&&a.parentNode.host&&a.parentNode.host.nodeName===n.params.swiperElementNodeName.toUpperCase()&&(n.isElement=!0);const s=()=>`.${(n.params.wrapperClass||"").trim().split(" ").join(".")}`;let u=a&&a.shadowRoot&&a.shadowRoot.querySelector?a.shadowRoot.querySelector(s()):Fi(a,s())[0];return!u&&n.params.createElements&&(u=nd("div",n.params.wrapperClass),a.append(u),Fi(a,`.${n.params.slideClass}`).forEach(f=>{u.append(f)})),Object.assign(n,{el:a,wrapperEl:u,slidesEl:n.isElement&&!a.parentNode.host.slideSlots?a.parentNode.host:u,hostEl:n.isElement?a.parentNode.host:a,mounted:!0,rtl:a.dir.toLowerCase()==="rtl"||Ca(a,"direction")==="rtl",rtlTranslate:n.params.direction==="horizontal"&&(a.dir.toLowerCase()==="rtl"||Ca(a,"direction")==="rtl"),wrongRTL:Ca(u,"display")==="-webkit-box"}),!0}init(t){const n=this;if(n.initialized||n.mount(t)===!1)return n;n.emit("beforeInit"),n.params.breakpoints&&n.setBreakpoint(),n.addClasses(),n.updateSize(),n.updateSlides(),n.params.watchOverflow&&n.checkOverflow(),n.params.grabCursor&&n.enabled&&n.setGrabCursor(),n.params.loop&&n.virtual&&n.params.virtual.enabled?n.slideTo(n.params.initialSlide+n.virtual.slidesBefore,0,n.params.runCallbacksOnInit,!1,!0):n.slideTo(n.params.initialSlide,0,n.params.runCallbacksOnInit,!1,!0),n.params.loop&&n.loopCreate(void 0,!0),n.attachEvents();const s=[...n.el.querySelectorAll('[loading="lazy"]')];return n.isElement&&s.push(...n.hostEl.querySelectorAll('[loading="lazy"]')),s.forEach(l=>{l.complete?Ru(n,l):l.addEventListener("load",u=>{Ru(n,u.target)})}),qm(n),n.initialized=!0,qm(n),n.emit("init"),n.emit("afterInit"),n}destroy(t=!0,n=!0){const a=this,{params:s,el:l,wrapperEl:u,slides:f}=a;return typeof a.params>"u"||a.destroyed||(a.emit("beforeDestroy"),a.initialized=!1,a.detachEvents(),s.loop&&a.loopDestroy(),n&&(a.removeClasses(),l&&typeof l!="string"&&l.removeAttribute("style"),u&&u.removeAttribute("style"),f&&f.length&&f.forEach(d=>{d.classList.remove(s.slideVisibleClass,s.slideFullyVisibleClass,s.slideActiveClass,s.slideNextClass,s.slidePrevClass),d.removeAttribute("style"),d.removeAttribute("data-swiper-slide-index")})),a.emit("destroy"),Object.keys(a.eventsListeners).forEach(d=>{a.off(d)}),t!==!1&&(a.el&&typeof a.el!="string"&&(a.el.swiper=null),A_(a)),a.destroyed=!0),null}static extendDefaults(t){vn(qp,t)}static get extendedDefaults(){return qp}static get defaults(){return Gm}static installModule(t){Hi.prototype.__modules__||(Hi.prototype.__modules__=[]);const n=Hi.prototype.__modules__;typeof t=="function"&&n.indexOf(t)<0&&n.push(t)}static use(t){return Array.isArray(t)?(t.forEach(n=>Hi.installModule(n)),Hi):(Hi.installModule(t),Hi)}};Object.keys(Fp).forEach(e=>{Object.keys(Fp[e]).forEach(t=>{l0.prototype[t]=Fp[e][t]})});l0.use([B_,I_]);const jw=["eventsPrefix","injectStyles","injectStylesUrls","modules","init","_direction","oneWayMovement","swiperElementNodeName","touchEventsTarget","initialSlide","_speed","cssMode","updateOnWindowResize","resizeObserver","nested","focusableElements","_enabled","_width","_height","preventInteractionOnTransition","userAgent","url","_edgeSwipeDetection","_edgeSwipeThreshold","_freeMode","_autoHeight","setWrapperSize","virtualTranslate","_effect","breakpoints","breakpointsBase","_spaceBetween","_slidesPerView","maxBackfaceHiddenSlides","_grid","_slidesPerGroup","_slidesPerGroupSkip","_slidesPerGroupAuto","_centeredSlides","_centeredSlidesBounds","_slidesOffsetBefore","_slidesOffsetAfter","normalizeSlideIndex","_centerInsufficientSlides","_snapToSlideEdge","_watchOverflow","roundLengths","touchRatio","touchAngle","simulateTouch","_shortSwipes","_longSwipes","longSwipesRatio","longSwipesMs","_followFinger","allowTouchMove","_threshold","touchMoveStopPropagation","touchStartPreventDefault","touchStartForcePreventDefault","touchReleaseOnEdges","uniqueNavElements","_resistance","_resistanceRatio","_watchSlidesProgress","_grabCursor","preventClicks","preventClicksPropagation","_slideToClickedSlide","_loop","loopAdditionalSlides","loopAddBlankSlides","loopPreventsSliding","_rewind","_allowSlidePrev","_allowSlideNext","_swipeHandler","_noSwiping","noSwipingClass","noSwipingSelector","passiveListeners","containerModifierClass","slideClass","slideActiveClass","slideVisibleClass","slideFullyVisibleClass","slideNextClass","slidePrevClass","slideBlankClass","wrapperClass","lazyPreloaderClass","lazyPreloadPrevNext","runCallbacksOnInit","observer","observeParents","observeSlideChildren","a11y","_autoplay","_controller","coverflowEffect","cubeEffect","fadeEffect","flipEffect","creativeEffect","cardsEffect","hashNavigation","history","keyboard","mousewheel","_navigation","_pagination","parallax","_scrollbar","_thumbs","virtual","zoom","control"];function gr(e){return typeof e=="object"&&e!==null&&e.constructor&&Object.prototype.toString.call(e).slice(8,-1)==="Object"&&!e.__swiper__}function ws(e,t){const n=["__proto__","constructor","prototype"];Object.keys(t).filter(a=>n.indexOf(a)<0).forEach(a=>{typeof e[a]>"u"?e[a]=t[a]:gr(t[a])&&gr(e[a])&&Object.keys(t[a]).length>0?t[a].__swiper__?e[a]=t[a]:ws(e[a],t[a]):e[a]=t[a]})}function Ow(e={}){return e.navigation&&typeof e.navigation.nextEl>"u"&&typeof e.navigation.prevEl>"u"}function zw(e={}){return e.pagination&&typeof e.pagination.el>"u"}function Rw(e={}){return e.scrollbar&&typeof e.scrollbar.el>"u"}function Lw(e=""){const t=e.split(" ").map(a=>a.trim()).filter(a=>!!a),n=[];return t.forEach(a=>{n.indexOf(a)<0&&n.push(a)}),n.join(" ")}function qB(e=""){return e?e.includes("swiper-wrapper")?e:`swiper-wrapper ${e}`:"swiper-wrapper"}function GB({swiper:e,slides:t,passedParams:n,changedParams:a,nextEl:s,prevEl:l,scrollbarEl:u,paginationEl:f}){const d=a.filter(R=>R!=="children"&&R!=="direction"&&R!=="wrapperClass"),{params:h,pagination:m,navigation:g,scrollbar:v,virtual:x,thumbs:w}=e;let k,T,C,A,j,D,O,P;a.includes("thumbs")&&n.thumbs&&n.thumbs.swiper&&!n.thumbs.swiper.destroyed&&h.thumbs&&(!h.thumbs.swiper||h.thumbs.swiper.destroyed)&&(k=!0),a.includes("controller")&&n.controller&&n.controller.control&&h.controller&&!h.controller.control&&(T=!0),a.includes("pagination")&&n.pagination&&(n.pagination.el||f)&&(h.pagination||h.pagination===!1)&&m&&!m.el&&(C=!0),a.includes("scrollbar")&&n.scrollbar&&(n.scrollbar.el||u)&&(h.scrollbar||h.scrollbar===!1)&&v&&!v.el&&(A=!0),a.includes("navigation")&&n.navigation&&(n.navigation.prevEl||l)&&(n.navigation.nextEl||s)&&(h.navigation||h.navigation===!1)&&g&&!g.prevEl&&!g.nextEl&&(j=!0);const N=R=>{e[R]&&(e[R].destroy(),R==="navigation"?(e.isElement&&(e[R].prevEl.remove(),e[R].nextEl.remove()),h[R].prevEl=void 0,h[R].nextEl=void 0,e[R].prevEl=void 0,e[R].nextEl=void 0):(e.isElement&&e[R].el.remove(),h[R].el=void 0,e[R].el=void 0))};a.includes("loop")&&e.isElement&&(h.loop&&!n.loop?D=!0:!h.loop&&n.loop?O=!0:P=!0),d.forEach(R=>{if(gr(h[R])&&gr(n[R]))Object.assign(h[R],n[R]),(R==="navigation"||R==="pagination"||R==="scrollbar")&&"enabled"in n[R]&&!n[R].enabled&&N(R);else{const G=n[R];(G===!0||G===!1)&&(R==="navigation"||R==="pagination"||R==="scrollbar")?G===!1&&N(R):h[R]=n[R]}}),d.includes("controller")&&!T&&e.controller&&e.controller.control&&h.controller&&h.controller.control&&(e.controller.control=h.controller.control),a.includes("children")&&t&&x&&h.virtual.enabled?(x.slides=t,x.update(!0)):a.includes("virtual")&&x&&h.virtual.enabled&&(t&&(x.slides=t),x.update(!0)),a.includes("children")&&t&&h.loop&&(P=!0),k&&w.init()&&w.update(!0),T&&(e.controller.control=h.controller.control),C&&(e.isElement&&(!f||typeof f=="string")&&(f=document.createElement("div"),f.classList.add("swiper-pagination"),f.part.add("pagination"),e.el.appendChild(f)),f&&(h.pagination.el=f),m.init(),m.render(),m.update()),A&&(e.isElement&&(!u||typeof u=="string")&&(u=document.createElement("div"),u.classList.add("swiper-scrollbar"),u.part.add("scrollbar"),e.el.appendChild(u)),u&&(h.scrollbar.el=u),v.init(),v.updateSize(),v.setTranslate()),j&&(e.isElement&&((!s||typeof s=="string")&&(s=document.createElement("div"),s.classList.add("swiper-button-next"),Fm(s,e.navigation.arrowSvg),s.part.add("button-next"),e.el.appendChild(s)),(!l||typeof l=="string")&&(l=document.createElement("div"),l.classList.add("swiper-button-prev"),Fm(l,e.navigation.arrowSvg),l.part.add("button-prev"),e.el.appendChild(l))),s&&(h.navigation.nextEl=s),l&&(h.navigation.prevEl=l),g.init(),g.update()),a.includes("allowSlideNext")&&(e.allowSlideNext=n.allowSlideNext),a.includes("allowSlidePrev")&&(e.allowSlidePrev=n.allowSlidePrev),a.includes("direction")&&e.changeDirection(n.direction,!1),(D||P)&&e.loopDestroy(),(O||P)&&e.loopCreate(),e.update()}function WB(e={},t=!0){const n={on:{}},a={},s={};ws(n,Gm),n._emitClasses=!0,n.init=!1;const l={},u=jw.map(d=>d.replace(/_/,"")),f=Object.assign({},e);return Object.keys(f).forEach(d=>{typeof e[d]>"u"||(u.indexOf(d)>=0?gr(e[d])?(n[d]={},s[d]={},ws(n[d],e[d]),ws(s[d],e[d])):(n[d]=e[d],s[d]=e[d]):d.search(/on[A-Z]/)===0&&typeof e[d]=="function"?t?a[`${d[2].toLowerCase()}${d.substr(3)}`]=e[d]:n.on[`${d[2].toLowerCase()}${d.substr(3)}`]=e[d]:l[d]=e[d])}),["navigation","pagination","scrollbar"].forEach(d=>{n[d]===!0&&(n[d]={}),n[d]===!1&&delete n[d]}),{params:n,passedParams:s,rest:l,events:a}}function KB({el:e,nextEl:t,prevEl:n,paginationEl:a,scrollbarEl:s,swiper:l},u){Ow(u)&&t&&n&&(l.params.navigation.nextEl=t,l.originalParams.navigation.nextEl=t,l.params.navigation.prevEl=n,l.originalParams.navigation.prevEl=n),zw(u)&&a&&(l.params.pagination.el=a,l.originalParams.pagination.el=a),Rw(u)&&s&&(l.params.scrollbar.el=s,l.originalParams.scrollbar.el=s),l.init(e)}function YB(e,t,n,a,s){const l=[];if(!t)return l;const u=d=>{l.indexOf(d)<0&&l.push(d)};if(n&&a){const d=a.map(s),h=n.map(s);d.join("")!==h.join("")&&u("children"),a.length!==n.length&&u("children")}return jw.filter(d=>d[0]==="_").map(d=>d.replace(/_/,"")).forEach(d=>{if(d in e&&d in t)if(gr(e[d])&&gr(t[d])){const h=Object.keys(e[d]),m=Object.keys(t[d]);h.length!==m.length?u(d):(h.forEach(g=>{e[d][g]!==t[d][g]&&u(d)}),m.forEach(g=>{e[d][g]!==t[d][g]&&u(d)}))}else e[d]!==t[d]&&u(d)}),l}const XB=e=>{!e||e.destroyed||!e.params.virtual||e.params.virtual&&!e.params.virtual.enabled||(e.updateSlides(),e.updateProgress(),e.updateSlidesClasses(),e.emit("_virtualUpdated"),e.parallax&&e.params.parallax&&e.params.parallax.enabled&&e.parallax.setTranslate())};function id(){return id=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},id.apply(this,arguments)}function Dw(e){return e.type&&e.type.displayName&&e.type.displayName.includes("SwiperSlide")}function Nw(e){const t=[];return Ne.Children.toArray(e).forEach(n=>{Dw(n)?t.push(n):n.props&&n.props.children&&Nw(n.props.children).forEach(a=>t.push(a))}),t}function ZB(e){const t=[],n={"container-start":[],"container-end":[],"wrapper-start":[],"wrapper-end":[]};return Ne.Children.toArray(e).forEach(a=>{if(Dw(a))t.push(a);else if(a.props&&a.props.slot&&n[a.props.slot])n[a.props.slot].push(a);else if(a.props&&a.props.children){const s=Nw(a.props.children);s.length>0?s.forEach(l=>t.push(l)):n["container-end"].push(a)}else n["container-end"].push(a)}),{slides:t,slots:n}}function QB(e,t,n){if(!n)return null;const a=m=>{let g=m;return m<0?g=t.length+m:g>=t.length&&(g=g-t.length),g},s=e.isHorizontal()?{[e.rtlTranslate?"right":"left"]:`${n.offset}px`}:{top:`${n.offset}px`},{from:l,to:u}=n,f=e.params.loop?-t.length:0,d=e.params.loop?t.length*2:t.length,h=[];for(let m=f;m<d;m+=1)m>=l&&m<=u&&h.push(t[a(m)]);return h.map((m,g)=>Ne.cloneElement(m,{swiper:e,style:s,key:m.props.virtualIndex||m.key||`slide-${g}`}))}function ul(e,t){return typeof window>"u"?E.useEffect(e,t):E.useLayoutEffect(e,t)}const C4=E.createContext(null),JB=E.createContext(null),c0=E.forwardRef(({className:e,tag:t="div",wrapperTag:n="div",children:a,onSwiper:s,...l}={},u)=>{let f=!1;const[d,h]=E.useState("swiper"),[m,g]=E.useState(null),[v,x]=E.useState(!1),w=E.useRef(!1),k=E.useRef(null),T=E.useRef(null),C=E.useRef(null),A=E.useRef(null),j=E.useRef(null),D=E.useRef(null),O=E.useRef(null),P=E.useRef(null),{params:N,passedParams:R,rest:G,events:F}=WB(l),{slides:$,slots:Z}=ZB(a),ee=()=>{x(!v)};Object.assign(N.on,{_containerClasses(B,te){h(te)}});const H=()=>{Object.assign(N.on,F),f=!0;const B={...N};if(delete B.wrapperClass,T.current=new l0(B),T.current.virtual&&T.current.params.virtual.enabled){T.current.virtual.slides=$;const te={cache:!1,slides:$,renderExternal:g,renderExternalUpdate:!1};ws(T.current.params.virtual,te),ws(T.current.originalParams.virtual,te)}};k.current||H(),T.current&&T.current.on("_beforeBreakpoint",ee);const J=()=>{f||!F||!T.current||Object.keys(F).forEach(B=>{T.current.on(B,F[B])})},z=()=>{!F||!T.current||Object.keys(F).forEach(B=>{T.current.off(B,F[B])})};E.useEffect(()=>()=>{T.current&&T.current.off("_beforeBreakpoint",ee)}),E.useEffect(()=>{!w.current&&T.current&&(T.current.emitSlidesClasses(),w.current=!0)}),ul(()=>{if(u&&(u.current=k.current),!!k.current)return T.current.destroyed&&H(),KB({el:k.current,nextEl:j.current,prevEl:D.current,paginationEl:O.current,scrollbarEl:P.current,swiper:T.current},N),s&&!T.current.destroyed&&s(T.current),()=>{T.current&&!T.current.destroyed&&T.current.destroy(!0,!1)}},[]),ul(()=>{J();const B=YB(R,C.current,$,A.current,te=>te.key);return C.current=R,A.current=$,B.length&&T.current&&!T.current.destroyed&&GB({swiper:T.current,slides:$,passedParams:R,changedParams:B,nextEl:j.current,prevEl:D.current,scrollbarEl:P.current,paginationEl:O.current}),()=>{z()}}),ul(()=>{XB(T.current)},[m]);function _(){return N.virtual?QB(T.current,$,m):$.map((B,te)=>Ne.cloneElement(B,{swiper:T.current,swiperSlideIndex:te}))}return Ne.createElement(t,id({ref:k,className:Lw(`${d}${e?` ${e}`:""}`)},G),Ne.createElement(JB.Provider,{value:T.current},Z["container-start"],Ne.createElement(n,{className:qB(N.wrapperClass)},Z["wrapper-start"],_(),Z["wrapper-end"]),Ow(N)&&Ne.createElement(Ne.Fragment,null,Ne.createElement("div",{ref:D,className:"swiper-button-prev"}),Ne.createElement("div",{ref:j,className:"swiper-button-next"})),Rw(N)&&Ne.createElement("div",{ref:P,className:"swiper-scrollbar"}),zw(N)&&Ne.createElement("div",{ref:O,className:"swiper-pagination"}),Z["container-end"]))});c0.displayName="Swiper";const u0=E.forwardRef(({tag:e="div",children:t,className:n="",swiper:a,zoom:s,lazy:l,virtualIndex:u,swiperSlideIndex:f,...d}={},h)=>{const m=E.useRef(null),[g,v]=E.useState("swiper-slide"),[x,w]=E.useState(!1);function k(j,D,O){D===m.current&&v(O)}ul(()=>{if(typeof f<"u"&&(m.current.swiperSlideIndex=f),h&&(h.current=m.current),!(!m.current||!a)){if(a.destroyed){g!=="swiper-slide"&&v("swiper-slide");return}return a.on("_slideClass",k),()=>{a&&a.off("_slideClass",k)}}}),ul(()=>{a&&m.current&&!a.destroyed&&v(a.getSlideClasses(m.current))},[a]);const T={isActive:g.indexOf("swiper-slide-active")>=0,isVisible:g.indexOf("swiper-slide-visible")>=0,isPrev:g.indexOf("swiper-slide-prev")>=0,isNext:g.indexOf("swiper-slide-next")>=0},C=()=>typeof t=="function"?t(T):t,A=()=>{w(!0)};return Ne.createElement(e,id({ref:m,className:Lw(`${g}${n?` ${n}`:""}`),"data-swiper-slide-index":u,onLoad:A},d),s&&Ne.createElement(C4.Provider,{value:T},Ne.createElement("div",{className:"swiper-zoom-container","data-swiper-zoom":typeof s=="number"?s:void 0},C(),l&&!x&&Ne.createElement("div",{className:"swiper-lazy-preloader",ref:j=>{j&&(j.lazyPreloaderManaged=!0)}}))),!s&&Ne.createElement(C4.Provider,{value:T},C(),l&&!x&&Ne.createElement("div",{className:"swiper-lazy-preloader",ref:j=>{j&&(j.lazyPreloaderManaged=!0)}})))});u0.displayName="SwiperSlide";function Vw({swiper:e,extendParams:t,on:n,emit:a}){const s=un(),l=Ft();e.keyboard={enabled:!1},t({keyboard:{enabled:!1,onlyInViewport:!0,pageUpDown:!0,speed:void 0}});function u(h){if(!e.enabled)return;const{rtlTranslate:m}=e;let g=h;g.originalEvent&&(g=g.originalEvent);const v=g.keyCode||g.charCode,x=e.params.keyboard.pageUpDown,w=x&&v===33,k=x&&v===34,T=v===37,C=v===39,A=v===38,j=v===40;if(!e.allowSlideNext&&(e.isHorizontal()&&C||e.isVertical()&&j||k)||!e.allowSlidePrev&&(e.isHorizontal()&&T||e.isVertical()&&A||w))return!1;if(g.shiftKey||g.altKey||g.ctrlKey||g.metaKey||s.activeElement&&(s.activeElement.isContentEditable||s.activeElement.nodeName&&(s.activeElement.nodeName.toLowerCase()==="input"||s.activeElement.nodeName.toLowerCase()==="textarea")))return;if(e.params.keyboard.onlyInViewport&&(w||k||T||C||A||j)){let O=!1;if(Um(e.el,`.${e.params.slideClass}, swiper-slide`).length>0&&Um(e.el,`.${e.params.slideActiveClass}`).length===0)return;const P=e.el,N=P.clientWidth,R=P.clientHeight,G=l.innerWidth,F=l.innerHeight,$=R_(P);m&&($.left-=P.scrollLeft);const Z=[[$.left,$.top],[$.left+N,$.top],[$.left,$.top+R],[$.left+N,$.top+R]];for(let ee=0;ee<Z.length;ee+=1){const H=Z[ee];if(H[0]>=0&&H[0]<=G&&H[1]>=0&&H[1]<=F){if(H[0]===0&&H[1]===0)continue;O=!0}}if(!O)return}const D=e.params.keyboard.speed;e.isHorizontal()?((w||k||T||C)&&(g.preventDefault?g.preventDefault():g.returnValue=!1),((k||C)&&!m||(w||T)&&m)&&e.slideNext(D),((w||T)&&!m||(k||C)&&m)&&e.slidePrev(D)):((w||k||A||j)&&(g.preventDefault?g.preventDefault():g.returnValue=!1),(k||j)&&e.slideNext(D),(w||A)&&e.slidePrev(D)),a("keyPress",v)}function f(){e.keyboard.enabled||(s.addEventListener("keydown",u),e.keyboard.enabled=!0)}function d(){e.keyboard.enabled&&(s.removeEventListener("keydown",u),e.keyboard.enabled=!1)}n("init",()=>{e.params.keyboard.enabled&&f()}),n("destroy",()=>{e.keyboard.enabled&&d()}),Object.assign(e.keyboard,{enable:f,disable:d})}function Gp(e=""){return`.${e.trim().replace(/([\.:!+\/()[\]#>~*^$|=,'"@{}\\])/g,"\\$1").replace(/ /g,".")}`}function Pw({swiper:e,extendParams:t,on:n}){t({a11y:{enabled:!0,notificationClass:"swiper-notification",prevSlideMessage:"Previous slide",nextSlideMessage:"Next slide",firstSlideMessage:"This is the first slide",lastSlideMessage:"This is the last slide",paginationBulletMessage:"Go to slide {{index}}",slideLabelMessage:"{{index}} / {{slidesLength}}",containerMessage:null,containerRoleDescriptionMessage:null,containerRole:null,itemRoleDescriptionMessage:null,slideRole:"group",id:null,scrollOnFocus:!0,wrapperLiveRegion:!0}}),e.a11y={clicked:!1};let a=null,s,l,u=new Date().getTime();function f(z){const _=a;_.length!==0&&Fm(_,z)}function d(z=16){const _=()=>Math.round(16*Math.random()).toString(16);return"x".repeat(z).replace(/x/g,_)}function h(z){z=Nt(z),z.forEach(_=>{_.setAttribute("tabIndex","0")})}function m(z){z=Nt(z),z.forEach(_=>{_.setAttribute("tabIndex","-1")})}function g(z,_){z=Nt(z),z.forEach(B=>{B.setAttribute("role",_)})}function v(z,_){z=Nt(z),z.forEach(B=>{B.setAttribute("aria-roledescription",_)})}function x(z,_){z=Nt(z),z.forEach(B=>{B.setAttribute("aria-controls",_)})}function w(z,_){z=Nt(z),z.forEach(B=>{B.setAttribute("aria-label",_)})}function k(z,_){z=Nt(z),z.forEach(B=>{B.setAttribute("id",_)})}function T(z,_){z=Nt(z),z.forEach(B=>{B.setAttribute("aria-live",_)})}function C(z){z=Nt(z),z.forEach(_=>{_.setAttribute("aria-disabled",!0)})}function A(z){z=Nt(z),z.forEach(_=>{_.setAttribute("aria-disabled",!1)})}function j(z){if(z.keyCode!==13&&z.keyCode!==32)return;const _=e.params.a11y,B=z.target;if(!(e.pagination&&e.pagination.el&&(B===e.pagination.el||e.pagination.el.contains(z.target))&&!z.target.matches(Gp(e.params.pagination.bulletClass)))){if(e.navigation&&e.navigation.prevEl&&e.navigation.nextEl){const te=Nt(e.navigation.prevEl);Nt(e.navigation.nextEl).includes(B)&&(e.isEnd&&!e.params.loop||e.slideNext(),e.isEnd?f(_.lastSlideMessage):f(_.nextSlideMessage)),te.includes(B)&&(e.isBeginning&&!e.params.loop||e.slidePrev(),e.isBeginning?f(_.firstSlideMessage):f(_.prevSlideMessage))}e.pagination&&B.matches(Gp(e.params.pagination.bulletClass))&&B.click()}}function D(){if(e.params.loop||e.params.rewind||!e.navigation)return;const{nextEl:z,prevEl:_}=e.navigation;_&&(e.isBeginning?(C(_),m(_)):(A(_),h(_))),z&&(e.isEnd?(C(z),m(z)):(A(z),h(z)))}function O(){return e.pagination&&e.pagination.bullets&&e.pagination.bullets.length}function P(){return O()&&e.params.pagination.clickable}function N(){const z=e.params.a11y;O()&&e.pagination.bullets.forEach(_=>{e.params.pagination.clickable&&(h(_),e.params.pagination.renderBullet||(g(_,"button"),w(_,z.paginationBulletMessage.replace(/\{\{index\}\}/,Hm(_)+1)))),_.matches(Gp(e.params.pagination.bulletActiveClass))?_.setAttribute("aria-current","true"):_.removeAttribute("aria-current")})}const R=(z,_,B)=>{h(z),z.tagName!=="BUTTON"&&(g(z,"button"),z.addEventListener("keydown",j)),w(z,B),x(z,_)},G=z=>{l&&l!==z.target&&!l.contains(z.target)&&(s=!0),e.a11y.clicked=!0},F=()=>{s=!1,requestAnimationFrame(()=>{requestAnimationFrame(()=>{e.destroyed||(e.a11y.clicked=!1)})})},$=z=>{u=new Date().getTime()},Z=z=>{if(e.a11y.clicked||!e.params.a11y.scrollOnFocus||new Date().getTime()-u<100)return;const _=z.target.closest(`.${e.params.slideClass}, swiper-slide`);if(!_||!e.slides.includes(_))return;l=_;const B=e.virtual&&e.params.virtual.enabled,te=(B?parseInt(_.getAttribute("data-swiper-slide-index"),10):e.slides.indexOf(_))===e.activeIndex,L=e.params.watchSlidesProgress&&e.visibleSlides&&e.visibleSlides.includes(_);te||L||z.sourceCapabilities&&z.sourceCapabilities.firesTouchEvents||(e.isHorizontal()?e.el.scrollLeft=0:e.el.scrollTop=0,requestAnimationFrame(()=>{s||(e.params.loop?e.slideToLoop(e.getSlideIndexWhenGrid(parseInt(_.getAttribute("data-swiper-slide-index"))),0):B?e.slideTo(e.getSlideIndexWhenGrid(parseInt(_.getAttribute("data-swiper-slide-index"),10)),0):e.slideTo(e.getSlideIndexWhenGrid(e.slides.indexOf(_)),0),s=!1)}))},ee=()=>{const z=e.params.a11y;z.itemRoleDescriptionMessage&&v(e.slides,z.itemRoleDescriptionMessage),z.slideRole&&g(e.slides,z.slideRole);const _=e.slides.length;z.slideLabelMessage&&e.slides.forEach((B,te)=>{const L=e.params.loop?parseInt(B.getAttribute("data-swiper-slide-index"),10):te,X=z.slideLabelMessage.replace(/\{\{index\}\}/,L+1).replace(/\{\{slidesLength\}\}/,_);w(B,X)})},H=()=>{const z=e.params.a11y;e.el.append(a);const _=e.el;z.containerRoleDescriptionMessage&&v(_,z.containerRoleDescriptionMessage),z.containerMessage&&w(_,z.containerMessage),z.containerRole&&g(_,z.containerRole);const B=e.wrapperEl,te=z.id||B.getAttribute("id")||`swiper-wrapper-${d(16)}`;if(k(B,te),z.wrapperLiveRegion){const re=e.params.autoplay&&e.params.autoplay.enabled?"off":"polite";T(B,re)}ee();let{nextEl:L,prevEl:X}=e.navigation?e.navigation:{};L=Nt(L),X=Nt(X),L&&L.forEach(re=>R(re,te,z.nextSlideMessage)),X&&X.forEach(re=>R(re,te,z.prevSlideMessage)),P()&&Nt(e.pagination.el).forEach(le=>{le.addEventListener("keydown",j)}),un().addEventListener("visibilitychange",$),e.el.addEventListener("focus",Z,!0),e.el.addEventListener("pointerdown",G,!0),e.el.addEventListener("pointerup",F,!0)};function J(){a&&a.remove();let{nextEl:z,prevEl:_}=e.navigation?e.navigation:{};z=Nt(z),_=Nt(_),z&&z.forEach(te=>te.removeEventListener("keydown",j)),_&&_.forEach(te=>te.removeEventListener("keydown",j)),P()&&Nt(e.pagination.el).forEach(L=>{L.removeEventListener("keydown",j)}),un().removeEventListener("visibilitychange",$),e.el&&typeof e.el!="string"&&(e.el.removeEventListener("focus",Z,!0),e.el.removeEventListener("pointerdown",G,!0),e.el.removeEventListener("pointerup",F,!0))}n("beforeInit",()=>{a=nd("span",e.params.a11y.notificationClass),a.setAttribute("aria-live","assertive"),a.setAttribute("aria-atomic","true")}),n("afterInit",()=>{e.params.a11y.enabled&&H()}),n("slidesLengthChange snapGridLengthChange slidesGridLengthChange",()=>{e.params.a11y.enabled&&ee()}),n("fromEdge toEdge afterInit lock unlock",()=>{e.params.a11y.enabled&&D()}),n("paginationUpdate",()=>{e.params.a11y.enabled&&N()}),n("destroy",()=>{e.params.a11y.enabled&&J()})}function _w({swiper:e,extendParams:t,on:n,emit:a,params:s}){e.autoplay={running:!1,paused:!1,timeLeft:0},t({autoplay:{enabled:!1,delay:3e3,waitForTransition:!0,disableOnInteraction:!1,stopOnLastSlide:!1,reverseDirection:!1,pauseOnMouseEnter:!1}});let l,u,f=s&&s.autoplay?s.autoplay.delay:3e3,d=s&&s.autoplay?s.autoplay.delay:3e3,h,m=new Date().getTime(),g,v,x,w,k,T;function C(_){!e||e.destroyed||!e.wrapperEl||_.target===e.wrapperEl&&(e.wrapperEl.removeEventListener("transitionend",C),!(T||_.detail&&_.detail.bySwiperTouchMove)&&G())}const A=()=>{if(e.destroyed||!e.autoplay.running)return;e.autoplay.paused?g=!0:g&&(d=h,g=!1);const _=e.autoplay.paused?h:m+d-new Date().getTime();e.autoplay.timeLeft=_,a("autoplayTimeLeft",_,_/f),u=requestAnimationFrame(()=>{A()})},j=()=>{let _;return e.virtual&&e.params.virtual.enabled?_=e.slides.find(te=>te.classList.contains("swiper-slide-active")):_=e.slides[e.activeIndex],_?parseInt(_.getAttribute("data-swiper-autoplay"),10):void 0},D=()=>{let _=e.params.autoplay.delay;const B=j();return!Number.isNaN(B)&&B>0&&(_=B),_},O=_=>{if(e.destroyed||!e.autoplay.running)return;cancelAnimationFrame(u),A();let B=_;typeof B>"u"&&(B=D(),f=B,d=B),h=B;const te=e.params.speed,L=()=>{!e||e.destroyed||(e.params.autoplay.reverseDirection?!e.isBeginning||e.params.loop||e.params.rewind?(e.slidePrev(te,!0,!0),a("autoplay")):e.params.autoplay.stopOnLastSlide||(e.slideTo(e.slides.length-1,te,!0,!0),a("autoplay")):!e.isEnd||e.params.loop||e.params.rewind?(e.slideNext(te,!0,!0),a("autoplay")):e.params.autoplay.stopOnLastSlide||(e.slideTo(0,te,!0,!0),a("autoplay")),e.params.cssMode&&(m=new Date().getTime(),requestAnimationFrame(()=>{O()})))};return B>0?(clearTimeout(l),l=setTimeout(()=>{L()},B)):requestAnimationFrame(()=>{L()}),B},P=()=>{m=new Date().getTime(),e.autoplay.running=!0,O(),a("autoplayStart")},N=()=>{e.autoplay.running=!1,clearTimeout(l),cancelAnimationFrame(u),a("autoplayStop")},R=(_,B)=>{if(e.destroyed||!e.autoplay.running)return;clearTimeout(l),_||(k=!0);const te=()=>{a("autoplayPause"),e.params.autoplay.waitForTransition?e.wrapperEl.addEventListener("transitionend",C):G()};if(e.autoplay.paused=!0,B){te();return}h=(h||e.params.autoplay.delay)-(new Date().getTime()-m),!(e.isEnd&&h<0&&!e.params.loop)&&(h<0&&(h=0),te())},G=()=>{e.isEnd&&h<0&&!e.params.loop||e.destroyed||!e.autoplay.running||(m=new Date().getTime(),k?(k=!1,O(h)):O(),e.autoplay.paused=!1,a("autoplayResume"))},F=()=>{if(e.destroyed||!e.autoplay.running)return;const _=un();_.visibilityState==="hidden"&&(k=!0,R(!0)),_.visibilityState==="visible"&&G()},$=_=>{_.pointerType==="mouse"&&(k=!0,T=!0,!(e.animating||e.autoplay.paused)&&R(!0))},Z=_=>{_.pointerType==="mouse"&&(T=!1,e.autoplay.paused&&G())},ee=()=>{e.params.autoplay.pauseOnMouseEnter&&(e.el.addEventListener("pointerenter",$),e.el.addEventListener("pointerleave",Z))},H=()=>{e.el&&typeof e.el!="string"&&(e.el.removeEventListener("pointerenter",$),e.el.removeEventListener("pointerleave",Z))},J=()=>{un().addEventListener("visibilitychange",F)},z=()=>{un().removeEventListener("visibilitychange",F)};n("init",()=>{e.params.autoplay.enabled&&(ee(),J(),P())}),n("destroy",()=>{H(),z(),e.autoplay.running&&N()}),n("_freeModeStaticRelease",()=>{(x||k)&&G()}),n("_freeModeNoMomentumRelease",()=>{e.params.autoplay.disableOnInteraction?N():R(!0,!0)}),n("beforeTransitionStart",(_,B,te)=>{e.destroyed||!e.autoplay.running||(te||!e.params.autoplay.disableOnInteraction?R(!0,!0):N())}),n("sliderFirstMove",()=>{if(!(e.destroyed||!e.autoplay.running)){if(e.params.autoplay.disableOnInteraction){N();return}v=!0,x=!1,k=!1,w=setTimeout(()=>{k=!0,x=!0,R(!0)},200)}}),n("touchEnd",()=>{if(!(e.destroyed||!e.autoplay.running||!v)){if(clearTimeout(w),clearTimeout(l),e.params.autoplay.disableOnInteraction){x=!1,v=!1;return}x&&e.params.cssMode&&G(),x=!1,v=!1}}),n("slideChange",()=>{e.destroyed||!e.autoplay.running||e.autoplay.paused&&(h=D(),f=D())}),Object.assign(e.autoplay,{start:P,stop:N,pause:R,resume:G})}function eI(e){const{effect:t,swiper:n,on:a,setTranslate:s,setTransition:l,overwriteParams:u,perspective:f,recreateShadows:d,getEffectParams:h}=e;a("beforeInit",()=>{if(n.params.effect!==t)return;n.classNames.push(`${n.params.containerModifierClass}${t}`),f&&f()&&n.classNames.push(`${n.params.containerModifierClass}3d`);const g=u?u():{};Object.assign(n.params,g),Object.assign(n.originalParams,g)}),a("setTranslate _virtualUpdated",()=>{n.params.effect===t&&s()}),a("setTransition",(g,v)=>{n.params.effect===t&&l(v)}),a("transitionEnd",()=>{if(n.params.effect===t&&d){if(!h||!h().slideShadows)return;n.slides.forEach(g=>{g.querySelectorAll(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").forEach(v=>v.remove())}),d()}});let m;a("virtualUpdate",()=>{n.params.effect===t&&(n.slides.length||(m=!0),requestAnimationFrame(()=>{m&&n.slides&&n.slides.length&&(s(),m=!1)}))})}function tI(e,t){const n=kw(t);return n!==t&&(n.style.backfaceVisibility="hidden",n.style["-webkit-backface-visibility"]="hidden"),n}function nI({swiper:e,duration:t,transformElements:n,allSlides:a}){const{activeIndex:s}=e;if(e.params.virtualTranslate&&t!==0){let l=!1,u;u=n,u.forEach(f=>{N_(f,()=>{if(l||!e||e.destroyed)return;l=!0,e.animating=!1;const d=new window.CustomEvent("transitionend",{bubbles:!0,cancelable:!0});e.wrapperEl.dispatchEvent(d)})})}}function iI({swiper:e,extendParams:t,on:n}){t({fadeEffect:{crossFade:!1}}),eI({effect:"fade",swiper:e,on:n,setTranslate:()=>{const{slides:l}=e,u=e.params.fadeEffect;for(let f=0;f<l.length;f+=1){const d=e.slides[f];let m=-d.swiperSlideOffset;e.params.virtualTranslate||(m-=e.translate);let g=0;e.isHorizontal()||(g=m,m=0);const v=e.params.fadeEffect.crossFade?Math.max(1-Math.abs(d.progress),0):1+Math.min(Math.max(d.progress,-1),0),x=tI(u,d);x.style.opacity=v,x.style.transform=`translate3d(${m}px, ${g}px, 0px)`}},setTransition:l=>{const u=e.slides.map(f=>kw(f));u.forEach(f=>{f.style.transitionDuration=`${l}ms`}),nI({swiper:e,duration:l,transformElements:u,allSlides:!0})},overwriteParams:()=>({slidesPerView:1,slidesPerGroup:1,watchSlidesProgress:!0,spaceBetween:0,virtualTranslate:!e.params.cssMode})})}const aI=K.div`
  display: grid;
  gap: 20px;
`,rI=K.div`
  display: grid;
  gap: 10px;
`,sI=K.h3`
  font-size: 18px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.88);
`,oI=K.div`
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
`,lI=K.div`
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
`,cI=K.article`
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
`,uI=K.div`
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
`,dI=K.div`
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
`,fI=K.div`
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
`,hI=K.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`,pI=K.div`
  margin-top: auto;
  display: grid;
  gap: 10px;
  max-width: 20ch;
  width: 100%;
`,mI=K.span`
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
`,gI=K.span`
  color: #ffdba2;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
`,bI=K.span`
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
`,yI=K.span`
  color: rgba(255, 255, 255, 0.86);
  font-size: 14px;
  line-height: 1.5;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.18);
  backface-visibility: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`,vI={0:{slidesPerView:1.08},560:{slidesPerView:1.35},768:{slidesPerView:2},1024:{slidesPerView:3},1440:{slidesPerView:3.45}},xI=e=>Math.max(1,...Object.values(e).map(({slidesPerView:t})=>Math.ceil(t))),wI=[{title:"Trusted Technologies",direction:"left",speed:68,autoplay:!0,items:[{label:"React",description:"UI",group:"Tech"},{label:"TypeScript",description:"Typing",group:"Tech"},{label:"SEO",description:"Visibility",group:"Growth"},{label:"Analytics",description:"Data",group:"Growth"},{label:"Automation",description:"Ops",group:"AI"}]}],SI=({backgroundImage:e})=>{const t=E.useRef(null),[n,a]=E.useState(!e);return E.useEffect(()=>{const s=t.current;if(!s||!e||n)return;if(!("IntersectionObserver"in window)){a(!0);return}const l=new IntersectionObserver(([u])=>{u.isIntersecting&&(a(!0),l.disconnect())},{rootMargin:"600px",threshold:0});return l.observe(s),()=>l.disconnect()},[e,n]),b.jsx(uI,{ref:t,className:"card-bg",$backgroundImage:n?e:void 0})},Bw=({rows:e=wI,variant:t="carousel"})=>{const n=(a,s)=>b.jsxs(cI,{children:[b.jsx(SI,{backgroundImage:a.backgroundImage}),b.jsx(dI,{className:"card-overlay"}),b.jsxs(fI,{className:"card-content",children:[b.jsxs(hI,{children:[a.icon?b.jsx(mI,{className:"badge-icon",style:{color:a.iconColor??"#fff",background:a.iconBg??"rgba(255,255,255,.18)"},children:a.icon}):null,a.group?b.jsx(gI,{children:a.group}):null]}),b.jsxs(pI,{children:[b.jsx(bI,{className:"badge-title",children:a.label}),a.description?b.jsx(yI,{className:"badge-desc",children:a.description}):null]})]})]},s);return b.jsx(aI,{children:e.map((a,s)=>{const l=Math.max((a.speed??60)*54,3200),u=a.autoplay??!0,f=a.transitionSpeed??1400,d=a.breakpoints??vI,h=xI(d),m=a.items.length>=h+1;return b.jsxs(rI,{children:[a.title?b.jsx(fe.div,{initial:{opacity:0,y:10},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.5},transition:{duration:.6,ease:Wi},children:b.jsx(sI,{children:a.title})}):null,t==="grid"?b.jsx(lI,{children:a.items.map((g,v)=>n(g,`${g.group??"group"}-${g.label}-${v}`))}):b.jsx(oI,{children:b.jsx(c0,{modules:[Pw,_w,Vw],className:"partners-swiper",spaceBetween:a.spaceBetween??16,speed:f,loop:m,watchSlidesProgress:!0,allowTouchMove:!0,grabCursor:!0,keyboard:{enabled:!0},autoplay:u?{delay:a.autoplayDelay??l,disableOnInteraction:!1,pauseOnMouseEnter:!0,reverseDirection:a.direction==="right"}:!1,breakpoints:d,children:a.items.map((g,v)=>b.jsx(u0,{children:n(g,`${g.group??"group"}-${g.label}-${v}-card`)},`${g.group??"group"}-${g.label}-${v}`))})})]},`${a.title??"row"}-${s}`)})})},kI="/assets/Gvcmlzyt.webp",EI="/assets/DMfOHcKA.webp",TI="/assets/DK63cVku.webp",AI="/assets/BckrnzvJ.webp",CI="/assets/PRNegZW8.webp",MI="/assets/BtzvXt_W.webp",jI="/assets/IjmtFTJl.webp",OI="/assets/BFmR8POY.webp",zI="/assets/BtUGNtmA.webp",RI="/assets/CK1iLHkd.webp",LI="/assets/Cr2Ks71z.webp",DI="/assets/IZ5Eu2dY.webp",NI=K.div`
  .marquee-wrap {
    margin-top: 10px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    overflow: hidden;
    background: rgba(255, 255, 255, 0.02);
  }
`,VI=()=>{const{t:e}=_t(),t=E.useMemo(()=>[{label:e("home.marquee.items.handwerk",{defaultValue:"Handwerk"}),icon:b.jsx(d3,{}),backgroundImage:MI},{label:e("home.marquee.items.praxen",{defaultValue:"Praxen"}),icon:b.jsx(f3,{}),backgroundImage:zI},{label:e("home.marquee.items.werkstaetten",{defaultValue:"Werkstätten"}),icon:b.jsx(h3,{}),backgroundImage:DI},{label:e("home.marquee.items.gastronomie",{defaultValue:"Gastronomie"}),icon:b.jsx(jO,{}),backgroundImage:CI},{label:e("home.marquee.items.beauty",{defaultValue:"Beauty"}),icon:b.jsx(AO,{}),backgroundImage:kI},{label:e("home.marquee.items.immobilien",{defaultValue:"Immobilien"}),icon:b.jsx(Wj,{}),backgroundImage:jI},{label:e("home.marquee.items.kanzlei",{defaultValue:"Kanzlei"}),icon:b.jsx(qj,{}),backgroundImage:OI},{label:e("home.marquee.items.fitness",{defaultValue:"Fitness"}),icon:b.jsx(aO,{}),backgroundImage:AI},{label:e("home.marquee.items.reinigung",{defaultValue:"Reinigung"}),icon:b.jsx(Gj,{}),backgroundImage:RI},{label:e("home.marquee.items.transport",{defaultValue:"Transport"}),icon:b.jsx(MO,{}),backgroundImage:LI},{label:e("home.marquee.items.coaching",{defaultValue:"Coaching"}),icon:b.jsx(Xj,{}),backgroundImage:TI},{label:e("home.marquee.items.bildung",{defaultValue:"Bildung"}),icon:b.jsx(dO,{}),backgroundImage:EI}],[e]),n=E.useMemo(()=>[{direction:"left",speed:52,items:t}],[t]);return b.jsx(NI,{children:b.jsxs(fe.section,{className:"section marquee-wrap","aria-label":e("home.marquee.aria",{defaultValue:"Branchen"}),initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.2},variants:ei,children:[b.jsxs("div",{className:"section-header",children:[b.jsx("h2",{children:e("home.marquee.title",{defaultValue:"Branchen, mit denen wir arbeiten"})}),b.jsx("p",{className:"section-description",children:e("home.marquee.desc",{defaultValue:"Wählen Sie eine Richtung und sehen Sie passende Stilbeispiele. So bauen wir schneller ein präzises Angebot für Ihr Unternehmen."})})]}),b.jsx(Bw,{rows:n})]})})},PI="/assets/BVvsiH6U.webp",_I="/assets/Co1-BqUJ.webp",BI="/assets/DSrWcEwi.webp",II="/assets/CFJ54SCL.webp",$I="/assets/DoeIru-7.webp",HI="/assets/B_VPuUne.webp",UI="/assets/BEncQ5df.webp",FI="/assets/j8BI9I9f.webp",qI="/assets/dAfSMHcX.webp",GI="/assets/BJp0QHqB.webp",WI="/assets/E4_FHMBf.webp",KI="/assets/DBP5FTkd.webp",YI="/assets/t1DMV2sG.webp",XI=()=>{const{t:e}=_t(),t=E.useMemo(()=>[{title:e("home.partnersTitle",{defaultValue:"Highlights, Zielgruppen und Leistungen"}),direction:"right",speed:68,autoplay:!0,autoplayDelay:2600,transitionSpeed:2400,spaceBetween:20,breakpoints:{0:{slidesPerView:1.05},768:{slidesPerView:2},1200:{slidesPerView:3},1536:{slidesPerView:4}},items:[{group:e("home.groups.highlights",{defaultValue:"Highlights"}),label:e("home.partners.fastLoad.title",{defaultValue:"Schnell geladen"}),description:e("home.partners.fastLoad.desc",{defaultValue:"Seite lädt in Sekunden"}),icon:b.jsx(l3,{}),iconColor:"#FFD25F",iconBg:"rgba(255,210,95,.2)",backgroundImage:FI},{group:e("home.groups.highlights",{defaultValue:"Highlights"}),label:e("home.partners.moreLeads.title",{defaultValue:"Mehr Anfragen"}),description:e("home.partners.moreLeads.desc",{defaultValue:"Mehr Kontakte über Formulare"}),icon:b.jsx(Zj,{}),iconColor:"#58D68D",iconBg:"rgba(88,214,141,.2)",backgroundImage:HI},{group:e("home.groups.highlights",{defaultValue:"Highlights"}),label:e("home.partners.clearPrices.title",{defaultValue:"Klare Preise"}),description:e("home.partners.clearPrices.desc",{defaultValue:"Du kennst Kosten im Voraus"}),icon:b.jsx(u3,{}),iconColor:"#5DADE2",iconBg:"rgba(93,173,226,.2)",backgroundImage:II},{group:e("home.groups.highlights",{defaultValue:"Highlights"}),label:e("home.partners.personalHelp.title",{defaultValue:"Persönliche Hilfe"}),description:e("home.partners.personalHelp.desc",{defaultValue:"Direkter Support ohne Warteschlange"}),icon:b.jsx(fO,{}),iconColor:"#F5B7B1",iconBg:"rgba(245,183,177,.2)",backgroundImage:UI},{group:e("home.groups.forWhom",{defaultValue:"Für wen"}),label:e("home.partners.handwerker.title",{defaultValue:"Handwerker"}),description:e("home.partners.handwerker.desc",{defaultValue:"Anfragen pro Stadt und Leistung"}),icon:b.jsx(d3,{}),iconColor:"#F8C471",iconBg:"rgba(248,196,113,.2)",backgroundImage:BI},{group:e("home.groups.forWhom",{defaultValue:"Für wen"}),label:e("home.partners.praxen.title",{defaultValue:"Praxen"}),description:e("home.partners.praxen.desc",{defaultValue:"Patienten finden schneller Termine"}),icon:b.jsx(f3,{}),iconColor:"#EC7063",iconBg:"rgba(236,112,99,.2)",backgroundImage:_I},{group:e("home.groups.forWhom",{defaultValue:"Für wen"}),label:e("home.partners.werkstaetten.title",{defaultValue:"Werkstätten"}),description:e("home.partners.werkstaetten.desc",{defaultValue:"Klare Service-Seiten mit Tracking"}),icon:b.jsx(h3,{}),iconColor:"#AF7AC5",iconBg:"rgba(175,122,197,.2)",backgroundImage:YI},{group:e("home.groups.forWhom",{defaultValue:"Für wen"}),label:e("home.partners.localServices.title",{defaultValue:"Lokale Services"}),description:e("home.partners.localServices.desc",{defaultValue:"Mehr Sichtbarkeit vor Ort"}),icon:b.jsx(xO,{}),iconColor:"#E74C3C",iconBg:"rgba(231,76,60,.2)",backgroundImage:$I},{group:e("home.groups.services",{defaultValue:"Leistungen"}),label:e("home.partners.websites.title",{defaultValue:"Websites"}),description:e("home.partners.websites.desc",{defaultValue:"Modern, schnell, mobil optimiert"}),icon:b.jsx(uO,{}),iconColor:"#48C9B0",iconBg:"rgba(72,201,176,.2)",backgroundImage:KI},{group:e("home.groups.services",{defaultValue:"Leistungen"}),label:e("home.partners.webApps.title",{defaultValue:"Web-Apps"}),description:e("home.partners.webApps.desc",{defaultValue:"Tools für Team und Kunden"}),icon:b.jsx(iO,{}),iconColor:"#85C1E9",iconBg:"rgba(133,193,233,.2)",backgroundImage:WI},{group:e("home.groups.services",{defaultValue:"Leistungen"}),label:e("home.partners.aiIntegration.title",{defaultValue:"AI Integration"}),description:e("home.partners.aiIntegration.desc",{defaultValue:"Chatbot für Fragen und Leads"}),icon:b.jsx(kO,{}),iconColor:"#F7DC6F",iconBg:"rgba(247,220,111,.2)",backgroundImage:PI},{group:e("home.groups.services",{defaultValue:"Leistungen"}),label:e("home.partners.socialMedia.title",{defaultValue:"Social Media"}),description:e("home.partners.socialMedia.desc",{defaultValue:"Website + Instagram/Meta verbunden"}),icon:b.jsx(TO,{}),iconColor:"#5DADE2",iconBg:"rgba(93,173,226,.2)",backgroundImage:GI},{group:e("home.groups.services",{defaultValue:"Leistungen"}),label:e("home.partners.socialAds.title",{defaultValue:"Social Ads"}),description:e("home.partners.socialAds.desc",{defaultValue:"Gezielte Werbung mit messbaren Ergebnissen"}),icon:b.jsx(Kj,{}),iconColor:"#F1948A",iconBg:"rgba(241,148,138,.2)",backgroundImage:qI}]}],[e]);return b.jsxs(fe.section,{className:"section",initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.2},variants:ei,children:[b.jsxs("div",{className:"section-header",children:[b.jsx("h2",{children:e("home.partnersSection.title",{defaultValue:"Vorteile und Einsatzbereiche"})}),b.jsx("p",{className:"section-description",children:e("home.partnersSection.desc",{defaultValue:"Welche Aufgaben wir abdecken und für welche lokalen Unternehmen wir am häufigsten Websites und Lead-Funnels umsetzen."})})]}),b.jsx(Bw,{rows:t,variant:"carousel"})]})},ZI=K.div`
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
`,QI=()=>{const{t:e}=_t(),[t,n]=E.useState(0),a=E.useRef(null),s=l=>{var u;(u=a.current)==null||u.slideTo(l)};return b.jsx(ZI,{children:b.jsxs(fe.section,{className:"section sticky-process",initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.18},variants:ei,children:[b.jsxs("div",{className:"section-header",children:[b.jsx("h2",{children:e("home.process.title",{defaultValue:"Wie wir arbeiten"})}),b.jsx("p",{className:"section-description",children:e("home.process.desc",{defaultValue:"Ein transparenter Prozess ohne unnötige Schritte: vom kurzen Briefing bis zu Launch und Optimierung mit klaren Deadlines."})})]}),b.jsxs("div",{className:"sticky-process-grid",children:[b.jsx(fe.div,{className:"sticky-steps",role:"tablist","aria-label":e("home.process.aria",{defaultValue:"Projektphasen"}),variants:$s,children:Dp.map((l,u)=>b.jsxs(fe.button,{className:`sticky-step ${t===u?"active":""}`,onClick:()=>s(u),type:"button",role:"tab","aria-selected":t===u,variants:Is,children:[b.jsx("span",{children:l.step}),b.jsx("p",{children:e(`home.process.steps.s${u+1}.title`,{defaultValue:["15-Minuten-Call","Prototyp in 48h","Entwicklung in 7-14 Tagen","Launch und Optimierung"][u]})})]},l.step))}),b.jsx(fe.article,{className:"sticky-process-card card",initial:{opacity:0,y:10,scale:.99},animate:{opacity:1,y:0,scale:1},transition:{duration:.32,ease:Wi},children:b.jsx(c0,{modules:[Vw,Pw,iI,_w],effect:"fade",fadeEffect:{crossFade:!0},slidesPerView:1,speed:420,keyboard:{enabled:!0},autoplay:{delay:5e3,disableOnInteraction:!1,pauseOnMouseEnter:!0},onSwiper:l=>{a.current=l,n(l.activeIndex)},onSlideChange:l=>n(l.activeIndex),className:"process-swiper",children:Dp.map((l,u)=>b.jsx(u0,{children:b.jsx("div",{className:"process-slide",style:{"--process-bg":`url(${l.image})`},children:b.jsxs("div",{className:"process-content",children:[b.jsxs("div",{className:"process-kicker",children:[b.jsx("span",{className:"process-chip",children:l.step}),b.jsx("span",{className:"process-chip subtle",children:e("home.process.stage",{defaultValue:"Phase"})})]}),b.jsx("h3",{children:e(`home.process.steps.s${u+1}.title`,{defaultValue:["15-Minuten-Call","Prototyp in 48h","Entwicklung in 7-14 Tagen","Launch und Optimierung"][u]})}),b.jsx("p",{children:e(`home.process.steps.s${u+1}.text`,{defaultValue:["Wir klären Aufgabe, KPI und Deadline und stimmen sofort das Launch-Format ab.","Wir zeigen Seitenstruktur, CTA und Lead-Flow vor der Entwicklung.","Umsetzung, SEO-Basis, Integrationen und Analytics ohne unnötigen Overhead.","Wir gehen live, prüfen Conversion und liefern einen 30-Tage-Verbesserungsplan."][u]})}),b.jsxs("div",{className:"process-nav",children:[b.jsx("button",{type:"button",className:"nav-btn",onClick:()=>{var f;return(f=a.current)==null?void 0:f.slidePrev()},disabled:t===0,children:e("home.process.nav.prev",{defaultValue:"Zurück"})}),b.jsx("button",{type:"button",className:"nav-btn primary",onClick:()=>{var f;return(f=a.current)==null?void 0:f.slideNext()},disabled:t===Dp.length-1,children:e("home.process.nav.next",{defaultValue:"Weiter"})})]})]})})},`${l.step}-${u}`))})})]})]})})},JI="/assets/BKx-d127.webp",e$="/assets/BuFfS_-K.webp",t$="/assets/C0znksrk.webp",n$="https://github.com/Svitly4nyi-Vla2yslav",i$=[{id:"handwerk",image:e$,repoUrl:"https://github.com/Svitly4nyi-Vla2yslav/handwerk",liveUrl:"https://handwerken.netlify.app/",tags:["localLeads","services","fastContact"],translationKey:"home.projects.items.handwerk"},{id:"auto-werkstatt",image:JI,repoUrl:"https://github.com/Svitly4nyi-Vla2yslav/Auto-Werkstatt",liveUrl:"https://auto-werkstatt.netlify.app/",tags:["booking","faq","fastContact"],translationKey:"home.projects.items.autoWorkshop"},{id:"single-page_beauty_salon",image:t$,repoUrl:"https://github.com/Svitly4nyi-Vla2yslav/single-page_beauty_salon",liveUrl:"https://lumina-atelier-salon.netlify.app/",tags:["onePageWebsite","trust","booking"],translationKey:"home.projects.items.singlePageBeautySalon"}],a$=({image:e,title:t})=>b.jsxs("div",{className:"project-preview","aria-label":t,children:[b.jsx("img",{src:e,alt:t,loading:"lazy",decoding:"async",fetchPriority:"low"}),b.jsx("div",{className:"preview-overlay"})]}),r$=K.div`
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
`,s$=()=>{const{t:e}=_t();return b.jsx(r$,{children:b.jsx(fe.section,{className:"section projects-section",initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.2},variants:ei,children:b.jsxs("div",{className:"projects-shell",children:[b.jsxs("div",{className:"section-header projects-header",children:[b.jsx("span",{className:"section-kicker",children:e("home.projects.eyebrow")}),b.jsx("h2",{children:e("home.projects.title")}),b.jsx("p",{className:"section-description",children:e("home.projects.desc")})]}),b.jsx(fe.div,{className:"projects-grid",variants:$s,children:i$.map(t=>{const n=e(`${t.translationKey}.title`),a=e(`${t.translationKey}.description`),s=e(`${t.translationKey}.benefit`);return b.jsxs(fe.article,{className:"card project-card",variants:Is,children:[b.jsx(a$,{image:t.image,title:n}),b.jsxs("div",{className:"project-copy",children:[b.jsxs("div",{className:"project-heading",children:[b.jsx("h3",{children:n}),b.jsx("p",{className:"project-description",children:a})]}),b.jsxs("div",{className:"project-benefit",children:[b.jsx("strong",{children:e("home.projects.benefitLabel")}),b.jsx("p",{children:s})]}),b.jsx("div",{className:"project-tags",children:t.tags.map(l=>b.jsx("span",{children:e(`home.projects.tags.${l}`)},`${t.id}-${l}`))})]}),b.jsxs("div",{className:"project-actions",children:[b.jsx("a",{href:t.liveUrl??"#",className:"btn btn-primary",target:"_blank",rel:"noopener noreferrer",children:e("home.projects.cta.livePreview")}),b.jsx("a",{href:t.repoUrl,className:"btn btn-secondary",target:"_blank",rel:"noopener noreferrer",children:e("home.projects.cta.github")})]})]},t.id)})}),b.jsx("div",{className:"projects-footer",children:b.jsx("a",{href:n$,className:"btn btn-secondary projects-footer-cta",target:"_blank",rel:"noopener noreferrer",children:e("home.projects.cta.moreOnGithub")})})]})})})},o$=K.div`
  .trust-grid .card {
    min-height: 132px;
  }
`,l$=()=>{const{t:e}=_t();return b.jsx(o$,{children:b.jsxs(fe.section,{className:"section",initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.2},variants:ei,children:[b.jsxs("div",{className:"section-header",children:[b.jsx("h2",{children:e("home.trust.title",{defaultValue:"Was Sie in 14 Tagen bekommen"})}),b.jsx("p",{className:"section-description",children:e("home.trust.desc",{defaultValue:"Konkrete Start-Ergebnisse: eine anfrageorientierte Website, eingerichtete Analytics und ein Plan für weiteres Wachstum."})})]}),b.jsx(fe.div,{className:"grid-2 trust-grid",variants:$s,children:OP.map(t=>b.jsxs(fe.article,{className:"card",variants:Is,children:[b.jsx("h3",{children:e(`home.trust.deliverables.${t}.title`,{defaultValue:{d1:"Prototyp in 48h",d2:"Website für Anfragen",d3:"Analytics und Tracking",d4:"30-Tage-Optimierungsplan"}[t]})}),b.jsx("p",{className:"muted",children:e(`home.trust.deliverables.${t}.text`,{defaultValue:{d1:"Wir zeigen Struktur und CTA vor dem Coding, damit Entscheidungen planbar bleiben.",d2:"Formular, Anruf, Messenger und mobile Version für schnelle Kontaktaufnahme.",d3:"GA4 plus Events, damit sichtbar wird, wo Anfragen entstehen.",d4:"Klare nächste Schritte zur Conversion-Steigerung nach Launch."}[t]})})]},t))})]})})},c$=K.div`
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
`,u$=()=>{const e=$V();return IV(e),b.jsx(c$,{children:b.jsx("div",{className:"page",children:b.jsxs("div",{className:"container",children:[b.jsx(u_,{reducedMotion:e}),b.jsx("div",{className:"section-divider"}),b.jsx(m_,{}),b.jsx("div",{className:"section-divider"}),b.jsx(k_,{}),b.jsx("div",{className:"section-divider"}),b.jsx(VI,{}),b.jsx("div",{className:"section-divider"}),b.jsx(XI,{}),b.jsx("div",{className:"section-divider"}),b.jsx(vP,{}),b.jsx("div",{className:"section-divider"}),b.jsx(QI,{}),b.jsx("div",{className:"section-divider"}),b.jsx(s$,{}),b.jsx("div",{className:"section-divider"}),b.jsx(t_,{}),b.jsx("div",{className:"section-divider"}),b.jsx(l$,{}),b.jsx(i_,{})]})})})},d$=E.lazy(()=>gt(()=>import("./puoIo0XR.js"),[])),f$=E.lazy(()=>gt(()=>import("./l_0UezBX.js"),[])),h$=E.lazy(()=>gt(()=>import("./Bf-boDj_.js"),[])),p$=E.lazy(()=>gt(()=>import("./Ckltxqs0.js"),[])),m$=E.lazy(()=>gt(()=>import("./CnBWQrkW.js"),[])),g$=E.lazy(()=>gt(()=>import("./DZohtCvx.js"),[])),b$=E.lazy(()=>gt(()=>import("./B-6Vcrpn.js"),[])),y$=E.lazy(()=>gt(()=>import("./FaXGeRDd.js"),[])),v$=E.lazy(()=>gt(()=>import("./-QPgNc07.js"),[])),x$=E.lazy(()=>gt(()=>import("./CDYDidBk.js"),[])),w$=E.lazy(()=>gt(()=>import("./sDQPq7k5.js"),[])),S$=E.lazy(()=>gt(()=>import("./6XC1yTkR.js"),[])),k$=E.lazy(()=>gt(()=>import("./DYNgsxaB.js"),[])),E$=E.lazy(()=>gt(()=>import("./CfA6GBJv.js"),[])),hs=E.lazy(()=>gt(()=>import("./BkDs8xh3.js"),[])),T$=E.lazy(()=>gt(()=>import("./ADpnQyGN.js"),[])),A$=E.lazy(()=>gt(()=>import("./C0WJreLc.js"),[]));E.lazy(()=>gt(()=>import("./BYxVPcze.js"),[]));E.lazy(()=>gt(()=>import("./7NnZuGHq.js"),__vite__mapDeps([0,1,2,3])));const C$=E.lazy(()=>gt(()=>import("./CwqTFCOb.js"),__vite__mapDeps([4,1,2,5]))),dt=e=>b.jsx(E.Suspense,{fallback:null,children:e}),M$=()=>b.jsx(dk,{children:b.jsxs(et,{path:"/",element:b.jsx(BV,{}),children:[null,b.jsx(et,{index:!0,element:b.jsx(u$,{})}),b.jsx(et,{path:"services",element:dt(b.jsx(E$,{}))}),b.jsx(et,{path:"webdesign-hildesheim",element:dt(b.jsx(hs,{pageId:"webdesign-hildesheim"}))}),b.jsx(et,{path:"website-erstellen-lassen",element:dt(b.jsx(hs,{pageId:"website-erstellen-lassen"}))}),b.jsx(et,{path:"seo-hildesheim",element:dt(b.jsx(hs,{pageId:"seo-hildesheim"}))}),b.jsx(et,{path:"lead-systeme",element:dt(b.jsx(hs,{pageId:"lead-systeme"}))}),b.jsx(et,{path:"websites-fuer-handwerker",element:dt(b.jsx(hs,{pageId:"websites-fuer-handwerker"}))}),b.jsx(et,{path:"preise",element:dt(b.jsx(S$,{}))}),b.jsx(et,{path:"faq",element:dt(b.jsx(hs,{pageId:"faq"}))}),b.jsx(et,{path:"referenzen",element:dt(b.jsx(k$,{}))}),b.jsx(et,{path:"portfolio",element:dt(b.jsx(A$,{}))}),b.jsx(et,{path:"ueber-uns",element:dt(b.jsx(d$,{}))}),b.jsx(et,{path:"kontakt",element:dt(b.jsx(f$,{}))}),b.jsx(et,{path:"danke",element:dt(b.jsx(C$,{}))}),b.jsx(et,{path:"blog",element:dt(b.jsx(h$,{}))}),b.jsx(et,{path:"ki-assistent",element:b.jsx(E.Suspense,{fallback:null,children:b.jsx(T$,{})})}),b.jsx(et,{path:"handwerker",element:dt(b.jsx(y$,{}))}),b.jsx(et,{path:"praxis",element:dt(b.jsx(v$,{}))}),b.jsx(et,{path:"werkstatt",element:dt(b.jsx(x$,{}))}),b.jsx(et,{path:"impressum",element:dt(b.jsx(b$,{}))}),b.jsx(et,{path:"datenschutz",element:dt(b.jsx(g$,{}))}),b.jsx(et,{path:"agb",element:dt(b.jsx(p$,{}))}),b.jsx(et,{path:"cookies",element:dt(b.jsx(m$,{}))}),b.jsx(et,{path:"home",element:b.jsx(lk,{to:"/",replace:!0})}),b.jsx(et,{path:"*",element:dt(b.jsx(w$,{}))})]})}),M4=()=>{l9.createRoot(document.getElementById("root")).render(b.jsxs(Ne.StrictMode,{children:[b.jsx(V7,{styles:H7}),b.jsx(Nk,{basename:"/",children:b.jsx(SD,{children:b.jsx(M$,{})})})]}))};wD.then(M4).catch(e=>{console.error("Initial translations could not be loaded.",e),M4()});export{Uj as $,l3 as A,Vp as B,jd as C,tO as D,t0 as E,Ma as F,b_ as G,X$ as H,J$ as I,uO as J,N$ as K,U$ as L,nr as M,Wj as N,wO as O,K$ as P,kP as Q,SP as R,g_ as S,yw as T,Vl as U,q$ as V,EP as W,Op as X,Fj as Y,ci as Z,Hj as _,Y$ as a,Oj as a0,TO as a1,tH as a2,R$ as a3,Pe as a4,zu as a5,jt as a6,P$ as a7,Qj as a8,H$ as a9,$$ as aa,_$ as ab,L$ as ac,D$ as ad,$s as ae,G$ as af,W$ as ag,Is as ah,ei as ai,I$ as aj,iO as ak,lk as al,Kg as am,V$ as an,AD as ao,q3 as ap,bN as aq,ng as ar,e$ as as,JI as at,t$ as au,lO as av,z$ as aw,Fg as ax,j$ as ay,j4 as az,Pp as b,eH as c,ux as d,xO as e,Np as f,K as g,B$ as h,F$ as i,b as j,Zj as k,kO as l,Kj as m,Z$ as n,fe as o,_s as p,nH as q,Q$ as r,nO as s,oO as t,_t as u,Sn as v,G4 as w,E as x,bw as y,Wi as z};
