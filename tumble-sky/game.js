var THREE=(()=>{var Fa,Ba,za,Ga,ha,Ha;var nt=Object.defineProperty,St=Object.getOwnPropertyDescriptor,Ft=Object.getOwnPropertyNames,xt=Object.prototype.hasOwnProperty,Ci=(e,t)=>{for(var i in t)nt(e,i,{get:t[i],enumerable:!0})},se=(e,t,i,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Ft(t))!xt.call(e,a)&&a!==i&&nt(e,a,{get:()=>t[a],enumerable:!(r=St(t,a))||r.enumerable});return e},re=e=>se(nt({},"__esModule",{value:!0}),e),Ge={};Ci(Ge,{BackSide:()=>Je,BoxGeometry:()=>nn,CanvasTexture:()=>Zc,CircleGeometry:()=>Qc,Color:()=>It,ConeGeometry:()=>$c,CylinderGeometry:()=>El,DirectionalLight:()=>sd,DoubleSide:()=>ct,DynamicDrawUsage:()=>fc,ExtrudeGeometry:()=>Pu,Fog:()=>Fc,Group:()=>Ya,HemisphereLight:()=>rd,InstancedMesh:()=>Yc,Mesh:()=>Tr,MeshBasicMaterial:()=>ul,MeshLambertMaterial:()=>Hu,Object3D:()=>qi,PCFShadowMap:()=>Mt,PerspectiveCamera:()=>xr,PlaneGeometry:()=>Ao,RepeatWrapping:()=>fa,RoundedBoxGeometry:()=>d0,SRGBColorSpace:()=>$i,Scene:()=>Bc,ShaderMaterial:()=>Kr,Shape:()=>Nl,SphereGeometry:()=>Uu,TorusGeometry:()=>Du,Vector3:()=>D,WebGLRenderer:()=>u0});/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/var Qe=0,De=1,Pt=2,Mt=1,Oe=2,tt=3,ci=0,Je=1,ct=2,le=0,J=1,O=2,ee=3,q=4,Fe=5,Te=100,Nt=101,Rt=102,Ht=103,$t=104,ir=200,gi=201,Yt=202,zi=203,vi=204,Vt=205,oi=206,wi=207,ye=208,Tt=209,yi=210,Xi=211,rr=212,Di=213,yr=214,Yi=0,Sr=1,Zt=2,Gi=3,ar=4,Hr=5,lr=6,hr=7,Pr=0,cr=1,X=2,be=0,kt=1,mt=2,Xt=3,ei=4,Li=5,Nr=6,pi=7,Ji=300,Hi=301,ur=302,Ir=303,kr=304,fa=1e3,dr=1001,pr=1002,Si=1003,$r=1004,Ki=1005,Pi=1006,Wa=1007,k=1008,ne=1009,Q=1010,me=1011,ke=1012,ht=1013,oe=1014,ze=1015,et=1016,Et=1017,ai=1018,Ai=1020,ti=35902,Zi=35899,Qi=1021,fr=1022,ji=1023,_i=1026,Ni=1027,Xa=1028,cs=1029,ea=1030,us=1031,ds=1033,Mn=33776,yn=33777,Sn=33778,En=33779,ps=35840,fs=35841,ms=35842,gs=35843,vs=36196,_s=37492,xs=37496,Ms=37488,ys=37489,bn=37490,Ss=37491,Es=37808,bs=37809,Ts=37810,ws=37811,As=37812,Rs=37813,Cs=37814,Ls=37815,Ps=37816,Ns=37817,Is=37818,Us=37819,Ds=37820,Os=37821,Fs=36492,Bs=36494,zs=36495,Gs=36283,Hs=36284,Tn=36285,ks=36286,wn=2300,Vs=2301,Ws=2302,Bo=2303,zo=2400,Go=2401,Ho=2402,nc=3200,Xs=0,sc=1,Vr="",$i="srgb",An="srgb-linear",Rn="linear",jt="srgb",js=7680,oc=519,lc=512,hc=513,cc=514,ko=515,uc=516,dc=517,Vo=518,Wo=519,pc=35044,fc=35048,Xo="300 es",mr=2e3,ja=2001;function mc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function gc(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Cn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function vc(){let e=Cn("canvas");return e.style.display="block",e}var jo={},ma=null;function qo(...e){let t="THREE."+e.shift();ma?ma("log",t,...e):console.log(t,...e)}function Yo(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ut(...e){e=Yo(e);let t="THREE."+e.shift();if(ma)ma("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function pt(...e){e=Yo(e);let t="THREE."+e.shift();if(ma)ma("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Ln(...e){let t=e.join(" ");t in jo||(jo[t]=!0,ut(...e))}function _c(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var xc={[Yi]:Yi,[Zt]:lr,[ar]:ar,[Gi]:Hr,[Sr]:Sr,[lr]:Zt,[hr]:hr,[Hr]:Gi},ta=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qs=Math.PI/180,Ys=180/Math.PI;function ga(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Oi[e&255]+Oi[e>>8&255]+Oi[e>>16&255]+Oi[e>>24&255]+"-"+Oi[t&255]+Oi[t>>8&255]+"-"+Oi[t>>16&15|64]+Oi[t>>24&255]+"-"+Oi[i&63|128]+Oi[i>>8&255]+"-"+Oi[i>>16&255]+Oi[i>>24&255]+Oi[r&255]+Oi[r>>8&255]+Oi[r>>16&255]+Oi[r>>24&255]).toLowerCase()}function Ct(e,t,i){return Math.max(t,Math.min(i,e))}function Mc(e,t){return(e%t+t)%t}function Js(e,t,i){return(1-i)*e+i*t}function yc(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Ks(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sc(e,t){if(t.constructor===Float32Array)return e;let i=Ks(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Ec(e,t){if(t.constructor===Float32Array)return e;let i=Ks(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var Ie=(Fa=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ct(this.x,t.x,i.x),this.y=Ct(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ct(this.x,t,i),this.y=Ct(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ct(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Ct(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fa.prototype.isVector2=!0,Fa),ia=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],d=a[n+0],u=a[n+1],f=a[n+2],_=a[n+3];if(c!==_||o!==d||l!==u||h!==f){let M=o*d+l*u+h*f+c*_;M<0&&(d=-d,u=-u,f=-f,_=-_,M=-M);let m=1-s;if(M<.9995){let p=Math.acos(M),E=Math.sin(p);m=Math.sin(m*p)/E,s=Math.sin(s*p)/E,o=o*m+d*s,l=l*m+u*s,h=h*m+f*s,c=c*m+_*s}else{o=o*m+d*s,l=l*m+u*s,h=h*m+f*s,c=c*m+_*s;let p=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=p,l*=p,h*=p,c*=p}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],d=a[n+1],u=a[n+2],f=a[n+3];return e[t]=s*f+h*c+o*u-l*d,e[t+1]=o*f+h*d+l*c-s*u,e[t+2]=l*f+h*u+s*d-o*c,e[t+3]=h*f-s*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),d=o(i/2),u=o(r/2),f=o(a/2);switch(n){case"XYZ":this._x=d*h*c+l*u*f,this._y=l*u*c-d*h*f,this._z=l*h*f+d*u*c,this._w=l*h*c-d*u*f;break;case"YXZ":this._x=d*h*c+l*u*f,this._y=l*u*c-d*h*f,this._z=l*h*f-d*u*c,this._w=l*h*c+d*u*f;break;case"ZXY":this._x=d*h*c-l*u*f,this._y=l*u*c+d*h*f,this._z=l*h*f+d*u*c,this._w=l*h*c-d*u*f;break;case"ZYX":this._x=d*h*c-l*u*f,this._y=l*u*c+d*h*f,this._z=l*h*f-d*u*c,this._w=l*h*c+d*u*f;break;case"YZX":this._x=d*h*c+l*u*f,this._y=l*u*c+d*h*f,this._z=l*h*f-d*u*c,this._w=l*h*c-d*u*f;break;case"XZY":this._x=d*h*c-l*u*f,this._y=l*u*c-d*h*f,this._z=l*h*f+d*u*c,this._w=l*h*c+d*u*f;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=i+s+c;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-o)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>s&&i>c){let u=2*Math.sqrt(1+i-s-c);this._w=(h-o)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(s>c){let u=2*Math.sqrt(1+s-i-c);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-i-s);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(o+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=(Ba=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Jo.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Jo.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),c=2*(o*i-n*a),d=2*(n*r-s*i);return this.x=i+l*h+s*d-o*c,this.y=r+l*c+o*h-n*d,this.z=a+l*d+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ct(this.x,t.x,i.x),this.y=Ct(this.y,t.y,i.y),this.z=Ct(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ct(this.x,t,i),this.y=Ct(this.y,t,i),this.z=Ct(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ct(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Zs.copy(this).projectOnVector(t),this.sub(Zs)}reflect(t){return this.sub(Zs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Ct(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba.prototype.isVector3=!0,Ba),Zs=new D,Jo=new ia,vt=(za=class{constructor(t,i,r,a,n,s,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],d=r[7],u=r[2],f=r[5],_=r[8],M=a[0],m=a[3],p=a[6],E=a[1],T=a[4],y=a[7],w=a[2],C=a[5],g=a[8];return n[0]=s*M+o*E+l*w,n[3]=s*m+o*T+l*C,n[6]=s*p+o*y+l*g,n[1]=h*M+c*E+d*w,n[4]=h*m+c*T+d*C,n[7]=h*p+c*y+d*g,n[2]=u*M+f*E+_*w,n[5]=u*m+f*T+_*C,n[8]=u*p+f*y+_*g,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*s-o*h,u=o*l-c*n,f=h*n-s*l,_=i*d+r*u+a*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=d*M,t[1]=(a*h-c*r)*M,t[2]=(o*r-a*s)*M,t[3]=u*M,t[4]=(c*i-a*l)*M,t[5]=(a*n-o*i)*M,t[6]=f*M,t[7]=(r*l-h*i)*M,t[8]=(s*i-r*n)*M,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qs.makeScale(t,i)),this}rotate(t){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qs.makeRotation(-t)),this}translate(t,i){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qs.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},za.prototype.isMatrix3=!0,za),Qs=new vt,Ko=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zo=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bc(){let e={enabled:!0,workingColorSpace:An,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===jt&&(a.r=Ur(a.r),a.g=Ur(a.g),a.b=Ur(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===jt&&(a.r=va(a.r),a.g=va(a.g),a.b=va(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Vr?Rn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[An]:{primaries:t,whitePoint:r,transfer:Rn,toXYZ:Ko,fromXYZ:Zo,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:$i},outputColorSpaceConfig:{drawingBufferColorSpace:$i}},[$i]:{primaries:t,whitePoint:r,transfer:jt,toXYZ:Ko,fromXYZ:Zo,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:$i}}}),e}var Ut=bc();function Ur(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function va(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var _a,Tc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_a===void 0&&(_a=Cn("canvas")),_a.width=e.width,_a.height=e.height;let r=_a.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=_a}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Ur(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ur(t[i]/255)*255):t[i]=Ur(t[i]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wc=0,$s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wc++}),this.uuid=ga(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(eo(r[n].image)):a.push(eo(r[n]))}else a=eo(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function eo(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Tc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var Ac=0,to=new D,nr=class ls extends ta{constructor(t=ls.DEFAULT_IMAGE,i=ls.DEFAULT_MAPPING,r=dr,a=dr,n=Pi,s=k,o=ji,l=ne,h=ls.DEFAULT_ANISOTROPY,c=Vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ac++}),this.uuid=ga(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(to).x}get height(){return this.source.getSize(to).y}get depth(){return this.source.getSize(to).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){ut(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){ut(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ji)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fa:t.x=t.x-Math.floor(t.x);break;case dr:t.x=t.x<0?0:1;break;case pr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fa:t.y=t.y-Math.floor(t.y);break;case dr:t.y=t.y<0?0:1;break;case pr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nr.DEFAULT_IMAGE=null,nr.DEFAULT_MAPPING=Ji,nr.DEFAULT_ANISOTROPY=1;var fi=(Ga=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],d=s[5],u=s[9],f=s[2],_=s[6],M=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-f)<.01&&Math.abs(u-_)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(o+d+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let p=(o+1)/2,E=(d+1)/2,T=(M+1)/2,y=(l+c)/4,w=(h+f)/4,C=(u+_)/4;return p>E&&p>T?p<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(p),a=y/r,n=w/r):E>T?E<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(E),r=y/a,n=C/a):T<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(T),r=w/n,a=C/n),this.set(r,a,n,i),this}let m=Math.sqrt((_-u)*(_-u)+(h-f)*(h-f)+(c-l)*(c-l));return Math.abs(m)<.001&&(m=1),this.x=(_-u)/m,this.y=(h-f)/m,this.z=(c-l)/m,this.w=Math.acos((o+d+M-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ct(this.x,t.x,i.x),this.y=Ct(this.y,t.y,i.y),this.z=Ct(this.z,t.z,i.z),this.w=Ct(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ct(this.x,t,i),this.y=Ct(this.y,t,i),this.z=Ct(this.z,t,i),this.w=Ct(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ct(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga.prototype.isVector4=!0,Ga),Rc=class extends ta{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new fi(0,0,e,t),this.scissorTest=!1,this.viewport=new fi(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new nr({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Er=class extends Rc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qo=class extends nr{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Si,this.minFilter=Si,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Cc=class extends nr{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Si,this.minFilter=Si,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ii=(ha=class{constructor(t,i,r,a,n,s,o,l,h,c,d,u,f,_,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,d,u,f,_,M,m)}set(t,i,r,a,n,s,o,l,h,c,d,u,f,_,M,m){let p=this.elements;return p[0]=t,p[4]=i,p[8]=r,p[12]=a,p[1]=n,p[5]=s,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=d,p[14]=u,p[3]=f,p[7]=_,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ha().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/xa.setFromMatrixColumn(t,0).length(),n=1/xa.setFromMatrixColumn(t,1).length(),s=1/xa.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let u=s*c,f=s*d,_=o*c,M=o*d;i[0]=l*c,i[4]=-l*d,i[8]=h,i[1]=f+_*h,i[5]=u-M*h,i[9]=-o*l,i[2]=M-u*h,i[6]=_+f*h,i[10]=s*l}else if(t.order==="YXZ"){let u=l*c,f=l*d,_=h*c,M=h*d;i[0]=u+M*o,i[4]=_*o-f,i[8]=s*h,i[1]=s*d,i[5]=s*c,i[9]=-o,i[2]=f*o-_,i[6]=M+u*o,i[10]=s*l}else if(t.order==="ZXY"){let u=l*c,f=l*d,_=h*c,M=h*d;i[0]=u-M*o,i[4]=-s*d,i[8]=_+f*o,i[1]=f+_*o,i[5]=s*c,i[9]=M-u*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let u=s*c,f=s*d,_=o*c,M=o*d;i[0]=l*c,i[4]=_*h-f,i[8]=u*h+M,i[1]=l*d,i[5]=M*h+u,i[9]=f*h-_,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let u=s*l,f=s*h,_=o*l,M=o*h;i[0]=l*c,i[4]=M-u*d,i[8]=_*d+f,i[1]=d,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=f*d+_,i[10]=u-M*d}else if(t.order==="XZY"){let u=s*l,f=s*h,_=o*l,M=o*h;i[0]=l*c,i[4]=-d,i[8]=h*c,i[1]=u*d+M,i[5]=s*c,i[9]=f*d-_,i[2]=_*d-f,i[6]=o*c,i[10]=M*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lc,t,Pc)}lookAt(t,i,r){let a=this.elements;return er.subVectors(t,i),er.lengthSq()===0&&(er.z=1),er.normalize(),Wr.crossVectors(r,er),Wr.lengthSq()===0&&(Math.abs(r.z)===1?er.x+=1e-4:er.z+=1e-4,er.normalize(),Wr.crossVectors(r,er)),Wr.normalize(),Pn.crossVectors(er,Wr),a[0]=Wr.x,a[4]=Pn.x,a[8]=er.x,a[1]=Wr.y,a[5]=Pn.y,a[9]=er.y,a[2]=Wr.z,a[6]=Pn.z,a[10]=er.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],d=r[5],u=r[9],f=r[13],_=r[2],M=r[6],m=r[10],p=r[14],E=r[3],T=r[7],y=r[11],w=r[15],C=a[0],g=a[4],S=a[8],L=a[12],z=a[1],P=a[5],F=a[9],$=a[13],A=a[2],W=a[6],ie=a[10],V=a[14],Ee=a[3],K=a[7],Z=a[11],pe=a[15];return n[0]=s*C+o*z+l*A+h*Ee,n[4]=s*g+o*P+l*W+h*K,n[8]=s*S+o*F+l*ie+h*Z,n[12]=s*L+o*$+l*V+h*pe,n[1]=c*C+d*z+u*A+f*Ee,n[5]=c*g+d*P+u*W+f*K,n[9]=c*S+d*F+u*ie+f*Z,n[13]=c*L+d*$+u*V+f*pe,n[2]=_*C+M*z+m*A+p*Ee,n[6]=_*g+M*P+m*W+p*K,n[10]=_*S+M*F+m*ie+p*Z,n[14]=_*L+M*$+m*V+p*pe,n[3]=E*C+T*z+y*A+w*Ee,n[7]=E*g+T*P+y*W+w*K,n[11]=E*S+T*F+y*ie+w*Z,n[15]=E*L+T*$+y*V+w*pe,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],f=t[14],_=t[3],M=t[7],m=t[11],p=t[15],E=l*f-h*u,T=o*f-h*d,y=o*u-l*d,w=s*f-h*c,C=s*u-l*c,g=s*d-o*c;return i*(M*E-m*T+p*y)-r*(_*E-m*w+p*C)+a*(_*T-M*w+p*g)-n*(_*y-M*C+m*g)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return i*(s*c-o*h)-r*(n*c-o*l)+a*(n*h-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],f=t[11],_=t[12],M=t[13],m=t[14],p=t[15],E=i*o-r*s,T=i*l-a*s,y=i*h-n*s,w=r*l-a*o,C=r*h-n*o,g=a*h-n*l,S=c*M-d*_,L=c*m-u*_,z=c*p-f*_,P=d*m-u*M,F=d*p-f*M,$=u*p-f*m,A=E*$-T*F+y*P+w*z-C*L+g*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/A;return t[0]=(o*$-l*F+h*P)*W,t[1]=(a*F-r*$-n*P)*W,t[2]=(M*g-m*C+p*w)*W,t[3]=(u*C-d*g-f*w)*W,t[4]=(l*z-s*$-h*L)*W,t[5]=(i*$-a*z+n*L)*W,t[6]=(m*y-_*g-p*T)*W,t[7]=(c*g-u*y+f*T)*W,t[8]=(s*F-o*z+h*S)*W,t[9]=(r*z-i*F-n*S)*W,t[10]=(_*C-M*y+p*E)*W,t[11]=(d*y-c*C-f*E)*W,t[12]=(o*L-s*P-l*S)*W,t[13]=(i*P-r*L+a*S)*W,t[14]=(M*T-_*w-m*E)*W,t[15]=(c*w-d*T+u*E)*W,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,d=o+o,u=n*h,f=n*c,_=n*d,M=s*c,m=s*d,p=o*d,E=l*h,T=l*c,y=l*d,w=r.x,C=r.y,g=r.z;return a[0]=(1-(M+p))*w,a[1]=(f+y)*w,a[2]=(_-T)*w,a[3]=0,a[4]=(f-y)*C,a[5]=(1-(u+p))*C,a[6]=(m+E)*C,a[7]=0,a[8]=(_+T)*g,a[9]=(m-E)*g,a[10]=(1-(u+M))*g,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=xa.set(a[0],a[1],a[2]).length(),o=xa.set(a[4],a[5],a[6]).length(),l=xa.set(a[8],a[9],a[10]).length();n<0&&(s=-s),gr.copy(this);let h=1/s,c=1/o,d=1/l;return gr.elements[0]*=h,gr.elements[1]*=h,gr.elements[2]*=h,gr.elements[4]*=c,gr.elements[5]*=c,gr.elements[6]*=c,gr.elements[8]*=d,gr.elements[9]*=d,gr.elements[10]*=d,i.setFromRotationMatrix(gr),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=mr,l=!1){let h=this.elements,c=2*n/(i-t),d=2*n/(r-a),u=(i+t)/(i-t),f=(r+a)/(r-a),_,M;if(l)_=n/(s-n),M=s*n/(s-n);else if(o===mr)_=-(s+n)/(s-n),M=-2*s*n/(s-n);else if(o===ja)_=-s/(s-n),M=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=mr,l=!1){let h=this.elements,c=2/(i-t),d=2/(r-a),u=-(i+t)/(i-t),f=-(r+a)/(r-a),_,M;if(l)_=1/(s-n),M=s/(s-n);else if(o===mr)_=-2/(s-n),M=-(s+n)/(s-n);else if(o===ja)_=-1/(s-n),M=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=_,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},ha.prototype.isMatrix4=!0,ha),xa=new D,gr=new ii,Lc=new D(0,0,0),Pc=new D(1,1,1),Wr=new D,Pn=new D,er=new D,$o=new ii,el=new ia,Ma=class Wh{constructor(t=0,i=0,r=0,a=Wh.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],d=a[2],u=a[6],f=a[10];switch(i){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return $o.makeRotationFromQuaternion(t),this.setFromRotationMatrix($o,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return el.setFromEuler(this),this.setFromQuaternion(el,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ma.DEFAULT_ORDER="XYZ";var tl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nc=0,il=new D,ya=new ia,Dr=new ii,Nn=new D,qa=new D,Ic=new D,Uc=new ia,rl=new D(1,0,0),al=new D(0,1,0),nl=new D(0,0,1),sl={type:"added"},Dc={type:"removed"},Sa={type:"childadded",child:null},io={type:"childremoved",child:null},qi=class hs extends ta{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nc++}),this.uuid=ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hs.DEFAULT_UP.clone();let t=new D,i=new Ma,r=new ia,a=new D(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ii},normalMatrix:{value:new vt}}),this.matrix=new ii,this.matrixWorld=new ii,this.matrixAutoUpdate=hs.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ya.setFromAxisAngle(t,i),this.quaternion.multiply(ya),this}rotateOnWorldAxis(t,i){return ya.setFromAxisAngle(t,i),this.quaternion.premultiply(ya),this}rotateX(t){return this.rotateOnAxis(rl,t)}rotateY(t){return this.rotateOnAxis(al,t)}rotateZ(t){return this.rotateOnAxis(nl,t)}translateOnAxis(t,i){return il.copy(t).applyQuaternion(this.quaternion),this.position.add(il.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(rl,t)}translateY(t){return this.translateOnAxis(al,t)}translateZ(t){return this.translateOnAxis(nl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Nn.copy(t):Nn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dr.lookAt(qa,Nn,this.up):Dr.lookAt(Nn,qa,this.up),this.quaternion.setFromRotationMatrix(Dr),a&&(Dr.extractRotation(a.matrixWorld),ya.setFromRotationMatrix(Dr),this.quaternion.premultiply(ya.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(pt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sl),Sa.child=t,this.dispatchEvent(Sa),Sa.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Dc),io.child=t,this.dispatchEvent(io),io.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sl),Sa.child=t,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,t,Ic),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,Uc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),d=s(t.shapes),u=s(t.skeletons),f=s(t.animations),_=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),f.length>0&&(r.animations=f),_.length>0&&(r.nodes=_)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qi.DEFAULT_UP=new D(0,1,0),qi.DEFAULT_MATRIX_AUTO_UPDATE=!0,qi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ya=class extends qi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Oc={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ya,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ya,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ya,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let _ of e.hand.values()){let M=t.getJointPose(_,i),m=this._getHandJoint(l,_);M!==null&&(m.matrix.fromArray(M.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=M.radius),m.visible=M!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=.02,f=.005;l.inputState.pinching&&d>u+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Oc)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ya;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ol={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xr={h:0,s:0,l:0},In={h:0,s:0,l:0};function ao(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<.16666666666666666?e+(t-e)*6*i:i<.5?t:i<.6666666666666666?e+(t-e)*6*(.6666666666666666-i):e}var It=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ut.workingColorSpace){if(e=Mc(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=ao(n,a,e+1/3),this.g=ao(n,a,e),this.b=ao(n,a,e-1/3)}return Ut.colorSpaceToWorking(this,r),this}setStyle(e,t=$i){function i(a){a!==void 0&&parseFloat(a)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$i){let i=ol[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$i){return Ut.workingToColorSpace(Fi.copy(this),e),Math.round(Ct(Fi.r*255,0,255))*65536+Math.round(Ct(Fi.g*255,0,255))*256+Math.round(Ct(Fi.b*255,0,255))}getHexString(e=$i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Fi.copy(this),t);let i=Fi.r,r=Fi.g,a=Fi.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Fi.copy(this),t),e.r=Fi.r,e.g=Fi.g,e.b=Fi.b,e}getStyle(e=$i){Ut.workingToColorSpace(Fi.copy(this),e);let t=Fi.r,i=Fi.g,r=Fi.b;return e!==$i?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Xr),this.setHSL(Xr.h+e,Xr.s+t,Xr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xr),e.getHSL(In);let i=Js(Xr.h,In.h,t),r=Js(Xr.s,In.s,t),a=Js(Xr.l,In.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fi=new It;It.NAMES=ol;var Fc=class Xh{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=i,this.far=r}clone(){return new Xh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bc=class extends qi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ma,this.environmentIntensity=1,this.environmentRotation=new Ma,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vr=new D,Or=new D,no=new D,Fr=new D,Ea=new D,ba=new D,ll=new D,so=new D,oo=new D,lo=new D,ho=new fi,co=new fi,uo=new fi,Ja=class ka{constructor(t=new D,i=new D,r=new D){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),vr.subVectors(t,i),a.cross(vr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){vr.subVectors(a,i),Or.subVectors(r,i),no.subVectors(t,i);let s=vr.dot(vr),o=vr.dot(Or),l=vr.dot(no),h=Or.dot(Or),c=Or.dot(no),d=s*h-o*o;if(d===0)return n.set(0,0,0),null;let u=1/d,f=(h*l-o*c)*u,_=(s*c-o*l)*u;return n.set(1-f-_,_,f)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Fr)===null?!1:Fr.x>=0&&Fr.y>=0&&Fr.x+Fr.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Fr.x),l.addScaledVector(s,Fr.y),l.addScaledVector(o,Fr.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return ho.setScalar(0),co.setScalar(0),uo.setScalar(0),ho.fromBufferAttribute(t,i),co.fromBufferAttribute(t,r),uo.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(ho,n.x),s.addScaledVector(co,n.y),s.addScaledVector(uo,n.z),s}static isFrontFacing(t,i,r,a){return vr.subVectors(r,i),Or.subVectors(t,i),vr.cross(Or).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vr.subVectors(this.c,this.b),Or.subVectors(this.a,this.b),vr.cross(Or).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ka.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ka.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return ka.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return ka.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ka.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Ea.subVectors(a,r),ba.subVectors(n,r),so.subVectors(t,r);let l=Ea.dot(so),h=ba.dot(so);if(l<=0&&h<=0)return i.copy(r);oo.subVectors(t,a);let c=Ea.dot(oo),d=ba.dot(oo);if(c>=0&&d<=c)return i.copy(a);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return s=l/(l-c),i.copy(r).addScaledVector(Ea,s);lo.subVectors(t,n);let f=Ea.dot(lo),_=ba.dot(lo);if(_>=0&&f<=_)return i.copy(n);let M=f*h-l*_;if(M<=0&&h>=0&&_<=0)return o=h/(h-_),i.copy(r).addScaledVector(ba,o);let m=c*_-f*d;if(m<=0&&d-c>=0&&f-_>=0)return ll.subVectors(n,a),o=(d-c)/(d-c+(f-_)),i.copy(a).addScaledVector(ll,o);let p=1/(m+M+u);return s=M*p,o=u*p,i.copy(r).addScaledVector(Ea,s).addScaledVector(ba,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ra=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_r.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_r.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_r.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,_r):_r.fromBufferAttribute(a,n),_r.applyMatrix4(e.matrixWorld),this.expandByPoint(_r);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Un.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Un.copy(i.boundingBox)),Un.applyMatrix4(e.matrixWorld),this.union(Un)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_r),_r.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ka),Dn.subVectors(this.max,Ka),Ta.subVectors(e.a,Ka),wa.subVectors(e.b,Ka),Aa.subVectors(e.c,Ka),jr.subVectors(wa,Ta),qr.subVectors(Aa,wa),aa.subVectors(Ta,Aa);let t=[0,-jr.z,jr.y,0,-qr.z,qr.y,0,-aa.z,aa.y,jr.z,0,-jr.x,qr.z,0,-qr.x,aa.z,0,-aa.x,-jr.y,jr.x,0,-qr.y,qr.x,0,-aa.y,aa.x,0];return!po(t,Ta,wa,Aa,Dn)||(t=[1,0,0,0,1,0,0,0,1],!po(t,Ta,wa,Aa,Dn))?!1:(On.crossVectors(jr,qr),t=[On.x,On.y,On.z],po(t,Ta,wa,Aa,Dn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_r).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_r).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Br[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Br[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Br[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Br[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Br[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Br[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Br[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Br[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Br),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Br=[new D,new D,new D,new D,new D,new D,new D,new D],_r=new D,Un=new ra,Ta=new D,wa=new D,Aa=new D,jr=new D,qr=new D,aa=new D,Ka=new D,Dn=new D,On=new D,na=new D;function po(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){na.fromArray(e,n);let o=a.x*Math.abs(na.x)+a.y*Math.abs(na.y)+a.z*Math.abs(na.z),l=t.dot(na),h=i.dot(na),c=r.dot(na);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var xi=new D,Fn=new Ie,zc=0,Yr=class extends ta{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zc++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pc,this.updateRanges=[],this.gpuType=ze,this.version=0,this._normalizationScale=e!==void 0?Ks(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix3(e),this.setXY(t,Fn.x,Fn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix3(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ec(e,this.array)}},hl=class extends Yr{constructor(e,t,i){super(new Uint16Array(e),t,i)}},cl=class extends Yr{constructor(e,t,i){super(new Uint32Array(e),t,i)}},li=class extends Yr{constructor(e,t,i){super(new Float32Array(e),t,i)}},Gc=new ra,Za=new D,fo=new D,Qa=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Gc.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Za,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(fo)),this.expandByPoint(Za.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hc=0,sr=new ii,mo=new qi,Ra=new D,tr=new ra,$a=new ra,Ri=new D,br=class jh extends ta{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hc++}),this.uuid=ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mc(t)?cl:hl)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new vt().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return sr.makeRotationFromQuaternion(t),this.applyMatrix4(sr),this}rotateX(t){return sr.makeRotationX(t),this.applyMatrix4(sr),this}rotateY(t){return sr.makeRotationY(t),this.applyMatrix4(sr),this}rotateZ(t){return sr.makeRotationZ(t),this.applyMatrix4(sr),this}translate(t,i,r){return sr.makeTranslation(t,i,r),this.applyMatrix4(sr),this}scale(t,i,r){return sr.makeScale(t,i,r),this.applyMatrix4(sr),this}lookAt(t){return mo.lookAt(t),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new li(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ra);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];tr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ri.addVectors(this.boundingBox.min,tr.min),this.boundingBox.expandByPoint(Ri),Ri.addVectors(this.boundingBox.max,tr.max),this.boundingBox.expandByPoint(Ri)):(this.boundingBox.expandByPoint(tr.min),this.boundingBox.expandByPoint(tr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qa);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let r=this.boundingSphere.center;if(tr.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];$a.setFromBufferAttribute(o),this.morphTargetsRelative?(Ri.addVectors(tr.min,$a.min),tr.expandByPoint(Ri),Ri.addVectors(tr.max,$a.max),tr.expandByPoint(Ri)):(tr.expandByPoint($a.min),tr.expandByPoint($a.max))}tr.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Ri.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Ri));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ri.fromBufferAttribute(o,h),l&&(Ra.fromBufferAttribute(t,h),Ri.add(Ra)),a=Math.max(a,r.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Yr(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],h=new Uint8Array(r.count);for(let L=0;L<r.count;L++)o[L]=new D,l[L]=new D;let c=new D,d=new D,u=new D,f=new Ie,_=new Ie,M=new Ie,m=new D,p=new D;function E(L,z,P){h[L]=h[z]=h[P]=1,c.fromBufferAttribute(r,L),d.fromBufferAttribute(r,z),u.fromBufferAttribute(r,P),f.fromBufferAttribute(n,L),_.fromBufferAttribute(n,z),M.fromBufferAttribute(n,P),d.sub(c),u.sub(c),_.sub(f),M.sub(f);let F=1/(_.x*M.y-M.x*_.y);isFinite(F)&&(m.copy(d).multiplyScalar(M.y).addScaledVector(u,-_.y).multiplyScalar(F),p.copy(u).multiplyScalar(_.x).addScaledVector(d,-M.x).multiplyScalar(F),o[L].add(m),o[z].add(m),o[P].add(m),l[L].add(p),l[z].add(p),l[P].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,z=T.length;L<z;++L){let P=T[L],F=P.start,$=P.count;for(let A=F,W=F+$;A<W;A+=3)E(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let y=new D,w=new D,C=new D,g=new D;function S(L){C.fromBufferAttribute(a,L),g.copy(C);let z=o[L];y.copy(z),y.sub(C.multiplyScalar(C.dot(z))).normalize(),w.crossVectors(g,z);let P=w.dot(l[L])<0?-1:1;s.setXYZW(L,y.x,y.y,y.z,P)}for(let L=0,z=r.count;L<z;++L)h[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Yr(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,f=r.count;u<f;u++)r.setXYZ(u,0,0,0);let a=new D,n=new D,s=new D,o=new D,l=new D,h=new D,c=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),M=t.getX(u+1),m=t.getX(u+2);a.fromBufferAttribute(i,_),n.fromBufferAttribute(i,M),s.fromBufferAttribute(i,m),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),o.fromBufferAttribute(r,_),l.fromBufferAttribute(r,M),h.fromBufferAttribute(r,m),o.add(c),l.add(c),h.add(c),r.setXYZ(_,o.x,o.y,o.z),r.setXYZ(M,l.x,l.y,l.z),r.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=i.count;u<f;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),s.fromBufferAttribute(i,u+2),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),r.setXYZ(u+0,c.x,c.y,c.z),r.setXYZ(u+1,c.x,c.y,c.z),r.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Ri.fromBufferAttribute(t,i),Ri.normalize(),t.setXYZ(i,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),f=0,_=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*c;for(let p=0;p<c;p++)u[_++]=h[f++]}return new Yr(u,c,d)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new jh,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],f=t(u,r);l.push(f)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],d=n[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let d=s[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},go=new D,kc=new D,Vc=new vt,Jr=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=go.subVectors(i,t).cross(kc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(go),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Vc.getNormalMatrix(e),r=this.coplanarPoint(go).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wc=0,en=class extends ta{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=ga(),this.name="",this.type="Material",this.blending=J,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vi,this.blendDst=Vt,this.blendEquation=Te,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new It().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Jr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ie().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zr=new D,vo=new D,Bn=new D,zn=new D,Xc=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zr.copy(this.origin).addScaledVector(this.direction,t),zr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){vo.copy(e).add(t).multiplyScalar(.5),Bn.copy(t).sub(e).normalize(),zn.copy(this.origin).sub(vo);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Bn),s=zn.dot(this.direction),o=-zn.dot(Bn),l=zn.lengthSq(),h=Math.abs(1-n*n),c,d,u,f;if(h>0)if(c=n*o-s,d=n*s-o,f=a*h,c>=0)if(d>=-f)if(d<=f){let _=1/h;c*=_,d*=_,u=c*(c+n*d+2*s)+d*(n*c+d+2*o)+l}else d=a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;else d=-a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;else d<=-f?(c=Math.max(0,-(-n*a+s)),d=c>0?-a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l):d<=f?(c=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+l):(c=Math.max(0,-(n*a+s)),d=c>0?a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l);else d=n>0?-a:a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(vo).addScaledVector(Bn,d),u}intersectSphere(e,t){if(e.radius<0)return null;zr.subVectors(e.center,this.origin);let i=zr.dot(this.direction),r=zr.dot(zr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c):(s=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,zr)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,h=s.z,c=e.x-n.x,d=e.y-n.y,u=e.z-n.z,f=t.x-n.x,_=t.y-n.y,M=t.z-n.z,m=i.x-n.x,p=i.y-n.y,E=i.z-n.z,T=Math.abs(o),y=Math.abs(l),w=Math.abs(h),C,g,S,L,z,P,F,$,A,W,ie,V;if(T>=y&&T>=w?(S=o,P=c,A=f,V=m,o>=0?(C=l,g=h,L=d,z=u,F=_,$=M,W=p,ie=E):(C=h,g=l,L=u,z=d,F=M,$=_,W=E,ie=p)):y>=w?(S=l,P=d,A=_,V=p,l>=0?(C=h,g=o,L=u,z=c,F=M,$=f,W=E,ie=m):(C=o,g=h,L=c,z=u,F=f,$=M,W=m,ie=E)):(S=h,P=u,A=M,V=E,h>=0?(C=o,g=l,L=c,z=d,F=f,$=_,W=m,ie=p):(C=l,g=o,L=d,z=c,F=_,$=f,W=p,ie=m)),S===0)return null;let Ee=C/S,K=g/S,Z=1/S,pe=L-Ee*P,Ke=z-K*P,te=F-Ee*A,fe=$-K*A,je=W-Ee*V,it=ie-K*V,st=je*fe-it*te,xe=pe*it-Ke*je,_t=te*Ke-fe*pe;if(r){if(st<0||xe<0||_t<0)return null}else if((st<0||xe<0||_t<0)&&(st>0||xe>0||_t>0))return null;let Ot=st+xe+_t;if(Ot===0)return null;let Ye=Z*(st*P+xe*A+_t*V);return(Ot>0?Ye<0:Ye>0)?null:this.at(Ye/Ot,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ul=class extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ma,this.combine=Pr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dl=new ii,sa=new Xc,Gn=new Qa,pl=new D,Hn=new D,kn=new D,Vn=new D,_o=new D,Wn=new D,fl=new D,Xn=new D,Tr=class extends qi{constructor(e=new br,t=new ul){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){Wn.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(_o.fromBufferAttribute(c,e),n?Wn.addScaledVector(_o,h):Wn.addScaledVector(_o.sub(t),h))}t.add(Wn)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gn.copy(i.boundingSphere),Gn.applyMatrix4(a),sa.copy(e.ray).recast(e.near),!(Gn.containsPoint(sa.origin)===!1&&(sa.intersectSphere(Gn,pl)===null||sa.origin.distanceToSquared(pl)>(e.far-e.near)**2))&&(dl.copy(a).invert(),sa.copy(e.ray).applyMatrix4(dl),!(i.boundingBox!==null&&sa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,sa)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,d=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,_=d.length;f<_;f++){let M=d[f],m=n[M.materialIndex],p=Math.max(M.start,u.start),E=Math.min(s.count,Math.min(M.start+M.count,u.start+u.count));for(let T=p,y=E;T<y;T+=3){let w=s.getX(T),C=s.getX(T+1),g=s.getX(T+2);r=jn(this,m,e,i,l,h,c,w,C,g),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=M.materialIndex,t.push(r))}}else{let f=Math.max(0,u.start),_=Math.min(s.count,u.start+u.count);for(let M=f,m=_;M<m;M+=3){let p=s.getX(M),E=s.getX(M+1),T=s.getX(M+2);r=jn(this,n,e,i,l,h,c,p,E,T),r&&(r.faceIndex=Math.floor(M/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,_=d.length;f<_;f++){let M=d[f],m=n[M.materialIndex],p=Math.max(M.start,u.start),E=Math.min(o.count,Math.min(M.start+M.count,u.start+u.count));for(let T=p,y=E;T<y;T+=3){let w=T,C=T+1,g=T+2;r=jn(this,m,e,i,l,h,c,w,C,g),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=M.materialIndex,t.push(r))}}else{let f=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let M=f,m=_;M<m;M+=3){let p=M,E=M+1,T=M+2;r=jn(this,n,e,i,l,h,c,p,E,T),r&&(r.faceIndex=Math.floor(M/3),t.push(r))}}}};function jc(e,t,i,r,a,n,s,o){let l;if(t.side===Je?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===ci,o),l===null)return null;Xn.copy(o),Xn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Xn);return h<i.near||h>i.far?null:{distance:h,point:Xn.clone(),object:e}}function jn(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,Hn),e.getVertexPosition(l,kn),e.getVertexPosition(h,Vn);let c=jc(e,t,i,r,Hn,kn,Vn,fl);if(c){let d=new D;Ja.getBarycoord(fl,Hn,kn,Vn,d),a&&(c.uv=Ja.getInterpolatedAttribute(a,o,l,h,d,new Ie)),n&&(c.uv1=Ja.getInterpolatedAttribute(n,o,l,h,d,new Ie)),s&&(c.normal=Ja.getInterpolatedAttribute(s,o,l,h,d,new D),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new D,materialIndex:0};Ja.getNormal(Hn,kn,Vn,u.normal),c.face=u,c.barycoord=d}return c}var ml=class extends nr{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Si,h=Si,c,d){super(null,n,s,o,l,h,r,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gl=class extends Yr{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ca=new ii,vl=new ii,qn=[],_l=new ra,qc=new ii,tn=new Tr,rn=new Qa,Yc=class extends Tr{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,qc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ra),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),_l.copy(e.boundingBox).applyMatrix4(Ca),this.boundingBox.union(_l)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),rn.copy(e.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(rn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(tn.geometry=this.geometry,tn.material=this.material,tn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rn.copy(this.boundingSphere),rn.applyMatrix4(i),e.ray.intersectsSphere(rn)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ca),vl.multiplyMatrices(i,Ca),tn.matrixWorld=vl,tn.raycast(e,qn);for(let n=0,s=qn.length;n<s;n++){let o=qn[n];o.instanceId=a,o.object=this,t.push(o)}qn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ml(new Float32Array(r*this.count),r,this.count,Xa,ze));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},oa=new Qa,Jc=new Ie(.5,.5),Yn=new D,an=class{constructor(e=new Jr,t=new Jr,i=new Jr,r=new Jr,a=new Jr,n=new Jr){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mr,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],d=a[6],u=a[7],f=a[8],_=a[9],M=a[10],m=a[11],p=a[12],E=a[13],T=a[14],y=a[15];if(r[0].setComponents(l-n,u-h,m-f,y-p).normalize(),r[1].setComponents(l+n,u+h,m+f,y+p).normalize(),r[2].setComponents(l+s,u+c,m+_,y+E).normalize(),r[3].setComponents(l-s,u-c,m-_,y-E).normalize(),i)r[4].setComponents(o,d,M,T).normalize(),r[5].setComponents(l-o,u-d,m-M,y-T).normalize();else if(r[4].setComponents(l-o,u-d,m-M,y-T).normalize(),t===mr)r[5].setComponents(l+o,u+d,m+M,y+T).normalize();else if(t===ja)r[5].setComponents(o,d,M,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oa)}intersectsSprite(e){oa.center.set(0,0,0);let t=Jc.distanceTo(e.center);return oa.radius=.7071067811865476+t,oa.applyMatrix4(e.matrixWorld),this.intersectsSphere(oa)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Yn.x=r.normal.x>0?e.max.x:e.min.x,Yn.y=r.normal.y>0?e.max.y:e.min.y,Yn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xl=new ii,Kc=class qh{constructor(){this.coordinateSystem=mr,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];xl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new an),r[a].setFromProjectionMatrix(xl,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new an),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new qh().copy(this)}},Ml=class extends nr{constructor(e=[],t=Hi,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zc=class extends nr{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},La=class extends nr{constructor(e,t,i=oe,r,a,n,s=Si,o=Si,l,h=_i,c=1){if(h!==_i&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yl=class extends La{constructor(e,t=oe,i=Hi,r,a,n=Si,s=Si,o,l=_i){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,n,s,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sl=class extends nr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nn=class Yh extends br{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],d=[],u=0,f=0;_("z","y","x",-1,-1,r,i,t,s,n,0),_("z","y","x",1,-1,r,i,-t,s,n,1),_("x","z","y",1,1,t,r,i,a,s,2),_("x","z","y",1,-1,t,r,-i,a,s,3),_("x","y","z",1,-1,t,i,r,a,n,4),_("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new li(h,3)),this.setAttribute("normal",new li(c,3)),this.setAttribute("uv",new li(d,2));function _(M,m,p,E,T,y,w,C,g,S,L){let z=y/g,P=w/S,F=y/2,$=w/2,A=C/2,W=g+1,ie=S+1,V=0,Ee=0,K=new D;for(let Z=0;Z<ie;Z++){let pe=Z*P-$;for(let Ke=0;Ke<W;Ke++){let te=Ke*z-F;K[M]=te*E,K[m]=pe*T,K[p]=A,h.push(K.x,K.y,K.z),K[M]=0,K[m]=0,K[p]=C>0?1:-1,c.push(K.x,K.y,K.z),d.push(Ke/g),d.push(1-Z/S),V+=1}}for(let Z=0;Z<S;Z++)for(let pe=0;pe<g;pe++){let Ke=u+pe+W*Z,te=u+pe+W*(Z+1),fe=u+(pe+1)+W*(Z+1),je=u+(pe+1)+W*Z;l.push(Ke,te,je),l.push(te,fe,je),Ee+=6}o.addGroup(f,Ee,L),f+=Ee,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yh(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Qc=class Jh extends br{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new D,c=new Ie;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=i;d++,u+=3){let f=r+d/i*a;h.x=t*Math.cos(f),h.y=t*Math.sin(f),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[u]/t+1)/2,c.y=(s[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new li(s,3)),this.setAttribute("normal",new li(o,3)),this.setAttribute("uv",new li(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jh(t.radius,t.segments,t.thetaStart,t.thetaLength)}},El=class Kh extends br{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],d=[],u=[],f=[],_=0,M=[],m=r/2,p=0;E(),s===!1&&(t>0&&T(!0),i>0&&T(!1)),this.setIndex(c),this.setAttribute("position",new li(d,3)),this.setAttribute("normal",new li(u,3)),this.setAttribute("uv",new li(f,2));function E(){let y=new D,w=new D,C=0,g=(i-t)/r;for(let S=0;S<=n;S++){let L=[],z=S/n,P=z*(i-t)+t;for(let F=0;F<=a;F++){let $=F/a,A=$*l+o,W=Math.sin(A),ie=Math.cos(A);w.x=P*W,w.y=-z*r+m,w.z=P*ie,d.push(w.x,w.y,w.z),y.set(W,g,ie).normalize(),u.push(y.x,y.y,y.z),f.push($,1-z),L.push(_++)}M.push(L)}for(let S=0;S<a;S++)for(let L=0;L<n;L++){let z=M[L][S],P=M[L+1][S],F=M[L+1][S+1],$=M[L][S+1];(t>0||L!==0)&&(c.push(z,P,$),C+=3),(i>0||L!==n-1)&&(c.push(P,F,$),C+=3)}h.addGroup(p,C,0),p+=C}function T(y){let w=_,C=new Ie,g=new D,S=0,L=y===!0?t:i,z=y===!0?1:-1;for(let F=1;F<=a;F++)d.push(0,m*z,0),u.push(0,z,0),f.push(.5,.5),_++;let P=_;for(let F=0;F<=a;F++){let $=F/a*l+o,A=Math.cos($),W=Math.sin($);g.x=L*W,g.y=m*z,g.z=L*A,d.push(g.x,g.y,g.z),u.push(0,z,0),C.x=A*.5+.5,C.y=W*.5*z+.5,f.push(C.x,C.y),_++}for(let F=0;F<a;F++){let $=w+F,A=P+F;y===!0?c.push(A,A+1,$):c.push(A+1,A,$),S+=3}h.addGroup(p,S,y===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kh(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$c=class Zh extends El{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new Zh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,d=(n-h)/c;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new Ie:new D);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,r=[],a=[],n=[],s=new D,o=new ii;for(let u=0;u<=e;u++){let f=u/e;r[u]=this.getTangentAt(f,new D)}a[0]=new D,n[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),n[u]=n[u-1].clone(),s.crossVectors(r[u-1],r[u]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(Ct(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(o.makeRotationAxis(s,f))}n[u].crossVectors(r[u],a[u])}if(t===!0){let u=Math.acos(Ct(a[0].dot(a[e]),-1,1));u/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(u=-u);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(r[f],u*f)),n[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xo=class extends wr{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new Ie){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*h-u*c+this.aX,l=d*c+u*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},eu=class extends xo{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Mo(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,d){let u=(s-n)/h-(o-n)/(h+c)+(o-s)/c,f=(o-s)/c-(l-s)/(c+d)+(l-o)/d;u*=c,f*=c,a(s,o,u,f)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var bl=new D,Tl=new D,yo=new Mo,So=new Mo,Eo=new Mo,tu=class extends wr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(Tl.subVectors(r[0],r[1]).add(r[0]),l=Tl);let c=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(bl.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=bl),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(c),u),_=Math.pow(c.distanceToSquared(d),u),M=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),f<1e-4&&(f=_),M<1e-4&&(M=_),yo.initNonuniformCatmullRom(l.x,c.x,d.x,h.x,f,_,M),So.initNonuniformCatmullRom(l.y,c.y,d.y,h.y,f,_,M),Eo.initNonuniformCatmullRom(l.z,c.z,d.z,h.z,f,_,M)}else this.curveType==="catmullrom"&&(yo.initCatmullRom(l.x,c.x,d.x,h.x,this.tension),So.initCatmullRom(l.y,c.y,d.y,h.y,this.tension),Eo.initCatmullRom(l.z,c.z,d.z,h.z,this.tension));return i.set(yo.calc(o),So.calc(o),Eo.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wl(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function iu(e,t){let i=1-e;return i*i*t}function ru(e,t){return 2*(1-e)*e*t}function au(e,t){return e*e*t}function sn(e,t,i,r){return iu(e,t)+ru(e,i)+au(e,r)}function nu(e,t){let i=1-e;return i*i*i*t}function su(e,t){let i=1-e;return 3*i*i*e*t}function ou(e,t){return 3*(1-e)*e*e*t}function lu(e,t){return e*e*e*t}function on(e,t,i,r,a){return nu(e,t)+su(e,i)+ou(e,r)+lu(e,a)}var Al=class extends wr{constructor(e=new Ie,t=new Ie,i=new Ie,r=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ie){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(on(e,r.x,a.x,n.x,s.x),on(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hu=class extends wr{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(on(e,r.x,a.x,n.x,s.x),on(e,r.y,a.y,n.y,s.y),on(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rl=class extends wr{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cu=class extends wr{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends wr{constructor(e=new Ie,t=new Ie,i=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ie){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(sn(e,r.x,a.x,n.x),sn(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uu=class extends wr{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(sn(e,r.x,a.x,n.x),sn(e,r.y,a.y,n.y),sn(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends wr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(wl(s,o.x,l.x,h.x,c.x),wl(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ie().fromArray(r))}return this}},bo=Object.freeze({__proto__:null,ArcCurve:eu,CatmullRomCurve3:tu,CubicBezierCurve:Al,CubicBezierCurve3:hu,EllipseCurve:xo,LineCurve:Rl,LineCurve3:cu,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:uu,SplineCurve:Ll}),du=class extends wr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new bo[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Pl=class extends du{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Rl(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Cl(this.currentPoint.clone(),new Ie(e,t),new Ie(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Al(this.currentPoint.clone(),new Ie(e,t),new Ie(i,r),new Ie(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ll(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new xo(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Nl=class extends Pl{constructor(e){super(e),this.uuid=ga(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Pl().fromJSON(r))}return this}};function pu(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=Il(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h;if(r&&(n=_u(e,t,n,i)),e.length>80*i){o=e[0],l=e[1];let c=o,d=l;for(let u=i;u<a;u+=i){let f=e[u],_=e[u+1];f<o&&(o=f),_<l&&(l=_),f>c&&(c=f),_>d&&(d=_)}h=Math.max(c-o,d-l),h=h!==0?32767/h:0}return ln(n,s,i,o,l,h,0),s}function Il(e,t,i,r,a){let n;if(a===Cu(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=Fl(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=Fl(s/r|0,e[s],e[s+1],n);return n&&Pa(n,n.next)&&(un(n),n=n.next),n}function la(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Pa(i,i.next)||hi(i.prev,i,i.next)===0)){if(un(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function ln(e,t,i,r,a,n,s){if(!e)return;!s&&n&&Eu(e,r,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(n?mu(e,r,a,n):fu(e)){t.push(l.i,e.i,h.i),un(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=gu(la(e),t),ln(e,t,i,r,a,n,2)):s===2&&vu(e,t,i,r,a,n):ln(la(e),t,i,r,a,n,1);break}}}function fu(e){let t=e.prev,i=e,r=e.next;if(hi(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=Math.min(a,n,s),d=Math.min(o,l,h),u=Math.max(a,n,s),f=Math.max(o,l,h),_=r.next;for(;_!==t;){if(_.x>=c&&_.x<=u&&_.y>=d&&_.y<=f&&hn(a,o,n,l,s,h,_.x,_.y)&&hi(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function mu(e,t,i,r){let a=e.prev,n=e,s=e.next;if(hi(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,d=n.y,u=s.y,f=Math.min(o,l,h),_=Math.min(c,d,u),M=Math.max(o,l,h),m=Math.max(c,d,u),p=To(f,_,t,i,r),E=To(M,m,t,i,r),T=e.prevZ,y=e.nextZ;for(;T&&T.z>=p&&y&&y.z<=E;){if(T.x>=f&&T.x<=M&&T.y>=_&&T.y<=m&&T!==a&&T!==s&&hn(o,c,l,d,h,u,T.x,T.y)&&hi(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=f&&y.x<=M&&y.y>=_&&y.y<=m&&y!==a&&y!==s&&hn(o,c,l,d,h,u,y.x,y.y)&&hi(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=p;){if(T.x>=f&&T.x<=M&&T.y>=_&&T.y<=m&&T!==a&&T!==s&&hn(o,c,l,d,h,u,T.x,T.y)&&hi(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=E;){if(y.x>=f&&y.x<=M&&y.y>=_&&y.y<=m&&y!==a&&y!==s&&hn(o,c,l,d,h,u,y.x,y.y)&&hi(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function gu(e,t){let i=e;do{let r=i.prev,a=i.next.next;!Pa(r,a)&&Dl(r,i,i.next,a)&&cn(r,a)&&cn(a,r)&&(t.push(r.i,i.i,a.i),un(i),un(i.next),i=e=a),i=i.next}while(i!==e);return la(i)}function vu(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&wu(s,o)){let l=Ol(s,o);s=la(s,s.next),l=la(l,l.next),ln(s,t,i,r,a,n,0),ln(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function _u(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=Il(e,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(Tu(h))}a.sort(xu);for(let n=0;n<a.length;n++)i=Mu(a[n],i);return i}function xu(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function Mu(e,t){let i=yu(e,t);if(!i)return t;let r=Ol(i,e);return la(r,r.next),la(i,i.next)}function yu(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(Pa(e,i))return i;do{if(Pa(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,s=i.x<i.next.x?i:i.next,d===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&Ul(a<h?r:n,a,l,h,a<h?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);cn(i,e)&&(d<c||d===c&&(i.x>s.x||i.x===s.x&&Su(s,i)))&&(s=i,c=d)}i=i.next}while(i!==o);return s}function Su(e,t){return hi(e.prev,e,t.prev)<0&&hi(t.next,e,e.next)<0}function Eu(e,t,i,r){let a=e;do a.z===0&&(a.z=To(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,bu(a)}function bu(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,o=0;for(let h=0;h<i&&(o++,s=s.nextZ,!!s);h++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function To(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Tu(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Ul(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function hn(e,t,i,r,a,n,s,o){return!(e===s&&t===o)&&Ul(e,t,i,r,a,n,s,o)}function wu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Au(e,t)&&(cn(e,t)&&cn(t,e)&&Ru(e,t)&&(hi(e.prev,e,t.prev)||hi(e,t.prev,t))||Pa(e,t)&&hi(e.prev,e,e.next)>0&&hi(t.prev,t,t.next)>0)}function hi(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Pa(e,t){return e.x===t.x&&e.y===t.y}function Dl(e,t,i,r){let a=Kn(hi(e,t,i)),n=Kn(hi(e,t,r)),s=Kn(hi(i,r,e)),o=Kn(hi(i,r,t));return!!(a!==n&&s!==o||a===0&&Jn(e,i,t)||n===0&&Jn(e,r,t)||s===0&&Jn(i,e,r)||o===0&&Jn(i,t,r))}function Jn(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Kn(e){return e>0?1:e<0?-1:0}function Au(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Dl(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function cn(e,t){return hi(e.prev,e,e.next)<0?hi(e,t,e.next)>=0&&hi(e,e.prev,t)>=0:hi(e,t,e.prev)<0||hi(e,e.next,t)<0}function Ru(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function Ol(e,t){let i=wo(e.i,e.x,e.y),r=wo(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Fl(e,t,i,r){let a=wo(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function un(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function wo(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cu(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var Lu=class{static triangulate(e,t,i=2){return pu(e,t,i)}},Zn=class Qh{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return Qh.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Bl(t),zl(r,t);let s=t.length;i.forEach(Bl);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,zl(r,i[l]);let o=Lu.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Bl(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function zl(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var Pu=class $h extends br{constructor(t=new Nl([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new li(a,3)),this.setAttribute("uv",new li(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,u=i.bevelEnabled!==void 0?i.bevelEnabled:!0,f=i.bevelThickness!==void 0?i.bevelThickness:.2,_=i.bevelSize!==void 0?i.bevelSize:f-.1,M=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,p=i.extrudePath,E=i.UVGenerator!==void 0?i.UVGenerator:Nu,T,y=!1,w,C,g,S;if(p){T=p.getSpacedPoints(c),y=!0,u=!1;let ge=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(c,ge),C=new D,g=new D,S=new D}u||(m=0,f=0,_=0,M=0);let L=o.extractPoints(h),z=L.shape,P=L.holes;if(!Zn.isClockWise(z)){z=z.reverse();for(let ge=0,Se=P.length;ge<Se;ge++){let _e=P[ge];Zn.isClockWise(_e)&&(P[ge]=_e.reverse())}}function F(ge){let Se=10000000000000001e-36,_e=ge[0];for(let Ve=1;Ve<=ge.length;Ve++){let We=Ve%ge.length,$e=ge[We],ot=$e.x-_e.x,wt=$e.y-_e.y,Lt=ot*ot+wt*wt,Gt=Math.max(Math.abs($e.x),Math.abs($e.y),Math.abs(_e.x),Math.abs(_e.y)),I=Se*Gt*Gt;if(Lt<=I){ge.splice(We,1),Ve--;continue}_e=$e}}F(z),P.forEach(F);let $=P.length,A=z;for(let ge=0;ge<$;ge++){let Se=P[ge];z=z.concat(Se)}function W(ge,Se,_e){return Se||pt("ExtrudeGeometry: vec does not exist"),ge.clone().addScaledVector(Se,_e)}let ie=z.length;function V(ge,Se,_e){let Ve,We,$e,ot=ge.x-Se.x,wt=ge.y-Se.y,Lt=_e.x-ge.x,Gt=_e.y-ge.y,I=ot*ot+wt*wt,Ii=ot*Gt-wt*Lt;if(Math.abs(Ii)>Number.EPSILON){let yt=Math.sqrt(I),mi=Math.sqrt(Lt*Lt+Gt*Gt),we=Se.x-wt/yt,qt=Se.y+ot/yt,lt=_e.x-Gt/mi,ft=_e.y+Lt/mi,Ti=((lt-we)*Gt-(ft-qt)*Lt)/(ot*Gt-wt*Lt);Ve=we+ot*Ti-ge.x,We=qt+wt*Ti-ge.y;let b=Ve*Ve+We*We;if(b<=2)return new Ie(Ve,We);$e=Math.sqrt(b/2)}else{let yt=!1;ot>Number.EPSILON?Lt>Number.EPSILON&&(yt=!0):ot<-Number.EPSILON?Lt<-Number.EPSILON&&(yt=!0):Math.sign(wt)===Math.sign(Gt)&&(yt=!0),yt?(Ve=-wt,We=ot,$e=Math.sqrt(I)):(Ve=ot,We=wt,$e=Math.sqrt(I/2))}return new Ie(Ve/$e,We/$e)}let Ee=[];for(let ge=0,Se=A.length,_e=Se-1,Ve=ge+1;ge<Se;ge++,_e++,Ve++)_e===Se&&(_e=0),Ve===Se&&(Ve=0),Ee[ge]=V(A[ge],A[_e],A[Ve]);let K=[],Z,pe=Ee.concat();for(let ge=0,Se=$;ge<Se;ge++){let _e=P[ge];Z=[];for(let Ve=0,We=_e.length,$e=We-1,ot=Ve+1;Ve<We;Ve++,$e++,ot++)$e===We&&($e=0),ot===We&&(ot=0),Z[Ve]=V(_e[Ve],_e[$e],_e[ot]);K.push(Z),pe=pe.concat(Z)}let Ke;if(m===0)Ke=Zn.triangulateShape(A,P);else{let ge=[],Se=[];for(let _e=0;_e<m;_e++){let Ve=_e/m,We=f*Math.cos(Ve*Math.PI/2),$e=_*Math.sin(Ve*Math.PI/2)+M;for(let ot=0,wt=A.length;ot<wt;ot++){let Lt=W(A[ot],Ee[ot],$e);xe(Lt.x,Lt.y,-We),Ve===0&&ge.push(Lt)}for(let ot=0,wt=$;ot<wt;ot++){let Lt=P[ot];Z=K[ot];let Gt=[];for(let I=0,Ii=Lt.length;I<Ii;I++){let yt=W(Lt[I],Z[I],$e);xe(yt.x,yt.y,-We),Ve===0&&Gt.push(yt)}Ve===0&&Se.push(Gt)}}Ke=Zn.triangulateShape(ge,Se)}let te=Ke.length,fe=_+M;for(let ge=0;ge<ie;ge++){let Se=u?W(z[ge],pe[ge],fe):z[ge];y?(g.copy(w.normals[0]).multiplyScalar(Se.x),C.copy(w.binormals[0]).multiplyScalar(Se.y),S.copy(T[0]).add(g).add(C),xe(S.x,S.y,S.z)):xe(Se.x,Se.y,0)}for(let ge=1;ge<=c;ge++)for(let Se=0;Se<ie;Se++){let _e=u?W(z[Se],pe[Se],fe):z[Se];y?(g.copy(w.normals[ge]).multiplyScalar(_e.x),C.copy(w.binormals[ge]).multiplyScalar(_e.y),S.copy(T[ge]).add(g).add(C),xe(S.x,S.y,S.z)):xe(_e.x,_e.y,d/c*ge)}for(let ge=m-1;ge>=0;ge--){let Se=ge/m,_e=f*Math.cos(Se*Math.PI/2),Ve=_*Math.sin(Se*Math.PI/2)+M;for(let We=0,$e=A.length;We<$e;We++){let ot=W(A[We],Ee[We],Ve);xe(ot.x,ot.y,d+_e)}for(let We=0,$e=P.length;We<$e;We++){let ot=P[We];Z=K[We];for(let wt=0,Lt=ot.length;wt<Lt;wt++){let Gt=W(ot[wt],Z[wt],Ve);y?xe(Gt.x,Gt.y+T[c-1].y,T[c-1].x+_e):xe(Gt.x,Gt.y,d+_e)}}}je(),it();function je(){let ge=a.length/3;if(u){let Se=0,_e=ie*Se;for(let Ve=0;Ve<te;Ve++){let We=Ke[Ve];_t(We[2]+_e,We[1]+_e,We[0]+_e)}Se=c+m*2,_e=ie*Se;for(let Ve=0;Ve<te;Ve++){let We=Ke[Ve];_t(We[0]+_e,We[1]+_e,We[2]+_e)}}else{for(let Se=0;Se<te;Se++){let _e=Ke[Se];_t(_e[2],_e[1],_e[0])}for(let Se=0;Se<te;Se++){let _e=Ke[Se];_t(_e[0]+ie*c,_e[1]+ie*c,_e[2]+ie*c)}}r.addGroup(ge,a.length/3-ge,0)}function it(){let ge=a.length/3,Se=0;st(A,Se),Se+=A.length;for(let _e=0,Ve=P.length;_e<Ve;_e++){let We=P[_e];st(We,Se),Se+=We.length}r.addGroup(ge,a.length/3-ge,1)}function st(ge,Se){let _e=ge.length;for(;--_e>=0;){let Ve=_e,We=_e-1;We<0&&(We=ge.length-1);for(let $e=0,ot=c+m*2;$e<ot;$e++){let wt=ie*$e,Lt=ie*($e+1),Gt=Se+Ve+wt,I=Se+We+wt,Ii=Se+We+Lt,yt=Se+Ve+Lt;Ot(Gt,I,Ii,yt)}}}function xe(ge,Se,_e){l.push(ge),l.push(Se),l.push(_e)}function _t(ge,Se,_e){Ye(ge),Ye(Se),Ye(_e);let Ve=a.length/3,We=E.generateTopUV(r,a,Ve-3,Ve-2,Ve-1);Jt(We[0]),Jt(We[1]),Jt(We[2])}function Ot(ge,Se,_e,Ve){Ye(ge),Ye(Se),Ye(Ve),Ye(Se),Ye(_e),Ye(Ve);let We=a.length/3,$e=E.generateSideWallUV(r,a,We-6,We-3,We-2,We-1);Jt($e[0]),Jt($e[1]),Jt($e[3]),Jt($e[1]),Jt($e[2]),Jt($e[3])}function Ye(ge){a.push(l[ge*3+0]),a.push(l[ge*3+1]),a.push(l[ge*3+2])}function Jt(ge){n.push(ge.x),n.push(ge.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Iu(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new bo[a.type]().fromJSON(a)),new $h(r,t.options)}},Nu={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new Ie(n,s),new Ie(o,l),new Ie(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],d=t[r*3+2],u=t[a*3],f=t[a*3+1],_=t[a*3+2],M=t[n*3],m=t[n*3+1],p=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new Ie(s,1-l),new Ie(h,1-d),new Ie(u,1-_),new Ie(M,1-p)]:[new Ie(o,1-l),new Ie(c,1-d),new Ie(f,1-_),new Ie(m,1-p)]}};function Iu(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var Ao=class ec extends br{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,d=t/o,u=i/l,f=[],_=[],M=[],m=[];for(let p=0;p<c;p++){let E=p*u-s;for(let T=0;T<h;T++){let y=T*d-n;_.push(y,-E,0),M.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let T=E+h*p,y=E+h*(p+1),w=E+1+h*(p+1),C=E+1+h*p;f.push(T,y,C),f.push(y,w,C)}this.setIndex(f),this.setAttribute("position",new li(_,3)),this.setAttribute("normal",new li(M,3)),this.setAttribute("uv",new li(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ec(t.width,t.height,t.widthSegments,t.heightSegments)}},Uu=class tc extends br{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],d=new D,u=new D,f=[],_=[],M=[],m=[];for(let p=0;p<=r;p++){let E=[],T=p/r,y=s+T*o,w=t*Math.cos(y),C=Math.sqrt(t*t-w*w),g=0;p===0&&s===0?g=.5/i:p===r&&l===Math.PI&&(g=-.5/i);for(let S=0;S<=i;S++){let L=S/i,z=a+L*n;d.x=-C*Math.cos(z),d.y=w,d.z=C*Math.sin(z),_.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),m.push(L+g,1-T),E.push(h++)}c.push(E)}for(let p=0;p<r;p++)for(let E=0;E<i;E++){let T=c[p][E+1],y=c[p][E],w=c[p+1][E],C=c[p+1][E+1];(p!==0||s>0)&&f.push(T,y,C),(p!==r-1||l<Math.PI)&&f.push(y,w,C)}this.setIndex(f),this.setAttribute("position",new li(_,3)),this.setAttribute("normal",new li(M,3)),this.setAttribute("uv",new li(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Du=class ic extends br{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=new D,f=new D,_=new D;for(let M=0;M<=r;M++){let m=s+M/r*o;for(let p=0;p<=a;p++){let E=p/a*n;f.x=(t+i*Math.cos(m))*Math.cos(E),f.y=(t+i*Math.cos(m))*Math.sin(E),f.z=i*Math.sin(m),h.push(f.x,f.y,f.z),u.x=t*Math.cos(E),u.y=t*Math.sin(E),_.subVectors(f,u).normalize(),c.push(_.x,_.y,_.z),d.push(p/a),d.push(M/r)}}for(let M=1;M<=r;M++)for(let m=1;m<=a;m++){let p=(a+1)*M+m-1,E=(a+1)*(M-1)+m-1,T=(a+1)*(M-1)+m,y=(a+1)*M+m;l.push(p,E,y),l.push(E,T,y)}this.setIndex(l),this.setAttribute("position",new li(h,3)),this.setAttribute("normal",new li(c,3)),this.setAttribute("uv",new li(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ic(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Na(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(Gl(a))a.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(Gl(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function ki(e){let t={};for(let i=0;i<e.length;i++){let r=Na(e[i]);for(let a in r)t[a]=r[a]}return t}function Gl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ou(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Hl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ut.workingColorSpace}var Fu={clone:Na,merge:ki},Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kr=class extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Na(e.uniforms),this.uniformsGroups=Ou(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ie().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new fi().fromArray(r.value);break;case"m3":this.uniforms[i].value=new vt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ii().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Gu=class extends Kr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hu=class extends en{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xs,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ma,this.combine=Pr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ku=class extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vu=class extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ia(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Qn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var dn=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wu=class extends dn{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zo,endingEnd:zo}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Go:a=e,s=2*t-i;break;case Ho:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Go:n=e,o=2*i-t;break;case Ho:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(i-t)/(r-t),_=f*f,M=_*f,m=-d*M+2*d*_-d*f,p=(1+d)*M+(-1.5-2*d)*_+(-.5+d)*f+1,E=(-1-u)*M+(1.5+u)*_+.5*f,T=u*M-u*_;for(let y=0;y!==s;++y)a[y]=m*n[h+y]+p*n[l+y]+E*n[o+y]+T*n[c+y];return a}},Xu=class extends dn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let d=0;d!==s;++d)a[d]=n[l+d]*c+n[o+d]*h;return a}},ju=class extends dn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},qu=class extends dn{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this.inTangents,c=this.outTangents;if(!h||!c){let f=(i-t)/(r-t),_=1-f;for(let M=0;M!==s;++M)a[M]=n[l+M]*_+n[o+M]*f;return a}let d=s*2,u=e-1;for(let f=0;f!==s;++f){let _=n[l+f],M=n[o+f],m=u*d+f*2,p=c[m],E=c[m+1],T=e*d+f*2,y=h[T],w=h[T+1],C=Ju(i,t,p,y,r);a[f]=kl(C,_,E,w,M)}return a}};function kl(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function Yu(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function Ju(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=kl(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=Yu(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var Ar=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Qn(e.settings)&&(i.settings={inTangents:Ia(e.settings.inTangents,Array),outTangents:Ia(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wn:t=this.InterpolantFactoryMethodDiscrete;break;case Vs:t=this.InterpolantFactoryMethodLinear;break;case Ws:t=this.InterpolantFactoryMethodSmooth;break;case Bo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ut("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wn;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return Ws;case this.InterpolantFactoryMethodBezier:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Qn(this.settings)&&(Vl(this.settings.inTangents,e),Vl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Qn(this.settings)&&(Wl(this.settings.inTangents,e),Wl(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){pt("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){pt("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&gc(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){pt("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ws,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,d=c-i,u=c+i;for(let f=0;f!==i;++f){let _=t[c+f];if(_!==t[d+f]||_!==t[u+f]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,d=n*i;for(let u=0;u!==i;++u)t[d+u]=t[c+u]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Qn(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Vl(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Wl(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}Ar.prototype.ValueTypeName="",Ar.prototype.TimeBufferType=Float32Array,Ar.prototype.ValueBufferType=Float32Array,Ar.prototype.DefaultInterpolation=Vs;var pn=class extends Ar{constructor(e,t,i){super(e,t,i)}};pn.prototype.ValueTypeName="bool",pn.prototype.ValueBufferType=Array,pn.prototype.DefaultInterpolation=wn,pn.prototype.InterpolantFactoryMethodLinear=void 0,pn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ku=class extends Ar{constructor(e,t,i,r){super(e,t,i,r)}};Ku.prototype.ValueTypeName="color";var Zu=class extends Ar{constructor(e,t,i,r){super(e,t,i,r)}};Zu.prototype.ValueTypeName="number";var Qu=class extends dn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)ia.slerpFlat(a,0,n,l-s,n,l,o);return a}},Xl=class extends Ar{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Qu(this.times,this.values,this.getValueSize(),e)}};Xl.prototype.ValueTypeName="quaternion",Xl.prototype.InterpolantFactoryMethodSmooth=void 0;var fn=class extends Ar{constructor(e,t,i){super(e,t,i)}};fn.prototype.ValueTypeName="string",fn.prototype.ValueBufferType=Array,fn.prototype.DefaultInterpolation=wn,fn.prototype.InterpolantFactoryMethodLinear=void 0,fn.prototype.InterpolantFactoryMethodSmooth=void 0;var $u=class extends Ar{constructor(e,t,i,r){super(e,t,i,r)}};$u.prototype.ValueTypeName="vector";var ed=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],f=l[c+1];if(u.global&&(u.lastIndex=0),u.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},td=new ed,id=class{constructor(e){this.manager=e!==void 0?e:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};id.DEFAULT_MATERIAL_NAME="__DEFAULT";var jl=class extends qi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new It(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rd=class extends jl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ro=new ii,ql=new D,Yl=new D,ad=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=ne,this.map=null,this.mapPass=null,this.matrix=new ii,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new an,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new fi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ql.setFromMatrixPosition(e.matrixWorld),t.position.copy(ql),Yl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ro,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,o=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===ja||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(Ro)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$n=new D,es=new ia,Rr=new D,Jl=class extends qi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ii,this.projectionMatrix=new ii,this.projectionMatrixInverse=new ii,this.coordinateSystem=mr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($n,es,Rr),Rr.x===1&&Rr.y===1&&Rr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($n,es,Rr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose($n,es,Rr),Rr.x===1&&Rr.y===1&&Rr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($n,es,Rr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zr=new D,Kl=new Ie,Zl=new Ie,xr=class extends Jl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zr.x,Zr.y).multiplyScalar(-e/Zr.z),Zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zr.x,Zr.y).multiplyScalar(-e/Zr.z)}getViewSize(e,t){return this.getViewBounds(e,Kl,Zl),t.subVectors(Zl,Kl)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ql=class extends Jl{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nd=class extends ad{constructor(){super(new Ql(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sd=class extends jl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qi.DEFAULT_UP),this.updateMatrix(),this.target=new qi,this.shadow=new nd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ua=-90,Da=1,Co=class extends qi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xr(Ua,Da,e,t);r.layers=this.layers,this.add(r);let a=new xr(Ua,Da,e,t);a.layers=this.layers,this.add(a);let n=new xr(Ua,Da,e,t);n.layers=this.layers,this.add(n);let s=new xr(Ua,Da,e,t);s.layers=this.layers,this.add(s);let o=new xr(Ua,Da,e,t);o.layers=this.layers,this.add(o);let l=new xr(Ua,Da,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===mr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let M=!1;e.isWebGLRenderer===!0?M=e.state.buffers.depth.getReversed():M=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},od=class extends xr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Lo="\\[\\]\\.:\\/",ld=new RegExp("["+Lo+"]","g"),Po="[^"+Lo+"]",hd="[^"+Lo.replace("\\.","")+"]",cd=/((?:WC+[\/:])*)/.source.replace("WC",Po),ud=/(WCOD+)?/.source.replace("WCOD",hd),dd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Po),pd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Po),fd=new RegExp("^"+cd+ud+dd+pd+"$"),md=["material","materials","bones","map"],gd=class{constructor(e,t,i){let r=i||ui.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ui=class Va{constructor(t,i,r){this.path=i,this.parsedPath=r||Va.parseTrackName(i),this.node=Va.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Va.Composite(t,i,r):new Va(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ld,"")}static parseTrackName(t){let i=fd.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);md.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Va.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;pt("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ui.Composite=gd,ui.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ui.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ui.prototype.GetterByBindingType=[ui.prototype._getValue_direct,ui.prototype._getValue_array,ui.prototype._getValue_arrayElement,ui.prototype._getValue_toArray],ui.prototype.SetterByBindingTypeAndVersioning=[[ui.prototype._setValue_direct,ui.prototype._setValue_direct_setNeedsUpdate,ui.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_array,ui.prototype._setValue_array_setNeedsUpdate,ui.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_arrayElement,ui.prototype._setValue_arrayElement_setNeedsUpdate,ui.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_fromArray,ui.prototype._setValue_fromArray_setNeedsUpdate,ui.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _0=new Float32Array(1),x0=(Ha=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}},Ha.prototype.isMatrix2=!0,Ha);function $l(e,t,i,r){let a=vd(r);switch(i){case Qi:return e*t;case Xa:return e*t/a.components*a.byteLength;case cs:return e*t/a.components*a.byteLength;case ea:return e*t*2/a.components*a.byteLength;case us:return e*t*2/a.components*a.byteLength;case fr:return e*t*3/a.components*a.byteLength;case ji:return e*t*4/a.components*a.byteLength;case ds:return e*t*4/a.components*a.byteLength;case Mn:case yn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Sn:case En:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fs:case gs:return Math.max(e,16)*Math.max(t,8)/4;case ps:case ms:return Math.max(e,8)*Math.max(t,8)/2;case vs:case _s:case Ms:case ys:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xs:case bn:case Ss:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Es:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bs:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ts:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ws:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case As:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Rs:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Cs:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ls:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ps:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ns:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Is:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Us:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ds:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Os:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Fs:case Bs:case zs:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Gs:case Hs:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Tn:case ks:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function vd(e){switch(e){case ne:case Q:return{byteLength:1,components:1};case ke:case me:case et:return{byteLength:2,components:1};case Et:case ai:return{byteLength:2,components:4};case oe:case ht:case ze:return{byteLength:4,components:1};case ti:case Zi:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/function eh(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function _d(e){let t=new WeakMap;function i(o,l){let h=o.array,c=o.usage,d=h.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=e.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=e.SHORT;else if(h instanceof Uint32Array)f=e.UNSIGNED_INT;else if(h instanceof Int32Array)f=e.INT;else if(h instanceof Int8Array)f=e.BYTE;else if(h instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,h){let c=l.array,d=l.updateRanges;if(e.bindBuffer(h,o),d.length===0)e.bufferSubData(h,0,c);else{d.sort((f,_)=>f.start-_.start);let u=0;for(let f=1;f<d.length;f++){let _=d[u],M=d[f];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,d[u]=M)}d.length=u+1;for(let f=0,_=d.length;f<_;f++){let M=d[f];e.bufferSubData(h,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Md=`#ifdef USE_ALPHAHASH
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
#endif`,yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ed=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Td=`#ifdef USE_AOMAP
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
#endif`,wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ld=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nd=`#ifdef USE_IRIDESCENCE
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
#endif`,Id=`#ifdef USE_BUMPMAP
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,np=`#ifdef USE_GRADIENTMAP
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
}`,sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,cp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,gp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vp=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ef=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,tf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,af=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,nf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sf=`#ifdef USE_SKINNING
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
#endif`,of=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lf=`#ifdef USE_SKINNING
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
#endif`,hf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,df=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pf=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ff=`#ifdef USE_TRANSMISSION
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
#endif`,mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,_f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mf=`uniform sampler2D t2D;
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
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tf=`#include <common>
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
}`,wf=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Af=`#define DISTANCE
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
}`,Rf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`uniform float scale;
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
}`,Nf=`uniform vec3 diffuse;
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
}`,If=`#include <common>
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
}`,Uf=`uniform vec3 diffuse;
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
}`,Df=`#define LAMBERT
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
}`,Of=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ff=`#define MATCAP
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
}`,Bf=`#define MATCAP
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
}`,zf=`#define NORMAL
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
}`,Gf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hf=`#define PHONG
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
}`,kf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Vf=`#define STANDARD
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
}`,Wf=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Xf=`#define TOON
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
}`,jf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,qf=`uniform float size;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Jf=`#include <common>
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
}`,Kf=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Zf=`uniform float rotation;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:xd,alphahash_pars_fragment:Md,alphamap_fragment:yd,alphamap_pars_fragment:Sd,alphatest_fragment:Ed,alphatest_pars_fragment:bd,aomap_fragment:Td,aomap_pars_fragment:wd,batching_pars_vertex:Ad,batching_vertex:Rd,begin_vertex:Cd,beginnormal_vertex:Ld,bsdfs:Pd,iridescence_fragment:Nd,bumpmap_pars_fragment:Id,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Dd,clipping_planes_pars_vertex:Od,clipping_planes_vertex:Fd,color_fragment:Bd,color_pars_fragment:zd,color_pars_vertex:Gd,color_vertex:Hd,common:kd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Wd,displacementmap_vertex:Xd,emissivemap_fragment:jd,emissivemap_pars_fragment:qd,colorspace_fragment:Yd,colorspace_pars_fragment:Jd,envmap_fragment:Kd,envmap_common_pars_fragment:Zd,envmap_pars_fragment:Qd,envmap_pars_vertex:$d,envmap_physical_pars_fragment:cp,envmap_vertex:ep,fog_vertex:tp,fog_pars_vertex:ip,fog_fragment:rp,fog_pars_fragment:ap,gradientmap_pars_fragment:np,lightmap_pars_fragment:sp,lights_lambert_fragment:op,lights_lambert_pars_fragment:lp,lights_pars_begin:hp,lights_toon_fragment:up,lights_toon_pars_fragment:dp,lights_phong_fragment:pp,lights_phong_pars_fragment:fp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:vp,lights_fragment_maps:_p,lights_fragment_end:xp,lightprobes_pars_fragment:Mp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:bp,map_fragment:Tp,map_pars_fragment:wp,map_particle_fragment:Ap,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Lp,morphinstance_vertex:Pp,morphcolor_vertex:Np,morphnormal_vertex:Ip,morphtarget_pars_vertex:Up,morphtarget_vertex:Dp,normal_fragment_begin:Op,normal_fragment_maps:Fp,normal_pars_fragment:Bp,normal_pars_vertex:zp,normal_vertex:Gp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:jp,packing:qp,premultiplied_alpha_fragment:Yp,project_vertex:Jp,dithering_fragment:Kp,dithering_pars_fragment:Zp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:ef,shadowmap_pars_vertex:tf,shadowmap_vertex:rf,shadowmask_pars_fragment:af,skinbase_vertex:nf,skinning_pars_vertex:sf,skinning_vertex:of,skinnormal_vertex:lf,specularmap_fragment:hf,specularmap_pars_fragment:cf,tonemapping_fragment:uf,tonemapping_pars_fragment:df,transmission_fragment:pf,transmission_pars_fragment:ff,uv_pars_fragment:mf,uv_pars_vertex:gf,uv_vertex:vf,worldpos_vertex:_f,background_vert:xf,background_frag:Mf,backgroundCube_vert:yf,backgroundCube_frag:Sf,cube_vert:Ef,cube_frag:bf,depth_vert:Tf,depth_frag:wf,distance_vert:Af,distance_frag:Rf,equirect_vert:Cf,equirect_frag:Lf,linedashed_vert:Pf,linedashed_frag:Nf,meshbasic_vert:If,meshbasic_frag:Uf,meshlambert_vert:Df,meshlambert_frag:Of,meshmatcap_vert:Ff,meshmatcap_frag:Bf,meshnormal_vert:zf,meshnormal_frag:Gf,meshphong_vert:Hf,meshphong_frag:kf,meshphysical_vert:Vf,meshphysical_frag:Wf,meshtoon_vert:Xf,meshtoon_frag:jf,points_vert:qf,points_frag:Yf,shadow_vert:Jf,shadow_frag:Kf,sprite_vert:Zf,sprite_frag:Qf},Ue={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Cr={basic:{uniforms:ki([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:ki([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:ki([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:ki([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:ki([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new It(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:ki([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:ki([Ue.points,Ue.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:ki([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:ki([Ue.common,Ue.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:ki([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:ki([Ue.sprite,Ue.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:ki([Ue.common,Ue.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:ki([Ue.lights,Ue.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Cr.physical={uniforms:ki([Cr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var ts={r:0,b:0,g:0},$f=new ii,th=new vt;th.set(-1,0,0,0,1,0,0,0,1);function em(e,t,i,r,a,n){let s=new It(0),o=a===!0?0:1,l,h,c=null,d=0,u=null;function f(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let y=E.backgroundBlurriness>0;T=t.get(T,y)}return T}function _(E){let T=!1,y=f(E);y===null?m(s,o):y&&y.isColor&&(m(y,1),T=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,n):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(E,T){let y=f(T);y&&y.isCubeTexture?(h===void 0&&(h=new Tr(new nn(1,1,1),new Kr({name:"BackgroundCubeMaterial",uniforms:Na(Cr.backgroundCube.uniforms),vertexShader:Cr.backgroundCube.vertexShader,fragmentShader:Cr.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($f.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(th),h.material.toneMapped=Ut.getTransfer(y.colorSpace)!==jt,(c!==y||d!==y.version||u!==e.toneMapping)&&(h.material.needsUpdate=!0,c=y,d=y.version,u=e.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Tr(new Ao(2,2),new Kr({name:"BackgroundMaterial",uniforms:Na(Cr.background.uniforms),vertexShader:Cr.background.vertexShader,fragmentShader:Cr.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(y.colorSpace)!==jt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||d!==y.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,c=y,d=y.version,u=e.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,T){E.getRGB(ts,Hl(e)),i.buffers.color.setClear(ts.r,ts.g,ts.b,T,n)}function p(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(E,T=1){s.set(E),o=T,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,m(s,o)},render:_,addToRenderList:M,dispose:p}}function tm(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,s=!1;function o(P,F,$,A,W){let ie=!1,V=d(P,A,$,F);n!==V&&(n=V,h(n.object)),ie=f(P,A,$,W),ie&&_(P,A,$,W),W!==null&&t.update(W,e.ELEMENT_ARRAY_BUFFER),(ie||s)&&(s=!1,y(P,F,$,A),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return e.createVertexArray()}function h(P){return e.bindVertexArray(P)}function c(P){return e.deleteVertexArray(P)}function d(P,F,$,A){let W=A.wireframe===!0,ie=r[F.id];ie===void 0&&(ie={},r[F.id]=ie);let V=P.isInstancedMesh===!0?P.id:0,Ee=ie[V];Ee===void 0&&(Ee={},ie[V]=Ee);let K=Ee[$.id];K===void 0&&(K={},Ee[$.id]=K);let Z=K[W];return Z===void 0&&(Z=u(l()),K[W]=Z),Z}function u(P){let F=[],$=[],A=[];for(let W=0;W<i;W++)F[W]=0,$[W]=0,A[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:$,attributeDivisors:A,object:P,attributes:{},index:null}}function f(P,F,$,A){let W=n.attributes,ie=F.attributes,V=0,Ee=$.getAttributes();for(let K in Ee)if(Ee[K].location>=0){let Z=W[K],pe=ie[K];if(pe===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(pe=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(pe=P.instanceColor)),Z===void 0||Z.attribute!==pe||pe&&Z.data!==pe.data)return!0;V++}return n.attributesNum!==V||n.index!==A}function _(P,F,$,A){let W={},ie=F.attributes,V=0,Ee=$.getAttributes();for(let K in Ee)if(Ee[K].location>=0){let Z=ie[K];Z===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor));let pe={};pe.attribute=Z,Z&&Z.data&&(pe.data=Z.data),W[K]=pe,V++}n.attributes=W,n.attributesNum=V,n.index=A}function M(){let P=n.newAttributes;for(let F=0,$=P.length;F<$;F++)P[F]=0}function m(P){p(P,0)}function p(P,F){let $=n.newAttributes,A=n.enabledAttributes,W=n.attributeDivisors;$[P]=1,A[P]===0&&(e.enableVertexAttribArray(P),A[P]=1),W[P]!==F&&(e.vertexAttribDivisor(P,F),W[P]=F)}function E(){let P=n.newAttributes,F=n.enabledAttributes;for(let $=0,A=F.length;$<A;$++)F[$]!==P[$]&&(e.disableVertexAttribArray($),F[$]=0)}function T(P,F,$,A,W,ie,V){V===!0?e.vertexAttribIPointer(P,F,$,W,ie):e.vertexAttribPointer(P,F,$,A,W,ie)}function y(P,F,$,A){M();let W=A.attributes,ie=$.getAttributes(),V=F.defaultAttributeValues;for(let Ee in ie){let K=ie[Ee];if(K.location>=0){let Z=W[Ee];if(Z===void 0&&(Ee==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),Ee==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),Z!==void 0){let pe=Z.normalized,Ke=Z.itemSize,te=t.get(Z);if(te===void 0)continue;let fe=te.buffer,je=te.type,it=te.bytesPerElement,st=je===e.INT||je===e.UNSIGNED_INT||Z.gpuType===ht;if(Z.isInterleavedBufferAttribute){let xe=Z.data,_t=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Ot=Z.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ye=0;Ye<K.locationSize;Ye++)p(K.location+Ye,xe.meshPerAttribute);P.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ye=0;Ye<K.locationSize;Ye++)m(K.location+Ye);e.bindBuffer(e.ARRAY_BUFFER,fe);for(let Ye=0;Ye<K.locationSize;Ye++)T(K.location+Ye,Ke/K.locationSize,je,pe,_t*it,(Ot+Ke/K.locationSize*Ye)*it,st)}else{if(Z.isInstancedBufferAttribute){for(let xe=0;xe<K.locationSize;xe++)p(K.location+xe,Z.meshPerAttribute);P.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let xe=0;xe<K.locationSize;xe++)m(K.location+xe);e.bindBuffer(e.ARRAY_BUFFER,fe);for(let xe=0;xe<K.locationSize;xe++)T(K.location+xe,Ke/K.locationSize,je,pe,Ke*it,Ke/K.locationSize*xe*it,st)}}else if(V!==void 0){let pe=V[Ee];if(pe!==void 0)switch(pe.length){case 2:e.vertexAttrib2fv(K.location,pe);break;case 3:e.vertexAttrib3fv(K.location,pe);break;case 4:e.vertexAttrib4fv(K.location,pe);break;default:e.vertexAttrib1fv(K.location,pe)}}}}E()}function w(){L();for(let P in r){let F=r[P];for(let $ in F){let A=F[$];for(let W in A){let ie=A[W];for(let V in ie)c(ie[V].object),delete ie[V];delete A[W]}}delete r[P]}}function C(P){if(r[P.id]===void 0)return;let F=r[P.id];for(let $ in F){let A=F[$];for(let W in A){let ie=A[W];for(let V in ie)c(ie[V].object),delete ie[V];delete A[W]}}delete r[P.id]}function g(P){for(let F in r){let $=r[F];for(let A in $){let W=$[A];if(W[P.id]===void 0)continue;let ie=W[P.id];for(let V in ie)c(ie[V].object),delete ie[V];delete W[P.id]}}}function S(P){for(let F in r){let $=r[F],A=P.isInstancedMesh===!0?P.id:0,W=$[A];if(W!==void 0){for(let ie in W){let V=W[ie];for(let Ee in V)c(V[Ee].object),delete V[Ee];delete W[ie]}delete $[A],Object.keys($).length===0&&delete r[F]}}}function L(){z(),s=!0,n!==a&&(n=a,h(n.object))}function z(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:L,resetDefaultState:z,dispose:w,releaseStatesOfGeometry:C,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:m,disableUnusedAttributes:E}}function im(e,t,i){let r;function a(l){r=l}function n(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function s(l,h,c){c!==0&&(e.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let d=0;for(let u=0;u<c;u++)d+=h[u];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function rm(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(g){return!(g!==ji&&r.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===et&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ne&&g!==ze&&!S&&r.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(ut("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:y,maxSamples:w,samples:C}}function am(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Jr,o=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||r!==0||a;return a=u,r=d.length,f},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){i=c(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,p=e.get(d);if(!a||_===null||_.length===0||n&&!m)n?c(null):h();else{let E=n?0:r,T=E*4,y=p.clippingState||null;l.value=y,y=c(_,u,T,f);for(let w=0;w!==T;++w)y[w]=i[w];p.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(d,u,f,_){let M=d!==null?d.length:0,m=null;if(M!==0){if(m=l.value,_!==!0||m===null){let p=f+M*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,y=f;T!==M;++T,y+=4)s.copy(d[T]).applyMatrix4(E,o),s.normal.toArray(m,y),m[y+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var No=class extends Er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ml(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nn(5,5,5),a=new Kr({name:"CubemapFromEquirect",uniforms:Na(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:le});a.uniforms.tEquirect.value=t;let n=new Tr(r,a),s=t.minFilter;return t.minFilter===k&&(t.minFilter=Pi),new Co(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},ih=256,nm=3,sm=20,rh=256,ah=16,om=3,lm=new D,hm=new It,nh=class rc{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Co(1,10,null),this._boxMesh=new Tr(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=lm}=n,l=this._renderer;this._setSize(s);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(hm));let m=new Co(r,a,c);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=M,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(ih,yc(t))}_fromTexture(t,i){t.mapping===Hi||t.mapping===ur?this._setSize(t.image.length===0?ih:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=sh(t,!1,!1),r=Math.log2(t)-nm;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=sh(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){let a=this._boxMesh,n=this._cubeCamera;a.material=r,n.renderTarget=t,n.activeMipmapLevel=i;let s=t.width>>i;t.viewport.set(0,0,s,s),n.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===Hi||t.mapping===ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=lh()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=oh()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cm(),this._integrationMaterial=um());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/ah);for(let s=0;s<=r;s++){let o=rc.lodToRoughness(s,r);if(s>r-om)n.roughness.value=o,this._renderCube(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(rh*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=dm());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._renderCube(t,0,r),a.envMap.value=t.texture,this._renderCube(n,0,r)}};function sh(e,t,i){return new No(e,{minFilter:k,generateMipmaps:t,type:et,colorSpace:An,depthBuffer:i})}function mn(e,t,i){return new Kr({name:e,uniforms:t,vertexShader:bt.cube_vert,fragmentShader:i,side:Je,blending:le,depthTest:!1,depthWrite:!1})}function cm(){return mn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function um(){return mn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ah}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dm(){return mn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function oh(){return mn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function lh(){return mn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pm(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,f=!1){return u==null?null:f?s(u):n(u)}function n(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ir||f===kr)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let M=new No(_.height);return M.fromEquirectangularTexture(e,u),t.set(u,M),u.addEventListener("dispose",h),o(M.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===Ir||f===kr,M=f===Hi||f===ur;if(_||M){let m=i.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return r===null&&(r=new nh(e)),m=_?r.fromEquirectangular(u,m):r.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,i.set(u,m),m.texture;if(m!==void 0)return m.texture;{let E=u.image;return _&&E&&E.height>0||M&&E&&l(E)?(r===null&&(r=new nh(e)),m=_?r.fromEquirectangular(u):r.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,i.set(u,m),u.addEventListener("dispose",c),m.texture):null}}}return u}function o(u,f){return f===Ir?u.mapping=Hi:f===kr&&(u.mapping=ur),u}function l(u){let f=0,_=6;for(let M=0;M<_;M++)u[M]!==void 0&&f++;return f===_}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=i.get(f);_!==void 0&&(i.delete(f),_.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function fm(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Ln("WebGLRenderer: "+r+" extension not supported."),a}}}function mm(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(_=>delete a[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete a[_.id],s.unregister(_);let M=n.get(_);M&&(t.remove(M),n.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function h(_,M){return a[M.id]!==void 0||(M.addEventListener("dispose",o),a[M.id]=new WeakRef(M),s.register(M,M.id,M),i.memory.geometries++),M}function c(_){let M=_.attributes;for(let m in M)t.update(M[m],e.ARRAY_BUFFER)}function d(_){let M=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let E=M!==null?M.array.length:m.array.length/3-1,T=m.count>=65535?cl:hl,y=new T(Math.ceil(E/3)*6,1),w=y.array;if(M!==null){let g=M.array;p=M.version;for(let S=0,L=0;S<E;S+=3){let z=g[S+0],P=g[S+1],F=g[S+2];w[L++]=z,w[L++]=P,w[L++]=P,w[L++]=F,w[L++]=F,w[L++]=z}}else{p=m.version;for(let g=0,S=0;g<E;g+=3){let L=g+0,z=g+1,P=g+2;w[S++]=L,w[S++]=z,w[S++]=z,w[S++]=P,w[S++]=P,w[S++]=L}}y.version=p;let C=n.get(_);C&&t.remove(C),n.set(_,y)}function u(_){let M=n.get(_);if(M){let m=_.index;m!==null&&M.version<m.version&&d(_)}else d(_);return n.get(_)}function f(){for(let _ in a){let M=a[_].deref();M!==void 0&&l(M)}}return{get:h,update:c,getWireframeAttribute:u,dispose:f}}function gm(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,u){e.drawElements(r,u,n,d*s),i.update(u,r,1)}function h(d,u,f){f!==0&&(e.drawElementsInstanced(r,u,n,d*s,f),i.update(u,r,f))}function c(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,n,d,0,f);let _=0;for(let M=0;M<f;M++)_+=u[M];i.update(_,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function vm(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:pt("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function _m(e,t,i){let r=new WeakMap,a=new fi;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=r.get(o);if(u===void 0||u.count!==d){let f=function(){S.dispose(),r.delete(o),o.removeEventListener("dispose",f)};u!==void 0&&u.texture.dispose();let _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],y=0;_===!0&&(y=1),M===!0&&(y=2),m===!0&&(y=3);let w=o.attributes.position.count*y,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let g=new Float32Array(w*C*4*d),S=new Qo(g,w,C,d);S.type=ze,S.needsUpdate=!0;let L=y*4;for(let z=0;z<d;z++){let P=p[z],F=E[z],$=T[z],A=w*C*4*z;for(let W=0;W<P.count;W++){let ie=W*L;_===!0&&(a.fromBufferAttribute(P,W),g[A+ie+0]=a.x,g[A+ie+1]=a.y,g[A+ie+2]=a.z,g[A+ie+3]=0),M===!0&&(a.fromBufferAttribute(F,W),g[A+ie+4]=a.x,g[A+ie+5]=a.y,g[A+ie+6]=a.z,g[A+ie+7]=0),m===!0&&(a.fromBufferAttribute($,W),g[A+ie+8]=a.x,g[A+ie+9]=a.y,g[A+ie+10]=a.z,g[A+ie+11]=$.itemSize===4?a.w:1)}}u={count:d,texture:S,size:new Ie(w,C)},r.set(o,u),o.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let f=0;for(let M=0;M<h.length;M++)f+=h[M];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function xm(e,t,i,r,a){let n=new WeakMap;function s(h){let c=a.render.frame,d=h.geometry,u=t.get(h,d);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return u}function o(){n=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:s,dispose:o}}var Mm={[kt]:"LINEAR_TONE_MAPPING",[mt]:"REINHARD_TONE_MAPPING",[Xt]:"CINEON_TONE_MAPPING",[ei]:"ACES_FILMIC_TONE_MAPPING",[Nr]:"AGX_TONE_MAPPING",[pi]:"NEUTRAL_TONE_MAPPING",[Li]:"CUSTOM_TONE_MAPPING"};function ym(e,t,i,r,a,n){let s=new Er(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new br;c.setAttribute("position",new li([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new li([0,2,0,0,2,0],2));let d=new Gu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Tr(c,d),f=new Ql(-1,1,1,-1,0,1),_=null,M=null,m=!1,p,E=null,T=[],y=!1;this.setSize=function(w,C){s.setSize(w,C),o!==null&&o.setSize(w,C),l!==null&&l.setSize(w,C);for(let g=0;g<T.length;g++){let S=T[g];S.setSize&&S.setSize(w,C)}},this.setEffects=function(w){T=w,y=T.length>0&&T[0].isRenderPass===!0;let C=s.width,g=s.height;T.length>0&&o===null&&(o=new Er(C,g,{type:et,depthBuffer:!1,stencilBuffer:!1}),l=new Er(C,g,{type:et,depthBuffer:!1,stencilBuffer:!1}));let S=a===!0&&T.some(L=>L.needsDepthTexture===!0);S!==(s.depthTexture!==null)&&(S===!0&&h===null&&(h=new La(C,g),n===!0&&(h.format=Ni,h.type=Ai)),s.dispose(),s.depthTexture=S?h:null,s.resolveDepthBuffer=S,s.storeMultisampledDepthBuffer=S);for(let L=0;L<T.length;L++){let z=T[L];z.setSize&&z.setSize(C,g),S&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(h)}},this.begin=function(w,C){if(m||w.toneMapping===be&&T.length===0)return!1;if(E=C,C!==null){let g=C.width,S=C.height;(s.width!==g||s.height!==S)&&this.setSize(g,S)}return y===!1&&w.setRenderTarget(s),p=w.toneMapping,w.toneMapping=be,!0},this.hasRenderPass=function(){return y},this.end=function(w,C){w.toneMapping=p,m=!0;let g=s,S=o;for(let L=0;L<T.length;L++){let z=T[L];z.enabled!==!1&&(z.render(w,S,g,C),z.needsSwap!==!1&&(g=S,S=S===o?l:o))}if(_!==w.outputColorSpace||M!==w.toneMapping){_=w.outputColorSpace,M=w.toneMapping,d.defines={},Ut.getTransfer(_)===jt&&(d.defines.SRGB_TRANSFER="");let L=Mm[M];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(E),w.render(u,f),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var hh=new nr,ch=new La(1,1),uh=new yl(1),dh=new Qo,ph=new Cc,fh=new Ml,mh=[],gh=[],vh=new Float32Array(16),_h=new Float32Array(9),xh=new Float32Array(4);function Oa(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=mh[a];if(n===void 0&&(n=new Float32Array(a),mh[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Ei(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function bi(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function is(e,t){let i=gh[t];i===void 0&&(i=new Int32Array(t),gh[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Sm(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Em(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ei(i,t))return;e.uniform2fv(this.addr,t),bi(i,t)}}function bm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Ei(i,t))return;e.uniform3fv(this.addr,t),bi(i,t)}}function Tm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ei(i,t))return;e.uniform4fv(this.addr,t),bi(i,t)}}function wm(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ei(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),bi(i,t)}else{if(Ei(i,r))return;xh.set(r),e.uniformMatrix2fv(this.addr,!1,xh),bi(i,r)}}function Am(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ei(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),bi(i,t)}else{if(Ei(i,r))return;_h.set(r),e.uniformMatrix3fv(this.addr,!1,_h),bi(i,r)}}function Rm(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ei(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),bi(i,t)}else{if(Ei(i,r))return;vh.set(r),e.uniformMatrix4fv(this.addr,!1,vh),bi(i,r)}}function Cm(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Lm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ei(i,t))return;e.uniform2iv(this.addr,t),bi(i,t)}}function Pm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ei(i,t))return;e.uniform3iv(this.addr,t),bi(i,t)}}function Nm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ei(i,t))return;e.uniform4iv(this.addr,t),bi(i,t)}}function Im(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Um(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ei(i,t))return;e.uniform2uiv(this.addr,t),bi(i,t)}}function Dm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ei(i,t))return;e.uniform3uiv(this.addr,t),bi(i,t)}}function Om(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ei(i,t))return;e.uniform4uiv(this.addr,t),bi(i,t)}}function rs(e){return e.version===0&&(e.compareFunction=Wo,e.needsUpdate=!0),e}function Fm(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=rs(ch):n=hh,i.setTexture2D(t||n,a)}function Bm(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||ph,a)}function zm(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=rs(uh):n=fh,i.setTextureCube(t||n,a)}function Gm(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||dh,a)}function Hm(e){switch(e){case 5126:return Sm;case 35664:return Em;case 35665:return bm;case 35666:return Tm;case 35674:return wm;case 35675:return Am;case 35676:return Rm;case 5124:case 35670:return Cm;case 35667:case 35671:return Lm;case 35668:case 35672:return Pm;case 35669:case 35673:return Nm;case 5125:return Im;case 36294:return Um;case 36295:return Dm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return Gm}}function km(e,t){e.uniform1fv(this.addr,t)}function Vm(e,t){let i=Oa(t,this.size,2);e.uniform2fv(this.addr,i)}function Wm(e,t){let i=Oa(t,this.size,3);e.uniform3fv(this.addr,i)}function Xm(e,t){let i=Oa(t,this.size,4);e.uniform4fv(this.addr,i)}function jm(e,t){let i=Oa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function qm(e,t){let i=Oa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Ym(e,t){let i=Oa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Jm(e,t){e.uniform1iv(this.addr,t)}function Km(e,t){e.uniform2iv(this.addr,t)}function Zm(e,t){e.uniform3iv(this.addr,t)}function Qm(e,t){e.uniform4iv(this.addr,t)}function $m(e,t){e.uniform1uiv(this.addr,t)}function eg(e,t){e.uniform2uiv(this.addr,t)}function tg(e,t){e.uniform3uiv(this.addr,t)}function ig(e,t){e.uniform4uiv(this.addr,t)}function rg(e,t,i){let r=this.cache,a=t.length,n=is(i,a);Ei(r,n)||(e.uniform1iv(this.addr,n),bi(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=rs(ch):s=hh;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function ag(e,t,i){let r=this.cache,a=t.length,n=is(i,a);Ei(r,n)||(e.uniform1iv(this.addr,n),bi(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||ph,n[s])}function ng(e,t,i){let r=this.cache,a=t.length,n=is(i,a);Ei(r,n)||(e.uniform1iv(this.addr,n),bi(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=rs(uh):s=fh;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function sg(e,t,i){let r=this.cache,a=t.length,n=is(i,a);Ei(r,n)||(e.uniform1iv(this.addr,n),bi(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||dh,n[s])}function og(e){switch(e){case 5126:return km;case 35664:return Vm;case 35665:return Wm;case 35666:return Xm;case 35674:return jm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return Jm;case 35667:case 35671:return Km;case 35668:case 35672:return Zm;case 35669:case 35673:return Qm;case 5125:return $m;case 36294:return eg;case 36295:return tg;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return sg}}var lg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Hm(t.type)}},hg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=og(t.type)}},cg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Io=/(\w+)(\])?(\[|\.)?/g;function Mh(e,t){e.seq.push(t),e.map[t.id]=t}function ug(e,t,i){let r=e.name,a=r.length;for(Io.lastIndex=0;;){let n=Io.exec(r),s=Io.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){Mh(i,h===void 0?new lg(o,e,t):new hg(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new cg(o),Mh(i,c)),i=c}}}var as=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);ug(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function yh(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var dg=37297,pg=0;function fg(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Sh=new vt;function mg(e){Ut._getMatrix(Sh,Ut.workingColorSpace,e);let t=`mat3( ${Sh.elements.map(i=>i.toFixed(4))} )`;switch(Ut.getTransfer(e)){case Rn:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Eh(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+fg(e.getShaderSource(t),s)}else return a}function gg(e,t){let i=mg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vg={[kt]:"Linear",[mt]:"Reinhard",[Xt]:"Cineon",[ei]:"ACESFilmic",[Nr]:"AgX",[pi]:"Neutral",[Li]:"Custom"};function _g(e,t){let i=vg[t];return i===void 0?(ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var ns=new D;function xg(){Ut.getLuminanceCoefficients(ns);let e=ns.x.toFixed(4),t=ns.y.toFixed(4),i=ns.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gn).join(`
`)}function yg(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Sg(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function gn(e){return e!==""}function bh(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Th(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uo(e){return e.replace(Eg,bg)}function bg(e,t){let i=bt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uo(i)}var Tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(e){return e.replace(Tg,wg)}function wg(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Ah(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ag={[Mt]:"SHADOWMAP_TYPE_PCF",[tt]:"SHADOWMAP_TYPE_VSM"};function Rg(e){return Ag[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cg={[ur]:"ENVMAP_MODE_REFRACTION"};function Lg(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Cg[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pg={[Pr]:"ENVMAP_BLENDING_MULTIPLY",[cr]:"ENVMAP_BLENDING_MIX",[X]:"ENVMAP_BLENDING_ADD"};function Ng(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Pg[e.combine]||"ENVMAP_BLENDING_NONE"}function Ig(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=Rg(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Lg(i),d=Ng(i),u=Mg(i),f=yg(n),_=a.createProgram(),M,m,p=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(gn).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(gn).join(`
`),m.length>0&&(m+=`
`)):(M=[Ah(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gn).join(`
`),m=[Ah(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==be?"#define TONE_MAPPING":"",i.toneMapping!==be?bt.tonemapping_pars_fragment:"",i.toneMapping!==be?_g("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,gg("linearToOutputTexel",i.outputColorSpace),xg(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(gn).join(`
`)),s=Uo(s),s=bh(s,i),s=Th(s,i),o=Uo(o),o=bh(o,i),o=Th(o,i),s=wh(s),o=wh(o),i.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",i.glslVersion===Xo?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Xo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=p+M+s,T=p+m+o,y=yh(a,a.VERTEX_SHADER,E),w=yh(a,a.FRAGMENT_SHADER,T);a.attachShader(_,y),a.attachShader(_,w),i.index0AttributeName!==void 0?a.bindAttribLocation(_,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function C(z){if(e.debug.checkShaderErrors){let P=a.getProgramInfoLog(_)||"",F=a.getShaderInfoLog(y)||"",$=a.getShaderInfoLog(w)||"",A=P.trim(),W=F.trim(),ie=$.trim(),V=!0,Ee=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,_,y,w);else{let K=Eh(a,y,"vertex"),Z=Eh(a,w,"fragment");pt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+A+`
`+K+`
`+Z)}else A!==""?ut("WebGLProgram: Program Info Log:",A):(W===""||ie==="")&&(Ee=!1);Ee&&(z.diagnostics={runnable:V,programLog:A,vertexShader:{log:W,prefix:M},fragmentShader:{log:ie,prefix:m}})}a.deleteShader(y),a.deleteShader(w),g=new as(a,_),S=Sg(a,_)}let g;this.getUniforms=function(){return g===void 0&&C(this),g};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let L=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=a.getProgramParameter(_,dg)),L},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=pg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=w,this}var Ug=0,Dg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Og(e),t.set(e,i)),i}},Og=class{constructor(e){this.id=Ug++,this.code=e,this.usedTimes=0}};function Fg(e){return e===ea||e===bn||e===Tn}function Bg(e,t,i,r,a,n){let s=new tl,o=new Dg,l=new Set,h=[],c=new Map,d=r.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,S,L,z,P,F){let $=z.fog,A=P.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?z.environment:null,ie=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=t.get(g.envMap||W,ie),Ee=u[g.type],K=r.precision;g.precision!==null&&(K=r.getMaxPrecision(g.precision),K!==g.precision&&ut("WebGLProgram.getParameters:",g.precision,"not supported, using",K,"instead."));let Z=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,pe=Z!==void 0?Z.length:0,Ke=0;A.morphAttributes.position!==void 0&&(Ke=1),A.morphAttributes.normal!==void 0&&(Ke=2),A.morphAttributes.color!==void 0&&(Ke=3);let te,fe,je,it;if(Ee){let Xe=Cr[Ee];te=Xe.vertexShader,fe=Xe.fragmentShader}else{te=g.vertexShader,fe=g.fragmentShader;let Xe=o.getVertexShaderStage(g),ni=o.getFragmentShaderStage(g);o.update(g,Xe,ni),je=Xe.id,it=ni.id}let st=e.getRenderTarget(),xe=e.state.buffers.depth.getReversed(),_t=P.isInstancedMesh===!0,Ot=P.isBatchedMesh===!0,Ye=!!g.map,Jt=!!g.matcap,ge=!!V,Se=ge&&V.isPMREMTexture===!0,_e=!!g.aoMap,Ve=!!g.lightMap,We=!!g.bumpMap&&g.wireframe===!1,$e=!!g.normalMap,ot=!!g.displacementMap,wt=!!g.emissiveMap,Lt=!!g.metalnessMap,Gt=!!g.roughnessMap,I=g.anisotropy>0,Ii=g.clearcoat>0,yt=g.diffuseRoughness>0,mi=g.dispersion>0,we=g.retroreflectivity>0,qt=g.iridescence>0,lt=g.sheen>0,ft=g.transmission>0,Ti=I&&!!g.anisotropyMap,b=Ii&&!!g.clearcoatMap,v=Ii&&!!g.clearcoatNormalMap,G=Ii&&!!g.clearcoatRoughnessMap,ue=yt&&!!g.diffuseRoughnessMap,ae=qt&&!!g.iridescenceMap,Le=qt&&!!g.iridescenceThicknessMap,Ae=lt&&!!g.sheenColorMap,U=lt&&!!g.sheenRoughnessMap,he=!!g.specularMap,Be=!!g.specularColorMap,R=!!g.specularIntensityMap,Y=ft&&!!g.transmissionMap,ce=ft&&!!g.thicknessMap,ve=!!g.gradientMap,Pe=!!g.alphaMap,Re=g.alphaTest>0,rt=!!g.alphaHash,de=!!g.extensions,gt=be;g.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(gt=e.toneMapping);let dt=Se?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Dt={shaderID:Ee,shaderType:g.type,shaderName:g.name,vertexShader:te,fragmentShader:fe,defines:g.defines,customVertexShaderID:je,customFragmentShaderID:it,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:K,batching:Ot,batchingColor:Ot&&P._colorsTexture!==null,instancing:_t,instancingColor:_t&&P.instanceColor!==null,instancingMorph:_t&&P.morphTexture!==null,outputColorSpace:st===null?e.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ye,matcap:Jt,envMap:ge,envMapMode:ge&&V.mapping,envMapPMREM:Se,envMapMaxLod:Se?dt.length-1:null,envMapSize:Se?dt[0].width:null,aoMap:_e,lightMap:Ve,bumpMap:We,normalMap:$e,displacementMap:ot,emissiveMap:wt,normalMapObjectSpace:$e&&g.normalMapType===sc,normalMapTangentSpace:$e&&g.normalMapType===Xs,packedNormalMap:$e&&g.normalMapType===Xs&&Fg(g.normalMap.format),metalnessMap:Lt,roughnessMap:Gt,anisotropy:I,anisotropyMap:Ti,clearcoat:Ii,clearcoatMap:b,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:yt,diffuseRoughnessMap:ue,dispersion:mi,retroreflection:we,iridescence:qt,iridescenceMap:ae,iridescenceThicknessMap:Le,sheen:lt,sheenColorMap:Ae,sheenRoughnessMap:U,specularMap:he,specularColorMap:Be,specularIntensityMap:R,transmission:ft,transmissionMap:Y,thicknessMap:ce,gradientMap:ve,opaque:g.transparent===!1&&g.blending===J&&g.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Re,alphaHash:rt,combine:g.combine,mapUv:Ye&&f(g.map.channel),aoMapUv:_e&&f(g.aoMap.channel),lightMapUv:Ve&&f(g.lightMap.channel),bumpMapUv:We&&f(g.bumpMap.channel),normalMapUv:$e&&f(g.normalMap.channel),displacementMapUv:ot&&f(g.displacementMap.channel),emissiveMapUv:wt&&f(g.emissiveMap.channel),metalnessMapUv:Lt&&f(g.metalnessMap.channel),roughnessMapUv:Gt&&f(g.roughnessMap.channel),anisotropyMapUv:Ti&&f(g.anisotropyMap.channel),clearcoatMapUv:b&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:U&&f(g.sheenRoughnessMap.channel),specularMapUv:he&&f(g.specularMap.channel),specularColorMapUv:Be&&f(g.specularColorMap.channel),specularIntensityMapUv:R&&f(g.specularIntensityMap.channel),transmissionMapUv:Y&&f(g.transmissionMap.channel),thicknessMapUv:ce&&f(g.thicknessMap.channel),alphaMapUv:Pe&&f(g.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&($e||I),vertexNormals:!!A.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!A.attributes.uv&&(Ye||Pe),fog:!!$,useFog:g.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||A.attributes.normal===void 0&&$e===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ke,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:gt,decodeVideoTexture:Ye&&g.map.isVideoTexture===!0&&Ut.getTransfer(g.map.colorSpace)===jt,decodeVideoTextureEmissive:wt&&g.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(g.emissiveMap.colorSpace)===jt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ct,flipSided:g.side===Je,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:de&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&g.extensions.multiDraw===!0||Ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function M(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)S.push(L),S.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(S,g),p(S,g),S.push(e.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function p(g,S){s.disableAll(),S.instancing&&s.enable(0),S.instancingColor&&s.enable(1),S.instancingMorph&&s.enable(2),S.matcap&&s.enable(3),S.envMap&&s.enable(4),S.normalMapObjectSpace&&s.enable(5),S.normalMapTangentSpace&&s.enable(6),S.clearcoat&&s.enable(7),S.iridescence&&s.enable(8),S.alphaTest&&s.enable(9),S.vertexColors&&s.enable(10),S.vertexAlphas&&s.enable(11),S.vertexUv1s&&s.enable(12),S.vertexUv2s&&s.enable(13),S.vertexUv3s&&s.enable(14),S.vertexTangents&&s.enable(15),S.anisotropy&&s.enable(16),S.alphaHash&&s.enable(17),S.batching&&s.enable(18),S.dispersion&&s.enable(19),S.retroreflection&&s.enable(24),S.diffuseRoughness&&s.enable(25),S.batchingColor&&s.enable(20),S.gradientMap&&s.enable(21),S.packedNormalMap&&s.enable(22),S.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),S.numLightProbeGrids>0&&s.enable(22),S.hasPositionAttribute&&s.enable(23),g.push(s.mask)}function E(g){let S=u[g.type],L;if(S){let z=Cr[S];L=Fu.clone(z.uniforms)}else L=g.uniforms;return L}function T(g,S){let L=c.get(S);return L!==void 0?++L.usedTimes:(L=new Ig(e,S,g,a),h.push(L),c.set(S,L)),L}function y(g){if(--g.usedTimes===0){let S=h.indexOf(g);h[S]=h[h.length-1],h.pop(),c.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function C(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:E,acquireProgram:T,releaseProgram:y,releaseShaderCache:w,programs:h,dispose:C}}function zg(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function Gg(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Rh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ch(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,M,m,p){let E=e[t];return E===void 0?(E={id:u.id,object:u,geometry:f,material:_,materialVariant:s(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:p},e[t]=E):(E.id=u.id,E.object=u,E.geometry=f,E.material=_,E.materialVariant=s(u),E.groupOrder=M,E.renderOrder=u.renderOrder,E.z=m,E.group=p),t++,E}function l(u,f,_,M,m,p,E){E.reversedDepth===!0&&(m=-m);let T=o(u,f,_,M,m,p);_.transmission>0?r.push(T):_.transparent===!0?a.push(T):i.push(T)}function h(u,f,_,M,m,p){let E=o(u,f,_,M,m,p);_.transmission>0?r.unshift(E):_.transparent===!0?a.unshift(E):i.unshift(E)}function c(u,f){i.length>1&&i.sort(u||Gg),r.length>1&&r.sort(f||Rh),a.length>1&&a.sort(f||Rh)}function d(){for(let u=t,f=e.length;u<f;u++){let _=e[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:h,finish:d,sort:c}}function Hg(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Ch,e.set(r,[s])):a>=n.length?(s=new Ch,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function kg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new D,color:new It};break;case"SpotLight":i={position:new D,direction:new D,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new D,color:new It,distance:0,decay:0};break;case"HemisphereLight":i={direction:new D,skyColor:new It,groundColor:new It};break;case"RectAreaLight":i={color:new It,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=i,i}}}function Vg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var Wg=0;function Xg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function jg(e){let t=new kg,i=Vg(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new D);let a=new D,n=new ii,s=new ii;function o(h){let c=0,d=0,u=0;for(let F=0;F<9;F++)r.probe[F].set(0,0,0);let f=0,_=0,M=0,m=0,p=0,E=0,T=0,y=0,w=0,C=0,g=0,S=0,L=0,z=0;h.sort(Xg);for(let F=0,$=h.length;F<$;F++){let A=h[F],W=A.color,ie=A.intensity,V=A.distance,Ee=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===ea?Ee=A.shadow.map.texture:Ee=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)c+=W.r*ie,d+=W.g*ie,u+=W.b*ie;else if(A.isLightProbe){for(let K=0;K<9;K++)r.probe[K].addScaledVector(A.sh.coefficients[K],ie);z++}else if(A.isSunLight){let K=t.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Z=A.shadow,pe=i.get(A);pe.shadowIntensity=Z.intensity,pe.shadowBias=Z.bias,pe.shadowNormalBias=Z.normalBias,pe.shadowRadius=Z.radius,pe.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),r.sunShadow[_]=pe,r.sunShadowMap[_]=Ee;let Ke=Z.getViewportCount();for(let te=0;te<Ke;te++)r.sunShadowMatrix[M+te]=Z.getMatrix(te),r.sunShadowCascade[M+te]=Z._cascadeData[te];M+=Ke,_++}r.sun[f]=K,f++}else if(A.isDirectionalLight){let K=t.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Z=A.shadow,pe=i.get(A);pe.shadowIntensity=Z.intensity,pe.shadowBias=Z.bias,pe.shadowNormalBias=Z.normalBias,pe.shadowRadius=Z.radius,pe.shadowMapSize=Z.mapSize,r.directionalShadow[m]=pe,r.directionalShadowMap[m]=Ee,r.directionalShadowMatrix[m]=A.shadow.matrix,w++}r.directional[m]=K,m++}else if(A.isSpotLight){let K=t.get(A);K.position.setFromMatrixPosition(A.matrixWorld),K.color.copy(W).multiplyScalar(ie),K.distance=V,K.coneCos=Math.cos(A.angle),K.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),K.decay=A.decay,r.spot[E]=K;let Z=A.shadow;if(A.map&&(r.spotLightMap[S]=A.map,S++,Z.updateMatrices(A),A.castShadow&&L++),r.spotLightMatrix[E]=Z.matrix,A.castShadow){let pe=i.get(A);pe.shadowIntensity=Z.intensity,pe.shadowBias=Z.bias,pe.shadowNormalBias=Z.normalBias,pe.shadowRadius=Z.radius,pe.shadowMapSize=Z.mapSize,r.spotShadow[E]=pe,r.spotShadowMap[E]=Ee,g++}E++}else if(A.isRectAreaLight){let K=t.get(A);K.color.copy(W).multiplyScalar(ie),K.halfWidth.set(A.width*.5,0,0),K.halfHeight.set(0,A.height*.5,0),r.rectArea[T]=K,T++}else if(A.isPointLight){let K=t.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),K.distance=A.distance,K.decay=A.decay,A.castShadow){let Z=A.shadow,pe=i.get(A);pe.shadowIntensity=Z.intensity,pe.shadowBias=Z.bias,pe.shadowNormalBias=Z.normalBias,pe.shadowRadius=Z.radius,pe.shadowMapSize=Z.mapSize,pe.shadowCameraNear=Z.camera.near,pe.shadowCameraFar=Z.camera.far,r.pointShadow[p]=pe,r.pointShadowMap[p]=Ee,r.pointShadowMatrix[p]=A.shadow.matrix,C++}r.point[p]=K,p++}else if(A.isHemisphereLight){let K=t.get(A);K.skyColor.copy(A.color).multiplyScalar(ie),K.groundColor.copy(A.groundColor).multiplyScalar(ie),r.hemi[y]=K,y++}}T>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ue.LTC_FLOAT_1,r.rectAreaLTC2=Ue.LTC_FLOAT_2):(r.rectAreaLTC1=Ue.LTC_HALF_1,r.rectAreaLTC2=Ue.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=d,r.ambient[2]=u;let P=r.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==E||P.rectAreaLength!==T||P.hemiLength!==y||P.numSunShadows!==_||P.numDirectionalShadows!==w||P.numPointShadows!==C||P.numSpotShadows!==g||P.numSpotMaps!==S||P.numLightProbes!==z)&&(r.sun.length=f,r.directional.length=m,r.spot.length=E,r.rectArea.length=T,r.point.length=p,r.hemi.length=y,r.sunShadow.length=_,r.sunShadowMap.length=_,r.sunShadowMatrix.length=M,r.sunShadowCascade.length=M,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.directionalShadowMatrix.length=w,r.pointShadow.length=C,r.pointShadowMap.length=C,r.pointShadowMatrix.length=C,r.spotShadow.length=g,r.spotShadowMap.length=g,r.spotLightMatrix.length=g+S-L,r.spotLightMap.length=S,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=z,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=E,P.rectAreaLength=T,P.hemiLength=y,P.numSunShadows=_,P.numDirectionalShadows=w,P.numPointShadows=C,P.numSpotShadows=g,P.numSpotMaps=S,P.numLightProbes=z,r.version=Wg++)}function l(h,c){let d=0,u=0,f=0,_=0,M=0,m=0,p=c.matrixWorldInverse;for(let E=0,T=h.length;E<T;E++){let y=h[E];if(y.isSunLight){let w=r.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let w=r.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(p),u++}else if(y.isSpotLight){let w=r.spot[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(p),_++}else if(y.isRectAreaLight){let w=r.rectArea[M];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),s.identity(),n.copy(y.matrixWorld),n.premultiply(p),s.extractRotation(n),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(s),w.halfHeight.applyMatrix4(s),M++}else if(y.isPointLight){let w=r.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let w=r.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:r}}function Lh(e){let t=new jg(e),i=[],r=[],a=[];function n(d){c.camera=d,i.length=0,r.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):i.push(d)}function o(d){r.push(d)}function l(){t.setup(i),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(i,d)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:c,setupLights:l,setupLightsView:h,pushLight:s,pushShadow:o}}function qg(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Lh(e),t.set(a,[o])):n>=s.length?(o=new Lh(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var Yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Kg=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Zg=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Ph=new ii,vn=new D,Do=new D;function Qg(e,t,i){let r=new an,a=new Ie,n=new Ie,s=new fi,o=new ku,l=new Vu,h={},c=i.maxTextureSize,d={[ci]:Je,[Je]:ci,[ct]:ct},u=new Kr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:Yg,fragmentShader:Jg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new br;_.setAttribute("position",new Yr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Tr(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mt;let p=this.type;this.render=function(C,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===Oe&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mt);let L=e.getRenderTarget(),z=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),F=e.state;F.setBlending(le),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let $=p!==this.type;$&&g.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(W=>W.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,W=C.length;A<W;A++){let ie=C[A],V=ie.shadow;if(V===void 0){ut("WebGLShadowMap:",ie,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);let Ee=V.getFrameExtents();a.multiply(Ee),n.copy(V.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/Ee.x),a.x=n.x*Ee.x,V.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/Ee.y),a.y=n.y*Ee.y,V.mapSize.y=n.y));let K=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=K,V.map===null||$===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===tt){if(ie.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Er(a.x,a.y,{format:ea,type:et,minFilter:Pi,magFilter:Pi,generateMipmaps:!1}),V.map.texture.name=ie.name+".shadowMap",V.map.depthTexture=new La(a.x,a.y,ze),V.map.depthTexture.name=ie.name+".shadowMapDepth",V.map.depthTexture.format=_i,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Si,V.map.depthTexture.magFilter=Si}else ie.isPointLight?(V.map=new No(a.x),V.map.depthTexture=new yl(a.x,oe)):(V.map=new Er(a.x,a.y),V.map.depthTexture=new La(a.x,a.y,oe)),V.map.depthTexture.name=ie.name+".shadowMap",V.map.depthTexture.format=_i,this.type===Mt?(V.map.depthTexture.compareFunction=K?Vo:ko,V.map.depthTexture.minFilter=Pi,V.map.depthTexture.magFilter=Pi):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Si,V.map.depthTexture.magFilter=Si);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==a.x||V.map.height!==a.y)&&V.map.setSize(a.x,a.y);let Z=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();ie.isPointLight!==!0&&V.updateMatrices(ie,S);let pe=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let Ke=0;Ke<Z;Ke++){let te=V.getCamera(Ke);if(ie.isPointLight){let fe=V.camera,je=V.matrix,it=ie.distance||fe.far;it!==fe.far&&(fe.far=it,fe.updateProjectionMatrix()),vn.setFromMatrixPosition(ie.matrixWorld),fe.position.copy(vn),Do.copy(fe.position),Do.add(Kg[Ke]),fe.up.copy(Zg[Ke]),fe.lookAt(Do),fe.updateMatrixWorld(),je.makeTranslation(-vn.x,-vn.y,-vn.z),Ph.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Ph,fe.coordinateSystem,fe.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Ke),e.clear();else{Ke===0&&(e.setRenderTarget(V.map),e.clear());let fe=V.getViewport(Ke);s.set(n.x*fe.x,n.y*fe.y,n.x*fe.z,n.y*fe.w),F.viewport(s)}r=V.getFrustum(Ke),y(g,S,te,ie,pe,this.type)}V.isPointLightShadow!==!0&&this.type===tt&&E(V,S),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(L,z,P)};function E(C,g){let S=t.update(M);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null?C.mapPass=new Er(a.x,a.y,{format:ea,type:et}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),u.uniforms.shadow_pass.value=C.map.depthTexture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(g,null,S,u,M,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(g,null,S,f,M,null)}function T(C,g,S,L){let z=null,P=S.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)z=P;else if(z=S.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=z.uuid,$=g.uuid,A=h[F];A===void 0&&(A={},h[F]=A);let W=A[$];W===void 0&&(W=z.clone(),A[$]=W,g.addEventListener("dispose",w)),z=W}if(z.visible=g.visible,z.wireframe=g.wireframe,L===tt?z.side=g.shadowSide!==null?g.shadowSide:g.side:z.side=g.shadowSide!==null?g.shadowSide:d[g.side],z.alphaMap=g.alphaMap,z.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,z.map=g.map,z.clipShadows=g.clipShadows,z.clippingPlanes=g.clippingPlanes,z.clipIntersection=g.clipIntersection,z.displacementMap=g.displacementMap,z.displacementScale=g.displacementScale,z.displacementBias=g.displacementBias,z.wireframeLinewidth=g.wireframeLinewidth,z.linewidth=g.linewidth,S.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let F=e.properties.get(z);F.light=S}return z}function y(C,g,S,L,z,P){if(C.visible===!1)return;if(C.layers.test(z)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&P===tt)&&(!C.frustumCulled||C.intersectsFrustum(r))){C.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,C.matrixWorld);let $=t.update(C),A=C.material;if(Array.isArray(A)){let W=$.groups;for(let ie=0,V=W.length;ie<V;ie++){let Ee=W[ie],K=A[Ee.materialIndex];if(K&&K.visible){let Z=T(C,K,L,P);C.onBeforeShadow(e,C,g,S,$,Z,Ee),e.renderBufferDirect(S,null,$,Z,C,Ee),C.onAfterShadow(e,C,g,S,$,Z,Ee)}}}else if(A.visible){let W=T(C,A,L,P);C.onBeforeShadow(e,C,g,S,$,W,null),e.renderBufferDirect(S,null,$,W,C,null),C.onAfterShadow(e,C,g,S,$,W,null)}}let F=C.children;for(let $=0,A=F.length;$<A;$++)y(F[$],g,S,L,z,P)}function w(C){C.target.removeEventListener("dispose",w);for(let g in h){let S=h[g],L=C.target.uuid;L in S&&(S[L].dispose(),delete S[L])}}}function $g(e,t){function i(){let R=!1,Y=new fi,ce=null,ve=new fi(0,0,0,0);return{setMask:function(Pe){ce!==Pe&&!R&&(e.colorMask(Pe,Pe,Pe,Pe),ce=Pe)},setLocked:function(Pe){R=Pe},setClear:function(Pe,Re,rt,de,gt){gt===!0&&(Pe*=de,Re*=de,rt*=de),Y.set(Pe,Re,rt,de),ve.equals(Y)===!1&&(e.clearColor(Pe,Re,rt,de),ve.copy(Y))},reset:function(){R=!1,ce=null,ve.set(-1,0,0,0)}}}function r(){let R=!1,Y=!1,ce=null,ve=null,Pe=null;return{setReversed:function(Re){if(Y!==Re){let rt=t.get("EXT_clip_control");Re?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),Y=Re;let de=Pe;Pe=null,this.setClear(de)}},getReversed:function(){return Y},setTest:function(Re){Re?xe(e.DEPTH_TEST):_t(e.DEPTH_TEST)},setMask:function(Re){ce!==Re&&!R&&(e.depthMask(Re),ce=Re)},setFunc:function(Re){if(Y&&(Re=xc[Re]),ve!==Re){switch(Re){case Yi:e.depthFunc(e.NEVER);break;case Sr:e.depthFunc(e.ALWAYS);break;case Zt:e.depthFunc(e.LESS);break;case Gi:e.depthFunc(e.LEQUAL);break;case ar:e.depthFunc(e.EQUAL);break;case Hr:e.depthFunc(e.GEQUAL);break;case lr:e.depthFunc(e.GREATER);break;case hr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ve=Re}},setLocked:function(Re){R=Re},setClear:function(Re){Pe!==Re&&(Pe=Re,Y&&(Re=1-Re),e.clearDepth(Re))},reset:function(){R=!1,ce=null,ve=null,Pe=null,Y=!1}}}function a(){let R=!1,Y=null,ce=null,ve=null,Pe=null,Re=null,rt=null,de=null,gt=null;return{setTest:function(dt){R||(dt?xe(e.STENCIL_TEST):_t(e.STENCIL_TEST))},setMask:function(dt){Y!==dt&&!R&&(e.stencilMask(dt),Y=dt)},setFunc:function(dt,Dt,Xe){(ce!==dt||ve!==Dt||Pe!==Xe)&&(e.stencilFunc(dt,Dt,Xe),ce=dt,ve=Dt,Pe=Xe)},setOp:function(dt,Dt,Xe){(Re!==dt||rt!==Dt||de!==Xe)&&(e.stencilOp(dt,Dt,Xe),Re=dt,rt=Dt,de=Xe)},setLocked:function(dt){R=dt},setClear:function(dt){gt!==dt&&(e.clearStencil(dt),gt=dt)},reset:function(){R=!1,Y=null,ce=null,ve=null,Pe=null,Re=null,rt=null,de=null,gt=null}}}let n=new i,s=new r,o=new a,l={},h=new WeakMap,c={},d={},u={},f=new WeakMap,_=[],M=null,m=!1,p=null,E=null,T=null,y=null,w=null,C=null,g=null,S=new It(0,0,0),L=0,z=!1,P=null,F=null,$=null,A=null,W=null,ie=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Ee=0,K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(Ee=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=Ee>=1):K.indexOf("OpenGL ES")!==-1&&(Ee=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=Ee>=2);let Z=null,pe={},Ke=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),fe=new fi().fromArray(Ke),je=new fi().fromArray(te);function it(R,Y,ce,ve){let Pe=new Uint8Array(4),Re=e.createTexture();e.bindTexture(R,Re),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let rt=0;rt<ce;rt++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(Y,0,e.RGBA,1,1,ve,0,e.RGBA,e.UNSIGNED_BYTE,Pe):e.texImage2D(Y+rt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Pe);return Re}let st={};st[e.TEXTURE_2D]=it(e.TEXTURE_2D,e.TEXTURE_2D,1),st[e.TEXTURE_CUBE_MAP]=it(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[e.TEXTURE_2D_ARRAY]=it(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),st[e.TEXTURE_3D]=it(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),xe(e.DEPTH_TEST),s.setFunc(Gi),We(!1),$e(De),xe(e.CULL_FACE),_e(le);function xe(R){c[R]!==!0&&(e.enable(R),c[R]=!0)}function _t(R){c[R]!==!1&&(e.disable(R),c[R]=!1)}function Ot(R,Y){return u[R]!==Y?(e.bindFramebuffer(R,Y),u[R]=Y,R===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=Y),R===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=Y),!0):!1}function Ye(R,Y){let ce=_,ve=!1;if(R){ce=f.get(Y),ce===void 0&&(ce=[],f.set(Y,ce));let Pe=R.textures;if(ce.length!==Pe.length||ce[0]!==e.COLOR_ATTACHMENT0){for(let Re=0,rt=Pe.length;Re<rt;Re++)ce[Re]=e.COLOR_ATTACHMENT0+Re;ce.length=Pe.length,ve=!0}}else ce[0]!==e.BACK&&(ce[0]=e.BACK,ve=!0);ve&&e.drawBuffers(ce)}function Jt(R){return M!==R?(e.useProgram(R),M=R,!0):!1}let ge={[Te]:e.FUNC_ADD,[Nt]:e.FUNC_SUBTRACT,[Rt]:e.FUNC_REVERSE_SUBTRACT};ge[Ht]=e.MIN,ge[$t]=e.MAX;let Se={[ir]:e.ZERO,[gi]:e.ONE,[Yt]:e.SRC_COLOR,[vi]:e.SRC_ALPHA,[yi]:e.SRC_ALPHA_SATURATE,[ye]:e.DST_COLOR,[oi]:e.DST_ALPHA,[zi]:e.ONE_MINUS_SRC_COLOR,[Vt]:e.ONE_MINUS_SRC_ALPHA,[Tt]:e.ONE_MINUS_DST_COLOR,[wi]:e.ONE_MINUS_DST_ALPHA,[Xi]:e.CONSTANT_COLOR,[rr]:e.ONE_MINUS_CONSTANT_COLOR,[Di]:e.CONSTANT_ALPHA,[yr]:e.ONE_MINUS_CONSTANT_ALPHA};function _e(R,Y,ce,ve,Pe,Re,rt,de,gt,dt){if(R===le){m===!0&&(_t(e.BLEND),m=!1);return}if(m===!1&&(xe(e.BLEND),m=!0),R!==Fe){if(R!==p||dt!==z){if((E!==Te||w!==Te)&&(e.blendEquation(e.FUNC_ADD),E=Te,w=Te),dt)switch(R){case J:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case O:e.blendFunc(e.ONE,e.ONE);break;case ee:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case q:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:pt("WebGLState: Invalid blending: ",R);break}else switch(R){case J:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case O:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ee:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case q:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",R);break}T=null,y=null,C=null,g=null,S.set(0,0,0),L=0,p=R,z=dt}return}Pe=Pe||Y,Re=Re||ce,rt=rt||ve,(Y!==E||Pe!==w)&&(e.blendEquationSeparate(ge[Y],ge[Pe]),E=Y,w=Pe),(ce!==T||ve!==y||Re!==C||rt!==g)&&(e.blendFuncSeparate(Se[ce],Se[ve],Se[Re],Se[rt]),T=ce,y=ve,C=Re,g=rt),(de.equals(S)===!1||gt!==L)&&(e.blendColor(de.r,de.g,de.b,gt),S.copy(de),L=gt),p=R,z=!1}function Ve(R,Y){R.side===ct?_t(e.CULL_FACE):xe(e.CULL_FACE);let ce=R.side===Je;Y&&(ce=!ce),We(ce),R.blending===J&&R.transparent===!1?_e(le):_e(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),s.setFunc(R.depthFunc),s.setTest(R.depthTest),s.setMask(R.depthWrite),n.setMask(R.colorWrite);let ve=R.stencilWrite;o.setTest(ve),ve&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),wt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?xe(e.SAMPLE_ALPHA_TO_COVERAGE):_t(e.SAMPLE_ALPHA_TO_COVERAGE)}function We(R){P!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),P=R)}function $e(R){R!==Qe?(xe(e.CULL_FACE),R!==F&&(R===De?e.cullFace(e.BACK):R===Pt?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):_t(e.CULL_FACE),F=R}function ot(R){R!==$&&(V&&e.lineWidth(R),$=R)}function wt(R,Y,ce){R?(xe(e.POLYGON_OFFSET_FILL),(A!==Y||W!==ce)&&(A=Y,W=ce,s.getReversed()&&(Y=-Y,ce=-ce),e.polygonOffset(Y,ce))):_t(e.POLYGON_OFFSET_FILL)}function Lt(R){R?xe(e.SCISSOR_TEST):_t(e.SCISSOR_TEST)}function Gt(R){R===void 0&&(R=e.TEXTURE0+ie-1),Z!==R&&(e.activeTexture(R),Z=R)}function I(R,Y,ce){ce===void 0&&(Z===null?ce=e.TEXTURE0+ie-1:ce=Z);let ve=pe[ce];ve===void 0&&(ve={type:void 0,texture:void 0},pe[ce]=ve),(ve.type!==R||ve.texture!==Y)&&(Z!==ce&&(e.activeTexture(ce),Z=ce),e.bindTexture(R,Y||st[R]),ve.type=R,ve.texture=Y)}function Ii(){let R=pe[Z];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function yt(){try{e.compressedTexImage2D(...arguments)}catch(R){pt("WebGLState:",R)}}function mi(){try{e.compressedTexImage3D(...arguments)}catch(R){pt("WebGLState:",R)}}function we(){try{e.texSubImage2D(...arguments)}catch(R){pt("WebGLState:",R)}}function qt(){try{e.texSubImage3D(...arguments)}catch(R){pt("WebGLState:",R)}}function lt(){try{e.compressedTexSubImage2D(...arguments)}catch(R){pt("WebGLState:",R)}}function ft(){try{e.compressedTexSubImage3D(...arguments)}catch(R){pt("WebGLState:",R)}}function Ti(){try{e.texStorage2D(...arguments)}catch(R){pt("WebGLState:",R)}}function b(){try{e.texStorage3D(...arguments)}catch(R){pt("WebGLState:",R)}}function v(){try{e.texImage2D(...arguments)}catch(R){pt("WebGLState:",R)}}function G(){try{e.texImage3D(...arguments)}catch(R){pt("WebGLState:",R)}}function ue(R){return d[R]!==void 0?d[R]:e.getParameter(R)}function ae(R,Y){d[R]!==Y&&(e.pixelStorei(R,Y),d[R]=Y)}function Le(R){fe.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),fe.copy(R))}function Ae(R){je.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),je.copy(R))}function U(R,Y){let ce=h.get(Y);ce===void 0&&(ce=new WeakMap,h.set(Y,ce));let ve=ce.get(R);ve===void 0&&(ve=e.getUniformBlockIndex(Y,R.name),e.uniformBlockBinding(Y,ve,ve),ce.set(R,ve))}function he(R,Y,ce){let ve=h.get(Y).get(R);l[ve]!==ce&&(e.bindBufferBase(e.UNIFORM_BUFFER,ve,ce),l[ve]=ce)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},Z=null,pe={},u={},l={},f=new WeakMap,_=[],M=null,m=!1,p=null,E=null,T=null,y=null,w=null,C=null,g=null,S=new It(0,0,0),L=0,z=!1,P=null,F=null,$=null,A=null,W=null,fe.set(0,0,e.canvas.width,e.canvas.height),je.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:xe,disable:_t,bindFramebuffer:Ot,drawBuffers:Ye,useProgram:Jt,setBlending:_e,setMaterial:Ve,setFlipSided:We,setCullFace:$e,setLineWidth:ot,setPolygonOffset:wt,setScissorTest:Lt,activeTexture:Gt,bindTexture:I,unbindTexture:Ii,compressedTexImage2D:yt,compressedTexImage3D:mi,texImage2D:v,texImage3D:G,pixelStorei:ae,getParameter:ue,updateUBOMapping:U,uniformBlockBinding:he,texStorage2D:Ti,texStorage3D:b,texSubImage2D:we,texSubImage3D:qt,compressedTexSubImage2D:lt,compressedTexSubImage3D:ft,scissor:Le,viewport:Ae,reset:Be}}function e0(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ie,c=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,M=new FinalizationRegistry(b=>_.delete(b)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,v){return m?new OffscreenCanvas(b,v):Cn("canvas")}function E(b,v,G){let ue=1,ae=Ti(b);if((ae.width>G||ae.height>G)&&(ue=G/Math.max(ae.width,ae.height)),ue<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let Le=Math.floor(ue*ae.width),Ae=Math.floor(ue*ae.height);u===void 0&&(u=p(Le,Ae));let U=v?p(Le,Ae):u;return U.width=Le,U.height=Ae,U.getContext("2d").drawImage(b,0,0,Le,Ae),ut("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Le+"x"+Ae+")."),U}else return"data"in b&&ut("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),b;return b}function T(b){return b.generateMipmaps}function y(b){e.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?e.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(b,v,G,ue,ae,Le=!1){if(b!==null){if(e[b]!==void 0)return e[b];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Ae;ue&&(Ae=t.get("EXT_texture_norm16"),Ae||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=v;if(v===e.RED&&(G===e.FLOAT&&(U=e.R32F),G===e.HALF_FLOAT&&(U=e.R16F),G===e.UNSIGNED_BYTE&&(U=e.R8),G===e.UNSIGNED_SHORT&&Ae&&(U=Ae.R16_EXT),G===e.SHORT&&Ae&&(U=Ae.R16_SNORM_EXT)),v===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(U=e.R8UI),G===e.UNSIGNED_SHORT&&(U=e.R16UI),G===e.UNSIGNED_INT&&(U=e.R32UI),G===e.BYTE&&(U=e.R8I),G===e.SHORT&&(U=e.R16I),G===e.INT&&(U=e.R32I)),v===e.RG&&(G===e.FLOAT&&(U=e.RG32F),G===e.HALF_FLOAT&&(U=e.RG16F),G===e.UNSIGNED_BYTE&&(U=e.RG8),G===e.UNSIGNED_SHORT&&Ae&&(U=Ae.RG16_EXT),G===e.SHORT&&Ae&&(U=Ae.RG16_SNORM_EXT)),v===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(U=e.RG8UI),G===e.UNSIGNED_SHORT&&(U=e.RG16UI),G===e.UNSIGNED_INT&&(U=e.RG32UI),G===e.BYTE&&(U=e.RG8I),G===e.SHORT&&(U=e.RG16I),G===e.INT&&(U=e.RG32I)),v===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(U=e.RGB8UI),G===e.UNSIGNED_SHORT&&(U=e.RGB16UI),G===e.UNSIGNED_INT&&(U=e.RGB32UI),G===e.BYTE&&(U=e.RGB8I),G===e.SHORT&&(U=e.RGB16I),G===e.INT&&(U=e.RGB32I)),v===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(U=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(U=e.RGBA16UI),G===e.UNSIGNED_INT&&(U=e.RGBA32UI),G===e.BYTE&&(U=e.RGBA8I),G===e.SHORT&&(U=e.RGBA16I),G===e.INT&&(U=e.RGBA32I)),v===e.RGB&&(G===e.UNSIGNED_SHORT&&Ae&&(U=Ae.RGB16_EXT),G===e.SHORT&&Ae&&(U=Ae.RGB16_SNORM_EXT),G===e.UNSIGNED_INT_5_9_9_9_REV&&(U=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(U=e.R11F_G11F_B10F)),v===e.RGBA){let he=Le?Rn:Ut.getTransfer(ae);G===e.FLOAT&&(U=e.RGBA32F),G===e.HALF_FLOAT&&(U=e.RGBA16F),G===e.UNSIGNED_BYTE&&(U=he===jt?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT&&Ae&&(U=Ae.RGBA16_EXT),G===e.SHORT&&Ae&&(U=Ae.RGBA16_SNORM_EXT),G===e.UNSIGNED_SHORT_4_4_4_4&&(U=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(U=e.RGB5_A1)}return(U===e.R16F||U===e.R32F||U===e.RG16F||U===e.RG32F||U===e.RGBA16F||U===e.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function g(b,v){let G;return b?v===null||v===oe||v===Ai?G=e.DEPTH24_STENCIL8:v===ze?G=e.DEPTH32F_STENCIL8:v===ke&&(G=e.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===oe||v===Ai?G=e.DEPTH_COMPONENT24:v===ze?G=e.DEPTH_COMPONENT32F:v===ke&&(G=e.DEPTH_COMPONENT16),G}function S(b,v){return T(b)===!0||b.isFramebufferTexture&&b.minFilter!==Si&&b.minFilter!==Pi?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function L(b){let v=new WeakRef(b);r.get(b).__ref=v,_.add(v),M.register(b,v,v)}function z(b){let v=r.get(b).__ref;v!==void 0&&(_.delete(v),M.unregister(v))}function P(b){$(b.target)}function F(b){A(b.target)}function $(b){b.removeEventListener("dispose",P),z(b),ie(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&d.delete(b)}function A(b){b.removeEventListener("dispose",F),z(b),Ee(b)}function W(){for(let b of _){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?A(v):$(v))}_.clear(),d.clear()}function ie(b){let v=r.get(b);if(v.__webglInit===void 0)return;let G=b.source,ue=f.get(G);if(ue){let ae=ue[v.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&V(b),Object.keys(ue).length===0&&f.delete(G)}r.remove(b)}function V(b){let v=r.get(b);e.deleteTexture(v.__webglTexture);let G=b.source,ue=f.get(G);delete ue[v.__cacheKey],s.memory.textures--}function Ee(b){let v=r.get(b);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=b.depthTexture;if(G&&G.renderTarget===b&&$(G),b.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(v.__webglFramebuffer[ae]))for(let Le=0;Le<v.__webglFramebuffer[ae].length;Le++)e.deleteFramebuffer(v.__webglFramebuffer[ae][Le]);else e.deleteFramebuffer(v.__webglFramebuffer[ae]);v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer[ae])}else{if(Array.isArray(v.__webglFramebuffer))for(let ae=0;ae<v.__webglFramebuffer.length;ae++)e.deleteFramebuffer(v.__webglFramebuffer[ae]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&e.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ae=0;ae<v.__webglColorRenderbuffer.length;ae++)v.__webglColorRenderbuffer[ae]&&e.deleteRenderbuffer(v.__webglColorRenderbuffer[ae]);v.__webglDepthRenderbuffer&&e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ue=b.textures;for(let ae=0,Le=ue.length;ae<Le;ae++){let Ae=r.get(ue[ae]);Ae.__webglTexture&&(e.deleteTexture(Ae.__webglTexture),s.memory.textures--),r.remove(ue[ae])}r.remove(b)}let K=0;function Z(){K=0}function pe(){return K}function Ke(b){K=b}function te(){let b=K;return b>=a.maxTextures&&ut("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+a.maxTextures),K+=1,b}function fe(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.mipmapsAutoUpdate),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function je(b,v){let G=r.get(b);if(b.isVideoTexture&&lt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&G.__version!==b.version){let ue=b.image;if(ue===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(G,b,v);return}}else b.isExternalTexture&&(G.__webglTexture=b.sourceTexture?b.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+v)}function it(b,v){let G=r.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&G.__version!==b.version){Ve(G,b,v);return}else b.isExternalTexture&&(G.__webglTexture=b.sourceTexture?b.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+v)}function st(b,v){let G=r.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&G.__version!==b.version){Ve(G,b,v);return}i.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+v)}function xe(b,v){let G=r.get(b);if(b.version>0&&G.__version!==b.version){We(G,b,v);return}i.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+v)}let _t={[fa]:e.REPEAT,[dr]:e.CLAMP_TO_EDGE,[pr]:e.MIRRORED_REPEAT},Ot={[Si]:e.NEAREST,[$r]:e.NEAREST_MIPMAP_NEAREST,[Ki]:e.NEAREST_MIPMAP_LINEAR,[Pi]:e.LINEAR,[Wa]:e.LINEAR_MIPMAP_NEAREST,[k]:e.LINEAR_MIPMAP_LINEAR},Ye={[lc]:e.NEVER,[Wo]:e.ALWAYS,[hc]:e.LESS,[ko]:e.LEQUAL,[cc]:e.EQUAL,[Vo]:e.GEQUAL,[uc]:e.GREATER,[dc]:e.NOTEQUAL};function Jt(b,v){if(v.type===ze&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Pi||v.magFilter===Wa||v.magFilter===Ki||v.magFilter===k||v.minFilter===Pi||v.minFilter===Wa||v.minFilter===Ki||v.minFilter===k)&&ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(b,e.TEXTURE_WRAP_S,_t[v.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,_t[v.wrapT]),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,_t[v.wrapR]),e.texParameteri(b,e.TEXTURE_MAG_FILTER,Ot[v.magFilter]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,Ot[v.minFilter]),v.compareFunction&&(e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,Ye[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Si||v.minFilter!==Ki&&v.minFilter!==k||v.type===ze&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||r.get(v).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");e.texParameterf(b,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,a.getMaxAnisotropy())),r.get(v).__currentAnisotropy=v.anisotropy}}}function ge(b,v){let G=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",P),L(v));let ue=v.source,ae=f.get(ue);ae===void 0&&(ae={},f.set(ue,ae));let Le=fe(v);if(Le!==b.__cacheKey){ae[Le]===void 0&&(ae[Le]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,G=!0),ae[Le].usedTimes++;let Ae=ae[b.__cacheKey];Ae!==void 0&&(ae[b.__cacheKey].usedTimes--,Ae.usedTimes===0&&V(v)),b.__cacheKey=Le,b.__webglTexture=ae[Le].texture}return G}function Se(b,v,G){return Math.floor(Math.floor(b/G)/v)}function _e(b,v,G,ue){let ae=b.updateRanges;if(ae.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,G,ue,v.data);else{ae.sort((Be,R)=>Be.start-R.start);let Le=0;for(let Be=1;Be<ae.length;Be++){let R=ae[Le],Y=ae[Be],ce=R.start+R.count,ve=Se(Y.start,v.width,4),Pe=Se(R.start,v.width,4);Y.start<=ce+1&&ve===Pe&&Se(Y.start+Y.count-1,v.width,4)===ve?R.count=Math.max(R.count,Y.start+Y.count-R.start):(++Le,ae[Le]=Y)}ae.length=Le+1;let Ae=i.getParameter(e.UNPACK_ROW_LENGTH),U=i.getParameter(e.UNPACK_SKIP_PIXELS),he=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,v.width);for(let Be=0,R=ae.length;Be<R;Be++){let Y=ae[Be],ce=Math.floor(Y.start/4),ve=Math.ceil(Y.count/4),Pe=ce%v.width,Re=Math.floor(ce/v.width),rt=ve;i.pixelStorei(e.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(e.UNPACK_SKIP_ROWS,Re),i.texSubImage2D(e.TEXTURE_2D,0,Pe,Re,rt,1,G,ue,v.data)}b.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,Ae),i.pixelStorei(e.UNPACK_SKIP_PIXELS,U),i.pixelStorei(e.UNPACK_SKIP_ROWS,he)}}function Ve(b,v,G){let ue=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ue=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ue=e.TEXTURE_3D);let ae=ge(b,v),Le=v.source;i.bindTexture(ue,b.__webglTexture,e.TEXTURE0+G);let Ae=r.get(Le);if(Le.version!==Ae.__version||ae===!0){if(i.activeTexture(e.TEXTURE0+G),!(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)){let de=Ut.getPrimaries(Ut.workingColorSpace),gt=v.colorSpace===Vr?null:Ut.getPrimaries(v.colorSpace),dt=v.colorSpace===Vr||de===gt?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}i.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment);let U=E(v.image,!1,a.maxTextureSize);U=ft(v,U);let he=n.convert(v.format,v.colorSpace),Be=n.convert(v.type),R=C(v.internalFormat,he,Be,v.normalized,v.colorSpace,v.isVideoTexture);Jt(ue,v);let Y,ce=v.mipmaps,ve=v.isVideoTexture!==!0,Pe=Ae.__version===void 0||ae===!0,Re=Le.dataReady,rt=S(v,U);if(v.isDepthTexture)R=g(v.format===Ni,v.type),Pe&&(ve?i.texStorage2D(e.TEXTURE_2D,1,R,U.width,U.height):i.texImage2D(e.TEXTURE_2D,0,R,U.width,U.height,0,he,Be,null));else if(v.isDataTexture)if(ce.length>0){ve&&Pe&&i.texStorage2D(e.TEXTURE_2D,rt,R,ce[0].width,ce[0].height);for(let de=0,gt=ce.length;de<gt;de++)Y=ce[de],ve?Re&&i.texSubImage2D(e.TEXTURE_2D,de,0,0,Y.width,Y.height,he,Be,Y.data):i.texImage2D(e.TEXTURE_2D,de,R,Y.width,Y.height,0,he,Be,Y.data);v.generateMipmaps=!1}else ve?(Pe&&i.texStorage2D(e.TEXTURE_2D,rt,R,U.width,U.height),Re&&_e(v,U,he,Be)):i.texImage2D(e.TEXTURE_2D,0,R,U.width,U.height,0,he,Be,U.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ve&&Pe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,rt,R,ce[0].width,ce[0].height,U.depth);for(let de=0,gt=ce.length;de<gt;de++)if(Y=ce[de],v.format!==ji)if(he!==null)if(ve){if(Re)if(v.layerUpdates.size>0){let dt=$l(Y.width,Y.height,v.format,v.type);for(let Dt of v.layerUpdates){let Xe=Y.data.subarray(Dt*dt/Y.data.BYTES_PER_ELEMENT,(Dt+1)*dt/Y.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,Dt,Y.width,Y.height,1,he,Xe)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,Y.width,Y.height,U.depth,he,Y.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,de,R,Y.width,Y.height,U.depth,0,Y.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Re&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,Y.width,Y.height,U.depth,he,Be,Y.data):i.texImage3D(e.TEXTURE_2D_ARRAY,de,R,Y.width,Y.height,U.depth,0,he,Be,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ve&&Pe&&i.texStorage2D(e.TEXTURE_2D,rt,R,ce[0].width,ce[0].height);for(let de=0,gt=ce.length;de<gt;de++)Y=ce[de],v.format!==ji?he!==null?ve?Re&&i.compressedTexSubImage2D(e.TEXTURE_2D,de,0,0,Y.width,Y.height,he,Y.data):i.compressedTexImage2D(e.TEXTURE_2D,de,R,Y.width,Y.height,0,Y.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Re&&i.texSubImage2D(e.TEXTURE_2D,de,0,0,Y.width,Y.height,he,Be,Y.data):i.texImage2D(e.TEXTURE_2D,de,R,Y.width,Y.height,0,he,Be,Y.data)}else if(v.isDataArrayTexture)if(ve){if(Pe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,rt,R,U.width,U.height,U.depth),Re)if(v.layerUpdates.size>0){let de=$l(U.width,U.height,v.format,v.type);for(let gt of v.layerUpdates){let dt=U.data.subarray(gt*de/U.data.BYTES_PER_ELEMENT,(gt+1)*de/U.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,gt,U.width,U.height,1,he,Be,dt)}v.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,he,Be,U.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,R,U.width,U.height,U.depth,0,he,Be,U.data);else if(v.isData3DTexture)ve?(Pe&&i.texStorage3D(e.TEXTURE_3D,rt,R,U.width,U.height,U.depth),Re&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,he,Be,U.data)):i.texImage3D(e.TEXTURE_3D,0,R,U.width,U.height,U.depth,0,he,Be,U.data);else if(v.isFramebufferTexture){if(Pe)if(ve)i.texStorage2D(e.TEXTURE_2D,rt,R,U.width,U.height);else{let de=U.width,gt=U.height;for(let dt=0;dt<rt;dt++)i.texImage2D(e.TEXTURE_2D,dt,R,de,gt,0,he,Be,null),de>>=1,gt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in e){let de=e.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),U.parentNode!==de){de.appendChild(U),d.add(v),de.onpaint=gt=>{let dt=gt.changedElements;for(let Dt of d)dt.includes(Dt.image)&&(Dt.needsUpdate=!0)},de.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,U);else{let gt=e.RGBA,dt=e.RGBA,Dt=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,gt,dt,Dt,U)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ve&&Pe){let de=Ti(ce[0]);i.texStorage2D(e.TEXTURE_2D,rt,R,de.width,de.height)}for(let de=0,gt=ce.length;de<gt;de++)Y=ce[de],ve?Re&&i.texSubImage2D(e.TEXTURE_2D,de,0,0,he,Be,Y):i.texImage2D(e.TEXTURE_2D,de,R,he,Be,Y);v.generateMipmaps=!1}else if(ve){if(Pe){let de=Ti(U);i.texStorage2D(e.TEXTURE_2D,rt,R,de.width,de.height)}Re&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,he,Be,U)}else i.texImage2D(e.TEXTURE_2D,0,R,he,Be,U);T(v)&&v.mipmapsAutoUpdate===!0&&y(ue),Ae.__version=Le.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function We(b,v,G){if(v.image.length!==6)return;let ue=ge(b,v),ae=v.source;i.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+G);let Le=r.get(ae);if(ae.version!==Le.__version||ue===!0){i.activeTexture(e.TEXTURE0+G);let Ae=Ut.getPrimaries(Ut.workingColorSpace),U=v.colorSpace===Vr?null:Ut.getPrimaries(v.colorSpace),he=v.colorSpace===Vr||Ae===U?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Be=v.isCompressedTexture||v.image[0].isCompressedTexture,R=v.image[0]&&v.image[0].isDataTexture,Y=[];for(let Xe=0;Xe<6;Xe++)!Be&&!R?Y[Xe]=E(v.image[Xe],!0,a.maxCubemapSize):Y[Xe]=R?v.image[Xe].image:v.image[Xe],Y[Xe]=ft(v,Y[Xe]);let ce=Y[0],ve=n.convert(v.format,v.colorSpace),Pe=n.convert(v.type),Re=C(v.internalFormat,ve,Pe,v.normalized,v.colorSpace),rt=v.isVideoTexture!==!0,de=Le.__version===void 0||ue===!0,gt=ae.dataReady,dt=S(v,ce);Jt(e.TEXTURE_CUBE_MAP,v);let Dt;if(v.isDepthTexture){if(Re=g(v.format===Ni,v.type),de)if(rt)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Re,ce.width,ce.height);else for(let Xe=0;Xe<6;Xe++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Re,ce.width,ce.height,0,ve,Pe,null)}else if(Be){rt&&de&&i.texStorage2D(e.TEXTURE_CUBE_MAP,dt,Re,ce.width,ce.height);for(let Xe=0;Xe<6;Xe++){Dt=Y[Xe].mipmaps;for(let ni=0;ni<Dt.length;ni++){let si=Dt[ni];v.format!==ji?ve!==null?rt?gt&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,ni,0,0,si.width,si.height,ve,si.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,ni,Re,si.width,si.height,0,si.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?gt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,ni,0,0,si.width,si.height,ve,Pe,si.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,ni,Re,si.width,si.height,0,ve,Pe,si.data)}}}else{if(Dt=v.mipmaps,rt&&de){Dt.length>0&&dt++;let Xe=Ti(Y[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,dt,Re,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(R){rt?gt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Y[Xe].width,Y[Xe].height,ve,Pe,Y[Xe].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Re,Y[Xe].width,Y[Xe].height,0,ve,Pe,Y[Xe].data);for(let ni=0;ni<Dt.length;ni++){let si=Dt[ni].image[Xe].image;rt?gt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,ni+1,0,0,si.width,si.height,ve,Pe,si.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,ni+1,Re,si.width,si.height,0,ve,Pe,si.data)}}else{rt?gt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,ve,Pe,Y[Xe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Re,ve,Pe,Y[Xe]);for(let ni=0;ni<Dt.length;ni++){let si=Dt[ni];rt?gt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,ni+1,0,0,ve,Pe,si.image[Xe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,ni+1,Re,ve,Pe,si.image[Xe])}}}T(v)&&v.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),Le.__version=ae.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function $e(b,v,G,ue,ae,Le){let Ae=n.convert(G.format,G.colorSpace),U=n.convert(G.type),he=C(G.internalFormat,Ae,U,G.normalized,G.colorSpace),Be=r.get(v),R=r.get(G);if(R.__renderTarget=v,!Be.__hasExternalTextures){let Y=Math.max(1,v.width>>Le),ce=Math.max(1,v.height>>Le);ae===e.TEXTURE_3D||ae===e.TEXTURE_2D_ARRAY?i.texImage3D(ae,Le,he,Y,ce,v.depth,0,Ae,U,null):i.texImage2D(ae,Le,he,Y,ce,0,Ae,U,null)}i.bindFramebuffer(e.FRAMEBUFFER,b),qt(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,ae,R.__webglTexture,0,we(v)):(ae===e.TEXTURE_2D||ae>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ue,ae,R.__webglTexture,Le),i.bindFramebuffer(e.FRAMEBUFFER,null)}function ot(b,v,G){if(e.bindRenderbuffer(e.RENDERBUFFER,b),v.depthBuffer){let ue=v.depthTexture,ae=ue&&ue.isDepthTexture?ue.type:null,Le=g(v.stencilBuffer,ae),Ae=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;qt(v)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(v),Le,v.width,v.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(v),Le,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,Le,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ae,e.RENDERBUFFER,b)}else{let ue=v.textures;for(let ae=0;ae<ue.length;ae++){let Le=ue[ae],Ae=n.convert(Le.format,Le.colorSpace),U=n.convert(Le.type),he=C(Le.internalFormat,Ae,U,Le.normalized,Le.colorSpace);qt(v)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(v),he,v.width,v.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(v),he,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,he,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function wt(b,v,G){let ue=v.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=r.get(v.depthTexture);ae.__renderTarget=v;let Le=ue?v.depthTexture.image[0]:v.depthTexture.image;(!ae.__webglTexture||Le.width!==v.width||Le.height!==v.height)&&(Le.width=v.width,Le.height=v.height,v.depthTexture.needsUpdate=!0),ue?xe(v.depthTexture,0):je(v.depthTexture,0);let Ae=ae.__webglTexture,U=we(v),he=ue?e.TEXTURE_CUBE_MAP_POSITIVE_X+G:e.TEXTURE_2D,Be=v.depthTexture.format===Ni?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(v.depthTexture.format===_i)qt(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Be,he,Ae,0,U):e.framebufferTexture2D(e.FRAMEBUFFER,Be,he,Ae,0);else if(v.depthTexture.format===Ni)qt(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Be,he,Ae,0,U):e.framebufferTexture2D(e.FRAMEBUFFER,Be,he,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(b){let v=r.get(b),G=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let ue=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ue){let ae=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ue.removeEventListener("dispose",ae)};ue.addEventListener("dispose",ae),v.__depthDisposeCallback=ae}v.__boundDepthTexture=ue}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let ue=0;ue<6;ue++)wt(v.__webglFramebuffer[ue],b,ue);else b.texture.mipmaps.length>0?wt(v.__webglFramebuffer[0],b,0):wt(v.__webglFramebuffer,b,0);else if(G){v.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(i.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[ue]),v.__webglDepthbuffer[ue]===void 0)v.__webglDepthbuffer[ue]=e.createRenderbuffer(),ot(v.__webglDepthbuffer[ue],b,!1);else{let ae=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Le=v.__webglDepthbuffer[ue];e.bindRenderbuffer(e.RENDERBUFFER,Le),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,Le)}}else if(b.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),ot(v.__webglDepthbuffer,b,!1);else{let ue=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,ae)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Gt(b,v,G){let ue=r.get(b);v!==void 0&&$e(ue.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&Lt(b)}function I(b){let v=b.texture,G=r.get(b),ue=r.get(v);b.addEventListener("dispose",F),L(b);let ae=b.textures,Le=b.isWebGLCubeRenderTarget===!0,Ae=ae.length>1;if(Ae||(ue.__webglTexture===void 0&&(ue.__webglTexture=e.createTexture()),ue.__version=v.version,s.memory.textures++),Le){G.__webglFramebuffer=[];for(let U=0;U<6;U++)if(v.mipmaps.length>0){G.__webglFramebuffer[U]=[];for(let he=0;he<v.mipmaps.length;he++)G.__webglFramebuffer[U][he]=e.createFramebuffer()}else G.__webglFramebuffer[U]=e.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let U=0;U<v.mipmaps.length;U++)G.__webglFramebuffer[U]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(Ae)for(let U=0,he=ae.length;U<he;U++){let Be=r.get(ae[U]);Be.__webglTexture===void 0&&(Be.__webglTexture=e.createTexture(),s.memory.textures++)}if(b.samples>0&&qt(b)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let U=0;U<ae.length;U++){let he=ae[U];G.__webglColorRenderbuffer[U]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[U]);let Be=n.convert(he.format,he.colorSpace),R=n.convert(he.type),Y=C(he.internalFormat,Be,R,he.normalized,he.colorSpace,b.isXRRenderTarget===!0),ce=we(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,ce,Y,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.RENDERBUFFER,G.__webglColorRenderbuffer[U])}e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),ot(G.__webglDepthRenderbuffer,b,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Le){i.bindTexture(e.TEXTURE_CUBE_MAP,ue.__webglTexture),Jt(e.TEXTURE_CUBE_MAP,v);for(let U=0;U<6;U++)if(v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)$e(G.__webglFramebuffer[U][he],b,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+U,he);else $e(G.__webglFramebuffer[U],b,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);T(v)?y(e.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),i.unbindTexture()}else if(Ae){for(let U=0,he=ae.length;U<he;U++){let Be=ae[U],R=r.get(Be),Y=e.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Y=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(Y,R.__webglTexture),Jt(Y,Be),$e(G.__webglFramebuffer,b,Be,e.COLOR_ATTACHMENT0+U,Y,0),T(Be)&&y(Y)}i.unbindTexture()}else{let U=e.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(U=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(U,ue.__webglTexture),Jt(U,v),v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)$e(G.__webglFramebuffer[he],b,v,e.COLOR_ATTACHMENT0,U,he);else $e(G.__webglFramebuffer,b,v,e.COLOR_ATTACHMENT0,U,0);T(v)?y(U):v.mipmaps.length>0&&e.texParameteri(U,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),i.unbindTexture()}b.depthBuffer&&Lt(b)}function Ii(b){let v=b.textures;for(let G=0,ue=v.length;G<ue;G++){let ae=v[G];if(T(ae)&&ae.mipmapsAutoUpdate===!0){let Le=w(b),Ae=r.get(ae).__webglTexture;i.bindTexture(Le,Ae),y(Le),i.unbindTexture()}}}let yt=[];function mi(b){if(b.samples>0){if(qt(b)===!1){let v=b.textures,G=b.width,ue=b.height,ae=e.COLOR_BUFFER_BIT,Le=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ae=r.get(b),U=v.length>1;if(U)for(let he=0;he<v.length;he++)i.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let he=0;he<v.length;he++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ae|=e.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ae|=e.STENCIL_BUFFER_BIT)),U){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ae.__webglColorRenderbuffer[he]);let Be=r.get(v[he]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Be,0)}e.blitFramebuffer(0,0,G,ue,0,0,G,ue,ae,e.NEAREST),l===!0&&(yt.length=0,yt.push(e.COLOR_ATTACHMENT0+he),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&yt.push(Le),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,yt))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),U)for(let he=0;he<v.length;he++){i.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.RENDERBUFFER,Ae.__webglColorRenderbuffer[he]);let Be=r.get(v[he]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.TEXTURE_2D,Be,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let v=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function we(b){return Math.min(a.maxSamples,b.samples)}function qt(b){let v=r.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function lt(b){let v=s.render.frame;c.get(b)!==v&&(c.set(b,v),b.update())}function ft(b,v){let G=b.colorSpace,ue=b.format,ae=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||G!==An&&G!==Vr&&(Ut.getTransfer(G)===jt?(ue!==ji||ae!==ne)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",G)),v}function Ti(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(h.width=b.naturalWidth||b.width,h.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(h.width=b.displayWidth,h.height=b.displayHeight):(h.width=b.width,h.height=b.height),h}this.allocateTextureUnit=te,this.resetTextureUnits=Z,this.getTextureUnits=pe,this.setTextureUnits=Ke,this.setTexture2D=je,this.setTexture2DArray=it,this.setTexture3D=st,this.setTextureCube=xe,this.rebindTextures=Gt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Ii,this.updateMultisampleRenderTarget=mi,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=qt,this.dispose=W}function t0(e,t){function i(r,a=Vr){let n,s=Ut.getTransfer(a);if(r===ne)return e.UNSIGNED_BYTE;if(r===Et)return e.UNSIGNED_SHORT_4_4_4_4;if(r===ai)return e.UNSIGNED_SHORT_5_5_5_1;if(r===ti)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Zi)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Q)return e.BYTE;if(r===me)return e.SHORT;if(r===ke)return e.UNSIGNED_SHORT;if(r===ht)return e.INT;if(r===oe)return e.UNSIGNED_INT;if(r===ze)return e.FLOAT;if(r===et)return e.HALF_FLOAT;if(r===Qi)return e.ALPHA;if(r===fr)return e.RGB;if(r===ji)return e.RGBA;if(r===_i)return e.DEPTH_COMPONENT;if(r===Ni)return e.DEPTH_STENCIL;if(r===Xa)return e.RED;if(r===cs)return e.RED_INTEGER;if(r===ea)return e.RG;if(r===us)return e.RG_INTEGER;if(r===ds)return e.RGBA_INTEGER;if(r===Mn||r===yn||r===Sn||r===En)if(s===jt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Mn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===yn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Sn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===En)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Mn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===yn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Sn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===En)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ps||r===fs||r===ms||r===gs)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===ps)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fs)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ms)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===gs)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===vs||r===_s||r===xs||r===Ms||r===ys||r===bn||r===Ss)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===vs||r===_s)return s===jt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===xs)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Ms)return n.COMPRESSED_R11_EAC;if(r===ys)return n.COMPRESSED_SIGNED_R11_EAC;if(r===bn)return n.COMPRESSED_RG11_EAC;if(r===Ss)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Es||r===bs||r===Ts||r===ws||r===As||r===Rs||r===Cs||r===Ls||r===Ps||r===Ns||r===Is||r===Us||r===Ds||r===Os)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Es)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===bs)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ts)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ws)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===As)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Rs)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Cs)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ls)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ps)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ns)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Is)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Us)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ds)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Os)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Fs||r===Bs||r===zs)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Fs)return s===jt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Bs)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===zs)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Gs||r===Hs||r===Tn||r===ks)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Gs)return n.COMPRESSED_RED_RGTC1_EXT;if(r===Hs)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Tn)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ks)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ai?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var i0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r0=`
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

}`,a0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kr({vertexShader:i0,fragmentShader:r0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tr(new Ao(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},n0=class extends ta{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,f=null,_=typeof XRWebGLBinding<"u",M=new a0,m={},p=t.getContextAttributes(),E=null,T=null,y=[],w=[],C=new Ie,g=null,S=null,L=new xr;L.viewport=new fi;let z=new xr;z.viewport=new fi;let P=[L,z],F=new od,$=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let fe=y[te];return fe===void 0&&(fe=new ro,y[te]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(te){let fe=y[te];return fe===void 0&&(fe=new ro,y[te]=fe),fe.getGripSpace()},this.getHand=function(te){let fe=y[te];return fe===void 0&&(fe=new ro,y[te]=fe),fe.getHandSpace()};function W(te){let fe=w.indexOf(te.inputSource);if(fe===-1)return;let je=y[fe];je!==void 0&&(je.update(te.inputSource,te.frame,l||n),je.dispatchEvent({type:te.type,data:te.inputSource}))}function ie(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",ie),r.removeEventListener("inputsourceschange",V);for(let te=0;te<y.length;te++){let fe=w[te];fe!==null&&(w[te]=null,y[te].disconnect(fe))}$=null,A=null,M.reset();for(let te in m)delete m[te];if(e.setRenderTarget(E),u=null,d=null,c=null,r=null,T=null,Ke.stop(),i.isPresenting=!1,e.setPixelRatio(g),e.setSize(C.width,C.height,!1),S!==null){let te=S.camera;te.fov=S.fov,te.zoom=S.zoom,te.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){a=te,i.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){s=te,i.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return c===null&&_&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",ie),r.addEventListener("inputsourceschange",V),p.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,je=null,it=null;p.depth&&(it=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=p.stencil?Ni:_i,je=p.stencil?Ai:oe);let st={colorFormat:t.RGBA8,depthFormat:it,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(st),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new Er(d.textureWidth,d.textureHeight,{format:ji,type:ne,depthTexture:new La(d.textureWidth,d.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new Er(u.framebufferWidth,u.framebufferHeight,{format:ji,type:ne,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),Ke.setContext(r),Ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function V(te){for(let fe=0;fe<te.removed.length;fe++){let je=te.removed[fe],it=w.indexOf(je);it>=0&&(w[it]=null,y[it].disconnect(je))}for(let fe=0;fe<te.added.length;fe++){let je=te.added[fe],it=w.indexOf(je);if(it===-1){for(let xe=0;xe<y.length;xe++)if(xe>=w.length){w.push(je),it=xe;break}else if(w[xe]===null){w[xe]=je,it=xe;break}if(it===-1)break}let st=y[it];st&&st.connect(je)}}function Ee(te,fe){fe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(fe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let fe=te.near,je=te.far;M.texture!==null&&(M.depthNear>0&&(fe=M.depthNear),M.depthFar>0&&(je=M.depthFar)),F.near=z.near=L.near=fe,F.far=z.far=L.far=je,($!==F.near||A!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),$=F.near,A=F.far),F.layers.mask=te.layers.mask|6,L.layers.mask=F.layers.mask&-5,z.layers.mask=F.layers.mask&-3;let it=te.parent,st=F.cameras;Ee(F,it);for(let xe=0;xe<st.length;xe++)Ee(st[xe],it);F.projectionMatrix.copy(L.projectionMatrix),F.projectionMatrixInverse.copy(L.projectionMatrixInverse),S===null&&te.isPerspectiveCamera&&(S={camera:te,fov:te.fov,zoom:te.zoom}),K(te,F,it)};function K(te,fe,je){je===null?te.matrix.copy(fe.matrixWorld):(te.matrix.copy(je.matrixWorld),te.matrix.invert(),te.matrix.multiply(fe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Ys*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(te){o=te,d!==null&&(d.fixedFoveation=te),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=te)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(F)},this.getCameraTexture=function(te){return m[te]};let Z=null;function pe(te,fe){if(h=fe.getViewerPose(l||n),f=fe,h!==null){let je=h.views;u!==null&&(e.setRenderTargetFramebuffer(T,u.framebuffer),e.setRenderTarget(T));let it=!1;je.length!==F.cameras.length&&(F.cameras.length=0,it=!0);for(let xe=0;xe<je.length;xe++){let _t=je[xe],Ot=null;if(u!==null)Ot=u.getViewport(_t);else{let Jt=c.getViewSubImage(d,_t);Ot=Jt.viewport,xe===0&&(e.setRenderTargetTextures(T,Jt.colorTexture,Jt.depthStencilTexture),e.setRenderTarget(T))}let Ye=P[xe];Ye===void 0&&(Ye=new xr,Ye.layers.enable(xe),Ye.viewport=new fi,P[xe]=Ye),Ye.matrix.fromArray(_t.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(_t.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),xe===0&&(F.matrix.copy(Ye.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),it===!0&&F.cameras.push(Ye)}let st=r.enabledFeatures;if(st&&st.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){c=i.getBinding();let xe=c.getDepthInformation(je[0]);xe&&xe.isValid&&xe.texture&&M.init(xe,r.renderState)}if(st&&st.includes("camera-access")&&_){e.state.unbindTexture(),c=i.getBinding();for(let xe=0;xe<je.length;xe++){let _t=je[xe].camera;if(_t){let Ot=m[_t];Ot||(Ot=new Sl,m[_t]=Ot);let Ye=c.getCameraImage(_t);Ot.sourceTexture=Ye}}}}for(let je=0;je<y.length;je++){let it=w[je],st=y[je];it!==null&&st!==void 0&&st.update(it,fe,l||n)}Z&&Z(te,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),f=null}let Ke=new eh;Ke.setAnimationLoop(pe),this.setAnimationLoop=function(te){Z=te},this.dispose=function(){}}},s0=new ii,Nh=new vt;Nh.set(-1,0,0,0,1,0,0,0,1);function o0(e,t){function i(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function r(m,p){p.color.getRGB(m.fogColor.value,Hl(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function a(m,p,E,T,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?n(m,p):p.isMeshLambertMaterial?(n(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(n(m,p),d(m,p)):p.isMeshPhongMaterial?(n(m,p),c(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(n(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(n(m,p),_(m,p)):p.isMeshDepthMaterial?n(m,p):p.isMeshDistanceMaterial?(n(m,p),M(m,p)):p.isMeshNormalMaterial?n(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,E,T):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,i(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,i(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,i(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,i(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,i(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),T=E.envMap,y=E.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(s0.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Nh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,i(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,i(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=T*.5,p.map&&(m.map.value=p.map,i(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,i(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,i(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,i(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,i(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,i(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,i(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,i(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,i(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,i(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,i(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,i(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,i(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,i(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,i(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,i(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function l0(e,t,i,r){let a={},n={};function s(E,T){let y=T.program;r.uniformBlockBinding(E,y,a[E.id])}function o(E,T){let y=a[E.id];y===void 0&&(_(E),y=l(E),a[E.id]=y,E.addEventListener("dispose",m));let w=T.program;r.updateUBOMapping(E,w);let C=t.render.frame;n[E.id]!==C&&(h(E),n[E.id]=C)}function l(E){let T=e.createBuffer(),y=E.__size,w=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,y,w),e.bindBuffer(e.UNIFORM_BUFFER,null),T}function h(E){let T=a[E.id],y=E.uniforms,w=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let C=0,g=y.length;C<g;C++){let S=y[C];if(Array.isArray(S))for(let L=0,z=S.length;L<z;L++)c(S[L],C,L,w);else c(S,C,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(E,T,y,w){if(u(E,T,y,w)===!0){let C=E.__offset,g=E.value;if(Array.isArray(g)){let S=0;for(let L=0;L<g.length;L++){let z=g[L],P=M(z,!0);d(z,E.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,C,E.__data)}}function d(E,T,y){typeof E=="number"||typeof E=="boolean"?T[y]=E:E.isMatrix3?(T[y]=E.elements[0],T[y+1]=E.elements[1],T[y+2]=E.elements[2],T[y+3]=0,T[y+4]=E.elements[3],T[y+5]=E.elements[4],T[y+6]=E.elements[5],T[y+7]=0,T[y+8]=E.elements[6],T[y+9]=E.elements[7],T[y+10]=E.elements[8],T[y+11]=0):ArrayBuffer.isView(E)?T.set(E.subarray(0,T.length-y),y):E.toArray(T,y)}function u(E,T,y,w){let C=E.value,g=T+"_"+y;if(Array.isArray(C)){w[g]===void 0&&(w[g]=[]);let S=w[g],L=!1;for(let z=0;z<C.length;z++)f(C[z],S,z)===!0&&(L=!0);return L}return f(C,w,g)}function f(E,T,y){if(T[y]===void 0)return typeof E=="number"||typeof E=="boolean"?T[y]=E:ArrayBuffer.isView(E)?T[y]=E.slice():T[y]=E.clone(),!0;{let w=T[y];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return T[y]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(w.equals(E)===!1)return w.copy(E),!0}}return!1}function _(E){let T=E.uniforms,y=0,w=16;for(let g=0,S=T.length;g<S;g++){let L=Array.isArray(T[g])?T[g]:[T[g]];for(let z=0,P=L.length;z<P;z++){let F=L[z],$=Array.isArray(F.value)?F.value:[F.value],A=Array.isArray(T[g])||Array.isArray(F.value),W=y;for(let V=0,Ee=$.length;V<Ee;V++){let K=$[V],Z=M(K,A),pe=y%w,Ke=pe%Z.boundary,te=pe+Ke;y+=Ke,te!==0&&w-te<Z.storage&&(y+=w-te),V===0&&(W=y),y+=Z.storage}let ie=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new ie((y-W)/Float32Array.BYTES_PER_ELEMENT),F.__offset=W}}let C=y%w;return C>0&&(y+=w-C),E.__size=y,E.__cache={},this}function M(E,T){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=16,y.storage=48):E.isMatrix4?(y.boundary=16,y.storage=64):E.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(y.boundary=16,y.storage=E.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",E),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(E){let T=E.target;T.removeEventListener("dispose",m),e.deleteBuffer(a[T.id]),delete a[T.id],delete n[T.id]}function p(){for(let E in a)e.deleteBuffer(a[E]);a={},n={}}return{bind:s,update:o,dispose:p}}var h0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Lr=null;function c0(){return Lr===null&&(Lr=new ml(h0,16,16,ea,et),Lr.name="DFG_LUT",Lr.minFilter=Pi,Lr.magFilter=Pi,Lr.wrapS=dr,Lr.wrapT=dr,Lr.generateMipmaps=!1,Lr.needsUpdate=!0),Lr}var u0=class{constructor(e={}){let{canvas:t=vc(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ne}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=n;let _=u,M=new Set([ds,us,cs]),m=new Set([ne,oe,ke,Ai,Et,ai]),p=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},y=null,w=null,C=[],g=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=be,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,z=!1,P=null,F=null,$=null,A=null;this._outputColorSpace=$i;let W=0,ie=0,V=null,Ee=-1,K=null,Z=new fi,pe=new fi,Ke=null,te=new It(0),fe=0,je=t.width,it=t.height,st=1,xe=null,_t=null,Ot=new fi(0,0,je,it),Ye=new fi(0,0,je,it),Jt=!1,ge=new an,Se=new Kc,_e=!1,Ve=!1,We=new ii,$e=new D,ot=new fi,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Gt(){return V===null?st:1}let I=i;function Ii(x,N){return t.getContext(x,N)}let yt,mi,we,qt,lt,ft,Ti,b,v,G,ue,ae,Le,Ae,U,he,Be,R,Y,ce,ve,Pe,Re;try{let x={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",gt,!1),t.addEventListener("webglcontextrestored",dt,!1),t.addEventListener("webglcontextcreationerror",Dt,!1),I===null){let N="webgl2";if(I=Ii(N,x),I===null)throw Ii(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(x){throw t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",Dt,!1),pt("WebGLRenderer: "+x.message),x}function rt(){yt=new fm(I),yt.init(),ve=new t0(I,yt),mi=new rm(I,yt,e,ve),we=new $g(I,yt),mi.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),F=I.createFramebuffer(),$=I.createFramebuffer(),A=I.createFramebuffer(),qt=new vm(I),lt=new zg,ft=new e0(I,yt,we,lt,mi,ve,qt),Ti=new pm(L),b=new _d(I),Pe=new tm(I,b),v=new mm(I,b,qt,Pe),G=new xm(I,v,b,Pe,qt),R=new _m(I,mi,ft),U=new am(lt),ue=new Bg(L,Ti,yt,mi,Pe,U),ae=new o0(L,lt),Le=new Hg,Ae=new qg(yt),Be=new em(L,Ti,we,G,f,o),he=new Qg(L,G,mi),Re=new l0(I,qt,mi,we),Y=new im(I,yt,qt),ce=new gm(I,yt,qt),qt.programs=ue.programs,L.capabilities=mi,L.extensions=yt,L.properties=lt,L.renderLists=Le,L.shadowMap=he,L.state=we,L.info=qt}_!==ne&&(S=new ym(_,t.width,t.height,s,r,a));let de=new n0(L,I);this.xr=de,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let x=yt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=yt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(x){x!==void 0&&(st=x,this.setSize(je,it,!1))},this.getSize=function(x){return x.set(je,it)},this.setSize=function(x,N,j=!0){if(de.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}je=x,it=N,t.width=Math.floor(x*st),t.height=Math.floor(N*st),j===!0&&(t.style.width=x+"px",t.style.height=N+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,x,N)},this.getDrawingBufferSize=function(x){return x.set(je*st,it*st).floor()},this.setDrawingBufferSize=function(x,N,j){je=x,it=N,st=j,t.width=Math.floor(x*j),t.height=Math.floor(N*j),this.setViewport(0,0,x,N)},this.setEffects=function(x){if(_===ne){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let N=0;N<x.length;N++)if(x[N].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(Z)},this.getViewport=function(x){return x.copy(Ot)},this.setViewport=function(x,N,j,H){x.isVector4?Ot.set(x.x,x.y,x.z,x.w):Ot.set(x,N,j,H),we.viewport(Z.copy(Ot).multiplyScalar(Gt()).round())},this.getScissor=function(x){return x.copy(Ye)},this.setScissor=function(x,N,j,H){x.isVector4?Ye.set(x.x,x.y,x.z,x.w):Ye.set(x,N,j,H),we.scissor(pe.copy(Ye).multiplyScalar(Gt()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(x){we.setScissorTest(Jt=x)},this.setOpaqueSort=function(x){xe=x},this.setTransparentSort=function(x){_t=x},this.getClearColor=function(x){return x.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(x=!0,N=!0,j=!0){let H=0;if(x){let B=!1;if(V!==null){let Me=V.texture.format;B=M.has(Me)}if(B){let Me=V.texture.type,Ne=m.has(Me),Ce=Be.getClearColor(),He=Be.getClearAlpha(),at=Ce.r,At=Ce.g,Bt=Ce.b;Ne?(p[0]=at,p[1]=At,p[2]=Bt,p[3]=He,I.clearBufferuiv(I.COLOR,0,p)):(E[0]=at,E[1]=At,E[2]=Bt,E[3]=He,I.clearBufferiv(I.COLOR,0,E))}else H|=I.COLOR_BUFFER_BIT}N&&(H|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),P=x},this.dispose=function(){t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",Dt,!1),Be.dispose(),Le.dispose(),Ae.dispose(),ft.dispose(),lt.dispose(),Ti.dispose(),G.dispose(),v.dispose(),Pe.dispose(),Re.dispose(),ue.dispose(),de.dispose(),de.removeEventListener("sessionstart",Uh),de.removeEventListener("sessionend",Dh),ca.stop()};function gt(x){x.preventDefault(),qo("WebGLRenderer: Context Lost."),z=!0}function dt(){qo("WebGLRenderer: Context Restored."),z=!1;let x=qt.autoReset,N=he.enabled,j=he.autoUpdate,H=he.needsUpdate,B=he.type;rt(),qt.autoReset=x,he.enabled=N,he.autoUpdate=j,he.needsUpdate=H,he.type=B}function Dt(x){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Xe(x){let N=x.target;N.removeEventListener("dispose",Xe),ni(N)}function ni(x){si(x),lt.remove(x)}function si(x){let N=lt.get(x).programs;N!==void 0&&(N.forEach(function(j){ue.releaseProgram(j)}),x.isShaderMaterial&&ue.releaseShaderCache(x))}this.renderBufferDirect=function(x,N,j,H,B,Me){N===null&&(N=wt);let Ne=B.isMesh&&B.matrixWorld.determinantAffine()<0,Ce=m0(x,N,j,H,B);we.setMaterial(H,Ne);let He=j.index,at=1;if(H.wireframe===!0){if(He=v.getWireframeAttribute(j),He===void 0)return;at=2}let At=j.drawRange,Bt=j.attributes.position,qe=At.start*at,Wt=(At.start+At.count)*at;Me!==null&&(qe=Math.max(qe,Me.start*at),Wt=Math.min(Wt,(Me.start+Me.count)*at)),He!==null?(qe=Math.max(qe,0),Wt=Math.min(Wt,He.count)):Bt!=null&&(qe=Math.max(qe,0),Wt=Math.min(Wt,Bt.count));let Mi=Wt-qe;if(Mi<0||Mi===1/0)return;Pe.setup(B,H,Ce,j,He);let Kt,Qt=Y;if(He!==null&&(Kt=b.get(He),Qt=ce,Qt.setIndex(Kt)),B.isMesh)H.wireframe===!0?(we.setLineWidth(H.wireframeLinewidth*Gt()),Qt.setMode(I.LINES)):Qt.setMode(I.TRIANGLES);else if(B.isLine){let di=H.linewidth;di===void 0&&(di=1),we.setLineWidth(di*Gt()),B.isLineSegments?Qt.setMode(I.LINES):B.isLineLoop?Qt.setMode(I.LINE_LOOP):Qt.setMode(I.LINE_STRIP)}else B.isPoints?Qt.setMode(I.POINTS):B.isSprite&&Qt.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let di=B._multiDrawStarts,Ze=B._multiDrawCounts,Vi=B._multiDrawCount,ua=He?b.get(He).bytesPerElement:1,da=lt.get(H).currentProgram.getUniforms();for(let Bi=0;Bi<Vi;Bi++)da.setValue(I,"_gl_DrawID",Bi),Qt.render(di[Bi]/ua,Ze[Bi])}else if(B.isInstancedMesh)Qt.renderInstances(qe,Mi,B.count);else if(j.isInstancedBufferGeometry){let di=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ze=Math.min(j.instanceCount,di);Qt.renderInstances(qe,Mi,Ze)}else Qt.render(qe,Mi)};function Ih(x,N,j,H){P!==null&&x.isNodeMaterial&&P.setObject(H,x),_e===!0&&U.setState(x,j,!1),x.transparent===!0&&x.side===ct&&x.forceSinglePass===!1?(x.side=Je,x.needsUpdate=!0,xn(x,N,H),x.side=ci,x.needsUpdate=!0,xn(x,N,H),x.side=ct):xn(x,N,H)}this.compile=function(x,N,j=null){j===null&&(j=x),P!==null&&P.renderStart(x,N,j),w=Ae.get(j),w.init(N),g.push(w),j.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),x!==j&&x.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),Ve=this.localClippingEnabled,_e=U.init(this.clippingPlanes,Ve),_e===!0&&U.setGlobalState(this.clippingPlanes,N),P!==null&&he.render(w.state.shadowsArray,j,N);let H=new Set;return x.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let Me=B.material;if(Me)if(Array.isArray(Me))for(let Ne=0;Ne<Me.length;Ne++){let Ce=Me[Ne];Ih(Ce,j,N,B),H.add(Ce)}else Ih(Me,j,N,B),H.add(Me)}),w=g.pop(),P!==null&&P.renderEnd(),H},this.compileAsync=function(x,N,j=null){let H=this.compile(x,N,j);return new Promise(B=>{function Me(){if(H.forEach(function(Ne){let Ce=lt.get(Ne).currentProgram;(Ce===void 0||Ce.isReady())&&H.delete(Ne)}),H.size===0){B(x);return}setTimeout(Me,10)}yt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Oo=null;function p0(x){Oo&&Oo(x)}function Uh(){ca.stop()}function Dh(){ca.start()}let ca=new eh;ca.setAnimationLoop(p0),typeof self<"u"&&ca.setContext(self),this.setAnimationLoop=function(x){Oo=x,de.setAnimationLoop(x),x===null?ca.stop():ca.start()},de.addEventListener("sessionstart",Uh),de.addEventListener("sessionend",Dh),this.render=function(x,N){if(N!==void 0&&N.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;P!==null&&P.renderStart(x,N);let j=de.enabled===!0&&de.isPresenting===!0,H=S!==null&&(V===null||j)&&S.begin(L,V);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(N),N=de.getCamera()),x.isScene===!0&&x.onBeforeRender(L,x,N,V),w=Ae.get(x,g.length),w.init(N),w.state.textureUnits=ft.getTextureUnits(),g.push(w),We.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Se.setFromArrayCamera(N):ge.setFromProjectionMatrix(We,mr,N.reversedDepth),Ve=this.localClippingEnabled,_e=U.init(this.clippingPlanes,Ve),y=Le.get(x,C.length),y.init(),C.push(y),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Me=L.xr.getDepthSensingMesh();Me!==null&&Fo(Me,N,-1/0,L.sortObjects)}Fo(x,N,0,L.sortObjects),y.finish(),P!==null&&P.updateLights(w.state.lightsArray),L.sortObjects===!0&&y.sort(xe,_t),Lt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Lt&&Be.addToRenderList(y,x),this.info.autoReset===!0&&this.info.reset(),_e===!0&&U.beginShadows();let B=w.state.shadowsArray;if(he.render(B,x,N),_e===!0&&U.endShadows(),(H&&S.hasRenderPass())===!1){let Me=y.opaque,Ne=y.transmissive;if(w.setupLights(),N.isArrayCamera){let Ce=N.cameras;if(Ne.length>0)for(let He=0,at=Ce.length;He<at;He++){let At=Ce[He];Fh(Me,Ne,x,At)}Lt&&Be.render(x);for(let He=0,at=Ce.length;He<at;He++){let At=Ce[He];Oh(y,x,At,At.viewport)}}else Ne.length>0&&Fh(Me,Ne,x,N),Lt&&Be.render(x),Oh(y,x,N)}V!==null&&ie===0&&(ft.updateMultisampleRenderTarget(V),ft.updateRenderTargetMipmap(V)),H&&S.end(L),x.isScene===!0&&x.onAfterRender(L,x,N),Pe.resetDefaultState(),Ee=-1,K=null,g.pop(),g.length>0?(w=g[g.length-1],ft.setTextureUnits(w.state.textureUnits),_e===!0&&U.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,C.pop(),C.length>0?y=C[C.length-1]:y=null,P!==null&&P.renderEnd()};function Fo(x,N,j,H){if(x.visible===!1)return;if(x.layers.test(N.layers)){if(x.isGroup)j=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(N);else if(x.isLight)w.pushLight(x),x.castShadow&&w.pushShadow(x);else if(x.isSprite){let Me=N.isArrayCamera?Se:ge;if(!x.frustumCulled||x.intersectsFrustum(Me)){H&&ot.setFromMatrixPosition(x.matrixWorld).applyMatrix4(We);let Ne=G.update(x),Ce=x.material;Ce.visible&&y.push(x,Ne,Ce,j,ot.z,null,N)}}else if(x.isMesh||x.isLine||x.isPoints){let Me=N.isArrayCamera?Se:ge;if(!x.frustumCulled||x.intersectsFrustum(Me)){let Ne=G.update(x),Ce=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ot.copy(x.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ot.copy(Ne.boundingSphere.center)),ot.applyMatrix4(x.matrixWorld).applyMatrix4(We)),Array.isArray(Ce)){let He=Ne.groups;for(let at=0,At=He.length;at<At;at++){let Bt=He[at],qe=Ce[Bt.materialIndex];qe&&qe.visible&&y.push(x,Ne,qe,j,ot.z,Bt,N)}}else Ce.visible&&y.push(x,Ne,Ce,j,ot.z,null,N)}}}let B=x.children;for(let Me=0,Ne=B.length;Me<Ne;Me++)Fo(B[Me],N,j,H)}function Oh(x,N,j,H){let{opaque:B,transmissive:Me,transparent:Ne}=x;w.setupLightsView(j),_e===!0&&U.setGlobalState(L.clippingPlanes,j),H&&we.viewport(Z.copy(H)),B.length>0&&ss(B,N,j),Me.length>0&&ss(Me,N,j),Ne.length>0&&ss(Ne,N,j),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Fh(x,N,j,H){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let Bt=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new Er(1,1,{generateMipmaps:!0,type:Bt?et:ne,minFilter:k,samples:Math.max(4,mi.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let B=w.state.transmissionRenderTarget[H.id],Me=H.viewport||Z;B.setSize(Me.z*L.transmissionResolutionScale,Me.w*L.transmissionResolutionScale);let Ne=L.getRenderTarget(),Ce=L.getActiveCubeFace(),He=L.getActiveMipmapLevel();L.setRenderTarget(B),L.getClearColor(te),fe=L.getClearAlpha(),fe<1&&L.setClearColor(16777215,.5),L.clear(),Lt&&Be.render(j);let at=L.toneMapping;L.toneMapping=be;let At=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),_e===!0&&U.setGlobalState(L.clippingPlanes,H),ss(x,j,H),ft.updateMultisampleRenderTarget(B),ft.updateRenderTargetMipmap(B),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let qe=0,Wt=N.length;qe<Wt;qe++){let Mi=N[qe],{object:Kt,geometry:Qt,material:di,group:Ze}=Mi;if(di.side===ct&&Kt.layers.test(H.layers)){let Vi=di.side;di.side=Je,di.needsUpdate=!0,Bh(Kt,j,H,Qt,di,Ze),di.side=Vi,di.needsUpdate=!0,Bt=!0}}Bt===!0&&(ft.updateMultisampleRenderTarget(B),ft.updateRenderTargetMipmap(B))}L.setRenderTarget(Ne,Ce,He),L.setClearColor(te,fe),At!==void 0&&(H.viewport=At),L.toneMapping=at}function ss(x,N,j){let H=N.isScene===!0?N.overrideMaterial:null;for(let B=0,Me=x.length;B<Me;B++){let Ne=x[B],{object:Ce,geometry:He,group:at}=Ne,At=Ne.material;At.allowOverride===!0&&H!==null&&(At=H),Ce.layers.test(j.layers)&&Bh(Ce,N,j,He,At,at)}}function Bh(x,N,j,H,B,Me){P!==null&&B.isNodeMaterial&&P.setObject(x,B),x.onBeforeRender(L,N,j,H,B,Me),x.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),B.onBeforeRender(L,N,j,H,x,Me),B.transparent===!0&&B.side===ct&&B.forceSinglePass===!1?(B.side=Je,B.needsUpdate=!0,L.renderBufferDirect(j,N,H,B,x,Me),B.side=ci,B.needsUpdate=!0,L.renderBufferDirect(j,N,H,B,x,Me),B.side=ct):L.renderBufferDirect(j,N,H,B,x,Me),x.onAfterRender(L,N,j,H,B,Me)}function zh(x){let N=0;for(let j of x)j.texture!==null&&N++;return N}function xn(x,N,j){N.isScene!==!0&&(N=wt);let H=lt.get(x),B=w.state.lights,Me=w.state.shadowsArray,Ne=B.state.version,Ce=ue.getParameters(x,B.state,Me,N,j,w.state.lightProbeGridArray),He=ue.getProgramCacheKey(Ce),at=H.programs;H.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let At=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;H.envMap=Ti.get(x.envMap||H.environment,At),H.envMapRotation=H.environment!==null&&x.envMap===null?N.environmentRotation:x.envMapRotation,at===void 0&&(x.addEventListener("dispose",Xe),at=new Map,H.programs=at,H.programVariants=new Map);let Bt=at.get(He);if(Bt!==void 0){if(H.currentProgram===Bt&&H.lightsStateVersion===Ne)return Hh(x,Ce),Bt}else Ce.uniforms=ue.getUniforms(x),P!==null&&x.isNodeMaterial&&P.build(x,j,Ce),x.onBeforeCompile(Ce,L),Bt=ue.acquireProgram(Ce,He),at.set(He,Bt),H.uniforms=Ce.uniforms;let qe=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(qe.clippingPlanes=U.uniform),Hh(x,Ce),H.needsLights=v0(x),H.lightsStateVersion=Ne,H.needsLights&&(qe.ambientLightColor.value=B.state.ambient,qe.lightProbe.value=B.state.probe,qe.sunLights.value=B.state.sun,qe.sunLightShadows.value=B.state.sunShadow,qe.directionalLights.value=B.state.directional,qe.directionalLightShadows.value=B.state.directionalShadow,qe.spotLights.value=B.state.spot,qe.spotLightShadows.value=B.state.spotShadow,qe.rectAreaLights.value=B.state.rectArea,qe.ltc_1.value=B.state.rectAreaLTC1,qe.ltc_2.value=B.state.rectAreaLTC2,qe.pointLights.value=B.state.point,qe.pointLightShadows.value=B.state.pointShadow,qe.hemisphereLights.value=B.state.hemi,qe.sunShadowMatrix.value=B.state.sunShadowMatrix,qe.sunShadowCascade.value=B.state.sunShadowCascade,qe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,qe.spotLightMatrix.value=B.state.spotLightMatrix,qe.spotLightMap.value=B.state.spotLightMap,qe.pointShadowMatrix.value=B.state.pointShadowMatrix),H.numLightProbeGrids=zh(w.state.lightProbeGridArray),H.currentProgram=Bt,H.uniformsList=null,Bt}function f0(x,N,j,H,B){let Me=lt.get(x),Ne=Me.currentProgram.id+","+H+","+B,Ce=Me.programVariants.get(Ne);return Ce===void 0?(Ce=xn(x,N,j),Me.programVariants.set(Ne,Ce)):(Me.currentProgram=Ce,Me.uniformsList=null,Me.outputColorSpace=H,Me.toneMapping=B),Ce}function Gh(x){if(x.uniformsList===null){let N=x.currentProgram.getUniforms();x.uniformsList=as.seqWithValue(N.seq,x.uniforms)}return x.uniformsList}function Hh(x,N){let j=lt.get(x);j.outputColorSpace=N.outputColorSpace,j.batching=N.batching,j.batchingColor=N.batchingColor,j.instancing=N.instancing,j.instancingColor=N.instancingColor,j.instancingMorph=N.instancingMorph,j.skinning=N.skinning,j.morphTargets=N.morphTargets,j.morphNormals=N.morphNormals,j.morphColors=N.morphColors,j.morphTargetsCount=N.morphTargetsCount,j.numClippingPlanes=N.numClippingPlanes,j.numIntersection=N.numClipIntersection,j.vertexAlphas=N.vertexAlphas,j.vertexTangents=N.vertexTangents,j.toneMapping=N.toneMapping}function m0(x,N,j,H,B){N.isScene!==!0&&(N=wt),ft.resetTextureUnits();let Me=N.fog,Ne=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,Ce=V===null?L.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ut.workingColorSpace,He=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,at=Ti.get(H.envMap||Ne,He),At=H.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Bt=!!j.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),qe=!!j.morphAttributes.position,Wt=!!j.morphAttributes.normal,Mi=!!j.morphAttributes.color,Kt=be;H.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Kt=L.toneMapping);let Qt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,di=Qt!==void 0?Qt.length:0,Ze=lt.get(H),Vi=w.state.lights;if(_e===!0&&(Ve===!0||x!==K)){let ri=x===K&&H.id===Ee;U.setState(H,x,ri)}let ua=!1,da=!1;H.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Vi.state.version||B.isBatchedMesh&&Ze.batching===!1||!B.isBatchedMesh&&Ze.batching===!0||B.isBatchedMesh&&Ze.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Ze.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Ze.instancing===!1||!B.isInstancedMesh&&Ze.instancing===!0||B.isSkinnedMesh&&Ze.skinning===!1||!B.isSkinnedMesh&&Ze.skinning===!0||B.isInstancedMesh&&Ze.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ze.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ze.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ze.instancingMorph===!1&&B.morphTexture!==null||Ze.envMap!==at||H.fog===!0&&Ze.fog!==Me||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==U.numPlanes||Ze.numIntersection!==U.numIntersection)||Ze.vertexAlphas!==At||Ze.vertexTangents!==Bt||Ze.morphTargets!==qe||Ze.morphNormals!==Wt||Ze.morphColors!==Mi||Ze.morphTargetsCount!==di||Ze.numLightProbeGrids!==zh(w.state.lightProbeGridArray)?ua=!0:(Ze.outputColorSpace!==Ce||Ze.toneMapping!==Kt)&&(da=!0):(ua=!0,Ze.__version=H.version);let Bi=Ze.currentProgram;(ua===!0||da===!0)&&(Bi=da===!0?f0(H,N,B,Ce,Kt):xn(H,N,B),P&&H.isNodeMaterial&&P.onUpdateProgram(H,Bi,Ze));let os=!1,Qr=!1,pa=!1,zt=Bi.getUniforms(),Ui=Ze.uniforms;if(we.useProgram(Bi.program)&&(os=!0,Qr=!0,pa=!0),H.id!==Ee&&(Ee=H.id,Qr=!0),os||K!==x){we.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),zt.setValue(I,"projectionMatrix",x.projectionMatrix),zt.setValue(I,"viewMatrix",x.matrixWorldInverse);let ri=zt.map.cameraPosition;ri!==void 0&&ri.setValue(I,$e.setFromMatrixPosition(x.matrixWorld)),mi.logarithmicDepthBuffer&&zt.setValue(I,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&zt.setValue(I,"isOrthographic",x.isOrthographicCamera===!0),K!==x&&(K=x,Qr=!0,pa=!0)}if(Ze.needsLights&&(Vi.state.sunShadowMap.length>0&&zt.setValue(I,"sunShadowMap",Vi.state.sunShadowMap,ft),Vi.state.directionalShadowMap.length>0&&zt.setValue(I,"directionalShadowMap",Vi.state.directionalShadowMap,ft),Vi.state.spotShadowMap.length>0&&zt.setValue(I,"spotShadowMap",Vi.state.spotShadowMap,ft),Vi.state.pointShadowMap.length>0&&zt.setValue(I,"pointShadowMap",Vi.state.pointShadowMap,ft)),B.isSkinnedMesh){zt.setOptional(I,B,"bindMatrix"),zt.setOptional(I,B,"bindMatrixInverse");let ri=B.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),zt.setValue(I,"boneTexture",ri.boneTexture,ft))}B.isBatchedMesh&&(zt.setOptional(I,B,"batchingTexture"),zt.setValue(I,"batchingTexture",B._matricesTexture,ft),zt.setOptional(I,B,"batchingIdTexture"),zt.setValue(I,"batchingIdTexture",B._indirectTexture,ft),zt.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&zt.setValue(I,"batchingColorTexture",B._colorsTexture,ft));let Mr=j.morphAttributes;if((Mr.position!==void 0||Mr.normal!==void 0||Mr.color!==void 0)&&R.update(B,j,Bi),(Qr||Ze.receiveShadow!==B.receiveShadow)&&(Ze.receiveShadow=B.receiveShadow,zt.setValue(I,"receiveShadow",B.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Ui.envMapIntensity.value=N.environmentIntensity),Ui.dfgLUT!==void 0&&(Ui.dfgLUT.value=c0()),Qr){if(zt.setValue(I,"toneMappingExposure",L.toneMappingExposure),Ze.needsLights&&g0(Ui,pa),Me&&H.fog===!0&&ae.refreshFogUniforms(Ui,Me),ae.refreshMaterialUniforms(Ui,H,st,it,w.state.transmissionRenderTarget[x.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let ri=T,Wi=0;for(let Gr of w.state.lightProbeGridArray)Gr.texture!==null&&(ri.textures[Wi]=Gr.texture,ri.min[Wi]=Gr.boundingBox.min,ri.max[Wi]=Gr.boundingBox.max,ri.resolution[Wi]=Gr.resolution,Wi++);for(let Gr in ri)ri[Gr].length=Wi;Ui.probesSH.value=ri.textures,Ui.probesMin.value=ri.min,Ui.probesMax.value=ri.max,Ui.probesResolution.value=ri.resolution}as.upload(I,Gh(Ze),Ui,ft)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(as.upload(I,Gh(Ze),Ui,ft),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&zt.setValue(I,"center",B.center),zt.setValue(I,"modelViewMatrix",B.modelViewMatrix),zt.setValue(I,"normalMatrix",B.normalMatrix),zt.setValue(I,"modelMatrix",B.matrixWorld),H.uniformsGroups!==void 0){let ri=H.uniformsGroups;for(let Wi=0,Gr=ri.length;Wi<Gr;Wi++){let Vh=ri[Wi];Re.update(Vh,Bi),Re.bind(Vh,Bi)}}return Bi}function g0(x,N){x.ambientLightColor.needsUpdate=N,x.lightProbe.needsUpdate=N,x.sunLights.needsUpdate=N,x.sunLightShadows.needsUpdate=N,x.directionalLights.needsUpdate=N,x.directionalLightShadows.needsUpdate=N,x.pointLights.needsUpdate=N,x.pointLightShadows.needsUpdate=N,x.spotLights.needsUpdate=N,x.spotLightShadows.needsUpdate=N,x.rectAreaLights.needsUpdate=N,x.hemisphereLights.needsUpdate=N}function v0(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(x,N,j){let H=lt.get(x);H.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),lt.get(x.texture).__webglTexture=N,lt.get(x.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:j,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,N){let j=lt.get(x);j.__webglFramebuffer=N,j.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(x,N=0,j=0){V=x,W=N,ie=j;let H=null,B=!1,Me=!1;if(x){let Ne=lt.get(x);if(Ne.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(I.FRAMEBUFFER,Ne.__webglFramebuffer),Z.copy(x.viewport),pe.copy(x.scissor),Ke=x.scissorTest,we.viewport(Z),we.scissor(pe),we.setScissorTest(Ke),Ee=-1;return}else if(Ne.__webglFramebuffer===void 0)ft.setupRenderTarget(x);else if(Ne.__hasExternalTextures)ft.rebindTextures(x,lt.get(x.texture).__webglTexture,lt.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let at=x.depthTexture;if(Ne.__boundDepthTexture!==at){if(at!==null&&lt.has(at)&&(x.width!==at.image.width||x.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(x)}}let Ce=x.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Me=!0);let He=lt.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(He[N])?H=He[N][j]:H=He[N],B=!0):x.samples>0&&ft.useMultisampledRTT(x)===!1?H=lt.get(x).__webglMultisampledFramebuffer:Array.isArray(He)?H=He[j]:H=He,Z.copy(x.viewport),pe.copy(x.scissor),Ke=x.scissorTest}else Z.copy(Ot).multiplyScalar(st).floor(),pe.copy(Ye).multiplyScalar(st).floor(),Ke=Jt;if(j!==0&&(H=F),we.bindFramebuffer(I.FRAMEBUFFER,H)&&we.drawBuffers(x,H),we.viewport(Z),we.scissor(pe),we.setScissorTest(Ke),B){let Ne=lt.get(x.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ne.__webglTexture,j)}else if(Me){let Ne=N;for(let Ce=0;Ce<x.textures.length;Ce++){let He=lt.get(x.textures[Ce]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ce,He.__webglTexture,j,Ne)}}else if(x!==null&&j!==0){let Ne=lt.get(x.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ne.__webglTexture,j)}Ee=-1};function kh(x){let N=lt.get(x);return(N.__readFormat!==x.format||N.__readType!==x.type)&&(N.__readFormat=x.format,N.__readType=x.type,N.__formatReadable=mi.textureFormatReadable(x.format),N.__typeReadable=mi.textureTypeReadable(x.type)),N}this.readRenderTargetPixels=function(x,N,j,H,B,Me,Ne,Ce=0){if(!(x&&x.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=lt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ne!==void 0&&(He=He[Ne],Array.isArray(He)&&(He=He[0])),He){we.bindFramebuffer(I.FRAMEBUFFER,He);try{let at=x.textures[Ce],At=at.format,Bt=at.type;x.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ce);let qe=kh(at);if(qe.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=x.width-H&&j>=0&&j<=x.height-B&&I.readPixels(N,j,H,B,ve.convert(At),ve.convert(Bt),Me)}finally{let at=V!==null?lt.get(V).__webglFramebuffer:null;we.bindFramebuffer(I.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(x,N,j,H,B,Me,Ne,Ce=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=lt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ne!==void 0&&(He=He[Ne],Array.isArray(He)&&(He=He[0])),He)if(N>=0&&N<=x.width-H&&j>=0&&j<=x.height-B){we.bindFramebuffer(I.FRAMEBUFFER,He);let at=x.textures[Ce],At=at.format,Bt=at.type;x.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ce);let qe=kh(at);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Wt),I.bufferData(I.PIXEL_PACK_BUFFER,Me.byteLength,I.STREAM_READ),I.readPixels(N,j,H,B,ve.convert(At),ve.convert(Bt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Mi=V!==null?lt.get(V).__webglFramebuffer:null;we.bindFramebuffer(I.FRAMEBUFFER,Mi);let Kt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await _c(I,Kt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Wt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Me),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Wt),I.deleteSync(Kt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,N=null,j=0){let H=Math.pow(2,-j),B=Math.floor(x.image.width*H),Me=Math.floor(x.image.height*H),Ne=N!==null?N.x:0,Ce=N!==null?N.y:0;ft.setTexture2D(x,0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,Ne,Ce,B,Me),we.unbindTexture()},this.copyTextureToTexture=function(x,N,j=null,H=null,B=0,Me=0){let Ne,Ce,He,at,At,Bt,qe,Wt,Mi,Kt=x.isCompressedTexture?x.mipmaps[Me]:x.image;if(j!==null)Ne=j.max.x-j.min.x,Ce=j.max.y-j.min.y,He=j.isBox3?j.max.z-j.min.z:1,at=j.min.x,At=j.min.y,Bt=j.isBox3?j.min.z:0;else{let zt=Math.pow(2,-B);Ne=Math.floor(Kt.width*zt),Ce=Math.floor(Kt.height*zt),x.isDataArrayTexture?He=Kt.depth:x.isData3DTexture?He=Math.floor(Kt.depth*zt):He=1,at=0,At=0,Bt=0}H!==null?(qe=H.x,Wt=H.y,Mi=H.z):(qe=0,Wt=0,Mi=0);let Qt=ve.convert(N.format),di=ve.convert(N.type),Ze;N.isData3DTexture?(ft.setTexture3D(N,0),Ze=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ft.setTexture2DArray(N,0),Ze=I.TEXTURE_2D_ARRAY):(ft.setTexture2D(N,0),Ze=I.TEXTURE_2D),we.activeTexture(I.TEXTURE0),we.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),we.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),we.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let Vi=we.getParameter(I.UNPACK_ROW_LENGTH),ua=we.getParameter(I.UNPACK_IMAGE_HEIGHT),da=we.getParameter(I.UNPACK_SKIP_PIXELS),Bi=we.getParameter(I.UNPACK_SKIP_ROWS),os=we.getParameter(I.UNPACK_SKIP_IMAGES);we.pixelStorei(I.UNPACK_ROW_LENGTH,Kt.width),we.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Kt.height),we.pixelStorei(I.UNPACK_SKIP_PIXELS,at),we.pixelStorei(I.UNPACK_SKIP_ROWS,At),we.pixelStorei(I.UNPACK_SKIP_IMAGES,Bt);let Qr=x.isDataArrayTexture||x.isData3DTexture,pa=N.isDataArrayTexture||N.isData3DTexture;if(x.isDepthTexture){let zt=lt.get(x),Ui=lt.get(N),Mr=lt.get(zt.__renderTarget),ri=lt.get(Ui.__renderTarget);we.bindFramebuffer(I.READ_FRAMEBUFFER,Mr.__webglFramebuffer),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let Wi=0;Wi<He;Wi++)Qr&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(x).__webglTexture,B,Bt+Wi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(N).__webglTexture,Me,Mi+Wi)),I.blitFramebuffer(at,At,at+Ne,At+Ce,qe,Wt,qe+Ne,Wt+Ce,I.DEPTH_BUFFER_BIT,I.NEAREST);we.bindFramebuffer(I.READ_FRAMEBUFFER,null),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||x.isRenderTargetTexture||lt.has(x)){let zt=lt.get(x),Ui=lt.get(N);we.bindFramebuffer(I.READ_FRAMEBUFFER,$),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let Mr=0;Mr<He;Mr++)Qr?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.__webglTexture,B,Bt+Mr):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zt.__webglTexture,B),pa?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ui.__webglTexture,Me,Mi+Mr):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ui.__webglTexture,Me),B!==0?I.blitFramebuffer(at,At,at+Ne,At+Ce,qe,Wt,qe+Ne,Wt+Ce,I.COLOR_BUFFER_BIT,I.NEAREST):pa?I.copyTexSubImage3D(Ze,Me,qe,Wt,Mi+Mr,at,At,Ne,Ce):I.copyTexSubImage2D(Ze,Me,qe,Wt,at,At,Ne,Ce);we.bindFramebuffer(I.READ_FRAMEBUFFER,null),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else pa?x.isDataTexture||x.isData3DTexture?I.texSubImage3D(Ze,Me,qe,Wt,Mi,Ne,Ce,He,Qt,di,Kt.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Ze,Me,qe,Wt,Mi,Ne,Ce,He,Qt,Kt.data):I.texSubImage3D(Ze,Me,qe,Wt,Mi,Ne,Ce,He,Qt,di,Kt):x.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Me,qe,Wt,Ne,Ce,Qt,di,Kt.data):x.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Me,qe,Wt,Kt.width,Kt.height,Qt,Kt.data):I.texSubImage2D(I.TEXTURE_2D,Me,qe,Wt,Ne,Ce,Qt,di,Kt);we.pixelStorei(I.UNPACK_ROW_LENGTH,Vi),we.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ua),we.pixelStorei(I.UNPACK_SKIP_PIXELS,da),we.pixelStorei(I.UNPACK_SKIP_ROWS,Bi),we.pixelStorei(I.UNPACK_SKIP_IMAGES,os),Me===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&I.generateMipmap(Ze),we.unbindTexture()},this.initRenderTarget=function(x){lt.get(x).__webglFramebuffer===void 0&&ft.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?ft.setTextureCube(x,0):x.isData3DTexture?ft.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?ft.setTexture2DArray(x,0):ft.setTexture2D(x,0),we.unbindTexture()},this.resetState=function(){W=0,ie=0,V=null,we.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}},_n=new D;function or(e,t,i,r,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;_n.copy(t),_n[r]=0,_n.normalize();let h=.5*s/(s+o),c=1-_n.angleTo(e)/l;return Math.sign(_n[i])===1?c*h:o/(s+o)+h+h*(1-c)}var d0=class ac extends nn{constructor(t=1,i=1,r=1,a=2,n=.1){let s=a*2+1;if(n=Math.min(t/2,i/2,r/2,n),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:r,segments:a,radius:n},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,h=new D,c=new D(t,i,r).divideScalar(2).subScalar(n),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,_=d.length/6,M=new D,m=.5/s;for(let p=0,E=0;p<d.length;p+=3,E+=2)switch(l.fromArray(d,p),h.copy(l),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),d[p+0]=c.x*Math.sign(l.x)+h.x*n,d[p+1]=c.y*Math.sign(l.y)+h.y*n,d[p+2]=c.z*Math.sign(l.z)+h.z*n,u[p+0]=h.x,u[p+1]=h.y,u[p+2]=h.z,Math.floor(p/_)){case 0:M.set(1,0,0),f[E+0]=or(M,h,"z","y",n,r),f[E+1]=1-or(M,h,"y","z",n,i);break;case 1:M.set(-1,0,0),f[E+0]=1-or(M,h,"z","y",n,r),f[E+1]=1-or(M,h,"y","z",n,i);break;case 2:M.set(0,1,0),f[E+0]=1-or(M,h,"x","z",n,t),f[E+1]=or(M,h,"z","x",n,r);break;case 3:M.set(0,-1,0),f[E+0]=1-or(M,h,"x","z",n,t),f[E+1]=1-or(M,h,"z","x",n,r);break;case 4:M.set(0,0,1),f[E+0]=1-or(M,h,"x","y",n,t),f[E+1]=1-or(M,h,"y","x",n,i);break;case 5:M.set(0,0,-1),f[E+0]=or(M,h,"x","y",n,t),f[E+1]=1-or(M,h,"y","x",n,i);break}}static fromJSON(t){return new ac(t.width,t.height,t.depth,t.segments,t.radius)}};return re(Ge)})();(function(nt){"use strict";const St=[{name:"Green Steps",sky:["#2f93f5","#c9efff"],tones:["#5cc24a","#8edb57","#ffd24a"]},{name:"Lava Lane",sky:["#f0713c","#ffe0a6"],tones:["#46557f","#6a7bb0","#ffc13b"]},{name:"Spin City",sky:["#5a3cc0","#f3c0ff"],tones:["#a577ff","#7f57e6","#ffd3f3"]},{name:"Bounce Bay",sky:["#0a86b0","#8be8e0"],tones:["#f7fbff","#74dcd8","#ff93b2"]},{name:"Star Tower",sky:["#10123c","#8a5fd6"],tones:["#ffcb3d","#ff74a6","#8c97ff"]}],Ft=[re=>(re.b(8,0,0,4,5),re.b(14.5,0,.6,3.5,4,{tone:1}),re.b(21,0,1.2,3.5,4),re.coins([8,0,0],[14.5,0,.6],[21,0,1.2]),{f:28.5,u:1.2}),re=>([[6.4,0],[9.9,3],[13.4,0],[16.9,-3],[20.4,0]].forEach(([Ge,Qe],De)=>{re.b(Ge,Qe,0,2.5,2.5,{tone:De%2}),re.coins([Ge,Qe,0])}),{f:26.4}),re=>([6.5,11,15.5,20].forEach((Ge,Qe)=>{re.b(Ge,0,1.2*(Qe+1),3,4,{tone:Qe%3}),re.coins([Ge,0,1.2*(Qe+1)])}),{f:26,u:5.4,turn:1}),re=>(re.b(14.5,0,0,21,5),[9,14,19].forEach(Ge=>{re.lava(Ge,0,.7,.8,5,.7),re.coins([Ge,0,1])}),{f:31}),re=>([8,14,20].forEach((Ge,Qe)=>{re.b(Ge,0,0,3.6,3.6,{tone:Qe%2,move:{s:3.2,period:4.4,phase:Qe*Math.PI}}),re.coins([Ge,0,0])}),{f:26.5}),re=>(re.b(9,0,0,12.5,1.3),re.b(15.2,4.4,0,1.3,10.1,{tone:1}),re.b(21.4,9,0,11.2,1.3),re.coins([6,0,0],[12,0,0],[15.2,4.5,0],[21,9,0]),{f:30,s:9}),re=>([[5.8,0],[8.9,1.6],[12,0],[15.1,-1.6],[18.2,0],[21.3,1.2]].forEach(([Ge,Qe],De)=>{re.b(Ge,Qe,0,2.3,2.3,{kind:"fall"}),De%2&&re.coins([Ge,Qe,0])}),{f:26.8}),re=>(re.b(13,0,0,19,6.4),re.lava(8,-1.2,2.6,1,4,2.6),re.lava(13,1.2,2.6,1,4,2.6),re.lava(18,-1.2,2.6,1,4,2.6),re.coins([8,2,0],[13,-2,0],[18,2,0]),{f:28.5,turn:3}),re=>(re.disc(10,0,0,5,0),re.bar(10,0,.6,4.9,1.25),re.coins([10,3,0],[10,-3,0],[13,0,0]),{f:20}),re=>(re.disc(8.3,0,0,2.7,1.1),re.disc(15.6,0,0,2.7,-1.3),re.disc(22.9,0,0,2.7,1.5),re.coins([8.3,0,0],[15.6,0,0],[22.9,0,0]),{f:31}),re=>(re.b(14,0,0,22,6.4),re.bar(9,0,.6,3.1,1.6),re.bar(18.5,0,.6,3.1,-1.8),re.coins([9,2,.4],[13.7,0,0],[18.5,-2,.4]),{f:30}),re=>(re.b(7,0,3.5,3.6,3.6,{move:{u:3.5,period:6,phase:-Math.PI/2}}),re.b(13.3,0,7,4,4,{tone:1}),re.b(19.6,0,10.5,3.6,3.6,{move:{u:3.5,period:6,phase:-Math.PI/2}}),re.coins([7,0,4],[13.3,0,7],[19.6,0,11]),{f:27,u:14,turn:1}),re=>(re.pad(6.6,0,0,19),re.b(12.8,0,5,4.4,4.4),re.pad(19,0,5,19),re.b(25.2,0,10,4.4,4.4,{tone:1}),re.coins([6.6,0,4],[12.8,0,5],[19,0,9],[25.2,0,10]),{f:32.5,u:10}),re=>(re.b(10,0,0,13,4.4,{belt:{f:-4}}),re.lava(10.5,0,.7,.8,4.4,.7),re.b(21.7,0,0,8.4,4.4,{belt:{s:3.6},tone:1}),re.coins([6,0,0],[10.5,0,1],[15,0,0],[21.7,0,0]),{f:31.6}),re=>([6.6,11.4,16.2,21].forEach((Ge,Qe)=>{re.b(Ge,0,0,3.2,3.2,{kind:"blink",tone:Qe%2?2:1,blink:{on:2.5,period:4,phase:Qe%2?2:0}}),re.coins([Ge,0,0])}),{f:27.2}),re=>(re.pad(6.6,0,0,17),re.b(13,0,4,3.8,3.8,{move:{s:2.6,period:4.6}}),re.pad(19.4,0,4,17),re.b(25.8,0,8,4,4,{tone:1}),re.coins([6.6,0,3],[13,0,4],[19.4,0,7],[25.8,0,8]),{f:33,u:8,turn:3}),re=>(re.b(13,0,0,19,3.4),[8,13,18].forEach((Ge,Qe)=>{re.lava(Ge,0,1.5,1.5,1.5,1.5,{s:3.4,period:3,phase:Qe*1.3}),re.coins([Ge+2.5,0,0])}),{f:28.2}),re=>(re.b(13,0,0,19.4,1.8,{tone:1}),re.bar(8.5,0,.6,2.4,1.7),re.bar(17.5,0,.6,2.4,-1.9),re.coins([5,0,0],[13,0,0],[21,0,0]),{f:28.6}),re=>(re.disc(8.3,0,0,2.7,1.5),re.b(14.2,0,.6,2.4,2.4,{kind:"fall"}),re.b(18.8,0,1.2,3.2,3.2,{kind:"blink",tone:2,blink:{on:2.6,period:4,phase:0}}),re.b(24.4,0,1.8,3.4,3.4,{move:{s:2.4,period:4}}),re.coins([8.3,0,0],[14.2,0,.6],[18.8,0,1.2],[24.4,0,1.8]),{f:31,u:2.4}),re=>{for(let Ge=0;Ge<9;Ge++){const Qe=Ge*40*Math.PI/180,De=12-5*Math.cos(Qe),Pt=5*Math.sin(Qe),Mt=1+Ge*1.3;re.b(De,Pt,Mt,2.5,2.5,{tone:Ge%3,kind:Ge===4||Ge===6?"fall":"solid"}),re.coins([De,Pt,Mt])}return re.b(12,0,12.6,4.6,4.6,{kind:"goal",h:16}),null}],xt=[[0,-1],[1,0],[0,1],[-1,0]],Ci=[[1,0],[0,1],[-1,0],[0,-1]];function se(){const re={blocks:[],bars:[],coins:[],checks:[],route:[],zones:St,stages:Ft.length};let Ge={x:0,y:0,z:0},Qe=0,De=0;const Pt=(Je=0,ct=0,le=0)=>({x:xt[Qe][0]*Je+Ci[Qe][0]*ct,y:le,z:xt[Qe][1]*Je+Ci[Qe][1]*ct}),Mt=(Je,ct,le)=>{const J=Pt(Je,ct,le);return{x:Ge.x+J.x,y:Ge.y+J.y,z:Ge.z+J.z}},Oe=Je=>Je&&{...Pt(Je.f,Je.s,Je.u),period:Je.period,phase:Je.phase||0};function tt(Je,ct,le,J,O,ee,q){const Fe={id:re.blocks.length,kind:Je,stage:De,...Mt(ct,le,J),w:Qe%2?O:ee,d:Qe%2?ee:O,h:1,tone:0,...q};return Je!=="lava"&&(Fe.way=re.route.length,re.route.push({x:Fe.x,y:Fe.y,z:Fe.z})),re.blocks.push(Fe),Fe}const ci={b:(Je,ct,le,J,O,{kind:ee="solid",tone:q=0,move:Fe,belt:Te,blink:Nt,h:Rt=1}={})=>tt(ee,Je,ct,le,J,O,{tone:q,h:Rt,move:Oe(Fe),belt:Te&&Pt(Te.f,Te.s),blink:Nt}),lava:(Je,ct,le,J,O,ee,q)=>tt("lava",Je,ct,le,J,O,{h:ee,move:Oe(q)}),pad:(Je,ct,le,J)=>tt("pad",Je,ct,le,3.2,3.2,{power:J}),disc:(Je,ct,le,J,O)=>tt("disc",Je,ct,le,J*2,J*2,{r:J,spin:O}),bar:(Je,ct,le,J,O)=>re.bars.push({...Mt(Je,ct,le),stage:De,reach:J,spin:O}),coins:(...Je)=>Je.forEach(([ct,le,J])=>{const O=Mt(ct,le,J+1.1);re.coins.push({id:re.coins.length,stage:De,...O})})};return Ft.forEach((Je,ct)=>{De=ct;const le=tt("check",0,0,0,6,6,{index:ct});re.checks.push({x:le.x,y:le.y,z:le.z,yaw:[0,-Math.PI/2,Math.PI,Math.PI/2][Qe],way:le.way});const J=Je(ci);J&&(Ge=Mt(J.f,J.s||0,J.u||0),Qe=(Qe+(J.turn||0))%4)}),re.byStage=Ft.map((Je,ct)=>re.blocks.filter(le=>le.stage===ct)),re.floor=Ft.map((Je,ct)=>Math.min(...re.byStage[ct].map(le=>le.y-(le.move?Math.abs(le.move.y):0)))-9),re}nt.Course={buildCourse:se,ZONES:St}})(globalThis),(function(nt){"use strict";const St={SPEED:8,GROUND:75,AIR:40,JUMP:11.6,GRAVITY:30,FALL:26,COYOTE:7,BUFFER:8},Ft=.4,xt=1.9,Ci=.35,se=1/60,re=34,Ge=200;function Qe(O,ee){if(!O.move)return O;const q=Math.sin(ee*Math.PI*2/O.move.period+O.move.phase);return{x:O.x+O.move.x*q,y:O.y+O.move.y*q,z:O.z+O.move.z*q}}const De=(O,ee)=>((ee+O.blink.phase)%O.blink.period+O.blink.period)%O.blink.period<O.blink.on;function Pt(O,ee,q){return ee.kind==="lava"?!1:ee.kind==="blink"?De(ee,q):ee.kind==="fall"?!(O.drop[ee.id]>re):!0}function Mt(O,ee=0,q=0){const Fe={course:O,n:q,stage:ee,p:null,drop:{},got:{},coins:0,falls:0,frames:0,status:"play",wait:0,hold:!1,events:[]};return Oe(Fe),Fe}function Oe(O){const ee=O.course.checks[O.stage];O.p={x:ee.x,y:ee.y,z:ee.z,vx:0,vy:0,vz:0,on:null,coyote:0,buffer:0,face:ee.yaw+Math.PI,way:ee.way,air:0},O.status="play",O.wait=0,O.drop={}}const tt=(O,ee,q,Fe,Te)=>O.events.push({type:ee,x:q,y:Fe,z:Te});function ci(O,ee){O.status==="play"&&(O.status="poof",O.wait=0,O.falls++,tt(O,ee,O.p.x,O.p.y,O.p.z))}function Je(O,ee,q,Fe){const Te=Math.abs(q.x-ee.x),Nt=Math.abs(q.z-ee.z);return O.kind==="disc"?Math.hypot(Te,Nt)<O.r+Fe*.7:Te<O.w/2+Fe&&Nt<O.d/2+Fe}function ct(O,ee,q){const Fe=q.x-ee.x,Te=q.z-ee.z;if(O.kind==="disc"){const Ht=Math.hypot(Fe,Te)||1,$t=O.r+Ft*.7;q.x=ee.x+Fe/Ht*$t,q.z=ee.z+Te/Ht*$t;return}const Nt=O.w/2+Ft-Math.abs(Fe),Rt=O.d/2+Ft-Math.abs(Te);Nt<Rt?(q.x+=Math.sign(Fe||1)*Nt,q.vx=0):(q.z+=Math.sign(Te||1)*Rt,q.vz=0)}function le(O,ee,q,Fe){const Te=O.p,Nt=Te.on===null;Te.y=q,Te.vy=0,Te.on=ee.id,Te.air=0,ee.way!==void 0&&(Te.way=ee.way),Nt&&Fe>4&&tt(O,"land",Te.x,Te.y,Te.z),ee.kind==="pad"&&(Te.vy=ee.power,Te.on=null,Te.coyote=Te.buffer=0,O.bounced={id:ee.id,n:O.n},tt(O,"bounce",Te.x,Te.y,Te.z)),ee.kind==="fall"&&!O.drop[ee.id]&&(O.drop[ee.id]=1,tt(O,"crack",Te.x,Te.y,Te.z)),ee.kind==="check"&&ee.index>O.stage&&(O.stage=ee.index,tt(O,"check",ee.x,ee.y,ee.z)),ee.kind==="goal"&&(O.status="win",tt(O,"win",ee.x,ee.y,ee.z))}function J(O,ee){O.events.length=0,O.n++;const q=O.p,Fe=O.course,Te=O.n*se,Nt=Te-se,Rt=St;if(O.status==="poof")return++O.wait>48&&(Oe(O),tt(O,"spawn",O.p.x,O.p.y,O.p.z)),O;if(O.status!=="play")return O;O.frames++;for(const ye in O.drop)++O.drop[ye]>Ge&&delete O.drop[ye];const Ht=[];for(let ye=Math.max(0,O.stage-1);ye<=Math.min(Fe.stages-1,O.stage+1);ye++)for(const Tt of Fe.byStage[ye])Ht.push([Tt,Qe(Tt,Te),Tt.move?Qe(Tt,Nt):Tt]);if(q.on!==null){const ye=Fe.blocks[q.on];if(!Pt(O,ye,Te))q.on=null;else{const Tt=Qe(ye,Nt),yi=Qe(ye,Te);if(q.x+=yi.x-Tt.x,q.z+=yi.z-Tt.z,q.y=yi.y,ye.spin){const Xi=ye.spin*se,rr=q.x-ye.x,Di=q.z-ye.z;q.x=ye.x+rr*Math.cos(Xi)+Di*Math.sin(Xi),q.z=ye.z-rr*Math.sin(Xi)+Di*Math.cos(Xi)}ye.belt&&(q.x+=ye.belt.x*se,q.z+=ye.belt.z*se)}}const $t=ee.x*Rt.SPEED-q.vx,ir=ee.z*Rt.SPEED-q.vz,gi=Math.hypot($t,ir),Yt=(q.on!==null?Rt.GROUND:Rt.AIR)*se,zi=gi>Yt?Yt/gi:1;q.vx+=$t*zi,q.vz+=ir*zi,Math.hypot(ee.x,ee.z)>.1&&(q.face=Math.atan2(ee.x,ee.z)),q.buffer=ee.jump&&!O.hold?Rt.BUFFER:Math.max(0,q.buffer-1),O.hold=!!ee.jump,q.coyote=q.on!==null?Rt.COYOTE:Math.max(0,q.coyote-1),(q.buffer||ee.jump&&q.on!==null)&&q.coyote&&(q.vy=Rt.JUMP,q.on=null,q.buffer=q.coyote=0,tt(O,"jump",q.x,q.y,q.z)),q.vy=Math.max(-Rt.FALL,q.vy-Rt.GRAVITY*se),q.x+=q.vx*se,q.z+=q.vz*se;for(const[ye,Tt]of Ht)!Pt(O,ye,Te)||q.y>=Tt.y-Ci||q.y+xt<=Tt.y-ye.h||!Je(ye,Tt,q,Ft)||ct(ye,Tt,q);const vi=q.y,Vt=-q.vy,oi=q.on;q.y+=q.vy*se;let wi=null;for(const[ye,Tt,yi]of Ht)!Pt(O,ye,Te)||!Je(ye,Tt,q,Ft-.08)||(q.vy<=0&&vi>=Math.min(yi.y,Tt.y)-Ci-.05&&q.y<=Tt.y+.001?(!wi||Tt.y>wi[1].y)&&(wi=[ye,Tt]):q.vy>0&&vi+xt<=yi.y-ye.h+.1&&q.y+xt>Tt.y-ye.h&&(q.y=Tt.y-ye.h-xt,q.vy=0));if(wi?(q.on=oi,le(O,wi[0],wi[1].y,Vt)):(q.on=null,q.air++),O.status!=="play")return O;for(const[ye,Tt]of Ht)if(ye.kind==="lava"&&q.y<Tt.y-.05&&q.y+xt>Tt.y-ye.h&&Je(ye,Tt,q,Ft-.12))return ci(O,"burn"),O;for(const ye of Fe.bars){if(ye.stage<O.stage-1||ye.stage>O.stage+1||q.y>ye.y+.28||q.y+xt<ye.y-.28)continue;const Tt=ye.spin*Te,yi=q.x-ye.x,Xi=q.z-ye.z,rr=yi*Math.cos(Tt)-Xi*Math.sin(Tt),Di=Math.abs(yi*Math.sin(Tt)+Xi*Math.cos(Tt));if(Math.abs(rr)<ye.reach&&Di<.28+Ft-.08)return ci(O,"smack"),O}for(const ye of Fe.coins)!O.got[ye.id]&&Math.abs(ye.stage-O.stage)<2&&Math.hypot(ye.x-q.x,ye.z-q.z)<1.1&&Math.abs(ye.y-q.y-.9)<1.5&&(O.got[ye.id]=1,O.coins++,tt(O,"coin",ye.x,ye.y,ye.z));return q.y<Math.min(Fe.floor[O.stage],Fe.floor[Math.max(0,O.stage-1)])&&ci(O,"fall"),O}nt.Rules={createRun:Mt,spawn:Oe,step:J,place:Qe,blinkOn:De,FEEL:St,HALF:Ft,TALL:xt,SINK:re,BACK:Ge,DT:se}})(globalThis),(function(nt){"use strict";const{place:St,blinkOn:Ft,SINK:xt,BACK:Ci}=Rules,se=THREE,re={coral:"#ff6b57",mint:"#2fc79a",violet:"#8a63f2",sunny:"#ffc928",midnight:"#2b3566",gold:"#f0a800"},Ge={none:null,sparkle:["#ffffff","#ffe27a"],bubbles:["#8fe9ff","#d6fbff"],rainbow:["#ff5d5d","#ffb13d","#ffe94d","#5fdc6c","#52b8ff","#a878ff"]};function Qe(le,J,O,ee,q=.08){const Fe=new se.Mesh(new se.RoundedBoxGeometry(le,J,O,3,Math.min(q,le/2.1,J/2.1,O/2.1)),new se.MeshLambertMaterial({color:ee}));return Fe.castShadow=!0,Fe}function De(le,J,O=0,ee=0,q=0){const Fe=new se.Mesh(le,new se.MeshLambertMaterial({color:J}));return Fe.position.set(O,ee,q),Fe.castShadow=!0,Fe}function Pt(le,J){const O=new se.Shape;for(let q=0;q<10;q++){const Fe=q/10*Math.PI*2+Math.PI/2,Te=q%2?le*.48:le;O[q?"lineTo":"moveTo"](Math.cos(Fe)*Te,Math.sin(Fe)*Te)}const ee=new se.ExtrudeGeometry(O,{depth:J,bevelEnabled:!0,bevelSize:le*.1,bevelThickness:J*.4,bevelSegments:2});return ee.center(),ee}const Mt=(le,J,O,ee)=>(le.position.set(J,O,ee),le),Oe=(...le)=>{const J=new se.Group;return J.add(...le),J},tt={none:()=>Oe(Mt(Qe(.8,.22,.76,"#6b4226"),0,0,0),Mt(Qe(.8,.42,.2,"#6b4226"),0,-.2,-.29),Mt(Qe(.3,.18,.2,"#6b4226"),.18,-.06,.32)),cap:()=>Oe(Mt(Qe(.82,.3,.8,"#2f7df6",.12),0,.02,0),Mt(Qe(.7,.08,.42,"#1f5bc0",.04),0,-.09,.54),Mt(Qe(.12,.08,.12,"#ffffff",.03),0,.2,0)),party:()=>{const le=Oe(De(new se.ConeGeometry(.36,.82,20),"#ff5fa2",0,.36,0),De(new se.SphereGeometry(.12,12,10),"#ffe14d",0,.8,0));for(let J=0;J<3;J++)le.add(De(new se.TorusGeometry(.31-J*.1,.03,6,20),"#ffffff",0,.08+J*.22,0));return le.children.slice(2).forEach(J=>J.rotation.x=Math.PI/2),le.rotation.z=-.12,le},phones:()=>{const le=De(new se.TorusGeometry(.45,.06,8,24,Math.PI),"#2b3566",0,-.25,0),J=Oe(le);for(const O of[-1,1]){const ee=De(new se.CylinderGeometry(.2,.2,.16,18),"#ffcb3d",O*.45,-.3,0);ee.rotation.z=Math.PI/2,J.add(ee)}return J},wizard:()=>{const le=De(new se.ConeGeometry(.4,1.1,20),"#5d3fd3",0,.55,0),J=De(Pt(.13,.04),"#ffe14d",0,.38,.3);J.rotation.x=-.3;const O=Oe(le,De(new se.CylinderGeometry(.66,.66,.07,26),"#4a2fb8",0,0,0),J);return O.rotation.x=-.08,O},crown:()=>{const le=Oe(De(new se.CylinderGeometry(.4,.37,.26,20),"#ffc21a",0,.05,0));for(let J=0;J<6;J++){const O=J/6*Math.PI*2;le.add(De(new se.ConeGeometry(.11,.26,8),"#ffc21a",Math.sin(O)*.33,.27,Math.cos(O)*.33),De(new se.SphereGeometry(.05,8,8),J%2?"#ff4d6d":"#46c7ff",Math.sin(O)*.39,.06,Math.cos(O)*.39))}return le},halo:()=>{const le=De(new se.TorusGeometry(.36,.06,10,30),"#ffe680",0,.42,0);return le.material.emissive.set("#c98f00"),le.rotation.x=Math.PI/2,Oe(...tt.none().children,le)}};function ci(){const le=document.createElement("canvas");le.width=128,le.height=104;const J=le.getContext("2d");J.fillStyle="#2a1f33";for(const ee of[36,92])J.beginPath(),J.ellipse(ee,42,10,15,0,0,7),J.fill();J.fillStyle="#fff";for(const ee of[40,96])J.beginPath(),J.arc(ee,36,4,0,7),J.fill();J.strokeStyle="#2a1f33",J.lineWidth=6,J.lineCap="round",J.beginPath(),J.arc(64,58,17,.35,Math.PI-.35),J.stroke(),J.fillStyle="#ff8f7d88";for(const ee of[16,112])J.beginPath(),J.ellipse(ee,64,11,7,0,0,7),J.fill();const O=new se.CanvasTexture(le);return O.colorSpace=se.SRGBColorSpace,O}function Je(){const le=new se.Group,J="#ffc992",O="#34406f",ee=Mt(Qe(.8,.72,.48,re.coral,.1),0,.97,0),q=new se.Group;q.position.y=1.36;const Fe=Mt(Qe(.76,.66,.72,J,.14),0,.32,0),Te=new se.Mesh(new se.PlaneGeometry(.62,.5),new se.MeshBasicMaterial({map:ci(),transparent:!0}));Te.position.set(0,.32,.366);const Nt=new se.Group;Nt.position.y=.66,q.add(Fe,Te,Nt);const Rt=(gi,Yt,zi,vi,Vt,oi,wi)=>{const ye=new se.Group;return ye.position.set(gi,Yt,0),ye.add(Mt(Qe(zi,vi*.72,Vt,oi),0,-vi*.34,0),Mt(Qe(zi*1.04,vi*.36,Vt*1.06,wi),0,-vi*.84,0)),ye},Ht=[-1,1].map(gi=>Rt(gi*.53,1.27,.25,.68,.28,re.coral,J)),$t=[-1,1].map(gi=>Rt(gi*.2,.63,.33,.63,.36,O,"#ffffff"));le.add(ee,q,...Ht,...$t);const ir=new se.Group;return ir.add(le),{g:ir,body:le,head:q,arms:Ht,legs:$t,hat:Nt,phase:0,squash:0,dress(gi){for(const Yt of[ee,Ht[0].children[0],Ht[1].children[0]])Yt.material.color.set(re[gi.shirt]),Yt.material.emissive.set(gi.shirt==="gold"?"#5a3500":"#000000");Nt.clear(),Nt.add(tt[gi.hat]())}}}function ct(le,J){const O=new se.WebGLRenderer({canvas:le,antialias:!0,powerPreference:"high-performance"});O.shadowMap.enabled=!0,O.shadowMap.type=se.PCFShadowMap;const ee=new se.Scene,q=new se.PerspectiveCamera(60,1,.1,420);ee.fog=new se.Fog("#ffffff",48,165);const Fe=new se.HemisphereLight("#ffffff","#b7a9d6",1.75),Te=new se.DirectionalLight("#fff3da",2.1);Te.castShadow=!0,Te.shadow.mapSize.set(1536,1536),Te.shadow.bias=-6e-4,Te.shadow.normalBias=.03,Object.assign(Te.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:70}),ee.add(Fe,Te,Te.target);const Nt={value:0},Rt=(k,ne,Q)=>(k.onBeforeCompile=me=>{me.uniforms.uTime=Nt;const ke=`#include <common>
varying vec3 vAt; varying vec3 vUp; uniform float uTime;`;me.vertexShader=me.vertexShader.replace("#include <common>",ke).replace("#include <begin_vertex>",`#include <begin_vertex>
vAt = position; vUp = normal;`),me.fragmentShader=me.fragmentShader.replace("#include <common>",ke).replace("#include <color_fragment>",`#include <color_fragment>
`+Q)},k.customProgramCacheKey=()=>ne,k),Ht="if (vUp.y > 0.9) { vec2 q = fract(vAt.xz * 0.8 + 0.5) - 0.5; float d = length(q); float dot1 = smoothstep(0.3, 0.27, d); diffuseColor.rgb *= 1.0 + 0.09 * dot1 - 0.13 * smoothstep(0.34, 0.3, d) * (1.0 - dot1); } else diffuseColor.rgb *= mix(0.74, 1.0, smoothstep(-0.55, 0.5, vAt.y));",$t=(k,ne)=>Rt(new se.MeshLambertMaterial({color:k,...ne}),"block",Ht),ir=Rt(new se.MeshBasicMaterial({color:"#ffffff"}),"lava","float n = sin(vAt.x * 3.1 + uTime * 1.7) * sin(vAt.z * 3.3 - uTime * 1.2) + 0.6 * sin((vAt.x + vAt.y * 2.0 - vAt.z) * 2.3 + uTime * 2.1); diffuseColor.rgb = mix(vec3(0.80, 0.035, 0.012), vec3(1.0, 0.36, 0.02), smoothstep(-0.1, 1.0, n));"),gi=new Map,Yt=k=>(gi.has(k)||gi.set(k,$t(k)),gi.get(k));function zi(k){return k.onBeforeCompile=ne=>{ne.fragmentShader=ne.fragmentShader.replace("#include <map_fragment>","diffuseColor *= texture2D(map, gl_FrontFacing ? vMapUv : vec2(1.0 - vMapUv.x, vMapUv.y));")},k.customProgramCacheKey=()=>"flag",k}const vi=k=>Math.min(4,Math.floor(k/4)),Vt=[];for(const k of J.blocks){const ne=J.zones[vi(k.stage)],Q=new se.Group,me={b:k,g:Q},ke=(ht,oe=k.w,ze=k.d,et=k.h)=>{const Et=new se.Mesh(k.r?new se.CylinderGeometry(k.r,k.r*.94,et,44):new se.RoundedBoxGeometry(oe,et,ze,3,Math.min(.14,et*.3)),ht);return Et.position.y=-et/2,Et.receiveShadow=!0,Et.castShadow=!0,Q.add(Et),Et};if(k.kind==="lava"){const ht=ke(ir);ht.receiveShadow=!1}else if(k.kind==="blink")me.mat=$t(ne.tones[k.tone],{transparent:!0}),me.slab=ke(me.mat);else if(k.kind==="fall"){ke(Yt("#e8a15a"));const ht=new se.Mesh(new se.PlaneGeometry(k.w*.8,k.d*.8),new se.MeshBasicMaterial({map:oi(),transparent:!0}));ht.rotation.x=-Math.PI/2,ht.position.y=.012,Q.add(ht)}else if(k.kind==="pad")ke(Yt("#ff4f98")),me.arrows=[0,1].map(ht=>{const oe=De(new se.ConeGeometry(.5,.55,4),"#ffffff",0,.8+ht*.6,0);return oe.rotation.y=Math.PI/4,oe.castShadow=!1,Q.add(oe),oe});else if(k.kind==="disc"){ke(Yt(ne.tones[k.tone]));for(const ht of[0,Math.PI/2]){const oe=new se.Mesh(new se.BoxGeometry(k.r*1.9,.03,.34),new se.MeshLambertMaterial({color:"#ffffff"}));oe.rotation.y=ht,oe.position.y=.005,oe.receiveShadow=!0,Q.add(oe)}}else if(k.kind==="check"){ke(Yt("#fff7ea"));const ht=J.checks[k.index],oe=new se.Group;oe.rotation.y=ht.yaw,oe.add(De(new se.CylinderGeometry(.07,.07,3.2,10),"#7c86a8",-2.4,1.6,0)),me.flag=new se.Mesh(new se.PlaneGeometry(1.5,1,8,1),zi(new se.MeshLambertMaterial({map:wi(k.index+1),side:se.DoubleSide,color:"#aab2cc"}))),me.flag.position.set(-1.62,2.65,0),me.flag.castShadow=!0,oe.add(me.flag);const ze=new se.Mesh(new se.TorusGeometry(1.7,.08,6,40),new se.MeshLambertMaterial({color:"#aab2cc"}));ze.rotation.x=Math.PI/2,ze.position.y=.02,me.ring=ze,oe.add(ze),Q.add(oe)}else k.kind==="goal"?(ke(Yt("#ffc21a")),me.star=De(Pt(1.1,.4),"#ffe14d",0,3.4,0),me.star.material.emissive.set("#a86a00"),Q.add(me.star)):(ke(Yt(ne.tones[k.tone])),k.belt&&(me.belt=[0,1,2,3,4,5].map(ht=>{const oe=new se.Mesh(new se.ConeGeometry(.42,.7,3),new se.MeshBasicMaterial({color:"#ff4f98"}));oe.scale.z=.08;const ze=new se.Group;return oe.rotation.x=Math.PI/2,ze.add(oe),ze.rotation.y=Math.atan2(k.belt.x,k.belt.z),Q.add(ze),ze})));Q.position.set(k.x,k.y,k.z),ee.add(Q),Vt.push(me)}for(const k of J.bars){const ne=new se.Group;ne.add(De(new se.CylinderGeometry(.34,.42,.95,18),"#3a3360",0,-.12,0));const Q=Math.max(3,Math.round(k.reach*1.6)|1),me=k.reach*2/Q;for(let ke=0;ke<Q;ke++)ne.add(Mt(Qe(me,.5,.5,ke%2?"#ffffff":"#ff3b46",.1),-k.reach+me*(ke+.5),0,0));ne.position.set(k.x,k.y,k.z),ee.add(ne),Vt.push({bar:k,g:ne,b:{stage:k.stage}})}function oi(){if(oi.map)return oi.map;const k=document.createElement("canvas");k.width=k.height=64;const ne=k.getContext("2d");ne.strokeStyle="#8a4f1f",ne.lineWidth=3,ne.lineCap="round",ne.beginPath();for(const Q of[[6,10,26,24,22,40,40,58],[26,24,46,18,58,6],[22,40,8,50],[46,18,56,34]]){ne.moveTo(Q[0],Q[1]);for(let me=2;me<Q.length;me+=2)ne.lineTo(Q[me],Q[me+1])}return ne.stroke(),oi.map=new se.CanvasTexture(k)}function wi(k){const ne=document.createElement("canvas");ne.width=96,ne.height=64;const Q=ne.getContext("2d");Q.fillStyle="#ffffff",Q.fillRect(0,0,96,64),Q.fillStyle="#2b3566",Q.font="900 46px system-ui, sans-serif",Q.textAlign="center",Q.textBaseline="middle",Q.fillText(k,48,35);const me=new se.CanvasTexture(ne);return me.colorSpace=se.SRGBColorSpace,me}const ye=new se.Object3D,Tt=new se.Color;function yi(k,ne,Q){const me=new se.InstancedMesh(k,ne,Q);return me.frustumCulled=!1,ee.add(me),me}const Xi=new se.CylinderGeometry(.42,.42,.13,22);Xi.rotateX(Math.PI/2);const rr=yi(Xi,new se.MeshLambertMaterial({color:"#ffcf2e",emissive:"#a86400"}),J.coins.length);rr.castShadow=!0;const Di=170,yr=yi(new se.BoxGeometry(1,1,1),new se.MeshLambertMaterial({color:"#ffffff",emissive:"#444444"}),Di),Yi=[];for(let k=0;k<Di;k++)yr.setColorAt(k,Tt.set("#ffffff"));let Sr=7;const Zt=()=>(Sr=Sr*16807%2147483647)/2147483647,Gi=[],ar=[],Hr=[["#62c94f","#9a6b45","#7d5233","#3fa34a"],["#7a5148","#5c3b3f","#ff7a2e","#ffb13d"],["#b58cff","#6a48c2","#ffffff","#ff9be8"],["#f7fbff","#8fd9e6","#ffffff","#ff93b2"],["#48509e","#2f346f","#ffcb3d","#fff0a0"]],lr=(k,ne,Q,me)=>J.route.every(ke=>Math.hypot(ke.x-k,ke.z-Q)>me||Math.abs(ke.y-ne)>26);J.checks.forEach((k,ne)=>{for(let Q=0;Q<5;Q++){const me=Zt()*6.28,ke=20+Zt()*45,ht=k.x+Math.cos(me)*ke,oe=k.z+Math.sin(me)*ke,ze=k.y-16+Zt()*20;if(lr(ht,ze,oe,11))for(let et=0;et<4;et++)Gi.push([ht+(et-1.5)*2.6,ze+Zt()*1.2,oe+Zt()*2.6,3+Zt()*2.6,1.7+Zt()*1.5,2.6+Zt()*2])}for(let Q=0;Q<4;Q++){const me=Zt()*6.28,ke=13+Zt()*18,ht=k.x+Math.cos(me)*ke,oe=k.z+Math.sin(me)*ke,ze=k.y-7+Zt()*7,et=Hr[vi(ne)];if(!lr(ht,ze,oe,10))continue;const Et=3.5+Zt()*3;ar.push([ht,ze,oe,Et,.9,Et,et[0]],[ht,ze-1.2,oe,Et*.74,1.6,Et*.74,et[1]],[ht,ze-2.6,oe,Et*.4,1.4,Et*.4,et[1]]);for(let ai=0;ai<2;ai++){const Ai=ht+(Zt()-.5)*Et*.6,ti=oe+(Zt()-.5)*Et*.6,Zi=.9+Zt();ar.push([Ai,ze+.4+Zi/2,ti,.3,Zi,.3,et[2]],[Ai,ze+.9+Zi,ti,1.4,1.1,1.4,et[3]],[Ai,ze+1.7+Zi,ti,.9,.8,.9,et[3]])}}});const hr=yi(new se.RoundedBoxGeometry(1,1,1,3,.24),new se.MeshLambertMaterial({color:"#ffffff",emissive:"#555566"}),Gi.length);Gi.forEach((k,ne)=>{ye.position.set(k[0],k[1],k[2]),ye.scale.set(k[3],k[4],k[5]),ye.updateMatrix(),hr.setMatrixAt(ne,ye.matrix)});const Pr=yi(new se.BoxGeometry(1,1,1),new se.MeshLambertMaterial,ar.length);ar.forEach((k,ne)=>{ye.position.set(k[0],k[1],k[2]),ye.scale.set(k[3],k[4],k[5]),ye.updateMatrix(),Pr.setMatrixAt(ne,ye.matrix),Pr.setColorAt(ne,Tt.set(k[6]))});const cr=new se.ShaderMaterial({side:se.BackSide,depthWrite:!1,fog:!1,uniforms:{hi:{value:new se.Color},lo:{value:new se.Color},stars:{value:0}},vertexShader:"varying vec3 v; void main() { v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 v; uniform vec3 hi; uniform vec3 lo; uniform float stars;
        float h(vec3 p) { return fract(sin(dot(p, vec3(12.9, 78.2, 37.7))) * 43758.5); }
        void main() { vec3 d = normalize(v); vec3 c = mix(lo, hi, smoothstep(-0.06, 0.55, d.y)); c = mix(c, mix(lo, hi, 0.55), smoothstep(-0.12, -0.95, d.y)); vec3 g = floor(d * 70.0); vec3 q = fract(d * 70.0) - 0.5; c += stars * step(0.985, h(g)) * smoothstep(0.32, 0.05, length(q)) * smoothstep(0.0, 0.4, d.y); gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
}`}),X=new se.Mesh(new se.SphereGeometry(300,24,16),cr);X.renderOrder=-1,X.frustumCulled=!1,ee.add(X);const be=new se.Mesh(new se.CircleGeometry(.5,24),new se.MeshBasicMaterial({color:"#1a1433",transparent:!0,opacity:.34,depthWrite:!1}));be.rotation.x=-Math.PI/2,ee.add(be);const kt=Je();ee.add(kt.g);function mt(k,ne,Q,me,ke,ht,oe,ze,et,Et=9){Yi.length>=Di&&Yi.shift(),Yi.push({x:k,y:ne,z:Q,vx:me,vy:ke,vz:ht,size:oe,life:ze,max:ze,color:et,drop:Et,spin:Math.random()*6})}function Xt(k,ne,Q,me,ke,ht=4,oe=.16,ze=.6,et=9){for(let Et=0;Et<me;Et++){const ai=Math.random()*6.28,Ai=Math.random()*1.4-.2,ti=ht*(.5+Math.random()*.6);mt(k,ne,Q,Math.cos(ai)*ti,Ai*ti,Math.sin(ai)*ti,oe*(.7+Math.random()*.7),ze*(.7+Math.random()*.5),ke[Et%ke.length],et)}}let ei={hat:"none",shirt:"coral",trail:"none"};function Li(k,ne,Q){for(const[me,ke,ht]of[[1.6,.6,"#ffc992"],[1,.6,re[ei.shirt]],[.9,.3,"#ffc992"],[1.1,.3,re[ei.shirt]],[.4,.35,"#34406f"],[.3,.35,"#34406f"],[1.9,.34,"#6b4226"]])mt(k,ne+me,Q,(Math.random()-.5)*8,3+Math.random()*5,(Math.random()-.5)*8,ke,.95,ht,18)}const Nr=new se.Color,pi=new se.Color;let Ji=!0,Hi=0;const ur=(k,ne,Q)=>k+Math.atan2(Math.sin(ne-k),Math.cos(ne-k))*Q;function Ir(k,ne){for(const Q of Vt){const me=Q.b,ke=me.stage>=k.stage-2&&me.stage<=k.stage+5;if(Q.g.visible=ke,!ke)continue;if(Q.bar){Q.g.rotation.y=Q.bar.spin*ne;continue}const ht=St(me,ne);if(Q.g.position.set(ht.x,ht.y,ht.z),me.spin&&(Q.g.rotation.y=me.spin*ne),me.kind==="blink"){const oe=Ft(me,ne),ze=oe&&!Ft(me,ne+.6);Q.mat.opacity=oe?ze&&Math.floor(ne*12)%2?.45:1:.14,Q.slab.castShadow=oe,Q.mat.depthWrite=oe}else if(me.kind==="fall"){const oe=k.drop[me.id]||0,ze=(oe-xt)/60;Q.g.visible=oe<xt+70||oe>Ci-16,oe>Ci-16?Q.g.scale.setScalar((oe-Ci+16)/16):Q.g.scale.setScalar(1),oe&&oe<=xt?(Q.g.position.x+=Math.sin(oe*1.9)*.05,Q.g.position.z+=Math.cos(oe*2.3)*.05):ze>0&&oe<xt+70&&(Q.g.position.y-=15*ze*ze)}else if(me.kind==="pad"){const oe=k.bounced&&k.bounced.id===me.id?(k.n-k.bounced.n)/60:9;Q.g.children[0].scale.y=oe<.4?1-Math.cos(oe*22)*.45*(1-oe/.4):1,Q.arrows.forEach((ze,et)=>{ze.position.y=.75+et*.62+ne*1.4%1*.3,ze.scale.setScalar(.85+.15*Math.sin(ne*6-et))})}else if(me.kind==="check"){const oe=me.index<=k.stage;Q.flag.material.color.set(oe?"#ffd23f":"#aab2cc"),Q.ring.material.color.set(oe?"#ffd23f":"#aab2cc"),Q.ring.material.emissive.set(oe?"#7a5200":"#000000");const ze=Q.flag.geometry.attributes.position;for(let et=0;et<ze.count;et++)ze.setZ(et,Math.sin(ne*5+ze.getX(et)*3)*.09*(ze.getX(et)+.75));ze.needsUpdate=!0}else me.kind==="goal"&&(Q.star.rotation.y=ne*1.6,Q.star.position.y=3.4+Math.sin(ne*2)*.2);if(Q.belt){const oe=Math.abs(me.belt.x)>.1?me.w:me.d,ze=Math.hypot(me.belt.x,me.belt.z);Q.belt.forEach((et,Et)=>{const ai=(Et/6*oe+ze*ne)%oe-oe/2;et.position.set(me.belt.x/ze*ai,.03,me.belt.z/ze*ai),et.visible=Math.abs(ai)<oe/2-.5})}}J.coins.forEach((Q,me)=>{const ke=!k.got[Q.id]&&Q.stage>=k.stage-2&&Q.stage<=k.stage+5;ye.position.set(Q.x,Q.y+Math.sin(ne*2.4+me)*.1,Q.z),ye.rotation.set(0,ne*2.6+me*.5,0),ye.scale.setScalar(ke?1:0),ye.updateMatrix(),rr.setMatrixAt(me,ye.matrix)}),rr.instanceMatrix.needsUpdate=!0,ye.rotation.set(0,0,0)}function kr(k,ne,Q,me,ke){const ht=k.p,oe=kt,ze=Math.hypot(ht.vx,ht.vz),et=Math.min(1,ze/7);oe.g.visible=k.status!=="poof",oe.g.position.set(ne.x,ne.y,ne.z),oe.g.rotation.y=Ji?ht.face:ur(oe.g.rotation.y,ht.face,1-Math.exp(-me*16)),oe.phase+=me*(3+ze*1.5),oe.squash*=Math.exp(-me*11);const Et=Math.sin(oe.phase)*et,ai=ht.on===null&&ht.air>3,Ai=k.status==="win"||ke==="shop",ti={l0:Et*.95,l1:-Et*.95,a0:-Et,a1:Et,tilt:et*.1,z:.06};ai&&Object.assign(ti,ht.vy>0?{l0:.5,l1:-.35,a0:-2.7,a1:-2.7,tilt:.04,z:.25}:{l0:.35,l1:-.5,a0:-2.2,a1:-2.2,tilt:-.05,z:.6}),Ai&&Object.assign(ti,{a0:-2.6+Math.sin(Q*9)*.35,a1:ke==="shop"?.05:-2.6-Math.sin(Q*9)*.35,l0:0,l1:0,tilt:0,z:.2});const Zi=1-Math.exp(-me*20),Qi=(_i,Ni,Xa)=>{_i[Ni]+=(Xa-_i[Ni])*Zi};Qi(oe.legs[0].rotation,"x",ti.l0),Qi(oe.legs[1].rotation,"x",ti.l1),Qi(oe.arms[0].rotation,"x",ti.a0),Qi(oe.arms[1].rotation,"x",ti.a1),Qi(oe.body.rotation,"x",ti.tilt),Qi(oe.arms[0].rotation,"z",-ti.z),Qi(oe.arms[1].rotation,"z",ti.z),oe.body.position.y=Math.abs(Math.cos(oe.phase))*.07*et+(k.status==="win"?Math.abs(Math.sin(Q*6))*.5:0),oe.body.scale.set(1+oe.squash*.5,1-oe.squash+Math.sin(Q*2.2)*.008,1+oe.squash*.5),oe.head.rotation.x=-ti.tilt*.8;let fr=-1e9;for(const _i of J.blocks){if(Math.abs(_i.stage-k.stage)>1||_i.kind==="lava"||k.drop[_i.id]>xt||_i.blink&&!Ft(_i,Q))continue;const Ni=St(_i,Q);Ni.y<=ne.y+.3&&Ni.y>fr&&Math.abs(ne.x-Ni.x)<_i.w/2+.2&&Math.abs(ne.z-Ni.z)<_i.d/2+.2&&(fr=Ni.y)}be.visible=oe.g.visible&&fr>-1e8,be.position.set(ne.x,fr+.03,ne.z),be.scale.setScalar(Math.max(.5,1.15-(ne.y-fr)*.07));const ji=Ge[ei.trail];Hi-=me,ji&&oe.g.visible&&(ze>2||ai)&&Hi<=0&&ke==="play"&&(Hi=.035,mt(ne.x+(Math.random()-.5)*.4,ne.y+.3+Math.random()*.8,ne.z+(Math.random()-.5)*.4,0,.4,0,.17,.6,ji[Math.floor(Q*14)%ji.length],0))}function fa(k){for(let ne=Yi.length-1;ne>=0;ne--){const Q=Yi[ne];if(Q.life-=k,Q.life<=0){Yi.splice(ne,1);continue}Q.vy-=Q.drop*k,Q.x+=Q.vx*k,Q.y+=Q.vy*k,Q.z+=Q.vz*k,Q.spin+=k*6}for(let ne=0;ne<Di;ne++){const Q=Yi[ne];Q?(ye.position.set(Q.x,Q.y,Q.z),ye.rotation.set(Q.spin,Q.spin*.7,0),ye.scale.setScalar(Q.size*Math.min(1,Q.life/Q.max*2)),yr.setColorAt(ne,Tt.set(Q.color))):ye.scale.setScalar(0),ye.updateMatrix(),yr.setMatrixAt(ne,ye.matrix)}ye.rotation.set(0,0,0),yr.instanceMatrix.needsUpdate=!0,yr.instanceColor&&(yr.instanceColor.needsUpdate=!0)}function dr(k,ne,Q,me,ke){let ht=ke;for(const oe of J.blocks){if(Math.abs(oe.stage-k.stage)>1||oe.kind==="lava"||oe.h<2)continue;const ze=St(oe,ne);let et=0,Et=ke;for(const[ai,Ai,ti,Zi]of[[Q.x,me.x,ze.x,oe.w/2+.3],[Q.y,me.y,ze.y-oe.h/2,oe.h/2+.3],[Q.z,me.z,ze.z,oe.d/2+.3]]){if(Math.abs(Ai)<1e-6){Math.abs(ai-ti)>Zi&&(Et=-1);continue}const Qi=(ti-Zi-ai)/Ai,fr=(ti+Zi-ai)/Ai;et=Math.max(et,Math.min(Qi,fr)),Et=Math.min(Et,Math.max(Qi,fr))}et<Et&&et>.1&&(ht=Math.min(ht,et))}return Math.max(2.2,ht)}let pr=9;function Si(k,ne,Q,me,ke,ht){Nt.value=Q%1e3;const oe=J.zones[vi(k.stage)],ze=Ji?1:1-Math.exp(-me*1.4);cr.uniforms.hi.value.lerp(Nr.set(oe.sky[0]),ze),cr.uniforms.lo.value.lerp(pi.set(oe.sky[1]),ze),ee.fog.color.copy(cr.uniforms.lo.value),cr.uniforms.stars.value+=((vi(k.stage)===4?1:0)-cr.uniforms.stars.value)*ze,Ir(k,Q),kr(k,ne,Q,me,ht),fa(me);const et=Math.cos(ke.pitch),Et={x:Math.sin(ke.yaw)*et,y:Math.sin(ke.pitch),z:Math.cos(ke.yaw)*et},ai=dr(k,Q,ke.at,Et,ke.dist);pr=Ji||ai<pr?ai:pr+(ai-pr)*(1-Math.exp(-me*5)),q.position.set(ke.at.x+Et.x*pr,ke.at.y+Et.y*pr,ke.at.z+Et.z*pr),q.lookAt(ke.at.x,ke.at.y,ke.at.z),ke.shift?q.setViewOffset(Ki[0],Ki[1],ke.shift[0]*Ki[0],ke.shift[1]*Ki[1],Ki[0],Ki[1]):q.view&&q.clearViewOffset(),X.position.copy(q.position),Te.target.position.set(ne.x,ne.y,ne.z),Te.position.set(ne.x+11,ne.y+27,ne.z+9),O.render(ee,q),Ji=!1}let $r=Math.min(2,devicePixelRatio||1);const Ki=[1,1];function Pi(k,ne){Ki[0]=k,Ki[1]=ne,O.setPixelRatio($r),O.setSize(k,ne,!1),q.aspect=k/ne,q.fov=ne>k?70:58,q.updateProjectionMatrix()}function Wa(k,ne){if($r>1.25)$r=Math.max(1.25,$r-.4);else if(O.shadowMap.enabled)O.shadowMap.enabled=!1,Te.castShadow=!1,ee.traverse(Q=>{Q.material&&(Q.material.needsUpdate=!0)});else return!1;return Pi(k,ne),!0}return{draw:Si,resize:Pi,lighten:Wa,burst:Xt,crumble:Li,squash:k=>kt.squash=k,dress:k=>{ei=k,kt.dress(k)},jumpCut:()=>Ji=!0,info:()=>({calls:O.info.render.calls,triangles:O.info.render.triangles,ratio:$r})}}nt.Look={createLook:ct,SHIRTS:re,TRAILS:Ge,HATS:tt}})(globalThis),(function(nt){"use strict";let St,Ft,xt,Ci,se=null,re=0,Ge=0,Qe=!1;function De(){if(St){St.state!=="running"&&St.resume();return}const J=nt.AudioContext||nt.webkitAudioContext;if(!J)return;St=new J,Ft=St.createGain(),Ft.gain.value=Qe?0:.5,Ft.connect(St.destination),xt=St.createGain(),xt.gain.value=.36,xt.connect(Ft),Ci=St.createBuffer(1,St.sampleRate/2,St.sampleRate);const O=Ci.getChannelData(0);for(let ee=0;ee<O.length;ee++)O[ee]=Math.random()*2-1;se||(se=setInterval(le,40))}function Pt(J,O,ee,q=.2,Fe="triangle",Te=0,Nt=Ft){if(!St)return;const Rt=St.currentTime+Te,Ht=St.createOscillator(),$t=St.createGain();Ht.type=Fe,Ht.frequency.setValueAtTime(J,Rt),J!==O&&Ht.frequency.exponentialRampToValueAtTime(O,Rt+ee),$t.gain.setValueAtTime(q,Rt),$t.gain.exponentialRampToValueAtTime(.001,Rt+ee),Ht.connect($t),$t.connect(Nt),Ht.start(Rt),Ht.stop(Rt+ee+.02)}function Mt(J,O,ee,q=0,Fe=Ft,Te="lowpass"){if(!St)return;const Nt=St.currentTime+q,Rt=St.createBufferSource(),Ht=St.createBiquadFilter(),$t=St.createGain();Rt.buffer=Ci,Ht.type=Te,Ht.frequency.value=ee,$t.gain.setValueAtTime(O,Nt),$t.gain.exponentialRampToValueAtTime(.001,Nt+J),Rt.connect(Ht),Ht.connect($t),$t.connect(Fe),Rt.start(Nt),Rt.stop(Nt+J)}const Oe=J=>440*2**((J-69)/12),tt=(J,O,ee,q,Fe)=>J.forEach((Te,Nt)=>Pt(Oe(Te),Oe(Te),ee,q,Fe,Nt*O)),ci={jump:()=>Pt(300,620,.15,.2),land:()=>{Mt(.07,.2,500),Pt(130,80,.08,.2)},bounce:()=>{Pt(200,1200,.35,.28),Pt(100,600,.3,.12,"square")},coin:()=>tt([88,95],.06,.18,.14,"square"),crack:()=>{Mt(.12,.25,2200),Pt(240,160,.1,.12,"square")},check:()=>tt([72,76,79,84],.08,.25,.2),burn:()=>{Mt(.4,.4,1800),Pt(420,80,.35,.18,"sawtooth")},smack:()=>{Mt(.1,.5,1200),Pt(260,60,.25,.3,"square")},fall:()=>Pt(700,110,.55,.2),spawn:()=>tt([67,72],.07,.14,.15),win:()=>tt([72,76,79,84,79,84,88,91,96],.13,.4,.2),buy:()=>tt([79,83,86,91],.06,.2,.18),tap:()=>Pt(620,780,.06,.14),no:()=>Pt(200,150,.16,.16,"square")},Je=[76,0,79,0,84,0,83,79,81,0,79,76,0,72,0,0,74,0,77,0,81,0,79,77,79,0,74,0,71,0,0,0,76,0,79,0,84,0,86,88,86,84,0,81,0,79,0,0,77,0,81,84,0,81,79,0,74,76,74,71,72,0,0,0],ct=[[48,52,55],[45,48,52],[50,53,57],[43,47,50],[48,52,55],[45,48,52],[41,45,48],[43,47,50]];function le(){if(!(!St||St.state!=="running"))for(Ge<St.currentTime-.3&&(Ge=St.currentTime+.05);Ge<St.currentTime+.15;){const J=re%Je.length,O=.21,ee=Math.max(0,Ge-St.currentTime),q=ct[J>>3],Fe=Je[J],Te=Math.floor(re/Je.length)%3;Fe&&Te!==2&&Pt(Oe(Fe),Oe(Fe),.42,.24,"triangle",ee,xt),Pt(Oe(q[[0,2,1,2][J%4]]+12),Oe(q[[0,2,1,2][J%4]]+12),.2,.09,"triangle",ee,xt),J%4===0&&Pt(Oe(q[J%8?2:0]-12),Oe(q[J%8?2:0]-12),.5,.32,"triangle",ee,xt),J%8===4?Mt(.1,.12,1600,ee,xt,"highpass"):J%2===0&&Mt(.03,.06,7e3,ee,xt,"highpass"),Ge+=O,re++}}nt.Sound={start:De,play:J=>St&&ci[J]&&ci[J](),mute(J){Qe=J,Ft&&(Ft.gain.value=J?0:.5)}}})(globalThis),(function(){"use strict";const nt=X=>document.getElementById(X),St=document.body,Ft=nt("view"),xt=Course.buildCourse(),{createRun:Ci,spawn:se,step:re}=Rules;let Ge;try{Ge=Look.createLook(Ft,xt)}catch{nt("help").textContent="This browser could not start 3D graphics. Try another browser, or turn on hardware acceleration.",nt("play").disabled=!0;return}const Qe="tumble-sky-save",De={coins:0,owned:["hat-none","shirt-coral","trail-none"],wear:{hat:"none",shirt:"coral",trail:"none"},best:null,run:null,mute:!1};try{Object.assign(De,JSON.parse(localStorage.getItem(Qe))||{})}catch{}const Pt=()=>{try{localStorage.setItem(Qe,JSON.stringify(De))}catch{}},Mt=()=>{Oe.status!=="win"&&(De.run={stage:Oe.stage,frames:Oe.frames,falls:Oe.falls,got:Oe.got},Pt())};let Oe,tt="title",ci="title",Je=null,ct=matchMedia("(pointer: coarse)").matches;const le={yaw:0,pitch:.42,dist:9,at:{x:0,y:0,z:0},free:0},J={x:0,y:0,z:0};function O(X){const be=X?null:De.run;Oe=Ci(xt,be?Math.min(be.stage,xt.stages-1):0),be&&(Oe.frames=be.frames,Oe.falls=be.falls,Oe.got=be.got||{}),ee(),X&&Mt()}function ee(){le.yaw=xt.checks[Oe.stage].yaw,Object.assign(J,{x:Oe.p.x,y:Oe.p.y,z:Oe.p.z}),Object.assign(le.at,{x:J.x,y:J.y+1.5,z:J.z}),Ge.jumpCut()}const q=X=>{const be=Math.floor(X/60);return Math.floor(be/60)+":"+String(be%60).padStart(2,"0")};function Fe(X){tt=X,St.dataset.mode=X,ye(),zi.clear();for(const be of["title","pause","win","shop"])nt(be).classList.toggle("hide",be!==X);if(nt("hud").classList.toggle("hide",!(X==="play"||X==="pause")),document.activeElement&&document.activeElement!==Ft&&document.activeElement.blur(),X!=="play"&&nt("note").classList.remove("on"),X==="title"){const be=De.run&&(De.run.stage>0||De.run.frames>0);nt("play").textContent=be?"Continue stage "+(De.run.stage+1):"Play",nt("again").classList.toggle("hide",!be),Te()}X==="pause"&&(nt("mute").textContent=De.mute?"Sound is off":"Sound is on"),X==="shop"&&ir(),X==="play"&&(le.free=0,Ft.focus()),Nt()}function Te(){nt("help").textContent=ct?"Left thumb moves. Yellow button jumps. Drag on the right to look around.":"WASD or arrows to move, Space to jump, drag the mouse to look around.",St.classList.toggle("touch",ct)}function Nt(){const X=xt.zones[Math.floor(Oe.stage/4)],be=[X.name,Oe.stage+1+"/"+xt.stages,q(Oe.frames),De.coins].join("|");be!==Je&&(Je=be,nt("stageName").textContent=X.name,nt("stageNo").textContent=Oe.stage+1+"/"+xt.stages,nt("bar").style.width=Oe.stage/(xt.stages-1)*100+"%",nt("time").textContent=q(Oe.frames),nt("purse").textContent=nt("purse2").textContent=De.coins)}let Rt;function Ht(X){nt("note").textContent=X,nt("note").classList.add("on"),clearTimeout(Rt),Rt=setTimeout(()=>nt("note").classList.remove("on"),1300)}const $t=[["hat","Hats",[["none","Just hair",0,"#6b4226"],["cap","Cap",15,"#2f7df6"],["party","Party hat",25,"#ff5fa2"],["phones","Headphones",40,"#2b3566"],["wizard","Wizard hat",60,"#5d3fd3"],["crown","Crown",90,"#ffc21a"],["halo","Halo",120,"#ffe680"]]],["shirt","Shirts",[["coral","Coral",0],["mint","Mint",10],["violet","Violet",10],["sunny","Sunny",10],["midnight","Midnight",20],["gold","Gold",75]]],["trail","Trails",[["none","No trail",0,"#cfd6ea"],["sparkle","Sparkle",30,"linear-gradient(135deg,#fff,#ffe27a)"],["bubbles","Bubbles",45,"linear-gradient(135deg,#8fe9ff,#d6fbff)"],["rainbow","Rainbow",100,"linear-gradient(135deg,#ff5d5d,#ffb13d,#ffe94d,#5fdc6c,#52b8ff,#a878ff)"]]]];function ir(){nt("items").replaceChildren(...$t.flatMap(([X,be,kt])=>{const mt=document.createElement("h3");return mt.textContent=be,[mt,...kt.map(([Xt,ei,Li,Nr])=>{const pi=document.createElement("button"),Ji=De.owned.includes(X+"-"+Xt),Hi=De.wear[X]===Xt;pi.className="item"+(Hi?" worn":"")+(!Ji&&De.coins<Li?" dear":""),pi.id="item-"+X+"-"+Xt;const ur=document.createElement("span");ur.className="dot",ur.style.background=Nr||Look.SHIRTS[Xt];const Ir=document.createElement("small");if(Ji)Ir.textContent=Hi?"Wearing":"Wear";else{const kr=document.createElement("span");kr.className="coin",Ir.append(kr,String(Li))}return pi.append(ur,ei,Ir),pi.onclick=()=>gi(X,Xt,Li),pi})]})),Nt()}function gi(X,be,kt){const mt=X+"-"+be;if(De.owned.includes(mt))Sound.play("tap");else{if(De.coins<kt){Sound.play("no");return}De.coins-=kt,De.owned.push(mt),Sound.play("buy"),Ge.burst(Oe.p.x,Oe.p.y+1.4,Oe.p.z,30,["#ffd23f","#ff4f98","#ffffff"],5)}De.wear[X]=be,Pt(),Ge.dress(De.wear);const Xt=nt("items").scrollTop;ir(),nt("items").scrollTop=Xt}const Yt=(X,be)=>nt(X).addEventListener("click",()=>{Sound.start(),Sound.play("tap"),be()});Yt("play",()=>{Oe.status==="win"&&O(!0),Fe("play")}),Yt("again",()=>{O(!0),Fe("play")}),Yt("replay",()=>{O(!0),Fe("play")}),Yt("menu",()=>Fe("pause")),Yt("resume",()=>Fe("play")),Yt("back",()=>{se(Oe),ee(),Fe("play")}),Yt("quit",()=>{Mt(),Fe("title")}),Yt("mute",()=>{De.mute=!De.mute,Sound.mute(De.mute),Pt(),nt("mute").textContent=De.mute?"Sound is off":"Sound is on"});for(const X of["dress1","dress2","dress3"])Yt(X,()=>{ci=tt,Fe("shop")});Yt("shut",()=>Fe(ci));const zi=new Set,vi={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};addEventListener("keydown",X=>{if(!(X.metaKey||X.ctrlKey||X.altKey)){if(Sound.start(),ct&&(ct=!1,Te()),tt==="play"){if((vi[X.code]||X.code==="Space")&&(zi.add(X.code),X.preventDefault()),X.repeat)return;X.code==="KeyP"||X.code==="Escape"?Fe("pause"):X.code==="KeyR"&&(se(Oe),ee())}else!X.repeat&&(X.code==="Escape"||X.code==="KeyP")&&tt==="pause"?Fe("play"):!X.repeat&&X.code==="Escape"&&tt==="shop"?Fe(ci):!X.repeat&&X.code==="Enter"&&tt==="title"&&document.activeElement.tagName!=="BUTTON"&&(X.preventDefault(),nt("play").click());X.code==="KeyM"&&!X.repeat&&(De.mute=!De.mute,Sound.mute(De.mute),Pt(),Ht(De.mute?"Sound off":"Sound on"),tt==="pause"&&(nt("mute").textContent=De.mute?"Sound is off":"Sound is on"))}}),addEventListener("keyup",X=>zi.delete(X.code));const Vt={id:null,x:0,y:0,hx:0,hy:0},oi={id:null,x:0,y:0};let wi=null;function ye(){Vt.id=oi.id=wi=null,Vt.x=Vt.y=0,nt("knob").style.transform=nt("stick").style.transform="",nt("jump").classList.remove("on")}Ft.addEventListener("pointerdown",X=>{if(X.pointerType==="touch"&&!ct&&(ct=!0,Te()),tt==="play")if(X.pointerType==="touch"&&X.clientX<innerWidth*.45){if(Vt.id!==null)return;Vt.id=X.pointerId,Vt.hx=X.clientX,Vt.hy=X.clientY,nt("stick").style.transform="";const be=nt("stick").getBoundingClientRect();nt("stick").style.transform=`translate(${X.clientX-be.left-64}px, ${X.clientY-be.top-64}px)`}else oi.id===null&&(oi.id=X.pointerId,oi.x=X.clientX,oi.y=X.clientY)}),addEventListener("pointermove",X=>{if(X.pointerId===Vt.id){const be=X.clientX-Vt.hx,kt=X.clientY-Vt.hy,mt=Math.hypot(be,kt),Xt=Math.min(mt,48),ei=mt>7?1/mt:0;Vt.x=be*ei*Math.min(1,mt/40),Vt.y=-kt*ei*Math.min(1,mt/40),nt("knob").style.transform=`translate(${be*ei*Xt}px, ${kt*ei*Xt}px)`}else if(X.pointerId===oi.id){const be=X.pointerType==="touch"?.0075:.005;le.yaw-=(X.clientX-oi.x)*be,le.pitch=Math.max(.05,Math.min(1.25,le.pitch+(X.clientY-oi.y)*be*.8)),oi.x=X.clientX,oi.y=X.clientY,le.free=100}}),nt("jump").addEventListener("pointerdown",X=>{wi=X.pointerId,nt("jump").classList.add("on")});function Tt(X){X.pointerId===Vt.id&&(Vt.id=null,Vt.x=Vt.y=0,nt("knob").style.transform=nt("stick").style.transform=""),X.pointerId===oi.id&&(oi.id=null),X.pointerId===wi&&(wi=null,nt("jump").classList.remove("on")),Sound.start()}addEventListener("pointerup",Tt),addEventListener("pointercancel",Tt),addEventListener("touchmove",X=>{X.target.closest("#items")||X.preventDefault()},{passive:!1}),addEventListener("contextmenu",X=>X.preventDefault()),addEventListener("wheel",X=>{tt==="play"&&(le.dist=Math.max(5,Math.min(15,le.dist+X.deltaY*.01)))},{passive:!0});const yi=()=>{tt==="play"&&(Mt(),Fe("pause"))};addEventListener("blur",yi),document.addEventListener("visibilitychange",()=>{document.hidden&&yi()});function Xi(){let X=Vt.x,be=Vt.y;for(const ei of zi)vi[ei]&&(X+=vi[ei][0],be+=vi[ei][1]);const kt=Math.hypot(X,be);kt>1&&(X/=kt,be/=kt);const mt=Math.sin(le.yaw),Xt=Math.cos(le.yaw);return{x:X*Xt-be*mt,z:-X*mt-be*Xt,jump:zi.has("Space")||wi!==null}}function rr(X){if(Sound.play(X.type),X.type==="coin")De.coins++,Ge.burst(X.x,X.y,X.z,9,["#ffd23f","#fff3b8"],3,.13,.45,4),Mt();else if(X.type==="land")Ge.squash(.22),Ge.burst(X.x,X.y+.1,X.z,6,["#ffffff"],2,.14,.35,0);else if(X.type==="jump")Ge.squash(-.14);else if(X.type==="bounce")Ge.squash(-.32),Ge.burst(X.x,X.y+.2,X.z,14,["#ff4f98","#ffffff"],4);else if(X.type==="check"){const be=Oe.stage%4===0;Ht(be?xt.zones[Oe.stage/4].name:"Stage "+(Oe.stage+1)),Ge.burst(X.x,X.y+1,X.z,34,["#ffd23f","#ff4f98","#5fdc6c","#52b8ff","#ffffff"],7,.2,1),Mt()}else X.type==="burn"||X.type==="smack"?(Ge.crumble(X.x,X.y,X.z),X.type==="burn"&&Ge.burst(X.x,X.y+.8,X.z,18,["#ff7a2e","#ffc13b","#4a3a3a"],5),Mt()):X.type==="fall"?Mt():X.type==="spawn"?(ee(),Ge.burst(X.x,X.y+1,X.z,16,["#ffffff","#ffd23f"],4)):X.type==="win"&&yr()}let Di=0;function yr(){const X=De.best===null||Oe.frames<De.best;X&&(De.best=Oe.frames),De.run=null,Pt(),Di=1;const be=(kt,mt)=>{const Xt=document.createElement("div"),ei=document.createElement("b");return ei.textContent=kt,Xt.append(ei,mt),Xt};nt("facts").replaceChildren(be(q(Oe.frames),X?"New best time":"Your time"),be(q(De.best),"Best time"),be(Oe.falls,Oe.falls===1?"Fall":"Falls"),be(Oe.coins,"Coins found")),setTimeout(()=>Fe("win"),900)}function Yi(X){const be=Oe.p;if(le.free>0){le.free-=X*60;return}if(Math.hypot(be.vx,be.vz)<2||Oe.status!=="play")return;let kt=0,mt=0;if([1,.8,.5].forEach((Li,Nr)=>{const pi=xt.route[Math.min(be.way+1+Nr,xt.route.length-1)];kt+=(pi.x-be.x)*Li,mt+=(pi.z-be.z)*Li}),Math.hypot(kt,mt)<3)return;const Xt=Math.atan2(-kt,-mt)-le.yaw;le.yaw+=Math.atan2(Math.sin(Xt),Math.cos(Xt))*(1-Math.exp(-X*1.7));const ei=xt.route[Math.min(be.way+1,xt.route.length-1)].y-be.y;le.pitch+=(.42-Math.max(0,Math.min(.26,(ei-1.5)*.05))-le.pitch)*(1-Math.exp(-X*.6))}let Sr=0,Zt=0,Gi=0,ar=0,Hr=0,lr=0,hr=0;function Pr(){lr=innerWidth,hr=innerHeight,Ge.resize(lr,hr)}addEventListener("resize",Pr);function cr(X){const be=Math.min(.1,(X-Sr)/1e3);if(Sr=X,tt==="play"){for(Zt=Math.min(Zt+be,.1);Zt>=1/60;){Object.assign(J,{x:Oe.p.x,y:Oe.p.y,z:Oe.p.z}),re(Oe,Xi()),Zt-=1/60;for(const pi of Oe.events.slice())rr(pi)}Nt(),Yi(be),be>.024&&ar++,++Hr>=90&&(ar>45&&Ge.lighten(lr,hr),Hr=ar=0)}else Gi+=be,Zt=0;const kt=tt==="play"&&Oe.status==="play"?Zt*60:1,mt=Oe.p,Xt={x:J.x+(mt.x-J.x)*kt,y:J.y+(mt.y-J.y)*kt,z:J.z+(mt.z-J.z)*kt},ei=(Oe.n-1+kt)/60,Li=hr>lr;if(tt==="title"||tt==="shop"||tt==="win"){const pi=xt.checks[Oe.stage].yaw,Ji=tt==="shop";tt==="win"&&Di>0&&(Di-=be)<=0&&(Di=.5,Ge.burst(mt.x+(Math.random()-.5)*6,mt.y+3,mt.z+(Math.random()-.5)*6,16,["#ffd23f","#ff4f98","#52b8ff","#5fdc6c"],6,.2,1));const Hi=Ji?{yaw:mt.face+Math.sin(Gi*.7)*.5,pitch:.12,dist:Li?6.2:4.6,at:{x:mt.x,y:mt.y+1.15,z:mt.z},shift:Li?[0,.25]:[.24,0]}:{yaw:tt==="win"?Gi*.5:pi+Math.PI*.86+Math.sin(Gi*.25)*.35,pitch:.2,dist:Li?9.5:7.5,at:{x:mt.x,y:mt.y+1.7,z:mt.z},shift:tt==="title"&&hr<430?[-.2,.05]:tt==="win"?[0,Li?-.06:-.1]:null};Ge.draw(Oe,{x:mt.x,y:mt.y,z:mt.z},Oe.n/60+Gi,be,Hi,tt)}else{const pi=1-Math.exp(-be*14);le.at.x+=(Xt.x-le.at.x)*Math.min(1,pi*1.6),le.at.z+=(Xt.z-le.at.z)*Math.min(1,pi*1.6),le.at.y+=(Xt.y+1.5-le.at.y)*pi*.7,Ge.draw(Oe,Xt,ei,be,{...le,dist:le.dist*(Li?1.15:1)},tt)}requestAnimationFrame(cr)}Sound.mute(De.mute),Ge.dress(De.wear),O(!1),Te(),Pr(),Fe("title"),requestAnimationFrame(X=>{Sr=X,cr(X)})})();
