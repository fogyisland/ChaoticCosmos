var d_=Object.defineProperty,h_=Object.defineProperties;var f_=Object.getOwnPropertyDescriptors;var fm=Object.getOwnPropertySymbols;var p_=Object.prototype.hasOwnProperty,m_=Object.prototype.propertyIsEnumerable;var pm=(t,e,n)=>e in t?d_(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,Ot=(t,e)=>{for(var n in e||(e={}))p_.call(e,n)&&pm(t,n,e[n]);if(fm)for(var n of fm(e))m_.call(e,n)&&pm(t,n,e[n]);return t},vn=(t,e)=>h_(t,f_(e));function g_(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var ov={exports:{}},au={},sv={exports:{}},ct={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ka=Symbol.for("react.element"),v_=Symbol.for("react.portal"),x_=Symbol.for("react.fragment"),y_=Symbol.for("react.strict_mode"),__=Symbol.for("react.profiler"),S_=Symbol.for("react.provider"),M_=Symbol.for("react.context"),w_=Symbol.for("react.forward_ref"),b_=Symbol.for("react.suspense"),E_=Symbol.for("react.memo"),T_=Symbol.for("react.lazy"),mm=Symbol.iterator;function A_(t){return t===null||typeof t!="object"?null:(t=mm&&t[mm]||t["@@iterator"],typeof t=="function"?t:null)}var av={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},lv=Object.assign,cv={};function zs(t,e,n){this.props=t,this.context=e,this.refs=cv,this.updater=n||av}zs.prototype.isReactComponent={};zs.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};zs.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function uv(){}uv.prototype=zs.prototype;function Yf(t,e,n){this.props=t,this.context=e,this.refs=cv,this.updater=n||av}var qf=Yf.prototype=new uv;qf.constructor=Yf;lv(qf,zs.prototype);qf.isPureReactComponent=!0;var gm=Array.isArray,dv=Object.prototype.hasOwnProperty,Kf={current:null},hv={key:!0,ref:!0,__self:!0,__source:!0};function fv(t,e,n){var i,r={},o=null,s=null;if(e!=null)for(i in e.ref!==void 0&&(s=e.ref),e.key!==void 0&&(o=""+e.key),e)dv.call(e,i)&&!hv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ka,type:t,key:o,ref:s,props:r,_owner:Kf.current}}function C_(t,e){return{$$typeof:Ka,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Zf(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ka}function R_(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var vm=/\/+/g;function Nu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?R_(""+t.key):e.toString(36)}function lc(t,e,n,i,r){var o=typeof t;(o==="undefined"||o==="boolean")&&(t=null);var s=!1;if(t===null)s=!0;else switch(o){case"string":case"number":s=!0;break;case"object":switch(t.$$typeof){case Ka:case v_:s=!0}}if(s)return s=t,r=r(s),t=i===""?"."+Nu(s,0):i,gm(r)?(n="",t!=null&&(n=t.replace(vm,"$&/")+"/"),lc(r,e,n,"",function(c){return c})):r!=null&&(Zf(r)&&(r=C_(r,n+(!r.key||s&&s.key===r.key?"":(""+r.key).replace(vm,"$&/")+"/")+t)),e.push(r)),1;if(s=0,i=i===""?".":i+":",gm(t))for(var a=0;a<t.length;a++){o=t[a];var l=i+Nu(o,a);s+=lc(o,e,n,l,r)}else if(l=A_(t),typeof l=="function")for(t=l.call(t),a=0;!(o=t.next()).done;)o=o.value,l=i+Nu(o,a++),s+=lc(o,e,n,l,r);else if(o==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return s}function dl(t,e,n){if(t==null)return t;var i=[],r=0;return lc(t,i,"","",function(o){return e.call(n,o,r++)}),i}function P_(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Ln={current:null},cc={transition:null},L_={ReactCurrentDispatcher:Ln,ReactCurrentBatchConfig:cc,ReactCurrentOwner:Kf};function pv(){throw Error("act(...) is not supported in production builds of React.")}ct.Children={map:dl,forEach:function(t,e,n){dl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return dl(t,function(){e++}),e},toArray:function(t){return dl(t,function(e){return e})||[]},only:function(t){if(!Zf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ct.Component=zs;ct.Fragment=x_;ct.Profiler=__;ct.PureComponent=Yf;ct.StrictMode=y_;ct.Suspense=b_;ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=L_;ct.act=pv;ct.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=lv({},t.props),r=t.key,o=t.ref,s=t._owner;if(e!=null){if(e.ref!==void 0&&(o=e.ref,s=Kf.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)dv.call(e,l)&&!hv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Ka,type:t.type,key:r,ref:o,props:i,_owner:s}};ct.createContext=function(t){return t={$$typeof:M_,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:S_,_context:t},t.Consumer=t};ct.createElement=fv;ct.createFactory=function(t){var e=fv.bind(null,t);return e.type=t,e};ct.createRef=function(){return{current:null}};ct.forwardRef=function(t){return{$$typeof:w_,render:t}};ct.isValidElement=Zf;ct.lazy=function(t){return{$$typeof:T_,_payload:{_status:-1,_result:t},_init:P_}};ct.memo=function(t,e){return{$$typeof:E_,type:t,compare:e===void 0?null:e}};ct.startTransition=function(t){var e=cc.transition;cc.transition={};try{t()}finally{cc.transition=e}};ct.unstable_act=pv;ct.useCallback=function(t,e){return Ln.current.useCallback(t,e)};ct.useContext=function(t){return Ln.current.useContext(t)};ct.useDebugValue=function(){};ct.useDeferredValue=function(t){return Ln.current.useDeferredValue(t)};ct.useEffect=function(t,e){return Ln.current.useEffect(t,e)};ct.useId=function(){return Ln.current.useId()};ct.useImperativeHandle=function(t,e,n){return Ln.current.useImperativeHandle(t,e,n)};ct.useInsertionEffect=function(t,e){return Ln.current.useInsertionEffect(t,e)};ct.useLayoutEffect=function(t,e){return Ln.current.useLayoutEffect(t,e)};ct.useMemo=function(t,e){return Ln.current.useMemo(t,e)};ct.useReducer=function(t,e,n){return Ln.current.useReducer(t,e,n)};ct.useRef=function(t){return Ln.current.useRef(t)};ct.useState=function(t){return Ln.current.useState(t)};ct.useSyncExternalStore=function(t,e,n){return Ln.current.useSyncExternalStore(t,e,n)};ct.useTransition=function(){return Ln.current.useTransition()};ct.version="18.3.1";sv.exports=ct;var nt=sv.exports;const D_=g_(nt);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I_=nt,N_=Symbol.for("react.element"),U_=Symbol.for("react.fragment"),O_=Object.prototype.hasOwnProperty,F_=I_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,z_={key:!0,ref:!0,__self:!0,__source:!0};function mv(t,e,n){var i,r={},o=null,s=null;n!==void 0&&(o=""+n),e.key!==void 0&&(o=""+e.key),e.ref!==void 0&&(s=e.ref);for(i in e)O_.call(e,i)&&!z_.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:N_,type:t,key:o,ref:s,props:r,_owner:F_.current}}au.Fragment=U_;au.jsx=mv;au.jsxs=mv;ov.exports=au;var ge=ov.exports,rh={},gv={exports:{}},Kn={},vv={exports:{}},xv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(P,W){var B=P.length;P.push(W);e:for(;0<B;){var Z=B-1>>>1,q=P[Z];if(0<r(q,W))P[Z]=W,P[B]=q,B=Z;else break e}}function n(P){return P.length===0?null:P[0]}function i(P){if(P.length===0)return null;var W=P[0],B=P.pop();if(B!==W){P[0]=B;e:for(var Z=0,q=P.length,te=q>>>1;Z<te;){var V=2*(Z+1)-1,Q=P[V],oe=V+1,le=P[oe];if(0>r(Q,B))oe<q&&0>r(le,Q)?(P[Z]=le,P[oe]=B,Z=oe):(P[Z]=Q,P[V]=B,Z=V);else if(oe<q&&0>r(le,B))P[Z]=le,P[oe]=B,Z=oe;else break e}}return W}function r(P,W){var B=P.sortIndex-W.sortIndex;return B!==0?B:P.id-W.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;t.unstable_now=function(){return o.now()}}else{var s=Date,a=s.now();t.unstable_now=function(){return s.now()-a}}var l=[],c=[],u=1,f=null,d=3,p=!1,m=!1,v=!1,g=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,y=typeof setImmediate!="undefined"?setImmediate:null;typeof navigator!="undefined"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(P){for(var W=n(c);W!==null;){if(W.callback===null)i(c);else if(W.startTime<=P)i(c),W.sortIndex=W.expirationTime,e(l,W);else break;W=n(c)}}function _(P){if(v=!1,x(P),!m)if(n(l)!==null)m=!0,L(E);else{var W=n(c);W!==null&&U(_,W.startTime-P)}}function E(P,W){m=!1,v&&(v=!1,h(b),b=-1),p=!0;var B=d;try{for(x(W),f=n(l);f!==null&&(!(f.expirationTime>W)||P&&!M());){var Z=f.callback;if(typeof Z=="function"){f.callback=null,d=f.priorityLevel;var q=Z(f.expirationTime<=W);W=t.unstable_now(),typeof q=="function"?f.callback=q:f===n(l)&&i(l),x(W)}else i(l);f=n(l)}if(f!==null)var te=!0;else{var V=n(c);V!==null&&U(_,V.startTime-W),te=!1}return te}finally{f=null,d=B,p=!1}}var T=!1,w=null,b=-1,O=5,S=-1;function M(){return!(t.unstable_now()-S<O)}function C(){if(w!==null){var P=t.unstable_now();S=P;var W=!0;try{W=w(!0,P)}finally{W?I():(T=!1,w=null)}}else T=!1}var I;if(typeof y=="function")I=function(){y(C)};else if(typeof MessageChannel!="undefined"){var k=new MessageChannel,D=k.port2;k.port1.onmessage=C,I=function(){D.postMessage(null)}}else I=function(){g(C,0)};function L(P){w=P,T||(T=!0,I())}function U(P,W){b=g(function(){P(t.unstable_now())},W)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(P){P.callback=null},t.unstable_continueExecution=function(){m||p||(m=!0,L(E))},t.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):O=0<P?Math.floor(1e3/P):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(P){switch(d){case 1:case 2:case 3:var W=3;break;default:W=d}var B=d;d=W;try{return P()}finally{d=B}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(P,W){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var B=d;d=P;try{return W()}finally{d=B}},t.unstable_scheduleCallback=function(P,W,B){var Z=t.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?Z+B:Z):B=Z,P){case 1:var q=-1;break;case 2:q=250;break;case 5:q=1073741823;break;case 4:q=1e4;break;default:q=5e3}return q=B+q,P={id:u++,callback:W,priorityLevel:P,startTime:B,expirationTime:q,sortIndex:-1},B>Z?(P.sortIndex=B,e(c,P),n(l)===null&&P===n(c)&&(v?(h(b),b=-1):v=!0,U(_,B-Z))):(P.sortIndex=q,e(l,P),m||p||(m=!0,L(E))),P},t.unstable_shouldYield=M,t.unstable_wrapCallback=function(P){var W=d;return function(){var B=d;d=W;try{return P.apply(this,arguments)}finally{d=B}}}})(xv);vv.exports=xv;var k_=vv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var B_=nt,qn=k_;function Me(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var yv=new Set,Ca={};function To(t,e){bs(t,e),bs(t+"Capture",e)}function bs(t,e){for(Ca[t]=e,t=0;t<e.length;t++)yv.add(e[t])}var sr=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),oh=Object.prototype.hasOwnProperty,H_=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,xm={},ym={};function G_(t){return oh.call(ym,t)?!0:oh.call(xm,t)?!1:H_.test(t)?ym[t]=!0:(xm[t]=!0,!1)}function V_(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function W_(t,e,n,i){if(e===null||typeof e=="undefined"||V_(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Dn(t,e,n,i,r,o,s){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=o,this.removeEmptyString=s}var gn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){gn[t]=new Dn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];gn[e]=new Dn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){gn[t]=new Dn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){gn[t]=new Dn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){gn[t]=new Dn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){gn[t]=new Dn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){gn[t]=new Dn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){gn[t]=new Dn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){gn[t]=new Dn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Qf=/[\-:]([a-z])/g;function Jf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Qf,Jf);gn[e]=new Dn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Qf,Jf);gn[e]=new Dn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Qf,Jf);gn[e]=new Dn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){gn[t]=new Dn(t,1,!1,t.toLowerCase(),null,!1,!1)});gn.xlinkHref=new Dn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){gn[t]=new Dn(t,1,!1,t.toLowerCase(),null,!0,!0)});function ep(t,e,n,i){var r=gn.hasOwnProperty(e)?gn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(W_(e,n,r,i)&&(n=null),i||r===null?G_(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var hr=B_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,hl=Symbol.for("react.element"),es=Symbol.for("react.portal"),ts=Symbol.for("react.fragment"),tp=Symbol.for("react.strict_mode"),sh=Symbol.for("react.profiler"),_v=Symbol.for("react.provider"),Sv=Symbol.for("react.context"),np=Symbol.for("react.forward_ref"),ah=Symbol.for("react.suspense"),lh=Symbol.for("react.suspense_list"),ip=Symbol.for("react.memo"),wr=Symbol.for("react.lazy"),Mv=Symbol.for("react.offscreen"),_m=Symbol.iterator;function js(t){return t===null||typeof t!="object"?null:(t=_m&&t[_m]||t["@@iterator"],typeof t=="function"?t:null)}var Ht=Object.assign,Uu;function ha(t){if(Uu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Uu=e&&e[1]||""}return`
`+Uu+t}var Ou=!1;function Fu(t,e){if(!t||Ou)return"";Ou=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),o=i.stack.split(`
`),s=r.length-1,a=o.length-1;1<=s&&0<=a&&r[s]!==o[a];)a--;for(;1<=s&&0<=a;s--,a--)if(r[s]!==o[a]){if(s!==1||a!==1)do if(s--,a--,0>a||r[s]!==o[a]){var l=`
`+r[s].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=s&&0<=a);break}}}finally{Ou=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ha(t):""}function $_(t){switch(t.tag){case 5:return ha(t.type);case 16:return ha("Lazy");case 13:return ha("Suspense");case 19:return ha("SuspenseList");case 0:case 2:case 15:return t=Fu(t.type,!1),t;case 11:return t=Fu(t.type.render,!1),t;case 1:return t=Fu(t.type,!0),t;default:return""}}function ch(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ts:return"Fragment";case es:return"Portal";case sh:return"Profiler";case tp:return"StrictMode";case ah:return"Suspense";case lh:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Sv:return(t.displayName||"Context")+".Consumer";case _v:return(t._context.displayName||"Context")+".Provider";case np:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ip:return e=t.displayName||null,e!==null?e:ch(t.type)||"Memo";case wr:e=t._payload,t=t._init;try{return ch(t(e))}catch(n){}}return null}function j_(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ch(e);case 8:return e===tp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Vr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function wv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function X_(t){var e=wv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n!="undefined"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,o=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(s){i=""+s,o.call(this,s)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(s){i=""+s},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function fl(t){t._valueTracker||(t._valueTracker=X_(t))}function bv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=wv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Cc(t){if(t=t||(typeof document!="undefined"?document:void 0),typeof t=="undefined")return null;try{return t.activeElement||t.body}catch(e){return t.body}}function uh(t,e){var n=e.checked;return Ht({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n!=null?n:t._wrapperState.initialChecked})}function Sm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Vr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Ev(t,e){e=e.checked,e!=null&&ep(t,"checked",e,!1)}function dh(t,e){Ev(t,e);var n=Vr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?hh(t,e.type,n):e.hasOwnProperty("defaultValue")&&hh(t,e.type,Vr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Mm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function hh(t,e,n){(e!=="number"||Cc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var fa=Array.isArray;function ps(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Vr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function fh(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Me(91));return Ht({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function wm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Me(92));if(fa(n)){if(1<n.length)throw Error(Me(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Vr(n)}}function Tv(t,e){var n=Vr(e.value),i=Vr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function bm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Av(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ph(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Av(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var pl,Cv=function(t){return typeof MSApp!="undefined"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(pl=pl||document.createElement("div"),pl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=pl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ra(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var va={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Y_=["Webkit","ms","Moz","O"];Object.keys(va).forEach(function(t){Y_.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),va[e]=va[t]})});function Rv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||va.hasOwnProperty(t)&&va[t]?(""+e).trim():e+"px"}function Pv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Rv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var q_=Ht({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function mh(t,e){if(e){if(q_[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Me(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Me(62))}}function gh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var vh=null;function rp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var xh=null,ms=null,gs=null;function Em(t){if(t=Ja(t)){if(typeof xh!="function")throw Error(Me(280));var e=t.stateNode;e&&(e=hu(e),xh(t.stateNode,t.type,e))}}function Lv(t){ms?gs?gs.push(t):gs=[t]:ms=t}function Dv(){if(ms){var t=ms,e=gs;if(gs=ms=null,Em(t),e)for(t=0;t<e.length;t++)Em(e[t])}}function Iv(t,e){return t(e)}function Nv(){}var zu=!1;function Uv(t,e,n){if(zu)return t(e,n);zu=!0;try{return Iv(t,e,n)}finally{zu=!1,(ms!==null||gs!==null)&&(Nv(),Dv())}}function Pa(t,e){var n=t.stateNode;if(n===null)return null;var i=hu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Me(231,e,typeof n));return n}var yh=!1;if(sr)try{var Xs={};Object.defineProperty(Xs,"passive",{get:function(){yh=!0}}),window.addEventListener("test",Xs,Xs),window.removeEventListener("test",Xs,Xs)}catch(t){yh=!1}function K_(t,e,n,i,r,o,s,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var xa=!1,Rc=null,Pc=!1,_h=null,Z_={onError:function(t){xa=!0,Rc=t}};function Q_(t,e,n,i,r,o,s,a,l){xa=!1,Rc=null,K_.apply(Z_,arguments)}function J_(t,e,n,i,r,o,s,a,l){if(Q_.apply(this,arguments),xa){if(xa){var c=Rc;xa=!1,Rc=null}else throw Error(Me(198));Pc||(Pc=!0,_h=c)}}function Ao(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Ov(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Tm(t){if(Ao(t)!==t)throw Error(Me(188))}function e1(t){var e=t.alternate;if(!e){if(e=Ao(t),e===null)throw Error(Me(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var o=r.alternate;if(o===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===o.child){for(o=r.child;o;){if(o===n)return Tm(r),t;if(o===i)return Tm(r),e;o=o.sibling}throw Error(Me(188))}if(n.return!==i.return)n=r,i=o;else{for(var s=!1,a=r.child;a;){if(a===n){s=!0,n=r,i=o;break}if(a===i){s=!0,i=r,n=o;break}a=a.sibling}if(!s){for(a=o.child;a;){if(a===n){s=!0,n=o,i=r;break}if(a===i){s=!0,i=o,n=r;break}a=a.sibling}if(!s)throw Error(Me(189))}}if(n.alternate!==i)throw Error(Me(190))}if(n.tag!==3)throw Error(Me(188));return n.stateNode.current===n?t:e}function Fv(t){return t=e1(t),t!==null?zv(t):null}function zv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=zv(t);if(e!==null)return e;t=t.sibling}return null}var kv=qn.unstable_scheduleCallback,Am=qn.unstable_cancelCallback,t1=qn.unstable_shouldYield,n1=qn.unstable_requestPaint,Yt=qn.unstable_now,i1=qn.unstable_getCurrentPriorityLevel,op=qn.unstable_ImmediatePriority,Bv=qn.unstable_UserBlockingPriority,Lc=qn.unstable_NormalPriority,r1=qn.unstable_LowPriority,Hv=qn.unstable_IdlePriority,lu=null,Oi=null;function o1(t){if(Oi&&typeof Oi.onCommitFiberRoot=="function")try{Oi.onCommitFiberRoot(lu,t,void 0,(t.current.flags&128)===128)}catch(e){}}var bi=Math.clz32?Math.clz32:l1,s1=Math.log,a1=Math.LN2;function l1(t){return t>>>=0,t===0?32:31-(s1(t)/a1|0)|0}var ml=64,gl=4194304;function pa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Dc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,o=t.pingedLanes,s=n&268435455;if(s!==0){var a=s&~r;a!==0?i=pa(a):(o&=s,o!==0&&(i=pa(o)))}else s=n&~r,s!==0?i=pa(s):o!==0&&(i=pa(o));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,o=e&-e,r>=o||r===16&&(o&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-bi(e),r=1<<n,i|=t[n],e&=~r;return i}function c1(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function u1(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,o=t.pendingLanes;0<o;){var s=31-bi(o),a=1<<s,l=r[s];l===-1?(!(a&n)||a&i)&&(r[s]=c1(a,e)):l<=e&&(t.expiredLanes|=a),o&=~a}}function Sh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Gv(){var t=ml;return ml<<=1,!(ml&4194240)&&(ml=64),t}function ku(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Za(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-bi(e),t[e]=n}function d1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-bi(n),o=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~o}}function sp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-bi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var _t=0;function Vv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Wv,ap,$v,jv,Xv,Mh=!1,vl=[],Lr=null,Dr=null,Ir=null,La=new Map,Da=new Map,Er=[],h1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Cm(t,e){switch(t){case"focusin":case"focusout":Lr=null;break;case"dragenter":case"dragleave":Dr=null;break;case"mouseover":case"mouseout":Ir=null;break;case"pointerover":case"pointerout":La.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Da.delete(e.pointerId)}}function Ys(t,e,n,i,r,o){return t===null||t.nativeEvent!==o?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:o,targetContainers:[r]},e!==null&&(e=Ja(e),e!==null&&ap(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function f1(t,e,n,i,r){switch(e){case"focusin":return Lr=Ys(Lr,t,e,n,i,r),!0;case"dragenter":return Dr=Ys(Dr,t,e,n,i,r),!0;case"mouseover":return Ir=Ys(Ir,t,e,n,i,r),!0;case"pointerover":var o=r.pointerId;return La.set(o,Ys(La.get(o)||null,t,e,n,i,r)),!0;case"gotpointercapture":return o=r.pointerId,Da.set(o,Ys(Da.get(o)||null,t,e,n,i,r)),!0}return!1}function Yv(t){var e=fo(t.target);if(e!==null){var n=Ao(e);if(n!==null){if(e=n.tag,e===13){if(e=Ov(n),e!==null){t.blockedOn=e,Xv(t.priority,function(){$v(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function uc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=wh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);vh=i,n.target.dispatchEvent(i),vh=null}else return e=Ja(n),e!==null&&ap(e),t.blockedOn=n,!1;e.shift()}return!0}function Rm(t,e,n){uc(t)&&n.delete(e)}function p1(){Mh=!1,Lr!==null&&uc(Lr)&&(Lr=null),Dr!==null&&uc(Dr)&&(Dr=null),Ir!==null&&uc(Ir)&&(Ir=null),La.forEach(Rm),Da.forEach(Rm)}function qs(t,e){t.blockedOn===e&&(t.blockedOn=null,Mh||(Mh=!0,qn.unstable_scheduleCallback(qn.unstable_NormalPriority,p1)))}function Ia(t){function e(r){return qs(r,t)}if(0<vl.length){qs(vl[0],t);for(var n=1;n<vl.length;n++){var i=vl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Lr!==null&&qs(Lr,t),Dr!==null&&qs(Dr,t),Ir!==null&&qs(Ir,t),La.forEach(e),Da.forEach(e),n=0;n<Er.length;n++)i=Er[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Er.length&&(n=Er[0],n.blockedOn===null);)Yv(n),n.blockedOn===null&&Er.shift()}var vs=hr.ReactCurrentBatchConfig,Ic=!0;function m1(t,e,n,i){var r=_t,o=vs.transition;vs.transition=null;try{_t=1,lp(t,e,n,i)}finally{_t=r,vs.transition=o}}function g1(t,e,n,i){var r=_t,o=vs.transition;vs.transition=null;try{_t=4,lp(t,e,n,i)}finally{_t=r,vs.transition=o}}function lp(t,e,n,i){if(Ic){var r=wh(t,e,n,i);if(r===null)qu(t,e,i,Nc,n),Cm(t,i);else if(f1(r,t,e,n,i))i.stopPropagation();else if(Cm(t,i),e&4&&-1<h1.indexOf(t)){for(;r!==null;){var o=Ja(r);if(o!==null&&Wv(o),o=wh(t,e,n,i),o===null&&qu(t,e,i,Nc,n),o===r)break;r=o}r!==null&&i.stopPropagation()}else qu(t,e,i,null,n)}}var Nc=null;function wh(t,e,n,i){if(Nc=null,t=rp(i),t=fo(t),t!==null)if(e=Ao(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Ov(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Nc=t,null}function qv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(i1()){case op:return 1;case Bv:return 4;case Lc:case r1:return 16;case Hv:return 536870912;default:return 16}default:return 16}}var Rr=null,cp=null,dc=null;function Kv(){if(dc)return dc;var t,e=cp,n=e.length,i,r="value"in Rr?Rr.value:Rr.textContent,o=r.length;for(t=0;t<n&&e[t]===r[t];t++);var s=n-t;for(i=1;i<=s&&e[n-i]===r[o-i];i++);return dc=r.slice(t,1<i?1-i:void 0)}function hc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function xl(){return!0}function Pm(){return!1}function Zn(t){function e(n,i,r,o,s){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=o,this.target=s,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(o):o[a]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?xl:Pm,this.isPropagationStopped=Pm,this}return Ht(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=xl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=xl)},persist:function(){},isPersistent:xl}),e}var ks={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},up=Zn(ks),Qa=Ht({},ks,{view:0,detail:0}),v1=Zn(Qa),Bu,Hu,Ks,cu=Ht({},Qa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:dp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ks&&(Ks&&t.type==="mousemove"?(Bu=t.screenX-Ks.screenX,Hu=t.screenY-Ks.screenY):Hu=Bu=0,Ks=t),Bu)},movementY:function(t){return"movementY"in t?t.movementY:Hu}}),Lm=Zn(cu),x1=Ht({},cu,{dataTransfer:0}),y1=Zn(x1),_1=Ht({},Qa,{relatedTarget:0}),Gu=Zn(_1),S1=Ht({},ks,{animationName:0,elapsedTime:0,pseudoElement:0}),M1=Zn(S1),w1=Ht({},ks,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),b1=Zn(w1),E1=Ht({},ks,{data:0}),Dm=Zn(E1),T1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},A1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},C1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function R1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=C1[t])?!!e[t]:!1}function dp(){return R1}var P1=Ht({},Qa,{key:function(t){if(t.key){var e=T1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=hc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?A1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:dp,charCode:function(t){return t.type==="keypress"?hc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?hc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),L1=Zn(P1),D1=Ht({},cu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Im=Zn(D1),I1=Ht({},Qa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:dp}),N1=Zn(I1),U1=Ht({},ks,{propertyName:0,elapsedTime:0,pseudoElement:0}),O1=Zn(U1),F1=Ht({},cu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),z1=Zn(F1),k1=[9,13,27,32],hp=sr&&"CompositionEvent"in window,ya=null;sr&&"documentMode"in document&&(ya=document.documentMode);var B1=sr&&"TextEvent"in window&&!ya,Zv=sr&&(!hp||ya&&8<ya&&11>=ya),Nm=" ",Um=!1;function Qv(t,e){switch(t){case"keyup":return k1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ns=!1;function H1(t,e){switch(t){case"compositionend":return Jv(e);case"keypress":return e.which!==32?null:(Um=!0,Nm);case"textInput":return t=e.data,t===Nm&&Um?null:t;default:return null}}function G1(t,e){if(ns)return t==="compositionend"||!hp&&Qv(t,e)?(t=Kv(),dc=cp=Rr=null,ns=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Zv&&e.locale!=="ko"?null:e.data;default:return null}}var V1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Om(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!V1[t.type]:e==="textarea"}function ex(t,e,n,i){Lv(i),e=Uc(e,"onChange"),0<e.length&&(n=new up("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var _a=null,Na=null;function W1(t){dx(t,0)}function uu(t){var e=os(t);if(bv(e))return t}function $1(t,e){if(t==="change")return e}var tx=!1;if(sr){var Vu;if(sr){var Wu="oninput"in document;if(!Wu){var Fm=document.createElement("div");Fm.setAttribute("oninput","return;"),Wu=typeof Fm.oninput=="function"}Vu=Wu}else Vu=!1;tx=Vu&&(!document.documentMode||9<document.documentMode)}function zm(){_a&&(_a.detachEvent("onpropertychange",nx),Na=_a=null)}function nx(t){if(t.propertyName==="value"&&uu(Na)){var e=[];ex(e,Na,t,rp(t)),Uv(W1,e)}}function j1(t,e,n){t==="focusin"?(zm(),_a=e,Na=n,_a.attachEvent("onpropertychange",nx)):t==="focusout"&&zm()}function X1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return uu(Na)}function Y1(t,e){if(t==="click")return uu(e)}function q1(t,e){if(t==="input"||t==="change")return uu(e)}function K1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ai=typeof Object.is=="function"?Object.is:K1;function Ua(t,e){if(Ai(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!oh.call(e,r)||!Ai(t[r],e[r]))return!1}return!0}function km(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Bm(t,e){var n=km(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=km(n)}}function ix(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?ix(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function rx(){for(var t=window,e=Cc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch(i){n=!1}if(n)t=e.contentWindow;else break;e=Cc(t.document)}return e}function fp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Z1(t){var e=rx(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&ix(n.ownerDocument.documentElement,n)){if(i!==null&&fp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,o=Math.min(i.start,r);i=i.end===void 0?o:Math.min(i.end,r),!t.extend&&o>i&&(r=i,i=o,o=r),r=Bm(n,o);var s=Bm(n,i);r&&s&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==s.node||t.focusOffset!==s.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),o>i?(t.addRange(e),t.extend(s.node,s.offset)):(e.setEnd(s.node,s.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Q1=sr&&"documentMode"in document&&11>=document.documentMode,is=null,bh=null,Sa=null,Eh=!1;function Hm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Eh||is==null||is!==Cc(i)||(i=is,"selectionStart"in i&&fp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Sa&&Ua(Sa,i)||(Sa=i,i=Uc(bh,"onSelect"),0<i.length&&(e=new up("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=is)))}function yl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var rs={animationend:yl("Animation","AnimationEnd"),animationiteration:yl("Animation","AnimationIteration"),animationstart:yl("Animation","AnimationStart"),transitionend:yl("Transition","TransitionEnd")},$u={},ox={};sr&&(ox=document.createElement("div").style,"AnimationEvent"in window||(delete rs.animationend.animation,delete rs.animationiteration.animation,delete rs.animationstart.animation),"TransitionEvent"in window||delete rs.transitionend.transition);function du(t){if($u[t])return $u[t];if(!rs[t])return t;var e=rs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in ox)return $u[t]=e[n];return t}var sx=du("animationend"),ax=du("animationiteration"),lx=du("animationstart"),cx=du("transitionend"),ux=new Map,Gm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function $r(t,e){ux.set(t,e),To(e,[t])}for(var ju=0;ju<Gm.length;ju++){var Xu=Gm[ju],J1=Xu.toLowerCase(),eS=Xu[0].toUpperCase()+Xu.slice(1);$r(J1,"on"+eS)}$r(sx,"onAnimationEnd");$r(ax,"onAnimationIteration");$r(lx,"onAnimationStart");$r("dblclick","onDoubleClick");$r("focusin","onFocus");$r("focusout","onBlur");$r(cx,"onTransitionEnd");bs("onMouseEnter",["mouseout","mouseover"]);bs("onMouseLeave",["mouseout","mouseover"]);bs("onPointerEnter",["pointerout","pointerover"]);bs("onPointerLeave",["pointerout","pointerover"]);To("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));To("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));To("onBeforeInput",["compositionend","keypress","textInput","paste"]);To("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));To("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));To("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ma="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),tS=new Set("cancel close invalid load scroll toggle".split(" ").concat(ma));function Vm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,J_(i,e,void 0,t),t.currentTarget=null}function dx(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var o=void 0;if(e)for(var s=i.length-1;0<=s;s--){var a=i[s],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==o&&r.isPropagationStopped())break e;Vm(r,a,c),o=l}else for(s=0;s<i.length;s++){if(a=i[s],l=a.instance,c=a.currentTarget,a=a.listener,l!==o&&r.isPropagationStopped())break e;Vm(r,a,c),o=l}}}if(Pc)throw t=_h,Pc=!1,_h=null,t}function It(t,e){var n=e[Ph];n===void 0&&(n=e[Ph]=new Set);var i=t+"__bubble";n.has(i)||(hx(e,t,2,!1),n.add(i))}function Yu(t,e,n){var i=0;e&&(i|=4),hx(n,t,i,e)}var _l="_reactListening"+Math.random().toString(36).slice(2);function Oa(t){if(!t[_l]){t[_l]=!0,yv.forEach(function(n){n!=="selectionchange"&&(tS.has(n)||Yu(n,!1,t),Yu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[_l]||(e[_l]=!0,Yu("selectionchange",!1,e))}}function hx(t,e,n,i){switch(qv(e)){case 1:var r=m1;break;case 4:r=g1;break;default:r=lp}n=r.bind(null,e,n,t),r=void 0,!yh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function qu(t,e,n,i,r){var o=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var s=i.tag;if(s===3||s===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(s===4)for(s=i.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;s=s.return}for(;a!==null;){if(s=fo(a),s===null)return;if(l=s.tag,l===5||l===6){i=o=s;continue e}a=a.parentNode}}i=i.return}Uv(function(){var c=o,u=rp(n),f=[];e:{var d=ux.get(t);if(d!==void 0){var p=up,m=t;switch(t){case"keypress":if(hc(n)===0)break e;case"keydown":case"keyup":p=L1;break;case"focusin":m="focus",p=Gu;break;case"focusout":m="blur",p=Gu;break;case"beforeblur":case"afterblur":p=Gu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Lm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=y1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=N1;break;case sx:case ax:case lx:p=M1;break;case cx:p=O1;break;case"scroll":p=v1;break;case"wheel":p=z1;break;case"copy":case"cut":case"paste":p=b1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Im}var v=(e&4)!==0,g=!v&&t==="scroll",h=v?d!==null?d+"Capture":null:d;v=[];for(var y=c,x;y!==null;){x=y;var _=x.stateNode;if(x.tag===5&&_!==null&&(x=_,h!==null&&(_=Pa(y,h),_!=null&&v.push(Fa(y,_,x)))),g)break;y=y.return}0<v.length&&(d=new p(d,m,null,n,u),f.push({event:d,listeners:v}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==vh&&(m=n.relatedTarget||n.fromElement)&&(fo(m)||m[ar]))break e;if((p||d)&&(d=u.window===u?u:(d=u.ownerDocument)?d.defaultView||d.parentWindow:window,p?(m=n.relatedTarget||n.toElement,p=c,m=m?fo(m):null,m!==null&&(g=Ao(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=c),p!==m)){if(v=Lm,_="onMouseLeave",h="onMouseEnter",y="mouse",(t==="pointerout"||t==="pointerover")&&(v=Im,_="onPointerLeave",h="onPointerEnter",y="pointer"),g=p==null?d:os(p),x=m==null?d:os(m),d=new v(_,y+"leave",p,n,u),d.target=g,d.relatedTarget=x,_=null,fo(u)===c&&(v=new v(h,y+"enter",m,n,u),v.target=x,v.relatedTarget=g,_=v),g=_,p&&m)t:{for(v=p,h=m,y=0,x=v;x;x=Lo(x))y++;for(x=0,_=h;_;_=Lo(_))x++;for(;0<y-x;)v=Lo(v),y--;for(;0<x-y;)h=Lo(h),x--;for(;y--;){if(v===h||h!==null&&v===h.alternate)break t;v=Lo(v),h=Lo(h)}v=null}else v=null;p!==null&&Wm(f,d,p,v,!1),m!==null&&g!==null&&Wm(f,g,m,v,!0)}}e:{if(d=c?os(c):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var E=$1;else if(Om(d))if(tx)E=q1;else{E=X1;var T=j1}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(E=Y1);if(E&&(E=E(t,c))){ex(f,E,n,u);break e}T&&T(t,d,c),t==="focusout"&&(T=d._wrapperState)&&T.controlled&&d.type==="number"&&hh(d,"number",d.value)}switch(T=c?os(c):window,t){case"focusin":(Om(T)||T.contentEditable==="true")&&(is=T,bh=c,Sa=null);break;case"focusout":Sa=bh=is=null;break;case"mousedown":Eh=!0;break;case"contextmenu":case"mouseup":case"dragend":Eh=!1,Hm(f,n,u);break;case"selectionchange":if(Q1)break;case"keydown":case"keyup":Hm(f,n,u)}var w;if(hp)e:{switch(t){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else ns?Qv(t,n)&&(b="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(Zv&&n.locale!=="ko"&&(ns||b!=="onCompositionStart"?b==="onCompositionEnd"&&ns&&(w=Kv()):(Rr=u,cp="value"in Rr?Rr.value:Rr.textContent,ns=!0)),T=Uc(c,b),0<T.length&&(b=new Dm(b,t,null,n,u),f.push({event:b,listeners:T}),w?b.data=w:(w=Jv(n),w!==null&&(b.data=w)))),(w=B1?H1(t,n):G1(t,n))&&(c=Uc(c,"onBeforeInput"),0<c.length&&(u=new Dm("onBeforeInput","beforeinput",null,n,u),f.push({event:u,listeners:c}),u.data=w))}dx(f,e)})}function Fa(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Uc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,o=r.stateNode;r.tag===5&&o!==null&&(r=o,o=Pa(t,n),o!=null&&i.unshift(Fa(t,o,r)),o=Pa(t,e),o!=null&&i.push(Fa(t,o,r))),t=t.return}return i}function Lo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Wm(t,e,n,i,r){for(var o=e._reactName,s=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Pa(n,o),l!=null&&s.unshift(Fa(n,l,a))):r||(l=Pa(n,o),l!=null&&s.push(Fa(n,l,a)))),n=n.return}s.length!==0&&t.push({event:e,listeners:s})}var nS=/\r\n?/g,iS=/\u0000|\uFFFD/g;function $m(t){return(typeof t=="string"?t:""+t).replace(nS,`
`).replace(iS,"")}function Sl(t,e,n){if(e=$m(e),$m(t)!==e&&n)throw Error(Me(425))}function Oc(){}var Th=null,Ah=null;function Ch(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Rh=typeof setTimeout=="function"?setTimeout:void 0,rS=typeof clearTimeout=="function"?clearTimeout:void 0,jm=typeof Promise=="function"?Promise:void 0,oS=typeof queueMicrotask=="function"?queueMicrotask:typeof jm!="undefined"?function(t){return jm.resolve(null).then(t).catch(sS)}:Rh;function sS(t){setTimeout(function(){throw t})}function Ku(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Ia(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Ia(e)}function Nr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Xm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Bs=Math.random().toString(36).slice(2),Ii="__reactFiber$"+Bs,za="__reactProps$"+Bs,ar="__reactContainer$"+Bs,Ph="__reactEvents$"+Bs,aS="__reactListeners$"+Bs,lS="__reactHandles$"+Bs;function fo(t){var e=t[Ii];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ar]||n[Ii]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Xm(t);t!==null;){if(n=t[Ii])return n;t=Xm(t)}return e}t=n,n=t.parentNode}return null}function Ja(t){return t=t[Ii]||t[ar],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function os(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Me(33))}function hu(t){return t[za]||null}var Lh=[],ss=-1;function jr(t){return{current:t}}function Nt(t){0>ss||(t.current=Lh[ss],Lh[ss]=null,ss--)}function Lt(t,e){ss++,Lh[ss]=t.current,t.current=e}var Wr={},bn=jr(Wr),On=jr(!1),_o=Wr;function Es(t,e){var n=t.type.contextTypes;if(!n)return Wr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},o;for(o in n)r[o]=e[o];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Fn(t){return t=t.childContextTypes,t!=null}function Fc(){Nt(On),Nt(bn)}function Ym(t,e,n){if(bn.current!==Wr)throw Error(Me(168));Lt(bn,e),Lt(On,n)}function fx(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Me(108,j_(t)||"Unknown",r));return Ht({},n,i)}function zc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Wr,_o=bn.current,Lt(bn,t),Lt(On,On.current),!0}function qm(t,e,n){var i=t.stateNode;if(!i)throw Error(Me(169));n?(t=fx(t,e,_o),i.__reactInternalMemoizedMergedChildContext=t,Nt(On),Nt(bn),Lt(bn,t)):Nt(On),Lt(On,n)}var Ki=null,fu=!1,Zu=!1;function px(t){Ki===null?Ki=[t]:Ki.push(t)}function cS(t){fu=!0,px(t)}function Xr(){if(!Zu&&Ki!==null){Zu=!0;var t=0,e=_t;try{var n=Ki;for(_t=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Ki=null,fu=!1}catch(r){throw Ki!==null&&(Ki=Ki.slice(t+1)),kv(op,Xr),r}finally{_t=e,Zu=!1}}return null}var as=[],ls=0,kc=null,Bc=0,ti=[],ni=0,So=null,Qi=1,Ji="";function oo(t,e){as[ls++]=Bc,as[ls++]=kc,kc=t,Bc=e}function mx(t,e,n){ti[ni++]=Qi,ti[ni++]=Ji,ti[ni++]=So,So=t;var i=Qi;t=Ji;var r=32-bi(i)-1;i&=~(1<<r),n+=1;var o=32-bi(e)+r;if(30<o){var s=r-r%5;o=(i&(1<<s)-1).toString(32),i>>=s,r-=s,Qi=1<<32-bi(e)+r|n<<r|i,Ji=o+t}else Qi=1<<o|n<<r|i,Ji=t}function pp(t){t.return!==null&&(oo(t,1),mx(t,1,0))}function mp(t){for(;t===kc;)kc=as[--ls],as[ls]=null,Bc=as[--ls],as[ls]=null;for(;t===So;)So=ti[--ni],ti[ni]=null,Ji=ti[--ni],ti[ni]=null,Qi=ti[--ni],ti[ni]=null}var Yn=null,Xn=null,zt=!1,_i=null;function gx(t,e){var n=ri(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Km(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Yn=t,Xn=Nr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Yn=t,Xn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=So!==null?{id:Qi,overflow:Ji}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ri(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Yn=t,Xn=null,!0):!1;default:return!1}}function Dh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ih(t){if(zt){var e=Xn;if(e){var n=e;if(!Km(t,e)){if(Dh(t))throw Error(Me(418));e=Nr(n.nextSibling);var i=Yn;e&&Km(t,e)?gx(i,n):(t.flags=t.flags&-4097|2,zt=!1,Yn=t)}}else{if(Dh(t))throw Error(Me(418));t.flags=t.flags&-4097|2,zt=!1,Yn=t}}}function Zm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Yn=t}function Ml(t){if(t!==Yn)return!1;if(!zt)return Zm(t),zt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Ch(t.type,t.memoizedProps)),e&&(e=Xn)){if(Dh(t))throw vx(),Error(Me(418));for(;e;)gx(t,e),e=Nr(e.nextSibling)}if(Zm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Me(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Xn=Nr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Xn=null}}else Xn=Yn?Nr(t.stateNode.nextSibling):null;return!0}function vx(){for(var t=Xn;t;)t=Nr(t.nextSibling)}function Ts(){Xn=Yn=null,zt=!1}function gp(t){_i===null?_i=[t]:_i.push(t)}var uS=hr.ReactCurrentBatchConfig;function Zs(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Me(309));var i=n.stateNode}if(!i)throw Error(Me(147,t));var r=i,o=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===o?e.ref:(e=function(s){var a=r.refs;s===null?delete a[o]:a[o]=s},e._stringRef=o,e)}if(typeof t!="string")throw Error(Me(284));if(!n._owner)throw Error(Me(290,t))}return t}function wl(t,e){throw t=Object.prototype.toString.call(e),Error(Me(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Qm(t){var e=t._init;return e(t._payload)}function xx(t){function e(h,y){if(t){var x=h.deletions;x===null?(h.deletions=[y],h.flags|=16):x.push(y)}}function n(h,y){if(!t)return null;for(;y!==null;)e(h,y),y=y.sibling;return null}function i(h,y){for(h=new Map;y!==null;)y.key!==null?h.set(y.key,y):h.set(y.index,y),y=y.sibling;return h}function r(h,y){return h=zr(h,y),h.index=0,h.sibling=null,h}function o(h,y,x){return h.index=x,t?(x=h.alternate,x!==null?(x=x.index,x<y?(h.flags|=2,y):x):(h.flags|=2,y)):(h.flags|=1048576,y)}function s(h){return t&&h.alternate===null&&(h.flags|=2),h}function a(h,y,x,_){return y===null||y.tag!==6?(y=rd(x,h.mode,_),y.return=h,y):(y=r(y,x),y.return=h,y)}function l(h,y,x,_){var E=x.type;return E===ts?u(h,y,x.props.children,_,x.key):y!==null&&(y.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===wr&&Qm(E)===y.type)?(_=r(y,x.props),_.ref=Zs(h,y,x),_.return=h,_):(_=yc(x.type,x.key,x.props,null,h.mode,_),_.ref=Zs(h,y,x),_.return=h,_)}function c(h,y,x,_){return y===null||y.tag!==4||y.stateNode.containerInfo!==x.containerInfo||y.stateNode.implementation!==x.implementation?(y=od(x,h.mode,_),y.return=h,y):(y=r(y,x.children||[]),y.return=h,y)}function u(h,y,x,_,E){return y===null||y.tag!==7?(y=xo(x,h.mode,_,E),y.return=h,y):(y=r(y,x),y.return=h,y)}function f(h,y,x){if(typeof y=="string"&&y!==""||typeof y=="number")return y=rd(""+y,h.mode,x),y.return=h,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case hl:return x=yc(y.type,y.key,y.props,null,h.mode,x),x.ref=Zs(h,null,y),x.return=h,x;case es:return y=od(y,h.mode,x),y.return=h,y;case wr:var _=y._init;return f(h,_(y._payload),x)}if(fa(y)||js(y))return y=xo(y,h.mode,x,null),y.return=h,y;wl(h,y)}return null}function d(h,y,x,_){var E=y!==null?y.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return E!==null?null:a(h,y,""+x,_);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case hl:return x.key===E?l(h,y,x,_):null;case es:return x.key===E?c(h,y,x,_):null;case wr:return E=x._init,d(h,y,E(x._payload),_)}if(fa(x)||js(x))return E!==null?null:u(h,y,x,_,null);wl(h,x)}return null}function p(h,y,x,_,E){if(typeof _=="string"&&_!==""||typeof _=="number")return h=h.get(x)||null,a(y,h,""+_,E);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case hl:return h=h.get(_.key===null?x:_.key)||null,l(y,h,_,E);case es:return h=h.get(_.key===null?x:_.key)||null,c(y,h,_,E);case wr:var T=_._init;return p(h,y,x,T(_._payload),E)}if(fa(_)||js(_))return h=h.get(x)||null,u(y,h,_,E,null);wl(y,_)}return null}function m(h,y,x,_){for(var E=null,T=null,w=y,b=y=0,O=null;w!==null&&b<x.length;b++){w.index>b?(O=w,w=null):O=w.sibling;var S=d(h,w,x[b],_);if(S===null){w===null&&(w=O);break}t&&w&&S.alternate===null&&e(h,w),y=o(S,y,b),T===null?E=S:T.sibling=S,T=S,w=O}if(b===x.length)return n(h,w),zt&&oo(h,b),E;if(w===null){for(;b<x.length;b++)w=f(h,x[b],_),w!==null&&(y=o(w,y,b),T===null?E=w:T.sibling=w,T=w);return zt&&oo(h,b),E}for(w=i(h,w);b<x.length;b++)O=p(w,h,b,x[b],_),O!==null&&(t&&O.alternate!==null&&w.delete(O.key===null?b:O.key),y=o(O,y,b),T===null?E=O:T.sibling=O,T=O);return t&&w.forEach(function(M){return e(h,M)}),zt&&oo(h,b),E}function v(h,y,x,_){var E=js(x);if(typeof E!="function")throw Error(Me(150));if(x=E.call(x),x==null)throw Error(Me(151));for(var T=E=null,w=y,b=y=0,O=null,S=x.next();w!==null&&!S.done;b++,S=x.next()){w.index>b?(O=w,w=null):O=w.sibling;var M=d(h,w,S.value,_);if(M===null){w===null&&(w=O);break}t&&w&&M.alternate===null&&e(h,w),y=o(M,y,b),T===null?E=M:T.sibling=M,T=M,w=O}if(S.done)return n(h,w),zt&&oo(h,b),E;if(w===null){for(;!S.done;b++,S=x.next())S=f(h,S.value,_),S!==null&&(y=o(S,y,b),T===null?E=S:T.sibling=S,T=S);return zt&&oo(h,b),E}for(w=i(h,w);!S.done;b++,S=x.next())S=p(w,h,b,S.value,_),S!==null&&(t&&S.alternate!==null&&w.delete(S.key===null?b:S.key),y=o(S,y,b),T===null?E=S:T.sibling=S,T=S);return t&&w.forEach(function(C){return e(h,C)}),zt&&oo(h,b),E}function g(h,y,x,_){if(typeof x=="object"&&x!==null&&x.type===ts&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case hl:e:{for(var E=x.key,T=y;T!==null;){if(T.key===E){if(E=x.type,E===ts){if(T.tag===7){n(h,T.sibling),y=r(T,x.props.children),y.return=h,h=y;break e}}else if(T.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===wr&&Qm(E)===T.type){n(h,T.sibling),y=r(T,x.props),y.ref=Zs(h,T,x),y.return=h,h=y;break e}n(h,T);break}else e(h,T);T=T.sibling}x.type===ts?(y=xo(x.props.children,h.mode,_,x.key),y.return=h,h=y):(_=yc(x.type,x.key,x.props,null,h.mode,_),_.ref=Zs(h,y,x),_.return=h,h=_)}return s(h);case es:e:{for(T=x.key;y!==null;){if(y.key===T)if(y.tag===4&&y.stateNode.containerInfo===x.containerInfo&&y.stateNode.implementation===x.implementation){n(h,y.sibling),y=r(y,x.children||[]),y.return=h,h=y;break e}else{n(h,y);break}else e(h,y);y=y.sibling}y=od(x,h.mode,_),y.return=h,h=y}return s(h);case wr:return T=x._init,g(h,y,T(x._payload),_)}if(fa(x))return m(h,y,x,_);if(js(x))return v(h,y,x,_);wl(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,y!==null&&y.tag===6?(n(h,y.sibling),y=r(y,x),y.return=h,h=y):(n(h,y),y=rd(x,h.mode,_),y.return=h,h=y),s(h)):n(h,y)}return g}var As=xx(!0),yx=xx(!1),Hc=jr(null),Gc=null,cs=null,vp=null;function xp(){vp=cs=Gc=null}function yp(t){var e=Hc.current;Nt(Hc),t._currentValue=e}function Nh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function xs(t,e){Gc=t,vp=cs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Un=!0),t.firstContext=null)}function ci(t){var e=t._currentValue;if(vp!==t)if(t={context:t,memoizedValue:e,next:null},cs===null){if(Gc===null)throw Error(Me(308));cs=t,Gc.dependencies={lanes:0,firstContext:t}}else cs=cs.next=t;return e}var po=null;function _p(t){po===null?po=[t]:po.push(t)}function _x(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,_p(e)):(n.next=r.next,r.next=n),e.interleaved=n,lr(t,i)}function lr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var br=!1;function Sp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Sx(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ir(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Ur(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ft&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,lr(t,n)}return r=i.interleaved,r===null?(e.next=e,_p(i)):(e.next=r.next,r.next=e),i.interleaved=e,lr(t,n)}function fc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,sp(t,n)}}function Jm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?r=o=s:o=o.next=s,n=n.next}while(n!==null);o===null?r=o=e:o=o.next=e}else r=o=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:o,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Vc(t,e,n,i){var r=t.updateQueue;br=!1;var o=r.firstBaseUpdate,s=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,s===null?o=c:s.next=c,s=l;var u=t.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==s&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(o!==null){var f=r.baseState;s=0,u=c=l=null,a=o;do{var d=a.lane,p=a.eventTime;if((i&d)===d){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=t,v=a;switch(d=e,p=n,v.tag){case 1:if(m=v.payload,typeof m=="function"){f=m.call(p,f,d);break e}f=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=v.payload,d=typeof m=="function"?m.call(p,f,d):m,d==null)break e;f=Ht({},f,d);break e;case 2:br=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=f):u=u.next=p,s|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(u===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do s|=r.lane,r=r.next;while(r!==e)}else o===null&&(r.shared.lanes=0);wo|=s,t.lanes=s,t.memoizedState=f}}function e0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Me(191,r));r.call(i)}}}var el={},Fi=jr(el),ka=jr(el),Ba=jr(el);function mo(t){if(t===el)throw Error(Me(174));return t}function Mp(t,e){switch(Lt(Ba,e),Lt(ka,t),Lt(Fi,el),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:ph(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=ph(e,t)}Nt(Fi),Lt(Fi,e)}function Cs(){Nt(Fi),Nt(ka),Nt(Ba)}function Mx(t){mo(Ba.current);var e=mo(Fi.current),n=ph(e,t.type);e!==n&&(Lt(ka,t),Lt(Fi,n))}function wp(t){ka.current===t&&(Nt(Fi),Nt(ka))}var kt=jr(0);function Wc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Qu=[];function bp(){for(var t=0;t<Qu.length;t++)Qu[t]._workInProgressVersionPrimary=null;Qu.length=0}var pc=hr.ReactCurrentDispatcher,Ju=hr.ReactCurrentBatchConfig,Mo=0,Bt=null,Qt=null,sn=null,$c=!1,Ma=!1,Ha=0,dS=0;function xn(){throw Error(Me(321))}function Ep(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ai(t[n],e[n]))return!1;return!0}function Tp(t,e,n,i,r,o){if(Mo=o,Bt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,pc.current=t===null||t.memoizedState===null?mS:gS,t=n(i,r),Ma){o=0;do{if(Ma=!1,Ha=0,25<=o)throw Error(Me(301));o+=1,sn=Qt=null,e.updateQueue=null,pc.current=vS,t=n(i,r)}while(Ma)}if(pc.current=jc,e=Qt!==null&&Qt.next!==null,Mo=0,sn=Qt=Bt=null,$c=!1,e)throw Error(Me(300));return t}function Ap(){var t=Ha!==0;return Ha=0,t}function Li(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Bt.memoizedState=sn=t:sn=sn.next=t,sn}function ui(){if(Qt===null){var t=Bt.alternate;t=t!==null?t.memoizedState:null}else t=Qt.next;var e=sn===null?Bt.memoizedState:sn.next;if(e!==null)sn=e,Qt=t;else{if(t===null)throw Error(Me(310));Qt=t,t={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},sn===null?Bt.memoizedState=sn=t:sn=sn.next=t}return sn}function Ga(t,e){return typeof e=="function"?e(t):e}function ed(t){var e=ui(),n=e.queue;if(n===null)throw Error(Me(311));n.lastRenderedReducer=t;var i=Qt,r=i.baseQueue,o=n.pending;if(o!==null){if(r!==null){var s=r.next;r.next=o.next,o.next=s}i.baseQueue=r=o,n.pending=null}if(r!==null){o=r.next,i=i.baseState;var a=s=null,l=null,c=o;do{var u=c.lane;if((Mo&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var f={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,s=i):l=l.next=f,Bt.lanes|=u,wo|=u}c=c.next}while(c!==null&&c!==o);l===null?s=i:l.next=a,Ai(i,e.memoizedState)||(Un=!0),e.memoizedState=i,e.baseState=s,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do o=r.lane,Bt.lanes|=o,wo|=o,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function td(t){var e=ui(),n=e.queue;if(n===null)throw Error(Me(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,o=e.memoizedState;if(r!==null){n.pending=null;var s=r=r.next;do o=t(o,s.action),s=s.next;while(s!==r);Ai(o,e.memoizedState)||(Un=!0),e.memoizedState=o,e.baseQueue===null&&(e.baseState=o),n.lastRenderedState=o}return[o,i]}function wx(){}function bx(t,e){var n=Bt,i=ui(),r=e(),o=!Ai(i.memoizedState,r);if(o&&(i.memoizedState=r,Un=!0),i=i.queue,Cp(Ax.bind(null,n,i,t),[t]),i.getSnapshot!==e||o||sn!==null&&sn.memoizedState.tag&1){if(n.flags|=2048,Va(9,Tx.bind(null,n,i,r,e),void 0,null),cn===null)throw Error(Me(349));Mo&30||Ex(n,e,r)}return r}function Ex(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Tx(t,e,n,i){e.value=n,e.getSnapshot=i,Cx(e)&&Rx(t)}function Ax(t,e,n){return n(function(){Cx(e)&&Rx(t)})}function Cx(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ai(t,n)}catch(i){return!0}}function Rx(t){var e=lr(t,1);e!==null&&Ei(e,t,1,-1)}function t0(t){var e=Li();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:t},e.queue=t,t=t.dispatch=pS.bind(null,Bt,t),[e.memoizedState,t]}function Va(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Px(){return ui().memoizedState}function mc(t,e,n,i){var r=Li();Bt.flags|=t,r.memoizedState=Va(1|e,n,void 0,i===void 0?null:i)}function pu(t,e,n,i){var r=ui();i=i===void 0?null:i;var o=void 0;if(Qt!==null){var s=Qt.memoizedState;if(o=s.destroy,i!==null&&Ep(i,s.deps)){r.memoizedState=Va(e,n,o,i);return}}Bt.flags|=t,r.memoizedState=Va(1|e,n,o,i)}function n0(t,e){return mc(8390656,8,t,e)}function Cp(t,e){return pu(2048,8,t,e)}function Lx(t,e){return pu(4,2,t,e)}function Dx(t,e){return pu(4,4,t,e)}function Ix(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Nx(t,e,n){return n=n!=null?n.concat([t]):null,pu(4,4,Ix.bind(null,e,t),n)}function Rp(){}function Ux(t,e){var n=ui();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ep(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Ox(t,e){var n=ui();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ep(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Fx(t,e,n){return Mo&21?(Ai(n,e)||(n=Gv(),Bt.lanes|=n,wo|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Un=!0),t.memoizedState=n)}function hS(t,e){var n=_t;_t=n!==0&&4>n?n:4,t(!0);var i=Ju.transition;Ju.transition={};try{t(!1),e()}finally{_t=n,Ju.transition=i}}function zx(){return ui().memoizedState}function fS(t,e,n){var i=Fr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},kx(t))Bx(e,n);else if(n=_x(t,e,n,i),n!==null){var r=Rn();Ei(n,t,i,r),Hx(n,e,i)}}function pS(t,e,n){var i=Fr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(kx(t))Bx(e,r);else{var o=t.alternate;if(t.lanes===0&&(o===null||o.lanes===0)&&(o=e.lastRenderedReducer,o!==null))try{var s=e.lastRenderedState,a=o(s,n);if(r.hasEagerState=!0,r.eagerState=a,Ai(a,s)){var l=e.interleaved;l===null?(r.next=r,_p(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch(c){}finally{}n=_x(t,e,r,i),n!==null&&(r=Rn(),Ei(n,t,i,r),Hx(n,e,i))}}function kx(t){var e=t.alternate;return t===Bt||e!==null&&e===Bt}function Bx(t,e){Ma=$c=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Hx(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,sp(t,n)}}var jc={readContext:ci,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},mS={readContext:ci,useCallback:function(t,e){return Li().memoizedState=[t,e===void 0?null:e],t},useContext:ci,useEffect:n0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,mc(4194308,4,Ix.bind(null,e,t),n)},useLayoutEffect:function(t,e){return mc(4194308,4,t,e)},useInsertionEffect:function(t,e){return mc(4,2,t,e)},useMemo:function(t,e){var n=Li();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Li();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=fS.bind(null,Bt,t),[i.memoizedState,t]},useRef:function(t){var e=Li();return t={current:t},e.memoizedState=t},useState:t0,useDebugValue:Rp,useDeferredValue:function(t){return Li().memoizedState=t},useTransition:function(){var t=t0(!1),e=t[0];return t=hS.bind(null,t[1]),Li().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Bt,r=Li();if(zt){if(n===void 0)throw Error(Me(407));n=n()}else{if(n=e(),cn===null)throw Error(Me(349));Mo&30||Ex(i,e,n)}r.memoizedState=n;var o={value:n,getSnapshot:e};return r.queue=o,n0(Ax.bind(null,i,o,t),[t]),i.flags|=2048,Va(9,Tx.bind(null,i,o,n,e),void 0,null),n},useId:function(){var t=Li(),e=cn.identifierPrefix;if(zt){var n=Ji,i=Qi;n=(i&~(1<<32-bi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ha++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=dS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},gS={readContext:ci,useCallback:Ux,useContext:ci,useEffect:Cp,useImperativeHandle:Nx,useInsertionEffect:Lx,useLayoutEffect:Dx,useMemo:Ox,useReducer:ed,useRef:Px,useState:function(){return ed(Ga)},useDebugValue:Rp,useDeferredValue:function(t){var e=ui();return Fx(e,Qt.memoizedState,t)},useTransition:function(){var t=ed(Ga)[0],e=ui().memoizedState;return[t,e]},useMutableSource:wx,useSyncExternalStore:bx,useId:zx,unstable_isNewReconciler:!1},vS={readContext:ci,useCallback:Ux,useContext:ci,useEffect:Cp,useImperativeHandle:Nx,useInsertionEffect:Lx,useLayoutEffect:Dx,useMemo:Ox,useReducer:td,useRef:Px,useState:function(){return td(Ga)},useDebugValue:Rp,useDeferredValue:function(t){var e=ui();return Qt===null?e.memoizedState=t:Fx(e,Qt.memoizedState,t)},useTransition:function(){var t=td(Ga)[0],e=ui().memoizedState;return[t,e]},useMutableSource:wx,useSyncExternalStore:bx,useId:zx,unstable_isNewReconciler:!1};function vi(t,e){if(t&&t.defaultProps){e=Ht({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Uh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ht({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var mu={isMounted:function(t){return(t=t._reactInternals)?Ao(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Rn(),r=Fr(t),o=ir(i,r);o.payload=e,n!=null&&(o.callback=n),e=Ur(t,o,r),e!==null&&(Ei(e,t,r,i),fc(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Rn(),r=Fr(t),o=ir(i,r);o.tag=1,o.payload=e,n!=null&&(o.callback=n),e=Ur(t,o,r),e!==null&&(Ei(e,t,r,i),fc(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Rn(),i=Fr(t),r=ir(n,i);r.tag=2,e!=null&&(r.callback=e),e=Ur(t,r,i),e!==null&&(Ei(e,t,i,n),fc(e,t,i))}};function i0(t,e,n,i,r,o,s){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,o,s):e.prototype&&e.prototype.isPureReactComponent?!Ua(n,i)||!Ua(r,o):!0}function Gx(t,e,n){var i=!1,r=Wr,o=e.contextType;return typeof o=="object"&&o!==null?o=ci(o):(r=Fn(e)?_o:bn.current,i=e.contextTypes,o=(i=i!=null)?Es(t,r):Wr),e=new e(n,o),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=mu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=o),e}function r0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&mu.enqueueReplaceState(e,e.state,null)}function Oh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Sp(t);var o=e.contextType;typeof o=="object"&&o!==null?r.context=ci(o):(o=Fn(e)?_o:bn.current,r.context=Es(t,o)),r.state=t.memoizedState,o=e.getDerivedStateFromProps,typeof o=="function"&&(Uh(t,e,o,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&mu.enqueueReplaceState(r,r.state,null),Vc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Rs(t,e){try{var n="",i=e;do n+=$_(i),i=i.return;while(i);var r=n}catch(o){r=`
Error generating stack: `+o.message+`
`+o.stack}return{value:t,source:e,stack:r,digest:null}}function nd(t,e,n){return{value:t,source:null,stack:n!=null?n:null,digest:e!=null?e:null}}function Fh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var xS=typeof WeakMap=="function"?WeakMap:Map;function Vx(t,e,n){n=ir(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Yc||(Yc=!0,Xh=i),Fh(t,e)},n}function Wx(t,e,n){n=ir(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Fh(t,e)}}var o=t.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Fh(t,e),typeof i!="function"&&(Or===null?Or=new Set([this]):Or.add(this));var s=e.stack;this.componentDidCatch(e.value,{componentStack:s!==null?s:""})}),n}function o0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new xS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=DS.bind(null,t,e,n),e.then(t,t))}function s0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function a0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ir(-1,1),e.tag=2,Ur(n,e,1))),n.lanes|=1),t)}var yS=hr.ReactCurrentOwner,Un=!1;function Cn(t,e,n,i){e.child=t===null?yx(e,null,n,i):As(e,t.child,n,i)}function l0(t,e,n,i,r){n=n.render;var o=e.ref;return xs(e,r),i=Tp(t,e,n,i,o,r),n=Ap(),t!==null&&!Un?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,cr(t,e,r)):(zt&&n&&pp(e),e.flags|=1,Cn(t,e,i,r),e.child)}function c0(t,e,n,i,r){if(t===null){var o=n.type;return typeof o=="function"&&!Fp(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=o,$x(t,e,o,i,r)):(t=yc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(o=t.child,!(t.lanes&r)){var s=o.memoizedProps;if(n=n.compare,n=n!==null?n:Ua,n(s,i)&&t.ref===e.ref)return cr(t,e,r)}return e.flags|=1,t=zr(o,i),t.ref=e.ref,t.return=e,e.child=t}function $x(t,e,n,i,r){if(t!==null){var o=t.memoizedProps;if(Ua(o,i)&&t.ref===e.ref)if(Un=!1,e.pendingProps=i=o,(t.lanes&r)!==0)t.flags&131072&&(Un=!0);else return e.lanes=t.lanes,cr(t,e,r)}return zh(t,e,n,i,r)}function jx(t,e,n){var i=e.pendingProps,r=i.children,o=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Lt(ds,jn),jn|=n;else{if(!(n&1073741824))return t=o!==null?o.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Lt(ds,jn),jn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=o!==null?o.baseLanes:n,Lt(ds,jn),jn|=i}else o!==null?(i=o.baseLanes|n,e.memoizedState=null):i=n,Lt(ds,jn),jn|=i;return Cn(t,e,r,n),e.child}function Xx(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function zh(t,e,n,i,r){var o=Fn(n)?_o:bn.current;return o=Es(e,o),xs(e,r),n=Tp(t,e,n,i,o,r),i=Ap(),t!==null&&!Un?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,cr(t,e,r)):(zt&&i&&pp(e),e.flags|=1,Cn(t,e,n,r),e.child)}function u0(t,e,n,i,r){if(Fn(n)){var o=!0;zc(e)}else o=!1;if(xs(e,r),e.stateNode===null)gc(t,e),Gx(e,n,i),Oh(e,n,i,r),i=!0;else if(t===null){var s=e.stateNode,a=e.memoizedProps;s.props=a;var l=s.context,c=n.contextType;typeof c=="object"&&c!==null?c=ci(c):(c=Fn(n)?_o:bn.current,c=Es(e,c));var u=n.getDerivedStateFromProps,f=typeof u=="function"||typeof s.getSnapshotBeforeUpdate=="function";f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==i||l!==c)&&r0(e,s,i,c),br=!1;var d=e.memoizedState;s.state=d,Vc(e,i,s,r),l=e.memoizedState,a!==i||d!==l||On.current||br?(typeof u=="function"&&(Uh(e,n,u,i),l=e.memoizedState),(a=br||i0(e,n,a,i,d,l,c))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),s.props=i,s.state=l,s.context=c,i=a):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,Sx(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:vi(e.type,a),s.props=c,f=e.pendingProps,d=s.context,l=n.contextType,typeof l=="object"&&l!==null?l=ci(l):(l=Fn(n)?_o:bn.current,l=Es(e,l));var p=n.getDerivedStateFromProps;(u=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==f||d!==l)&&r0(e,s,i,l),br=!1,d=e.memoizedState,s.state=d,Vc(e,i,s,r);var m=e.memoizedState;a!==f||d!==m||On.current||br?(typeof p=="function"&&(Uh(e,n,p,i),m=e.memoizedState),(c=br||i0(e,n,c,i,d,m,l)||!1)?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,m,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,m,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),s.props=i,s.state=m,s.context=l,i=c):(typeof s.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return kh(t,e,n,i,o,r)}function kh(t,e,n,i,r,o){Xx(t,e);var s=(e.flags&128)!==0;if(!i&&!s)return r&&qm(e,n,!1),cr(t,e,o);i=e.stateNode,yS.current=e;var a=s&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&s?(e.child=As(e,t.child,null,o),e.child=As(e,null,a,o)):Cn(t,e,a,o),e.memoizedState=i.state,r&&qm(e,n,!0),e.child}function Yx(t){var e=t.stateNode;e.pendingContext?Ym(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Ym(t,e.context,!1),Mp(t,e.containerInfo)}function d0(t,e,n,i,r){return Ts(),gp(r),e.flags|=256,Cn(t,e,n,i),e.child}var Bh={dehydrated:null,treeContext:null,retryLane:0};function Hh(t){return{baseLanes:t,cachePool:null,transitions:null}}function qx(t,e,n){var i=e.pendingProps,r=kt.current,o=!1,s=(e.flags&128)!==0,a;if((a=s)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(o=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Lt(kt,r&1),t===null)return Ih(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(s=i.children,t=i.fallback,o?(i=e.mode,o=e.child,s={mode:"hidden",children:s},!(i&1)&&o!==null?(o.childLanes=0,o.pendingProps=s):o=xu(s,i,0,null),t=xo(t,i,n,null),o.return=e,t.return=e,o.sibling=t,e.child=o,e.child.memoizedState=Hh(n),e.memoizedState=Bh,t):Pp(e,s));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return _S(t,e,s,i,a,r,n);if(o){o=i.fallback,s=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(s&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=zr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?o=zr(a,o):(o=xo(o,s,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,i=o,o=e.child,s=t.child.memoizedState,s=s===null?Hh(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},o.memoizedState=s,o.childLanes=t.childLanes&~n,e.memoizedState=Bh,i}return o=t.child,t=o.sibling,i=zr(o,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Pp(t,e){return e=xu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function bl(t,e,n,i){return i!==null&&gp(i),As(e,t.child,null,n),t=Pp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function _S(t,e,n,i,r,o,s){if(n)return e.flags&256?(e.flags&=-257,i=nd(Error(Me(422))),bl(t,e,s,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(o=i.fallback,r=e.mode,i=xu({mode:"visible",children:i.children},r,0,null),o=xo(o,r,s,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,e.mode&1&&As(e,t.child,null,s),e.child.memoizedState=Hh(s),e.memoizedState=Bh,o);if(!(e.mode&1))return bl(t,e,s,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,o=Error(Me(419)),i=nd(o,i,void 0),bl(t,e,s,i)}if(a=(s&t.childLanes)!==0,Un||a){if(i=cn,i!==null){switch(s&-s){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|s)?0:r,r!==0&&r!==o.retryLane&&(o.retryLane=r,lr(t,r),Ei(i,t,r,-1))}return Op(),i=nd(Error(Me(421))),bl(t,e,s,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=IS.bind(null,t),r._reactRetry=e,null):(t=o.treeContext,Xn=Nr(r.nextSibling),Yn=e,zt=!0,_i=null,t!==null&&(ti[ni++]=Qi,ti[ni++]=Ji,ti[ni++]=So,Qi=t.id,Ji=t.overflow,So=e),e=Pp(e,i.children),e.flags|=4096,e)}function h0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Nh(t.return,e,n)}function id(t,e,n,i,r){var o=t.memoizedState;o===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=i,o.tail=n,o.tailMode=r)}function Kx(t,e,n){var i=e.pendingProps,r=i.revealOrder,o=i.tail;if(Cn(t,e,i.children,n),i=kt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&h0(t,n,e);else if(t.tag===19)h0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Lt(kt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Wc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),id(e,!1,r,n,o);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Wc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}id(e,!0,n,null,o);break;case"together":id(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function gc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function cr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),wo|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Me(153));if(e.child!==null){for(t=e.child,n=zr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=zr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function SS(t,e,n){switch(e.tag){case 3:Yx(e),Ts();break;case 5:Mx(e);break;case 1:Fn(e.type)&&zc(e);break;case 4:Mp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Lt(Hc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Lt(kt,kt.current&1),e.flags|=128,null):n&e.child.childLanes?qx(t,e,n):(Lt(kt,kt.current&1),t=cr(t,e,n),t!==null?t.sibling:null);Lt(kt,kt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Kx(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Lt(kt,kt.current),i)break;return null;case 22:case 23:return e.lanes=0,jx(t,e,n)}return cr(t,e,n)}var Zx,Gh,Qx,Jx;Zx=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Gh=function(){};Qx=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,mo(Fi.current);var o=null;switch(n){case"input":r=uh(t,r),i=uh(t,i),o=[];break;case"select":r=Ht({},r,{value:void 0}),i=Ht({},i,{value:void 0}),o=[];break;case"textarea":r=fh(t,r),i=fh(t,i),o=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Oc)}mh(n,i);var s;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(s in a)a.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ca.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(s in a)!a.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in l)l.hasOwnProperty(s)&&a[s]!==l[s]&&(n||(n={}),n[s]=l[s])}else n||(o||(o=[]),o.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(o=o||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(o=o||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ca.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&It("scroll",t),o||a===l||(o=[])):(o=o||[]).push(c,l))}n&&(o=o||[]).push("style",n);var c=o;(e.updateQueue=c)&&(e.flags|=4)}};Jx=function(t,e,n,i){n!==i&&(e.flags|=4)};function Qs(t,e){if(!zt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function yn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function MS(t,e,n){var i=e.pendingProps;switch(mp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(e),null;case 1:return Fn(e.type)&&Fc(),yn(e),null;case 3:return i=e.stateNode,Cs(),Nt(On),Nt(bn),bp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ml(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,_i!==null&&(Kh(_i),_i=null))),Gh(t,e),yn(e),null;case 5:wp(e);var r=mo(Ba.current);if(n=e.type,t!==null&&e.stateNode!=null)Qx(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Me(166));return yn(e),null}if(t=mo(Fi.current),Ml(e)){i=e.stateNode,n=e.type;var o=e.memoizedProps;switch(i[Ii]=e,i[za]=o,t=(e.mode&1)!==0,n){case"dialog":It("cancel",i),It("close",i);break;case"iframe":case"object":case"embed":It("load",i);break;case"video":case"audio":for(r=0;r<ma.length;r++)It(ma[r],i);break;case"source":It("error",i);break;case"img":case"image":case"link":It("error",i),It("load",i);break;case"details":It("toggle",i);break;case"input":Sm(i,o),It("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!o.multiple},It("invalid",i);break;case"textarea":wm(i,o),It("invalid",i)}mh(n,o),r=null;for(var s in o)if(o.hasOwnProperty(s)){var a=o[s];s==="children"?typeof a=="string"?i.textContent!==a&&(o.suppressHydrationWarning!==!0&&Sl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&Sl(i.textContent,a,t),r=["children",""+a]):Ca.hasOwnProperty(s)&&a!=null&&s==="onScroll"&&It("scroll",i)}switch(n){case"input":fl(i),Mm(i,o,!0);break;case"textarea":fl(i),bm(i);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(i.onclick=Oc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{s=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Av(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=s.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=s.createElement(n,{is:i.is}):(t=s.createElement(n),n==="select"&&(s=t,i.multiple?s.multiple=!0:i.size&&(s.size=i.size))):t=s.createElementNS(t,n),t[Ii]=e,t[za]=i,Zx(t,e,!1,!1),e.stateNode=t;e:{switch(s=gh(n,i),n){case"dialog":It("cancel",t),It("close",t),r=i;break;case"iframe":case"object":case"embed":It("load",t),r=i;break;case"video":case"audio":for(r=0;r<ma.length;r++)It(ma[r],t);r=i;break;case"source":It("error",t),r=i;break;case"img":case"image":case"link":It("error",t),It("load",t),r=i;break;case"details":It("toggle",t),r=i;break;case"input":Sm(t,i),r=uh(t,i),It("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Ht({},i,{value:void 0}),It("invalid",t);break;case"textarea":wm(t,i),r=fh(t,i),It("invalid",t);break;default:r=i}mh(n,r),a=r;for(o in a)if(a.hasOwnProperty(o)){var l=a[o];o==="style"?Pv(t,l):o==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Cv(t,l)):o==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ra(t,l):typeof l=="number"&&Ra(t,""+l):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Ca.hasOwnProperty(o)?l!=null&&o==="onScroll"&&It("scroll",t):l!=null&&ep(t,o,l,s))}switch(n){case"input":fl(t),Mm(t,i,!1);break;case"textarea":fl(t),bm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Vr(i.value));break;case"select":t.multiple=!!i.multiple,o=i.value,o!=null?ps(t,!!i.multiple,o,!1):i.defaultValue!=null&&ps(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Oc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return yn(e),null;case 6:if(t&&e.stateNode!=null)Jx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Me(166));if(n=mo(Ba.current),mo(Fi.current),Ml(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ii]=e,(o=i.nodeValue!==n)&&(t=Yn,t!==null))switch(t.tag){case 3:Sl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Sl(i.nodeValue,n,(t.mode&1)!==0)}o&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ii]=e,e.stateNode=i}return yn(e),null;case 13:if(Nt(kt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(zt&&Xn!==null&&e.mode&1&&!(e.flags&128))vx(),Ts(),e.flags|=98560,o=!1;else if(o=Ml(e),i!==null&&i.dehydrated!==null){if(t===null){if(!o)throw Error(Me(318));if(o=e.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(Me(317));o[Ii]=e}else Ts(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;yn(e),o=!1}else _i!==null&&(Kh(_i),_i=null),o=!0;if(!o)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||kt.current&1?Jt===0&&(Jt=3):Op())),e.updateQueue!==null&&(e.flags|=4),yn(e),null);case 4:return Cs(),Gh(t,e),t===null&&Oa(e.stateNode.containerInfo),yn(e),null;case 10:return yp(e.type._context),yn(e),null;case 17:return Fn(e.type)&&Fc(),yn(e),null;case 19:if(Nt(kt),o=e.memoizedState,o===null)return yn(e),null;if(i=(e.flags&128)!==0,s=o.rendering,s===null)if(i)Qs(o,!1);else{if(Jt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(s=Wc(t),s!==null){for(e.flags|=128,Qs(o,!1),i=s.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)o=n,t=i,o.flags&=14680066,s=o.alternate,s===null?(o.childLanes=0,o.lanes=t,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=s.childLanes,o.lanes=s.lanes,o.child=s.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=s.memoizedProps,o.memoizedState=s.memoizedState,o.updateQueue=s.updateQueue,o.type=s.type,t=s.dependencies,o.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Lt(kt,kt.current&1|2),e.child}t=t.sibling}o.tail!==null&&Yt()>Ps&&(e.flags|=128,i=!0,Qs(o,!1),e.lanes=4194304)}else{if(!i)if(t=Wc(s),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Qs(o,!0),o.tail===null&&o.tailMode==="hidden"&&!s.alternate&&!zt)return yn(e),null}else 2*Yt()-o.renderingStartTime>Ps&&n!==1073741824&&(e.flags|=128,i=!0,Qs(o,!1),e.lanes=4194304);o.isBackwards?(s.sibling=e.child,e.child=s):(n=o.last,n!==null?n.sibling=s:e.child=s,o.last=s)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Yt(),e.sibling=null,n=kt.current,Lt(kt,i?n&1|2:n&1),e):(yn(e),null);case 22:case 23:return Up(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?jn&1073741824&&(yn(e),e.subtreeFlags&6&&(e.flags|=8192)):yn(e),null;case 24:return null;case 25:return null}throw Error(Me(156,e.tag))}function wS(t,e){switch(mp(e),e.tag){case 1:return Fn(e.type)&&Fc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Cs(),Nt(On),Nt(bn),bp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return wp(e),null;case 13:if(Nt(kt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Me(340));Ts()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Nt(kt),null;case 4:return Cs(),null;case 10:return yp(e.type._context),null;case 22:case 23:return Up(),null;case 24:return null;default:return null}}var El=!1,wn=!1,bS=typeof WeakSet=="function"?WeakSet:Set,ke=null;function us(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Gt(t,e,i)}else n.current=null}function Vh(t,e,n){try{n()}catch(i){Gt(t,e,i)}}var f0=!1;function ES(t,e){if(Th=Ic,t=rx(),fp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{n.nodeType,o.nodeType}catch(_){n=null;break e}var s=0,a=-1,l=-1,c=0,u=0,f=t,d=null;t:for(;;){for(var p;f!==n||r!==0&&f.nodeType!==3||(a=s+r),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(p=f.firstChild)!==null;)d=f,f=p;for(;;){if(f===t)break t;if(d===n&&++c===r&&(a=s),d===o&&++u===i&&(l=s),(p=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ah={focusedElem:t,selectionRange:n},Ic=!1,ke=e;ke!==null;)if(e=ke,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ke=t;else for(;ke!==null;){e=ke;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var v=m.memoizedProps,g=m.memoizedState,h=e.stateNode,y=h.getSnapshotBeforeUpdate(e.elementType===e.type?v:vi(e.type,v),g);h.__reactInternalSnapshotBeforeUpdate=y}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Me(163))}}catch(_){Gt(e,e.return,_)}if(t=e.sibling,t!==null){t.return=e.return,ke=t;break}ke=e.return}return m=f0,f0=!1,m}function wa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var o=r.destroy;r.destroy=void 0,o!==void 0&&Vh(e,n,o)}r=r.next}while(r!==i)}}function gu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Wh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function ey(t){var e=t.alternate;e!==null&&(t.alternate=null,ey(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ii],delete e[za],delete e[Ph],delete e[aS],delete e[lS])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ty(t){return t.tag===5||t.tag===3||t.tag===4}function p0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ty(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function $h(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Oc));else if(i!==4&&(t=t.child,t!==null))for($h(t,e,n),t=t.sibling;t!==null;)$h(t,e,n),t=t.sibling}function jh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(jh(t,e,n),t=t.sibling;t!==null;)jh(t,e,n),t=t.sibling}var fn=null,yi=!1;function pr(t,e,n){for(n=n.child;n!==null;)ny(t,e,n),n=n.sibling}function ny(t,e,n){if(Oi&&typeof Oi.onCommitFiberUnmount=="function")try{Oi.onCommitFiberUnmount(lu,n)}catch(a){}switch(n.tag){case 5:wn||us(n,e);case 6:var i=fn,r=yi;fn=null,pr(t,e,n),fn=i,yi=r,fn!==null&&(yi?(t=fn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):fn.removeChild(n.stateNode));break;case 18:fn!==null&&(yi?(t=fn,n=n.stateNode,t.nodeType===8?Ku(t.parentNode,n):t.nodeType===1&&Ku(t,n),Ia(t)):Ku(fn,n.stateNode));break;case 4:i=fn,r=yi,fn=n.stateNode.containerInfo,yi=!0,pr(t,e,n),fn=i,yi=r;break;case 0:case 11:case 14:case 15:if(!wn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var o=r,s=o.destroy;o=o.tag,s!==void 0&&(o&2||o&4)&&Vh(n,e,s),r=r.next}while(r!==i)}pr(t,e,n);break;case 1:if(!wn&&(us(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Gt(n,e,a)}pr(t,e,n);break;case 21:pr(t,e,n);break;case 22:n.mode&1?(wn=(i=wn)||n.memoizedState!==null,pr(t,e,n),wn=i):pr(t,e,n);break;default:pr(t,e,n)}}function m0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new bS),e.forEach(function(i){var r=NS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function fi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var o=t,s=e,a=s;e:for(;a!==null;){switch(a.tag){case 5:fn=a.stateNode,yi=!1;break e;case 3:fn=a.stateNode.containerInfo,yi=!0;break e;case 4:fn=a.stateNode.containerInfo,yi=!0;break e}a=a.return}if(fn===null)throw Error(Me(160));ny(o,s,r),fn=null,yi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Gt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)iy(e,t),e=e.sibling}function iy(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(fi(e,t),Pi(t),i&4){try{wa(3,t,t.return),gu(3,t)}catch(v){Gt(t,t.return,v)}try{wa(5,t,t.return)}catch(v){Gt(t,t.return,v)}}break;case 1:fi(e,t),Pi(t),i&512&&n!==null&&us(n,n.return);break;case 5:if(fi(e,t),Pi(t),i&512&&n!==null&&us(n,n.return),t.flags&32){var r=t.stateNode;try{Ra(r,"")}catch(v){Gt(t,t.return,v)}}if(i&4&&(r=t.stateNode,r!=null)){var o=t.memoizedProps,s=n!==null?n.memoizedProps:o,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&o.type==="radio"&&o.name!=null&&Ev(r,o),gh(a,s);var c=gh(a,o);for(s=0;s<l.length;s+=2){var u=l[s],f=l[s+1];u==="style"?Pv(r,f):u==="dangerouslySetInnerHTML"?Cv(r,f):u==="children"?Ra(r,f):ep(r,u,f,c)}switch(a){case"input":dh(r,o);break;case"textarea":Tv(r,o);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!o.multiple;var p=o.value;p!=null?ps(r,!!o.multiple,p,!1):d!==!!o.multiple&&(o.defaultValue!=null?ps(r,!!o.multiple,o.defaultValue,!0):ps(r,!!o.multiple,o.multiple?[]:"",!1))}r[za]=o}catch(v){Gt(t,t.return,v)}}break;case 6:if(fi(e,t),Pi(t),i&4){if(t.stateNode===null)throw Error(Me(162));r=t.stateNode,o=t.memoizedProps;try{r.nodeValue=o}catch(v){Gt(t,t.return,v)}}break;case 3:if(fi(e,t),Pi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ia(e.containerInfo)}catch(v){Gt(t,t.return,v)}break;case 4:fi(e,t),Pi(t);break;case 13:fi(e,t),Pi(t),r=t.child,r.flags&8192&&(o=r.memoizedState!==null,r.stateNode.isHidden=o,!o||r.alternate!==null&&r.alternate.memoizedState!==null||(Ip=Yt())),i&4&&m0(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(wn=(c=wn)||u,fi(e,t),wn=c):fi(e,t),Pi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&t.mode&1)for(ke=t,u=t.child;u!==null;){for(f=ke=u;ke!==null;){switch(d=ke,p=d.child,d.tag){case 0:case 11:case 14:case 15:wa(4,d,d.return);break;case 1:us(d,d.return);var m=d.stateNode;if(typeof m.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(v){Gt(i,n,v)}}break;case 5:us(d,d.return);break;case 22:if(d.memoizedState!==null){v0(f);continue}}p!==null?(p.return=d,ke=p):v0(f)}u=u.sibling}e:for(u=null,f=t;;){if(f.tag===5){if(u===null){u=f;try{r=f.stateNode,c?(o=r.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=f.stateNode,l=f.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Rv("display",s))}catch(v){Gt(t,t.return,v)}}}else if(f.tag===6){if(u===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(v){Gt(t,t.return,v)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;u===f&&(u=null),f=f.return}u===f&&(u=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:fi(e,t),Pi(t),i&4&&m0(t);break;case 21:break;default:fi(e,t),Pi(t)}}function Pi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(ty(n)){var i=n;break e}n=n.return}throw Error(Me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ra(r,""),i.flags&=-33);var o=p0(t);jh(t,o,r);break;case 3:case 4:var s=i.stateNode.containerInfo,a=p0(t);$h(t,a,s);break;default:throw Error(Me(161))}}catch(l){Gt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function TS(t,e,n){ke=t,ry(t)}function ry(t,e,n){for(var i=(t.mode&1)!==0;ke!==null;){var r=ke,o=r.child;if(r.tag===22&&i){var s=r.memoizedState!==null||El;if(!s){var a=r.alternate,l=a!==null&&a.memoizedState!==null||wn;a=El;var c=wn;if(El=s,(wn=l)&&!c)for(ke=r;ke!==null;)s=ke,l=s.child,s.tag===22&&s.memoizedState!==null?x0(r):l!==null?(l.return=s,ke=l):x0(r);for(;o!==null;)ke=o,ry(o),o=o.sibling;ke=r,El=a,wn=c}g0(t)}else r.subtreeFlags&8772&&o!==null?(o.return=r,ke=o):g0(t)}}function g0(t){for(;ke!==null;){var e=ke;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:wn||gu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!wn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:vi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var o=e.updateQueue;o!==null&&e0(e,o,i);break;case 3:var s=e.updateQueue;if(s!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}e0(e,s,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var f=u.dehydrated;f!==null&&Ia(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Me(163))}wn||e.flags&512&&Wh(e)}catch(d){Gt(e,e.return,d)}}if(e===t){ke=null;break}if(n=e.sibling,n!==null){n.return=e.return,ke=n;break}ke=e.return}}function v0(t){for(;ke!==null;){var e=ke;if(e===t){ke=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ke=n;break}ke=e.return}}function x0(t){for(;ke!==null;){var e=ke;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{gu(4,e)}catch(l){Gt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Gt(e,r,l)}}var o=e.return;try{Wh(e)}catch(l){Gt(e,o,l)}break;case 5:var s=e.return;try{Wh(e)}catch(l){Gt(e,s,l)}}}catch(l){Gt(e,e.return,l)}if(e===t){ke=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ke=a;break}ke=e.return}}var AS=Math.ceil,Xc=hr.ReactCurrentDispatcher,Lp=hr.ReactCurrentOwner,li=hr.ReactCurrentBatchConfig,ft=0,cn=null,Kt=null,mn=0,jn=0,ds=jr(0),Jt=0,Wa=null,wo=0,vu=0,Dp=0,ba=null,Nn=null,Ip=0,Ps=1/0,qi=null,Yc=!1,Xh=null,Or=null,Tl=!1,Pr=null,qc=0,Ea=0,Yh=null,vc=-1,xc=0;function Rn(){return ft&6?Yt():vc!==-1?vc:vc=Yt()}function Fr(t){return t.mode&1?ft&2&&mn!==0?mn&-mn:uS.transition!==null?(xc===0&&(xc=Gv()),xc):(t=_t,t!==0||(t=window.event,t=t===void 0?16:qv(t.type)),t):1}function Ei(t,e,n,i){if(50<Ea)throw Ea=0,Yh=null,Error(Me(185));Za(t,n,i),(!(ft&2)||t!==cn)&&(t===cn&&(!(ft&2)&&(vu|=n),Jt===4&&Tr(t,mn)),zn(t,i),n===1&&ft===0&&!(e.mode&1)&&(Ps=Yt()+500,fu&&Xr()))}function zn(t,e){var n=t.callbackNode;u1(t,e);var i=Dc(t,t===cn?mn:0);if(i===0)n!==null&&Am(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Am(n),e===1)t.tag===0?cS(y0.bind(null,t)):px(y0.bind(null,t)),oS(function(){!(ft&6)&&Xr()}),n=null;else{switch(Vv(i)){case 1:n=op;break;case 4:n=Bv;break;case 16:n=Lc;break;case 536870912:n=Hv;break;default:n=Lc}n=hy(n,oy.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function oy(t,e){if(vc=-1,xc=0,ft&6)throw Error(Me(327));var n=t.callbackNode;if(ys()&&t.callbackNode!==n)return null;var i=Dc(t,t===cn?mn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Kc(t,i);else{e=i;var r=ft;ft|=2;var o=ay();(cn!==t||mn!==e)&&(qi=null,Ps=Yt()+500,vo(t,e));do try{PS();break}catch(a){sy(t,a)}while(!0);xp(),Xc.current=o,ft=r,Kt!==null?e=0:(cn=null,mn=0,e=Jt)}if(e!==0){if(e===2&&(r=Sh(t),r!==0&&(i=r,e=qh(t,r))),e===1)throw n=Wa,vo(t,0),Tr(t,i),zn(t,Yt()),n;if(e===6)Tr(t,i);else{if(r=t.current.alternate,!(i&30)&&!CS(r)&&(e=Kc(t,i),e===2&&(o=Sh(t),o!==0&&(i=o,e=qh(t,o))),e===1))throw n=Wa,vo(t,0),Tr(t,i),zn(t,Yt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Me(345));case 2:so(t,Nn,qi);break;case 3:if(Tr(t,i),(i&130023424)===i&&(e=Ip+500-Yt(),10<e)){if(Dc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Rn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Rh(so.bind(null,t,Nn,qi),e);break}so(t,Nn,qi);break;case 4:if(Tr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var s=31-bi(i);o=1<<s,s=e[s],s>r&&(r=s),i&=~o}if(i=r,i=Yt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*AS(i/1960))-i,10<i){t.timeoutHandle=Rh(so.bind(null,t,Nn,qi),i);break}so(t,Nn,qi);break;case 5:so(t,Nn,qi);break;default:throw Error(Me(329))}}}return zn(t,Yt()),t.callbackNode===n?oy.bind(null,t):null}function qh(t,e){var n=ba;return t.current.memoizedState.isDehydrated&&(vo(t,e).flags|=256),t=Kc(t,e),t!==2&&(e=Nn,Nn=n,e!==null&&Kh(e)),t}function Kh(t){Nn===null?Nn=t:Nn.push.apply(Nn,t)}function CS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],o=r.getSnapshot;r=r.value;try{if(!Ai(o(),r))return!1}catch(s){return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Tr(t,e){for(e&=~Dp,e&=~vu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-bi(e),i=1<<n;t[n]=-1,e&=~i}}function y0(t){if(ft&6)throw Error(Me(327));ys();var e=Dc(t,0);if(!(e&1))return zn(t,Yt()),null;var n=Kc(t,e);if(t.tag!==0&&n===2){var i=Sh(t);i!==0&&(e=i,n=qh(t,i))}if(n===1)throw n=Wa,vo(t,0),Tr(t,e),zn(t,Yt()),n;if(n===6)throw Error(Me(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,so(t,Nn,qi),zn(t,Yt()),null}function Np(t,e){var n=ft;ft|=1;try{return t(e)}finally{ft=n,ft===0&&(Ps=Yt()+500,fu&&Xr())}}function bo(t){Pr!==null&&Pr.tag===0&&!(ft&6)&&ys();var e=ft;ft|=1;var n=li.transition,i=_t;try{if(li.transition=null,_t=1,t)return t()}finally{_t=i,li.transition=n,ft=e,!(ft&6)&&Xr()}}function Up(){jn=ds.current,Nt(ds)}function vo(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,rS(n)),Kt!==null)for(n=Kt.return;n!==null;){var i=n;switch(mp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Fc();break;case 3:Cs(),Nt(On),Nt(bn),bp();break;case 5:wp(i);break;case 4:Cs();break;case 13:Nt(kt);break;case 19:Nt(kt);break;case 10:yp(i.type._context);break;case 22:case 23:Up()}n=n.return}if(cn=t,Kt=t=zr(t.current,null),mn=jn=e,Jt=0,Wa=null,Dp=vu=wo=0,Nn=ba=null,po!==null){for(e=0;e<po.length;e++)if(n=po[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,o=n.pending;if(o!==null){var s=o.next;o.next=r,i.next=s}n.pending=i}po=null}return t}function sy(t,e){do{var n=Kt;try{if(xp(),pc.current=jc,$c){for(var i=Bt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}$c=!1}if(Mo=0,sn=Qt=Bt=null,Ma=!1,Ha=0,Lp.current=null,n===null||n.return===null){Jt=1,Wa=e,Kt=null;break}e:{var o=t,s=n.return,a=n,l=e;if(e=mn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,f=u.tag;if(!(u.mode&1)&&(f===0||f===11||f===15)){var d=u.alternate;d?(u.updateQueue=d.updateQueue,u.memoizedState=d.memoizedState,u.lanes=d.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=s0(s);if(p!==null){p.flags&=-257,a0(p,s,a,o,e),p.mode&1&&o0(o,c,e),e=p,l=c;var m=e.updateQueue;if(m===null){var v=new Set;v.add(l),e.updateQueue=v}else m.add(l);break e}else{if(!(e&1)){o0(o,c,e),Op();break e}l=Error(Me(426))}}else if(zt&&a.mode&1){var g=s0(s);if(g!==null){!(g.flags&65536)&&(g.flags|=256),a0(g,s,a,o,e),gp(Rs(l,a));break e}}o=l=Rs(l,a),Jt!==4&&(Jt=2),ba===null?ba=[o]:ba.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,e&=-e,o.lanes|=e;var h=Vx(o,l,e);Jm(o,h);break e;case 1:a=l;var y=o.type,x=o.stateNode;if(!(o.flags&128)&&(typeof y.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Or===null||!Or.has(x)))){o.flags|=65536,e&=-e,o.lanes|=e;var _=Wx(o,a,e);Jm(o,_);break e}}o=o.return}while(o!==null)}cy(n)}catch(E){e=E,Kt===n&&n!==null&&(Kt=n=n.return);continue}break}while(!0)}function ay(){var t=Xc.current;return Xc.current=jc,t===null?jc:t}function Op(){(Jt===0||Jt===3||Jt===2)&&(Jt=4),cn===null||!(wo&268435455)&&!(vu&268435455)||Tr(cn,mn)}function Kc(t,e){var n=ft;ft|=2;var i=ay();(cn!==t||mn!==e)&&(qi=null,vo(t,e));do try{RS();break}catch(r){sy(t,r)}while(!0);if(xp(),ft=n,Xc.current=i,Kt!==null)throw Error(Me(261));return cn=null,mn=0,Jt}function RS(){for(;Kt!==null;)ly(Kt)}function PS(){for(;Kt!==null&&!t1();)ly(Kt)}function ly(t){var e=dy(t.alternate,t,jn);t.memoizedProps=t.pendingProps,e===null?cy(t):Kt=e,Lp.current=null}function cy(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=wS(n,e),n!==null){n.flags&=32767,Kt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Jt=6,Kt=null;return}}else if(n=MS(n,e,jn),n!==null){Kt=n;return}if(e=e.sibling,e!==null){Kt=e;return}Kt=e=t}while(e!==null);Jt===0&&(Jt=5)}function so(t,e,n){var i=_t,r=li.transition;try{li.transition=null,_t=1,LS(t,e,n,i)}finally{li.transition=r,_t=i}return null}function LS(t,e,n,i){do ys();while(Pr!==null);if(ft&6)throw Error(Me(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Me(177));t.callbackNode=null,t.callbackPriority=0;var o=n.lanes|n.childLanes;if(d1(t,o),t===cn&&(Kt=cn=null,mn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Tl||(Tl=!0,hy(Lc,function(){return ys(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=li.transition,li.transition=null;var s=_t;_t=1;var a=ft;ft|=4,Lp.current=null,ES(t,n),iy(n,t),Z1(Ah),Ic=!!Th,Ah=Th=null,t.current=n,TS(n),n1(),ft=a,_t=s,li.transition=o}else t.current=n;if(Tl&&(Tl=!1,Pr=t,qc=r),o=t.pendingLanes,o===0&&(Or=null),o1(n.stateNode),zn(t,Yt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Yc)throw Yc=!1,t=Xh,Xh=null,t;return qc&1&&t.tag!==0&&ys(),o=t.pendingLanes,o&1?t===Yh?Ea++:(Ea=0,Yh=t):Ea=0,Xr(),null}function ys(){if(Pr!==null){var t=Vv(qc),e=li.transition,n=_t;try{if(li.transition=null,_t=16>t?16:t,Pr===null)var i=!1;else{if(t=Pr,Pr=null,qc=0,ft&6)throw Error(Me(331));var r=ft;for(ft|=4,ke=t.current;ke!==null;){var o=ke,s=o.child;if(ke.flags&16){var a=o.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(ke=c;ke!==null;){var u=ke;switch(u.tag){case 0:case 11:case 15:wa(8,u,o)}var f=u.child;if(f!==null)f.return=u,ke=f;else for(;ke!==null;){u=ke;var d=u.sibling,p=u.return;if(ey(u),u===c){ke=null;break}if(d!==null){d.return=p,ke=d;break}ke=p}}}var m=o.alternate;if(m!==null){var v=m.child;if(v!==null){m.child=null;do{var g=v.sibling;v.sibling=null,v=g}while(v!==null)}}ke=o}}if(o.subtreeFlags&2064&&s!==null)s.return=o,ke=s;else e:for(;ke!==null;){if(o=ke,o.flags&2048)switch(o.tag){case 0:case 11:case 15:wa(9,o,o.return)}var h=o.sibling;if(h!==null){h.return=o.return,ke=h;break e}ke=o.return}}var y=t.current;for(ke=y;ke!==null;){s=ke;var x=s.child;if(s.subtreeFlags&2064&&x!==null)x.return=s,ke=x;else e:for(s=y;ke!==null;){if(a=ke,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:gu(9,a)}}catch(E){Gt(a,a.return,E)}if(a===s){ke=null;break e}var _=a.sibling;if(_!==null){_.return=a.return,ke=_;break e}ke=a.return}}if(ft=r,Xr(),Oi&&typeof Oi.onPostCommitFiberRoot=="function")try{Oi.onPostCommitFiberRoot(lu,t)}catch(E){}i=!0}return i}finally{_t=n,li.transition=e}}return!1}function _0(t,e,n){e=Rs(n,e),e=Vx(t,e,1),t=Ur(t,e,1),e=Rn(),t!==null&&(Za(t,1,e),zn(t,e))}function Gt(t,e,n){if(t.tag===3)_0(t,t,n);else for(;e!==null;){if(e.tag===3){_0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Or===null||!Or.has(i))){t=Rs(n,t),t=Wx(e,t,1),e=Ur(e,t,1),t=Rn(),e!==null&&(Za(e,1,t),zn(e,t));break}}e=e.return}}function DS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Rn(),t.pingedLanes|=t.suspendedLanes&n,cn===t&&(mn&n)===n&&(Jt===4||Jt===3&&(mn&130023424)===mn&&500>Yt()-Ip?vo(t,0):Dp|=n),zn(t,e)}function uy(t,e){e===0&&(t.mode&1?(e=gl,gl<<=1,!(gl&130023424)&&(gl=4194304)):e=1);var n=Rn();t=lr(t,e),t!==null&&(Za(t,e,n),zn(t,n))}function IS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),uy(t,n)}function NS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Me(314))}i!==null&&i.delete(e),uy(t,n)}var dy;dy=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||On.current)Un=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Un=!1,SS(t,e,n);Un=!!(t.flags&131072)}else Un=!1,zt&&e.flags&1048576&&mx(e,Bc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;gc(t,e),t=e.pendingProps;var r=Es(e,bn.current);xs(e,n),r=Tp(null,e,i,t,r,n);var o=Ap();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Fn(i)?(o=!0,zc(e)):o=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Sp(e),r.updater=mu,e.stateNode=r,r._reactInternals=e,Oh(e,i,t,n),e=kh(null,e,i,!0,o,n)):(e.tag=0,zt&&o&&pp(e),Cn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(gc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=OS(i),t=vi(i,t),r){case 0:e=zh(null,e,i,t,n);break e;case 1:e=u0(null,e,i,t,n);break e;case 11:e=l0(null,e,i,t,n);break e;case 14:e=c0(null,e,i,vi(i.type,t),n);break e}throw Error(Me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:vi(i,r),zh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:vi(i,r),u0(t,e,i,r,n);case 3:e:{if(Yx(e),t===null)throw Error(Me(387));i=e.pendingProps,o=e.memoizedState,r=o.element,Sx(t,e),Vc(e,i,null,n);var s=e.memoizedState;if(i=s.element,o.isDehydrated)if(o={element:i,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},e.updateQueue.baseState=o,e.memoizedState=o,e.flags&256){r=Rs(Error(Me(423)),e),e=d0(t,e,i,n,r);break e}else if(i!==r){r=Rs(Error(Me(424)),e),e=d0(t,e,i,n,r);break e}else for(Xn=Nr(e.stateNode.containerInfo.firstChild),Yn=e,zt=!0,_i=null,n=yx(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ts(),i===r){e=cr(t,e,n);break e}Cn(t,e,i,n)}e=e.child}return e;case 5:return Mx(e),t===null&&Ih(e),i=e.type,r=e.pendingProps,o=t!==null?t.memoizedProps:null,s=r.children,Ch(i,r)?s=null:o!==null&&Ch(i,o)&&(e.flags|=32),Xx(t,e),Cn(t,e,s,n),e.child;case 6:return t===null&&Ih(e),null;case 13:return qx(t,e,n);case 4:return Mp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=As(e,null,i,n):Cn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:vi(i,r),l0(t,e,i,r,n);case 7:return Cn(t,e,e.pendingProps,n),e.child;case 8:return Cn(t,e,e.pendingProps.children,n),e.child;case 12:return Cn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,o=e.memoizedProps,s=r.value,Lt(Hc,i._currentValue),i._currentValue=s,o!==null)if(Ai(o.value,s)){if(o.children===r.children&&!On.current){e=cr(t,e,n);break e}}else for(o=e.child,o!==null&&(o.return=e);o!==null;){var a=o.dependencies;if(a!==null){s=o.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(o.tag===1){l=ir(-1,n&-n),l.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Nh(o.return,n,e),a.lanes|=n;break}l=l.next}}else if(o.tag===10)s=o.type===e.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(Me(341));s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),Nh(s,n,e),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===e){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}Cn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,xs(e,n),r=ci(r),i=i(r),e.flags|=1,Cn(t,e,i,n),e.child;case 14:return i=e.type,r=vi(i,e.pendingProps),r=vi(i.type,r),c0(t,e,i,r,n);case 15:return $x(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:vi(i,r),gc(t,e),e.tag=1,Fn(i)?(t=!0,zc(e)):t=!1,xs(e,n),Gx(e,i,r),Oh(e,i,r,n),kh(null,e,i,!0,t,n);case 19:return Kx(t,e,n);case 22:return jx(t,e,n)}throw Error(Me(156,e.tag))};function hy(t,e){return kv(t,e)}function US(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ri(t,e,n,i){return new US(t,e,n,i)}function Fp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function OS(t){if(typeof t=="function")return Fp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===np)return 11;if(t===ip)return 14}return 2}function zr(t,e){var n=t.alternate;return n===null?(n=ri(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function yc(t,e,n,i,r,o){var s=2;if(i=t,typeof t=="function")Fp(t)&&(s=1);else if(typeof t=="string")s=5;else e:switch(t){case ts:return xo(n.children,r,o,e);case tp:s=8,r|=8;break;case sh:return t=ri(12,n,e,r|2),t.elementType=sh,t.lanes=o,t;case ah:return t=ri(13,n,e,r),t.elementType=ah,t.lanes=o,t;case lh:return t=ri(19,n,e,r),t.elementType=lh,t.lanes=o,t;case Mv:return xu(n,r,o,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case _v:s=10;break e;case Sv:s=9;break e;case np:s=11;break e;case ip:s=14;break e;case wr:s=16,i=null;break e}throw Error(Me(130,t==null?t:typeof t,""))}return e=ri(s,n,e,r),e.elementType=t,e.type=i,e.lanes=o,e}function xo(t,e,n,i){return t=ri(7,t,i,e),t.lanes=n,t}function xu(t,e,n,i){return t=ri(22,t,i,e),t.elementType=Mv,t.lanes=n,t.stateNode={isHidden:!1},t}function rd(t,e,n){return t=ri(6,t,null,e),t.lanes=n,t}function od(t,e,n){return e=ri(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function FS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ku(0),this.expirationTimes=ku(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ku(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function zp(t,e,n,i,r,o,s,a,l){return t=new FS(t,e,n,a,l),e===1?(e=1,o===!0&&(e|=8)):e=0,o=ri(3,null,null,e),t.current=o,o.stateNode=t,o.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sp(o),t}function zS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:es,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function fy(t){if(!t)return Wr;t=t._reactInternals;e:{if(Ao(t)!==t||t.tag!==1)throw Error(Me(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Fn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Me(171))}if(t.tag===1){var n=t.type;if(Fn(n))return fx(t,n,e)}return e}function py(t,e,n,i,r,o,s,a,l){return t=zp(n,i,!0,t,r,o,s,a,l),t.context=fy(null),n=t.current,i=Rn(),r=Fr(n),o=ir(i,r),o.callback=e!=null?e:null,Ur(n,o,r),t.current.lanes=r,Za(t,r,i),zn(t,i),t}function yu(t,e,n,i){var r=e.current,o=Rn(),s=Fr(r);return n=fy(n),e.context===null?e.context=n:e.pendingContext=n,e=ir(o,s),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Ur(r,e,s),t!==null&&(Ei(t,r,s,o),fc(t,r,s)),s}function Zc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function S0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function kp(t,e){S0(t,e),(t=t.alternate)&&S0(t,e)}function kS(){return null}var my=typeof reportError=="function"?reportError:function(t){console.error(t)};function Bp(t){this._internalRoot=t}_u.prototype.render=Bp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Me(409));yu(t,e,null,null)};_u.prototype.unmount=Bp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;bo(function(){yu(null,t,null,null)}),e[ar]=null}};function _u(t){this._internalRoot=t}_u.prototype.unstable_scheduleHydration=function(t){if(t){var e=jv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Er.length&&e!==0&&e<Er[n].priority;n++);Er.splice(n,0,t),n===0&&Yv(t)}};function Hp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Su(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function M0(){}function BS(t,e,n,i,r){if(r){if(typeof i=="function"){var o=i;i=function(){var c=Zc(s);o.call(c)}}var s=py(e,i,t,0,null,!1,!1,"",M0);return t._reactRootContainer=s,t[ar]=s.current,Oa(t.nodeType===8?t.parentNode:t),bo(),s}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Zc(l);a.call(c)}}var l=zp(t,0,!1,null,null,!1,!1,"",M0);return t._reactRootContainer=l,t[ar]=l.current,Oa(t.nodeType===8?t.parentNode:t),bo(function(){yu(e,l,n,i)}),l}function Mu(t,e,n,i,r){var o=n._reactRootContainer;if(o){var s=o;if(typeof r=="function"){var a=r;r=function(){var l=Zc(s);a.call(l)}}yu(e,s,t,r)}else s=BS(n,e,t,r,i);return Zc(s)}Wv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=pa(e.pendingLanes);n!==0&&(sp(e,n|1),zn(e,Yt()),!(ft&6)&&(Ps=Yt()+500,Xr()))}break;case 13:bo(function(){var i=lr(t,1);if(i!==null){var r=Rn();Ei(i,t,1,r)}}),kp(t,1)}};ap=function(t){if(t.tag===13){var e=lr(t,134217728);if(e!==null){var n=Rn();Ei(e,t,134217728,n)}kp(t,134217728)}};$v=function(t){if(t.tag===13){var e=Fr(t),n=lr(t,e);if(n!==null){var i=Rn();Ei(n,t,e,i)}kp(t,e)}};jv=function(){return _t};Xv=function(t,e){var n=_t;try{return _t=t,e()}finally{_t=n}};xh=function(t,e,n){switch(e){case"input":if(dh(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=hu(i);if(!r)throw Error(Me(90));bv(i),dh(i,r)}}}break;case"textarea":Tv(t,n);break;case"select":e=n.value,e!=null&&ps(t,!!n.multiple,e,!1)}};Iv=Np;Nv=bo;var HS={usingClientEntryPoint:!1,Events:[Ja,os,hu,Lv,Dv,Np]},Js={findFiberByHostInstance:fo,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},GS={bundleType:Js.bundleType,version:Js.version,rendererPackageName:Js.rendererPackageName,rendererConfig:Js.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:hr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Fv(t),t===null?null:t.stateNode},findFiberByHostInstance:Js.findFiberByHostInstance||kS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"){var Al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Al.isDisabled&&Al.supportsFiber)try{lu=Al.inject(GS),Oi=Al}catch(t){}}Kn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=HS;Kn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Hp(e))throw Error(Me(200));return zS(t,e,null,n)};Kn.createRoot=function(t,e){if(!Hp(t))throw Error(Me(299));var n=!1,i="",r=my;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=zp(t,1,!1,null,null,n,!1,i,r),t[ar]=e.current,Oa(t.nodeType===8?t.parentNode:t),new Bp(e)};Kn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Me(188)):(t=Object.keys(t).join(","),Error(Me(268,t)));return t=Fv(e),t=t===null?null:t.stateNode,t};Kn.flushSync=function(t){return bo(t)};Kn.hydrate=function(t,e,n){if(!Su(e))throw Error(Me(200));return Mu(null,t,e,!0,n)};Kn.hydrateRoot=function(t,e,n){if(!Hp(t))throw Error(Me(405));var i=n!=null&&n.hydratedSources||null,r=!1,o="",s=my;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),e=py(e,null,t,1,n!=null?n:null,r,!1,o,s),t[ar]=e.current,Oa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new _u(e)};Kn.render=function(t,e,n){if(!Su(e))throw Error(Me(200));return Mu(null,t,e,!1,n)};Kn.unmountComponentAtNode=function(t){if(!Su(t))throw Error(Me(40));return t._reactRootContainer?(bo(function(){Mu(null,null,t,!1,function(){t._reactRootContainer=null,t[ar]=null})}),!0):!1};Kn.unstable_batchedUpdates=Np;Kn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Su(n))throw Error(Me(200));if(t==null||t._reactInternals===void 0)throw Error(Me(38));return Mu(t,e,n,!1,i)};Kn.version="18.3.1-next-f1338f8080-20240426";function gy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(gy)}catch(t){console.error(t)}}gy(),gv.exports=Kn;var VS=gv.exports,w0=VS;rh.createRoot=w0.createRoot,rh.hydrateRoot=w0.hydrateRoot;/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gp="169",_s={ROTATE:0,DOLLY:1,PAN:2},hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},WS=0,b0=1,$S=2,vy=1,jS=2,Yi=3,Ci=0,en=1,Pt=2,rr=0,yo=1,dt=2,E0=3,T0=4,XS=5,co=100,YS=101,qS=102,KS=103,ZS=104,QS=200,JS=201,eM=202,tM=203,Zh=204,Qh=205,nM=206,iM=207,rM=208,oM=209,sM=210,aM=211,lM=212,cM=213,uM=214,Jh=0,ef=1,tf=2,Ls=3,nf=4,rf=5,of=6,sf=7,xy=0,dM=1,hM=2,kr=0,yy=1,_y=2,Sy=3,Vp=4,fM=5,My=6,wy=7,by=300,Ds=301,Is=302,af=303,lf=304,wu=306,ur=1e3,Ui=1001,cf=1002,oi=1003,pM=1004,Cl=1005,Wt=1006,sd=1007,go=1008,mM=1008,dr=1009,Ey=1010,Ty=1011,$a=1012,Wp=1013,Eo=1014,er=1015,or=1016,$p=1017,jp=1018,Ns=1020,Ay=35902,Cy=1021,Ry=1022,Mi=1023,Py=1024,Ly=1025,Ss=1026,Us=1027,Dy=1028,Xp=1029,Iy=1030,Yp=1031,qp=1033,_c=33776,Sc=33777,Mc=33778,wc=33779,uf=35840,df=35841,hf=35842,ff=35843,pf=36196,mf=37492,gf=37496,vf=37808,xf=37809,yf=37810,_f=37811,Sf=37812,Mf=37813,wf=37814,bf=37815,Ef=37816,Tf=37817,Af=37818,Cf=37819,Rf=37820,Pf=37821,bc=36492,Lf=36494,Df=36495,Ny=36283,If=36284,Nf=36285,Uf=36286,gM=3200,vM=3201,Uy=0,xM=1,Ar="",Xt="srgb",Bi="srgb-linear",Kp="display-p3",bu="display-p3-linear",Qc="linear",Rt="srgb",Jc="rec709",eu="p3",Do=7680,A0=519,yM=512,_M=513,SM=514,Oy=515,MM=516,wM=517,bM=518,EM=519,Of=35044,TM=35048,C0="300 es",tr=2e3,tu=2001;class Co{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const o=r.indexOf(n);o!==-1&&r.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ec=Math.PI/180,Ff=180/Math.PI;function Br(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[t&255]+_n[t>>8&255]+_n[t>>16&255]+_n[t>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[n&63|128]+_n[n>>8&255]+"-"+_n[n>>16&255]+_n[n>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function pn(t,e,n){return Math.max(e,Math.min(n,t))}function AM(t,e){return(t%e+e)%e}function ad(t,e,n){return(1-n)*t+n*e}function Ni(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function wt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const CM={DEG2RAD:Ec};class Re{constructor(e=0,n=0){Re.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(pn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class at{constructor(e,n,i,r,o,s,a,l,c){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,o,s,a,l,c)}set(e,n,i,r,o,s,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=o,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,o=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],p=i[5],m=i[8],v=r[0],g=r[3],h=r[6],y=r[1],x=r[4],_=r[7],E=r[2],T=r[5],w=r[8];return o[0]=s*v+a*y+l*E,o[3]=s*g+a*x+l*T,o[6]=s*h+a*_+l*w,o[1]=c*v+u*y+f*E,o[4]=c*g+u*x+f*T,o[7]=c*h+u*_+f*w,o[2]=d*v+p*y+m*E,o[5]=d*g+p*x+m*T,o[8]=d*h+p*_+m*w,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*s*u-n*a*c-i*o*u+i*a*l+r*o*c-r*s*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*s-a*c,d=a*l-u*o,p=c*o-s*l,m=n*f+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=f*v,e[1]=(r*c-u*i)*v,e[2]=(a*i-r*s)*v,e[3]=d*v,e[4]=(u*n-r*l)*v,e[5]=(r*o-a*n)*v,e[6]=p*v,e[7]=(i*l-c*n)*v,e[8]=(s*n-i*o)*v,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,o,s,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-r*c,r*l,-r*(-c*s+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(ld.makeScale(e,n)),this}rotate(e){return this.premultiply(ld.makeRotation(-e)),this}translate(e,n){return this.premultiply(ld.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ld=new at;function Fy(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function nu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function RM(){const t=nu("canvas");return t.style.display="block",t}const R0={};function Tc(t){t in R0||(R0[t]=!0,console.warn(t))}function PM(t,e,n){return new Promise(function(i,r){function o(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}function LM(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function DM(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const P0=new at().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),L0=new at().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ea={[Bi]:{transfer:Qc,primaries:Jc,luminanceCoefficients:[.2126,.7152,.0722],toReference:t=>t,fromReference:t=>t},[Xt]:{transfer:Rt,primaries:Jc,luminanceCoefficients:[.2126,.7152,.0722],toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[bu]:{transfer:Qc,primaries:eu,luminanceCoefficients:[.2289,.6917,.0793],toReference:t=>t.applyMatrix3(L0),fromReference:t=>t.applyMatrix3(P0)},[Kp]:{transfer:Rt,primaries:eu,luminanceCoefficients:[.2289,.6917,.0793],toReference:t=>t.convertSRGBToLinear().applyMatrix3(L0),fromReference:t=>t.applyMatrix3(P0).convertLinearToSRGB()}},IM=new Set([Bi,bu]),pt={enabled:!0,_workingColorSpace:Bi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!IM.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;const i=ea[e].toReference,r=ea[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return ea[t].primaries},getTransfer:function(t){return t===Ar?Qc:ea[t].transfer},getLuminanceCoefficients:function(t,e=this._workingColorSpace){return t.fromArray(ea[e].luminanceCoefficients)}};function Ms(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function cd(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Io;class NM{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Io===void 0&&(Io=nu("canvas")),Io.width=e.width,Io.height=e.height;const i=Io.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Io}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){const n=nu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=Ms(o[s]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ms(n[i]/255)*255):n[i]=Ms(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let UM=0;class zy{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:UM++}),this.uuid=Br(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(ud(r[s].image)):o.push(ud(r[s]))}else o=ud(r);i.url=o}return n||(e.images[this.uuid]=i),i}}function ud(t){return typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap?NM.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let OM=0;class Pn extends Co{constructor(e=Pn.DEFAULT_IMAGE,n=Pn.DEFAULT_MAPPING,i=Ui,r=Ui,o=Wt,s=go,a=Mi,l=dr,c=Pn.DEFAULT_ANISOTROPY,u=Ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:OM++}),this.uuid=Br(),this.name="",this.source=new zy(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==by)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case cf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case cf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=by;Pn.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,n=0,i=0,r=1){Et.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*n+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*n+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*n+s[7]*i+s[11]*r+s[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,o;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],m=l[9],v=l[2],g=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(c+1)/2,_=(p+1)/2,E=(h+1)/2,T=(u+d)/4,w=(f+v)/4,b=(m+g)/4;return x>_&&x>E?x<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(x),r=T/i,o=w/i):_>E?_<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(_),i=T/r,o=b/r):E<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(E),i=w/o,r=b/o),this.set(i,r,o,n),this}let y=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class FM extends Co{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Et(0,0,e,n),this.scissorTest=!1,this.viewport=new Et(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new Pn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new zy(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends FM{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class ky extends Pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=oi,this.minFilter=oi,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zM extends Pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=oi,this.minFilter=oi,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ki{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,o,s,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=o[s+0],p=o[s+1],m=o[s+2],v=o[s+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f;return}if(a===1){e[n+0]=d,e[n+1]=p,e[n+2]=m,e[n+3]=v;return}if(f!==v||l!==d||c!==p||u!==m){let g=1-a;const h=l*d+c*p+u*m+f*v,y=h>=0?1:-1,x=1-h*h;if(x>Number.EPSILON){const E=Math.sqrt(x),T=Math.atan2(E,h*y);g=Math.sin(g*T)/E,a=Math.sin(a*T)/E}const _=a*y;if(l=l*g+d*_,c=c*g+p*_,u=u*g+m*_,f=f*g+v*_,g===1-a){const E=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=E,c*=E,u*=E,f*=E}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,o,s){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=o[s],d=o[s+1],p=o[s+2],m=o[s+3];return e[n]=a*m+u*f+l*p-c*d,e[n+1]=l*m+u*d+c*f-a*p,e[n+2]=c*m+u*p+a*d-l*f,e[n+3]=u*m-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(o/2),d=l(i/2),p=l(r/2),m=l(o/2);switch(s){case"XYZ":this._x=d*u*f+c*p*m,this._y=c*p*f-d*u*m,this._z=c*u*m+d*p*f,this._w=c*u*f-d*p*m;break;case"YXZ":this._x=d*u*f+c*p*m,this._y=c*p*f-d*u*m,this._z=c*u*m-d*p*f,this._w=c*u*f+d*p*m;break;case"ZXY":this._x=d*u*f-c*p*m,this._y=c*p*f+d*u*m,this._z=c*u*m+d*p*f,this._w=c*u*f-d*p*m;break;case"ZYX":this._x=d*u*f-c*p*m,this._y=c*p*f+d*u*m,this._z=c*u*m-d*p*f,this._w=c*u*f+d*p*m;break;case"YZX":this._x=d*u*f+c*p*m,this._y=c*p*f+d*u*m,this._z=c*u*m-d*p*f,this._w=c*u*f-d*p*m;break;case"XZY":this._x=d*u*f-c*p*m,this._y=c*p*f-d*u*m,this._z=c*u*m+d*p*f,this._w=c*u*f+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],o=n[8],s=n[1],a=n[5],l=n[9],c=n[2],u=n[6],f=n[10],d=i+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(o-c)*p,this._z=(s-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(o+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(o-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(s-r)/p,this._x=(o+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,o=e._z,s=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+s*a+r*c-o*l,this._y=r*u+s*l+o*a-i*c,this._z=o*u+s*c+i*l-r*a,this._w=s*u-i*a-r*l-o*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,o=this._z,s=this._w;let a=s*e._w+i*e._x+r*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=r,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-n;return this._w=p*s+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*o+n*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-n)*u)/c,d=Math.sin(n*u)/c;return this._w=s*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=o*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(n),o*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,n=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(D0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(D0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*n+o[3]*i+o[6]*r,this.y=o[1]*n+o[4]*i+o[7]*r,this.z=o[2]*n+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*n+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*n+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*n+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*r-a*i),u=2*(a*n-o*r),f=2*(o*i-s*n);return this.x=n+l*c+s*f-a*u,this.y=i+l*u+a*c-o*f,this.z=r+l*f+o*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r,this.y=o[1]*n+o[5]*i+o[9]*r,this.z=o[2]*n+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,o=e.z,s=n.x,a=n.y,l=n.z;return this.x=r*l-o*a,this.y=o*s-i*l,this.z=i*a-r*s,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dd.copy(this).projectOnVector(e),this.sub(dd)}reflect(e){return this.sub(dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(pn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const dd=new N,D0=new ki;class tl{constructor(e=new N(1/0,1/0,1/0),n=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(pi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(pi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=pi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(n===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,pi):pi.fromBufferAttribute(o,s),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rl.copy(i.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}const r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),Pl.subVectors(this.max,ta),No.subVectors(e.a,ta),Uo.subVectors(e.b,ta),Oo.subVectors(e.c,ta),mr.subVectors(Uo,No),gr.subVectors(Oo,Uo),Zr.subVectors(No,Oo);let n=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Zr.z,Zr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Zr.z,0,-Zr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Zr.y,Zr.x,0];return!hd(n,No,Uo,Oo,Pl)||(n=[1,0,0,0,1,0,0,0,1],!hd(n,No,Uo,Oo,Pl))?!1:(Ll.crossVectors(mr,gr),n=[Ll.x,Ll.y,Ll.z],hd(n,No,Uo,Oo,Pl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Vi=[new N,new N,new N,new N,new N,new N,new N,new N],pi=new N,Rl=new tl,No=new N,Uo=new N,Oo=new N,mr=new N,gr=new N,Zr=new N,ta=new N,Pl=new N,Ll=new N,Qr=new N;function hd(t,e,n,i,r){for(let o=0,s=t.length-3;o<=s;o+=3){Qr.fromArray(t,o);const a=r.x*Math.abs(Qr.x)+r.y*Math.abs(Qr.y)+r.z*Math.abs(Qr.z),l=e.dot(Qr),c=n.dot(Qr),u=i.dot(Qr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const kM=new tl,na=new N,fd=new N;class nl{constructor(e=new N,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):kM.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);const n=na.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(na,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(fd)),this.expandByPoint(na.copy(e.center).sub(fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wi=new N,pd=new N,Dl=new N,vr=new N,md=new N,Il=new N,gd=new N;class il{constructor(e=new N,n=new N(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Wi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,n),Wi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){pd.copy(e).add(n).multiplyScalar(.5),Dl.copy(n).sub(e).normalize(),vr.copy(this.origin).sub(pd);const o=e.distanceTo(n)*.5,s=-this.direction.dot(Dl),a=vr.dot(this.direction),l=-vr.dot(Dl),c=vr.lengthSq(),u=Math.abs(1-s*s);let f,d,p,m;if(u>0)if(f=s*l-a,d=s*a-l,m=o*u,f>=0)if(d>=-m)if(d<=m){const v=1/u;f*=v,d*=v,p=f*(f+s*d+2*a)+d*(s*f+d+2*l)+c}else d=o,f=Math.max(0,-(s*d+a)),p=-f*f+d*(d+2*l)+c;else d=-o,f=Math.max(0,-(s*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-s*o+a)),d=f>0?-o:Math.min(Math.max(-o,-l),o),p=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-o,-l),o),p=d*(d+2*l)+c):(f=Math.max(0,-(s*o+a)),d=f>0?o:Math.min(Math.max(-o,-l),o),p=-f*f+d*(d+2*l)+c);else d=s>0?-o:o,f=Math.max(0,-(s*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(pd).addScaledVector(Dl,d),p}intersectSphere(e,n){Wi.subVectors(e.center,this.origin);const i=Wi.dot(this.direction),r=Wi.dot(Wi)-i*i,o=e.radius*e.radius;if(r>o)return null;const s=Math.sqrt(o-r),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,o,s,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(o=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(o=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,n,i,r,o){md.subVectors(n,e),Il.subVectors(i,e),gd.crossVectors(md,Il);let s=this.direction.dot(gd),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;vr.subVectors(this.origin,e);const l=a*this.direction.dot(Il.crossVectors(vr,Il));if(l<0)return null;const c=a*this.direction.dot(md.cross(vr));if(c<0||l+c>s)return null;const u=-a*vr.dot(gd);return u<0?null:this.at(u/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tt{constructor(e,n,i,r,o,s,a,l,c,u,f,d,p,m,v,g){Tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,o,s,a,l,c,u,f,d,p,m,v,g)}set(e,n,i,r,o,s,a,l,c,u,f,d,p,m,v,g){const h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=o,h[5]=s,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=m,h[11]=v,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/Fo.setFromMatrixColumn(e,0).length(),o=1/Fo.setFromMatrixColumn(e,1).length(),s=1/Fo.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*s,n[9]=i[9]*s,n[10]=i[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){const d=s*u,p=s*f,m=a*u,v=a*f;n[0]=l*u,n[4]=-l*f,n[8]=c,n[1]=p+m*c,n[5]=d-v*c,n[9]=-a*l,n[2]=v-d*c,n[6]=m+p*c,n[10]=s*l}else if(e.order==="YXZ"){const d=l*u,p=l*f,m=c*u,v=c*f;n[0]=d+v*a,n[4]=m*a-p,n[8]=s*c,n[1]=s*f,n[5]=s*u,n[9]=-a,n[2]=p*a-m,n[6]=v+d*a,n[10]=s*l}else if(e.order==="ZXY"){const d=l*u,p=l*f,m=c*u,v=c*f;n[0]=d-v*a,n[4]=-s*f,n[8]=m+p*a,n[1]=p+m*a,n[5]=s*u,n[9]=v-d*a,n[2]=-s*c,n[6]=a,n[10]=s*l}else if(e.order==="ZYX"){const d=s*u,p=s*f,m=a*u,v=a*f;n[0]=l*u,n[4]=m*c-p,n[8]=d*c+v,n[1]=l*f,n[5]=v*c+d,n[9]=p*c-m,n[2]=-c,n[6]=a*l,n[10]=s*l}else if(e.order==="YZX"){const d=s*l,p=s*c,m=a*l,v=a*c;n[0]=l*u,n[4]=v-d*f,n[8]=m*f+p,n[1]=f,n[5]=s*u,n[9]=-a*u,n[2]=-c*u,n[6]=p*f+m,n[10]=d-v*f}else if(e.order==="XZY"){const d=s*l,p=s*c,m=a*l,v=a*c;n[0]=l*u,n[4]=-f,n[8]=c*u,n[1]=d*f+v,n[5]=s*u,n[9]=p*f-m,n[2]=m*f-p,n[6]=a*u,n[10]=v*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(BM,e,HM)}lookAt(e,n,i){const r=this.elements;return Vn.subVectors(e,n),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),xr.crossVectors(i,Vn),xr.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),xr.crossVectors(i,Vn)),xr.normalize(),Nl.crossVectors(Vn,xr),r[0]=xr.x,r[4]=Nl.x,r[8]=Vn.x,r[1]=xr.y,r[5]=Nl.y,r[9]=Vn.y,r[2]=xr.z,r[6]=Nl.z,r[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,o=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],p=i[13],m=i[2],v=i[6],g=i[10],h=i[14],y=i[3],x=i[7],_=i[11],E=i[15],T=r[0],w=r[4],b=r[8],O=r[12],S=r[1],M=r[5],C=r[9],I=r[13],k=r[2],D=r[6],L=r[10],U=r[14],P=r[3],W=r[7],B=r[11],Z=r[15];return o[0]=s*T+a*S+l*k+c*P,o[4]=s*w+a*M+l*D+c*W,o[8]=s*b+a*C+l*L+c*B,o[12]=s*O+a*I+l*U+c*Z,o[1]=u*T+f*S+d*k+p*P,o[5]=u*w+f*M+d*D+p*W,o[9]=u*b+f*C+d*L+p*B,o[13]=u*O+f*I+d*U+p*Z,o[2]=m*T+v*S+g*k+h*P,o[6]=m*w+v*M+g*D+h*W,o[10]=m*b+v*C+g*L+h*B,o[14]=m*O+v*I+g*U+h*Z,o[3]=y*T+x*S+_*k+E*P,o[7]=y*w+x*M+_*D+E*W,o[11]=y*b+x*C+_*L+E*B,o[15]=y*O+x*I+_*U+E*Z,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],m=e[3],v=e[7],g=e[11],h=e[15];return m*(+o*l*f-r*c*f-o*a*d+i*c*d+r*a*p-i*l*p)+v*(+n*l*p-n*c*d+o*s*d-r*s*p+r*c*u-o*l*u)+g*(+n*c*f-n*a*p-o*s*f+i*s*p+o*a*u-i*c*u)+h*(-r*a*u-n*l*f+n*a*d+r*s*f-i*s*d+i*l*u)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],m=e[12],v=e[13],g=e[14],h=e[15],y=f*g*c-v*d*c+v*l*p-a*g*p-f*l*h+a*d*h,x=m*d*c-u*g*c-m*l*p+s*g*p+u*l*h-s*d*h,_=u*v*c-m*f*c+m*a*p-s*v*p-u*a*h+s*f*h,E=m*f*l-u*v*l-m*a*d+s*v*d+u*a*g-s*f*g,T=n*y+i*x+r*_+o*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return e[0]=y*w,e[1]=(v*d*o-f*g*o-v*r*p+i*g*p+f*r*h-i*d*h)*w,e[2]=(a*g*o-v*l*o+v*r*c-i*g*c-a*r*h+i*l*h)*w,e[3]=(f*l*o-a*d*o-f*r*c+i*d*c+a*r*p-i*l*p)*w,e[4]=x*w,e[5]=(u*g*o-m*d*o+m*r*p-n*g*p-u*r*h+n*d*h)*w,e[6]=(m*l*o-s*g*o-m*r*c+n*g*c+s*r*h-n*l*h)*w,e[7]=(s*d*o-u*l*o+u*r*c-n*d*c-s*r*p+n*l*p)*w,e[8]=_*w,e[9]=(m*f*o-u*v*o-m*i*p+n*v*p+u*i*h-n*f*h)*w,e[10]=(s*v*o-m*a*o+m*i*c-n*v*c-s*i*h+n*a*h)*w,e[11]=(u*a*o-s*f*o-u*i*c+n*f*c+s*i*p-n*a*p)*w,e[12]=E*w,e[13]=(u*v*r-m*f*r+m*i*d-n*v*d-u*i*g+n*f*g)*w,e[14]=(m*a*r-s*v*r-m*i*l+n*v*l+s*i*g-n*a*g)*w,e[15]=(s*f*r-u*a*r+u*i*l-n*f*l-s*i*d+n*a*d)*w,this}scale(e){const n=this.elements,i=e.x,r=e.y,o=e.z;return n[0]*=i,n[4]*=r,n[8]*=o,n[1]*=i,n[5]*=r,n[9]*=o,n[2]*=i,n[6]*=r,n[10]*=o,n[3]*=i,n[7]*=r,n[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),o=1-i,s=e.x,a=e.y,l=e.z,c=o*s,u=o*a;return this.set(c*s+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*s,0,c*l-r*a,u*l+r*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,o=n._x,s=n._y,a=n._z,l=n._w,c=o+o,u=s+s,f=a+a,d=o*c,p=o*u,m=o*f,v=s*u,g=s*f,h=a*f,y=l*c,x=l*u,_=l*f,E=i.x,T=i.y,w=i.z;return r[0]=(1-(v+h))*E,r[1]=(p+_)*E,r[2]=(m-x)*E,r[3]=0,r[4]=(p-_)*T,r[5]=(1-(d+h))*T,r[6]=(g+y)*T,r[7]=0,r[8]=(m+x)*w,r[9]=(g-y)*w,r[10]=(1-(d+v))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let o=Fo.set(r[0],r[1],r[2]).length();const s=Fo.set(r[4],r[5],r[6]).length(),a=Fo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],mi.copy(this);const c=1/o,u=1/s,f=1/a;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,n.setFromRotationMatrix(mi),i.x=o,i.y=s,i.z=a,this}makePerspective(e,n,i,r,o,s,a=tr){const l=this.elements,c=2*o/(n-e),u=2*o/(i-r),f=(n+e)/(n-e),d=(i+r)/(i-r);let p,m;if(a===tr)p=-(s+o)/(s-o),m=-2*s*o/(s-o);else if(a===tu)p=-s/(s-o),m=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,o,s,a=tr){const l=this.elements,c=1/(n-e),u=1/(i-r),f=1/(s-o),d=(n+e)*c,p=(i+r)*u;let m,v;if(a===tr)m=(s+o)*f,v=-2*f;else if(a===tu)m=o*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Fo=new N,mi=new Tt,BM=new N(0,0,0),HM=new N(1,1,1),xr=new N,Nl=new N,Vn=new N,I0=new Tt,N0=new ki;class Ri{constructor(e=0,n=0,i=0,r=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-pn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return I0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(I0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return N0.setFromEuler(this),this.setFromQuaternion(N0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class Zp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let GM=0;const U0=new N,zo=new ki,$i=new Tt,Ul=new N,ia=new N,VM=new N,WM=new ki,O0=new N(1,0,0),F0=new N(0,1,0),z0=new N(0,0,1),k0={type:"added"},$M={type:"removed"},ko={type:"childadded",child:null},vd={type:"childremoved",child:null};class tn extends Co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:GM++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new N,n=new Ri,i=new ki,r=new N(1,1,1);function o(){i.setFromEuler(n,!1)}function s(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new at}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return zo.setFromAxisAngle(e,n),this.quaternion.multiply(zo),this}rotateOnWorldAxis(e,n){return zo.setFromAxisAngle(e,n),this.quaternion.premultiply(zo),this}rotateX(e){return this.rotateOnAxis(O0,e)}rotateY(e){return this.rotateOnAxis(F0,e)}rotateZ(e){return this.rotateOnAxis(z0,e)}translateOnAxis(e,n){return U0.copy(e).applyQuaternion(this.quaternion),this.position.add(U0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(O0,e)}translateY(e){return this.translateOnAxis(F0,e)}translateZ(e){return this.translateOnAxis(z0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ul.copy(e):Ul.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(ia,Ul,this.up):$i.lookAt(Ul,ia,this.up),this.quaternion.setFromRotationMatrix($i),r&&($i.extractRotation(r.matrixWorld),zo.setFromRotationMatrix($i),this.quaternion.premultiply(zo.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(k0),ko.child=e,this.dispatchEvent(ko),ko.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent($M),vd.child=e,this.dispatchEvent(vd),vd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(k0),ko.child=e,this.dispatchEvent(ko),ko.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,VM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,WM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(o(e.animations,l))}}if(n){const a=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),f=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}tn.DEFAULT_UP=new N(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gi=new N,ji=new N,xd=new N,Xi=new N,Bo=new N,Ho=new N,B0=new N,yd=new N,_d=new N,Sd=new N,Md=new Et,wd=new Et,bd=new Et;class ii{constructor(e=new N,n=new N,i=new N){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),gi.subVectors(e,n),r.cross(gi);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,n,i,r,o){gi.subVectors(r,n),ji.subVectors(i,n),xd.subVectors(e,n);const s=gi.dot(gi),a=gi.dot(ji),l=gi.dot(xd),c=ji.dot(ji),u=ji.dot(xd),f=s*c-a*a;if(f===0)return o.set(0,0,0),null;const d=1/f,p=(c*l-a*u)*d,m=(s*u-a*l)*d;return o.set(1-p-m,m,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,n,i,r,o,s,a,l){return this.getBarycoord(e,n,i,r,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Xi.x),l.addScaledVector(s,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(e,n,i,r,o,s){return Md.setScalar(0),wd.setScalar(0),bd.setScalar(0),Md.fromBufferAttribute(e,n),wd.fromBufferAttribute(e,i),bd.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Md,o.x),s.addScaledVector(wd,o.y),s.addScaledVector(bd,o.z),s}static isFrontFacing(e,n,i,r){return gi.subVectors(i,n),ji.subVectors(e,n),gi.cross(ji).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),gi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ii.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,o){return ii.getInterpolation(e,this.a,this.b,this.c,n,i,r,o)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,o=this.c;let s,a;Bo.subVectors(r,i),Ho.subVectors(o,i),yd.subVectors(e,i);const l=Bo.dot(yd),c=Ho.dot(yd);if(l<=0&&c<=0)return n.copy(i);_d.subVectors(e,r);const u=Bo.dot(_d),f=Ho.dot(_d);if(u>=0&&f<=u)return n.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return s=l/(l-u),n.copy(i).addScaledVector(Bo,s);Sd.subVectors(e,o);const p=Bo.dot(Sd),m=Ho.dot(Sd);if(m>=0&&p<=m)return n.copy(o);const v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),n.copy(i).addScaledVector(Ho,a);const g=u*m-p*f;if(g<=0&&f-u>=0&&p-m>=0)return B0.subVectors(o,r),a=(f-u)/(f-u+(p-m)),n.copy(r).addScaledVector(B0,a);const h=1/(g+v+d);return s=v*h,a=d*h,n.copy(i).addScaledVector(Bo,s).addScaledVector(Ho,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const By={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},Ol={h:0,s:0,l:0};function Ed(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ue{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=pt.workingColorSpace){return this.r=e,this.g=n,this.b=i,pt.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=pt.workingColorSpace){if(e=AM(e,1),n=pn(n,0,1),i=pn(i,0,1),n===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+n):i+n-i*n,s=2*i-o;this.r=Ed(s,o,e+1/3),this.g=Ed(s,o,e),this.b=Ed(s,o,e-1/3)}return pt.toWorkingColorSpace(this,r),this}setStyle(e,n=Xt){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(s===6)return this.setHex(parseInt(o,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Xt){const i=By[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=cd(e.r),this.g=cd(e.g),this.b=cd(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return pt.fromWorkingColorSpace(Sn.copy(this),e),Math.round(pn(Sn.r*255,0,255))*65536+Math.round(pn(Sn.g*255,0,255))*256+Math.round(pn(Sn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=pt.workingColorSpace){pt.fromWorkingColorSpace(Sn.copy(this),n);const i=Sn.r,r=Sn.g,o=Sn.b,s=Math.max(i,r,o),a=Math.min(i,r,o);let l,c;const u=(a+s)/2;if(a===s)l=0,c=0;else{const f=s-a;switch(c=u<=.5?f/(s+a):f/(2-s-a),s){case i:l=(r-o)/f+(r<o?6:0);break;case r:l=(o-i)/f+2;break;case o:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=pt.workingColorSpace){return pt.fromWorkingColorSpace(Sn.copy(this),n),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Xt){pt.fromWorkingColorSpace(Sn.copy(this),e);const n=Sn.r,i=Sn.g,r=Sn.b;return e!==Xt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(yr),this.setHSL(yr.h+e,yr.s+n,yr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(yr),e.getHSL(Ol);const i=ad(yr.h,Ol.h,n),r=ad(yr.s,Ol.s,n),o=ad(yr.l,Ol.l,n);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*n+o[3]*i+o[6]*r,this.g=o[1]*n+o[4]*i+o[7]*r,this.b=o[2]*n+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new Ue;Ue.NAMES=By;let jM=0;class Yr extends Co{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jM++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=yo,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=Qh,this.blendEquation=co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=A0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Do,this.stencilZFail=Do,this.stencilZPass=Do,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yo&&(i.blending=this.blending),this.side!==Ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zh&&(i.blendSrc=this.blendSrc),this.blendDst!==Qh&&(i.blendDst=this.blendDst),this.blendEquation!==co&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==A0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Do&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Do&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Do&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const s=[];for(const a in o){const l=o[a];delete l.metadata,s.push(l)}return s}if(n){const o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tt extends Yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=xy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qt=new N,Fl=new Re;class ht{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Of,this.updateRanges=[],this.gpuType=er,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Fl.fromBufferAttribute(this,n),Fl.applyMatrix3(e),this.setXY(n,Fl.x,Fl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix3(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix4(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyNormalMatrix(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.transformDirection(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Ni(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=wt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Ni(n,this.array)),n}setX(e,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Ni(n,this.array)),n}setY(e,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Ni(n,this.array)),n}setZ(e,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Ni(n,this.array)),n}setW(e,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=wt(n,this.array),i=wt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=wt(n,this.array),i=wt(i,this.array),r=wt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,o){return e*=this.itemSize,this.normalized&&(n=wt(n,this.array),i=wt(i,this.array),r=wt(r,this.array),o=wt(o,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Of&&(e.usage=this.usage),e}}class Hy extends ht{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Gy extends ht{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class gt extends ht{constructor(e,n,i){super(new Float32Array(e),n,i)}}let XM=0;const ei=new Tt,Td=new tn,Go=new N,Wn=new tl,ra=new tl,on=new N;class lt extends Co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:XM++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fy(e)?Gy:Hy)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new at().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,n,i){return ei.makeTranslation(e,n,i),this.applyMatrix4(ei),this}scale(e,n,i){return ei.makeScale(e,n,i),this.applyMatrix4(ei),this}lookAt(e){return Td.lookAt(e),Td.updateMatrix(),this.applyMatrix4(Td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Go).negate(),this.translate(Go.x,Go.y,Go.z),this}setFromPoints(e){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new gt(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const o=n[i];Wn.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),n)for(let o=0,s=n.length;o<s;o++){const a=n[o];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Wn.min,ra.min),Wn.expandByPoint(on),on.addVectors(Wn.max,ra.max),Wn.expandByPoint(on)):(Wn.expandByPoint(ra.min),Wn.expandByPoint(ra.max))}Wn.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)on.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(on));if(n)for(let o=0,s=n.length;o<s;o++){const a=n[o],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)on.fromBufferAttribute(a,c),l&&(Go.fromBufferAttribute(e,c),on.add(Go)),r=Math.max(r,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ht(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<i.count;b++)a[b]=new N,l[b]=new N;const c=new N,u=new N,f=new N,d=new Re,p=new Re,m=new Re,v=new N,g=new N;function h(b,O,S){c.fromBufferAttribute(i,b),u.fromBufferAttribute(i,O),f.fromBufferAttribute(i,S),d.fromBufferAttribute(o,b),p.fromBufferAttribute(o,O),m.fromBufferAttribute(o,S),u.sub(c),f.sub(c),p.sub(d),m.sub(d);const M=1/(p.x*m.y-m.x*p.y);isFinite(M)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(M),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(M),a[b].add(v),a[O].add(v),a[S].add(v),l[b].add(g),l[O].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let b=0,O=y.length;b<O;++b){const S=y[b],M=S.start,C=S.count;for(let I=M,k=M+C;I<k;I+=3)h(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const x=new N,_=new N,E=new N,T=new N;function w(b){E.fromBufferAttribute(r,b),T.copy(E);const O=a[b];x.copy(O),x.sub(E.multiplyScalar(E.dot(O))).normalize(),_.crossVectors(T,O);const M=_.dot(l[b])<0?-1:1;s.setXYZW(b,x.x,x.y,x.z,M)}for(let b=0,O=y.length;b<O;++b){const S=y[b],M=S.start,C=S.count;for(let I=M,k=M+C;I<k;I+=3)w(e.getX(I+0)),w(e.getX(I+1)),w(e.getX(I+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ht(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new N,o=new N,s=new N,a=new N,l=new N,c=new N,u=new N,f=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,m),o.fromBufferAttribute(n,v),s.fromBufferAttribute(n,g),u.subVectors(s,o),f.subVectors(r,o),u.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),o.fromBufferAttribute(n,d+1),s.fromBufferAttribute(n,d+2),u.subVectors(s,o),f.subVectors(r,o),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)on.fromBufferAttribute(e,n),on.normalize(),e.setXYZ(n,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let p=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let h=0;h<u;h++)d[m++]=c[p++]}return new ht(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new lt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],p=e(d,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,l=s.length;a<l;a++){const c=s[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const o=e.morphAttributes;for(const c in o){const u=[],f=o[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,u=s.length;c<u;c++){const f=s[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const H0=new Tt,Jr=new il,zl=new nl,G0=new N,kl=new N,Bl=new N,Hl=new N,Ad=new N,Gl=new N,V0=new N,Vl=new N;class Se extends tn{constructor(e=new lt,n=new tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(o&&a){Gl.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=a[l],f=o[l];u!==0&&(Ad.fromBufferAttribute(f,e),s?Gl.addScaledVector(Ad,u):Gl.addScaledVector(Ad.sub(n),u))}n.add(Gl)}return n}raycast(e,n){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zl.copy(i.boundingSphere),zl.applyMatrix4(o),Jr.copy(e.ray).recast(e.near),!(zl.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(zl,G0)===null||Jr.origin.distanceToSquared(G0)>(e.far-e.near)**2))&&(H0.copy(o).invert(),Jr.copy(e.ray).applyMatrix4(H0),!(i.boundingBox!==null&&Jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Jr)))}_computeIntersections(e,n,i){let r;const o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,f=o.attributes.normal,d=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){const g=d[m],h=s[g.materialIndex],y=Math.max(g.start,p.start),x=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let _=y,E=x;_<E;_+=3){const T=a.getX(_),w=a.getX(_+1),b=a.getX(_+2);r=Wl(this,h,e,i,c,u,f,T,w,b),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let g=m,h=v;g<h;g+=3){const y=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);r=Wl(this,s,e,i,c,u,f,y,x,_),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){const g=d[m],h=s[g.materialIndex],y=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=y,E=x;_<E;_+=3){const T=_,w=_+1,b=_+2;r=Wl(this,h,e,i,c,u,f,T,w,b),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,h=v;g<h;g+=3){const y=g,x=g+1,_=g+2;r=Wl(this,s,e,i,c,u,f,y,x,_),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function YM(t,e,n,i,r,o,s,a){let l;if(e.side===en?l=i.intersectTriangle(s,o,r,!0,a):l=i.intersectTriangle(r,o,s,e.side===Ci,a),l===null)return null;Vl.copy(a),Vl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Vl);return c<n.near||c>n.far?null:{distance:c,point:Vl.clone(),object:t}}function Wl(t,e,n,i,r,o,s,a,l,c){t.getVertexPosition(a,kl),t.getVertexPosition(l,Bl),t.getVertexPosition(c,Hl);const u=YM(t,e,n,i,kl,Bl,Hl,V0);if(u){const f=new N;ii.getBarycoord(V0,kl,Bl,Hl,f),r&&(u.uv=ii.getInterpolatedAttribute(r,a,l,c,f,new Re)),o&&(u.uv1=ii.getInterpolatedAttribute(o,a,l,c,f,new Re)),s&&(u.normal=ii.getInterpolatedAttribute(s,a,l,c,f,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};ii.getNormal(kl,Bl,Hl,d.normal),u.face=d,u.barycoord=f}return u}class di extends lt{constructor(e=1,n=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};const a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);const l=[],c=[],u=[],f=[];let d=0,p=0;m("z","y","x",-1,-1,i,n,e,s,o,0),m("z","y","x",1,-1,i,n,-e,s,o,1),m("x","z","y",1,1,e,i,n,r,s,2),m("x","z","y",1,-1,e,i,-n,r,s,3),m("x","y","z",1,-1,e,n,i,r,o,4),m("x","y","z",-1,-1,e,n,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2));function m(v,g,h,y,x,_,E,T,w,b,O){const S=_/w,M=E/b,C=_/2,I=E/2,k=T/2,D=w+1,L=b+1;let U=0,P=0;const W=new N;for(let B=0;B<L;B++){const Z=B*M-I;for(let q=0;q<D;q++){const te=q*S-C;W[v]=te*y,W[g]=Z*x,W[h]=k,c.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[h]=T>0?1:-1,u.push(W.x,W.y,W.z),f.push(q/w),f.push(1-B/b),U+=1}}for(let B=0;B<b;B++)for(let Z=0;Z<w;Z++){const q=d+Z+D*B,te=d+Z+D*(B+1),V=d+(Z+1)+D*(B+1),Q=d+(Z+1)+D*B;l.push(q,te,Q),l.push(te,V,Q),P+=6}a.addGroup(p,P,O),p+=P,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Os(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Tn(t){const e={};for(let n=0;n<t.length;n++){const i=Os(t[n]);for(const r in i)e[r]=i[r]}return e}function qM(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Vy(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const ja={clone:Os,merge:Tn};var KM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ZM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mt extends Yr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=KM,this.fragmentShader=ZM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=qM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Wy extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=tr}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _r=new N,W0=new Re,$0=new Re;class ln extends Wy{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Ff*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ff*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,n){return this.getViewBounds(e,W0,$0),n.subVectors($0,W0)}setViewOffset(e,n,i,r,o,s){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Ec*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,o=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*r/l,n-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Vo=-90,Wo=1;class QM extends tn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ln(Vo,Wo,e,n);r.layers=this.layers,this.add(r);const o=new ln(Vo,Wo,e,n);o.layers=this.layers,this.add(o);const s=new ln(Vo,Wo,e,n);s.layers=this.layers,this.add(s);const a=new ln(Vo,Wo,e,n);a.layers=this.layers,this.add(a);const l=new ln(Vo,Wo,e,n);l.layers=this.layers,this.add(l);const c=new ln(Vo,Wo,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,o,s,a,l]=n;for(const c of n)this.remove(c);if(e===tr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tu)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,s,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,o),e.setRenderTarget(i,1,r),e.render(n,s),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(f,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Eu extends Pn{constructor(e,n,i,r,o,s,a,l,c,u){e=e!==void 0?e:[],n=n!==void 0?n:Ds,super(e,n,i,r,o,s,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class JM extends Ti{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Eu(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Wt}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new di(5,5,5),o=new mt({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:rr});o.uniforms.tEquirect.value=n;const s=new Se(r,o),a=n.minFilter;return n.minFilter===go&&(n.minFilter=Wt),new QM(1,10,this).update(e,s),n.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,n,i,r){const o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(n,i,r);e.setRenderTarget(o)}}const Cd=new N,ew=new N,tw=new at;class Zi{constructor(e=new N(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Cd.subVectors(i,n).cross(ew.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Cd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:n.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||tw.getNormalMatrix(e),r=this.coplanarPoint(Cd).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const eo=new nl,$l=new N;class Qp{constructor(e=new Zi,n=new Zi,i=new Zi,r=new Zi,o=new Zi,s=new Zi){this.planes=[e,n,i,r,o,s]}set(e,n,i,r,o,s){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=tr){const i=this.planes,r=e.elements,o=r[0],s=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],p=r[8],m=r[9],v=r[10],g=r[11],h=r[12],y=r[13],x=r[14],_=r[15];if(i[0].setComponents(l-o,d-c,g-p,_-h).normalize(),i[1].setComponents(l+o,d+c,g+p,_+h).normalize(),i[2].setComponents(l+s,d+u,g+m,_+y).normalize(),i[3].setComponents(l-s,d-u,g-m,_-y).normalize(),i[4].setComponents(l-a,d-f,g-v,_-x).normalize(),n===tr)i[5].setComponents(l+a,d+f,g+v,_+x).normalize();else if(n===tu)i[5].setComponents(a,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),eo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(eo)}intersectsSprite(e){return eo.center.set(0,0,0),eo.radius=.7071067811865476,eo.applyMatrix4(e.matrixWorld),this.intersectsSphere(eo)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if($l.x=r.normal.x>0?e.max.x:e.min.x,$l.y=r.normal.y>0?e.max.y:e.min.y,$l.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($l)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $y(){let t=null,e=!1,n=null,i=null;function r(o,s){n(o,s),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){n=o},setContext:function(o){t=o}}}function nw(t){const e=new WeakMap;function n(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(t.bindBuffer(c,a),f.length===0)t.bufferSubData(c,0,u);else{f.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<f.length;p++){const m=f[d],v=f[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,f[d]=v)}f.length=d+1;for(let p=0,m=f.length;p<m;p++){const v=f[p];t.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:o,update:s}}class rl extends lt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const o=e/2,s=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=n/l,p=[],m=[],v=[],g=[];for(let h=0;h<u;h++){const y=h*d-s;for(let x=0;x<c;x++){const _=x*f-o;m.push(_,-y,0),v.push(0,0,1),g.push(x/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<a;y++){const x=y+c*h,_=y+c*(h+1),E=y+1+c*(h+1),T=y+1+c*h;p.push(x,_,T),p.push(_,E,T)}this.setIndex(p),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.width,e.height,e.widthSegments,e.heightSegments)}}var iw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rw=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ow=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cw=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,uw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dw=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,hw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mw=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gw=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vw=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xw=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,yw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_w=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ww=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ew=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Tw=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Aw=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Cw=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Rw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nw=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ow=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fw=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,zw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Bw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ww=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$w=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Kw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,tb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,nb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ib=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ob=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ab=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ub=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,db=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,yb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_b=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ab=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Db=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ib=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ub=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ob=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,kb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Bb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Hb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$b=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,eE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,uE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,dE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_E=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,SE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ME=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,EE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,TE=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,AE=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,CE=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,RE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,LE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,DE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,IE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,NE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,UE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,st={alphahash_fragment:iw,alphahash_pars_fragment:rw,alphamap_fragment:ow,alphamap_pars_fragment:sw,alphatest_fragment:aw,alphatest_pars_fragment:lw,aomap_fragment:cw,aomap_pars_fragment:uw,batching_pars_vertex:dw,batching_vertex:hw,begin_vertex:fw,beginnormal_vertex:pw,bsdfs:mw,iridescence_fragment:gw,bumpmap_pars_fragment:vw,clipping_planes_fragment:xw,clipping_planes_pars_fragment:yw,clipping_planes_pars_vertex:_w,clipping_planes_vertex:Sw,color_fragment:Mw,color_pars_fragment:ww,color_pars_vertex:bw,color_vertex:Ew,common:Tw,cube_uv_reflection_fragment:Aw,defaultnormal_vertex:Cw,displacementmap_pars_vertex:Rw,displacementmap_vertex:Pw,emissivemap_fragment:Lw,emissivemap_pars_fragment:Dw,colorspace_fragment:Iw,colorspace_pars_fragment:Nw,envmap_fragment:Uw,envmap_common_pars_fragment:Ow,envmap_pars_fragment:Fw,envmap_pars_vertex:zw,envmap_physical_pars_fragment:qw,envmap_vertex:kw,fog_vertex:Bw,fog_pars_vertex:Hw,fog_fragment:Gw,fog_pars_fragment:Vw,gradientmap_pars_fragment:Ww,lightmap_pars_fragment:$w,lights_lambert_fragment:jw,lights_lambert_pars_fragment:Xw,lights_pars_begin:Yw,lights_toon_fragment:Kw,lights_toon_pars_fragment:Zw,lights_phong_fragment:Qw,lights_phong_pars_fragment:Jw,lights_physical_fragment:eb,lights_physical_pars_fragment:tb,lights_fragment_begin:nb,lights_fragment_maps:ib,lights_fragment_end:rb,logdepthbuf_fragment:ob,logdepthbuf_pars_fragment:sb,logdepthbuf_pars_vertex:ab,logdepthbuf_vertex:lb,map_fragment:cb,map_pars_fragment:ub,map_particle_fragment:db,map_particle_pars_fragment:hb,metalnessmap_fragment:fb,metalnessmap_pars_fragment:pb,morphinstance_vertex:mb,morphcolor_vertex:gb,morphnormal_vertex:vb,morphtarget_pars_vertex:xb,morphtarget_vertex:yb,normal_fragment_begin:_b,normal_fragment_maps:Sb,normal_pars_fragment:Mb,normal_pars_vertex:wb,normal_vertex:bb,normalmap_pars_fragment:Eb,clearcoat_normal_fragment_begin:Tb,clearcoat_normal_fragment_maps:Ab,clearcoat_pars_fragment:Cb,iridescence_pars_fragment:Rb,opaque_fragment:Pb,packing:Lb,premultiplied_alpha_fragment:Db,project_vertex:Ib,dithering_fragment:Nb,dithering_pars_fragment:Ub,roughnessmap_fragment:Ob,roughnessmap_pars_fragment:Fb,shadowmap_pars_fragment:zb,shadowmap_pars_vertex:kb,shadowmap_vertex:Bb,shadowmask_pars_fragment:Hb,skinbase_vertex:Gb,skinning_pars_vertex:Vb,skinning_vertex:Wb,skinnormal_vertex:$b,specularmap_fragment:jb,specularmap_pars_fragment:Xb,tonemapping_fragment:Yb,tonemapping_pars_fragment:qb,transmission_fragment:Kb,transmission_pars_fragment:Zb,uv_pars_fragment:Qb,uv_pars_vertex:Jb,uv_vertex:eE,worldpos_vertex:tE,background_vert:nE,background_frag:iE,backgroundCube_vert:rE,backgroundCube_frag:oE,cube_vert:sE,cube_frag:aE,depth_vert:lE,depth_frag:cE,distanceRGBA_vert:uE,distanceRGBA_frag:dE,equirect_vert:hE,equirect_frag:fE,linedashed_vert:pE,linedashed_frag:mE,meshbasic_vert:gE,meshbasic_frag:vE,meshlambert_vert:xE,meshlambert_frag:yE,meshmatcap_vert:_E,meshmatcap_frag:SE,meshnormal_vert:ME,meshnormal_frag:wE,meshphong_vert:bE,meshphong_frag:EE,meshphysical_vert:TE,meshphysical_frag:AE,meshtoon_vert:CE,meshtoon_frag:RE,points_vert:PE,points_frag:LE,shadow_vert:DE,shadow_frag:IE,sprite_vert:NE,sprite_frag:UE},Ne={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Di={basic:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Tn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Tn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Tn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Tn([Ne.points,Ne.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Tn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Tn([Ne.common,Ne.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Tn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Tn([Ne.sprite,Ne.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:Tn([Ne.common,Ne.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:Tn([Ne.lights,Ne.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Di.physical={uniforms:Tn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const jl={r:0,b:0,g:0},to=new Ri,OE=new Tt;function FE(t,e,n,i,r,o,s){const a=new Ue(0);let l=o===!0?0:1,c,u,f=null,d=0,p=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?n:e).get(x)),x}function v(y){let x=!1;const _=m(y);_===null?h(a,l):_&&_.isColor&&(h(_,1),x=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(t.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(y,x){const _=m(x);_&&(_.isCubeTexture||_.mapping===wu)?(u===void 0&&(u=new Se(new di(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:Os(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),to.copy(x.backgroundRotation),to.x*=-1,to.y*=-1,to.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(to.y*=-1,to.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(OE.makeRotationFromEuler(to)),u.material.toneMapped=pt.getTransfer(_.colorSpace)!==Rt,(f!==_||d!==_.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,f=_,d=_.version,p=t.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Se(new rl(2,2),new mt({name:"BackgroundMaterial",uniforms:Os(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=pt.getTransfer(_.colorSpace)!==Rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,f=_,d=_.version,p=t.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function h(y,x){y.getRGB(jl,Vy(t)),i.buffers.color.setClear(jl.r,jl.g,jl.b,x,s)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,h(a,l)},render:v,addToRenderList:g}}function zE(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let o=r,s=!1;function a(S,M,C,I,k){let D=!1;const L=f(I,C,M);o!==L&&(o=L,c(o.object)),D=p(S,I,C,k),D&&m(S,I,C,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(D||s)&&(s=!1,_(S,M,C,I),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function u(S){return t.deleteVertexArray(S)}function f(S,M,C){const I=C.wireframe===!0;let k=i[S.id];k===void 0&&(k={},i[S.id]=k);let D=k[M.id];D===void 0&&(D={},k[M.id]=D);let L=D[I];return L===void 0&&(L=d(l()),D[I]=L),L}function d(S){const M=[],C=[],I=[];for(let k=0;k<n;k++)M[k]=0,C[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:C,attributeDivisors:I,object:S,attributes:{},index:null}}function p(S,M,C,I){const k=o.attributes,D=M.attributes;let L=0;const U=C.getAttributes();for(const P in U)if(U[P].location>=0){const B=k[P];let Z=D[P];if(Z===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),B===void 0||B.attribute!==Z||Z&&B.data!==Z.data)return!0;L++}return o.attributesNum!==L||o.index!==I}function m(S,M,C,I){const k={},D=M.attributes;let L=0;const U=C.getAttributes();for(const P in U)if(U[P].location>=0){let B=D[P];B===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(B=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(B=S.instanceColor));const Z={};Z.attribute=B,B&&B.data&&(Z.data=B.data),k[P]=Z,L++}o.attributes=k,o.attributesNum=L,o.index=I}function v(){const S=o.newAttributes;for(let M=0,C=S.length;M<C;M++)S[M]=0}function g(S){h(S,0)}function h(S,M){const C=o.newAttributes,I=o.enabledAttributes,k=o.attributeDivisors;C[S]=1,I[S]===0&&(t.enableVertexAttribArray(S),I[S]=1),k[S]!==M&&(t.vertexAttribDivisor(S,M),k[S]=M)}function y(){const S=o.newAttributes,M=o.enabledAttributes;for(let C=0,I=M.length;C<I;C++)M[C]!==S[C]&&(t.disableVertexAttribArray(C),M[C]=0)}function x(S,M,C,I,k,D,L){L===!0?t.vertexAttribIPointer(S,M,C,k,D):t.vertexAttribPointer(S,M,C,I,k,D)}function _(S,M,C,I){v();const k=I.attributes,D=C.getAttributes(),L=M.defaultAttributeValues;for(const U in D){const P=D[U];if(P.location>=0){let W=k[U];if(W===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),W!==void 0){const B=W.normalized,Z=W.itemSize,q=e.get(W);if(q===void 0)continue;const te=q.buffer,V=q.type,Q=q.bytesPerElement,oe=V===t.INT||V===t.UNSIGNED_INT||W.gpuType===Wp;if(W.isInterleavedBufferAttribute){const le=W.data,Ae=le.stride,Oe=W.offset;if(le.isInstancedInterleavedBuffer){for(let Ge=0;Ge<P.locationSize;Ge++)h(P.location+Ge,le.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ge=0;Ge<P.locationSize;Ge++)g(P.location+Ge);t.bindBuffer(t.ARRAY_BUFFER,te);for(let Ge=0;Ge<P.locationSize;Ge++)x(P.location+Ge,Z/P.locationSize,V,B,Ae*Q,(Oe+Z/P.locationSize*Ge)*Q,oe)}else{if(W.isInstancedBufferAttribute){for(let le=0;le<P.locationSize;le++)h(P.location+le,W.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let le=0;le<P.locationSize;le++)g(P.location+le);t.bindBuffer(t.ARRAY_BUFFER,te);for(let le=0;le<P.locationSize;le++)x(P.location+le,Z/P.locationSize,V,B,Z*Q,Z/P.locationSize*le*Q,oe)}}else if(L!==void 0){const B=L[U];if(B!==void 0)switch(B.length){case 2:t.vertexAttrib2fv(P.location,B);break;case 3:t.vertexAttrib3fv(P.location,B);break;case 4:t.vertexAttrib4fv(P.location,B);break;default:t.vertexAttrib1fv(P.location,B)}}}}y()}function E(){b();for(const S in i){const M=i[S];for(const C in M){const I=M[C];for(const k in I)u(I[k].object),delete I[k];delete M[C]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const M=i[S.id];for(const C in M){const I=M[C];for(const k in I)u(I[k].object),delete I[k];delete M[C]}delete i[S.id]}function w(S){for(const M in i){const C=i[M];if(C[S.id]===void 0)continue;const I=C[S.id];for(const k in I)u(I[k].object),delete I[k];delete C[S.id]}}function b(){O(),s=!0,o!==r&&(o=r,c(o.object))}function O(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:O,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function kE(t,e,n){let i;function r(c){i=c}function o(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function s(c,u,f){f!==0&&(t.drawArraysInstanced(i,c,u,f),n.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let m=0;m<f;m++)p+=u[m];n.update(p,i,1)}function l(c,u,f,d){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)s(c[m],u[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let m=0;for(let v=0;v<f;v++)m+=u[v];for(let v=0;v<d.length;v++)n.update(m,i,d[v])}}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function BE(t,e,n,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(w){return!(w!==Mi&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const b=w===or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==dr&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==er&&!b)}function l(w){if(w==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){const w=e.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,T=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function HE(t){const e=this;let n=null,i=0,r=!1,o=!1;const s=new Zi,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){n=u(f,d,0)},this.setState=function(f,d,p){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,h=t.get(f);if(!r||m===null||m.length===0||o&&!g)o?u(null):c();else{const y=o?0:i,x=y*4;let _=h.clippingState||null;l.value=_,_=u(m,d,x,p);for(let E=0;E!==x;++E)_[E]=n[E];h.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,p,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const h=p+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<h)&&(g=new Float32Array(h));for(let x=0,_=p;x!==v;++x,_+=4)s.copy(f[x]).applyMatrix4(y,a),s.normal.toArray(g,_),g[_+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function GE(t){let e=new WeakMap;function n(s,a){return a===af?s.mapping=Ds:a===lf&&(s.mapping=Is),s}function i(s){if(s&&s.isTexture){const a=s.mapping;if(a===af||a===lf)if(e.has(s)){const l=e.get(s).texture;return n(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new JM(l.height);return c.fromEquirectangularTexture(t,s),e.set(s,c),s.addEventListener("dispose",r),n(c.texture,s.mapping)}else return null}}return s}function r(s){const a=s.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}class Jp extends Wy{constructor(e=-1,n=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-e,s=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const fs=4,j0=[.125,.215,.35,.446,.526,.582],uo=20,Rd=new Jp,X0=new Ue;let Pd=null,Ld=0,Dd=0,Id=!1;const ao=(1+Math.sqrt(5))/2,$o=1/ao,Y0=[new N(-ao,$o,0),new N(ao,$o,0),new N(-$o,0,ao),new N($o,0,ao),new N(0,ao,-$o),new N(0,ao,$o),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class q0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Pd=this._renderer.getRenderTarget(),Ld=this._renderer.getActiveCubeFace(),Dd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o),n>0&&this._blur(o,0,0,n),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Z0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pd,Ld,Dd),this._renderer.xr.enabled=Id,e.scissorTest=!1,Xl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ds||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pd=this._renderer.getRenderTarget(),Ld=this._renderer.getActiveCubeFace(),Dd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:or,format:Mi,colorSpace:Bi,depthBuffer:!1},r=K0(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=K0(e,n,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=VE(o)),this._blurMaterial=WE(o,e,n)}return r}_compileMaterial(e){const n=new Se(this._lodPlanes[0],e);this._renderer.compile(n,Rd)}_sceneToCubeUV(e,n,i,r){const a=new ln(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(X0),u.toneMapping=kr,u.autoClear=!1;const p=new tt({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new Se(new di,p);let v=!1;const g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,v=!0):(p.color.copy(X0),v=!0);for(let h=0;h<6;h++){const y=h%3;y===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):y===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));const x=this._cubeSize;Xl(r,y*x,h>2?x:0,x,x),u.setRenderTarget(r),v&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=g}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===Ds||e.mapping===Is;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Z0());const o=r?this._cubemapMaterial:this._equirectMaterial,s=new Se(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;Xl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(s,Rd)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Y0[(r-o-1)%Y0.length];this._blur(e,o-1,o,s,a)}n.autoClear=i}_blur(e,n,i,r,o){const s=this._pingPongRenderTarget;this._halfBlur(e,s,n,i,r,"latitudinal",o),this._halfBlur(s,e,i,i,r,"longitudinal",o)}_halfBlur(e,n,i,r,o,s,a){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Se(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*uo-1),v=o/m,g=isFinite(o)?1+Math.floor(u*v):uo;g>uo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${uo}`);const h=[];let y=0;for(let w=0;w<uo;++w){const b=w/v,O=Math.exp(-b*b/2);h.push(O),w===0?y+=O:w<g&&(y+=2*O)}for(let w=0;w<h.length;w++)h[w]=h[w]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=h,d.latitudinal.value=s==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-i;const _=this._sizeLods[r],E=3*_*(r>x-fs?r-x+fs:0),T=4*(this._cubeSize-_);Xl(n,E,T,3*_,2*_),l.setRenderTarget(n),l.render(f,Rd)}}function VE(t){const e=[],n=[],i=[];let r=t;const o=t-fs+1+j0.length;for(let s=0;s<o;s++){const a=Math.pow(2,r);n.push(a);let l=1/a;s>t-fs?l=j0[s-t+fs-1]:s===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,m=6,v=3,g=2,h=1,y=new Float32Array(v*m*p),x=new Float32Array(g*m*p),_=new Float32Array(h*m*p);for(let T=0;T<p;T++){const w=T%3*2/3-1,b=T>2?0:-1,O=[w,b,0,w+2/3,b,0,w+2/3,b+1,0,w,b,0,w+2/3,b+1,0,w,b+1,0];y.set(O,v*m*T),x.set(d,g*m*T);const S=[T,T,T,T,T,T];_.set(S,h*m*T)}const E=new lt;E.setAttribute("position",new ht(y,v)),E.setAttribute("uv",new ht(x,g)),E.setAttribute("faceIndex",new ht(_,h)),e.push(E),r>fs&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function K0(t,e,n){const i=new Ti(t,e,n);return i.texture.mapping=wu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xl(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function WE(t,e,n){const i=new Float32Array(uo),r=new N(0,1,0);return new mt({name:"SphericalGaussianBlur",defines:{n:uo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:em(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function Z0(){return new mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:em(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function Q0(){return new mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:em(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function em(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function $E(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===af||l===lf,u=l===Ds||l===Is;if(c||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new q0(t)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(n===null&&(n=new q0(t)),f=c?n.fromEquirectangular(a):n.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:s}}function jE(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Tc("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function XE(t,e,n,i){const r={},o=new WeakMap;function s(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);for(const m in d.morphAttributes){const v=d.morphAttributes[m];for(let g=0,h=v.length;g<h;g++)e.remove(v[g])}d.removeEventListener("dispose",s),delete r[d.id];const p=o.get(d);p&&(e.remove(p),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",s),r[d.id]=!0,n.memory.geometries++),d}function l(f){const d=f.attributes;for(const m in d)e.update(d[m],t.ARRAY_BUFFER);const p=f.morphAttributes;for(const m in p){const v=p[m];for(let g=0,h=v.length;g<h;g++)e.update(v[g],t.ARRAY_BUFFER)}}function c(f){const d=[],p=f.index,m=f.attributes.position;let v=0;if(p!==null){const y=p.array;v=p.version;for(let x=0,_=y.length;x<_;x+=3){const E=y[x+0],T=y[x+1],w=y[x+2];d.push(E,T,T,w,w,E)}}else if(m!==void 0){const y=m.array;v=m.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const E=x+0,T=x+1,w=x+2;d.push(E,T,T,w,w,E)}}else return;const g=new(Fy(d)?Gy:Hy)(d,1);g.version=v;const h=o.get(f);h&&e.remove(h),o.set(f,g)}function u(f){const d=o.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return o.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function YE(t,e,n){let i;function r(d){i=d}let o,s;function a(d){o=d.type,s=d.bytesPerElement}function l(d,p){t.drawElements(i,p,o,d*s),n.update(p,i,1)}function c(d,p,m){m!==0&&(t.drawElementsInstanced(i,p,o,d*s,m),n.update(p,i,m))}function u(d,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,d,0,m);let g=0;for(let h=0;h<m;h++)g+=p[h];n.update(g,i,1)}function f(d,p,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<d.length;h++)c(d[h]/s,p[h],v[h]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,o,d,0,v,0,m);let h=0;for(let y=0;y<m;y++)h+=p[y];for(let y=0;y<v.length;y++)n.update(h,i,v[y])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function qE(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(n.calls++,s){case t.TRIANGLES:n.triangles+=a*(o/3);break;case t.LINES:n.lines+=a*(o/2);break;case t.LINE_STRIP:n.lines+=a*(o-1);break;case t.LINE_LOOP:n.lines+=a*o;break;case t.POINTS:n.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function KE(t,e,n){const i=new WeakMap,r=new Et;function o(s,a,l){const c=s.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let O=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const T=new Float32Array(_*E*4*f),w=new ky(T,_,E,f);w.type=er,w.needsUpdate=!0;const b=x*4;for(let S=0;S<f;S++){const M=g[S],C=h[S],I=y[S],k=_*E*4*S;for(let D=0;D<M.count;D++){const L=D*b;p===!0&&(r.fromBufferAttribute(M,D),T[k+L+0]=r.x,T[k+L+1]=r.y,T[k+L+2]=r.z,T[k+L+3]=0),m===!0&&(r.fromBufferAttribute(C,D),T[k+L+4]=r.x,T[k+L+5]=r.y,T[k+L+6]=r.z,T[k+L+7]=0),v===!0&&(r.fromBufferAttribute(I,D),T[k+L+8]=r.x,T[k+L+9]=r.y,T[k+L+10]=r.z,T[k+L+11]=I.itemSize===4?r.w:1)}}d={count:f,texture:w,size:new Re(_,E)},i.set(a,d),a.addEventListener("dispose",O)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:o}}function ZE(t,e,n,i){let r=new WeakMap;function o(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function s(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:s}}class jy extends Pn{constructor(e,n,i,r,o,s,a,l,c,u=Ss){if(u!==Ss&&u!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ss&&(i=Eo),i===void 0&&u===Us&&(i=Ns),super(null,r,o,s,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:oi,this.minFilter=l!==void 0?l:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Xy=new Pn,J0=new jy(1,1),Yy=new ky,qy=new zM,Ky=new Eu,eg=[],tg=[],ng=new Float32Array(16),ig=new Float32Array(9),rg=new Float32Array(4);function Hs(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let o=eg[r];if(o===void 0&&(o=new Float32Array(r),eg[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=n,t[s].toArray(o,a)}return o}function nn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function rn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Tu(t,e){let n=tg[e];n===void 0&&(n=new Int32Array(e),tg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function QE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function JE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2fv(this.addr,e),rn(n,e)}}function e2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(nn(n,e))return;t.uniform3fv(this.addr,e),rn(n,e)}}function t2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4fv(this.addr,e),rn(n,e)}}function n2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;rg.set(i),t.uniformMatrix2fv(this.addr,!1,rg),rn(n,i)}}function i2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;ig.set(i),t.uniformMatrix3fv(this.addr,!1,ig),rn(n,i)}}function r2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;ng.set(i),t.uniformMatrix4fv(this.addr,!1,ng),rn(n,i)}}function o2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function s2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2iv(this.addr,e),rn(n,e)}}function a2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;t.uniform3iv(this.addr,e),rn(n,e)}}function l2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4iv(this.addr,e),rn(n,e)}}function c2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function u2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2uiv(this.addr,e),rn(n,e)}}function d2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;t.uniform3uiv(this.addr,e),rn(n,e)}}function h2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4uiv(this.addr,e),rn(n,e)}}function f2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let o;this.type===t.SAMPLER_2D_SHADOW?(J0.compareFunction=Oy,o=J0):o=Xy,n.setTexture2D(e||o,r)}function p2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||qy,r)}function m2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Ky,r)}function g2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Yy,r)}function v2(t){switch(t){case 5126:return QE;case 35664:return JE;case 35665:return e2;case 35666:return t2;case 35674:return n2;case 35675:return i2;case 35676:return r2;case 5124:case 35670:return o2;case 35667:case 35671:return s2;case 35668:case 35672:return a2;case 35669:case 35673:return l2;case 5125:return c2;case 36294:return u2;case 36295:return d2;case 36296:return h2;case 35678:case 36198:case 36298:case 36306:case 35682:return f2;case 35679:case 36299:case 36307:return p2;case 35680:case 36300:case 36308:case 36293:return m2;case 36289:case 36303:case 36311:case 36292:return g2}}function x2(t,e){t.uniform1fv(this.addr,e)}function y2(t,e){const n=Hs(e,this.size,2);t.uniform2fv(this.addr,n)}function _2(t,e){const n=Hs(e,this.size,3);t.uniform3fv(this.addr,n)}function S2(t,e){const n=Hs(e,this.size,4);t.uniform4fv(this.addr,n)}function M2(t,e){const n=Hs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function w2(t,e){const n=Hs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function b2(t,e){const n=Hs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function E2(t,e){t.uniform1iv(this.addr,e)}function T2(t,e){t.uniform2iv(this.addr,e)}function A2(t,e){t.uniform3iv(this.addr,e)}function C2(t,e){t.uniform4iv(this.addr,e)}function R2(t,e){t.uniform1uiv(this.addr,e)}function P2(t,e){t.uniform2uiv(this.addr,e)}function L2(t,e){t.uniform3uiv(this.addr,e)}function D2(t,e){t.uniform4uiv(this.addr,e)}function I2(t,e,n){const i=this.cache,r=e.length,o=Tu(n,r);nn(i,o)||(t.uniform1iv(this.addr,o),rn(i,o));for(let s=0;s!==r;++s)n.setTexture2D(e[s]||Xy,o[s])}function N2(t,e,n){const i=this.cache,r=e.length,o=Tu(n,r);nn(i,o)||(t.uniform1iv(this.addr,o),rn(i,o));for(let s=0;s!==r;++s)n.setTexture3D(e[s]||qy,o[s])}function U2(t,e,n){const i=this.cache,r=e.length,o=Tu(n,r);nn(i,o)||(t.uniform1iv(this.addr,o),rn(i,o));for(let s=0;s!==r;++s)n.setTextureCube(e[s]||Ky,o[s])}function O2(t,e,n){const i=this.cache,r=e.length,o=Tu(n,r);nn(i,o)||(t.uniform1iv(this.addr,o),rn(i,o));for(let s=0;s!==r;++s)n.setTexture2DArray(e[s]||Yy,o[s])}function F2(t){switch(t){case 5126:return x2;case 35664:return y2;case 35665:return _2;case 35666:return S2;case 35674:return M2;case 35675:return w2;case 35676:return b2;case 5124:case 35670:return E2;case 35667:case 35671:return T2;case 35668:case 35672:return A2;case 35669:case 35673:return C2;case 5125:return R2;case 36294:return P2;case 36295:return L2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return N2;case 35680:case 36300:case 36308:case 36293:return U2;case 36289:case 36303:case 36311:case 36292:return O2}}class z2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=v2(n.type)}}class k2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=F2(n.type)}}class B2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let o=0,s=r.length;o!==s;++o){const a=r[o];a.setValue(e,n[a.id],i)}}}const Nd=/(\w+)(\])?(\[|\.)?/g;function og(t,e){t.seq.push(e),t.map[e.id]=e}function H2(t,e,n){const i=t.name,r=i.length;for(Nd.lastIndex=0;;){const o=Nd.exec(i),s=Nd.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===r){og(n,c===void 0?new z2(a,t,e):new k2(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new B2(a),og(n,f)),n=f}}}class Ac{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(n,r),s=e.getUniformLocation(n,o.name);H2(o,s,this)}}setValue(e,n,i,r){const o=this.map[n];o!==void 0&&o.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let o=0,s=n.length;o!==s;++o){const a=n[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,o=e.length;r!==o;++r){const s=e[r];s.id in n&&i.push(s)}return i}}function sg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const G2=37297;let V2=0;function W2(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,n.length);for(let s=r;s<o;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${n[s]}`)}return i.join(`
`)}function $2(t){const e=pt.getPrimaries(pt.workingColorSpace),n=pt.getPrimaries(t);let i;switch(e===n?i="":e===eu&&n===Jc?i="LinearDisplayP3ToLinearSRGB":e===Jc&&n===eu&&(i="LinearSRGBToLinearDisplayP3"),t){case Bi:case bu:return[i,"LinearTransferOETF"];case Xt:case Kp:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function ag(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const s=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+W2(t.getShaderSource(e),s)}else return r}function j2(t,e){const n=$2(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function X2(t,e){let n;switch(e){case yy:n="Linear";break;case _y:n="Reinhard";break;case Sy:n="Cineon";break;case Vp:n="ACESFilmic";break;case My:n="AgX";break;case wy:n="Neutral";break;case fM:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Yl=new N;function Y2(){pt.getLuminanceCoefficients(Yl);const t=Yl.x.toFixed(4),e=Yl.y.toFixed(4),n=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q2(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function K2(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Z2(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=t.getActiveAttrib(e,r),s=o.name;let a=1;o.type===t.FLOAT_MAT2&&(a=2),o.type===t.FLOAT_MAT3&&(a=3),o.type===t.FLOAT_MAT4&&(a=4),n[s]={type:o.type,location:t.getAttribLocation(e,s),locationSize:a}}return n}function ga(t){return t!==""}function lg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Q2=/^[ \t]*#include +<([\w\d./]+)>/gm;function zf(t){return t.replace(Q2,eT)}const J2=new Map;function eT(t,e){let n=st[e];if(n===void 0){const i=J2.get(e);if(i!==void 0)n=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return zf(n)}const tT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ug(t){return t.replace(tT,nT)}function nT(t,e,n,i){let r="";for(let o=parseInt(e);o<parseInt(n);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function dg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function iT(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===vy?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===jS?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Yi&&(e="SHADOWMAP_TYPE_VSM"),e}function rT(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ds:case Is:e="ENVMAP_TYPE_CUBE";break;case wu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oT(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Is:e="ENVMAP_MODE_REFRACTION";break}return e}function sT(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case xy:e="ENVMAP_BLENDING_MULTIPLY";break;case dM:e="ENVMAP_BLENDING_MIX";break;case hM:e="ENVMAP_BLENDING_ADD";break}return e}function aT(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function lT(t,e,n,i){const r=t.getContext(),o=n.defines;let s=n.vertexShader,a=n.fragmentShader;const l=iT(n),c=rT(n),u=oT(n),f=sT(n),d=aT(n),p=q2(n),m=K2(o),v=r.createProgram();let g,h,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(ga).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(ga).join(`
`),h.length>0&&(h+=`
`)):(g=[dg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),h=[dg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==kr?"#define TONE_MAPPING":"",n.toneMapping!==kr?st.tonemapping_pars_fragment:"",n.toneMapping!==kr?X2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,j2("linearToOutputTexel",n.outputColorSpace),Y2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ga).join(`
`)),s=zf(s),s=lg(s,n),s=cg(s,n),a=zf(a),a=lg(a,n),a=cg(a,n),s=ug(s),a=ug(a),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",n.glslVersion===C0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===C0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const x=y+g+s,_=y+h+a,E=sg(r,r.VERTEX_SHADER,x),T=sg(r,r.FRAGMENT_SHADER,_);r.attachShader(v,E),r.attachShader(v,T),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(M){if(t.debug.checkShaderErrors){const C=r.getProgramInfoLog(v).trim(),I=r.getShaderInfoLog(E).trim(),k=r.getShaderInfoLog(T).trim();let D=!0,L=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(D=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,E,T);else{const U=ag(r,E,"vertex"),P=ag(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+C+`
`+U+`
`+P)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(I===""||k==="")&&(L=!1);L&&(M.diagnostics={runnable:D,programLog:C,vertexShader:{log:I,prefix:g},fragmentShader:{log:k,prefix:h}})}r.deleteShader(E),r.deleteShader(T),b=new Ac(r,v),O=Z2(r,v)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let O;this.getAttributes=function(){return O===void 0&&w(this),O};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,G2)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=V2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}let cT=0;class uT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new dT(e),n.set(e,i)),i}}class dT{constructor(e){this.id=cT++,this.code=e,this.usedTimes=0}}function hT(t,e,n,i,r,o,s){const a=new Zp,l=new uT,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.reverseDepthBuffer,p=r.vertexTextures;let m=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function h(S,M,C,I,k){const D=I.fog,L=k.geometry,U=S.isMeshStandardMaterial?I.environment:null,P=(S.isMeshStandardMaterial?n:e).get(S.envMap||U),W=P&&P.mapping===wu?P.image.height:null,B=v[S.type];S.precision!==null&&(m=r.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,q=Z!==void 0?Z.length:0;let te=0;L.morphAttributes.position!==void 0&&(te=1),L.morphAttributes.normal!==void 0&&(te=2),L.morphAttributes.color!==void 0&&(te=3);let V,Q,oe,le;if(B){const Je=Di[B];V=Je.vertexShader,Q=Je.fragmentShader}else V=S.vertexShader,Q=S.fragmentShader,l.update(S),oe=l.getVertexShaderID(S),le=l.getFragmentShaderID(S);const Ae=t.getRenderTarget(),Oe=k.isInstancedMesh===!0,Ge=k.isBatchedMesh===!0,ie=!!S.map,xe=!!S.matcap,z=!!P,de=!!S.aoMap,ve=!!S.lightMap,be=!!S.bumpMap,me=!!S.normalMap,Ce=!!S.displacementMap,we=!!S.emissiveMap,F=!!S.metalnessMap,R=!!S.roughnessMap,X=S.anisotropy>0,ne=S.clearcoat>0,fe=S.dispersion>0,J=S.iridescence>0,pe=S.sheen>0,se=S.transmission>0,he=X&&!!S.anisotropyMap,Ve=ne&&!!S.clearcoatMap,ae=ne&&!!S.clearcoatNormalMap,Te=ne&&!!S.clearcoatRoughnessMap,Le=J&&!!S.iridescenceMap,Be=J&&!!S.iridescenceThicknessMap,De=pe&&!!S.sheenColorMap,Ye=pe&&!!S.sheenRoughnessMap,Ze=!!S.specularMap,ut=!!S.specularColorMap,j=!!S.specularIntensityMap,Ie=se&&!!S.transmissionMap,H=se&&!!S.thicknessMap,K=!!S.gradientMap,ue=!!S.alphaMap,ye=S.alphaTest>0,je=!!S.alphaHash,rt=!!S.extensions;let ot=kr;S.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ot=t.toneMapping);const qe={shaderID:B,shaderType:S.type,shaderName:S.name,vertexShader:V,fragmentShader:Q,defines:S.defines,customVertexShaderID:oe,customFragmentShaderID:le,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Ge,batchingColor:Ge&&k._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&k.instanceColor!==null,instancingMorph:Oe&&k.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Ae===null?t.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Bi,alphaToCoverage:!!S.alphaToCoverage,map:ie,matcap:xe,envMap:z,envMapMode:z&&P.mapping,envMapCubeUVHeight:W,aoMap:de,lightMap:ve,bumpMap:be,normalMap:me,displacementMap:p&&Ce,emissiveMap:we,normalMapObjectSpace:me&&S.normalMapType===xM,normalMapTangentSpace:me&&S.normalMapType===Uy,metalnessMap:F,roughnessMap:R,anisotropy:X,anisotropyMap:he,clearcoat:ne,clearcoatMap:Ve,clearcoatNormalMap:ae,clearcoatRoughnessMap:Te,dispersion:fe,iridescence:J,iridescenceMap:Le,iridescenceThicknessMap:Be,sheen:pe,sheenColorMap:De,sheenRoughnessMap:Ye,specularMap:Ze,specularColorMap:ut,specularIntensityMap:j,transmission:se,transmissionMap:Ie,thicknessMap:H,gradientMap:K,opaque:S.transparent===!1&&S.blending===yo&&S.alphaToCoverage===!1,alphaMap:ue,alphaTest:ye,alphaHash:je,combine:S.combine,mapUv:ie&&g(S.map.channel),aoMapUv:de&&g(S.aoMap.channel),lightMapUv:ve&&g(S.lightMap.channel),bumpMapUv:be&&g(S.bumpMap.channel),normalMapUv:me&&g(S.normalMap.channel),displacementMapUv:Ce&&g(S.displacementMap.channel),emissiveMapUv:we&&g(S.emissiveMap.channel),metalnessMapUv:F&&g(S.metalnessMap.channel),roughnessMapUv:R&&g(S.roughnessMap.channel),anisotropyMapUv:he&&g(S.anisotropyMap.channel),clearcoatMapUv:Ve&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:ae&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:De&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&g(S.sheenRoughnessMap.channel),specularMapUv:Ze&&g(S.specularMap.channel),specularColorMapUv:ut&&g(S.specularColorMap.channel),specularIntensityMapUv:j&&g(S.specularIntensityMap.channel),transmissionMapUv:Ie&&g(S.transmissionMap.channel),thicknessMapUv:H&&g(S.thicknessMap.channel),alphaMapUv:ue&&g(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(me||X),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!L.attributes.uv&&(ie||ue),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:d,skinning:k.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:te,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:ot,decodeVideoTexture:ie&&S.map.isVideoTexture===!0&&pt.getTransfer(S.map.colorSpace)===Rt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pt,flipSided:S.side===en,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:rt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&S.extensions.multiDraw===!0||Ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function y(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(x(M,S),_(M,S),M.push(t.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function x(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),S.push(a.mask)}function E(S){const M=v[S.type];let C;if(M){const I=Di[M];C=ja.clone(I.uniforms)}else C=S.uniforms;return C}function T(S,M){let C;for(let I=0,k=u.length;I<k;I++){const D=u[I];if(D.cacheKey===M){C=D,++C.usedTimes;break}}return C===void 0&&(C=new lT(t,M,S,o),u.push(C)),C}function w(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function b(S){l.remove(S)}function O(){l.dispose()}return{getParameters:h,getProgramCacheKey:y,getUniforms:E,acquireProgram:T,releaseProgram:w,releaseShaderCache:b,programs:u,dispose:O}}function fT(){let t=new WeakMap;function e(s){return t.has(s)}function n(s){let a=t.get(s);return a===void 0&&(a={},t.set(s,a)),a}function i(s){t.delete(s)}function r(s,a,l){t.get(s)[a]=l}function o(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:o}}function pT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function hg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function fg(){const t=[];let e=0;const n=[],i=[],r=[];function o(){e=0,n.length=0,i.length=0,r.length=0}function s(f,d,p,m,v,g){let h=t[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},t[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=m,h.renderOrder=f.renderOrder,h.z=v,h.group=g),e++,h}function a(f,d,p,m,v,g){const h=s(f,d,p,m,v,g);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):n.push(h)}function l(f,d,p,m,v,g){const h=s(f,d,p,m,v,g);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):n.unshift(h)}function c(f,d){n.length>1&&n.sort(f||pT),i.length>1&&i.sort(d||hg),r.length>1&&r.sort(d||hg)}function u(){for(let f=e,d=t.length;f<d;f++){const p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:o,push:a,unshift:l,finish:u,sort:c}}function mT(){let t=new WeakMap;function e(i,r){const o=t.get(i);let s;return o===void 0?(s=new fg,t.set(i,[s])):r>=o.length?(s=new fg,o.push(s)):s=o[r],s}function n(){t=new WeakMap}return{get:e,dispose:n}}function gT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new N,color:new Ue};break;case"SpotLight":n={position:new N,direction:new N,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":n={color:new Ue,position:new N,halfWidth:new N,halfHeight:new N};break}return t[e.id]=n,n}}}function vT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let xT=0;function yT(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function _T(t){const e=new gT,n=vT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const r=new N,o=new Tt,s=new Tt;function a(c){let u=0,f=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,m=0,v=0,g=0,h=0,y=0,x=0,_=0,E=0,T=0,w=0;c.sort(yT);for(let O=0,S=c.length;O<S;O++){const M=c[O],C=M.color,I=M.intensity,k=M.distance,D=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=C.r*I,f+=C.g*I,d+=C.b*I;else if(M.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(M.sh.coefficients[L],I);w++}else if(M.isDirectionalLight){const L=e.get(M);if(L.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const U=M.shadow,P=n.get(M);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,i.directionalShadow[p]=P,i.directionalShadowMap[p]=D,i.directionalShadowMatrix[p]=M.shadow.matrix,y++}i.directional[p]=L,p++}else if(M.isSpotLight){const L=e.get(M);L.position.setFromMatrixPosition(M.matrixWorld),L.color.copy(C).multiplyScalar(I),L.distance=k,L.coneCos=Math.cos(M.angle),L.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),L.decay=M.decay,i.spot[v]=L;const U=M.shadow;if(M.map&&(i.spotLightMap[E]=M.map,E++,U.updateMatrices(M),M.castShadow&&T++),i.spotLightMatrix[v]=U.matrix,M.castShadow){const P=n.get(M);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,i.spotShadow[v]=P,i.spotShadowMap[v]=D,_++}v++}else if(M.isRectAreaLight){const L=e.get(M);L.color.copy(C).multiplyScalar(I),L.halfWidth.set(M.width*.5,0,0),L.halfHeight.set(0,M.height*.5,0),i.rectArea[g]=L,g++}else if(M.isPointLight){const L=e.get(M);if(L.color.copy(M.color).multiplyScalar(M.intensity),L.distance=M.distance,L.decay=M.decay,M.castShadow){const U=M.shadow,P=n.get(M);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,P.shadowCameraNear=U.camera.near,P.shadowCameraFar=U.camera.far,i.pointShadow[m]=P,i.pointShadowMap[m]=D,i.pointShadowMatrix[m]=M.shadow.matrix,x++}i.point[m]=L,m++}else if(M.isHemisphereLight){const L=e.get(M);L.skyColor.copy(M.color).multiplyScalar(I),L.groundColor.copy(M.groundColor).multiplyScalar(I),i.hemi[h]=L,h++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const b=i.hash;(b.directionalLength!==p||b.pointLength!==m||b.spotLength!==v||b.rectAreaLength!==g||b.hemiLength!==h||b.numDirectionalShadows!==y||b.numPointShadows!==x||b.numSpotShadows!==_||b.numSpotMaps!==E||b.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=h,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=w,b.directionalLength=p,b.pointLength=m,b.spotLength=v,b.rectAreaLength=g,b.hemiLength=h,b.numDirectionalShadows=y,b.numPointShadows=x,b.numSpotShadows=_,b.numSpotMaps=E,b.numLightProbes=w,i.version=xT++)}function l(c,u){let f=0,d=0,p=0,m=0,v=0;const g=u.matrixWorldInverse;for(let h=0,y=c.length;h<y;h++){const x=c[h];if(x.isDirectionalLight){const _=i.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),f++}else if(x.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),p++}else if(x.isRectAreaLight){const _=i.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),s.identity(),o.copy(x.matrixWorld),o.premultiply(g),s.extractRotation(o),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),m++}else if(x.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function pg(t){const e=new _T(t),n=[],i=[];function r(u){c.camera=u,n.length=0,i.length=0}function o(u){n.push(u)}function s(u){i.push(u)}function a(){e.setup(n)}function l(u){e.setupView(n,u)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:s}}function ST(t){let e=new WeakMap;function n(r,o=0){const s=e.get(r);let a;return s===void 0?(a=new pg(t),e.set(r,[a])):o>=s.length?(a=new pg(t),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:n,dispose:i}}class MT extends Yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wT extends Yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const bT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ET=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function TT(t,e,n){let i=new Qp;const r=new Re,o=new Re,s=new Et,a=new MT({depthPacking:vM}),l=new wT,c={},u=n.maxTextureSize,f={[Ci]:en,[en]:Ci,[Pt]:Pt},d=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:bT,fragmentShader:ET}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new lt;m.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Se(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vy;let h=this.type;this.render=function(T,w,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const O=t.getRenderTarget(),S=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),C=t.state;C.setBlending(rr),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const I=h!==Yi&&this.type===Yi,k=h===Yi&&this.type!==Yi;for(let D=0,L=T.length;D<L;D++){const U=T[D],P=U.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;r.copy(P.mapSize);const W=P.getFrameExtents();if(r.multiply(W),o.copy(P.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(o.x=Math.floor(u/W.x),r.x=o.x*W.x,P.mapSize.x=o.x),r.y>u&&(o.y=Math.floor(u/W.y),r.y=o.y*W.y,P.mapSize.y=o.y)),P.map===null||I===!0||k===!0){const Z=this.type!==Yi?{minFilter:oi,magFilter:oi}:{};P.map!==null&&P.map.dispose(),P.map=new Ti(r.x,r.y,Z),P.map.texture.name=U.name+".shadowMap",P.camera.updateProjectionMatrix()}t.setRenderTarget(P.map),t.clear();const B=P.getViewportCount();for(let Z=0;Z<B;Z++){const q=P.getViewport(Z);s.set(o.x*q.x,o.y*q.y,o.x*q.z,o.y*q.w),C.viewport(s),P.updateMatrices(U,Z),i=P.getFrustum(),_(w,b,P.camera,U,this.type)}P.isPointLightShadow!==!0&&this.type===Yi&&y(P,b),P.needsUpdate=!1}h=this.type,g.needsUpdate=!1,t.setRenderTarget(O,S,M)};function y(T,w){const b=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ti(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(w,null,b,d,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(w,null,b,p,v,null)}function x(T,w,b,O){let S=null;const M=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(M!==void 0)S=M;else if(S=b.isPointLight===!0?l:a,t.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const C=S.uuid,I=w.uuid;let k=c[C];k===void 0&&(k={},c[C]=k);let D=k[I];D===void 0&&(D=S.clone(),k[I]=D,w.addEventListener("dispose",E)),S=D}if(S.visible=w.visible,S.wireframe=w.wireframe,O===Yi?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:f[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,b.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const C=t.properties.get(S);C.light=b}return S}function _(T,w,b,O,S){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Yi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const I=e.update(T),k=T.material;if(Array.isArray(k)){const D=I.groups;for(let L=0,U=D.length;L<U;L++){const P=D[L],W=k[P.materialIndex];if(W&&W.visible){const B=x(T,W,O,S);T.onBeforeShadow(t,T,w,b,I,B,P),t.renderBufferDirect(b,null,I,B,T,P),T.onAfterShadow(t,T,w,b,I,B,P)}}}else if(k.visible){const D=x(T,k,O,S);T.onBeforeShadow(t,T,w,b,I,D,null),t.renderBufferDirect(b,null,I,D,T,null),T.onAfterShadow(t,T,w,b,I,D,null)}}const C=T.children;for(let I=0,k=C.length;I<k;I++)_(C[I],w,b,O,S)}function E(T){T.target.removeEventListener("dispose",E);for(const b in c){const O=c[b],S=T.target.uuid;S in O&&(O[S].dispose(),delete O[S])}}}const AT={[Jh]:ef,[tf]:of,[nf]:sf,[Ls]:rf,[ef]:Jh,[of]:tf,[sf]:nf,[rf]:Ls};function CT(t){function e(){let j=!1;const Ie=new Et;let H=null;const K=new Et(0,0,0,0);return{setMask:function(ue){H!==ue&&!j&&(t.colorMask(ue,ue,ue,ue),H=ue)},setLocked:function(ue){j=ue},setClear:function(ue,ye,je,rt,ot){ot===!0&&(ue*=rt,ye*=rt,je*=rt),Ie.set(ue,ye,je,rt),K.equals(Ie)===!1&&(t.clearColor(ue,ye,je,rt),K.copy(Ie))},reset:function(){j=!1,H=null,K.set(-1,0,0,0)}}}function n(){let j=!1,Ie=!1,H=null,K=null,ue=null;return{setReversed:function(ye){Ie=ye},setTest:function(ye){ye?oe(t.DEPTH_TEST):le(t.DEPTH_TEST)},setMask:function(ye){H!==ye&&!j&&(t.depthMask(ye),H=ye)},setFunc:function(ye){if(Ie&&(ye=AT[ye]),K!==ye){switch(ye){case Jh:t.depthFunc(t.NEVER);break;case ef:t.depthFunc(t.ALWAYS);break;case tf:t.depthFunc(t.LESS);break;case Ls:t.depthFunc(t.LEQUAL);break;case nf:t.depthFunc(t.EQUAL);break;case rf:t.depthFunc(t.GEQUAL);break;case of:t.depthFunc(t.GREATER);break;case sf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}K=ye}},setLocked:function(ye){j=ye},setClear:function(ye){ue!==ye&&(t.clearDepth(ye),ue=ye)},reset:function(){j=!1,H=null,K=null,ue=null}}}function i(){let j=!1,Ie=null,H=null,K=null,ue=null,ye=null,je=null,rt=null,ot=null;return{setTest:function(qe){j||(qe?oe(t.STENCIL_TEST):le(t.STENCIL_TEST))},setMask:function(qe){Ie!==qe&&!j&&(t.stencilMask(qe),Ie=qe)},setFunc:function(qe,Je,Dt){(H!==qe||K!==Je||ue!==Dt)&&(t.stencilFunc(qe,Je,Dt),H=qe,K=Je,ue=Dt)},setOp:function(qe,Je,Dt){(ye!==qe||je!==Je||rt!==Dt)&&(t.stencilOp(qe,Je,Dt),ye=qe,je=Je,rt=Dt)},setLocked:function(qe){j=qe},setClear:function(qe){ot!==qe&&(t.clearStencil(qe),ot=qe)},reset:function(){j=!1,Ie=null,H=null,K=null,ue=null,ye=null,je=null,rt=null,ot=null}}}const r=new e,o=new n,s=new i,a=new WeakMap,l=new WeakMap;let c={},u={},f=new WeakMap,d=[],p=null,m=!1,v=null,g=null,h=null,y=null,x=null,_=null,E=null,T=new Ue(0,0,0),w=0,b=!1,O=null,S=null,M=null,C=null,I=null;const k=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,L=0;const U=t.getParameter(t.VERSION);U.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=L>=1):U.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=L>=2);let P=null,W={};const B=t.getParameter(t.SCISSOR_BOX),Z=t.getParameter(t.VIEWPORT),q=new Et().fromArray(B),te=new Et().fromArray(Z);function V(j,Ie,H,K){const ue=new Uint8Array(4),ye=t.createTexture();t.bindTexture(j,ye),t.texParameteri(j,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(j,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let je=0;je<H;je++)j===t.TEXTURE_3D||j===t.TEXTURE_2D_ARRAY?t.texImage3D(Ie,0,t.RGBA,1,1,K,0,t.RGBA,t.UNSIGNED_BYTE,ue):t.texImage2D(Ie+je,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ue);return ye}const Q={};Q[t.TEXTURE_2D]=V(t.TEXTURE_2D,t.TEXTURE_2D,1),Q[t.TEXTURE_CUBE_MAP]=V(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[t.TEXTURE_2D_ARRAY]=V(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Q[t.TEXTURE_3D]=V(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),s.setClear(0),oe(t.DEPTH_TEST),o.setFunc(Ls),ve(!1),be(b0),oe(t.CULL_FACE),z(rr);function oe(j){c[j]!==!0&&(t.enable(j),c[j]=!0)}function le(j){c[j]!==!1&&(t.disable(j),c[j]=!1)}function Ae(j,Ie){return u[j]!==Ie?(t.bindFramebuffer(j,Ie),u[j]=Ie,j===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=Ie),j===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Oe(j,Ie){let H=d,K=!1;if(j){H=f.get(Ie),H===void 0&&(H=[],f.set(Ie,H));const ue=j.textures;if(H.length!==ue.length||H[0]!==t.COLOR_ATTACHMENT0){for(let ye=0,je=ue.length;ye<je;ye++)H[ye]=t.COLOR_ATTACHMENT0+ye;H.length=ue.length,K=!0}}else H[0]!==t.BACK&&(H[0]=t.BACK,K=!0);K&&t.drawBuffers(H)}function Ge(j){return p!==j?(t.useProgram(j),p=j,!0):!1}const ie={[co]:t.FUNC_ADD,[YS]:t.FUNC_SUBTRACT,[qS]:t.FUNC_REVERSE_SUBTRACT};ie[KS]=t.MIN,ie[ZS]=t.MAX;const xe={[QS]:t.ZERO,[JS]:t.ONE,[eM]:t.SRC_COLOR,[Zh]:t.SRC_ALPHA,[sM]:t.SRC_ALPHA_SATURATE,[rM]:t.DST_COLOR,[nM]:t.DST_ALPHA,[tM]:t.ONE_MINUS_SRC_COLOR,[Qh]:t.ONE_MINUS_SRC_ALPHA,[oM]:t.ONE_MINUS_DST_COLOR,[iM]:t.ONE_MINUS_DST_ALPHA,[aM]:t.CONSTANT_COLOR,[lM]:t.ONE_MINUS_CONSTANT_COLOR,[cM]:t.CONSTANT_ALPHA,[uM]:t.ONE_MINUS_CONSTANT_ALPHA};function z(j,Ie,H,K,ue,ye,je,rt,ot,qe){if(j===rr){m===!0&&(le(t.BLEND),m=!1);return}if(m===!1&&(oe(t.BLEND),m=!0),j!==XS){if(j!==v||qe!==b){if((g!==co||x!==co)&&(t.blendEquation(t.FUNC_ADD),g=co,x=co),qe)switch(j){case yo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case dt:t.blendFunc(t.ONE,t.ONE);break;case E0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case T0:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case yo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case dt:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case E0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case T0:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}h=null,y=null,_=null,E=null,T.set(0,0,0),w=0,v=j,b=qe}return}ue=ue||Ie,ye=ye||H,je=je||K,(Ie!==g||ue!==x)&&(t.blendEquationSeparate(ie[Ie],ie[ue]),g=Ie,x=ue),(H!==h||K!==y||ye!==_||je!==E)&&(t.blendFuncSeparate(xe[H],xe[K],xe[ye],xe[je]),h=H,y=K,_=ye,E=je),(rt.equals(T)===!1||ot!==w)&&(t.blendColor(rt.r,rt.g,rt.b,ot),T.copy(rt),w=ot),v=j,b=!1}function de(j,Ie){j.side===Pt?le(t.CULL_FACE):oe(t.CULL_FACE);let H=j.side===en;Ie&&(H=!H),ve(H),j.blending===yo&&j.transparent===!1?z(rr):z(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);const K=j.stencilWrite;s.setTest(K),K&&(s.setMask(j.stencilWriteMask),s.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),s.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Ce(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?oe(t.SAMPLE_ALPHA_TO_COVERAGE):le(t.SAMPLE_ALPHA_TO_COVERAGE)}function ve(j){O!==j&&(j?t.frontFace(t.CW):t.frontFace(t.CCW),O=j)}function be(j){j!==WS?(oe(t.CULL_FACE),j!==S&&(j===b0?t.cullFace(t.BACK):j===$S?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):le(t.CULL_FACE),S=j}function me(j){j!==M&&(D&&t.lineWidth(j),M=j)}function Ce(j,Ie,H){j?(oe(t.POLYGON_OFFSET_FILL),(C!==Ie||I!==H)&&(t.polygonOffset(Ie,H),C=Ie,I=H)):le(t.POLYGON_OFFSET_FILL)}function we(j){j?oe(t.SCISSOR_TEST):le(t.SCISSOR_TEST)}function F(j){j===void 0&&(j=t.TEXTURE0+k-1),P!==j&&(t.activeTexture(j),P=j)}function R(j,Ie,H){H===void 0&&(P===null?H=t.TEXTURE0+k-1:H=P);let K=W[H];K===void 0&&(K={type:void 0,texture:void 0},W[H]=K),(K.type!==j||K.texture!==Ie)&&(P!==H&&(t.activeTexture(H),P=H),t.bindTexture(j,Ie||Q[j]),K.type=j,K.texture=Ie)}function X(){const j=W[P];j!==void 0&&j.type!==void 0&&(t.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ne(){try{t.compressedTexImage2D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function fe(){try{t.compressedTexImage3D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function J(){try{t.texSubImage2D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function pe(){try{t.texSubImage3D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function se(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function he(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ve(){try{t.texStorage2D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ae(){try{t.texStorage3D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Te(){try{t.texImage2D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Le(){try{t.texImage3D.apply(t,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Be(j){q.equals(j)===!1&&(t.scissor(j.x,j.y,j.z,j.w),q.copy(j))}function De(j){te.equals(j)===!1&&(t.viewport(j.x,j.y,j.z,j.w),te.copy(j))}function Ye(j,Ie){let H=l.get(Ie);H===void 0&&(H=new WeakMap,l.set(Ie,H));let K=H.get(j);K===void 0&&(K=t.getUniformBlockIndex(Ie,j.name),H.set(j,K))}function Ze(j,Ie){const K=l.get(Ie).get(j);a.get(Ie)!==K&&(t.uniformBlockBinding(Ie,K,j.__bindingPointIndex),a.set(Ie,K))}function ut(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),c={},P=null,W={},u={},f=new WeakMap,d=[],p=null,m=!1,v=null,g=null,h=null,y=null,x=null,_=null,E=null,T=new Ue(0,0,0),w=0,b=!1,O=null,S=null,M=null,C=null,I=null,q.set(0,0,t.canvas.width,t.canvas.height),te.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),s.reset()}return{buffers:{color:r,depth:o,stencil:s},enable:oe,disable:le,bindFramebuffer:Ae,drawBuffers:Oe,useProgram:Ge,setBlending:z,setMaterial:de,setFlipSided:ve,setCullFace:be,setLineWidth:me,setPolygonOffset:Ce,setScissorTest:we,activeTexture:F,bindTexture:R,unbindTexture:X,compressedTexImage2D:ne,compressedTexImage3D:fe,texImage2D:Te,texImage3D:Le,updateUBOMapping:Ye,uniformBlockBinding:Ze,texStorage2D:Ve,texStorage3D:ae,texSubImage2D:J,texSubImage3D:pe,compressedTexSubImage2D:se,compressedTexSubImage3D:he,scissor:Be,viewport:De,reset:ut}}function mg(t,e,n,i){const r=RT(i);switch(n){case Cy:return t*e;case Py:return t*e;case Ly:return t*e*2;case Dy:return t*e/r.components*r.byteLength;case Xp:return t*e/r.components*r.byteLength;case Iy:return t*e*2/r.components*r.byteLength;case Yp:return t*e*2/r.components*r.byteLength;case Ry:return t*e*3/r.components*r.byteLength;case Mi:return t*e*4/r.components*r.byteLength;case qp:return t*e*4/r.components*r.byteLength;case _c:case Sc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Mc:case wc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case df:case ff:return Math.max(t,16)*Math.max(e,8)/4;case uf:case hf:return Math.max(t,8)*Math.max(e,8)/2;case pf:case mf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case gf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case vf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case yf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case _f:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Sf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Mf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case wf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case bf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Ef:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Tf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Af:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Cf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Rf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Pf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case bc:case Lf:case Df:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Ny:case If:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Nf:case Uf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function RT(t){switch(t){case dr:case Ey:return{byteLength:1,components:1};case $a:case Ty:case or:return{byteLength:2,components:1};case $p:case jp:return{byteLength:2,components:4};case Eo:case Wp:case er:return{byteLength:4,components:1};case Ay:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function PT(t,e,n,i,r,o,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(F){}function m(F,R){return p?new OffscreenCanvas(F,R):nu("canvas")}function v(F,R,X){let ne=1;const fe=we(F);if((fe.width>X||fe.height>X)&&(ne=X/Math.max(fe.width,fe.height)),ne<1)if(typeof HTMLImageElement!="undefined"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&F instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&F instanceof ImageBitmap||typeof VideoFrame!="undefined"&&F instanceof VideoFrame){const J=Math.floor(ne*fe.width),pe=Math.floor(ne*fe.height);f===void 0&&(f=m(J,pe));const se=R?m(J,pe):f;return se.width=J,se.height=pe,se.getContext("2d").drawImage(F,0,0,J,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+J+"x"+pe+")."),se}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),F;return F}function g(F){return F.generateMipmaps&&F.minFilter!==oi&&F.minFilter!==Wt}function h(F){t.generateMipmap(F)}function y(F,R,X,ne,fe=!1){if(F!==null){if(t[F]!==void 0)return t[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let J=R;if(R===t.RED&&(X===t.FLOAT&&(J=t.R32F),X===t.HALF_FLOAT&&(J=t.R16F),X===t.UNSIGNED_BYTE&&(J=t.R8)),R===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.R8UI),X===t.UNSIGNED_SHORT&&(J=t.R16UI),X===t.UNSIGNED_INT&&(J=t.R32UI),X===t.BYTE&&(J=t.R8I),X===t.SHORT&&(J=t.R16I),X===t.INT&&(J=t.R32I)),R===t.RG&&(X===t.FLOAT&&(J=t.RG32F),X===t.HALF_FLOAT&&(J=t.RG16F),X===t.UNSIGNED_BYTE&&(J=t.RG8)),R===t.RG_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.RG8UI),X===t.UNSIGNED_SHORT&&(J=t.RG16UI),X===t.UNSIGNED_INT&&(J=t.RG32UI),X===t.BYTE&&(J=t.RG8I),X===t.SHORT&&(J=t.RG16I),X===t.INT&&(J=t.RG32I)),R===t.RGB_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.RGB8UI),X===t.UNSIGNED_SHORT&&(J=t.RGB16UI),X===t.UNSIGNED_INT&&(J=t.RGB32UI),X===t.BYTE&&(J=t.RGB8I),X===t.SHORT&&(J=t.RGB16I),X===t.INT&&(J=t.RGB32I)),R===t.RGBA_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),X===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),X===t.UNSIGNED_INT&&(J=t.RGBA32UI),X===t.BYTE&&(J=t.RGBA8I),X===t.SHORT&&(J=t.RGBA16I),X===t.INT&&(J=t.RGBA32I)),R===t.RGB&&X===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),R===t.RGBA){const pe=fe?Qc:pt.getTransfer(ne);X===t.FLOAT&&(J=t.RGBA32F),X===t.HALF_FLOAT&&(J=t.RGBA16F),X===t.UNSIGNED_BYTE&&(J=pe===Rt?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(F,R){let X;return F?R===null||R===Eo||R===Ns?X=t.DEPTH24_STENCIL8:R===er?X=t.DEPTH32F_STENCIL8:R===$a&&(X=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Eo||R===Ns?X=t.DEPTH_COMPONENT24:R===er?X=t.DEPTH_COMPONENT32F:R===$a&&(X=t.DEPTH_COMPONENT16),X}function _(F,R){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==oi&&F.minFilter!==Wt?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function E(F){const R=F.target;R.removeEventListener("dispose",E),w(R),R.isVideoTexture&&u.delete(R)}function T(F){const R=F.target;R.removeEventListener("dispose",T),O(R)}function w(F){const R=i.get(F);if(R.__webglInit===void 0)return;const X=F.source,ne=d.get(X);if(ne){const fe=ne[R.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&b(F),Object.keys(ne).length===0&&d.delete(X)}i.remove(F)}function b(F){const R=i.get(F);t.deleteTexture(R.__webglTexture);const X=F.source,ne=d.get(X);delete ne[R.__cacheKey],s.memory.textures--}function O(F){const R=i.get(F);if(F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(R.__webglFramebuffer[ne]))for(let fe=0;fe<R.__webglFramebuffer[ne].length;fe++)t.deleteFramebuffer(R.__webglFramebuffer[ne][fe]);else t.deleteFramebuffer(R.__webglFramebuffer[ne]);R.__webglDepthbuffer&&t.deleteRenderbuffer(R.__webglDepthbuffer[ne])}else{if(Array.isArray(R.__webglFramebuffer))for(let ne=0;ne<R.__webglFramebuffer.length;ne++)t.deleteFramebuffer(R.__webglFramebuffer[ne]);else t.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&t.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&t.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ne=0;ne<R.__webglColorRenderbuffer.length;ne++)R.__webglColorRenderbuffer[ne]&&t.deleteRenderbuffer(R.__webglColorRenderbuffer[ne]);R.__webglDepthRenderbuffer&&t.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const X=F.textures;for(let ne=0,fe=X.length;ne<fe;ne++){const J=i.get(X[ne]);J.__webglTexture&&(t.deleteTexture(J.__webglTexture),s.memory.textures--),i.remove(X[ne])}i.remove(F)}let S=0;function M(){S=0}function C(){const F=S;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),S+=1,F}function I(F){const R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function k(F,R){const X=i.get(F);if(F.isVideoTexture&&me(F),F.isRenderTargetTexture===!1&&F.version>0&&X.__version!==F.version){const ne=F.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(X,F,R);return}}n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+R)}function D(F,R){const X=i.get(F);if(F.version>0&&X.__version!==F.version){te(X,F,R);return}n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+R)}function L(F,R){const X=i.get(F);if(F.version>0&&X.__version!==F.version){te(X,F,R);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+R)}function U(F,R){const X=i.get(F);if(F.version>0&&X.__version!==F.version){V(X,F,R);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+R)}const P={[ur]:t.REPEAT,[Ui]:t.CLAMP_TO_EDGE,[cf]:t.MIRRORED_REPEAT},W={[oi]:t.NEAREST,[pM]:t.NEAREST_MIPMAP_NEAREST,[Cl]:t.NEAREST_MIPMAP_LINEAR,[Wt]:t.LINEAR,[sd]:t.LINEAR_MIPMAP_NEAREST,[go]:t.LINEAR_MIPMAP_LINEAR},B={[yM]:t.NEVER,[EM]:t.ALWAYS,[_M]:t.LESS,[Oy]:t.LEQUAL,[SM]:t.EQUAL,[bM]:t.GEQUAL,[MM]:t.GREATER,[wM]:t.NOTEQUAL};function Z(F,R){if(R.type===er&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Wt||R.magFilter===sd||R.magFilter===Cl||R.magFilter===go||R.minFilter===Wt||R.minFilter===sd||R.minFilter===Cl||R.minFilter===go)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(F,t.TEXTURE_WRAP_S,P[R.wrapS]),t.texParameteri(F,t.TEXTURE_WRAP_T,P[R.wrapT]),(F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY)&&t.texParameteri(F,t.TEXTURE_WRAP_R,P[R.wrapR]),t.texParameteri(F,t.TEXTURE_MAG_FILTER,W[R.magFilter]),t.texParameteri(F,t.TEXTURE_MIN_FILTER,W[R.minFilter]),R.compareFunction&&(t.texParameteri(F,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(F,t.TEXTURE_COMPARE_FUNC,B[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===oi||R.minFilter!==Cl&&R.minFilter!==go||R.type===er&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(F,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function q(F,R){let X=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",E));const ne=R.source;let fe=d.get(ne);fe===void 0&&(fe={},d.set(ne,fe));const J=I(R);if(J!==F.__cacheKey){fe[J]===void 0&&(fe[J]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,X=!0),fe[J].usedTimes++;const pe=fe[F.__cacheKey];pe!==void 0&&(fe[F.__cacheKey].usedTimes--,pe.usedTimes===0&&b(R)),F.__cacheKey=J,F.__webglTexture=fe[J].texture}return X}function te(F,R,X){let ne=t.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ne=t.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ne=t.TEXTURE_3D);const fe=q(F,R),J=R.source;n.bindTexture(ne,F.__webglTexture,t.TEXTURE0+X);const pe=i.get(J);if(J.version!==pe.__version||fe===!0){n.activeTexture(t.TEXTURE0+X);const se=pt.getPrimaries(pt.workingColorSpace),he=R.colorSpace===Ar?null:pt.getPrimaries(R.colorSpace),Ve=R.colorSpace===Ar||se===he?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let ae=v(R.image,!1,r.maxTextureSize);ae=Ce(R,ae);const Te=o.convert(R.format,R.colorSpace),Le=o.convert(R.type);let Be=y(R.internalFormat,Te,Le,R.colorSpace,R.isVideoTexture);Z(ne,R);let De;const Ye=R.mipmaps,Ze=R.isVideoTexture!==!0,ut=pe.__version===void 0||fe===!0,j=J.dataReady,Ie=_(R,ae);if(R.isDepthTexture)Be=x(R.format===Us,R.type),ut&&(Ze?n.texStorage2D(t.TEXTURE_2D,1,Be,ae.width,ae.height):n.texImage2D(t.TEXTURE_2D,0,Be,ae.width,ae.height,0,Te,Le,null));else if(R.isDataTexture)if(Ye.length>0){Ze&&ut&&n.texStorage2D(t.TEXTURE_2D,Ie,Be,Ye[0].width,Ye[0].height);for(let H=0,K=Ye.length;H<K;H++)De=Ye[H],Ze?j&&n.texSubImage2D(t.TEXTURE_2D,H,0,0,De.width,De.height,Te,Le,De.data):n.texImage2D(t.TEXTURE_2D,H,Be,De.width,De.height,0,Te,Le,De.data);R.generateMipmaps=!1}else Ze?(ut&&n.texStorage2D(t.TEXTURE_2D,Ie,Be,ae.width,ae.height),j&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ae.width,ae.height,Te,Le,ae.data)):n.texImage2D(t.TEXTURE_2D,0,Be,ae.width,ae.height,0,Te,Le,ae.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ze&&ut&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ie,Be,Ye[0].width,Ye[0].height,ae.depth);for(let H=0,K=Ye.length;H<K;H++)if(De=Ye[H],R.format!==Mi)if(Te!==null)if(Ze){if(j)if(R.layerUpdates.size>0){const ue=mg(De.width,De.height,R.format,R.type);for(const ye of R.layerUpdates){const je=De.data.subarray(ye*ue/De.data.BYTES_PER_ELEMENT,(ye+1)*ue/De.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,H,0,0,ye,De.width,De.height,1,Te,je,0,0)}R.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,H,0,0,0,De.width,De.height,ae.depth,Te,De.data,0,0)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,H,Be,De.width,De.height,ae.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?j&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,H,0,0,0,De.width,De.height,ae.depth,Te,Le,De.data):n.texImage3D(t.TEXTURE_2D_ARRAY,H,Be,De.width,De.height,ae.depth,0,Te,Le,De.data)}else{Ze&&ut&&n.texStorage2D(t.TEXTURE_2D,Ie,Be,Ye[0].width,Ye[0].height);for(let H=0,K=Ye.length;H<K;H++)De=Ye[H],R.format!==Mi?Te!==null?Ze?j&&n.compressedTexSubImage2D(t.TEXTURE_2D,H,0,0,De.width,De.height,Te,De.data):n.compressedTexImage2D(t.TEXTURE_2D,H,Be,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?j&&n.texSubImage2D(t.TEXTURE_2D,H,0,0,De.width,De.height,Te,Le,De.data):n.texImage2D(t.TEXTURE_2D,H,Be,De.width,De.height,0,Te,Le,De.data)}else if(R.isDataArrayTexture)if(Ze){if(ut&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ie,Be,ae.width,ae.height,ae.depth),j)if(R.layerUpdates.size>0){const H=mg(ae.width,ae.height,R.format,R.type);for(const K of R.layerUpdates){const ue=ae.data.subarray(K*H/ae.data.BYTES_PER_ELEMENT,(K+1)*H/ae.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,K,ae.width,ae.height,1,Te,Le,ue)}R.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Te,Le,ae.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Be,ae.width,ae.height,ae.depth,0,Te,Le,ae.data);else if(R.isData3DTexture)Ze?(ut&&n.texStorage3D(t.TEXTURE_3D,Ie,Be,ae.width,ae.height,ae.depth),j&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Te,Le,ae.data)):n.texImage3D(t.TEXTURE_3D,0,Be,ae.width,ae.height,ae.depth,0,Te,Le,ae.data);else if(R.isFramebufferTexture){if(ut)if(Ze)n.texStorage2D(t.TEXTURE_2D,Ie,Be,ae.width,ae.height);else{let H=ae.width,K=ae.height;for(let ue=0;ue<Ie;ue++)n.texImage2D(t.TEXTURE_2D,ue,Be,H,K,0,Te,Le,null),H>>=1,K>>=1}}else if(Ye.length>0){if(Ze&&ut){const H=we(Ye[0]);n.texStorage2D(t.TEXTURE_2D,Ie,Be,H.width,H.height)}for(let H=0,K=Ye.length;H<K;H++)De=Ye[H],Ze?j&&n.texSubImage2D(t.TEXTURE_2D,H,0,0,Te,Le,De):n.texImage2D(t.TEXTURE_2D,H,Be,Te,Le,De);R.generateMipmaps=!1}else if(Ze){if(ut){const H=we(ae);n.texStorage2D(t.TEXTURE_2D,Ie,Be,H.width,H.height)}j&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Te,Le,ae)}else n.texImage2D(t.TEXTURE_2D,0,Be,Te,Le,ae);g(R)&&h(ne),pe.__version=J.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function V(F,R,X){if(R.image.length!==6)return;const ne=q(F,R),fe=R.source;n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+X);const J=i.get(fe);if(fe.version!==J.__version||ne===!0){n.activeTexture(t.TEXTURE0+X);const pe=pt.getPrimaries(pt.workingColorSpace),se=R.colorSpace===Ar?null:pt.getPrimaries(R.colorSpace),he=R.colorSpace===Ar||pe===se?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Ve=R.isCompressedTexture||R.image[0].isCompressedTexture,ae=R.image[0]&&R.image[0].isDataTexture,Te=[];for(let K=0;K<6;K++)!Ve&&!ae?Te[K]=v(R.image[K],!0,r.maxCubemapSize):Te[K]=ae?R.image[K].image:R.image[K],Te[K]=Ce(R,Te[K]);const Le=Te[0],Be=o.convert(R.format,R.colorSpace),De=o.convert(R.type),Ye=y(R.internalFormat,Be,De,R.colorSpace),Ze=R.isVideoTexture!==!0,ut=J.__version===void 0||ne===!0,j=fe.dataReady;let Ie=_(R,Le);Z(t.TEXTURE_CUBE_MAP,R);let H;if(Ve){Ze&&ut&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ie,Ye,Le.width,Le.height);for(let K=0;K<6;K++){H=Te[K].mipmaps;for(let ue=0;ue<H.length;ue++){const ye=H[ue];R.format!==Mi?Be!==null?Ze?j&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,0,0,ye.width,ye.height,Be,ye.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,Ye,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,0,0,ye.width,ye.height,Be,De,ye.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,Ye,ye.width,ye.height,0,Be,De,ye.data)}}}else{if(H=R.mipmaps,Ze&&ut){H.length>0&&Ie++;const K=we(Te[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ie,Ye,K.width,K.height)}for(let K=0;K<6;K++)if(ae){Ze?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Te[K].width,Te[K].height,Be,De,Te[K].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,Te[K].width,Te[K].height,0,Be,De,Te[K].data);for(let ue=0;ue<H.length;ue++){const je=H[ue].image[K].image;Ze?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,0,0,je.width,je.height,Be,De,je.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,Ye,je.width,je.height,0,Be,De,je.data)}}else{Ze?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Be,De,Te[K]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,Be,De,Te[K]);for(let ue=0;ue<H.length;ue++){const ye=H[ue];Ze?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,0,0,Be,De,ye.image[K]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,Ye,Be,De,ye.image[K])}}}g(R)&&h(t.TEXTURE_CUBE_MAP),J.__version=fe.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Q(F,R,X,ne,fe,J){const pe=o.convert(X.format,X.colorSpace),se=o.convert(X.type),he=y(X.internalFormat,pe,se,X.colorSpace);if(!i.get(R).__hasExternalTextures){const ae=Math.max(1,R.width>>J),Te=Math.max(1,R.height>>J);fe===t.TEXTURE_3D||fe===t.TEXTURE_2D_ARRAY?n.texImage3D(fe,J,he,ae,Te,R.depth,0,pe,se,null):n.texImage2D(fe,J,he,ae,Te,0,pe,se,null)}n.bindFramebuffer(t.FRAMEBUFFER,F),be(R)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ne,fe,i.get(X).__webglTexture,0,ve(R)):(fe===t.TEXTURE_2D||fe>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ne,fe,i.get(X).__webglTexture,J),n.bindFramebuffer(t.FRAMEBUFFER,null)}function oe(F,R,X){if(t.bindRenderbuffer(t.RENDERBUFFER,F),R.depthBuffer){const ne=R.depthTexture,fe=ne&&ne.isDepthTexture?ne.type:null,J=x(R.stencilBuffer,fe),pe=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=ve(R);be(R)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,se,J,R.width,R.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,se,J,R.width,R.height):t.renderbufferStorage(t.RENDERBUFFER,J,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,pe,t.RENDERBUFFER,F)}else{const ne=R.textures;for(let fe=0;fe<ne.length;fe++){const J=ne[fe],pe=o.convert(J.format,J.colorSpace),se=o.convert(J.type),he=y(J.internalFormat,pe,se,J.colorSpace),Ve=ve(R);X&&be(R)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ve,he,R.width,R.height):be(R)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ve,he,R.width,R.height):t.renderbufferStorage(t.RENDERBUFFER,he,R.width,R.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function le(F,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(R.depthTexture).__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),k(R.depthTexture,0);const ne=i.get(R.depthTexture).__webglTexture,fe=ve(R);if(R.depthTexture.format===Ss)be(R)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ne,0,fe):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ne,0);else if(R.depthTexture.format===Us)be(R)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ne,0,fe):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ae(F){const R=i.get(F),X=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){const ne=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ne){const fe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ne.removeEventListener("dispose",fe)};ne.addEventListener("dispose",fe),R.__depthDisposeCallback=fe}R.__boundDepthTexture=ne}if(F.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");le(R.__webglFramebuffer,F)}else if(X){R.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer[ne]),R.__webglDepthbuffer[ne]===void 0)R.__webglDepthbuffer[ne]=t.createRenderbuffer(),oe(R.__webglDepthbuffer[ne],F,!1);else{const fe=F.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer[ne];t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,fe,t.RENDERBUFFER,J)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=t.createRenderbuffer(),oe(R.__webglDepthbuffer,F,!1);else{const ne=F.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=R.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,fe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Oe(F,R,X){const ne=i.get(F);R!==void 0&&Q(ne.__webglFramebuffer,F,F.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&Ae(F)}function Ge(F){const R=F.texture,X=i.get(F),ne=i.get(R);F.addEventListener("dispose",T);const fe=F.textures,J=F.isWebGLCubeRenderTarget===!0,pe=fe.length>1;if(pe||(ne.__webglTexture===void 0&&(ne.__webglTexture=t.createTexture()),ne.__version=R.version,s.memory.textures++),J){X.__webglFramebuffer=[];for(let se=0;se<6;se++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[se]=[];for(let he=0;he<R.mipmaps.length;he++)X.__webglFramebuffer[se][he]=t.createFramebuffer()}else X.__webglFramebuffer[se]=t.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let se=0;se<R.mipmaps.length;se++)X.__webglFramebuffer[se]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(pe)for(let se=0,he=fe.length;se<he;se++){const Ve=i.get(fe[se]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=t.createTexture(),s.memory.textures++)}if(F.samples>0&&be(F)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let se=0;se<fe.length;se++){const he=fe[se];X.__webglColorRenderbuffer[se]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[se]);const Ve=o.convert(he.format,he.colorSpace),ae=o.convert(he.type),Te=y(he.internalFormat,Ve,ae,he.colorSpace,F.isXRRenderTarget===!0),Le=ve(F);t.renderbufferStorageMultisample(t.RENDERBUFFER,Le,Te,F.width,F.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+se,t.RENDERBUFFER,X.__webglColorRenderbuffer[se])}t.bindRenderbuffer(t.RENDERBUFFER,null),F.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),oe(X.__webglDepthRenderbuffer,F,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(J){n.bindTexture(t.TEXTURE_CUBE_MAP,ne.__webglTexture),Z(t.TEXTURE_CUBE_MAP,R);for(let se=0;se<6;se++)if(R.mipmaps&&R.mipmaps.length>0)for(let he=0;he<R.mipmaps.length;he++)Q(X.__webglFramebuffer[se][he],F,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,he);else Q(X.__webglFramebuffer[se],F,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);g(R)&&h(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(pe){for(let se=0,he=fe.length;se<he;se++){const Ve=fe[se],ae=i.get(Ve);n.bindTexture(t.TEXTURE_2D,ae.__webglTexture),Z(t.TEXTURE_2D,Ve),Q(X.__webglFramebuffer,F,Ve,t.COLOR_ATTACHMENT0+se,t.TEXTURE_2D,0),g(Ve)&&h(t.TEXTURE_2D)}n.unbindTexture()}else{let se=t.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(se=F.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,ne.__webglTexture),Z(se,R),R.mipmaps&&R.mipmaps.length>0)for(let he=0;he<R.mipmaps.length;he++)Q(X.__webglFramebuffer[he],F,R,t.COLOR_ATTACHMENT0,se,he);else Q(X.__webglFramebuffer,F,R,t.COLOR_ATTACHMENT0,se,0);g(R)&&h(se),n.unbindTexture()}F.depthBuffer&&Ae(F)}function ie(F){const R=F.textures;for(let X=0,ne=R.length;X<ne;X++){const fe=R[X];if(g(fe)){const J=F.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,pe=i.get(fe).__webglTexture;n.bindTexture(J,pe),h(J),n.unbindTexture()}}}const xe=[],z=[];function de(F){if(F.samples>0){if(be(F)===!1){const R=F.textures,X=F.width,ne=F.height;let fe=t.COLOR_BUFFER_BIT;const J=F.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=i.get(F),se=R.length>1;if(se)for(let he=0;he<R.length;he++)n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let he=0;he<R.length;he++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(fe|=t.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(fe|=t.STENCIL_BUFFER_BIT)),se){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);const Ve=i.get(R[he]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ve,0)}t.blitFramebuffer(0,0,X,ne,0,0,X,ne,fe,t.NEAREST),l===!0&&(xe.length=0,z.length=0,xe.push(t.COLOR_ATTACHMENT0+he),F.depthBuffer&&F.resolveDepthBuffer===!1&&(xe.push(J),z.push(J),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,z)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),se)for(let he=0;he<R.length;he++){n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);const Ve=i.get(R[he]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.TEXTURE_2D,Ve,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){const R=F.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[R])}}}function ve(F){return Math.min(r.maxSamples,F.samples)}function be(F){const R=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function me(F){const R=s.render.frame;u.get(F)!==R&&(u.set(F,R),F.update())}function Ce(F,R){const X=F.colorSpace,ne=F.format,fe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||X!==Bi&&X!==Ar&&(pt.getTransfer(X)===Rt?(ne!==Mi||fe!==dr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function we(F){return typeof HTMLImageElement!="undefined"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame!="undefined"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=M,this.setTexture2D=k,this.setTexture2DArray=D,this.setTexture3D=L,this.setTextureCube=U,this.rebindTextures=Oe,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=be}function LT(t,e){function n(i,r=Ar){let o;const s=pt.getTransfer(r);if(i===dr)return t.UNSIGNED_BYTE;if(i===$p)return t.UNSIGNED_SHORT_4_4_4_4;if(i===jp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Ay)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Ey)return t.BYTE;if(i===Ty)return t.SHORT;if(i===$a)return t.UNSIGNED_SHORT;if(i===Wp)return t.INT;if(i===Eo)return t.UNSIGNED_INT;if(i===er)return t.FLOAT;if(i===or)return t.HALF_FLOAT;if(i===Cy)return t.ALPHA;if(i===Ry)return t.RGB;if(i===Mi)return t.RGBA;if(i===Py)return t.LUMINANCE;if(i===Ly)return t.LUMINANCE_ALPHA;if(i===Ss)return t.DEPTH_COMPONENT;if(i===Us)return t.DEPTH_STENCIL;if(i===Dy)return t.RED;if(i===Xp)return t.RED_INTEGER;if(i===Iy)return t.RG;if(i===Yp)return t.RG_INTEGER;if(i===qp)return t.RGBA_INTEGER;if(i===_c||i===Sc||i===Mc||i===wc)if(s===Rt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===_c)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===_c)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uf||i===df||i===hf||i===ff)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===uf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===df)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ff)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pf||i===mf||i===gf)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===pf||i===mf)return s===Rt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===gf)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vf||i===xf||i===yf||i===_f||i===Sf||i===Mf||i===wf||i===bf||i===Ef||i===Tf||i===Af||i===Cf||i===Rf||i===Pf)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===vf)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xf)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yf)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_f)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sf)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mf)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wf)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bf)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ef)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tf)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Af)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cf)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rf)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pf)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bc||i===Lf||i===Df)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===bc)return s===Rt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lf)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Df)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ny||i===If||i===Nf||i===Uf)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===bc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===If)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uf)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class DT extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class yt extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const IT={type:"move"};class Ud{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,o=null,s=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const v of e.hand.values()){const g=n.getJointPose(v,i),h=this._getHandJoint(c,v);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=n.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(IT)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const NT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class OT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new Pn,o=e.properties.get(r);o.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new mt({vertexShader:NT,fragmentShader:UT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Se(new rl(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class FT extends Co{constructor(e,n){super();const i=this;let r=null,o=1,s=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,m=null;const v=new OT,g=n.getContextAttributes();let h=null,y=null;const x=[],_=[],E=new Re;let T=null;const w=new ln;w.layers.enable(1),w.viewport=new Et;const b=new ln;b.layers.enable(2),b.viewport=new Et;const O=[w,b],S=new DT;S.layers.enable(1),S.layers.enable(2);let M=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Q=x[V];return Q===void 0&&(Q=new Ud,x[V]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(V){let Q=x[V];return Q===void 0&&(Q=new Ud,x[V]=Q),Q.getGripSpace()},this.getHand=function(V){let Q=x[V];return Q===void 0&&(Q=new Ud,x[V]=Q),Q.getHandSpace()};function I(V){const Q=_.indexOf(V.inputSource);if(Q===-1)return;const oe=x[Q];oe!==void 0&&(oe.update(V.inputSource,V.frame,c||s),oe.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",D);for(let V=0;V<x.length;V++){const Q=_[V];Q!==null&&(_[V]=null,x[V].disconnect(Q))}M=null,C=null,v.reset(),e.setRenderTarget(h),p=null,d=null,f=null,r=null,y=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",k),r.addEventListener("inputsourceschange",D),g.xrCompatible!==!0&&await n.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(E),r.renderState.layers===void 0){const Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(r,n,Q),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ti(p.framebufferWidth,p.framebufferHeight,{format:Mi,type:dr,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Q=null,oe=null,le=null;g.depth&&(le=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Q=g.stencil?Us:Ss,oe=g.stencil?Ns:Eo);const Ae={colorFormat:n.RGBA8,depthFormat:le,scaleFactor:o};f=new XRWebGLBinding(r,n),d=f.createProjectionLayer(Ae),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ti(d.textureWidth,d.textureHeight,{format:Mi,type:dr,depthTexture:new jy(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(a),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function D(V){for(let Q=0;Q<V.removed.length;Q++){const oe=V.removed[Q],le=_.indexOf(oe);le>=0&&(_[le]=null,x[le].disconnect(oe))}for(let Q=0;Q<V.added.length;Q++){const oe=V.added[Q];let le=_.indexOf(oe);if(le===-1){for(let Oe=0;Oe<x.length;Oe++)if(Oe>=_.length){_.push(oe),le=Oe;break}else if(_[Oe]===null){_[Oe]=oe,le=Oe;break}if(le===-1)break}const Ae=x[le];Ae&&Ae.connect(oe)}}const L=new N,U=new N;function P(V,Q,oe){L.setFromMatrixPosition(Q.matrixWorld),U.setFromMatrixPosition(oe.matrixWorld);const le=L.distanceTo(U),Ae=Q.projectionMatrix.elements,Oe=oe.projectionMatrix.elements,Ge=Ae[14]/(Ae[10]-1),ie=Ae[14]/(Ae[10]+1),xe=(Ae[9]+1)/Ae[5],z=(Ae[9]-1)/Ae[5],de=(Ae[8]-1)/Ae[0],ve=(Oe[8]+1)/Oe[0],be=Ge*de,me=Ge*ve,Ce=le/(-de+ve),we=Ce*-de;if(Q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(we),V.translateZ(Ce),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ae[10]===-1)V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const F=Ge+Ce,R=ie+Ce,X=be-we,ne=me+(le-we),fe=xe*ie/R*F,J=z*ie/R*F;V.projectionMatrix.makePerspective(X,ne,fe,J,F,R),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function W(V,Q){Q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let Q=V.near,oe=V.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(oe=v.depthFar)),S.near=b.near=w.near=Q,S.far=b.far=w.far=oe,(M!==S.near||C!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),M=S.near,C=S.far);const le=V.parent,Ae=S.cameras;W(S,le);for(let Oe=0;Oe<Ae.length;Oe++)W(Ae[Oe],le);Ae.length===2?P(S,w,b):S.projectionMatrix.copy(w.projectionMatrix),B(V,S,le)};function B(V,Q,oe){oe===null?V.matrix.copy(Q.matrixWorld):(V.matrix.copy(oe.matrixWorld),V.matrix.invert(),V.matrix.multiply(Q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ff*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let Z=null;function q(V,Q){if(u=Q.getViewerPose(c||s),m=Q,u!==null){const oe=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let le=!1;oe.length!==S.cameras.length&&(S.cameras.length=0,le=!0);for(let Oe=0;Oe<oe.length;Oe++){const Ge=oe[Oe];let ie=null;if(p!==null)ie=p.getViewport(Ge);else{const z=f.getViewSubImage(d,Ge);ie=z.viewport,Oe===0&&(e.setRenderTargetTextures(y,z.colorTexture,d.ignoreDepthValues?void 0:z.depthStencilTexture),e.setRenderTarget(y))}let xe=O[Oe];xe===void 0&&(xe=new ln,xe.layers.enable(Oe),xe.viewport=new Et,O[Oe]=xe),xe.matrix.fromArray(Ge.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(Ge.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(ie.x,ie.y,ie.width,ie.height),Oe===0&&(S.matrix.copy(xe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),le===!0&&S.cameras.push(xe)}const Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){const Oe=f.getDepthInformation(oe[0]);Oe&&Oe.isValid&&Oe.texture&&v.init(e,Oe,r.renderState)}}for(let oe=0;oe<x.length;oe++){const le=_[oe],Ae=x[oe];le!==null&&Ae!==void 0&&Ae.update(le,Q,c||s)}Z&&Z(V,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}const te=new $y;te.setAnimationLoop(q),this.setAnimationLoop=function(V){Z=V},this.dispose=function(){}}}const no=new Ri,zT=new Tt;function kT(t,e){function n(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,Vy(t)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,y,x,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o(g,h):h.isMeshToonMaterial?(o(g,h),f(g,h)):h.isMeshPhongMaterial?(o(g,h),u(g,h)):h.isMeshStandardMaterial?(o(g,h),d(g,h),h.isMeshPhysicalMaterial&&p(g,h,_)):h.isMeshMatcapMaterial?(o(g,h),m(g,h)):h.isMeshDepthMaterial?o(g,h):h.isMeshDistanceMaterial?(o(g,h),v(g,h)):h.isMeshNormalMaterial?o(g,h):h.isLineBasicMaterial?(s(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,y,x):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===en&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===en&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const y=e.get(h),x=y.envMap,_=y.envMapRotation;x&&(g.envMap.value=x,no.copy(_),no.x*=-1,no.y*=-1,no.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(no.y*=-1,no.z*=-1),g.envMapRotation.value.setFromMatrix4(zT.makeRotationFromEuler(no)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform))}function s(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,y,x){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*y,g.scale.value=x*.5,h.map&&(g.map.value=h.map,n(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function d(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,y){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===en&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,h){h.matcap&&(g.matcap.value=h.matcap)}function v(g,h){const y=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function BT(t,e,n,i){let r={},o={},s=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const _=x.program;i.uniformBlockBinding(y,_)}function c(y,x){let _=r[y.id];_===void 0&&(m(y),_=u(y),r[y.id]=_,y.addEventListener("dispose",g));const E=x.program;i.updateUBOMapping(y,E);const T=e.render.frame;o[y.id]!==T&&(d(y),o[y.id]=T)}function u(y){const x=f();y.__bindingPointIndex=x;const _=t.createBuffer(),E=y.__size,T=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,E,T),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,x,_),_}function f(){for(let y=0;y<a;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=r[y.id],_=y.uniforms,E=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let T=0,w=_.length;T<w;T++){const b=Array.isArray(_[T])?_[T]:[_[T]];for(let O=0,S=b.length;O<S;O++){const M=b[O];if(p(M,T,O,E)===!0){const C=M.__offset,I=Array.isArray(M.value)?M.value:[M.value];let k=0;for(let D=0;D<I.length;D++){const L=I[D],U=v(L);typeof L=="number"||typeof L=="boolean"?(M.__data[0]=L,t.bufferSubData(t.UNIFORM_BUFFER,C+k,M.__data)):L.isMatrix3?(M.__data[0]=L.elements[0],M.__data[1]=L.elements[1],M.__data[2]=L.elements[2],M.__data[3]=0,M.__data[4]=L.elements[3],M.__data[5]=L.elements[4],M.__data[6]=L.elements[5],M.__data[7]=0,M.__data[8]=L.elements[6],M.__data[9]=L.elements[7],M.__data[10]=L.elements[8],M.__data[11]=0):(L.toArray(M.__data,k),k+=U.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,C,M.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(y,x,_,E){const T=y.value,w=x+"_"+_;if(E[w]===void 0)return typeof T=="number"||typeof T=="boolean"?E[w]=T:E[w]=T.clone(),!0;{const b=E[w];if(typeof T=="number"||typeof T=="boolean"){if(b!==T)return E[w]=T,!0}else if(b.equals(T)===!1)return b.copy(T),!0}return!1}function m(y){const x=y.uniforms;let _=0;const E=16;for(let w=0,b=x.length;w<b;w++){const O=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,M=O.length;S<M;S++){const C=O[S],I=Array.isArray(C.value)?C.value:[C.value];for(let k=0,D=I.length;k<D;k++){const L=I[k],U=v(L),P=_%E,W=P%U.boundary,B=P+W;_+=W,B!==0&&E-B<U.storage&&(_+=E-B),C.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=U.storage}}}const T=_%E;return T>0&&(_+=E-T),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const _=s.indexOf(x.__bindingPointIndex);s.splice(_,1),t.deleteBuffer(r[x.id]),delete r[x.id],delete o[x.id]}function h(){for(const y in r)t.deleteBuffer(r[y]);s=[],r={},o={}}return{bind:l,update:c,dispose:h}}class Zy{constructor(e={}){const{canvas:n=RM(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=s;const p=new Uint32Array(4),m=new Int32Array(4);let v=null,g=null;const h=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xt,this.toneMapping=kr,this.toneMappingExposure=1;const x=this;let _=!1,E=0,T=0,w=null,b=-1,O=null;const S=new Et,M=new Et;let C=null;const I=new Ue(0);let k=0,D=n.width,L=n.height,U=1,P=null,W=null;const B=new Et(0,0,D,L),Z=new Et(0,0,D,L);let q=!1;const te=new Qp;let V=!1,Q=!1;const oe=new Tt,le=new Tt,Ae=new N,Oe=new Et,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function xe(){return w===null?U:1}let z=i;function de(A,$){return n.getContext(A,$)}try{const A={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Gp}`),n.addEventListener("webglcontextlost",K,!1),n.addEventListener("webglcontextrestored",ue,!1),n.addEventListener("webglcontextcreationerror",ye,!1),z===null){const $="webgl2";if(z=de($,A),z===null)throw de($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ve,be,me,Ce,we,F,R,X,ne,fe,J,pe,se,he,Ve,ae,Te,Le,Be,De,Ye,Ze,ut,j;function Ie(){ve=new jE(z),ve.init(),Ze=new LT(z,ve),be=new BE(z,ve,e,Ze),me=new CT(z),be.reverseDepthBuffer&&me.buffers.depth.setReversed(!0),Ce=new qE(z),we=new fT,F=new PT(z,ve,me,we,be,Ze,Ce),R=new GE(x),X=new $E(x),ne=new nw(z),ut=new zE(z,ne),fe=new XE(z,ne,Ce,ut),J=new ZE(z,fe,ne,Ce),Be=new KE(z,be,F),ae=new HE(we),pe=new hT(x,R,X,ve,be,ut,ae),se=new kT(x,we),he=new mT,Ve=new ST(ve),Le=new FE(x,R,X,me,J,d,l),Te=new TT(x,J,be),j=new BT(z,Ce,be,me),De=new kE(z,ve,Ce),Ye=new YE(z,ve,Ce),Ce.programs=pe.programs,x.capabilities=be,x.extensions=ve,x.properties=we,x.renderLists=he,x.shadowMap=Te,x.state=me,x.info=Ce}Ie();const H=new FT(x,z);this.xr=H,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const A=ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(A){A!==void 0&&(U=A,this.setSize(D,L,!1))},this.getSize=function(A){return A.set(D,L)},this.setSize=function(A,$,G=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=A,L=$,n.width=Math.floor(A*U),n.height=Math.floor($*U),G===!0&&(n.style.width=A+"px",n.style.height=$+"px"),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(D*U,L*U).floor()},this.setDrawingBufferSize=function(A,$,G){D=A,L=$,U=G,n.width=Math.floor(A*G),n.height=Math.floor($*G),this.setViewport(0,0,A,$)},this.getCurrentViewport=function(A){return A.copy(S)},this.getViewport=function(A){return A.copy(B)},this.setViewport=function(A,$,G,ee){A.isVector4?B.set(A.x,A.y,A.z,A.w):B.set(A,$,G,ee),me.viewport(S.copy(B).multiplyScalar(U).round())},this.getScissor=function(A){return A.copy(Z)},this.setScissor=function(A,$,G,ee){A.isVector4?Z.set(A.x,A.y,A.z,A.w):Z.set(A,$,G,ee),me.scissor(M.copy(Z).multiplyScalar(U).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(A){me.setScissorTest(q=A)},this.setOpaqueSort=function(A){P=A},this.setTransparentSort=function(A){W=A},this.getClearColor=function(A){return A.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(A=!0,$=!0,G=!0){let ee=0;if(A){let Y=!1;if(w!==null){const Ee=w.texture.format;Y=Ee===qp||Ee===Yp||Ee===Xp}if(Y){const Ee=w.texture.type,Pe=Ee===dr||Ee===Eo||Ee===$a||Ee===Ns||Ee===$p||Ee===jp,He=Le.getClearColor(),We=Le.getClearAlpha(),et=He.r,Ke=He.g,ze=He.b;Pe?(p[0]=et,p[1]=Ke,p[2]=ze,p[3]=We,z.clearBufferuiv(z.COLOR,0,p)):(m[0]=et,m[1]=Ke,m[2]=ze,m[3]=We,z.clearBufferiv(z.COLOR,0,m))}else ee|=z.COLOR_BUFFER_BIT}$&&(ee|=z.DEPTH_BUFFER_BIT,z.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),G&&(ee|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",K,!1),n.removeEventListener("webglcontextrestored",ue,!1),n.removeEventListener("webglcontextcreationerror",ye,!1),he.dispose(),Ve.dispose(),we.dispose(),R.dispose(),X.dispose(),J.dispose(),ut.dispose(),j.dispose(),pe.dispose(),H.dispose(),H.removeEventListener("sessionstart",un),H.removeEventListener("sessionend",dn),At.stop()};function K(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const A=Ce.autoReset,$=Te.enabled,G=Te.autoUpdate,ee=Te.needsUpdate,Y=Te.type;Ie(),Ce.autoReset=A,Te.enabled=$,Te.autoUpdate=G,Te.needsUpdate=ee,Te.type=Y}function ye(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function je(A){const $=A.target;$.removeEventListener("dispose",je),rt($)}function rt(A){ot(A),we.remove(A)}function ot(A){const $=we.get(A).programs;$!==void 0&&($.forEach(function(G){pe.releaseProgram(G)}),A.isShaderMaterial&&pe.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,G,ee,Y,Ee){$===null&&($=Ge);const Pe=Y.isMesh&&Y.matrixWorld.determinant()<0,He=re(A,$,G,ee,Y);me.setMaterial(ee,Pe);let We=G.index,et=1;if(ee.wireframe===!0){if(We=fe.getWireframeAttribute(G),We===void 0)return;et=2}const Ke=G.drawRange,ze=G.attributes.position;let Qe=Ke.start*et,Mt=(Ke.start+Ke.count)*et;Ee!==null&&(Qe=Math.max(Qe,Ee.start*et),Mt=Math.min(Mt,(Ee.start+Ee.count)*et)),We!==null?(Qe=Math.max(Qe,0),Mt=Math.min(Mt,We.count)):ze!=null&&(Qe=Math.max(Qe,0),Mt=Math.min(Mt,ze.count));const Ct=Mt-Qe;if(Ct<0||Ct===1/0)return;ut.setup(Y,ee,He,G,We);let Hn,vt=De;if(We!==null&&(Hn=ne.get(We),vt=Ye,vt.setIndex(Hn)),Y.isMesh)ee.wireframe===!0?(me.setLineWidth(ee.wireframeLinewidth*xe()),vt.setMode(z.LINES)):vt.setMode(z.TRIANGLES);else if(Y.isLine){let Xe=ee.linewidth;Xe===void 0&&(Xe=1),me.setLineWidth(Xe*xe()),Y.isLineSegments?vt.setMode(z.LINES):Y.isLineLoop?vt.setMode(z.LINE_LOOP):vt.setMode(z.LINE_STRIP)}else Y.isPoints?vt.setMode(z.POINTS):Y.isSprite&&vt.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)vt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))vt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Xe=Y._multiDrawStarts,hn=Y._multiDrawCounts,xt=Y._multiDrawCount,hi=We?ne.get(We).bytesPerElement:1,Po=we.get(ee).currentProgram.getUniforms();for(let Gn=0;Gn<xt;Gn++)Po.setValue(z,"_gl_DrawID",Gn),vt.render(Xe[Gn]/hi,hn[Gn])}else if(Y.isInstancedMesh)vt.renderInstances(Qe,Ct,Y.count);else if(G.isInstancedBufferGeometry){const Xe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,hn=Math.min(G.instanceCount,Xe);vt.renderInstances(Qe,Ct,hn)}else vt.render(Qe,Ct)};function qe(A,$,G){A.transparent===!0&&A.side===Pt&&A.forceSinglePass===!1?(A.side=en,A.needsUpdate=!0,Kr(A,$,G),A.side=Ci,A.needsUpdate=!0,Kr(A,$,G),A.side=Pt):Kr(A,$,G)}this.compile=function(A,$,G=null){G===null&&(G=A),g=Ve.get(G),g.init($),y.push(g),G.traverseVisible(function(Y){Y.isLight&&Y.layers.test($.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),A!==G&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test($.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),g.setupLights();const ee=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Ee=Y.material;if(Ee)if(Array.isArray(Ee))for(let Pe=0;Pe<Ee.length;Pe++){const He=Ee[Pe];qe(He,G,Y),ee.add(He)}else qe(Ee,G,Y),ee.add(Ee)}),y.pop(),g=null,ee},this.compileAsync=function(A,$,G=null){const ee=this.compile(A,$,G);return new Promise(Y=>{function Ee(){if(ee.forEach(function(Pe){we.get(Pe).currentProgram.isReady()&&ee.delete(Pe)}),ee.size===0){Y(A);return}setTimeout(Ee,10)}ve.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Je=null;function Dt(A){Je&&Je(A)}function un(){At.stop()}function dn(){At.start()}const At=new $y;At.setAnimationLoop(Dt),typeof self!="undefined"&&At.setContext(self),this.setAnimationLoop=function(A){Je=A,H.setAnimationLoop(A),A===null?At.stop():At.start()},H.addEventListener("sessionstart",un),H.addEventListener("sessionend",dn),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera($),$=H.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,$,w),g=Ve.get(A,y.length),g.init($),y.push(g),le.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),te.setFromProjectionMatrix(le),Q=this.localClippingEnabled,V=ae.init(this.clippingPlanes,Q),v=he.get(A,h.length),v.init(),h.push(v),H.enabled===!0&&H.isPresenting===!0){const Ee=x.xr.getDepthSensingMesh();Ee!==null&&$t(Ee,$,-1/0,x.sortObjects)}$t(A,$,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(P,W),ie=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,ie&&Le.addToRenderList(v,A),this.info.render.frame++,V===!0&&ae.beginShadows();const G=g.state.shadowsArray;Te.render(G,A,$),V===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=v.opaque,Y=v.transmissive;if(g.setupLights(),$.isArrayCamera){const Ee=$.cameras;if(Y.length>0)for(let Pe=0,He=Ee.length;Pe<He;Pe++){const We=Ee[Pe];Ut(ee,Y,A,We)}ie&&Le.render(A);for(let Pe=0,He=Ee.length;Pe<He;Pe++){const We=Ee[Pe];St(v,A,We,We.viewport)}}else Y.length>0&&Ut(ee,Y,A,$),ie&&Le.render(A),St(v,A,$);w!==null&&(F.updateMultisampleRenderTarget(w),F.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(x,A,$),ut.resetDefaultState(),b=-1,O=null,y.pop(),y.length>0?(g=y[y.length-1],V===!0&&ae.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,h.pop(),h.length>0?v=h[h.length-1]:v=null};function $t(A,$,G,ee){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||te.intersectsSprite(A)){ee&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(le);const Pe=J.update(A),He=A.material;He.visible&&v.push(A,Pe,He,G,Oe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||te.intersectsObject(A))){const Pe=J.update(A),He=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Oe.copy(Pe.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(le)),Array.isArray(He)){const We=Pe.groups;for(let et=0,Ke=We.length;et<Ke;et++){const ze=We[et],Qe=He[ze.materialIndex];Qe&&Qe.visible&&v.push(A,Pe,Qe,G,Oe.z,ze)}}else He.visible&&v.push(A,Pe,He,G,Oe.z,null)}}const Ee=A.children;for(let Pe=0,He=Ee.length;Pe<He;Pe++)$t(Ee[Pe],$,G,ee)}function St(A,$,G,ee){const Y=A.opaque,Ee=A.transmissive,Pe=A.transparent;g.setupLightsView(G),V===!0&&ae.setGlobalState(x.clippingPlanes,G),ee&&me.viewport(S.copy(ee)),Y.length>0&&Qn(Y,$,G),Ee.length>0&&Qn(Ee,$,G),Pe.length>0&&Qn(Pe,$,G),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ut(A,$,G,ee){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ee.id]===void 0&&(g.state.transmissionRenderTarget[ee.id]=new Ti(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?or:dr,minFilter:go,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));const Ee=g.state.transmissionRenderTarget[ee.id],Pe=ee.viewport||S;Ee.setSize(Pe.z,Pe.w);const He=x.getRenderTarget();x.setRenderTarget(Ee),x.getClearColor(I),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),ie&&Le.render(G);const We=x.toneMapping;x.toneMapping=kr;const et=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),g.setupLightsView(ee),V===!0&&ae.setGlobalState(x.clippingPlanes,ee),Qn(A,G,ee),F.updateMultisampleRenderTarget(Ee),F.updateRenderTargetMipmap(Ee),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ze=0,Qe=$.length;ze<Qe;ze++){const Mt=$[ze],Ct=Mt.object,Hn=Mt.geometry,vt=Mt.material,Xe=Mt.group;if(vt.side===Pt&&Ct.layers.test(ee.layers)){const hn=vt.side;vt.side=en,vt.needsUpdate=!0,qr(Ct,G,ee,Hn,vt,Xe),vt.side=hn,vt.needsUpdate=!0,Ke=!0}}Ke===!0&&(F.updateMultisampleRenderTarget(Ee),F.updateRenderTargetMipmap(Ee))}x.setRenderTarget(He),x.setClearColor(I,k),et!==void 0&&(ee.viewport=et),x.toneMapping=We}function Qn(A,$,G){const ee=$.isScene===!0?$.overrideMaterial:null;for(let Y=0,Ee=A.length;Y<Ee;Y++){const Pe=A[Y],He=Pe.object,We=Pe.geometry,et=ee===null?Pe.material:ee,Ke=Pe.group;He.layers.test(G.layers)&&qr(He,$,G,We,et,Ke)}}function qr(A,$,G,ee,Y,Ee){A.onBeforeRender(x,$,G,ee,Y,Ee),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(x,$,G,ee,A,Ee),Y.transparent===!0&&Y.side===Pt&&Y.forceSinglePass===!1?(Y.side=en,Y.needsUpdate=!0,x.renderBufferDirect(G,$,ee,Y,A,Ee),Y.side=Ci,Y.needsUpdate=!0,x.renderBufferDirect(G,$,ee,Y,A,Ee),Y.side=Pt):x.renderBufferDirect(G,$,ee,Y,A,Ee),A.onAfterRender(x,$,G,ee,Y,Ee)}function Kr(A,$,G){$.isScene!==!0&&($=Ge);const ee=we.get(A),Y=g.state.lights,Ee=g.state.shadowsArray,Pe=Y.state.version,He=pe.getParameters(A,Y.state,Ee,$,G),We=pe.getProgramCacheKey(He);let et=ee.programs;ee.environment=A.isMeshStandardMaterial?$.environment:null,ee.fog=$.fog,ee.envMap=(A.isMeshStandardMaterial?X:R).get(A.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,et===void 0&&(A.addEventListener("dispose",je),et=new Map,ee.programs=et);let Ke=et.get(We);if(Ke!==void 0){if(ee.currentProgram===Ke&&ee.lightsStateVersion===Pe)return ul(A,He),Ke}else He.uniforms=pe.getUniforms(A),A.onBeforeCompile(He,x),Ke=pe.acquireProgram(He,We),et.set(We,Ke),ee.uniforms=He.uniforms;const ze=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=ae.uniform),ul(A,He),ee.needsLights=Fe(A),ee.lightsStateVersion=Pe,ee.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.lightProbe.value=Y.state.probe,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.directionalShadowMap.value=Y.state.directionalShadowMap,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotShadowMap.value=Y.state.spotShadowMap,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMap.value=Y.state.pointShadowMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),ee.currentProgram=Ke,ee.uniformsList=null,Ke}function Ro(A){if(A.uniformsList===null){const $=A.currentProgram.getUniforms();A.uniformsList=Ac.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function ul(A,$){const G=we.get(A);G.outputColorSpace=$.outputColorSpace,G.batching=$.batching,G.batchingColor=$.batchingColor,G.instancing=$.instancing,G.instancingColor=$.instancingColor,G.instancingMorph=$.instancingMorph,G.skinning=$.skinning,G.morphTargets=$.morphTargets,G.morphNormals=$.morphNormals,G.morphColors=$.morphColors,G.morphTargetsCount=$.morphTargetsCount,G.numClippingPlanes=$.numClippingPlanes,G.numIntersection=$.numClipIntersection,G.vertexAlphas=$.vertexAlphas,G.vertexTangents=$.vertexTangents,G.toneMapping=$.toneMapping}function re(A,$,G,ee,Y){$.isScene!==!0&&($=Ge),F.resetTextureUnits();const Ee=$.fog,Pe=ee.isMeshStandardMaterial?$.environment:null,He=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Bi,We=(ee.isMeshStandardMaterial?X:R).get(ee.envMap||Pe),et=ee.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ke=!!G.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ze=!!G.morphAttributes.position,Qe=!!G.morphAttributes.normal,Mt=!!G.morphAttributes.color;let Ct=kr;ee.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ct=x.toneMapping);const Hn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,vt=Hn!==void 0?Hn.length:0,Xe=we.get(ee),hn=g.state.lights;if(V===!0&&(Q===!0||A!==O)){const Jn=A===O&&ee.id===b;ae.setState(ee,A,Jn)}let xt=!1;ee.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==hn.state.version||Xe.outputColorSpace!==He||Y.isBatchedMesh&&Xe.batching===!1||!Y.isBatchedMesh&&Xe.batching===!0||Y.isBatchedMesh&&Xe.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Xe.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Xe.instancing===!1||!Y.isInstancedMesh&&Xe.instancing===!0||Y.isSkinnedMesh&&Xe.skinning===!1||!Y.isSkinnedMesh&&Xe.skinning===!0||Y.isInstancedMesh&&Xe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Xe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Xe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Xe.instancingMorph===!1&&Y.morphTexture!==null||Xe.envMap!==We||ee.fog===!0&&Xe.fog!==Ee||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ae.numPlanes||Xe.numIntersection!==ae.numIntersection)||Xe.vertexAlphas!==et||Xe.vertexTangents!==Ke||Xe.morphTargets!==ze||Xe.morphNormals!==Qe||Xe.morphColors!==Mt||Xe.toneMapping!==Ct||Xe.morphTargetsCount!==vt)&&(xt=!0):(xt=!0,Xe.__version=ee.version);let hi=Xe.currentProgram;xt===!0&&(hi=Kr(ee,$,Y));let Po=!1,Gn=!1,Lu=!1;const jt=hi.getUniforms(),fr=Xe.uniforms;if(me.useProgram(hi.program)&&(Po=!0,Gn=!0,Lu=!0),ee.id!==b&&(b=ee.id,Gn=!0),Po||O!==A){be.reverseDepthBuffer?(oe.copy(A.projectionMatrix),LM(oe),DM(oe),jt.setValue(z,"projectionMatrix",oe)):jt.setValue(z,"projectionMatrix",A.projectionMatrix),jt.setValue(z,"viewMatrix",A.matrixWorldInverse);const Jn=jt.map.cameraPosition;Jn!==void 0&&Jn.setValue(z,Ae.setFromMatrixPosition(A.matrixWorld)),be.logarithmicDepthBuffer&&jt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&jt.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),O!==A&&(O=A,Gn=!0,Lu=!0)}if(Y.isSkinnedMesh){jt.setOptional(z,Y,"bindMatrix"),jt.setOptional(z,Y,"bindMatrixInverse");const Jn=Y.skeleton;Jn&&(Jn.boneTexture===null&&Jn.computeBoneTexture(),jt.setValue(z,"boneTexture",Jn.boneTexture,F))}Y.isBatchedMesh&&(jt.setOptional(z,Y,"batchingTexture"),jt.setValue(z,"batchingTexture",Y._matricesTexture,F),jt.setOptional(z,Y,"batchingIdTexture"),jt.setValue(z,"batchingIdTexture",Y._indirectTexture,F),jt.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&jt.setValue(z,"batchingColorTexture",Y._colorsTexture,F));const Du=G.morphAttributes;if((Du.position!==void 0||Du.normal!==void 0||Du.color!==void 0)&&Be.update(Y,G,hi),(Gn||Xe.receiveShadow!==Y.receiveShadow)&&(Xe.receiveShadow=Y.receiveShadow,jt.setValue(z,"receiveShadow",Y.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(fr.envMap.value=We,fr.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&$.environment!==null&&(fr.envMapIntensity.value=$.environmentIntensity),Gn&&(jt.setValue(z,"toneMappingExposure",x.toneMappingExposure),Xe.needsLights&&$e(fr,Lu),Ee&&ee.fog===!0&&se.refreshFogUniforms(fr,Ee),se.refreshMaterialUniforms(fr,ee,U,L,g.state.transmissionRenderTarget[A.id]),Ac.upload(z,Ro(Xe),fr,F)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ac.upload(z,Ro(Xe),fr,F),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&jt.setValue(z,"center",Y.center),jt.setValue(z,"modelViewMatrix",Y.modelViewMatrix),jt.setValue(z,"normalMatrix",Y.normalMatrix),jt.setValue(z,"modelMatrix",Y.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Jn=ee.uniformsGroups;for(let Iu=0,u_=Jn.length;Iu<u_;Iu++){const hm=Jn[Iu];j.update(hm,hi),j.bind(hm,hi)}}return hi}function $e(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function Fe(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,$,G){we.get(A.texture).__webglTexture=$,we.get(A.depthTexture).__webglTexture=G;const ee=we.get(A);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=G===void 0,ee.__autoAllocateDepthBuffer||ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,$){const G=we.get(A);G.__webglFramebuffer=$,G.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,G=0){w=A,E=$,T=G;let ee=!0,Y=null,Ee=!1,Pe=!1;if(A){const We=we.get(A);if(We.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(z.FRAMEBUFFER,null),ee=!1;else if(We.__webglFramebuffer===void 0)F.setupRenderTarget(A);else if(We.__hasExternalTextures)F.rebindTextures(A,we.get(A.texture).__webglTexture,we.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ze=A.depthTexture;if(We.__boundDepthTexture!==ze){if(ze!==null&&we.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(A)}}const et=A.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Pe=!0);const Ke=we.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[$])?Y=Ke[$][G]:Y=Ke[$],Ee=!0):A.samples>0&&F.useMultisampledRTT(A)===!1?Y=we.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?Y=Ke[G]:Y=Ke,S.copy(A.viewport),M.copy(A.scissor),C=A.scissorTest}else S.copy(B).multiplyScalar(U).floor(),M.copy(Z).multiplyScalar(U).floor(),C=q;if(me.bindFramebuffer(z.FRAMEBUFFER,Y)&&ee&&me.drawBuffers(A,Y),me.viewport(S),me.scissor(M),me.setScissorTest(C),Ee){const We=we.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+$,We.__webglTexture,G)}else if(Pe){const We=we.get(A.texture),et=$||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.__webglTexture,G||0,et)}b=-1},this.readRenderTargetPixels=function(A,$,G,ee,Y,Ee,Pe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=we.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(He=He[Pe]),He){me.bindFramebuffer(z.FRAMEBUFFER,He);try{const We=A.texture,et=We.format,Ke=We.type;if(!be.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-ee&&G>=0&&G<=A.height-Y&&z.readPixels($,G,ee,Y,Ze.convert(et),Ze.convert(Ke),Ee)}finally{const We=w!==null?we.get(w).__webglFramebuffer:null;me.bindFramebuffer(z.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,$,G,ee,Y,Ee,Pe){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=we.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(He=He[Pe]),He){const We=A.texture,et=We.format,Ke=We.type;if(!be.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=A.width-ee&&G>=0&&G<=A.height-Y){me.bindFramebuffer(z.FRAMEBUFFER,He);const ze=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ze),z.bufferData(z.PIXEL_PACK_BUFFER,Ee.byteLength,z.STREAM_READ),z.readPixels($,G,ee,Y,Ze.convert(et),Ze.convert(Ke),0);const Qe=w!==null?we.get(w).__webglFramebuffer:null;me.bindFramebuffer(z.FRAMEBUFFER,Qe);const Mt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await PM(z,Mt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ze),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ee),z.deleteBuffer(ze),z.deleteSync(Mt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,$=null,G=0){A.isTexture!==!0&&(Tc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1]);const ee=Math.pow(2,-G),Y=Math.floor(A.image.width*ee),Ee=Math.floor(A.image.height*ee),Pe=$!==null?$.x:0,He=$!==null?$.y:0;F.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,G,0,0,Pe,He,Y,Ee),me.unbindTexture()},this.copyTextureToTexture=function(A,$,G=null,ee=null,Y=0){A.isTexture!==!0&&(Tc("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,A=arguments[1],$=arguments[2],Y=arguments[3]||0,G=null);let Ee,Pe,He,We,et,Ke;G!==null?(Ee=G.max.x-G.min.x,Pe=G.max.y-G.min.y,He=G.min.x,We=G.min.y):(Ee=A.image.width,Pe=A.image.height,He=0,We=0),ee!==null?(et=ee.x,Ke=ee.y):(et=0,Ke=0);const ze=Ze.convert($.format),Qe=Ze.convert($.type);F.setTexture2D($,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,$.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,$.unpackAlignment);const Mt=z.getParameter(z.UNPACK_ROW_LENGTH),Ct=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Hn=z.getParameter(z.UNPACK_SKIP_PIXELS),vt=z.getParameter(z.UNPACK_SKIP_ROWS),Xe=z.getParameter(z.UNPACK_SKIP_IMAGES),hn=A.isCompressedTexture?A.mipmaps[Y]:A.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,hn.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,hn.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,He),z.pixelStorei(z.UNPACK_SKIP_ROWS,We),A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Y,et,Ke,Ee,Pe,ze,Qe,hn.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Y,et,Ke,hn.width,hn.height,ze,hn.data):z.texSubImage2D(z.TEXTURE_2D,Y,et,Ke,Ee,Pe,ze,Qe,hn),z.pixelStorei(z.UNPACK_ROW_LENGTH,Mt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ct),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Hn),z.pixelStorei(z.UNPACK_SKIP_ROWS,vt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Xe),Y===0&&$.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),me.unbindTexture()},this.copyTextureToTexture3D=function(A,$,G=null,ee=null,Y=0){A.isTexture!==!0&&(Tc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,ee=arguments[1]||null,A=arguments[2],$=arguments[3],Y=arguments[4]||0);let Ee,Pe,He,We,et,Ke,ze,Qe,Mt;const Ct=A.isCompressedTexture?A.mipmaps[Y]:A.image;G!==null?(Ee=G.max.x-G.min.x,Pe=G.max.y-G.min.y,He=G.max.z-G.min.z,We=G.min.x,et=G.min.y,Ke=G.min.z):(Ee=Ct.width,Pe=Ct.height,He=Ct.depth,We=0,et=0,Ke=0),ee!==null?(ze=ee.x,Qe=ee.y,Mt=ee.z):(ze=0,Qe=0,Mt=0);const Hn=Ze.convert($.format),vt=Ze.convert($.type);let Xe;if($.isData3DTexture)F.setTexture3D($,0),Xe=z.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)F.setTexture2DArray($,0),Xe=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,$.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,$.unpackAlignment);const hn=z.getParameter(z.UNPACK_ROW_LENGTH),xt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),hi=z.getParameter(z.UNPACK_SKIP_PIXELS),Po=z.getParameter(z.UNPACK_SKIP_ROWS),Gn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ct.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ct.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,We),z.pixelStorei(z.UNPACK_SKIP_ROWS,et),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ke),A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Xe,Y,ze,Qe,Mt,Ee,Pe,He,Hn,vt,Ct.data):$.isCompressedArrayTexture?z.compressedTexSubImage3D(Xe,Y,ze,Qe,Mt,Ee,Pe,He,Hn,Ct.data):z.texSubImage3D(Xe,Y,ze,Qe,Mt,Ee,Pe,He,Hn,vt,Ct),z.pixelStorei(z.UNPACK_ROW_LENGTH,hn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,hi),z.pixelStorei(z.UNPACK_SKIP_ROWS,Po),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Gn),Y===0&&$.generateMipmaps&&z.generateMipmap(Xe),me.unbindTexture()},this.initRenderTarget=function(A){we.get(A).__webglFramebuffer===void 0&&F.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?F.setTextureCube(A,0):A.isData3DTexture?F.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?F.setTexture2DArray(A,0):F.setTexture2D(A,0),me.unbindTexture()},this.resetState=function(){E=0,T=0,w=null,me.reset(),ut.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===Kp?"display-p3":"srgb",n.unpackColorSpace=pt.workingColorSpace===bu?"display-p3":"srgb"}}class Gs extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class HT{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Of,this.updateRanges=[],this.version=0,this.uuid=Br()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,o=this.stride;r<o;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Br()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Br()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const En=new N;class iu{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)En.fromBufferAttribute(this,n),En.applyMatrix4(e),this.setXYZ(n,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)En.fromBufferAttribute(this,n),En.applyNormalMatrix(e),this.setXYZ(n,En.x,En.y,En.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)En.fromBufferAttribute(this,n),En.transformDirection(e),this.setXYZ(n,En.x,En.y,En.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=Ni(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=wt(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Ni(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Ni(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Ni(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Ni(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=wt(n,this.array),i=wt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=wt(n,this.array),i=wt(i,this.array),r=wt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(n=wt(n,this.array),i=wt(i,this.array),r=wt(r,this.array),o=wt(o,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[r+o])}return new ht(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new iu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Vs extends Yr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let jo;const oa=new N,Xo=new N,Yo=new N,qo=new Re,sa=new Re,Qy=new Tt,ql=new N,aa=new N,Kl=new N,gg=new Re,Od=new Re,vg=new Re;class ol extends tn{constructor(e=new Vs){if(super(),this.isSprite=!0,this.type="Sprite",jo===void 0){jo=new lt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new HT(n,5);jo.setIndex([0,1,2,0,2,3]),jo.setAttribute("position",new iu(i,3,0,!1)),jo.setAttribute("uv",new iu(i,2,3,!1))}this.geometry=jo,this.material=e,this.center=new Re(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xo.setFromMatrixScale(this.matrixWorld),Qy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xo.multiplyScalar(-Yo.z);const i=this.material.rotation;let r,o;i!==0&&(o=Math.cos(i),r=Math.sin(i));const s=this.center;Zl(ql.set(-.5,-.5,0),Yo,s,Xo,r,o),Zl(aa.set(.5,-.5,0),Yo,s,Xo,r,o),Zl(Kl.set(.5,.5,0),Yo,s,Xo,r,o),gg.set(0,0),Od.set(1,0),vg.set(1,1);let a=e.ray.intersectTriangle(ql,aa,Kl,!1,oa);if(a===null&&(Zl(aa.set(-.5,.5,0),Yo,s,Xo,r,o),Od.set(0,1),a=e.ray.intersectTriangle(ql,Kl,aa,!1,oa),a===null))return;const l=e.ray.origin.distanceTo(oa);l<e.near||l>e.far||n.push({distance:l,point:oa.clone(),uv:ii.getInterpolation(oa,ql,aa,Kl,gg,Od,vg,new Re),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Zl(t,e,n,i,r,o){qo.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(sa.x=o*qo.x-r*qo.y,sa.y=r*qo.x+o*qo.y):sa.copy(qo),t.copy(e),t.x+=sa.x,t.y+=sa.y,t.applyMatrix4(Qy)}class Hr extends Yr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ru=new N,ou=new N,xg=new Tt,la=new il,Ql=new nl,Fd=new N,yg=new N;class Gr extends tn{constructor(e=new lt,n=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,o=n.count;r<o;r++)ru.fromBufferAttribute(n,r-1),ou.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=ru.distanceTo(ou);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,o=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(r),Ql.radius+=o,e.ray.intersectsSphere(Ql)===!1)return;xg.copy(r).invert(),la.copy(e.ray).applyMatrix4(xg);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,s.start),m=Math.min(u.count,s.start+s.count);for(let v=p,g=m-1;v<g;v+=c){const h=u.getX(v),y=u.getX(v+1),x=Jl(this,e,la,l,h,y);x&&n.push(x)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(p),h=Jl(this,e,la,l,v,g);h&&n.push(h)}}else{const p=Math.max(0,s.start),m=Math.min(d.count,s.start+s.count);for(let v=p,g=m-1;v<g;v+=c){const h=Jl(this,e,la,l,v,v+1);h&&n.push(h)}if(this.isLineLoop){const v=Jl(this,e,la,l,m-1,p);v&&n.push(v)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Jl(t,e,n,i,r,o){const s=t.geometry.attributes.position;if(ru.fromBufferAttribute(s,r),ou.fromBufferAttribute(s,o),n.distanceSqToSegment(ru,ou,Fd,yg)>i)return;Fd.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(Fd);if(!(l<e.near||l>e.far))return{distance:l,point:yg.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}const _g=new N,Sg=new N;class GT extends Gr{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,o=n.count;r<o;r+=2)_g.fromBufferAttribute(n,r),Sg.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+_g.distanceTo(Sg);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class si extends Yr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Mg=new Tt,kf=new il,ec=new nl,tc=new N;class wi extends tn{constructor(e=new lt,n=new si){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,o=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(r),ec.radius+=o,e.ray.intersectsSphere(ec)===!1)return;Mg.copy(r).invert(),kf.copy(e.ray).applyMatrix4(Mg);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);for(let m=d,v=p;m<v;m++){const g=c.getX(m);tc.fromBufferAttribute(f,g),wg(tc,g,l,r,e,n,this)}}else{const d=Math.max(0,s.start),p=Math.min(f.count,s.start+s.count);for(let m=d,v=p;m<v;m++)tc.fromBufferAttribute(f,m),wg(tc,m,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function wg(t,e,n,i,r,o,s){const a=kf.distanceSqToPoint(t);if(a<n){const l=new N;kf.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class Bn extends Pn{constructor(e,n,i,r,o,s,a,l,c){super(e,n,i,r,o,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),o=0;n.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),o+=i.distanceTo(r),n.push(o),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){const i=this.getLengths();let r=0;const o=i.length;let s;n?s=n:s=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-s,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===s)return r/(o-1);const u=i[r],d=i[r+1]-u,p=(s-u)/d;return(r+p)/(o-1)}getTangent(e,n){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);const s=this.getPoint(r),a=this.getPoint(o),l=n||(s.isVector2?new Re:new N);return l.copy(a).sub(s).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){const i=new N,r=[],o=[],s=[],a=new N,l=new Tt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new N)}o[0]=new N,s[0]=new N;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],a),s[0].crossVectors(r[0],o[0]);for(let p=1;p<=e;p++){if(o[p]=o[p-1].clone(),s[p]=s[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(pn(r[p-1].dot(r[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,m))}s[p].crossVectors(r[p],o[p])}if(n===!0){let p=Math.acos(pn(o[0].dot(o[e]),-1,1));p/=e,r[0].dot(a.crossVectors(o[0],o[e]))>0&&(p=-p);for(let m=1;m<=e;m++)o[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],o[m])}return{tangents:r,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Jy extends Hi{constructor(e=0,n=0,i=1,r=1,o=0,s=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=l}getPoint(e,n=new Re){const i=n,r=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(s?o=0:o=r),this.aClockwise===!0&&!s&&(o===r?o=-r:o=o-r);const a=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class VT extends Jy{constructor(e,n,i,r,o,s){super(e,n,i,i,r,o,s),this.isArcCurve=!0,this.type="ArcCurve"}}function tm(){let t=0,e=0,n=0,i=0;function r(o,s,a,l){t=o,e=a,n=-3*o+3*s-2*a-l,i=2*o-2*s+a+l}return{initCatmullRom:function(o,s,a,l,c){r(s,a,c*(a-o),c*(l-s))},initNonuniformCatmullRom:function(o,s,a,l,c,u,f){let d=(s-o)/c-(a-o)/(c+u)+(a-s)/u,p=(a-s)/u-(l-s)/(u+f)+(l-a)/f;d*=u,p*=u,r(s,a,d,p)},calc:function(o){const s=o*o,a=s*o;return t+e*o+n*s+i*a}}}const nc=new N,zd=new tm,kd=new tm,Bd=new tm;class nm extends Hi{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new N){const i=n,r=this.points,o=r.length,s=(o-(this.closed?0:1))*e;let a=Math.floor(s),l=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%o]:(nc.subVectors(r[0],r[1]).add(r[0]),c=nc);const f=r[a%o],d=r[(a+1)%o];if(this.closed||a+2<o?u=r[(a+2)%o]:(nc.subVectors(r[o-1],r[o-2]).add(r[o-1]),u=nc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),zd.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,m,v,g),kd.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,m,v,g),Bd.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(zd.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),kd.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Bd.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(zd.calc(l),kd.calc(l),Bd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function bg(t,e,n,i,r){const o=(i-e)*.5,s=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+o+s)*l+(-3*n+3*i-2*o-s)*a+o*t+n}function WT(t,e){const n=1-t;return n*n*e}function $T(t,e){return 2*(1-t)*t*e}function jT(t,e){return t*t*e}function Ta(t,e,n,i){return WT(t,e)+$T(t,n)+jT(t,i)}function XT(t,e){const n=1-t;return n*n*n*e}function YT(t,e){const n=1-t;return 3*n*n*t*e}function qT(t,e){return 3*(1-t)*t*t*e}function KT(t,e){return t*t*t*e}function Aa(t,e,n,i,r){return XT(t,e)+YT(t,n)+qT(t,i)+KT(t,r)}class ZT extends Hi{constructor(e=new Re,n=new Re,i=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new Re){const i=n,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(Aa(e,r.x,o.x,s.x,a.x),Aa(e,r.y,o.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class QT extends Hi{constructor(e=new N,n=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new N){const i=n,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(Aa(e,r.x,o.x,s.x,a.x),Aa(e,r.y,o.y,s.y,a.y),Aa(e,r.z,o.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class JT extends Hi{constructor(e=new Re,n=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Re){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Re){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eA extends Hi{constructor(e=new N,n=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new N){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new N){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tA extends Hi{constructor(e=new Re,n=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Re){const i=n,r=this.v0,o=this.v1,s=this.v2;return i.set(Ta(e,r.x,o.x,s.x),Ta(e,r.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class im extends Hi{constructor(e=new N,n=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new N){const i=n,r=this.v0,o=this.v1,s=this.v2;return i.set(Ta(e,r.x,o.x,s.x),Ta(e,r.y,o.y,s.y),Ta(e,r.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nA extends Hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Re){const i=n,r=this.points,o=(r.length-1)*e,s=Math.floor(o),a=o-s,l=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],f=r[s>r.length-3?r.length-1:s+2];return i.set(bg(a,l.x,c.x,u.x,f.x),bg(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new Re().fromArray(r))}return this}}var iA=Object.freeze({__proto__:null,ArcCurve:VT,CatmullRomCurve3:nm,CubicBezierCurve:ZT,CubicBezierCurve3:QT,EllipseCurve:Jy,LineCurve:JT,LineCurve3:eA,QuadraticBezierCurve:tA,QuadraticBezierCurve3:im,SplineCurve:nA});class ai extends lt{constructor(e=1,n=1,i=1,r=32,o=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),o=Math.floor(o);const u=[],f=[],d=[],p=[];let m=0;const v=[],g=i/2;let h=0;y(),s===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(p,2));function y(){const _=new N,E=new N;let T=0;const w=(n-e)/i;for(let b=0;b<=o;b++){const O=[],S=b/o,M=S*(n-e)+e;for(let C=0;C<=r;C++){const I=C/r,k=I*l+a,D=Math.sin(k),L=Math.cos(k);E.x=M*D,E.y=-S*i+g,E.z=M*L,f.push(E.x,E.y,E.z),_.set(D,w,L).normalize(),d.push(_.x,_.y,_.z),p.push(I,1-S),O.push(m++)}v.push(O)}for(let b=0;b<r;b++)for(let O=0;O<o;O++){const S=v[O][b],M=v[O+1][b],C=v[O+1][b+1],I=v[O][b+1];e>0&&(u.push(S,M,I),T+=3),n>0&&(u.push(M,C,I),T+=3)}c.addGroup(h,T,0),h+=T}function x(_){const E=m,T=new Re,w=new N;let b=0;const O=_===!0?e:n,S=_===!0?1:-1;for(let C=1;C<=r;C++)f.push(0,g*S,0),d.push(0,S,0),p.push(.5,.5),m++;const M=m;for(let C=0;C<=r;C++){const k=C/r*l+a,D=Math.cos(k),L=Math.sin(k);w.x=O*L,w.y=g*S,w.z=O*D,f.push(w.x,w.y,w.z),d.push(0,S,0),T.x=D*.5+.5,T.y=L*.5*S+.5,p.push(T.x,T.y),m++}for(let C=0;C<r;C++){const I=E+C,k=M+C;_===!0?u.push(k,k+1,I):u.push(k+1,k,I),b+=3}c.addGroup(h,b,_===!0?1:2),h+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ho extends ai{constructor(e=1,n=1,i=32,r=1,o=!1,s=0,a=Math.PI*2){super(0,e,n,i,r,o,s,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:s,thetaLength:a}}static fromJSON(e){return new ho(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rm extends lt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const o=[],s=[];a(r),c(i),u(),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(o.slice(),3)),this.setAttribute("uv",new gt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new N,_=new N,E=new N;for(let T=0;T<n.length;T+=3)p(n[T+0],x),p(n[T+1],_),p(n[T+2],E),l(x,_,E,y)}function l(y,x,_,E){const T=E+1,w=[];for(let b=0;b<=T;b++){w[b]=[];const O=y.clone().lerp(_,b/T),S=x.clone().lerp(_,b/T),M=T-b;for(let C=0;C<=M;C++)C===0&&b===T?w[b][C]=O:w[b][C]=O.clone().lerp(S,C/M)}for(let b=0;b<T;b++)for(let O=0;O<2*(T-b)-1;O++){const S=Math.floor(O/2);O%2===0?(d(w[b][S+1]),d(w[b+1][S]),d(w[b][S])):(d(w[b][S+1]),d(w[b+1][S+1]),d(w[b+1][S]))}}function c(y){const x=new N;for(let _=0;_<o.length;_+=3)x.x=o[_+0],x.y=o[_+1],x.z=o[_+2],x.normalize().multiplyScalar(y),o[_+0]=x.x,o[_+1]=x.y,o[_+2]=x.z}function u(){const y=new N;for(let x=0;x<o.length;x+=3){y.x=o[x+0],y.y=o[x+1],y.z=o[x+2];const _=g(y)/2/Math.PI+.5,E=h(y)/Math.PI+.5;s.push(_,1-E)}m(),f()}function f(){for(let y=0;y<s.length;y+=6){const x=s[y+0],_=s[y+2],E=s[y+4],T=Math.max(x,_,E),w=Math.min(x,_,E);T>.9&&w<.1&&(x<.2&&(s[y+0]+=1),_<.2&&(s[y+2]+=1),E<.2&&(s[y+4]+=1))}}function d(y){o.push(y.x,y.y,y.z)}function p(y,x){const _=y*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function m(){const y=new N,x=new N,_=new N,E=new N,T=new Re,w=new Re,b=new Re;for(let O=0,S=0;O<o.length;O+=9,S+=6){y.set(o[O+0],o[O+1],o[O+2]),x.set(o[O+3],o[O+4],o[O+5]),_.set(o[O+6],o[O+7],o[O+8]),T.set(s[S+0],s[S+1]),w.set(s[S+2],s[S+3]),b.set(s[S+4],s[S+5]),E.copy(y).add(x).add(_).divideScalar(3);const M=g(E);v(T,S+0,y,M),v(w,S+2,x,M),v(b,S+4,_,M)}}function v(y,x,_,E){E<0&&y.x===1&&(s[x]=y.x-1),_.x===0&&_.z===0&&(s[x]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rm(e.vertices,e.indices,e.radius,e.details)}}class Au extends rm{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Au(e.radius,e.detail)}}class an extends lt{constructor(e=.5,n=1,i=32,r=1,o=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:o,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let f=e;const d=(n-e)/r,p=new N,m=new Re;for(let v=0;v<=r;v++){for(let g=0;g<=i;g++){const h=o+g/i*s;p.x=f*Math.cos(h),p.y=f*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/n+1)/2,m.y=(p.y/n+1)/2,u.push(m.x,m.y)}f+=d}for(let v=0;v<r;v++){const g=v*(i+1);for(let h=0;h<i;h++){const y=h+g,x=y,_=y+i+1,E=y+i+2,T=y+1;a.push(x,_,T),a.push(_,E,T)}}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class it extends lt{constructor(e=1,n=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(s+a,Math.PI);let c=0;const u=[],f=new N,d=new N,p=[],m=[],v=[],g=[];for(let h=0;h<=i;h++){const y=[],x=h/i;let _=0;h===0&&s===0?_=.5/n:h===i&&l===Math.PI&&(_=-.5/n);for(let E=0;E<=n;E++){const T=E/n;f.x=-e*Math.cos(r+T*o)*Math.sin(s+x*a),f.y=e*Math.cos(s+x*a),f.z=e*Math.sin(r+T*o)*Math.sin(s+x*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),g.push(T+_,1-x),y.push(c++)}u.push(y)}for(let h=0;h<i;h++)for(let y=0;y<n;y++){const x=u[h][y+1],_=u[h][y],E=u[h+1][y],T=u[h+1][y+1];(h!==0||s>0)&&p.push(x,_,T),(h!==i-1||l<Math.PI)&&p.push(_,E,T)}this.setIndex(p),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new it(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class om extends lt{constructor(e=1,n=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);const s=[],a=[],l=[],c=[],u=new N,f=new N,d=new N;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){const v=m/r*o,g=p/i*Math.PI*2;f.x=(e+n*Math.cos(g))*Math.cos(v),f.y=(e+n*Math.cos(g))*Math.sin(v),f.z=n*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){const v=(r+1)*p+m-1,g=(r+1)*(p-1)+m-1,h=(r+1)*(p-1)+m,y=(r+1)*p+m;s.push(v,g,y),s.push(g,h,y)}this.setIndex(s),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new om(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ws extends lt{constructor(e=new im(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),n=64,i=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:o};const s=e.computeFrenetFrames(n,o);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const a=new N,l=new N,c=new Re;let u=new N;const f=[],d=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(p,2));function v(){for(let x=0;x<n;x++)g(x);g(o===!1?n:0),y(),h()}function g(x){u=e.getPointAt(x/n,u);const _=s.normals[x],E=s.binormals[x];for(let T=0;T<=r;T++){const w=T/r*Math.PI*2,b=Math.sin(w),O=-Math.cos(w);l.x=O*_.x+b*E.x,l.y=O*_.y+b*E.y,l.z=O*_.z+b*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let x=1;x<=n;x++)for(let _=1;_<=r;_++){const E=(r+1)*(x-1)+(_-1),T=(r+1)*x+(_-1),w=(r+1)*x+_,b=(r+1)*(x-1)+_;m.push(E,T,b),m.push(T,w,b)}}function y(){for(let x=0;x<=n;x++)for(let _=0;_<=r;_++)c.x=x/n,c.y=_/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ws(new iA[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class rA extends mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ft extends Yr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uy,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class oA extends Hr{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class sm extends tn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const Hd=new Tt,Eg=new N,Tg=new N;class e_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qp,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;Eg.setFromMatrixPosition(e.matrixWorld),n.position.copy(Eg),Tg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Tg),n.updateMatrixWorld(),Hd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ag=new Tt,ca=new N,Gd=new N;class sA extends e_{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,n=0){const i=this.camera,r=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),ca.setFromMatrixPosition(e.matrixWorld),i.position.copy(ca),Gd.copy(i.position),Gd.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Gd),i.updateMatrixWorld(),r.makeTranslation(-ca.x,-ca.y,-ca.z),Ag.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ag)}}class t_ extends sm{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new sA}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class aA extends e_{constructor(){super(new Jp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xa extends sm{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new aA}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ws extends sm{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class lA{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Cg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=Cg();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function Cg(){return performance.now()}const Rg=new Tt;class cA{constructor(e,n,i=0,r=1/0){this.ray=new il(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new Zp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Rg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rg),this}intersectObject(e,n=!0,i=[]){return Bf(e,this,i,n),i.sort(Pg),i}intersectObjects(e,n=!0,i=[]){for(let r=0,o=e.length;r<o;r++)Bf(e[r],this,i,n);return i.sort(Pg),i}}function Pg(t,e){return t.distance-e.distance}function Bf(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const o=t.children;for(let s=0,a=o.length;s<a;s++)Bf(o[s],e,n,!0)}}class Lg{constructor(e=1,n=0,i=0){return this.radius=e,this.phi=n,this.theta=i,this}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(pn(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class n_ extends GT{constructor(e=10,n=10,i=4473924,r=8947848){i=new Ue(i),r=new Ue(r);const o=n/2,s=e/n,a=e/2,l=[],c=[];for(let d=0,p=0,m=-a;d<=n;d++,m+=s){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);const v=d===o?i:r;v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3}const u=new lt;u.setAttribute("position",new gt(l,3)),u.setAttribute("color",new gt(c,3));const f=new Hr({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class uA extends Co{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gp}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gp);const dA=[{id:"threebody",label:"三体混沌",emoji:"🪐",desc:"三颗恒星在引力下跳混沌之舞"},{id:"solar",label:"太阳系",emoji:"🌌",desc:"行星公转与剖切视角"},{id:"rocket",label:"火箭评估",emoji:"🚀",desc:"从中国四大发射场评估任务"},{id:"queqiao",label:"鹊桥中继",emoji:"🌙",desc:"嫦娥四号与月球轨道"},{id:"interstellar",label:"星际穿越",emoji:"🕳️",desc:"黑洞与虫洞的视觉化"}];function hA(){const e=document.createElement("canvas");e.width=e.height=32;const n=e.getContext("2d"),i=n.createRadialGradient(32/2,32/2,0,32/2,32/2,32/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.3,"rgba(255,255,255,0.6)"),i.addColorStop(.7,"rgba(255,255,255,0.15)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,32,32);const r=new Bn(e);return r.colorSpace=Xt,r}function fA(t){const e=Math.random(),n=Math.random(),i=2*Math.PI*e,r=Math.acos(2*n-1);return[t*Math.sin(r)*Math.cos(i),t*Math.sin(r)*Math.sin(i),t*Math.cos(r)]}function pA({active:t,onSelect:e}){const n=nt.useRef(null);return nt.useEffect(()=>{if(t!=="landing")return;const i=n.current;if(!i)return;const r=i.clientWidth,o=i.clientHeight,s=new Gs;s.background=new Ue("#04050f");const a=new ln(45,r/o,.1,100);a.position.set(0,0,6);const l=new Zy({antialias:!0,alpha:!0});l.setPixelRatio(Math.min(window.devicePixelRatio,2)),l.setSize(r,o),i.appendChild(l.domElement);const c=hA(),u=[],f=[{count:320,radius:32,size:.08,alpha:.7,colorJitter:!1},{count:110,radius:32,size:.18,alpha:.9,colorJitter:!0},{count:20,radius:32,size:.32,alpha:1,colorJitter:!0}];for(const b of f){const O=new Float32Array(b.count*3),S=new Float32Array(b.count*3);for(let k=0;k<b.count;k++){const[D,L,U]=fA(b.radius);O[k*3+0]=D,O[k*3+1]=L,O[k*3+2]=U;let P=1,W=1,B=1;if(b.colorJitter){const Z=Math.random();Z<.65?(P=1,W=1,B=1):Z<.85?(P=1,W=.92,B=.75):(P=.85,W=.78,B=1)}S[k*3+0]=P,S[k*3+1]=W,S[k*3+2]=B}const M=new lt;M.setAttribute("position",new ht(O,3)),M.setAttribute("color",new ht(S,3));const C=new si({size:b.size,sizeAttenuation:!0,map:c,vertexColors:!0,transparent:!0,opacity:b.alpha,depthWrite:!1,blending:dt}),I=new wi(M,C);s.add(I),u.push({points:I,mat:C,spec:b})}const d=new Au(1.4,4),p=new Ft({color:1710630,emissive:16720962,emissiveIntensity:.18,roughness:.4,metalness:.1}),m=new Se(d,p);s.add(m);const v=new an(1.55,2.1,96),g=new tt({color:16735100,transparent:!0,opacity:.35,side:Pt}),h=new Se(v,g);h.rotation.x=Math.PI/2.5,s.add(h);const y=new Ws(4210784,.6),x=new t_(16735100,1.4,20);x.position.set(3,2,4),s.add(y,x);let _;const E=performance.now(),T=b=>{const O=(b-E)/1e3;m.rotation.y=O*.3,m.rotation.x=O*.1,u[0].points.rotation.y=O*.015,u[1].points.rotation.y=O*.025,u[2].points.rotation.x=O*.018,h.rotation.z=O*.05,l.render(s,a),_=requestAnimationFrame(T)};_=requestAnimationFrame(T);const w=()=>{const b=i.clientWidth,O=i.clientHeight;l.setSize(b,O),a.aspect=b/O,a.updateProjectionMatrix()};return window.addEventListener("resize",w),()=>{cancelAnimationFrame(_),window.removeEventListener("resize",w),i.removeChild(l.domElement),l.dispose(),d.dispose(),p.dispose(),v.dispose(),g.dispose();for(const b of u)b.points.geometry.dispose(),b.mat.dispose();c.dispose()}},[t]),t!=="landing"?null:ge.jsxs("div",{className:"relative w-full h-full overflow-hidden",children:[ge.jsx("div",{ref:n,className:"absolute inset-0"}),ge.jsxs("div",{className:"absolute top-16 left-0 right-0 text-center pointer-events-none px-4",children:[ge.jsx("div",{className:"text-xs tracking-widest text-xhs-pink mb-1",children:"vibecoding · 宇宙混沌"}),ge.jsxs("h1",{className:"text-2xl font-bold leading-tight",children:["让每个人都能",ge.jsx("span",{className:"text-xhs-red",children:"指尖探索"}),"宇宙"]}),ge.jsx("p",{className:"text-xs text-white/65 mt-2",children:"左右滑动浏览模块，点击进入"})]}),ge.jsxs("div",{className:"absolute bottom-20 md:bottom-24 left-0 right-0 z-10",children:[ge.jsxs("div",{className:"flex overflow-x-auto snap-x snap-mandatory gap-3 px-4 pb-3 scroll-smooth",style:{scrollbarWidth:"none",msOverflowStyle:"none",WebkitOverflowScrolling:"touch"},children:[ge.jsx("div",{className:"flex-none w-[calc(50%-8rem)] md:w-[calc(50%-9rem)]","aria-hidden":!0}),dA.map(i=>ge.jsxs("button",{onClick:()=>e(i.id),className:"snap-center flex-none w-64 md:w-72 glass-panel p-4 text-left hover:bg-white/10 active:scale-[0.97] transition focus:outline-none focus:ring-2 focus:ring-xhs-pink/60","aria-label":`进入${i.label}模块`,children:[ge.jsx("div",{className:"text-3xl mb-2 leading-none",children:i.emoji}),ge.jsx("div",{className:"font-semibold text-white text-sm",children:i.label}),ge.jsx("div",{className:"text-xs text-white/70 mt-1.5 leading-relaxed",children:i.desc}),ge.jsx("div",{className:"text-[11px] text-xhs-pink mt-3 tracking-wide",children:"点击进入 →"})]},i.id)),ge.jsx("div",{className:"flex-none w-[calc(50%-8rem)] md:w-[calc(50%-9rem)]","aria-hidden":!0})]}),ge.jsx("div",{className:"pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/40 to-transparent","aria-hidden":!0}),ge.jsx("div",{className:"pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/40 to-transparent","aria-hidden":!0})]}),ge.jsx("style",{children:".scroll-smooth::-webkit-scrollbar{display:none;}"})]})}const mA="modulepreload",gA=function(t,e){return new URL(t,e).href},Dg={},Si=function(e,n,i){let r=Promise.resolve();if(n&&n.length>0){const s=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));r=Promise.allSettled(n.map(c=>{if(c=gA(c,i),c in Dg)return;Dg[c]=!0;const u=c.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(!!i)for(let m=s.length-1;m>=0;m--){const v=s[m];if(v.href===c&&(!u||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":mA,u||(p.as="script"),p.crossOrigin="",p.href=c,l&&p.setAttribute("nonce",l),document.head.appendChild(p),u)return new Promise((m,v)=>{p.addEventListener("load",m),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(s){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=s,window.dispatchEvent(a),!a.defaultPrevented)throw s}return r.then(s=>{for(const a of s||[])a.status==="rejected"&&o(a.reason);return e().catch(o)})};/**
 * lil-gui
 * https://lil-gui.georgealways.com
 * @version 0.20.0
 * @author George Michael Brower
 * @license MIT
 */class zi{constructor(e,n,i,r,o="div"){this.parent=e,this.object=n,this.property=i,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(o),this.domElement.classList.add("controller"),this.domElement.classList.add(r),this.$name=document.createElement("div"),this.$name.classList.add("name"),zi.nextNameID=zi.nextNameID||0,this.$name.id=`lil-gui-name-${++zi.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",s=>s.stopPropagation()),this.domElement.addEventListener("keyup",s=>s.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(i)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const n=this.parent.add(this.object,this.property,e);return n.name(this._name),this.destroy(),n}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class vA extends zi{constructor(e,n,i){super(e,n,i,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function Hf(t){let e,n;return(e=t.match(/(#|0x)?([a-f0-9]{6})/i))?n=e[2]:(e=t.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?n=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=t.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(n=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),n?"#"+n:!1}const xA={isPrimitive:!0,match:t=>typeof t=="string",fromHexString:Hf,toHexString:Hf},Ya={isPrimitive:!0,match:t=>typeof t=="number",fromHexString:t=>parseInt(t.substring(1),16),toHexString:t=>"#"+t.toString(16).padStart(6,0)},yA={isPrimitive:!1,match:t=>Array.isArray(t),fromHexString(t,e,n=1){const i=Ya.fromHexString(t);e[0]=(i>>16&255)/255*n,e[1]=(i>>8&255)/255*n,e[2]=(i&255)/255*n},toHexString([t,e,n],i=1){i=255/i;const r=t*i<<16^e*i<<8^n*i<<0;return Ya.toHexString(r)}},_A={isPrimitive:!1,match:t=>Object(t)===t,fromHexString(t,e,n=1){const i=Ya.fromHexString(t);e.r=(i>>16&255)/255*n,e.g=(i>>8&255)/255*n,e.b=(i&255)/255*n},toHexString({r:t,g:e,b:n},i=1){i=255/i;const r=t*i<<16^e*i<<8^n*i<<0;return Ya.toHexString(r)}},SA=[xA,Ya,yA,_A];function MA(t){return SA.find(e=>e.match(t))}class wA extends zi{constructor(e,n,i,r){super(e,n,i,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=MA(this.initialValue),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const o=Hf(this.$text.value);o&&this._setValueFromHexString(o)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const n=this._format.fromHexString(e);this.setValue(n)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class Vd extends zi{constructor(e,n,i){super(e,n,i,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",r=>{r.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class bA extends zi{constructor(e,n,i,r,o,s){super(e,n,i,"number"),this._initInput(),this.min(r),this.max(o);const a=s!==void 0;this.step(a?s:this._getImplicitStep(),a),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,n=!0){return this._step=e,this._stepExplicit=n,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let n=(e-this._min)/(this._max-this._min);n=Math.max(0,Math.min(n,1)),this.$fill.style.width=n*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const n=()=>{let y=parseFloat(this.$input.value);isNaN(y)||(this._stepExplicit&&(y=this._snap(y)),this.setValue(this._clamp(y)))},i=y=>{const x=parseFloat(this.$input.value);isNaN(x)||(this._snapClampSetValue(x+y),this.$input.value=this.getValue())},r=y=>{y.key==="Enter"&&this.$input.blur(),y.code==="ArrowUp"&&(y.preventDefault(),i(this._step*this._arrowKeyMultiplier(y))),y.code==="ArrowDown"&&(y.preventDefault(),i(this._step*this._arrowKeyMultiplier(y)*-1))},o=y=>{this._inputFocused&&(y.preventDefault(),i(this._step*this._normalizeMouseWheel(y)))};let s=!1,a,l,c,u,f;const d=5,p=y=>{a=y.clientX,l=c=y.clientY,s=!0,u=this.getValue(),f=0,window.addEventListener("mousemove",m),window.addEventListener("mouseup",v)},m=y=>{if(s){const x=y.clientX-a,_=y.clientY-l;Math.abs(_)>d?(y.preventDefault(),this.$input.blur(),s=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(x)>d&&v()}if(!s){const x=y.clientY-c;f-=x*this._step*this._arrowKeyMultiplier(y),u+f>this._max?f=this._max-u:u+f<this._min&&(f=this._min-u),this._snapClampSetValue(u+f)}c=y.clientY},v=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",m),window.removeEventListener("mouseup",v)},g=()=>{this._inputFocused=!0},h=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",n),this.$input.addEventListener("keydown",r),this.$input.addEventListener("wheel",o,{passive:!1}),this.$input.addEventListener("mousedown",p),this.$input.addEventListener("focus",g),this.$input.addEventListener("blur",h)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const e=(h,y,x,_,E)=>(h-y)/(x-y)*(E-_)+_,n=h=>{const y=this.$slider.getBoundingClientRect();let x=e(h,y.left,y.right,this._min,this._max);this._snapClampSetValue(x)},i=h=>{this._setDraggingStyle(!0),n(h.clientX),window.addEventListener("mousemove",r),window.addEventListener("mouseup",o)},r=h=>{n(h.clientX)},o=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",r),window.removeEventListener("mouseup",o)};let s=!1,a,l;const c=h=>{h.preventDefault(),this._setDraggingStyle(!0),n(h.touches[0].clientX),s=!1},u=h=>{h.touches.length>1||(this._hasScrollBar?(a=h.touches[0].clientX,l=h.touches[0].clientY,s=!0):c(h),window.addEventListener("touchmove",f,{passive:!1}),window.addEventListener("touchend",d))},f=h=>{if(s){const y=h.touches[0].clientX-a,x=h.touches[0].clientY-l;Math.abs(y)>Math.abs(x)?c(h):(window.removeEventListener("touchmove",f),window.removeEventListener("touchend",d))}else h.preventDefault(),n(h.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",f),window.removeEventListener("touchend",d)},p=this._callOnFinishChange.bind(this),m=400;let v;const g=h=>{if(Math.abs(h.deltaX)<Math.abs(h.deltaY)&&this._hasScrollBar)return;h.preventDefault();const x=this._normalizeMouseWheel(h)*this._step;this._snapClampSetValue(this.getValue()+x),this.$input.value=this.getValue(),clearTimeout(v),v=setTimeout(p,m)};this.$slider.addEventListener("mousedown",i),this.$slider.addEventListener("touchstart",u,{passive:!1}),this.$slider.addEventListener("wheel",g,{passive:!1})}_setDraggingStyle(e,n="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle(`lil-gui-${n}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:n,deltaY:i}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(n=0,i=-e.wheelDelta/120,i*=this._stepExplicit?1:10),n+-i}_arrowKeyMultiplier(e){let n=this._stepExplicit?1:10;return e.shiftKey?n*=10:e.altKey&&(n/=10),n}_snap(e){let n=0;return this._hasMin?n=this._min:this._hasMax&&(n=this._max),e-=n,e=Math.round(e/this._step)*this._step,e+=n,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class EA extends zi{constructor(e,n,i,r){super(e,n,i,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(r)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(n=>{const i=document.createElement("option");i.textContent=n,this.$select.appendChild(i)}),this.updateDisplay(),this}updateDisplay(){const e=this.getValue(),n=this._values.indexOf(e);return this.$select.selectedIndex=n,this.$display.textContent=n===-1?e:this._names[n],this}}class TA extends zi{constructor(e,n,i){super(e,n,i,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",r=>{r.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var AA=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.root > .title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.root > .children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.root > .children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.root > .children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.allow-touch-styles, .lil-gui.allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.force-touch-styles, .lil-gui.force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-gui .controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-gui .controller.disabled {
  opacity: 0.5;
}
.lil-gui .controller.disabled, .lil-gui .controller.disabled * {
  pointer-events: none !important;
}
.lil-gui .controller > .name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-gui .controller .widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-gui .controller.string input {
  color: var(--string-color);
}
.lil-gui .controller.boolean {
  cursor: pointer;
}
.lil-gui .controller.color .display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-gui .controller.color .display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-gui .controller.color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-gui .controller.color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-gui .controller.option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-gui .controller.option .display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-gui .controller.option .display.focus {
    background: var(--focus-color);
  }
}
.lil-gui .controller.option .display.active {
  background: var(--focus-color);
}
.lil-gui .controller.option .display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-gui .controller.option .widget,
.lil-gui .controller.option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-gui .controller.option .widget:hover .display {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number input {
  color: var(--number-color);
}
.lil-gui .controller.number.hasSlider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-gui .controller.number .slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-gui .controller.number .slider:hover {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number .slider.active {
  background: var(--focus-color);
}
.lil-gui .controller.number .slider.active .fill {
  opacity: 0.95;
}
.lil-gui .controller.number .fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-gui-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-gui-dragging * {
  cursor: ew-resize !important;
}

.lil-gui-dragging.lil-gui-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-gui-dragging) .lil-gui .title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.root > .title:focus {
  text-decoration: none !important;
}
.lil-gui.closed > .title:before {
  content: "▸";
}
.lil-gui.closed > .children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.closed:not(.transition) > .children {
  display: none;
}
.lil-gui.transition > .children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.root > .children > .lil-gui > .title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.root > .children > .lil-gui.closed > .title {
  border-bottom-color: transparent;
}
.lil-gui + .controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff");
}`;function CA(t){const e=document.createElement("style");e.innerHTML=t;const n=document.querySelector("head link[rel=stylesheet], head style");n?document.head.insertBefore(e,n):document.head.appendChild(e)}let Ig=!1;class am{constructor({parent:e,autoPlace:n=e===void 0,container:i,width:r,title:o="Controls",closeFolders:s=!1,injectStyles:a=!0,touchStyles:l=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(o),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("root"),l&&this.domElement.classList.add("allow-touch-styles"),!Ig&&a&&(CA(AA),Ig=!0),i?i.appendChild(this.domElement):n&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty("--width",r+"px"),this._closeFolders=s}add(e,n,i,r,o){if(Object(i)===i)return new EA(this,e,n,i);const s=e[n];switch(typeof s){case"number":return new bA(this,e,n,i,r,o);case"boolean":return new vA(this,e,n);case"string":return new TA(this,e,n);case"function":return new Vd(this,e,n)}console.error(`gui.add failed
	property:`,n,`
	object:`,e,`
	value:`,s)}addColor(e,n,i=1){return new wA(this,e,n,i)}addFolder(e){const n=new am({parent:this,title:e});return this.root._closeFolders&&n.close(),n}load(e,n=!0){return e.controllers&&this.controllers.forEach(i=>{i instanceof Vd||i._name in e.controllers&&i.load(e.controllers[i._name])}),n&&e.folders&&this.folders.forEach(i=>{i._title in e.folders&&i.load(e.folders[i._title])}),this}save(e=!0){const n={controllers:{},folders:{}};return this.controllers.forEach(i=>{if(!(i instanceof Vd)){if(i._name in n.controllers)throw new Error(`Cannot save GUI with duplicate property "${i._name}"`);n.controllers[i._name]=i.save()}}),e&&this.folders.forEach(i=>{if(i._title in n.folders)throw new Error(`Cannot save GUI with duplicate folder "${i._title}"`);n.folders[i._title]=i.save()}),n}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const n=this.$children.clientHeight;this.$children.style.height=n+"px",this.domElement.classList.add("transition");const i=o=>{o.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",i))};this.$children.addEventListener("transitionend",i);const r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=r+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(i=>i.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(n=>{e=e.concat(n.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(n=>{e=e.concat(n.foldersRecursive())}),e}}const Wd={desktop:280,tablet:240,mobile:240},An=typeof window!="undefined"?window.matchMedia("(max-width: 767px)"):null,$n=typeof window!="undefined"?window.matchMedia("(max-width: 1023px)"):null;function Ng(){return An&&An.matches?Wd.mobile:$n&&$n.matches?Wd.tablet:Wd.desktop}function Ug(){return!!(An&&An.matches)}function RA({schema:t,values:e,onChange:n,position:i="top-16 right-3"}){const r=nt.useRef(null),o=nt.useRef(null),[s,a]=nt.useState(Ng),[l,c]=nt.useState(Ug);nt.useEffect(()=>{if(!An&&!$n)return;const p=()=>{const m=Ng(),v=Ug();a(m),c(v)};return An&&(An.addEventListener?An.addEventListener("change",p):An.addListener&&An.addListener(p)),$n&&($n.addEventListener?$n.addEventListener("change",p):$n.addListener&&$n.addListener(p)),()=>{An&&(An.removeEventListener?An.removeEventListener("change",p):An.removeListener&&An.removeListener(p)),$n&&($n.removeEventListener?$n.removeEventListener("change",p):$n.removeListener&&$n.removeListener(p))}},[]),nt.useEffect(()=>{if(!r.current||!t)return;o.current&&o.current.destroy();const p=new am({container:r.current,title:"参数面板",width:s});return l&&p.close(),o.current=p,Object.entries(t).forEach(([m,v])=>{let g;v.options?g=p.add(e,m,v.options):v.color?g=p.addColor(e,m):v.min!==void 0?g=p.add(e,m,v.min,v.max,v.step):g=p.add(e,m),v.label&&g.name(v.label),g.onChange(h=>n==null?void 0:n(m,h))}),()=>{p.destroy(),o.current=null}},[t,e,n,s,l]);const d=l?"bottom-3 left-3 right-3":i;return ge.jsx("div",{ref:r,className:`absolute ${d} z-20`})}const PA={async threebody(){const t=await Si(()=>Promise.resolve().then(()=>bC),void 0,"");return{schema:{G:{min:10,max:5e3,step:10,label:"引力常数 G"},StarA_size:{min:3,max:16,step:.5,label:"恒星 A 大小"},StarB_size:{min:3,max:16,step:.5,label:"恒星 B 大小"},StarC_size:{min:2,max:12,step:.5,label:"恒星 C 大小"},speed:{min:0,max:4,step:.05,label:"时间速率"},zoom:{min:.3,max:3,step:.1,label:"视图缩放"},chaos:{min:0,max:1,step:.05,label:"混沌度"},planetMode:{options:{测试粒子:"test",第四恒星:"star",系绳:"tethered"},label:"行星模式"},showBodyNames:{label:"显示星体名称"}},initial:{G:2500,StarA_size:8,StarB_size:6.4,StarC_size:4.8,speed:1,zoom:1,chaos:0,planetMode:"test",showBodyNames:!0},factory:t.createThreeBody}},async solar(){const t=await Si(()=>Promise.resolve().then(()=>n3),void 0,"");return{schema:{speed:{min:0,max:20,step:.1,label:"时间速率 (1=10天/秒)"},cutDepth:{min:-10,max:10,step:.05,label:"剖切位置"},zoom:{min:.3,max:4,step:.1,label:"视图缩放"},orbitMode:{options:["tube","band","none"],label:"轨道渲染"},showPlanetNames:{label:"显示行星名称"}},initial:{speed:1,cutDepth:10,zoom:1,orbitMode:"tube",showPlanetNames:!0},factory:t.createSolarSystem,viewable:!0}},async rocket(){const t=await Si(()=>Promise.resolve().then(()=>z3),void 0,"");return{schema:{targetOrbit:{options:{"低地球 LEO":"LEO","太阳同步 SSO":"SSO","地球转移 GTO":"GTO"},label:"目标轨道"},altitudeKm:{min:200,max:2e3,step:50,label:"轨道高度 (km)"},launchPad:{options:{文昌:"Wenchang",酒泉:"Jiuquan",太原:"Taiyuan",西昌:"Xichang"},label:"发射场"},weather:{options:{晴朗无风:"CLEAR",高空强风:"WINDY",雷雨暴风:"STORM"},label:"天气"},rocketType:{options:{"CZ-5 长征五号":"cz5","CZ-7 长征七号":"cz7","CZ-8 长征八号":"cz8","ZQ-2 朱雀二号":"zq2","Ceres-1 谷神星":"ceres1"},label:"火箭型号"},primaryMassKg:{min:100,max:2e4,step:100,label:"主载荷 (kg)"},primaryVolumeM3:{min:.5,max:80,step:.5,label:"主载荷体积 (m³)"},secCount:{min:0,max:12,step:1,label:"次星数量"},secMassKg:{min:1,max:200,step:1,label:"次星质量 (kg)"},secEjectSpeed:{min:.1,max:5,step:.1,label:"弹射速度 (m/s)"},speed:{min:0,max:8,step:.1,label:"时间速率"},zoom:{min:.3,max:4,step:.1,label:"视图缩放"}},initial:{targetOrbit:"SSO",altitudeKm:500,launchPad:"Wenchang",weather:"CLEAR",rocketType:"cz8",primaryMassKg:1800,primaryVolumeM3:4.5,secCount:3,secMassKg:50,secEjectSpeed:1.5,speed:1,zoom:1},factory:t.createRocketLaunch}},async queqiao(){const t=await Si(()=>Promise.resolve().then(()=>q3),void 0,"");return{schema:{speed:{min:0,max:4,step:.05,label:"时间速率"},zoom:{min:.3,max:4,step:.1,label:"视图缩放"},eqSpeed:{min:0,max:10,step:.1,label:"地↔鹊桥 脉冲速度"},eqRepeat:{min:1,max:20,step:1,label:"地↔鹊桥 脉冲密度"},eqWidth:{min:.05,max:.5,step:.01,label:"地↔鹊桥 脉冲宽度"},eqColor:{color:!0,label:"地↔鹊桥 链路颜色"},qcSpeed:{min:0,max:10,step:.1,label:"鹊↔嫦四 脉冲速度"},qcRepeat:{min:1,max:20,step:1,label:"鹊↔嫦四 脉冲密度"},qcWidth:{min:.05,max:.5,step:.01,label:"鹊↔嫦四 脉冲宽度"},qcColor:{color:!0,label:"鹊↔嫦四 链路颜色"}},initial:{speed:1,zoom:1,eqSpeed:2,eqRepeat:6,eqWidth:.25,eqColor:"#ff5b7c",qcSpeed:2.5,qcRepeat:3,qcWidth:.25,qcColor:"#aef0ff"},factory:t.createQueqiaoRelay,guiPosition:"top-16 left-3"}},async interstellar(){const t=await Si(()=>Promise.resolve().then(()=>hR),void 0,"");return{schema:{speed:{min:0,max:4,step:.05,label:"时间速率"},zoom:{min:.3,max:3,step:.1,label:"视图缩放"}},initial:{speed:1,zoom:1},factory:t.createInterstellar}}};function LA({moduleId:t}){const e=nt.useRef(null),[n,i]=nt.useState(null),r=nt.useRef(null),[o,s]=nt.useState(!1),[a,l]=nt.useState(!1),[c,u]=nt.useState(!1),f=nt.useRef(1),[d,p]=nt.useState(()=>typeof window!="undefined"&&window.matchMedia("(max-width: 767px)").matches);nt.useEffect(()=>{var E;if(typeof window=="undefined")return;const x=window.matchMedia("(max-width: 767px)"),_=()=>p(x.matches);return(E=x.addEventListener)==null||E.call(x,"change",_),()=>{var T;return(T=x.removeEventListener)==null?void 0:T.call(x,"change",_)}},[]),nt.useEffect(()=>{s(!1);const x=requestAnimationFrame(()=>s(!0));return()=>cancelAnimationFrame(x)},[t]),nt.useEffect(()=>{let x=!1,_=null,E=null;return(async()=>{var M,C;if(t==="landing")return;const T=PA[t];if(!T)return;const w=await T();if(x||!e.current)return;const b=t==="interstellar"?{onSchemaChange:I=>{i(k=>{if(!k)return k;const D=Ot({},k.initial);for(const[L,U]of Object.entries(I))D[L]===void 0&&(U.options?D[L]=U.options[0]:U.min!==void 0?D[L]=U.min:D[L]=!1);return vn(Ot({},k),{schema:I,initial:D})})}}:{};if(_=await w.factory(e.current,b),x||!e.current){(M=_==null?void 0:_.dispose)==null||M.call(_);return}r.current=_;const O=_.getCurrentSchema?_.getCurrentSchema():w.schema,S=_.getCurrentSchema?Object.fromEntries(Object.entries(O).map(([I,k])=>k.options?[I,k.options[0]]:k.default!==void 0?[I,k.default]:k.min!==void 0?[I,k.min]:[I,!1])):w.initial;i({schema:O,initial:S,viewable:w.viewable,guiPosition:w.guiPosition}),l(!!((C=_.isStarted)!=null&&C.call(_))),t==="threebody"&&(E=setInterval(()=>{var k,D;const I=!!((D=(k=r.current)==null?void 0:k.isStarted)!=null&&D.call(k));l(L=>L===I?L:I)},200))})(),()=>{var T;x=!0,E&&clearInterval(E),(T=_==null?void 0:_.dispose)==null||T.call(_),r.current=null,i(null)}},[t]);function m(x){var _,E;(E=(_=r.current)==null?void 0:_.flyTo)==null||E.call(_,x)}function v(){var _,E;const x=!c;u(x),(E=(_=r.current)==null?void 0:_.setAutoRotate)==null||E.call(_,x)}const g=nt.useMemo(()=>n?Ot({},n.initial):null,[n]),h=nt.useCallback((x,_)=>{var E,T,w,b,O,S,M,C,I,k,D,L,U,P,W,B,Z,q,te,V,Q,oe,le,Ae;r.current&&(x==="speed"?(T=(E=r.current).setSpeed)==null||T.call(E,_):x==="cutDepth"?(b=(w=r.current).setCutDepth)==null||b.call(w,_):x==="zoom"?(f.current=_,(S=(O=r.current).setZoom)==null||S.call(O,_)):x==="orbitMode"?(C=(M=r.current).setOrbitMode)==null||C.call(M,_):x==="showPlanetNames"?(k=(I=r.current).setShowPlanetNames)==null||k.call(I,_):x==="showBodyNames"?(L=(D=r.current).setShowBodyNames)==null||L.call(D,_):x==="chaos"?(P=(U=r.current).setChaos)==null||P.call(U,_):x==="planetMode"?(B=(W=r.current).setPlanetMode)==null||B.call(W,_):x==="StarA_size"?(q=(Z=r.current).setStarSize)==null||q.call(Z,0,_):x==="StarB_size"?(V=(te=r.current).setStarSize)==null||V.call(te,1,_):x==="StarC_size"?(oe=(Q=r.current).setStarSize)==null||oe.call(Q,2,_):(Ae=(le=r.current).update)==null||Ae.call(le,{[x]:_}))},[]),y=nt.useRef(!1);return nt.useEffect(()=>{y.current=c},[c]),nt.useEffect(()=>{if(t!=="solar")return;const x={1:"global",2:"ecliptic",3:"polar",4:"asteroid",5:"kuiper",6:"side",7:"mercury",8:"venus",9:"earth"},_=E=>{var w,b,O,S,M,C;const T=E.target;if(!(T&&(T.tagName==="INPUT"||T.tagName==="TEXTAREA"||T.isContentEditable))){if(x[E.key])(b=(w=r.current)==null?void 0:w.flyTo)==null||b.call(w,x[E.key]),E.preventDefault();else if(E.key==="r"||E.key==="R")(S=(O=r.current)==null?void 0:O.flyTo)==null||S.call(O,"global"),E.preventDefault();else if(E.key===" "){const I=!y.current;y.current=I,u(I),(C=(M=r.current)==null?void 0:M.setAutoRotate)==null||C.call(M,I),E.preventDefault()}}};return window.addEventListener("keydown",_),()=>window.removeEventListener("keydown",_)},[t]),t==="landing"?null:ge.jsxs("div",{className:"relative w-full h-full",children:[ge.jsx("div",{ref:e,className:"absolute inset-0 transition-opacity duration-500 canvas-host "+(o?"opacity-100":"opacity-0")}),t==="threebody"&&ge.jsx("button",{onClick:()=>{var _,E;const x=(E=(_=r.current)==null?void 0:_.toggleStart)==null?void 0:E.call(_);typeof x=="boolean"&&l(x)},className:`absolute ${d?"safe-bottom-16 right-3":"bottom-20 right-4"} z-20 glass-panel ${d?"px-3 py-1.5 text-xs":"px-4 py-2 text-sm"} font-medium pointer-events-auto active:scale-95`,children:a?"重置":"开始"}),(n==null?void 0:n.viewable)&&ge.jsx(DA,{isMobile:d,autoRotate:c,onFlyTo:m,onToggleAutoRotate:v}),n&&ge.jsx(RA,{schema:n.schema,values:g,onChange:h,position:n.guiPosition})]})}function DA({isMobile:t,autoRotate:e,onFlyTo:n,onToggleAutoRotate:i}){const[r,o]=nt.useState(t),s=t?34:30,a={minWidth:`${s*2}px`,height:`${s}px`,padding:"0 10px",display:"inline-flex",alignItems:"center",justifyContent:"center",background:"rgba(20,20,26,0.55)",color:"#e7e7ea",border:"1px solid rgba(255,255,255,0.12)",borderRadius:"6px",fontSize:`${t?12:11}px`,cursor:"pointer",WebkitTapHighlightColor:"transparent",userSelect:"none",touchAction:"manipulation",pointerEvents:"auto",whiteSpace:"nowrap"},l={position:"absolute",left:t?0:"12px",right:t?0:void 0,bottom:t?0:"88px",maxWidth:t?"100%":"420px",background:"rgba(20,20,26,0.45)",border:"1px solid rgba(255,255,255,0.10)",borderRadius:t?"12px 12px 0 0":"12px",padding:t?"0 0 env(safe-area-inset-bottom, 0px) 0":"8px 10px",zIndex:18,font:'11px/1 -apple-system, system-ui, "PingFang SC", sans-serif',color:"#cfcfd6",backdropFilter:"blur(6px)",WebkitBackdropFilter:"blur(6px)"},c={display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",padding:t?"10px 16px":"0 0 6px 0",background:"transparent",border:"none",color:"#ff5b7c",font:'600 12px/1 -apple-system, system-ui, "PingFang SC", sans-serif',letterSpacing:"0.06em",cursor:"pointer",WebkitTapHighlightColor:"transparent",userSelect:"none",touchAction:"manipulation"},u={fontSize:"10px",color:"#ff5b7c",marginLeft:"8px",transition:"transform 0.2s",transform:r?"rotate(180deg)":"rotate(0deg)",display:"inline-block"},f={fontWeight:600,color:"#ff5b7c",marginBottom:"6px",letterSpacing:"0.06em"},d={padding:t?"8px 12px 12px":"0",borderTop:t?"1px solid rgba(255,255,255,0.08)":"none"},p={display:"flex",flexWrap:"wrap",gap:"4px",marginBottom:"4px"},m={height:"1px",background:"rgba(255,255,255,0.08)",margin:"6px 0"},v=({label:x,onClick:_,hot:E})=>ge.jsx("button",{onClick:_,style:E?vn(Ot({},a),{background:"rgba(255,91,124,0.25)",borderColor:"rgba(255,91,124,0.5)"}):a,children:x}),g=[["全局","global","1"],["黄道","ecliptic","2"],["极地","polar","3"],["小行星","asteroid","4"],["柯伊伯","kuiper","5"],["侧面","side","6"]],h=[["☿ 水","mercury","7"],["♀ 金","venus","8"],["⊕ 地","earth","9"],["♂ 火","mars",null],["♃ 木","jupiter",null],["♄ 土","saturn",null],["⛢ 天","uranus",null],["♆ 海","neptune",null]],y=ge.jsxs(ge.Fragment,{children:[ge.jsx("div",{style:p,children:g.map(([x,_,E])=>ge.jsx(v,{label:E?`${x} ${E}`:x,onClick:()=>n(_)},_))}),ge.jsx("div",{style:m}),ge.jsx("div",{style:p,children:h.map(([x,_,E])=>ge.jsx(v,{label:E?`${x} ${E}`:x,onClick:()=>n(_)},_))}),ge.jsx("div",{style:m}),ge.jsx(v,{label:e?"⟳ 自动旋转 ✓":"⟳ 自动旋转",onClick:i,hot:e})]});return t?ge.jsxs("div",{style:l,children:[ge.jsxs("button",{style:c,onClick:()=>o(x=>!x),children:[ge.jsx("span",{children:"🪐 视角"}),ge.jsx("span",{style:u,children:"▾"})]}),!r&&ge.jsx("div",{style:d,children:y})]}):ge.jsxs("div",{style:l,children:[ge.jsx("div",{style:f,children:"🪐 视角"}),y]})}function IA({open:t,content:e,onClose:n}){return nt.useEffect(()=>{if(!t)return;const i=r=>{r.key==="Escape"&&n()};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[t,n]),!t||!e?null:ge.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/55 backdrop-blur-[2px] pointer-events-auto",onClick:n,role:"dialog","aria-modal":"true","aria-label":e.title,children:ge.jsxs("div",{className:"glass-panel w-full max-w-2xl max-h-[85vh] overflow-y-auto p-5 md:p-6 shadow-2xl",onClick:i=>i.stopPropagation(),children:[ge.jsxs("div",{className:"flex items-start justify-between gap-3 mb-4 pb-3 border-b border-white/10",children:[ge.jsx("h2",{className:"text-lg md:text-xl font-semibold tracking-wide text-white",children:e.title}),ge.jsx("button",{onClick:n,"aria-label":"关闭",className:"text-white/60 hover:text-white text-2xl leading-none w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition",children:"×"})]}),ge.jsx("div",{className:"space-y-5",children:e.sections.map((i,r)=>ge.jsxs("section",{children:[ge.jsx("h3",{className:"text-sm font-semibold text-xhs-red mb-2 tracking-wide",children:i.heading}),ge.jsx("p",{className:"text-[13px] md:text-sm leading-relaxed text-white/85 whitespace-pre-line",children:i.body}),i.links&&i.links.length>0&&ge.jsx("div",{className:"mt-2 flex flex-col gap-1",children:i.links.map((o,s)=>ge.jsxs("code",{className:"text-[12px] text-white/70 block px-2 py-1 rounded bg-black/30",style:{userSelect:"text",WebkitUserSelect:"text"},children:[o.text,": ",o.url]},s))})]},r))}),ge.jsx("div",{className:"mt-6 pt-4 border-t border-white/10 text-[11px] text-white/45 text-center",children:"点击卡片外任意处或按 Esc 关闭"})]})})}const Ko={about:{title:"混沌宇宙 · 关于",sections:[{heading:"项目信息",body:`名称：VibeCosmos · 混沌宇宙 (ChaoticCosmos)
作者：徐鹏
首次发布日期：2026 年 8 月 23 日
开源协议：MIT`,links:[{text:"GitHub 仓库",url:"https://github.com/fogyisland/ChaoticCosmos"}]},{heading:"这是什么",body:`一个开源的交互式天文 / 航天可视化沙盒。
底部切换模块，每个模块都是一个独立场景：三体混沌、太阳系、火箭评估、鹊桥中继、星际穿越。所有场景都是程序化生成的 —— 没有外部素材，全靠数学 + 着色器。`},{heading:"技术栈",body:`· React 18 + Vite 5 —— 前端框架 + 构建
· Three.js 0.169 —— 3D 渲染、shader、后期合成
· lil-gui —— 实时参数面板
· TailwindCSS 3 —— 玻璃拟态 UI
· 程序化 CanvasTexture / 立方贴图 / GLSL 着色器 —— 星空、行星、黑洞、虫洞全靠算`},{heading:"模块一览",body:`· 首页 — 模块导航
· 三体混沌 — 万有引力下的三体运动 + 蝴蝶效应可视化
· 太阳系 — 真实比例尺的行星轨道
· 火箭评估 — 发射场 + 火箭型号 + 目标轨道 (LEO/SSO/GTO) 评估
· 鹊桥中继 — 月球背面 L2 点中继星 + 脉冲链路动画
· 星际穿越 — 致敬《Interstellar》:卡冈图雅黑洞 + 虫洞 + 米勒/曼恩/爱德蒙斯行星 + 系统鸟瞰`},{heading:"本地运行",body:`环境要求：Node.js ≥ 18
安装依赖：npm install
开发服务器：npm run dev  →  http://localhost:3999
生产构建：npm run build  →  输出到 dist/
预览构建：npm run preview  →  http://localhost:4173
单元测试：npm test`},{heading:"部署",body:`项目是纯静态前端 (HTML + JS + CSS)，可部署到任何静态托管服务：
· Vercel — vercel --prod (零配置自动识别 Vite)
· Netlify — 把 dist/ 目录拖入 dashboard，或连接 git 自动构建
· GitHub Pages — npm run build 后把 dist/ 推送到 gh-pages 分支
· 自托管 Nginx — 把 dist/ 复制到服务器，配置 try_files 指向 index.html (SPA fallback)`},{heading:"致谢",body:`· 物理与天体力学知识：Wikipedia / NASA / Kip Thorne《The Science of Interstellar》
· 灵感来源：电影《星际穿越》、《三体》、《独行月球》`},{heading:"设计理念",body:`所有场景都用纯前端 + 程序化生成 —— 没有外部素材、模型或贴图。星空、行星、黑洞、虫洞、地形、云层全部靠数学 + GLSL 着色器 + CanvasTexture 实时算出来。
目的是让每一个画面都可被精确复现（每个参数都有物理意义），而不是依赖美术资源。所以你在 lil-gui 里拖滑块时，看到的真的是参数在驱动 GPU 算出来的东西，不是切换预制贴图。`},{heading:"当前进度",body:`· 首页 + 5 个模块（三体 / 太阳系 / 火箭 / 鹊桥 / 星际穿越）全部可用
· 移动端响应式 + 顶部 tab / 帮助 / 录制 / 菜单 全部就位
· 星际穿越模块最近一轮升级：黑洞 + 虫洞 + 三行星 + 系统鸟瞰 + 信息面板 + 时间控制`},{heading:"TODO",body:`· 火箭评估模块：失败模式可视化需要放大更明显（当前的失败火焰偏小）
· 三体混沌：增加庞加莱截面图 / 李雅普诺夫指数可视化
· 太阳系：加入月球真实相位 + 行星大气散射
· 通用：lil-gui 的 schema 可以导出 / 导入，方便分享参数组合`},{heading:"反馈",body:`GitHub Issues 是最好的渠道：https://github.com/fogyisland/ChaoticCosmos/issues
欢迎提 bug / 想法 / pull request。`}]},landing:{title:"混沌宇宙 · 帮助",sections:[{heading:"这是啥",body:"一个开源的交互式天文 / 航天可视化沙盒。底部切换模块，每个模块都是一个独立场景：三体混沌、太阳系、火箭评估、鹊桥中继、星际穿越。"},{heading:"通用操作",body:`· 鼠标拖拽 = 旋转视角
· 滚轮 / 右下 +/- 按钮 / 右上"视图缩放"滑条 = 远近缩放
· 顶部 ❓ 按钮 = 当前模块说明（本弹窗）
· 顶部 ⏺ 红点 = 录制本画面（保存为 webm）`},{heading:"提示",body:"每个模块右上角的 lil-gui 面板里有该模块的物理参数，改完即可看到实时效果。建议先点 ❓ 看本模块能调什么。"}]},threebody:{title:"三体混沌 · 帮助",sections:[{heading:"场景",body:'三颗质点在万有引力下互相绕转。微小的初始差异会让轨道指数级发散 — 这就是"蝴蝶效应"在引力尺度上的样子。'},{heading:"可调参数",body:`· G 引力常数 — 拉大轨道 / 加速演化
· 三体质量 — 不等质量会让系统更不稳定
· chaos 混沌度 — 给初值加随机扰动
· 时间速率 — 放慢到能看清每次近距掠过`},{heading:"📐 计算公式与判定",body:"本节列出本模块在画面里实时计算的物理公式与判定阈值，方便核对是否跟你预期一致。"},{heading:"▸ 引力（含 softening）",body:`F = G·m₁·m₂ / (r² + ε²)
恒星间 ε² = 100
行星 ε² = 400`},{heading:"▸ 数值积分",body:`RK4 · dt = 0.05（细分步）
每帧最多累积 0.5s 仿真时间`},{heading:"▸ 恒/乱纪元判定",body:`ratio = (max − min) / min
ratio < 0.5 → 恒纪元
ratio ≥ 0.5 → 乱纪元
窗口：30 simT 滚动采样`},{heading:"▸ 极端判定",body:`加热范围：180 单位
三日凌空可视：260 单位
炼狱：2+ 颗恒星在加热范围
炙烤：1 颗恒星 < 25 单位
近飞：1 颗恒星 25–180 单位
寒冰：0 颗恒星在加热范围 且 质心 > 600
极端：炼狱 + 寒冰 在 5 simT 内都出现过`},{heading:"▸ 文明消亡",body:`炼狱 + 寒冰 同时（5 simT 内重叠）持续 > 4 simT → 触发
三日凌空（3 颗均在加热范围）> 3 simT → 触发
单星表面炙烤（距 < 25 单位）> 6 simT → 触发
每次消亡冷却 12 simT`},{heading:"▸ 飞星阈值",body:`角速度 > 0.45 rad/s
（≈ 视角变化 26°/秒）`}]},solar:{title:"太阳系 · 帮助",sections:[{heading:"场景",body:`真实比例尺下看一圈太阳系行星。地球-太阳=1AU=约 1.5 亿公里。
所有轨道在场景里的距离都是按真实比例画的 — 木星在地球外 5.2AU 处，海王星在 30AU 外。这意味着一屏装不下整个系统，记得滚轮拉远看外侧行星。`},{heading:"操作",body:`· 右上"飞行到"按钮：把镜头瞬移到各行星轨道高度
· 行星名称开关：显示 / 隐藏所有星体标签`}]},rocket:{title:"火箭评估 · 帮助",sections:[{heading:"目标轨道是啥",body:'这是 lil-gui 里"目标轨道"下拉框的三个选项，决定了火箭最终把载荷送到哪种轨道上去。下拉框每换一项，整条飞行轨迹的形状、最终轨道的高度和倾角都会跟着变。'},{heading:"LEO · 低地球轨道 (200–2000 km)",body:`· 高度：200–2000 km (国际空间站 ~408 km，星链 ~550 km)
· 倾角：≈ 发射场纬度（向东飞，省燃料）
· 用途：近地遥感、载人空间站、大规模星座（星链、OneWeb）
· Δv 需求：~9.4 km/s`},{heading:"SSO · 太阳同步轨道 (500–1000 km)",body:`"太阳同步"不是绕太阳转，而是"和太阳保持固定角度"。地球赤道半径比两极大 ~21 km（扁率 J2 项），这让卫星轨道平面每天向东缓慢漂移约 1°。SSO 把这个漂移调成每年 360°，刚好等于地球绕太阳公转的角度。
结果：每次卫星经过某地上空，当地太阳时几乎相同 → 光照一致 → 阴影可比。
代价：倾角必须 ~98°（逆行轨道），所以轨迹要一路爬到北极上空再绕下来。
· Δv 需求：~9.7 km/s（比 LEO 多 ~0.3 km/s 用于调倾角）`},{heading:"GTO · 地球转移轨道 (近地点 ~250 km，远地点 ~36000 km)",body:`选项里没有"GEO"是因为 GEO（地球同步静止轨道）需要分两步送上去：
① 火箭把卫星扔到一条椭圆轨道：近地点 ~250 km、远地点 ~36000 km — 这就是 GTO
② 卫星自带的远地点发动机在椭圆最远点点火，把椭圆"圆化"成赤道上空 35786 km 的 GEO 圆轨道
本模拟器把 GTO 简化为"火箭直接送到 ~36000 km 的高度"——展示的是那条很扁的大椭圆，而不是 GEO 本体。
· Δv 需求：~11.5 km/s（送高 + 调倾角到赤道面）`},{heading:"三种轨道在画面里的差别",body:`· LEO / GTO：火箭从发射场垂直起飞 → 程序转弯 → 向东沿"轨道平面东方"爬升，最终插入接近发射场纬度的轨道
· SSO：火箭一路爬到北极上空，再绕到地球另一侧插入。轨迹几乎横跨整个地球，因为 98° 倾角跟发射场纬度（哪怕太原 39°）差太远，必须飞很长横向距离才能进到那个平面`},{heading:"为啥发射场和火箭型号有限制",body:"每个发射场（文昌 / 酒泉 / 太原 / 西昌）的纬度决定它能达到的最低倾角，每个火箭型号（CZ-5 / CZ-7 / CZ-8 / ZQ-2 / Ceres-1）的运力决定它能送多重到每种轨道。右上 lil-gui 里一旦配出不合理的组合（例如文昌 + Ceres-1 + GTO），评估就会判失败 — 这是真实航天工程的约束，不是模拟器的 bug。"},{heading:"本模块的画面对照",body:`· 红色线 = 当前任务的预定轨迹
· 青色弧 = 入轨后的轨道环（叠加：每次再发射会在地球上保留之前的轨道，方便看出多次发射的累积星座）
· 右下角按钮：🚀 发射 = 起飞；⏸ 暂停 / ▶ 继续 = 控制动画；🔄 再发射 = 不重置当前轨道环再来一次；🗑 重置 = 清空所有轨道环`}]},queqiao:{title:"鹊桥中继 · 帮助",sections:[{heading:"场景",body:'嫦娥四号在月球背面，无法直接跟地球通信 — 因为月球本体挡住了无线电信号。"鹊桥"中继星悬在月球背面上空 8 万公里外的拉格朗日 L2 点，把月球背面的数据接力回地球。本场景用一条动画光带可视化这条链路。'},{heading:"可调参数",body:`· 时间速率 — 加速看链路动态
· 脉冲速度 / 密度 / 宽度 — 控制光带的流动节奏
· 链路颜色 — 自定义脉冲色`}]},interstellar:{title:"星际穿越 · 帮助",sections:[{heading:"场景",body:"致敬《星际穿越》。从地球出发 → 虫洞 → 卡冈图雅黑洞（带吸积盘 + 引力透镜）。右上角可以切到黑洞附近的米勒星球（带潮汐水墙）、曼恩星球（冰冻云层）等不同天体。"},{heading:"🌌 系统 tab · 行星鸟瞰图",body:`· 中央 Gargantua + 横贯画面的吸积盘，光子在三圈光环里脉动
· 三条圆轨道 + 米勒 / 曼恩 / 爱德蒙斯 行星真实公转（开普勒 ω ∝ r^-1.5），每颗带彗尾
· 远端是虫洞（半透明球 + Fresnel 紫光），代表"从地球穿过来到这里"
· 左侧卡片显示每颗行星的距离 + 时间膨胀数据，点击卡片 = 飞向表面 + 切 tab
· 点击 3D 行星球体效果同上`},{heading:"⏯ 时间控制（系统 tab 底部）",body:`· ▶ / ⏸ 按钮 = 暂停 / 恢复整个模块的模拟
· 速度滑块 0×–4×：0 等于暂停，>0 自动恢复播放
· 暂停时黑洞呼吸 / 行星公转 / 吸积盘自转全部冻结；恢复时从原时间点继续，不会跳帧`},{heading:"🕳️ 卡冈图雅 tab",body:`· 默认开启"自动公转"——相机绕黑洞缓缓飞行，能清楚看到盘面螺旋结构。关闭后鼠标拖拽、滚轮缩放、平移都恢复正常
· lil-gui 里"行星视角"下拉框可选 orbit / overview / miller / mann / edmunds，选米勒/曼恩/爱德蒙斯会让相机飞到该行星附近看向黑洞（相机跟随行星公转）
· 三颗行星按开普勒 ω ∝ r^-1.5 真实公转：米勒 30s/圈，曼恩 ~77s，爱德蒙斯 ~222s`},{heading:"🌊 米勒星球 tab",body:`· 距离 ~1.1 Rs，时间膨胀 1 小时 = 7 年（贴 ISCO 轨道，因子最大）
· 滔天水墙指 Gargantua 方向（潮汐锁定），用 lil-gui 的 tidalDirX/Y/Z 调方向`},{heading:"❄️ 曼恩星球 tab",body:`· 距离 ~28 Rs，轻度时间膨胀（数月/年累积）
· 表面是冰冻氨云 + 悬崖地形（terrainHeight 可调）`},{heading:"🏜️ 爱德蒙斯星球 tab",body:`· 距离 ~43 Rs，极轻微时间膨胀（数天/年累积）
· 沙漠地形 + 沙尘漂浮（dustDensity 可调）
· Brand 选这颗是因为它最安全`},{heading:"🌀 虫洞 tab",body:`· 球面引力透镜，透过它能看到另一端的 Gargantua + 三颗行星
· lil-gui"视角"选项：orbit（默认环绕）/ front（正面直视）/ edge（侧视）/ overview（远景）
· 滚轮缩放在 orbit 模式下自管 wheel，跟 OrbitControls 解耦`},{heading:"操作",body:`· 通用：滚轮缩放 / 拖拽旋转 / 滑动平移 = 相机控制
· 顶部 tab bar = 切换 6 个场景
· 右上 ❓ = 本说明；⏺ 红点 = 录制本画面`}]}},Og=[{id:"landing",label:"首页",emoji:"✨"},{id:"threebody",label:"三体混沌",emoji:"🪐"},{id:"solar",label:"太阳系",emoji:"🌌"},{id:"rocket",label:"火箭评估",emoji:"🚀"},{id:"queqiao",label:"鹊桥中继",emoji:"🌙"},{id:"interstellar",label:"星际穿越",emoji:"🕳️"}];function NA(){const[t,e]=nt.useState("landing"),[n,i]=nt.useState(null),[r,o]=nt.useState(!1),s=nt.useRef(null);nt.useEffect(()=>{if(!r)return;const b=O=>{s.current&&!s.current.contains(O.target)&&o(!1)};return document.addEventListener("click",b),()=>document.removeEventListener("click",b)},[r]);const a=nt.useRef(null),l=nt.useRef([]),c=nt.useRef(null),u=nt.useRef(null),f=nt.useRef(null),[d,p]=nt.useState(!1),[m,v]=nt.useState(0),[g,h]=nt.useState(""),y=()=>{c.current&&(clearInterval(c.current),c.current=null),u.current&&(clearInterval(u.current),u.current=null);const b=a.current;if(b&&b.state!=="inactive")try{b.stop()}catch(O){}},x=(b,O,S)=>{f.current&&URL.revokeObjectURL(f.current);const M=URL.createObjectURL(b);f.current=M;const C=document.createElement("a");C.href=M,C.download=O,C.style.display="none",document.body.appendChild(C),C.click(),document.body.removeChild(C),setTimeout(()=>{f.current===M&&E({url:M,filename:O,mime:S})},1500)},[_,E]=nt.useState(null),T=()=>{h("");const b=a.current;if(b){b.state==="recording"&&b.stop();return}const O=document.querySelector("canvas");if(!O){h("找不到画布，无法录像");return}if(typeof O.captureStream!="function"){h("当前浏览器不支持 canvas.captureStream");return}if(typeof MediaRecorder=="undefined"){h("当前浏览器不支持 MediaRecorder");return}let S;try{S=O.captureStream(0)}catch(U){h("captureStream 失败："+((U==null?void 0:U.message)||U));return}const M=S.getVideoTracks()[0];if(!M){h("视频轨道为空");return}const I=["video/webm;codecs=vp9,opus","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm","video/mp4;codecs=h264","video/mp4"].find(U=>MediaRecorder.isTypeSupported(U));if(!I){h("当前浏览器不支持任何视频编码");return}const k=I.startsWith("video/mp4")?"mp4":"webm";let D;try{D=new MediaRecorder(S,{mimeType:I,videoBitsPerSecond:4e6})}catch(U){h("创建 MediaRecorder 失败："+((U==null?void 0:U.message)||U));return}l.current=[],D.ondataavailable=U=>{U.data&&U.data.size>0&&l.current.push(U.data)},D.onerror=U=>{var P;h("录像出错："+(((P=U==null?void 0:U.error)==null?void 0:P.message)||(U==null?void 0:U.message)||"未知"))},D.onstop=()=>{c.current&&(clearInterval(c.current),c.current=null),u.current&&(clearInterval(u.current),u.current=null);const U=new Blob(l.current,{type:I}),P=`chaoscosmos-${Date.now()}.${k}`;U.size>0?x(U,P,I):h("录像为空（0 字节），浏览器没收到任何帧"),a.current=null,p(!1),v(0);try{M.stop()}catch(W){}},a.current=D,p(!0),v(0),c.current=setInterval(()=>{var U;if(((U=a.current)==null?void 0:U.state)==="recording")try{M.requestFrame()}catch(P){}},1e3/30);const L=Date.now();u.current=setInterval(()=>{v((Date.now()-L)/1e3)},100);try{D.start()}catch(U){h("启动录像失败："+((U==null?void 0:U.message)||U)),y()}};nt.useEffect(()=>()=>y(),[t]);const w=b=>{e(b),o(!1)};return ge.jsxs("div",{className:"relative w-full h-full text-white",children:[ge.jsxs("header",{className:"absolute top-0 left-0 right-0 z-30 flex items-start justify-between px-4 pt-4 pointer-events-none",children:[ge.jsxs("div",{ref:s,className:"relative pointer-events-auto",children:[ge.jsxs("button",{className:"md:hidden glass-panel pl-3 pr-2.5 py-2.5 flex items-center gap-2 active:scale-95",onClick:()=>o(b=>!b),"aria-expanded":r,"aria-haspopup":"menu",children:[ge.jsx("span",{className:"inline-block w-2 h-2 rounded-full bg-xhs-red animate-twinkle"}),ge.jsx("span",{className:"text-sm font-semibold tracking-wide",children:"混沌宇宙"}),ge.jsx("span",{className:"text-xs text-white/60 ml-0.5",children:r?"▲":"▼"})]}),ge.jsxs("div",{className:"hidden md:flex glass-panel px-3 py-2 items-center gap-2",children:[ge.jsx("span",{className:"inline-block w-2 h-2 rounded-full bg-xhs-red animate-twinkle"}),ge.jsx("span",{className:"text-sm font-semibold tracking-wide",children:"混沌宇宙"})]}),r&&ge.jsxs("div",{className:"md:hidden absolute top-full left-0 mt-1 w-60 glass-panel py-1 z-40 shadow-2xl",children:[Og.map(b=>ge.jsxs("button",{onClick:()=>w(b.id),role:"menuitem",className:"w-full text-left px-3 py-3 flex items-center gap-3 text-sm transition "+(t===b.id?"bg-xhs-red/40 text-white":"text-white/85 hover:bg-white/10 active:bg-white/15"),children:[ge.jsx("span",{className:"text-lg leading-none",children:b.emoji}),ge.jsx("span",{className:"font-medium",children:b.label})]},b.id)),ge.jsx("div",{className:"border-t border-white/10 my-1"}),ge.jsxs("button",{onClick:()=>{i(Ko.about),o(!1)},role:"menuitem",className:"w-full text-left px-3 py-3 flex items-center gap-3 text-sm transition text-white/80 hover:bg-white/10 active:bg-white/15",children:[ge.jsx("span",{className:"text-lg leading-none",children:"ℹ️"}),ge.jsx("span",{className:"font-medium",children:"关于本项目"})]})]})]}),ge.jsxs("div",{className:"flex items-center gap-1.5 pointer-events-auto",children:[ge.jsx("button",{onClick:()=>i(Ko.about),"aria-label":"关于本项目","aria-pressed":n===Ko.about,title:"关于本项目",className:"hidden md:inline-block glass-panel px-3 py-2 text-xs text-white/80 ml-1 hover:text-white transition active:scale-95",children:"v1.0 · Build in Public"}),ge.jsx("button",{onClick:()=>i(Ko[t]),"aria-label":"当前模块帮助","aria-pressed":!!n&&n!==Ko.about,title:"帮助",className:"glass-panel w-9 h-9 flex items-center justify-center text-base leading-none transition active:scale-95 pointer-events-auto "+(n&&n!==Ko.about?"accent-glow":"opacity-70 hover:opacity-100"),children:"❓"}),ge.jsxs("button",{className:"glass-panel px-3 py-2 pointer-events-auto active:scale-95 transition flex items-center gap-1.5 "+(d?"recording-glow bg-red-500/20 text-white":""),onClick:T,"aria-label":d?"停止录像":"开始录像","aria-pressed":d,children:[ge.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-full flex-none "+(d?"bg-red-500 animate-pulse":"bg-red-500/80")}),ge.jsx("span",{className:"md:hidden text-sm font-medium leading-none",children:d?`停止 ${m.toFixed(1)}s`:"录像"}),ge.jsx("span",{className:"hidden md:inline text-xs font-medium leading-none",children:d?`停止录像 ${m.toFixed(1)}s`:"开始录像"})]})]})]}),ge.jsx("main",{className:"absolute inset-0",children:t==="landing"?ge.jsx(pA,{active:t,onSelect:e}):ge.jsx(LA,{moduleId:t})}),ge.jsx(IA,{open:!!n,content:n,onClose:()=>i(null)}),d&&ge.jsx("div",{className:"absolute top-16 left-1/2 -translate-x-1/2 z-40 pointer-events-none","aria-live":"polite",children:ge.jsxs("div",{className:"glass-panel px-4 py-2 flex items-center gap-2 recording-glow",children:[ge.jsx("span",{className:"inline-block w-3 h-3 rounded-full bg-red-500 animate-pulse"}),ge.jsx("span",{className:"text-sm font-semibold tracking-wide",children:"REC"}),ge.jsxs("span",{className:"text-sm tabular-nums text-white/90",children:[m.toFixed(1),"s"]})]})}),g&&ge.jsx("div",{className:"absolute bottom-20 safe-bottom-20 left-1/2 -translate-x-1/2 z-40 pointer-events-auto",role:"alert",children:ge.jsxs("div",{className:"glass-panel px-4 py-3 max-w-sm text-sm flex items-start gap-2 border-red-500/40",children:[ge.jsx("span",{className:"text-red-400 flex-none",children:"⚠"}),ge.jsxs("div",{className:"flex-1",children:[ge.jsx("div",{className:"font-medium text-white/90 mb-1",children:"录像失败"}),ge.jsx("div",{className:"text-xs text-white/70",children:g}),ge.jsx("button",{className:"mt-2 text-xs text-white/60 underline",onClick:()=>h(""),children:"关闭"})]})]})}),_&&ge.jsx("div",{className:"absolute inset-x-3 bottom-20 safe-bottom-20 z-40 pointer-events-auto md:inset-x-auto md:right-4 md:left-auto md:w-80",role:"dialog","aria-label":"保存录像",children:ge.jsxs("div",{className:"glass-panel p-3 text-sm",children:[ge.jsx("div",{className:"font-medium text-white/90 mb-1",children:"录像已就绪"}),ge.jsx("div",{className:"text-xs text-white/70 mb-2",children:"浏览器没自动下载。点击或长按下方链接保存："}),ge.jsx("a",{href:_.url,download:_.filename,className:"block truncate px-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xhs-pink underline",children:_.filename}),ge.jsx("button",{className:"mt-2 text-xs text-white/60",onClick:()=>E(null),children:"关闭"})]})}),ge.jsx("nav",{className:"hidden md:flex absolute bottom-3 left-1/2 -translate-x-1/2 z-30 glass-panel gap-1 px-2 py-2 max-w-[92vw] overflow-x-auto",children:Og.map(b=>ge.jsxs("button",{onClick:()=>e(b.id),className:"whitespace-nowrap px-3 py-2 rounded-xl text-xs font-medium transition "+(t===b.id?"accent-glow bg-xhs-red text-white":"text-white/80 hover:bg-white/10"),children:[ge.jsx("span",{className:"mr-1",children:b.emoji}),b.label]},b.id))})]})}rh.createRoot(document.getElementById("root")).render(ge.jsx(D_.StrictMode,{children:ge.jsx(NA,{})}));function UA(t,e,n){const i=e.length,r=t(e),o=new Float64Array(i);for(let u=0;u<i;u++)o[u]=e[u]+n/2*r[u];const s=t(o);for(let u=0;u<i;u++)o[u]=e[u]+n/2*s[u];const a=t(o),l=new Float64Array(i);for(let u=0;u<i;u++)l[u]=e[u]+n*a[u];const c=t(l);for(let u=0;u<i;u++)e[u]+=n/6*(r[u]+2*s[u]+2*a[u]+c[u])}const Mn=4,i_=24,OA=3,xi=new Float64Array([100,100,60,.001]),FA=100,zA=400,Fg=100,kA=.0125;function BA(t,e){return t===3||e===3?zA:FA}const HA=500,GA=.7,VA=80;function WA(t){let e=0,n=0,i=0,r=0,o=0,s=0,a=0;for(let m=0;m<Mn;m++){const v=xi[m];e+=v,n+=v*t[m*3+0],i+=v*t[m*3+1],r+=v*t[m*3+2],o+=v*t[Mn*3+m*3+0],s+=v*t[Mn*3+m*3+1],a+=v*t[Mn*3+m*3+2]}const l=n/e,c=i/e,u=r/e,f=o/e,d=s/e,p=a/e;for(let m=0;m<Mn;m++)t[m*3+0]-=l,t[m*3+1]-=c,t[m*3+2]-=u,t[Mn*3+m*3+0]-=f,t[Mn*3+m*3+1]-=d,t[Mn*3+m*3+2]-=p}const $A=[{id:"StarA",x:-80,y:0,z:0,vx:0,vy:-40,vz:5,radius:8},{id:"StarB",x:80,y:0,z:0,vx:0,vy:40,vz:-5,radius:8},{id:"StarC",x:0,y:350,z:30,vx:-25,vy:0,vz:0,radius:6},{id:"Planet",x:-120,y:0,z:10,vx:0,vy:-55,vz:12,radius:3}],jA=50;function ua(t=0){const e=new Float64Array(i_),n=Mn*3,i=[];for(let r=0;r<Mn;r++){if(t<=0){i.push([0,0,0]);continue}const o=Math.random(),s=Math.random(),a=2*Math.PI*o,l=2*s-1,c=Math.sqrt(Math.max(0,1-l*l)),u=t*jA;i.push([u*c*Math.cos(a),u*c*Math.sin(a),u*l])}for(let r=0;r<Mn;r++){const o=$A[r];e[r*3+0]=o.x,e[r*3+1]=o.y,e[r*3+2]=o.z,e[n+r*3+0]=o.vx+i[r][0],e[n+r*3+1]=o.vy+i[r][1],e[n+r*3+2]=o.vz+i[r][2]}return e}function XA(t){var l,c;const e=t.G,n=(l=t.planetMass)!=null?l:xi[3],i=(c=t.planetMode)!=null?c:"test",r=HA,o=GA*r,s=r-o,a=VA;return u=>{const f=new Float64Array(i_),d=Mn*3;for(let v=0;v<Mn;v++)f[v*3+0]=u[d+v*3+0],f[v*3+1]=u[d+v*3+1],f[v*3+2]=u[d+v*3+2];let p=-1,m=0;if(i==="tethered"){const v=u[9],g=u[10],h=u[11];let y=1/0;for(let x=0;x<OA;x++){const _=v-u[x*3+0],E=g-u[x*3+1],T=h-u[x*3+2],w=_*_+E*E+T*T;w<y&&(y=w,p=x)}m=y}for(let v=0;v<Mn;v++){let g=0,h=0,y=0;const x=v*3,_=u[x+0],E=u[x+1],T=u[x+2];for(let b=0;b<Mn;b++){if(v===b)continue;const O=b*3,S=_-u[O+0],M=E-u[O+1],C=T-u[O+2],I=S*S+M*M+C*C+BA(v,b),D=1/(Math.sqrt(I)*I),L=b===3?n:xi[b],U=e*L*D;g-=U*S,h-=U*M,y-=U*C}if(v===3&&i==="tethered"&&p>=0){const b=Math.sqrt(m);if(b>Fg){const O=b-Fg,S=kA*O,M=u[p*3+0],C=u[p*3+1],I=u[p*3+2];g+=S*(M-_)/b,h+=S*(C-E)/b,y+=S*(I-T)/b}}const w=Math.sqrt(_*_+E*E+T*T);if(w>o){const b=Math.min(w-o,s*1.5)/s,O=a*b*b,S=1/w;g-=O*_*S,h-=O*E*S,y-=O*T*S}f[d+x+0]=g,f[d+x+1]=h,f[d+x+2]=y}return f}}function YA(t,e,n){UA(XA(e),t,n),WA(t)}const qA=1e8;function KA(t){for(let e=0;e<Mn;e++){const n=t[e*3+0],i=t[e*3+1],r=t[e*3+2];if(!Number.isFinite(n)||!Number.isFinite(i)||!Number.isFinite(r)||n*n+i*i+r*r>qA)return!0}return!1}function sl(t,e,n,i){const r=new Zy({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});if(r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.setSize(t.clientWidth,t.clientHeight),t.appendChild(r.domElement),n.isPerspectiveCamera){const l=t.clientWidth/t.clientHeight;n.aspect=l,n.updateProjectionMatrix()}let o=null;const s=()=>{r.setSize(t.clientWidth,t.clientHeight),n.isPerspectiveCamera&&(n.aspect=t.clientWidth/t.clientHeight,n.updateProjectionMatrix()),i==null||i(t.clientWidth,t.clientHeight)};o=s;const a=()=>{o&&window.removeEventListener("resize",o),t.contains(r.domElement)&&t.removeChild(r.domElement),r.dispose()};return window.addEventListener("resize",s),window.addEventListener("orientationchange",s),{renderer:r,dispose:a,onResize:s}}const zg={type:"change"},lm={type:"start"},r_={type:"end"},ic=new il,kg=new Zi,ZA=Math.cos(70*CM.DEG2RAD),Zt=new N,In=2*Math.PI,bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$d=1e-6;class QA extends uA{constructor(e,n=null){super(e,n),this.state=bt.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:hs.ROTATE,TWO:hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new ki,this._lastTargetPosition=new N,this._quat=new ki().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Lg,this._sphericalDelta=new Lg,this._scale=1,this._panOffset=new N,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new N,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=eC.bind(this),this._onPointerDown=JA.bind(this),this._onPointerUp=tC.bind(this),this._onContextMenu=lC.bind(this),this._onMouseWheel=rC.bind(this),this._onKeyDown=oC.bind(this),this._onTouchStart=sC.bind(this),this._onTouchMove=aC.bind(this),this._onMouseDown=nC.bind(this),this._onMouseMove=iC.bind(this),this._interceptControlDown=cC.bind(this),this._interceptControlUp=uC.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zg),this.update(),this.state=bt.NONE}update(e=null){const n=this.object.position;Zt.copy(n).sub(this.target),Zt.applyQuaternion(this._quat),this._spherical.setFromVector3(Zt),this.autoRotate&&this.state===bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=In:i>Math.PI&&(i-=In),r<-Math.PI?r+=In:r>Math.PI&&(r-=In),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=s!=this._spherical.radius}if(Zt.setFromSpherical(this._spherical),Zt.applyQuaternion(this._quatInverse),n.copy(this.target).add(Zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){const a=Zt.length();s=this._clampDistance(a*this._scale);const l=a-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),s=Zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(ic.origin.copy(this.object.position),ic.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ic.direction))<ZA?this.object.lookAt(this.target):(kg.setFromNormalAndCoplanarPoint(this.object.up,this.target),ic.intersectPlane(kg,this.target))))}else if(this.object.isOrthographicCamera){const s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>$d||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$d||this._lastTargetPosition.distanceToSquared(this.target)>$d?(this.dispatchEvent(zg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Zt.setFromMatrixColumn(n,0),Zt.multiplyScalar(-e),this._panOffset.add(Zt)}_panUp(e,n){this.screenSpacePanning===!0?Zt.setFromMatrixColumn(n,1):(Zt.setFromMatrixColumn(n,0),Zt.crossVectors(this.object.up,Zt)),Zt.multiplyScalar(e),this._panOffset.add(Zt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Zt.copy(r).sub(this.target);let o=Zt.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/i.clientHeight,this.object.matrix),this._panUp(2*n*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,o=n-i.top,s=i.width,a=i.height;this._mouse.x=r/s*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(In*this._rotateDelta.x/n.clientHeight),this._rotateUp(In*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(In*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-In*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(In*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-In*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,o=Math.sqrt(i*i+r*r);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),o=.5*(e.pageY+i.y);this._rotateEnd.set(r,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(In*this._rotateDelta.x/n.clientHeight),this._rotateUp(In*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,o=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const s=(e.pageX+n.x)*.5,a=(e.pageY+n.y)*.5;this._updateZoomParameters(s,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Re,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function JA(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t)))}function eC(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function tC(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(r_),this.state=bt.NONE;break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function nC(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=bt.DOLLY;break;case _s.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=bt.ROTATE}break;case _s.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=bt.PAN}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(lm)}function iC(t){switch(this.state){case bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function rC(t){this.enabled===!1||this.enableZoom===!1||this.state!==bt.NONE||(t.preventDefault(),this.dispatchEvent(lm),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(r_))}function oC(t){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(t)}function sC(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case hs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=bt.TOUCH_ROTATE;break;case hs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=bt.TOUCH_PAN;break;default:this.state=bt.NONE}break;case 2:switch(this.touches.TWO){case hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=bt.TOUCH_DOLLY_PAN;break;case hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=bt.TOUCH_DOLLY_ROTATE;break;default:this.state=bt.NONE}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(lm)}function aC(t){switch(this._trackPointer(t),this.state){case bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=bt.NONE}}function lC(t){this.enabled!==!1&&t.preventDefault()}function cC(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function uC(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function al(t,e,n=[0,0,0]){const i=new QA(t,e.domElement);i.enableDamping=!0,i.dampingFactor=.08,i.minDistance=.2,i.maxDistance=5e3,i.target.set(n[0],n[1],n[2]),i.touches={ONE:0,TWO:2},i.rotateSpeed=.7,i.zoomSpeed=.9,i.panSpeed=.7;const r=t.position.distanceTo(i.target);function o(s){const a=t.position.clone().sub(i.target);a.lengthSq()<1e-6&&a.set(0,0,1),a.normalize(),t.position.copy(i.target).add(a.multiplyScalar(r*s)),i.update()}return{controls:i,setZoom:o}}function dC(t){return typeof t=="string"?t.startsWith("#")?t:"#"+t:"#"+t.toString(16).padStart(6,"0")}function Vt(t,e){const n=document.createElement("canvas");n.width=256,n.height=64;const i=n.getContext("2d");i.font='bold 38px -apple-system, system-ui, "PingFang SC", sans-serif',i.textAlign="center",i.textBaseline="middle",i.shadowColor="rgba(0, 0, 0, 0.95)",i.shadowBlur=10,i.fillStyle="#000",i.fillText(t,128,34),i.fillText(t,128,34),i.shadowBlur=0,i.fillStyle=e,i.fillText(t,128,34);const r=new Bn(n);r.minFilter=Wt,r.magFilter=Wt;const o=new Vs({map:r,transparent:!0,depthTest:!1,depthWrite:!1});return new ol(o)}const Sr=12e4,da=4,Bg=3,jd=[0,175,700],hC=[0,175,0],Hg=1e3,Gg=[3,4,5,6,7,8,9,10,11,12,13,14,15,16],Vg=[2,3,4,5,6,7,8,9,10,11,12],Xd=3;function Wg(t,e){let n=t[0],i=Math.abs(t[0]-e);for(const r of t){const o=Math.abs(r-e);o<i&&(n=r,i=o)}return n}function fC(t){const e=new Gs;e.background=new Ue("#0b0b10");const n=new ln(45,1,.1,4e3);n.position.set(jd[0],jd[1],jd[2]);const i=sl(t,e,n,()=>{});e.add(new Ws(16777215,.45));const r=new Xa(16777215,.9);r.position.set(200,400,300),e.add(r);const{controls:o,setZoom:s}=al(n,i.renderer,hC),a=[16731469,16763432,4367861,6732650],l=[16731469,16763432,4367861,6750156],c=[8,8,6,Xd],u=[],f=[],d=new Se(new it(Hg,24,16),new tt({color:7043737,wireframe:!0,transparent:!0,opacity:.18,depthWrite:!1}));e.add(d);const p=new Se(new it(Hg,48,32),new tt({color:10137812,transparent:!0,opacity:.025,side:en,depthWrite:!1}));e.add(p);for(let q=0;q<Bg;q++){const te=a[q],V=c[q],oe=Wg(q===2?Vg:Gg,V),le=new Se(new it(oe,32,24),new Ft({color:te,emissive:te,emissiveIntensity:.6,roughness:.3,metalness:0}));e.add(le),u.push(le);const Ae=new Se(new it(oe*1.3,24,16),new tt({color:te,transparent:!0,opacity:.35,blending:dt,depthWrite:!1}));e.add(Ae),f.push(Ae)}const m=new Se(new it(Xd,24,16),new Ft({color:6732650,emissive:2783802,emissiveIntensity:.45,roughness:.4}));e.add(m),u.push(m);const v=new Se(new it(Xd*1.2,16,12),new tt({color:10092492,transparent:!0,opacity:.5,blending:dt,depthWrite:!1}));e.add(v),f.push(v);const g=new lt,h=new Float32Array(Sr*da*3),y=new Float32Array(Sr*da*3);for(let q=0;q<da;q++){const te=new Ue(l[q]);for(let V=0;V<Sr;V++)y[(q*Sr+V)*3+0]=te.r,y[(q*Sr+V)*3+1]=te.g,y[(q*Sr+V)*3+2]=te.b}g.setAttribute("position",new ht(h,3)),g.setAttribute("color",new ht(y,3));const x=new si({size:1,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.85,blending:dt,depthWrite:!1}),_=new wi(g,x);e.add(_);function E(q,te){if(q<0||q>2)return;const V=c[q];if(te===V)return;c[q]=te;const oe=Wg(q===2?Vg:Gg,te);u[q].geometry.dispose(),u[q].geometry=new it(oe,32,24),f[q].geometry.dispose(),f[q].geometry=new it(oe*1.3,24,16)}const T=document.createElement("div");T.style.cssText=`
    position: absolute;
    top: 8px;
    left: 50%;
    transform: translateX(-50%);
    padding: 6px 12px;
    background: rgba(20,20,26,0.55);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    color: #e7e7ea;
    font: 11px/1.45 -apple-system, system-ui, "PingFang SC", "Microsoft YaHei", sans-serif;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.08);
    pointer-events: none;
    z-index: 5;
    white-space: nowrap;
  `,T.innerHTML=`
    <span style="font-weight:600;color:#ff5b7c;margin-right:8px">三体混沌</span>
    <span style="display:inline-flex;align-items:center;gap:4px"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#ff4d4d;box-shadow:0 0 4px #ff4d4d"></span><span>A</span></span>
    <span style="display:inline-flex;align-items:center;gap:4px;margin-left:8px"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#ffca28;box-shadow:0 0 4px #ffca28"></span><span>B</span></span>
    <span style="display:inline-flex;align-items:center;gap:4px;margin-left:8px"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#42a5f5;box-shadow:0 0 4px #42a5f5"></span><span>C</span></span>
    <span style="display:inline-flex;align-items:center;gap:4px;margin-left:8px"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#66bb6a;box-shadow:0 0 4px #66bb6a"></span><span>行星</span></span>
  `,t.appendChild(T);let w=0,b=performance.now();const O=[0,1.7,3.4],S=.32,M=.1,I=[{text:"恒星 A",hex:"#ff4d4d"},{text:"恒星 B",hex:"#ffca28"},{text:"恒星 C",hex:"#42a5f5"},{text:"行星",hex:"#99ffcc"}].map(q=>{const te=Vt(q.text,q.hex);return te.scale.set(8,2,1),te.visible=!0,e.add(te),te});let k=!0;function D(q){k=!!q,I.forEach(te=>{te.visible=k})}function L(q){for(let te=0;te<da;te++){const V=(te*Sr+w)*3;h[V+0]=q[te][0],h[V+1]=q[te][1],h[V+2]=q[te][2]}w=(w+1)%Sr,g.attributes.position.needsUpdate=!0}function U(q){for(let te=0;te<da;te++)u[te].position.set(q[te][0],q[te][1],q[te][2]),f[te].position.set(q[te][0],q[te][1],q[te][2]),k&&I[te].position.set(q[te][0],q[te][1]+c[te]+6,q[te][2])}function P(){h.fill(0),g.attributes.position.needsUpdate=!0,w=0}function W(q){}function B(){const q=(performance.now()-b)/1e3;for(let te=0;te<Bg;te++){const V=O[te],Q=Math.sin(q*1.3+V),oe=Math.sin(q*4.7+V*2.1);u[te].material.emissiveIntensity=.55+.18*Q+.07*oe,f[te].material.opacity=S+M*Q}o.update(),i.renderer.render(e,n)}function Z(){i.dispose(),g.dispose(),x.dispose(),u.forEach(q=>{q.geometry.dispose(),q.material.dispose()}),f.forEach(q=>{q.geometry.dispose(),q.material.dispose()}),d.geometry.dispose(),d.material.dispose(),p.geometry.dispose(),p.material.dispose(),I.forEach(q=>{q.material.map&&q.material.map.dispose(),q.material.dispose()}),o.dispose(),t.contains(T)&&t.removeChild(T)}return{render:B,pushTrails:L,setBodies:U,reset:P,setSpeed:W,setZoom:s,setStarSize:E,setShowBodyNames:D,dispose:Z}}function pC(t=30){const e=[];function n(o,s,a,l){for(;e.length&&l-e[0].t>t;)e.shift();if(e.push({t:l,dist:o,minStarDist:s,heatingStars:a}),e.length<10)return"warmup";let c=1/0,u=-1/0,f=1/0,d=0;for(const m of e)m.dist<c&&(c=m.dist),m.dist>u&&(u=m.dist),m.minStarDist<f&&(f=m.minStarDist),m.heatingStars>d&&(d=m.heatingStars);return(u>0?(u-c)/c:0)<.5?"stable":"chaotic"}function i(){if(e.length===0)return null;let o=1/0,s=-1/0,a=1/0,l=0;for(const c of e)c.dist<o&&(o=c.dist),c.dist>s&&(s=c.dist),c.minStarDist<a&&(a=c.minStarDist),c.heatingStars>l&&(l=c.heatingStars);return{minDist:o,maxDist:s,minStarDist:a,maxHeatingStars:l}}function r(){e.length=0}return{classify:n,getStats:i,reset:r}}const mC=260,Yd=40,gC=800,vC=.92;function io(t,e,n,i,r,o){const s=t-i,a=e-r,l=n-o;return Math.sqrt(s*s+a*a+l*l)}function xC(t,e){const n=t[9],i=t[10],r=t[11],o=io(t[0],t[1],t[2],n,i,r),s=io(t[3],t[4],t[5],n,i,r),a=io(t[6],t[7],t[8],n,i,r),l=[o,s,a],c=io(t[0],t[1],t[2],t[3],t[4],t[5]),u=io(t[0],t[1],t[2],t[6],t[7],t[8]),f=io(t[3],t[4],t[5],t[6],t[7],t[8]);let d=0,p=0,m=0,v=0;for(let O=0;O<4;O++)d+=e[O]*t[O*3+0],p+=e[O]*t[O*3+1],m+=e[O]*t[O*3+2],v+=e[O];d/=v,p/=v,m/=v;const g=io(t[6],t[7],t[8],d,p,m),h=[t[0]-n,t[1]-i,t[2]-r],y=[t[3]-n,t[4]-i,t[5]-r],x=[t[6]-n,t[7]-i,t[8]-r],_=O=>Math.sqrt(O[0]*O[0]+O[1]*O[1]+O[2]*O[2]),E=(O,S)=>{const M=_(O),C=_(S);return M<1e-6||C<1e-6?0:(O[0]*S[0]+O[1]*S[1]+O[2]*S[2])/(M*C)},T=Math.max(E(h,y),E(h,x),E(y,x)),w=[],b=l.filter(O=>O<mC).length;return b===3?w.push({id:"threeSuns",severity:"extreme",title:"三日凌空",emoji:"🌅🌅🌅",desc:"三颗恒星同时出现在行星天幕。三重引力潮汐同时拉扯，地壳碎裂，海水沸腾，所有地表文明毁于一旦。",data:{dP0:o,dP1:s,dP2:a}}):b===2&&w.push({id:"twoSuns",severity:"severe",title:"双日临空",emoji:"🌅🌅",desc:"两颗恒星同时照耀。叠加的引力潮汐开始撕裂行星表面，温度剧烈波动，文明被迫转入地下。",data:{dP0:o,dP1:s,dP2:a}}),c<Yd&&w.push({id:"binaryCloseApproach",severity:"severe",title:"双星对穿",emoji:"🔴🟡",desc:`恒星 A 与恒星 B 距离仅 ${c.toFixed(0)} 单位 — 它们正以高速掠过彼此。释放的引力波震颤整个系统，行星表面出现数十米高的潮汐波。`,data:{dAB:c}}),u<Yd&&w.push({id:"aCCloseApproach",severity:"severe",title:"A 与 C 近距接触",emoji:"🔴🔵",desc:`恒星 A 与恒星 C 距离仅 ${u.toFixed(0)} 单位 — 主星与远端伴星的近距接触，引力共振将行星轨道剧烈扭曲。`,data:{dAC:u}}),f<Yd&&w.push({id:"bCCloseApproach",severity:"severe",title:"B 与 C 近距接触",emoji:"🟡🔵",desc:`恒星 B 与恒星 C 距离仅 ${f.toFixed(0)} 单位。远端伴星的轨道被主双星之一捕获或扰动。`,data:{dBC:f}}),g>gC&&w.push({id:"companionEjected",severity:"severe",title:"远端伴星被甩",emoji:"🚀",desc:`伴星 C 距系统质心 ${g.toFixed(0)} 单位 — 它正在被引力弹弓效应甩向深空。失去外部引力平衡后，主双星将进入不规则演化。`,data:{dCBary:g}}),T>vC&&b>=2&&w.push({id:"tripleAlignment",severity:"extreme",title:"三星连珠",emoji:"➖➖➖",desc:`多颗恒星与行星夹角余弦 ${T.toFixed(3)} — 接近共线排列。所有引力沿同一方向叠加，行星被直接"拉"出原有轨道，坠向其中一颗恒星。`,data:{alignment:T}}),w}const yC=.45,_C=.01,SC=8,qd=["A","B","C"];function MC(){const t=[[],[],[]];let e=[];function n(o,s){const a=o[9],l=o[10],c=o[11],u=[];for(let f=0;f<3;f++){const d=o[f*3+0]-a,p=o[f*3+1]-l,m=o[f*3+2]-c,v=t[f];if(v.push({t:s,x:d,y:p,z:m}),v.length>SC&&v.shift(),v.length<2)continue;const g=v[v.length-2],h=v[v.length-1],y=h.t-g.t;if(y<_C)continue;const x=Math.sqrt(g.x*g.x+g.y*g.y+g.z*g.z),_=Math.sqrt(h.x*h.x+h.y*h.y+h.z*h.z);if(x<1e-6||_<1e-6)continue;const E=(g.x*h.x+g.y*h.y+g.z*h.z)/(x*_),T=Math.max(-1,Math.min(1,E)),b=Math.acos(T)/y;b>yC&&u.push({id:`flyingStar${qd[f]}`,severity:"severe",title:`飞星 ${qd[f]}`,emoji:"☄️",desc:`恒星 ${qd[f]} 相对行星视角的角速度达 ${b.toFixed(2)} rad/s — 它正以肉眼可见的速度飞掠天幕，每秒跨越 ${(b*180/Math.PI).toFixed(0)}° 的视角。`,angularVel:b})}return e=u,u}function i(){return e}function r(){t[0].length=0,t[1].length=0,t[2].length=0,e=[]}return{update:n,getActive:i,reset:r}}function wC(t,e={}){const n=fC(t);let i=0,r="test",o=ua(i),s=!1,a=0,l=performance.now(),c=1,u={G:2500,planetMode:r,planetMass:.001};const f=.05,d=document.createElement("div");d.style.cssText=`
    position: absolute;
    bottom: calc(env(safe-area-inset-bottom, 0px) + 12px);
    right: 12px;
    padding: 8px 14px;
    border-radius: 999px;
    font: 600 13px/1 -apple-system, system-ui, "PingFang SC", sans-serif;
    pointer-events: auto;
    cursor: default;
    z-index: 5;
    transition: background-color 0.5s, color 0.5s, transform 0.15s;
    background: rgba(180,180,180,0.6);
    color: #222;
  `,d.textContent="测量中…",t.appendChild(d);const p=document.createElement("div");p.style.cssText=`
    position: absolute;
    bottom: calc(env(safe-area-inset-bottom, 0px) + 60px);
    right: 12px;
    width: 320px;
    max-width: min(320px, calc(100vw - 24px));
    max-height: 70vh;
    overflow-y: auto;
    padding: 14px 16px;
    background: rgba(20,20,26,0.82);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
    color: #e7e7ea;
    font: 12px/1.5 -apple-system, system-ui, "PingFang SC", "Microsoft YaHei", sans-serif;
    border-radius: 12px;
    border: 1px solid rgba(255,255,255,0.10);
    pointer-events: auto;
    z-index: 6;
    display: none;
  `,t.appendChild(p);const m=document.createElement("div");m.style.cssText=`
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 0, 30, 0);
    pointer-events: none;
    z-index: 7;
    transition: background 0.4s ease-out;
  `;const v=document.createElement("div");v.style.cssText=`
    font: 700 38px/1.2 -apple-system, system-ui, "PingFang SC", sans-serif;
    color: #fff;
    text-shadow: 0 0 24px rgba(255, 0, 30, 0.95), 0 0 48px rgba(255, 0, 30, 0.6);
    opacity: 0;
    transform: scale(0.85);
    transition: opacity 0.4s, transform 0.4s;
    letter-spacing: 0.12em;
  `,m.appendChild(v),t.appendChild(m);const g=document.createElement("div");g.classList.add("tb-left-stack"),g.style.cssText=`
    position: absolute;
    left: 12px;
    bottom: 12px;
    padding-bottom: env(safe-area-inset-bottom, 0px);
    display: flex;
    flex-direction: column;
    gap: 10px;
    pointer-events: none;
    z-index: 5;
  `,t.appendChild(g);const h=document.createElement("div");h.classList.add("tb-panel-wrap","tb-panel-wrap--civ"),h.style.cssText=`
    padding: 8px 12px;
    background: rgba(20,20,26,0.6);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    color: #e7e7ea;
    font: 12px/1.4 -apple-system, system-ui, "PingFang SC", "Microsoft YaHei", sans-serif;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.08);
    pointer-events: none;
    min-width: min(200px, calc(100vw - 24px));
    max-width: min(300px, calc(100vw - 24px));
  `;const y=document.createElement("div");y.classList.add("tb-panel-header"),y.innerHTML='<span>🏛️ 三体文明</span><span class="tb-panel-chev" aria-hidden="true">▼</span>';const x=document.createElement("div");x.classList.add("tb-panel-body"),h.appendChild(y),h.appendChild(x);const _=document.createElement("div");_.classList.add("tb-panel-wrap","tb-diag"),_.style.cssText=`
    width: 260px;
    max-width: calc(100vw - 24px);
    max-height: calc(100vh - 600px);
    overflow-y: auto;
    padding: 12px 14px;
    background: rgba(20,20,26,0.65);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    color: #c8c8d0;
    font: 11px/1.55 -apple-system, system-ui, "PingFang SC", "Microsoft YaHei", monospace;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.08);
    pointer-events: auto;
  `;const E=document.createElement("div");E.classList.add("tb-panel-header"),E.innerHTML='<span>🌡️ 实时诊断</span><span class="tb-panel-chev" aria-hidden="true">▼</span>';const T=document.createElement("div");T.classList.add("tb-panel-body"),_.appendChild(E),_.appendChild(T),_.classList.add("tb-diag-top-right"),t.appendChild(_),g.appendChild(h),window.matchMedia("(max-width: 767px)").matches?(_.dataset.collapsed="true",h.dataset.collapsed="true"):(_.dataset.collapsed="false",h.dataset.collapsed="false");const b=window.matchMedia("(max-width: 767px)");b.addEventListener("change",()=>{_.dataset.collapsed=b.matches?"true":"false",h.dataset.collapsed=b.matches?"true":"false"}),E.style.pointerEvents="auto",y.style.pointerEvents="auto",E.addEventListener("click",H=>{H.stopPropagation(),_.dataset.collapsed=_.dataset.collapsed==="true"?"false":"true"}),y.addEventListener("click",H=>{H.stopPropagation(),h.dataset.collapsed=h.dataset.collapsed==="true"?"false":"true"});function O(){p.style.display="none"}t.addEventListener("click",H=>{!p.contains(H.target)&&H.target!==d&&O()});const S=pC(30),M=MC();let C=0;const I={emerging:{emoji:"🌱",label:"文明萌芽",color:"#88aaff"},surface:{emoji:"🏛️",label:"地表繁荣",color:"#66ffcc"},underground:{emoji:"⬇️",label:"转入地下",color:"#ffaa00"},dehydrated:{emoji:"💧🚫",label:"脱水保存",color:"#ff6688"},rehydrating:{emoji:"💧",label:"反脱水中",color:"#5fd0ff"}},k=1,D=8;let L="emerging",U=null,P=[];function W(H,K){return K?"dehydrated":H==="stable"?"surface":H==="chaotic"?"underground":L}function B(H){if(H===L)return;const K=`${L}->${H}`,ue={"emerging->surface":"🌍 文明崛起","surface->underground":"⬇️ 转入地下","underground->dehydrated":"💧🚫 脱水保存","dehydrated->rehydrating":"💧 反脱水启动","rehydrating->surface":"🏛️ 地表复苏","rehydrating->underground":"⬇️ 退回地下","underground->surface":"🏛️ 回到地表","dehydrated->surface":"🏛️ 直接复苏","dehydrated->underground":"⬇️ 反脱水回地下"},ye={"emerging->surface":"首次进入恒纪元，地表文明开始建立","surface->underground":"乱纪元降临，文明撤入地下城避难","underground->dehydrated":"极端气候逼近，全体脱水卷起封存","dehydrated->rehydrating":"极端消退，将脱水体浸入温水恢复人形","rehydrating->surface":"反脱水完成，文明重返地表","rehydrating->underground":"反脱水完成，但气候仍不稳，先回地下城","underground->surface":"恒纪元回归，重建地表家园","dehydrated->surface":"从脱水状态直接复原，文明回到地表","dehydrated->underground":"反脱水后气候仍乱，回到地下城"};P.unshift({simT:C,verb:ue[K]||`→ ${I[H].label}`,desc:ye[K]||"",from:L,to:H}),P.length>D&&P.pop(),L=H}function Z(H,K){if(L==="rehydrating"){if(C-U<k)return;B(W(H,K));return}const ue=W(H,K);ue!==L&&(L==="dehydrated"&&ue!=="dehydrated"?(U=C,B("rehydrating")):B(ue))}let q=0,te=0,V=0,Q=null,oe=null,le=0,Ae=[];const Oe=5,Ge={extreme:"极端气候交替",grazing:"恒星表面炙烤","three-suns":"三日凌空"},ie=10,xe=2,z=6,de=12;let ve=-1/0,be=-1/0,me=null,Ce=0,we=0,F=0;const R=[],X=5;function ne(H){if(me!==null&&me!==H){const K=C-Ce;R.unshift({simT:C,duration:K,from:me,to:H}),R.length>X&&R.pop(),me==="stable"&&K>we&&(we=K),me==="chaotic"&&K>F&&(F=K)}H!==me&&(me=H,Ce=C)}function fe(){let H=0;for(let K=0;K<3;K++){const ue=se(o,K);H+=1e3/(ue*ue+100)}return H}function J(H){return H<5?{label:"极寒",color:"#88aaff"}:H<30?{label:"寒",color:"#aaccff"}:H<100?{label:"适中",color:"#66ffcc"}:H<300?{label:"热",color:"#ffaa00"}:{label:"极热",color:"#ff3860"}}(function(){if(document.getElementById("threeBody-extreme-pulse"))return;const K=document.createElement("style");K.id="threeBody-extreme-pulse",K.textContent=`
      @keyframes threeBodyExtremePulse {
        0%, 100% { box-shadow: 0 0 6px rgba(255,56,96,0.5); border-color: #ff3860; }
        50%      { box-shadow: 0 0 22px rgba(255,56,96,0.9); border-color: #ff6688; }
      }
    `,document.head.appendChild(K)})();function pe(H){const K=xi[0]+xi[1]+xi[2]+xi[3];let ue=0,ye=0,je=0;for(let Je=0;Je<4;Je++)ue+=xi[Je]*H[Je*3+0],ye+=xi[Je]*H[Je*3+1],je+=xi[Je]*H[Je*3+2];ue/=K,ye/=K,je/=K;const rt=H[9]-ue,ot=H[10]-ye,qe=H[11]-je;return Math.sqrt(rt*rt+ot*ot+qe*qe)}function se(H,K){const ue=H[9]-H[K*3+0],ye=H[10]-H[K*3+1],je=H[11]-H[K*3+2];return Math.sqrt(ue*ue+ye*ye+je*je)}function he(H){let K=1/0;for(let ue=0;ue<3;ue++){const ye=se(H,ue);ye<K&&(K=ye)}return K}const Ve=180,ae=Ve*Ve;function Te(H){const K=H[9],ue=H[10],ye=H[11];let je=0;for(let rt=0;rt<3;rt++){const ot=H[rt*3+0]-K,qe=H[rt*3+1]-ue,Je=H[rt*3+2]-ye;ot*ot+qe*qe+Je*Je<ae&&je++}return je}function Le(H){H==="stable"?(d.textContent="恒纪元 · Stable Era",d.style.background="rgba(102, 255, 204, 0.85)",d.style.color="#0b3320",d.style.cursor="default",d.title="轨道规则 · 引力平衡"):H==="chaotic"?(d.textContent="乱纪元 · 点此分析原因",d.style.background="rgba(255, 68, 102, 0.85)",d.style.color="#33000b",d.style.cursor="pointer",d.title="点击查看气候剧变原因"):(d.textContent="测量中…",d.style.background="rgba(180,180,180,0.6)",d.style.color="#222",d.style.cursor="default",d.title="")}function Be(){const H=S.getStats();if(!H)return;const K=Te(o),ue=he(o),ye=pe(o),je=K===0&&ye>600,rt=K>=2,ot=K===1&&ue<25,qe=K===1&&ue>=25,Je=[],Dt=C-ve<=ie,un=C-be<=ie;rt&&je||rt&&un||je&&Dt||Dt&&un&&!rt&&!je?Je.push({title:"极端气候交替",emoji:"⚡",desc:`炼狱级高温与永冻寒冰在 ${ie} 仿真秒内同时出现 — 三颗恒星的引力共振把行星来回甩：刚被多日炙烤，瞬间又被甩到系统外缘冻僵。任何文明都无法存活。`}):rt?Je.push({title:"多日凌空 · 炼狱级高温",emoji:"🔥🔥🔥",desc:`${K} 颗恒星同时在 ${Ve} 单位内 — 多重引力叠加 + 多源辐射同时照射，行星表面不存在任何阴影，温度远超临界点。`}):ot?Je.push({title:"恒星表面炙烤",emoji:"🔥",desc:`一颗恒星距行星仅 ${ue.toFixed(0)} 单位（接近恒星半径 8），恒星辐射直接汽化地表。其他恒星远在系统外缘，无法缓解。`}):qe?Je.push({title:"单星近飞 · 高温",emoji:"☀️",desc:`一颗恒星距行星 ${ue.toFixed(0)} 单位，温度显著升高但仍可生存（类似近日点）。其他恒星远在系统外缘，单源加热。`}):je?Je.push({title:"永冻寒冰纪元",emoji:"❄️",desc:`所有恒星都在 ${Ve} 单位外，行星距系统质心 ${ye.toFixed(0)} 单位，远离所有热源。三体文明被迫转入地下深处的永久庇护所。`}):Je.push({title:"引力扰动",emoji:"⚠️",desc:`行星轨道不规则：当前距质心 ${ye.toFixed(0)} 单位,远点/近点比 ${(H.maxDist/Math.max(H.minDist,1)).toFixed(2)}。温度尚可但引力环境不稳定。`});const At=xC(o,xi);for(const Ut of At)Je.push(Ut);const $t=M.getActive();for(const Ut of $t)Je.push(Ut);const St=Je.map(Ut=>`
      <div style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08)">
        <div style="font-weight:600;color:#ffca28;font-size:12px;letter-spacing:0.04em">${Ut.emoji} ${Ut.title}</div>
        <div style="margin-top:3px;font-size:11px;opacity:0.88;line-height:1.55">${Ut.desc}</div>
      </div>
    `).join("");p.innerHTML=`
      <div style="font-weight:600;color:#ff5b7c;margin-bottom:4px;font-size:13px">乱纪元 · 场景诊断</div>
      <div style="font-size:10px;opacity:0.5;margin-bottom:6px">检测到 ${Je.length} 个并发事件 · 加热范围内 ${K}/3 颗恒星</div>
      ${St}
      <div style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08);font-size:11px;opacity:0.7;line-height:1.6">
        <div>当前近恒星: <span style="color:#ffca28;font-family:monospace">${ue.toFixed(1)} 单位</span></div>
        <div>当前距质心: <span style="color:#42a5f5;font-family:monospace">${ye.toFixed(1)} 单位</span></div>
        <div>窗口轨道近点: <span style="color:#66bb6a;font-family:monospace">${H.minDist.toFixed(1)} 单位</span></div>
      </div>
      <div style="margin-top:8px;text-align:right;font-size:11px;opacity:0.5">点击其他位置关闭</div>
    `,p.style.display="block"}d.addEventListener("click",()=>{d.style.cursor==="pointer"&&(p.style.display==="block"?O():Be())});function De(H){const K=C-te;V+=K,q++,te=C,le=C+de,Q=null,oe=null,Ae.unshift({simT:C,reason:H,civDuration:K,deathNum:q}),Ae.length>Oe&&Ae.pop();const ue=Ge[H]||"未知";v.innerHTML=`
      <div>第 ${q} 次文明消亡</div>
      <div style="font-size:18px;font-weight:600;opacity:0.92;margin-top:8px;letter-spacing:0.04em">${ue}</div>
    `,m.style.background="rgba(255, 0, 30, 0.30)",v.style.opacity="1",v.style.transform="scale(1)",setTimeout(()=>{m.style.background="rgba(255, 0, 30, 0)",v.style.opacity="0",v.style.transform="scale(0.85)"},1800)}function Ye(H,K){const ue=(C-te).toFixed(0),ye=I[L]||I.emerging,je=q===0?"从未消亡":`已消亡 ${q} 次`,rt=V>0?V.toFixed(0):"0";let ot,qe,Je,Dt,un,dn,At,$t;K?(ot="极端气候交替",qe="#ff3860",Je="rgba(255,56,96,0.18)",Dt="#ff3860",un="1.5px",dn="animation: threeBodyExtremePulse 0.7s ease-in-out infinite;",At="#ff6688",$t="#ff3860"):H==="chaotic"?(ot="乱纪元",qe="#ffaa00",Je="rgba(255,170,0,0.12)",Dt="rgba(255,170,0,0.45)",un="1px",dn="",At="#ffd54f",$t="#ff5b7c"):H==="stable"?(ot="恒纪元",qe="#66ffcc",Je="rgba(102,255,204,0.08)",Dt="rgba(102,255,204,0.30)",un="1px",dn="",At="#66ffcc",$t="#ff5b7c"):(ot="测量中…",qe="#888",Je="rgba(180,180,180,0.08)",Dt="rgba(255,255,255,0.10)",un="1px",dn="",At="#aaa",$t="#ff5b7c"),h.style.background=Je,h.style.border=`${un} solid ${Dt}`,y.style.color=$t,dn?h.style.animation=dn.replace(/^animation:\s*/,""):h.style.animation="",x.innerHTML=`
      <div style="display:flex;justify-content:space-between;gap:12px"><span style="opacity:0.7">状态:</span><span style="font-weight:600;color:${qe}">${ot}</span></div>
      <div style="display:flex;justify-content:space-between;gap:12px;margin-top:2px"><span style="opacity:0.7">行动:</span><span style="font-weight:600;color:${ye.color}">${ye.emoji} ${ye.label}</span></div>
      <div style="display:flex;justify-content:space-between;gap:12px;margin-top:2px"><span style="opacity:0.7">存续:</span><span style="font-family:monospace;color:${At}">${ue} 纪元</span></div>
      <div style="display:flex;justify-content:space-between;gap:12px;margin-top:2px"><span style="opacity:0.7">轮回:</span><span style="font-family:monospace;color:${q>0?"#ff6688":"#888"}">${je}</span></div>
      <div style="display:flex;justify-content:space-between;gap:12px;margin-top:2px"><span style="opacity:0.7">总纪元:</span><span style="font-family:monospace;color:${V>0?"#ffd54f":"#888"}">${rt} 纪元</span></div>
      <div style="display:flex;justify-content:space-between;gap:12px;margin-top:2px"><span style="opacity:0.7">最长恒纪元:</span><span style="font-family:monospace;color:${we>0?"#66ffcc":"#888"}">${we>0?we.toFixed(1)+" 纪元":"尚未出现"}</span></div>
      <div style="display:flex;justify-content:space-between;gap:12px;margin-top:2px"><span style="opacity:0.7">最长乱纪元:</span><span style="font-family:monospace;color:${F>0?"#ffaa00":"#888"}">${F>0?F.toFixed(1)+" 纪元":"尚未出现"}</span></div>
    `}function Ze(H,K){const ue=fe(),ye=J(ue),je=he(o),rt=pe(o),ot=I[L]||I.emerging,qe={stable:"恒纪元",chaotic:"乱纪元",extreme:"极端",warmup:"测量中…"},Je=K?"极端":H?qe[H]:"测量中…",Dt=K?"#ff3860":H==="chaotic"?"#ffaa00":H==="stable"?"#66ffcc":"#888",un=me!==null?(C-Ce).toFixed(1):"0.0";E.style.color=Dt;const dn=R.map(St=>{const Ut=qe[St.from]||St.from,Qn=qe[St.to]||St.to;return`<div style="opacity:0.85"><span style="color:#888">T-${(C-St.simT).toFixed(1)}</span>  <span style="color:#aaccff">${Ut}</span> → <span style="color:#ff6688">${Qn}</span>  <span style="opacity:0.5;font-size:10px">(${St.duration.toFixed(1)} 纪元)</span></div>`}).join(""),At=Ae.map(St=>{const Ut=Ge[St.reason]||"未知",Qn=St.reason==="extreme"?"#ff3860":"#ffaa00";return`
        <div style="margin-top:5px">
          <div><span style="color:#888">T-${(C-St.simT).toFixed(1)}</span>  <span style="color:#ff6688">第 ${St.deathNum} 次</span> · <span style="color:${Qn};font-weight:600">${Ut}</span></div>
          <div style="opacity:0.6;font-size:10px;padding-left:10px">存续 ${St.civDuration.toFixed(1)} 纪元</div>
        </div>
      `}).join(""),$t=P.map(St=>`
        <div style="margin-top:5px">
          <div><span style="color:#888">T-${(C-St.simT).toFixed(1)}</span>  <span style="font-weight:600">${St.verb}</span></div>
          ${St.desc?`<div style="opacity:0.6;font-size:10px;padding-left:10px">${St.desc}</div>`:""}
        </div>
      `).join("");T.innerHTML=`
      <div style="display:flex;justify-content:space-between;gap:8px"><span style="opacity:0.7">纪元:</span><span style="color:${Dt};font-weight:600">${Je}</span></div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:2px"><span style="opacity:0.7">行动:</span><span style="font-weight:600;color:${ot.color}">${ot.emoji} ${ot.label}</span></div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:2px"><span style="opacity:0.7">温度指数:</span><span style="font-family:monospace;color:${ye.color}">${ue.toFixed(1)} (${ye.label})</span></div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:2px"><span style="opacity:0.7">近恒星:</span><span style="font-family:monospace;color:#ffca28">${je.toFixed(1)} 单位</span></div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:2px"><span style="opacity:0.7">质心距离:</span><span style="font-family:monospace;color:#42a5f5">${rt.toFixed(0)} 单位</span></div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:2px"><span style="opacity:0.7">已持续:</span><span style="font-family:monospace;color:#aaa">${un} 纪元</span></div>
      ${dn.length>0?`
        <div style="margin-top:8px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.10);font-weight:600;color:#5fd0ff;font-size:11px">📊 纪元历程</div>
        ${dn}
      `:""}
      ${$t.length>0?`
        <div style="margin-top:8px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.10);font-weight:600;color:#5fd0ff;font-size:11px">🏛️ 文明大事记</div>
        ${$t}
      `:""}
      ${At.length>0?`
        <div style="margin-top:8px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.10);font-weight:600;color:#5fd0ff;font-size:11px">💀 文明消亡记录</div>
        ${At}
      `:""}
    `}function ut(){return[[o[0],o[1],o[2]],[o[3],o[4],o[5]],[o[6],o[7],o[8]],[o[9],o[10],o[11]]]}let j;const Ie=H=>{const K=(H-l)/1e3;if(l=H,s){for(a+=K*c,a=Math.min(a,.5);a>0;){if(YA(o,u,f),C+=f,KA(o)){o=ua(i),C=0,S.reset(),M.reset(),n.reset(),a=0,q=0,te=0,V=0,Q=null,oe=null,le=0,ve=-1/0,be=-1/0,Ae.length=0,R.length=0,me=null,Ce=0,we=0,F=0,L="emerging",P.length=0,U=null;break}const Ut=ut();n.pushTrails(Ut),n.setBodies(Ut),a-=f}const ue=S.classify(pe(o),he(o),Te(o),C);M.update(o,C),Le(ue),S.getStats();const ye=Te(o),je=pe(o),rt=he(o),ot=ye>=2,qe=ye===0&&je>600,Je=ye===1&&rt<25,Dt=ye===3;ot&&(ve=C),qe&&(be=C);const un=C-ve<=ie,dn=C-be<=ie,At=un&&dn,$t=C<le;At&&!$t?Q===null?Q=C:C-Q>xe&&De("extreme"):Q=null,Je&&!$t?oe===null?oe=C:C-oe>z&&De("grazing"):oe=null,Dt&&!$t&&De("three-suns");const St=At?"extreme":ue;ne(St),Z(ue,At),Ye(St,At),Ze(St,At)}else n.setBodies(ut()),Le("warmup"),Z(null,!1),Ye("warmup",!1),Ze("warmup",!1);n.render(),j=requestAnimationFrame(Ie)};return j=requestAnimationFrame(Ie),{update(H){u=Ot(Ot({},u),H)},setSpeed(H){c=H},setZoom(H){n.setZoom(H)},setStarSize(H,K){n.setStarSize(H,K)},setShowBodyNames(H){n.setShowBodyNames(H)},setChaos(H){i=H,s||(o=ua(i),C=0,S.reset(),M.reset(),n.reset())},setPlanetMode(H){r=H,u.planetMass=H==="star"?5:.001,u.planetMode=H},isStarted(){return s},toggleStart(){return s?(o=ua(i),C=0,S.reset(),M.reset(),n.reset(),s=!1,q=0,te=0,V=0,Q=null,oe=null,le=0,ve=-1/0,be=-1/0,Ae.length=0,R.length=0,me=null,Ce=0,we=0,F=0,L="emerging",P.length=0,U=null):s=!0,s},pause(){s=!1},resume(){s=!0,l=performance.now()},reset(){o=ua(i),C=0,S.reset(),M.reset(),n.reset(),s=!1,q=0,te=0,V=0,Q=null,oe=null,le=0,ve=-1/0,be=-1/0,Ae.length=0,R.length=0,me=null,Ce=0,we=0,F=0,L="emerging",P.length=0,U=null},dispose(){cancelAnimationFrame(j),n.dispose(),t.contains(d)&&t.removeChild(d),t.contains(p)&&t.removeChild(p),t.contains(m)&&t.removeChild(m),t.contains(g)&&t.removeChild(g)}}}const bC=Object.freeze(Object.defineProperty({__proto__:null,createThreeBody:wC},Symbol.toStringTag,{value:"Module"})),_e=512,ce=256;function ll(t,e,n,i){let r=0,o=1,s=n;for(let a=0;a<2;a++)r+=o*Math.sin(t*Math.PI*2*s+i+a*1.3),o*=.5,s*=2.3;return r*e}function Gi(t){const e=new Bn(t);return e.colorSpace=Xt,e.anisotropy=4,e.minFilter=mM,e.magFilter=Wt,e}function EC(){const t=document.createElement("canvas");t.width=_e,t.height=ce;const e=t.getContext("2d");e.fillStyle="#f5b840",e.fillRect(0,0,_e,ce);for(let o=0;o<1500;o++){const s=(o*73+11)%_e,a=ce*(o*47%100/100),l=2+o%3,c=e.createRadialGradient(s,a,0,s,a,l);c.addColorStop(0,"rgba(255, 235, 160, 0.55)"),c.addColorStop(.6,"rgba(245, 200, 100, 0.3)"),c.addColorStop(1,"rgba(200, 130, 50, 0)"),e.fillStyle=c,e.beginPath(),e.arc(s,a,l,0,Math.PI*2),e.fill()}for(let o=0;o<800;o++){const s=(o*89+33)%_e,a=ce*(o*59%100/100),l=1+o%3*.5,c=e.createRadialGradient(s,a,0,s,a,l);c.addColorStop(0,"rgba(140, 80, 30, 0.35)"),c.addColorStop(1,"rgba(140, 80, 30, 0)"),e.fillStyle=c,e.beginPath(),e.arc(s,a,l,0,Math.PI*2),e.fill()}for(let o=0;o<8;o++){const s=_e*(.1+o*.12),a=ce*(.2+o*.07%.65),l=25+o*5%15,c=e.createRadialGradient(s,a,0,s,a,l);c.addColorStop(0,"rgba(255, 250, 200, 0.6)"),c.addColorStop(.5,"rgba(255, 220, 130, 0.3)"),c.addColorStop(1,"rgba(255, 220, 130, 0)"),e.fillStyle=c,e.beginPath(),e.arc(s,a,l,0,Math.PI*2),e.fill()}function n(o,s,a){const l=e.createRadialGradient(o,s,0,o,s,a*2.2);l.addColorStop(0,"rgba(80, 40, 10, 0.85)"),l.addColorStop(.5,"rgba(150, 90, 40, 0.5)"),l.addColorStop(1,"rgba(180, 120, 60, 0)"),e.fillStyle=l,e.beginPath(),e.arc(o,s,a*2.2,0,Math.PI*2),e.fill();const c=e.createRadialGradient(o,s,0,o,s,a);c.addColorStop(0,"rgba(40, 20, 5, 0.95)"),c.addColorStop(.8,"rgba(60, 30, 10, 0.9)"),c.addColorStop(1,"rgba(60, 30, 10, 0)"),e.fillStyle=c,e.beginPath(),e.arc(o,s,a,0,Math.PI*2),e.fill()}n(_e*.25,ce*.45,9),n(_e*.3,ce*.48,7),n(_e*.65,ce*.35,11),n(_e*.7,ce*.38,6),n(_e*.5,ce*.7,5);const i=e.createLinearGradient(0,0,0,ce*.18);i.addColorStop(0,"rgba(120, 70, 20, 0.35)"),i.addColorStop(1,"rgba(120, 70, 20, 0)"),e.fillStyle=i,e.fillRect(0,0,_e,ce*.18);const r=e.createLinearGradient(0,ce*.82,0,ce);return r.addColorStop(0,"rgba(120, 70, 20, 0)"),r.addColorStop(1,"rgba(120, 70, 20, 0.35)"),e.fillStyle=r,e.fillRect(0,ce*.82,_e,ce*.18),Gi(t)}function TC(){const t=document.createElement("canvas");t.width=_e,t.height=ce;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,ce);n.addColorStop(0,"#7e6e60"),n.addColorStop(.5,"#a89484"),n.addColorStop(1,"#7e6e60"),e.fillStyle=n,e.fillRect(0,0,_e,ce);for(let a=0;a<8;a++){const l=(a*87+30)%_e,c=ce*(.15+a*.11%.7),u=25+a*13%40,f=e.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"rgba(60, 45, 35, 0.55)"),f.addColorStop(1,"rgba(60, 45, 35, 0)"),e.fillStyle=f,e.beginPath(),e.arc(l,c,u,0,Math.PI*2),e.fill()}const i=_e*.55,r=ce*.42;e.strokeStyle="rgba(220, 200, 175, 0.75)",e.lineWidth=3,e.beginPath(),e.ellipse(i,r,65,55,0,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(180, 160, 135, 0.55)",e.lineWidth=1.5,e.beginPath(),e.ellipse(i,r,48,40,0,0,Math.PI*2),e.stroke();const o=e.createRadialGradient(i,r,0,i,r,45);o.addColorStop(0,"rgba(50, 40, 32, 0.5)"),o.addColorStop(1,"rgba(50, 40, 32, 0)"),e.fillStyle=o,e.beginPath(),e.ellipse(i,r,45,38,0,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(60, 45, 35, 0.4)",e.lineWidth=1.2;for(let a=0;a<5;a++){const l=_e*(.1+a*.18),c=ce*(.2+a*.13);e.beginPath(),e.moveTo(l,c),e.quadraticCurveTo(l+60,c-8,l+120,c+4),e.stroke()}for(let a=0;a<140;a++){const l=(a*53+17)%_e,c=ce*(a*37%100/100),u=1+a%4,f=e.createRadialGradient(l-u*.3,c-u*.3,0,l,c,u);f.addColorStop(0,"rgba(40, 30, 25, 0.7)"),f.addColorStop(.7,"rgba(40, 30, 25, 0.3)"),f.addColorStop(1,"rgba(40, 30, 25, 0)"),e.fillStyle=f,e.beginPath(),e.arc(l,c,u,0,Math.PI*2),e.fill()}const s=[{x:.15,y:.35,r:11},{x:.32,y:.55,r:9},{x:.72,y:.25,r:12},{x:.85,y:.68,r:10},{x:.42,y:.72,r:8}];for(const a of s){const l=a.x*_e,c=a.y*ce;e.strokeStyle="rgba(210, 190, 165, 0.6)",e.lineWidth=1.2,e.beginPath(),e.arc(l,c,a.r,0,Math.PI*2),e.stroke();const u=e.createRadialGradient(l,c,0,l,c,a.r);u.addColorStop(0,"rgba(45, 35, 28, 0.7)"),u.addColorStop(1,"rgba(45, 35, 28, 0)"),e.fillStyle=u,e.beginPath(),e.arc(l,c,a.r,0,Math.PI*2),e.fill(),e.fillStyle="rgba(220, 200, 175, 0.5)",e.beginPath(),e.arc(l,c,a.r*.2,0,Math.PI*2),e.fill()}return Gi(t)}function AC(){const t=document.createElement("canvas");t.width=_e,t.height=ce;const e=t.getContext("2d");e.fillStyle="#e8c170",e.fillRect(0,0,_e,ce);const n=[{y:.1,half:.07,color:"rgba(220, 175, 95, 0.85)"},{y:.25,half:.09,color:"rgba(245, 215, 140, 0.75)"},{y:.42,half:.1,color:"rgba(215, 165, 85, 0.85)"},{y:.58,half:.1,color:"rgba(240, 200, 115, 0.80)"},{y:.75,half:.09,color:"rgba(225, 180, 100, 0.85)"},{y:.9,half:.07,color:"rgba(235, 195, 115, 0.75)"}];for(const s of n){const c=s.y*10;for(let u=0;u<_e;u+=1){const f=u/_e,d=ll(f,.025,1.6,c),p=(s.y-s.half+d)*ce,m=(s.y+s.half+d)*ce,v=e.createLinearGradient(0,p,0,m);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(.2,s.color),v.addColorStop(.8,s.color),v.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=v,e.fillRect(u,p,1,m-p)}}for(let s=0;s<20;s++){const a=(s*71+23)%_e,l=ce*(.1+s*.09%.85),c=30+s*13%40,u=e.createRadialGradient(a,l,0,a,l,c);u.addColorStop(0,"rgba(255, 240, 190, 0.18)"),u.addColorStop(1,"rgba(255, 240, 190, 0)"),e.fillStyle=u,e.beginPath(),e.arc(a,l,c,0,Math.PI*2),e.fill()}const i=_e*.5,r=ce*.5;e.strokeStyle="rgba(255, 245, 200, 0.55)",e.lineWidth=5,e.lineCap="round";for(let s=0;s<3;s++){const a=-.8+s*.8,l=i+Math.cos(a)*100,c=r+Math.sin(a)*30;e.beginPath(),e.moveTo(i,r),e.lineTo(l,c),e.stroke()}const o=e.createRadialGradient(i,r,0,i,r,18);o.addColorStop(0,"rgba(255, 245, 200, 0.7)"),o.addColorStop(1,"rgba(255, 245, 200, 0)"),e.fillStyle=o,e.beginPath(),e.arc(i,r,18,0,Math.PI*2),e.fill();for(const s of[ce*.08,ce*.92]){const a=e.createRadialGradient(_e*.5,s,0,_e*.5,s,50);a.addColorStop(0,"rgba(255, 230, 170, 0.5)"),a.addColorStop(1,"rgba(255, 230, 170, 0)"),e.fillStyle=a,e.beginPath(),e.arc(_e*.5,s,50,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255, 245, 210, 0.75)",e.beginPath(),e.arc(_e*.5-6,s,8,0,Math.PI*2),e.arc(_e*.5+6,s,8,0,Math.PI*2),e.fill()}return Gi(t)}function CC(){const t=document.createElement("canvas");t.width=_e,t.height=ce;const e=t.getContext("2d");e.fillStyle="#163663",e.fillRect(0,0,_e,ce);for(let l=0;l<40;l++){const c=(l*67+19)%_e,u=ce*(l*41%100/100),f=18+l*7%30,d=e.createRadialGradient(c,u,0,c,u,f);d.addColorStop(0,"rgba(40, 90, 150, 0.5)"),d.addColorStop(1,"rgba(40, 90, 150, 0)"),e.fillStyle=d,e.beginPath(),e.arc(c,u,f,0,Math.PI*2),e.fill()}const n=[{cx:.18,cy:.4,rx:38,ry:28,hue:"#3d6a30"},{cx:.22,cy:.28,rx:32,ry:18,hue:"#4a7a40"},{cx:.14,cy:.5,rx:22,ry:18,hue:"#3a6a30"},{cx:.22,cy:.62,rx:12,ry:18,hue:"#456c34"},{cx:.26,cy:.78,rx:22,ry:35,hue:"#3a6a2a"},{cx:.3,cy:.92,rx:14,ry:12,hue:"#5a8a4a"},{cx:.5,cy:.65,rx:32,ry:45,hue:"#8a6a30"},{cx:.48,cy:.8,rx:22,ry:22,hue:"#3d6a30"},{cx:.52,cy:.5,rx:24,ry:14,hue:"#8a6a30"},{cx:.58,cy:.35,rx:70,ry:28,hue:"#4a7a40"},{cx:.65,cy:.22,rx:35,ry:14,hue:"#456c34"},{cx:.75,cy:.45,rx:25,ry:22,hue:"#5a8a4a"},{cx:.78,cy:.58,rx:22,ry:10,hue:"#3d6a30"},{cx:.83,cy:.72,rx:28,ry:18,hue:"#a07a3a"},{cx:.5,cy:.97,rx:80,ry:12,hue:"#dde4ec"}];for(const l of n){const c=l.cx*_e,u=l.cy*ce,f=e.createRadialGradient(c,u,0,c,u,Math.max(l.rx,l.ry));f.addColorStop(0,l.hue),f.addColorStop(.6,l.hue),f.addColorStop(1,l.hue+"00"),e.fillStyle=f,e.beginPath(),e.ellipse(c,u,l.rx,l.ry,0,0,Math.PI*2),e.fill();for(let d=0;d<3;d++){const p=d*17%20-10,m=d*23%20-10,v=e.createRadialGradient(c+p,u+m,0,c+p,u+m,l.rx*.4);v.addColorStop(0,"rgba(60, 40, 25, 0.45)"),v.addColorStop(1,"rgba(60, 40, 25, 0)"),e.fillStyle=v,e.beginPath(),e.ellipse(c+p,u+m,l.rx*.3,l.ry*.3,0,0,Math.PI*2),e.fill()}}const i=e.createRadialGradient(_e*.5,ce*.55,0,_e*.5,ce*.55,30);i.addColorStop(0,"rgba(180, 140, 80, 0.55)"),i.addColorStop(1,"rgba(180, 140, 80, 0)"),e.fillStyle=i,e.beginPath(),e.ellipse(_e*.5,ce*.55,30,18,0,0,Math.PI*2),e.fill();const r=e.createLinearGradient(0,0,0,ce*.14);r.addColorStop(0,"rgba(255, 255, 255, 0.95)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=r,e.fillRect(0,0,_e,ce*.14);const o=e.createLinearGradient(0,ce*.86,0,ce);o.addColorStop(0,"rgba(255, 255, 255, 0.5)"),o.addColorStop(1,"rgba(255, 255, 255, 0.95)"),e.fillStyle=o,e.fillRect(0,ce*.86,_e,ce*.14);for(let l=0;l<35;l++){const c=(l*73+11)%_e,u=ce*(.08+l*17%100/100*.85),f=12+l%4*6,d=4+l%3*2;e.fillStyle=`rgba(255, 255, 255, ${.18+l%4*.06})`,e.beginPath(),e.ellipse(c,u,f,d,0,0,Math.PI*2),e.fill()}const s=_e*.38,a=ce*.62;e.strokeStyle="rgba(255, 255, 255, 0.5)",e.lineWidth=1.5;for(let l=0;l<4;l++){const c=8+l*4;e.beginPath(),e.arc(s,a,c,l*.4,l*.4+Math.PI*1.4),e.stroke()}return e.fillStyle="rgba(200, 220, 240, 0.7)",e.beginPath(),e.arc(s,a,4,0,Math.PI*2),e.fill(),Gi(t)}function RC(){const t=document.createElement("canvas");t.width=_e,t.height=ce;const e=t.getContext("2d");e.fillStyle="#c1440e",e.fillRect(0,0,_e,ce);for(let l=0;l<30;l++){const c=(l*83+11)%_e,u=ce*(.2+l*.07%.6),f=15+l*5%25,d=e.createRadialGradient(c,u,0,c,u,f);d.addColorStop(0,"rgba(90, 35, 15, 0.55)"),d.addColorStop(1,"rgba(90, 35, 15, 0)"),e.fillStyle=d,e.beginPath(),e.arc(c,u,f,0,Math.PI*2),e.fill()}for(let l=0;l<25;l++){const c=(l*61+33)%_e,u=ce*(.2+l*.09%.6),f=12+l*7%20,d=e.createRadialGradient(c,u,0,c,u,f);d.addColorStop(0,"rgba(220, 130, 70, 0.45)"),d.addColorStop(1,"rgba(220, 130, 70, 0)"),e.fillStyle=d,e.beginPath(),e.arc(c,u,f,0,Math.PI*2),e.fill()}const n=_e*.4,i=ce*.55;e.fillStyle="rgba(60, 25, 10, 0.85)",e.beginPath(),e.moveTo(n-22,i+18),e.lineTo(n+8,i-22),e.lineTo(n+22,i+12),e.closePath(),e.fill();const r=e.createRadialGradient(_e*.42,ce*.32,0,_e*.42,ce*.32,50);r.addColorStop(0,"rgba(80, 30, 15, 0.7)"),r.addColorStop(1,"rgba(80, 30, 15, 0)"),e.fillStyle=r,e.beginPath(),e.ellipse(_e*.42,ce*.32,50,30,0,0,Math.PI*2),e.fill(),rc(e,_e*.62,ce*.42,18),rc(e,_e*.58,ce*.46,10),rc(e,_e*.54,ce*.5,9),rc(e,_e*.5,ce*.52,8),e.strokeStyle="rgba(45, 20, 8, 0.75)",e.lineWidth=5,e.lineCap="round",e.beginPath(),e.moveTo(_e*.3,ce*.7),e.bezierCurveTo(_e*.38,ce*.68,_e*.5,ce*.74,_e*.65,ce*.71),e.stroke(),e.strokeStyle="rgba(45, 20, 8, 0.5)",e.lineWidth=2.5,e.beginPath(),e.moveTo(_e*.32,ce*.72),e.bezierCurveTo(_e*.42,ce*.7,_e*.52,ce*.76,_e*.62,ce*.73),e.stroke();const o=e.createLinearGradient(0,0,0,ce*.18);o.addColorStop(0,"rgba(245, 240, 230, 0.95)"),o.addColorStop(.6,"rgba(245, 240, 230, 0.5)"),o.addColorStop(1,"rgba(245, 240, 230, 0)"),e.fillStyle=o,e.fillRect(0,0,_e,ce*.18);const s=e.createLinearGradient(0,0,0,ce*.08);s.addColorStop(0,"rgba(255, 250, 245, 0.98)"),s.addColorStop(1,"rgba(255, 250, 245, 0)"),e.fillStyle=s,e.fillRect(0,0,_e,ce*.08);const a=e.createLinearGradient(0,ce*.84,0,ce);return a.addColorStop(0,"rgba(255, 250, 245, 0.6)"),a.addColorStop(1,"rgba(255, 250, 245, 0.95)"),e.fillStyle=a,e.fillRect(0,ce*.84,_e,ce*.16),Gi(t)}function rc(t,e,n,i){const r=t.createRadialGradient(e,n,0,e,n,i*1.4);r.addColorStop(0,"rgba(230, 160, 90, 0.7)"),r.addColorStop(1,"rgba(230, 160, 90, 0)"),t.fillStyle=r,t.beginPath(),t.arc(e,n,i*1.4,0,Math.PI*2),t.fill(),t.fillStyle="rgba(50, 20, 10, 0.7)",t.beginPath(),t.arc(e,n,i*.25,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255, 220, 170, 0.55)",t.beginPath(),t.arc(e,n,i*.12,0,Math.PI*2),t.fill()}function PC(){const t=document.createElement("canvas");t.width=_e,t.height=ce;const e=t.getContext("2d");e.fillStyle="#d2a679",e.fillRect(0,0,_e,ce);const n=[{y:.04,half:.03,color:"rgba(180, 140, 90, 0.75)"},{y:.12,half:.04,color:"rgba(225, 190, 130, 0.8)"},{y:.2,half:.05,color:"rgba(170, 110, 70, 0.85)"},{y:.3,half:.04,color:"rgba(230, 200, 150, 0.8)"},{y:.4,half:.05,color:"rgba(155, 95, 55, 0.85)"},{y:.5,half:.04,color:"rgba(240, 215, 165, 0.85)"},{y:.6,half:.05,color:"rgba(165, 105, 65, 0.85)"},{y:.7,half:.04,color:"rgba(220, 185, 130, 0.8)"},{y:.8,half:.05,color:"rgba(175, 120, 75, 0.85)"},{y:.9,half:.04,color:"rgba(215, 175, 120, 0.8)"},{y:.97,half:.025,color:"rgba(170, 125, 80, 0.7)"}];for(const a of n){const l=.015+a.half*.15,c=3.5+a.y*17%4,u=a.y*13.7;for(let f=0;f<_e;f+=1){const d=f/_e,p=ll(d,l,c,u),m=(a.y-a.half+p)*ce,v=(a.y+a.half+p)*ce,g=e.createLinearGradient(0,m,0,v);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(.18,a.color),g.addColorStop(.82,a.color),g.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=g,e.fillRect(f,m,1,v-m)}}for(const a of n){const l=Math.round(a.half*60);for(let c=0;c<l;c++){const u=(c*47+a.y*113)%_e,d=(a.y+(c*31%100/100-.5)*a.half*1.4)*ce,p=8+c%5*4,m=1+c%3;e.fillStyle=c%2===0?"rgba(255, 240, 210, 0.25)":"rgba(80, 50, 30, 0.3)",e.beginPath(),e.ellipse(u,d,p,m,0,0,Math.PI*2),e.fill()}}const i=_e*.25,r=ce*.62;let o=e.createRadialGradient(i,r,0,i,r,80);o.addColorStop(0,"rgba(230, 170, 110, 0.35)"),o.addColorStop(.6,"rgba(210, 140, 90, 0.2)"),o.addColorStop(1,"rgba(210, 140, 90, 0)"),e.fillStyle=o,e.beginPath(),e.ellipse(i,r,80,40,0,0,Math.PI*2),e.fill(),o=e.createRadialGradient(i,r,0,i,r,50),o.addColorStop(0,"rgba(195, 95, 65, 0.85)"),o.addColorStop(.7,"rgba(180, 80, 55, 0.75)"),o.addColorStop(1,"rgba(180, 80, 55, 0)"),e.fillStyle=o,e.beginPath(),e.ellipse(i,r,50,24,0,0,Math.PI*2),e.fill(),o=e.createRadialGradient(i,r,0,i,r,28),o.addColorStop(0,"rgba(170, 70, 45, 0.85)"),o.addColorStop(.7,"rgba(160, 60, 40, 0.6)"),o.addColorStop(1,"rgba(160, 60, 40, 0)"),e.fillStyle=o,e.beginPath(),e.ellipse(i,r,28,14,0,0,Math.PI*2),e.fill();for(let a=0;a<12;a++){const l=(a-6)*12,c=Math.sin(a*.9)*3;e.fillStyle=`rgba(190, 100, 70, ${.25+a%3*.1})`,e.beginPath(),e.ellipse(i+l,r+c,8,1.5,0,0,Math.PI*2),e.fill()}for(let a=0;a<3;a++){const l=_e*(.4+a*.22),c=ce*.18;o=e.createRadialGradient(l,c,0,l,c,16),o.addColorStop(0,"rgba(110, 60, 30, 0.7)"),o.addColorStop(1,"rgba(110, 60, 30, 0)"),e.fillStyle=o,e.beginPath(),e.ellipse(l,c,16,7,0,0,Math.PI*2),e.fill()}const s=ce*.78;for(let a=0;a<3;a++){const l=_e*(.45+a*.2);o=e.createRadialGradient(l,s,0,l,s,12),o.addColorStop(0,"rgba(255, 248, 225, 0.85)"),o.addColorStop(1,"rgba(255, 248, 225, 0)"),e.fillStyle=o,e.beginPath(),e.ellipse(l,s,12,7,0,0,Math.PI*2),e.fill()}for(let a=0;a<6;a++){const l=(a*79+53)%_e,c=.36+a%4*.08,u=ce*c;o=e.createRadialGradient(l,u,0,l,u,6),o.addColorStop(0,"rgba(200, 100, 70, 0.6)"),o.addColorStop(1,"rgba(200, 100, 70, 0)"),e.fillStyle=o,e.beginPath(),e.ellipse(l,u,6,3,0,0,Math.PI*2),e.fill()}for(let a=0;a<8;a++){const l=(a*113+7)%_e,c=ce*(.42+a*3%5*.04);o=e.createRadialGradient(l,c,0,l,c,4),o.addColorStop(0,"rgba(255, 200, 140, 0.45)"),o.addColorStop(1,"rgba(255, 200, 140, 0)"),e.fillStyle=o,e.beginPath(),e.arc(l,c,4,0,Math.PI*2),e.fill()}return Gi(t)}function LC(){const t=document.createElement("canvas");t.width=_e,t.height=ce;const e=t.getContext("2d");e.fillStyle="#e8d8a8",e.fillRect(0,0,_e,ce);const n=[{y:.08,half:.04,color:"rgba(195, 170, 120, 0.6)"},{y:.18,half:.05,color:"rgba(235, 215, 160, 0.55)"},{y:.28,half:.04,color:"rgba(180, 150, 100, 0.6)"},{y:.38,half:.06,color:"rgba(225, 200, 150, 0.6)"},{y:.48,half:.05,color:"rgba(195, 170, 120, 0.55)"},{y:.58,half:.05,color:"rgba(230, 210, 160, 0.55)"},{y:.68,half:.04,color:"rgba(185, 155, 105, 0.6)"},{y:.78,half:.05,color:"rgba(220, 195, 145, 0.55)"},{y:.88,half:.04,color:"rgba(200, 175, 125, 0.55)"}];for(const d of n){const m=4+d.y*19%3,v=d.y*11.3;for(let g=0;g<_e;g+=1){const h=g/_e,y=ll(h,.012,m,v),x=(d.y-d.half+y)*ce,_=(d.y+d.half+y)*ce,E=e.createLinearGradient(0,x,0,_);E.addColorStop(0,"rgba(0,0,0,0)"),E.addColorStop(.2,d.color),E.addColorStop(.8,d.color),E.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=E,e.fillRect(g,x,1,_-x)}}const i=_e*.5,r=ce*.06,o=32;e.fillStyle="rgba(160, 130, 80, 0.55)",e.strokeStyle="rgba(100, 75, 40, 0.7)",e.lineWidth=2,e.beginPath();for(let d=0;d<6;d++){const p=d/6*Math.PI*2-Math.PI/2,m=i+Math.cos(p)*o,v=r+Math.sin(p)*o*.55;d===0?e.moveTo(m,v):e.lineTo(m,v)}e.closePath(),e.fill(),e.stroke(),e.fillStyle="rgba(120, 90, 50, 0.4)",e.beginPath();for(let d=0;d<6;d++){const p=d/6*Math.PI*2-Math.PI/2,m=i+Math.cos(p)*o*.4,v=r+Math.sin(p)*o*.55*.4;d===0?e.moveTo(m,v):e.lineTo(m,v)}e.closePath(),e.fill();const s=_e*.5,a=ce*.94,l=e.createRadialGradient(s,a,0,s,a,14);l.addColorStop(0,"rgba(80, 55, 30, 0.7)"),l.addColorStop(1,"rgba(80, 55, 30, 0)"),e.fillStyle=l,e.beginPath(),e.arc(s,a,14,0,Math.PI*2),e.fill();const c=_e*.4,u=ce*.52,f=e.createRadialGradient(c,u,0,c,u,16);return f.addColorStop(0,"rgba(255, 248, 225, 0.7)"),f.addColorStop(1,"rgba(255, 248, 225, 0)"),e.fillStyle=f,e.beginPath(),e.ellipse(c,u,16,8,0,0,Math.PI*2),e.fill(),Gi(t)}function DC(){const t=document.createElement("canvas");t.width=_e,t.height=ce;const e=t.getContext("2d");e.fillStyle="#9be0ee",e.fillRect(0,0,_e,ce);const n=[{y:.1,half:.05,color:"rgba(140, 200, 215, 0.5)"},{y:.25,half:.06,color:"rgba(160, 220, 230, 0.45)"},{y:.4,half:.05,color:"rgba(110, 180, 200, 0.5)"},{y:.55,half:.06,color:"rgba(170, 225, 235, 0.4)"},{y:.7,half:.05,color:"rgba(120, 190, 210, 0.5)"},{y:.85,half:.04,color:"rgba(150, 210, 225, 0.45)"}];for(const f of n){const p=2.5+f.y*13%3,m=f.y*7.7;for(let v=0;v<_e;v+=1){const g=v/_e,h=ll(g,.018,p,m),y=(f.y-f.half+h)*ce,x=(f.y+f.half+h)*ce,_=e.createLinearGradient(0,y,0,x);_.addColorStop(0,"rgba(0,0,0,0)"),_.addColorStop(.2,f.color),_.addColorStop(.8,f.color),_.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=_,e.fillRect(v,y,1,x-y)}}const i=e.createLinearGradient(0,0,0,ce*.22);i.addColorStop(0,"rgba(200, 240, 245, 0.55)"),i.addColorStop(.5,"rgba(200, 240, 245, 0.4)"),i.addColorStop(1,"rgba(200, 240, 245, 0)"),e.fillStyle=i,e.fillRect(0,0,_e,ce*.22);const r=e.createLinearGradient(0,ce*.78,0,ce);r.addColorStop(0,"rgba(200, 240, 245, 0)"),r.addColorStop(.5,"rgba(200, 240, 245, 0.4)"),r.addColorStop(1,"rgba(200, 240, 245, 0.55)"),e.fillStyle=r,e.fillRect(0,ce*.78,_e,ce*.22);const o=_e*.6,s=ce*.45,a=e.createRadialGradient(o,s,0,o,s,14);a.addColorStop(0,"rgba(70, 140, 170, 0.55)"),a.addColorStop(1,"rgba(70, 140, 170, 0)"),e.fillStyle=a,e.beginPath(),e.ellipse(o,s,14,8,0,0,Math.PI*2),e.fill();const l=o+22,c=s,u=e.createRadialGradient(l,c,0,l,c,8);return u.addColorStop(0,"rgba(230, 250, 255, 0.7)"),u.addColorStop(1,"rgba(230, 250, 255, 0)"),e.fillStyle=u,e.beginPath(),e.arc(l,c,8,0,Math.PI*2),e.fill(),Gi(t)}function IC(){const t=document.createElement("canvas");t.width=_e,t.height=ce;const e=t.getContext("2d");e.fillStyle="#3b66d3",e.fillRect(0,0,_e,ce);const n=[{y:.15,half:.05,color:"rgba(40, 70, 150, 0.5)"},{y:.3,half:.05,color:"rgba(60, 90, 170, 0.45)"},{y:.45,half:.04,color:"rgba(30, 60, 140, 0.55)"},{y:.58,half:.05,color:"rgba(55, 85, 165, 0.5)"},{y:.72,half:.04,color:"rgba(35, 65, 145, 0.55)"},{y:.85,half:.05,color:"rgba(50, 80, 160, 0.5)"}];for(const d of n){const m=3.5+d.y*19%3,v=d.y*9.7;for(let g=0;g<_e;g+=1){const h=g/_e,y=ll(h,.014,m,v),x=(d.y-d.half+y)*ce,_=(d.y+d.half+y)*ce,E=e.createLinearGradient(0,x,0,_);E.addColorStop(0,"rgba(0,0,0,0)"),E.addColorStop(.2,d.color),E.addColorStop(.8,d.color),E.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=E,e.fillRect(g,x,1,_-x)}}const i=_e*.32,r=ce*.42,o=e.createRadialGradient(i,r,0,i,r,36);o.addColorStop(0,"rgba(15, 30, 80, 0.85)"),o.addColorStop(.7,"rgba(20, 40, 100, 0.6)"),o.addColorStop(1,"rgba(20, 40, 100, 0)"),e.fillStyle=o,e.beginPath(),e.ellipse(i,r,36,18,0,0,Math.PI*2),e.fill();const s=e.createRadialGradient(i+32,r-6,0,i+32,r-6,14);s.addColorStop(0,"rgba(255, 255, 255, 0.85)"),s.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=s,e.beginPath(),e.arc(i+32,r-6,14,0,Math.PI*2),e.fill();const a=e.createRadialGradient(i+28,r+8,0,i+28,r+8,10);a.addColorStop(0,"rgba(220, 230, 245, 0.7)"),a.addColorStop(1,"rgba(220, 230, 245, 0)"),e.fillStyle=a,e.beginPath(),e.arc(i+28,r+8,10,0,Math.PI*2),e.fill();const l=ce*.6;for(let d=0;d<4;d++){const p=_e*(.1+d*.25),m=e.createRadialGradient(p,l,0,p,l,8);m.addColorStop(0,"rgba(255, 250, 240, 0.75)"),m.addColorStop(1,"rgba(255, 250, 240, 0)"),e.fillStyle=m,e.beginPath(),e.ellipse(p,l,8,4,0,0,Math.PI*2),e.fill()}const c=_e*.75,u=ce*.55,f=e.createRadialGradient(c,u,0,c,u,16);return f.addColorStop(0,"rgba(20, 40, 100, 0.7)"),f.addColorStop(1,"rgba(20, 40, 100, 0)"),e.fillStyle=f,e.beginPath(),e.ellipse(c,u,16,9,0,0,Math.PI*2),e.fill(),Gi(t)}const NC={mercury:TC,venus:AC,earth:CC,mars:RC,jupiter:PC,saturn:LC,uranus:DC,neptune:IC};function UC(t){const e=NC[t];if(!e){const n=document.createElement("canvas");return n.width=_e,n.height=ce,n.getContext("2d").fillStyle="#888888",n.getContext("2d").fillRect(0,0,_e,ce),Gi(n)}return e()}function OC(){return EC()}function FC(t,e,n=1e-10){let i=t;for(let r=0;r<50;r++){const o=(i-e*Math.sin(i)-t)/(1-e*Math.cos(i));if(i-=o,Math.abs(o)<n)return i}return i}function Gf(t,e){const{a:n,e:i,period:r}=t,o=2*Math.PI*e/r,s=FC(o,i),a=Math.cos(s),l=Math.sin(s),c=n*(a-i),u=n*Math.sqrt(1-i*i)*l;return[c,0,u]}const Cr=[{id:"mercury",name:"水星",a:1.2,e:.205,period:.24,color:11575440,radius:.06,axialTiltDeg:.03,rotationPeriodDays:58.6,moons:[]},{id:"venus",name:"金星",a:1.7,e:.007,period:.62,color:15253872,radius:.1,axialTiltDeg:177.4,rotationPeriodDays:-243,moons:[]},{id:"earth",name:"地球",a:2.2,e:.017,period:1,color:7124735,radius:.11,axialTiltDeg:23.44,rotationPeriodDays:1,moons:[{name:"月球",distance:.46,periodYears:.075,radius:.025,color:11579568}]},{id:"mars",name:"火星",a:3,e:.093,period:1.88,color:16738877,radius:.08,axialTiltDeg:25.19,rotationPeriodDays:1.03,moons:[{name:"火卫一",distance:.28,periodYears:.025,radius:.012,color:6971488},{name:"火卫二",distance:.4,periodYears:.06,radius:.008,color:8419448}]},{id:"jupiter",name:"木星",a:4.6,e:.048,period:11.86,color:13805177,radius:.3,axialTiltDeg:3.13,rotationPeriodDays:.41,moons:[{name:"木卫一",distance:.8,periodYears:.025,radius:.022,color:13936720},{name:"木卫二",distance:1,periodYears:.06,radius:.02,color:14606046},{name:"木卫三",distance:1.3,periodYears:.11,radius:.026,color:10522736},{name:"木卫四",distance:1.85,periodYears:.22,radius:.022,color:7367272}]},{id:"saturn",name:"土星",a:6,e:.054,period:29.46,color:15259816,radius:.26,axialTiltDeg:26.73,rotationPeriodDays:.44,moons:[{name:"土卫六",distance:1.3,periodYears:.13,radius:.024,color:13932632}]},{id:"uranus",name:"天王星",a:7.5,e:.047,period:84,color:10215662,radius:.18,axialTiltDeg:97.77,rotationPeriodDays:-.72,moons:[{name:"天卫三",distance:.7,periodYears:.06,radius:.016,color:9478320},{name:"天卫四",distance:.92,periodYears:.11,radius:.014,color:8415318}]},{id:"neptune",name:"海王星",a:9,e:.009,period:164.8,color:5210088,radius:.17,axialTiltDeg:28.32,rotationPeriodDays:.67,moons:[{name:"海卫一",distance:.72,periodYears:.05,radius:.022,color:11569312}]}];function zC(t,e=1){return Cr.map(n=>{const[i,r,o]=Gf({a:n.a,e:n.e,period:n.period},t*e);return{id:n.id,name:n.name,color:n.color,radius:n.radius,pos:[i,r,o]}})}const kC={height:.18},BC=[{innerR:3.3,outerR:3.55,count:1100},{innerR:3.55,outerR:3.85,count:1300},{innerR:3.85,outerR:4.1,count:900},{innerR:4.1,outerR:4.3,count:800}],$g=[{weight:.75,color:5917242},{weight:.2,color:11573368},{weight:.05,color:7368816}];function HC(){const t=Math.random();let e=0;for(const n of $g)if(e+=n.weight,t<e)return n;return $g[0]}const Kd=[{name:"谷神星",radius:.06,color:10129544,orbitR:3.55,periodYears:4.6},{name:"灶神星",radius:.04,color:12626064,orbitR:3.37,periodYears:3.63},{name:"智神星",radius:.03,color:8417381,orbitR:3.65,periodYears:4.62}],oc={innerR:10,outerR:13,height:.5,count:6e3},Zd={count:5e3,innerR:60,outerR:140};function GC(t){const e=new Gs;e.background=new Ue("#0b0b10");const n=new ln(45,1,.1,500),i=new N(0,24,4),r=new N(0,0,0);n.position.copy(i);const o=sl(t,e,n,()=>{}),s=new Se(new it(.4,48,32),new tt({map:OC()}));e.add(s);const a=new t_(16777215,2,0,0);s.add(a),e.add(new Ws(4210784,.18));const l=[],c=[];Cr.forEach(D=>{const L=new Se(new an(D.a*(1-D.e)-.02,D.a*(1+D.e)+.02,96),new tt({color:D.color,side:Pt,transparent:!0,opacity:.18}));L.rotation.x=-Math.PI/2,L.visible=!1,e.add(L),l.push(L);class U extends Hi{constructor(q,te){super(),this.a=q,this.e=te}getPoint(q,te=new N){const V=q*Math.PI*2,Q=this.a*(Math.cos(V)-this.e),oe=this.a*Math.sqrt(1-this.e*this.e)*Math.sin(V);return te.set(Q,0,oe)}}const P=new U(D.a,D.e),W=new ws(P,128,.018,6,!0),B=new Se(W,new tt({color:D.color,transparent:!0,opacity:.7}));B.visible=!0,e.add(B),c.push(B)});const u=new Se(new it(11,32,24),new tt({color:3359914,wireframe:!0,transparent:!0,opacity:.1}));e.add(u);const f=new n_(20,20,4473958,2236996);f.material.opacity=.18,f.material.transparent=!0,e.add(f);const d=new yt,p=WC(BC,kC.height);d.add(p);const m=Kd.map(D=>$C(D.radius,D.color,D.name));m.forEach(D=>d.add(D)),e.add(d);const v=VC(oc.count,oc.innerR,oc.outerR,oc.height,new Ue(10205398),.05,.55);e.add(v);const g=jC(Zd.count,Zd.innerR,Zd.outerR);e.add(g);const{controls:h,setZoom:y}=al(n,o.renderer,[0,0,0]),x=new Zi(new N(0,0,-1),0),_=Cr.map(D=>{const L=new yt,U=D.axialTiltDeg*Math.PI/180;L.rotation.z=U;const P=UC(D.id),W=D.id==="jupiter"||D.id==="saturn"||D.id==="uranus"||D.id==="neptune",B=new Se(new it(D.radius,W?48:32,24),new Ft({map:P,color:16777215,roughness:W?.6:.85,metalness:0,clippingPlanes:[x]}));L.add(B);const Z=new ai(.005,.005,D.radius*2.4,6),q=new tt({color:16777215,transparent:!0,opacity:.35}),te=new Se(Z,q);if(L.add(te),D.id==="saturn"){const Q=XC(D.radius);L.add(Q)}const V=(D.moons||[]).map(Q=>{const oe=new Se(new it(Q.radius,14,10),new Ft({color:Q.color,roughness:.85,metalness:0}));return oe.userData.moonData=Q,L.add(oe),oe});return e.add(L),{wrapper:L,mesh:B,axis:te,axisGeo:Z,axisMat:q,tilt:U,periodDays:D.rotationPeriodDays,id:D.id,name:D.name,a:D.a,moons:V}}),E=Cr.map(D=>{const L=Vt(D.name,dC(D.color));return L.scale.set(1.5,.4,1),L.visible=!0,e.add(L),L});let T=!0;function w(D){T=!!D,E.forEach(L=>{L.visible=T})}o.renderer.localClippingEnabled=!0;function b(D){D===0?_.forEach(L=>{L.mesh.material.clippingPlanes=[]}):D>0?(x.set(new N(0,0,-1),D),_.forEach(L=>{L.mesh.material.clippingPlanes=[x]})):(x.set(new N(0,0,1),-D),_.forEach(L=>{L.mesh.material.clippingPlanes=[x]}))}function O(D){if(D!=="tube"&&D!=="band"&&D!=="none")return;const L=D==="band",U=D==="tube";l.forEach(P=>{P.visible=L}),c.forEach(P=>{P.visible=U})}const S=KC(n,h,i,r,()=>M);let M=Cr.map(D=>[D.a,0,0]),C=!1;function I(D,L=0){M=D.map(P=>P.pos);const U=L*5;for(let P=0;P<Cr.length;P++){const W=D[P].pos,B=_[P];B.wrapper.position.set(W[0],W[1],W[2]),B.mesh.rotation.y=U*2*Math.PI/B.periodDays,E[P].position.set(W[0],W[1]+B.radius+.16,W[2]);for(let Z=0;Z<B.moons.length;Z++){const q=B.moons[Z],te=q.userData.moonData,[V,Q,oe]=Gf({a:te.distance,e:0,period:te.periodYears},L);q.position.set(V,Q,oe)}}s.rotation.y+=.005,d.rotation.y+=6e-4;for(let P=0;P<Kd.length;P++){const W=Kd[P],[B,,Z]=Gf({a:W.orbitR,e:0,period:W.periodYears},L);m[P].position.set(B,0,Z)}v.rotation.y+=3e-4,C&&(h.autoRotate=!0),h.update(),S.update(1/60),o.renderer.render(e,n)}function k(){o.dispose(),_.forEach(D=>{D.mesh.geometry.dispose(),D.mesh.material.dispose(),D.axisGeo.dispose(),D.axisMat.dispose(),qC(D.wrapper)}),s.geometry.dispose(),s.material.dispose(),l.forEach(D=>{D.geometry.dispose(),D.material.dispose()}),c.forEach(D=>{D.geometry.dispose(),D.material.dispose()}),u.geometry.dispose(),u.material.dispose(),f.geometry.dispose(),f.material.dispose(),p.geometry.dispose(),p.material.dispose(),m.forEach(D=>{D.geometry.dispose(),D.material.dispose()}),v.geometry.dispose(),v.material.dispose(),g.geometry.dispose(),g.material.dispose(),h.dispose()}return{render:I,setCutDepth:b,setZoom:y,setOrbitMode:O,setShowPlanetNames:w,flyTo:D=>S.flyTo(D),setAutoRotate:D=>{C=D,h.autoRotate=D},dispose:k}}function VC(t,e,n,i,r,o,s){const a=new Float32Array(t*3),l=new Float32Array(t*3),c=new Float32Array(t);for(let d=0;d<t;d++){const p=Math.sqrt(e*e+Math.random()*(n*n-e*e)),m=Math.random()*Math.PI*2,v=(Math.random()-.5)*i;a[d*3]=p*Math.cos(m),a[d*3+1]=v,a[d*3+2]=p*Math.sin(m),c[d]=o*(.6+Math.random()*.8);const g=.85+Math.random()*.3;l[d*3]=r.r*g,l[d*3+1]=r.g*g,l[d*3+2]=r.b*g}const u=new lt;u.setAttribute("position",new ht(a,3)),u.setAttribute("color",new ht(l,3)),u.setAttribute("size",new ht(c,1));const f=new si({size:o,vertexColors:!0,transparent:!0,opacity:s,blending:dt,depthWrite:!1,sizeAttenuation:!0});return new wi(u,f)}function WC(t,e){const n=t.reduce((l,c)=>l+c.count,0),i=new Float32Array(n*3),r=new Float32Array(n*3);let o=0;for(const l of t)for(let c=0;c<l.count;c++){const u=l.innerR+Math.random()*(l.outerR-l.innerR),f=Math.random()*Math.PI*2,d=(Math.random()-.5)*e;i[o*3+0]=u*Math.cos(f),i[o*3+1]=d,i[o*3+2]=u*Math.sin(f);const p=HC(),m=new Ue(p.color),v=.78+Math.random()*.4;r[o*3+0]=m.r*v,r[o*3+1]=m.g*v,r[o*3+2]=m.b*v,o++}const s=new lt;s.setAttribute("position",new ht(i,3)),s.setAttribute("color",new ht(r,3));const a=new si({size:.045,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,sizeAttenuation:!0});return new wi(s,a)}function $C(t,e,n){const i=new Se(new it(t,16,12),new Ft({color:e,roughness:.9,metalness:.05}));return i.userData.asteroidName=n,i}function jC(t,e,n){const i=new Float32Array(t*3),r=new Float32Array(t*3);for(let a=0;a<t;a++){const l=e+Math.random()*(n-e),c=Math.random()*Math.PI*2,u=Math.acos(2*Math.random()-1);i[a*3]=l*Math.sin(u)*Math.cos(c),i[a*3+1]=l*Math.sin(u)*Math.sin(c),i[a*3+2]=l*Math.cos(u);const f=Math.random(),d=.5+Math.random()*.5;f<.85?(r[a*3]=d,r[a*3+1]=d,r[a*3+2]=d):f<.93?(r[a*3]=d*.7,r[a*3+1]=d*.85,r[a*3+2]=d):(r[a*3]=d,r[a*3+1]=d*.8,r[a*3+2]=d*.6)}const o=new lt;o.setAttribute("position",new ht(i,3)),o.setAttribute("color",new ht(r,3));const s=new si({size:.25,vertexColors:!0,transparent:!0,opacity:.85,sizeAttenuation:!0,depthWrite:!1});return new wi(o,s)}function XC(t){const e=new yt,n=[{inner:1.3,outer:1.5,color:13219988,opacity:.55},{inner:1.55,outer:1.95,color:14534810,opacity:.8},{inner:2,outer:2.35,color:12100478,opacity:.45}];for(const i of n){const r=new an(t*i.inner,t*i.outer,128,1),o=YC(i.color),s=new tt({map:o,side:Pt,transparent:!0,opacity:i.opacity,depthWrite:!1,blending:yo}),a=new Se(r,s);a.rotation.x=-Math.PI/2,e.add(a)}return e}function YC(t){const e=document.createElement("canvas");e.width=1024,e.height=8;const n=e.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,e.width,e.height);const i=new Ue(t);n.fillStyle=`rgb(${i.r*255|0}, ${i.g*255|0}, ${i.b*255|0})`,n.fillRect(0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),o=r.data;for(let a=0;a<e.width;a++){const c=.65+(Math.sin(a*.05)+Math.sin(a*.21+1.7))*.5*.25;for(let u=0;u<e.height;u++){const f=(u*e.width+a)*4;o[f]=Math.max(0,Math.min(255,o[f]*c)),o[f+1]=Math.max(0,Math.min(255,o[f+1]*c)),o[f+2]=Math.max(0,Math.min(255,o[f+2]*c))}}n.putImageData(r,0,0);const s=new Bn(e);return s.wrapS=Ui,s.wrapT=Ui,s}function qC(t){t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>{i.map&&i.map.dispose(),i.dispose()})})}function KC(t,e,n,i,r){const o={global:{pos:[0,24,4],target:[0,0,0],name:"🌌 全局视角"},ecliptic:{pos:[22,2,0],target:[0,0,0],name:"🌍 黄道面视角"},polar:{pos:[0,28,.1],target:[0,0,0],name:"❄️ 极地俯视"},asteroid:{pos:[0,9,3],target:[0,0,0],name:"☄️ 小行星带"},kuiper:{pos:[0,22,6],target:[0,0,0],name:"🌌 柯伊伯带"},side:{pos:[25,.3,0],target:[0,0,0],name:"↔️ 侧面视角"}},s={mercury:.6,venus:.7,earth:.7,mars:.8,jupiter:1.4,saturn:1.6,uranus:1.3,neptune:1.2},a={mercury:.3,venus:.3,earth:.4,mars:.4,jupiter:.7,saturn:1.2,uranus:.6,neptune:.6};let l=null;function c(p){if(!p)return;if(o[p]){const g=o[p];return u(g.pos,g.target),g.name}const m=r(),v=Cr.findIndex(g=>g.id===p);if(v>=0){const g=m[v],h=s[p]||.8,y=a[p]||.5,x=g[0],_=g[2],E=Math.hypot(x,_)||1,T=x/E*h,w=_/E*h;return u([x+T,y,_+w],[x,0,_]),Cr[v].name}return null}function u(p,m){l={fromPos:t.position.clone(),toPos:new N().fromArray(p),fromTarget:e.target.clone(),toTarget:new N().fromArray(m),t:0,dur:1.2}}function f(p){if(!l)return;l.t+=p;const m=Math.min(l.t/l.dur,1),v=ZC(m);t.position.lerpVectors(l.fromPos,l.toPos,v),e.target.lerpVectors(l.fromTarget,l.toTarget,v),e.update(),m>=1&&(l=null)}function d(){l=null,t.position.copy(n),e.target.copy(i),e.update()}return{flyTo:c,update:f,reset:d}}function ZC(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}const QC=365.25,JC=10,e3=JC/QC;function t3(t){const e=GC(t);let n=0,i=1,r=performance.now(),o;const s=a=>{const l=(a-r)/1e3;r=a,n+=l*i*e3,e.render(zC(n,1),n),o=requestAnimationFrame(s)};return o=requestAnimationFrame(s),{setSpeed(a){i=a},setCutDepth(a){e.setCutDepth(a)},setZoom(a){e.setZoom(a)},setOrbitMode(a){e.setOrbitMode(a)},setShowPlanetNames(a){e.setShowPlanetNames(a)},flyTo(a){return e.flyTo(a)},setAutoRotate(a){e.setAutoRotate(a)},dispose(){cancelAnimationFrame(o),e.dispose()}}}const n3=Object.freeze(Object.defineProperty({__proto__:null,createSolarSystem:t3},Symbol.toStringTag,{value:"Module"})),i3=30,lo={LIFTOFF:{until:.05},MAX_Q:{until:.12},STAGE1_SEP:{until:.24},FAIRING:{until:.34},STAGE2_BURN:{until:.65},ORBIT_INSERTION:{until:1}};function jg(t){return .5-.5*Math.cos(Math.PI*t)}function Zo(t){return t<lo.LIFTOFF.until?"liftoff":t<lo.MAX_Q.until?"maxq":t<lo.STAGE1_SEP.until?"ascent":t<lo.FAIRING.until?"stage1Sep":t<lo.STAGE2_BURN.until?"fairingSep":t<lo.ORBIT_INSERTION.until?"stage2Burn":"orbitInsertion"}function r3(t){switch(t){case"liftoff":return"起飞";case"maxq":return"Max-Q 气动峰值";case"ascent":return"上升";case"stage1Sep":return"一二级分离";case"fairingSep":return"抛整流罩";case"stage2Burn":return"二级燃烧";case"orbitInsertion":return"入轨";default:return t}}const su={cz5:{scale:1.2,color:15264498},cz7:{scale:1.05,color:15132400},cz8:{scale:1,color:15658734},zq2:{scale:.95,color:13227752},ceres1:{scale:.55,color:16773336}};function Xg(t){const e=su[t]||su.cz8,n=new yt;n.name="rocket";const i=new Ft({color:e.color,metalness:.45,roughness:.4}),r=new Ft({color:16720962,metalness:.3,roughness:.5}),o=new yt;o.name="stage1";const s=new Se(new ai(.06,.075,.28*e.scale,24),i);s.position.y=.14*e.scale,o.add(s);for(let w=0;w<4;w++){const b=new Se(new di(.025,.1*e.scale,.07),r),O=w/4*Math.PI*2;b.position.set(Math.cos(O)*.075,.05*e.scale,Math.sin(O)*.075),b.rotation.y=O,o.add(b)}const a=new tt({color:16771264,transparent:!0,opacity:.98,blending:dt,depthWrite:!1}),l=new Se(new ho(.035,.22,14),a);l.position.y=-.1*e.scale,l.rotation.x=Math.PI,o.add(l);const c=new tt({color:16742960,transparent:!0,opacity:.55,blending:dt,depthWrite:!1}),u=new Se(new ho(.085,.42,14),c);u.position.y=-.1*e.scale,u.rotation.x=Math.PI,o.add(u),n.add(o);const f=new Se(new ai(.055,.06,.04*e.scale,24),r);f.position.y=.3*e.scale,n.add(f);const d=new yt;d.name="stage2";const p=new Se(new ai(.045,.055,.18*e.scale,20),i);p.position.y=.09*e.scale,d.add(p);const m=new Se(new ai(.04,.05,.04,16),r);m.position.y=-.005,d.add(m);const v=new tt({color:16770720,transparent:!0,opacity:.95,blending:dt,depthWrite:!1}),g=new Se(new ho(.025,.13,12),v);g.position.y=-.06*e.scale,g.rotation.x=Math.PI,d.add(g);const h=new tt({color:16746544,transparent:!0,opacity:.5,blending:dt,depthWrite:!1}),y=new Se(new ho(.06,.26,12),h);y.position.y=-.06*e.scale,y.rotation.x=Math.PI,d.add(y),d.position.y=.32*e.scale,n.add(d);const x=new yt;x.name="fairing";const _=new Se(new ho(.055,.12*e.scale,18),i);_.position.y=.06*e.scale,x.add(_),x.position.y=.42*e.scale,n.add(x);const E=new yt;E.name="payload";const T=new Se(new di(.08,.05,.08),new Ft({color:16766074,metalness:.3,roughness:.5}));return T.position.y=.025,E.add(T),E.position.y=.36*e.scale,n.add(E),{group:n,stage1Group:o,stage2Group:d,fairingGroup:x,payloadGroup:E,flame1:l,flame1Halo:u,flame2:g,flame2Halo:y,dim:e}}function o3(t,e,n=1.5){const i=t*Math.PI/180,r=e*Math.PI/180;return new N(n*Math.cos(i)*Math.cos(r),n*Math.sin(i),-n*Math.cos(i)*Math.sin(r))}function Yg(t,e,n,i,r){const a=.9*Math.log10(t/200+1)*5/Math.log10(50),l=Math.max(1.5+4,Math.min(12,1.5+a)),c=o3(e,n,1.5),u=c.clone().normalize(),f=[c.clone()];if(i==="SSO"){const p=n*Math.PI/180,m=new N(-Math.sin(p)*Math.cos(e*Math.PI/180),Math.sin(e*Math.PI/180),-Math.cos(p)*Math.cos(e*Math.PI/180)).normalize();f.push(c.clone().add(u.clone().multiplyScalar(l*.04))),f.push(c.clone().add(u.clone().multiplyScalar(l*.18)).add(m.clone().multiplyScalar(l*.1)).add(new N(0,l*.06,0))),f.push(m.clone().multiplyScalar(l*.4).add(new N(0,l*.45,0))),f.push(new N(0,l*.95,0)),f.push(new N(-c.x*(l/1.5),c.y*(l/1.5)*.9,-c.z*(l/1.5)))}else{const p=(r!=null?r:Math.abs(e))*Math.PI/180,m=new N(1,0,0),v=new N(0,Math.cos(p),Math.sin(p)),g=new N().crossVectors(m,v).normalize(),h=v.dot(u),y=v.clone().sub(u.clone().multiplyScalar(h)).normalize();f.push(c.clone().add(u.clone().multiplyScalar(l*.03))),f.push(c.clone().add(u.clone().multiplyScalar(l*.15)).add(y.clone().multiplyScalar(l*.1)).add(v.clone().multiplyScalar(l*.04))),f.push(u.clone().multiplyScalar(l*.55).add(g.clone().multiplyScalar(l*.3))),f.push(g.clone().multiplyScalar(l*.75).add(v.clone().multiplyScalar(l*.5))),f.push(g.clone().multiplyScalar(l*.95).add(v.clone().multiplyScalar(l*.62))),f.push(g.clone().multiplyScalar(l))}return{curve:new nm(f,!1,"catmullrom",.5),pad:c,insertion:f[f.length-1],orbitR:l,waypoints:f}}function s3(t){const e=new yt;e.name="launchRoot",t.add(e);let n="cz8",i=500,r=19.6,o=110,s="SSO",a=1,l=!1,c=0,u=Xg(n);e.add(u.group);function f(){u.group.position.copy(v.pad);const re=v.pad.clone().normalize();u.group.quaternion.setFromUnitVectors(new N(0,1,0),re)}function d(re){}let p=0;function m(re){if(re==null){p=0,ot();return}re!==p&&(p=re,ot())}let v=Yg(i,r,o,s,p);f();const g=new tt({color:11061480,transparent:!0,opacity:.32,depthWrite:!1}),h=new Se(new ws(v.curve,80,.025,6,!1),g);e.add(h);const y=new tt({color:16769152,transparent:!0,opacity:.95,depthWrite:!1,blending:dt}),x=new Se(new lt,y);x.frustumCulled=!1,e.add(x);const _=new Se(new it(.04,12,8),new tt({color:16746564,transparent:!0,opacity:0}));e.add(_);let E=[],T=null,w=-1,b=!1,O="";const S={pad:.06,maxq:.12,ascent:.32,fairing:.34,orbit:.9},M=140,C=new Float32Array(M*3),I=new Float32Array(M*3),k=new Float32Array(M),D=new Float32Array(M*3),L=new lt;L.setAttribute("position",new ht(C,3)),L.setAttribute("color",new ht(D,3));const U=new si({size:.18,vertexColors:!0,transparent:!0,opacity:1,blending:dt,depthWrite:!1,sizeAttenuation:!0}),P=new wi(L,U);P.visible=!1,e.add(P);const W=new tt({color:16773280,transparent:!0,opacity:0,blending:dt,depthWrite:!1}),B=new Se(new it(.3,16,12),W);B.visible=!1,e.add(B);let Z=0;const q=180,te=new Float32Array(q*3),V=new Float32Array(q*3),Q=new Float32Array(q),oe=new lt;oe.setAttribute("position",new ht(te,3));const le=new si({size:.12,color:16756832,transparent:!0,opacity:.85,blending:dt,depthWrite:!1,sizeAttenuation:!0}),Ae=new wi(oe,le);Ae.visible=!1,e.add(Ae);let Oe=0;const Ge=60,ie=new Float32Array(Ge*3),xe=new Float32Array(Ge*3),z=new Float32Array(Ge),de=new lt;de.setAttribute("position",new ht(ie,3));const ve=new si({size:.45,color:4473924,transparent:!0,opacity:.85,depthWrite:!1,sizeAttenuation:!0}),be=new wi(de,ve);be.visible=!1,e.add(be);const me=220,Ce=new Float32Array(me*3),we=new Float32Array(me*3),F=new lt;F.setAttribute("position",new ht(Ce,3));const R=new si({size:.06,color:11193565,transparent:!0,opacity:.85,depthWrite:!1,sizeAttenuation:!0}),X=new wi(F,R);X.visible=!1,e.add(X);const ne=new Se(new it(.6,12,8),new tt({color:16772795,transparent:!0,opacity:0,depthWrite:!1,blending:dt}));ne.visible=!1,e.add(ne);let fe=0,J=1.5,pe="CLEAR",se=new N(1,0,0),he=0,Ve=0;function ae(re,$e,Fe=1,A=[1,.7,.2]){P.visible=!0;for(let $=0;$<$e;$++){const G=he;he=(he+1)%M,C[G*3]=re.x,C[G*3+1]=re.y,C[G*3+2]=re.z;const ee=Math.random()*Math.PI*2,Y=Math.acos(1-Math.random()*1.5),Ee=(.6+Math.random()*.9)*Fe;I[G*3]=Ee*Math.sin(Y)*Math.cos(ee),I[G*3+1]=Ee*Math.cos(Y),I[G*3+2]=Ee*Math.sin(Y)*Math.sin(ee),k[G]=.9+Math.random()*.4;const Pe=Math.random();D[G*3]=A[0]*(1-Pe)+1*Pe,D[G*3+1]=A[1]*(1-Pe)+.9*Pe,D[G*3+2]=A[2]*(1-Pe)+.5*Pe}L.attributes.position.needsUpdate=!0,L.attributes.color.needsUpdate=!0}function Te(re,$e,Fe=1){be.visible=!0;for(let A=0;A<$e;A++){const $=Ve;Ve=(Ve+1)%Ge,ie[$*3]=re.x,ie[$*3+1]=re.y,ie[$*3+2]=re.z,xe[$*3]=(Math.random()-.5)*.3*Fe,xe[$*3+1]=(.3+Math.random()*.4)*Fe,xe[$*3+2]=(Math.random()-.5)*.3*Fe,z[$]=1.5+Math.random()*1}de.attributes.position.needsUpdate=!0}const Le=new Se(new di(.06,.5,.06),new Ft({color:11184810,metalness:.5,roughness:.4}));e.add(Le);const Be=new Se(new ai(.1,.12,.05,12),new Ft({color:6710886,metalness:.4,roughness:.6}));e.add(Be);function De(){const re=v.pad,$e=re.clone().normalize();Be.position.copy(re).add($e.clone().multiplyScalar(.025)),Le.position.copy(re).add($e.clone().multiplyScalar(.25));const Fe=new ki().setFromUnitVectors(new N(0,1,0),$e);Le.quaternion.copy(Fe),Be.quaternion.copy(Fe)}let Ye="liftoff";function Ze(re){re!==n&&(n=re,rt())}function ut(re){re!==i&&(i=re,ot())}function j(re,$e){re===r&&$e===o||(r=re,o=$e,ot())}function Ie(re){re!==s&&(s=re,ot())}function H(re){if(re===pe)return;if(pe=re,re==="CLEAR"){X.visible=!1,ne.visible=!1,fe=0;return}const $e=Math.random()*Math.PI*2;se.set(Math.cos($e),0,Math.sin($e)),K(),X.visible=!0,ne.visible=re==="STORM",fe=0,re==="STORM"?(R.color.setHex(8956620),R.size=.04):(R.color.setHex(13421789),R.size=.05)}function K(){for(let re=0;re<me;re++){const $e=(Math.random()-.5)*4,Fe=(Math.random()-.5)*6,A=(Math.random()-.5)*4;Ce[re*3]=u.group.position.x+$e,Ce[re*3+1]=u.group.position.y+Fe,Ce[re*3+2]=u.group.position.z+A,ue(re)}F.attributes.position.needsUpdate=!0}function ue(re){pe==="STORM"?(we[re*3]=se.x*.4+(Math.random()-.5)*.2,we[re*3+1]=-1.2-Math.random()*.4,we[re*3+2]=se.z*.4+(Math.random()-.5)*.2):pe==="WINDY"?(we[re*3]=se.x*1.5,we[re*3+1]=(Math.random()-.5)*.2,we[re*3+2]=se.z*1.5):(we[re*3]=0,we[re*3+1]=0,we[re*3+2]=0)}function ye(re){if(pe==="CLEAR"||!X.visible)return;const $e=re*a;for(let Fe=0;Fe<me;Fe++){Ce[Fe*3]+=we[Fe*3]*$e,Ce[Fe*3+1]+=we[Fe*3+1]*$e,Ce[Fe*3+2]+=we[Fe*3+2]*$e;const A=Ce[Fe*3]-u.group.position.x,$=Ce[Fe*3+1]-u.group.position.y,G=Ce[Fe*3+2]-u.group.position.z;(A*A+$*$+G*G>25||Ce[Fe*3+1]<-3)&&(Ce[Fe*3]=u.group.position.x-se.x*3+(Math.random()-.5)*2,Ce[Fe*3+1]=u.group.position.y+(Math.random()-.5)*5,Ce[Fe*3+2]=u.group.position.z-se.z*3+(Math.random()-.5)*2,ue(Fe))}F.attributes.position.needsUpdate=!0,pe==="STORM"&&(fe+=$e,fe>=J&&(fe=0,J=1+Math.random()*2,ne.position.copy(u.group.position),ne.material.opacity=.7,ne.userData.dieAt=.12+Math.random()*.08),ne.material.opacity>0&&(ne.material.opacity*=Math.pow(.02,re),ne.material.opacity<.02&&(ne.material.opacity=0)))}function je(re,$e){var Fe;if(T=re,O=$e!=null?$e:"",re===null){w=-1,b=!1,u.group.visible=!0,x.visible=!0,c=0,Ye="liftoff",f();for(let A=0;A<M;A++)k[A]=0,C[A*3+1]=-1e3;for(let A=0;A<Ge;A++)z[A]=0,ie[A*3+1]=-1e3;for(let A=0;A<q;A++)Q[A]=0,te[A*3+1]=-1e3;L.attributes.position.needsUpdate=!0,de.attributes.position.needsUpdate=!0,oe.attributes.position.needsUpdate=!0,P.visible=!1,be.visible=!1,Ae.visible=!1,B.visible=!1,Z=0;return}if(w=(Fe=S[re])!=null?Fe:.32,b){for(let A=0;A<M;A++)k[A]=0,C[A*3+1]=-1e3;for(let A=0;A<Ge;A++)z[A]=0,ie[A*3+1]=-1e3;for(let A=0;A<q;A++)Q[A]=0,te[A*3+1]=-1e3;P.visible=!1,be.visible=!1,Ae.visible=!1,B.visible=!1,Z=0,u.group.visible=!0,x.visible=!0}b=!1,c=0,Ye="liftoff",u.group.position.copy(v.pad),L.attributes.position.needsUpdate=!0,de.attributes.position.needsUpdate=!0}function rt(){e.remove(u.group),Kr(u),u=Xg(n),e.add(u.group),Zo(c)==="liftoff"&&f()}function ot(){e.remove(h),h.geometry.dispose(),v=Yg(i,r,o,s,p),h.geometry=new ws(v.curve,80,.015,6,!1),e.add(h),_.position.copy(v.curve.getPointAt(lo.MAX_Q.until)),Zo(c)==="liftoff"&&(f(),De())}function qe(){c=0,l=!1,Ye="liftoff",u.group.children.includes(u.stage1Group)||u.group.add(u.stage1Group),u.group.children.includes(u.fairingGroup)||u.group.add(u.fairingGroup),u.group.children.includes(u.stage2Group)||u.group.add(u.stage2Group),u.flame1.material.opacity=.95,u.flame2.material.opacity=.85,_.material.opacity=0,u.group.visible=!0,x.visible=!0,f(),De(),E.forEach(re=>{e.remove(re.mesh),Ro(re.mesh)}),E=[],T=null,w=-1,b=!1,O="",P.visible=!1,be.visible=!1,B.visible=!1,Z=0;for(let re=0;re<M;re++)k[re]=0,C[re*3+1]=-1e3;for(let re=0;re<Ge;re++)z[re]=0,ie[re*3+1]=-1e3;for(let re=0;re<q;re++)Q[re]=0,te[re*3+1]=-1e3;Ae.visible=!1,L.attributes.position.needsUpdate=!0,de.attributes.position.needsUpdate=!0,oe.attributes.position.needsUpdate=!0,X.visible=!1,ne.visible=!1,ne.material.opacity=0,fe=0}function Je(){l=!0}function Dt(){l=!1}function un(){return l}function dn(re){if(l&&(c+=re*a/i3),c>=1&&(c=1),c<0&&(c=0),!b&&T!==null&&c>=w&&St(),b&&u.group.visible===!1)return At(re),Ye="failed","failed";const $e=jg(Math.min(c,1));let Fe,A;try{Fe=v.curve.getPointAt($e),A=v.curve.getTangentAt($e)}catch(ze){return Zo(c)}u.group.position.copy(Fe);const $=new N(0,1,0),G=new ki().setFromUnitVectors($,A.clone().normalize());u.group.quaternion.copy(G);const ee=.85+.3*Math.sin(c*80);u.flame1.scale.y=ee,u.flame2.scale.y=.7+.3*Math.sin(c*60+1.5),u.flame1Halo&&(u.flame1Halo.scale.y=.7+.45*Math.sin(c*35+2.1)),u.flame2Halo&&(u.flame2Halo.scale.y=.6+.45*Math.sin(c*28+.7));const Y=u.flame1.material.opacity>.05&&u.group.children.includes(u.stage1Group),Ee=u.flame2.material.opacity>.05;Y&&$t(u.group.position,A),Ee&&$t(u.group.position,A);const Pe=Math.max(8,Math.floor($e*60)),He=[];for(let ze=0;ze<=Pe;ze++)He.push(v.curve.getPointAt(ze/Pe*$e));const We=new nm(He,!1,"catmullrom",0),et=new ws(We,Pe,.018,5,!1);x.geometry.dispose(),x.geometry=et;const Ke=Zo(c);Ke==="maxq"&&Ye!=="maxq"&&(_.material.opacity=.9),Ke==="stage1Sep"&&Ye!=="stage1Sep"&&(Qn(u.stage1Group,A,.4),u.flame1.material.opacity=0,u.group.remove(u.stage1Group)),Ke==="fairingSep"&&Ye!=="fairingSep"&&(qr(u.fairingGroup),u.group.remove(u.fairingGroup)),Ke==="orbitInsertion"&&Ye!=="orbitInsertion"&&(Qn(u.stage2Group,A,.2),u.group.remove(u.stage2Group),X.visible=!1,ne.visible=!1,ne.material.opacity=0,fe=0);for(let ze=E.length-1;ze>=0;ze--){const Qe=E[ze];Qe.life+=re*a,Qe.mesh.position.x+=Qe.vx*re*a,Qe.mesh.position.y+=Qe.vy*re*a,Qe.mesh.position.z+=Qe.vz*re*a,Qe.vx*=.985,Qe.vy*=.985,Qe.vz*=.985;const Mt=Math.max(0,.95-Qe.life*.2);Qe.mesh.material?(Qe.mesh.material.opacity=Mt,Qe.mesh.material.transparent=!0):Qe.mesh.traverse(Ct=>{Ct.material&&(Ct.material.opacity=Mt,Ct.material.transparent=!0)}),Qe.mesh.rotation.x+=re*a*.8,Qe.mesh.rotation.z+=re*a*.6,Qe.life>5&&(e.remove(Qe.mesh),Ro(Qe.mesh),E.splice(ze,1))}return At(re),ye(re),Ye=Ke,Ke}function At(re){if(!P.visible&&!be.visible&&!B.visible)return;let $e=!1;const Fe=re*a;if(B.visible)if(Z-=Fe,Z<=0)B.visible=!1,B.material.opacity=0;else{const G=1-Z/B.userData.duration,ee=G<.3?G/.3*B.userData.maxRadius:B.userData.maxRadius;B.scale.set(ee,ee,ee);const Y=1-G;B.material.color.setRGB(1,.4+Y*.5,Y*.4),B.material.opacity=(1-G)*.9}for(let G=0;G<M;G++)k[G]<=0||($e=!0,C[G*3]+=I[G*3]*Fe,C[G*3+1]+=I[G*3+1]*Fe,C[G*3+2]+=I[G*3+2]*Fe,I[G*3+1]-=1.6*Fe,I[G*3]*=.97,I[G*3+2]*=.97,k[G]-=Fe*.7,D[G*3]*=.96,D[G*3+1]*=.94,D[G*3+2]*=.92,k[G]<=0&&(C[G*3+1]=-1e3));($e||P.visible)&&(L.attributes.position.needsUpdate=!0,L.attributes.color.needsUpdate=!0),$e||(P.visible=!1);let A=!1;for(let G=0;G<Ge;G++)z[G]<=0||(A=!0,ie[G*3]+=xe[G*3]*Fe,ie[G*3+1]+=xe[G*3+1]*Fe,ie[G*3+2]+=xe[G*3+2]*Fe,xe[G*3]*=.94,xe[G*3+2]*=.94,xe[G*3+1]*=.96,z[G]-=Fe*.5,z[G]<=0&&(ie[G*3+1]=-1e3));(A||be.visible)&&(de.attributes.position.needsUpdate=!0),A||(be.visible=!1);let $=!1;for(let G=0;G<q;G++)Q[G]<=0||($=!0,te[G*3]+=V[G*3]*Fe,te[G*3+1]+=V[G*3+1]*Fe,te[G*3+2]+=V[G*3+2]*Fe,V[G*3]*=.92,V[G*3+1]*=.95,V[G*3+2]*=.92,Q[G]-=Fe*1.2,Q[G]<=0&&(te[G*3+1]=-1e3));($||Ae.visible)&&(oe.attributes.position.needsUpdate=!0),$||(Ae.visible=!1)}function $t(re,$e){Ae.visible=!0;for(let Fe=0;Fe<2;Fe++){const A=Oe;Oe=(Oe+1)%q,te[A*3]=re.x+(Math.random()-.5)*.04,te[A*3+1]=re.y+(Math.random()-.5)*.04,te[A*3+2]=re.z+(Math.random()-.5)*.04,V[A*3]=-$e.x*(.4+Math.random()*.2)+(Math.random()-.5)*.15,V[A*3+1]=-$e.y*(.4+Math.random()*.2)+(Math.random()-.5)*.15,V[A*3+2]=-$e.z*(.4+Math.random()*.2)+(Math.random()-.5)*.15,Q[A]=.6+Math.random()*.4}oe.attributes.position.needsUpdate=!0}function St(){if(b)return;b=!0;const re=u.group.position.clone(),$e=v.curve.getTangentAt(jg(Math.min(c,1)));T==="pad"?(u.group.visible=!1,Ut(re,1.4,1.2),ae(re,110,1.6),Te(re,35,1.3),x.visible=!1):T==="maxq"?(u.group.visible=!1,Ut(re,.7,.8),ae(re,70,1.2),Te(re,25,1),x.visible=!1):T==="ascent"?(u.group.visible=!1,Ut(re,.4,.6),ae(re,40,.9),Te(re,20,.9),x.visible=!1,Qn(u.stage1Group,$e,.6),u.group.remove(u.stage1Group)):T==="fairing"?(u.group.visible=!1,Ut(re,.5,.7),ae(re,55,1),Te(re,18,.8),qr(u.fairingGroup),u.group.remove(u.fairingGroup),x.visible=!1):T==="orbit"&&(u.group.visible=!1,Ut(re,.25,.4),ae(re,25,.7),Te(re,12,.7),x.visible=!1)}function Ut(re,$e=.6,Fe=.8){B.position.copy(re),B.scale.set(.2,.2,.2),B.material.opacity=1,B.material.color.setHex(16773280),B.visible=!0,Z=Fe,B.userData.maxRadius=$e,B.userData.duration=Fe}function Qn(re,$e,Fe){re.getWorldPosition(new N);const A=$e.clone().multiplyScalar(-Fe).add(new N((Math.random()-.5)*.3,-.1,(Math.random()-.5)*.3));re.updateWorldMatrix(!0,!1),e.attach(re),E.push({mesh:re,vx:A.x,vy:A.y,vz:A.z,life:0})}function qr(re,$e){re.getWorldPosition(new N);const Fe=new N((Math.random()-.5)*.4,.05,(Math.random()-.5)*.4);re.updateWorldMatrix(!0,!1),e.attach(re),E.push({mesh:re,vx:Fe.x,vy:Fe.y,vz:Fe.z,life:0})}function Kr(re){re.group.traverse($e=>{$e.geometry&&$e.geometry.dispose(),$e.material&&(Array.isArray($e.material)?$e.material.forEach(Fe=>Fe.dispose()):$e.material.dispose())})}function Ro(re){re.traverse($e=>{$e.geometry&&$e.geometry.dispose(),$e.material&&(Array.isArray($e.material)?$e.material.forEach(Fe=>Fe.dispose()):$e.material.dispose())})}function ul(){E.forEach(re=>{e.remove(re.mesh),Ro(re.mesh)}),E=[],e.remove(u.group),Kr(u),e.remove(h),h.geometry.dispose(),g.dispose(),e.remove(x),x.geometry.dispose(),y.dispose(),e.remove(_),_.geometry.dispose(),_.material.dispose(),e.remove(Le),Le.geometry.dispose(),Le.material.dispose(),e.remove(Be),Be.geometry.dispose(),Be.material.dispose(),e.remove(P),L.dispose(),U.dispose(),e.remove(be),de.dispose(),ve.dispose(),e.remove(Ae),oe.dispose(),le.dispose(),e.remove(B),B.geometry.dispose(),W.dispose(),e.parent&&e.parent.remove(e)}return{setRocketType:Ze,setAltitude:ut,setLaunchSite:j,setTargetOrbit:Ie,setWeather:H,setFailure:je,setTilt:d,setInclination:m,setSpeed(re){a=re},play:Je,pause:Dt,isPlaying:un,reset:qe,update:dn,dispose:ul,getProgress(){return c},getPhaseLabel(){return r3(Zo(c))},getPhaseKey(){return Zo(c)},getRocketName(){return su[n]||su.cz8,n.toUpperCase()},getAltitudeKm(){return i},getOrbitRadius(){return v.orbitR},getPad(){return{lat:r,long:o}},getFailureInfo(){return{mode:T,reason:O,triggered:b}}}}const a3=6371,l3=398600.4418,qg=180,Qd={LEO:0,GTO:28,SSO:98},c3=23.44;function u3(t){const e=new yt;e.name="separationRoot",t.add(e);let n=[];const i="SSO",r=500;let o=50,s=1,a=null,l=null;function c(w){const b=new an(w.orbitR-.06,w.orbitR+.06,128),O=new tt({color:6741503,transparent:!0,opacity:.7,side:Pt,depthWrite:!1}),S=new Se(b,O);S.rotation.x=-Math.PI/2,w.orbitFrame.add(S),w.ring=S}function u({orbitAltitudeKm:w,satellites:b,minSafetyDistanceM:O=50,orbitType:S,inclinationDeg:M}){var Q;const C=S!=null?S:i,I=w!=null?w:r;o=O;const k=1.5+.9*Math.log10(I/200+1)*5/Math.log10(50),D=Math.max(1.5+4,Math.min(12,1.5+k)),L=(Q=M!=null?M:Qd[C])!=null?Q:0,U=new yt;U.name="orbitFrame",U.rotation.z=(c3+L)*Math.PI/180,e.add(U);const P=new Se(new di(.18,.1,.12),new Ft({color:11184810,metalness:.5,roughness:.4}));P.position.set(D,0,0),U.add(P);const W=new Se(new it(.1,16,12),new tt({color:16766074}));W.position.set(D,0,0),U.add(W);const B=a3+I,Z=2*Math.PI*Math.sqrt(Math.pow(B,3)/l3),q=2*Math.PI/Z,te=document.createElement("div");te.style.cssText="position:absolute;color:#aef0ff;font-size:10px;font-family:monospace;pointer-events:none;text-shadow:0 0 4px #000;transform:translate(-50%,-50%);opacity:0.85;",te.textContent=`${C} · ${I}km · i=${L}°`,te.style.display="block",a&&a.appendChild(te);const V={ring:null,upperStage:P,originMarker:W,satellites:[],orbitR:D,orbitType:C,orbitAltitudeKm:I,inclinationDeg:L,meanMotion:q,wallTime:0,closestApproachM:1/0,closestPair:null,closestTime:0,orbitFrame:U,orbitLabel:te};c(V),(b||[]).forEach((oe,le)=>{var xe;const Ae=b.length||1,Oe=le/Ae*Math.PI*2,Ge=new tt({color:11464959}),ie=new Se(new it(.09,12,8),Ge);U.add(ie),V.satellites.push({name:oe.name||`SAT-${le+1}`,mesh:ie,angleOffset:Oe,deployTime:(xe=oe.deployDelaySec)!=null?xe:0})}),n.push(V)}function f(w){s=w}function d(w){const O=2*Math.PI/30,S=w*s;n.forEach(M=>{M.wallTime+=S,M.orbitFrame.rotation.y+=S*O;const C=[];if(M.satellites.forEach(D=>{D.mesh.visible=!0;const L=M.orbitR*Math.cos(D.angleOffset),U=M.orbitR*Math.sin(D.angleOffset);D.mesh.position.set(L,0,U),C.push({name:D.name,xw:L,yw:U})}),l&&a){const D=new N(0,0,0);M.orbitFrame.localToWorld(D);const L=D.clone().project(l),U=a.clientWidth,P=a.clientHeight;M.orbitLabel.style.left=`${(L.x*.5+.5)*U}px`,M.orbitLabel.style.top=`${(-L.y*.5+.5)*P}px`}let I=1/0,k=null;for(let D=0;D<C.length;D++)for(let L=D+1;L<C.length;L++){const U=C[D].xw-C[L].xw,P=C[D].yw-C[L].yw,B=Math.sqrt(U*U+P*P)*100;B<I&&(I=B,k=[C[D].name,C[L].name])}I<M.closestApproachM&&(M.closestApproachM=I,M.closestPair=k,M.closestTime=M.wallTime*qg)})}function p(){let w=1/0,b=null,O=0,S=0;for(const C of n)S+=C.satellites.length,C.closestApproachM<w&&(w=C.closestApproachM,b=C.closestPair,O=C.closestTime);if(n.length===0)return{closestApproachM:1/0,closestPair:null,timeOfClosestSec:0,isSafe:!0,minSafetyM:o,satelliteCount:0,orbitType:i,orbitAltitudeKm:r,inclinationDeg:Qd[i],layerCount:0};const M=n[0];return{closestApproachM:w,closestPair:b,timeOfClosestSec:O,isSafe:w>=o,minSafetyM:o,satelliteCount:S,orbitType:M.orbitType,orbitAltitudeKm:M.orbitAltitudeKm,inclinationDeg:M.inclinationDeg,layerCount:n.length}}function m(){n.forEach(w=>{w.satellites.forEach(b=>{w.orbitFrame.remove(b.mesh),g(b.mesh)}),w.ring&&(w.orbitFrame.remove(w.ring),w.ring.geometry.dispose(),w.ring.material.dispose()),w.orbitFrame.remove(w.upperStage),w.upperStage.geometry.dispose(),w.upperStage.material.dispose(),w.orbitFrame.remove(w.originMarker),w.originMarker.geometry.dispose(),w.originMarker.material.dispose(),e.remove(w.orbitFrame),w.orbitLabel.parentNode&&w.orbitLabel.parentNode.removeChild(w.orbitLabel)}),n=[]}function v(){m()}function g(w){w.traverse(b=>{b.geometry&&b.geometry.dispose(),b.material&&(Array.isArray(b.material)?b.material.forEach(O=>O.dispose()):b.material.dispose())})}function h(){m(),e.parent&&e.parent.remove(e)}function y(w,b){a=w,l=b}function x(){return n.length>0?n[0].wallTime:0}function _(){return x()*qg}function E(){return n.length>0?n[0].orbitType:i}function T(){return n.length>0?n[0].inclinationDeg:Qd[i]}return{addOrbitLayer:u,setSpeed:f,update:d,getSafetyReport:p,reset:v,dispose:h,bind:y,getWallTime:x,getRealTimeSec:_,getOrbitType:E,getInclinationDeg:T}}const Vf={Wenchang:{name:"文昌航天发射场",lat:19.6,boostKmS:.438,desc:"低纬度海昌,适合大质量/GTO/LEO"},Jiuquan:{name:"酒泉卫星发射中心",lat:40.9,boostKmS:.35,desc:"高纬度内陆,SSO/LEO"},Taiyuan:{name:"太原卫星发射中心",lat:38.8,boostKmS:.362,desc:"太阳同步轨道 SSO"},Xichang:{name:"西昌卫星发射中心",lat:28.2,boostKmS:.409,desc:"地球同步轨道 GTO"}},d3=[{id:"cz5",name:"长征五号 (CZ-5)",type:"重型全低温液体",maxLEO:25e3,maxSSO:14e3,maxGTO:14e3,maxVolumeM3:140,maxCoPassengerSlots:32,adapterWeightBaseKg:350},{id:"cz7",name:"长征七号 (CZ-7)",type:"中型低温液体",maxLEO:14e3,maxSSO:9500,maxGTO:0,maxVolumeM3:60,maxCoPassengerSlots:20,adapterWeightBaseKg:200},{id:"cz8",name:"长征八号 (CZ-8)",type:"中型/可重复使用",maxLEO:8100,maxSSO:5e3,maxGTO:2800,maxVolumeM3:35,maxCoPassengerSlots:24,adapterWeightBaseKg:150},{id:"zq2",name:"朱雀二号 (ZQ-2)",type:"民营液氧甲烷",maxLEO:6e3,maxSSO:4e3,maxGTO:0,maxVolumeM3:28,maxCoPassengerSlots:12,adapterWeightBaseKg:120},{id:"ceres1",name:"谷神星一号 (Ceres-1)",type:"民营小型固体",maxLEO:400,maxSSO:300,maxGTO:0,maxVolumeM3:3.5,maxCoPassengerSlots:4,adapterWeightBaseKg:30}],Wf={CLEAR:{name:"晴朗无风",riskPenalty:0,dragPenalty:1},WINDY:{name:"高空强风",riskPenalty:.15,dragPenalty:1.08},STORM:{name:"雷雨暴风",riskPenalty:.6,dragPenalty:1.25}},h3={Wenchang:{LEO:0,SSO:.04,GTO:0},Jiuquan:{LEO:.02,SSO:.01,GTO:.1},Taiyuan:{LEO:.06,SSO:0,GTO:.1},Xichang:{LEO:.08,SSO:.05,GTO:0}},Jd=.92,f3=.85,Kg=150,Zg=6371;function Qg(t){const{targetOrbit:e="SSO",altitudeKm:n=500,launchPadKey:i="Wenchang",weatherKey:r="CLEAR",primaryPayload:o,secondaryPayloads:s=[],safetyMarginFactor:a=1.15}=t,l=Vf[i]||Vf.Wenchang,c=Wf[r]||Wf.CLEAR;let u=0,f=0,d=0;s.forEach(v=>{const g=v.count||1;u+=v.massKg*g,f+=(v.volumeM3||.005)*g,d+=g});const p=Math.pow(Zg/(Zg+n),.55),m=d3.map(v=>{var Z,q;let g=0;e==="LEO"?g=v.maxLEO:e==="SSO"?g=v.maxSSO:e==="GTO"&&(g=v.maxGTO);const h=Math.floor(g*p/c.dragPenalty),y=v.adapterWeightBaseKg+d*4,x=Math.ceil((o.massKg+u+y)*a),_=(o.volumeM3||2)+f,E=h-x,T=v.maxVolumeM3-_,w=v.maxCoPassengerSlots-d,b=h>0?x/h:1/0,O=E>=0,S=T>=0,M=w>=0,C=E>=Kg,I=b<=Jd,k=O&&S&&M&&C&&I,D=k&&(b>f3||E<500),L=.96,U=Math.max(0,b-.7)*.4,P=(q=(Z=h3[i])==null?void 0:Z[e])!=null?q:.05,W=Math.max(.05,L-c.riskPenalty-P-U),B=[...O&&C&&I?[]:[...O&&I?[`质量裕度仅 ${E} kg (<${Kg} kg 安全阈值)`]:b>Jd?[`载荷超限 ${(b*100).toFixed(0)}% (>${(Jd*100).toFixed(0)}% 安全上限)`]:[`超重 ${Math.abs(E)} kg`]],...S?[]:[`整流罩体积不足 (缺 ${Math.abs(T).toFixed(1)} m³)`],...M?[]:[`接口槽位不足 (超额 ${Math.abs(w)} 颗)`]];return{rocketId:v.id,rocketName:v.name,type:v.type,viable:k,marginal:D,metrics:{effectiveCapacityKg:h,requiredMassKg:x,remainingMassMarginKg:E,loadFactor:b,loadFactorPercentage:(Math.min(b,99)*100).toFixed(1)+"%",volUtilization:`${_.toFixed(1)} / ${v.maxVolumeM3} m³`,slotUtilization:`${d} / ${v.maxCoPassengerSlots} 槽位`},estimatedSuccessRate:(W*100).toFixed(1)+"%",estimatedSuccessRateNumber:W,failureReasons:B}});return{environment:{pad:l.name,padLat:l.lat,padBoostKmS:l.boostKmS,weather:c.name,targetOrbit:`${e} @ ${n}km`},viableRockets:m.filter(v=>v.viable).sort((v,g)=>parseFloat(g.metrics.loadFactorPercentage)-parseFloat(v.metrics.loadFactorPercentage)),allEvaluations:m}}const cm=`
  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }
  vec3 hash33(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.x + p.y) * p.z * vec3(1.0, 2.0, 3.0));
  }
  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + 2.0 * C.xxx;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = mod(((i.z + vec4(0.0, i1.z, i2.z, 1.0)) * 34.0 + 1.0)
                * (i.z + vec4(0.0, i1.z, i2.z, 1.0)), 289.0);
    p = mod(((p + i.y + vec4(0.0, i1.y, i2.y, 1.0)) * 34.0 + 1.0)
           * (p + i.y + vec4(0.0, i1.y, i2.y, 1.0)), 289.0);
    p = mod(((p + i.x + vec4(0.0, i1.x, i2.x, 1.0)) * 34.0 + 1.0)
           * (p + i.x + vec4(0.0, i1.x, i2.x, 1.0)), 289.0);
    vec4 j = p - 49.0 * floor(p * (1.0/7.0) * (1.0/7.0));
    vec4 x_ = floor(j * (1.0/7.0));
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * (1.0/7.0) + 0.5/7.0 - 1.0;
    vec4 y = y_ * (1.0/7.0) + 0.5/7.0 - 1.0;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = inversesqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }
  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * snoise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }
`,p3=`
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,m3=`
  uniform float uTime;
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  ${cm}
  void main() {
    // Sample noise on the sphere surface using the world normal — gives
    // a continuous field without UV seams (sphere equirectangular UV
    // has bad distortion at the poles).
    vec3 N = normalize(vWorldNormal);
    // Two FBM layers at different scales & speeds so the surface
    // looks like it's roiling instead of scrolling.
    float t = uTime * 0.06;
    float n1 = fbm(N * 4.5 + vec3(t, t * 0.7, -t * 0.4));
    float n2 = fbm(N * 9.0 + vec3(-t * 0.5, t, t * 0.3));
    float plasma = n1 * 0.65 + n2 * 0.35;
    float hot = clamp(plasma * 0.5 + 0.5, 0.0, 1.0);

    // Color ramp: cool deep-orange → mid orange → bright yellow-white.
    vec3 cool = vec3(1.00, 0.32, 0.05);
    vec3 mid  = vec3(1.00, 0.65, 0.18);
    vec3 hot_ = vec3(1.00, 0.96, 0.78);
    vec3 surface = mix(cool, mid, smoothstep(0.30, 0.65, hot));
    surface = mix(surface, hot_, smoothstep(0.70, 0.95, hot));

    // Sunspots: a separate noise field at moderate frequency creates
    // dark patches where magnetic activity suppresses convection. We
    // bias the threshold so spots cover ~5% of the disc, and tint them
    // a deep red rather than pure black (real sunspots are dark but
    // still luminous — ~4000 K vs ~5800 K photosphere).
    float spotN = fbm(N * 2.6 + vec3(t * 0.5, 0.0, -t * 0.3));
    float spot  = smoothstep(0.18, 0.10, spotN);
    vec3 spotColor = vec3(0.42, 0.10, 0.04);
    surface = mix(surface, spotColor, spot * 0.75);

    // Limb darkening — slightly dimmer at the silhouette so the disc
    // reads as a sphere. Multiplicative so the center stays brightest.
    float limb = clamp(dot(N, vViewDir), 0.0, 1.0);
    float darken = mix(0.78, 1.0, pow(limb, 0.45));

    gl_FragColor = vec4(surface * darken, 1.0);
  }
`,eh=`
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  void main() {
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,th=`
  uniform float uTime;
  uniform vec3 uColor;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  ${cm}
  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    // Back-side rendering: invert N for fresnel so the rim faces the camera.
    float fres = pow(1.0 - abs(dot(N, V)), 2.6);

    // Animated radial wisps. The radial direction uses the world
    // position so the noise field rotates with the sun.
    vec3 dir = normalize(vWorldPos);
    float wisp = fbm(dir * 3.0 + vec3(uTime * 0.10, 0.0, uTime * 0.06));
    wisp = wisp * 0.5 + 0.5;
    wisp = pow(wisp, 1.5);

    // Solar prominences: a higher-frequency noise field gated to
    // bright values creates occasional spike-like eruptions at the
    // limb. Time-evolves faster than the wisps so the prominences
    // visibly flicker.
    float promN = fbm(dir * 7.0 + vec3(uTime * 0.25, uTime * 0.4, 0.0));
    promN = smoothstep(0.55, 0.85, promN);
    vec3 promColor = vec3(1.0, 0.45, 0.18);

    float intensity = fres * (0.7 + wisp * 0.6) + promN * fres * 1.2;
    vec3 col = uColor + promColor * promN * fres;
    gl_FragColor = vec4(col * intensity, fres * 0.85);
  }
`,g3=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,v3=`
  uniform vec3 uColor;
  uniform float uAspect;     // width / height — so streaks don't squash
  uniform float uStreakPow;  // higher = thinner streaks
  varying vec2 vUv;
  void main() {
    // Center distance, with aspect-corrected X so a horizontal streak
    // and a vertical streak come out the same length regardless of
    // viewport shape.
    vec2 p = vUv - 0.5;
    p.x *= uAspect;
    float r = length(p);
    // Two orthogonal streaks via abs() of the two axes.
    float hStreak = pow(1.0 - smoothstep(0.0, 0.45, abs(p.y)), uStreakPow);
    float vStreak = pow(1.0 - smoothstep(0.0, 0.45, abs(p.x * 1.0)), uStreakPow);
    float streak = max(hStreak, vStreak);
    // Soft round halo at the very center.
    float halo = pow(1.0 - smoothstep(0.0, 0.5, r), 2.5);
    float a = clamp(streak * 0.55 + halo * 0.6, 0.0, 1.0);
    // Fade alpha toward the outer edge so the sprite doesn't have a
    // visible rectangular boundary.
    float edge = 1.0 - smoothstep(0.42, 0.5, r);
    gl_FragColor = vec4(uColor, a * edge);
  }
`,x3=`
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  void main() {
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,y3=`
  uniform float uTime;
  uniform vec3 uColor;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  ${cm}
  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    // Strong Fresnel — the chromosphere only really "lights up" at
    // the limb; the disc body hides it. fres power 4 keeps it thin.
    float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);

    // Patchy noise so the ring isn't perfectly smooth — real
    // prominences / spicules vary in brightness around the limb.
    vec3 dir = normalize(vWorldPos);
    float n = fbm(dir * 5.0 + vec3(uTime * 0.2, 0.0, uTime * 0.15));
    n = n * 0.5 + 0.5;
    float bright = fres * (0.55 + n * 0.55);

    gl_FragColor = vec4(uColor * bright, fres * (0.7 + n * 0.4));
  }
`;function o_({position:t,radius:e=.55,flareScale:n=6}){const i=new yt;i.name="sun";const r=new Se(new it(e,48,32),new mt({vertexShader:p3,fragmentShader:m3,uniforms:{uTime:{value:0}}}));i.add(r);const o=new Se(new it(e*1.05,48,32),new mt({vertexShader:x3,fragmentShader:y3,uniforms:{uTime:{value:0},uColor:{value:new Ue(16730648)}},transparent:!0,side:Ci,blending:dt,depthWrite:!1,depthTest:!1}));i.add(o);const s=new Se(new it(e*1.18,48,32),new mt({vertexShader:eh,fragmentShader:th,uniforms:{uTime:{value:0},uColor:{value:new Ue(16765050)}},transparent:!0,side:en,blending:dt,depthWrite:!1,depthTest:!1}));i.add(s);const a=new Se(new it(e*1.7,48,32),new mt({vertexShader:eh,fragmentShader:th,uniforms:{uTime:{value:0},uColor:{value:new Ue(16751162)}},transparent:!0,side:en,blending:dt,depthWrite:!1,depthTest:!1}));i.add(a);const l=new Se(new it(e*2.6,32,24),new mt({vertexShader:eh,fragmentShader:th,uniforms:{uTime:{value:0},uColor:{value:new Ue(16769216)}},transparent:!0,side:en,blending:dt,depthWrite:!1,depthTest:!1}));i.add(l);const c=new mt({vertexShader:g3,fragmentShader:v3,uniforms:{uColor:{value:new Ue(16771780)},uAspect:{value:1},uStreakPow:{value:2.4}},transparent:!0,blending:dt,depthWrite:!1,depthTest:!1}),u=new ol(new Vs({map:_3(),color:16770736,blending:dt,transparent:!0,depthWrite:!1,depthTest:!1}));u.scale.set(n*1.6,n*1.6,1),i.add(u),i.userData.flareMat=c,i.position.copy(t);const f=[r.material,o.material,s.material,a.material,l.material];return{group:i,disc:r,chromosphere:o,flare:u,update(d,p=1){for(const m of f)m.uniforms.uTime.value+=d;c.uniforms.uAspect.value=p},dispose(){r.geometry.dispose(),r.material.dispose(),o.geometry.dispose(),o.material.dispose(),s.geometry.dispose(),s.material.dispose(),a.geometry.dispose(),a.material.dispose(),l.geometry.dispose(),l.material.dispose(),c.dispose(),u.material.map&&u.material.map.dispose(),u.material.dispose()}}}function _3(t=256){const e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d"),i=t/2,r=n.createRadialGradient(i,i,0,i,i,i);r.addColorStop(0,"rgba(255,255,255,1.0)"),r.addColorStop(.18,"rgba(255,238,200,0.7)"),r.addColorStop(.45,"rgba(255,180,80,0.18)"),r.addColorStop(1,"rgba(255,120,40,0.0)"),n.fillStyle=r,n.fillRect(0,0,t,t);const o=new Bn(e);return o.colorSpace=Xt,o}function Mr(t,e,n){const i=Math.sin(t*127.1+e*311.7+n*74.7)*43758.5453;return i-Math.floor(i)}function nh(t){return t*t*(3-2*t)}function $f(t,e,n){const i=Math.floor(t),r=Math.floor(e),o=Math.floor(n),s=t-i,a=e-r,l=n-o,c=nh(s),u=nh(a),f=nh(l),d=Mr(i,r,o),p=Mr(i+1,r,o),m=Mr(i,r+1,o),v=Mr(i+1,r+1,o),g=Mr(i,r,o+1),h=Mr(i+1,r,o+1),y=Mr(i,r+1,o+1),x=Mr(i+1,r+1,o+1),_=d+(p-d)*c,E=m+(v-m)*c,T=g+(h-g)*c,w=y+(x-y)*c,b=_+(E-_)*u,O=T+(w-T)*u;return b+(O-b)*f}function nr(t,e,n,i=5){let r=0,o=.5,s=1;for(let a=0;a<i;a++)r+=o*($f(t*s,e*s,n*s)*2-1),s*=2.03,o*=.5;return r}function S3(t=1024,e=512){const n=document.createElement("canvas");n.width=t,n.height=e;const i=n.getContext("2d"),r=i.createImageData(t,e),o=r.data;function s(l,c){const u=Math.cos(c),f=Math.sin(c),d=Math.cos(l)*u,p=f,m=Math.sin(l)*u,v=nr(d*1.5,p*1.5,m*1.5,5),g=nr(d*5.5+11,p*5.5,m*5.5,3);return v*.8+g*.2}for(let l=0;l<e;l++){const u=(.5-l/e)*Math.PI,f=Math.abs(u);for(let d=0;d<t;d++){const p=(d/t-.5)*Math.PI*2,m=s(p,u),v=.08-f*.04,g=m>v,h=$f(Math.cos(p)*4,f*2.5,Math.sin(p)*4),y=f>1.22-h*.15,x=f>1.4-h*.1;let _,E,T;if(g)x?(_=235,E=240,T=248):y?(_=195+m*25,E=200+m*15,T=185+m*5):f<.35?$f(Math.cos(p)*3,f*2,Math.sin(p)*3)>.55?(_=200+m*30,E=175+m*25,T=110+m*20):(_=60+m*70,E=110+m*50,T=50+m*20):f<.85?(_=95+m*80,E=125+m*35,T=65+m*15):(_=130+m*30,E=110+m*20,T=85+m*10);else if(f>1.35)_=215,E=225,T=235;else if(f>1.1){const b=(f-1.1)/.25;_=30+b*180,E=70+b*150,T=120+b*110}else{const b=Math.max(0,v-m),O=Math.exp(-b*6),S=8,M=28,C=78,I=35,k=110,D=170;_=S+(I-S)*O,E=M+(k-M)*O,T=C+(D-C)*O}const w=(l*t+d)*4;o[w]=Math.min(255,Math.max(0,_|0)),o[w+1]=Math.min(255,Math.max(0,E|0)),o[w+2]=Math.min(255,Math.max(0,T|0)),o[w+3]=255}}i.putImageData(r,0,0);const a=new Bn(n);return a.colorSpace=Xt,a.anisotropy=8,a.wrapS=ur,a}function M3(t=512,e=256){const n=document.createElement("canvas");n.width=t,n.height=e;const i=n.getContext("2d"),r=i.createImageData(t,e),o=r.data;for(let a=0;a<e;a++){const c=(.5-a/e)*Math.PI;for(let u=0;u<t;u++){const f=(u/t-.5)*Math.PI*2,d=Math.cos(c),p=Math.cos(f)*d,m=Math.sin(c),v=Math.sin(f)*d,g=nr(p*3+50,m*3,v*3,5),h=1-Math.abs(c)*.8;let y=Math.max(0,(g+.05)*1.6)*h;y=Math.min(1,y),y=y*y;const x=(a*t+u)*4;o[x]=255,o[x+1]=255,o[x+2]=255,o[x+3]=y*255|0}}i.putImageData(r,0,0);const s=new Bn(n);return s.anisotropy=8,s.wrapS=ur,s}function w3(t=1024,e=512){const n=document.createElement("canvas");n.width=t,n.height=e;const i=n.getContext("2d"),r=i.createImageData(t,e),o=r.data;function s(c,u){const f=Math.cos(u),d=Math.cos(c)*f,p=Math.sin(u),m=Math.sin(c)*f,v=nr(d*1.5,p*1.5,m*1.5,5),g=nr(d*5.5+11,p*5.5,m*5.5,3),h=v*.8+g*.2,y=.08-Math.abs(u)*.04;return h-y}function a(c,u){const f=Math.cos(u),d=Math.cos(c)*f,p=Math.sin(u),m=Math.sin(c)*f;return nr(d*2.2+71,p*2.2,m*2.2,4)}for(let c=0;c<e;c++){const f=(.5-c/e)*Math.PI,d=Math.abs(f);for(let p=0;p<t;p++){const m=(p/t-.5)*Math.PI*2,v=s(m,f),g=a(m,f)*.5+.5,h=Math.max(0,1-Math.max(0,d-.95)*2),y=Math.max(0,Math.min(1,v*8)),x=Math.pow(g,2.5)*h*y,_=Math.cos(f),E=Math.cos(m)*_,T=Math.sin(f),w=Math.sin(m)*_,b=Math.pow(Math.max(0,nr(E*25,T*25,w*25,3)),4),O=Math.min(1,x+b*.6*x),S=Math.min(255,Math.floor(O*255)),M=(c*t+p)*4;o[M]=S,o[M+1]=S,o[M+2]=S,o[M+3]=255}}i.putImageData(r,0,0);const l=new Bn(n);return l.colorSpace=Bi,l.anisotropy=8,l.wrapS=ur,l}function b3(t=1024,e=512){const n=document.createElement("canvas");n.width=t,n.height=e;const i=n.getContext("2d"),r=i.createImageData(t,e),o=r.data;for(let a=0;a<e;a++){const l=(.5-a/e)*Math.PI;for(let c=0;c<t;c++){const u=(c/t-.5)*Math.PI*2,f=Math.cos(l),d=Math.cos(u)*f,p=Math.sin(l),m=Math.sin(u)*f,v=nr(d*1.5,p*1.5,m*1.5,5),g=nr(d*5.5+11,p*5.5,m*5.5,3),h=v*.8+g*.2,y=.08-Math.abs(l)*.04,x=Math.abs(l)>1.35;let _;x?_=.25:h<y?_=1:_=0;const E=(a*t+c)*4,T=_*255|0;o[E]=T,o[E+1]=T,o[E+2]=T,o[E+3]=255}}i.putImageData(r,0,0);const s=new Bn(n);return s.colorSpace=Bi,s.anisotropy=8,s.wrapS=ur,s}const Jg=`
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,E3=`
  uniform sampler2D uMap;        // daytime surface (continents + oceans)
  uniform sampler2D uNightMap;   // city lights, greyscale
  uniform sampler2D uSpecMap;    // 1 over ocean, 0 over land
  uniform vec3 uSunDir;
  uniform vec3 uAtmoColor;
  uniform vec3 uNightColor;
  uniform float uTime;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdL = dot(N, uSunDir);

    vec3 surface  = texture2D(uMap, vUv).rgb;
    float cityLit = texture2D(uNightMap, vUv).r;
    float ocean   = texture2D(uSpecMap, vUv).r;

    // Smooth terminator. The wide band (-0.20..0.25) lets the night
    // side linger so city lights read clearly along the rim.
    float day = smoothstep(-0.20, 0.25, NdL);

    // Warm twilight band — gaussian centered on NdL=0, so the rim of
    // the planet glows orange at the day/night boundary.
    float terminator = exp(-pow(NdL * 5.5, 2.0));
    vec3 twilight = vec3(1.0, 0.55, 0.28) * terminator * 0.55 * step(-0.25, NdL);

    // Atmospheric rim — only on the day side, strongest at the limb.
    float fresnel = 1.0 - max(dot(N, V), 0.0);
    float dayRim = smoothstep(-0.05, 0.55, NdL);
    vec3 atmoRim = uAtmoColor * pow(fresnel, 2.8) * dayRim * 0.75;

    // Ocean specular glint — a narrow highlight where the sun reflects
    // off water. Phong-ish: tight power on the half-vector. Only kicks
    // in on the day side, scaled by the ocean mask.
    vec3 H = normalize(uSunDir + V);
    float spec = pow(max(dot(N, H), 0.0), 64.0);
    vec3 oceanGlint = vec3(1.0, 0.95, 0.78) * spec * ocean * dayRim * 1.6;

    // Night side. Dim base + city lights scaled by the night factor so
    // cities glow more strongly where it's darkest, then soften as the
    // sun rises (you don't see streetlights at noon).
    float nightFactor = 1.0 - day;
    vec3 cityGlow = vec3(1.0, 0.78, 0.42) * cityLit * pow(nightFactor, 1.4) * 2.2;
    vec3 night = uNightColor * 0.45 + surface * 0.03 + cityGlow;

    vec3 lit = surface * day + twilight + atmoRim + oceanGlint;
    vec3 color = mix(night, lit, day);

    gl_FragColor = vec4(color, 1.0);
  }
`,T3=`
  uniform sampler2D uMap;
  uniform vec3 uSunDir;
  uniform float uTime;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  void main() {
    vec4 cloud = texture2D(uMap, vUv);
    if (cloud.a < 0.02) discard;
    vec3 N = normalize(vWorldNormal);
    float NdL = dot(N, uSunDir);
    float day = smoothstep(-0.10, 0.30, NdL);
    // Clouds catch more warm light at the terminator.
    float warm = exp(-pow(NdL * 5.0, 2.0)) * 0.5;
    vec3 tint = mix(vec3(0.7, 0.65, 0.85), vec3(1.0, 0.95, 0.85), day) + vec3(1.0, 0.55, 0.3) * warm;
    gl_FragColor = vec4(tint, cloud.a * (0.4 + day * 0.6));
  }
`,A3=`
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  void main() {
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,C3=`
  uniform vec3 uSunDir;
  uniform vec3 uAtmoColor;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    // Inverted normal because we're rendering BackSide — the visible
    // rim faces away from the camera, so flip N for the Fresnel.
    float fresnel = pow(1.0 - abs(dot(N, V)), 3.5);
    float dayRim = smoothstep(-0.05, 0.55, dot(N, uSunDir));
    gl_FragColor = vec4(uAtmoColor * fresnel * dayRim * 1.2, fresnel * dayRim * 0.95);
  }
`,R3=4,sc=new N(-1,0,0).normalize();function s_(t,e={}){var g;const n=(g=e.earthRadius)!=null?g:.5,i=new Ue(4886271),r=S3(1024,512),o=M3(512,256),s=w3(1024,512),a=b3(1024,512),l=new mt({vertexShader:Jg,fragmentShader:E3,uniforms:{uMap:{value:r},uNightMap:{value:s},uSpecMap:{value:a},uSunDir:{value:sc.clone()},uAtmoColor:{value:i.clone()},uNightColor:{value:new Ue(660516)},uTime:{value:0}}}),c=new Se(new it(n,96,64),l),u=new mt({vertexShader:Jg,fragmentShader:T3,uniforms:{uMap:{value:o},uSunDir:{value:sc.clone()},uTime:{value:0}},transparent:!0,depthWrite:!1}),f=new Se(new it(n*1.018,64,48),u),d=new mt({vertexShader:A3,fragmentShader:C3,uniforms:{uSunDir:{value:sc.clone()},uAtmoColor:{value:i.clone()}},transparent:!0,side:en,depthWrite:!1,blending:dt}),p=new Se(new it(n*1.07,64,48),d),m=e.skipSun?null:o_({position:new N(0,0,0),radius:.6,flareScale:5.5}),v=[c,f,p];return m&&v.push(m.group),t.add(...v),{earth:c,clouds:f,atmosphere:p,sun:m?m.group:null,sunController:m,sunDir:sc,sunDistance:R3,surfaceTex:r,cloudTex:o,setSunDir(h){l.uniforms.uSunDir.value.copy(h),u.uniforms.uSunDir.value.copy(h),d.uniforms.uSunDir.value.copy(h)},update(h,y=1){l.uniforms.uTime.value+=h,u.uniforms.uTime.value+=h,f.rotation.y+=h*.015,m&&m.update(h,y)},dispose(){const h=[c,f,p];m&&h.push(m.group),t.remove(...h),c.geometry.dispose(),l.dispose(),f.geometry.dispose(),u.dispose(),p.geometry.dispose(),d.dispose(),m&&m.dispose(),r.dispose(),o.dispose(),s.dispose(),a.dispose()}}}const Qo=1.5,Jo=12,P3=120,L3=30,ac={Wenchang:{lat:19.6,long:-110},Jiuquan:{lat:40.9,long:-100},Taiyuan:{lat:38.8,long:-112},Xichang:{lat:28.2,long:-102}},D3=98;function ev(t,e){return t==="SSO"?D3:Math.abs(e)}function I3(t){const e=new Gs;e.background=new Ue("#06080f");const n=new ln(45,1,.1,200);n.position.set(-3,2.5,6),n.lookAt(0,0,0);const i=sl(t,e,n,()=>{});e.add(new Ws(2241348,.6));const r=new Xa(16773336,1);r.position.set(0,0,0),r.target.position.set(Jo,0,0),e.add(r),e.add(r.target);const o=new Xa(8956620,.4);o.position.set(-4,-1,-3),e.add(o);const s=s_(e,{earthRadius:Qo,skipSun:!0}),a=new n_(20,20,16766074,6706466);a.material.transparent=!0,a.material.opacity=.35,a.material.depthWrite=!1,e.add(a);const l=new yt;e.add(l);const c=new ki().setFromEuler(new Ri(0,0,23.44*Math.PI/180,"XYZ")),u=new yt;u.quaternion.copy(c),u.position.set(Jo,0,0),l.add(u),e.remove(s.earth,s.clouds,s.atmosphere),u.add(s.earth,s.clouds,s.atmosphere);const f=.42,d=3,p=22,m=U3(512,256),v=new Se(new it(f,96,64),new Ft({map:m,roughness:.95,metalness:0,emissive:new Ue(3158080),emissiveIntensity:.55}));u.add(v);const g=new Se(new an(d-.012,d+.012,96),new tt({color:8949916,transparent:!0,opacity:.18,side:Pt,depthWrite:!1}));g.rotation.x=-Math.PI/2,u.add(g);const h=new yt;u.add(h);const y=new Se(new an(.04,.07,24),new tt({color:16766074,side:Pt,transparent:!0,opacity:.9}));y.rotation.x=-Math.PI/2,y.position.set(Qo*1.001,0,0),h.add(y);const x=new Se(new di(.01,.1,.01),new tt({color:16720962}));x.position.set(Qo*1.001+.02,.05,0),h.add(x);const _=new Se(new om(Qo*1.005,.004,8,96),new tt({color:6741486,transparent:!0,opacity:.55,depthWrite:!1}));_.rotation.x=Math.PI/2,u.add(_);const E=new lt().setFromPoints([new N(0,-Qo*1.6,0),new N(0,Qo*1.6,0)]),T=new Gr(E,new Hr({color:16746598,transparent:!0,opacity:.7}));u.add(T);const w=O3(),b=[],O=260,S=80;for(let J=0;J<O;J++){const pe=S*(.6+Math.random()*.4),se=Math.random(),he=Math.random(),Ve=2*Math.PI*se,ae=Math.acos(2*he-1),Te=pe*Math.sin(ae)*Math.cos(Ve),Le=pe*Math.sin(ae)*Math.sin(Ve),Be=pe*Math.cos(ae),De=Math.random();let Ye,Ze,ut;if(De<.6)Ye=.05+Math.random()*.05,Ze=.4+Math.random()*.25,ut=13426158;else if(De<.88){Ye=.1+Math.random()*.1,Ze=.7+Math.random()*.2;const K=Math.random();ut=K<.7?16777215:K<.9?16770752:12375807}else{Ye=.2+Math.random()*.15,Ze=1;const K=Math.random();ut=K<.5?16777215:K<.8?16773328:13164799}const j=new Vs({map:w,color:ut,transparent:!0,opacity:Ze,depthWrite:!1,blending:dt}),Ie=new ol(j);Ie.scale.set(Ye,Ye,1),Ie.position.set(Te,Le,Be),e.add(Ie),b.push(Ie)}const M=o_({position:new N(0,0,0),radius:1.1,flareScale:7.5});e.add(M.group);const C=new N(-Jo,0,0).normalize();s.setSunDir(C),n.position.set(Jo+3,2.5,6),n.lookAt(Jo,0,0);const{controls:I}=al(n,i.renderer,[Jo,0,0]),k=N3(t);k.setLegend([{color:"#ffd47a",label:"发射场"},{color:"#88aacc",label:"飞行轨迹"},{color:"#ffe080",label:"已飞路径"},{color:"#aef0ff",label:"次星"}]);const D=s3(u),L=u3(u);L.bind(t,n);let U="launch",P="idle",W=0;performance.now();let B={targetOrbit:"SSO",altitudeKm:500,launchPad:"Wenchang",weather:"CLEAR",rocketType:"cz8",primaryMassKg:1800,primaryVolumeM3:4.5,secCount:3,secMassKg:50,secEjectSpeed:1.5,speed:1},Z=Qg({targetOrbit:B.targetOrbit,altitudeKm:B.altitudeKm,launchPadKey:B.launchPad,weatherKey:B.weather,primaryPayload:{name:"主载荷",massKg:B.primaryMassKg,volumeM3:B.primaryVolumeM3},secondaryPayloads:B.secCount>0?[{name:"次星",massKg:B.secMassKg,volumeM3:.05,count:B.secCount}]:[]});function q(J){var he,Ve,ae,Te,Le,Be;Object.assign(B,J);const pe=(he=ac[B.launchPad])!=null?he:ac.Wenchang;h.rotation.y=pe.long*Math.PI/180,h.rotation.z=pe.lat*Math.PI/180,D.setRocketType(B.rocketType),D.setAltitude(B.altitudeKm),D.setLaunchSite(pe.lat,pe.long),D.setInclination(ev(B.targetOrbit,pe.lat)),D.setTargetOrbit(B.targetOrbit),D.setWeather(B.weather),Z=Qg({targetOrbit:B.targetOrbit,altitudeKm:B.altitudeKm,launchPadKey:B.launchPad,weatherKey:B.weather,primaryPayload:{name:"主载荷",massKg:B.primaryMassKg,volumeM3:B.primaryVolumeM3},secondaryPayloads:B.secCount>0?[{name:"次星",massKg:B.secMassKg,volumeM3:.05,count:B.secCount}]:[]});const se=Z.allEvaluations.find(De=>De.rocketId===B.rocketType);if(se&&!se.viable){const De=z(se,B.weather);D.setFailure(De,(se.failureReasons||[]).join("; "))}else D.setFailure(null,"");k.setEvalSummary({padName:(ae=(Ve=Vf[B.launchPad])==null?void 0:Ve.name)!=null?ae:B.launchPad,weatherName:(Le=(Te=Wf[B.weather])==null?void 0:Te.name)!=null?Le:B.weather,targetOrbit:`${B.targetOrbit} @ ${B.altitudeKm}km`,rocketType:B.rocketType,primaryMassKg:B.primaryMassKg,primaryVolumeM3:B.primaryVolumeM3,secCount:B.secCount,secMassKg:B.secMassKg,secEjectSpeed:B.secEjectSpeed,viable:(Be=Z.viableRockets[0])!=null?Be:null,allEvals:Z.allEvaluations})}function te(){const J=[];for(let pe=0;pe<B.secCount;pe++)J.push({name:`SAT-${pe+1}`,deployDelaySec:pe*15,ejectionSpeedMs:B.secEjectSpeed,ejectionAngleDeg:pe*23-30+(pe%2?5:-5)});return J}function V(J){var pe,se;if(W+=J,ne.update(P),P==="idle"){ie(W,J),I.update(),i.renderer.render(e,n);return}if(ie(W,J),U==="launch"){const he=Z.allEvaluations.find(ae=>ae.rocketId===B.rocketType);if(he==null?void 0:he.viable){const ae=D.update(J);if(k.setProgress(D.getProgress(),xe(ae)),k.setBlocked(!1),ae==="failed"?k.setFailureVisual(D.getFailureInfo().reason||"发射失败"):k.setFailureVisual(""),ae==="orbitInsertion"){const Te=(pe=ac[B.launchPad])!=null?pe:ac.Wenchang;L.addOrbitLayer({orbitAltitudeKm:B.altitudeKm,satellites:te(),minSafetyDistanceM:50,orbitType:B.targetOrbit,inclinationDeg:ev(B.targetOrbit,Te.lat)}),U="separation",P="orbiting",D.pause(),W=0,k.setMode("separation")}}else{const ae=D.update(J);k.setProgress(D.getProgress(),xe(ae)),k.setBlocked(!0,(se=he==null?void 0:he.failureReasons)!=null?se:["无可用评估"]),ae==="failed"?k.setFailureVisual(D.getFailureInfo().reason||"发射失败"):k.setFailureVisual("")}}else{L.update(J);const he=L.getSafetyReport();k.setSeparation({altitudeKm:B.altitudeKm,satelliteCount:B.secCount,closestApproachM:he.closestApproachM,closestPair:he.closestPair,timeOfClosestSec:he.timeOfClosestSec,isSafe:he.isSafe,minSafetyM:he.minSafetyM,wallTimeSec:L.getWallTime()})}I.update(),i.renderer.render(e,n)}const Q=new N(1,0,0),oe=new N,le=new N,Ae=new N,Oe=new N(3,2.5,6).normalize(),Ge=new N(3,2.5,6).length();function ie(J,pe){l.rotation.y+=pe*(2*Math.PI/P3);const se=pe*(2*Math.PI/L3);s.earth.rotation.y+=se,s.clouds.rotation.y+=se*1.2;const he=J/p*2*Math.PI,Ve=d*Math.cos(he),ae=d*Math.sin(he);v.position.set(Ve,0,ae),oe.set(-Ve,0,-ae).normalize(),v.quaternion.setFromUnitVectors(Q,oe),l.updateMatrixWorld(!0),u.getWorldPosition(le),I.target.copy(le),Ae.copy(le).negate().normalize(),s.setSunDir(Ae),r.target.position.copy(le),r.target.updateMatrixWorld();const Te=i.renderer.domElement.width/Math.max(1,i.renderer.domElement.height);s.update(pe,Te),M.update(pe,Te)}function xe(J){return{liftoff:"起飞",maxq:"Max-Q",ascent:"上升",stage1Sep:"一二级分离",fairingSep:"抛整流罩",stage2Burn:"二级燃烧",orbitInsertion:"入轨",failed:"发射失败"}[J]||J}function z(J,pe){if(pe==="STORM")return"maxq";const se=J.failureReasons||[];return se.some(he=>he.includes("超重"))?"pad":se.some(he=>he.includes("载荷超限"))?"ascent":se.some(he=>he.includes("整流罩体积"))?"fairing":se.some(he=>he.includes("槽位"))?"orbit":"ascent"}function de(J){q(J)}function ve(J){B.speed=J,D.setSpeed(J),L.setSpeed(J)}function be(){D.reset(),L.reset(),U="launch",P="idle",k.setMode("launch"),k.setProgress(0,"起飞"),k.setBlocked(!1)}function me(){D.reset(),D.play(),P="playing",U="launch"}function Ce(){D.pause(),P="paused"}function we(){D.play(),P="playing"}function F(){return P}function R(J){const pe=document.createElement("div");pe.className="absolute safe-bottom-20 right-4 z-20 glass-panel flex gap-2 px-3 py-2 pointer-events-none",J.appendChild(pe);const se=document.createElement("button");se.type="button",se.className="pointer-events-auto px-3 py-1.5 rounded-md text-sm font-medium transition-colors",pe.appendChild(se);const he=document.createElement("button");he.type="button",he.textContent="🗑️ 重置",he.className="pointer-events-auto px-3 py-1.5 rounded-md text-sm font-medium transition-colors bg-slate-700 hover:bg-slate-600 text-white",he.addEventListener("click",()=>be()),pe.appendChild(he);let Ve=null;function ae(Le){if(Le===Ve)return;Ve=Le;const{text:Be,classes:De}=Te(Le);se.textContent=Be,se.className=`pointer-events-auto px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${De}`,se.onclick=null,Le==="idle"?se.onclick=()=>me():Le==="playing"?se.onclick=()=>Ce():Le==="paused"?se.onclick=()=>we():Le==="orbiting"&&(se.onclick=()=>me())}function Te(Le){switch(Le){case"idle":return{text:"🚀 发射",classes:"bg-emerald-600 hover:bg-emerald-500 text-white"};case"playing":return{text:"⏸ 暂停",classes:"bg-amber-600 hover:bg-amber-500 text-white"};case"paused":return{text:"▶ 继续",classes:"bg-sky-600 hover:bg-sky-500 text-white"};case"orbiting":return{text:"🔄 再发射",classes:"bg-emerald-600 hover:bg-emerald-500 text-white"};default:return{text:"🚀 发射",classes:"bg-emerald-600 hover:bg-emerald-500 text-white"}}}return ae(P),{update(Le){ae(Le)},dispose(){pe.parentNode&&pe.parentNode.removeChild(pe)}}}function X(J){const pe=Math.max(.1,Math.min(10,J)),se=n.position.clone().sub(I.target);se.lengthSq()<1e-6&&se.copy(Oe),se.normalize(),n.position.copy(I.target).add(se.multiplyScalar(Ge/pe)),I.update()}const ne=R(t);function fe(){D.dispose(),L.dispose(),s.dispose(),M.dispose(),e.remove(l),y.geometry.dispose(),y.material.dispose(),x.geometry.dispose(),x.material.dispose();for(const J of b)e.remove(J),J.material.dispose();w.dispose(),v.geometry.dispose(),v.material.dispose(),m.dispose(),g.geometry.dispose(),g.material.dispose(),k.dispose(),ne.dispose(),I.dispose(),i.dispose()}return q({}),{render:V,setConfig:de,setSpeed:ve,setZoom:X,launch:me,pause:Ce,resume:we,resetAll:be,getLaunchState:F,dispose:fe}}function N3(t){const e=document.createElement("div");e.className="absolute top-16 left-3 z-20 glass-panel px-3 py-2 text-xs leading-relaxed pointer-events-none rl-hud",t.appendChild(e);const n=document.createElement("div");n.className="rl-hud__title",n.textContent="🚀 火箭任务控制台",e.appendChild(n);const i=document.createElement("div");i.className="rl-progress";const r=document.createElement("div");r.className="rl-progress__track";const o=document.createElement("div");o.className="rl-progress__fill",r.appendChild(o);const s=document.createElement("span");s.className="rl-progress__text",i.append(r,s),e.appendChild(i);const a=document.createElement("div");a.className="rl-stage",e.appendChild(a);const l=document.createElement("div");l.className="rl-env",e.appendChild(l);const c=document.createElement("div");c.className="rl-rocket",e.appendChild(c);const u=document.createElement("div");u.className="rl-section",e.appendChild(u);const f=document.createElement("div");f.className="rl-section",f.dataset.hidden="true",e.appendChild(f);const d=document.createElement("div");d.className="rl-legend",e.appendChild(d);let p="launch",m=null,v=null,g=0,h="",y=!1,x=[],_="";function E(I){d.innerHTML=I.map(k=>`<div><span class="rl-legend__dot" style="background:${k.color}"></span>${k.label}</div>`).join("")}function T(I,k){g=I,h=k,C()}function w(I){m=I;const k=I.allEvals.find(D=>D.rocketId===I.rocketType);k&&k.viable&&(y=!1,x=[]),C()}function b(I){v=I,C()}function O(I){p=I,f.dataset.hidden=I==="separation"?"false":"true",C()}function S(I,k=[]){y=I,x=k,C()}function M(I){_=I,C()}function C(){if(i.dataset.state=y?"blocked":"ok",o.style.width=`${Math.max(0,Math.min(1,g))*100}%`,s.textContent=`${Math.floor(g*100)}%`,a.dataset.state=y?"blocked":"ok",y&&x.length){a.replaceChildren();const I=document.createElement("span");I.textContent=`⛔ ${h}`;const k=document.createElement("span");k.className="rl-stage__reasons",k.textContent=x.join(" · "),a.append(I,k)}else a.textContent=h;if(_){const I=document.createElement("span");I.className="rl-stage__failure",I.textContent=`💥 ${_}`,a.appendChild(I)}if(m){l.style.whiteSpace="pre-line",l.textContent=`${m.padName} · ${m.weatherName}
${m.targetOrbit}`;const I=(m.rocketType||"cz8").toUpperCase();c.innerHTML=`🚀 ${I} · 主载荷 <span class="rl-highlight">${m.primaryMassKg}kg</span> / ${m.primaryVolumeM3}m³ · 次星 ×${m.secCount} @ ${m.secEjectSpeed}m/s`;const k=m.allEvals.find(D=>D.rocketId===m.rocketType);if(k&&k.viable){const D=k.marginal?"rl-warn":"rl-ok",L=k.marginal?"⚠":"✓";u.innerHTML=`<div><span class="${D}">${L} ${k.rocketName}</span></div><div>利用率 ${k.metrics.loadFactorPercentage} · 成功率 ${k.estimatedSuccessRate}</div><div class="rl-dim">剩余裕度 ${k.metrics.remainingMassMarginKg} kg</div>`}else if(k){const D=(k.failureReasons||[]).join("; "),L=m.allEvals.filter(U=>U.viable).map(U=>U.rocketId.toUpperCase()).join(", ")||"无";u.innerHTML=`<div><span class="rl-err">✗ ${(k.rocketId||"").toUpperCase()} 不适用</span></div><div class="rl-dim">${D||"原因未知"}</div><div class="rl-dimmer">其他可用: ${L}</div>`}else u.innerHTML='<span class="rl-dim">无数据</span>'}if(v&&p==="separation"){const I=v.isSafe?"rl-ok":"rl-err",k=v.isSafe?"✓":"✗",D=v.closestPair?`${v.closestPair[0]} ↔ ${v.closestPair[1]}`:"—",L=v.closestApproachM.toFixed?v.closestApproachM.toFixed(1):v.closestApproachM,U=v.inclinationDeg!=null?` · i=${v.inclinationDeg}°`:"";f.innerHTML=`🛰 分离阶段 · T+${v.wallTimeSec.toFixed(1)}s<br/>轨道 ${v.orbitType} @ ${v.orbitAltitudeKm}km${U}<br/>次星 ${v.satelliteCount} 颗<br/>最小距离 <span class="${I}">${L}m ${k}</span><br/><span class="rl-dim">最接近对 ${D}</span><br/><span class="rl-dim">@ T+${(v.timeOfClosestSec/60).toFixed(1)}min</span>`}}return{setLegend:E,setProgress:T,setEvalSummary:w,setSeparation:b,setMode:O,setBlocked:S,setFailureVisual:M,dispose(){e.parentNode&&e.parentNode.removeChild(e)}}}function U3(t=512,e=256){const n=document.createElement("canvas");n.width=t,n.height=e;const i=n.getContext("2d"),r=i.createImageData(t,e),o=r.data;function s(f,d,p){const m=Math.sin(f*127.1+d*311.7+p*74.7)*43758.5453;return m-Math.floor(m)}function a(f){return f*f*(3-2*f)}function l(f,d,p){const m=Math.floor(f),v=Math.floor(d),g=Math.floor(p),h=f-m,y=d-v,x=p-g,_=a(h),E=a(y),T=a(x),w=s(m,v,g),b=s(m+1,v,g),O=s(m,v+1,g),S=s(m+1,v+1,g),M=s(m,v,g+1),C=s(m+1,v,g+1),I=s(m,v+1,g+1),k=s(m+1,v+1,g+1),D=w+(b-w)*_,L=O+(S-O)*_,U=M+(C-M)*_,P=I+(k-I)*_,W=D+(L-D)*E,B=U+(P-U)*E;return W+(B-W)*T}function c(f,d,p,m){let v=0,g=.5,h=1;for(let y=0;y<m;y++)v+=g*(l(f*h,d*h,p*h)*2-1),h*=2.03,g*=.5;return v}for(let f=0;f<e;f++){const d=(.5-f/e)*Math.PI,p=Math.cos(d),m=Math.sin(d);for(let v=0;v<t;v++){const g=(v/t-.5)*Math.PI*2,h=Math.cos(g)*p,y=m,x=Math.sin(g)*p,_=c(h*1.4+41,y*1.4,x*1.4,4),E=Math.max(0,_+.05)*2,T=.62-E*.3,w=c(h*5+7,y*5,x*5,3)*.07;let b=Math.max(0,Math.min(1,T+w));const O=c(h*22,y*22,x*22,3),S=Math.pow(Math.max(0,O),4)*.35*(1-E*.6);b=Math.min(1,b+S);const M=b*200+35,C=b*198+33,I=b*188+38,k=(f*t+v)*4;o[k]=Math.min(255,M|0),o[k+1]=Math.min(255,C|0),o[k+2]=Math.min(255,I|0),o[k+3]=255}}i.putImageData(r,0,0);const u=new Bn(n);return u.colorSpace=Xt,u.anisotropy=8,u.wrapS=ur,u}function O3(){const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d"),i=64/2,r=64/2,o=n.createRadialGradient(i,r,0,i,r,i);o.addColorStop(0,"rgba(255, 255, 255, 1.0)"),o.addColorStop(.3,"rgba(255, 255, 255, 0.55)"),o.addColorStop(.65,"rgba(255, 255, 255, 0.15)"),o.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=o,n.fillRect(0,0,64,64);const s=new Bn(e);return s.colorSpace=Xt,s.minFilter=Wt,s.magFilter=Wt,s}function F3(t){const e=I3(t);let n=performance.now(),i=null;const r=o=>{const s=(o-n)/1e3;n=o,e.render(s),i=requestAnimationFrame(r)};return i=requestAnimationFrame(r),{setSpeed(o){e.setSpeed(o)},setZoom(o){e.setZoom(o)},update(o){e.setConfig(o)},reset(){e.resetAll()},launch(){e.launch()},pause(){e.pause()},resume(){e.resume()},getLaunchState(){return e.getLaunchState()},dispose(){i!==null&&(cancelAnimationFrame(i),i=null),e.dispose()}}}const z3=Object.freeze(Object.defineProperty({__proto__:null,createRocketLaunch:F3},Symbol.toStringTag,{value:"Module"}));function k3(t,e){var f;const{A:n,period:i}=t,r=t.zRatio,o=(f=t.phaseOffset)!=null?f:0,s=i,a=2*Math.PI*e/s+o,l=n*Math.sin(a),c=n*.3*Math.sin(a),u=n*r*Math.sin(a+o);return[c,l,u]}function B3(t){return function(){let e=t+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const H3=["+X","-X","+Y","-Y","+Z","-Z"],G3=[1,1,.55,.55,1,1];function cl(t=512){const e=[];for(let i=0;i<6;i++)e.push(V3(t,H3[i],G3[i]));const n=new Eu(e);return n.needsUpdate=!0,n.colorSpace=Xt,n}function V3(t,e,n){const i=document.createElement("canvas");i.width=t,i.height=t;const r=i.getContext("2d"),o=B3(12648430+e.charCodeAt(0)),s=r.createRadialGradient(t/2,t/2,t*.1,t/2,t/2,t*.7);if(s.addColorStop(0,"#040614"),s.addColorStop(1,"#01020a"),r.fillStyle=s,r.fillRect(0,0,t,t),n>.3){const f=t*.5+(o()-.5)*t*.15,d=t*.4,p=r.createLinearGradient(0,f-d/2,0,f+d/2);p.addColorStop(0,"rgba(60, 70, 130, 0)"),p.addColorStop(.4,`rgba(80, 90, 160, ${.22*n})`),p.addColorStop(.55,`rgba(150, 130, 200, ${.35*n})`),p.addColorStop(.7,`rgba(100, 80, 140, ${.18*n})`),p.addColorStop(1,"rgba(40, 50, 100, 0)"),r.fillStyle=p,r.fillRect(0,0,t,t);for(let m=0;m<130;m++){const v=o()*t,g=f+(o()-.5)*d,h=.3+o()*.4,y=o()<.9?.8:1.4,x=`${Math.floor(h*255)},${Math.floor(h*240)},${Math.floor(h*230)}`,_=r.createRadialGradient(v,g,0,v,g,y*2.5);_.addColorStop(0,`rgba(${x},0.55)`),_.addColorStop(1,`rgba(${x},0)`),r.fillStyle=_,r.beginPath(),r.arc(v,g,y*2.5,0,Math.PI*2),r.fill(),r.fillStyle=`rgba(${x},0.85)`,r.beginPath(),r.arc(v,g,y,0,Math.PI*2),r.fill()}}const a=6;for(let f=0;f<a;f++){const d=o()*t,p=o()*t,m=70+o()*110,v=o();let g;v<.4?g=[120,70,180]:v<.7?g=[60,130,200]:g=[200,140,70];const h=r.createRadialGradient(d,p,0,d,p,m);h.addColorStop(0,`rgba(${g[0]},${g[1]},${g[2]},0.10)`),h.addColorStop(.4,`rgba(${g[0]},${g[1]},${g[2]},0.06)`),h.addColorStop(.8,`rgba(${g[0]},${g[1]},${g[2]},0.015)`),h.addColorStop(1,`rgba(${g[0]},${g[1]},${g[2]},0)`),r.fillStyle=h,r.fillRect(0,0,t,t)}const l=220;for(let f=0;f<l;f++){const d=o()*t,p=o()*t,m=.22+o()*.3,v=`${Math.floor(m*255)},${Math.floor(m*250)},${Math.floor(m*245)}`,g=r.createRadialGradient(d,p,0,d,p,2.2);g.addColorStop(0,`rgba(${v},0.65)`),g.addColorStop(1,`rgba(${v},0)`),r.fillStyle=g,r.beginPath(),r.arc(d,p,2.2,0,Math.PI*2),r.fill(),r.fillStyle=`rgba(${v},0.9)`,r.beginPath(),r.arc(d,p,.8,0,Math.PI*2),r.fill()}const c=60;for(let f=0;f<c;f++){const d=o()*t,p=o()*t,m=.55+o()*.35,v=o();let g;v<.65?g=[m,m,m]:v<.85?g=[m,m*.92,m*.75]:g=[m*.85,m*.65,m*.55];const h=`${Math.floor(g[0]*255)},${Math.floor(g[1]*255)},${Math.floor(g[2]*255)}`,y=r.createRadialGradient(d,p,0,d,p,5);y.addColorStop(0,`rgba(${h},0.55)`),y.addColorStop(.4,`rgba(${h},0.25)`),y.addColorStop(1,`rgba(${h},0)`),r.fillStyle=y,r.beginPath(),r.arc(d,p,5,0,Math.PI*2),r.fill(),r.fillStyle=`rgba(${h},0.95)`,r.beginPath(),r.arc(d,p,1.4,0,Math.PI*2),r.fill()}const u=8;for(let f=0;f<u;f++){const d=o()*t,p=o()*t,m=.95+o()*.05,v=o();let g;v<.5?g=[m,m,m]:v<.8?g=[m,m*.85,m*.55]:g=[m*.7,m*.8,m];const h=`${Math.floor(g[0]*255)},${Math.floor(g[1]*255)},${Math.floor(g[2]*255)}`,y=r.createRadialGradient(d,p,0,d,p,14);y.addColorStop(0,`rgba(${h},0.55)`),y.addColorStop(.3,`rgba(${h},0.30)`),y.addColorStop(.7,`rgba(${h},0.08)`),y.addColorStop(1,`rgba(${h},0)`),r.fillStyle=y,r.beginPath(),r.arc(d,p,14,0,Math.PI*2),r.fill(),r.fillStyle=`rgba(${h},1.0)`,r.beginPath(),r.arc(d,p,2,0,Math.PI*2),r.fill();const x=18,_=.7,E=r.createLinearGradient(d-x,p,d+x,p);E.addColorStop(0,`rgba(${h},0)`),E.addColorStop(.45,`rgba(${h},0.4)`),E.addColorStop(.5,`rgba(${h},0.5)`),E.addColorStop(.55,`rgba(${h},0.4)`),E.addColorStop(1,`rgba(${h},0)`),r.fillStyle=E,r.fillRect(d-x,p-_/2,x*2,_);const T=r.createLinearGradient(d,p-x,d,p+x);T.addColorStop(0,`rgba(${h},0)`),T.addColorStop(.45,`rgba(${h},0.4)`),T.addColorStop(.5,`rgba(${h},0.5)`),T.addColorStop(.55,`rgba(${h},0.4)`),T.addColorStop(1,`rgba(${h},0)`),r.fillStyle=T,r.fillRect(d-_/2,p-x,_,x*2)}return i}const W3=`
  attribute float lineUv;
  varying float vUv;
  void main() {
    vUv = lineUv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,$3=`
  uniform float uTime;
  uniform vec3  uColor;
  uniform float uPulseSpeed;
  uniform float uPulseRepeat;
  uniform float uPulseWidth;
  varying float vUv;

  void main() {
    float progress = fract(vUv * uPulseRepeat - uTime * uPulseSpeed);
    float pulse = smoothstep(0.0, uPulseWidth, progress)
                * smoothstep(uPulseWidth * 2.0, uPulseWidth, progress);
    vec3 col = mix(uColor * 0.2, uColor * 2.5, pulse);
    float a  = mix(0.25, 0.95, pulse);
    gl_FragColor = vec4(col, a);
  }
`;function j3(t){const e=new Gs;e.background=cl(512);const n=new ln(58,1,.1,500);n.position.set(-1.5,2.6,9),n.lookAt(1.5,.4,0);const i=sl(t,e,n,()=>{}),r=X3();t.appendChild(r.root),e.add(new Ws(2241348,.25));const o=new Xa(16773848,1.4);o.position.set(0,0,0),o.target.position.set(1,0,0),e.add(o),e.add(o.target);const s=s_(e,{earthRadius:.5}),{earth:a}=s,l=4,c=new yt;e.add(c);const u=new yt;u.position.set(l,0,0),c.add(u),e.remove(s.earth,s.clouds,s.atmosphere),u.add(s.earth,s.clouds,s.atmosphere);const f=new Se(new an(l-.04,l+.04,128),new tt({color:6719743,side:Pt,transparent:!0,opacity:.25}));f.rotation.x=-Math.PI/2,e.add(f);const d=1.2,p=new Se(new an(d-.04,d+.04,96),new tt({color:11579584,side:Pt,transparent:!0,opacity:.3}));p.rotation.x=-Math.PI/2,u.add(p);const m=new Se(new it(9,24,16),new tt({color:3359914,wireframe:!0,transparent:!0,opacity:.1}));e.add(m);const{controls:v,setZoom:g}=al(n,i.renderer,[0,0,0]),h=.1,y=new Se(new it(h,48,32),new Ft({color:11579584,roughness:.85,metalness:0}));y.position.set(d,0,0),u.add(y);const x=new yt,_=new tt({color:13684948,transparent:!0,opacity:.5});for(let de=0;de<18;de++){const ve=Math.acos(2*Math.random()-1),be=Math.random()*Math.PI*2,me=h*.999,Ce=me*Math.sin(ve)*Math.cos(be),we=me*Math.cos(ve),F=me*Math.sin(ve)*Math.sin(be);if(Ce<-.02)continue;const R=.006+Math.random()*.014,X=new Se(new it(R,8,6),_);X.position.set(Ce,we,F),x.add(X)}y.add(x);const E=new Se(new ai(.04,.06,.08,12),new Ft({color:16769152,roughness:.6}));E.position.set(h+.03,0,0),y.add(E);const T=.4,w=30,b=.3,O=.15,S=new yt;S.add(new Se(new di(.06,.06,.08),new Ft({color:13150312,metalness:.55,roughness:.45})));const M=new Ft({color:1713472,metalness:.4,roughness:.35,emissive:660784,emissiveIntensity:.25});for(const de of[-1,1]){const ve=new Se(new di(.32,.004,.09),M);ve.position.y=de*.16,S.add(ve)}const C=new Se(new ai(.004,.004,.06,6),new Ft({color:9474192,metalness:.55,roughness:.4}));C.position.x=-.05,S.add(C);const I=new Se(new it(.11,32,16,0,Math.PI*2,0,Math.PI/5.5),new Ft({color:16448240,metalness:.2,roughness:.4,side:Pt}));I.position.x=-.1,I.rotation.z=-Math.PI/2,S.add(I);const k=new Se(new ai(.012,.022,.025,8),new Ft({color:16769152,metalness:.6,roughness:.35}));k.position.set(-.16,0,0),k.rotation.z=Math.PI/2,S.add(k),S.scale.setScalar(.95),u.add(S);const D=96,L=new Float32Array(D*3),U=new Float32Array(D*3),P=new lt;P.setAttribute("position",new ht(L,3)),P.setAttribute("color",new ht(U,3)),P.setDrawRange(0,0);const W=new Hr({vertexColors:!0,transparent:!0,blending:dt,depthWrite:!1}),B=new Gr(P,W);B.frustumCulled=!1,u.add(B);let Z=0;const q=new Se(new it(.025,8,8),new tt({color:6750122,transparent:!0,opacity:.6}));u.add(q);function te(de,ve,be){const me=new Float32Array(6),Ce=new Float32Array([0,1]),we=new lt;we.setAttribute("position",new ht(me,3)),we.setAttribute("lineUv",new ht(Ce,1));const F=new mt({uniforms:{uTime:{value:0},uColor:{value:new Ue(be)},uPulseSpeed:{value:2},uPulseRepeat:{value:6},uPulseWidth:{value:.25}},vertexShader:W3,fragmentShader:$3,transparent:!0,blending:dt,depthWrite:!1}),R=new Gr(we,F);return e.add(R),{mat:F,update(){const X=de(),ne=ve();me[0]=X[0],me[1]=X[1],me[2]=X[2],me[3]=ne[0],me[4]=ne[1],me[5]=ne[2],we.attributes.position.needsUpdate=!0},setTime(X){F.uniforms.uTime.value=X},setPulseSpeed(X){F.uniforms.uPulseSpeed.value=X},setPulseRepeat(X){F.uniforms.uPulseRepeat.value=X},setPulseWidth(X){F.uniforms.uPulseWidth.value=X},setColor(X){F.uniforms.uColor.value.set(X)},dispose(){we.dispose(),F.dispose(),e.remove(R)}}}const V=te(()=>{const de=new N;return s.earth.getWorldPosition(de),de.toArray()},()=>{const de=new N;return S.getWorldPosition(de),de.toArray()},16735100),Q=te(()=>{const de=new N;return S.getWorldPosition(de),de.toArray()},()=>{const de=new N;return E.getWorldPosition(de),de.toArray()},11464959),oe=12,le=6,Ae=90,Oe=120,Ge=new N;function ie(de,ve){const be=Math.cos(ve),me=Math.sin(ve);return[de[0]*be-de[2]*me,de[1],de[0]*me+de[2]*be]}function xe(de,ve=1/60){const be=de/oe*2*Math.PI,me=de/le*2*Math.PI,Ce=de/Ae*2*Math.PI,we=de/Oe*2*Math.PI;c.rotation.y=Ce,s.sun.rotation.y=we;const F=Math.cos(Ce),R=Math.sin(Ce),X=l*F,ne=l*R;Ge.set(-X,0,-ne).normalize(),s.setSunDir(Ge),o.target.position.set(X,0,ne);const fe=d*Math.cos(be),J=d*Math.sin(be);y.position.set(fe,0,J),y.rotation.y=be,a.rotation.y=me,s.update(ve);const pe=d+O;q.position.set(pe*Math.cos(be),0,pe*Math.sin(be));const se=k3({A:T,period:w,zRatio:b},de),he=[O+se[0],se[1],se[2]],Ve=ie(he,be);S.position.set(Ve[0],Ve[1],Ve[2]);const Te=Z*3;L[Te]=Ve[0],L[Te+1]=Ve[1],L[Te+2]=Ve[2],Z=Math.min(Z+1,D),Z===D&&(L.copyWithin(0,3,D*3),Z=D-1),P.attributes.position.needsUpdate=!0,P.setDrawRange(0,Z);for(let Le=0;Le<Z;Le++){const Be=Le/Math.max(1,Z-1);U[Le*3]=.6+.4*Be,U[Le*3+1]=.15+.2*Be,U[Le*3+2]=.2+.3*Be}P.attributes.color.needsUpdate=!0,V.update(),Q.update(),V.setTime(de),Q.setTime(de),v.update(),i.renderer.render(e,n)}function z(){i.dispose(),s.dispose(),y.geometry.dispose(),y.material.dispose(),E.geometry.dispose(),E.material.dispose(),S.traverse(de=>{de.geometry&&de.geometry.dispose(),de.material&&de.material.dispose()}),B.geometry.dispose(),B.material.dispose(),q.geometry.dispose(),q.material.dispose(),p.geometry.dispose(),p.material.dispose(),f.geometry.dispose(),f.material.dispose(),m.geometry.dispose(),m.material.dispose(),V.dispose(),Q.dispose(),v.dispose(),e.remove(o,o.target,c),e.background&&e.background.dispose&&e.background.dispose(),e.background=null,r.dispose()}return{render:xe,setZoom:g,setEqPulseSpeed:V.setPulseSpeed,setEqPulseRepeat:V.setPulseRepeat,setEqPulseWidth:V.setPulseWidth,setEqColor:V.setColor,setQcPulseSpeed:Q.setPulseSpeed,setQcPulseRepeat:Q.setPulseRepeat,setQcPulseWidth:Q.setPulseWidth,setQcColor:Q.setColor,dispose:z}}function X3(){const t=document.createElement("div");t.className="absolute top-16 right-3 z-20 glass-panel pointer-events-none max-w-[min(260px,calc(100vw-24px))] md:max-w-[320px]",t.style.fontFamily='-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif',t.style.color="#e7e7ea",t.style.fontSize="11px",t.style.lineHeight="1.55";const e=document.createElement("button");e.className="w-full text-left px-3 py-2 pointer-events-auto flex items-center justify-between",e.style.background="transparent",e.style.border="none",e.style.color="#ff5b7c",e.style.fontWeight="600",e.style.fontSize="13px",e.style.letterSpacing="0.04em",e.style.cursor="pointer",e.style.WebkitTapHighlightColor="transparent",e.style.userSelect="none",e.style.touchAction="manipulation",t.appendChild(e);const n=document.createElement("span");n.textContent="🌙 鹊桥中继 · 实现方案",e.appendChild(n);const i=document.createElement("span");i.style.transition="transform 0.2s",i.style.fontSize="10px",i.style.color="#ff5b7c",i.textContent="▾",e.appendChild(i);const r=document.createElement("div");r.className="px-3 pb-3",r.style.display="",r.innerHTML=`
    <div style="margin-bottom:8px">
      <div style="color:#ff5b7c;font-weight:600;margin-bottom:3px">为什么需要中继?</div>
      <div style="opacity:0.85">2019 年嫦娥四号首次着陆月背。月体本身阻挡无线电,地球无法直接联系月背探测器,必须借助中间卫星转发信号。</div>
    </div>
    <div style="margin-bottom:8px">
      <div style="color:#ff5b7c;font-weight:600;margin-bottom:3px">为什么是地月 L2?</div>
      <div style="opacity:0.85">L2 位于月球身后约 6.5 万公里,在此点上卫星可同时<span style="color:#aef0ff">看见地球</span>和<span style="color:#ff5b7c">看见月背</span>。Lagrange 平衡点处引力与离心力抵消,卫星几乎"悬停"。</div>
    </div>
    <div style="margin-bottom:8px">
      <div style="color:#ff5b7c;font-weight:600;margin-bottom:3px">为什么是 Halo 晕轨道?</div>
      <div style="opacity:0.85">L2 本身不稳定,实际任务采用小幅绕 L2 的 Lissajous / Halo 轨道,周期 ~14 天,既稳定几何,又避免长期被月影遮挡。</div>
    </div>
    <div style="margin-bottom:8px">
      <div style="color:#ff5b7c;font-weight:600;margin-bottom:3px">鹊桥号本体</div>
      <div style="opacity:0.85">2018.5.21 长征四号丙发射,质量 ~425 kg。搭载 <span style="color:#fafaf0">4.2 m 伞状抛物面天线</span>(国内最大深空通信天线)、<span style="color:#7fa8ff">双翼太阳板</span>,目前仍在运行。同箭搭载龙江二号微卫星绕月。</div>
    </div>
    <div style="margin-bottom:8px">
      <div style="color:#ff5b7c;font-weight:600;margin-bottom:3px">本场景对应关系</div>
      <div style="opacity:0.85;margin-bottom:4px">
        <span style="color:#ffd07a">☀</span> 太阳(场景原点)<br/>
        <span style="color:#aef0ff">🌐</span> 地球(沿轨道环绕)<br/>
        <span style="color:#c0c0c0">🌙</span> 月球(地球本地坐标系内)<br/>
        <span style="color:#ff4060">📡</span> 鹊桥(L2 + halo 振荡)<br/>
        <span style="color:#ffe080">🚀</span> 嫦娥四号着陆器(月背)
      </div>
      <div style="opacity:0.85">链路:
        <span style="color:#ff5b7c">地球 ↔ 鹊桥</span>、
        <span style="color:#aef0ff">鹊桥 ↔ 着陆器</span>。
        <span style="opacity:0.6">(脉冲速度/颜色可在左侧 lil-gui 调整)</span>
      </div>
    </div>
  `,t.appendChild(r);let o=!1;return e.addEventListener("click",()=>{o=!o,r.style.display=o?"none":"",i.style.transform=o?"rotate(-90deg)":"rotate(0deg)"}),{root:t,dispose(){t.parentNode&&t.parentNode.removeChild(t)}}}function Y3(t){const e=j3(t);let n=0,i=1,r=2,o=2.5,s=performance.now(),a;const l=c=>{const u=(c-s)/1e3;s=c,n+=u*i,e.render(n),a=requestAnimationFrame(l)};return a=requestAnimationFrame(l),{setSpeed(c){i=c,e.setEqPulseSpeed(r*i),e.setQcPulseSpeed(o*i)},setZoom(c){e.setZoom(c)},update(c){"eqSpeed"in c&&(r=c.eqSpeed,e.setEqPulseSpeed(c.eqSpeed*i)),"eqRepeat"in c&&e.setEqPulseRepeat(c.eqRepeat),"eqWidth"in c&&e.setEqPulseWidth(c.eqWidth),"eqColor"in c&&e.setEqColor(c.eqColor),"qcSpeed"in c&&(o=c.qcSpeed,e.setQcPulseSpeed(c.qcSpeed*i)),"qcRepeat"in c&&e.setQcPulseRepeat(c.qcRepeat),"qcWidth"in c&&e.setQcPulseWidth(c.qcWidth),"qcColor"in c&&e.setQcColor(c.qcColor)},dispose(){cancelAnimationFrame(a),e.dispose()}}}const q3=Object.freeze(Object.defineProperty({__proto__:null,createQueqiaoRelay:Y3},Symbol.toStringTag,{value:"Module"})),K3=(t,e,n)=>{const i=t[e];return i?typeof i=="function"?i():Promise.resolve(i):new Promise((r,o)=>{(typeof queueMicrotask=="function"?queueMicrotask:setTimeout)(o.bind(null,new Error("Unknown variable dynamic import: "+e+(e.split("/").length!==n?". Note that variables only represent file names one level deep.":""))))})};function Z3(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function jf(t,e,n,i,r){const o=performance.now();function s(a){const l=Math.min(1,(a-o)/(n*1e3)),c=Z3(l);i({x:t.x+(e.x-t.x)*c,y:t.y+(e.y-t.y)*c,z:t.z+(e.z-t.z)*c},c),l<1?requestAnimationFrame(s):r==null||r()}requestAnimationFrame(s)}function Q3({container:t,tabs:e,onSwitch:n,camera:i,controls:r}){let o=e[0].id,s=!1;const a=new Map,l=typeof window!="undefined"?window.matchMedia("(max-width: 767px)"):null;let c=l?l.matches:!1;const u=v=>{const g=v.match(new RegExp("^\\p{Extended_Pictographic}(?:‍\\p{Extended_Pictographic})?(?:️)?","u"));return g?g[0]:v},f=()=>{d.style.top=c?"58px":"12px",d.style.padding=c?"3px 4px":"4px 6px",d.style.maxWidth=c?"calc(100vw - 24px)":"720px",d.style.gap=c?"2px":"4px",a.forEach((v,g)=>{const h=e.find(y=>y.id===g);c?(v.textContent=u(h.label),v.style.padding="6px 9px",v.style.fontSize="14px",v.title=h.label):(v.textContent=h.label,v.style.padding="6px 12px",v.style.fontSize="12px",v.title="")})},d=document.createElement("div");d.style.cssText=`
    position: absolute; top: 12px; left: 50%; transform: translateX(-50%);
    z-index: 20; display: flex; gap: 4px; flex-wrap: wrap;
    justify-content: center;
    background: rgba(20,20,26,0.55);
    border: 1px solid rgba(255,255,255,0.10);
    border-radius: 24px; padding: 4px 6px;
    backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
    font: 12px/1 -apple-system, system-ui, "PingFang SC", sans-serif;
  `,e.forEach(v=>{const g=document.createElement("button");g.textContent=v.label,g.dataset.tabId=v.id,g.style.cssText=`
      padding: 6px 12px; border: none; border-radius: 18px; cursor: pointer;
      background: ${v.id===o?"rgba(255,91,124,0.85)":"transparent"};
      color: ${v.id===o?"#fff":"rgba(255,255,255,0.7)"};
      transition: all 0.18s; white-space: nowrap;
      -webkit-tap-highlight-color: transparent;
    `,g.addEventListener("click",()=>m(v.id)),a.set(v.id,g),d.appendChild(g)}),f(),t.appendChild(d);const p=v=>{c=v.matches,f()};l&&(l.addEventListener?l.addEventListener("change",p):l.addListener&&l.addListener(p));function m(v,g={}){if(v===o||s)return;if(s=!0,a.forEach((E,T)=>{const w=T===v;E.style.background=w?"rgba(255,91,124,0.85)":"transparent",E.style.color=w?"#fff":"rgba(255,255,255,0.7)"}),o=v,g.skipTween){setTimeout(()=>{s=!1,n(v)},0);return}const h={x:i.position.x,y:i.position.y,z:i.position.z},y={x:r.target.x,y:r.target.y,z:r.target.z},x={x:0,y:.6,z:18},_={x:0,y:0,z:0};jf(h,x,2,E=>{i.position.set(E.x,E.y,E.z)}),jf(y,_,2,E=>{r.target.set(E.x,E.y,E.z),r.update()},()=>{s=!1,n(v)})}return{getActiveId:()=>o,setActive:m,dispose(){l&&(l.removeEventListener?l.removeEventListener("change",p):l.removeListener&&l.removeListener(p)),d.parentNode&&d.parentNode.removeChild(d),a.clear()}}}const a_={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class $s{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const J3=new Jp(-1,1,1,-1,0,1);class eR extends lt{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}}const tR=new eR;class um{constructor(e){this._mesh=new Se(tR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,J3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class nR extends $s{constructor(e,n){super(),this.textureID=n!==void 0?n:"tDiffuse",e instanceof mt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ja.clone(e.uniforms),this.material=new mt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new um(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class tv extends $s{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let s,a;this.inverse?(s=0,a=1):(s=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),o.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(r.EQUAL,1,4294967295),o.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),o.buffers.stencil.setLocked(!0)}}class iR extends $s{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class rR{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Re);this._width=i.width,this._height=i.height,n=new Ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:or}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nR(a_),this.copyPass.material.blending=rr,this.clock=new lA}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,o=this.passes.length;r<o;r++){const s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}tv!==void 0&&(s instanceof tv?i=!0:s instanceof iR&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class oR extends $s{constructor(e,n,i=null,r=null,o=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ue}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let o,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}}const sR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Fs extends $s{constructor(e,n,i,r){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new Ue(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Ti(o,s,{type:or}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new Ti(o,s,{type:or});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new Ti(o,s,{type:or});p.texture.name="UnrealBloomPass.v"+f,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),o=Math.round(o/2),s=Math.round(s/2)}const a=sR;this.highPassUniforms=ja.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Re(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=a_;this.copyUniforms=ja.clone(u.uniforms),this.blendMaterial=new mt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:dt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ue,this.oldClearAlpha=1,this.basic=new tt,this.fsQuad=new um(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,r),this.renderTargetsVertical[o].setSize(i,r),this.separableBlurMaterials[o].uniforms.invSize.value=new Re(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Fs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Fs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){const n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new mt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Fs.BlurDirectionX=new Re(1,0);Fs.BlurDirectionY=new Re(0,1);const aR={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class lR extends $s{constructor(){super();const e=aR;this.uniforms=ja.clone(e.uniforms),this.material=new rA({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new um(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===Rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yy?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_y?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Sy?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vp?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===My?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wy&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function cR(t,e,n){const i=new Re;t.getSize(i);const r=new rR(t);r.addPass(new oR(e,n));const o=new Fs(i,.3,.4,.96);r.addPass(o),r.addPass(new lR);function s(){t.getSize(i),r.setSize(i.x,i.y),o.resolution=i}return window.addEventListener("resize",s),{composer:r,render:()=>r.render(),setBloom(a,l,c){o.strength=a,o.radius=l,o.threshold=c},setEnabled(a){o.enabled=a},dispose(){window.removeEventListener("resize",s),r.passes.forEach(a=>{var l;return(l=a.dispose)==null?void 0:l.call(a)})}}}const Xf=[{id:"gargantua",label:"🕳️ 卡冈图雅"},{id:"wormhole",label:"虫洞"},{id:"miller",label:"🌊 米勒星"},{id:"mann",label:"❄️ 曼恩星"},{id:"edmunds",label:"🏜️ 爱德蒙斯星"},{id:"system",label:"🌌 系统"}];async function uR(t,e={}){const n=new Gs,i=new ln(45,1,.1,5e3);i.position.set(0,11,17),i.lookAt(0,0,0);const r=sl(t,n,i,()=>{});r.renderer.toneMapping=Vp,r.renderer.toneMappingExposure=1;const{controls:o,setZoom:s}=al(i,r.renderer,[0,0,0]);if(!r.renderer.capabilities.isWebGL2){const M=document.createElement("div");return M.style.cssText="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:14px sans-serif;background:#000",M.textContent="当前浏览器不支持 WebGL2,无法渲染 Interstellar 模块",t.appendChild(M),{render(){},setZoom(){},dispose(){},update(){}}}let a=cl(256);n.background=a;const l=cR(r.renderer,n,i);let c=Xf[0].id,u=null,f=1,d=!0,p=0,m=performance.now(),v=.5,g=.6,h=.92;const y=e.onSchemaChange||(()=>{});async function x(M){u=await(await K3(Object.assign({"./edmunds/index.js":()=>Si(()=>Promise.resolve().then(()=>MR),void 0,""),"./gargantua/index.js":()=>Si(()=>Promise.resolve().then(()=>TR),void 0,""),"./mann/index.js":()=>Si(()=>Promise.resolve().then(()=>LR),void 0,""),"./miller/index.js":()=>Si(()=>Promise.resolve().then(()=>OR),void 0,""),"./system/index.js":()=>Si(()=>Promise.resolve().then(()=>WR),void 0,""),"./wormhole/index.js":()=>Si(()=>Promise.resolve().then(()=>YR),void 0,"")}),`./${M}/index.js`,3)).createBody({scene:n,camera:i,renderer:r.renderer,controls:o,onSwitchTab:(I,k)=>O.setActive(I,k),setSpeed:I=>{f=I},setPlaying:I=>{I&&!d&&(m=performance.now()),d=I},getSpeed:()=>f})}const _={speed:{min:0,max:4,step:.05,label:"时间速率"},zoom:{min:.3,max:3,step:.1,label:"视图缩放",default:1},quality:{options:["low","medium","high"],label:"画质"},bloomStrength:{min:0,max:3,step:.05,label:"辉光强度"},bloomThreshold:{min:0,max:1,step:.01,label:"辉光阈值"}},E={gargantua:{steps:{min:40,max:160,step:4,label:"光线步数"},diskBrightness:{min:.5,max:3,step:.1,label:"吸积盘亮度"},lensStrength:{min:.5,max:2,step:.05,label:"引力透镜"},autoOrbit:{label:"自动公转"},perspective:{options:["orbit","overview","miller","mann","edmunds"],label:"行星视角"}},wormhole:{distortion:{min:0,max:1,step:.05,label:"边缘扭曲"},perspective:{options:["orbit","front","edge","overview"],label:"视角"}},miller:{waveAmplitude:{min:0,max:2,step:.05,label:"浪高"},waveSpeed:{min:.1,max:3,step:.05,label:"浪速"},causticsStrength:{min:0,max:1,step:.05,label:"焦散"}},mann:{terrainHeight:{min:0,max:.4,step:.01,label:"地形起伏"}},edmunds:{terrainHeight:{min:0,max:.4,step:.01,label:"地形起伏"},dustDensity:{min:0,max:1,step:.05,label:"沙尘浓度"}}};function T(){const M=E[c]||{};return Ot(Ot({},_),M)}function w(M){var C,I,k;M==="low"?(b("steps",40),(C=l.setEnabled)==null||C.call(l,!1)):M==="medium"?(b("steps",96),(I=l.setEnabled)==null||I.call(l,!0)):M==="high"&&(b("steps",160),(k=l.setEnabled)==null||k.call(l,!0))}function b(M,C){var I;(I=u==null?void 0:u.setParam)==null||I.call(u,M,C)}const O=Q3({container:t,tabs:Xf,camera:i,controls:o,onSwitch:async M=>{var C;M===c&&u||((C=u==null?void 0:u.dispose)==null||C.call(u),u=null,c=M,await x(M),y(T()))}});await x(c),y(T());const S=M=>{var I;const C=(M-m)/1e3;m=M,d&&(p+=C*f),(I=u==null?void 0:u.render)==null||I.call(u,p),o.update(),l.render(),requestAnimationFrame(S)};return requestAnimationFrame(S),{getCurrentSchema(){return T()},setSpeed(M){f=M},setPlaying(M){M&&!d&&(m=performance.now()),d=M},setZoom(M){if(c==="gargantua"&&(u!=null&&u.setParam))u.setParam("zoom",M);else{const C=i.position.clone().sub(o.target);C.lengthSq()<1e-6&&C.set(0,0,1),C.normalize();const I=i.position.distanceTo(o.target);i.position.copy(o.target).add(C.multiplyScalar(I*M)),o.update()}},setActiveTab(M){O.setActive(M)},setParam(M,C){M==="speed"||M==="zoom"||M==="quality"||M==="bloomStrength"||M==="bloomThreshold"?this.update({[M]:C}):b(M,C)},update(M){Object.entries(M).forEach(([C,I])=>{var k,D;C==="speed"?f=I:C==="zoom"?s(I):C==="quality"?w(I):C==="bloomStrength"?(v=I,(k=l.setBloom)==null||k.call(l,v,g,h)):C==="bloomThreshold"?(h=I,(D=l.setBloom)==null||D.call(l,v,g,h)):b(C,I)})},dispose(){var M,C;(M=u==null?void 0:u.dispose)==null||M.call(u),O.dispose(),l.dispose(),a&&n.background===a&&(n.background=null),(C=a==null?void 0:a.dispose)==null||C.call(a),a=null,r.dispose(),o.dispose()}}}const dR=Xf,hR=Object.freeze(Object.defineProperty({__proto__:null,INTERSTELLAR_TABS:dR,createInterstellar:uR},Symbol.toStringTag,{value:"Module"})),fR=`#include <common>
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
varying float vMacro;     // 大尺度噪声,用于地形分区
varying float vMoisture;  // 湿度噪声,用于"绿洲 vs 沙漠"
uniform float uHeight;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), u = fract(p);
  vec2 a = vec2(hash(i), hash(i + vec2(1, 0)));
  vec2 b = vec2(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)));
  vec2 c = mix(a, b, u.x);
  return mix(c.x, c.y, u.y) * 2.0 - 1.0;
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p *= 2.0; a *= 0.5;
  }
  return v;
}

void main() {
  vec3 p = position;
  // 大尺度分区:用低频噪声决定"哪里是平原 / 山地"
  float macro = fbm(uv * 1.5);
  // 中频叠加 macro → 山脊与平原的边界不那么规则
  float h = fbm(uv * 2.5 + macro) * uHeight;
  p += normal * h;
  vElevation = h;
  vMacro = macro;
  // 独立湿度通道(种子偏移避免与地形相关),用于"少数绿洲"
  vMoisture = fbm(uv * 1.2 + vec2(7.3, 11.8));

  float eps = 0.05;
  vec3 px = position + vec3(eps, 0, 0);
  vec3 pz = position + vec3(0, 0, eps);
  px += normal * fbm(px.xz * 1.2 + px.y * 1.0) * uHeight;
  pz += normal * fbm(pz.xz * 1.2 + pz.y * 1.0) * uHeight;
  vec3 n = normalize(cross(px - p, pz - p));
  vNormal = normalize(normalMatrix * n);

  vec4 worldPos = modelMatrix * vec4(p, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,pR=`precision highp float;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
varying float vMacro;
varying float vMoisture;
uniform vec3 uSandColor;
uniform vec3 uDarkColor;
uniform vec3 uRockColor;       // 裸露岩层(山地)
uniform vec3 uOasisColor;      // 绿洲(湿度高 + 海拔低 = 有水/植被)
uniform vec3 uHazeColor;       // 大气霾(沙尘 + 远处朦胧)
uniform vec3 uLightDir;

void main() {
  vec3 N = normalize(vNormal);
  float ndl = max(0.0, dot(N, normalize(uLightDir)));

  // === 三段地形 ===
  // 低海拔(谷地):暗岩或绿洲(看湿度)
  // 中海拔:黄沙
  // 高海拔:亮岩(山顶)
  vec3 valley = mix(uDarkColor, uOasisColor, smoothstep(0.25, 0.55, vMoisture));
  vec3 base = mix(valley, uSandColor, smoothstep(-0.15, 0.05, vElevation));
  base = mix(base, uRockColor, smoothstep(0.10, 0.20, vElevation));

  // === 漫反射 + 环境光 ===
  vec3 ambient = base * 0.4;
  vec3 diffuse = base * ndl * 0.7;

  // === 黄沙微弱镜面(模拟石英颗粒反光) ===
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 H = normalize(V + normalize(uLightDir));
  float spec = pow(max(0.0, dot(N, H)), 32.0) * 0.1;

  vec3 col = ambient + diffuse + vec3(1.0, 0.9, 0.6) * spec;

  // === 大气霾层:边缘 fresnel 沙尘蒙版 ===
  // pow 高 + 强度低 → 只在 silhouette 一圈淡橙红光晕
  float fresnel = pow(1.0 - max(0.0, dot(V, N)), 4.0);
  col = mix(col, uHazeColor, fresnel * 0.45);

  gl_FragColor = vec4(col, 1.0);
}
`;function mR(t,e=3){const n=new it(e,96,64),i=new mt({vertexShader:fR,fragmentShader:pR,uniforms:t});return new Se(n,i)}function gR(t=5e3){const e=new lt,n=new Float32Array(t*3);for(let r=0;r<t;r++)n[r*3+0]=(Math.random()-.5)*30,n[r*3+1]=(Math.random()-.5)*20,n[r*3+2]=(Math.random()-.5)*30;e.setAttribute("position",new ht(n,3));const i=new si({color:13934688,size:.08,transparent:!0,opacity:.4,blending:dt,depthWrite:!1});return new wi(e,i)}function vR(t,e=.002,n=10,i=-10){const r=t.geometry.attributes.position.array;for(let o=0;o<r.length;o+=3)r[o+1]+=e,r[o+1]>n&&(r[o+1]=i);t.geometry.attributes.position.needsUpdate=!0}function nv(t,e){t.position.copy(e.position)}function xR(t=512){const e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d"),i=t/2,r=t/2,o=.55,s=t*.18,a=s*2.6,l=n.createImageData(t,t),c=l.data;for(let f=0;f<t;f++)for(let d=0;d<t;d++){const p=(d-i)/a,m=(f-r)/a,v=p*p+m/o*(m/o);if(v>1)continue;const g=Math.sqrt(v),h=Math.pow(1-g,1.7),y=Math.atan2(m*o,p),x=Math.cos(y),_=x>0?Math.pow(1+.7*x,3):Math.pow(1+.6*x,1.6),E=1-g*.55;let T=1,w=.55+.35*E,b=.18+.55*E*(x>0?1:.35);const O=h*_*1.6,S=(f*t+d)*4;c[S+0]=Math.min(255,Math.max(0,T*O*255)),c[S+1]=Math.min(255,Math.max(0,w*O*255)),c[S+2]=Math.min(255,Math.max(0,b*O*255)),c[S+3]=Math.min(255,O*255)}n.putImageData(l,0,0),n.save(),n.translate(i,r),n.globalCompositeOperation="lighter";const u=n.createRadialGradient(0,0,s*1,0,0,s*1.7);return u.addColorStop(0,"rgba(255, 200, 130, 0.55)"),u.addColorStop(.5,"rgba(255, 140, 80, 0.30)"),u.addColorStop(1,"rgba(255, 80, 30, 0)"),n.fillStyle=u,n.beginPath(),n.arc(0,0,s*1.7,0,Math.PI*2),n.fill(),n.lineWidth=s*.18,n.strokeStyle="rgba(255, 235, 190, 0.95)",n.beginPath(),n.ellipse(0,0,s*1.2,s*1.2*o,0,0,Math.PI*2),n.stroke(),n.restore(),n.fillStyle="#000",n.beginPath(),n.ellipse(i,r,s*.92,s*.92*o,0,0,Math.PI*2),n.fill(),e}function yR(t,e){const r=2*Math.atan(1/t)/.36;return 2*e*Math.tan(r/2)}function Cu(t,e,n){const i=new Bn(xR(512));i.colorSpace=Xt,i.minFilter=Wt,i.magFilter=Wt;const r=new Vs({map:i,transparent:!0,depthWrite:!1,blending:dt}),o=new ol(r),s=t.distanceTo(e.position),a=yR(n,s);return o.scale.set(a,a,1),o.position.copy(t),o.userData.texture=i,o}function kn(t,e,n=.9){const r=document.createElement("canvas");r.width=r.height=64;const o=r.getContext("2d"),s=64/2,a=64/2,l=new Ue(t),c=l.r*255|0,u=l.g*255|0,f=l.b*255|0,d=o.createRadialGradient(s,a,0,s,a,s);d.addColorStop(0,"rgba(255, 255, 255, 1.00)"),d.addColorStop(.18,`rgba(${c}, ${u}, ${f}, 0.95)`),d.addColorStop(.55,`rgba(${c}, ${u}, ${f}, 0.50)`),d.addColorStop(1,`rgba(${c}, ${u}, ${f}, 0.00)`),o.fillStyle=d,o.fillRect(0,0,64,64);const p=new Bn(r);p.colorSpace=Xt,p.minFilter=Wt,p.magFilter=Wt;const m=new Vs({map:p,transparent:!0,depthWrite:!1,blending:dt}),v=new ol(m);return v.scale.set(n,n,1),v.position.copy(e),v.userData.texture=p,v}const iv={miller:.85,mann:.21,edmunds:.115};function Ru(t){return t.includes("米勒")?"miller":t.includes("曼恩")?"mann":t.includes("爱德蒙")?"edmunds":"miller"}const _R=8;function Pu(t,e,n){var c;const i=(c=iv[n])!=null?c:iv.miller,r=t.position.x-e.x,o=t.position.y-e.y,s=Math.min(Math.sqrt(r*r+o*o),_R),a=Math.atan2(o,r),l=t.position.z;return{sprite:t,update(u){const f=a+i*u;t.position.x=e.x+Math.cos(f)*s,t.position.y=e.y+Math.sin(f)*s,t.position.z=l}}}function dm(t,e,n){const i=document.createElement("div");i.style.cssText=`
    position: absolute; top: 60px; left: 50%; transform: translateX(-50%);
    z-index: 18; padding: 7px 18px; border-radius: 18px;
    background: rgba(20, 20, 26, 0.65); backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    color: #fff; font: 600 13px/1 -apple-system, system-ui, "PingFang SC", sans-serif;
    border: 1px solid rgba(255, 255, 255, 0.12);
    white-space: nowrap; pointer-events: none;
    letter-spacing: 0.5px;
  `,i.textContent=`${e} 你现在在 ${n}`;const r=typeof window!="undefined"?window.matchMedia("(max-width: 767px)"):null,o=()=>{i.style.top=r&&r.matches?"108px":"60px"};o();const s=()=>o();r&&(r.addEventListener?r.addEventListener("change",s):r.addListener&&r.addListener(s));const a=t.domElement.parentElement;return a&&a.appendChild(i),{el:i,dispose(){r&&(r.removeEventListener?r.removeEventListener("change",s):r.removeListener&&r.removeListener(s)),i.parentNode&&i.parentNode.removeChild(i)}}}const qa={gargantua:{pos:[0,11,17],target:[0,0,0]},wormhole:{pos:[0,0,6],target:[0,0,0]},miller:{pos:[0,3,14],target:[0,0,0]},mann:{pos:[0,2.5,11],target:[0,0,0]},edmunds:{pos:[0,2.5,11],target:[0,0,0]},system:{pos:[0,4,18],target:[0,0,0]}};async function SR({scene:t,camera:e,renderer:n}){const i={uHeight:{value:.2},uSandColor:{value:new Ue(13144160)},uDarkColor:{value:new Ue(6965808)},uRockColor:{value:new Ue(15054213)},uOasisColor:{value:new Ue(4880472)},uHazeColor:{value:new Ue(13930592)},uLightDir:{value:new N(1,1,.5).normalize()}},r=mR(i);t.add(r);const o=gR(5e3);t.add(o);const s=qa.edmunds,a=16;e.position.set(s.pos[0],s.pos[1],s.pos[2]);const l=Math.sqrt(e.position.x**2+e.position.z**2),c=a/l;e.position.x*=c,e.position.z*=c,e.lookAt(s.target[0],s.target[1],s.target[2]);const u=dm(n,"🏜️","爱德蒙斯星"),f=8,d=40;let p=a,m=Math.atan2(e.position.z,e.position.x),v=!1;function g(){v=!0}function h(){if(!v)return;v=!1;const L=e.position.x,U=e.position.z;Math.sqrt(L*L+U*U)>1&&(m=Math.atan2(U,L),p=Math.max(f,Math.min(d,Math.sqrt(L*L+U*U))))}function y(L){L.preventDefault(),L.stopPropagation();const U=L.deltaY>0?1.08:1/1.08;p=Math.max(f,Math.min(d,p*U))}n.domElement.addEventListener("pointerdown",g),n.domElement.addEventListener("pointerup",h),n.domElement.addEventListener("pointerleave",h),n.domElement.addEventListener("wheel",y,{passive:!1});const x=Cu(new N(5,3,-16),e,43.69);t.add(x);const E=[{name:"🌊 米勒星",color:4889311,pos:new N(4.5,5,-8)},{name:"❄️ 曼恩星",color:13691128,pos:new N(-5.5,4.5,-7)}].map(L=>{const U=kn(L.color,L.pos,2.8);t.add(U);const P=Vt(L.name,"#dfe8f5");return P.position.set(0,.5,0),P.scale.set(1.2,.4,1),U.add(P),Pu(U,x.position,Ru(L.name))}),T=new N(5.5,5.5,-14),w=Math.atan2(T.z,T.x),b=Math.sqrt(T.x**2+T.z**2),O=kn(16766880,T,1.6);O.userData=vn(Ot({},O.userData),{omega:.115,type:"binary-companion"});const S=Vt("⭐ 伴星","#ffd7a0");S.position.set(0,1,0),S.scale.set(1,.35,1),O.add(S),t.add(O);const M=1,C=new Se(new an(M-.02,M+.02,64),new tt({color:16766880,transparent:!0,opacity:.45,side:Pt,depthWrite:!1}));C.rotation.x=-Math.PI/2,O.add(C);function I(L){nv(o,e),vR(o);for(const P of E)P.update(L);const U=w+O.userData.omega*L;if(O.position.x=Math.cos(U)*b,O.position.z=Math.sin(U)*b,O.position.y=T.y,!v){m+=8e-4;const P=e.position.y;e.position.set(Math.cos(m)*p,P,Math.sin(m)*p),e.lookAt(0,0,0),nv(o,e)}}function k(L,U){L==="terrainHeight"?i.uHeight.value=U:L==="dustDensity"&&(o.material.opacity=.1+U*.5,o.material.size=.04+U*.08)}function D(){var L,U,P,W,B,Z,q,te,V,Q,oe,le,Ae,Oe,Ge,ie,xe;t.remove(r),t.remove(o),r.geometry.dispose(),r.material.dispose(),o.geometry.dispose(),o.material.dispose(),t.remove(x),x.material.dispose(),x.userData.texture.dispose();for(const z of E){t.remove(z.sprite),z.sprite.material.dispose(),z.sprite.userData.texture.dispose();for(const de of z.sprite.children)(U=(L=de.material)==null?void 0:L.dispose)==null||U.call(L),(B=(W=(P=de.userData)==null?void 0:P.texture)==null?void 0:W.dispose)==null||B.call(W)}t.remove(O),O.material.dispose(),O.userData.texture.dispose();for(const z of[...O.children]){(q=(Z=z.material)==null?void 0:Z.dispose)==null||q.call(Z),(V=(te=z.geometry)==null?void 0:te.dispose)==null||V.call(te),(le=(oe=(Q=z.userData)==null?void 0:Q.texture)==null?void 0:oe.dispose)==null||le.call(oe);for(const de of[...z.children])(Oe=(Ae=de.material)==null?void 0:Ae.dispose)==null||Oe.call(Ae),(xe=(ie=(Ge=de.userData)==null?void 0:Ge.texture)==null?void 0:ie.dispose)==null||xe.call(ie)}u.dispose(),n.domElement.removeEventListener("pointerdown",g),n.domElement.removeEventListener("pointerup",h),n.domElement.removeEventListener("pointerleave",h),n.domElement.removeEventListener("wheel",y)}return{render:I,dispose:D,setParam:k}}const MR=Object.freeze(Object.defineProperty({__proto__:null,createBody:SR},Symbol.toStringTag,{value:"Module"})),wR=`varying vec2 vUv;
void main() {
  vUv = uv;
  // PlaneGeometry(2,2) 覆盖 NDC,直接给 gl_Position
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,bR=`precision highp float;
varying vec2 vUv;

uniform vec2 uResolution;
uniform vec3 uCameraPos;
uniform vec3 uCameraTarget;
uniform float uRs;          // 黑洞半径(事件视界)
uniform float uSteps;       // 光线步数
uniform float uStepSize;
uniform float uDiskThick;
uniform float uDiskBright;
uniform float uLensStrength;
uniform float uTime;
uniform samplerCube uStars;

const float PI = 3.14159265359;

// === 2D value-noise (hash → bilinear) — FBM 吸积盘纹理用 ===
float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i + vec2(0,0)), hash21(i + vec2(1,0)), f.x),
    mix(hash21(i + vec2(0,1)), hash21(i + vec2(1,1)), f.x),
    f.y
  );
}
// 4 个 octave 的 FBM —— 每层旋转 0.5 rad 让纹理有"涡流"方向感,
// 比纯缩放更像流动气体(参考 shadertoy 上的黑洞参考实现)
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.0;
    a *= 0.5;
  }
  return v;
}

// Schwarzschild 偏折近似:bend ray toward singularity by 1.5 * Rs / r
vec3 bendByGravity(vec3 rd, vec3 p, float Rs) {
  vec3 toCenter = -p;
  float r = length(toCenter);
  if (r < 0.01) return rd;
  toCenter /= r;
  float bend = uLensStrength * 1.5 * Rs / (r * r);
  return normalize(rd + toCenter * bend);
}

// 吸积盘采样:FBM 涡流噪声 + 涡旋条纹 + 相对论性多普勒聚束 +
//           三段色温 + 多普勒颜色偏移(蓝→红)+ Kepler 差速公转
vec3 sampleAccretionDisk(vec3 p) {
  float r = length(p.xz);
  if (r < uRs * 1.6 || r > uRs * 9.0) return vec3(0);
  float t = atan(p.z, p.x);

  // Kepler 公转:内圈快外圈慢,角速度 ∝ 1/r^1.5
  // 基础系数 5.0 — 让颗粒明显地"流"起来,而不是缓慢漂浮。
  float omega = 5.0 / pow(r / uRs, 1.5);

  // FBM 噪声 — 角度方向随时间"流动",径向放大倍数高(内圈颗粒更细密)
  vec2 noiseUV = vec2(r * 3.0, t * 4.0 - uTime * omega);
  float n_fbm = fbm(noiseUV);

  // 涡旋条纹 — 在公转方向上叠加角度脊线,造出"丝带状"粒子流
  // 相位随半径轻微扭转 → 形成螺旋臂(实际吸积盘的典型特征)
  float streakPhase = t * 8.0 - uTime * omega * 0.6 + sin(r * 1.5) * 1.8;
  float streak = pow(0.5 + 0.5 * sin(streakPhase), 2.0);
  // FBM 与条纹混合,FBM 主导大尺度起伏,条纹主导粒子流动感
  float n = n_fbm * 0.65 + streak * 0.35;

  // 相对论性多普勒聚束 —— 驱动"一边亮一边暗"的物理量。
  // 轨道速度 β ∝ √(Rs/r) —— 内圈高速接近相对论极限(β≈0.79 at ISCO),
  // 但视觉上封顶 0.6 以防亮侧过曝炸出色阶。
  // 亮度公式 D⁴ = (1 - β·cosθ)^-4 —— 接近相机侧最高 ~5× 增益,
  // 远离侧最小 ~0.1×。
  vec3 orbitDir = normalize(vec3(-p.z, 0.0, p.x));
  vec3 viewDir = normalize(uCameraPos - p);
  float velocityDotView = dot(orbitDir, viewDir);
  float beta = clamp(sqrt(uRs / r), 0.0, 0.6);
  float dopplerBright = clamp(
    pow(max(0.1, 1.0 - beta * velocityDotView), -4.0),
    0.08, 5.0
  );

  // 多普勒颜色偏移 —— 接近侧整体偏蓝白,远离侧整体偏红橙。
  // 这是 Interstellar 黑洞最显著的视觉特征之一。
  float colorMix = velocityDotView * 0.5 + 0.5;  // -1..1 → 0..1
  vec3 dopplerTint = mix(
    vec3(1.25, 0.70, 0.40),  // 远离侧 → 红橙
    vec3(0.55, 0.95, 1.35),  // 接近侧 → 蓝白
    colorMix
  );

  // 色温:内圈极热(亮白) → 中圈(橙黄) → 外圈(暗橙红)
  vec3 innerHot = vec3(1.0, 0.96, 0.85);
  vec3 midWarm = vec3(1.0, 0.72, 0.35);
  vec3 outerCool = vec3(0.80, 0.25, 0.08);
  float tempNorm = clamp((r / uRs - 1.6) / 7.4, 0.0, 1.0);
  vec3 col = mix(innerHot, midWarm, smoothstep(0.0, 0.45, tempNorm));
  col = mix(col, outerCool, smoothstep(0.45, 1.0, tempNorm));

  // 噪声调制亮度 + 多普勒聚束亮度 + 多普勒颜色偏移 + 总亮度
  // 加上一个高频脉冲 —— 真实吸积盘有"心跳式"亮度起伏,
  // 这个 ~5 Hz 的正弦让颗粒视觉上明显"在跳",而不是平移。
  float pulse = 1.0 + 0.18 * sin(uTime * 4.5 + t * 3.0 + r * 2.5);
  col *= (0.4 + 0.7 * n) * dopplerBright * dopplerTint * uDiskBright * pulse;

  // 边缘双向衰减:内缘 fade-in、外缘 fade-out
  float edgeIn = smoothstep(uRs * 1.6, uRs * 2.0, r);
  float edgeOut = 1.0 - smoothstep(uRs * 7.0, uRs * 9.0, r);
  col *= edgeIn * edgeOut;

  // 厚度衰减
  float h = abs(p.y);
  return col * smoothstep(uDiskThick, 0.0, h) * 0.6;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  vec3 ro = uCameraPos;
  vec3 fwd = normalize(uCameraTarget - ro);
  vec3 right = normalize(cross(fwd, vec3(0, 1, 0)));
  vec3 up = cross(right, fwd);
  vec3 rd = normalize(uv.x * right + uv.y * up + 1.5 * fwd);

  vec3 color = vec3(0);
  float t = 0.0;
  bool hitDisk = false;
  vec3 hitPos = vec3(0);

  for (int i = 0; i < 160; i++) {
    if (float(i) >= uSteps) break;
    vec3 p = ro + rd * t;
    float r = length(p);
    if (r < uRs) {
      // 落入事件视界 → 黑
      color = vec3(0);
      break;
    }
    // 检查是否穿过吸积盘平面(y ≈ 0)
    // 用 max() 而不是 =,这样引力透镜把光线折到黑洞背面再绕回来
    // 第二次穿过盘面时,后一次采样的更亮就会覆盖前一次。
    // Interstellar 黑洞的"檐帽"上半 + 下半两层视觉效果正是这么来的。
    // 不能用 += —— 累加 20+ 次采样会炸出色阶范围(之前的 bug)。
    if (abs(p.y) < uDiskThick && r > uRs * 1.6 && r < uRs * 9.0) {
      color = max(color, sampleAccretionDisk(p));
      hitDisk = true;
    }
    // 极向喷流 + 软 X 射线冕 —— 黑洞的"动态装饰",
    // 上下两束高速粒子流 + 围绕吸积盘的扩散晕。
    // 这是吸积黑洞的标志性伴生结构(M87 黑洞照片里也能看到喷流),
    // 给静止的盘面加上不断流出的可见活动,显著提升"动态感"。
    {
      float r_xz = length(p.xz);
      float h = abs(p.y);
      // 喷流:以 y 轴为中心、半角 ~0.18 rad 的窄锥,
      // 沿轴向有规律的流动粒子(向远离黑洞方向快速漂移)。
      float angle = atan(r_xz, h);
      if (angle < 0.20 && r_xz < uRs * 3.0 && h < uRs * 10.0) {
        float core = exp(-(angle * angle) / 0.012);
        float lenFade = 1.0 - smoothstep(uRs * 2.0, uRs * 9.0, h);
        // 流动粒子 —— 沿 y 轴高速向外,亮带在 ~5 rad/s 速度传播
        float flow = 0.5 + 0.5 * sin(h * 4.5 - uTime * 5.5 + r_xz * 3.0);
        flow = pow(flow, 2.0);
        // 蓝白同步辐射颜色
        vec3 jetColor = vec3(0.45, 0.75, 1.15) * core * lenFade * (0.35 + 0.65 * flow);
        color = max(color, jetColor);
      }
      // 软 X 射线冕:围绕吸积盘的扩散晕,半径向外延伸到 ~12 Rs。
      // 垂直方向按 1/(1 + h²/r_core²) 衰减(盘附近最亮,远离变薄)。
      if (r_xz > uRs * 1.6 && r_xz < uRs * 12.0 && h < uRs * 4.0) {
        float radNorm = (r_xz - uRs * 1.6) / (uRs * 10.4);
        float heightFade = 1.0 / (1.0 + h * h / (uRs * uRs * 1.5));
        float haloPulse = 0.85 + 0.15 * sin(uTime * 2.0 - r_xz * 1.5);
        float halo = (1.0 - radNorm) * heightFade * haloPulse * 0.18;
        color = max(color, vec3(1.0, 0.55, 0.25) * halo);
      }
    }
    rd = bendByGravity(rd, p, uRs);
    t += uStepSize;
    if (t > 1000.0) break;
  }

  // 背景星图(背景 cubeMap)
  if (!hitDisk) {
    color += textureCube(uStars, rd).rgb * 0.9;
  }

  gl_FragColor = vec4(color, 1.0);
}
`,rv={thickness:.06,brightness:1.5};async function ER({scene:t,camera:e,renderer:n,controls:i}){const o={uResolution:{value:new Re},uCameraPos:{value:e.position.clone()},uCameraTarget:{value:new N(0,0,0)},uRs:{value:1},uSteps:{value:96},uStepSize:{value:.5},uDiskThick:{value:rv.thickness},uDiskBright:{value:rv.brightness},uLensStrength:{value:1},uTime:{value:0},uStars:{value:cl(256)}},s=new mt({vertexShader:wR,fragmentShader:bR,uniforms:o,depthWrite:!1,depthTest:!1}),a=new Se(new rl(2,2),s);a.frustumCulled=!1,t.add(a);let l=!0;const c=11;let u=19,f=0,d=!1;const p=19,m={miller:{type:"simple",pos:new N(1.7,0,0),color:4886192,label:"🌊 米勒星",omega:.85},mann:{type:"elliptical",pos:new N(0,0,-4.5),rx:4.5,rz:3.6,tilt:.28,color:12638440,label:"❄️ 曼恩星",omega:.21},edmunds:{type:"binary",color:11766362,label:"🏜️ 爱德蒙斯星",companion:{pos:new N(7.4,0,0),color:16766880,label:"⭐ 伴星",omega:.115,radius:7.4},planet:{offset:new N(1,0,0),omega:.6}}},v={};for(const[S,M]of Object.entries(m)){if(M.type==="binary"){const U=M.companion,P=Math.atan2(U.pos.z,U.pos.x),W=new N(Math.cos(P)*U.radius,0,Math.sin(P)*U.radius),B=kn(U.color,W,1.2);B.userData=vn(Ot(Ot({},B.userData),U),{type:"simple",startAngle:P}),B.visible=!0;const Z=Vt(U.label,"#ffd7a0");Z.position.set(0,.5,0),Z.scale.set(1.1,.28,1),B.add(Z),t.add(B),v[`${S}Companion`]=B;const q=M.planet,te=kn(M.color,q.offset.clone(),1.5);te.userData=vn(Ot(Ot({},te.userData),q),{type:"around-companion",parentSprite:B}),te.visible=!0;const V=Vt(M.label,"#dfe8f5");V.position.set(0,.55,0),V.scale.set(1.2,.3,1),te.add(V),B.add(te),v[S]=te;continue}const C=M.type==="elliptical"?M.rx:Math.sqrt(M.pos.x**2+M.pos.z**2),I=Math.atan2(M.pos.z,M.pos.x),k=new N(Math.cos(I)*C,0,Math.sin(I)*C),D=kn(M.color,k,1.5);D.userData=vn(Ot({},D.userData),{type:M.type,radius:M.type==="simple"?C:void 0,rx:M.type==="elliptical"?M.rx:void 0,rz:M.type==="elliptical"?M.rz:void 0,startAngle:I,omega:M.omega}),D.visible=!0;const L=Vt(M.label,"#dfe8f5");L.position.set(0,.55,0),L.scale.set(1.2,.3,1),D.add(L),t.add(D),v[S]=D}const g={};for(const[S,M]of Object.entries(m)){let C,I=null;if(M.type==="elliptical"){const k=[];for(let U=0;U<=96;U++){const P=U/96*Math.PI*2;k.push(new N(Math.cos(P)*M.rx,0,Math.sin(P)*M.rz))}const D=new lt().setFromPoints(k),L=new Hr({color:M.color,transparent:!0,opacity:.5});C=new Gr(D,L),C.visible=!1,I=new yt,I.rotation.x=M.tilt,I.add(C),t.add(I)}else if(M.type==="binary"){const k=M.companion.radius,D=[];for(let P=0;P<=96;P++){const W=P/96*Math.PI*2;D.push(new N(Math.cos(W)*k,0,Math.sin(W)*k))}const L=new lt().setFromPoints(D),U=new Hr({color:M.companion.color,transparent:!0,opacity:.5});C=new Gr(L,U),C.visible=!1,t.add(C)}else{const k=Math.sqrt(M.pos.x**2+M.pos.z**2),D=[];for(let P=0;P<=96;P++){const W=P/96*Math.PI*2;D.push(new N(Math.cos(W)*k,0,Math.sin(W)*k))}const L=new lt().setFromPoints(D),U=new Hr({color:M.color,transparent:!0,opacity:.5});C=new Gr(L,U),C.visible=!1,t.add(C)}g[S]={wrapper:I,line:C}}let h="orbit",y=new N,x=1;function _(S){S.preventDefault(),S.stopPropagation();const M=S.deltaY>0?1.08:1/1.08;u=Math.max(2,Math.min(80,u*M))}n.domElement.addEventListener("wheel",_,{passive:!1});function E(){d=!0}function T(){if(!d||(d=!1,!l))return;const S=e.position.x,M=e.position.z,C=Math.sqrt(S*S+M*M);C>1&&(u=Math.max(2,Math.min(80,C)),f=Math.atan2(M,S)),i==null||i.update()}n.domElement.addEventListener("pointerdown",E),n.domElement.addEventListener("pointerup",T),n.domElement.addEventListener("pointerleave",T);function w(S){o.uTime.value=S,n.getSize(o.uResolution.value),i==null||i.target.set(0,0,0),l&&!d&&(f+=.0018,e.position.x=Math.cos(f)*u,e.position.z=Math.sin(f)*u,e.position.y=c+Math.sin(f*.6)*2,e.lookAt(0,0,0));for(const M of Object.values(v)){const C=M.userData;if(C.type==="around-companion"){const k=S*C.omega,D=C.offset.length();M.position.x=Math.cos(k)*D,M.position.z=Math.sin(k)*D,M.position.y=0;continue}const I=C.startAngle+S*C.omega;C.type==="elliptical"?(M.position.x=Math.cos(I)*C.rx,M.position.z=Math.sin(I)*C.rz):(M.position.x=Math.cos(I)*C.radius,M.position.z=Math.sin(I)*C.radius),M.position.y=0}if(m[h]){const M=v[h],C=new N;M.getWorldPosition(C);const I=Math.sqrt(C.x**2+C.z**2),D=new N(C.x,0,C.z).normalize().multiplyScalar(I*.25);D.y+=I*.08,y.copy(C).add(D)}x<1?(x=Math.min(1,x+.04),e.position.lerp(y,x),e.lookAt(0,0,0)):m[h]&&(e.position.copy(y),e.lookAt(0,0,0)),o.uCameraPos.value.copy(e.position)}function b(S,M){if(S==="steps")o.uSteps.value=M;else if(S==="diskBrightness")o.uDiskBright.value=M;else if(S==="lensStrength")o.uLensStrength.value=M;else if(S==="diskThickness")o.uDiskThick.value=M;else if(S==="autoOrbit")l=M,l||i==null||i.update();else if(S==="zoom")u=Math.max(2,Math.min(80,M*p));else if(S==="perspective"){if(h=M,M==="orbit"){l=!0;for(const D of Object.keys(v))v[D].visible=!0,v[D].material.opacity=.55;for(const D of Object.keys(g))g[D].line.visible=!1;const C=e.position.x,I=e.position.z,k=Math.sqrt(C*C+I*I);k>1&&(u=Math.max(2,Math.min(80,k)),f=Math.atan2(I,C)),i==null||i.update()}else if(M==="overview"){y.set(0,28,-55),l=!1,x=0;for(const C of Object.keys(v))v[C].visible=!0,v[C].material.opacity=1;for(const C of Object.keys(g))g[C].line.visible=!0,g[C].line.material.opacity=.65}else if(m[M]){const C=v[M],I=new N;C.getWorldPosition(I);const k=Math.sqrt(I.x**2+I.z**2),L=new N(I.x,0,I.z).normalize().multiplyScalar(k*.25);L.y+=k*.08,y.copy(I).add(L),l=!1,x=0;for(const U of Object.keys(v))v[U].visible=!0,v[U].material.opacity=U===M?1:.35;for(const U of Object.keys(g))g[U].line.visible=!0,g[U].line.material.opacity=U===M?.75:.25}}}function O(){var S,M;t.remove(a),a.geometry.dispose(),s.dispose(),o.uStars.value.dispose();for(const C of Object.values(v)){t.remove(C),C.material.dispose(),C.userData.texture.dispose();for(const I of C.children)(M=(S=I.material)==null?void 0:S.dispose)==null||M.call(S)}for(const C of Object.values(g))C.wrapper?t.remove(C.wrapper):t.remove(C.line),C.line.geometry.dispose(),C.line.material.dispose();n.domElement.removeEventListener("wheel",_),n.domElement.removeEventListener("pointerdown",E),n.domElement.removeEventListener("pointerup",T),n.domElement.removeEventListener("pointerleave",T),i&&(i.enableRotate=!0,i.enablePan=!0,i.enableZoom=!0)}return{render:w,dispose:O,setParam:b}}const TR=Object.freeze(Object.defineProperty({__proto__:null,createBody:ER},Symbol.toStringTag,{value:"Module"})),AR=`#include <common>
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
varying float vNoise;
varying vec2 vUv;
uniform float uHeight;
uniform float uTime;

// 内联 fBM(snoise + 多倍频)避免引用 common.glsl 外的 snoise 函数
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), u = fract(p);
  vec2 a = vec2(hash(i), hash(i + vec2(1, 0)));
  vec2 b = vec2(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)));
  vec2 c = mix(a, b, u.x);
  return mix(c.x, c.y, u.y) * 2.0 - 1.0;
}
// fbm01:把 -1..1 的 vnoise 累加成 0..1 范围,且 * 2 增益让极值更突出
// (普通 fbm 累加值集中在 0.5 附近,这里给一个 * 1.8 增益扩展到 0..1 全程)
float fbm01(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * (vnoise(p) * 0.5 + 0.5);
    p *= 2.0; a *= 0.5;
  }
  // 增益+钳制:让值的范围真正用满 0..1,而非挤在 0.5 附近
  return clamp(v * 1.4, 0.0, 1.0);
}
// 原始 -1..1 范围(给顶点位移)
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p *= 2.0; a *= 0.5;
  }
  return v;
}

void main() {
  vec3 p = position;
  vUv = uv;
  // 时间位移让冰云纹路缓慢"升华流动"
  vec2 drift = vec2(uTime * 0.005, uTime * 0.003);
  // 频率 3.0:大块连续冰面,看不到 polygon 边缘;8 个 octave 让大块边缘有微细节
  vec2 nUV = uv * 3.0 + drift;
  float h = fbm(uv * 3.0 + drift) * uHeight;
  p += normal * h;
  vElevation = h;
  vNoise = fbm01(nUV);

  // 数值法线(用同一个 drift)
  float eps = 0.05;
  vec3 px = position + vec3(eps, 0, 0);
  vec3 pz = position + vec3(0, 0, eps);
  px += normal * fbm(px.xz * 0.5 + px.y * 0.7 + drift) * uHeight;
  pz += normal * fbm(pz.xz * 0.5 + pz.y * 0.7 + drift) * uHeight;
  vec3 n = normalize(cross(px - p, pz - p));
  vNormal = normalize(normalMatrix * n);

  vec4 worldPos = modelMatrix * vec4(p, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,CR=`precision highp float;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
varying float vNoise;
varying vec2 vUv;
uniform vec3 uIceColor;
uniform vec3 uCrackColor;
uniform vec3 uSnowColor;
uniform vec3 uAmmoniaGlow;
uniform vec3 uLightDir;

void main() {
  vec3 N = normalize(vNormal);
  float ndl = max(0.0, dot(N, normalize(uLightDir)));

  // 主色:低噪声值 → 深缝冰隙,高噪声值 → 冰面
  // 0.30..0.55 的过渡窗口给出明显的"斑块"分布
  float iceMix = smoothstep(0.30, 0.55, vNoise);
  vec3 base = mix(uCrackColor, uIceColor, iceMix);
  // 更高噪声(峰值)处叠加少量积雪
  base = mix(base, uSnowColor, smoothstep(0.65, 0.85, vNoise) * 0.55);

  vec3 ambient = base * 0.25;
  vec3 diffuse = base * ndl * 0.75;

  // 冰面高光
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 H = normalize(V + normalize(uLightDir));
  float spec = pow(max(0.0, dot(N, H)), 64.0) * 0.35;

  // 氨气菲涅尔:视线越斜(球面边缘),氨气云雾越浓 → 青绿色光晕
  // 这是曼恩星"剧毒氨气 + 升华冰云"的视觉签名
  // pow 5.0 + 强度 0.65 → 只在 silhouette 一圈强,中心几乎无影响
  float fresnel = pow(1.0 - max(0.0, dot(V, N)), 5.0);

  vec3 col = ambient + diffuse + vec3(1.0, 0.95, 1.0) * spec;
  col += fresnel * uAmmoniaGlow * 0.65;

  gl_FragColor = vec4(col, 1.0);
}
`;function RR(t,e=3){const n=new it(e,96,64),i=new mt({vertexShader:AR,fragmentShader:CR,uniforms:t});return new Se(n,i)}async function PR({scene:t,camera:e,renderer:n}){const i={uHeight:{value:.15},uTime:{value:0},uIceColor:{value:new Ue(11061472)},uCrackColor:{value:new Ue(1781053)},uSnowColor:{value:new Ue(16777215)},uAmmoniaGlow:{value:new Ue(8964513)},uLightDir:{value:new N(1,1,.5).normalize()}},r=RR(i);t.add(r);const o=qa.mann,s=14;e.position.set(o.pos[0],o.pos[1],o.pos[2]);const a=Math.sqrt(e.position.x**2+e.position.z**2),l=s/a;e.position.x*=l,e.position.z*=l,e.lookAt(o.target[0],o.target[1],o.target[2]);const c=dm(n,"❄️","曼恩星"),u=7,f=40;let d=s,p=Math.atan2(e.position.z,e.position.x),m=!1;function v(){m=!0}function g(){if(!m)return;m=!1;const D=e.position.x,L=e.position.z;Math.sqrt(D*D+L*L)>1&&(p=Math.atan2(L,D),d=Math.max(u,Math.min(f,Math.sqrt(D*D+L*L))))}function h(D){D.preventDefault(),D.stopPropagation();const L=D.deltaY>0?1.08:1/1.08;d=Math.max(u,Math.min(f,d*L))}n.domElement.addEventListener("pointerdown",v),n.domElement.addEventListener("pointerup",g),n.domElement.addEventListener("pointerleave",g),n.domElement.addEventListener("wheel",h,{passive:!1});const y=Cu(new N(5,3,-16),e,28.28);t.add(y);const _=[{name:"米勒",color:3903449,pos:new N(8,5,-14)}].map(D=>{const L=kn(D.color,D.pos);t.add(L);const U=Vt(D.name,"#dfe8f5");return U.position.set(0,1.7,0),U.scale.set(1.6,1.7,1),L.add(U),Pu(L,y.position,Ru(D.name))}),E=new N(-4,5,-16),T=Math.atan2(E.z,E.x),w=Math.sqrt(E.x**2+E.z**2),b=kn(16766880,E,1);b.userData=vn(Ot({},b.userData),{omega:.115,type:"binary-companion"});const O=Vt("⭐ 伴星","#ffd7a0");O.position.set(0,1.5,0),O.scale.set(1.6,.5,1),b.add(O),t.add(b);const S=kn(13142362,new N(1,0,0),.9);S.userData=vn(Ot({},S.userData),{omega:.6,radius:1,type:"around-companion"});const M=Vt("🏜️ 爱德蒙","#dfe8f5");M.position.set(0,1.4,0),M.scale.set(1.6,.5,1),S.add(M),b.add(S);function C(D){i.uTime.value=D;for(const W of _)W.update(D);const L=T+b.userData.omega*D;b.position.x=Math.cos(L)*w,b.position.z=Math.sin(L)*w,b.position.y=E.y;const U=D*S.userData.omega,P=S.userData.radius;if(S.position.x=Math.cos(U)*P,S.position.z=Math.sin(U)*P,S.position.y=0,!m){p+=8e-4;const W=e.position.y;e.position.set(Math.cos(p)*d,W,Math.sin(p)*d),e.lookAt(0,0,0)}}function I(D,L){D==="terrainHeight"&&(i.uHeight.value=L)}function k(){var D,L,U,P,W,B,Z,q,te,V,Q,oe;t.remove(r),r.geometry.dispose(),r.material.dispose(),t.remove(y),y.material.dispose(),y.userData.texture.dispose();for(const le of _){t.remove(le.sprite),le.sprite.material.dispose(),le.sprite.userData.texture.dispose();for(const Ae of le.sprite.children)(L=(D=Ae.material)==null?void 0:D.dispose)==null||L.call(D)}t.remove(b),b.material.dispose(),b.userData.texture.dispose();for(const le of[...b.children]){(P=(U=le.material)==null?void 0:U.dispose)==null||P.call(U),(Z=(B=(W=le.userData)==null?void 0:W.texture)==null?void 0:B.dispose)==null||Z.call(B);for(const Ae of[...le.children])(te=(q=Ae.material)==null?void 0:q.dispose)==null||te.call(q),(oe=(Q=(V=Ae.userData)==null?void 0:V.texture)==null?void 0:Q.dispose)==null||oe.call(Q)}c.dispose(),n.domElement.removeEventListener("pointerdown",v),n.domElement.removeEventListener("pointerup",g),n.domElement.removeEventListener("pointerleave",g),n.domElement.removeEventListener("wheel",h)}return{render:C,dispose:k,setParam:I}}const LR=Object.freeze(Object.defineProperty({__proto__:null,createBody:PR},Symbol.toStringTag,{value:"Module"})),DR=`// vibecomos/src/modules/Interstellar/miller/ocean.vert.glsl
// Miller's planet vertex shader. Replaces the old Gerstner-wave approach
// (uniform spherical ripples) with two effects layered together:
//
//   1. micro waves  — low-amplitude simplex noise, ~0.08 world units.
//                     Adds surface texture everywhere.
//   2. tidal wall    — vertices facing Gargantua (uTidalDir) are pulled
//                     sharply outward. pow(x, 3.0) makes the wall steep
//                     on the front face and flat on the back, which is
//                     what produces the iconic "one giant wave looming
//                     over the planet" silhouette.
//
// Displacement is applied along the sphere normal (radial). vWaveHeight
// (the displacement amount) drives the foam/colour mix in the fragment
// shader. vDepthFactor (1 - alignment with Gargantua) drives the
// accretion-disk glow tint.
uniform float uTime;
uniform float uAmplitude;
uniform vec3 uTidalDir;
uniform float uTidalSteepness;

varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vWaveHeight;
varying float vDepthFactor;

// Stefan Gustavson's simplex noise (snoise). Public-domain reference
// implementation — ~50 lines but cheaper than dragging in a chunk
// library for one module.
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

void main() {
  vec3 pos = position;
  vec3 sphereN = normalize(position);

  // Micro waves via snoise — the IcosahedronGeometry vertex positions
  // (radius-scaled) make the snoise input ~[-9, 9], which snoise handles
  // safely. snoise output is roughly [-1, 1]; we clamp defensively in
  // case the GPU returns Inf/NaN for any input edge case.
  float micro = clamp(
    snoise(pos * 3.0 + vec3(uTime * 0.8)) * 0.08 * uAmplitude,
    -0.5, 0.5
  );

  vec3 tidalDir = normalize(uTidalDir);
  float alignment = dot(sphereN, tidalDir);
  float tidalRaw = pow(max(alignment, 0.0), 3.0);
  float tidal = clamp(tidalRaw * uTidalSteepness, 0.0, 2.0);

  float totalDisp = clamp(micro + tidal, -1.0, 2.0);
  pos += sphereN * totalDisp;

  vWaveHeight = totalDisp;
  vDepthFactor = 1.0 - alignment;
  vNormal = normalize(normalMatrix * normal);
  // 世界空间法线 —— 用于在 fragment 中算"黑洞侧受光"半球光照。
  vec3 worldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  vWorldNormal = worldNormal;
  vec4 worldPos = modelMatrix * vec4(pos, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}`,IR=`// vibecomos/src/modules/Interstellar/miller/ocean.frag.glsl
// Fragment shader for Miller's planet. Composes:
//
//   1. Surface detail via 3D FBM — fine wave texture modulated by tidal
//      alignment (tidal side has more variation), driving bump-mapped
//      normal + water/depth/foam colour ramps.
//   2. Water body colour — three-segment mix by FBM height (deep navy
//      → mid water → foam white) merged with vWaveHeight bands so the
//      vertex-displaced tidal wall still reads as a giant crest.
//   3. Starfield/accretion-disk reflection via the uBackground cubemap
//      mixed in by Fresnel — the dominant visual on glancing angles.
//   4. Atmospheric rim (Rayleigh) — blue halo around the silhouette.
//   5. BH backlight — warm accretion tint on the hemisphere facing
//      Gargantua, cool ambient on the back.
precision highp float;

uniform vec3 uWaterColor;
uniform vec3 uDeepColor;
uniform vec3 uFoamColor;
uniform vec3 uAccretionGlow;
uniform samplerCube uBackground;
uniform float uTime;
uniform vec3 uTidalDir;

varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vWaveHeight;
varying float vDepthFactor;

// === 3D value noise + FBM ===
// 给海水表面增加高低频细节:低频做大尺度起伏、高频做细密浪花。
// 5 个 octave,每层 2x 频率 + 域偏移避免周期感。
float hash3(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float noise3D(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
        mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
        mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y),
    f.z);
}

float waveFBM(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise3D(p);
    p = p * 2.02 + vec3(100.0);
    a *= 0.5;
  }
  return v;
}

// Tone mapping is handled by the post-FX OutputPass (see
// Interstellar/shared/postFX.js). Writing gl_FragColor in linear space
// here and letting OutputPass apply ACES keeps the planet consistent
// with the rest of the scene — applying ACES here would double-tonemap
// after OutputPass runs.

void main() {
  // 海水表面细节 —— 3D FBM 在世界空间位置采样,沿时间流动,
  // 受潮汐方向加权(潮汐面噪声幅度更大)。
  // 球面采样空间内,放大 4x 让细节可见。
  vec3 tidalDir = normalize(uTidalDir);
  float tidalWeight = 0.45 + 0.55 * max(dot(vWorldNormal, tidalDir), 0.0);
  vec3 wavePos = vWorldPos * 4.0 + vec3(0.0, uTime * 0.3, uTime * 0.1);
  float h = waveFBM(wavePos) * tidalWeight;

  // Bump mapping —— 用 FBM 在三个轴的有限差分构造扰动法线,
  // 给海面增加高频反光/暗影细节,而不改变几何形状。
  float eps = 0.02;
  float hX = (waveFBM(wavePos + vec3(eps, 0.0, 0.0)) - h) * tidalWeight;
  float hY = (waveFBM(wavePos + vec3(0.0, eps, 0.0)) - h) * tidalWeight;
  float hZ = (waveFBM(wavePos + vec3(0.0, 0.0, eps)) - h) * tidalWeight;
  vec3 bumpN = normalize(vNormal - vec3(hX, hY, hZ) * 2.5);

  // 三段水色 —— FBM 高度驱动色阶(深海→浅水→浪花白),
  // 与顶点位移量(vWaveHeight)合并:潮汐浪墙顶端仍按位移染色为 foam,
  // 普通海面按 FBM 起伏染色。
  vec3 deepOcean = vec3(0.01, 0.08, 0.20);
  vec3 shallowWater = vec3(0.05, 0.35, 0.55);
  vec3 foamColor = vec3(0.92, 0.96, 1.00);
  vec3 fbmColor = mix(deepOcean, shallowWater, h);
  fbmColor = mix(fbmColor, foamColor, smoothstep(0.65, 0.8, h));

  vec3 deepMix = mix(uDeepColor, uWaterColor, smoothstep(-0.2, -0.05, vWaveHeight));
  vec3 vertexColor = mix(deepMix, uFoamColor, smoothstep(0.55, 0.8, vWaveHeight));
  // FBM 表面色与顶点位移色各占一半:浪墙颜色仍由顶点位移主导(保持戏剧性),
  // 普通海面颜色由 FBM 主导(增加细节)。
  vec3 body = mix(vertexColor, fbmColor, 0.55);

  // Fresnel: stronger reflection at glancing angles (where the surface
  // normal is perpendicular to the view direction). The cubemap is the
  // starfield + accretion disk created in shared/starfield.js, so the
  // reflected sky carries the Gargantua glow onto the planet surface.
  // Mix at 0.18 — at higher values the bright cubemap washes the
  // water/deep ramp into a uniform icy tone.
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(1.0 - max(dot(bumpN, viewDir), 0.0), 3.0);
  vec3 skyTint = texture(uBackground, reflect(-viewDir, bumpN)).rgb;

  // Disk glow tinted onto the side of the planet facing Gargantua. Low
  // values so it doesn't blow out — accretion glow is multiplicative,
  // not additive, so deep water stays deep.
  vec3 diskTint = uAccretionGlow * vDepthFactor * fresnel * 0.06;

  // 镜面高光 —— bump 法线 + Blinn-Phong,模拟海面强烈反光
  // (海面散射 BH 金光的视觉锚点)
  vec3 L = normalize(tidalDir);
  vec3 H = normalize(L + viewDir);
  float NdotH = max(dot(bumpN, H), 0.0);
  float spec = pow(NdotH, 64.0) * 1.2;
  vec3 specColor = vec3(1.0, 0.85, 0.6) * spec;

  vec3 color = mix(body, skyTint, fresnel * 0.18) + diskTint + specColor;

  // 大气瑞利散射边缘光晕 —— 行星轮廓外缘的淡蓝色光晕,
  // Fresnel 项保证只在掠射角(轮廓边缘)出现,正面看几乎不可见,
  // 让行星"有大气"而不是"裸水滴"。Rayleigh 近似:边缘越斜,大气越厚。
  float rim = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.5);
  vec3 atmosphereColor = vec3(0.28, 0.58, 0.95);
  color += atmosphereColor * rim * 0.85;

  // 黑洞侧半球受光 —— Gargantua 位于 tidalDir 方向,
  // 朝它的半球整体加一层吸积盘暖色调,
  // 背向侧只保留冷色环境光。NdotL 用世界空间法线算。
  float worldNdotL = max(dot(vWorldNormal, normalize(uTidalDir)), 0.0);
  vec3 bhLit = uAccretionGlow * worldNdotL * 0.35;
  color += bhLit;

  gl_FragColor = vec4(color, 1.0);
}`;function NR(t,e=3){const n=new Au(e,48),i=new mt({vertexShader:DR,fragmentShader:IR,uniforms:t});return new Se(n,i)}async function UR({scene:t,camera:e,renderer:n}){const i=new N(1,0,0).normalize(),r={uTime:{value:0},uAmplitude:{value:1},uTidalDir:{value:i},uTidalSteepness:{value:.8},uWaterColor:{value:new Ue(4886192)},uDeepColor:{value:new Ue(860726)},uFoamColor:{value:new Ue(15398651)},uAccretionGlow:{value:new Ue(16756838)},uBackground:{value:cl(256)}},o=NR(r);t.add(o);const s=Cu(new N(8,5,-22),e,11.13);t.add(s);const l=[{name:"曼恩",color:13035760,pos:new N(-6,4,-18)}].map(U=>{const P=kn(U.color,U.pos);t.add(P);const W=Vt(U.name,"#dfe8f5");return W.position.set(0,1.7,0),W.scale.set(1.6,1.7,1),P.add(W),Pu(P,s.position,Ru(U.name))}),c=new N(10,-2,-16),u=Math.atan2(c.z,c.x),f=Math.sqrt(c.x**2+c.z**2),d=kn(16766880,c,1);d.userData=vn(Ot({},d.userData),{omega:.115,type:"binary-companion"});const p=Vt("⭐ 伴星","#ffd7a0");p.position.set(0,1.5,0),p.scale.set(1.6,.5,1),d.add(p),t.add(d);const m=kn(13142362,new N(1,0,0),.9);m.userData=vn(Ot({},m.userData),{omega:.6,radius:1,type:"around-companion"});const v=Vt("🏜️ 爱德蒙","#dfe8f5");v.position.set(0,1.4,0),v.scale.set(1.6,.5,1),m.add(v),d.add(m);const g=qa.miller,h=18;e.position.set(g.pos[0],g.pos[1],g.pos[2]);const y=Math.sqrt(e.position.x**2+e.position.z**2),x=h/y;e.position.x*=x,e.position.z*=x,e.lookAt(g.target[0],g.target[1],g.target[2]);const _=dm(n,"🌊","米勒星");let E=1;const T=9,w=40;let b=h,O=Math.atan2(e.position.z,e.position.x),S=!1;function M(){S=!0}function C(){if(!S)return;S=!1;const U=e.position.x,P=e.position.z;Math.sqrt(U*U+P*P)>1&&(O=Math.atan2(P,U),b=Math.max(T,Math.min(w,Math.sqrt(U*U+P*P))))}function I(U){U.preventDefault(),U.stopPropagation();const P=U.deltaY>0?1.08:1/1.08;b=Math.max(T,Math.min(w,b*P))}n.domElement.addEventListener("pointerdown",M),n.domElement.addEventListener("pointerup",C),n.domElement.addEventListener("pointerleave",C),n.domElement.addEventListener("wheel",I,{passive:!1});function k(U){r.uTime.value=U*E;for(const Z of l)Z.update(U);const P=u+d.userData.omega*U;d.position.x=Math.cos(P)*f,d.position.z=Math.sin(P)*f,d.position.y=c.y;const W=U*m.userData.omega,B=m.userData.radius;if(m.position.x=Math.cos(W)*B,m.position.z=Math.sin(W)*B,m.position.y=0,!S){O+=8e-4;const Z=e.position.y;e.position.set(Math.cos(O)*b,Z,Math.sin(O)*b),e.lookAt(0,0,0)}}function D(U,P){U==="waveAmplitude"?r.uAmplitude.value=P:U==="waveSpeed"?E=P:U==="waterColor"?r.uWaterColor.value.set(P):U==="deepColor"?r.uDeepColor.value.set(P):U==="foamColor"?r.uFoamColor.value.set(P):U==="accretionGlow"?r.uAccretionGlow.value.set(P):U==="tidalSteepness"?r.uTidalSteepness.value=P:U==="tidalDirX"?(i.x=P,i.normalize()):U==="tidalDirY"?(i.y=P,i.normalize()):U==="tidalDirZ"&&(i.z=P,i.normalize())}function L(){var U,P,W,B,Z,q,te,V,Q,oe,le,Ae;t.remove(o),o.geometry.dispose(),o.material.dispose(),t.remove(s),s.material.dispose(),s.userData.texture.dispose();for(const Oe of l){t.remove(Oe.sprite),Oe.sprite.material.dispose(),Oe.sprite.userData.texture.dispose();for(const Ge of Oe.sprite.children)(P=(U=Ge.material)==null?void 0:U.dispose)==null||P.call(U)}t.remove(d),d.material.dispose(),d.userData.texture.dispose();for(const Oe of[...d.children]){(B=(W=Oe.material)==null?void 0:W.dispose)==null||B.call(W),(te=(q=(Z=Oe.userData)==null?void 0:Z.texture)==null?void 0:q.dispose)==null||te.call(q);for(const Ge of[...Oe.children])(Q=(V=Ge.material)==null?void 0:V.dispose)==null||Q.call(V),(Ae=(le=(oe=Ge.userData)==null?void 0:oe.texture)==null?void 0:le.dispose)==null||Ae.call(le)}r.uBackground.value.dispose(),_.dispose(),n.domElement.removeEventListener("pointerdown",M),n.domElement.removeEventListener("pointerup",C),n.domElement.removeEventListener("pointerleave",C),n.domElement.removeEventListener("wheel",I)}return{render:k,dispose:L,setParam:D}}const OR=Object.freeze(Object.defineProperty({__proto__:null,createBody:UR},Symbol.toStringTag,{value:"Module"})),l_=`precision highp float;
varying vec3 vWorldPos;
varying vec3 vNormal;
uniform samplerCube uBackgroundCube;
uniform float uDistortion;
uniform float uTime;

// 虫洞物理:
//   球面是一块极高折射率的"引力透镜",把另一端星系包裹在球内
//   边缘 (Fresnel) 越斜,折射光路越扭曲,像"看穿时空隧道"
//   加了细微 sin/cos 扰动 → 模拟引力波造成的时空涟漪
void main() {
  vec3 viewDir = normalize(vWorldPos - cameraPosition);
  vec3 normal = normalize(vNormal);

  // Fresnel:视线越斜,反射/扭曲越强
  float fresnel = pow(1.0 - max(0.0, dot(-viewDir, normal)), 2.8);

  // 折射方向:从球内看外部 cubeMap
  vec3 refracted = refract(viewDir, normal, 1.0 / 1.5);

  // 边缘强烈折射扭曲(球面边缘时空弯曲最剧烈)
  refracted = mix(refracted, viewDir, fresnel * uDistortion);

  // === 关键:逐像素引力波扰动 ===
  // 用 refracted 方向自身做相位,确保扰动平滑而非网格状
  // 三个不同频率叠加 → 像真实的时空涟漪,有深有浅
  float t = uTime;
  refracted.x += sin(refracted.y * 8.0 + t * 1.8) * 0.05;
  refracted.y += sin(refracted.z * 6.0 + t * 1.3) * 0.04;
  refracted.z += cos(refracted.x * 9.0 + t * 2.1) * 0.045;

  vec3 col = textureCube(uBackgroundCube, refracted).rgb;

  // === 虫洞紫蓝光晕:边缘发光,中心透明显星系 ===
  // 双层 Fresnel:内层软光晕(广角),外层锐利光晕(仅 silhouette)
  float halo = pow(1.0 - max(0.0, dot(-viewDir, normal)), 1.5);
  col += vec3(0.45, 0.3, 0.95) * halo * 0.35;        // 广角紫蓝光晕
  col += vec3(0.8, 0.6, 1.0) * fresnel * 0.55;      // 锐利边缘高光

  // === "隧道深度"暗示:中心一点微微偏冷/亮,模拟"另一端的光" ===
  float depth = 1.0 - fresnel;
  col += vec3(0.7, 0.85, 1.0) * depth * depth * 0.08;

  gl_FragColor = vec4(col, 1.0);
}`,FR=[{id:"miller",name:"🌊 米勒星",type:"simple",orbitR:1.7,omega:.85,radius:.18,color:3903449},{id:"mann",name:"❄️ 曼恩星",type:"elliptical",rx:4.5,rz:3.6,tilt:.28,omega:.21,radius:.22,color:13035760},{id:"edmunds",name:"🏜️ 爱德蒙斯",type:"binary",companionR:7.4,companionOmega:.115,companionColor:16766880,companionRadius:.18,edmundsR:1,edmundsOmega:.6,radius:.26,color:13142362}],ro=160,zR=`
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;function kR(t){return function(){let e=t+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ih(t,e){const i=document.createElement("canvas");i.width=i.height=128;const r=i.getContext("2d"),o=new Ue(t),s=e.split("").reduce((f,d)=>f+d.charCodeAt(0),0),a=kR(s);r.fillStyle=`rgb(${o.r*255|0},${o.g*255|0},${o.b*255|0})`,r.fillRect(0,0,128,128);const l=`rgba(${o.r*.55*255|0},${o.g*.55*255|0},${o.b*.55*255|0},0.85)`,c=`rgba(${Math.min(1,o.r*1.35)*255|0},${Math.min(1,o.g*1.35)*255|0},${Math.min(1,o.b*1.35)*255|0},0.5)`;for(let f=0;f<5;f++){const d=a()*128,p=a()*128,m=8+a()*16,v=r.createRadialGradient(d,p,0,d,p,m);v.addColorStop(0,l),v.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=v,r.beginPath(),r.arc(d,p,m,0,Math.PI*2),r.fill()}for(let f=0;f<3;f++){const d=a()*128,p=a()*128,m=5+a()*10,v=r.createRadialGradient(d,p,0,d,p,m);v.addColorStop(0,c),v.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=v,r.beginPath(),r.arc(d,p,m,0,Math.PI*2),r.fill()}const u=new Bn(i);return u.colorSpace=Xt,u.minFilter=Wt,u.magFilter=Wt,u.wrapS=ur,u.wrapT=Ui,u}async function BR({scene:t,camera:e,renderer:n,controls:i,onSwitchTab:r,setSpeed:o,setPlaying:s,getSpeed:a}){var Ge;const l=qa.system;e.position.set(l.pos[0],l.pos[1],l.pos[2]),e.lookAt(l.target[0],l.target[1],l.target[2]),i&&(i.enableRotate=!0,i.enablePan=!0,i.enableZoom=!0);const c=new yt;t.add(c);const u=new Se(new it(.55,48,48),new tt({color:328967}));c.add(u);const f=new Se(new an(.57,.62,96),new tt({color:16767400,transparent:!0,opacity:.95,side:Pt}));f.rotation.x=-Math.PI/2,c.add(f);const d=new Se(new an(.62,.78,96),new tt({color:13142602,transparent:!0,opacity:.55,side:Pt,blending:dt,depthWrite:!1}));d.rotation.x=-Math.PI/2,c.add(d);const p=new Se(new an(.78,1.05,96),new tt({color:10836517,transparent:!0,opacity:.25,side:Pt,blending:dt,depthWrite:!1}));p.rotation.x=-Math.PI/2,c.add(p);const m=new an(.7,2,96,1),v=m.attributes.position,g=new Float32Array(v.count*3);for(let ie=0;ie<v.count;ie++){const xe=v.getX(ie),z=v.getY(ie),ve=(Math.sqrt(xe*xe+z*z)-.7)/(2-.7),be=[1,.85,.55],me=[.55,.2,.08];g[ie*3+0]=be[0]*(1-ve)+me[0]*ve,g[ie*3+1]=be[1]*(1-ve)+me[1]*ve,g[ie*3+2]=be[2]*(1-ve)+me[2]*ve}m.setAttribute("color",new ht(g,3));const h=new Se(m,new tt({vertexColors:!0,transparent:!0,opacity:.85,side:Pt,blending:dt,depthWrite:!1}));h.rotation.x=-Math.PI/2;const y=new yt;y.add(h),c.add(y);const x=[],_=[],E=[],T=[];function w(ie){const xe=new Float32Array(ro*3);for(let Ce=0;Ce<ro;Ce++)xe[Ce*3+1]=.04;const z=new Ue(ie),de=new Float32Array(ro*3);for(let Ce=0;Ce<ro;Ce++){const we=Ce/(ro-1),F=.4+.6*we*we;de[Ce*3+0]=z.r*F,de[Ce*3+1]=z.g*F,de[Ce*3+2]=z.b*F}const ve=new lt,be=new ht(xe,3);be.setUsage(TM),ve.setAttribute("position",be),ve.setAttribute("color",new ht(de,3));const me=new wi(ve,new si({size:5,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.9,blending:dt,depthWrite:!1}));return me.frustumCulled=!1,{trail:me,posArr:xe,posAttr:be}}for(const ie of FR)if(ie.type==="simple"){const xe=new Se(new an(ie.orbitR-.015,ie.orbitR+.015,96),new tt({color:7370888,transparent:!0,opacity:.45,side:Pt}));xe.rotation.x=-Math.PI/2,c.add(xe),_.push(xe);const z=new Se(new it(ie.radius,28,28),new Ft({map:ih(ie.color,ie.id),color:16777215,roughness:.7,metalness:.05,emissive:ie.color,emissiveIntensity:.18})),de=Math.random()*Math.PI*2;z.userData=vn(Ot({},ie),{theta:de,groupOffset:new N}),c.add(z),x.push(z);const ve=Vt(ie.name,"#dfe8f5");ve.position.set(0,ie.radius+.7,0),ve.scale.set(1.6,.4,1),z.add(ve);const{trail:be,posArr:me,posAttr:Ce}=w(ie.color);c.add(be),E.push(be),z.userData.trailPos=me,z.userData.trailAttr=Ce,z.userData.worldPos=new N}else if(ie.type==="elliptical"){const xe=new yt;xe.rotation.x=ie.tilt,c.add(xe);const z=(ie.rx+ie.rz)/2,de=new Se(new an(z-.015,z+.015,96),new tt({color:7370888,transparent:!0,opacity:.45,side:Pt}));de.rotation.x=-Math.PI/2,xe.add(de),_.push(de);const ve=new Se(new it(ie.radius,28,28),new Ft({map:ih(ie.color,ie.id),color:16777215,roughness:.7,metalness:.05,emissive:ie.color,emissiveIntensity:.18})),be=Math.random()*Math.PI*2;ve.userData=vn(Ot({},ie),{theta:be,orbitGroup:xe}),xe.add(ve),x.push(ve);const me=Vt(ie.name,"#dfe8f5");me.position.set(0,ie.radius+.7,0),me.scale.set(1.6,.4,1),ve.add(me);const{trail:Ce,posArr:we,posAttr:F}=w(ie.color);c.add(Ce),E.push(Ce),ve.userData.trailPos=we,ve.userData.trailAttr=F,ve.userData.worldPos=new N}else if(ie.type==="binary"){const xe=new Se(new an(ie.companionR-.015,ie.companionR+.015,96),new tt({color:9203792,transparent:!0,opacity:.4,side:Pt}));xe.rotation.x=-Math.PI/2,c.add(xe),_.push(xe);const z=new yt;c.add(z);const de=new Se(new it(ie.companionRadius,28,28),new Ft({color:ie.companionColor,emissive:ie.companionColor,emissiveIntensity:1.2,roughness:.4,metalness:0}));z.add(de);const ve=new Se(new it(ie.companionRadius*1.6,16,16),new tt({color:ie.companionColor,transparent:!0,opacity:.35,blending:dt,depthWrite:!1}));z.add(ve);const be=Vt("⭐ 伴星","#ffd7a0");be.position.set(0,ie.companionRadius*1.6+.4,0),be.scale.set(1.4,.35,1),z.add(be);const me=new yt;z.add(me);const Ce=new Se(new it(ie.radius,28,28),new Ft({map:ih(ie.color,ie.id),color:16777215,roughness:.7,metalness:.05,emissive:ie.color,emissiveIntensity:.18})),we=Math.random()*Math.PI*2;Ce.userData=vn(Ot({},ie),{theta:we,parent:z}),me.add(Ce),x.push(Ce);const F=Vt(ie.name,"#dfe8f5");F.position.set(0,ie.radius+.7,0),F.scale.set(1.6,.4,1),Ce.add(F);const{trail:R,posArr:X,posAttr:ne}=w(ie.color);c.add(R),E.push(R),Ce.userData.trailPos=X,Ce.userData.trailAttr=ne,Ce.userData.worldPos=new N,Ce.userData.phi=we,T.push({def:ie,companionOrbitGroup:z,edmundsGroup:me,companion:de,companionHalo:ve,companionTheta:0,edmundsPhi:we})}const b=Vt("🕳️ Gargantua","#caa874");b.position.set(0,1.35,0),b.scale.set(1.8,.45,1),u.add(b);const O={uBackgroundCube:{value:HR(64)},uDistortion:{value:.65},uTime:{value:0}},S=new mt({vertexShader:zR,fragmentShader:l_,uniforms:O,side:Ci}),M=new Se(new it(1,64,32),S);M.position.set(18,5,-8),c.add(M);const C=Vt("🌀 虫洞 → 本星系","#dac4ff");C.position.set(0,1.7,0),C.scale.set(2.4,.6,1),M.add(C);const I=new im(M.position.clone(),new N(10,8,2),new N(3.5,.5,0)),k=new lt().setFromPoints(I.getPoints(48)),D=new oA({color:7274438,dashSize:.4,gapSize:.25,transparent:!0,opacity:.7,blending:dt,depthWrite:!1}),L=new Gr(k,D);L.computeLineDistances(),c.add(L);const U=new Ws(16777215,.5);t.add(U);const P=new Xa(16777215,.6);P.position.set(2,4,3),t.add(P);const W=new cA,B=new Re;let Z=!1;function q(ie){const xe=qa[ie];if(!xe||Z)return;Z=!0,i&&(i.enabled=!1);const z={x:e.position.x,y:e.position.y,z:e.position.z},de={x:xe.pos[0],y:xe.pos[1],z:xe.pos[2]};jf(z,de,1.5,ve=>{e.position.set(ve.x,ve.y,ve.z),e.lookAt(xe.target[0],xe.target[1],xe.target[2])},()=>{Z=!1,i&&(i.enabled=!0),r==null||r(ie,{skipTween:!0})})}function te(ie){if(Z||ie.button!==void 0&&ie.button!==0)return;const xe=n.domElement.getBoundingClientRect();B.x=(ie.clientX-xe.left)/xe.width*2-1,B.y=-((ie.clientY-xe.top)/xe.height)*2+1,W.setFromCamera(B,e);const z=W.intersectObjects(x);z.length>0&&q(z[0].object.userData.id)}n.domElement.addEventListener("pointerdown",te);const V=n.domElement.parentElement,Q=GR({onPlanetClick:q});V==null||V.appendChild(Q.el);const oe=VR({onToggle:ie=>s==null?void 0:s(ie),onSpeed:ie=>o==null?void 0:o(ie),initialSpeed:(Ge=a==null?void 0:a())!=null?Ge:1});V==null||V.appendChild(oe.el);let le=0;function Ae(ie){const xe=Math.min(.1,ie-le);le=ie,y.rotation.y+=.4*xe,f.material.opacity=.92+Math.sin(ie*1.5)*.06,d.material.opacity=.55+Math.sin(ie*1.5+1)*.08,p.material.opacity=.25+Math.sin(ie*1.5+2)*.05,f.scale.setScalar(1+Math.sin(ie*2.3)*.018);for(const z of T){z.companionTheta+=z.def.companionOmega*xe,z.edmundsPhi+=z.def.edmundsOmega*xe;const de=Math.cos(z.companionTheta)*z.def.companionR,ve=Math.sin(z.companionTheta)*z.def.companionR;z.companionOrbitGroup.position.set(de,0,ve);const be=Math.cos(z.edmundsPhi)*z.def.edmundsR,me=Math.sin(z.edmundsPhi)*z.def.edmundsR;z.edmundsGroup.position.set(be,0,me)}for(const z of x){const de=z.userData;de.type==="simple"?(de.theta+=de.omega*xe,z.position.x=Math.cos(de.theta)*de.orbitR,z.position.z=Math.sin(de.theta)*de.orbitR):de.type==="elliptical"&&(de.theta+=de.omega*xe,z.position.x=Math.cos(de.theta)*de.rx,z.position.z=Math.sin(de.theta)*de.rz),de.id!=="miller"&&(z.rotation.y+=.3*xe),z.getWorldPosition(de.worldPos);const ve=de.trailPos;for(let me=0;me<ro-1;me++){const Ce=me*3,we=(me+1)*3;ve[Ce]=ve[we],ve[Ce+1]=ve[we+1],ve[Ce+2]=ve[we+2]}const be=(ro-1)*3;ve[be]=de.worldPos.x,ve[be+1]=.04,ve[be+2]=de.worldPos.z,de.trailAttr.needsUpdate=!0}O.uTime.value=ie}function Oe(){var ie,xe;n.domElement.removeEventListener("pointerdown",te),Q.dispose(),oe.dispose(),t.remove(c),u.geometry.dispose(),u.material.dispose(),f.geometry.dispose(),f.material.dispose(),d.geometry.dispose(),d.material.dispose(),p.geometry.dispose(),p.material.dispose(),h.geometry.dispose(),h.material.dispose();for(const z of x)z.geometry.dispose(),z.material.dispose(),(xe=(ie=z.material.map)==null?void 0:ie.dispose)==null||xe.call(ie);for(const z of _)z.geometry.dispose(),z.material.dispose();for(const z of E)z.geometry.dispose(),z.material.dispose();for(const z of T)z.companion.geometry.dispose(),z.companion.material.dispose(),z.companionHalo.geometry.dispose(),z.companionHalo.material.dispose();L.geometry.dispose(),D.dispose(),M.geometry.dispose(),S.dispose(),O.uBackgroundCube.value.dispose(),t.remove(U),t.remove(P)}return{render:Ae,dispose:Oe,setParam(){}}}function HR(t){const e=[];for(let i=0;i<6;i++){const r=document.createElement("canvas");r.width=r.height=t;const o=r.getContext("2d");o.fillStyle="#0a0820",o.fillRect(0,0,t,t),o.fillStyle="#c8b8ff";for(let s=0;s<80;s++){const a=Math.random()*t,l=Math.random()*t,c=Math.random()*1.2+.3;o.globalAlpha=.3+Math.random()*.7,o.beginPath(),o.arc(a,l,c,0,Math.PI*2),o.fill()}o.globalAlpha=1,e.push(r)}const n=new Eu(e);return n.needsUpdate=!0,n.colorSpace=Xt,n}function GR({onPlanetClick:t}){const e=document.createElement("div");e.style.cssText=`
    position: absolute; left: 16px; top: 50%; transform: translateY(-50%);
    z-index: 18; display: flex; flex-direction: column; gap: 10px;
    font: 12px/1.4 -apple-system, system-ui, "PingFang SC", sans-serif;
    max-width: 220px;
  `;const n=[{id:"miller",emoji:"🌊",name:"米勒星",dist:"~1.1 Rs",dilation:"1小时 = 7年",accent:"rgba(59,143,217,0.45)"},{id:"mann",emoji:"❄️",name:"曼恩星",dist:"~28 Rs",dilation:"轻度 (数月/年)",accent:"rgba(198,232,240,0.45)"},{id:"edmunds",emoji:"🏜️",name:"爱德蒙斯星",dist:"~43 Rs",dilation:"极轻微 (数天/年)",accent:"rgba(200,137,90,0.45)"}];for(const s of n){const a=document.createElement("div");a.style.cssText=`
      padding: 11px 14px; border-radius: 12px; cursor: pointer;
      background: rgba(20,20,26,0.65); backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(255,255,255,0.12); color: #fff;
      transition: all 0.18s;
      box-shadow: 0 4px 14px rgba(0,0,0,0.4);
    `,a.innerHTML=`
      <div style="font-size:14px;font-weight:600;margin-bottom:5px;letter-spacing:0.3px">${s.emoji} ${s.name}</div>
      <div style="font-size:11px;opacity:0.72">距 Gargantua: ${s.dist}</div>
      <div style="font-size:11px;opacity:0.72">时间膨胀: ${s.dilation}</div>
      <div style="font-size:10px;opacity:0.5;margin-top:5px;letter-spacing:0.5px">点击飞向表面 →</div>
    `,a.addEventListener("mouseenter",()=>{a.style.background=`linear-gradient(135deg, rgba(20,20,26,0.72), ${s.accent})`,a.style.borderColor="rgba(255,91,124,0.55)",a.style.transform="translateX(4px)"}),a.addEventListener("mouseleave",()=>{a.style.background="rgba(20,20,26,0.65)",a.style.borderColor="rgba(255,255,255,0.12)",a.style.transform="translateX(0)"}),a.addEventListener("click",()=>t(s.id)),e.appendChild(a)}const i=typeof window!="undefined"?window.matchMedia("(max-width: 767px)"):null,r=()=>{if(i)if(i.matches){e.style.top="116px",e.style.left="12px",e.style.right="12px",e.style.transform="none",e.style.flexDirection="row",e.style.maxWidth="none",e.style.gap="6px",e.style.overflowX="auto";for(const s of e.children)s.style.minWidth="160px",s.style.flex="0 0 auto"}else{e.style.top="50%",e.style.left="16px",e.style.right="",e.style.transform="translateY(-50%)",e.style.flexDirection="column",e.style.maxWidth="220px",e.style.gap="10px",e.style.overflowX="";for(const s of e.children)s.style.minWidth="",s.style.flex=""}};r();const o=()=>r();return i&&(i.addEventListener?i.addEventListener("change",o):i.addListener&&i.addListener(o)),{el:e,dispose(){i&&(i.removeEventListener?i.removeEventListener("change",o):i.removeListener&&i.removeListener(o)),e.parentNode&&e.parentNode.removeChild(e)}}}function VR({onToggle:t,onSpeed:e,initialSpeed:n}){const i=document.createElement("div");i.style.cssText=`
    position: absolute; left: 50%; bottom: calc(env(safe-area-inset-bottom, 0px) + 22px); transform: translateX(-50%);
    z-index: 18; display: flex; align-items: center; gap: 14px;
    padding: 10px 18px; border-radius: 26px;
    background: rgba(20,20,26,0.7); backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,0.14); color: #fff;
    font: 12px -apple-system, system-ui, "PingFang SC", sans-serif;
    box-shadow: 0 4px 18px rgba(0,0,0,0.45);
    white-space: nowrap;
  `;let r=(n!=null?n:1)>0;const o=document.createElement("button");o.style.cssText=`
    padding: 0; width: 34px; height: 34px; border: none; border-radius: 50%;
    background: rgba(255,91,124,0.9); color: #fff; cursor: pointer;
    font-size: 14px; line-height: 34px;
    -webkit-tap-highlight-color: transparent;
    transition: background 0.15s;
  `,o.textContent=r?"⏸":"▶",o.addEventListener("mouseenter",()=>{o.style.background="rgba(255,91,124,1)"}),o.addEventListener("mouseleave",()=>{o.style.background="rgba(255,91,124,0.9)"}),o.addEventListener("click",()=>{r=!r,o.textContent=r?"⏸":"▶",t==null||t(r)});const s=document.createElement("input");s.type="range",s.min="0",s.max="4",s.step="0.05",s.value=String(n!=null?n:1),s.style.cssText=`
    width: 160px; accent-color: #ff5b7c; cursor: pointer;
    -webkit-appearance: none; appearance: none;
    height: 4px; border-radius: 2px;
    background: rgba(255,255,255,0.15);
  `;const a=document.createElement("style");a.textContent=`
    .__interstellar-time-slider::-webkit-slider-thumb {
      -webkit-appearance: none; appearance: none;
      width: 14px; height: 14px; border-radius: 50%;
      background: #ff5b7c; cursor: pointer;
      border: 2px solid rgba(255,255,255,0.9);
    }
    .__interstellar-time-slider::-moz-range-thumb {
      width: 14px; height: 14px; border-radius: 50%;
      background: #ff5b7c; cursor: pointer;
      border: 2px solid rgba(255,255,255,0.9);
    }
  `,s.classList.add("__interstellar-time-slider"),document.head.appendChild(a);const l=document.createElement("span");return l.textContent=(n!=null?n:1).toFixed(2)+"×",l.style.cssText=`
    min-width: 44px; text-align: center; opacity: 0.88;
    font-variant-numeric: tabular-nums; font-weight: 600;
  `,s.addEventListener("input",()=>{const c=parseFloat(s.value);l.textContent=c.toFixed(2)+"×",e==null||e(c);const u=c>0;u!==r&&(r=u,o.textContent=r?"⏸":"▶",t==null||t(r))}),i.appendChild(o),i.appendChild(s),i.appendChild(l),{el:i,dispose(){a.parentNode&&a.parentNode.removeChild(a),i.parentNode&&i.parentNode.removeChild(i)}}}const WR=Object.freeze(Object.defineProperty({__proto__:null,createBody:BR},Symbol.toStringTag,{value:"Module"})),$R=`
varying vec3 vWorldPos;
varying vec3 vNormal;
void main() {
  vNormal = normalize(normalMatrix * normal);
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;function jR(t){const e=new it(2,64,32),n=new mt({vertexShader:$R,fragmentShader:l_,uniforms:t,side:Ci});return new Se(e,n)}function c_(t){var e,n,i,r,o;for(const s of[...t.children])c_(s),(n=(e=s.material)==null?void 0:e.dispose)==null||n.call(e),(o=(r=(i=s.userData)==null?void 0:i.texture)==null?void 0:r.dispose)==null||o.call(r)}async function XR({scene:t,camera:e,renderer:n,controls:i}){const r={uBackgroundCube:{value:cl(256)},uDistortion:{value:.7},uTime:{value:0}},o=jR(r);t.add(o);const s=Cu(new N(-9,5,-10),e,80);t.add(s);const l=[{name:"🌊 米勒",color:3903449,pos:new N(5,3,-8)},{name:"❄️ 曼恩",color:13035760,pos:new N(-2,5,-10)}].map(L=>{const U=kn(L.color,L.pos);t.add(U);const P=Vt(L.name,"#dfe8f5");return P.position.set(0,-.55,0),P.scale.set(1,.25,1),U.add(P),Pu(U,s.position,Ru(L.name))}),c=new N(-7,-1,-7),u=Math.atan2(c.z,c.x),f=Math.sqrt(c.x**2+c.z**2),d=kn(16766880,c,1);d.userData=vn(Ot({},d.userData),{omega:.115,type:"binary-companion"});const p=Vt("⭐ 伴星","#ffd7a0");p.position.set(0,.45,0),p.scale.set(1,.25,1),d.add(p),t.add(d);const m=kn(13142362,new N(1,0,0),.9);m.userData=vn(Ot({},m.userData),{omega:.6,radius:1,type:"around-companion"});const v=Vt("🏜️ 爱德蒙","#dfe8f5");v.position.set(0,.45,0),v.scale.set(1,.25,1),m.add(v),d.add(m);const g={front:{pos:new N(0,0,6),target:new N(0,0,0)},edge:{pos:new N(6,0,0),target:new N(0,0,0)},overview:{pos:new N(0,4,16),target:new N(0,0,0)}},h=3,y=30;let x=6,_="orbit",E=0,T=!1,w=1,b=new N(0,0,x);e.position.set(0,0,x),e.lookAt(0,0,0);function O(){i&&(i.enableRotate=!0,i.enablePan=!0,i.enableZoom=!1)}O();function S(L){L.preventDefault(),L.stopPropagation();const U=L.deltaY>0?1.08:1/1.08;x=Math.max(h,Math.min(y,x*U))}n.domElement.addEventListener("wheel",S,{passive:!1});function M(){T=!0}function C(){if(!T||(T=!1,_!=="orbit"))return;const L=e.position.x,U=e.position.z,P=Math.sqrt(L*L+U*U);P>.5&&(E=Math.atan2(U,L),x=Math.max(h,Math.min(y,P))),i==null||i.update()}n.domElement.addEventListener("pointerdown",M),n.domElement.addEventListener("pointerup",C),n.domElement.addEventListener("pointerleave",C);function I(L){r.uTime.value=L;for(const B of l)B.update(L);const U=u+d.userData.omega*L;d.position.x=Math.cos(U)*f,d.position.z=Math.sin(U)*f,d.position.y=c.y;const P=L*m.userData.omega,W=m.userData.radius;m.position.x=Math.cos(P)*W,m.position.z=Math.sin(P)*W,m.position.y=0,_==="orbit"?(T||(E+=.002,e.position.x=Math.cos(E)*x,e.position.z=Math.sin(E)*x,e.position.y=Math.sin(E*.7)*1.2,e.lookAt(0,0,0)),o.rotation.y=L*.05):(w<1&&(w=Math.min(1,w+.04),e.position.lerp(b,w),e.lookAt(0,0,0)),o.rotation.y=L*.03)}function k(L,U){if(L==="distortion")r.uDistortion.value=U;else if(L==="perspective")if(_=U,U==="orbit"){const P=e.position.x,W=e.position.z,B=Math.sqrt(P*P+W*W);B>.5&&(E=Math.atan2(W,P),x=Math.max(h,Math.min(y,B))),i==null||i.update()}else g[U]&&(b.copy(g[U].pos),w=0)}function D(){t.remove(o),o.geometry.dispose(),o.material.dispose(),t.remove(s),s.material.dispose(),s.userData.texture.dispose();for(const L of l)t.remove(L.sprite),L.sprite.material.dispose(),L.sprite.userData.texture.dispose();t.remove(d),d.material.dispose(),d.userData.texture.dispose(),c_(d),r.uBackgroundCube.value.dispose(),n.domElement.removeEventListener("wheel",S),n.domElement.removeEventListener("pointerdown",M),n.domElement.removeEventListener("pointerup",C),n.domElement.removeEventListener("pointerleave",C)}return{render:I,dispose:D,setParam:k}}const YR=Object.freeze(Object.defineProperty({__proto__:null,createBody:XR},Symbol.toStringTag,{value:"Module"}));